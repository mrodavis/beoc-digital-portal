import type { EhrVitals } from "@/components/sim/apps/ehr/types";
import type { SimDefinition } from "@/types/sim";
import { lakeside, pt, selfCov } from "./lakeside";

/**
 * Medical Assisting (Lakeside Medical Associates, an outpatient practice)
 * and Patient Care Technician (Lakeside Regional, a hospital medical unit):
 * hands-on practice in the training EHR's clinical screens.
 */

const MA = { user: "student", name: "BEOC Student", role: "Medical Assistant", signedIn: true };
const FRONT = { user: "student", name: "BEOC Student", role: "Front Desk", signedIn: true };
const PCT = { user: "student", name: "BEOC Student", role: "Patient Care Technician", signedIn: true };

const CLINIC = "Lakeside Medical Associates (Clinical)";
const UNIT = "Lakeside Regional · 4 West Medical Unit";

const vs = (id: string, at: string, by: string, v: Partial<EhrVitals>): EhrVitals => ({ id, at, by, flags: [], ...v });

/* ------------------------------------------------------------------ */
/* Medical Assisting                                                    */
/* ------------------------------------------------------------------ */

const herrera = pt("P1", "4100218", "Herrera", "Luis", "04/09/1971", "Male", [selfCov("PAY2", "Silver HMO", "Herrera", "Luis", "AFH419002116", "LMA-7730")], { problems: ["I10"] });
const bakr = pt("P2", "4100225", "Bakr", "Nour", "12/22/1998", "Female", [selfCov("PAY1", "Gold PPO", "Bakr", "Nour", "ENH51302254", "LMA-2026")]);

const maVitals: SimDefinition = {
  id: "ma-m3-vitals-1",
  app: "ehr",
  title: "Room two patients and file vital signs you would stand behind",
  scenario:
    "You room patients at Lakeside Medical Associates. Luis Herrera is here for a blood pressure check. Your first reading was taken with a cuff that was too small, over his sleeve, so you repeated it the right way. Then Nour Bakr arrives for a sick visit. Move each patient to a room on the tracker, enter the measurements in the task, and file them.",
  fileName: "Northstar EHR · Lakeside Clinical",
  minutes: 7,
  initial: lakeside({
    session: MA,
    department: CLINIC,
    workspaces: ["tracker", "chart"],
    chartTabs: ["facesheet", "vitals"],
    nav: { ws: "tracker" },
    patients: [herrera, bakr],
    appointments: [
      { id: "V1", patient: "P1", provider: "PRV1", date: "2026-10-20", time: "09:00", minutes: 15, type: "Follow-up", reason: "Blood pressure check", status: "Arrived", since: "08:55" },
      { id: "V2", patient: "P2", provider: "PRV3", date: "2026-10-20", time: "09:15", minutes: 15, type: "Sick visit", reason: "Sore throat and fever", status: "Arrived", since: "09:05" },
    ],
  }),
  tasks: [
    {
      instruction: "Room Luis Herrera.",
      hint: "Tracker › click Luis Herrera's card › Room patient (or drag the card to the Roomed column).",
      steps: [{ action: { kind: "command", id: "ehr.track.status", value: "Roomed" }, requires: { selection: "appt:V1" }, selectHint: "Click Luis Herrera's card on the tracker first." }],
    },
    {
      instruction:
        "Open his chart and enter the repeat reading, not the first one: BP 128/82 (correct cuff, bare arm, supported at heart level, feet flat), pulse 76, respirations 16, temperature 98.4, SpO2 98, weight 184.",
      hint: "Tracker › Luis's card › Open chart › Vitals & I/O › type each value in its box and press Enter. The 152/94 from the small cuff was not a real reading and does not go in the chart.",
      anyOrder: true,
      steps: [
        { action: { kind: "type", target: "P1.v.bp", value: "128/82" } },
        { action: { kind: "type", target: "P1.v.pulse", value: "76" } },
        { action: { kind: "type", target: "P1.v.resp", value: "16" } },
        { action: { kind: "type", target: "P1.v.temp", value: "98.4" } },
        { action: { kind: "type", target: "P1.v.spo2", value: "98" } },
        { action: { kind: "type", target: "P1.v.weight", value: "184" } },
      ],
    },
    {
      instruction: "File Luis's vital signs.",
      hint: "Vitals & I/O › File vitals. The row moves to the flowsheet with the time and your name.",
      steps: [{ action: { kind: "command", id: "ehr.vitals.file", value: "P1" } }],
    },
    {
      instruction: "Room Nour Bakr, then enter and file her vital signs: BP 118/74, pulse 104, respirations 18, temperature 101.6, SpO2 98, pain 4.",
      hint: "Tracker › click Nour's card › Room patient › Open chart › Vitals & I/O › type each value and press Enter › File vitals. The fever and the fast pulse are flagged in red.",
      steps: [
        { action: { kind: "command", id: "ehr.track.status", value: "Roomed" }, requires: { selection: "appt:V2" }, selectHint: "Click Nour Bakr's card on the tracker first." },
        { action: { kind: "type", target: "P2.v.bp", value: "118/74" } },
        { action: { kind: "type", target: "P2.v.pulse", value: "104" } },
        { action: { kind: "type", target: "P2.v.resp", value: "18" } },
        { action: { kind: "type", target: "P2.v.temp", value: "101.6" } },
        { action: { kind: "type", target: "P2.v.spo2", value: "98" } },
        { action: { kind: "type", target: "P2.v.pain", value: "4" } },
        { action: { kind: "command", id: "ehr.vitals.file", value: "P2" } },
      ],
    },
    {
      instruction: "Let the provider know before she walks in that Nour has a fever and a fast pulse.",
      hint: "Vitals & I/O › Notify… › Notify: Provider › Reason: New abnormal vital signs › SBAR (optional): Temp 101.6, pulse 104, sore throat 2 days › Send now.",
      steps: [{ action: { kind: "dialog", id: "ehr.notify", values: { patient: "P2", to: "Provider", reason: "New abnormal vital signs" } } }],
    },
  ],
};

