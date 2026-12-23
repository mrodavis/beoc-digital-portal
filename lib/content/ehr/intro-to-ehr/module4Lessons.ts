import { Lesson } from "@/types/lesson";

export const module4Lessons: Lesson[] = [
  {
    slug: "introduction-to-hcpcs",
    title: "Introduction to HCPCS (Healthcare Common Procedure Coding System)",
    description:
      "Learn the HCPCS Level II coding system used for supplies, equipment, medications, and services not covered by CPT.",
    objectives: [
      "Explain what HCPCS Level II covers and how it differs from CPT",
      "Identify the main HCPCS Level II code categories by letter",
      "Determine when both a CPT and a HCPCS code are needed",
      "Describe how HCPCS Level II is maintained",
    ],
    duration: "20 min",
    videoUrl: "https://www.youtube.com/embed/QGRc-t-6ERk",
    sections: [
      {
        heading: "The code set for everything CPT does not cover",
        blocks: [
          {
            type: "scenario",
            role: "You are coding a visit where a medication was administered.",
            text: "The provider gave an injection. CPT has a code for administering it. For most drugs, like this one, CPT has no code for the drug itself. Bill only the CPT code and the practice is paid for the work and not for the medication it purchased.",
            task: "Learn what the second code set covers, and when you need both.",
          },
          {
            type: "paragraph",
            text: "HCPCS is the Healthcare Common Procedure Coding System, and it has two levels. Level I is CPT. Level II is a separate alphanumeric set maintained by CMS, covering the things CPT does not: supplies, durable medical equipment, prosthetics, drugs administered other than orally, and ambulance transport.",
          },
          {
            type: "paragraph",
            text: "A HCPCS Level II code is one letter followed by four digits. The letter indicates the category, which makes the set unusually navigable once you know a handful of them.",
          },
          {
            type: "table",
            caption: "HCPCS Level II categories seen most often",
            columns: [
              "Letter",
              "Covers",
              "Example type",
            ],
            rows: [
              [
                "A",
                "Transportation, medical and surgical supplies",
                "Ambulance service, dressings",
              ],
              [
                "B",
                "Enteral and parenteral therapy",
                "Feeding supplies",
              ],
              [
                "E",
                "Durable medical equipment",
                "Wheelchairs, walkers, hospital beds",
              ],
              [
                "G",
                "Temporary procedures and services",
                "Codes CMS assigns pending a CPT code",
              ],
              [
                "J",
                "Mostly drugs administered other than by mouth",
                "Injectable and infused medications",
              ],
              [
                "K",
                "Temporary DME codes",
                "Assigned by the DME contractors",
              ],
              [
                "L",
                "Orthotics and prosthetics",
                "Braces, artificial limbs",
              ],
              [
                "Q",
                "Temporary codes",
                "Various, assigned by CMS",
              ],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "A single encounter often needs codes from both levels. An injection produces a CPT code for the administration and a J code for the drug. Reporting only one of the two codes loses revenue, through incomplete coding rather than incorrect coding.",
          },
        ],
      },
      {
        heading: "What Is HCPCS?",
        blocks: [
          {
            type: "paragraph",
            text: "HCPCS (Healthcare Common Procedure Coding System) is a standardized coding system with two levels. CMS maintains Level II:",
          },
          {
            type: "list",
            items: [
              "Level I: CPT codes (American Medical Association) — physician services and procedures",
              "Level II: Alphanumeric codes (A0000–V9999) — ambulance, durable medical equipment, drugs, and supplies not covered in CPT",
            ],
          },
        ],
      },
      {
        heading: "Common HCPCS Level II Categories",
        blocks: [
          {
            type: "list",
            items: [
              "A codes: Transportation, medical/surgical supplies",
              "E codes: Durable medical equipment (wheelchairs, crutches, oxygen)",
              "J codes: Mostly drugs administered other than by mouth",
              "L codes: Orthotic and prosthetic procedures",
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Medicare and Medicaid require HCPCS Level II codes for many services that CPT does not cover. Knowing when to use HCPCS vs. CPT is a key billing skill.",
          },
        ],
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "HCPCS Level II by letter",
            prompt: "Match each HCPCS Level II letter to the kind of item it covers.",
            items: [
              { id: "a", text: "A", match: "Transportation and medical or surgical supplies" },
              { id: "b", text: "E", match: "Durable medical equipment, such as crutches or a wheelchair" },
              { id: "c", text: "J", match: "Drugs given other than by mouth" },
              { id: "d", text: "L", match: "Orthotics and prosthetics" },
              { id: "e", text: "G", match: "Temporary procedures and services" },
            ],
            explanation: "CPT covers what the provider does; HCPCS Level II covers the things CPT does not, such as supplies, equipment and injected drugs.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "knowledge-check",
        question: "Which HCPCS Level II code category covers durable medical equipment like wheelchairs?",
        options: ["A codes", "J codes", "E codes", "L codes"],
        correctIndex: 2,
        explanation: "E codes cover durable medical equipment — wheelchairs, walkers, hospital beds, and similar items intended for repeated use.",
        optionRationales: [
          "A codes cover transportation and medical and surgical supplies, such as ambulance service and dressings.",
          "J codes mostly cover drugs administered other than by mouth, such as injectables.",
          "Correct. E codes are the durable medical equipment range.",
          "L codes cover orthotics and prosthetics — braces and artificial limbs.",
        ],
      },
    ],
  },
  {
    slug: "midterm-review",
    title: "Course Review & Midterm Exam Preparation",
    description:
      "Review all major concepts from Modules 1–4 in preparation for the midterm exam.",
    objectives: [
      "Review the workflow, revenue cycle, and code sets covered so far",
      "Identify which topics you can explain and which you can only recognize",
      "Prepare using the material's own structure rather than rereading",
    ],
    duration: "25 min",
    videoUrl: "https://www.youtube.com/embed/vbe8EHUikjE",
    sections: [
      {
        heading: "What the first half covered",
        blocks: [
          {
            type: "scenario",
            role: "You are preparing for the midterm.",
            text: "Rereading notes feels productive and is one of the least effective ways to study. Closing the book and trying to explain a topic reveals in thirty seconds whether you actually know it.",
            task: "Review by retrieving, not by rereading.",
          },
          {
            type: "table",
            caption: "The first half, and how to check you know it",
            columns: [
              "Topic",
              "You know it when you can…",
            ],
            rows: [
              [
                "Patient workflow",
                "List the eleven steps in order and name the zone that owns each",
              ],
              [
                "Revenue cycle phases",
                "Say which phase a given denial originated in",
              ],
              [
                "Eligibility, authorization, medical necessity",
                "Explain how a service can pass two and fail the third",
              ],
              [
                "ICD-10-CM",
                "Describe the code structure and explain Excludes1 versus Excludes2",
              ],
              [
                "CPT",
                "Name the three categories and the six Category I sections",
              ],
              [
                "Modifiers 25 and 59",
                "Say which attaches to which code and why",
              ],
              [
                "HCPCS Level II",
                "Give the letter for DME and for injectable drugs",
              ],
              [
                "EHR navigation",
                "Find a chart, an order, a result, and a charge in the EHR Simulator",
              ],
            ],
          },
          {
            type: "tip",
            text: "For each row above, say the answer out loud before checking it. The topics where you hesitate are your study list. The ones you answer instantly don't need more rereading. Just quiz yourself on them again now and then.",
          },
        ],
      },
      {
        heading: "Retrieval drill",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Which zone owns this step?",
            prompt: "Sort each workflow step into the zone that owns it.",
            buckets: [
              { id: "front", label: "Front" },
              { id: "middle", label: "Middle" },
              { id: "back", label: "Back" },
            ],
            items: [
              { id: "z1", text: "Eligibility verification", bucket: "front" },
              { id: "z2", text: "Prior authorization", bucket: "front" },
              { id: "z3", text: "Check-in and copay", bucket: "front" },
              { id: "z4", text: "Clinical encounter and documentation", bucket: "middle" },
              { id: "z5", text: "Coding", bucket: "back" },
              { id: "z6", text: "Charge entry and claim submission", bucket: "back" },
            ],
            explanation:
              "This follows the Module 1 workflow table. If you hesitated on any step, reread that table and say the eleven steps out loud in order.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "HCPCS Level II letters",
            prompt: "Drag each category to its letter.",
            items: [
              { id: "h1", text: "A codes", match: "Transportation and medical and surgical supplies" },
              { id: "h2", text: "E codes", match: "Durable medical equipment such as wheelchairs and crutches" },
              { id: "h3", text: "J codes", match: "Drugs given other than by mouth" },
              { id: "h4", text: "L codes", match: "Orthotics and prosthetics" },
            ],
            explanation: "E for equipment and J for injectable drugs come up on almost every exam.",
          },
          {
            type: "knowledge-check",
            question: "Modifier 25 attaches to which code?",
            options: ["The procedure code", "The E/M (office visit) code", "The diagnosis code", "The HCPCS supply code"],
            correctIndex: 1,
            explanation: "Modifier 25 goes on the E/M code to show a significant, separately identifiable visit on the same day as a procedure.",
            optionRationales: [
              "Modifier 59 is the one that can go on a procedure code.",
              "Correct.",
              "Modifiers never attach to diagnosis codes.",
              "Supplies do not take modifier 25.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Which is the best way to study for the midterm?",
            options: [
              "Reread every lesson",
              "Close your notes, try to explain each topic, and review only where you hesitate",
              "Memorize code numbers",
              "Watch the videos at double speed",
            ],
            correctIndex: 1,
            explanation: "Retrieval practice shows you what you actually know, so your study time goes where it is needed.",
            optionRationales: [
              "Rereading feels productive but rarely shows you your gaps.",
              "Correct.",
              "The exam tests reasoning about codes more than memorized numbers.",
              "Speed does not help you retrieve.",
            ],
          },
        ],
      },
      {
        heading: "Topics Covered on the Midterm",
        blocks: [
          {
            type: "list",
            items: [
              "Patient workflow steps from scheduling through payment",
              "Healthcare revenue cycle — front-end and back-end",
              "ICD-10-CM diagnosis coding basics",
              "CPT procedure coding and modifiers",
              "HCPCS Level II code categories",
              "Clinical preauthorization process",
            ],
          },
          {
            type: "callout",
            variant: "success",
            text: "The midterm includes multiple choice, true/false, and short answer questions. Review your notes, your EHR Simulator lab work and each debrief, then take the practice midterm in Module 5.",
          },
        ],
      },
    ],
  },
  {
    slug: "midterm-skills-review-lab",
    title: "EHR Simulator Lab: Midterm Skills Review",
    description:
      "Work front-desk and billing tasks in the BEOC EHR Simulator without the lessons open, then retake a graded simulation before the midterm.",
    objectives: [
      "Complete registration, scheduling, and billing tasks without prompting",
      "Self-identify which steps you still need to look up",
    ],
    duration: "80 min",
    videoUrl: "https://www.youtube.com/embed/Vo7O0MtH9bQ",
    sections: [
      {
        heading: "A full encounter, unassisted",
        blocks: [
          {
            type: "scenario",
            role: "You are running the skills review in the BEOC EHR Simulator.",
            text: "Work one encounter end to end: register, verify, document, code, submit, post. Note every point where you had to stop and look something up — that list is worth more than a score.",
            task: "Find the steps you cannot yet do from memory, while it is still practice.",
          },
          {
            type: "tip",
            text: "Keep a running list of where you hesitated. Bring it to the review session. An instructor can address a specific question about diagnosis pointers far more usefully than a general request to go over coding again.",
          },
        ],
      },
      {
        heading: "In the Simulator",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "This lab is a skills review across everything you have done in the simulator so far. Mr. Davis will walk through each workflow and answer questions before the midterm.",
          },
          {
            type: "simulator",
            title: "A timed run, no notes",
            path: "/ehr/patients",
            role: "Front Desk / Registration",
            steps: [
              "Close every lesson tab and give yourself 20 minutes.",
              "As Front Desk / Registration, find your practice patient by name and confirm two identifiers in the header.",
              "Update one demographic field that “changed” — a new mobile phone number — and save it.",
              "Book a follow-up visit for next week, then switch the Schedule to Week view and find it.",
              "Switch to Billing / Coding, open the revenue work queue, and say each step a claim goes through from capture to paid.",
              "Write down every place you stopped to think. That list is what you bring to the review.",
            ],
            done: "You have a written list of the steps you could not yet do from memory.",
          },
          {
            type: "simulator",
            title: "Retake a graded simulation",
            path: "/ehr/assignments",
            steps: [
              "Open Assignments. If a graded simulation still has attempts left, retake it without notes.",
              "Open My Performance and compare the attempts: score, time, and critical errors.",
            ],
            done: "Your second attempt's debrief has fewer missed steps than the first.",
          },
        ],
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "A full encounter, in order",
            prompt: "Put the steps of the encounter in the order you complete them.",
            items: [
              { id: "a", text: "Register the patient and enter insurance from the card" },
              { id: "b", text: "Run an eligibility check" },
              { id: "c", text: "Schedule and check in the visit" },
              { id: "d", text: "Enter the diagnosis and procedure codes" },
              { id: "e", text: "Create the claim and run the scrubber" },
              { id: "f", text: "Submit the claim" },
              { id: "g", text: "Post the payment from the remittance" },
            ],
            explanation: "Each step depends on the one before it. A claim built on an unverified registration is a denial waiting to happen.",
          },
        ],
      },
    ],
  },
];
