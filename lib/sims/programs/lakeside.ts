import type { EhrClaim, EhrCoverage, EhrEncounter, EhrLine, EhrPatient, EhrPayer } from "@/components/sim/apps/ehr/types";
import { PAYERS, practice, SIGNED } from "../ehr/practice";

/**
 * Lakeside Medical Associates: the practice the Medical Billing and Coding
 * and Medical Assisting programs use in their lessons. It runs the same
 * training EHR (Northstar EHR) as the Intro to EHR course, with the same
 * providers and payers. Everyone here is synthetic; phone numbers use the
 * 555-01xx range reserved for fiction.
 */

export const LAKESIDE = "Lakeside Medical Associates";

export const KESTREL: EhrPayer = {
  id: "PAY5",
  name: "Kestrel Health Plan",
  kind: "Commercial",
  filingDays: 90,
  claimsAddress: "Claims, PO Box 4410, Albany, NY 12201",
  phone: "(800) 555-0147",
  color: "#6d28d9",
};

/** Fee schedule for the codes these sims use (matches the training code set). */
export const FEE: Record<string, number> = {
  "99202": 120, "99203": 185, "99204": 275, "99205": 360, "99211": 45, "99212": 95, "99213": 150, "99214": 220, "99215": 310,
  "10060": 250, "12001": 210, "20610": 180, "36415": 15, "71046": 110, "72148": 1200, "73110": 115, "73600": 95, "73721": 1150,
  "80048": 35, "80053": 45, "80061": 55, "81002": 15, "83036": 40, "85025": 35, "87880": 30, "90471": 30, "93000": 70, "96372": 40,
  E0114: 65, G0008: 30, G0439: 120, J1885: 8,
};

type Doc = Parameters<typeof practice>[0];

/** A Lakeside practice document; override anything. */
export function lakeside(d: Doc & { department?: string }): Record<string, unknown> {
  return practice({ facility: LAKESIDE, department: "Lakeside Medical Associates (Billing Office)", ...d });
}

type PtOpts = Partial<EhrPatient>;

/** An established patient with signatures on file. */
export function pt(id: string, mrn: string, last: string, first: string, dob: string, sex: string, coverage: EhrCoverage[], o: PtOpts = {}): EhrPatient {
  return {
    id,
    mrn,
    last,
    first,
    dob,
    sex,
    phone: `(718) 555-01${String(10 + Number(id.slice(1)) * 7).slice(-2)}`,
    street: "48 Ocean Parkway",
    city: "Brooklyn",
    state: "NY",
    zip: "11218",
    pcp: "PRV1",
    signatures: { ...SIGNED },
    coverage,
    ...o,
  };
}

/** Primary coverage where the patient is the subscriber, with a matching eligibility record. */
export function selfCov(payer: string, plan: string, last: string, first: string, memberId: string, group: string, o: Partial<EhrCoverage> = {}, elig: Partial<NonNullable<EhrCoverage["elig"]>> = {}): EhrCoverage {
  return {
    priority: 1,
    payer,
    plan,
    subscriber: `${last}, ${first}`,
    relationship: "Self",
    memberId,
    group,
    effective: "01/01/2026",
    copay: "25.00",
    elig: { status: "Active", memberId, plan, effective: "01/01/2026", copay: "25.00", specialist: "40.00", coinsurance: "20%", ...elig },
    ...o,
  };
}

export function ln(id: string, code: string, ptr = "A", o: Partial<EhrLine> = {}): EhrLine {
  return { id, code, ptr, units: 1, fee: FEE[code] ?? 0, ...o };
}

export function enc(id: string, patient: string, provider: string, date: string, note: string, dx: string[], lines: EhrLine[], o: Partial<EhrEncounter> = {}): EhrEncounter {
  return { id, patient, provider, date, note, dx, lines, status: "Open", ...o };
}

/** A draft claim built straight from a patient's primary coverage. */
export function claim(id: string, p: EhrPatient, provider: string, dos: string, dx: string[], lines: EhrLine[], o: Partial<EhrClaim> = {}): EhrClaim {
  const cov = p.coverage?.find((c) => c.priority === 1);
  return {
    id,
    patient: p.id,
    payer: cov?.payer ?? "PAY1",
    provider,
    dos,
    pos: "11",
    memberId: cov?.memberId ?? "",
    group: cov?.group,
    insured: cov?.subscriber ?? `${p.last}, ${p.first}`,
    relationship: cov?.relationship ?? "Self",
    dx,
    lines,
    status: "Draft",
    history: [`10/19/2026 16:40 Claim created`],
    ...o,
  };
}

export { PAYERS, SIGNED };