const coleman = pt("P1", "4100311", "Coleman", "Ray", "02/03/1959", "Male", [selfCov("PAY3", "Medicare Part B", "Coleman", "Ray", "4FT6WR8KD24", "")], { problems: ["M47.816"] });

const maIntake: SimDefinition = {
  id: "ma-m3-intake-1",
  app: "ehr",
  title: "Take the history in the patient's own words",
  scenario:
    "You room Ray Coleman at Lakeside Medical Associates. He is booked as \"back pain follow-up,\" but when you ask an open question (\"What brings you in today?\") he says: \"My back's the same, but since Saturday my left leg has been numb from the knee down.\" When you review allergies, he tells you a new one: amoxicillin gave him hives last month at urgent care.",
  fileName: "Northstar EHR · Lakeside Clinical",
  minutes: 4,
  initial: lakeside({
    session: MA,
    department: CLINIC,
    clock: "10:02",
    workspaces: ["tracker", "chart"],
    chartTabs: ["facesheet", "vitals"],
    nav: { ws: "chart", chart: "P1", tab: "vitals" },
    patients: [coleman],
    appointments: [{ id: "V1", patient: "P1", provider: "PRV1", date: "2026-10-20", time: "10:00", minutes: 15, type: "Follow-up", reason: "Back pain follow-up", status: "Roomed", room: "3", since: "09:58" }],
  }),
  tasks: [
    {
      instruction: "Update the reason for today's visit so the provider reads the real complaint, in the patient's words.",
      hint: "Tracker › click Ray's card › Reason for visit (under the toolbar) › type: New numbness in left leg since Saturday, from the knee down › press Enter.",
      steps: [{ action: { kind: "type", target: "V1.reason", value: ["numb", "left leg"], match: "all" } }],
    },
    {
      instruction: "Add his new allergy: amoxicillin, hives, moderate.",
      hint: "Chart › Vitals & I/O › Allergies › Add… › Allergen: Amoxicillin › Reaction: Hives › Severity: Moderate › Add allergy. It now shows in red in the patient header.",
      steps: [{ action: { kind: "dialog", id: "ehr.allergy.add", values: { patient: "P1", substance: "Amoxicillin", reaction: "Hives", severity: "Moderate" } } }],
    },
    {
      instruction: "Mark the allergy list as reviewed with him today.",
      hint: "Vitals & I/O › Allergies › Mark reviewed.",
      steps: [{ action: { kind: "command", id: "ehr.allergy.review", value: "P1" } }],
    },
  ],
};

const okafor = pt("P1", "4100402", "Adebayo", "Funmi", "07/30/1985", "Female", [selfCov("PAY1", "Gold PPO", "Adebayo", "Funmi", "ENH51310077", "LMA-2026")], { restricted: "Employee" });

const maPrivacy: SimDefinition = {
  id: "ma-m4-privacy-floor-1",
  app: "ehr",
  title: "Privacy on a busy clinical floor",
  scenario:
    "You work the clinical floor at Lakeside Medical Associates. Funmi Adebayo, who works in the billing office here, is your 11:00 patient: you are rooming her, so you have a work reason to open her chart. Because she is an employee, her chart is restricted. Later a coworker stops you to ask about \"Mr. Delgado from church, who was in yesterday.\"",
  fileName: "Northstar EHR · Lakeside Clinical",
  minutes: 4,
  initial: lakeside({
    session: MA,
    department: CLINIC,
    workspaces: ["search", "chart"],
    chartTabs: ["facesheet", "vitals"],
    nav: { ws: "search" },
    patients: [okafor],
  }),
  tasks: [
    {
      instruction: "Open Funmi Adebayo's restricted chart with the correct reason.",
      hint: "Patients › Name: Adebayo, Funmi › Search › open the row › Restricted record: Reason: Treating or scheduled to see this patient today › check the attestation › Access record.",
      steps: [
        {
          action: { kind: "dialog", id: "ehr.btg", values: { reason: "Treating or scheduled to see this patient today", attest: true } },
          requires: { selection: "pt:P1" },
          selectHint: "Search for her and click her row first.",
        },
      ],
    },
    {
      instruction: "Your coworker asks about Mr. Delgado. Do not look him up. Report the request.",
      hint: "Top bar › Report concern › What happened?: Request to view a record without a work reason › Submit report.",
      steps: [{ action: { kind: "dialog", id: "ehr.incident", values: { category: "Request to view a record without a work reason" } } }],
    },
    {
      instruction: "You are called to another room with Funmi's chart open. Secure the screen before you walk away.",
      hint: "Top bar › Secure.",
      steps: [{ action: { kind: "command", id: "ehr.lock" } }],
    },
  ],
};

