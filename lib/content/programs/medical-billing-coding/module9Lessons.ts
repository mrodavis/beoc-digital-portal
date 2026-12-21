import { Lesson } from "@/types/lesson";

/**
 * Module 9: Career Launch.
 *
 * The workforce sessions of BEOC's Prep Workforce Specific Fields course
 * (Medical Billing), rebuilt as self-paced lessons around Mr. Davis's own
 * course decks: The Revenue Cycle Playbook (NYC healthcare market), The
 * Healthcare Revenue Cycle Playbook (career blueprint), The Healthcare Revenue
 * Cycle Operator, the BEOC Employment Success Blueprint, the Career Readiness
 * workshop, and the LinkedIn and Job Search Tracking assignments. The slides
 * in public/images/programs/medical-billing-coding/module-9 come from those
 * decks.
 *
 * The Playbook's four phases organize the module: Map the Terrain (lesson 1),
 * Sharpen the Arsenal (lessons 2 to 5), Execute the Campaign (lessons 7 to 9),
 * and Understand the Mission (lesson 6, kept in the course's session order).
 *
 * The site is self-paced, so nothing here carries a class date or a due date.
 * Graded versions of the LinkedIn and job search work live in Brightspace.
 */

const SLIDES = "/images/programs/medical-billing-coding/module-9";

