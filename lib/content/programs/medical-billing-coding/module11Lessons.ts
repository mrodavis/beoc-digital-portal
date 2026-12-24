import { Lesson } from "@/types/lesson";
import { cbcsPracticeQuestions } from "./cbcsPracticeQuestions";

/**
 * Module 11: CBCS Exam Prep. Built on NHA's published CBCS test plan (four
 * domains: 15 / 20 / 32 / 33 scored questions). All review content and
 * practice questions are original to BEOC Digital.
 */
export const module11Lessons: Lesson[] = [
  {
    slug: "cbcs-exam-overview",
    title: "The CBCS Exam: What's on It and How to Study",
    description: "See how NHA's Certified Billing and Coding Specialist exam is built, where its points are, and how to turn the next four weeks into a study plan.",
    objectives: [
      "Name the four CBCS domains and how many scored questions each holds",
      "Map each domain to the modules in this program where you learned it",
      "Build a four-week study plan around a baseline practice exam",
      "Use a test-day routine for timing, flagging and guessing"
    ],
    duration: "20 min",
    videoUrl: "https://www.youtube.com/embed/5uvqGJgzomE",
    sections: [
      {
        heading: "Know the exam before you study for it",
        blocks: [
          {
            type: "scenario",
            role: "You are three weeks from your CBCS exam date.",
            text: "You have ten modules behind you and no time to reread them. Some classmates are rereading Module 1 from the top. That feels productive and wastes most of the time, because it gives every topic the same hours and the exam does not.",
            task: "Find out where the points are, then spend your hours there."
          },
          {
            type: "paragraph",
            text: "The Certified Billing and Coding Specialist (CBCS) exam is given by the National Healthcareer Association (NHA). Its current test plan, based on a job analysis NHA completed in 2020, has 100 scored questions and 25 pretest questions, with 3 hours to answer them. Pretest questions are trial questions NHA is evaluating. They are not scored, and they look exactly like the others, so treat every question as if it counts."
          },
          {
            type: "table",
            caption: "The four CBCS domains",
            columns: [
              "Domain",
              "Scored questions",
              "What it covers"
            ],
            rows: [
              [
                "1. The Revenue Cycle and Regulatory Compliance",
                "15",
                "How the revenue cycle fits together, talking with patients, payers and providers, protecting and releasing PHI, and fraud and abuse rules"
              ],
              [
                "2. Insurance Eligibility and Other Payer Requirements",
                "20",
                "Collecting insurance information, verifying eligibility and benefits, what the patient owes, and which plan is primary"
              ],
              [
                "3. Coding and Coding Guidelines",
                "32",
                "Abstracting from documentation, ICD-10-CM, CPT and HCPCS, modifiers, E/M, and querying providers"
              ],
              [
                "4. Billing and Reimbursement",
                "33",
                "Charge capture, the CMS-1500 and 837P, posting payments, denials and appeals, aging, coding edits, and collections"
              ]
            ]
          },
          {
            type: "callout",
            variant: "info",
            text: "Domains 3 and 4 hold 65 of the 100 scored questions. If your practice exam shows a weak spot there, that is where an hour of study is worth the most."
          }
        ]
      },
      {
        heading: "Where you already studied each domain",
        blocks: [
          {
            type: "table",
            caption: "Domain to module map",
            columns: [
              "Domain",
              "Review these modules",
              "Then this review lesson"
            ],
            rows: [
              [
                "1. Revenue cycle and compliance",
                "Module 1 (The Revenue Cycle) and Module 8 (Compliance & Ethics)",
                "Domain 1 Review"
              ],
              [
                "2. Eligibility and payer requirements",
                "Module 5 (Payers, Eligibility & Authorization)",
                "Domain 2 Review"
              ],
              [
                "3. Coding and guidelines",
                "Module 2 (Terminology), Module 3 (ICD-10-CM) and Module 4 (CPT & HCPCS)",
                "Domain 3 Review"
              ],
              [
                "4. Billing and reimbursement",
                "Module 6 (Claim Submission) and Module 7 (Denials, Appeals & A/R)",
                "Domain 4 Review"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "The four review lessons in this module are not a replacement for those modules. Each one pulls together the facts the exam leans on hardest, works an example, and ends with questions so you can see whether you are ready."
          }
        ]
      },
      {
        heading: "A four-week study plan",
        blocks: [
          {
            type: "table",
            caption: "Four weeks to exam day",
            columns: [
              "Week",
              "Do this",
              "Why"
            ],
            rows: [
              [
                "1",
                "Take the Quick practice exam (25 questions) with no notes. Then work the Domain 1 and Domain 2 reviews.",
                "The baseline shows where you actually stand, so you stop studying what you already know."
              ],
              [
                "2",
                "Work the Domain 3 review, then redo the coding practice in Modules 3 and 4 for any topic you missed.",
                "Coding is the second-largest domain and the one most students underestimate."
              ],
              [
                "3",
                "Work the Domain 4 review, then take the Half practice exam (50 questions) under time.",
                "Billing is the largest domain, and a timed run shows whether your pace is right."
              ],
              [
                "4",
                "Take the Full practice exam (100 questions). Review every miss, then retake the Quick exam two days later.",
                "A full-length run builds stamina; the retake checks that your fixes held."
              ]
            ]
          },
          {
            type: "tip",
            text: "Keep a miss log: for each question you get wrong, write the topic and the rule you did not know, in one line. Study the log, not the whole program."
          }
        ]
      },
      {
        heading: "On test day",
        blocks: [
          {
            type: "list",
            items: [
              "Pace yourself at about 1 minute 25 seconds per question. 125 questions in 3 hours leaves almost no time for any one problem.",
              "Read the last sentence of the question first, so you know what it is asking before you read the details.",
              "Cross out answers you know are wrong. Choosing between two is easier than choosing among four.",
              "If a question is taking too long, choose your best answer, flag it, and move on. Come back if there is time.",
              "Answer every question. A blank answer cannot be right."
            ],
            ordered: true
          },
          {
            type: "callout",
            variant: "warning",
            text: "NHA has changed its rules about bringing code books to its exams. Before test day, read the current NHA Candidate Handbook and CBCS FAQ for what you may bring. Either way, the questions test the guidelines and reasoning in this module."
          },
          {
            type: "callout",
            variant: "info",
            text: "The review lessons and practice exams in this module were written for BEOC Digital. They are not NHA materials, and a score here does not predict your NHA score. They are built on NHA's published test plan so your practice goes where the exam's points are."
          }
        ]
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which two domains together hold the most scored questions on the CBCS exam?",
            options: [
              "Domains 2 and 3",
              "Domains 3 and 4",
              "Domains 1 and 4",
              "Domains 1 and 2"
            ],
            correctIndex: 1,
            explanation: "Coding and Coding Guidelines (32) and Billing and Reimbursement (33) hold 65 of the 100 scored questions."
          },
          {
            type: "knowledge-check",
            question: "You meet a question you cannot work out. What should you do?",
            options: [
              "Leave it blank so it does not count against you",
              "Spend as long as it takes to be sure",
              "Choose your best answer, flag it, and come back if there is time",
              "Skip the rest of that domain"
            ],
            correctIndex: 2,
            explanation: "A blank cannot be right, and time spent on one question is taken from others. Answer, flag and move on."
          }
        ]
      }
    ]
  },
  {
    slug: "cbcs-domain-1-compliance",
    title: "Domain 1 Review: The Revenue Cycle and Compliance",
    description: "Pull together the revenue cycle, HIPAA's privacy and breach rules, and the federal fraud and abuse laws the CBCS exam asks about.",
    objectives: [
      "Place any task in the front, middle or back of the revenue cycle",
      "Decide when PHI may be released without an authorization",
      "Tell the Anti-Kickback Statute, the Stark Law and the False Claims Act apart",
      "Explain when an ABN is used and what it protects"
    ],
    duration: "30 min",
    videoUrl: "https://www.youtube.com/embed/869IF3Hfe2w",
    sections: [
      {
        heading: "What this domain asks you to do",
        blocks: [
          {
            type: "scenario",
            role: "You are the newest biller at Riverside Family Practice.",
            text: "In one morning you are asked to release records to a lawyer, explain a confusing bill to a patient, and decide whether a free lunch from a lab rep is a problem. Each one is a Domain 1 question.",
            task: "Know the rule behind each answer, not just the answer."
          },
          {
            type: "table",
            caption: "Domain 1 task areas",
            columns: [
              "Task area",
              "In practice"
            ],
            rows: [
              [
                "The revenue cycle and payer requirements",
                "Knowing which step comes when, and how a mistake early on becomes a denial later"
              ],
              [
                "Communicating with stakeholders",
                "Explaining bills to patients, following up with payers, and querying providers professionally"
              ],
              [
                "Protecting PHI",
                "Minimum necessary access, safeguards, and what to do when PHI is exposed"
              ],
              [
                "Releasing PHI",
                "When HIPAA allows a release without the patient's authorization, and when it does not"
              ],
              [
                "Fraud and abuse",
                "Recognizing upcoding, unbundling, kickbacks and self-referral, and knowing which law applies"
              ]
            ]
          }
        ]
      },
      {
        heading: "HIPAA: release, protect, report",
        blocks: [
          {
            type: "table",
            caption: "Does this release need the patient's written authorization?",
            columns: [
              "Disclosure",
              "Authorization needed?",
              "Why"
            ],
            rows: [
              [
                "Records sent to another provider treating the patient",
                "No",
                "Treatment"
              ],
              [
                "A claim sent to the patient's health plan",
                "No",
                "Payment"
              ],
              [
                "Records used for the practice's quality review",
                "No",
                "Health care operations"
              ],
              [
                "Records sent to an employer, a life insurer, or a lawyer without a court order",
                "Yes",
                "Not treatment, payment or operations"
              ],
              [
                "Psychotherapy notes, for almost any purpose",
                "Yes",
                "They get extra protection under the Privacy Rule"
              ]
            ]
          },
          {
            type: "list",
            items: [
              "Minimum necessary: share only what the task needs. It does not apply to disclosures for treatment or to the patient herself.",
              "Patient access: act on a request for records within 30 days, with one 30-day extension if you tell the patient why in writing.",
              "Breach notification: notify affected individuals without unreasonable delay and no later than 60 days after discovery. If more than 500 residents of a state are affected, also notify HHS and prominent media in that state within the same 60 days. Smaller breaches are logged and reported to HHS each year."
            ]
          }
        ]
      },
      {
        heading: "Fraud and abuse: which law is it?",
        blocks: [
          {
            type: "table",
            caption: "The federal laws the exam names",
            columns: [
              "Law",
              "What it prohibits",
              "Key point"
            ],
            rows: [
              [
                "False Claims Act",
                "Knowingly submitting false claims to federal programs",
                "Civil penalties per claim plus up to three times the damages; whistleblowers can file qui tam suits"
              ],
              [
                "Anti-Kickback Statute",
                "Offering or accepting anything of value for referrals of federal health program business",
                "Criminal law; intent matters; applies to anyone, not only physicians"
              ],
              [
                "Stark Law",
                "A physician referring Medicare patients for designated health services to an entity the physician has a financial relationship with",
                "Civil, and applies even without intent; there are exceptions"
              ],
              [
                "Exclusion (OIG)",
                "Federal programs paying for services by excluded people",
                "Check new hires and vendors against the LEIE"
              ]
            ]
          },
          {
            type: "table",
            caption: "Error, abuse or fraud?",
            columns: [
              "Pattern",
              "What it is"
            ],
            rows: [
              [
                "A coder transposes two digits in a code once",
                "An error: correct it"
              ],
              [
                "A practice routinely bills a higher E/M level than its notes support, without checking",
                "Abuse at least; fraud if done knowingly"
              ],
              [
                "A practice bills for visits that never took place",
                "Fraud"
              ]
            ]
          },
          {
            type: "callout",
            variant: "info",
            text: "The Advance Beneficiary Notice (ABN) is given to an Original Medicare patient before a service Medicare may not cover, for example because of frequency or medical necessity. If the patient signs and Medicare denies the service, the claim carries modifier GA and the patient may be billed. Without a valid ABN, the practice usually cannot bill the patient."
          }
        ]
      },
      {
        heading: "Worked example",
        blocks: [
          {
            type: "worked-example",
            title: "A records request from a lawyer",
            task: "A law firm faxes a request for all of patient Denise Moore's records from the past two years for a car accident case. There is no signature from Ms. Moore and no court order.",
            steps: [
              {
                move: "Check what is attached.",
                why: "A lawyer's letter alone is not an authorization or a court order."
              },
              {
                move: "Tell the firm a valid HIPAA authorization signed by Ms. Moore, or a court order, is needed.",
                why: "Legal cases are not treatment, payment or operations, so the patient must authorize the release."
              },
              {
                move: "When a valid authorization arrives, release only what it covers.",
                why: "An authorization names what may be released. Releasing more is a disclosure the patient did not permit."
              },
              {
                move: "Log the disclosure as your facility's policy requires.",
                why: "Patients have a right to an accounting of certain disclosures."
              }
            ],
            result: "Records released only with a valid authorization, and only what it covers.",
            takeaway: "No TPO purpose, no authorization, no release."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Which law?",
            prompt: "Sort each situation under the law it falls under.",
            buckets: [
              {
                id: "aks",
                label: "Anti-Kickback Statute"
              },
              {
                id: "stark",
                label: "Stark Law"
              },
              {
                id: "fca",
                label: "False Claims Act"
              }
            ],
            items: [
              {
                id: "a",
                text: "A lab pays an office manager $25 for every Medicare patient she sends to it",
                bucket: "aks"
              },
              {
                id: "b",
                text: "A physician refers Medicare patients for MRIs to an imaging center he partly owns",
                bucket: "stark"
              },
              {
                id: "c",
                text: "A practice knowingly bills Medicare for visits that never happened",
                bucket: "fca"
              },
              {
                id: "d",
                text: "A billing employee files a qui tam suit on the government's behalf",
                bucket: "fca"
              },
              {
                id: "e",
                text: "A supply rep offers gift cards for steering federal program patients to his company",
                bucket: "aks"
              },
              {
                id: "f",
                text: "A physician sends Medicare lab work to a lab owned by her spouse",
                bucket: "stark"
              }
            ],
            explanation: "Kickbacks are payment for referrals from anyone. Stark is about physicians referring to entities they or their family have a financial relationship with. The False Claims Act is about knowingly false claims."
          }
        ]
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "knowledge-check",
            question: "A patient's employer calls asking whether the patient was really seen yesterday. The patient has not authorized any release. What do you do?",
            options: [
              "Fax the visit note",
              "Transfer the call to the provider to decide",
              "Confirm the visit, since it is only a yes or no",
              "Decline to confirm or deny without the patient's authorization"
            ],
            correctIndex: 3,
            explanation: "Even confirming that someone is a patient discloses PHI. Employers are not covered by treatment, payment or operations."
          },
          {
            type: "knowledge-check",
            question: "Which situation calls for an ABN?",
            options: [
              "An Original Medicare patient wants a service Medicare may not cover as often as she is asking for it",
              "A Medicaid patient has a copay",
              "Any patient with a deductible",
              "A commercial plan member needs an MRI"
            ],
            correctIndex: 0,
            explanation: "The ABN is a Medicare form for services that may be denied for frequency or medical necessity."
          },
          {
            type: "knowledge-check",
            question: "A practice discovers a breach affecting 120 patients. Which statement is true?",
            options: [
              "Only HHS must be told, within 10 days",
              "The patients must be notified within 60 days of discovery, and the breach is reported to HHS in the yearly log",
              "Media must be notified",
              "No one needs to be told under 500 patients"
            ],
            correctIndex: 1,
            explanation: "Every breach requires individual notice. Breaches under 500 people are reported to HHS annually, and media notice is not required."
          },
          {
            type: "knowledge-check",
            question: "Which law can apply even when the physician did not intend to break it?",
            options: [
              "Both require intent",
              "The Anti-Kickback Statute",
              "The Stark Law",
              "Neither"
            ],
            correctIndex: 2,
            explanation: "The Stark Law does not require intent. The Anti-Kickback Statute requires knowing and willful conduct."
          }
        ]
      },
      {
        heading: "Go deeper",
        blocks: [
          {
            type: "link",
            href: "/learning-paths/programs/medical-billing-coding/module-1/the-revenue-cycle",
            label: "Module 1: The Revenue Cycle and Where Money Is Lost"
          },
          {
            type: "link",
            href: "/learning-paths/programs/medical-billing-coding/module-8/hipaa-for-billing",
            label: "Module 8: HIPAA for Billing and Coding"
          },
          {
            type: "link",
            href: "/learning-paths/programs/medical-billing-coding/module-8/fraud-abuse-and-compliance",
            label: "Module 8: Fraud, Abuse, and Compliance"
          }
        ]
      }
    ]
  },
  {
    slug: "cbcs-domain-2-eligibility",
    title: "Domain 2 Review: Insurance Eligibility and Payer Requirements",
    description: "Verify coverage, calculate what the patient owes, and put multiple plans in the right order, the way the CBCS exam expects.",
    objectives: [
      "Name the electronic transactions used for eligibility, authorization, claims and remittances",
      "Calculate a patient's share from a deductible, copay and coinsurance",
      "Order primary, secondary and tertiary coverage using the coordination of benefits rules",
      "Tell a referral from a prior authorization"
    ],
    duration: "30 min",
    videoUrl: "https://www.youtube.com/embed/VXln6L5cxCY",
    sections: [
      {
        heading: "What this domain asks you to do",
        blocks: [
          {
            type: "scenario",
            role: "You work the registration desk at Riverside Family Practice.",
            text: "A patient hands you two insurance cards, a Medicare card and one from her husband's employer, and asks what today's visit will cost. To answer, you need to know which plan pays first and what her plan leaves to her.",
            task: "Order the coverage, verify it, and work out her share."
          },
          {
            type: "table",
            caption: "The HIPAA transactions you should recognize",
            columns: [
              "Transaction",
              "Used for"
            ],
            rows: [
              [
                "270 / 271",
                "Eligibility and benefits inquiry, and the payer's response"
              ],
              [
                "278",
                "Prior authorization and referral requests"
              ],
              [
                "837P",
                "A professional claim (the electronic CMS-1500)"
              ],
              [
                "276 / 277",
                "Claim status inquiry and response"
              ],
              [
                "835",
                "Electronic remittance advice (ERA): how the claim was paid"
              ]
            ]
          }
        ]
      },
      {
        heading: "What the patient owes",
        blocks: [
          {
            type: "table",
            caption: "Cost-sharing terms",
            columns: [
              "Term",
              "Means"
            ],
            rows: [
              [
                "Allowed amount",
                "The most the plan recognizes for a service; in network, the provider writes off the rest"
              ],
              [
                "Deductible",
                "What the patient pays each plan year before the plan starts sharing costs"
              ],
              [
                "Copay",
                "A flat amount for a type of service, such as $30 per office visit"
              ],
              [
                "Coinsurance",
                "A percentage of the allowed amount the patient pays, usually after the deductible"
              ],
              [
                "Out-of-pocket maximum",
                "The most the patient pays for covered in-network care in a plan year; after it, the plan pays 100%"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Working out a patient's share",
            task: "Plan: $1,500 deductible with $1,350 met, then 20% coinsurance. Today's charge is $300 and the allowed amount is $250.",
            steps: [
              {
                move: "Start from the allowed amount, not the charge: $250.",
                why: "In network, the $50 above the allowed amount is a contractual write-off, never the patient's."
              },
              {
                move: "Apply what is left of the deductible: $1,500 - $1,350 = $150.",
                why: "The patient pays the first $150 of the allowed amount."
              },
              {
                move: "Apply coinsurance to the rest: 20% of ($250 - $150) = $20.",
                why: "Coinsurance applies only after the deductible is met."
              },
              {
                move: "Add the patient's parts: $150 + $20 = $170. The plan pays $80.",
                why: "Patient share plus plan payment always equals the allowed amount: $170 + $80 = $250."
              }
            ],
            result: "The patient owes $170, the plan pays $80, and $50 is written off.",
            takeaway: "Check your math: patient share + plan payment = allowed amount."
          }
        ]
      },
      {
        heading: "Which plan pays first?",
        blocks: [
          {
            type: "table",
            caption: "Coordination of benefits rules to know",
            columns: [
              "Situation",
              "Primary"
            ],
            rows: [
              [
                "Patient has her own employer plan and is a dependent on her spouse's",
                "Her own employer plan"
              ],
              [
                "A child of married parents is on both parents' plans",
                "The parent whose birthday (month and day) comes first in the year: the birthday rule"
              ],
              [
                "Age 65 or older, still working, employer has 20 or more employees",
                "The employer group health plan; Medicare is secondary"
              ],
              [
                "Age 65 or older and retired, with a retiree plan",
                "Medicare; the retiree plan is secondary"
              ],
              [
                "Work-related injury or illness",
                "Workers' compensation"
              ],
              [
                "Any plan plus Medicaid",
                "The other plan; Medicaid is the payer of last resort"
              ]
            ]
          },
          {
            type: "list",
            items: [
              "Ask about other coverage at every visit, and update the order on the account when anything changes.",
              "A referral is the primary care provider sending the patient to a specialist, which many HMOs require. A prior authorization is the payer approving a specific service before it happens.",
              "Medicare cards carry an 11-character Medicare Beneficiary Identifier (MBI), not a Social Security number."
            ]
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Transaction numbers",
            prompt: "Match each transaction to what it is used for.",
            items: [
              {
                id: "a",
                text: "270/271",
                match: "Eligibility inquiry and response"
              },
              {
                id: "b",
                text: "278",
                match: "Prior authorization request"
              },
              {
                id: "c",
                text: "837P",
                match: "Professional claim"
              },
              {
                id: "d",
                text: "276/277",
                match: "Claim status inquiry and response"
              },
              {
                id: "e",
                text: "835",
                match: "Electronic remittance advice"
              }
            ],
            explanation: "The numbers come from the HIPAA standard transactions. Eligibility comes before the visit, the claim after it, and the remittance last."
          }
        ]
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "knowledge-check",
            question: "A patient has met her deductible. Coinsurance is 30% and the allowed amount is $200. What does she owe?",
            options: [
              "$30",
              "$60",
              "$140",
              "$200"
            ],
            correctIndex: 1,
            explanation: "30% of the $200 allowed amount is $60. The plan pays $140."
          },
          {
            type: "knowledge-check",
            question: "A 66-year-old works for a company with 12 employees and has its group plan and Medicare. Which is usually primary?",
            options: [
              "Whichever she enrolled in first",
              "Neither",
              "The group plan",
              "Medicare"
            ],
            correctIndex: 3,
            explanation: "The working-aged rule makes the group plan primary only when the employer has 20 or more employees. With 12 employees, Medicare is usually primary."
          },
          {
            type: "knowledge-check",
            question: "Twins are covered by their mother's plan and their father's plan. The parents are married. The mother was born in 1990 on November 2; the father was born in 1985 on April 15. Which plan is primary?",
            options: [
              "The father's, because his birthday comes earlier in the year",
              "The mother's, because her plan is newer",
              "They split each claim",
              "The mother's, because she is younger"
            ],
            correctIndex: 0,
            explanation: "The birthday rule ignores the year. April 15 comes before November 2."
          },
          {
            type: "knowledge-check",
            question: "Which is a prior authorization rather than a referral?",
            options: [
              "A primary care provider sends a patient to cardiology",
              "The plan approves an MRI before it is scheduled",
              "A patient asks for a second opinion",
              "A specialist sends notes back to the primary care provider"
            ],
            correctIndex: 1,
            explanation: "Prior authorization is the payer approving a specific service in advance."
          }
        ]
      },
      {
        heading: "Go deeper",
        blocks: [
          {
            type: "link",
            href: "/learning-paths/programs/medical-billing-coding/module-5/eligibility-and-authorization",
            label: "Module 5: Eligibility Verification and Prior Authorization"
          },
          {
            type: "link",
            href: "/learning-paths/programs/medical-billing-coding/module-5/plan-types-and-patient-cost",
            label: "Module 5: Plan Types and What the Patient Owes"
          },
          {
            type: "link",
            href: "/learning-paths/programs/medical-billing-coding/module-5/reading-the-insurance-card",
            label: "Module 5: Reading the Insurance Card and Registering It Right"
          }
        ]
      }
    ]
  },
  {
    slug: "cbcs-domain-3-coding",
    title: "Domain 3 Review: Coding and Coding Guidelines",
    description: "Review the ICD-10-CM conventions, CPT and HCPCS rules, modifiers and E/M choices that the CBCS exam tests most.",
    objectives: [
      "Apply the outpatient rules for uncertain diagnoses and integral symptoms",
      "Use 7th characters, placeholders and Excludes notes correctly",
      "Choose the right modifier for common situations",
      "Select an office E/M level by medical decision making or time, and tell new from established patients"
    ],
    duration: "35 min",
    videoUrl: "https://www.youtube.com/embed/nRNj7WEtFVU",
    sections: [
      {
        heading: "What this domain asks you to do",
        blocks: [
          {
            type: "scenario",
            role: "You code the morning's visits at Riverside Family Practice.",
            text: "A cough with \"possible pneumonia,\" a fracture follow-up, a diabetic with kidney disease, and a visit where a minor procedure and a full exam happened together. Each one turns on a guideline, not on memorizing a code.",
            task: "Know the rule that decides each one."
          },
          {
            type: "table",
            caption: "Domain 3 task areas",
            columns: [
              "Task area",
              "In practice"
            ],
            rows: [
              [
                "Abstracting",
                "Finding the diagnoses and services in the provider's documentation"
              ],
              [
                "ICD-10-CM",
                "Following the conventions and the outpatient guidelines"
              ],
              [
                "CPT and HCPCS",
                "Choosing procedure, service, drug and supply codes"
              ],
              [
                "Modifiers",
                "Telling the payer something the code alone cannot"
              ],
              [
                "E/M",
                "Choosing the visit level and patient type"
              ],
              [
                "Querying",
                "Asking the provider when documentation is unclear"
              ]
            ]
          }
        ]
      },
      {
        heading: "ICD-10-CM rules that decide answers",
        blocks: [
          {
            type: "table",
            caption: "Outpatient diagnosis rules",
            columns: [
              "Rule",
              "Example"
            ],
            rows: [
              [
                "Do not code uncertain diagnoses (rule out, probable, suspected); code the signs and symptoms",
                "Fever and cough, rule out pneumonia: code the fever and the cough"
              ],
              [
                "Do not code symptoms that are routinely part of a confirmed diagnosis",
                "Strep pharyngitis with sore throat: code only the strep pharyngitis"
              ],
              [
                "List first the condition chiefly responsible for the visit",
                "A patient seen for a sprained ankle who also has hypertension: the sprain is first"
              ],
              [
                "Code to the highest number of characters available",
                "A code missing a required character is invalid"
              ]
            ]
          },
          {
            type: "table",
            caption: "Conventions",
            columns: [
              "Convention",
              "Means"
            ],
            rows: [
              [
                "7th character A / D / S",
                "Initial encounter (active treatment) / subsequent encounter (healing) / sequela"
              ],
              [
                "Placeholder X",
                "Fills empty positions so the 7th character lands in position 7"
              ],
              [
                "Excludes1",
                "Not coded here: do not report the two together"
              ],
              [
                "Excludes2",
                "Not included here: the patient may have both, and both may be coded"
              ],
              [
                "Code first / Use additional code",
                "The underlying condition (etiology) goes first, the manifestation after"
              ],
              [
                "Hypertension with CKD",
                "Presumed related unless the provider says otherwise: I12.- plus the CKD stage from N18.-"
              ],
              [
                "Diabetes type not documented",
                "Defaults to E11, type 2"
              ]
            ]
          }
        ]
      },
      {
        heading: "CPT, HCPCS, modifiers and E/M",
        blocks: [
          {
            type: "table",
            caption: "Modifiers that appear most often",
            columns: [
              "Modifier",
              "Use it when"
            ],
            rows: [
              [
                "25",
                "A significant, separately identifiable E/M service on the same day as a procedure"
              ],
              [
                "59 / XE, XS, XP, XU",
                "A distinct procedural service; the X modifiers say how it is distinct (encounter, structure, practitioner, unusual)"
              ],
              [
                "26 / TC",
                "Professional component (interpretation) / technical component (equipment and staff)"
              ],
              [
                "50",
                "A bilateral procedure"
              ],
              [
                "RT / LT",
                "Right side / left side"
              ],
              [
                "76 / 77",
                "Repeat procedure by the same / a different physician"
              ],
              [
                "91",
                "A repeat clinical lab test on the same day for a new result"
              ],
              [
                "GA",
                "A valid ABN is on file for a Medicare service that may be denied"
              ]
            ]
          },
          {
            type: "list",
            items: [
              "Office E/M levels are chosen by medical decision making or by the provider's total time on the date of the visit.",
              "For established patients by time: 99212 needs at least 10 minutes, 99213 20, 99214 30 and 99215 40. For new patients: 99202 15, 99203 30, 99204 45 and 99205 60.",
              "A patient is established if she received professional services from a provider of the same specialty in the same group within the past three years.",
              "99211 is a brief established visit that may not need a physician or other qualified provider present.",
              "Drugs and supplies come from HCPCS Level II; units come from the amount in the code's descriptor."
            ]
          }
        ]
      },
      {
        heading: "Worked example",
        blocks: [
          {
            type: "worked-example",
            title: "A visit with a procedure",
            task: "An established patient, Carlos Reyes, comes in for follow-up of type 2 diabetes with diabetic CKD stage 3a. The provider adjusts his medicines (moderate decision making) and, because he mentions a painful wart on his hand, freezes it during the same visit.",
            steps: [
              {
                move: "Code the diagnoses: E11.22 with N18.31.",
                why: "The diabetes code with CKD tells you to add the CKD stage."
              },
              {
                move: "Choose the E/M level from decision making: moderate is 99214.",
                why: "The level comes from the decision making the note supports, not from how long the visit felt."
              },
              {
                move: "Code the wart destruction with its CPT code, linked to the wart diagnosis.",
                why: "Each service line points to the diagnosis that supports it."
              },
              {
                move: "Add modifier 25 to 99214.",
                why: "The diabetes management was significant and separately identifiable from the wart procedure."
              }
            ],
            result: "99214-25 linked to E11.22 and N18.31, and the wart destruction linked to the wart diagnosis.",
            takeaway: "Modifier 25 goes on the E/M, and only when the documentation shows a separate service."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Modifiers",
            prompt: "Match each modifier to when it is used.",
            items: [
              {
                id: "a",
                text: "25",
                match: "Separate E/M on the same day as a procedure"
              },
              {
                id: "b",
                text: "26",
                match: "Interpretation only (professional component)"
              },
              {
                id: "c",
                text: "50",
                match: "Bilateral procedure"
              },
              {
                id: "d",
                text: "91",
                match: "Repeat lab test the same day for a new result"
              },
              {
                id: "e",
                text: "XS",
                match: "Service on a separate organ or structure"
              },
              {
                id: "f",
                text: "GA",
                match: "Valid ABN on file"
              }
            ],
            explanation: "Modifiers carry facts the code cannot: a separate service, a component, a side, a repeat, or a waiver on file."
          }
        ]
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "knowledge-check",
            question: "A patient is seen for a healing wrist fracture, two weeks after the initial treatment. Which 7th character is used?",
            options: [
              "A",
              "D",
              "S",
              "X"
            ],
            correctIndex: 1,
            explanation: "D is the subsequent encounter, used during the healing or recovery phase."
          },
          {
            type: "knowledge-check",
            question: "The provider documents \"probable urinary tract infection\" in an office visit and lists dysuria. What do you code?",
            options: [
              "Neither until the culture returns",
              "The UTI",
              "The dysuria",
              "Both"
            ],
            correctIndex: 2,
            explanation: "Outpatient coding does not report probable diagnoses. Code the documented symptom."
          },
          {
            type: "knowledge-check",
            question: "A new patient visit is coded by time, and the provider documents 47 minutes. Which code fits?",
            options: [
              "99203",
              "99204",
              "99205",
              "99214"
            ],
            correctIndex: 1,
            explanation: "47 minutes meets the 45-minute threshold for 99204 but not 60 minutes for 99205. 99214 is for established patients."
          },
          {
            type: "knowledge-check",
            question: "A provider interprets an ECG that was performed at the hospital. Which modifier, if the code has components, shows the interpretation only?",
            options: [
              "TC",
              "26",
              "25",
              "59"
            ],
            correctIndex: 1,
            explanation: "Modifier 26 is the professional component, the interpretation."
          },
          {
            type: "knowledge-check",
            question: "An Excludes1 note under a code lists another condition. What does it mean?",
            options: [
              "Report the excluded condition first",
              "The excluded condition needs a 7th character",
              "Report both if present",
              "Do not report the two together"
            ],
            correctIndex: 3,
            explanation: "Excludes1 means the two are not coded together."
          }
        ]
      },
      {
        heading: "Go deeper",
        blocks: [
          {
            type: "link",
            href: "/learning-paths/programs/medical-billing-coding/module-3/icd-10-cm-guidelines",
            label: "Module 3: Using the Index, the Tabular List, and the Guidelines"
          },
          {
            type: "link",
            href: "/learning-paths/programs/medical-billing-coding/module-4/evaluation-and-management-coding",
            label: "Module 4: Evaluation and Management Coding"
          },
          {
            type: "link",
            href: "/learning-paths/programs/medical-billing-coding/module-4/modifiers",
            label: "Module 4: Modifiers"
          }
        ]
      }
    ]
  },
  {
    slug: "cbcs-domain-4-billing",
    title: "Domain 4 Review: Billing and Reimbursement",
    description: "Review the CMS-1500 fields, payment posting, denials, appeals, aging and coding edits that make up the largest CBCS domain.",
    objectives: [
      "Find the CMS-1500 box for any common claim item",
      "Post a remittance and move the right balance to the patient",
      "Choose between a corrected claim and an appeal, and know the Medicare appeal levels",
      "Read an aging report and calculate days in A/R"
    ],
    duration: "35 min",
    videoUrl: "https://www.youtube.com/embed/xRezq8yQu9M",
    sections: [
      {
        heading: "What this domain asks you to do",
        blocks: [
          {
            type: "scenario",
            role: "You work accounts receivable at Riverside Family Practice.",
            text: "Today's work: a stack of rejections from the clearinghouse, a remittance to post, three denials, and an aging report the manager wants explained by Friday. This is Domain 4, and it is a third of the exam.",
            task: "Know where each item goes and what to do with each result."
          },
          {
            type: "table",
            caption: "CMS-1500 boxes to know",
            columns: [
              "Box",
              "Holds"
            ],
            rows: [
              [
                "1a",
                "Insured's ID number"
              ],
              [
                "2 / 3",
                "Patient's name / patient's date of birth and sex"
              ],
              [
                "11",
                "Insured's policy group number"
              ],
              [
                "12 / 13",
                "Release of information / assignment of benefits signature"
              ],
              [
                "17 / 17b",
                "Referring provider / referring provider's NPI"
              ],
              [
                "21",
                "Diagnosis codes, up to 12 (A through L)"
              ],
              [
                "22",
                "Resubmission code (7 replaces, 8 voids) and original claim number"
              ],
              [
                "23",
                "Prior authorization number"
              ],
              [
                "24A to 24J",
                "Service lines: dates, place of service, codes and modifiers, diagnosis pointer (24E), charges, units, rendering NPI (24J)"
              ],
              [
                "32 / 32a",
                "Service facility location / its NPI"
              ],
              [
                "33 / 33a",
                "Billing provider / its NPI"
              ]
            ]
          }
        ]
      },
      {
        heading: "Posting and patient balances",
        blocks: [
          {
            type: "table",
            caption: "Reading a remittance",
            columns: [
              "Item",
              "Means"
            ],
            rows: [
              [
                "Group code CO",
                "Contractual obligation: written off, never billed to the patient"
              ],
              [
                "Group code PR",
                "Patient responsibility: may be billed to the patient"
              ],
              [
                "Reason 1 / 2 / 3",
                "Deductible / coinsurance / copay"
              ],
              [
                "CO-16",
                "Missing or invalid information: correct and resubmit"
              ],
              [
                "CO-29",
                "Timely filing expired: usually written off unless you can prove timely filing"
              ],
              [
                "CO-50",
                "Not medically necessary: check the diagnosis link and documentation"
              ],
              [
                "CO-97",
                "Included in another service: check the NCCI edit before using a modifier"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Posting one line",
            task: "Charge $180. Allowed $140. Paid $112. Adjustments: CO-45 $40 (the charge above the allowed amount) and PR-2 $28.",
            steps: [
              {
                move: "Post the $112 payment.",
                why: "Payments are posted exactly as remitted."
              },
              {
                move: "Post the $40 CO adjustment as a contractual write-off.",
                why: "CO amounts are never moved to the patient."
              },
              {
                move: "Move the $28 PR-2 coinsurance to the patient's balance.",
                why: "PR amounts belong to the patient, or to a secondary plan if there is one."
              },
              {
                move: "Check that the line balances: $112 + $40 + $28 = $180.",
                why: "Payment plus adjustments plus patient balance must equal the charge."
              }
            ],
            result: "The line shows a $28 patient balance, or a claim to the secondary payer if the patient has one.",
            takeaway: "Every remittance line should balance to the charge."
          }
        ]
      },
      {
        heading: "Denials, appeals and aging",
        blocks: [
          {
            type: "list",
            items: [
              "A rejection was never accepted for processing: fix it and resubmit. A denial was processed: correct it or appeal it.",
              "If the error was yours, send a corrected claim (resubmission code 7). Appeal only when you believe the payer's decision is wrong.",
              "Medicare's first two appeal levels: a redetermination by the Medicare contractor, generally within 120 days of the initial determination, then a reconsideration by a Qualified Independent Contractor, generally within 180 days.",
              "Medicare claims must generally be filed within 12 months of the date of service.",
              "Overpayments from Medicare must be reported and returned, generally within 60 days of being identified.",
              "NCCI procedure-to-procedure edits flag code pairs not usually billed together; Medically Unlikely Edits cap the units per day."
            ]
          },
          {
            type: "table",
            caption: "Reading an aging report",
            columns: [
              "Bucket",
              "Action"
            ],
            rows: [
              [
                "0 to 30 days",
                "Normal; watch for rejections"
              ],
              [
                "31 to 60 days",
                "Check claim status on anything unpaid"
              ],
              [
                "61 to 90 days",
                "Work denials and missing payments now"
              ],
              [
                "91 to 120 days and older",
                "Highest priority, especially high balances and claims near a filing limit"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Days in A/R measures how long it takes to get paid: total accounts receivable divided by average daily charges. $120,000 in A/R with $4,000 in average daily charges is 30 days."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Corrected claim or appeal?",
            prompt: "Sort each situation by the right fix.",
            buckets: [
              {
                id: "corr",
                label: "Corrected claim"
              },
              {
                id: "appeal",
                label: "Appeal"
              }
            ],
            items: [
              {
                id: "a",
                text: "The wrong date of service was billed",
                bucket: "corr"
              },
              {
                id: "b",
                text: "The payer denied a service your documentation clearly shows was medically necessary",
                bucket: "appeal"
              },
              {
                id: "c",
                text: "The diagnosis pointer on a line was wrong",
                bucket: "corr"
              },
              {
                id: "d",
                text: "The payer applied a policy that does not match the patient's plan",
                bucket: "appeal"
              },
              {
                id: "e",
                text: "Modifier 25 was left off a separately documented E/M",
                bucket: "corr"
              }
            ],
            explanation: "If the claim was wrong, correct it. If the claim was right and the decision was wrong, appeal it."
          }
        ]
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "knowledge-check",
            question: "Where does the rendering provider's NPI go on the CMS-1500?",
            options: [
              "Box 24J",
              "Box 33a",
              "Box 25",
              "Box 17b"
            ],
            correctIndex: 0,
            explanation: "24J is the rendering provider for each line. 33a is the billing provider."
          },
          {
            type: "knowledge-check",
            question: "A remittance shows PR-3 for $25. What is it?",
            options: [
              "A $25 contractual write-off",
              "A $25 copay owed by the patient",
              "A $25 deductible",
              "A $25 denial"
            ],
            correctIndex: 1,
            explanation: "PR is patient responsibility, and reason 3 is copay."
          },
          {
            type: "knowledge-check",
            question: "A practice has $75,000 in A/R and average daily charges of $2,500. What are its days in A/R?",
            options: [
              "25",
              "30",
              "35",
              "300"
            ],
            correctIndex: 1,
            explanation: "$75,000 ÷ $2,500 = 30 days."
          },
          {
            type: "knowledge-check",
            question: "A clearinghouse returns a claim because the member ID is invalid. What is this, and what do you do?",
            options: [
              "A rejection; bill the patient",
              "A denial; appeal it",
              "A rejection; correct the ID and resubmit",
              "A denial; write it off"
            ],
            correctIndex: 2,
            explanation: "The payer never processed it, so it is a rejection. Fix the ID and send it again."
          }
        ]
      },
      {
        heading: "Go deeper",
        blocks: [
          {
            type: "link",
            href: "/learning-paths/programs/medical-billing-coding/module-6/the-cms-1500-and-claim-fields",
            label: "Module 6: The CMS-1500 and What Each Field Carries"
          },
          {
            type: "link",
            href: "/learning-paths/programs/medical-billing-coding/module-7/working-denials",
            label: "Module 7: Working Denials"
          },
          {
            type: "link",
            href: "/learning-paths/programs/medical-billing-coding/module-7/appeals-and-accounts-receivable",
            label: "Module 7: Appeals and Accounts Receivable Follow-Up"
          }
        ]
      }
    ]
  },
  {
    slug: "cbcs-practice-exam",
    title: "CBCS Practice Exam (Timed)",
    description: "A 100-question timed practice exam weighted like the CBCS test plan, with Quick and Half versions, a score by domain, and an explanation for every question.",
    objectives: [
      "Answer CBCS-style questions under time",
      "See your score in each of the four domains",
      "Read the explanation for every question you miss, and review the matching domain"
    ],
    duration: "2 hr 30 min",
    videoUrl: "https://www.youtube.com/embed/5CKXXSNCO3w",
    sections: [
      {
        heading: "Before you start",
        blocks: [
          {
            type: "paragraph",
            text: "This practice exam has 100 questions, weighted like NHA's CBCS test plan: 15 on the revenue cycle and compliance, 20 on eligibility and payer requirements, 32 on coding and 33 on billing. The Quick and Half versions draw from the same questions and keep the same balance. Each version gives you about 1 minute 25 seconds per question, the same pace as the real exam."
          },
          {
            type: "list",
            items: [
              "Work without notes, as you would on test day.",
              "Flag anything you are unsure of and come back to it.",
              "Afterward, read every explanation, including the ones you got right by guessing.",
              "Your attempt is saved in this browser, so you can reload the page without losing it."
            ]
          }
        ]
      },
      {
        heading: "The practice exam",
        blocks: [
          {
            type: "practice-exam",
            id: "cbcs-practice",
            title: "CBCS Practice Exam",
            intro: "Choose a version. The Quick exam is a good baseline, the Half exam checks your pace, and the Full exam builds stamina for test day.",
            resultNote: "Aim for at least 75% in every domain before your exam date. Any domain below that links to its review lesson. These questions were written for BEOC Digital and are not NHA items, so this score does not predict your NHA score.",
            domains: [
              {
                id: "d1",
                label: "Domain 1: Revenue Cycle and Compliance",
                reviewHref: "/learning-paths/programs/medical-billing-coding/module-11/cbcs-domain-1-compliance"
              },
              {
                id: "d2",
                label: "Domain 2: Eligibility and Payer Requirements",
                reviewHref: "/learning-paths/programs/medical-billing-coding/module-11/cbcs-domain-2-eligibility"
              },
              {
                id: "d3",
                label: "Domain 3: Coding and Coding Guidelines",
                reviewHref: "/learning-paths/programs/medical-billing-coding/module-11/cbcs-domain-3-coding"
              },
              {
                id: "d4",
                label: "Domain 4: Billing and Reimbursement",
                reviewHref: "/learning-paths/programs/medical-billing-coding/module-11/cbcs-domain-4-billing"
              }
            ],
            forms: [
              {
                id: "quick",
                label: "Quick",
                questions: 25,
                minutes: 36
              },
              {
                id: "half",
                label: "Half",
                questions: 50,
                minutes: 72
              },
              {
                id: "full",
                label: "Full",
                questions: 100,
                minutes: 144
              }
            ],
            questions: cbcsPracticeQuestions
          }
        ]
      },
      {
        heading: "After the exam",
        blocks: [
          {
            type: "table",
            caption: "What to do with your score",
            columns: [
              "Domain score",
              "Next step"
            ],
            rows: [
              [
                "75% or higher",
                "Keep it fresh: a few questions a week from that domain"
              ],
              [
                "60% to 74%",
                "Work the domain review lesson, then the module it points to for the topics you missed"
              ],
              [
                "Below 60%",
                "Go back to the modules for that domain first, then the review lesson, then retake the Quick exam"
              ]
            ]
          },
          {
            type: "tip",
            text: "Add every miss to your miss log, one line each: the topic and the rule you did not know. Two days later, retake the Quick exam and see whether the same rules trip you up."
          }
        ]
      }
    ]
  }
];
