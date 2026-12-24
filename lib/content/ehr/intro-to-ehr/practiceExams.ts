import { Lesson } from "@/types/lesson";

/**
 * Practice midterm and practice final for Intro to EHR.
 *
 * The graded exams are given by the instructor in class. These ungraded
 * practice exams are written for this site from the course's own lessons;
 * no question is taken from a graded exam. The slugs stay "midterm-exam" and
 * "final-exam" so existing links and progress keep working.
 */

export const practiceMidtermLesson: Lesson = {
  slug: "midterm-exam",
  title: "Midterm Exam and Practice Midterm",
  description:
    "What the midterm covers, how to approach it, and a 15-question ungraded practice midterm on Modules 1 to 4 with an explanation for every answer.",
  objectives: [
    "Know what the midterm covers and how coding questions are written",
    "Answer exam-style questions on workflow, the revenue cycle, ICD-10-CM, CPT and HCPCS",
    "Use every wrong answer to choose what to review",
  ],
  duration: "40 min",
  videoUrl: "https://www.youtube.com/embed/OkL4h6rOk6I",
  sections: [
    {
      heading: "About the midterm",
      blocks: [
        {
          type: "callout",
          variant: "info",
          text: "If you are taking this course in a class, your instructor gives the graded midterm in Brightspace. It covers Modules 1 to 4 and uses multiple choice, true/false and short answer questions. The practice midterm below is ungraded and separate from it.",
        },
        {
          type: "paragraph",
          text: "Coding questions often turn on one word: outpatient, same day, documented, established. Read the whole scenario, decide what the documentation supports, and only then look at the options. Take the practice midterm without notes, then read every explanation, including for the questions you got right.",
        },
      ],
    },
    {
      heading: "Practice",
      blocks: [
        {
          type: "drag-drop",
          mode: "sort",
          title: "Sort the codes by code set",
          prompt: "Sort each code into the code set it comes from.",
          buckets: [
            { id: "icd", label: "ICD-10-CM" },
            { id: "cpt", label: "CPT" },
            { id: "hcpcs", label: "HCPCS Level II" },
          ],
          items: [
            { id: "a", text: "J18.9", bucket: "icd" },
            { id: "b", text: "E11.9", bucket: "icd" },
            { id: "c", text: "99213", bucket: "cpt" },
            { id: "d", text: "99204", bucket: "cpt" },
            { id: "e", text: "A4253", bucket: "hcpcs" },
            { id: "f", text: "J1100", bucket: "hcpcs" },
          ],
          explanation: "ICD-10-CM codes start with a letter and have a decimal point. CPT Category I codes are five digits. HCPCS Level II codes are one letter followed by four digits, so J18.9 and J1100 are easy to mix up.",
        },
      ],
    },
    {
      heading: "Part 1: EHR basics, workflow and the revenue cycle",
      blocks: [
        {
          type: "knowledge-check",
          question: "Which describes an EHR rather than an EMR?",
          options: [
            "A digital chart used inside one practice only",
            "A record designed to be shared across providers and settings",
            "A paper chart that has been scanned",
            "A billing system with no clinical data",
          ],
          correctIndex: 1,
          explanation: "An EHR is built to move with the patient across organizations. An EMR is a digital chart for one practice.",
          optionRationales: ["That is an EMR.", "Correct.", "Scanning makes an image, not a working record.", "An EHR holds clinical data."],
        },
        {
          type: "knowledge-check",
          question: "What does an EHR's audit trail record?",
          options: ["Only billing changes", "Who viewed or changed the record, and when", "The patient's appointment history only", "Nothing; it is optional"],
          correctIndex: 1,
          explanation: "Every access and edit is logged. That is how inappropriate access is detected and how corrections stay traceable.",
          optionRationales: ["It covers clinical access and edits too.", "Correct.", "That is the schedule.", "Audit controls are required under HIPAA's Security Rule."],
        },
        {
          type: "knowledge-check",
          question: "A claim is denied because the patient's coverage had ended. Which phase of the revenue cycle did the problem start in?",
          options: ["Front end (patient access)", "Middle (coding and documentation)", "Back end (patient financial services)", "Payer adjudication"],
          correctIndex: 0,
          explanation: "Eligibility is verified at the front end. The denial shows up at the back end, but it started before the visit.",
          optionRationales: ["Correct.", "Coding was not the problem.", "The back end receives the denial; it did not cause it.", "The payer only applied the fact that coverage had ended."],
        },
        {
          type: "knowledge-check",
          question: "Which step comes right after the clinical encounter and documentation in the patient workflow?",
          options: ["Eligibility verification", "Check-out and referrals", "Payer adjudication", "Scheduling"],
          correctIndex: 1,
          explanation: "The patient checks out, referrals and follow-up are arranged, and then coding begins.",
          optionRationales: ["That happens before the visit.", "Correct.", "That is near the end of the cycle.", "That is the first step."],
        },
        {
          type: "knowledge-check",
          question: "A service is covered and authorized, but the claim is denied. What else had to be true?",
          options: ["The patient paid a copay", "The documentation had to support medical necessity", "The provider is a specialist", "The claim was mailed on paper"],
          correctIndex: 1,
          explanation: "Coverage, authorization and medical necessity are three separate checks. A service can pass two and fail the third.",
          optionRationales: ["Copays do not decide payment.", "Correct.", "Specialty does not decide it.", "Paper or electronic does not decide it."],
        },
      ],
    },
    {
      heading: "Part 2: ICD-10-CM",
      blocks: [
        {
          type: "knowledge-check",
          question: "What does the first character of every ICD-10-CM code tell you?",
          options: ["It is always a number", "It is a letter that points to the chapter", "It is the laterality", "It is the encounter type"],
          correctIndex: 1,
          explanation: "The first character is a letter, and it places the code in its chapter.",
          optionRationales: ["The first character is always a letter.", "Correct.", "Laterality is usually in a later character.", "The encounter is the 7th character, when required."],
        },
        {
          type: "knowledge-check",
          question: "An Excludes1 note between two conditions means:",
          options: ["They may be coded together", "They are generally not coded together", "Code the other one first", "Add a 7th character"],
          correctIndex: 1,
          explanation: "Excludes1 means \"not coded here\": the conditions generally cannot be reported together.",
          optionRationales: ["That describes Excludes2.", "Correct.", "That is a code-first note.", "Unrelated to Excludes notes."],
        },
        {
          type: "knowledge-check",
          question: "An outpatient note says \"fever, suspected flu.\" What is coded?",
          options: ["Flu", "Fever", "Both", "Neither"],
          correctIndex: 1,
          explanation: "\"Suspected\" is uncertain, so outpatient coding reports the documented symptom.",
          optionRationales: ["Flu is not confirmed.", "Correct.", "Coding the uncertain flu is the error.", "The fever is documented and is coded."],
        },
      ],
    },
    {
      heading: "Part 3: CPT, modifiers and HCPCS",
      blocks: [
        {
          type: "knowledge-check",
          question: "Which CPT category is used for emerging technology?",
          options: ["Category I", "Category II", "Category III", "HCPCS Level II"],
          correctIndex: 2,
          explanation: "Category III codes (four digits and a T) track emerging technology and new procedures.",
          optionRationales: ["Category I is for established services.", "Category II is for performance measurement.", "Correct.", "HCPCS is a different code set."],
        },
        {
          type: "knowledge-check",
          question: "A provider performs a minor procedure and, on the same day, a significant, separately documented office visit for a different problem. Which modifier goes on the visit code?",
          options: ["59", "25", "RT", "No modifier"],
          correctIndex: 1,
          explanation: "Modifier 25 attaches to the E/M code when a significant, separately identifiable visit happens on the same day as a procedure.",
          optionRationales: ["59 separates distinct procedures, not a visit.", "Correct.", "RT means the right side.", "Without 25 the visit is usually bundled into the procedure."],
        },
        {
          type: "knowledge-check",
          question: "What is modifier 59 for?",
          options: ["A separate visit on the same day", "A distinct procedural service that would otherwise look bundled", "A bilateral procedure", "A telehealth visit"],
          correctIndex: 1,
          explanation: "Modifier 59 shows that two procedures were truly distinct, for example at different sites or sessions.",
          optionRationales: ["That is modifier 25.", "Correct.", "Bilateral has its own modifier.", "Telehealth uses other modifiers."],
        },
        {
          type: "knowledge-check",
          question: "A patient is given a pair of crutches. Which HCPCS letter category?",
          options: ["A", "E", "J", "L"],
          correctIndex: 1,
          explanation: "E codes cover durable medical equipment, including crutches, wheelchairs and oxygen.",
          optionRationales: ["A codes are transportation and supplies.", "Correct.", "J codes are mostly drugs given other than by mouth.", "L codes are orthotics and prosthetics."],
        },
        {
          type: "knowledge-check",
          question: "An injectable drug given in the office is reported with which HCPCS letter?",
          options: ["A", "E", "J", "L"],
          correctIndex: 2,
          explanation: "J codes report drugs administered other than by mouth, by the unit of the dose.",
          optionRationales: ["A is transportation and supplies.", "E is equipment.", "Correct.", "L is orthotics and prosthetics."],
        },
        {
          type: "knowledge-check",
          question: "Why must every CPT code on a claim be linked to a diagnosis code?",
          options: [
            "To set the copay",
            "So the payer can see the medical necessity for the service",
            "Because CPT codes have no meaning alone",
            "To choose the claim form",
          ],
          correctIndex: 1,
          explanation: "The diagnosis explains why each service was needed. A service linked to a diagnosis that does not support it is denied.",
          optionRationales: ["Copays come from the plan.", "Correct.", "CPT codes describe services fine on their own; the link explains why.", "The claim form depends on the provider type."],
        },
        {
          type: "knowledge-check",
          question: "In the EHR Simulator, where would you confirm that a patient's insurance is active before a visit?",
          options: ["The results inbox", "Registration and insurance review for the patient", "The order entry screen", "The aging report"],
          correctIndex: 1,
          explanation: "Insurance review is part of registration, the front-end step you practiced in the Module 2 lab.",
          optionRationales: ["Results come after testing.", "Correct.", "Orders are placed during the encounter.", "Aging tracks unpaid balances afterward."],
        },
      ],
    },
  ],
  challenge: [
    {
      type: "paragraph",
      text: "Count your correct answers. For each miss, write the module and topic in a list. Review those lessons, then retake the practice midterm. Aim for 13 of 15 before the graded exam.",
    },
  ],
};

