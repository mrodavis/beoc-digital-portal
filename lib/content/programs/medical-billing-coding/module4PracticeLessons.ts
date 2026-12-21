import { Lesson } from "@/types/lesson";

/**
 * Module 4 practice lesson: recognize each code set and link procedures to the
 * diagnoses that support them. The codes are a training excerpt; real coding
 * always uses the current year's official code sets. Every patient is
 * invented. No class dates or due dates.
 */

export const module4PracticeLessons: Lesson[] = [
  {
    slug: "putting-the-codes-together",
    title: "Putting a Claim's Codes Together",
    description:
      "Recognize ICD-10-CM, CPT and HCPCS Level II codes on sight, decide new or established, and link every procedure to the diagnosis that justifies it.",
    duration: "30 min",
    videoUrl: "https://www.youtube.com/embed/V_3zeUNLTwY",
    objectives: [
      "Identify the code set of any code from its format",
      "Explain what each code set answers: why, what, and with which supplies",
      "Decide whether a patient is new or established",
      "Link each procedure to a diagnosis that supports medical necessity",
      "Recognize add-on codes and avoid unbundling",
    ],
    sections: [
      {
        heading: "Why, what, and with what",
        blocks: [
          {
            type: "scenario",
            role: "You are a coder at Lakeside Medical Associates.",
            text: "A new biller asks you to look at a claim before it goes out. It has a 99213, an 87880, a J02.0 and an E0114. She is not sure which codes are diagnoses and which are services, and one of the procedures is linked to a diagnosis that does not explain it.",
            task: "Read a claim's codes at a glance, and make sure every service has a reason.",
          },
          {
            type: "table",
            caption: "Four code sets",
            columns: ["Code set", "Answers", "Format", "Example"],
            rows: [
              ["ICD-10-CM", "Why: diagnoses, symptoms, reasons for visits", "3 to 7 characters; a letter, a number, then a decimal after the third", "J02.0 strep throat"],
              ["CPT", "What: services and procedures by providers", "5 digits (Category I)", "99213 office visit"],
              ["HCPCS Level II", "With what: supplies, equipment, drugs, some services", "1 letter + 4 digits", "E0114 crutches"],
              ["ICD-10-PCS", "Procedures for hospital inpatients only", "Exactly 7 characters", "Used on inpatient facility claims"],
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Which code set?",
            prompt: "Sort each code under its code set.",
            buckets: [
              { id: "icd", label: "ICD-10-CM" },
              { id: "cpt", label: "CPT" },
              { id: "hcpcs", label: "HCPCS Level II" },
            ],
            items: [
              { id: "k1", text: "E11.9", bucket: "icd" },
              { id: "k2", text: "99213", bucket: "cpt" },
              { id: "k3", text: "E0114 (crutches)", bucket: "hcpcs" },
              { id: "k4", text: "S52.521A", bucket: "icd" },
              { id: "k5", text: "93000 (EKG)", bucket: "cpt" },
              { id: "k6", text: "J1885 (ketorolac injection)", bucket: "hcpcs" },
              { id: "k7", text: "J02.0", bucket: "icd" },
              { id: "k8", text: "90471 (giving a vaccine)", bucket: "cpt" },
            ],
            explanation:
              "Look for the decimal: only ICD-10-CM codes have one. Then count: five digits is CPT, one letter plus four digits is HCPCS. Careful with J: J02.0 is a diagnosis, J1885 is a drug.",
          },
        ],
      },
      {
        heading: "Rules for procedure codes",
        blocks: [
          {
            type: "key-terms",
            terms: [
              { term: "New patient", definition: "Has not received professional services from the provider, or another provider of the exact same specialty in the same group, within the past 3 years." },
              { term: "Established patient", definition: "Has received professional services from that provider or group, same specialty, within the past 3 years." },
              { term: "Add-on code", definition: "Marked with a + in CPT. Reported only together with its primary procedure, never alone." },
              { term: "Bundling", definition: "Some services are included in another code. Billing them separately is called unbundling, and it is a compliance problem." },
              { term: "Modifier", definition: "Two characters that add information without changing the code's meaning, such as 25 for a separate visit on the same day as a procedure, or RT and LT for right and left." },
            ],
          },
          {
            type: "table",
            caption: "Training code reference (an excerpt; always use the current official code sets)",
            columns: ["Code", "Description"],
            rows: [
              ["99202-99205", "Office visit, new patient (level by medical decision making or time)"],
              ["99211-99215", "Office visit, established patient (level by medical decision making or time)"],
              ["87880", "Rapid strep test (group A strep antigen, immunoassay)"],
              ["93000", "Electrocardiogram (EKG), complete with interpretation and report"],
              ["36415", "Collection of venous blood by venipuncture"],
              ["81002", "Urinalysis by dip stick, non-automated, without microscopy"],
              ["82962", "Blood glucose by a monitoring device cleared for home use"],
              ["90471", "Immunization administration, first vaccine"],
              ["E0114", "Crutches, underarm, other than wood, pair"],
              ["J1885", "Injection, ketorolac tromethamine, per 15 mg"],
              ["A4253", "Blood glucose test strips, per 50 strips"],
            ],
          },
        ],
      },
      {
        heading: "Link every service to a reason",
        blocks: [
          {
            type: "worked-example",
            title: "Coding a strep visit",
            task: "An established patient has a sore throat and fever. The rapid strep test is positive. The provider diagnoses strep pharyngitis.",
            steps: [
              {
                move: "Diagnosis: J02.0, streptococcal pharyngitis.",
                why: "The diagnosis is confirmed, so you code it, and you do not also code the sore throat and fever, which are part of it.",
              },
              {
                move: "Visit: 99213, or whichever established-patient level the documentation supports.",
                why: "The patient has been seen in the past 3 years. The level comes from the provider's medical decision making or total time, never from a habit.",
              },
              {
                move: "Test: 87880, rapid strep.",
                why: "The test was performed and documented, so it is reported separately from the visit.",
              },
              {
                move: "Link both 99213 and 87880 to J02.0.",
                why: "Each service on the claim points to the diagnosis that explains it. The payer checks that the reason fits the service.",
              },
            ],
            result: "J02.0, linked to 99213 and 87880.",
            takeaway: "Every procedure on a claim needs a diagnosis that explains why it was done. That is medical necessity on paper.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Link the service to its reason",
            prompt: "Drag each diagnosis to the service it supports.",
            items: [
              { id: "l1", text: "87880 rapid strep test", match: "J02.0 strep pharyngitis" },
              { id: "l2", text: "93000 EKG", match: "R07.9 chest pain" },
              { id: "l3", text: "82962 fingerstick glucose", match: "E11.65 type 2 diabetes with hyperglycemia" },
              { id: "l4", text: "90471 vaccine administration", match: "Z23 encounter for immunization" },
              { id: "l5", text: "E0114 crutches", match: "S93.401A sprain of right ankle ligament, initial encounter" },
            ],
            explanation:
              "Ask whether the reason explains the service. Crutches make sense for an ankle sprain and not for a wrist fracture; an EKG makes sense for chest pain and not for a sprain. When no documented diagnosis explains a service, query the provider before the claim goes out.",
          },
          {
            type: "knowledge-check",
            question: "A claim links an EKG (93000) to a sprained ankle. What is the likely problem?",
            options: [
              "The EKG is in the wrong code set",
              "The diagnosis does not support medical necessity for the EKG",
              "The ankle needs a CPT code",
              "Nothing; any diagnosis works",
            ],
            correctIndex: 1,
            explanation: "A sprained ankle does not explain why the heart was tested. The payer will likely deny the EKG.",
            optionRationales: [
              "93000 is a correct CPT code for an EKG.",
              "Correct. The link has to make clinical sense.",
              "Diagnoses are always ICD-10-CM codes.",
              "Payers check every link between service and diagnosis.",
            ],
          },
          {
            type: "knowledge-check",
            question: "A patient last saw Dr. Okafor 4 years ago. Today she sees Dr. Okafor again. Which office visit range?",
            options: ["99211-99215, established", "99202-99205, new", "Either one", "No visit code is needed"],
            correctIndex: 1,
            explanation: "More than 3 years have passed, so she counts as a new patient again.",
            optionRationales: [
              "Established means seen within the past 3 years. It has been 4.",
              "Correct.",
              "The 3-year rule decides it. It is not a choice.",
              "Every office visit is reported with a visit code.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Coding Scenarios. Use the training code references in this lesson and in the Module 3 practice lesson. Make a table with four columns: scenario, ICD-10-CM, CPT or HCPCS, and your reasoning.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "An established patient returns for essential hypertension follow-up. An EKG is done in the office.",
          "An adult comes in only for a flu shot. (Code the administration; the vaccine itself has a separate product code you would look up in the current CPT book.)",
          "\"Sore throat and fever; rule out strep.\" The rapid strep test is negative, and no final diagnosis is made.",
          "An established patient with type 2 diabetes with hyperglycemia. A fingerstick glucose is done with a meter cleared for home use.",
          "A child's first-ever visit to the practice, for a closed torus fracture of the right distal radius.",
        ],
      },
      {
        type: "callout",
        variant: "info",
        text: "Before you submit, check: scenario 3 uses the uncertain-diagnosis rule, scenario 4 uses the most specific diabetes code, and scenario 5 has laterality and the 7th character and uses a new-patient visit code.",
      },
    ],
  },
];
