import { Lesson } from "@/types/lesson";

export const module6Lessons: Lesson[] = [
  {
    slug: "cpoe-part-2",
    title: "Computerized Provider Order Entry (CPOE) Part 2",
    description:
      "Continue CPOE study with advanced order sets, clinical decision support, and how CPOE integrates with EHR workflows.",
    objectives: [
      "Explain what clinical decision support does and where it fails",
      "Describe alert fatigue and why it is a safety problem",
      "Handle verbal and telephone orders correctly",
      "Track an order through to its result",
    ],
    duration: "25 min",
    videoUrl: "https://www.youtube.com/embed/IijiuQYM3ZA",
    sections: [
      {
        heading: "The alert that stopped working",
        blocks: [
          {
            type: "scenario",
            role: "You support a clinic using an EHR with extensive alerting.",
            text: "The system fires an alert on almost every order — an interaction, a duplicate, a formulary note. Providers dismiss them in under a second, because dismissing is the only way to get through a clinic list. Then a genuinely dangerous interaction alert fires, and it is dismissed exactly like the other forty.",
            task: "Understand why too much safety tooling produces less safety.",
          },
          {
            type: "paragraph",
            text: "Clinical decision support is genuinely valuable: it can flag allergy conflicts, drug interactions, duplicate orders, and dosing outside expected ranges. But every alert spends a small amount of the user's attention, and attention is finite. When most alerts are irrelevant, users learn that dismissing is usually right.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Alert fatigue is a documented patient safety problem, not a complaint about software. The countermeasure is tuning rather than adding: reducing low-value alerts so the remaining ones carry signal. If you are ever in a position to report that a specific alert fires constantly and is never actionable, that report is genuinely useful — it is the raw material for tuning.",
          },
          {
            type: "table",
            caption: "Verbal and telephone orders, step by step (only staff your policy and state law allow may take one)",
            columns: [
              "Requirement",
              "Why",
            ],
            rows: [
              [
                "Write the order down, or enter it, as you hear it",
                "Memory is not a record",
              ],
              [
                "Read it back, and wait for the provider to confirm it",
                "Confirms what you heard matches what they said, before anything is acted on",
              ],
              [
                "Note who gave it, and when",
                "Shows who is responsible for the order",
              ],
              [
                "Obtain the provider's countersignature within the required window",
                "Organizational policy sets the window; the order is not complete without it",
              ],
            ],
          },
          {
            type: "paragraph",
            text: "An order placed is not a result received. Orders need tracking to completion, and the gap between the two is where results go missing — a specimen never collected, a study never scheduled, a referral never booked. Many EHRs have a pending-orders view for exactly this, and working it is often support staff's responsibility.",
          },
        ],
      },
      {
        heading: "Order Sets & Clinical Decision Support",
        blocks: [
          {
            type: "paragraph",
            text: "Many EHR systems include pre-built order sets: groups of orders commonly used together for specific diagnoses or procedures. Clinical Decision Support (CDS) alerts notify providers of potential drug interactions, allergies, or guideline deviations.",
          },
          {
            type: "list",
            items: [
              "Order sets speed up order entry and reduce omissions",
              "CDS alerts promote evidence-based prescribing",
              "Alert fatigue is a known challenge — too many alerts get ignored",
            ],
          },
        ],
      },
      {
        heading: "CPOE Workflow Integration",
        blocks: [
          {
            type: "paragraph",
            text: "When a provider enters an order through CPOE, it is immediately transmitted to the appropriate department — pharmacy, radiology, lab — without requiring paper transport. This reduces delays and transcription errors.",
          },
          {
            type: "callout",
            variant: "success",
            text: "CPOE reduces medication errors compared with handwritten orders, because there is no handwriting to misread and no transcription step.",
          },
        ],
      },
      {
        heading: "Following an order to its result",
        blocks: [
          {
            type: "paragraph",
            text: "An order passes through several hands before anyone acts on the result. Each handoff is a place where it can stall, and the EHR shows where it is if you know what each status means."
          },
          {
            type: "table",
            caption: "An order's life, step by step",
            columns: [
              "Status",
              "What it means",
              "Who usually acts next"
            ],
            rows: [
              [
                "Entered, not signed",
                "Written but not yet placed",
                "The provider, who must review and sign"
              ],
              [
                "Signed and sent",
                "Placed and sent to the department",
                "The lab, imaging center, pharmacy or referral office"
              ],
              [
                "Collected or scheduled",
                "The specimen was taken, or the study or visit is booked",
                "The patient, who has to show up"
              ],
              [
                "Resulted",
                "The result is back in the chart",
                "The provider, who must review it"
              ],
              [
                "Reviewed",
                "The provider has seen and acknowledged the result",
                "Staff, who tell the patient and book any follow-up"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Working the pending orders list on a Monday",
            task: "Your clinic's pending orders view shows three items older than a week, all for fictional patients.",
            steps: [
              {
                move: "Sort the list by age and look at the oldest first.",
                why: "The longer an order sits, the more likely it has been forgotten by everyone, including the patient."
              },
              {
                move: "Order 1: blood work for Luis Ortega, signed nine days ago, never collected. Call him, and document the call and the new collection date.",
                why: "Nobody acts on an order the patient does not know is waiting."
              },
              {
                move: "Order 2: an X-ray for Grace Kim, scheduled, but she did not come. Rebook it and tell the provider about the missed appointment.",
                why: "A no-show is clinical information, not just a scheduling problem."
              },
              {
                move: "Order 3: a cardiology referral for Daniel Wu, sent with no appointment booked. Call the specialist's office and confirm they received it.",
                why: "Referrals are where orders most often disappear, between two offices."
              }
            ],
            result: "Three stalled orders moving again, each with a documented next step.",
            takeaway: "An order is finished when the result is reviewed and acted on, not when it is signed."
          },
          {
            type: "table",
            caption: "Decision support alerts and the right response",
            columns: [
              "Alert",
              "Example",
              "The right response"
            ],
            rows: [
              [
                "Allergy",
                "Penicillin ordered for a patient with a recorded penicillin allergy",
                "The provider changes the order or documents why it is safe"
              ],
              [
                "Drug interaction",
                "Two medicines that increase each other's effects",
                "The provider weighs the risk and decides"
              ],
              [
                "Duplicate order",
                "The same lab ordered twice this week",
                "Cancel the duplicate, or note why both are needed"
              ],
              [
                "Dose range",
                "A dose far above the usual amount",
                "Check the dose and the units; this often catches a typing error"
              ]
            ]
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Taking a verbal order",
            prompt: "Put the steps for a verbal or telephone order in order.",
            items: [
              { id: "a", text: "Write it down or enter it as you hear it" },
              { id: "b", text: "Read it back to the provider" },
              { id: "c", text: "Wait for the provider to confirm" },
              { id: "d", text: "Note who gave the order and when" },
              { id: "e", text: "Get the provider's countersignature within the policy window" },
            ],
            explanation: "Only staff your policy and state law allow may take a verbal order. Read-back catches the errors that memory does not.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "knowledge-check",
        question: "What is a known downside of Clinical Decision Support alerts?",
        options: [
          "They slow down CPOE order entry by requiring fax confirmation",
          "Alert fatigue — providers begin ignoring alerts when there are too many",
          "They are only available in inpatient hospital EHR systems",
          "CDS alerts cannot detect drug allergies",
        ],
        correctIndex: 1,
        explanation: "Alert fatigue occurs when a system fires so many low-value alerts that users begin dismissing them reflexively — including the ones that matter. It is a recognized patient safety problem, and the countermeasure is tuning the alerts down rather than adding more.",
        optionRationales: [
          "CDS alerts appear on screen within the EHR. No fax is involved.",
          "Correct. Too many alerts train users to dismiss them, which defeats the purpose of the ones that matter.",
          "CDS is used across inpatient and outpatient EHRs alike.",
          "Allergy checking is one of the main things CDS does.",
        ],
      },
    ],
  },
  {
    slug: "legal-aspects-and-compliance",
    title: "Legal Aspects of EHR & Regulatory Compliance",
    description:
      "Understand HIPAA, patient privacy rights, legal obligations in EHR environments, and consequences of non-compliance.",
    objectives: [
      "Distinguish the main HIPAA rules and what each governs",
      "Apply the minimum necessary standard",
      "Explain what a business associate agreement is and when one is required",
      "Recognize a breach and describe the reporting obligation",
    ],
    duration: "25 min",
    videoUrl: "https://www.youtube.com/embed/6kmsh0Jn4PE",
    sections: [
      {
        heading: "The rules that govern everything you touch",
        blocks: [
          {
            type: "scenario",
            role: "You work with patient records daily.",
            text: "Almost everything you handle is protected health information: a name attached to a date of service, a diagnosis code in a patient's record, an insurance ID number. The rules governing it are not a compliance module you complete once. They describe how the job is done.",
            task: "Learn which rule governs what, so you know which question you are asking.",
          },
          {
            type: "table",
            caption: "The HIPAA rules",
            columns: [
              "Rule",
              "Governs",
              "Applies to",
            ],
            rows: [
              [
                "Privacy Rule",
                "Use and disclosure of PHI; patients' rights to access and amend",
                "PHI in any form — paper, electronic, spoken",
              ],
              [
                "Security Rule",
                "Administrative, physical, and technical safeguards",
                "ePHI specifically",
              ],
              [
                "Breach Notification Rule",
                "What must be reported, to whom, and how quickly",
                "Breaches of unsecured PHI",
              ],
              [
                "Enforcement Rule",
                "Investigations, penalties, and procedures",
                "Covered entities and business associates",
              ],
            ],
          },
          {
            type: "paragraph",
            text: "The distinction that matters most in practice: the Privacy Rule covers PHI in every form, while the Security Rule is specifically about ePHI and its three safeguard categories. Administrative safeguards include security management, a responsible security official, access management, workforce training, and evaluation. Physical safeguards include facility access controls and workstation and device security. Technical safeguards include access control, audit controls, integrity controls, checking that users are who they say they are, and transmission security.",
          },
          {
            type: "key-terms",
            terms: [
              {
                term: "Covered entity",
                definition: "A health plan, healthcare clearinghouse, or provider that transmits health information electronically in standard transactions.",
              },
              {
                term: "Business associate",
                definition: "A vendor performing work involving PHI on a covered entity's behalf — a billing service, a cloud host, a shredding company.",
              },
              {
                term: "Business associate agreement (BAA)",
                definition: "The contract required before a business associate may handle PHI. Without one, the disclosure to that vendor is itself impermissible.",
              },
              {
                term: "Minimum necessary",
                definition: "Limit each use or disclosure to the minimum its purpose requires. It does not apply to disclosures to a provider for treatment, to the patient's own request, or to disclosures the patient has authorized.",
              },
              {
                term: "HITECH Act",
                definition: "2009 legislation that promoted EHR adoption, strengthened HIPAA enforcement, and introduced breach notification requirements.",
              },
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Accessing a record you have no work reason to see is a violation even if you tell nobody and change nothing. Access is logged and audited routinely. Looking up a coworker, a neighbor, a family member, or a public figure is a common reason people lose their jobs in healthcare, and concern for the person is not an exception in the rule.",
          },
        ],
      },
      {
        heading: "HIPAA and Protected Health Information",
        blocks: [
          {
            type: "paragraph",
            text: "HIPAA (Health Insurance Portability and Accountability Act) sets national standards for protecting sensitive patient health information. The Privacy Rule and Security Rule are the two most relevant components for EHR users.",
          },
          {
            type: "list",
            items: [
              "Privacy Rule: Controls who can access and use PHI (Protected Health Information)",
              "Security Rule: Sets standards for protecting electronic PHI (ePHI)",
              "Breach Notification Rule: Requires notice to affected individuals and to HHS after a breach of unsecured PHI, and to the media when more than 500 people in one state are affected",
            ],
          },
        ],
      },
      {
        heading: "Penalties for Non-Compliance",
        blocks: [
          {
            type: "list",
            items: [
              "Civil penalties: four tiers. The lowest is a violation the organization did not know about and could not have known about with reasonable care. The highest is willful neglect not corrected within 30 days. HHS adjusts the dollar amounts for inflation, normally every year (it made no adjustment for 2026, so the 2025 amounts still apply), so check the current figures rather than memorizing old ones; the yearly cap for repeated violations of one requirement runs into the millions",
              "Criminal penalties: Up to 10 years imprisonment for knowingly obtaining or disclosing PHI with intent to sell it or use it for personal gain or malicious harm",
              "Reputational damage to the healthcare organization",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Accessing a patient record without a legitimate reason — even for curiosity — is a HIPAA violation. Always access only the records needed for your assigned duties.",
          },
        ],
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "The HIPAA rules",
            prompt: "Match each HIPAA rule or term to what it covers.",
            items: [
              { id: "a", text: "Privacy Rule", match: "Who may use and disclose PHI, and patients' rights" },
              { id: "b", text: "Security Rule", match: "Safeguards that protect electronic PHI" },
              { id: "c", text: "Breach Notification Rule", match: "Who must be told after a breach, and how fast" },
              { id: "d", text: "Business associate agreement", match: "The contract required before a vendor handles PHI" },
              { id: "e", text: "Minimum necessary", match: "Use or share only what the task requires" },
            ],
            explanation: "Most violations in a practice are not hacks. They are people opening, sharing or leaving visible more than the job requires.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "knowledge-check",
        question: "Which HIPAA rule sets standards for protecting electronic Protected Health Information (ePHI)?",
        options: [
          "The Privacy Rule",
          "The Security Rule",
          "The Breach Notification Rule",
          "The Enforcement Rule",
        ],
        correctIndex: 1,
        explanation: "The Security Rule sets the standards for protecting electronic PHI, through administrative, physical, and technical safeguards. The Privacy Rule governs use and disclosure of PHI in every form, not electronic form specifically.",
        optionRationales: [
          "The Privacy Rule governs how PHI may be used and disclosed, in any form — paper, electronic, or spoken.",
          "Correct. The Security Rule is specifically about ePHI and its three safeguard categories.",
          "The Breach Notification Rule governs what must be reported after a breach, not the safeguards that prevent one.",
          "The Enforcement Rule covers investigations and penalties.",
        ],
      },
    ],
  },
  {
    slug: "compliance-scenarios-lab",
    title: "EHR Simulator Lab: Documentation Accuracy, Privacy & Compliance",
    description:
      "Write, sign, and correct a note the way a live EHR requires, and practice minimum-necessary access in a system that logs every chart you open.",
    objectives: [
      "Judge whether a disclosure meets the minimum necessary standard",
      "Correct signed documentation with an addendum instead of changing it",
      "Identify documentation that would not withstand review",
      "Recognize a reportable breach",
    ],
    duration: "80 min",
    videoUrl: "https://www.youtube.com/embed/gDIaLIfXvfs",
    sections: [
      {
        heading: "The situations that actually arise",
        blocks: [
          {
            type: "scenario",
            role: "You are working the compliance lab in the BEOC EHR Simulator.",
            text: "Real privacy failures are rarely dramatic. They are a screen left open, a conversation in a corridor, a full chart sent when three pages were requested, and a colleague asking about someone you both know.",
            task: "Practice the judgment on cases where nothing is at stake yet.",
          },
          {
            type: "table",
            caption: "Minimum necessary in practice",
            columns: [
              "Situation",
              "Appropriate",
              "Too much",
            ],
            rows: [
              [
                "Payer requests records for one date of service",
                "Records for that date and those services",
                "The complete chart because it is quicker",
              ],
              [
                "Colleague on the care team needs to prepare",
                "What they need to do their part",
                "Details unrelated to their role",
              ],
              [
                "Family member calls about an adult patient",
                "Nothing unless the patient has agreed, not even that they were seen",
                "Confirming the patient was even seen, when the patient has not agreed",
              ],
              [
                "Submitting a claim",
                "The codes and identifiers the claim requires",
                "Clinical notes attached by default",
              ],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Report a suspected breach immediately through your organization's process. The Breach Notification Rule carries deadlines, and the clock starts when the breach is discovered, not when someone decides it was serious. Delay makes every outcome worse. If you're not sure, report it anyway.",
          },
        ],
      },
      {
        heading: "In the Simulator",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "This lab has two parts, and both are required: Part 1 (8 points) and Part 2 (2 points). Do Part 1 first, then Part 2. In Mr. Davis's class you hand in both parts together, once, in Brightspace under LAB 6: a screenshot from Part 1 and one sentence from Part 2.",
          },
          {
            type: "simulator",
            title: "Part 1 of 2: Sign a note, then correct it the legal way",
            path: "/ehr/patients",
            role: "Medical Assistant",
            steps: [
              "In the simulator's top bar, switch your role to Medical Assistant. Open only your practice patient's chart and confirm two identifiers.",
              "Open Notes and start a Medical Assistant Intake Note. In the Chief Complaint box, write two or three factual sentences: what you observed and what the patient reported, not opinions. The other boxes can stay blank.",
              "Click Save draft and read it back once for accuracy. Then sign it: on the draft, under Notes on File, click Sign note.",
              "Now look for a way to change the signed note's text. There is none: a signed note is part of the legal record.",
              "Under Add addendum, write one fact that corrects or adds to the note, and say why. Click File addendum. The original stays visible; the addendum is dated and carries your name.",
            ],
            done: "Your patient has a signed note with one addendum, and the original text is unchanged. Take a screenshot that shows both.",
          },
          {
            type: "simulator",
            title: "Part 2 of 2: Minimum necessary in a logged system",
            path: "/ehr/workflow-translation",
            steps: [
              "Do not open any other charts. This lab needs only one: your own practice patient.",
              "In the simulator, open the Workflow Translation guide (it is also linked from Home) and read two sections: Note Addenda and Cosignature, and Role-Based Workspaces. There is nothing to hand in for the reading.",
              "Write one sentence: why you opened only one chart in this lab.",
              "Optional: with a partner, take each row of the minimum-necessary table above and say whether the simulator's audit log would catch it, or only a person would. There is nothing to hand in for this.",
            ],
            done: "You have one sentence explaining why you opened only one chart. Hand it in with your Part 1 screenshot.",
          },
        ],
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "How much is the minimum necessary?",
            prompt: "Match each request to what may be shared.",
            items: [
              { id: "a", text: "A payer asks for records for one date of service", match: "Records for that date and those services" },
              { id: "b", text: "A colleague on the care team is preparing for the visit", match: "What they need to do their part" },
              { id: "c", text: "A family member calls about an adult patient", match: "Nothing, unless the patient has agreed" },
              { id: "d", text: "You are submitting a claim", match: "The codes and identifiers the claim requires" },
            ],
            explanation: "When you are not sure who is asking or whether the patient agreed, share nothing and check with your supervisor.",
          },
        ],
      },
    ],
  },
];