export const practiceFinalLesson: Lesson = {
  slug: "final-exam",
  title: "Course Final Exam and Practice Final",
  description:
    "What the final covers, and a 15-question ungraded practice final on the whole course, weighted toward Modules 5 to 8, with an explanation for every answer.",
  objectives: [
    "Know what the cumulative final covers",
    "Answer exam-style questions on PCMH, CPOE, HIPAA, patient access rights, compliance and EHR data",
    "Find the topics to review before the graded final",
  ],
  duration: "40 min",
  videoUrl: "https://www.youtube.com/embed/1TRzAXj5LCg",
  sections: [
    {
      heading: "About the final",
      blocks: [
        {
          type: "callout",
          variant: "info",
          text: "If you are taking this course in a class, your instructor gives the graded final in Brightspace. It is cumulative across Modules 1 to 8. The practice final below is ungraded and separate from it.",
        },
        {
          type: "paragraph",
          text: "Review the practice midterm questions you missed, your simulator lab debriefs, and this practice final. Read every explanation, right or wrong.",
        },
      ],
    },
    {
      heading: "Practice",
      blocks: [
        {
          type: "drag-drop",
          mode: "match",
          title: "Final review: who, what and which rule",
          prompt: "Match each item to its description.",
          items: [
            { id: "a", text: "CPOE", match: "Providers enter orders directly in the EHR" },
            { id: "b", text: "Business associate", match: "A vendor that handles PHI for the practice" },
            { id: "c", text: "False Claims Act", match: "Penalizes knowingly submitting false claims to the government" },
            { id: "d", text: "Anti-Kickback Statute", match: "Prohibits paying for referrals" },
            { id: "e", text: "Clean claim rate", match: "The share of claims accepted the first time" },
          ],
          explanation: "Use this as a quick check before the practice final. Any match you missed points to the lesson to review.",
        },
      ],
    },
    {
      heading: "Part 1: Care models and CPOE",
      blocks: [
        {
          type: "knowledge-check",
          question: "What is the main idea of a Patient-Centered Medical Home?",
          options: [
            "A hospital unit for long stays",
            "A primary care practice that coordinates all of a patient's care through one team",
            "Home health visits only",
            "A billing model for specialists",
          ],
          correctIndex: 1,
          explanation: "A PCMH coordinates care, emphasizes prevention and access, and keeps the patient at the center.",
          optionRationales: ["Not an inpatient unit.", "Correct.", "Not limited to home visits.", "It is a care model, not a billing model."],
        },
        {
          type: "knowledge-check",
          question: "Federally Qualified Health Centers mainly serve:",
          options: ["Only patients with private insurance", "Underserved communities, regardless of ability to pay", "Hospital inpatients", "Workers' compensation cases"],
          correctIndex: 1,
          explanation: "FQHCs provide primary care in underserved areas and offer sliding-fee scales.",
          optionRationales: ["They serve everyone.", "Correct.", "They are outpatient.", "Not a workers' comp program."],
        },
        {
          type: "knowledge-check",
          question: "What is the biggest safety benefit of CPOE?",
          options: [
            "Faster billing",
            "Fewer errors from handwriting, transcription and missed interactions",
            "Fewer orders overall",
            "It replaces the provider's judgment",
          ],
          correctIndex: 1,
          explanation: "Typed, structured orders checked by clinical decision support remove whole classes of error.",
          optionRationales: ["Billing is not the main point.", "Correct.", "Volume is not the goal.", "CDS supports judgment; it does not replace it."],
        },
        {
          type: "knowledge-check",
          question: "Providers start overriding alerts without reading them because there are so many. This is called:",
          options: ["Interoperability", "Alert fatigue", "Information blocking", "Upcoding"],
          correctIndex: 1,
          explanation: "Alert fatigue is a patient-safety problem. The fix is tuning alerts so the important ones stand out.",
          optionRationales: ["That is about systems sharing data.", "Correct.", "That is about withholding records.", "That is a coding compliance problem."],
        },
      ],
    },
    {
      heading: "Part 2: HIPAA, access and compliance",
      blocks: [
        {
          type: "knowledge-check",
          question: "A billing company processes claims for a clinic and sees PHI. What must be in place?",
          options: ["Nothing", "A business associate agreement", "A patient authorization for every claim", "A court order"],
          correctIndex: 1,
          explanation: "Vendors that handle PHI for a covered entity are business associates and need a BAA.",
          optionRationales: ["HIPAA requires a contract.", "Correct.", "Payment activities do not need patient authorization.", "No court order is involved."],
        },
        {
          type: "knowledge-check",
          question: "A patient asks for a copy of her records. Under HIPAA she has:",
          options: ["No right to them", "A right of access to her own record", "A right only to her billing record", "A right only with a lawyer"],
          correctIndex: 1,
          explanation: "Patients have a right of access, and the 21st Century Cures Act makes delaying it without a valid reason information blocking.",
          optionRationales: ["She does have a right.", "Correct.", "Access covers the designated record set.", "No lawyer is needed."],
        },
        {
          type: "knowledge-check",
          question: "Which disclosure follows the minimum necessary standard?",
          options: [
            "Sending the whole chart to a payer asking about one visit",
            "Sending only the records for the date of service the payer asked about",
            "Reading results to a family member who calls",
            "Posting a schedule with diagnoses at the front desk",
          ],
          correctIndex: 1,
          explanation: "Share only what the request needs.",
          optionRationales: ["Far more than needed.", "Correct.", "Needs authorization.", "Exposes PHI to everyone in the room."],
        },
        {
          type: "knowledge-check",
          question: "Data with all 18 HIPAA identifiers removed so it cannot be linked to a person is called:",
          options: ["Encrypted data", "De-identified data", "A limited data set", "ePHI"],
          correctIndex: 1,
          explanation: "De-identified data is no longer PHI and can be used for research and analysis.",
          optionRationales: ["Encrypted data is still PHI.", "Correct.", "A limited data set keeps some identifiers.", "ePHI is identifiable."],
        },
        {
          type: "knowledge-check",
          question: "What separates a billing error from fraud?",
          options: ["The amount", "Intent, or knowing about it and continuing", "Which payer it was", "Whether it was electronic"],
          correctIndex: 1,
          explanation: "An honest mistake becomes fraud when it is intentional or knowingly repeated.",
          optionRationales: ["Small amounts can be fraud.", "Correct.", "Any payer.", "Format does not matter."],
        },
      ],
    },
    {
      heading: "Part 3: EHR data and the whole cycle",
      blocks: [
        {
          type: "knowledge-check",
          question: "Which report tells you how long unpaid balances have been outstanding?",
          options: ["Census report", "A/R aging report", "Appointment schedule", "Problem list"],
          correctIndex: 1,
          explanation: "The aging report groups balances into buckets such as 0-30, 31-60, 61-90 and over 90 days.",
          optionRationales: ["Census tracks patients in beds.", "Correct.", "The schedule tracks visits.", "The problem list is clinical."],
        },
        {
          type: "knowledge-check",
          question: "A clinic wants a list of every diabetic patient whose last A1c was 9% or higher. Which EHR feature does that?",
          options: ["A query or report filtered on diagnosis and lab value", "The audit trail", "CPOE", "The patient portal"],
          correctIndex: 0,
          explanation: "The EHR is a database. Filtering on a diagnosis and a result value builds a patient registry.",
          optionRationales: ["Correct.", "The audit trail logs access.", "CPOE places orders.", "The portal is for patients."],
        },
        {
          type: "knowledge-check",
          question: "A service was performed and documented but never appeared on a claim. Where did revenue leak?",
          options: ["Front end", "Charge capture in the middle of the cycle", "Payer adjudication", "Patient collections"],
          correctIndex: 1,
          explanation: "A service that is never charged is a charge-capture failure.",
          optionRationales: ["Registration was not the problem.", "Correct.", "The payer never saw it.", "There was nothing to collect."],
        },
        {
          type: "knowledge-check",
          question: "Which certification is the NHA's credential for EHR specialists?",
          options: ["CPC", "CEHRS", "CCMA", "RHIA"],
          correctIndex: 1,
          explanation: "The Certified Electronic Health Records Specialist (CEHRS) is offered by the NHA.",
          optionRationales: ["CPC is a coding credential.", "Correct.", "CCMA is for clinical medical assistants.", "RHIA is a degree-level HIM credential."],
        },
        {
          type: "knowledge-check",
          question: "A provider's order is placed for the wrong patient because two charts were open. Which habit prevents this?",
          options: ["Working faster", "Confirming two patient identifiers before placing any order", "Turning off alerts", "Writing orders on paper"],
          correctIndex: 1,
          explanation: "Two identifiers, every time, before any order, result or document is attached.",
          optionRationales: ["Speed causes it.", "Correct.", "Alerts help prevent it.", "Paper adds transcription errors."],
        },
        {
          type: "knowledge-check",
          question: "Coding: an established patient's visit is coded as a new patient visit. What is the likely result?",
          options: ["Higher payment with no risk", "A denial or recoupment, because the 3-year rule was not met", "Nothing", "An automatic upgrade"],
          correctIndex: 1,
          explanation: "New-patient codes pay more, so payers check the 3-year rule. Billing one wrongly is an overpayment to be returned.",
          optionRationales: ["Overpayments must be returned.", "Correct.", "Payers audit this.", "There is no upgrade."],
        },
      ],
    },
  ],
  challenge: [
    {
      type: "paragraph",
      text: "Count your correct answers. For each miss, write the module and topic. Review those lessons and your lab debriefs, then retake both practice exams. Aim for 13 of 15 on each before the graded final.",
    },
  ],
};
