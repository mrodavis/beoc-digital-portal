import { Lesson } from "@/types/lesson";
import { practiceMidtermLesson } from "./practiceExams";

export const module5Lessons: Lesson[] = [
  practiceMidtermLesson,
  {
    slug: "patient-centered-care-and-cpoe-part-1",
    title: "Patient-Centered Medical Home, FQHC & CPOE Part 1",
    description:
      "Explore patient-centered care models and begin learning Computerized Provider Order Entry (CPOE) systems.",
    objectives: [
      "Describe the patient-centered medical home model",
      "Explain what a Federally Qualified Health Center is and who it serves",
      "Describe computerized provider order entry and the errors it prevents",
      "Explain how CPOE changes the work of clinical support staff",
    ],
    duration: "28 min",
    videoUrl: "https://www.youtube.com/embed/3O95PECSC30",
    sections: [
      {
        heading: "Two models and one system",
        blocks: [
          {
            type: "scenario",
            role: "You are working in a community health center.",
            text: "The clinic is a Federally Qualified Health Center operating as a patient-centered medical home, and every order is entered through CPOE. Three pieces of jargon describe, respectively, how it is funded, how care is organized, and how orders are placed.",
            task: "Learn what each term actually means, because all three shape the work you will do.",
          },
          {
            type: "key-terms",
            terms: [
              {
                term: "Patient-centered medical home (PCMH)",
                definition: "A model in which a primary care team coordinates all of a patient's care, with an emphasis on access, continuity, and follow-through. Recognition is commonly awarded by NCQA.",
              },
              {
                term: "Federally Qualified Health Center (FQHC)",
                definition: "A community-based provider of primary care in underserved areas. Most get federal grant funding. FQHCs must offer a sliding fee scale based on income and family size, and see patients regardless of ability to pay.",
              },
              {
                term: "CPOE",
                definition: "Computerized Provider Order Entry — providers enter medication, lab, imaging, and referral orders directly into the EHR rather than writing or dictating them.",
              },
              {
                term: "Clinical decision support (CDS)",
                definition: "Rules built into the EHR that alert a provider to a possible problem — a drug interaction, an allergy, a duplicate order.",
              },
            ],
          },
          {
            type: "paragraph",
            text: "CPOE removes an entire class of error. A handwritten order had to be read by someone else and transcribed, and both steps could go wrong — illegible handwriting, a misread decimal point, an ambiguous abbreviation. An order entered directly by the provider is legible by construction and reaches the pharmacy or lab without an intermediate copy.",
          },
          {
            type: "callout",
            variant: "info",
            text: "CPOE changes the work support staff do. It doesn't remove it. Verbal and telephone orders still occur. They still need to be written down, read back, confirmed by the provider, and countersigned. Orders still need tracking to completion, because an order placed is not a result received. And when an order is entered against the wrong patient, the audit trail shows who entered it, which is why patient verification before order entry matters as much as it ever did.",
          },
        ],
      },
      {
        heading: "Patient-Centered Medical Home (PCMH)",
        blocks: [
          {
            type: "paragraph",
            text: "The Patient-Centered Medical Home is a care delivery model that coordinates comprehensive primary care across specialties and settings. It emphasizes continuous, coordinated care and patient engagement.",
          },
          {
            type: "list",
            items: [
              "Accessible, team-based primary care",
              "Whole-person approach to health",
              "Coordinated referrals and follow-up",
              "Quality measurement and improvement",
            ],
          },
        ],
      },
      {
        heading: "Federally Qualified Health Centers (FQHCs)",
        blocks: [
          {
            type: "paragraph",
            text: "FQHCs are community-based healthcare providers of primary care in underserved areas. Most receive federal grant funding. They follow specific billing rules under Medicare and Medicaid.",
          },
        ],
      },
      {
        heading: "Introduction to CPOE",
        blocks: [
          {
            type: "paragraph",
            text: "Computerized Provider Order Entry (CPOE) allows clinicians to enter medical orders directly into the EHR system, replacing handwritten orders. CPOE reduces medication errors and improves workflow efficiency.",
          },
          {
            type: "callout",
            variant: "success",
            text: "CPOE was a core objective of the original Meaningful Use program, the EHR incentive payments created by the HITECH Act. That program is now called Promoting Interoperability. The last incentive payments were made in 2021, and Medicare now reduces payments to hospitals that do not meet the program's requirements. CPOE is no longer one of the program's objectives, which are electronic prescribing, health information exchange, patient access to their own data, and public health reporting. CPOE did not go away: it is now simply how orders are placed in a certified EHR.",
          },
        ],
      },
      {
        heading: "Following an order until it is finished",
        blocks: [
          {
            type: "paragraph",
            text: "In CPOE, entering an order is the start of the work, not the end. Staff keep track of every order until the result is back, reviewed, and shared with the patient."
          },
          {
            type: "worked-example",
            title: "A lab order that went missing",
            task: "The provider orders a hemoglobin A1c for your fictional patient, Maria Santos. Two weeks later she calls to ask about her result, and there is no result in her chart.",
            steps: [
              {
                move: "Open the order in the chart and check its status.",
                why: "The order shows as placed, but no specimen was ever collected."
              },
              {
                move: "Check the visit: the patient left before going to the lab.",
                why: "An order with no specimen will never produce a result. Nothing alerted anyone."
              },
              {
                move: "Tell the provider, and call the patient to arrange collection.",
                why: "The provider decides whether the order still stands. You make sure the patient knows what to do."
              },
              {
                move: "Note in the chart what you found and what was done.",
                why: "The next person who opens the chart can see where things stand."
              }
            ],
            result: "The order is either completed or closed, and nobody is waiting for a result that won't come.",
            takeaway: "An order placed is not a result received. Track it to the end."
          },
          {
            type: "table",
            caption: "Where an order can stall",
            columns: [
              "Stage",
              "What can go wrong",
              "What to check"
            ],
            rows: [
              [
                "Placed",
                "The order is for the wrong patient or wrong test",
                "Patient identity and test name in the order"
              ],
              [
                "Specimen collected or service done",
                "The patient never went",
                "The order status, then call the patient"
              ],
              [
                "Resulted",
                "The result came back but wasn't filed to the chart",
                "Results waiting to be matched to a patient"
              ],
              [
                "Reviewed",
                "The provider hasn't seen it",
                "The provider's results inbox"
              ],
              [
                "Patient told",
                "Nobody contacted the patient",
                "Documentation that the patient was notified"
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
            title: "Care models and order entry",
            prompt: "Match each term to its meaning.",
            items: [
              { id: "a", text: "Patient-centered medical home", match: "A primary care team that coordinates all of a patient's care" },
              { id: "b", text: "FQHC", match: "A community health center serving an underserved area" },
              { id: "c", text: "CPOE", match: "Providers enter orders directly in the EHR" },
              { id: "d", text: "Clinical decision support", match: "Rules that alert the provider to a possible problem" },
            ],
            explanation: "CPOE removes handwriting from the order process and lets decision support check the order before it is sent.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "knowledge-check",
        question: "What is the primary benefit of Computerized Provider Order Entry (CPOE)?",
        options: [
          "It replaces the need for insurance verification",
          "It allows patients to order their own lab tests",
          "It reduces medication errors by eliminating handwritten orders",
          "It automates claim submission to insurance companies",
        ],
        correctIndex: 2,
        explanation: "CPOE eliminates the handwriting and transcription steps where many medication errors originated. The provider enters the order directly, so it is legible by construction and reaches the pharmacy without an intermediate copy.",
        optionRationales: [
          "Insurance verification is a separate front-end process and is unaffected by how orders are entered.",
          "Patients do not place their own orders. Patient portals may allow requests, but an order requires a provider.",
          "Correct. Removing handwriting and transcription removes a major source of medication error.",
          "Claim submission is a back-end billing function, separate from order entry.",
        ],
      },
    ],
  },
  {
    slug: "provider-order-entry-lab",
    title: "EHR Simulator Lab: Provider Order Entry & Patient Chart Review",
    description:
      "Work as the provider in the BEOC EHR Simulator: verify the patient, enter and sign orders from the catalog, and review a chart and its results.",
    objectives: [
      "Verify patient identity before entering an order",
      "Enter and sign orders: search, configure, review, sign",
      "Review a chart and its results before deciding what to order",
    ],
    duration: "80 min",
    videoUrl: "https://www.youtube.com/embed/-LDnAxZvfms",
    sections: [
      {
        heading: "Right patient, right order, every time",
        blocks: [
          {
            type: "scenario",
            role: "You are working the order entry lab in the BEOC EHR Simulator.",
            text: "Two charts are open in adjacent tabs. This is a common way an order reaches the wrong patient, and it happens to careful people working quickly.",
            task: "Build the verification habit while the patients are fictional.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Verify two identifiers against the chart you are actually in before entering anything — name and date of birth, never room or bed number. Close charts you are finished with rather than leaving them open. An order entered on the wrong patient is attributed to whoever was logged in, and the audit trail is unambiguous about that.",
          },
        ],
      },
      {
        heading: "In the Simulator",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "Mr. Davis leads this hands-on lab focused on CPOE and chart review in the BEOC EHR Simulator. Today you work as the provider.",
          },
          {
            type: "simulator",
            title: "Review a chart before you order",
            path: "/ehr/patients",
            role: "Provider",
            steps: [
              "Switch to Provider. Search for Tamika Sorensen and open her chart. Read only; her chart is shared with the whole class.",
              "In Chart Review, read her recent encounters. In Problems (hers are listed under Chronic Problems), Medications, and Allergies, note what an ordering provider has to know before ordering anything.",
              "Open Results and read her Complete Blood Count. Check each value against its reference range and note any flag.",
              "Write two sentences: what you would want to know next, and what in the chart supports it.",
            ],
            done: "You can name her problems and allergies without looking.",
          },
          {
            type: "simulator",
            title: "Enter and sign orders on your practice patient",
            path: "/ehr/patients",
            role: "Provider",
            steps: [
              "Search for your practice patient and open the chart. Before ordering, compare two identifiers in the header — name and date of birth — with the patient you meant to open.",
              "Open Orders. Search the catalog for Complete Blood Count, select it, and configure it: choose a priority and add a short detail, such as the reason for the order.",
              "Review the order, then sign it. The sequence is the lesson: search, configure, review, sign. An order is not an order until it is signed.",
              "Enter a second order from a different category — Chest X-Ray, 2 Views, or a Cardiology Consultation — and sign it.",
              "Find both orders under Active and Recent Orders and read their status.",
            ],
            done: "Your practice patient has two signed orders, and you checked the header before each one.",
          },
        ],
      },
      {
        heading: "What makes an order complete",
        blocks: [
          {
            type: "paragraph",
            text: "An order is a message to someone who was not in the room. The lab tech, the pharmacist, or the scheduler acts on exactly what it says, so every part has to be there. The order details also follow the visit to the billing office."
          },
          {
            type: "table",
            caption: "The parts of an order",
            columns: [
              "Part",
              "Why it matters",
              "Example (fictional)"
            ],
            rows: [
              [
                "The right patient",
                "Everything else is wasted, or harmful, on the wrong chart",
                "Two identifiers checked in the header before you open Orders"
              ],
              [
                "What is ordered",
                "The receiving department acts on the catalog item, not on what you meant",
                "Complete Blood Count, chosen from the catalog rather than typed as free text"
              ],
              [
                "Priority",
                "Tells the department how fast to act",
                "Routine for a yearly check; STAT only when it truly cannot wait"
              ],
              [
                "Reason for the order",
                "Tells the next person why, and supports medical necessity on the claim",
                "Fatigue for three weeks; follow-up of a low hemoglobin"
              ],
              [
                "Details",
                "Anything the person carrying it out needs",
                "Fasting required; collect in the morning"
              ],
              [
                "Signature",
                "An unsigned order has not been placed",
                "Signed, with the date and time recorded automatically"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Two charts open, one order",
            task: "You review Tamika Sorensen's chart for the class exercise, then go to order a Complete Blood Count for your practice patient. Both charts are open in adjacent tabs.",
            steps: [
              {
                move: "Close Tamika's chart before you open Orders.",
                why: "The simplest way to avoid ordering on the wrong patient is to have only one patient open."
              },
              {
                move: "In your practice patient's header, compare name and date of birth with the patient you meant to open.",
                why: "Two identifiers catch the case where two patients have similar names."
              },
              {
                move: "Search the catalog, choose the item, set a priority, and add a reason.",
                why: "A reason written now saves a phone call from the lab and a denial later."
              },
              {
                move: "Review the summary before you sign.",
                why: "The review screen is the last moment when a mistake costs nothing."
              }
            ],
            result: "One signed, complete order on the right patient.",
            takeaway: "Verify, then order. Close each chart when you are finished with it."
          },
          {
            type: "callout",
            variant: "warning",
            text: "STAT is not a way to be noticed. When every order is marked STAT, the receiving department can no longer tell which ones are urgent, and the patient who really needs the fast result waits behind everyone else."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Right patient, right order",
            prompt: "Put the order entry steps in order.",
            items: [
              { id: "a", text: "Confirm the patient with two identifiers" },
              { id: "b", text: "Open the chart and review allergies" },
              { id: "c", text: "Choose the order and its details" },
              { id: "d", text: "Read any alert before going on" },
              { id: "e", text: "Sign the order" },
              { id: "f", text: "Track it until the result comes back" },
            ],
            explanation: "Most order errors are wrong-patient errors. Two identifiers, every time, before anything else.",
          },
        ],
      },
    ],
  },
];
