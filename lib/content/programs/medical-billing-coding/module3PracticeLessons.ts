import { Lesson } from "@/types/lesson";

/**
 * Module 3 practice lesson: outpatient ICD-10-CM coding from short notes.
 * The codes are a training excerpt checked against the ICD-10-CM code set;
 * real coding always uses the current year's official code set and guidelines.
 * Every patient here is invented. No class dates or due dates.
 */

export const module3PracticeLessons: Lesson[] = [
  {
    slug: "outpatient-diagnosis-coding-practice",
    title: "ICD-10-CM in Practice: Outpatient Scenarios",
    description:
      "Code short outpatient notes the way a coder does: follow the steps, apply the uncertain-diagnosis rule, and code to the highest level of specificity.",
    duration: "30 min",
    videoUrl: "https://www.youtube.com/embed/YuE9tIpN9zU",
    objectives: [
      "Follow the six steps to assign an ICD-10-CM code",
      "Apply Excludes1, Excludes2, NEC, NOS and code-first notes",
      "Code signs and symptoms instead of an uncertain outpatient diagnosis",
      "Use Z codes for encounters that are not illnesses",
      "Add laterality and the 7th character when a code needs them",
    ],
    sections: [
      {
        heading: "A morning of notes",
        blocks: [
          {
            type: "scenario",
            role: "You are a coder at Lakeside Medical Associates.",
            text: "Eight outpatient notes are waiting. One says \"probable UTI, culture pending.\" One says \"torus fracture, right distal radius, initial visit.\" One is a routine physical with nothing wrong. Each needs a different kind of code, and one wrong habit, such as coding the \"probable\" diagnosis, would put a condition on a patient's record that nobody confirmed.",
            task: "Code each note from the documentation only, using the same steps every time.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "The steps to assign a code",
            prompt: "Put the steps in the order a coder follows them.",
            items: [
              { id: "s1", text: "Read the whole note and find the reason for the visit" },
              { id: "s2", text: "Look up the main term, usually the condition, in the Alphabetic Index" },
              { id: "s3", text: "Follow subterms and cross-references such as \"see\" and \"see also\"" },
              { id: "s4", text: "Verify the code in the Tabular List" },
              { id: "s5", text: "Read every instructional note at the chapter, block, category and code level" },
              { id: "s6", text: "Assign the code to the highest specificity, with every required character" },
            ],
            explanation:
              "Never code from the Alphabetic Index alone. The Tabular List holds the notes that change the answer, such as a required 7th character or an Excludes1.",
          },
        ],
      },
      {
        heading: "Conventions that change the answer",
        blocks: [
          {
            type: "key-terms",
            terms: [
              { term: "Excludes1", definition: "\"Not coded here.\" The two conditions are generally not reported together." },
              { term: "Excludes2", definition: "\"Not included here.\" The other condition is not part of this code, but the patient can have both, so both may be coded." },
              { term: "Code first / Use additional code", definition: "Another code is needed, and the note tells you which one is listed first." },
              { term: "NEC (not elsewhere classifiable)", definition: "The provider was specific, but there is no more specific code." },
              { term: "NOS (not otherwise specified)", definition: "The documentation lacks detail. It means \"unspecified.\"" },
              { term: "7th character", definition: "Some codes need one, such as A for the initial encounter. If the code is shorter than six characters, fill the empty places with the placeholder X." },
            ],
          },
          {
            type: "table",
            caption: "Outpatient rules to remember",
            columns: ["Rule", "In practice"],
            rows: [
              ["The first-listed diagnosis is the main reason for the visit", "List it first on the claim"],
              ["Do not code an uncertain diagnosis", "\"Probable,\" \"suspected,\" \"rule out\" and \"questionable\" mean you code the signs and symptoms instead"],
              ["Do not code symptoms that are a routine part of a confirmed diagnosis", "Strep throat confirmed: code the strep, not also the sore throat"],
              ["Z codes report encounters that are not illnesses", "Immunization (Z23), routine adult physical (Z00.00 or Z00.01)"],
              ["External cause codes describe how an injury happened", "They are never listed first"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "The uncertain-diagnosis rule is the reverse in the hospital. For inpatients, a diagnosis documented as probable or suspected at discharge may be coded as if it were confirmed. This lesson is about outpatient visits only.",
          },
        ],
      },
      {
        heading: "Diagnosis or symptoms?",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "What would you code?",
            prompt: "For each outpatient note, decide whether you code the diagnosis named, or the signs and symptoms instead.",
            buckets: [
              { id: "dx", label: "Code the diagnosis" },
              { id: "sx", label: "Code the signs and symptoms" },
            ],
            items: [
              { id: "n1", text: "\"Positive rapid strep. Diagnosis: strep pharyngitis.\"", bucket: "dx" },
              { id: "n2", text: "\"Chest pain, rule out angina.\"", bucket: "sx" },
              { id: "n3", text: "\"Probable urinary tract infection; culture pending.\"", bucket: "sx" },
              { id: "n4", text: "\"Type 2 diabetes without complications, stable.\"", bucket: "dx" },
              { id: "n5", text: "\"Headache, suspected migraine.\"", bucket: "sx" },
              { id: "n6", text: "\"Essential hypertension, continue current medication.\"", bucket: "dx" },
              { id: "n7", text: "\"Fever and cough, questionable pneumonia; X-ray ordered.\"", bucket: "sx" },
              { id: "n8", text: "\"X-ray confirms torus fracture of the right distal radius; initial visit.\"", bucket: "dx" },
            ],
            explanation:
              "Look for the qualifier. Rule out, probable, suspected and questionable all mean the provider has not confirmed it yet, so the symptoms are what you can support.",
          },
          {
            type: "table",
            caption: "Training code reference (an excerpt; always use the current official code set)",
            columns: ["Code", "Description"],
            rows: [
              ["E11.9", "Type 2 diabetes mellitus without complications"],
              ["E11.65", "Type 2 diabetes mellitus with hyperglycemia"],
              ["I10", "Essential (primary) hypertension"],
              ["J02.0", "Streptococcal pharyngitis"],
              ["R05.9", "Cough, unspecified"],
              ["R07.0", "Pain in throat"],
              ["R07.9", "Chest pain, unspecified"],
              ["R30.0", "Dysuria"],
              ["R50.9", "Fever, unspecified"],
              ["R51.9", "Headache, unspecified"],
              ["S52.521A", "Torus fracture of lower end of right radius, initial encounter for closed fracture"],
              ["S52.522A", "Torus fracture of lower end of left radius, initial encounter for closed fracture"],
              ["Z00.00", "Encounter for general adult medical examination without abnormal findings"],
              ["Z00.01", "Encounter for general adult medical examination with abnormal findings"],
              ["Z23", "Encounter for immunization"],
            ],
          },
        ],
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "knowledge-check",
            question: "A patient has type 2 diabetes with hyperglycemia. Which code is most specific?",
            options: ["E11.9", "E11.65", "R50.9", "I10"],
            correctIndex: 1,
            explanation: "E11.65 names both the diabetes type and the complication. E11.9 says there are no complications, which is not true here.",
            optionRationales: [
              "E11.9 is for type 2 diabetes without complications. Hyperglycemia is documented.",
              "Correct. Always code to the highest specificity the note supports.",
              "R50.9 is a fever code.",
              "I10 is essential hypertension.",
            ],
          },
          {
            type: "knowledge-check",
            question: "An 8-year-old is seen for the first time for a closed torus fracture of the LEFT distal radius. Which code?",
            options: ["S52.522", "S52.521A", "S52.522A", "R07.9"],
            correctIndex: 2,
            explanation: "Left side is 2 in this category, and A marks the initial encounter for a closed fracture. The code is not complete without the 7th character.",
            optionRationales: [
              "This code is missing its required 7th character.",
              "The 1 in the 6th place is the right side. The note says left.",
              "Correct. Laterality and the 7th character are both there.",
              "R07.9 is chest pain.",
            ],
          },
          {
            type: "knowledge-check",
            question: "An outpatient note says: \"Cough, suspected bronchitis.\" What do you code?",
            options: ["The bronchitis code", "R05.9 (cough)", "No code at all", "J02.0"],
            correctIndex: 1,
            explanation: "\"Suspected\" means the bronchitis is not confirmed. In an outpatient visit, you code the symptom the provider documented.",
            optionRationales: [
              "Coding an unconfirmed diagnosis puts a condition on the record that nobody confirmed.",
              "Correct.",
              "Every visit needs a diagnosis code. The cough is documented, so code it.",
              "J02.0 is strep throat, which the note does not mention.",
            ],
          },
          {
            type: "knowledge-check",
            question: "An adult comes in for a routine physical, and no problems are found. Which code is listed first?",
            options: ["Z23", "Z00.01", "Z00.00", "R50.9"],
            correctIndex: 2,
            explanation: "Z00.00 is the routine adult exam with no abnormal findings. If the provider had found a problem, Z00.01 would be used, plus a code for the finding.",
            optionRationales: [
              "Z23 is for an immunization encounter.",
              "Z00.01 is for an exam with abnormal findings. None were found.",
              "Correct.",
              "Nothing in the note mentions a fever.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Code these four notes with the training code reference. For each one, write the code or codes and one sentence explaining your choice.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "\"Burning on urination. Probable UTI. Culture sent.\"",
          "\"Established patient, essential hypertension, blood pressure controlled. Continue medication.\"",
          "\"Sore throat and fever for two days. Rapid strep negative. No final diagnosis yet.\"",
          "\"Adult here for a routine physical. Exam normal.\"",
        ],
      },
      {
        type: "callout",
        variant: "info",
        text: "Answer check: the first note is coded R30.0, because the UTI is only probable. The third is R07.0 and R50.9.",
      },
    ],
  },
];