export const module9Lessons: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "where-billing-grads-get-hired",
    title: "Where Medical Billing Grads Get Hired",
    description:
      "Phase 1 of the Revenue Cycle Playbook: map the NYC employer landscape, find your foot in the door, and choose the jobs to apply for first.",
    duration: "30 min",
    videoUrl: "https://www.youtube.com/embed/YkCbDtW6BQg",
    objectives: [
      "Use the Revenue Cycle Playbook's four phases to plan your job search",
      "Compare the NYC employer landscape on competitiveness, pay, schedule, and hiring speed",
      "Find your foot in the door with the adaptability matrix",
      "Name the four revenue cycle domains where entry-level jobs are",
      "Tell a starting role from a growth role, and pick two settings to aim at",
    ],
    slides: [
      {
        src: `${SLIDES}/playbook-architecture.jpg`,
        alt: "The Strategic Architecture: Phase 1 Map the Terrain, Phase 2 Sharpen the Arsenal, Phase 3 Execute the Campaign, Phase 4 Understand the Mission",
      },
      {
        src: `${SLIDES}/playbook-traditional-care.jpg`,
        alt: "Mapping the Employer Landscape, Traditional Care: hospitals, provider offices, ambulatory settings, and government compared on competitiveness, pay and benefits, schedule stability, and hiring speed",
      },
      {
        src: `${SLIDES}/playbook-specialized-research.jpg`,
        alt: "Mapping the Employer Landscape, Specialized and Research: call centers, research organizations, and foundations compared on competitiveness, revenue cycle exposure, and advancement, with 61st Street Service Corporation and FlexStaff as NYC target profiles",
      },
      {
        src: `${SLIDES}/blueprint-ecosystem.jpg`,
        alt: "Anatomy of the Revenue Cycle Ecosystem: Patient Registration and Admissions (the entry point), Insurance Verification (the clearance), Credit and Collections (the resolution), Patient Self-Pay (the direct pathway)",
      },
      {
        src: `${SLIDES}/blueprint-adaptability.jpg`,
        alt: "The Search Strategy Adaptability Matrix: high flexibility in job duties and in schedule and location is the foot in the door, the sweet spot for rapid employment",
      },
    ],
    sections: [
      {
        heading: "The Revenue Cycle Playbook",
        blocks: [
          {
            type: "scenario",
            role: "You just finished your Medical Billing training.",
            text: "You know the revenue cycle from registration to a paid claim. Now you have to decide where to apply. A hospital, a doctor's office, an urgent care center, and an insurance call center are all hiring, and each one is a very different place to work.",
            task: "Map the terrain first, so every application after this one is aimed.",
          },
          {
            type: "paragraph",
            text: "This module follows the four phases of the Revenue Cycle Playbook, a strategic guide to the NYC healthcare market. Each phase is a set of lessons.",
          },
          {
            type: "table",
            caption: "The strategic architecture",
            columns: ["Phase", "What you do", "Lessons"],
            rows: [
              ["1. Map the Terrain", "Understand the NYC healthcare employers and where you fit", "This lesson"],
              ["2. Sharpen the Arsenal", "Engineer your resume, skills, and professional presence", "Job description, resume, cover letter, LinkedIn"],
              ["3. Execute the Campaign", "Master the interview and deploy your networking", "Interview process, mock interviews, networking and job search"],
              ["4. Understand the Mission", "Decode the daily work, including the Aged Trial Balance", "Excel at work: the Aged Trial Balance"],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Understanding the whole revenue cycle is your competitive advantage. Employers hire candidates who see how their specific role affects the organization's entire financial system.",
          },
        ],
      },
      {
        heading: "Phase 1: Map the terrain",
        blocks: [
          {
            type: "paragraph",
            text: "Revenue cycle and EHR skills are needed anywhere care is billed or paid for. Hospitals are the easiest employers to name, but they are also the hardest to get into. Compare the settings before you choose where to apply.",
          },
          {
            type: "table",
            caption: "Traditional care: the diagnostic comparison matrix",
            columns: ["Setting", "Competitiveness", "Pay and benefits", "Schedule stability", "Hiring speed"],
            rows: [
              ["Hospitals", "High", "High", "Low (rotating shifts)", "Slow"],
              ["Provider offices", "Low", "Low", "High", "Fast"],
              ["Ambulatory settings (clinics, urgent care, walk-in centers)", "Medium", "Medium", "Medium (variable)", "Medium"],
              ["Government (NYC and NYS health departments)", "High", "High", "High", "Slow"],
            ],
          },
          {
            type: "table",
            caption: "Specialized and research settings",
            columns: ["Setting", "Competitiveness", "Revenue cycle exposure", "Advancement"],
            rows: [
              ["Insurance eligibility and healthcare call centers", "Medium", "High (pre-certification and prior approval)", "High"],
              ["Healthcare research organizations", "High", "Medium (patient workflow)", "Medium"],
              ["Healthcare foundations (fundraising and advocacy)", "High", "Low (finance)", "High"],
            ],
          },
          {
            type: "list",
            items: [
              "Hospitals: stable, often unionized, with tuition reimbursement, but expect rigorous background checks and consolidations.",
              "Provider offices: highly value bilingual staff, and many use eClinicalWorks.",
              "Ambulatory settings: fast-paced with lots of EHR experience, but front desk turnover is high and you may handle cash and bank deposits.",
              "Government: some jobs require college.",
              "Call centers: you learn many payers and the prior approval process in depth.",
              "Foundations: expect to need strong Excel, finance, and grant writing skills.",
            ],
          },
          {
            type: "table",
            caption: "NYC target profiles from the Playbook",
            columns: ["Organization", "Why it is on the list"],
            rows: [
              ["61st Street Service Corporation", "Hires administrative and clinical support staff for ColumbiaDoctors, Columbia's multi-specialty practice"],
              ["FlexStaff", "Northwell Health's staffing agency, a temp-to-permanent path into a large health system"],
            ],
          },
          {
            type: "tip",
            text: "Use temp-to-permanent pathways to get into a large health system. A temporary assignment can be the fastest way through a hospital's long hiring process.",
          },
        ],
      },
      {
        heading: "Find your foot in the door",
        blocks: [
          {
            type: "paragraph",
            text: "The Adaptability Matrix crosses two kinds of flexibility. Functional flexibility is how many different job duties you are willing to do. Logistical flexibility is how open you are on schedule and location. Candidates who are high on both land in the sweet spot for rapid employment: the foot in the door.",
          },
          {
            type: "callout",
            variant: "success",
            text: "Adaptability is the first step to entry. Employers need candidates who understand the whole revenue cycle and offer flexibility in both job duties and work schedules.",
          },
          {
            type: "table",
            caption: "The four domains of the revenue cycle ecosystem",
            columns: ["Domain", "Its role", "What to know"],
            rows: [
              [
                "Patient Registration and Admissions",
                "The entry point",
                "The highest volume of job openings, in inpatient and outpatient settings. Often a 24/7 operation with flexible scheduling. Requires fast EHR navigation, and bilingual candidates are at a premium.",
              ],
              [
                "Insurance Eligibility and Verification",
                "The clearance",
                "Know the payer matrix: Medicare (federal rules), Medicaid (state rules), and commercial plans (private market rules). Real-time eligibility (RTE) checks are an essential entry-level skill.",
              ],
              [
                "Credit and Collections",
                "The resolution",
                "A highly regulated, team-oriented area. The Fair Debt Collection Practices Act governs debt collectors, the No Surprises Act protects patients from surprise out-of-network bills, and states set their own rules on medical debt.",
              ],
              [
                "Patient Self-Pay",
                "The direct pathway",
                "Identify and monitor patients approaching self-pay, check for secondary coverage first, and follow the organization's payment plan policy and state rules.",
              ],
            ],
          },
        ],
      },
      {
        heading: "Starting roles and growth roles",
        blocks: [
          {
            type: "paragraph",
            text: "A Revenue Cycle Specialist does billing, claims follow-up, and denial management. Most people grow into that job. The healthcare career ladder usually starts at the front of the revenue cycle, as a Medical Receptionist or Patient Access Representative, and climbs to Revenue Cycle Specialist and, later, Practice Manager.",
          },
          {
            type: "table",
            caption: "Jobs to search for",
            columns: ["Position", "Good starting point?", "Skills employers ask for"],
            rows: [
              ["Medical Receptionist", "Yes", "Customer service, scheduling, phone etiquette"],
              ["Medical Records Clerk", "Yes", "Data entry, organization, confidentiality"],
              ["Patient Access Representative", "Yes", "Registration, insurance verification, communication"],
              ["Medical Office Assistant", "Yes", "Office administration, EHR, patient communication"],
              ["Insurance Verification Specialist", "Yes", "Insurance knowledge, attention to detail, billing basics"],
              ["Medical Biller", "Yes", "Billing, claims, revenue cycle, medical terminology"],
              ["Revenue Cycle Specialist", "Growth role", "Billing, claims follow-up, denial management"],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Search every job title on this list, not just \"medical biller.\" Employers name the same work in different ways, and a Patient Access Representative posting often asks for exactly what you just learned.",
          },
        ],
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Match each setting to what it is known for",
            prompt: "Drag each description to the setting it describes.",
            items: [
              { id: "s1", text: "Hospital", match: "Stable and often unionized, but a long hiring process" },
              { id: "s2", text: "Provider office", match: "Quick hiring and part-time options, but lower pay" },
              { id: "s3", text: "Call center", match: "Learn prior approval across many payers" },
              { id: "s4", text: "Urgent care center", match: "Fast-paced, and you may handle cash deposits" },
              { id: "s5", text: "Foundation", match: "Needs grant writing and strong Excel" },
              { id: "s6", text: "Government agency", match: "Good benefits, but some jobs require college" },
            ],
            explanation:
              "None of these is the best setting. Each one trades something: speed of hiring, pay, stability, or what you learn on the job.",
          },
          {
            type: "knowledge-check",
            question:
              "You need a job within a month, and you want part-time hours close to home while you finish your certification. Where should you apply first?",
            options: [
              "Large hospitals",
              "Provider offices in your neighborhood",
              "Healthcare foundations",
              "City and state health departments",
            ],
            correctIndex: 1,
            explanation:
              "Provider offices hire quickly, are in every neighborhood, and often offer part-time hours. The pay is usually lower, but they fit a short timeline.",
            optionRationales: [
              "Hospitals pay well, but their hiring process is long and very competitive. A month is rarely enough.",
              "Correct. Quick hiring, neighborhood locations, and part-time options match every part of your goal.",
              "Foundations are very competitive and usually want grant writing and finance experience.",
              "Government jobs have long hiring processes and strict background checks, and some require college.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Aim your search before you apply anywhere.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Pick the two settings from this lesson that fit you best, and write one sentence on why for each.",
          "Find one real job posting in each setting. Search at least three of the job titles in the table, not just \"medical biller.\"",
          "For each posting, copy the three skills it asks for most often. Keep these postings: you will use them in the next four lessons.",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "reading-a-job-description",
    title: "Reading a Real Job Description",
    description:
      "Decode a Healthcare Revenue Cycle Specialist job description into a Candidate Alignment Scorecard, and solve the dual insurance dilemma employers test for.",
    duration: "35 min",
    videoUrl: "https://www.youtube.com/embed/HibT3L_qBWY",
    objectives: [
      "Close the competency gap between textbook theory and what employers value",
      "Decode a job description into the tactical skills it is really asking for",
      "Build a Candidate Alignment Scorecard with proof from your own training and work",
      "Solve the dual insurance dilemma with the birthday rule and the adjudication waterfall",
    ],
    slides: [
      {
        src: `${SLIDES}/operator-competency-gap.jpg`,
        alt: "The Competency Gap: textbook theory (knowing what a claim is, defining coordination of benefits, memorizing the golden rule) versus employer value (resolving claim rejections, dual-insurance math, compliant provider queries)",
      },
      {
        src: `${SLIDES}/playbook-decoding-job-description.jpg`,
        alt: "Decoding the Job Description: three highlighted phrases from the Healthcare Revenue Cycle Specialist description and the insight behind each, precision and compliance, soft skills in action, and systematic problem solving",
      },
      {
        src: `${SLIDES}/blueprint-alignment-scorecard.jpg`,
        alt: "The Candidate Alignment Scorecard: raw job description phrases decoded into tactical skills",
      },
      {
        src: `${SLIDES}/blueprint-insurance-domain.jpg`,
        alt: "Domain Expertise, Insurance Eligibility and Verification: the payer matrix (Medicare, Medicaid, commercial), real-time eligibility mastery, and a terminology decoder for co-pay, deductible, and co-insurance",
      },
      {
        src: `${SLIDES}/operator-dual-insurance.jpg`,
        alt: "The Dual Insurance Dilemma: patients often have two plans, and determining primary versus secondary correctly prevents claim denials",
      },
      {
        src: `${SLIDES}/operator-sams-visit.jpg`,
        alt: "Diagnostic Scenario, Sam's Asthma Treatment: a $300 office visit, John's plan primary with a $20 co-pay and 70/30 coinsurance, Mary's plan secondary with a $15 co-pay and 80/20 coinsurance",
      },
      {
        src: `${SLIDES}/operator-adjudication-waterfall.jpg`,
        alt: "The Adjudication Waterfall: $300 charge, $20 co-pay, primary pays $196, $84 to secondary, secondary pays $67.20, final guarantor responsibility $16.80",
      },
    ],
    sections: [
      {
        heading: "Employers don't hire textbooks",
        blocks: [
          {
            type: "scenario",
            role: "You found a posting for a Healthcare Revenue Cycle Specialist.",
            text: "The posting is two pages long and full of phrases like \"demonstrates by performance and explanation an understanding of the purposes for data obtained.\" It looks hard. Underneath the formal language, it describes work you have already practiced.",
            task: "Decode the posting into tactical skills, and score yourself against each one.",
          },
          {
            type: "table",
            caption: "The competency gap: theory versus application",
            columns: ["Textbook theory", "Employer value"],
            rows: [
              ["Knowing what a claim is", "Actively analyzing and resolving claim rejections"],
              ["Defining coordination of benefits", "Doing the dual-insurance math that prevents lost revenue"],
              ["Memorizing the golden rule of documentation", "Sending compliant provider queries when documentation is unclear"],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Employers don't hire textbooks. They hire problem-solvers who understand the patient and revenue cycle workflow. Every line of a job description is a chance to show you are one.",
          },
        ],
      },
      {
        heading: "Decode the posting",
        blocks: [
          {
            type: "paragraph",
            text: "A job description is written for HR, not for you, so it repeats itself and uses formal words. Read it in three passes: first the summary, then each numbered duty, then the minimum qualifications. For each phrase, ask what the employer is really worried about.",
          },
          {
            type: "table",
            caption: "Three highlights and the insight behind each",
            columns: ["The posting says", "The insight", "What it means for you"],
            rows: [
              [
                "\"Validates patient identity using key identifiers...\"",
                "Precision and compliance",
                "Extreme attention to detail and zero-error data entry in the EHR",
              ],
              [
                "\"Demonstrates effective interview skills... for the patient registration and financial screening process\"",
                "Soft skills in action",
                "You are not just processing data. You are conducting financial screenings with real people.",
              ],
              [
                "\"Reports problems with department processes or technologies\"",
                "Systematic problem solving",
                "Employers want people who spot workflow bottlenecks and speak up, not passive workers",
              ],
            ],
          },
          {
            type: "table",
            caption: "The Candidate Alignment Scorecard",
            columns: ["Raw job description", "Decoded tactical skill"],
            rows: [
              ["\"...obtain and record all pertinent patient demographics and financial information...\"", "Accurate registration and EHR navigation"],
              ["\"Validates patient identity using key identifiers...\"", "Compliance and security"],
              ["\"Demonstrates effective interview skills necessary for financial screening...\"", "Professional communication and language"],
              ["\"Understands registration and insurance terminology...\"", "Domain knowledge: co-pay, deductible, real-time eligibility (RTE)"],
            ],
          },
          {
            type: "table",
            caption: "The full scorecard: all nine duties of a Healthcare Revenue Cycle Specialist, in plain words",
            columns: ["Duty in the posting", "What it means", "Where you practiced it"],
            rows: [
              [
                "1. Register patients accurately, completely, and thoroughly",
                "Confirm identity with two identifiers and check every field before you save",
                "EHR course front desk labs; simulator check-in",
              ],
              [
                "2. Collect and verify all necessary financial information",
                "Read insurance cards, check eligibility and authorization, put primary and secondary plans in the right order",
                "Coverage verification in the simulator; Payers, Eligibility & Authorization module",
              ],
              [
                "3. Collect patient payments due at the time of service",
                "Explain and collect copays, coinsurance, and deductibles, and give a receipt",
                "Revenue cycle and claims modules",
              ],
              [
                "4. Use the right forms and obtain all required signatures",
                "Consent forms, the Assignment of Benefits, and patient rights paperwork",
                "Registration labs",
              ],
              [
                "5. Provide effective and sensitive customer service",
                "Find out what the patient needs, and know when to ask a supervisor for help",
                "Any customer-facing job you have held",
              ],
              [
                "6. Communicate effectively, courteously, and empathically",
                "Handle phone calls and walk-ins calmly and politely, even when people are upset",
                "Any customer-facing job you have held",
              ],
              [
                "7. Use good judgment and adapt to changing workloads",
                "Handle interruptions, own your mistakes, and raise problems early",
                "Simulator shifts with tasks and messages arriving mid-shift",
              ],
              [
                "8. Complete tasks accurately according to policy",
                "Do more than one thing at a time without losing accuracy, and keep logs up to date",
                "Work or school where accuracy counted",
              ],
              [
                "9. Act ethically and follow policies, including HIPAA",
                "Protect patient privacy and follow written policy even when no one is watching",
                "Compliance & Ethics module",
              ],
            ],
          },
          {
            type: "paragraph",
            text: "The minimum qualifications are short: a high school diploma or equivalent, a professional certification in billing and coding, reading and speaking skills, basic arithmetic, basic computer skills, and good people skills. Notice the word certification. A posting that lists one is telling you that a certificate on your resume moves you to the top of the pile.",
          },
          {
            type: "callout",
            variant: "info",
            text: "The golden rule from the workshop applies to job searching too: if it isn't documented, it didn't happen. Write down the specific things you did in training and at work, with numbers where you can. You will need them for your resume, your cover letter, and every interview.",
          },
        ],
      },
      {
        heading: "Turn a duty into proof",
        blocks: [
          {
            type: "worked-example",
            title: "Matching duty 2 to your experience",
            task: "Show an employer you can \"collect and verify all necessary financial information.\"",
            steps: [
              {
                move: "Underline the action words: collect, verify, select financial classes, assign primary and secondary payers, verify eligibility and authorization.",
                why: "Employers scan resumes for the same words their posting uses. These are the words you want to repeat back.",
              },
              {
                move: "List where you did each one: the simulator coverage labs, the insurance card exercises, a previous job checking IDs or payments.",
                why: "Proof can come from training, a past job, or volunteering. A new graduate who names specific tasks is more believable than one who says \"I'm a fast learner.\"",
              },
              {
                move: "Write one sentence with an action, a number, and the posting's words: \"Verified insurance eligibility and recorded primary and secondary coverage for patients in a training EHR across 9 labs.\"",
                why: "Action plus number plus their words is the pattern for every resume bullet and every interview answer in this module.",
              },
            ],
            result: "One line you can put on your resume and say out loud in an interview.",
            takeaway: "Every duty in a posting is a question: can you show me you have done this? Answer it with something specific.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Translate the posting",
            prompt: "Drag the plain-words version to the phrase from the job description.",
            items: [
              { id: "j1", text: "Validates patient identity using key identifiers", match: "Confirm name and date of birth before opening the chart" },
              { id: "j2", text: "Assigns or verifies primary and secondary payers", match: "Put two insurance plans in the right billing order" },
              { id: "j3", text: "Defines self-pay, co-pay, co-insurance, and deductible", match: "Explain to a patient what they owe and why" },
              { id: "j4", text: "Knows when and how to escalate concerns", match: "Ask a supervisor for help at the right time" },
              { id: "j5", text: "Demonstrates ability to perform more than one activity at a time", match: "Stay accurate when the phone rings mid-task" },
              { id: "j6", text: "Observes policy to protect patients' privacy in compliance with HIPAA", match: "Share only the information a task requires" },
            ],
          },
        ],
      },
      {
        heading: "The dual insurance dilemma",
        blocks: [
          {
            type: "paragraph",
            text: "Many patients have two insurance plans. The most common reasons are a household with two employed adults on family coverage, and an employed person who also qualifies for Medicare. Handling this wrong leads to claim denials, so employers value candidates who can determine primary and secondary insurance accurately.",
          },
          {
            type: "table",
            caption: "Domain expertise: the payer matrix and the terminology decoder",
            columns: ["Term", "What it means"],
            rows: [
              ["Medicare", "Federal coverage rules"],
              ["Medicaid", "State-level coverage rules"],
              ["Commercial insurance", "Private market rules, set by each plan"],
              ["Real-time eligibility (RTE)", "An instant electronic check that coverage is active. Mastering it is an essential entry-level skill."],
              ["Co-pay", "A fixed amount paid at the time of service"],
              ["Deductible", "The amount paid out of pocket before insurance starts covering costs"],
              ["Co-insurance", "The percentage of costs the patient shares after the deductible"],
            ],
          },
          {
            type: "key-terms",
            terms: [
              { term: "Primary insurance", definition: "The plan billed first. It pays its share before any other plan." },
              { term: "Secondary insurance", definition: "The plan billed second, for what the primary plan left unpaid." },
              { term: "Coordination of benefits", definition: "The rules plans use to decide which pays first and how much each pays." },
              {
                term: "Birthday rule",
                definition: "For a child covered by both parents' plans, the parent whose birthday (month and day) comes earlier in the year has the primary plan. The year of birth does not matter.",
              },
            ],
          },
          {
            type: "worked-example",
            title: "The adjudication waterfall: Sam's asthma visit",
            task: "John (born 03/01/1990) and Mary (born 11/30/1989) both cover their son Sam. Both have met their deductibles. The pediatrician charges $300. The primary plan has a $20 copay and pays 70%; the secondary plan has a $15 copay and pays 80%. Work out who pays what.",
            steps: [
              {
                move: "Compare the birthdays by month and day only: March 1 comes before November 30.",
                why: "The birthday rule ignores the year, so it does not matter that Mary is older. John's plan is primary and Mary's is secondary.",
              },
              {
                move: "Collect the primary copay: $300 minus $20 leaves $280.",
                why: "The copay is due at the time of service, before either plan pays.",
              },
              {
                move: "The primary plan pays 70% of $280, which is $196. The patient's 30% share, $84, goes to the secondary plan.",
                why: "Whatever the primary plan leaves unpaid becomes the amount you bill to the secondary plan.",
              },
              {
                move: "The secondary plan pays 80% of $84, which is $67.20. No second copay is collected in this example.",
                why: "The family has already paid a copay at the visit.",
              },
              {
                move: "The family owes the remaining 20% of $84, which is $16.80.",
                why: "Added to the $20 copay, the family pays $36.80 of the $300 visit.",
              },
            ],
            result: "Primary plan $196.00, secondary plan $67.20, family $36.80 ($20 copay plus $16.80).",
            takeaway: "Order first, then follow the money: copay, primary share, what is left goes to the secondary plan, and the patient owes the rest.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "This is the classroom model from the workshop. Real plans coordinate benefits in different ways, and some secondary plans pay only up to their own allowed amount. On the job, always follow the payer's rules and your employer's policy.",
          },
          {
            type: "knowledge-check",
            question:
              "Ana's mother was born 07/15/1985 and her father was born 02/10/1992. Both parents cover Ana. Whose plan is primary for Ana?",
            options: [
              "Her mother's, because she is older",
              "Her father's, because February comes before July",
              "Whichever plan the parents choose",
              "Whichever plan has the lower copay",
            ],
            correctIndex: 1,
            explanation:
              "Under the birthday rule, compare only month and day. February 10 comes before July 15, so the father's plan is primary.",
            optionRationales: [
              "The year of birth is ignored, so being older does not matter.",
              "Correct. Month and day only: February 10 is earlier in the year than July 15.",
              "The order is set by the coordination rules, not by the family's preference.",
              "Copays do not decide the order. The birthday rule does.",
            ],
          },
          {
            type: "simulator",
            title: "Do the job the posting describes",
            path: "/ehr/assignments",
            role: "Front Desk / Registration",
            assignment: "Front Desk Shift: Afternoon Arrivals",
            steps: [
              "Open Assignments and start the Front Desk Shift if your instructor has assigned it.",
              "Work each arrival in order: confirm identity, verify insurance, then check in. That is duties 1 and 2 of the posting.",
              "One patient has a new insurance card. Add it as new coverage, and leave the old plan on file.",
              "Register the walk-in, book the provider's follow-up, and follow the no-show policy, while handling the tasks and messages that arrive mid-shift (duties 5 through 8).",
            ],
            done: "Read the debrief and find one duty from the posting that you can now describe with a real example.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Decode one of the postings you saved in the last lesson.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Write each duty in the posting as one plain sentence: what would you actually be doing?",
          "Next to each duty, write your proof: a lab, a class, a past job, or volunteer work. Leave it blank if you have none yet.",
          "Circle the blanks. Those are the skills to build next, or the questions to prepare for in an interview.",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "resume-rebuild",
    title: "Resume Rebuild",
    description:
      "Rebuild your resume for revenue cycle jobs: one page, the posting's own words, and a Certifications section ready for your Microsoft Office Specialist exams.",
    duration: "30 min",
    videoUrl: "https://www.youtube.com/embed/CdvzrhWuUOA",
    objectives: [
      "Use the Career Growth Flywheel to keep adding to your resume",
      "Track your progress on a professional dashboard: certifications, software skills, associations, and hours",
      "Lay out a one-page, text-focused resume in the order employers read it",
      "Add a Certifications section that is honest about exams still in progress",
      "Rewrite duties as accomplishments using the posting's words",
    ],
    slides: [
      {
        src: `${SLIDES}/playbook-career-flywheel.jpg`,
        alt: "The Career Growth Flywheel: strategic volunteering, expanding your skill inventory, leveraging references, and engineering the resume, each feeding the next",
      },
      {
        src: `${SLIDES}/operator-progress-dashboard.jpg`,
        alt: "Your Professional Progress Dashboard: certification progress for NHA, AAPC, and AHIMA, Microsoft Word, Excel, and PowerPoint through the SUNY ATTAIN labs, AAHAM and HFMA membership, and documented hours in insurance verification, patient registration, and claim scrubbing",
      },
    ],
    sections: [
      {
        heading: "The Career Growth Flywheel",
        blocks: [
          {
            type: "paragraph",
            text: "A resume is not something you write once. It is the last step of a cycle that keeps turning: each turn gives you more to put on the page.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Strategic volunteering: target organizations with name recognition, take part in how they are run, and choose tasks that use your strengths.",
              "Expanding your skill inventory: use that work to build problem-solving skills, and stay ready for new EHR systems.",
              "Leveraging references: turn those relationships into references with both healthcare and business knowledge.",
              "Engineering the resume: distill everything into a one-page, text-focused document, with messages that work for HR, supervisors, and peers.",
            ],
          },
          {
            type: "table",
            caption: "Your professional progress dashboard",
            columns: ["Track", "What to add"],
            rows: [
              ["Certifications", "Work toward industry certifications: NHA, AAPC, or AHIMA, as your path requires"],
              ["Software skills", "Microsoft Word, Excel, and PowerPoint certifications through the SUNY ATTAIN labs"],
              ["Associations", "Join AAHAM and HFMA to increase your professional visibility"],
              ["Hours", "Document the time you spend on insurance verification, patient registration, and claim scrubbing in any internship, volunteer role, or job"],
            ],
          },
        ],
      },
      {
        heading: "Who reads your resume",
        blocks: [
          {
            type: "scenario",
            role: "You are applying for a Patient Access Representative job.",
            text: "Your resume lists every job you have had, in two pages, with a photo and a skills chart. It says \"responsible for customer service\" and \"seeking a position where I can grow.\" It does not mention insurance, registration, or your EHR training once.",
            task: "Cut it to one page that a busy hiring manager can match to the posting in under a minute.",
          },
          {
            type: "list",
            items: [
              "Keep the resume to one page, and the cover letter to one page.",
              "Avoid heavy graphics. Skill bars, photos, and text boxes are hard to read and hard for hiring software to scan.",
              "State your qualifications clearly, near the top.",
              "Ask a trusted person to review and edit it before you send it.",
              "Know your audience: HR screens it first, then the supervisor, and sometimes the people you would work beside.",
              "Make sure it reflects the real job in the posting, and change it for each job you apply to.",
            ],
          },
        ],
      },
      {
        heading: "The layout",
        blocks: [
          {
            type: "table",
            caption: "A one-page revenue cycle resume, top to bottom",
            columns: ["Section", "What goes in it"],
            rows: [
              ["Header", "Name, phone, a professional email address, your city or borough, and your LinkedIn URL"],
              ["Summary", "Two or three lines: who you are, your training, and the job you want"],
              ["Certifications", "Earned certifications with the issuer and date, and exams in progress with an expected date"],
              ["Skills", "Skills the posting asks for: insurance verification, ICD-10-CM and CPT, EHR, Excel, languages"],
              ["Experience", "Jobs, internships, and volunteer work, most recent first, with accomplishment bullets"],
              ["Education", "BEOC and your program, plus any other schools"],
            ],
          },
          {
            type: "paragraph",
            text: "As a new graduate, your certifications and training are your strongest selling points, so they go above your work history. Once you have revenue cycle work experience, Experience moves up.",
          },
          {
            type: "code",
            language: "text",
            code: "CERTIFICATIONS\nMicrosoft Office Specialist: Excel Associate (Microsoft 365 Apps), Certiport, [Month Year]\nMicrosoft Office Specialist: Word Associate (Microsoft 365 Apps), in progress, exam expected [Month Year]",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Never list a certification you have not earned. \"In progress, exam expected\" with a month is honest, and it tells the employer you are working toward it. Employers can check, and a false certification ends an application.",
          },
          {
            type: "tip",
            text: "Use the exam's full name. The Word exam is MO-110 and the Excel exam is MO-210. You practice for both in GMetrix and take them through Certiport at the ATTAIN Lab.",
          },
        ],
      },
      {
        heading: "Write accomplishments, not duties",
        blocks: [
          {
            type: "worked-example",
            title: "Rewriting three weak bullets",
            task: "Turn duty statements into accomplishments a revenue cycle manager will notice.",
            steps: [
              {
                move: "\"Responsible for cash register\" becomes \"Processed cash and card payments with receipts and balanced the drawer at the end of each shift.\"",
                why: "Duty 3 of the Revenue Cycle Specialist posting is collecting payments with receipts and records. Your retail job already proves it, once you say it in their words.",
              },
              {
                move: "\"Did EHR labs\" becomes \"Verified coverage, captured charges with diagnosis pointers, submitted claims, and posted payments in a training EHR.\"",
                why: "Training counts as experience when you name the tasks. A list of real revenue cycle steps shows you can start working quickly.",
              },
              {
                move: "\"Good with people\" becomes \"Answered 60+ calls a day and resolved customer billing questions without escalation.\"",
                why: "A number turns a claim into proof. Use real numbers from your own work, and an honest estimate (\"about 60\") is fine.",
              },
            ],
            result: "Bullets that begin with an action verb, use the posting's words, and include a number where one is true.",
            takeaway: "Before you send a resume, put the posting next to it and check that its top five skills appear in your words.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Keep it or cut it?",
            prompt: "Sort each item: does it belong on a US revenue cycle resume?",
            buckets: [
              { id: "keep", label: "Keep it" },
              { id: "cut", label: "Leave it off" },
            ],
            items: [
              { id: "r1", text: "An Excel certification in progress, with the expected month", bucket: "keep" },
              { id: "r2", text: "Bilingual: English and Spanish", bucket: "keep" },
              { id: "r3", text: "Insurance verification and ICD-10-CM in your skills", bucket: "keep" },
              { id: "r4", text: "Your LinkedIn profile URL", bucket: "keep" },
              { id: "r5", text: "A photo of yourself", bucket: "cut" },
              { id: "r6", text: "Your date of birth", bucket: "cut" },
              { id: "r7", text: "An email address like partyqueen99@...", bucket: "cut" },
              { id: "r8", text: "Skill bars and charts", bucket: "cut" },
              { id: "r9", text: "\"Seeking any position that pays well\"", bucket: "cut" },
            ],
            explanation:
              "US employers do not expect a photo or a date of birth, and both can invite bias. Graphics are hard for hiring software to read. Languages, certifications, and the posting's skills are exactly what a revenue cycle manager is looking for.",
          },
          {
            type: "knowledge-check",
            question:
              "You plan to take the Word exam next month but have not passed it yet. How should it appear on your resume?",
            options: [
              "Leave it off until you pass",
              "List it as earned, since you will pass soon",
              "List it as in progress, with the month you expect to take the exam",
              "Mention it only in your cover letter",
            ],
            correctIndex: 2,
            explanation:
              "\"In progress, exam expected\" with a month is honest and shows you are working toward the credential.",
            optionRationales: [
              "Leaving it off hides real effort an employer would value.",
              "Listing an unearned certification as earned is false, and employers can check.",
              "Correct. It is honest, specific, and shows initiative.",
              "It belongs in your Certifications section, where hiring managers look for it.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Rebuild your resume against one real posting.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Fit your resume on one page using the layout in this lesson, with Certifications above Experience.",
          "Add your Microsoft Office Specialist exams: earned ones with the date, the others as in progress with an expected month.",
          "Rewrite at least three bullets as accomplishments using the posting's words, with a number where one is true.",
          "Ask one trusted person to review it, and fix what they find.",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "cover-letter",
    title: "Cover Letter for a Real Posting",
    description:
      "Write a one-page cover letter that answers the posting directly: why this job, the two duties you can prove, and a clear request for an interview.",
    duration: "20 min",
    videoUrl: "https://www.youtube.com/embed/y4aoPMgJdis",
    objectives: [
      "Put the parts of a cover letter in the right order",
      "Match two duties from the posting to proof from your experience",
      "Tailor each letter to one employer",
      "Close with a clear request for an interview",
    ],
    sections: [
      {
        heading: "What a cover letter is for",
        blocks: [
          {
            type: "scenario",
            role: "You are applying for a Medical Biller job at a community health center.",
            text: "You have one cover letter that you send with every application. It says you are \"hardworking and a team player\" and could be about any job at any company. The health center gets 80 applications for this job.",
            task: "Write a letter that could only have been written for this posting.",
          },
          {
            type: "paragraph",
            text: "Your resume lists what you have done. Your cover letter connects it to this job. A hiring manager should finish it knowing which job you want, two things from the posting you can already do, and that you want an interview. Keep it to one page.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Build the letter",
            prompt: "Put the parts of a cover letter in order, from top to bottom.",
            items: [
              { id: "c1", text: "Greeting: Dear [Name], or Dear Hiring Manager" },
              { id: "c2", text: "Opening: the job title, where you found it, and one line on why you want it" },
              { id: "c3", text: "Proof: two duties from the posting, each with an example from your training or work" },
              { id: "c4", text: "Fit: why this employer, in one or two sentences" },
              { id: "c5", text: "Close: thank them, say you are available, and ask for an interview" },
              { id: "c6", text: "Sign-off: Sincerely, your name, phone, and email" },
            ],
            explanation:
              "The job title goes first so the reader knows where to file you. Proof comes before fit, because what you can do matters more to them than why you like them.",
          },
        ],
      },
      {
        heading: "Write it",
        blocks: [
          {
            type: "worked-example",
            title: "The proof paragraph for a Medical Biller posting",
            task: "The posting asks for claim submission, denial follow-up, and accuracy with patient accounts. Write the middle paragraph.",
            steps: [
              {
                move: "Pick the two duties you can prove best: claim submission and accuracy.",
                why: "Two strong examples beat a list of eight weak ones. Save the rest for the interview.",
              },
              {
                move: "Write one sentence per duty using the posting's words: \"In my Medical Billing training at BEOC, I captured charges, linked each to its diagnosis, cleared claim scrub edits, and submitted claims in a training EHR.\"",
                why: "Repeating their words shows you read the posting, and it helps your letter pass a keyword screen.",
              },
              {
                move: "Add a detail that shows accuracy: \"When a claim was denied because the patient's plan had ended, I found the correct coverage, corrected the claim, and resubmitted it.\"",
                why: "A short story about catching an error is the best proof of accuracy, and it previews an interview answer.",
              },
            ],
            result: "A three-sentence paragraph that answers the posting's main duties with specific proof.",
            takeaway: "If you could send the same letter to another employer by changing only the company name, it is not tailored yet.",
          },
          {
            type: "list",
            items: [
              "Use the hiring manager's name if the posting or LinkedIn gives it. Otherwise use \"Dear Hiring Manager.\"",
              "Mirror two or three key words from the posting, but write in your own voice.",
              "Save the letter as a PDF named like FirstName-LastName-Cover-Letter.pdf.",
              "Read it out loud before you send it. Mistakes you skip when reading silently are easy to hear.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Which opening sentence is strongest?",
            options: [
              "I am writing to apply for any open position at your organization.",
              "I am a hardworking team player who loves helping people.",
              "I am applying for the Patient Access Representative position posted on your careers page, because I want to use my insurance verification training at a health center that serves my community.",
              "Please see my attached resume.",
            ],
            correctIndex: 2,
            explanation:
              "It names the exact job, where it was posted, a real skill, and a reason that fits this employer.",
            optionRationales: [
              "\"Any open position\" tells the employer you have not chosen their job.",
              "These are claims anyone can make. They give the reader nothing to check.",
              "Correct. Specific job, specific source, specific skill, specific reason.",
              "This adds nothing the resume does not already say.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write a cover letter for the posting you used for your resume.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Follow the six-part order from this lesson and keep it to one page.",
          "Prove two duties from the posting with specific examples.",
          "Check it: could this letter be sent to a different employer without changes? If so, add one more specific detail about this employer.",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "linkedin-profile",
    title: "LinkedIn Profile Workshop",
    description:
      "Build a LinkedIn profile that recruiters can find: photo, headline, About section, education, at least ten skills, and your first five connections.",
    duration: "25 min",
    videoUrl: "https://www.youtube.com/embed/1RVPUW5F_tY",
    objectives: [
      "Write a headline that names the job you want",
      "Write an About section with your training, strengths, and goals",
      "Add your education and at least ten relevant skills",
      "Make your first five professional connections",
    ],
    sections: [
      {
        heading: "Why LinkedIn matters",
        blocks: [
          {
            type: "scenario",
            role: "A revenue cycle manager is about to call you for an interview.",
            text: "Before she calls, she searches your name on LinkedIn. She finds a profile with no photo, no headline, and no skills. The next candidate on her list has a complete profile that says \"Aspiring Medical Billing Specialist\" and lists insurance verification, EHR, and Excel.",
            task: "Make your profile the one that gets the call.",
          },
          {
            type: "paragraph",
            text: "Phase 1 of the BEOC Employment Success Blueprint is preparation and branding: build a recruiter-ready brand. Recruiters search LinkedIn profiles before they contact candidates, so a complete profile with a professional photo and summary shows your skills, education, and certifications before you ever speak.",
          },
        ],
      },
      {
        heading: "The six parts of your profile",
        blocks: [
          {
            type: "table",
            caption: "What to complete",
            columns: ["Part", "What to do"],
            rows: [
              ["Profile photo", "A clear, professional photo of your face. No group photos, filters, or sunglasses."],
              ["Headline", "The job you want and your strongest skills, separated by bars"],
              ["About", "Your education, career interests, strengths and skills, and employment goals, in a short paragraph"],
              ["Education", "Brooklyn Educational Opportunity Center (BEOC), plus any other schools, colleges, or certifications"],
              ["Skills", "At least 10 skills that appear in the postings you want"],
              ["Connections", "At least 5: classmates, instructors, former coworkers, and healthcare professionals"],
            ],
          },
          {
            type: "code",
            language: "text",
            code: "Aspiring Medical Billing Specialist | Healthcare Administration Student | Revenue Cycle Management | Customer Service Professional",
          },
          {
            type: "paragraph",
            text: "Skills to choose from: Medical Billing, Medical Terminology, Electronic Health Records (EHR), Data Entry, Microsoft Word, Microsoft Excel, Microsoft Outlook, Customer Service, Communication, Organization, Insurance Verification, and Problem Solving. Add any language you speak.",
          },
          {
            type: "tip",
            text: "When you pass a Microsoft Office Specialist exam, add it under Licenses & certifications with the issuing organization and the date. It shows up when recruiters search for certified candidates.",
          },
          {
            type: "callout",
            variant: "info",
            text: "LinkedIn's Open to Work setting lets recruiters know you are looking. You can show it to everyone or to recruiters only.",
          },
        ],
      },
      {
        heading: "Write your About section and start your network",
        blocks: [
          {
            type: "worked-example",
            title: "Drafting the About section",
            task: "Write four or five sentences a recruiter can read in fifteen seconds. This example is for a fictional student; write yours from your real experience.",
            steps: [
              {
                move: "Open with the job you want: \"I am training to work in medical billing and revenue cycle support.\"",
                why: "Recruiters search by role. Say it first.",
              },
              {
                move: "Name your training: \"I am completing the Medical Billing and Coding program at the Brooklyn Educational Opportunity Center.\"",
                why: "Where you trained, in full, so it can be searched.",
              },
              {
                move: "List your strongest skills: \"I verify insurance eligibility, code with ICD-10-CM and CPT, and post payments in an EHR.\"",
                why: "Use the same words employers use in job postings.",
              },
              {
                move: "Add something about you: \"Before this, I spent four years in retail customer service, so I am comfortable with patients and phones.\"",
                why: "Earlier work shows reliability and people skills.",
              },
              {
                move: "Close with your goal: \"I am looking for an entry-level billing or front office role in the New York area.\"",
                why: "Tell recruiters what to contact you about.",
              },
            ],
            result: "A short About section with your target role, training, skills and goal.",
            takeaway: "Write it like a summary at the top of your resume, in the first person.",
          },
          {
            type: "list",
            items: [
              "Customize your profile URL (for example, linkedin.com/in/firstname-lastname-billing) and add it to your resume and email signature.",
              "Your first connections: classmates, instructors, former coworkers and supervisors, and people you meet at career events. Add a short note when you send a request.",
              "Follow a few employers you would like to work for, and read their job posts to learn the skills they ask for.",
              "Never post anything about patients, even without names, or screenshots of any system that holds patient information.",
            ],
          },
        ],
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Strong headline or weak headline?",
            prompt: "Sort each headline.",
            buckets: [
              { id: "strong", label: "Strong" },
              { id: "weak", label: "Weak" },
            ],
            items: [
              { id: "h1", text: "Medical Billing Graduate | Insurance Verification | EHR | Bilingual English and Spanish", bucket: "strong" },
              { id: "h2", text: "Patient Access Representative in Training | Registration and Eligibility | Microsoft Excel", bucket: "strong" },
              { id: "h3", text: "Aspiring Revenue Cycle Specialist | ICD-10-CM and CPT | Customer Service", bucket: "strong" },
              { id: "h4", text: "Student", bucket: "weak" },
              { id: "h5", text: "Looking for a job", bucket: "weak" },
              { id: "h6", text: "Hard worker who loves people", bucket: "weak" },
            ],
            explanation:
              "A strong headline names the job you want and the skills recruiters search for. \"Student\" and \"Looking for a job\" tell a recruiter nothing they can search on.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Build your profile in order",
            prompt: "Put these steps in the order that gets your profile ready fastest.",
            items: [
              { id: "l1", text: "Add a professional photo" },
              { id: "l2", text: "Write your headline" },
              { id: "l3", text: "Write your About section" },
              { id: "l4", text: "Add BEOC and your other education" },
              { id: "l5", text: "Add at least 10 skills" },
              { id: "l6", text: "Connect with at least 5 people" },
              { id: "l7", text: "Copy your profile URL onto your resume" },
            ],
            explanation:
              "Finish the profile before you start connecting. People look at your profile when you send a request, so it should be complete first.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Finish your profile and start your network today.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Complete all six parts in this lesson.",
          "Connect with at least five professionals or classmates.",
          "Copy your LinkedIn profile URL and add it to your resume header. If your instructor collects it in Brightspace, submit it there.",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "aged-trial-balance-in-excel",
    title: "Excel at Work: The Aged Trial Balance",
    description:
      "Export an A/R aging report from the BEOC EHR Simulator and work it in Excel the way a revenue cycle team does: sort, filter, summarize, and chart who owes what and for how long.",
    duration: "40 min",
    videoUrl: "https://www.youtube.com/embed/DUsmXx4Zj-s",
    objectives: [
      "Explain what an Aged Trial Balance shows and why it guides the team's work",
      "Read an ATB row: charges, payments, allowance, balance, and account age",
      "Export the simulator's A/R aging report to a CSV file",
      "Sort and filter the accounts in Excel",
      "Summarize the balance by payer and aging bucket, and chart it",
    ],
    slides: [
      {
        src: `${SLIDES}/playbook-atb.jpg`,
        alt: "Measuring Effectiveness, Demystifying the ATB: an Aged Trial Balance spreadsheet with the billed amount (charges), the recovery (payments and allowance), and the critical gap (balance equals charges minus payments minus allowance)",
      },
      {
        src: `${SLIDES}/playbook-atb-prioritization.jpg`,
        alt: "Prioritization, Navigating the ATB Ecosystem: payer rules, account age as the urgency metric, and the billing rep column as the measure of individual accountability",
      },
    ],
    sections: [
      {
        heading: "The most important report in the business office",
        blocks: [
          {
            type: "scenario",
            role: "You work in the billing office at Northstar Primary Care, the clinic in the EHR Simulator.",
            text: "Your supervisor asks: \"How much are we owed, who owes it, and how much of it is more than 90 days old?\" She wants the answer in a spreadsheet before the end of the day.",
            task: "Export the aging report, organize it in Excel, and answer all three questions.",
          },
          {
            type: "paragraph",
            text: "An Aged Trial Balance, or ATB, lists every account that still has money owed. It shows how much the organization is owed (the receivable), how many days each account has been open, and how the balance is spread across aging categories, payers, providers, and facilities. Managers use it to decide which collection work to do first.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Accounts receivable (A/R)", definition: "Money owed to the organization for care it has already provided." },
              { term: "Days outstanding", definition: "How many days an account has been open since it was billed." },
              { term: "Aging bucket", definition: "A group of accounts by age: 0-30, 31-60, 61-90, 91-120, and over 120 days." },
              { term: "Financial class", definition: "The type of payer: commercial, Medicare Advantage, Medicaid managed care, or self-pay." },
              { term: "Responsibility", definition: "Who owes the balance now: the insurance plan or the patient." },
            ],
          },
          {
            type: "table",
            caption: "Demystifying the ATB: reading one row",
            columns: ["Column", "What it tells you"],
            rows: [
              ["Charges", "The billed amount: the total charged for the encounter"],
              ["Payments", "The revenue recovered so far, from the payer and the patient"],
              ["Allowance (adjustments)", "The contractual write-off: the part of the charge the payer contract says you cannot collect"],
              ["Balance", "The critical gap: Balance = Charges - Payments - Allowance. This number drives the work of every Revenue Cycle Specialist."],
              ["Account Age", "The urgency metric. Older accounts carry a higher risk of timely filing write-offs and need attention first."],
              ["Payer", "Payer rules differ (Medicaid versus a commercial plan, for example), and knowing them is critical for resolving denials"],
              ["Billing Rep", "Accountability: the person who owns each account. This is where your performance shows."],
            ],
          },
          {
            type: "knowledge-check",
            question:
              "An account shows Charges $1,200.00, Payments $640.00, and Allowance $380.00. What is the Balance?",
            options: ["$560.00", "$180.00", "$820.00", "$1,200.00"],
            correctIndex: 1,
            explanation: "Balance = Charges - Payments - Allowance: $1,200.00 - $640.00 - $380.00 = $180.00.",
            optionRationales: [
              "That subtracts only the payments. The contractual allowance comes off too.",
              "Correct. $1,200.00 - $640.00 - $380.00 = $180.00.",
              "That subtracts only the allowance. The payments come off too.",
              "That is the original charge, before anything was paid or adjusted.",
            ],
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Line up the buckets",
            prompt: "Put the aging buckets in order, from newest to oldest.",
            items: [
              { id: "b1", text: "0-30 days" },
              { id: "b2", text: "31-60 days" },
              { id: "b3", text: "61-90 days" },
              { id: "b4", text: "91-120 days" },
              { id: "b5", text: "Over 120 days" },
            ],
            explanation:
              "The older the bucket, the harder the money is to collect. Filing and appeal deadlines are getting closer for everything past 90 days.",
          },
        ],
      },
      {
        heading: "Export the report",
        blocks: [
          {
            type: "simulator",
            title: "Pull the A/R Aging Report",
            path: "/ehr/billing/aging",
            role: "Billing / Coding",
            steps: [
              "Sign in and switch to Billing / Coding in the top bar.",
              "Open Billing, then select A/R Aging Report. Look at the summary grid: total A/R by payer and aging bucket.",
              "Select Export CSV. The file is named like northstar-ar-aging-YYYY-MM-DD.csv.",
              "Open the file in Excel, then save it as an Excel workbook (.xlsx) so your formatting and summaries are kept.",
            ],
            done: "The workbook is open in Excel with one row per account and 19 columns, from Account Number to Denial Code.",
          },
          {
            type: "callout",
            variant: "info",
            text: "The simulator's export splits Payments into Insurance Paid and Patient Paid, and calls the allowance Adjustments, so Balance = Total Charges - Insurance Paid - Patient Paid - Adjustments. Days Outstanding is the account age. Its other columns include Payer, Financial Class, Aging Bucket, Responsibility, Status, and Denial Code. Every patient and account in it is invented for training.",
          },
        ],
      },
      {
        heading: "Work it in Excel",
        blocks: [
          {
            type: "worked-example",
            title: "From a raw export to an answer for your supervisor",
            task: "Answer: how much are we owed, who owes it, and how much is over 90 days old?",
            steps: [
              {
                move: "Click any cell in the data and select Home, then Format as Table.",
                why: "A table adds filter buttons to every column and keeps totals correct when you sort.",
              },
              {
                move: "Sort Days Outstanding from largest to smallest.",
                why: "The oldest accounts rise to the top. Those are closest to their filing and appeal deadlines.",
              },
              {
                move: "Add a custom sort: Aging Bucket, then Balance from largest to smallest.",
                why: "Inside each bucket, the biggest balances come first, so you can see where the most money is waiting.",
              },
              {
                move: "Filter Responsibility to Insurance and Status to Denied.",
                why: "These are claims a payer refused. They need correcting or appealing, and they will not move on their own.",
              },
              {
                move: "Clear the filters. Insert a PivotTable with Payer in Rows, Aging Bucket in Columns, and Sum of Balance in Values.",
                why: "This rebuilds the report's summary grid. If your grand total matches the total A/R on the report page, your data is complete.",
              },
              {
                move: "Insert a clustered column chart of the balance by aging bucket.",
                why: "A chart shows your supervisor in one look whether money is piling up in the old buckets.",
              },
            ],
            result: "A workbook that shows the total owed, the balance by payer, and how much sits past 90 days.",
            takeaway: "Sort to find the oldest, filter to find the problems, summarize to see the pattern.",
          },
          {
            type: "callout",
            variant: "version",
            text: "Sorting, filtering, Format as Table, and charts are all skills on the Excel Associate (MO-210) exam, so this is exam practice too. PivotTables go beyond the Associate exam, but revenue cycle teams use them every day.",
          },
          {
            type: "knowledge-check",
            question: "An account has been open for 95 days. Which aging bucket is it in?",
            options: ["61-90 days", "91-120 days", "Over 120 days", "0-30 days"],
            correctIndex: 1,
            explanation: "95 days falls between 91 and 120, so the account is in the 91-120 day bucket.",
            optionRationales: [
              "61-90 days stops at day 90. This account is 5 days past it.",
              "Correct. 91 to 120 days includes day 95.",
              "Over 120 days starts at day 121.",
              "0-30 days is for new accounts only.",
            ],
          },
          {
            type: "knowledge-check",
            question:
              "A patient calls about a $25.00 statement. On the aging report, his account shows the plan paid its share, a contractual adjustment, and a $25.00 patient balance. What is the $25.00?",
            options: [
              "A billing error you should write off",
              "His office visit copay, which the plan does not pay",
              "A late fee",
              "A denied claim",
            ],
            correctIndex: 1,
            explanation:
              "The plan paid, the contract adjusted the rest, and the copay stayed with the patient. Explain it plainly and politely.",
            optionRationales: [
              "Nothing is wrong with the account. Writing off a copay the plan requires you to collect breaks the payer contract.",
              "Correct. The copay is the patient's share under the plan.",
              "Nothing on the account shows a fee.",
              "A denied claim would show a Denied status and a denial code.",
            ],
          },
          {
            type: "simulator",
            title: "Use the report on a shift",
            path: "/ehr/assignments",
            role: "Billing / Coding",
            assignment: "Billing Shift: Work the Queue",
            steps: [
              "Start the Billing Shift if your instructor has assigned it.",
              "Bill yesterday's visits from their superbills and post the payments.",
              "When a patient calls about a statement, look up his account on the A/R Aging Report before you answer.",
              "Export the aging report for the business office before the shift ends.",
            ],
            done: "The debrief shows the aging report was opened before you answered the patient, and exported before you left.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Answer your supervisor's three questions from your own export.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Add a column that calculates Total Charges - Insurance Paid - Patient Paid - Adjustments, and check that it matches Balance on every row.",
          "What is the total A/R? Check that your PivotTable total matches the report page.",
          "Which payer has the largest balance, and which has the largest balance over 90 days?",
          "What percent of the total balance is over 90 days old? (Add the 91-120 and over 120 balances, divide by the total, and format as a percent.)",
          "List the five denied insurance accounts with the largest balances. Which would you work first, and why?",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "the-interview-process",
    title: "The Interview Process",
    description:
      "What happens from the first phone screen to the thank-you email: how to prepare, how to answer, what to ask, and how to follow up.",
    duration: "30 min",
    videoUrl: "https://www.youtube.com/embed/t50NsMAgEHM",
    objectives: [
      "Walk the Interview Journey Map: pre-deployment, engagement, and post-operation",
      "Describe the usual stages of a healthcare hiring process",
      "Answer behavior questions with the STAR method",
      "Ask strong questions and follow up after the interview",
    ],
    slides: [
      {
        src: `${SLIDES}/playbook-interview-journey.jpg`,
        alt: "The Interview Journey Map: Stage 1 Pre-Deployment (master the tech for Zoom, dress for success), Stage 2 Engagement (understand the audience, formal language, no slang), Stage 3 Post-Operation (immediate follow-up, express gratitude)",
      },
      {
        src: `${SLIDES}/blueprint-interview-timeline.jpg`,
        alt: "The Interview Process Timeline: Phase 1 Preparation before, Phase 2 Execution during, Phase 3 Continuity after",
      },
    ],
    sections: [
      {
        heading: "Your best chance to make an impression",
        blocks: [
          {
            type: "scenario",
            role: "You have a Zoom interview for a Patient Access Representative job tomorrow at 10:00 AM.",
            text: "You have the job description, but you are not sure who will interview you, what they will ask, or what to wear for a video call. You also do not know what to do after it ends.",
            task: "Prepare so that nothing about tomorrow surprises you.",
          },
          {
            type: "callout",
            variant: "info",
            text: "The interview is your best opportunity to make a great impression. Treat every stage as a test of your professional precision.",
          },
          {
            type: "table",
            caption: "The Interview Journey Map",
            columns: ["Stage", "When", "What to do"],
            rows: [
              [
                "1. Pre-Deployment",
                "Before",
                "Master the tech so a first-stage Zoom interview runs smoothly. Dress for success: appearance makes the critical first impression. Study the job description and the logistics (time, place, schedule).",
              ],
              [
                "2. Engagement",
                "During",
                "Understand your audience: who is interviewing you and what they expect. Shape your answers for HR differently than for the direct supervisor. Use formal, precise, professional language. No slang.",
              ],
              [
                "3. Post-Operation",
                "After",
                "Follow up right away, show you are still interested in the organization, and express your gratitude.",
              ],
            ],
          },
          {
            type: "table",
            caption: "A typical healthcare hiring process",
            columns: ["Stage", "What happens", "How to prepare"],
            rows: [
              ["Phone or Zoom screen", "HR checks your interest, availability, and basic fit", "Know your schedule and the pay range you need"],
              ["Interview", "The supervisor asks about your skills and how you handle situations", "Prepare STAR stories for the posting's main duties"],
              ["Skills check", "Some employers test data entry, insurance terms, or a short task", "Practice in the simulator and review key terms"],
              ["Background check and offer", "References and records are checked; hospitals are especially thorough", "Have your references ready (see the last lesson)"],
            ],
          },
          {
            type: "tip",
            text: "For a Zoom interview: test your camera, microphone, and link the day before; sit facing a light; use a quiet room with a plain background; and log in five minutes early.",
          },
        ],
      },
      {
        heading: "Answering questions",
        blocks: [
          {
            type: "paragraph",
            text: "Behavior questions start with \"Tell me about a time when...\" The employer wants a real example. Answer with STAR: the Situation, your Task, the Action you took, and the Result.",
          },
          {
            type: "worked-example",
            title: "A STAR answer for an upset patient",
            task: "Answer: \"Tell me about a time you dealt with an upset customer.\"",
            steps: [
              {
                move: "Situation: \"At my retail job, a customer was angry that she had been charged twice.\"",
                why: "One sentence of context is enough. Do not spend half your answer on the setup.",
              },
              {
                move: "Task: \"I needed to fix the charge without making her wait longer.\"",
                why: "The task shows you understood what mattered: accuracy and the customer's time.",
              },
              {
                move: "Action: \"I listened without interrupting, apologized, checked the receipt, and found the double scan. I processed the refund and showed her the corrected receipt.\"",
                why: "This is the part employers listen for. It maps to duties 5 and 6 of the Revenue Cycle Specialist posting: customer service and communication.",
              },
              {
                move: "Result: \"She thanked me, and my manager asked me to show new cashiers how I handled it.\"",
                why: "End with a result someone else noticed. It makes the story believable.",
              },
            ],
            result: "A one-minute answer that proves the skill the employer asked about.",
            takeaway: "Prepare one STAR story for each of the posting's top three duties before every interview.",
          },
          {
            type: "table",
            caption: "Questions to ask the employer",
            columns: ["Question", "Why it helps"],
            rows: [
              ["What does a typical day look like in this role?", "Shows you are picturing yourself doing the job"],
              ["What training do you offer new staff?", "Shows you want to learn, and tells you how you will be supported"],
              ["How do you expect this job to change in the next six months to a year? Is a new EHR system coming?", "Shows you think ahead, and EHR changes affect every revenue cycle role"],
              ["What are the next steps in your hiring process?", "Tells you when to follow up"],
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Do or don't?",
            prompt: "Sort each interview behavior.",
            buckets: [
              { id: "do", label: "Do" },
              { id: "dont", label: "Don't" },
            ],
            items: [
              { id: "i1", text: "Bring or have open a copy of the job description", bucket: "do" },
              { id: "i2", text: "Answer \"Tell me about a time...\" with a STAR story", bucket: "do" },
              { id: "i3", text: "Ask about training and next steps", bucket: "do" },
              { id: "i4", text: "Send a thank-you email within 24 hours", bucket: "do" },
              { id: "i5", text: "Use slang to seem relaxed", bucket: "dont" },
              { id: "i6", text: "Join the Zoom call from a noisy, dark room", bucket: "dont" },
              { id: "i7", text: "Say something negative about a past employer", bucket: "dont" },
              { id: "i8", text: "Say \"No\" when they ask if you have questions", bucket: "dont" },
            ],
          },
        ],
      },
      {
        heading: "After the interview",
        blocks: [
          {
            type: "paragraph",
            text: "Send a short thank-you email within 24 hours. Thank the interviewer by name, mention one thing you discussed, and repeat that you want the job. If they gave you a date for their decision and it passes, one polite follow-up email is appropriate.",
          },
          {
            type: "code",
            language: "text",
            code: "Subject: Thank you for today's interview\n\nDear Ms. Rivera,\n\nThank you for meeting with me today about the Patient Access Representative position. I enjoyed learning how your team verifies coverage before every visit, and I am excited about the chance to bring my insurance verification training to your front desk.\n\nPlease let me know if you need anything else from me.\n\nSincerely,\n[Your name]\n[Phone]",
          },
          {
            type: "knowledge-check",
            question: "The interviewer asks, \"Do you have any questions for me?\" What is the best response?",
            options: [
              "\"No, I think you covered everything.\"",
              "\"How much vacation do I get?\"",
              "\"What training do you offer new staff, and what are the next steps in your process?\"",
              "\"When can I start?\"",
            ],
            correctIndex: 2,
            explanation: "It shows you want to learn and gives you the information you need to follow up.",
            optionRationales: [
              "Having no questions can sound like you are not very interested.",
              "Benefits matter, but ask about them after an offer or with HR, not as your first question.",
              "Correct. It shows interest in doing the job well and sets up your follow-up.",
              "It assumes the offer. Ask about next steps instead.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Prepare for an interview for one of your saved postings.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Write a STAR story for each of the posting's top three duties.",
          "Write three questions to ask the employer.",
          "Draft your thank-you email, ready to personalize after the interview.",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "mock-interviews",
    title: "Mock Interviews",
    description:
      "Practice the questions revenue cycle employers ask most, choose the strongest answers, and demonstrate a real task in the EHR Simulator the way a skills check would ask you to.",
    duration: "30 min",
    videoUrl: "https://www.youtube.com/embed/6tzsDz0-w40",
    objectives: [
      "Recognize what each common interview question is really testing",
      "Choose and build strong answers to revenue cycle questions",
      "Explain insurance terms clearly, as you would to a patient",
      "Demonstrate a billing task in the EHR Simulator",
    ],
    slides: [
      {
        src: `${SLIDES}/playbook-synthesis.jpg`,
        alt: "Synthesis, the Bridge to the Mission: the job campaign skills (networking outside your comfort zone, precise resume formatting, interview communication) are the same skills as day one on the job (adapting to new EHR software, zero-defect patient registration, conducting sensitive financial screenings)",
      },
    ],
    sections: [
      {
        heading: "The bridge to the mission",
        blocks: [
          {
            type: "paragraph",
            text: "The skills that win the interview are the exact same skills required to manage the revenue cycle. That is why practicing for the interview is also practicing for the job.",
          },
          {
            type: "table",
            caption: "From the job campaign to day one",
            columns: ["The job campaign", "Day one on the job"],
            rows: [
              ["Networking outside your comfort zone", "Adapting to new EHR software"],
              ["Precise resume formatting", "Zero-defect patient registration"],
              ["Interview communication strategies", "Conducting sensitive financial screenings"],
            ],
          },
          {
            type: "callout",
            variant: "success",
            text: "Strategic communication becomes patient screening. Meticulous preparation becomes data accuracy.",
          },
        ],
      },
      {
        heading: "What they are really asking",
        blocks: [
          {
            type: "scenario",
            role: "You are in the interview chair.",
            text: "The supervisor has the Revenue Cycle Specialist job description in front of her. Every question she asks is checking one of its duties. If you know which duty a question is testing, you know what your answer has to prove.",
            task: "Practice until each answer proves the duty behind the question.",
          },
          {
            type: "table",
            caption: "Common revenue cycle interview questions",
            columns: ["Question", "What they are checking", "A strong answer includes"],
            rows: [
              ["Tell me about yourself.", "Communication, and whether you want this job", "Your training, one strength, and why this role, in under a minute"],
              ["A patient's insurance shows as inactive at check-in. What do you do?", "Duty 2: financial information", "Ask for a new card, check for other coverage, verify eligibility again, and explain options before the visit"],
              ["Explain a copay, coinsurance, and a deductible.", "Duty 3: payments", "A plain explanation a patient would understand, with a simple number example"],
              ["A patient is upset about a bill. How do you handle it?", "Duties 5 and 6: service and communication", "Listen, look up the account, explain calmly, and know when to escalate"],
              ["How do you stay accurate when you are busy?", "Duty 8: task completion", "A specific habit, like checking two identifiers or reviewing before you save"],
              ["What would you do if you were asked to bill a service that wasn't documented?", "Duty 9: ethics", "Decline politely, explain the documentation rule, and raise it with a supervisor"],
            ],
          },
        ],
      },
      {
        heading: "Choose the strongest answer",
        blocks: [
          {
            type: "knowledge-check",
            question: "\"A patient's insurance comes back inactive at check-in. What do you do?\" Which answer is strongest?",
            options: [
              "\"I would tell the patient they can't be seen.\"",
              "\"I would check them in and let billing deal with it later.\"",
              "\"I would ask if they have a new card or other coverage, verify eligibility again, and if there is still no active coverage, explain the self-pay option or rescheduling before the visit.\"",
              "\"I would ask my supervisor what to do.\"",
            ],
            correctIndex: 2,
            explanation:
              "It solves the problem at the front desk, where it is cheapest to fix, and keeps the patient informed.",
            optionRationales: [
              "Turning the patient away skips the steps that often solve the problem, like finding a new card.",
              "Checking in first turns a fixable registration problem into a denied claim.",
              "Correct. It checks for new coverage, re-verifies, and explains options before care begins.",
              "Escalating is right when you are truly stuck, but the employer wants to hear you can handle the common case yourself.",
            ],
          },
          {
            type: "knowledge-check",
            question: "\"Explain a deductible to a patient.\" Which answer is clearest?",
            options: [
              "\"It's the portion of allowable charges subject to member cost-sharing prior to benefit activation.\"",
              "\"A deductible is the amount you pay for covered care each year before your plan starts paying. If your deductible is $500, you pay the first $500 of covered costs, then the plan starts sharing the cost.\"",
              "\"It's like a copay.\"",
              "\"You'll have to call your insurance company.\"",
            ],
            correctIndex: 1,
            explanation:
              "Plain words plus a simple number is exactly what duty 3 asks for: defining these terms in a way patients understand.",
            optionRationales: [
              "Technically close, but a patient would not understand it. Duty 1 asks you to explain terms the way patients understand them.",
              "Correct. Plain words and a simple example.",
              "A deductible and a copay are different, and mixing them up confuses patients.",
              "Explaining basic terms is part of the job, not something to hand off.",
            ],
          },
          {
            type: "knowledge-check",
            question:
              "\"A provider asks you to bill a higher-level visit than the note supports. What do you do?\" Which answer is strongest?",
            options: [
              "\"I'd do it, because the provider knows best.\"",
              "\"I'd refuse and report the provider to the government.\"",
              "\"I'd politely explain that the claim has to match the documentation, ask whether the note can be amended if something was left out, and bring it to my supervisor or compliance if it can't be resolved.\"",
              "\"I'd bill it but make a note in the chart.\"",
            ],
            correctIndex: 2,
            explanation:
              "If it isn't documented, it didn't happen. The answer follows that rule, stays respectful, and uses the right escalation path.",
            optionRationales: [
              "Billing a service the documentation does not support is a false claim, no matter who asks.",
              "Going straight outside the organization skips the internal compliance process employers expect you to use first.",
              "Correct. Professional, honest, and it follows policy.",
              "A note in the chart does not make an unsupported claim acceptable.",
            ],
          },
        ],
      },
      {
        heading: "Run a mock interview",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Work with a partner. One person interviews using the table above; the other answers. Then switch.",
              "Time each answer. Aim for one to two minutes.",
              "The interviewer scores each answer with the checklist below and gives one specific piece of feedback.",
              "Answer the same question again, using the feedback. The second try is where you improve.",
            ],
          },
          {
            type: "table",
            caption: "Mock interview checklist",
            columns: ["Check", "Yes or not yet"],
            rows: [
              ["The answer proved the duty behind the question", ""],
              ["It used a specific example (STAR for behavior questions)", ""],
              ["It used plain, professional language, with no slang", ""],
              ["It was one to two minutes long", ""],
              ["Eye contact (or looking at the camera), posture, and tone were confident", ""],
            ],
          },
          {
            type: "simulator",
            title: "Skills check: show, don't tell",
            path: "/ehr/assignments",
            role: "Billing / Coding",
            assignment: "Billing Shift: Work the Queue",
            steps: [
              "Some employers ask you to show a task, not just describe it. Practice that here.",
              "Start the Billing Shift and talk through one claim out loud as you work it: the superbill, the charge lines, the diagnosis pointer, the plan in force on the date of service.",
              "If a claim comes back denied, say what the denial code means and how you will fix it.",
            ],
            done: "You can explain each step of a claim while you do it, without stopping to look anything up.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Practice until you are ready.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Do two full mock interviews using every question in this lesson.",
          "Record one answer on your phone and watch it back. Write down one thing to improve.",
          "Practice explaining a copay, coinsurance, and a deductible to someone who does not work in healthcare, until they can explain it back to you.",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "networking-and-job-search",
    title: "Networking, References, and Your Job Search",
    description:
      "Build a networking plan, line up references, join professional associations, and run your job search like a project with a tracker you update every week.",
    duration: "30 min",
    videoUrl: "https://www.youtube.com/embed/KVMfStI2aRM",
    objectives: [
      "Write a networking plan that takes you outside your comfort zone",
      "Choose and prepare professional and personal references",
      "Use professional associations and volunteering to build experience and contacts",
      "Track every job, application, and follow-up in a job search tracker",
      "Apply the Success Formula: planning, consistency, networking, follow-up, and professionalism",
    ],
    slides: [
      {
        src: `${SLIDES}/playbook-networking.jpg`,
        alt: "Tactical Networking Deployment: the networking mindset, inconvenience yourself, with AAHAM and the HFMA Region 2 Metropolitan New York chapter as institutional targets",
      },
      {
        src: `${SLIDES}/blueprint-employment-targets.jpg`,
        alt: "Active Employment Ecosystem and Targets: 61st Street Service Corporation and FlexStaff, a temp-to-permanent hiring organization",
      },
      {
        src: `${SLIDES}/playbook-career-flywheel.jpg`,
        alt: "The Career Growth Flywheel: strategic volunteering, expanding your skill inventory, leveraging references, and engineering the resume",
      },
    ],
    sections: [
      {
        heading: "Your networking plan",
        blocks: [
          {
            type: "scenario",
            role: "You have applied to ten jobs online and heard nothing back.",
            text: "Applying online is necessary, but many healthcare jobs are filled faster when someone inside the organization knows your name. Your classmates, instructors, and people you meet at events are the start of that network.",
            task: "Make a plan that adds people to your network every week, not just applications.",
          },
          {
            type: "callout",
            variant: "info",
            text: "The directive: inconvenience yourself. Put yourself in situations entirely outside your usual comfort zone. The goal is to strengthen your job search and your skills by becoming part of the wider healthcare business community.",
          },
          {
            type: "list",
            items: [
              "What is your networking plan, and how will it help your job search?",
              "Which professional organizations are part of your plan?",
              "How will your networking also build your skills?",
              "Many positions are filled through referrals and professional groups before they are ever posted. Who knows your name inside the organizations you want?",
            ],
          },
          {
            type: "paragraph",
            text: "Two professional associations serve revenue cycle staff in New York: the Healthcare Financial Management Association (HFMA), which has a Metropolitan New York chapter, and the American Association of Healthcare Administrative Management (AAHAM). Joining or attending their events increases your visibility and puts you in the room with people who hire.",
          },
          {
            type: "link",
            href: "https://www.hfma.org/chapters/region-2/metropolitan-new-york/",
            label: "HFMA Metropolitan New York chapter",
            description: "Events and networking for healthcare finance professionals in the New York area.",
          },
          {
            type: "link",
            href: "https://aaham.org",
            label: "AAHAM",
            description: "The national association for healthcare administrative management, with its own certifications.",
          },
          {
            type: "table",
            caption: "LinkedIn actions that build your network",
            columns: ["Action", "Example"],
            rows: [
              ["Follow organizations", "Hospitals, clinics, insurance companies, and staffing agencies you would work for"],
              ["Connect", "Classmates, instructors, and professionals in billing, patient access, and healthcare administration"],
              ["Read postings", "Note the skills that appear again and again, and build those next"],
              ["Message", "A short, polite note: who you are, what you are studying, and one question about their work"],
            ],
          },
        ],
      },
      {
        heading: "References and volunteering",
        blocks: [
          {
            type: "list",
            items: [
              "Choose personal and professional references, and know which organization each one is with.",
              "Look for references who know the healthcare field, and references who know the business world.",
              "Ask each person before you list them, and send them the job description so they know what to talk about.",
              "Pick references who have seen you work on a team and work well with others.",
            ],
          },
          {
            type: "paragraph",
            text: "Volunteering is experience. Start looking now, choose opportunities that match your strengths, and look for organizations with name recognition. When you describe it on your resume and in interviews, focus on the skills that match the employer's needs, and on how it helped you grow.",
          },
          {
            type: "callout",
            variant: "info",
            text: "From the workshop: if you get an internship or a volunteer role, keep a log of what you did and how long it took (insurance verification, registration, claim scrubbing). Before it ends, ask HR about entry-level openings or a chance to shadow.",
          },
        ],
      },
      {
        heading: "Run your job search like a project",
        blocks: [
          {
            type: "paragraph",
            text: "Phase 2 of the BEOC Employment Success Blueprint is strategic action and execution. Treat your job search like a professional project: research employers, customize every resume, submit, and track each application through the interview phase. The goal is not to apply at random. Use a tracker: a Trello board works well, and a printed or typed log works too.",
          },
          {
            type: "callout",
            variant: "success",
            text: "The Success Formula: Planning + Consistency + Networking + Follow-Up + Professionalism = Success. Weekly consistency metrics: aim for 2 to 3 applications, 3 new connections, and at least 1 tracker update every week.",
          },
          {
            type: "table",
            caption: "A Trello board called \"My Employment Journey\"",
            columns: ["List", "What goes in it"],
            rows: [
              ["Target Employers", "Organizations you may want to work for"],
              ["Jobs To Apply For", "Postings you are interested in"],
              ["Applications Submitted", "Jobs you have already applied to"],
              ["Follow-Up Needed", "Applications, emails, or contacts that need a follow-up"],
              ["Interview Process", "Phone screens, interviews, and other hiring steps"],
              ["Offers / Hired", "Job offers and your success"],
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Where does each card go?",
            prompt: "Sort each card into the right list on your job search board.",
            buckets: [
              { id: "target", label: "Target Employers" },
              { id: "apply", label: "Jobs To Apply For" },
              { id: "submitted", label: "Applications Submitted" },
              { id: "followup", label: "Follow-Up Needed" },
              { id: "interview", label: "Interview Process" },
            ],
            items: [
              { id: "t1", text: "A community health center you want to research", bucket: "target" },
              { id: "t2", text: "Patient Access Representative posting, not applied yet", bucket: "apply" },
              { id: "t3", text: "Medical Biller application sent Monday", bucket: "submitted" },
              { id: "t4", text: "No reply 10 days after applying: send a polite email", bucket: "followup" },
              { id: "t5", text: "Zoom screen scheduled with HR", bucket: "interview" },
              { id: "t6", text: "A recruiter you met at an HFMA event who asked you to email her", bucket: "followup" },
            ],
          },
          {
            type: "table",
            caption: "A weekly rhythm",
            columns: ["Day", "Focus", "Goal for the day"],
            rows: [
              [
                "Strategy day",
                "Research, plan, and update your materials",
                "Find 3 jobs to apply to, research 1 employer, follow 2 organizations on LinkedIn, update your tracker",
              ],
              [
                "Accountability day",
                "Apply, follow up, and reflect",
                "Submit 2 applications, or 1 application plus 3 networking actions; update every card's status; write a short reflection",
              ],
            ],
          },
          {
            type: "table",
            caption: "Weekly reflection",
            columns: ["Question", "Your answer"],
            rows: [
              ["How many jobs did you apply to this week?", ""],
              ["Which position are you most interested in right now?", ""],
              ["Which employer seems like the best fit for you, and why?", ""],
              ["What challenge did you face in your job search?", ""],
              ["What is your plan before next week?", ""],
            ],
          },
          {
            type: "link",
            href: "https://trello.com",
            label: "Open Trello",
            description: "Create a free board and add the six lists above.",
          },
          {
            type: "knowledge-check",
            question: "It has been a week since your last update. Which week shows the strongest job search?",
            options: [
              "20 applications sent, no tracker, no follow-ups",
              "2 applications, 3 networking messages, every card updated, and a reflection with next week's plan",
              "Waiting to hear back from one application before sending another",
              "Updating your resume again without applying",
            ],
            correctIndex: 1,
            explanation:
              "A job search is about strategy, consistency, follow-up, and professionalism, not just the number of applications.",
            optionRationales: [
              "Volume without tracking means missed follow-ups and no way to learn what is working.",
              "Correct. Applications, networking, follow-up, and reflection in one week.",
              "Waiting on one employer stops your search. Keep several applications moving at once.",
              "Improving your materials matters, but only when you also send them out.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Start your tracker and keep it going until you are hired.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Create your job search board with the six lists, or a printed or typed log with the same columns.",
          "Add at least 3 target jobs, research 1 employer, and follow 2 organizations on LinkedIn.",
          "Line up two references and send each one a job description.",
          "Each week, submit 2 applications (or 1 plus 3 networking actions), update every card, and answer the five reflection questions. If your instructor collects the tracker in Brightspace, submit a screenshot there.",
        ],
      },
    ],
  },
];