const gonzalezA = pt("P1", "4100516", "Gonzalez", "Maria", "03/14/1962", "Female", [selfCov("PAY3", "Medicare Part B", "Gonzalez", "Maria", "6PL2NC4XT90", "")], { problems: ["E11.9"] });
const gonzalezB = pt("P2", "4100533", "Gonzalez", "Maria", "11/02/1962", "Female", [selfCov("PAY1", "Gold PPO", "Gonzalez", "Maria", "ENH51320415", "LMA-2026")], { problems: ["I10"] });

const maSpecimens: SimDefinition = {
  id: "ma-m7-specimens-1",
  app: "ehr",
  title: "Collect the right specimen from the right Maria Gonzalez",
  scenario:
    "You draw blood at Lakeside Medical Associates. Two patients named Maria Gonzalez, both born in 1962, are in rooms 2 and 4. The one in room 2 tells you her date of birth is 03/14/1962; her provider ordered an A1c. The one in room 4 (DOB 11/02/1962) needs a lipid panel. Collect each specimen in the patient's own chart, and label it in the room.",
  fileName: "Northstar EHR · Lakeside Clinical",
  minutes: 5,
  initial: lakeside({
    session: MA,
    department: CLINIC,
    workspaces: ["search", "chart"],
    chartTabs: ["facesheet", "vitals", "orders"],
    nav: { ws: "search" },
    patients: [gonzalezA, gonzalezB],
    orders: [
      { id: "O1", patient: "P1", kind: "lab", item: "a1c", name: "Hemoglobin A1c", details: { priority: "Routine", dx: "E11.9" }, status: "Signed", mode: "Standard", orderedBy: "PRV1", date: "10/20/2026" },
      { id: "O2", patient: "P2", kind: "lab", item: "lipid", name: "Lipid panel", details: { priority: "Routine", dx: "I10" }, status: "Signed", mode: "Standard", orderedBy: "PRV3", date: "10/20/2026" },
    ],
  }),
  tasks: [
    {
      instruction: "Room 2: open the chart that matches DOB 03/14/1962 and collect the A1c.",
      hint: "Patients › Name: Gonzalez, Maria › Search › two rows › open the one with DOB 03/14/1962 › Orders › click Hemoglobin A1c › Collect specimen.",
      steps: [{ action: { kind: "command", id: "ehr.order.collect" }, requires: { selection: "order:O1" }, selectHint: "Open the 03/14/1962 chart and click the Hemoglobin A1c order first." }],
    },
    {
      instruction:
        "Room 4: open the other Maria Gonzalez's chart (DOB 11/02/1962). Before you draw the lipid panel she mentions she had breakfast an hour ago. Ask the provider whether to draw it non-fasting.",
      hint: "Close the chart › Patients › search again › open the row with DOB 11/02/1962 › Vitals & I/O › Notify… › Notify: Provider › Reason: Other › SBAR: lipid panel ordered, patient ate breakfast at 9:00 › Send now.",
      steps: [{ action: { kind: "dialog", id: "ehr.notify", values: { patient: "P2", to: "Provider", reason: "Other" } } }],
    },
    {
      instruction: "The provider says to draw it today and note that it is non-fasting. Collect the lipid panel.",
      hint: "Orders › click Lipid panel › Collect specimen.",
      steps: [{ action: { kind: "command", id: "ehr.order.collect" }, requires: { selection: "order:O2" }, selectHint: "Open the 11/02/1962 chart and click the Lipid panel order first." }],
    },
  ],
};

const winters = pt("P1", "4100620", "Winters", "Gail", "06/06/1957", "Female", [selfCov("PAY3", "Medicare Part B", "Winters", "Gail", "9KX4BD2RM55", "")], { problems: ["E11.9", "I10"] });

