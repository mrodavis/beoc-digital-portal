import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { PAPER_TRADING_LAB_URL } from "@/lib/paper-trading";

export const metadata: Metadata = {
  title: "Paper Trading Lab · BEOC Digital Skills Portal",
  description:
    "Practice investing with pretend money. Learn stocks, orders, funds and spreading risk first, then shorting and options.",
};

const BASICS = [
  ["Buy a stock", "What a share is, and the most you can lose on one."],
  ["Use limit and stop orders", "Set the price you will accept, and see why a stop is not a promise."],
  ["Invest in a fund", "Own many investments at once, and find out what fees take."],
  ["Invest on a schedule", "Put in the same amount every month without guessing the best day."],
  ["Spread your risk", "Keep one bad company from sinking your account."],
];

const ADVANCED = [
  ["Short a stock", "Profit when a price falls, with a loss that has no limit."],
  ["Buy a call option", "Pay for the right to buy at a set price."],
  ["Protect shares with a put", "Use an option like insurance."],
  ["Sell a covered call", "Get paid now and give up some of the upside."],
  ["Sell a cash-secured put", "Get paid to promise you will buy."],
];

const STEPS = [
  ["Open the lab", "There is no account to make. You start with $10,000 in pretend money."],
  ["Do the first lesson", "Go to Learn, read the lesson, set up the trade, then answer one question."],
  ["Move time forward", "Jump ahead a day, a week or a month to see what your choices did."],
];

// Written before the build only when the lab has a price source.
const REAL = existsSync(join(process.cwd(), "public/paper-trading/real-prices.json"));

const FAQ = [
  [
    "Is any of this real?",
    REAL
      ? "The money is always pretend. The lab opens with invented companies and prices made by a computer. A class code that starts with R switches to real companies and their real past prices, over about two years. Nothing in the lab is investment advice."
      : "No. The money is pretend, the companies are invented and a computer makes the prices. Nothing in the lab is investment advice.",
  ],
  ...(REAL
    ? [
        [
          "Which year am I trading in?",
          "With real companies, the lab hides the dates so nobody trades on what they remember. When you are done, open Results and press Show the real dates.",
        ],
      ]
    : []),
  [
    "My instructor gave me a class code. Where does it go?",
    "Open Results, find Start a new market, and type the code. Include the letter at the end if there is one. Starting a new market erases the account you have now.",
  ],
  [
    "Why can't I see shorting and options?",
    "They open after you finish the five basic lessons. If your instructor's code ends in B, your class is working on the basics only.",
  ],
  [
    "Will my work be here tomorrow?",
    "Yes, on the same computer and browser, unless its browsing data is cleared. On a shared or classroom computer, open Results and use Copy save code before you leave. Paste it on the next computer to pick up where you stopped.",
  ],
  [
    "How do I turn in my work?",
    "Open Results, type your name and press Copy results. Paste it where your instructor asks for it.",
  ],
];

function Lessons({ items }: { items: string[][] }) {
  return (
    <ul className="mt-5 divide-y divide-ink-line">
      {items.map(([title, body]) => (
        <li key={title} className="py-3.5">
          <h3 className="font-semibold text-ink">{title}</h3>
          <p className="mt-1 leading-relaxed text-ink-soft">{body}</p>
        </li>
      ))}
    </ul>
  );
}

export default function PaperTradingPage() {
  return (
    <div className="container-x py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-ink">Paper Trading Lab</span>
      </nav>

      <section className="rounded-[24px] bg-ink p-8 text-white md:p-12">
        <h1 className="font-display text-4xl font-bold md:text-5xl">Paper Trading Lab</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#B9C3D6]">
          Learn how investing works by doing it with pretend money. Buy stocks and funds, see what can go wrong, and
          compare your choices with a simple index fund.
        </p>
        {/* A plain link: the lab is a standalone page in /public, not a Next route. */}
        <a
          href={PAPER_TRADING_LAB_URL}
          className="mt-8 inline-block rounded-[14px] bg-white px-6 py-4 font-semibold text-ink transition-colors hover:bg-slate-100"
        >
          Open the lab
        </a>
      </section>

      <section className="pt-14" aria-labelledby="start">
        <h2 id="start" className="text-3xl font-bold text-ink">
          How to start
        </h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {STEPS.map(([title, body], i) => (
            <li key={title} className="surface p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary-600 font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-4 pt-14 md:grid-cols-2">
        <div className="surface p-6 md:p-8">
          <h2 className="text-2xl font-bold text-ink">The basics</h2>
          <Lessons items={BASICS} />
        </div>
        <div className="surface p-6 md:p-8">
          <h2 className="text-2xl font-bold text-ink">Advanced</h2>
          <p className="mt-2 text-ink-soft">Opens when you finish the basics. These trades can lose money faster.</p>
          <Lessons items={ADVANCED} />
        </div>
      </section>

      <section className="pt-14" aria-labelledby="help">
        <h2 id="help" className="text-3xl font-bold text-ink">
          Common questions
        </h2>
        <div className="surface mt-6 divide-y divide-ink-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group p-5">
              <summary className="cursor-pointer list-none font-semibold text-ink">
                <span aria-hidden="true" className="mr-2 inline-block text-primary-600 transition-transform group-open:rotate-90">
                  ›
                </span>
                {q}
              </summary>
              <p className="mt-3 max-w-3xl pl-5 leading-relaxed text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="surface mt-14 p-6 md:p-8" aria-labelledby="instructors">
        <h2 id="instructors" className="text-2xl font-bold text-ink">
          For instructors
        </h2>
        <ol className="mt-4 max-w-3xl list-decimal space-y-2 pl-6 leading-relaxed text-ink-soft marker:font-semibold">
          <li>In the lab, open Results, then For instructors: make a class code.</li>
          <li>
            Choose who sees shorting and options. A code ending in A opens everything, a code ending in B stays on the
            basics, and a code with no letter opens the advanced lessons after the basics.
          </li>
          <li>Pick a type of market: steady, choppy, a crash, or a boom that goes bust. Students are not told which.</li>
          {REAL && (
            <li>
              To use real companies, change Companies to real past prices first, then pick a period: 2018 to 2019, the
              2020 crash, the 2022 slide, or 2023 to 2024. The code will start with R.
            </li>
          )}
          <li>Give the class the code. Everyone who enters it gets the same prices and news.</li>
          <li>
            Collect the results summary from each student. It shows the class code, so you can check that everyone used
            the one you gave.
          </li>
        </ol>
      </section>
    </div>
  );
}
