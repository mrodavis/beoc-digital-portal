"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ContentBlock } from "@/types/lesson";

type PracticeExamBlock = Extract<ContentBlock, { type: "practice-exam" }>;
type Question = PracticeExamBlock["questions"][number];

interface Attempt {
  formId: string;
  ids: string[];
  answers: Record<string, number>;
  flagged: string[];
  current: number;
  startedAt: number;
  endsAt: number;
  finishedAt?: number;
}

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Draws `n` questions so each domain keeps its share of the bank (largest
 * remainder rounding), then mixes the domains the way a real exam does.
 */
function drawQuestions(questions: Question[], domains: string[], n: number): string[] {
  if (n >= questions.length) return shuffle(questions).map((q) => q.id);
  const byDomain = domains.map((d) => shuffle(questions.filter((q) => q.domain === d)));
  const exact = byDomain.map((list) => (list.length / questions.length) * n);
  const counts = exact.map(Math.floor);
  let left = n - counts.reduce((a, b) => a + b, 0);
  const order = exact
    .map((x, i) => ({ i, r: x - Math.floor(x) }))
    .sort((a, b) => b.r - a.r);
  for (const { i } of order) {
    if (left <= 0) break;
    if (counts[i] < byDomain[i].length) {
      counts[i]++;
      left--;
    }
  }
  return shuffle(byDomain.flatMap((list, i) => list.slice(0, counts[i]).map((q) => q.id)));
}

function clock(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = String(m).padStart(h > 0 ? 2 : 1, "0");
  return h > 0 ? `${h}:${mm}:${String(s).padStart(2, "0")}` : `${mm}:${String(s).padStart(2, "0")}`;
}

function load(key: string): Attempt | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Attempt) : null;
  } catch {
    return null;
  }
}

function save(key: string, attempt: Attempt | null) {
  try {
    if (attempt) window.localStorage.setItem(key, JSON.stringify(attempt));
    else window.localStorage.removeItem(key);
  } catch {
    /* storage unavailable: the attempt still works, it just will not survive a reload */
  }
}

/**
 * A timed, scored practice exam. The learner picks a form (full or shorter),
 * answers with a countdown running, can flag questions and move freely, and
 * gets a score by domain plus an explanation for every question at the end.
 * An attempt in progress is kept in this browser so a reload does not lose it.
 */
