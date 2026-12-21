import type { SimDefinition } from "@/types/sim";
import { claim, enc, FEE, KESTREL, lakeside, ln, PAYERS, pt, selfCov } from "./lakeside";

/**
 * Medical Billing and Coding: hands-on practice in the training EHR, one or
 * two sims per lesson in Modules 3 to 8. Everything happens at Lakeside
 * Medical Associates, the practice the lessons use.
 */

const BILLING = { user: "student", name: "BEOC Student", role: "Billing", signedIn: true };
const CODER = { user: "student", name: "BEOC Student", role: "Coding", signedIn: true };
const FRONT = { user: "student", name: "BEOC Student", role: "Front Desk", signedIn: true };

/* ------------------------------------------------------------------ */
/* Module 3: ICD-10-CM                                                 */
/* ------------------------------------------------------------------ */

const brooks = pt("P1", "3101442", "Brooks", "Nadia", "06/14/1988", "Female", [selfCov("PAY1", "Gold PPO", "Brooks", "Nadia", "ENH51120847", "LMA-2026")]);
const osei = pt("P2", "3101587", "Osei", "Victor", "11/02/1969", "Male", [selfCov("PAY2", "Silver HMO", "Osei", "Victor", "AFH418820365", "LMA-7730")]);
const park = pt("P3", "3101603", "Park", "Lila", "02/27/1997", "Female", [selfCov("PAY1", "Gold PPO", "Park", "Lila", "ENH51133902", "LMA-2026")]);

const icdStructure: SimDefinition = {
  id: "mbc-m3-complete-codes-1",
  app: "ehr",
  title: "Finish the codes the clearinghouse would reject",
  scenario:
    "You submit claims at Lakeside Medical Associates. Three claims are ready to go except for Box 21. Each diagnosis is a real ICD-10-CM category or subcategory, but none of them is a complete, billable code, so the scrubber holds every claim. Read the documentation in each task, build the complete code, and send the claim.",
  fileName: "Northstar EHR · Lakeside Billing Office",
  minutes: 6,
  initial: lakeside({
    session: BILLING,
    workspaces: ["claims", "encoder"],
    nav: { ws: "claims", sub: "queue" },
    patients: [brooks, osei, park],
    claims: [
      claim("C1", brooks, "PRV2", "10/13/2026", ["S52.5"], [ln("L1", "99213")]),
      claim("C2", osei, "PRV1", "10/14/2026", ["E11"], [ln("L1", "99213"), ln("L2", "83036")]),
      claim("C3", park, "PRV2", "10/15/2026", ["S93.401"], [ln("L1", "99203"), ln("L2", "73600", "A", { mod1: "RT" })]),
    ],
  }),
  tasks: [
    {
      instruction:
        "Claim C1 is Nadia Brooks's 10/13 follow-up. The note reads: \"Colles' fracture of the left wrist, healing as expected. Cast stays on.\" Box 21 A says S52.5. Replace it with the complete code, then submit the claim.",
      hint: "Encoder › ICD-10-CM › Alphabetic Index › type Colles' › S52.53- › Tabular List › S52.532 (left radius) › 7th character D: subsequent encounter, routine healing. Then Claims › Work queue › open C1 › Box 21 A › type S52.532D and press Enter › Submit claim.",
      steps: [{ action: { kind: "type", target: "C1.dx.A", value: "S52.532D" } }, { action: { kind: "command", id: "ehr.claim.submit", value: "C1" } }],
    },
    {
      instruction:
        "Claim C2 is Victor Osei's 10/14 visit: \"Type 2 diabetes, no complications. A1c drawn in the office.\" Box 21 A says E11, a category. Replace it with the complete code and submit the claim.",
      hint: "Encoder › Alphabetic Index › Diabetes › type 2 E11.9 › Tabular List confirms E11.9 has no further characters. Claims › open C2 › Box 21 A › type E11.9 and press Enter › Submit claim.",
      steps: [{ action: { kind: "type", target: "C2.dx.A", value: "E11.9" } }, { action: { kind: "command", id: "ehr.claim.submit", value: "C2" } }],
    },
    {
      instruction:
        "Claim C3 is Lila Park's first visit for a right ankle sprain, the day after she twisted it. Box 21 A says S93.401, which is missing its 7th character. Fix it and submit the claim.",
      hint: "This is active treatment of a new injury: 7th character A, initial encounter. Claims › open C3 › Box 21 A › type S93.401A and press Enter › Submit claim.",
      steps: [{ action: { kind: "type", target: "C3.dx.A", value: "S93.401A" } }, { action: { kind: "command", id: "ehr.claim.submit", value: "C3" } }],
    },
  ],
};

const bell = pt("P1", "3102215", "Bell", "Marcus", "08/30/1961", "Male", [selfCov("PAY1", "Gold PPO", "Bell", "Marcus", "ENH51148230", "LMA-2026")]);
const mensah = pt("P2", "3102240", "Mensah", "Grace", "04/18/1994", "Female", [selfCov("PAY2", "Silver HMO", "Mensah", "Grace", "AFH418835107", "LMA-7730")]);

const icdGuidelines: SimDefinition = {
  id: "mbc-m3-index-tabular-1",
  app: "ehr",
  title: "Index first, then the Tabular List, every time",
  scenario:
    "You code at Lakeside Medical Associates. Two encounters are waiting. On the first, the Alphabetic Index gets you to the right code, but the Tabular List carries an instruction you must follow. On the second, someone coded from the intake form instead of the provider's note, and the Tabular List says the two codes cannot appear together.",
  fileName: "Northstar EHR · Lakeside Coding",
  minutes: 6,
  initial: lakeside({
    session: CODER,
    department: "Lakeside Medical Associates (Coding)",
    workspaces: ["charges", "encoder"],
    nav: { ws: "charges", enc: "E1" },
    patients: [bell, mensah],
    encounters: [
      enc(
        "E1",
        "P1",
        "PRV1",
        "10/19/2026",
        "Established patient. Type 2 diabetes with hyperglycemia: A1c 9.8% today. Takes insulin glargine every night (long-term). Plan: increase the nightly dose and recheck in 3 months. MDM: moderate.",
        [],
        [ln("L1", "99214", "")],
      ),
      enc(
        "E2",
        "P2",
        "PRV1",
        "10/19/2026",
        "Established patient. Type 1 diabetes since age 9, on an insulin pump, well controlled. (The intake form says \"type 2\"; the patient confirms type 1.) MDM: low.",
        ["E11.9", "E10.9"],
        [ln("L1", "99213", "B")],
      ),
    ],
  }),
  tasks: [
    {
      instruction: "Code Marcus Bell's diabetes (E1). Start in the Alphabetic Index and confirm the code in the Tabular List before you add it.",
      hint: "Encoder › ICD-10-CM › Alphabetic Index › Diabetes › type 2 › with hyperglycemia E11.65 › Tabular List › E11.65 › Add to encounter.",
      steps: [{ action: { kind: "command", id: "ehr.dx.add", value: "E1:E11.65" } }],
    },
    {
      instruction: "The Tabular List for category E11 has a \"Use additional code\" note. Follow it for Marcus's long-term insulin.",
      hint: "Tabular List › E11 notes › Use additional code to identify control using insulin (Z79.4). Alphabetic Index › Long-term (current) drug therapy › insulin Z79.4 › Add to encounter.",
      steps: [{ action: { kind: "command", id: "ehr.dx.add", value: "E1:Z79.4" } }],
    },
    {
      instruction: "Point Marcus's 99214 line to both diagnoses.",
      hint: "Charges › Bell, Marcus › Charges › line 1 Dx pointer › type AB and press Enter.",
      steps: [{ action: { kind: "type", target: "E1.L1.ptr", value: "AB" } }],
    },
    {
      instruction: "Grace Mensah's encounter (E2) lists both E11.9 and E10.9. Read the Excludes1 note for E11, then remove the code her provider's note does not support.",
      hint: "Encoder › Tabular List › E11 › Excludes1: type 1 diabetes mellitus (E10.-). The note documents type 1. Charges › Mensah, Grace › Diagnoses › click E11.9 › Remove. The pointer on line 1 moves to E10.9 by itself.",
      steps: [{ action: { kind: "command", id: "ehr.dx.remove" }, requires: { selection: "dx:E2:E11.9" }, selectHint: "Click E11.9 in Grace Mensah's diagnosis list first." }],
    },
  ],
};

