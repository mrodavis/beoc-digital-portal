import { Lesson } from "@/types/lesson";

/**
 * Module 10: Program Review & Practice Exam.
 *
 * A study guide for Modules 1 to 8 and an ungraded cumulative practice exam.
 * Every question is written for this site; none is taken from a graded exam.
 * No class dates or due dates.
 */

export const module10Lessons: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "program-review-study-guide",
    title: "Program Review: What to Know Cold",
    description:
      "A module-by-module study guide: what you should be able to do, the terms to know, and a quick self-check before the practice exam.",
    duration: "30 min",
    videoUrl: "https://www.youtube.com/embed/A3cEaCvyinQ",
    objectives: [
      "Check yourself against the skills of Modules 1 to 8",
      "Review the terms that show up on every billing and coding exam",
      "Find the module to go back to for anything you missed",
    ],
    sections: [
      {
        heading: "How to use this guide",
        blocks: [
          {
            type: "scenario",
            role: "You are about to sit a billing and coding exam, or your first job interview.",
            text: "You have worked through eight modules. Some of it feels solid; some of it you have not touched in weeks. You do not have time to reread everything.",
            task: "Find your weak spots fast, review those, and leave the rest.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Read each module's \"You should be able to\" list. Say each skill out loud as a sentence, with an example.",
              "Mark any skill you cannot explain. Go back to that module's lesson, not the whole module.",
              "Take the practice exam in the next lesson. Every wrong answer names the module to review.",
            ],
          },
        ],
      },
      {
        heading: "Modules 1 to 4: the cycle and the codes",
        blocks: [
          {
            type: "table",
            caption: "You should be able to",
            columns: ["Module", "Skills", "Terms to know"],
            rows: [
              ["1. The Revenue Cycle", "Trace an encounter to a paid claim; find where money is lost; explain billed vs. allowed", "Encounter, claim, payer, allowed amount, contractual adjustment, denial rate"],
              ["2. Medical Terminology", "Break a term into root, prefix and suffix; place a term in its body system", "Prefix, root, suffix, combining vowel, distal, proximal, -itis, -ectomy"],
              ["3. ICD-10-CM", "Build and read a code; use the Index then the Tabular List; apply the outpatient uncertain-diagnosis rule", "Category, laterality, 7th character, placeholder X, Excludes1, Excludes2, NEC, NOS"],
              ["4. CPT and HCPCS", "Pick a CPT category; level an office visit by MDM or time; apply modifiers; link codes", "Category I/II/III, E/M, new vs. established, modifier 25, RT/LT, add-on code, unbundling"],
            ],
          },
        ],
      },
      {
        heading: "Modules 5 to 8: payers, claims and compliance",
        blocks: [
          {
            type: "table",
            caption: "You should be able to",
            columns: ["Module", "Skills", "Terms to know"],
            rows: [
              ["5. Payers and Authorization", "Verify eligibility; choose referral vs. prior authorization; calculate the patient's share; read a card", "HMO, PPO, EPO, POS, deductible, coinsurance, birthday rule, ABN, MBI"],
              ["6. Claim Submission", "Choose the CMS-1500 or UB-04; scrub a claim; tell rejection from denial; post a remittance", "837P, 837I, clearinghouse, clean claim, EOB, ERA (835), timely filing"],
              ["7. Denials, Appeals and A/R", "Prioritize denials by deadline and value; write an appeal; read an aging report", "Denial reason code, appeal levels, aging report, aging buckets"],
              ["8. Compliance and Ethics", "Apply minimum necessary; tell an error from fraud; know what to do when told to bill unsupported services", "HIPAA, PHI, minimum necessary, upcoding, False Claims Act, compliance program"],
            ],
          },
        ],
      },
      {
        heading: "Numbers, formats and a one-week plan",
        blocks: [
          {
            type: "table",
            caption: "Know these cold",
            columns: ["Item", "What to remember"],
            rows: [
              [
                "ICD-10-CM code",
                "3 to 7 characters, a letter first, a decimal point after the third character",
              ],
              ["CPT Category I code", "5 digits"],
              ["HCPCS Level II code", "1 letter followed by 4 digits"],
              ["Modifier", "2 characters, added to a procedure code"],
              [
                "Professional vs. institutional claim",
                "CMS-1500 (837P) for providers; UB-04 (837I) for hospitals and facilities",
              ],
              ["Medicare timely filing", "12 months from the date of service"],
              [
                "Group code CO vs. PR",
                "CO: the provider absorbs it under the contract. PR: the patient is responsible",
              ],
              [
                "HIPAA breach notice to individuals",
                "Without unreasonable delay, and no later than 60 days after discovery",
              ],
            ],
          },
          {
            type: "table",
            caption: "A one-week review plan",
            columns: ["Day", "Focus"],
            rows: [
              [
                "1",
                "Read every \"You should be able to\" list and mark the skills you cannot explain",
              ],
              [
                "2",
                "Modules 1 and 2: the revenue cycle and terminology. Redo one worked example from each",
              ],
              [
                "3",
                "Modules 3 and 4: ICD-10-CM and CPT. Code five practice scenarios without notes",
              ],
              [
                "4",
                "Modules 5 and 6: payers and claims. Fill out one claim and post one remittance",
              ],
              [
                "5",
                "Modules 7 and 8: denials and compliance. Explain each denial code you know out loud",
              ],
              ["6", "Take the practice exam, untimed review afterward"],
              ["7", "Review only the modules your wrong answers named, then rest"],
            ],
          },
        ],
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Quick terms",
            prompt: "Drag each definition to its term.",
            items: [
              { id: "q1", text: "Allowed amount", match: "The most the plan will pay for a covered service" },
              { id: "q2", text: "Rejected claim", match: "Failed edits and was never processed" },
              { id: "q3", text: "Upcoding", match: "Billing a higher level than the documentation supports" },
              { id: "q4", text: "Minimum necessary", match: "Use or share only the PHI the task requires" },
              { id: "q5", text: "Excludes1", match: "Two conditions generally not coded together" },
              { id: "q6", text: "Modifier 25", match: "A separate visit on the same day as a procedure" },
            ],
            explanation: "If any of these took you more than a few seconds, review that module before the practice exam.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Make a one-page study sheet in your own words: one line per module with the skill you find hardest, and the term you are most likely to mix up. Keep it for the practice exam.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "cumulative-practice-exam",
    title: "Cumulative Practice Exam",
    description:
      "Twenty ungraded questions across Modules 1 to 8, with an explanation for every answer and the module to review when you miss one.",
    duration: "40 min",
    videoUrl: "https://www.youtube.com/embed/Q6GHqiMhXZg",
    objectives: [
      "Answer exam-style questions on the whole program",
      "Read the explanation for every answer, right or wrong",
      "Make a review list from the questions you miss",
    ],
    sections: [
      {
        heading: "Before you start",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "This exam is ungraded practice. Answer all 20 questions without your notes, then read every explanation. Each question names its module so you know where to go back.",
          },
        ],
      },
      {
        heading: "Part 1: The revenue cycle and payers",
        blocks: [
          {
            type: "knowledge-check",
            question: "(Module 1) The provider's charge is $250 and the in-network allowed amount is $160. What is the contractual adjustment?",
            options: ["$160", "$90", "$250", "$410"],
            correctIndex: 1,
            explanation: "$250 - $160 = $90, written off by the in-network provider.",
            optionRationales: ["That is the allowed amount.", "Correct.", "That is the charge.", "Adjustments are differences, not sums."],
          },
          {
            type: "knowledge-check",
            question: "(Module 1) Most of a practice's denials cite eligibility and missing authorization. Where should improvement start?",
            options: ["Coding", "The front end: scheduling, registration and verification", "Collections", "Appeals"],
            correctIndex: 1,
            explanation: "Eligibility and authorization denials start before the visit, so the fix belongs at the front end.",
            optionRationales: ["Coders do not verify eligibility.", "Correct.", "Collections come after the damage is done.", "Appeals recover some money but do not stop new denials."],
          },
          {
            type: "knowledge-check",
            question: "(Module 5) Allowed amount $1,000. Deductible $400, none met. Coinsurance 20%. What does the patient owe?",
            options: ["$400", "$520", "$600", "$200"],
            correctIndex: 1,
            explanation: "$400 deductible, then 20% of the remaining $600 = $120. $400 + $120 = $520. The plan pays $480.",
            optionRationales: ["That is only the deductible.", "Correct.", "That is what is left after the deductible, before coinsurance.", "That is 20% of the full allowed amount."],
          },
          {
            type: "knowledge-check",
            question: "(Module 5) An HMO member wants to see a dermatologist for the first time. What does the office need first?",
            options: ["Nothing", "A referral from the PCP", "An ABN", "A predetermination"],
            correctIndex: 1,
            explanation: "HMO specialist visits usually need a PCP referral.",
            optionRationales: ["Without a referral the HMO will not pay.", "Correct.", "An ABN is for Original Medicare services that may not be covered.", "A predetermination is optional and does not replace the referral."],
          },
          {
            type: "knowledge-check",
            question: "(Module 5) Which program pays last when a patient has other coverage?",
            options: ["Medicare", "TRICARE", "Medicaid", "Workers' compensation"],
            correctIndex: 2,
            explanation: "Medicaid is the payer of last resort.",
            optionRationales: ["Medicare is often primary or secondary, but not last resort.", "TRICARE has its own rules but is not last resort.", "Correct.", "Workers' comp pays first for work injuries."],
          },
        ],
      },
      {
        heading: "Part 2: Terminology and coding",
        blocks: [
          {
            type: "knowledge-check",
            question: "(Module 2) What does \"gastritis\" mean?",
            options: ["Removal of the stomach", "Inflammation of the stomach", "Pain in the stomach", "Study of the stomach"],
            correctIndex: 1,
            explanation: "gastr/o = stomach, -itis = inflammation.",
            optionRationales: ["Removal is -ectomy.", "Correct.", "Pain is -algia.", "Study of is -logy."],
          },
          {
            type: "knowledge-check",
            question: "(Module 3) Which code is complete for a closed torus fracture of the right distal radius, initial visit?",
            options: ["S52.521", "S52.521A", "S52.522A", "S52.5"],
            correctIndex: 1,
            explanation: "Right side, with the A 7th character for the initial encounter.",
            optionRationales: ["Missing the required 7th character.", "Correct.", "2 is the left side.", "Far too general, and missing characters."],
          },
          {
            type: "knowledge-check",
            question: "(Module 3) An outpatient note says \"chest pain, rule out angina.\" What do you code?",
            options: ["Angina", "Chest pain", "Both", "Nothing until tests return"],
            correctIndex: 1,
            explanation: "\"Rule out\" is uncertain, so outpatient coding reports the symptom.",
            optionRationales: ["Angina is not confirmed.", "Correct.", "Coding the unconfirmed angina is the error.", "The visit still needs a diagnosis code."],
          },
          {
            type: "knowledge-check",
            question: "(Module 3) What does an Excludes2 note tell you?",
            options: ["Never code the two together", "The other condition is not part of this code, but both can be coded if the patient has both", "Use a placeholder X", "Code the other condition first"],
            correctIndex: 1,
            explanation: "Excludes2 means \"not included here,\" and both conditions may be reported.",
            optionRationales: ["That is Excludes1.", "Correct.", "Placeholders relate to the 7th character.", "That is a code-first note."],
          },
          {
            type: "knowledge-check",
            question: "(Module 4) A patient last saw this provider 2 years ago. Which office visit range?",
            options: ["99202-99205", "99211-99215", "99281-99285", "Either"],
            correctIndex: 1,
            explanation: "Seen within 3 years by the same provider: established patient.",
            optionRationales: ["Those are new-patient codes.", "Correct.", "Those are emergency department codes.", "The 3-year rule decides."],
          },
          {
            type: "knowledge-check",
            question: "(Module 4) Which is a HCPCS Level II code?",
            options: ["J02.0", "99213", "J1885", "Z23"],
            correctIndex: 2,
            explanation: "One letter plus four digits, no decimal: J1885 is a drug code.",
            optionRationales: ["The decimal makes it ICD-10-CM.", "Five digits: CPT.", "Correct.", "Z codes are ICD-10-CM."],
          },
          {
            type: "knowledge-check",
            question: "(Module 4) Billing separately for services that are included in another code is called:",
            options: ["Bundling", "Unbundling", "Downcoding", "Capitation"],
            correctIndex: 1,
            explanation: "Unbundling breaks a single service into separately billed parts. It is a compliance problem.",
            optionRationales: ["Bundling is the rule that includes them in one code.", "Correct.", "Downcoding reports a lower level.", "Capitation is a payment model."],
          },
        ],
      },
      {
        heading: "Part 3: Claims, denials and compliance",
        blocks: [
          {
            type: "knowledge-check",
            question: "(Module 6) A physician practice bills an office visit. Which claim form?",
            options: ["UB-04", "CMS-1500", "ABN", "835"],
            correctIndex: 1,
            explanation: "Professional claims use the CMS-1500 (837P electronically).",
            optionRationales: ["The UB-04 is for facilities.", "Correct.", "The ABN is a patient notice.", "The 835 is the remittance."],
          },
          {
            type: "knowledge-check",
            question: "(Module 6) The clearinghouse returns a claim the same day because the subscriber ID is invalid. What is it, and what do you do?",
            options: ["A denial; appeal it", "A rejection; correct the ID and resubmit", "A denial; bill the patient", "A clean claim; wait"],
            correctIndex: 1,
            explanation: "It never reached adjudication, so it is a rejection. Fix and resubmit.",
            optionRationales: ["Denials are processed claims.", "Correct.", "Never bill the patient for your registration error.", "It was not accepted."],
          },
          {
            type: "knowledge-check",
            question: "(Module 6) Billed $300, allowed $200, deductible met, 20% coinsurance. What does the plan pay?",
            options: ["$200", "$160", "$240", "$40"],
            correctIndex: 1,
            explanation: "20% of $200 = $40 patient; $200 - $40 = $160 plan.",
            optionRationales: ["That is the allowed amount.", "Correct.", "That uses the billed amount.", "That is the patient's coinsurance."],
          },
          {
            type: "knowledge-check",
            question: "(Module 7) You have more denials than time. What decides the order you work them?",
            options: ["Oldest first only", "Alphabetical by patient", "Appeal deadline and recoverable value", "Smallest first, to clear the list"],
            correctIndex: 2,
            explanation: "A denial past its appeal deadline is lost no matter its value, and large recoverable denials matter most.",
            optionRationales: ["Age alone ignores deadlines and value.", "Patient name has nothing to do with priority.", "Correct.", "Clearing small items first can let large ones expire."],
          },
          {
            type: "knowledge-check",
            question: "(Module 7) In an aging report, which bucket is hardest to collect?",
            options: ["0-30 days", "31-60 days", "61-90 days", "Over 120 days"],
            correctIndex: 3,
            explanation: "The older the balance, the closer it is to filing and appeal deadlines, and the less likely it is to be paid.",
            optionRationales: ["Newest and easiest.", "Still current.", "Getting older, but not the oldest.", "Correct."],
          },
          {
            type: "knowledge-check",
            question: "(Module 8) A payer asks for records for one date of service. What do you send?",
            options: ["The whole chart", "Only the records for that date of service", "Nothing without a subpoena", "The patient's billing history"],
            correctIndex: 1,
            explanation: "HIPAA's minimum necessary standard limits disclosure to what the request needs.",
            optionRationales: ["More than the request needs.", "Correct.", "Payment is a permitted purpose; no subpoena is needed.", "Not what was asked for."],
          },
          {
            type: "knowledge-check",
            question: "(Module 8) A provider tells you to bill a higher visit level than the note supports. What do you do?",
            options: ["Bill it; the provider is responsible", "Bill what the documentation supports and raise it through the compliance process", "Bill it once only", "Ask the patient"],
            correctIndex: 1,
            explanation: "Knowingly billing an unsupported level is upcoding, and the person who submits it shares the responsibility.",
            optionRationales: ["Following an instruction does not protect you.", "Correct.", "Once is still fraud.", "Patients do not decide coding."],
          },
          {
            type: "knowledge-check",
            question: "(Module 8) What separates fraud from an honest error?",
            options: ["The dollar amount", "Intent, or knowing about the problem and continuing", "Whether the payer noticed", "Whether it was Medicare"],
            correctIndex: 1,
            explanation: "An error becomes fraud when it is intentional, or when someone knows and keeps doing it.",
            optionRationales: ["Small amounts can be fraud too.", "Correct.", "Being caught does not decide it.", "Fraud applies to every payer."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Count your correct answers. For every miss, write the module number and one sentence on what you will review. Then go back to that lesson and take this exam again.",
      },
    ],
  },
];
