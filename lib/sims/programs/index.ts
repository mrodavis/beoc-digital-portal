import type { SimDefinition } from "@/types/sim";
import { medicalAssistingSims, patientCareTechSims } from "./clinical";
import { medicalBillingSims } from "./medical-billing";
import { collegePrepSims, emtSims, esolSims, hseSims, oshaSims, pharmacySims, securitySims, tourismSims } from "./workplace";

/** Practice sims for the career programs, keyed by program slug. */
export const programSims: Record<string, Record<string, SimDefinition[]>> = {
  "medical-billing-coding": medicalBillingSims,
  "medical-assisting": medicalAssistingSims,
  "patient-care-technician": patientCareTechSims,
  "pharmacy-technician": pharmacySims,
  "college-preparation": collegePrepSims,
  "high-school-equivalency": hseSims,
  "tourism-hospitality": tourismSims,
  "osha-30": oshaSims,
  "security-guard": securitySims,
  emt: emtSims,
  esol: esolSims,
};