const maEmergency: SimDefinition = {
  id: "ma-m8-emergency-1",
  app: "ehr",
  title: "A patient goes pale in the waiting room",
  scenario:
    "You are rooming patients at Lakeside Medical Associates. Gail Winters, waiting for her 2:00 diabetes follow-up, is pale and sweaty and says the room feels far away. You bring her straight back, lay her down, and take her vital signs. You stay with her and call for help; documenting comes after help is on the way.",
  fileName: "Northstar EHR · Lakeside Clinical",
  minutes: 4,
  initial: lakeside({
    session: MA,
    department: CLINIC,
    clock: "13:55",
    workspaces: ["tracker", "chart"],
    chartTabs: ["facesheet", "vitals"],
    nav: { ws: "chart", chart: "P1", tab: "vitals" },
    patients: [winters],
    appointments: [{ id: "V1", patient: "P1", provider: "PRV1", date: "2026-10-20", time: "14:00", minutes: 15, type: "Follow-up", reason: "Diabetes follow-up", status: "Arrived", since: "13:48" }],
  }),
  tasks: [
    {
      instruction: "Call the provider to the room now: her blood pressure is 86/52 and her pulse is 124.",
      hint: "Vitals & I/O › Notify… › Notify: Provider › Reason: New abnormal vital signs › SBAR: pale, sweaty, near fainting; BP 86/52, pulse 124 › Send now. Getting help comes before charting.",
      steps: [{ action: { kind: "dialog", id: "ehr.notify", values: { patient: "P1", to: "Provider", reason: "New abnormal vital signs" } } }],
    },
    {
      instruction: "Help is on the way. Document what you measured: BP 86/52, pulse 124, respirations 22, SpO2 94, then file.",
      hint: "Vitals & I/O › type each value and press Enter › File vitals. Four values are flagged.",
      steps: [
        { action: { kind: "type", target: "P1.v.bp", value: "86/52" } },
        { action: { kind: "type", target: "P1.v.pulse", value: "124" } },
        { action: { kind: "type", target: "P1.v.resp", value: "22" } },
        { action: { kind: "type", target: "P1.v.spo2", value: "94" } },
        { action: { kind: "command", id: "ehr.vitals.file", value: "P1" } },
      ],
    },
    {
      instruction: "Dr. Okafor is with Gail now. Update the tracker so the front desk knows where she is.",
      hint: "Tracker › click Gail's card › With provider.",
      steps: [{ action: { kind: "command", id: "ehr.track.status", value: "With provider" }, requires: { selection: "appt:V1" }, selectHint: "Click Gail Winters's card on the tracker first." }],
    },
  ],
};

const lopez = pt("P1", "4100707", "Lopez", "Ana", "05/19/1990", "Female", [selfCov("PAY2", "Silver HMO", "Lopez", "Ana", "AFH419030882", "LMA-7730")]);
const grant = pt("P2", "4100714", "Grant", "Wesley", "01/08/1979", "Male", [selfCov("PAY1", "Gold PPO", "Grant", "Wesley", "ENH51331908", "LMA-2026")], { problems: ["I10"] });
const ito = pt("P3", "4100721", "Ito", "Kenji", "09/12/1966", "Male", [selfCov("PAY1", "Gold PPO", "Ito", "Kenji", "ENH51331940", "LMA-2026")]);
const shah = pt("P4", "4100738", "Shah", "Priyanka", "08/25/1993", "Female", [selfCov("PAY2", "Silver HMO", "Shah", "Priyanka", "AFH419031247", "LMA-7730", { copay: "30.00" }, { copay: "30.00" })]);

