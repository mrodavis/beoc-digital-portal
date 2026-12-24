import { Lesson } from "@/types/lesson";

export const module7Lessons: Lesson[] = [
  {
    slug: "workflow-and-revenue-cycle-review",
    title: "Workflow, Revenue Cycle & CPOE Review",
    description:
      "Comprehensive review of patient workflow, revenue cycle management, clinical preauthorization, and CPOE before tackling advanced topics.",
    objectives: [
      "Place any revenue cycle activity in its correct phase",
      "Trace a denial back to the phase that caused it",
      "Connect CPOE to the documentation that supports a claim",
    ],
    duration: "35 min",
    videoUrl: "https://www.youtube.com/embed/j3BqPeBKJgw",
    sections: [
      {
        heading: "Three phases, one cycle",
        blocks: [
          {
            type: "table",
            caption: "The revenue cycle by phase",
            columns: [
              "Phase",
              "Also called",
              "Covers",
              "Typical failure",
            ],
            rows: [
              [
                "Front end",
                "Patient access",
                "Scheduling, registration, eligibility, authorization, point-of-service collection",
                "Coverage not verified; authorization missed",
              ],
              [
                "Middle",
                "Health information management",
                "Clinical documentation, coding, charge capture",
                "A service delivered but never charged; documentation that does not support the code",
              ],
              [
                "Back end",
                "Patient financial services",
                "Claim submission, payment posting, denials, appeals, collections",
                "Claims not worked before the filing deadline",
              ],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Denials surface at the back end, and many start at the front. When you group a month's denials by the phase that caused them rather than by the department that received them, the picture can change, and so can what you would fix.",
          },
        ],
      },
      {
        heading: "Trace a denial back to where it started",
        blocks: [
          {
            type: "paragraph",
            text: "Payers explain a denial with a Claim Adjustment Reason Code (CARC). The code tells you what went wrong, but not where. To prevent the next one, you have to work backward to the phase where the mistake was made."
          },
          {
            type: "table",
            caption: "Common denials and the phase that caused them",
            columns: [
              "Denial",
              "What the payer is saying",
              "Where it usually starts",
              "The fix for next time"
            ],
            rows: [
              [
                "CO-27",
                "Expenses incurred after coverage terminated",
                "Front end",
                "Verify eligibility at every visit, not only the first"
              ],
              [
                "CO-197",
                "Precertification or authorization absent",
                "Front end",
                "Check authorization rules when the visit is scheduled"
              ],
              [
                "CO-16",
                "Claim lacks information or has a billing error",
                "Front end or middle",
                "Fix the registration data, and use the claim scrub before submitting"
              ],
              [
                "CO-11",
                "Diagnosis inconsistent with the procedure",
                "Middle",
                "Code from the documentation and link the right diagnosis to each line"
              ],
              [
                "CO-50",
                "Not deemed a medical necessity by the payer",
                "Middle",
                "Make sure the documentation, and the order's reason, support the service"
              ],
              [
                "CO-29",
                "The time limit for filing has expired",
                "Back end",
                "Work rejections and unbilled claims every day, not once a month"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "A month of denials, grouped two ways",
            task: "A fictional clinic received 40 denials in March. Grouped by the department that received them, all 40 belong to billing, so billing gets the blame.",
            steps: [
              {
                move: "Regroup the 40 denials by the phase that caused them.",
                why: "The department that receives a denial is rarely the one that caused it."
              },
              {
                move: "Count: 22 front end (12 eligibility, 10 authorization), 12 middle, 6 back end.",
                why: "More than half started before the patient was seen."
              },
              {
                move: "Pick the biggest single cause, eligibility, and find the step: insurance was checked only at a patient's first visit.",
                why: "One process gap explains 12 denials."
              },
              {
                move: "Propose one change: verify eligibility at every check-in.",
                why: "A fix at the front end prevents the denial instead of reworking it."
              }
            ],
            result: "A change at registration that could prevent 12 denials a month, found by grouping the same data differently.",
            takeaway: "Group denials by cause, not by who received them."
          },
          {
            type: "callout",
            variant: "info",
            text: "CPOE connects to this cycle too. The reason entered with an order becomes evidence for medical necessity, which is what a CO-50 denial says is missing."
          }
        ]
      },
      {
        heading: "Practice: place it in the cycle",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Front end, middle or back end?",
            prompt: "Sort each activity into its revenue cycle phase.",
            buckets: [
              { id: "fe", label: "Front end (patient access)" },
              { id: "mid", label: "Middle (HIM and coding)" },
              { id: "be", label: "Back end (patient financial services)" },
            ],
            items: [
              { id: "a1", text: "Verify eligibility the day before the visit", bucket: "fe" },
              { id: "a2", text: "Obtain a prior authorization for an MRI", bucket: "fe" },
              { id: "a3", text: "Collect the copay at check-in", bucket: "fe" },
              { id: "a4", text: "Query the provider about an unclear diagnosis", bucket: "mid" },
              { id: "a5", text: "Enter charges for an in-office injection", bucket: "mid" },
              { id: "a6", text: "Post a payment from an ERA", bucket: "be" },
              { id: "a7", text: "Appeal a medical necessity denial", bucket: "be" },
              { id: "a8", text: "Send a patient statement", bucket: "be" },
            ],
            explanation:
              "Ask when the activity happens. Before the visit is the front end; turning the visit into codes and charges is the middle; everything after the claim leaves is the back end.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Trace the denial to its cause",
            prompt: "Drag each cause to the denial it most likely produced.",
            items: [
              { id: "t1", text: "\"Coverage terminated\"", match: "Eligibility was not checked again at check-in" },
              { id: "t2", text: "\"No authorization on file\"", match: "The MRI was scheduled before approval was recorded" },
              { id: "t3", text: "\"Diagnosis does not support service\"", match: "The EKG was linked to an ankle sprain" },
              { id: "t4", text: "\"Untimely filing\"", match: "A rejected claim sat uncorrected for months" },
            ],
            explanation: "Three of these four start outside the billing office. That is why denial reports should be grouped by the phase that caused them.",
          },
          {
            type: "knowledge-check",
            question: "How does CPOE support a clean claim?",
            options: [
              "It submits the claim",
              "It records a structured, signed order that matches the service and its reason",
              "It verifies eligibility",
              "It posts the payment",
            ],
            correctIndex: 1,
            explanation: "A complete electronic order links the service, the ordering provider and the diagnosis, which is the documentation the claim relies on.",
            optionRationales: [
              "Claims are submitted at the back end.",
              "Correct.",
              "Eligibility is a front-end check.",
              "Posting is a back-end task.",
            ],
          },
        ],
      },
      {
        heading: "Key Concepts Review",
        blocks: [
          {
            type: "paragraph",
            text: "Before moving into EHR databases and financial management, let's consolidate the core workflows you've studied so far.",
          },
          {
            type: "list",
            items: [
              "Patient workflow: scheduling → registration → encounter → check-out → coding → billing",
              "Revenue cycle: front-end (access) → mid-cycle (coding) → back-end (billing/collections)",
              "Preauthorization: often required by plans for certain procedures, medications, and medical equipment",
              "CPOE: electronic order entry reducing medication errors and improving communication",
            ],
          },
          {
            type: "callout",
            variant: "success",
            text: "These concepts are interconnected. A gap in any step of the workflow — registration error, coding mistake, or missing preauth — creates downstream revenue problems.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "knowledge-check",
        question: "Which phase of the revenue cycle involves submitting claims to insurance payers?",
        options: [
          "Front-end / Patient Access",
          "Mid-cycle / Health Information Management",
          "Back-end / Patient Financial Services",
          "Clinical Decision Support",
        ],
        correctIndex: 2,
        explanation: "Claim submission belongs to the back end, also called patient financial services, along with payment posting, denials, appeals, and collections.",
        optionRationales: [
          "Front end is patient access — scheduling, registration, eligibility, and authorization, all before the encounter.",
          "Mid-cycle is health information management — documentation, coding, and charge capture.",
          "Correct. Claim submission is a back-end, patient financial services function.",
          "Clinical decision support is an EHR feature supporting order entry, not a revenue cycle phase.",
        ],
      },
    ],
  },
  {
    slug: "ehr-databases-patient-tracking",
    title: "EHR Databases for Patient Tracking & Financial Management",
    description:
      "Understand how EHR databases support patient tracking, clinical administration, and financial management functions.",
    objectives: [
      "Explain how an EHR stores and relates patient data",
      "Run and interpret common tracking and financial reports",
      "Define the core revenue cycle metrics and say what each reveals",
      "Use a report to find a problem rather than to describe one",
    ],
    duration: "28 min",
    videoUrl: "https://www.youtube.com/embed/qEF8uh4uTSY",
    sections: [
      {
        heading: "The reports that tell you what is actually happening",
        blocks: [
          {
            type: "scenario",
            role: "You are asked why collections are down.",
            text: "The practice manager has a feeling that something changed two months ago. A feeling is not actionable. Four reports, run in ten minutes, will either confirm it and say where, or show that nothing changed.",
            task: "Learn which numbers answer which question.",
          },
          {
            type: "paragraph",
            text: "Underneath the screens, an EHR stores its data in a database. Picture it as separate tables (patients, encounters, orders, results, and charges) linked by keys. That is why one patient can have many encounters without their address being stored many times, and why changing a demographic in one place changes it everywhere.",
          },
          {
            type: "table",
            caption: "Core revenue cycle metrics",
            columns: [
              "Metric",
              "Measures",
              "Commonly targeted at",
            ],
            rows: [
              [
                "Days in A/R",
                "An estimate of how many days, on average, it takes to get paid, figured as total A/R divided by average charges per day",
                "Under 40 days for a physician practice",
              ],
              [
                "A/R over 90 days",
                "Share of receivables aged past 90 days",
                "Under 15-20%",
              ],
              [
                "Clean claim rate",
                "Share of claims accepted the first time, with no corrections needed",
                "95% or better",
              ],
              [
                "Denial rate",
                "Share of claims denied",
                "Under 5-10%",
              ],
              [
                "Net collection rate",
                "Share of collectible revenue actually collected",
                "95% or better",
              ],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "These benchmarks vary by specialty, payer mix, and who published them, so treat them as orientation rather than as standards. What matters more than any single figure is the trend: a denial rate moving from 6% to 11% over two quarters is worth investigating regardless of what the industry average happens to be.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Reports carry PHI. A patient tracking report or an aging report lists names attached to visits and balances. Print them only when necessary, keep them face-down, shred rather than bin them, and never leave one on a shared printer. A report is a chart extract, and it is treated as one.",
          },
        ],
      },
      {
        heading: "EHR as a Database System",
        blocks: [
          {
            type: "paragraph",
            text: "An Electronic Health Record system is fundamentally a database — it stores, retrieves, and connects patient data across clinical, administrative, and financial domains.",
          },
          {
            type: "list",
            items: [
              "Master patient index: maintains unique patient identification across the organization",
              "Appointment and scheduling databases: track provider availability and patient visits",
              "Clinical data repositories: store lab results, imaging, and documentation",
              "Financial databases: support charge capture, billing, and accounts receivable",
            ],
          },
        ],
      },
      {
        heading: "Using EHR Data for Financial Management",
        blocks: [
          {
            type: "paragraph",
            text: "EHR systems generate financial reports that help organizations monitor revenue, identify billing bottlenecks, and track accounts receivable aging. Understanding these reports is valuable for administrative staff.",
          },
          {
            type: "list",
            items: [
              "Days in A/R: an estimate of how many days, on average, it takes to get paid, figured as total A/R divided by average charges per day",
              "Denial rate: percentage of claims denied by payers",
              "Clean claim rate: percentage of claims accepted the first time, with no corrections needed",
            ],
          },
        ],
      },
      {
        heading: "Working out the numbers yourself",
        blocks: [
          {
            type: "paragraph",
            text: "The metrics in the table above come from simple arithmetic on numbers the EHR already has. Working one out by hand once makes every report easier to read."
          },
          {
            type: "worked-example",
            title: "One month's revenue cycle numbers",
            task: "The practice's reports show $180,000 in accounts receivable, $540,000 in charges over the last 90 days, and 800 claims submitted last month. Of those claims, 46 were denied and 728 were accepted the first time with no corrections.",
            steps: [
              {
                move: "Average daily charges: $540,000 divided by 90 days is $6,000 a day.",
                why: "Days in A/R needs charges per day, not per quarter."
              },
              {
                move: "Days in A/R: $180,000 divided by $6,000 is 30 days.",
                why: "On average, it takes about a month to collect what the practice bills."
              },
              {
                move: "Denial rate: 46 divided by 800 is 5.75%.",
                why: "Compare this with last month and last quarter. The trend matters more than the number."
              },
              {
                move: "Clean claim rate: 728 divided by 800 is 91%.",
                why: "Nine claims in ten go through the first time. The rest needed work before they were paid."
              }
            ],
            result: "Three numbers the practice manager can compare from month to month.",
            takeaway: "Check the trend, then find out what changed."
          },
          {
            type: "table",
            caption: "How each metric is worked out",
            columns: [
              "Metric",
              "Formula",
              "In the example"
            ],
            rows: [
              [
                "Average daily charges",
                "Charges for a period divided by the days in it",
                "$540,000 / 90 = $6,000"
              ],
              [
                "Days in A/R",
                "Total A/R divided by average daily charges",
                "$180,000 / $6,000 = 30 days"
              ],
              [
                "Denial rate",
                "Claims denied divided by claims submitted",
                "46 / 800 = 5.75%"
              ],
              [
                "Clean claim rate",
                "Claims accepted first time divided by claims submitted",
                "728 / 800 = 91%"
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
            mode: "match",
            title: "Revenue cycle numbers",
            prompt: "Match each metric to what it measures.",
            items: [
              { id: "a", text: "Days in A/R", match: "About how many days it takes to get paid" },
              { id: "b", text: "A/R over 90 days", match: "The share of money owed that is older than 90 days" },
              { id: "c", text: "Clean claim rate", match: "The share of claims accepted the first time" },
              { id: "d", text: "Denial rate", match: "The share of claims the payer denies" },
              { id: "e", text: "Net collection rate", match: "The share of collectible money actually collected" },
            ],
            explanation: "One number rarely tells the story. A rising denial rate usually shows up next as rising days in A/R.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "knowledge-check",
        question: "What does 'Days in A/R' measure in healthcare financial management?",
        options: [
          "The number of days a patient waits for an appointment",
          "About how many days, on average, it takes to get paid",
          "The number of days a provider works per week",
          "How many days a claim can be appealed",
        ],
        correctIndex: 1,
        explanation: "Days in A/R is an estimate of how many days, on average, it takes to get paid, figured as total A/R divided by average charges per day. It shows how quickly a practice turns its work into cash, and a rising figure can mean claims are not being worked.",
        optionRationales: [
          "Appointment wait time is a scheduling and access measure, not a financial one.",
          "Correct. Days in accounts receivable estimates how many days, on average, it takes to get paid: total A/R divided by average charges per day.",
          "Provider scheduling is unrelated to accounts receivable.",
          "The appeal window is set by the payer contract and is a different concept entirely.",
        ],
      },
    ],
  },
  {
    slug: "patient-tracking-financial-management-lab",
    title: "EHR Simulator Lab: Patient Tracking, Administrative & Financial Workflows",
    description:
      "Track patients through the schedule, census, and bed board, close a visit, and read the revenue work queue the way an office manager does.",
    objectives: [
      "Track a visit through its statuses on the schedule",
      "Read the census and bed board to locate patients",
      "Read a revenue work queue and decide what to work first",
      "Handle reports containing PHI appropriately",
    ],
    duration: "80 min",
    videoUrl: "https://www.youtube.com/embed/RAoHK4QktEQ",
    sections: [
      {
        heading: "Reading a report to find the problem",
        blocks: [
          {
            type: "worked-example",
            title: "Working an aging report",
            task: "Total A/R is $412,000, of which $94,000 is over 90 days. Decide what to do first.",
            steps: [
              {
                move: "Calculate the share over 90 days: 94,000 of 412,000 is about 23%.",
                why: "Against a 15-20% target this is high, so the aged bucket is where the problem is rather than the overall balance.",
              },
              {
                move: "Sort the aged bucket by days remaining until each payer's filing or appeal deadline.",
                why: "Deadlines are absolute. A claim past its filing limit is worth nothing regardless of value, so anything close to a deadline is worked first.",
              },
              {
                move: "Within that, sort by dollar value.",
                why: "Staff time is the constraint. Ten minutes recovering $2,400 beats ten minutes recovering $40 — and the small balances are usually a prevention problem rather than a collection one.",
              },
              {
                move: "Group the rest by denial reason and look for a pattern.",
                why: "Twenty-nine authorization denials are one process problem repeated, not twenty-nine problems. Fixing the front-end process stops the thirtieth, which is worth more than recovering any single claim.",
              },
            ],
            result: "Deadline-critical high-value claims worked first, and a specific process recommendation to take to the manager.",
            takeaway: "Deadline, then value, then pattern. Reporting the pattern is what changes next month's numbers.",
          },
        ],
      },
      {
        heading: "In the Simulator",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "Mr. Davis leads this lab through the simulator's administrative and financial workspaces.",
          },
          {
            type: "simulator",
            title: "Track the visit and the building",
            path: "/ehr/schedule",
            role: "Front Desk / Registration",
            steps: [
              "As Front Desk / Registration, open Schedule in Day view. Find your practice patient's visit. If it was booked on an earlier day, use Previous day to find it.",
              "Read the visit's status against the Status sequence shown on the Schedule: scheduled, confirmed, checked-in, roomed, in-progress, completed. Some visits show arrived instead of checked-in. Both come at the same point in the sequence: arrived or checked in means the patient is here.",
              "Switch to the Provider view, then the Location view. Say what question each view answers that the others do not.",
              "Check your practice patient out to close the visit and its encounter.",
              "Open Census & Beds. Find the unit's occupancy and one bed in each status you can see, such as occupied, available, and cleaning.",
            ],
            done: "Your practice patient's visit shows completed, and you can say where every inpatient is.",
          },
          {
            type: "simulator",
            title: "Work the revenue queue like a manager",
            path: "/ehr/billing",
            role: "Billing / Coding",
            steps: [
              "Switch to Billing / Coding and open the revenue work queue.",
              "On paper, split the claims into those that need action now and those waiting on someone else.",
              "Find the denied claim. Read its reason code and decide what corrects it, using the denial table from Lab 3. Read only; do not change it.",
              "Apply the worked example above to what you see: deadline first, then value, then pattern.",
            ],
            done: "You have a short written note to a manager: what to work first, and the one process change that would prevent the denial.",
          },
        ],
      },
      {
        heading: "Closing out the day",
        blocks: [
          {
            type: "paragraph",
            text: "An office manager doesn't wait for a report to find problems. At the end of each day, a few quick checks catch the things that would otherwise turn into missing charges or patients who were never seen."
          },
          {
            type: "worked-example",
            title: "An end-of-day check",
            task: "It is 5:30 PM. The schedule had 32 patients. You want to make sure every visit is finished before you leave.",
            steps: [
              {
                move: "On the schedule, look for patients still shown as checked in or roomed.",
                why: "A patient shown as roomed at 5:30 PM either left without being checked out or is still waiting. Find out which."
              },
              {
                move: "Look for no-shows that were never marked.",
                why: "An unmarked no-show looks like an open visit and hides the real no-show rate."
              },
              {
                move: "In the revenue work queue, look for visits from today with no charges.",
                why: "A visit with no charges is care that will never be billed unless someone notices."
              },
              {
                move: "Make a note of anything you couldn't finish, for the morning.",
                why: "Tomorrow starts with a short list instead of a surprise."
              }
            ],
            result: "Every visit from today is either complete or on a list to finish first thing.",
            takeaway: "Close the day before the day closes on you."
          },
          {
            type: "table",
            caption: "Which view answers which question",
            columns: [
              "Question",
              "Look at"
            ],
            rows: [
              [
                "Who is waiting, and for how long?",
                "The schedule or patient tracking board"
              ],
              [
                "Which beds are open right now?",
                "The bed board"
              ],
              [
                "How many patients are admitted today?",
                "The census"
              ],
              [
                "Which visits or claims need work?",
                "The revenue work queue"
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
            mode: "match",
            title: "Which report finds it?",
            prompt: "Match each problem to the report that would show it.",
            items: [
              { id: "a", text: "Claims unpaid for more than 90 days", match: "A/R aging report" },
              { id: "b", text: "Which payer denies us most, and why", match: "Denial report" },
              { id: "c", text: "Patients who missed today's appointments", match: "Appointment status (no-show) report" },
              { id: "d", text: "How much each provider billed this month", match: "Charges by provider report" },
            ],
            explanation: "Run the report, find the pattern, then fix the cause. Reworking claims one at a time never fixes the pattern.",
          },
        ],
      },
    ],
  },
];
