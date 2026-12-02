import type { Metadata } from "next";
import Link from "next/link";
import {
  WORKSPACE_OPEN_CLASS_CODE,
  WORKSPACE_PATHS,
  WORKSPACE_SCENARIOS,
  WORKSPACE_SIMULATOR_URL,
  workspaceSignInUrl,
  workspaceSignUpUrl,
} from "@/lib/workspace-simulator";

export const metadata: Metadata = {
  title: "Workspace Simulator · BEOC Digital Skills Portal",
  description:
    "How to join your class in the Workspace Simulator, what you will practice on task boards, in a CRM, an inbox and a calendar, how scenarios are graded, and what to do when something goes wrong.",
};

const host = WORKSPACE_SIMULATOR_URL.replace(/^https?:\/\//, "");

const STEPS = [
  {
    title: "Get your class code",
    body: "Your instructor gives each class its own code. It looks like XXXX-XXXX and is posted in Brightspace or written on the board. Capital or lowercase letters both work.",
  },
  {
    title: "Create your account",
    body: `Go to ${host}/signup, enter the code, and check that the class shown is yours. Then enter your name the way your instructor knows it, your email, and a password of at least 10 characters.`,
  },
  {
    title: "Start an assignment",
    body: "You land on your Home page with your class assignments. Press Start, read the briefing, then press Start scenario. You get a fresh copy of the practice company for every attempt.",
  },
];

const TOOLS = [
  {
    name: "Task boards",
    body: "Lists and cards, the way Trello-style boards work: owners, labels, due dates, checklists and comments. Drag cards between lists, or move them from the card's menu.",
  },
  {
    name: "CRM",
    body: "Contacts, companies, a deal pipeline and support tickets, the way HubSpot-style CRMs work. Every record has a timeline of notes, calls, emails, meetings and tasks.",
  },
  {
    name: "Inbox",
    body: "Customers, vendors and coworkers email you during a scenario. Read, reply and archive. New messages arrive in response to what you do.",
  },
  {
    name: "Calendar",
    body: "A shared company calendar with week and month views. Schedule, move and cancel events, invite coworkers, book rooms, and check someone's day before you offer a time. Double-bookings are flagged.",
  },
];

const COMPANIES = [
  {
    name: "Harborline Builders",
    body: "A general contractor in Freeport, NY. You run the front office: new leads, job schedules, suppliers and customer follow-up.",
  },
  {
    name: "Brightwater Family Medicine",
    body: "The business side of a family medicine practice: vendors, referral partners, employer services and office projects. Patient records live in the EHR, never in these tools.",
  },
];

const FAQ = [
  {
    q: "It says my class code wasn't recognized.",
    a: "Check the code with your instructor. Letters and numbers that look alike (O and 0, I, L and 1) are never used, so if you see one, it is the other. If the class was closed or its code was changed, your instructor can give you the new one.",
  },
  {
    q: "It says my email can't be used for a new account.",
    a: "You already have an account. Sign in instead. If you are joining a second class, enter its code on your account page in the simulator.",
  },
  {
    q: "I forgot my password.",
    a: "Choose Forgot password? on the sign-in page and enter your email. The reset link works once, for 1 hour; check your spam folder if it doesn't arrive. If you can't get to your email, your instructor can set a temporary password for you.",
  },
  {
    q: "It says I've made too many attempts.",
    a: "After 10 wrong passwords, sign-in for that account pauses for 15 minutes. Wait it out, then try again.",
  },
  {
    q: "I made a mess of a scenario. Can I start over?",
    a: "Yes. While an attempt is in progress, choose Start over in the yellow bar at the top. You get a fresh copy of the company, and only your work after the restart is scored. Your instructor can still see everything.",
  },
  {
    q: "Can I use the simulator in Spanish?",
    a: "Yes. Choose Español on the sign-in page, in the top bar or at the bottom of the workspace menu. The screens switch to Spanish; the emails and records inside each scenario stay in English, as they would at an English-speaking office.",
  },
  {
    q: "Which device should I use?",
    a: "A laptop or desktop with a current Chrome, Edge or Safari works best, like most office software. It also works on a tablet.",
  },
];

export default function WorkspaceSimulatorGuidePage() {
  return (
    <div className="container mx-auto max-w-7xl px-4 py-12">
      <div className="mb-6 text-sm text-gray-500">
        <Link href="/" className="hover:text-gray-900">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/learning-paths/office-assistant" className="hover:text-gray-900">
          Office Assistant
        </Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-gray-900">Workspace Simulator</span>
      </div>

      <div className="mb-12 overflow-hidden rounded-2xl border border-slate-300 shadow-md">
        <div className="bg-[#1f3d38] p-8 text-white md:p-12">
          <p className="mb-3 text-sm font-semibold text-[#d7e3df]">Student guide</p>
          <h1 className="mb-4 text-4xl font-bold md:text-5xl">Workspace Simulator</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-[#d7e3df] md:text-xl">
            The task boards, CRM and inbox that offices run on, set inside two practice companies. You get a
            workday&rsquo;s worth of real office work, and your instructor sees every step you took, in order.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={workspaceSignUpUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-[#17302c] transition-colors hover:bg-slate-100"
            >
              Join your class
            </a>
            <a
              href={workspaceSignInUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[#3a5c56] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#2c4f49]"
            >
              Sign in
            </a>
          </div>
          <p className="mt-4 text-sm text-[#d7e3df]">
            The simulator opens at <span className="font-mono text-white">{host}</span> in a new tab.
          </p>
        </div>
      </div>

      <section className="mb-14" aria-labelledby="start">
        <h2 id="start" className="mb-6 text-3xl font-bold text-gray-900">
          Getting in, the first time
        </h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">{step.title}</h3>
              <p className="leading-relaxed text-gray-600">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Not in a class? Practice on your own.</h3>
            <p className="mt-1 max-w-2xl leading-relaxed text-gray-600">
              Join the open BEOCdigital class with code{" "}
              <span className="font-mono font-semibold text-gray-900">{WORKSPACE_OPEN_CLASS_CODE}</span>. Every scenario
              is assigned, with up to 10 attempts each.
            </p>
          </div>
          <a
            href={workspaceSignUpUrl(WORKSPACE_OPEN_CLASS_CODE)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-lg bg-primary-600 px-5 py-2.5 text-center font-semibold text-white transition-colors hover:bg-primary-700"
          >
            Join the open class
          </a>
        </div>
        <p className="mt-6 rounded-xl border-l-4 border-blue-400 bg-blue-50 p-4 leading-relaxed text-gray-800">
          After the first time, just sign in with your email and password. You can change your password any time
          under <span className="font-semibold">Your account</span> in the simulator.
        </p>
      </section>

      <section className="mb-14" aria-labelledby="practice">
        <h2 id="practice" className="mb-2 text-3xl font-bold text-gray-900">
          What you will practice
        </h2>
        <p className="mb-6 max-w-3xl text-gray-600">
          Four tools that show up in almost every office, whatever the industry.
        </p>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {TOOLS.map((tool) => (
            <div key={tool.name} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-xl font-bold text-gray-900">{tool.name}</h3>
              <p className="leading-relaxed text-gray-600">{tool.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14" aria-labelledby="companies">
        <h2 id="companies" className="mb-2 text-3xl font-bold text-gray-900">
          The practice companies
        </h2>
        <p className="mb-6 max-w-3xl text-gray-600">
          Both are fictional. Each one has its own team, boards, customers, vendors and pipeline. Besides graded
          scenarios, you have a practice copy of each company that is never graded, so you can explore and
          experiment.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {COMPANIES.map((c) => (
            <div key={c.name} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-2 text-xl font-bold text-gray-900">{c.name}</h3>
              <p className="leading-relaxed text-gray-600">{c.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <a
            href={workspaceSignInUrl(WORKSPACE_PATHS.practiceHarborline)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary-700 underline-offset-2 hover:underline"
          >
            Practice at Harborline Builders
          </a>
          <a
            href={workspaceSignInUrl(WORKSPACE_PATHS.practiceBrightwater)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary-700 underline-offset-2 hover:underline"
          >
            Practice at Brightwater Family Medicine
          </a>
        </div>
      </section>

      <section className="mb-14" aria-labelledby="graded">
        <h2 id="graded" className="mb-2 text-3xl font-bold text-gray-900">
          The graded scenarios
        </h2>
        <p className="mb-6 max-w-3xl text-gray-600">
          Your instructor assigns these to your class, with a due date and a set number of attempts. They appear
          on your Home page.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-700">
              <tr>
                <th className="px-4 py-3 font-semibold">Scenario</th>
                <th className="px-4 py-3 font-semibold">Company</th>
                <th className="px-4 py-3 font-semibold">Tools</th>
                <th className="px-4 py-3 font-semibold">About</th>
                <th className="px-4 py-3 font-semibold">What you do</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {WORKSPACE_SCENARIOS.map((s) => (
                <tr key={s.id} className="align-top">
                  <td className="px-4 py-3 font-medium text-gray-900">{s.title}</td>
                  <td className="px-4 py-3 text-gray-700">{s.company}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-700">{s.focus}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-gray-700">{s.minutes} min</td>
                  <td className="px-4 py-3 leading-relaxed text-gray-600">{s.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-14 grid gap-6 lg:grid-cols-2" aria-labelledby="grading">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 id="grading" className="mb-4 text-2xl font-bold text-gray-900">
            How your work is graded
          </h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex gap-3">
              <span aria-hidden="true" className="font-bold text-primary-600">✓</span>
              <span>
                The simulator checks what you finished with: the right records, linked to each other, with the right
                stages, dates and owners. A duplicate contact or a task with no owner counts against you.
              </span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true" className="font-bold text-primary-600">✓</span>
              <span>
                It also checks the order of some steps. Searching the CRM before you add someone counts; searching
                afterwards does not.
              </span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true" className="font-bold text-primary-600">✓</span>
              <span>
                Some steps are critical. Missing one fails the attempt even when everything else is right. Passing
                takes 80% with no critical misses.
              </span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true" className="font-bold text-primary-600">✓</span>
              <span>
                When you choose <span className="font-semibold">Complete scenario</span>, you see your score, what
                you missed and why it matters. Your instructor can review every step you took, with the time of each
                one.
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-xl border-l-4 border-amber-400 bg-amber-50 p-6">
          <h2 className="mb-4 text-2xl font-bold text-gray-900">Work like it is real</h2>
          <ul className="space-y-3 text-gray-800">
            <li>
              <span className="font-semibold">Everything in the companies is fictional.</span> Never type information
              about a real person into the simulator: not yourself, not family, not anyone from work.
            </li>
            <li>
              <span className="font-semibold">Patient information never goes in a CRM.</span> At Brightwater, you
              handle the business side only. In a real practice, patient records belong in the EHR.
            </li>
            <li>
              <span className="font-semibold">Your login is yours.</span> Don&rsquo;t share it or work under someone
              else&rsquo;s. Sign out when you leave a shared computer.
            </li>
          </ul>
        </div>
      </section>

      <section className="mb-14" aria-labelledby="help">
        <h2 id="help" className="mb-6 text-3xl font-bold text-gray-900">
          When something goes wrong
        </h2>
        <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white shadow-sm">
          {FAQ.map((item) => (
            <details key={item.q} className="group p-5">
              <summary className="cursor-pointer list-none font-semibold text-gray-900">
                <span className="mr-2 inline-block text-primary-600 transition-transform group-open:rotate-90">›</span>
                {item.q}
              </summary>
              <p className="mt-3 pl-5 leading-relaxed text-gray-700">{item.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-4 text-xs text-gray-500">
          The Workspace Simulator is an original educational application. It is not affiliated with, endorsed by, or
          certified by Atlassian (Trello), HubSpot, or any other software vendor.
        </p>
      </section>

      <section aria-labelledby="instructors" className="rounded-xl border border-gray-200 bg-gray-50 p-6 md:p-8">
        <h2 id="instructors" className="mb-3 text-2xl font-bold text-gray-900">
          For instructors
        </h2>
        <ol className="list-decimal space-y-2 pl-6 text-gray-700 marker:font-semibold">
          <li>
            Sign in and open <span className="font-semibold">Classes</span>, then{" "}
            <span className="font-semibold">New class</span>. The track decides which scenarios you can assign:
            office administration (both companies), medical office (Brightwater) or construction office
            (Harborline).
          </li>
          <li>
            Share the join link from the class page: <span className="font-mono text-sm">{host}/signup?code=XXXX-XXXX</span>.
            It fills the code in for students.
          </li>
          <li>
            Assign scenarios from the class page with a due date and an attempt limit. The roster shows each
            student&rsquo;s best score. Select a score for the rule-by-rule result and the step-by-step timeline.
          </li>
          <li>
            From an attempt, you can open the student&rsquo;s workspace read only to see exactly what they did, or
            reopen the attempt for a fresh try. From the roster, you can set a temporary password for a student who
            can&rsquo;t reach their email.
          </li>
          <li>
            Download the roster&rsquo;s results as a spreadsheet, or as a file you can import straight into
            Brightspace grades. The steps are on the class page.
          </li>
        </ol>
        <a
          href={workspaceSignInUrl(WORKSPACE_PATHS.home)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block rounded-lg bg-primary-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-primary-700"
        >
          Instructor sign in
        </a>
      </section>
    </div>
  );
}