const maScheduling: SimDefinition = {
  id: "ma-m9-schedule-1",
  app: "ehr",
  title: "Build a schedule that keeps the day on time",
  scenario:
    "You manage the schedule at Lakeside Medical Associates. Ana Lopez, a new patient with several problems, wants the first opening with Dr. Okafor on 10/22. A new-patient visit needs 30 minutes, so a 15-minute gap will not do. You also have a confirmation call, a cancellation, and a patient at the window.",
  fileName: "Northstar EHR · Lakeside Front Desk",
  minutes: 7,
  initial: lakeside({
    session: FRONT,
    department: "Lakeside Medical Associates (Front Desk)",
    workspaces: ["search", "schedule", "tracker", "chart"],
    chartTabs: ["facesheet", "registration"],
    nav: { ws: "schedule", day: "2026-10-22" },
    patients: [lopez, grant, ito, shah],
    appointments: [
      { id: "V1", patient: "P2", provider: "PRV1", date: "2026-10-22", time: "08:00", minutes: 30, type: "Annual physical", reason: "Annual physical", status: "Scheduled" },
      { id: "V2", patient: "P3", provider: "PRV1", date: "2026-10-22", time: "08:45", minutes: 15, type: "Follow-up", reason: "Lab review", status: "Scheduled" },
      { id: "V3", patient: "P2", provider: "PRV1", date: "2026-10-22", time: "09:15", minutes: 15, type: "Follow-up", reason: "Blood pressure recheck", status: "Scheduled" },
      { id: "V4", patient: "P3", provider: "PRV1", date: "2026-10-22", time: "09:30", minutes: 30, type: "Procedure", reason: "Wart removal", status: "Scheduled" },
      { id: "V5", patient: "P4", provider: "PRV3", date: "2026-10-20", time: "09:30", minutes: 15, type: "Sick visit", reason: "Cough", status: "Scheduled" },
    ],
  }),
  tasks: [
    {
      instruction: "Book Ana Lopez as a new patient with Dr. Okafor at the first time on 10/22 that has a full 30 minutes free. Reason: Establish care.",
      hint: "Schedule › 10/22 › Dr. Okafor's column: 8:30 and 9:00 are only 15-minute gaps. 10:00 is the first time with 30 minutes free › click the 10:00 slot › New appointment › Patient: Lopez, Ana › Visit type: New patient › Reason: Establish care › Book appointment.",
      steps: [
        {
          action: { kind: "dialog", id: "ehr.appt.new", values: { patient: "P1", type: "New patient", reason: "Establish care" } },
          requires: { selection: "slot:PRV1@2026-10-22T10:00" },
          selectHint: "Click Dr. Okafor's 10:00 slot on 10/22 first.",
        },
      ],
    },
    {
      instruction: "Kenji Ito returned your call and confirmed his 8:45 appointment. Mark it confirmed.",
      hint: "Schedule › click Kenji's 8:45 appointment › Confirm.",
      steps: [{ action: { kind: "command", id: "ehr.appt.confirm" }, requires: { selection: "appt:V2" }, selectHint: "Click Kenji Ito's 8:45 appointment first." }],
    },
    {
      instruction: "Wesley Grant calls to cancel his 9:15 blood pressure recheck; he will call back to reschedule. Cancel it so the slot opens.",
      hint: "Schedule › click Wesley's 9:15 appointment › Cancel appointment.",
      steps: [{ action: { kind: "command", id: "ehr.appt.cancel" }, requires: { selection: "appt:V3" }, selectHint: "Click Wesley Grant's 9:15 appointment first." }],
    },
    {
      instruction: "Priyanka Shah is at the window for today's 9:30 sick visit. Check her in: you scanned her photo ID and card and she paid her $30.00 copay by credit card.",
      hint: "Schedule › go to today (10/20) › click Priyanka's 9:30 appointment › Check in › check Photo ID and insurance card scanned › Amount collected 30.00 › Payment method: Credit card › Check in.",
      steps: [
        {
          action: { kind: "dialog", id: "ehr.checkin", values: { collected: "30.00", method: "Credit card" } },
          requires: { selection: "appt:V5" },
          selectHint: "Click Priyanka Shah's 9:30 appointment on 10/20 first.",
        },
      ],
    },
  ],
};

const fields = pt("P1", "4100812", "Fields", "Omar", "10/17/1994", "Male", [selfCov("PAY1", "Gold PPO", "Fields", "Omar", "ENH51340066", "LMA-2026")], {
  documents: [
    { id: "D1", date: "05/04/2026", type: "Progress note", title: "Annual physical", summary: "Preventive visit" },
    { id: "D2", date: "09/28/2026", type: "Progress note", title: "Knee pain visit", summary: "Exam, X-ray order, referral to orthopedics" },
    { id: "D3", date: "09/28/2026", type: "Imaging result", title: "X-ray right knee", summary: "Report" },
    { id: "D4", date: "10/06/2026", type: "Lab result", title: "STI screening panel", summary: "Results" },
  ],
});

