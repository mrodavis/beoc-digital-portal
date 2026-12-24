import { Lesson } from "@/types/lesson";

export const module1Lessons: Lesson[] = [
  {
    slug: "course-overview",
    title: "Course Overview & Introduction",
    description:
      "Welcome to Introduction to EHR. Review course requirements, assignments, and what to expect across the semester.",
    objectives: [
      "Describe what an electronic health record is and what it replaced",
      "Name the three zones of a medical practice and the work each does",
      "Explain how this course is assessed and what the EHR Simulator is used for",
      "Describe the role an EHR specialist actually performs",
    ],
    duration: "15 min",
    videoUrl: "https://www.youtube.com/embed/oxkzCEb-Zd4",
    slides: [
      {
        src: "/images/ehr/module-1/course-overview/slide-01.jpg",
        alt: "The Digital Clinic Blueprint — An Operational Guide to EHR Ecosystems and Clinical Patient Workflows",
      },
      {
        src: "/images/ehr/module-1/course-overview/slide-02.jpg",
        alt: "The ultimate goal of an EHR system is precise information delivery — Right Information, Right Person, Right Time",
      },
      {
        src: "/images/ehr/module-1/course-overview/slide-03.jpg",
        alt: "EHR functions as the central nervous system of healthcare operations — Patient Workflow, Healthcare Administration, Financial Management, Legal Compliance",
      },
      {
        src: "/images/ehr/module-1/course-overview/slide-04.jpg",
        alt: "Establishing a baseline vocabulary for digital healthcare infrastructure — IT vs Infrastructure, Inpatient vs Outpatient, Provider vs System",
      },
      {
        src: "/images/ehr/module-1/course-overview/slide-05.jpg",
        alt: "Seamless information flow directly correlates to systemic clinical outcomes — six operational returns including improved patient care and data security",
      },
      {
        src: "/images/ehr/module-1/course-overview/slide-06.jpg",
        alt: "The physical clinic operates across three distinct data processing zones — Front Office, Middle Office, Back Office",
      },
      {
        src: "/images/ehr/module-1/course-overview/slide-07.jpg",
        alt: "Anatomy of an EHR Specialist — Clinical Support, Administrative & Financial, Data & Compliance, Core Requirements",
      },
    ],
    sections: [
      {
        heading: "What you are learning to do",
        blocks: [
          {
            type: "scenario",
            role: "You are beginning the Introduction to EHR course.",
            text: "A patient arrives at a clinic. Over the next hour, roughly a dozen people touch information about that visit. The front desk, the medical assistant, the provider, the coder, and the biller all work from the same record. The payer sees the claim that comes from it. Your job is to make sure that record is accurate, complete, findable, and lawful.",
            task: "Understand the whole system before learning any one part of it.",
          },
          {
            type: "paragraph",
            text: "An electronic health record is the digital version of a patient's chart, but calling it that undersells what changed. A paper chart lived in one place and one person could use it at a time. An EHR is a database that many people use simultaneously, that enforces rules about who may see what, that records every access, and that feeds billing, quality reporting, and public health at the same time as clinical care.",
          },
          {
            type: "paragraph",
            text: "That is why EHR work sits between clinical and administrative staff. You will not diagnose or treat. You will make sure that what was done is recorded correctly, coded correctly, protected correctly, and billed correctly — and those four things determine whether a practice can keep its doors open.",
          },
          {
            type: "key-terms",
            terms: [
              {
                term: "EHR",
                definition: "Electronic Health Record — the comprehensive digital record of a patient's health across providers and encounters.",
              },
              {
                term: "EMR",
                definition: "Electronic Medical Record — historically the record within one practice. The terms are now used almost interchangeably, but EHR implies sharing across organizations.",
              },
              {
                term: "PHI",
                definition: "Protected Health Information: health information that identifies a person and is held by a provider, a health plan, or their business associate. Governed by HIPAA.",
              },
              {
                term: "ePHI",
                definition: "PHI in electronic form. The Privacy Rule still applies to it, and the HIPAA Security Rule adds protections for ePHI.",
              },
              {
                term: "Interoperability",
                definition: "The ability of different systems to exchange information and use what they receive.",
              },
              {
                term: "Audit trail",
                definition: "The automatic log of who accessed a record, when, and what they did. It is why unauthorized access is detectable.",
              },
            ],
          },
          {
            type: "table",
            caption: "The three zones of a practice, and what each contributes to the record",
            columns: [
              "Zone",
              "Who works there",
              "What they put into the record",
            ],
            rows: [
              [
                "Front office",
                "Reception, scheduling, registration",
                "Demographics, insurance, eligibility, consent",
              ],
              [
                "Middle office",
                "Medical assistants, nurses, providers",
                "Vital signs, history, examination, orders, results, notes",
              ],
              [
                "Back office",
                "Coders, billers, health information management",
                "Codes, claims, payments, corrections, release of information",
              ],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "This course uses the BEOC EHR Simulator, a working EHR at a fictional training hospital. Nothing you enter there concerns a real person, which is exactly why it is safe to practice in. Everything you learn about privacy and accuracy still applies — the habits you build in a simulator are the habits you will carry to a live system.",
          },
        ],
      },
      {
        heading: "What This Course Covers",
        blocks: [
          {
            type: "paragraph",
            text: "This course introduces you to Electronic Health Records — the digital systems that power modern healthcare. Over the course you will learn patient workflow, the healthcare revenue cycle, medical coding, legal compliance, and weekly hands-on labs in the BEOC EHR Simulator.",
          },
          {
            type: "list",
            items: [
              "Patient registration and scheduling workflows",
              "Healthcare revenue cycle from check-in to payment",
              "ICD, CPT, and HCPCS coding systems",
              "Legal and regulatory requirements for EHR use",
              "Hands-on labs in the BEOC EHR Simulator",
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
            title: "EHR vocabulary",
            prompt: "Match each term to its meaning.",
            items: [
              { id: "a", text: "EHR", match: "The complete digital record that follows a patient across providers" },
              { id: "b", text: "EMR", match: "The digital chart inside one practice" },
              { id: "c", text: "PHI", match: "Health information that identifies a person" },
              { id: "d", text: "ePHI", match: "PHI in electronic form" },
              { id: "e", text: "Interoperability", match: "Systems exchanging information and using what they receive" },
              { id: "f", text: "Audit trail", match: "The automatic log of who opened a record and what they did" },
            ],
            explanation: "Every chart you open is logged in the audit trail, which is why you open only the records your work requires.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "knowledge-check",
        question: "How much of your final grade comes from the EHR Simulator labs?",
        options: [
          "None. The labs are practice only.",
          "20%, the same weight as each of the other four categories",
          "50%, because the course is hands-on",
          "It depends on how many times you sign in",
        ],
        correctIndex: 1,
        explanation: "The grade has five categories at 20% each: Professionalism, Classwork & Homework, EHR Simulator Labs, the Midterm, and the Final. Brightspace is the authoritative record. The point of knowing it is practical: the labs, all together, count as much as the midterm or the final. Every lab you skip lowers that 20%.",
        optionRationales: [
          "The labs are graded. Each graded simulation and lab is a grade item in Brightspace.",
          "Correct. Five categories, 20% each, so the labs, all together, weigh the same as the midterm.",
          "No single category is worth half. The weight is split evenly across five categories.",
          "Signing in is not scored. The simulator grades the steps you take inside a lab, not how often you log in.",
        ],
      },
    ],
  },
  {
    slug: "patient-workflow-and-revenue-cycle",
    title: "Patient Workflow & the Healthcare Revenue Cycle",
    description:
      "Trace the path a patient takes through a healthcare encounter and learn how each step connects to the revenue cycle.",
    objectives: [
      "Trace a patient encounter from scheduling through payment",
      "Identify which zone of the practice owns each step",
      "Explain why many billing problems start at the front desk",
      "Describe what happens to a claim after it leaves the practice",
    ],
    duration: "23 min",
    videoUrl: "https://www.youtube.com/embed/idn-5VfXmfQ",
    slides: [
      {
        src: "/images/ehr/module-1/patient-workflow-and-revenue-cycle/slide-01.jpg",
        alt: "Workflow 1: Patient Registration, Check-In, and Admission — Front Office swimlane diagram from patient arrival to rooming",
      },
      {
        src: "/images/ehr/module-1/patient-workflow-and-revenue-cycle/slide-02.jpg",
        alt: "Workflow 2: Executing the Clinical Office Visit — Nurse/Support and Provider swimlane from EHR schedule review to encounter close",
      },
      {
        src: "/images/ehr/module-1/patient-workflow-and-revenue-cycle/slide-03.jpg",
        alt: "Workflow 3: Multi-node communication for e-Prescribing during a visit — Patient, Clerk/Nurse, Prescriber, ePrescribing Network, and Pharmacy lanes",
      },
      {
        src: "/images/ehr/module-1/patient-workflow-and-revenue-cycle/slide-04.jpg",
        alt: "Workflow 4: Processing and authorizing medication refills — reverse data flow from pharmacy through network to prescriber",
      },
      {
        src: "/images/ehr/module-1/patient-workflow-and-revenue-cycle/slide-05.jpg",
        alt: "EHR transforms isolated clinical encounters into a continuous continuum of care — Patient Care, Coordination, Cost Savings, Participation, Diagnostics, Data Security",
      },
    ],
    sections: [
      {
        heading: "One visit, eleven steps",
        blocks: [
          {
            type: "scenario",
            role: "You are learning the workflow at a community clinic.",
            text: "A patient is seen for twenty minutes. Clinically the encounter ends when they leave. Financially it has barely started — and if any one of the next several steps is done wrong, the practice performs the work and is never paid for it.",
            task: "Learn the whole sequence, so you can tell where a problem actually started.",
          },
          {
            type: "table",
            caption: "The patient workflow, end to end",
            columns: [
              "#",
              "Step",
              "Zone",
              "What goes wrong here",
            ],
            rows: [
              [
                "1",
                "Scheduling",
                "Front",
                "Wrong visit type booked, so the wrong time is allotted",
              ],
              [
                "2",
                "Pre-registration",
                "Front",
                "Demographics or insurance captured incorrectly",
              ],
              [
                "3",
                "Eligibility verification",
                "Front",
                "Coverage lapsed and nobody checked",
              ],
              [
                "4",
                "Prior authorization",
                "Front",
                "Required approval never obtained",
              ],
              [
                "5",
                "Check-in",
                "Front",
                "Consent or copay not collected",
              ],
              [
                "6",
                "Clinical encounter and documentation",
                "Middle",
                "Care delivered but not fully documented, or a note that does not support what will be coded",
              ],
              [
                "7",
                "Check-out and referrals",
                "Front",
                "Referrals or follow-up not arranged, or a balance already due not collected while the patient is still in the building",
              ],
              [
                "8",
                "Coding",
                "Back",
                "Code does not match the documentation",
              ],
              [
                "9",
                "Charge entry and claim submission",
                "Back",
                "Claim rejected for a data error",
              ],
              [
                "10",
                "Payer adjudication",
                "Payer",
                "Denial the practice must work",
              ],
              [
                "11",
                "Payment posting and patient billing",
                "Back",
                "Balance never billed or never collected",
              ],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Steps 1 through 5 happen before the patient is ever seen, and many denials start there. A denial that arrives six weeks later for 'coverage terminated' was created in ninety seconds at the front desk. When you are asked to investigate a denial, start by asking what was known at registration.",
          },
          {
            type: "paragraph",
            text: "The revenue cycle is the same sequence viewed as money rather than as care. It is usually described in three phases: the front end (patient access: everything before and at check-in), the middle (health information management: documentation and coding), and the back end (patient financial services: claims, payments, denials, and collections). Careful: in the office, coders sit in the back office. In the revenue cycle, coding is the middle phase.",
          },
        ],
      },
      {
        heading: "The Patient Visit Lifecycle",
        blocks: [
          {
            type: "paragraph",
            text: "Every healthcare encounter follows a predictable set of steps — from scheduling to discharge to payment. Understanding this flow is the foundation of working in any healthcare administrative role.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Scheduling / Appointment Booking",
              "Pre-Registration & Insurance Verification",
              "Patient Check-In",
              "Clinical Encounter (exam, procedures, orders)",
              "Check-Out & Referrals",
              "Coding & Charge Capture",
              "Claim Submission",
              "Payment Posting & Denial Management",
            ],
          },
        ],
      },
      {
        heading: "Why the Revenue Cycle Matters",
        blocks: [
          {
            type: "paragraph",
            text: "The revenue cycle is how a healthcare organization gets paid for the services it provides. A single error at registration — a wrong insurance ID, a misspelled name — can delay or deny payment weeks later.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Front-end staff (registration, scheduling) directly affect back-end revenue. Accuracy at check-in prevents costly denials at billing.",
          },
        ],
      },
      {
        heading: "Tracing a denial back to where it started",
        blocks: [
          {
            type: "worked-example",
            title: "\"Coverage terminated\"",
            task: "Six weeks after a visit, a claim for your fictional patient, Daniel Okafor, comes back denied: coverage terminated. The visit itself was documented and coded correctly.",
            steps: [
              {
                move: "Find the date the coverage ended in the denial and compare it with the date of service.",
                why: "If the coverage ended before the visit, the problem started at registration, not at billing."
              },
              {
                move: "Open the registration for that visit and check when eligibility was last verified.",
                why: "It was verified at his previous visit three months earlier, not on the day of this one."
              },
              {
                move: "Ask the patient whether his insurance changed, and get the new card.",
                why: "He changed jobs. His new plan was active on the date of service."
              },
              {
                move: "Update the registration with the new plan, verify eligibility for the date of service, and send a new claim to the right payer.",
                why: "The original claim was correct apart from the payer. Fixing the source fixes the claim."
              }
            ],
            result: "The claim goes to the payer that actually covered the visit.",
            takeaway: "Every denial has a first step where it could have been caught. Find that step."
          },
          {
            type: "list",
            items: [
              "Confirm the patient's name and date of birth exactly as they appear on the insurance card.",
              "Scan the front and back of the card at every visit, not only the first.",
              "Verify eligibility for the date of service, every visit.",
              "Ask whether the patient has any other coverage, and which plan pays first.",
              "Collect the copay at check-in, and tell the patient about any balance before the visit."
            ]
          },
          {
            type: "tip",
            text: "Most of this checklist takes seconds at the front desk. Fixing any one of these items after a denial takes weeks."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "One visit, start to finish",
            prompt: "Put the steps of a patient visit in the order they happen.",
            items: [
              { id: "a", text: "Scheduling" },
              { id: "b", text: "Pre-registration and eligibility verification" },
              { id: "c", text: "Check-in" },
              { id: "d", text: "Clinical encounter and documentation" },
              { id: "e", text: "Check-out and referrals" },
              { id: "f", text: "Coding" },
              { id: "g", text: "Claim submission" },
              { id: "h", text: "Payer adjudication" },
              { id: "i", text: "Payment posting and patient billing" },
            ],
            explanation: "An error early in the cycle, such as a wrong member ID at registration, shows up weeks later as a denied claim.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "knowledge-check",
        question: "Which step comes immediately AFTER the clinical encounter in the patient workflow?",
        options: [
          "Claim submission",
          "Insurance verification",
          "Check-out and referrals",
          "Payment posting",
        ],
        correctIndex: 2,
        explanation: "Check-out follows the clinical encounter. It is where referrals are arranged, follow-up is scheduled, and any balance already due is collected, while the patient is still in the building.",
        optionRationales: [
          "Claim submission comes later, after the encounter has been documented and coded.",
          "Insurance verification happens before the visit, not after it.",
          "Correct. Check-out is the step immediately after the encounter, covering referrals, follow-up scheduling, and any balance already due.",
          "Payment posting happens after the payer adjudicates the claim, which is several steps later.",
        ],
      },
    ],
  },
  {
    slug: "ehr-go-orientation",
    title: "EHR Simulator Lab: Orientation & Navigation",
    description:
      "Join your class in the BEOC EHR Simulator, find your way around Northstar Medical Center, and open a chart the way you will at work.",
    objectives: [
      "Join your class in the EHR Simulator and sign in",
      "Find a patient by name or date of birth and open the chart",
      "Identify the main areas of an EHR: chart, orders, results, documents, billing",
      "Explain what an audit trail records and why it matters",
    ],
    duration: "80 min",
    videoUrl: "https://www.youtube.com/embed/S8wy6WqFbV8",
    sections: [
      {
        heading: "Practicing in a simulator, working like it is live",
        blocks: [
          {
            type: "scenario",
            role: "You are opening the BEOC EHR Simulator for the first time.",
            text: "The chart in front of you belongs to a fictional patient, so nothing you do here can harm anyone. That is precisely why it is the right place to build the habits that will matter when the chart is real.",
            task: "Learn the layout, and learn to work as though every action is logged — because in a live system it is.",
          },
          {
            type: "table",
            caption: "What lives where in an EHR",
            columns: [
              "Area",
              "Contains",
              "Who mostly works here",
            ],
            rows: [
              [
                "Patient chart / face sheet",
                "Demographics, insurance, allergies, problem list",
                "Everyone",
              ],
              [
                "Encounters",
                "Notes from each visit",
                "Providers, clinical staff",
              ],
              [
                "Orders (CPOE)",
                "Medication, lab, imaging, and referral orders",
                "Providers",
              ],
              [
                "Results",
                "Lab and imaging results, often with flags",
                "Clinical staff",
              ],
              [
                "Documents",
                "Scanned records, consents, correspondence",
                "HIM, front office",
              ],
              [
                "Billing / charges",
                "Codes, claims, payments",
                "Coders and billers",
              ],
              [
                "Administrative",
                "Scheduling, registration, reporting",
                "Front office",
              ],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Every EHR keeps an audit trail: who opened a record, when, from where, and what they viewed or changed. It cannot be switched off and it is reviewed. This is how organizations detect staff looking up a neighbor, a coworker, or a public figure, which is a common reason people lose their jobs in healthcare. Open only the records your work requires, every time, including in the simulator.",
          },
          {
            type: "tip",
            text: "Get into the habit now of logging out rather than just walking away, and of never working under someone else's login. In a live system, everything done under your credentials is attributed to you, including what someone else did while you were at lunch.",
          },
        ],
      },
      {
        heading: "In the Simulator",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "This is a hands-on lab session led by Mr. Davis. The BEOC EHR Simulator is a working electronic health record at Northstar Medical Center, a training hospital with fictional patients. Have the class code from Mr. Davis ready before you start.",
          },
          {
            type: "simulator",
            title: "Join your class and sign in",
            path: "/ehr",
            steps: [
              "If this is your first time, choose “Join with your class code” below, enter the code, and check that the class shown is yours. Create your account with your name as it appears on the class roster, your email, and a password of at least 10 characters.",
              "You land on Home. Read the top bar from left to right: patient search, your inbox and task counts, your name, and the role you are working as.",
              "Open the role selector in the top bar. Your class holds four roles: Front Desk / Registration, Medical Assistant, Provider, and Billing / Coding. Each one unlocks different work. A new account in this class starts as Front Desk / Registration, so it may already be selected. If it is not, choose it.",
            ],
            done: "You are signed in and the top bar shows Front Desk / Registration.",
          },
          {
            type: "simulator",
            title: "Find a patient and read the chart",
            path: "/ehr/patient-lists",
            role: "Front Desk / Registration",
            steps: [
              "Open Patient Lists. Notice how the day is organized: work starts from a list, not from a search box.",
              "Press Ctrl + K (Cmd + K on a Mac) to open patient search. Find Emeka Castellanos by name. Then search again by his date of birth, typed as 1954-05-08. Both searches should land on the same MRN.",
              "Open his chart. Before reading anything else, find the patient header: name, MRN, date of birth, age, and any allergy alert. It stays on screen in every section.",
              "Click through each chart section: Summary, Chart Review, Notes, Flowsheets, MAR, Medications, Med Rec, Orders, Results, Problems, Allergies, Discharge, Registration, and Billing. Write one thing each one holds. If the last tabs are cut off, scroll the tab row. Read only; this chart is shared with your whole class.",
              "Go back to Home and open the Workflow Translation guide. Read the entries for Patient Lists, Persistent Patient Header, and Chart Sections.",
            ],
            done: "You can open any chart with two searches and say what each chart section is for without guessing.",
          },
          {
            type: "tip",
            text: "Keep this lesson open in one browser tab and the simulator in another. The role you are working as is shown in the simulator's top bar; switch it there whenever a step names a different role.",
          },
        ],
      },
      {
        heading: "Lab Objectives",
        blocks: [
          {
            type: "list",
            items: [
              "Join your class in the BEOC EHR Simulator and sign in",
              "Navigate Home, Patient Lists, patient search, and the chart sections",
              "Read the patient header before reading anything else in a chart",
              "Explain why every chart you open is logged",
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
            title: "Where does it live in the chart?",
            prompt: "Match each item to the part of the EHR where you would find it.",
            items: [
              { id: "a", text: "Allergies and the problem list", match: "Patient chart / face sheet" },
              { id: "b", text: "The note from last Tuesday's visit", match: "Encounters" },
              { id: "c", text: "A lab test the provider requested", match: "Orders (CPOE)" },
              { id: "d", text: "A potassium value flagged high", match: "Results" },
              { id: "e", text: "A signed consent form that was scanned", match: "Documents" },
              { id: "f", text: "Codes, claims and payments", match: "Billing" },
            ],
            explanation: "Read the patient header first, every time: name, date of birth and allergies confirm you are in the right chart.",
          },
        ],
      },
    ],
  },
];