export default function PracticeExam({ block }: { block: PracticeExamBlock }) {
  const storageKey = `practice-exam:${block.id}`;
  const byId = useMemo(() => new Map(block.questions.map((q) => [q.id, q])), [block.questions]);
  const domainIds = useMemo(() => block.domains.map((d) => d.id), [block.domains]);

  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [now, setNow] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const [filter, setFilter] = useState<"missed" | "flagged" | "all">("missed");
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = load(storageKey);
    if (saved && saved.ids.every((id) => byId.has(id))) setAttempt(saved);
    setNow(Date.now());
  }, [storageKey, byId]);

  const update = useCallback(
    (next: Attempt | null) => {
      setAttempt(next);
      save(storageKey, next);
    },
    [storageKey]
  );

  const running = attempt !== null && attempt.finishedAt === undefined;

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [running]);

  const finish = useCallback(() => {
    if (!attempt || attempt.finishedAt !== undefined) return;
    update({ ...attempt, finishedAt: Math.min(Date.now(), attempt.endsAt) });
    setConfirming(false);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [attempt, update]);

  useEffect(() => {
    if (running && attempt && now >= attempt.endsAt) finish();
  }, [running, attempt, now, finish]);

  function start(formId: string) {
    const form = block.forms.find((f) => f.id === formId);
    if (!form) return;
    const t = Date.now();
    update({
      formId,
      ids: drawQuestions(block.questions, domainIds, form.questions),
      answers: {},
      flagged: [],
      current: 0,
      startedAt: t,
      endsAt: t + form.minutes * 60_000,
    });
    setNow(t);
    setFilter("missed");
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // ---- Start screen ----
  if (!attempt) {
    return (
      <div ref={topRef} className="rounded-2xl border-2 border-primary-200 bg-white p-6 scroll-mt-24">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary-700">Timed practice exam</p>
        <h3 className="mt-1 text-2xl font-bold text-gray-900">{block.title}</h3>
        {block.intro && <p className="mt-3 text-gray-700 leading-relaxed">{block.intro}</p>}
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {block.forms.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                onClick={() => start(f.id)}
                className="h-full w-full rounded-xl border-2 border-primary-200 bg-primary-50 p-4 text-left transition-colors hover:border-primary-400 hover:bg-primary-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              >
                <span className="block font-semibold text-primary-900">{f.label}</span>
                <span className="mt-1 block text-sm text-gray-700">
                  {Math.min(f.questions, block.questions.length)} questions · {clock(f.minutes * 60_000)}
                </span>
                <span className="mt-2 block text-sm font-semibold text-primary-700">Start →</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-gray-600">
          The clock starts as soon as you choose. You can flag questions, move back and forth, and submit early. When time
          runs out, the exam submits itself.
        </p>
      </div>
    );
  }

  const form = block.forms.find((f) => f.id === attempt.formId);
  const qs = attempt.ids.map((id) => byId.get(id)!).filter(Boolean);
  const answeredCount = qs.filter((q) => attempt.answers[q.id] !== undefined).length;

  // ---- Results ----
  if (attempt.finishedAt !== undefined) {
    const correct = qs.filter((q) => attempt.answers[q.id] === q.correctIndex).length;
    const pct = qs.length ? Math.round((correct / qs.length) * 100) : 0;
    const used = attempt.finishedAt - attempt.startedAt;
    const rows = block.domains
      .map((d) => {
        const inDomain = qs.filter((q) => q.domain === d.id);
        const right = inDomain.filter((q) => attempt.answers[q.id] === q.correctIndex).length;
        return { d, total: inDomain.length, right };
      })
      .filter((r) => r.total > 0);
    const shown = qs.filter((q) =>
      filter === "all"
        ? true
        : filter === "flagged"
        ? attempt.flagged.includes(q.id)
        : attempt.answers[q.id] !== q.correctIndex
    );

    return (
      <div ref={topRef} className="rounded-2xl border-2 border-primary-200 bg-white p-6 scroll-mt-24">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary-700">Your results · {form?.label}</p>
        <div className="mt-2 flex flex-wrap items-end gap-x-6 gap-y-2">
          <p className="text-4xl font-bold text-gray-900">{pct}%</p>
          <p className="pb-1 text-gray-700">
            {correct} of {qs.length} correct · {answeredCount} answered · time used {clock(used)}
          </p>
        </div>
        {block.resultNote && <p className="mt-3 text-sm text-gray-600 leading-relaxed">{block.resultNote}</p>}

        <h4 className="mt-6 font-semibold text-gray-900">By domain</h4>
        <ul className="mt-2 space-y-3">
          {rows.map(({ d, total, right }) => {
            const p = Math.round((right / total) * 100);
            return (
              <li key={d.id}>
                <div className="flex flex-wrap justify-between gap-2 text-sm">
                  <span className="font-medium text-gray-800">{d.label}</span>
                  <span className="text-gray-700">
                    {right}/{total} ({p}%)
                  </span>
                </div>
                <div className="mt-1 h-2.5 w-full rounded-full bg-gray-100" aria-hidden="true">
                  <div
                    className={`h-2.5 rounded-full ${p >= 75 ? "bg-green-500" : p >= 60 ? "bg-amber-500" : "bg-red-500"}`}
                    style={{ width: `${p}%` }}
                  />
                </div>
                {p < 75 && d.reviewHref && (
                  <Link href={d.reviewHref} className="mt-1 inline-block text-sm font-medium text-primary-700 underline">
                    Review {d.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Which questions to review">
          {(["missed", "flagged", "all"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full border px-3 py-1 text-sm ${
                filter === f ? "border-primary-600 bg-primary-600 text-white" : "border-gray-300 bg-white text-gray-700"
              }`}
            >
              {f === "missed" ? "Missed" : f === "flagged" ? "Flagged" : "All"}
            </button>
          ))}
        </div>

        <ol className="mt-4 space-y-4">
          {shown.length === 0 && <li className="text-gray-600">Nothing to show here.</li>}
          {shown.map((q) => {
            const mine = attempt.answers[q.id];
            const right = mine === q.correctIndex;
            const domain = block.domains.find((d) => d.id === q.domain);
            return (
              <li key={q.id} className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Question {qs.indexOf(q) + 1} · {domain?.label}
                </p>
                <p className="mt-1 font-semibold text-gray-900">{q.question}</p>
                <p className={`mt-2 text-sm ${right ? "text-green-800" : "text-red-800"}`}>
                  Your answer: {mine === undefined ? "not answered" : q.options[mine]} {right ? "✓" : "✕"}
                </p>
                {!right && <p className="text-sm text-green-800">Correct answer: {q.options[q.correctIndex]}</p>}
                <p className="mt-2 text-sm text-gray-700 leading-relaxed">{q.explanation}</p>
              </li>
            );
          })}
        </ol>

        <button
          type="button"
          onClick={() => update(null)}
          className="mt-6 rounded-lg bg-primary-600 px-4 py-2 font-semibold text-white hover:bg-primary-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
        >
          Take another practice exam
        </button>
      </div>
    );
  }

  // ---- Running ----
  const q = qs[attempt.current];
  const remaining = attempt.endsAt - now;
  const flagged = attempt.flagged.includes(q.id);
  const go = (i: number) => update({ ...attempt, current: Math.max(0, Math.min(qs.length - 1, i)) });

  return (
    <div ref={topRef} className="rounded-2xl border-2 border-primary-200 bg-white p-4 sm:p-6 scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-3">
        <p className="font-semibold text-gray-900">
          Question {attempt.current + 1} of {qs.length}
          <span className="ml-2 text-sm font-normal text-gray-600">({answeredCount} answered)</span>
        </p>
        <p
          className={`rounded-lg px-3 py-1 font-mono text-lg font-semibold ${
            remaining < 5 * 60_000 ? "bg-red-50 text-red-800" : "bg-gray-100 text-gray-900"
          }`}
          aria-label={`Time left ${clock(remaining)}`}
        >
          {clock(remaining)}
        </p>
      </div>

      <p className="mt-4 text-lg font-semibold text-gray-900">{q.question}</p>
      <div role="radiogroup" aria-label={`Question ${attempt.current + 1}`} className="mt-3">
        {q.options.map((opt, i) => {
          const chosen = attempt.answers[q.id] === i;
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={chosen}
              onClick={() => update({ ...attempt, answers: { ...attempt.answers, [q.id]: i } })}
              className={`mb-2 block w-full rounded-lg border p-3 text-left transition ${
                chosen ? "border-primary-500 bg-primary-50" : "border-gray-200 bg-white hover:bg-gray-50"
              }`}
            >
              <span className="flex gap-3">
                <span className="flex-shrink-0 font-semibold text-gray-500">{String.fromCharCode(65 + i)}.</span>
                <span className="flex-1 text-gray-800">{opt}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => go(attempt.current - 1)}
          disabled={attempt.current === 0}
          className="rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-800 disabled:opacity-40"
        >
          ← Previous
        </button>
        <button
          type="button"
          onClick={() => go(attempt.current + 1)}
          disabled={attempt.current === qs.length - 1}
          className="rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-800 disabled:opacity-40"
        >
          Next →
        </button>
        <button
          type="button"
          onClick={() =>
            update({
              ...attempt,
              flagged: flagged ? attempt.flagged.filter((id) => id !== q.id) : [...attempt.flagged, q.id],
            })
          }
          aria-pressed={flagged}
          className={`rounded-lg border px-4 py-2 font-medium ${
            flagged ? "border-amber-500 bg-amber-50 text-amber-900" : "border-gray-300 text-gray-800"
          }`}
        >
          {flagged ? "⚑ Flagged" : "⚐ Flag for review"}
        </button>
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="ml-auto rounded-lg bg-primary-600 px-4 py-2 font-semibold text-white hover:bg-primary-700"
        >
          Submit exam
        </button>
      </div>

      {confirming && (
        <div role="alertdialog" aria-label="Submit the exam?" className="mt-4 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4">
          <p className="font-semibold text-gray-900">Submit now?</p>
          <p className="mt-1 text-sm text-gray-700">
            {qs.length - answeredCount} unanswered · {attempt.flagged.length} flagged. An unanswered question is scored
            as wrong.
          </p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={finish} className="rounded-lg bg-primary-600 px-4 py-2 font-semibold text-white">
              Submit
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-800"
            >
              Keep working
            </button>
          </div>
        </div>
      )}

      <details className="mt-5">
        <summary className="cursor-pointer text-sm font-semibold text-primary-700">Jump to a question</summary>
        <div className="mt-3 grid grid-cols-8 gap-1.5 sm:grid-cols-10 md:grid-cols-12">
          {qs.map((item, i) => {
            const isAnswered = attempt.answers[item.id] !== undefined;
            const isFlagged = attempt.flagged.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Question ${i + 1}${isAnswered ? ", answered" : ""}${isFlagged ? ", flagged" : ""}`}
                aria-current={i === attempt.current ? "true" : undefined}
                className={`rounded-md border py-1 text-sm ${
                  i === attempt.current
                    ? "border-primary-600 ring-2 ring-primary-300"
                    : isFlagged
                    ? "border-amber-400 bg-amber-50"
                    : isAnswered
                    ? "border-primary-200 bg-primary-50"
                    : "border-gray-200 bg-white"
                }`}
              >
                {i + 1}
                {isFlagged ? "⚑" : ""}
              </button>
            );
          })}
        </div>
      </details>
    </div>
  );
}