const maDisclosures: SimDefinition = {
  id: "ma-m10-disclosures-1",
  app: "ehr",
  title: "Three requests for one patient's records",
  scenario:
    "You work the front desk at Lakeside Medical Associates. In one morning, three people ask about Omar Fields. Each request has a different rule: treatment, payment, and someone with no right to the information at all. Record each one in his chart.",
  fileName: "Northstar EHR · Lakeside Front Desk",
  minutes: 5,
  initial: lakeside({
    session: FRONT,
    department: "Lakeside Medical Associates (Front Desk)",
    workspaces: ["search", "chart"],
    chartTabs: ["facesheet", "documents"],
    nav: { ws: "chart", chart: "P1", tab: "documents" },
    patients: [fields],
  }),
  tasks: [
    {
      instruction: "The orthopedic office Dr. Okafor referred Omar to asks for the knee visit note and the X-ray report before his appointment. Release them by secure fax.",
      hint: "Documents › Release of information › Requested by: Another provider (treatment) › check the two 09/28/2026 documents › Format: Secure fax › Decision: Release now › Record request. Treatment disclosures do not need the patient's authorization.",
      steps: [{ action: { kind: "dialog", id: "ehr.roi", values: { patient: "P1", requester: "Another provider (treatment)", docs: "D2,D3", format: "Secure fax", decision: "Release now" } } }],
    },
    {
      instruction: "Empire Northstar asks for records to process the claim for the 09/28 knee X-ray. Send only what that claim needs.",
      hint: "Release of information › Requested by: Payer: records request for a claim › check only the 09/28 X-ray report › Format: Secure fax › Decision: Release now › Record request. The STI results are not part of this claim.",
      steps: [{ action: { kind: "dialog", id: "ehr.roi", values: { patient: "P1", requester: "Payer: records request for a claim", docs: "D3", format: "Secure fax", decision: "Release now" } } }],
    },
    {
      instruction: "Omar's father calls and asks whether his adult son was seen this month and what the tests showed. Omar has not authorized him. Record the request and the decision.",
      hint: "Release of information › Requested by: Family member without authorization › leave the documents unchecked › Decision: Decline: no valid authorization › Record request. Do not confirm that Omar is a patient here.",
      steps: [{ action: { kind: "dialog", id: "ehr.roi", values: { patient: "P1", requester: "Family member without authorization", decision: "Decline: no valid authorization" } } }],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Patient Care Technician                                             */
/* ------------------------------------------------------------------ */

const unit = (d: Parameters<typeof lakeside>[0]) => lakeside({ facility: "Lakeside Regional", department: UNIT, session: PCT, ...d });

const brennan = pt("P1", "5200114", "Brennan", "Thomas", "03/29/1948", "Male", [selfCov("PAY3", "Medicare Part B", "Brennan", "Thomas", "1QW7ER2TY34", "")], {
  vitals: [
    vs("VS1", "10/18/2026 08:00", "R. Lim, PCT", { bp: "126/78", pulse: "62", resp: "16", temp: "98.2", spo2: "97", pain: "2" }),
    vs("VS2", "10/19/2026 08:00", "R. Lim, PCT", { bp: "130/80", pulse: "64", resp: "16", temp: "98.4", spo2: "97", pain: "2" }),
    vs("VS3", "10/19/2026 20:00", "D. Okoye, PCT", { bp: "124/76", pulse: "60", resp: "16", temp: "98.0", spo2: "98", pain: "1" }),
  ],
});
const sousa = pt("P2", "5200121", "Sousa", "Beatriz", "08/11/1952", "Female", [selfCov("PAY3", "Medicare Part B", "Sousa", "Beatriz", "5ZX1CV6BN78", "")], {
  vitals: [vs("VS1", "10/19/2026 20:00", "D. Okoye, PCT", { bp: "138/84", pulse: "80", resp: "18", temp: "98.6", spo2: "96", pain: "3" })],
});

const pctVitals: SimDefinition = {
  id: "pct-m3-vitals-round-1",
  app: "ehr",
  title: "The 0800 vitals round: numbers and trends",
  scenario:
    "You take the 0800 vital signs on 4 West at Lakeside Regional. Enter each patient's measurements and file them. Then look at the flowsheet: a value can be inside the normal range and still be a change worth reporting.",
  fileName: "Northstar EHR · Lakeside Regional",
  minutes: 6,
  initial: unit({
    clock: "08:05",
    workspaces: ["search", "chart"],
    chartTabs: ["vitals", "facesheet"],
    nav: { ws: "chart", chart: "P1", tab: "vitals" },
    patients: [brennan, sousa],
  }),
  tasks: [
    {
      instruction: "Thomas Brennan, bed 7: BP 128/80, pulse 98, respirations 18, temperature 98.6, SpO2 96, pain 2. Enter and file them.",
      hint: "Vitals & I/O › type each value and press Enter › File vitals.",
      steps: [
        { action: { kind: "type", target: "P1.v.bp", value: "128/80" } },
        { action: { kind: "type", target: "P1.v.pulse", value: "98" } },
        { action: { kind: "type", target: "P1.v.resp", value: "18" } },
        { action: { kind: "type", target: "P1.v.temp", value: "98.6" } },
        { action: { kind: "type", target: "P1.v.spo2", value: "96" } },
        { action: { kind: "type", target: "P1.v.pain", value: "2" } },
        { action: { kind: "command", id: "ehr.vitals.file", value: "P1" } },
      ],
    },
    {
      instruction: "Nothing was flagged, but compare his pulse with the flowsheet. Report the change to his nurse.",
      hint: "His pulse has been 60 to 64 for two days; 98 is a jump of more than 30. Vitals & I/O › Notify… › Notify: Patient's nurse (RN) › Reason: Other › SBAR: Pulse 98 at 0800, baseline 60 to 64 for two days › Send now.",
      steps: [{ action: { kind: "dialog", id: "ehr.notify", values: { patient: "P1", to: "Patient's nurse (RN)", reason: "Other" } } }],
    },
    {
      instruction: "Beatriz Sousa, bed 9: BP 134/82, pulse 78, respirations 18, temperature 98.4, SpO2 96, pain 3. Open her chart, enter and file them.",
      hint: "Patients › Sousa, Beatriz › Open chart › Vitals & I/O › type each value › File vitals.",
      steps: [
        { action: { kind: "type", target: "P2.v.bp", value: "134/82" } },
        { action: { kind: "type", target: "P2.v.pulse", value: "78" } },
        { action: { kind: "type", target: "P2.v.resp", value: "18" } },
        { action: { kind: "type", target: "P2.v.temp", value: "98.4" } },
        { action: { kind: "type", target: "P2.v.spo2", value: "96" } },
        { action: { kind: "type", target: "P2.v.pain", value: "3" } },
        { action: { kind: "command", id: "ehr.vitals.file", value: "P2" } },
      ],
    },
  ],
};

const king = pt("P1", "5200208", "King", "Dolores", "12/14/1940", "Female", [selfCov("PAY3", "Medicare Part B", "King", "Dolores", "7RT2YU5IO61", "")], {
  io: [
    { id: "IO1", at: "10/20/2026 07:30", kind: "Intake", type: "IV fluids", ml: 400 },
    { id: "IO2", at: "10/20/2026 07:45", kind: "Output", type: "Urine", ml: 150 },
  ],
});

const pctIo: SimDefinition = {
  id: "pct-m5-intake-output-1",
  app: "ehr",
  title: "Count what goes in and what comes out",
  scenario:
    "You care for Dolores King on 4 West at Lakeside Regional. Her nurse asked for strict intake and output: every cup measured, every void measured. The night shift already recorded her IV fluids and one void. Record the rest of the morning, then look at the balance.",
  fileName: "Northstar EHR · Lakeside Regional",
  minutes: 5,
  initial: unit({
    clock: "11:10",
    workspaces: ["search", "chart"],
    chartTabs: ["vitals", "facesheet"],
    nav: { ws: "chart", chart: "P1", tab: "vitals" },
    patients: [king],
  }),
  tasks: [
    {
      instruction: "At breakfast she drank one full 8-ounce carton of milk and half of a 6-ounce cup of juice. Record the total as oral intake in mL (1 ounce = 30 mL).",
      hint: "8 oz × 30 = 240 mL, plus 3 oz × 30 = 90 mL: 330 mL. Vitals & I/O › Intake and output › Record… › Intake › Type: Oral fluids › Amount 330 › Record.",
      steps: [{ action: { kind: "dialog", id: "ehr.io.add", values: { patient: "P1", kind: "Intake", type: "Oral fluids", ml: "330" } } }],
    },
    {
      instruction: "At 11:00 you measured 120 mL of urine in the commode hat. Record it.",
      hint: "Record… › Output › Type: Urine › Amount 120 › Record.",
      steps: [{ action: { kind: "dialog", id: "ehr.io.add", values: { patient: "P1", kind: "Output", type: "Urine", ml: "120" } } }],
    },
    {
      instruction: "Her total urine output since 07:00 is 270 mL against 730 mL in. Her nurse wants to know if output stays low. Report it.",
      hint: "Notify… › Notify: Patient's nurse (RN) › Reason: Low urine output › SBAR: 270 mL urine out since 0700, intake 730 mL › Send now.",
      steps: [{ action: { kind: "dialog", id: "ehr.notify", values: { patient: "P1", to: "Patient's nurse (RN)", reason: "Low urine output" } } }],
    },
  ],
};

const reyes = pt("P1", "5200315", "Reyes", "Alma", "05/03/1955", "Female", [selfCov("PAY3", "Medicare Part B", "Reyes", "Alma", "2PL9OK8IJ07", "")], { problems: ["N39.0"] });
const reese = pt("P2", "5200322", "Reese", "Alma", "05/30/1955", "Female", [selfCov("PAY3", "Medicare Part B", "Reese", "Alma", "3MN5BV4CX12", "")], { problems: ["E11.9"] });

const pctSpecimens: SimDefinition = {
  id: "pct-m5-specimens-1",
  app: "ehr",
  title: "Two urine specimens, two rooms, no mix-ups",
  scenario:
    "You collect specimens on 4 West at Lakeside Regional. Alma Reyes (room 412, DOB 05/03/1955) and Alma Reese (room 414, DOB 05/30/1955) each have a urinalysis ordered. Take one requisition into one room at a time, check two identifiers against the wristband, and mark each collection in that patient's chart.",
  fileName: "Northstar EHR · Lakeside Regional",
  minutes: 4,
  initial: unit({
    workspaces: ["search", "chart"],
    chartTabs: ["facesheet", "vitals", "orders"],
    nav: { ws: "search" },
    patients: [reyes, reese],
    orders: [
      { id: "O1", patient: "P1", kind: "lab", item: "ua", name: "Urinalysis, dipstick", details: { priority: "Routine", dx: "N39.0" }, status: "Signed", mode: "Standard", orderedBy: "PRV1", date: "10/20/2026" },
      { id: "O2", patient: "P2", kind: "lab", item: "ua", name: "Urinalysis, dipstick", details: { priority: "Routine", dx: "E11.9" }, status: "Signed", mode: "Standard", orderedBy: "PRV3", date: "10/20/2026" },
    ],
  }),
  tasks: [
    {
      instruction: "Room 412 first. Open Alma Reyes's chart (DOB 05/03/1955) and mark her specimen collected.",
      hint: "Patients › Name: Reyes, Alma › Search › check the DOB › Open chart › Orders › click Urinalysis, dipstick › Collect specimen. Reese and Reyes look alike on a list; the DOB is what tells them apart.",
      steps: [{ action: { kind: "command", id: "ehr.order.collect" }, requires: { selection: "order:O1" }, selectHint: "Open Alma Reyes's chart and click her urinalysis order first." }],
    },
    {
      instruction: "Now room 414: Alma Reese (DOB 05/30/1955).",
      hint: "Close the chart › Patients › Reese, Alma › Open chart › Orders › Urinalysis, dipstick › Collect specimen.",
      steps: [{ action: { kind: "command", id: "ehr.order.collect" }, requires: { selection: "order:O2" }, selectHint: "Open Alma Reese's chart and click her urinalysis order first." }],
    },
    {
      instruction: "Alma Reese is on strict intake and output. The void you collected from was 200 mL. Record it in her chart.",
      hint: "Her chart › Vitals & I/O › Intake and output › Record… › Output › Type: Urine › Amount 200 › Record.",
      steps: [{ action: { kind: "dialog", id: "ehr.io.add", values: { patient: "P2", kind: "Output", type: "Urine", ml: "200" } } }],
    },
  ],
};

const moss = pt("P1", "5200401", "Moss", "Evelyn", "02/17/1946", "Female", [selfCov("PAY3", "Medicare Part B", "Moss", "Evelyn", "8UH6YG5TF43", "")], {
  vitals: [
    vs("VS1", "10/19/2026 08:00", "R. Lim, PCT", { bp: "132/78", pulse: "76", resp: "16", temp: "98.4", spo2: "98", pain: "1" }),
    vs("VS2", "10/19/2026 20:00", "D. Okoye, PCT", { bp: "128/76", pulse: "78", resp: "16", temp: "98.6", spo2: "97", pain: "1" }),
    vs("VS3", "10/20/2026 08:00", "BEOC Student", { bp: "130/80", pulse: "80", resp: "18", temp: "98.8", spo2: "97", pain: "1" }),
  ],
});

const pctDeterioration: SimDefinition = {
  id: "pct-m6-deterioration-1",
  app: "ehr",
  title: "\"I just feel strange\": measure, report, escalate",
  scenario:
    "It is 2:00 PM on 4 West at Lakeside Regional. Evelyn Moss, who has been chatty all week, is quiet and says she just feels strange. You take a full set of vital signs and compare them with her baseline on the flowsheet. Her nurse is in an isolation room. If your first report does not get her assessed, you escalate.",
  fileName: "Northstar EHR · Lakeside Regional",
  minutes: 5,
  initial: unit({
    clock: "14:00",
    workspaces: ["search", "chart"],
    chartTabs: ["vitals", "facesheet"],
    nav: { ws: "chart", chart: "P1", tab: "vitals" },
    patients: [moss],
  }),
  tasks: [
    {
      instruction: "Enter and file what you measured: BP 104/62, pulse 112, respirations 26, temperature 100.8, SpO2 92, pain 2.",
      hint: "Vitals & I/O › type each value and press Enter › File vitals. Compare with this morning: pulse 80, respirations 18, SpO2 97, BP 130/80.",
      steps: [
        { action: { kind: "type", target: "P1.v.bp", value: "104/62" } },
        { action: { kind: "type", target: "P1.v.pulse", value: "112" } },
        { action: { kind: "type", target: "P1.v.resp", value: "26" } },
        { action: { kind: "type", target: "P1.v.temp", value: "100.8" } },
        { action: { kind: "type", target: "P1.v.spo2", value: "92" } },
        { action: { kind: "type", target: "P1.v.pain", value: "2" } },
        { action: { kind: "command", id: "ehr.vitals.file", value: "P1" } },
      ],
    },
    {
      instruction: "Report to her nurse with SBAR.",
      hint: "Notify… › Notify: Patient's nurse (RN) › Reason: New abnormal vital signs › SBAR: S: Evelyn Moss, 412, says she feels strange. B: chatty all week. A: pulse 112 (80 this morning), RR 26, SpO2 92, temp 100.8, BP 104/62. R: please assess her now › Send now.",
      steps: [{ action: { kind: "dialog", id: "ehr.notify", values: { patient: "P1", to: "Patient's nurse (RN)", reason: "New abnormal vital signs" } } }],
    },
    {
      instruction: "Fifteen minutes later her nurse has not come, and Evelyn is now confused about where she is. Escalate.",
      hint: "Notify… › Notify: Rapid response team › Reason: Change in mental status or behavior › Send now. Anyone on the unit may call the rapid response team when they are worried; you do not need permission.",
      steps: [{ action: { kind: "dialog", id: "ehr.notify", values: { patient: "P1", to: "Rapid response team", reason: "Change in mental status or behavior" } } }],
    },
  ],
};

export const medicalAssistingSims: Record<string, SimDefinition[]> = {
  "module-3::measuring-vital-signs": [maVitals],
  "module-3::patient-intake-and-history": [maIntake],
  "module-4::records-management-and-privacy": [maPrivacy],
  "module-7::specimen-handling-and-clia": [maSpecimens],
  "module-8::recognizing-and-responding-to-emergencies": [maEmergency],
  "module-9::scheduling-appointments": [maScheduling],
  "module-10::patient-rights-and-disclosures": [maDisclosures],
};

export const patientCareTechSims: Record<string, SimDefinition[]> = {
  "module-3::vital-signs-for-pcts": [pctVitals],
  "module-5::nutrition-hydration-and-elimination": [pctIo],
  "module-5::specimen-collection-for-pcts": [pctSpecimens],
  "module-6::recognizing-deterioration": [pctDeterioration],
};
