import { Lesson } from "@/types/lesson";

export const module3Lessons: Lesson[] = [
  {
    slug: "icd-part-2-and-cpt-part-1",
    title: "Diagnostic Coding (ICD Part 2) & CPT Introduction",
    description:
      "Continue developing ICD-10-CM skills and begin learning Current Procedural Terminology (CPT) coding for outpatient procedures.",
    objectives: [
      "Use the Alphabetic Index and Tabular List together",
      "Apply Excludes1 and Excludes2 notes correctly",
      "Describe the three CPT categories and the six Category I sections",
      "Link a procedure code to a diagnosis that supports medical necessity",
    ],
    duration: "25 min",
    videoUrl: "https://www.youtube.com/embed/1ol64_P4G28",
    sections: [
      {
        heading: "Two code sets, one claim",
        blocks: [
          {
            type: "scenario",
            role: "You are coding an outpatient encounter.",
            text: "The diagnosis code says why the patient needed care. The procedure code says what was done. A claim carrying only one of them cannot be paid. And if the two do not support each other, the claim can be denied for medical necessity, even when both codes are valid.",
            task: "Learn to select both, and to link them so the claim tells a coherent story.",
          },
          {
            type: "paragraph",
            text: "Diagnosis coding requires two steps, always. The Alphabetic Index is organized by condition and points you toward a code. The Tabular List holds the full code plus the instructional notes that govern its use. The Index doesn't show the Tabular List's notes, and it doesn't always give the full code. Coding from the Index alone is a common source of preventable coding error.",
          },
          {
            type: "table",
            caption: "Excludes1 versus Excludes2 — opposite meanings, near-identical names",
            columns: [
              "Note",
              "Means",
              "Effect",
            ],
            rows: [
              [
                "Excludes1",
                "Not coded here — the two conditions cannot occur together",
                "Don't report both, unless the two conditions are documented as unrelated (Official Guidelines I.A.12.a)",
              ],
              [
                "Excludes2",
                "Not included here — the condition is separate but may coexist",
                "Both may be reported when both are documented",
              ],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Some payers' claim edits check for Excludes1 pairs, and can stop the claim automatically, before anyone reviews it. The way to hold the distinction: Excludes1 means mutually exclusive; Excludes2 means not part of this code, so you can code both if both are documented.",
          },
          {
            type: "table",
            caption: "The three CPT categories",
            columns: [
              "Category",
              "Format",
              "Purpose",
            ],
            rows: [
              [
                "Category I",
                "Five digits, e.g. 99213",
                "Procedures and services in widespread use — the great majority of coding",
              ],
              [
                "Category II",
                "Four digits plus F",
                "Performance measurement and quality reporting; supplemental",
              ],
              [
                "Category III",
                "Four digits plus T",
                "Emerging technology and services",
              ],
            ],
          },
          {
            type: "paragraph",
            text: "Category I is divided into six sections: Evaluation and Management, Anesthesia, Surgery, Radiology, Pathology and Laboratory, and Medicine. Surgery is the largest section. Note that the sections are not in strict numeric order. Evaluation and Management codes sit near the end of the number range (the office visit codes most practices use are 99202 to 99215), but Evaluation and Management comes first in the book.",
          },
          {
            type: "callout",
            variant: "info",
            text: "Every procedure code on a claim must be linked to at least one diagnosis code that supports medical necessity. On the CMS-1500 this link is made with a diagnosis pointer. A pointer to a diagnosis that is not on the claim gets the claim rejected, and you can prevent it at charge entry.",
          },
        ],
      },
      {
        heading: "ICD-10-CM: Code Structure Review",
        blocks: [
          {
            type: "paragraph",
            text: "ICD-10-CM codes can be 3–7 characters long. The first three characters identify the category of disease. Additional characters add specificity — laterality, encounter type, sequela, and more.",
          },
          {
            type: "list",
            items: [
              "Characters 1–3: Category (e.g., S52 = Fracture of forearm)",
              "Character 4: Etiology, anatomic site, or severity",
              "Characters 5–6: Further specificity",
              "Character 7: Extension (for most injuries, A = initial, D = subsequent, S = sequela)",
            ],
          },
        ],
      },
      {
        heading: "Introduction to CPT Coding",
        blocks: [
          {
            type: "paragraph",
            text: "CPT (Current Procedural Terminology) codes are five characters long and are maintained by the American Medical Association (AMA). Category I codes are five digits; Category II codes end in F and Category III codes end in T, so \"five characters\" is accurate where \"five digits\" is not. They describe the medical, surgical, and diagnostic services performed during an encounter.",
          },
          {
            type: "list",
            items: [
              "Evaluation & Management (E/M), office and outpatient visits: 99202–99215",
              "Surgery codes: 10004–69990",
              "Radiology: 70010–79999",
              "Pathology & Laboratory: 80047–89398",
              "Medicine: 90281–99199 and 99500–99607",
            ],
          },
        ],
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "CPT sections by code range",
            prompt: "Match each CPT code to the section its number falls in.",
            items: [
              { id: "a", text: "99213", match: "Evaluation and Management (99202–99215)" },
              { id: "b", text: "12001", match: "Surgery (10004–69990)" },
              { id: "c", text: "71046", match: "Radiology (70010–79999)" },
              { id: "d", text: "80053", match: "Pathology and Laboratory (80047–89398)" },
              { id: "e", text: "90471", match: "Medicine (90281–99199)" },
            ],
            explanation: "The range tells you the section before you even read the description. E/M office visit codes are the ones you will see most.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "knowledge-check",
        question: "Which organization maintains the CPT code set?",
        options: [
          "Centers for Medicare & Medicaid Services (CMS)",
          "World Health Organization (WHO)",
          "American Medical Association (AMA)",
          "American Health Information Management Association (AHIMA)",
        ],
        correctIndex: 2,
        explanation: "CPT is maintained by the American Medical Association and revised annually, with changes effective January 1. CMS maintains HCPCS Level II; the WHO maintains the base ICD classification.",
        optionRationales: [
          "CMS maintains HCPCS Level II and ICD-10-PCS. ICD-10-CM is maintained by the CDC's National Center for Health Statistics. CMS does not own CPT.",
          "The WHO maintains the international ICD classification, not CPT.",
          "Correct. CPT is an AMA code set, updated annually with changes effective January 1.",
          "AHIMA is a professional association that credentials coders. It does not maintain a code set.",
        ],
      },
    ],
  },
  {
    slug: "cpt-part-2",
    title: "Current Procedural Coding (CPT) Part 2",
    description:
      "Deepen your CPT knowledge with modifiers, bundling rules, and how CPT codes link to ICD codes on a claim.",
    objectives: [
      "Explain what a modifier does and why claims are denied without one",
      "Distinguish modifier 25 from modifier 59",
      "Describe evaluation and management coding under the current rules",
      "Recognize modifier use that crosses into abuse",
    ],
    duration: "28 min",
    videoUrl: "https://www.youtube.com/embed/1t3_wqNddAg",
    sections: [
      {
        heading: "Modifiers answer an objection before it is raised",
        blocks: [
          {
            type: "scenario",
            role: "You are coding a visit where two things happened.",
            text: "A patient attends for a scheduled injection and, during the visit, raises a separate new complaint the provider evaluates. You bill both. The payer denies the office visit as bundled into the procedure — because by default it assumes any visit on the day of a procedure is part of that procedure.",
            task: "Learn the two-character codes that tell a payer the default assumption does not apply.",
          },
          {
            type: "paragraph",
            text: "A modifier does not change what a code means. It adds a fact about the circumstances: that a service was distinct, that it was on the left side, that it was reduced, that a different provider performed it.",
          },
          {
            type: "table",
            caption: "Common modifiers",
            columns: [
              "Modifier",
              "Means",
              "Attaches to",
            ],
            rows: [
              [
                "25",
                "Significant, separately identifiable E/M service on the same day as a procedure",
                "The E/M code",
              ],
              [
                "59",
                "Distinct procedural service",
                "The procedure code",
              ],
              [
                "LT / RT (HCPCS Level II)",
                "Left side / right side",
                "The procedure code",
              ],
              [
                "50",
                "Bilateral procedure",
                "The procedure code",
              ],
              [
                "76",
                "Repeat procedure by the same provider",
                "The repeated code",
              ],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Modifiers 25 and 59 are often misused, and both are audited. The distinction is precise: 25 applies to an E/M service performed alongside a procedure; 59 applies to a procedure performed alongside another procedure. Modifier 59 can get a claim past a National Correct Coding Initiative (NCCI) edit, but only when the services really are distinct, so appending it asserts that this case is a genuine exception. Where a more specific X modifier exists (XE, XS, XP, XU), use it instead. Never append 59 simply to get a denied claim paid, which is unbundling. CMS says not to use these modifiers to get past an NCCI edit unless the rules for the modifier are met.",
          },
          {
            type: "callout",
            variant: "info",
            text: "Office visit E/M coding changed substantially in 2021. History and examination must still be medically appropriate and documented, but they no longer determine the level. Level is selected by either medical decision making or total time on the date of the encounter, whichever the documentation supports at the higher level. Older training material still teaches the history-and-exam bullet-counting method; it does not apply to office visits.",
          },
        ],
      },
      {
        heading: "CPT Modifiers",
        blocks: [
          {
            type: "paragraph",
            text: "Modifiers are two-character additions to a CPT code that provide additional information about a service without changing its definition. They affect how a claim is processed and reimbursed.",
          },
          {
            type: "list",
            items: [
              "-25: Significant, separately identifiable E/M service on the same day",
              "-51: Multiple procedures",
              "-59: Distinct procedural service",
              "-RT / -LT: Right side / Left side (these two come from HCPCS Level II, not CPT)",
            ],
          },
        ],
      },
      {
        heading: "Linking Diagnoses to Procedures",
        blocks: [
          {
            type: "paragraph",
            text: "Every CPT code on a claim must be linked to at least one ICD-10-CM diagnosis code that justifies medical necessity. If the diagnosis does not support the procedure, the claim can be denied.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Medical necessity is the cornerstone of claims approval. The diagnosis must clearly explain why the procedure was performed.",
          },
        ],
      },
      {
        heading: "Building the claim lines for a visit with a procedure",
        blocks: [
          {
            type: "worked-example",
            title: "An injection and a new problem",
            task: "Your fictional patient, Robert Kim, comes in for a scheduled corticosteroid injection in his left knee for osteoarthritis. During the visit he mentions a sore throat, and the provider examines him and documents a separate assessment and plan for it.",
            steps: [
              {
                move: "Code the injection as 20610, injection of a major joint, without ultrasound guidance, with modifier LT.",
                why: "The knee is a major joint, and LT tells the payer which side was treated."
              },
              {
                move: "Add a HCPCS Level II code for the drug that was injected, such as J3301 for triamcinolone acetonide, with the number of units given.",
                why: "The drug is billed separately from the injection procedure."
              },
              {
                move: "Code the office visit for the sore throat, for example 99213, with modifier 25.",
                why: "Modifier 25 says the visit was significant and separately identifiable from the planned injection, and the separate note proves it."
              },
              {
                move: "Point the injection lines to M17.12 and the office visit line to the sore throat diagnosis.",
                why: "Each line needs a diagnosis that explains why that service was done."
              }
            ],
            result: "Three claim lines, each with the right modifier and the diagnosis that supports it.",
            takeaway: "A modifier states a fact the documentation already proves."
          },
          {
            type: "table",
            caption: "The claim lines",
            columns: [
              "Line",
              "Code",
              "Modifier",
              "Points to"
            ],
            rows: [
              [
                "1",
                "99213 (office visit)",
                "25",
                "The sore throat diagnosis"
              ],
              [
                "2",
                "20610 (major joint injection)",
                "LT",
                "M17.12, osteoarthritis of the left knee"
              ],
              [
                "3",
                "J3301 (triamcinolone acetonide, per 10 mg)",
                "None",
                "M17.12"
              ]
            ]
          },
          {
            type: "callout",
            variant: "info",
            text: "These codes are examples for learning. The visit level depends on the documentation, and payers have their own rules for drug units and modifiers. Always confirm codes in the current year's code books."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Which modifier?",
            prompt: "Match each situation to the modifier that explains it.",
            items: [
              { id: "a", text: "A separate problem was evaluated on the same day as a minor procedure", match: "25" },
              { id: "b", text: "A procedure was done at a separate site from another one that day", match: "59" },
              { id: "c", text: "The procedure was on the right knee", match: "RT" },
              { id: "d", text: "The same procedure was done on both sides", match: "50" },
              { id: "e", text: "The same provider repeated the procedure the same day", match: "76" },
            ],
            explanation: "A modifier answers the payer's objection before it is raised. Use one only when the documentation supports it.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "knowledge-check",
        question: "What does CPT modifier -25 indicate?",
        options: [
          "The procedure was performed on the left side of the body",
          "Multiple procedures were performed on the same day",
          "A significant, separately identifiable E/M service was provided on the same day as a procedure",
          "The service was performed by a physician assistant",
        ],
        correctIndex: 2,
        explanation: "Modifier 25 identifies a significant, separately identifiable evaluation and management service performed on the same day as a procedure, and it attaches to the E/M code rather than to the procedure.",
        optionRationales: [
          "Laterality is indicated by the HCPCS Level II modifiers LT and RT, or by modifier 50 for bilateral procedures.",
          "Multiple procedures on the same day are indicated by modifier 51, or distinguished with 59 or an X modifier.",
          "Correct. Modifier 25 marks a separately identifiable E/M service alongside a procedure.",
          "Provider type is indicated by other modifiers and by the rendering provider NPI on the claim, not by modifier 25.",
        ],
      },
    ],
  },
  {
    slug: "outpatient-coding-and-payments-lab",
    title: "EHR Simulator Lab: Outpatient Coding Workflow & Payment Posting",
    description:
      "Code a finished office visit in the BEOC EHR Simulator: capture charges with diagnosis pointers, clear the claim scrub, submit, read the payer's response, and post the payment.",
    objectives: [
      "Capture outpatient charges from documentation",
      "Link each procedure to the diagnosis that supports it",
      "Read a payer response: billed, allowed, paid, and patient responsibility",
      "Post a payment and account for the contractual adjustment",
    ],
    duration: "80 min",
    videoUrl: "https://www.youtube.com/embed/st9h0jwz0nw",
    sections: [
      {
        heading: "From documentation to posted payment",
        blocks: [
          {
            type: "scenario",
            role: "You are working the billing office at Northstar Medical Center.",
            text: "This lab runs the back half of the revenue cycle end to end: read the note, select the codes, link them, submit, and then post what comes back. Doing it once in sequence is what makes the individual steps make sense.",
            task: "Follow one encounter from documentation to a zero balance.",
          },
          {
            type: "worked-example",
            title: "Posting a remittance correctly",
            task: "A line shows billed $340, allowed $186, plan paid $148.80, patient responsibility $37.20. Post it.",
            steps: [
              {
                move: "Post the payment of $148.80 against the claim.",
                why: "The money actually received. This is the part everyone gets right.",
              },
              {
                move: "Post the $154 difference as a contractual adjustment.",
                why: "Billed minus allowed. Under the payer contract this is written off and may never be billed to the patient. Posting it anywhere else overstates the practice's receivables and risks an improper patient bill.",
              },
              {
                move: "Move the $37.20 to patient responsibility.",
                why: "The coinsurance or deductible portion enters the patient billing cycle. Left against insurance, it is never billed to anyone and quietly becomes a write-off.",
              },
              {
                move: "Read the reason codes even when the line paid as expected.",
                why: "Reason codes explain reductions and often reveal a pattern — a modifier consistently missing, a code repeatedly bundled. Posting mechanically fixes individual claims and never the cause.",
              },
            ],
            result: "The account balances to zero against insurance, with $37.20 correctly owed by the patient.",
            takeaway: "Payment, contractual adjustment, patient responsibility — three separate postings. The reason codes are where recurring problems announce themselves.",
          },
        ],
      },
      {
        heading: "In the Simulator",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "In this lab, Mr. Davis will guide you through charge capture, claims, and payment posting in the BEOC EHR Simulator.",
          },
          {
            type: "simulator",
            title: "Tour the revenue work queue",
            path: "/ehr/billing",
            role: "Billing / Coding",
            steps: [
              "Switch to Billing / Coding and open Billing from the toolbar across the top. This is the revenue work queue: every open claim in the building and where it stands.",
              "Read the statuses a claim moves through: draft, ready, submitted, accepted or denied, paid.",
              "Open a claim and find its Claim Scrub. Claim History appears on a claim only after it has been corrected and resubmitted. Read only; these claims belong to the whole class.",
            ],
            done: "You can say what has to happen to a draft claim before it can be paid.",
          },
          {
            type: "simulator",
            title: "Graded simulation: Charge Capture and Claim Submission",
            path: "/ehr/assignments",
            role: "Billing / Coding",
            assignment: "Charge Capture and Claim Submission",
            steps: [
              "Start the simulation and open the patient's Billing section. Confirm the primary coverage is on file and effective today.",
              "Capture the office visit, 99214, and point it to the diabetes diagnosis.",
              "Look at the Claim Scrub as you go. A line with no diagnosis pointer is an error there, and it is exactly the CO-16 denial you are preventing.",
              "Capture the hemoglobin A1c, 83036, with the diabetes diagnosis as its pointer.",
              "When the scrub shows no errors, assemble the claim and submit it. Read the payer response: billed, allowed, payer paid, and patient responsibility.",
              "Before you post, work out the contractual adjustment on paper: billed minus allowed. Then post the payment.",
            ],
            done: "The claim shows Paid, and you can account for every dollar of the billed amount.",
          },
          {
            type: "table",
            caption: "The five denials the simulator's payer can return",
            columns: [
              "Code",
              "What it means",
              "What prevents it",
            ],
            rows: [
              [
                "CO-16",
                "Claim lacks information needed to adjudicate",
                "Every line points to a supporting diagnosis",
              ],
              [
                "CO-26",
                "Coverage had not started yet on the date of service",
                "Verifying eligibility and effective dates at registration",
              ],
              [
                "CO-27",
                "Coverage had ended before the date of service",
                "Verifying eligibility at registration, every visit",
              ],
              [
                "CO-29",
                "Filed after the timely filing limit (90 days here)",
                "Working claims promptly; watching the aged bucket",
              ],
              [
                "CO-97",
                "Service is included in another service or procedure already adjudicated",
                "Not billing a service that is bundled into another one (a duplicate of the same service is CARC 18)",
              ],
            ],
          },
        ],
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Read the denial",
            prompt: "Match each denial code to what it means.",
            items: [
              { id: "a", text: "CO-16", match: "Information needed to process the claim is missing" },
              { id: "b", text: "CO-26", match: "Coverage had not started on the date of service" },
              { id: "c", text: "CO-27", match: "Coverage had ended before the date of service" },
              { id: "d", text: "CO-29", match: "The claim was filed after the time limit" },
              { id: "e", text: "CO-97", match: "The service is included in another service billed" },
            ],
            explanation: "CO means contractual obligation: the practice, not the patient, is responsible unless the claim is fixed and resubmitted.",
          },
        ],
      },
    ],
  },
];
