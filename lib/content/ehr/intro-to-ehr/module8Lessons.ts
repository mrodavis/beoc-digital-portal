import { Lesson } from "@/types/lesson";

export const module8Lessons: Lesson[] = [
  {
    slug: "legal-aspects-and-clinical-data-analysis",
    title: "Legal Aspects of EHR & Clinical Data Analysis",
    description:
      "Explore the legal framework governing EHR use and how clinical data is analyzed to support quality improvement and compliance.",
    objectives: [
      "Describe the 21st Century Cures Act information blocking provisions",
      "Explain what interoperability requires in practice",
      "Describe how de-identified clinical data is used",
      "Explain a patient's right of access to their record",
    ],
    duration: "28 min",
    videoUrl: "https://www.youtube.com/embed/-SQfN9fbR20",
    sections: [
      {
        heading: "Patients have a right to access their record",
        blocks: [
          {
            type: "scenario",
            role: "A patient requests a copy of their record and is told it will take several weeks.",
            text: "Under HIPAA a patient has a right of access to their own record, and under the 21st Century Cures Act, delaying or obstructing that access can constitute information blocking. What sounds like an administrative backlog can be a regulatory problem.",
            task: "Understand what patients are entitled to and what the practice is obliged to provide.",
          },
          {
            type: "key-terms",
            terms: [
              {
                term: "21st Century Cures Act",
                definition: "2016 legislation whose information blocking provisions prohibit practices that unreasonably interfere with the access, exchange, or use of electronic health information.",
              },
              {
                term: "Information blocking",
                definition: "Interfering with the access, exchange, or use of EHI. Certain exceptions apply, such as preventing harm or protecting privacy.",
              },
              {
                term: "Right of access",
                definition: "A patient's HIPAA right to inspect and obtain a copy of their own record, generally within 30 days, in the form and format they request where readily producible.",
              },
              {
                term: "Interoperability",
                definition: "The ability of systems to exchange information and use what they receive. HL7 standards, including FHIR, are common standards for exchanging health data.",
              },
              {
                term: "De-identified data",
                definition: "Data de-identified by one of HIPAA's two methods, which may then be used for research and analysis without patient authorization. Expert Determination: a qualified expert finds the risk of re-identification very small. Safe Harbor: 18 kinds of identifiers are removed, and you must not know of any way the rest could identify the person.",
              },
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Aggregated clinical data drives quality reporting, population health, and public health surveillance. This is genuinely valuable and it is also where privacy risk concentrates, because re-identification becomes possible when enough supposedly de-identified fields are combined. De-identification under HIPAA has specified methods for exactly this reason — removing the name is not sufficient.",
          },
        ],
      },
      {
        heading: "Legal Aspects of the EHR Environment",
        blocks: [
          {
            type: "paragraph",
            text: "Beyond HIPAA, the EHR environment is shaped by federal and state laws governing health information, data retention, release of information, and electronic signatures.",
          },
          {
            type: "list",
            items: [
              "HITECH Act: Expanded HIPAA enforcement and introduced Meaningful Use",
              "21st Century Cures Act: Prohibits information blocking and promotes interoperability",
              "Record retention: How long records must be kept is set by state law and by payer or program rules",
              "Electronic signatures: Legally valid when systems meet specific authentication standards",
            ],
          },
        ],
      },
      {
        heading: "Clinical Data Analysis",
        blocks: [
          {
            type: "paragraph",
            text: "Healthcare organizations use clinical data to identify trends, improve outcomes, and meet regulatory reporting requirements. EHR systems are a major source of this data.",
          },
          {
            type: "list",
            items: [
              "Quality measure reporting (HEDIS, CMS Star Ratings)",
              "Population health management — identifying high-risk patients",
              "Clinical audit — reviewing records for documentation completeness",
              "Research and public health surveillance",
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Administrative staff play a role in data quality. Accurate registration, coding, and documentation directly impact the validity of clinical data analysis.",
          },
        ],
      },
      {
        heading: "Handling a request for records",
        blocks: [
          {
            type: "worked-example",
            title: "A patient asks for her records",
            task: "Your fictional patient, Lena Novak, emails asking for a copy of her last two years of visit notes and lab results, sent electronically to her personal email.",
            steps: [
              {
                move: "Verify her identity the way your practice's policy requires.",
                why: "Releasing records to the wrong person is a breach. Checking first protects her."
              },
              {
                move: "Log the request with the date it was received.",
                why: "Under HIPAA, the practice generally has 30 days to act on it, with one 30-day extension if it explains the delay to her in writing."
              },
              {
                move: "Provide the records in the electronic form she asked for, if the practice can produce it that way.",
                why: "Patients may choose the form and format when the practice can readily produce it."
              },
              {
                move: "Before sending by unencrypted email, tell her the risk and confirm she still wants it that way.",
                why: "A patient may choose unencrypted email after being told the risk. Note her choice."
              },
              {
                move: "If there is a fee, keep it to a reasonable, cost-based amount, as HIPAA allows.",
                why: "Unreasonable fees and slow responses can count as getting in the way of access."
              }
            ],
            result: "Her records reach her, in the form she asked for, within the time the law allows.",
            takeaway: "Verify, log, and respond. Access delayed can count as access denied."
          },
          {
            type: "table",
            caption: "Records requests and what to do",
            columns: [
              "Request",
              "What to do"
            ],
            rows: [
              [
                "The patient asks for their own records",
                "Verify identity, log the date, and provide them in the form requested if possible"
              ],
              [
                "The patient asks you to send records to someone else",
                "Get the request in writing and send to the person named"
              ],
              [
                "A relative asks for a patient's records",
                "Release only if the relative is the patient's personal representative or the patient has authorized it"
              ],
              [
                "A request you are not sure about",
                "Ask your privacy officer before releasing anything"
              ]
            ]
          },
          {
            type: "callout",
            variant: "info",
            text: "State law can add rules, such as shorter deadlines or fee limits. Follow whichever rule gives the patient more access, and ask your privacy officer when in doubt."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Access, sharing and data",
            prompt: "Match each term to its meaning.",
            items: [
              { id: "a", text: "Right of access", match: "A patient may inspect and get a copy of their own record" },
              { id: "b", text: "Information blocking", match: "Interfering with access to or exchange of health information" },
              { id: "c", text: "21st Century Cures Act", match: "The 2016 law that prohibits information blocking" },
              { id: "d", text: "De-identified data", match: "Data with identifiers removed by a HIPAA method" },
              { id: "e", text: "Interoperability", match: "Systems exchanging information and using it" },
            ],
            explanation: "Patients asking for their own records are exercising a legal right. Slowing them down without a valid reason can be information blocking.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "knowledge-check",
        question: "Which federal law prohibits healthcare organizations from blocking the flow of health information?",
        options: [
          "HIPAA Privacy Rule",
          "HITECH Act",
          "21st Century Cures Act",
          "Affordable Care Act",
        ],
        correctIndex: 2,
        explanation: "The 21st Century Cures Act contains the information blocking provisions, which prohibit unreasonably interfering with the access, exchange, or use of electronic health information. Defined exceptions exist, including preventing harm and protecting privacy.",
        optionRationales: [
          "The HIPAA Privacy Rule establishes a patient's right of access, but the information blocking prohibition comes from the Cures Act.",
          "HITECH promoted EHR adoption and strengthened HIPAA enforcement and breach notification. Information blocking is not its provision.",
          "Correct. The 21st Century Cures Act carries the information blocking provisions.",
          "The Affordable Care Act concerns coverage and payment reform, not information exchange.",
        ],
      },
    ],
  },
  {
    slug: "regulatory-compliance-and-revenue-cycle",
    title: "Healthcare Regulatory Compliance & the Revenue Cycle",
    description:
      "Connect regulatory compliance requirements to revenue cycle operations and understand the consequences of non-compliant billing.",
    objectives: [
      "Distinguish an error from abuse from fraud",
      "Describe the major laws governing healthcare claims",
      "Recognize the billing patterns that draw scrutiny",
      "Respond appropriately when asked to submit something unsupportable",
    ],
    duration: "25 min",
    videoUrl: "https://www.youtube.com/embed/MgfzAjsrj78",
    sections: [
      {
        heading: "Where a mistake becomes something else",
        blocks: [
          {
            type: "scenario",
            role: "You are asked to change a code on a claim.",
            text: "A provider asks you to submit a higher-level code on a note that does not support it, because the practice is behind on revenue. Complying would make you a participant in submitting a false claim, and being told to doesn't make a false claim legal.",
            task: "Know where the line is, and know the process for what to do when someone asks you to cross it.",
          },
          {
            type: "table",
            caption: "Error, abuse, and fraud: intent and knowledge separate them",
            columns: [
              "",
              "Means",
              "Turns on",
            ],
            rows: [
              [
                "Error",
                "An unintentional mistake, corrected when found",
                "No intent",
              ],
              [
                "Abuse",
                "Practices that go against sound business or medical practice and cause unnecessary cost",
                "No proof that anyone meant to deceive is needed",
              ],
              [
                "Fraud",
                "Knowing misrepresentation to obtain payment not entitled to",
                "Knowledge and intent",
              ],
            ],
          },
          {
            type: "table",
            caption: "The laws that apply",
            columns: [
              "Law",
              "Prohibits",
            ],
            rows: [
              [
                "False Claims Act",
                "Knowingly submitting false claims to the government. Includes whistleblower provisions",
              ],
              [
                "Anti-Kickback Statute",
                "Paying or receiving anything of value for referrals of federally funded services",
              ],
              [
                "Stark Law",
                "Physician referrals of Medicare and Medicaid patients for designated health services to entities the physician, or a close family member, has a financial relationship with, unless an exception applies. Strict liability: intent is not required",
              ],
              [
                "HIPAA",
                "Improper use and disclosure of PHI",
              ],
              [
                "Exclusion authority",
                "Excluded individuals participating in federal healthcare programs",
              ],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Undercoding is not the safe alternative to upcoding. It misrepresents the encounter just as surely, and it costs the practice revenue it legitimately earned. Auditors watch coding patterns, like a practice that bills the highest level again and again. The goal is never the highest or the lowest code. It is the code the documentation supports.",
          },
          {
            type: "worked-example",
            title: "When you are asked to code above the documentation",
            task: "A provider asks for a higher-level code than the note supports.",
            steps: [
              {
                move: "Treat it as a documentation question first.",
                why: "Providers are often genuinely unaware of what a level requires, and the work may well have happened without being written down. 'The note does not currently support that level — was there more?' opens the legitimate route instead of starting a confrontation.",
              },
              {
                move: "Offer the proper mechanism: amend the documentation.",
                why: "If the work occurred, the provider may amend the note through the record's amendment process, dated and signed, with the original kept. Then code what the amended note supports. This is the real solution and it is available.",
              },
              {
                move: "If the work did not occur, decline clearly and without hostility.",
                why: "'I can't code above what the documentation supports' is a complete answer. You are stating the rule you work by, not making an accusation. Most requests end here.",
              },
              {
                move: "If pressed, escalate through compliance rather than deciding alone.",
                why: "A repeated request is a compliance issue rather than an interpersonal one. Using the escalation route protects the practice, the provider, and you, and it creates a record that you raised it.",
              },
              {
                move: "Document what was asked and what you did.",
                why: "In any later investigation, who knew what becomes central. A dated contemporaneous note is worth far more than recollection.",
              },
            ],
            result: "Either an amended note that supports the code, or the original code standing — with the exchange documented.",
            takeaway: "Documentation question first, legitimate route offered, clear decline, escalation rather than solo judgment, and write it down.",
          },
        ],
      },
      {
        heading: "Compliance Programs in Healthcare",
        blocks: [
          {
            type: "paragraph",
            text: "Healthcare organizations are expected, and in some cases legally required, to maintain formal compliance programs that prevent, detect, and correct violations of applicable laws and regulations. The HHS Office of Inspector General publishes guidance describing what an effective program includes.",
          },
          {
            type: "list",
            items: [
              "OIG (Office of Inspector General) compliance guidance",
              "False Claims Act — penalties for knowingly submitting fraudulent claims",
              "Anti-Kickback Statute — prohibits payment for referrals",
              "Stark Law — prohibits physician self-referral for designated health services",
            ],
          },
        ],
      },
      {
        heading: "Compliance and the Revenue Cycle",
        blocks: [
          {
            type: "paragraph",
            text: "Billing compliance means that every claim submitted accurately reflects the services documented in the patient record. Upcoding, unbundling, and billing for services not rendered are fraud when they are done knowingly.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Under the False Claims Act, damages can reach three times the government's loss, plus a penalty for each false claim. Healthcare fraud is taken seriously.",
          },
        ],
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Error, abuse or fraud?",
            prompt: "Sort each situation. Intent and knowledge are what separate them.",
            buckets: [
              { id: "error", label: "Error" },
              { id: "abuse", label: "Abuse" },
              { id: "fraud", label: "Fraud" },
            ],
            items: [
              { id: "a", text: "A biller transposes two digits in a code and corrects it when found", bucket: "error" },
              { id: "b", text: "Billing for a visit that never happened", bucket: "fraud" },
              { id: "c", text: "Routinely ordering tests the patient did not need, without intent to deceive", bucket: "abuse" },
              { id: "d", text: "Knowingly billing a higher visit level than the note supports", bucket: "fraud" },
              { id: "e", text: "A claim sent with last year's code by mistake", bucket: "error" },
            ],
            explanation: "An honest mistake becomes a problem when it is found and not fixed. Knowingly keeping an overpayment is treated as a false claim.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "knowledge-check",
        question: "What is 'upcoding' in healthcare billing?",
        options: [
          "Using a higher-level code than what the documentation supports to receive more reimbursement",
          "Submitting a claim to a secondary insurer after the primary payer pays",
          "Entering multiple CPT codes for a single procedure",
          "Updating a patient's insurance information after a denial",
        ],
        correctIndex: 0,
        explanation: "Upcoding is reporting a higher-level or more expensive code than the documentation supports, in order to receive greater reimbursement. Where it is done knowingly it is fraud under the False Claims Act.",
        optionRationales: [
          "Correct. Upcoding reports a level the documentation does not support.",
          "That describes coordination of benefits — billing a secondary payer after the primary pays, which is normal and proper.",
          "Reporting multiple CPT codes can be correct when several distinct procedures were performed. Improperly splitting one service into components is unbundling, a related but different offense.",
          "Updating insurance information after a denial is ordinary corrective work.",
        ],
      },
    ],
  },
  {
    slug: "integrated-case-practice-lab",
    title: "EHR Simulator Lab: Integrated Case Practice",
    description:
      "Complete the graded rooming and medication reconciliation simulation, which brings identity, documentation, results, and medication safety together in one case.",
    objectives: [
      "Work a complete case from rooming through a signed note",
      "Apply accuracy, privacy, and documentation judgment together",
    ],
    duration: "80 min",
    videoUrl: "https://www.youtube.com/embed/HrscPgiS_Ug",
    sections: [
      {
        heading: "Everything at once",
        blocks: [
          {
            type: "scenario",
            role: "You are rooming a patient at Northstar Medical Center.",
            text: "This case does not announce which skill each step needs. That is the point — real work does not arrive labeled by module.",
            task: "Work the case end to end and notice which decisions you hesitated on.",
          },
          {
            type: "tip",
            text: "At each step, ask the three questions that run through this whole course: is this accurate, is this the minimum necessary, and does the documentation support what I am about to submit?",
          },
        ],
      },
      {
        heading: "In the Simulator",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "This is a capstone lab session. Mr. Davis will guide you through a complete patient case in the BEOC EHR Simulator.",
          },
          {
            type: "simulator",
            title: "Graded simulation: Hypertension Follow-Up",
            path: "/ehr/assignments",
            role: "Medical Assistant",
            assignment: "Hypertension Follow-Up: Rooming and Medication Reconciliation",
            steps: [
              "Start the simulation; it switches you to Medical Assistant. Open the assigned patient and confirm identity with two identifiers.",
              "Review the chief complaint, then the allergy list, before any medication work.",
              "Document a full set of vital signs. The blood pressure is elevated: record exactly what you measure.",
              "Review the medication list and complete medication reconciliation, documenting the doses the patient reports missing.",
              "Complete the required intake flowsheet rows.",
              "Review the provider's new order, which appears once reconciliation is done, and the laboratory result that returns.",
              "Write and sign your intake note, complete the simulation, and read the debrief.",
            ],
            done: "The debrief shows a passing score with no critical errors.",
          },
          {
            type: "simulator",
            title: "Walk one chart through every seat",
            path: "/ehr/patients",
            steps: [
              "Open your practice patient's chart and walk it in order: Registration, Notes, Orders, Results, Billing.",
              "At each stop, say who on the team does that work, and what would go wrong further down the line if they made an error there.",
            ],
            done: "You can trace one visit through every seat in the building.",
          },
        ],
      },
      {
        heading: "Working the case: what to check at each step",
        blocks: [
          {
            type: "paragraph",
            text: "The graded case scores you on decisions, not clicks. Most lost points come from a few habits that look harmless when you are working quickly. Use this table before you start, then again when you read your debrief."
          },
          {
            type: "table",
            caption: "The case step by step",
            columns: [
              "Step",
              "Check",
              "The miss that costs points"
            ],
            rows: [
              [
                "Confirm identity",
                "Name and date of birth against the header of the chart you are actually in",
                "Confirming with a room number, or with the patient you expected instead of the one on screen"
              ],
              [
                "Chief complaint",
                "Read it in the patient's own words before rooming",
                "Rewriting it as a diagnosis, which is the provider's call"
              ],
              [
                "Allergies",
                "Review the list before any medication work, and confirm that \"no known allergies\" is actually recorded",
                "Treating a blank list as \"none\""
              ],
              [
                "Vital signs",
                "Record exactly what you measure, with units",
                "Rounding an elevated blood pressure down, or retaking it until it looks normal without documenting both readings"
              ],
              [
                "Medication reconciliation",
                "Ask about each medication: still taking it, how, and anything that is not on the list",
                "Marking the whole list reviewed without asking about each one"
              ],
              [
                "Note",
                "Document what you did and what you found, then sign",
                "Leaving the note unsigned, so it never reaches the provider"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Reconciling one medication list",
            task: "The list for your fictional patient, Ana Petrov, shows lisinopril 10 mg once daily and atorvastatin 20 mg at night. She tells you she stopped the atorvastatin two weeks ago because of leg cramps, and that she takes ibuprofen from the drugstore most days for knee pain.",
            steps: [
              {
                move: "Go through the list one medication at a time and ask about each.",
                why: "The list is a record of what was prescribed. Reconciliation finds out what she actually takes."
              },
              {
                move: "Record that she reports she stopped atorvastatin, when, and why, and flag it for the provider.",
                why: "Deciding whether to discontinue a medication is the provider's decision. Your job is to make the discrepancy impossible to miss."
              },
              {
                move: "Add the ibuprofen as an over-the-counter medication she takes most days.",
                why: "Over-the-counter drugs count. The provider decides whether it matters, but only if it is on the list."
              },
              {
                move: "Confirm the lisinopril dose and how often she takes it, in her words.",
                why: "\"Once daily\" on the list and \"when I remember\" from the patient are different facts, and both belong in the record."
              }
            ],
            result: "A medication list that matches what the patient really takes, with every difference flagged for the provider.",
            takeaway: "Reconciliation records reality. The provider decides what to change."
          },
          {
            type: "tip",
            text: "After the debrief, put a mark next to every row in the table above where you hesitated. Those marks are your study list for the final."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Everything at once",
            prompt: "Put the steps of the full case in order.",
            items: [
              { id: "a", text: "Verify identity and insurance at registration" },
              { id: "b", text: "Confirm eligibility and any authorization" },
              { id: "c", text: "Document the visit and enter orders" },
              { id: "d", text: "Code the diagnoses and services" },
              { id: "e", text: "Scrub and submit the claim" },
              { id: "f", text: "Post the payment and work any denial" },
              { id: "g", text: "Bill the patient for their share" },
            ],
            explanation: "The patient statement is the last step for a reason: it should show only what is left after the payer has paid.",
          },
        ],
      },
    ],
  },
];
