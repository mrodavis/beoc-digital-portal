import { Lesson } from "@/types/lesson";
import { practiceFinalLesson } from "./practiceExams";

export const module9Lessons: Lesson[] = [
  practiceFinalLesson,
  {
    slug: "nha-cehrs-exam-prep",
    title: "NHA Certified EHR Specialist (CEHRS) Exam Preparation",
    description:
      "Prepare for the NHA CEHRS certification exam with a review of exam content domains, test-taking strategies, and practice questions.",
    objectives: [
      "Describe the CEHRS exam format and eligibility",
      "Map the exam's test plan to what this course covered",
      "Build a study plan based on retrieval rather than rereading",
    ],
    duration: "28 min",
    videoUrl: "https://www.youtube.com/embed/YO9M-XMf0CI",
    sections: [
      {
        heading: "What the CEHRS actually tests",
        blocks: [
          {
            type: "scenario",
            role: "You are considering certification.",
            text: "The Certified Electronic Health Records Specialist credential is awarded by the National Healthcareer Association. It is not required to work in the field. But NHA's exams are nationally accredited (NCCA), so the credential shows employers you have met a recognized standard.",
            task: "Understand the exam's shape so preparation is targeted rather than general.",
          },
          {
            type: "table",
            caption: "The exam",
            columns: [
              "Item",
              "Detail",
            ],
            rows: [
              [
                "Awarded by",
                "National Healthcareer Association (NHA)",
              ],
              [
                "Format",
                "100 scored questions plus 25 unscored pretest questions",
              ],
              [
                "Scaled score",
                "200 to 500; 390 or higher passes",
              ],
              [
                "Eligibility",
                "A high school diploma or equivalent (or one expected within 18 months), plus either an EHR specialist training program finished in the last 5 years or supervised EHR work experience (1 year in the last 3, or 2 years in the last 5)",
              ],
              [
                "Where you test",
                "At your school, at a PSI testing center, or with live remote proctoring",
              ],
              [
                "Renewal",
                "Every 2 years, with 10 continuing education credits",
              ],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Exam format, question count, time limit, passing score, fees, and eligibility are set by NHA and change from time to time. The figures here come from NHA's CEHRS page, test plan, and candidate handbook as of October 2026. Check them again on nhanow.com before you register, because this page is orientation, not the authority.",
          },
          {
            type: "table",
            caption: "The CEHRS test plan domains, mapped to this course",
            columns: [
              "Domain",
              "Covered in",
            ],
            rows: [
              [
                "Non-Clinical Operations: scheduling, registration, workflow",
                "Modules 1, 2, 7",
              ],
              [
                "Clinical Operations: charting, orders, results",
                "Modules 5, 6",
              ],
              [
                "Revenue Cycle/Finance: coding, claims, payment",
                "Modules 2, 3, 4, 7, 8",
              ],
              [
                "Regulatory Compliance: HIPAA, Cures Act, fraud and abuse",
                "Modules 6, 8",
              ],
              [
                "Reporting: data extraction and quality measures",
                "Modules 7, 8",
              ],
            ],
          },
          {
            type: "tip",
            text: "Prepare by retrieval, not rereading. For each domain above, close the material and explain it out loud. Where you hesitate is your study list. What you answer instantly doesn't need more rereading. Just quiz yourself on it again now and then.",
          },
        ],
      },
      {
        heading: "About the NHA CEHRS Exam",
        blocks: [
          {
            type: "paragraph",
            text: "The NHA (National Healthcareer Association) Certified Electronic Health Records Specialist (CEHRS) exam validates competency in EHR systems, healthcare data management, and administrative workflows.",
          },
          {
            type: "list",
            items: [
              "Exam format: 125 questions. 100 are scored and 25 are unscored pretest questions",
              "Delivery: computer-based, at your school, at a PSI testing center, or with live remote proctoring",
              "Passing score: a scaled score of 390 or higher, on a scale of 200 to 500",
              "Fee: listed by NHA when you schedule; check it on nhanow.com",
            ],
          },
        ],
      },
      {
        heading: "CEHRS Content Domains",
        blocks: [
          {
            type: "list",
            items: [
              "Non-Clinical Operations",
              "Clinical Operations",
              "Revenue Cycle/Finance",
              "Regulatory Compliance",
              "Reporting",
            ],
          },
          {
            type: "paragraph",
            text: "NHA's free CEHRS test plan lists the tasks and knowledge under each domain. Download it from nhanow.com before you start studying; the domains above are from the current plan, which is based on a 2019 job analysis, and NHA revises the plan from time to time.",
          },
          {
            type: "callout",
            variant: "success",
            text: "The chart, order, scheduling, and registration work you did in the EHR Simulator labs falls under the Clinical Operations and Non-Clinical Operations domains. Lay the test plan beside the domain table above and mark any task it lists that this course did not cover. That short list is where to spend extra study time.",
          },
        ],
      },
      {
        heading: "Working a practice question",
        blocks: [
          {
            type: "paragraph",
            text: "Most certification questions describe a short workplace situation and ask what to do. Reading carefully and ruling out wrong answers matters as much as knowing the material."
          },
          {
            type: "worked-example",
            title: "Which comes first?",
            task: "Practice question: A patient at the front desk says she has new insurance since her last visit. What should the EHR specialist do first? A. Submit the claim to the old plan. B. Scan the new card and verify eligibility. C. Ask the provider to see the patient. D. Bill the patient directly.",
            steps: [
              {
                move: "Find what the question is asking: what to do first.",
                why: "\"First\" questions often have several reasonable answers. Only one comes before the others."
              },
              {
                move: "Rule out A: the old plan no longer covers her.",
                why: "Sending a claim to a plan that doesn't cover her guarantees a denial."
              },
              {
                move: "Rule out D: billing the patient skips her coverage.",
                why: "She has insurance. Billing her directly isn't the next step."
              },
              {
                move: "Compare B and C. The visit can go ahead, but registration must be right first.",
                why: "Scanning the card and checking eligibility protects the claim before the visit starts."
              }
            ],
            result: "The answer is B.",
            takeaway: "Find the key word, rule out the clearly wrong answers, then compare what is left."
          },
          {
            type: "table",
            caption: "Habits that help on exam day",
            columns: [
              "Habit",
              "Why"
            ],
            rows: [
              [
                "Read the last line of the question first",
                "You know what you are looking for before reading the details"
              ],
              [
                "Watch for first, best, most likely and except",
                "These words change which answer is right"
              ],
              [
                "Pace yourself",
                "Check how many questions are left at the halfway point of your time"
              ],
              [
                "Flag hard questions and come back",
                "Later questions sometimes help with earlier ones"
              ],
              [
                "Check the rules in the handbook before test day",
                "ID, timing and what you can bring are set by NHA"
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
            title: "CEHRS domains",
            prompt: "Match each CEHRS test plan domain to what it covers.",
            items: [
              { id: "a", text: "Non-Clinical Operations", match: "Scheduling and registration" },
              { id: "b", text: "Clinical Operations", match: "Charting, orders and results" },
              { id: "c", text: "Revenue Cycle/Finance", match: "Coding, claims and payment" },
              { id: "d", text: "Regulatory Compliance", match: "HIPAA, the Cures Act and fraud" },
              { id: "e", text: "Reporting", match: "Data extraction and quality measures" },
            ],
            explanation: "Study the domains where you score lowest first. Check the current test plan on the NHA site before you schedule.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "knowledge-check",
        question: "What is the passing score for the NHA CEHRS exam?",
        options: [
          "70 out of 100",
          "390 out of 500",
          "100 out of 110",
          "450 out of 500",
        ],
        correctIndex: 1,
        explanation: "NHA reports every certification exam, including the CEHRS, as a scaled score from 200 to 500, and 390 or higher passes. Verify the current figure in NHA's candidate handbook before you register, since exam parameters are periodically revised.",
        optionRationales: [
          "The exam is not scored out of 100. NHA uses a scaled score.",
          "Correct — 390 on NHA's 200-to-500 scale, per the candidate handbook.",
          "This looks like a count of questions rather than a score. The CEHRS has 100 scored questions plus 25 pretest questions, and results are reported as a scaled score.",
          "450 is above the passing standard on this scale.",
        ],
      },
    ],
  },
  {
    slug: "final-hands-on-review-lab",
    title: "EHR Simulator Lab: Final Hands-On Review & Course Wrap-Up",
    description:
      "Run every graded simulation clean in the BEOC EHR Simulator, review your performance history, and celebrate your progress through the Introduction to EHR course.",
    objectives: [
      "Demonstrate the full EHR workflow unassisted",
      "Identify any remaining gaps before the course ends",
    ],
    duration: "80 min",
    videoUrl: "https://www.youtube.com/embed/8PBl7IFwX14",
    sections: [
      {
        heading: "The whole workflow, one more time",
        blocks: [
          {
            type: "scenario",
            role: "You are completing the final lab in the BEOC EHR Simulator.",
            text: "Register, verify, document, order, code, submit, post. If you can do all seven without stopping to look anything up, you can do the job.",
            task: "Run it clean, and note anything that still needs a reference.",
          },
          {
            type: "tip",
            text: "Keep whatever reference sheet you built during this course. Working coders and billers use references constantly — the skill is not memorizing code sets, it is knowing where to look and what to check.",
          },
        ],
      },
      {
        heading: "In the Simulator",
        blocks: [
          {
            type: "callout",
            variant: "success",
            text: "Congratulations on reaching the end of the Introduction to EHR course. This final lab session is your opportunity to demonstrate competency and get feedback from Mr. Davis.",
          },
          {
            type: "simulator",
            title: "Run them clean",
            path: "/ehr/assignments",
            steps: [
              "Open Assignments. For each graded simulation with attempts left, run it once more with no notes open.",
              "Open My Performance and compare every attempt: score, time, and critical errors.",
              "Pick the step you missed most often across the course and find it in the Workflow Translation guide on Home.",
            ],
            done: "Every graded simulation shows a passing best score, and you can name the one step you will keep a reference for.",
          },
          {
            type: "list",
            items: [
              "Complete a final clean run of each graded simulation",
              "Receive feedback on your simulation performance",
              "Review CEHRS exam registration steps",
              "Course wrap-up and next steps discussion",
            ],
          },
        ],
      },
      {
        heading: "Before you leave: your one-page reference sheet",
        blocks: [
          {
            type: "paragraph",
            text: "Working coders and billers keep references open all day. Build yours now, while every workflow is fresh, and take it with you. Keep it to one page so you can actually find things on it."
          },
          {
            type: "table",
            caption: "What to put on your reference sheet",
            columns: [
              "Section",
              "What to write",
              "Example"
            ],
            rows: [
              [
                "Identity",
                "The two identifiers you always check, and where they appear on screen",
                "Name and date of birth, in the patient header"
              ],
              [
                "Registration",
                "The fields that cause denials when they are wrong",
                "Subscriber ID, date of birth, coverage dates, authorization number"
              ],
              [
                "Claim must-haves",
                "What every service line needs before you submit",
                "A code, a diagnosis pointer, units, and a date of service that matches the visit"
              ],
              [
                "Denials you have seen",
                "The reason, what caused it, and the fix",
                "CO-16: missing or invalid information, so check the claim scrub before submitting"
              ],
              [
                "Orders",
                "The order entry sequence",
                "Search, configure, review, sign"
              ],
              [
                "Privacy",
                "The question to ask before you open or share anything",
                "Do I need this to do my job right now?"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Employers will ask what EHR experience you have. Describe it honestly and specifically: you completed graded simulations in a training EHR, working as front desk, billing and coding, medical assistant and provider. Name the tasks: registration, insurance review, coding an outpatient visit, posting a payment, order entry, and medication reconciliation. Specific tasks are more convincing than a product name, and every EHR has the same workflows behind its screens."
          },
          {
            type: "callout",
            variant: "info",
            text: "Your My Performance history is the evidence behind that answer. Before the course ends, note your best score on each graded simulation so you can talk about it in an interview."
          },
          {
            type: "list",
            items: [
              "Save or print your reference sheet.",
              "Write down your best score on each graded simulation.",
              "Practice saying, in two sentences, what you can do in an EHR."
            ]
          }
        ]
      },
      {
        heading: "Self-check: can you do all seven?",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "The seven moves, in order",
            prompt: "Put the workflow you just ran in order.",
            items: [
              { id: "w1", text: "Register the patient and enter demographics" },
              { id: "w2", text: "Verify insurance and eligibility" },
              { id: "w3", text: "Document the visit" },
              { id: "w4", text: "Place the provider's orders" },
              { id: "w5", text: "Code the encounter" },
              { id: "w6", text: "Submit the claim" },
              { id: "w7", text: "Post the payment" },
            ],
            explanation: "Each step depends on the one before it. A mistake early in the line shows up later as a rejection or a denial.",
          },
          {
            type: "table",
            caption: "Before you leave the course, check each one",
            columns: ["I can", "Where it was practiced"],
            rows: [
              ["Find any patient using two identifiers", "Module 1 lab"],
              ["Register a patient and review insurance", "Module 2 lab"],
              ["Code an outpatient encounter and post a payment", "Module 3 lab"],
              ["Enter and review provider orders", "Module 5 lab"],
              ["Spot a documentation, privacy or compliance problem", "Module 6 lab"],
              ["Pull and read a tracking or financial report", "Module 7 lab"],
              ["Work a full case from arrival to payment", "Module 8 lab"],
            ],
          },
          {
            type: "knowledge-check",
            question: "During your clean run, a claim is rejected for an invalid member ID. Where do you fix it?",
            options: ["In the claim only", "In the patient's registration, then resubmit the claim", "In the coding screen", "You cannot fix a rejection"],
            correctIndex: 1,
            explanation: "Fix the source, so the next claim for this patient is right too. Then correct and resubmit the rejected claim.",
            optionRationales: [
              "Fixing only the claim leaves the bad ID in registration for the next visit.",
              "Correct.",
              "The member ID is not a coding field.",
              "Rejections are corrected and resubmitted.",
            ],
          },
        ],
      },
    ],
  },
];