const ruiz = pt("P1", "3102310", "Ruiz", "Camila", "12/03/1990", "Female", [selfCov("PAY2", "Silver HMO", "Ruiz", "Camila", "AFH418842210", "LMA-7730")]);
const fowler = pt("P2", "3102328", "Fowler", "Harold", "01/16/1955", "Male", [selfCov("PAY3", "Medicare Part B", "Fowler", "Harold", "1EG4TE5MK72", "")]);
const adeyemi = pt("P3", "3102341", "Adeyemi", "Tobi", "07/21/2001", "Male", [selfCov("PAY1", "Gold PPO", "Adeyemi", "Tobi", "ENH51151164", "LMA-2026")]);

const outpatientPractice: SimDefinition = {
  id: "mbc-m3-morning-notes-1",
  app: "ehr",
  title: "Code a morning of outpatient notes",
  scenario:
    "You are a coder at Lakeside Medical Associates. Three notes from this morning need diagnosis codes. In outpatient coding you never code a diagnosis that is only probable or suspected: you code the signs and symptoms instead. Code each note from what the provider documented, and link every service to the right diagnosis.",
  fileName: "Northstar EHR · Lakeside Coding",
  minutes: 7,
  initial: lakeside({
    session: CODER,
    department: "Lakeside Medical Associates (Coding)",
    workspaces: ["charges", "encoder"],
    nav: { ws: "charges", enc: "E1" },
    patients: [ruiz, fowler, adeyemi],
    encounters: [
      enc("E1", "P1", "PRV3", "10/20/2026", "Burning on urination for two days. Urine dipstick done in the office. Probable UTI. Urine culture sent. MDM: low.", [], [ln("L1", "99213", ""), ln("L2", "81002", "")]),
      enc("E2", "P2", "PRV1", "10/20/2026", "Medicare annual wellness visit, subsequent. Health risk assessment reviewed, prevention plan updated. Exam normal. No new problems.", [], [ln("L1", "G0439", "")]),
      enc("E3", "P3", "PRV3", "10/20/2026", "Sore throat and fever (101.2 F) for two days. Rapid strep negative. Throat culture sent. No final diagnosis yet. MDM: low.", [], [ln("L1", "99213", ""), ln("L2", "87880", "")]),
    ],
  }),
  tasks: [
    {
      instruction: "Camila Ruiz (E1): \"Probable UTI\" is not confirmed. Add the code for the symptom that was documented.",
      hint: "Code the symptom, not the probable diagnosis. Encoder › Alphabetic Index › Dysuria R30.0 › Tabular List › Add to encounter.",
      steps: [{ action: { kind: "command", id: "ehr.dx.add", value: "E1:R30.0" } }],
    },
    {
      instruction: "Point both of Camila's lines (the office visit and the urine dipstick) to diagnosis A.",
      hint: "Charges › Ruiz, Camila › Charges › Dx pointer on line 1 and line 2 › type A and press Enter on each.",
      anyOrder: true,
      steps: [{ action: { kind: "type", target: "E1.L1.ptr", value: "A" } }, { action: { kind: "type", target: "E1.L2.ptr", value: "A" } }],
    },
    {
      instruction: "Harold Fowler (E2) had a wellness visit with a normal exam. Add the diagnosis and point the G0439 line to it.",
      hint: "Encoder › Alphabetic Index › Examination › medical (adult) Z00.00 (no abnormal findings) › Add to encounter. Then Charges › Fowler, Harold › line 1 Dx pointer › A.",
      steps: [{ action: { kind: "command", id: "ehr.dx.add", value: "E2:Z00.00" } }, { action: { kind: "type", target: "E2.L1.ptr", value: "A" } }],
    },
    {
      instruction: "Tobi Adeyemi (E3) has no final diagnosis yet. Code both documented symptoms: sore throat first, then fever.",
      hint: "Encoder › Alphabetic Index › Pain(s) › throat R07.0 › Add to encounter. Then Fever R50.9 › Add to encounter.",
      steps: [{ action: { kind: "command", id: "ehr.dx.add", value: "E3:R07.0" } }, { action: { kind: "command", id: "ehr.dx.add", value: "E3:R50.9" } }],
    },
    {
      instruction: "Link Tobi's services: the office visit to both symptoms, the rapid strep test to the sore throat.",
      hint: "Charges › Adeyemi, Tobi › line 1 Dx pointer › type AB › line 2 Dx pointer › type A.",
      anyOrder: true,
      steps: [{ action: { kind: "type", target: "E3.L1.ptr", value: "AB" } }, { action: { kind: "type", target: "E3.L2.ptr", value: "A" } }],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Module 4: CPT and HCPCS                                             */
/* ------------------------------------------------------------------ */

const whitfield = pt("P1", "3103018", "Whitfield", "Dorothy", "09/09/1958", "Female", [selfCov("PAY1", "Gold PPO", "Whitfield", "Dorothy", "ENH51160033", "LMA-2026")], { problems: ["I10"] });
const ncube = pt("P2", "3103024", "Ncube", "Thabo", "03/05/1979", "Male", [selfCov("PAY2", "Silver HMO", "Ncube", "Thabo", "AFH418850921", "LMA-7730")], { problems: ["E11.9", "I10"] });
const castillo = pt("P3", "3103037", "Castillo", "Rafael", "10/30/1985", "Male", [selfCov("PAY1", "Gold PPO", "Castillo", "Rafael", "ENH51160412", "LMA-2026")]);
const lindqvist = pt("P4", "3103041", "Lindqvist", "Ingrid", "05/12/1949", "Female", [selfCov("PAY3", "Medicare Part B", "Lindqvist", "Ingrid", "3RT8QH2NA41", "")], { problems: ["I48.91", "E78.5"] });

const emLevels: SimDefinition = {
  id: "mbc-m4-em-levels-1",
  app: "ehr",
  title: "Check each office visit level against the note",
  scenario:
    "You code a primary care day at Lakeside Medical Associates. The providers marked a level on the superbill for each visit, but the level billed has to match the documentation: medical decision making (MDM) or total time on the date of the visit, whichever the note supports. Check four visits and correct the codes that do not match.",
  fileName: "Northstar EHR · Lakeside Coding",
  minutes: 6,
  initial: lakeside({
    session: CODER,
    department: "Lakeside Medical Associates (Coding)",
    workspaces: ["charges", "encoder"],
    nav: { ws: "charges", enc: "E1" },
    patients: [whitfield, ncube, castillo, lindqvist],
    encounters: [
      enc("E1", "P1", "PRV1", "10/20/2026", "Established patient. Hypertension, stable on lisinopril. Refill sent. No tests ordered. MDM: low (one stable chronic illness).", ["I10"], [ln("L1", "99214")]),
      enc("E2", "P2", "PRV3", "10/20/2026", "New patient. Type 2 diabetes with rising sugars and hypertension: two chronic illnesses, one getting worse. A1c and metabolic panel ordered, new prescription started. MDM: moderate.", ["E11.9", "I10"], [ln("L1", "99203", "AB")]),
      enc("E3", "P3", "PRV3", "10/20/2026", "Established patient. Insect bite on the forearm, no signs of infection. Reassurance and home care. MDM: straightforward. (Diagnosis coded separately.)", [], [ln("L1", "99213", "")]),
      enc("E4", "P4", "PRV1", "10/20/2026", "Established patient. Atrial fibrillation and high cholesterol follow-up. Long discussion of anticoagulation options with the patient and her daughter. Total time on the date of the encounter: 42 minutes.", ["I48.91", "E78.5"], [ln("L1", "99214", "AB")]),
    ],
  }),
  tasks: [
    {
      instruction: "Dorothy Whitfield (E1) was marked 99214. Her note documents low MDM for an established patient. Correct the code.",
      hint: "Established patient, low MDM = 99213. Charges › Whitfield, Dorothy › Charges › line 1 CPT/HCPCS › type 99213 and press Enter.",
      steps: [{ action: { kind: "type", target: "E1.L1.code", value: "99213" } }],
    },
    {
      instruction: "Thabo Ncube (E2) was marked 99203. He is a new patient and the note documents moderate MDM. Correct the code.",
      hint: "New patient, moderate MDM = 99204. Charges › Ncube, Thabo › line 1 CPT/HCPCS › type 99204 and press Enter.",
      steps: [{ action: { kind: "type", target: "E2.L1.code", value: "99204" } }],
    },
    {
      instruction: "Rafael Castillo (E3) was marked 99213 for an insect bite with straightforward MDM. Correct the code.",
      hint: "Established patient, straightforward MDM = 99212. Charges › Castillo, Rafael › line 1 CPT/HCPCS › type 99212 and press Enter.",
      steps: [{ action: { kind: "type", target: "E3.L1.code", value: "99212" } }],
    },
    {
      instruction: "Ingrid Lindqvist (E4) was marked 99214, but her note documents total time. Bill the level the 42 minutes support.",
      hint: "Established patient by time: 99214 needs 30 minutes, 99215 needs 40. 42 minutes supports 99215. Charges › Lindqvist, Ingrid › line 1 CPT/HCPCS › type 99215 and press Enter.",
      steps: [{ action: { kind: "type", target: "E4.L1.code", value: "99215" } }],
    },
  ],
};

const haynes = pt("P1", "3103112", "Haynes", "Jerome", "02/14/1983", "Male", [selfCov("PAY1", "Gold PPO", "Haynes", "Jerome", "ENH51171904", "LMA-2026")]);
const quinn = pt("P2", "3103127", "Quinn", "Maeve", "08/08/1972", "Female", [selfCov("PAY2", "Silver HMO", "Quinn", "Maeve", "AFH418867733", "LMA-7730")]);
const romero = pt("P3", "3103140", "Romero", "Esteban", "11/27/1956", "Male", [selfCov("PAY1", "Gold PPO", "Romero", "Esteban", "ENH51172358", "LMA-2026")]);

const modifiers: SimDefinition = {
  id: "mbc-m4-modifiers-1",
  app: "ehr",
  title: "Add the modifiers that answer the payer's questions",
  scenario:
    "You code at Lakeside Medical Associates. Three claims are coded correctly but would be denied as written: a visit on the same day as a minor procedure, an X-ray repeated after a reduction, and a joint injection given in both knees. Each needs a modifier that tells the payer what happened. Read the scrubber on each claim, add the modifier, and submit.",
  fileName: "Northstar EHR · Lakeside Coding",
  minutes: 6,
  initial: lakeside({
    session: CODER,
    department: "Lakeside Medical Associates (Coding)",
    workspaces: ["claims", "encoder"],
    nav: { ws: "claims", sub: "queue" },
    patients: [haynes, quinn, romero],
    claims: [
      claim("C1", haynes, "PRV1", "10/16/2026", ["S61.411A", "J45.20"], [ln("L1", "12001", "A"), ln("L2", "99213", "B")]),
      claim("C2", quinn, "PRV2", "10/16/2026", ["S52.531A"], [ln("L1", "73110", "A", { mod1: "RT" }), ln("L2", "73110", "A")]),
      claim("C3", romero, "PRV2", "10/16/2026", ["M17.0"], [ln("L1", "20610", "A")]),
    ],
  }),
  tasks: [
    {
      instruction:
        "C1: Dr. Okafor repaired a small cut on Jerome Haynes's right hand (12001) and, in the same visit, separately evaluated and treated his asthma (99213). Add the modifier that tells the payer the visit was significant and separately identifiable.",
      hint: "Claims › open C1 › line 2 (99213) › first Modifier box › type 25 and press Enter. Modifier 25 goes on the E/M code, never on the procedure.",
      steps: [{ action: { kind: "type", target: "C1.L2.mod1", value: "25" } }],
    },
    {
      instruction:
        "C2: Maeve Quinn's right wrist was X-rayed, the fracture was reduced, and the same X-ray was repeated to check the position. Line 2 is the repeat. Show the side and that it is a repeat by the same provider.",
      hint: "Claims › open C2 › line 2 (73110) › first Modifier box › RT › second Modifier box › 76 (repeat procedure by the same provider). Press Enter after each.",
      anyOrder: true,
      steps: [{ action: { kind: "type", target: "C2.L2.mod1", value: "RT" } }, { action: { kind: "type", target: "C2.L2.mod2", value: "76" } }],
    },
    {
      instruction: "C3: Dr. Reyes injected both of Esteban Romero's knees (bilateral osteoarthritis). Empire Northstar wants one line with the bilateral modifier.",
      hint: "Claims › open C3 › line 1 (20610) › first Modifier box › type 50 and press Enter.",
      steps: [{ action: { kind: "type", target: "C3.L1.mod1", value: "50" } }],
    },
    {
      instruction: "All three scrubbers are clean. Submit C1, C2 and C3.",
      hint: "Open each claim › Submit claim.",
      anyOrder: true,
      steps: [
        { action: { kind: "command", id: "ehr.claim.submit", value: "C1" } },
        { action: { kind: "command", id: "ehr.claim.submit", value: "C2" } },
        { action: { kind: "command", id: "ehr.claim.submit", value: "C3" } },
      ],
    },
  ],
};

const okoro = pt("P1", "3103205", "Okoro", "Chidi", "06/02/1992", "Male", [selfCov("PAY2", "Silver HMO", "Okoro", "Chidi", "AFH418871466", "LMA-7730")]);

const codesTogether: SimDefinition = {
  id: "mbc-m4-link-codes-1",
  app: "ehr",
  title: "Give every service the right reason",
  scenario:
    "A new biller at Lakeside Medical Associates asks you to look at Chidi Okoro's visit before it becomes a claim. The diagnoses are right and every service was performed, but the diagnosis pointers are crossed: a service is linked to a diagnosis that does not explain it. Fix the links, then create and submit the claim.",
  fileName: "Northstar EHR · Lakeside Coding",
  minutes: 5,
  initial: lakeside({
    session: CODER,
    department: "Lakeside Medical Associates (Coding)",
    workspaces: ["charges", "claims", "encoder"],
    nav: { ws: "charges", enc: "E1" },
    patients: [okoro],
    encounters: [
      enc(
        "E1",
        "P1",
        "PRV3",
        "10/19/2026",
        "Established patient. Sore throat and fever since yesterday; rapid strep positive: streptococcal pharyngitis. Also twisted his left ankle playing basketball last night: sprain, initial visit. Crutches dispensed. MDM: low.",
        ["J02.0", "S93.402A"],
        [ln("L1", "99213", "A"), ln("L2", "87880", "B"), ln("L3", "E0114", "A")],
        { outcome: { status: "Paid", lines: { L1: { allowed: 110, paid: 85, pr: 25, prCode: "PR-3" }, L2: { allowed: 22, paid: 22 }, L3: { allowed: 48, paid: 48 } } } },
      ),
    ],
  }),
  tasks: [
    {
      instruction: "The rapid strep test (line 2) is linked to the ankle sprain. Link it to the diagnosis it was done for.",
      hint: "Charges › Charges › line 2 (87880) Dx pointer › type A and press Enter.",
      steps: [{ action: { kind: "type", target: "E1.L2.ptr", value: "A" } }],
    },
    {
      instruction: "The crutches (line 3, E0114) are linked to strep throat. Link them to the diagnosis that explains them.",
      hint: "Charges › line 3 (E0114) Dx pointer › type B and press Enter.",
      steps: [{ action: { kind: "type", target: "E1.L3.ptr", value: "B" } }],
    },
    {
      instruction: "The office visit addressed both problems. Point line 1 to both diagnoses.",
      hint: "Charges › line 1 (99213) Dx pointer › type AB and press Enter.",
      steps: [{ action: { kind: "type", target: "E1.L1.ptr", value: "AB" } }],
    },
    {
      instruction: "Create the claim and submit it.",
      hint: "Charges › Create claim › Claims › Claim (CMS-1500) › Submit claim.",
      steps: [{ action: { kind: "command", id: "ehr.claim.create", value: "E1" } }, { action: { kind: "command", id: "ehr.claim.submit", value: "C1" } }],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Module 5: payers, eligibility, authorization, the insurance card     */
/* ------------------------------------------------------------------ */

const cole = pt("P1", "3104011", "Cole", "Hannah", "09/23/1980", "Female", [selfCov("PAY2", "Silver HMO", "Cole", "Hannah", "AFH418903317", "LMA-7730")]);
const price = pt("P2", "3104026", "Price", "Darnell", "12/19/1974", "Male", [
  selfCov("PAY1", "Gold PPO", "Price", "Darnell", "ENH5119037", "LMA-2026", { card: { memberId: "ENH51190374", group: "LMA-2026", plan: "Gold PPO" } }, { memberId: "ENH51190374" }),
]);
const alvarez = pt("P3", "3104039", "Alvarez", "Sofia", "05/06/1967", "Female", [
  selfCov("PAY1", "Gold PPO", "Alvarez", "Sofia", "ENH51190528", "LMA-2026", {}, { notes: ["Prior authorization required: advanced imaging (MRI, CT, PET). Referral not required for in-network specialists."] }),
], { problems: ["M47.816"] });

const eligibility: SimDefinition = {
  id: "mbc-m5-verify-schedule-1",
  app: "ehr",
  title: "Clear tomorrow's schedule before anyone arrives",
  scenario:
    "You work patient access at Lakeside Medical Associates. Three patients are booked for 10/21. Verify each patient's coverage the day before, fix what the payer cannot match, and get the MRI authorized before Sofia Alvarez is scanned. Every denial you prevent here is one nobody has to work later.",
  fileName: "Northstar EHR · Lakeside Patient Access",
  minutes: 8,
  initial: lakeside({
    session: FRONT,
    department: "Lakeside Medical Associates (Front Desk)",
    workspaces: ["search", "chart", "schedule", "preauth", "encoder"],
    chartTabs: ["facesheet", "registration"],
    nav: { ws: "schedule", day: "2026-10-21" },
    patients: [cole, price, alvarez],
    appointments: [
      { id: "V1", patient: "P1", provider: "PRV1", date: "2026-10-21", time: "09:00", minutes: 15, type: "Follow-up", reason: "Blood pressure check", status: "Scheduled" },
      { id: "V2", patient: "P2", provider: "PRV3", date: "2026-10-21", time: "09:30", minutes: 15, type: "Sick visit", reason: "Cough for a week", status: "Scheduled" },
      { id: "V3", patient: "P3", provider: "PRV2", date: "2026-10-21", time: "11:00", minutes: 30, type: "Procedure", reason: "MRI lumbar spine without contrast", status: "Scheduled" },
    ],
    auths: [
      {
        id: "PA1",
        patient: "P3",
        visit: "V3",
        payer: "PAY1",
        provider: "PRV1",
        service: "MRI lumbar spine without contrast",
        serviceDate: "10/21/2026",
        orderText:
          "Ordered 10/14/2026 by Amara Okafor, MD (Family Medicine): MRI of the lumbar spine without contrast (CPT 72148), 1 unit.\nDiagnosis: lumbar spondylosis without myelopathy or radiculopathy.\nHistory: low back pain for 4 months. Completed 6 weeks of physical therapy and a home exercise program without improvement.",
        status: "Needed",
        cpt: "72148",
        icd: "",
        units: "1",
        npi: "",
        notes: "",
        rule: {
          cpt: ["72148"],
          icd: ["M47.816"],
          notesAll: ["6 weeks", "physical therapy"],
          number: "ENH-2610-7720",
          validFrom: "10/20/2026",
          validTo: "11/19/2026",
          pendIcd: "The diagnosis does not support medical necessity for the requested service.",
          pendNotes: "Include the length and type of conservative treatment already tried.",
        },
      },
    ],
  }),
  tasks: [
    {
      instruction: "Verify Hannah Cole's primary coverage for her 9:00 visit.",
      hint: "Schedule › 10/21 › click Hannah's 9:00 appointment › Open chart › Registration › Insurance › Verify eligibility. Read the 271: active, $25 copay.",
      steps: [{ action: { kind: "command", id: "ehr.elig.check", value: "P1:1" } }],
    },
    {
      instruction: "Verify Darnell Price's coverage. When the payer cannot find him, compare the member ID with his scanned card, correct it and verify again.",
      hint: "Open Darnell's chart › Registration › Insurance › Verify eligibility: REJECTED, subscriber not found. View card shows ENH51190374; registration has ENH5119037 (one digit short). Member ID › type ENH51190374 and press Enter › Verify eligibility.",
      steps: [
        { action: { kind: "command", id: "ehr.elig.check", value: "P2:1" } },
        { action: { kind: "type", target: "P2.ins1.memberId", value: "ENH51190374" } },
        { action: { kind: "command", id: "ehr.elig.check", value: "P2:1" } },
      ],
    },
    {
      instruction: "Sofia Alvarez's MRI needs prior authorization. In Preauth, enter the diagnosis code from the order and the ordering provider's NPI.",
      hint: "Preauth › PA1 › ICD-10-CM code › type M47.816 (Encoder › Spondylosis › lumbar region) › Ordering provider NPI: Amara Okafor, MD is 1047293815 in the Provider directory. Press Enter after each.",
      anyOrder: true,
      steps: [{ action: { kind: "type", target: "PA1.icd", value: "M47.816" } }, { action: { kind: "type", target: "PA1.npi", value: "1047293815" } }],
    },
    {
      instruction: "Add the conservative treatment Sofia already tried to the clinical notes, then submit the request.",
      hint: "Preauth › Clinical notes › type: Completed 6 weeks of physical therapy and a home exercise program without improvement. Click outside the box › Submit to payer.",
      steps: [
        { action: { kind: "type", target: "PA1.notes", value: ["6 weeks", "physical therapy"], match: "all" } },
        { action: { kind: "command", id: "ehr.auth.submit", value: "PA1" } },
      ],
    },
    {
      instruction: "Record the approval number on Sofia's 11:00 visit so it reaches Box 23 of the claim.",
      hint: "Preauth › Scheduled visit › Authorization number on the visit › type ENH-2610-7720 and press Enter.",
      steps: [{ action: { kind: "type", target: "V3.auth", value: "ENH-2610-7720" } }],
    },
  ],
};

const thompson = pt(
  "P1",
  "3104118",
  "Thomson",
  "Andre",
  "03/04/2012",
  "Male",
  [
    {
      priority: 1,
      payer: "PAY5",
      plan: "HMO",
      subscriber: "Thompson, Andre K",
      subscriberDob: "03/04/2012",
      relationship: "Self",
      memberId: "KHP730415526",
      group: "40581",
      effective: "01/01/2026",
      copay: "25.00",
      card: { name: "ANDRE K. THOMPSON", memberId: "KHP730415526-03", group: "40518", plan: "HMO", copays: ["PCP $25", "Specialist $60", "Urgent care $50", "ER $200"] },
      elig: { status: "Active", memberId: "KHP730415526-03", dob: "02/11/1984", plan: "HMO", effective: "01/01/2026", copay: "25.00", specialist: "60.00", notes: ["Dependent coverage: ANDRE K. THOMPSON (suffix 03). Subscriber: LENA M. THOMPSON."] },
    },
  ],
  { phone: "(347) 555-0183", street: "221 Rogers Avenue", zip: "11225" },
);

const insuranceCard: SimDefinition = {
  id: "mbc-m5-register-card-1",
  app: "ehr",
  title: "Register Andre's card the way the payer reads it",
  scenario:
    "A coworker registered Andre K. Thompson, age 14, from his Kestrel Health Plan card, and his claim came back \"subscriber not found.\" The card in his chart is the same training card from the lesson. Andre is a dependent on his mother's plan: the subscriber is Lena M. Thompson, born 02/11/1984 (from the registration form she signed). Fix the registration field by field, then verify the coverage.",
  fileName: "Northstar EHR · Lakeside Registration",
  minutes: 6,
  initial: lakeside({
    session: FRONT,
    department: "Lakeside Medical Associates (Front Desk)",
    payers: [...PAYERS, KESTREL],
    workspaces: ["search", "chart"],
    chartTabs: ["facesheet", "registration"],
    nav: { ws: "chart", chart: "P1", tab: "registration", sub: "insurance" },
    patients: [thompson],
  }),
  tasks: [
    {
      instruction: "His name is spelled differently from the card. Correct his last name and add his middle initial.",
      hint: "Registration › Demographics › Last name › type Thompson › Middle › type K. Press Enter after each.",
      anyOrder: true,
      steps: [{ action: { kind: "type", target: "P1.last", value: "Thompson" } }, { action: { kind: "type", target: "P1.middle", value: "K", match: "includes" } }],
    },
    {
      instruction: "Andre is not the policyholder. Set his relationship to the subscriber, and enter his mother as the subscriber with her date of birth.",
      hint: "Registration › Insurance › Patient's relationship to subscriber: Child › Subscriber (last, first): Thompson, Lena › Subscriber DOB: 02/11/1984. Press Enter after each typed field.",
      anyOrder: true,
      steps: [
        { action: { kind: "type", target: "P1.ins1.relationship", value: "Child" } },
        { action: { kind: "type", target: "P1.ins1.subscriber", value: "Thompson, Lena", match: "includes" } },
        { action: { kind: "type", target: "P1.ins1.subscriberDob", value: "02/11/1984" } },
      ],
    },
    {
      instruction: "Copy the member ID and group number exactly as they are printed on the card.",
      hint: "Insurance › View card › Member ID KHP730415526-03 (the -03 suffix is Andre) › Group 40518 (the registration has the digits reversed). Type each and press Enter.",
      anyOrder: true,
      steps: [{ action: { kind: "type", target: "P1.ins1.memberId", value: "KHP730415526-03" } }, { action: { kind: "type", target: "P1.ins1.group", value: "40518" } }],
    },
    {
      instruction: "Verify eligibility. The payer should now find Andre.",
      hint: "Insurance › Primary coverage › Verify eligibility. Read the 271: active HMO, $25 PCP copay, $60 specialist.",
      steps: [{ action: { kind: "command", id: "ehr.elig.check", value: "P1:1" } }],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Module 6: claims                                                    */
/* ------------------------------------------------------------------ */

const vance = pt("P1", "3105007", "Vance", "Tara", "07/07/1986", "Female", [selfCov("PAY2", "Silver HMO", "Vance", "Tara", "AFH418924418", "LMA-7730")]);
const morales = pt("P2", "3105012", "Morales", "Ivan", "04/25/1963", "Male", [selfCov("PAY1", "Gold PPO", "Morales", "Ivan", "ENH51203396", "LMA-2026")]);
const yusuf = pt("P3", "3105028", "Yusuf", "Amina", "10/10/1999", "Female", [selfCov("PAY2", "Silver HMO", "Yusuf", "Amina", "AFH418925530", "LMA-7730")]);

const cms1500: SimDefinition = {
  id: "mbc-m6-rejections-1",
  app: "ehr",
  title: "Fix three clearinghouse rejections",
  scenario:
    "You submit claims at Lakeside Medical Associates. Three claims bounced back from the clearinghouse this afternoon before any payer looked at them. None is a coding problem: each one has a field on the CMS-1500 that does not match what the payer needs. The scrubber names the box. Fix each box from the information in the task and resubmit.",
  fileName: "Northstar EHR · Lakeside Billing Office",
  minutes: 6,
  initial: lakeside({
    session: BILLING,
    workspaces: ["claims"],
    nav: { ws: "claims", sub: "queue" },
    patients: [vance, morales, yusuf],
    claims: [
      claim("C1", vance, "PRV1", "10/14/2026", ["I10"], [ln("L1", "99213")], { memberId: "AFH41892418", history: ["10/19/2026 16:40 Claim created", "10/19/2026 16:41 Rejected by the clearinghouse (277CA): invalid subscriber ID"] }),
      claim("C2", morales, "PRV2", "10/15/2026", ["M47.816"], [ln("L1", "72148")], { history: ["10/19/2026 16:40 Claim created", "10/19/2026 16:41 Rejected by the clearinghouse (277CA): prior authorization number required"] }),
      claim("C3", yusuf, "PRV3", "10/16/2026", ["J02.0", "R50.9"], [ln("L1", "99213", "AB"), ln("L2", "87880", "C")], { history: ["10/19/2026 16:40 Claim created", "10/19/2026 16:41 Rejected by the clearinghouse (277CA): diagnosis pointer invalid"] }),
    ],
  }),
  tasks: [
    {
      instruction: "C1 (Tara Vance): Box 1a has a digit missing. Her card reads AFH418924418. Correct Box 1a and submit the claim.",
      hint: "Claims › Work queue › open C1 › Box 1a Insured's I.D. number › type AFH418924418 and press Enter › Submit claim.",
      steps: [{ action: { kind: "type", target: "C1.memberId", value: "AFH418924418" } }, { action: { kind: "command", id: "ehr.claim.submit", value: "C1" } }],
    },
    {
      instruction: "C2 (Ivan Morales): Empire Northstar requires the prior authorization number for the lumbar MRI. The approval on file is ENH-2610-5512. Enter it and submit.",
      hint: "Claims › open C2 › Box 23 Prior authorization number › type ENH-2610-5512 and press Enter › Submit claim.",
      steps: [{ action: { kind: "type", target: "C2.auth", value: "ENH-2610-5512" } }, { action: { kind: "command", id: "ehr.claim.submit", value: "C2" } }],
    },
    {
      instruction: "C3 (Amina Yusuf): the rapid strep line points to diagnosis C, but Box 21 only has A and B. Point it to strep throat and submit.",
      hint: "Claims › open C3 › line 2 (87880) diagnosis pointer › type A and press Enter › Submit claim.",
      steps: [{ action: { kind: "type", target: "C3.L2.ptr", value: "A" } }, { action: { kind: "command", id: "ehr.claim.submit", value: "C3" } }],
    },
  ],
};

const greer = pt("P1", "3105104", "Greer", "Simone", "01/19/1977", "Female", [selfCov("PAY1", "Gold PPO", "Greer", "Simone", "ENH51210084", "LMA-2026")], { problems: ["E10.9"] });
const baptiste = pt("P2", "3105119", "Baptiste", "Henri", "06/30/1952", "Male", [selfCov("PAY3", "Medicare Part B", "Baptiste", "Henri", "5KD2AW7PT18", "")], { problems: ["E11.9", "E78.5"] });
const lowe = pt("P3", "3105126", "Lowe", "Kendra", "09/15/2004", "Female", [selfCov("PAY2", "Silver HMO", "Lowe", "Kendra", "AFH418931207", "LMA-7730")], {
  signatures: { npp: "10/20/2026", aob: null, fin: "10/20/2026" },
});

const scrubbing: SimDefinition = {
  id: "mbc-m6-scrubber-1",
  app: "ehr",
  title: "Clear the scrubber before the claims leave",
  scenario:
    "You run the billing cycle at Lakeside Medical Associates. Three claims are on hold with scrubber errors. A rejection caught here costs a minute; the same error caught by the payer costs weeks. Read each error, fix the cause, and submit all three.",
  fileName: "Northstar EHR · Lakeside Billing Office",
  minutes: 7,
  initial: lakeside({
    session: BILLING,
    workspaces: ["claims", "chart", "encoder"],
    chartTabs: ["facesheet", "registration"],
    nav: { ws: "claims", sub: "queue" },
    patients: [greer, baptiste, lowe],
    claims: [
      claim("C1", greer, "PRV1", "10/16/2026", ["E11.9", "E10.9"], [ln("L1", "99213", "B"), ln("L2", "83036", "B")]),
      claim("C2", baptiste, "PRV1", "10/16/2026", ["E11.9", "E78.5"], [ln("L1", "99214", "AB"), ln("L2", "80053", "A"), ln("L3", "80048", "A"), ln("L4", "80061", "B")]),
      claim("C3", lowe, "PRV3", "10/20/2026", ["J45.20"], [ln("L1", "99213")]),
    ],
  }),
  tasks: [
    {
      instruction: "C1 (Simone Greer): her problem list and note say type 1 diabetes. Box 21 also has E11.9, which the Excludes1 note forbids beside E10.9. Remove it, then submit.",
      hint: "Claims › open C1 › Box 21 › click E11.9 › Remove diagnosis (the pointers move to E10.9 by themselves) › Submit claim.",
      steps: [
        { action: { kind: "command", id: "ehr.claim.removeDx" }, requires: { selection: "cdx:C1:E11.9" }, selectHint: "Click E11.9 in Box 21 of claim C1 first." },
        { action: { kind: "command", id: "ehr.claim.submit", value: "C1" } },
      ],
    },
    {
      instruction: "C2 (Henri Baptiste): the basic metabolic panel (80048) is billed beside the comprehensive panel (80053). Remove the component line, then submit.",
      hint: "Claims › open C2 › click line 3 (80048) › Remove line. Every test in 80048 is part of 80053. Then Submit claim.",
      steps: [
        { action: { kind: "command", id: "ehr.claim.removeLine" }, requires: { selection: "cl:C2:L3" }, selectHint: "Click line 3 (80048) on claim C2 first." },
        { action: { kind: "command", id: "ehr.claim.submit", value: "C2" } },
      ],
    },
    {
      instruction: "C3 (Kendra Lowe): she is a new patient and no assignment of benefits is on file (Box 13). She signed it on paper at check-in today. Capture it in her chart, then submit the claim.",
      hint: "Claims › Work queue › click C3 › Open chart › Registration › Signatures › Assignment of benefits › Capture signature › click the signature box › Accept signature. Then Claims › open C3 › Submit claim.",
      steps: [{ action: { kind: "command", id: "ehr.sig.capture", value: "P3:aob" } }, { action: { kind: "command", id: "ehr.claim.submit", value: "C3" } }],
    },
  ],
};

const kowalski = pt("P1", "3105230", "Kowalski", "Eva", "02/02/1971", "Female", [
  selfCov("PAY2", "Silver HMO", "Kowalski", "Eva", "AFH418940058", "LMA-7730", {}, { deductible: "500.00", deductibleMet: "460.00" }),
], { problems: ["I48.91"] });

const followClaim: SimDefinition = {
  id: "mbc-m6-follow-claim-1",
  app: "ehr",
  title: "Follow one claim all the way to the patient's bill",
  scenario:
    "You answer the billing line at Lakeside Medical Associates and you also post payments. Eva Kowalski's visit on 10/13 (an office visit and an EKG) is coded and ready. Send the claim, post what Amberfield Health Plan pays line by line, and send Eva her statement. She still owed $40 of her deductible, and her plan pays 80% after that.",
  fileName: "Northstar EHR · Lakeside Billing Office",
  minutes: 7,
  initial: lakeside({
    session: BILLING,
    workspaces: ["search", "chart", "charges", "claims"],
    chartTabs: ["facesheet", "ledger"],
    nav: { ws: "charges", enc: "E1" },
    patients: [kowalski],
    encounters: [
      enc(
        "E1",
        "P1",
        "PRV1",
        "10/13/2026",
        "Established patient. Atrial fibrillation follow-up, palpitations this week. 12-lead EKG in the office: rate controlled. Medication adjusted. MDM: moderate.",
        ["I48.91"],
        [ln("L1", "99214"), ln("L2", "93000")],
        { outcome: { status: "Paid", lines: { L1: { allowed: 160, paid: 120, pr: 40, prCode: "PR-1" }, L2: { allowed: 50, paid: 40, pr: 10, prCode: "PR-2" } } } },
      ),
    ],
  }),
  tasks: [
    {
      instruction: "Create the claim for Eva's 10/13 visit and submit it.",
      hint: "Charges › Create claim › Claims › Claim (CMS-1500) › Submit claim.",
      steps: [{ action: { kind: "command", id: "ehr.claim.create", value: "E1" } }, { action: { kind: "command", id: "ehr.claim.submit", value: "C1" } }],
    },
    {
      instruction: `Post the 99214 line: billed $${FEE["99214"]}.00, allowed $160.00, paid $120.00. The $40.00 patient share is the rest of her deductible.`,
      hint: "Claims › Remittance (ERA) › click the 99214 line › Post line › Insurance payment 120.00 › Contractual adjustment 60.00 (220 - 160), CO-45 › Transfer to patient responsibility 40.00, PR-1 deductible › Post.",
      steps: [
        {
          action: { kind: "dialog", id: "ehr.post", values: { payment: "120.00", adjustment: "60.00", adjCode: "CO-45", patientResp: "40.00", prCode: "PR-1" } },
          requires: { selection: "era:RL1" },
          selectHint: "Click the 99214 line on the remittance first.",
        },
      ],
    },
    {
      instruction: `Post the EKG line (93000): billed $${FEE["93000"]}.00, allowed $50.00, paid $40.00. Her deductible is met now, so the rest is coinsurance.`,
      hint: "Click the 93000 line › Post line › Insurance payment 40.00 › Contractual adjustment 20.00 (70 - 50), CO-45 › Transfer to patient responsibility 10.00 (20% of 50), PR-2 coinsurance › Post.",
      steps: [
        {
          action: { kind: "dialog", id: "ehr.post", values: { payment: "40.00", adjustment: "20.00", adjCode: "CO-45", patientResp: "10.00", prCode: "PR-2" } },
          requires: { selection: "era:RL2" },
          selectHint: "Click the 93000 line on the remittance first.",
        },
      ],
    },
    {
      instruction: "Eva owes $50.00 in all. Send her a statement through the patient portal.",
      hint: "Claims › Work queue › click C1 › Open chart › Account › Patient statement › Send by: Patient portal › Generate statement.",
      steps: [{ action: { kind: "dialog", id: "ehr.stmt", values: { patient: "P1", delivery: "Patient portal" } } }],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Module 7: denials, appeals, A/R                                     */
/* ------------------------------------------------------------------ */

const amari = pt("P1", "3106017", "Amari", "Kofi", "03/12/1966", "Male", [selfCov("PAY1", "Gold PPO", "Amari", "Kofi", "ENH51231190", "LMA-2026")]);
const sato = pt("P2", "3106022", "Sato", "Emi", "08/19/1958", "Female", [selfCov("PAY3", "Medicare Part B", "Sato", "Emi", "7HN3RX4CK09", "")]);
const delacruz = pt("P3", "3106035", "Dela Cruz", "Paolo", "12/01/1990", "Male", [
  selfCov("PAY2", "Silver HMO", "Dela Cruz", "Paolo", "AFH418955210", "LMA-7730", {}, { status: "Inactive", termed: "09/30/2026" }),
]);
const novak = pt("P4", "3106048", "Novak", "Petra", "05/22/1950", "Female", [selfCov("PAY3", "Medicare Part B", "Novak", "Petra", "2WQ8LM1EV63", "")]);

const denied = (id: string, p: ReturnType<typeof pt>, provider: string, dos: string, dx: string[], lines: ReturnType<typeof ln>[], carc: string, denial: string, age: number) =>
  claim(id, p, provider, dos, dx, lines, { status: "Denied", carc, denial, age, history: [`${dos} Submitted (837P)`, `Denied: ${carc} ${denial}`] });

const workingDenials: SimDefinition = {
  id: "mbc-m7-denial-triage-1",
  app: "ehr",
  title: "Work the denial queue by value and deadline",
  scenario:
    "You inherit the denial queue at Lakeside Medical Associates. Four denials are waiting, and they are not equal: they differ in value, in how much time is left, and in whether the money can still be recovered. Work them in the order the tasks give, highest recoverable value first. For each, decide where in the revenue cycle it started and what happens next.",
  fileName: "Northstar EHR · Lakeside Billing Office",
  minutes: 7,
  initial: lakeside({
    session: BILLING,
    workspaces: ["claims"],
    nav: { ws: "claims", sub: "queue" },
    patients: [amari, sato, delacruz, novak],
    claims: [
      denied("C1", amari, "PRV2", "10/02/2026", ["M17.12"], [ln("L1", "73721", "A", { mod1: "LT" })], "CO-197", "Precertification/authorization absent. 22 days left to request a retro authorization or appeal.", 18),
      denied("C2", sato, "PRV1", "10/06/2026", ["E11.9", "E78.5"], [ln("L1", "99214", "AB"), ln("L2", "80053", "A"), ln("L3", "80048", "A")], "CO-97", "80048 is included in 80053, already paid.", 14),
      denied("C3", delacruz, "PRV3", "10/08/2026", ["J45.20"], [ln("L1", "99213")], "CO-27", "Coverage terminated 09/30/2026. Patient reports new employer coverage with Empire Northstar.", 12),
      denied("C4", novak, "PRV1", "10/01/2026", ["Z00.00"], [ln("L1", "93000")], "PR-96", "Non-covered charge: screening EKG. Signed ABN (advance beneficiary notice) on file.", 19),
    ],
  }),
  tasks: [
    {
      instruction: "C1, $1,150: the knee MRI was done without the payer's prior authorization. Record where this started and the next action.",
      hint: "Claims › Work queue › click C1 › Work denial › Where did this denial originate?: Front end (patient access) › Next action: Request a retro authorization or appeal › Save. With 22 days left, it is worth the time.",
      steps: [
        {
          action: { kind: "dialog", id: "ehr.denial", values: { phase: "Front end (patient access)", action: "Request a retro authorization or appeal" } },
          requires: { selection: "claim:C1" },
          selectHint: "Click claim C1 in the work queue first.",
        },
      ],
    },
    {
      instruction: "C3: Paolo Dela Cruz's coverage ended 09/30 and he has new insurance. Record where this started and the next action.",
      hint: "Click C3 › Work denial › Front end (patient access) › Next action: Verify coverage and bill the correct payer › Save. Eligibility was not re-verified at his visit.",
      steps: [
        {
          action: { kind: "dialog", id: "ehr.denial", values: { phase: "Front end (patient access)", action: "Verify coverage and bill the correct payer" } },
          requires: { selection: "claim:C3" },
          selectHint: "Click claim C3 in the work queue first.",
        },
      ],
    },
    {
      instruction: "C2: the payer bundled 80048 into 80053, which it already paid. Record where this started and the next action.",
      hint: "Click C2 › Work denial › Middle (coding and charge capture) › Next action: Correct the claim and resubmit (remove the component line) › Save.",
      steps: [
        {
          action: { kind: "dialog", id: "ehr.denial", values: { phase: "Middle (coding and charge capture)", action: "Correct the claim and resubmit" } },
          requires: { selection: "claim:C2" },
          selectHint: "Click claim C2 in the work queue first.",
        },
      ],
    },
    {
      instruction: "C4: Medicare does not cover a screening EKG, and Petra Novak signed an ABN before it was done. Record where this sits and the next action.",
      hint: "Click C4 › Work denial › Back end (claims and follow-up) › Next action: Bill the patient › Save. The signed ABN is what lets the practice bill her.",
      steps: [
        {
          action: { kind: "dialog", id: "ehr.denial", values: { phase: "Back end (claims and follow-up)", action: "Bill the patient" } },
          requires: { selection: "claim:C4" },
          selectHint: "Click claim C4 in the work queue first.",
        },
      ],
    },
  ],
};

const fofana = pt("P1", "3106110", "Fofana", "Mariam", "10/04/1947", "Female", [selfCov("PAY3", "Medicare Part B", "Fofana", "Mariam", "8JD5TF2WX37", "")]);

const arFollowUp: SimDefinition = {
  id: "mbc-m7-ar-aging-1",
  app: "ehr",
  title: "Find the payer that is holding your money",
  scenario:
    "It is month-end at Lakeside Medical Associates. Your manager wants to know where the practice's money is stuck. Run the A/R aging report, find the payer whose share over 90 days is out of line, flag it for follow-up, and start the appeal on its oldest denial.",
  fileName: "Northstar EHR · Lakeside Billing Office",
  minutes: 5,
  initial: lakeside({
    session: BILLING,
    workspaces: ["claims", "reports"],
    nav: { ws: "reports" },
    patients: [fofana],
    claims: [
      denied("C1", fofana, "PRV1", "06/24/2026", ["I48.91"], [ln("L1", "93000")], "CO-50", "Not deemed a medical necessity by the payer. Appeal deadline in 30 days.", 118),
    ],
    reportData: {
      arAging: [
        { payer: "PAY1", b0: 96000, b31: 41000, b61: 19000, b91: 14000 },
        { payer: "PAY2", b0: 62000, b31: 30000, b61: 18000, b91: 10000 },
        { payer: "PAY3", b0: 34000, b31: 16000, b61: 10000, b91: 60000 },
        { payer: "PAY4", b0: 10000, b31: 4000, b61: 4000, b91: 4000 },
      ],
      metrics: { avgDailyCharges: 9600 },
    },
  }),
  tasks: [
    {
      instruction: "Run the A/R aging report.",
      hint: "Reports › Report: A/R aging › Run. Read the summary: Total A/R, the amount over 90 days, and its percentage (the target is under 15 to 20%).",
      steps: [{ action: { kind: "dialog", id: "ehr.report.run", values: { report: "A/R aging" } } }],
    },
    {
      instruction: "Sort the report so the largest Over 90 balance is at the top.",
      hint: "Click the Over 90 column header (click again to reverse the order) until the largest amount is first.",
      steps: [{ action: { kind: "command", id: "ehr.report.sort", value: "b91:desc" } }],
    },
    {
      instruction: "Flag the payer whose over-90 share is far above the target.",
      hint: "Medicare Part B: $60,000 of its $120,000 (50%) is over 90 days. Click the Medicare Part B row › Flag for follow-up.",
      steps: [{ action: { kind: "command", id: "ehr.report.flag" }, requires: { selection: "row:PAY3" }, selectHint: "Click the Medicare Part B row first." }],
    },
    {
      instruction: "Its oldest denial is Mariam Fofana's EKG (C1), denied as not medically necessary. The documentation supports it. Record the next step.",
      hint: "Claims › Work queue › click C1 › Work denial › Back end (claims and follow-up) › Next action: Request a retro authorization or appeal › Save. An appeal with the note and the reason for the test is the way to recover it.",
      steps: [
        {
          action: { kind: "dialog", id: "ehr.denial", values: { phase: "Back end (claims and follow-up)", action: "Request a retro authorization or appeal" } },
          requires: { selection: "claim:C1" },
          selectHint: "Click claim C1 in the work queue first.",
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Module 8: HIPAA for billing                                         */
/* ------------------------------------------------------------------ */

const hollis = pt("P1", "3107026", "Hollis", "Bernard", "11/11/1960", "Male", [selfCov("PAY1", "Gold PPO", "Hollis", "Bernard", "ENH51260471", "LMA-2026")], {
  documents: [
    { id: "D1", date: "03/02/2026", type: "Progress note", title: "Annual physical", summary: "Preventive visit" },
    { id: "D2", date: "09/14/2026", type: "Progress note", title: "Chest pain visit", summary: "History, exam, EKG interpretation, plan" },
    { id: "D3", date: "09/14/2026", type: "Procedure note", title: "12-lead EKG", summary: "Tracing and interpretation" },
    { id: "D4", date: "09/20/2026", type: "Letter", title: "Behavioral health referral letter", summary: "Referral to counseling" },
  ],
});

const hipaaBilling: SimDefinition = {
  id: "mbc-m8-hipaa-billing-1",
  app: "ehr",
  title: "Minimum necessary, on a billing desk",
  scenario:
    "You work in billing at Lakeside Medical Associates. Everything you touch is protected health information. This morning a payer wants records to process a claim, a coworker asks you for a favor you cannot do, and you have to step away from your desk.",
  fileName: "Northstar EHR · Lakeside Billing Office",
  minutes: 5,
  initial: lakeside({
    session: BILLING,
    workspaces: ["search", "chart"],
    chartTabs: ["facesheet", "documents"],
    nav: { ws: "chart", chart: "P1", tab: "documents" },
    patients: [hollis],
  }),
  tasks: [
    {
      instruction: "Empire Northstar requests the records that support Bernard Hollis's claim for his 09/14/2026 visit. Release only what the claim needs, by secure fax.",
      hint: "Documents › Release of information › Requested by: Payer: records request for a claim › check only the two 09/14/2026 documents › Format: Secure fax › Decision: Release now › Record request. The physical and the behavioral health letter are not part of this claim.",
      steps: [{ action: { kind: "dialog", id: "ehr.roi", values: { patient: "P1", requester: "Payer: records request for a claim", docs: "D2,D3", format: "Secure fax", decision: "Release now" } } }],
    },
    {
      instruction: "A coworker asks you to look up how much her neighbor owes, \"just to see.\" You have no work reason. Report the request.",
      hint: "Do not open the neighbor's account. Top bar › Report concern › What happened?: Request to view a record without a work reason › Submit report.",
      steps: [{ action: { kind: "dialog", id: "ehr.incident", values: { category: "Request to view a record without a work reason" } } }],
    },
    {
      instruction: "You are leaving your desk for a meeting. Secure the workstation.",
      hint: "Top bar › Secure (on a real workstation, Windows key + L). An unlocked screen with a chart open is a privacy incident waiting to happen.",
      steps: [{ action: { kind: "command", id: "ehr.lock" } }],
    },
  ],
};

export const medicalBillingSims: Record<string, SimDefinition[]> = {
  "module-3::icd-10-cm-structure": [icdStructure],
  "module-3::icd-10-cm-guidelines": [icdGuidelines],
  "module-3::outpatient-diagnosis-coding-practice": [outpatientPractice],
  "module-4::evaluation-and-management-coding": [emLevels],
  "module-4::modifiers": [modifiers],
  "module-4::putting-the-codes-together": [codesTogether],
  "module-5::eligibility-and-authorization": [eligibility],
  "module-5::reading-the-insurance-card": [insuranceCard],
  "module-6::the-cms-1500-and-claim-fields": [cms1500],
  "module-6::claim-scrubbing-and-submission": [scrubbing],
  "module-6::follow-the-claim": [followClaim],
  "module-7::working-denials": [workingDenials],
  "module-7::appeals-and-accounts-receivable": [arFollowUp],
  "module-8::hipaa-for-billing": [hipaaBilling],
};
