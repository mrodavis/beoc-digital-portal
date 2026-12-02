/**
 * The Workspace Simulator: where it lives and how the portal links into it.
 *
 * Like the EHR Simulator, it is a separate application
 * (github.com/mrodavis/workspace-sim) on its own subdomain with its own
 * accounts. The portal sends learners to its sign-in, or to sign-up with the
 * class code their instructor gives them. Deep links use `/login?next=<page>`,
 * which the simulator honors for paths inside `/app`.
 *
 * Override the host with NEXT_PUBLIC_WORKSPACE_SIMULATOR_URL (no trailing slash).
 */

export const WORKSPACE_SIMULATOR_URL = (
  process.env.NEXT_PUBLIC_WORKSPACE_SIMULATOR_URL ?? "https://workspace.beocdigital.org"
).replace(/\/+$/, "");

/**
 * The open, self-paced BEOCdigital class: every scenario assigned, for
 * learners who aren't in an instructor-led class.
 */
export const WORKSPACE_OPEN_CLASS_CODE = "JHUH-MT63";

/** The portal's own student guide. */
export const WORKSPACE_SIMULATOR_GUIDE_PATH = "/workspace-simulator";

export function workspaceSignInUrl(path?: string): string {
  if (!path || path === "/app") return `${WORKSPACE_SIMULATOR_URL}/login`;
  return `${WORKSPACE_SIMULATOR_URL}/login?next=${encodeURIComponent(path)}`;
}

export function workspaceSignUpUrl(code?: string): string {
  return code
    ? `${WORKSPACE_SIMULATOR_URL}/signup?code=${encodeURIComponent(code)}`
    : `${WORKSPACE_SIMULATOR_URL}/signup`;
}

export const WORKSPACE_PATHS = {
  home: "/app",
  practiceHarborline: "/app/practice/harborline",
  practiceBrightwater: "/app/practice/brightwater",
  account: "/app/account",
} as const;

export interface WorkspaceScenario {
  id: string;
  title: string;
  company: "Harborline Builders" | "Brightwater Family Medicine";
  focus: string;
  minutes: number;
  summary: string;
}

/** The graded scenarios. Titles match the simulator exactly. */
export const WORKSPACE_SCENARIOS: WorkspaceScenario[] = [
  {
    id: "hl-new-lead",
    title: "New lead: kitchen estimate request",
    company: "Harborline Builders",
    focus: "CRM",
    minutes: 15,
    summary: "Turn a website inquiry into a clean CRM record, a deal, a site-visit task and a confirmation email.",
  },
  {
    id: "hl-tile-delay",
    title: "Job board: materials delay",
    company: "Harborline Builders",
    focus: "Boards and CRM",
    minutes: 15,
    summary: "Update the job board when a supplier pushes a delivery, then make sure the customer hears it from you.",
  },
  {
    id: "hl-warranty",
    title: "Warranty callback ticket",
    company: "Harborline Builders",
    focus: "CRM",
    minutes: 20,
    summary: "Handle an unhappy past customer: find her record, open a ticket, call back, dispatch the repair and confirm.",
  },
  {
    id: "hl-reschedule",
    title: "Calendar: reschedule a site visit",
    company: "Harborline Builders",
    focus: "Calendar and CRM",
    minutes: 15,
    summary: "Move a customer's site visit to a time that works for her and the estimator, without double-booking anyone.",
  },
  {
    id: "bw-onboarding",
    title: "New hire onboarding card",
    company: "Brightwater Family Medicine",
    focus: "Boards",
    minutes: 15,
    summary: "Build a complete onboarding card for a new medical assistant and coordinate with IT.",
  },
  {
    id: "bw-flu-clinic",
    title: "Employer flu clinic inquiry",
    company: "Brightwater Family Medicine",
    focus: "CRM",
    minutes: 20,
    summary: "Work an employer inquiry from first email to a priced deal, then keep it accurate when the numbers change.",
  },
  {
    id: "bw-short-shipment",
    title: "Short supply shipment",
    company: "Brightwater Family Medicine",
    focus: "Boards and CRM",
    minutes: 25,
    summary: "Chase a vendor about a short delivery with a ticket, a logged call and a follow-up, while keeping the board current.",
  },
  {
    id: "bw-lunch-learn",
    title: "Calendar: book a lunch and learn",
    company: "Brightwater Family Medicine",
    focus: "Calendar and CRM",
    minutes: 20,
    summary: "Find an open Tuesday or Thursday lunch in April, book the room and the right people, and confirm with the visitor.",
  },
];
