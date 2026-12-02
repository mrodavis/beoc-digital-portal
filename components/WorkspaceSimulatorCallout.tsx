import Link from "next/link";
import { WORKSPACE_SIMULATOR_GUIDE_PATH, workspaceSignInUrl, workspaceSignUpUrl } from "@/lib/workspace-simulator";

/**
 * The Workspace Simulator's front door on a portal page. Used on the Office
 * Assistant path and the programs whose students practice office tools.
 */
export default function WorkspaceSimulatorCallout({
  heading = "Practice in the Workspace Simulator",
  text = "Work the task boards, CRM, inbox and calendar that offices run on, at two practice companies: a general contractor and a family medicine practice's business office. Graded scenarios show your instructor every step you took.",
  className = "",
}: {
  heading?: string;
  text?: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-slate-300 shadow-md ${className}`}>
      <div className="grid gap-6 bg-[#1f3d38] p-6 text-white md:grid-cols-[1fr_auto] md:items-center md:p-8">
        <div>
          <h2 className="mb-2 text-2xl font-bold">{heading}</h2>
          <p className="max-w-2xl leading-relaxed text-[#d7e3df]">{text}</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row md:flex-col">
          <a
            href={workspaceSignUpUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-white px-5 py-2.5 text-center font-semibold text-[#17302c] transition-colors hover:bg-slate-100"
          >
            Join your class
          </a>
          <a
            href={workspaceSignInUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-[#3a5c56] px-5 py-2.5 text-center font-semibold text-white transition-colors hover:bg-[#2c4f49]"
          >
            Sign in
          </a>
          <Link
            href={WORKSPACE_SIMULATOR_GUIDE_PATH}
            className="px-5 py-1 text-center text-sm font-medium text-[#d7e3df] underline-offset-2 hover:text-white hover:underline"
          >
            Student guide
          </Link>
        </div>
      </div>
    </div>
  );
}
