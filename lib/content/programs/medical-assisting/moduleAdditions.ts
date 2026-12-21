import { Lesson } from "@/types/lesson";

/**
 * Additional lessons for Module 1 (types of practice and care models) and
 * Module 8 (communication fundamentals). Every patient and practice is
 * invented. No class dates or due dates.
 */

export const module1ExtraLessons: Lesson[] = [
  {
    slug: "types-of-medical-practice",
    title: "Types of Medical Practice and Care Models",
    description:
      "Know the settings where medical assistants work, the specialties you may support and what you would do in each, and the care models changing how practices are paid.",
    duration: "24 min",
    videoUrl: "https://www.youtube.com/embed/qk4Gybdshbg",
    objectives: [
      "Compare private practices, clinics, urgent care, ambulatory surgery centers and telehealth",
      "Match common specialties to the body systems they treat and the MA tasks in each",
      "Explain what a Patient-Centered Medical Home and an Accountable Care Organization are",
      "Describe the MA's role as patient navigator",
    ],
    sections: [
      {
        heading: "Where medical assistants work",
        blocks: [
          {
            type: "scenario",
            role: "You are finishing your Medical Assisting training.",
            text: "You have two interviews: a busy urgent care center and a three-provider cardiology practice. The jobs share a title and very little else. One will have you triaging walk-ins all day; the other will have you running EKGs and holter monitors and calling insurers for authorizations.",
            task: "Know what each setting asks of you, so you can choose well and interview well.",
          },
          {
            type: "table",
            caption: "Common settings",
            columns: ["Setting", "What it is", "What the MA does a lot of"],
            rows: [
              ["Private practice (solo or group)", "One or more providers in their own office, sometimes owned by a hospital system", "Both front and back office: rooming, vitals, scheduling, referrals"],
              ["Clinic or community health center", "Outpatient care, often for a community or a specific need; some are federally qualified health centers (FQHCs) serving underserved areas", "Intake, screenings, patient education, insurance and sliding-fee paperwork"],
              ["Urgent care center", "Walk-in care for problems that are not emergencies", "Fast intake, vitals, point-of-care tests, splinting and wound care set-up"],
              ["Ambulatory surgery center", "Outpatient surgery; patients go home the same day", "Pre-op calls, room turnover, sterile supplies"],
              ["Telehealth", "Care delivered by video, portal or phone", "Connecting patients, checking in, collecting history and readings before the provider joins"],
              ["Mobile health unit", "A clinic in a van or bus that goes to communities", "Screenings, vaccines and outreach"],
            ],
          },
        ],
      },
      {
        heading: "Specialties and what you would do",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Match the specialty",
            prompt: "Drag each specialty to the MA task you would likely do there.",
            items: [
              { id: "s1", text: "Cardiology", match: "Run a 12-lead EKG and apply a Holter monitor" },
              { id: "s2", text: "Obstetrics and gynecology", match: "Set up for a pelvic exam and Pap test" },
              { id: "s3", text: "Endocrinology", match: "Check a fingerstick glucose and review a patient's glucose log" },
              { id: "s4", text: "Orthopedics", match: "Set up for a cast or splint and fit crutches" },
              { id: "s5", text: "Pediatrics", match: "Measure growth and give scheduled vaccines" },
              { id: "s6", text: "Dermatology", match: "Prepare a tray for a skin biopsy" },
            ],
            explanation: "Every specialty uses the core MA skills. What changes is which procedures you set up every day and which body system the questions are about.",
          },
        ],
      },
      {
        heading: "Care models that are changing the job",
        blocks: [
          {
            type: "key-terms",
            terms: [
              { term: "Fee-for-service", definition: "The provider is paid for each service. More visits and tests mean more payment." },
              { term: "Value-based care", definition: "Payment is tied to quality and outcomes, not only to the number of services." },
              { term: "Patient-Centered Medical Home (PCMH)", definition: "A primary care practice that coordinates all of a patient's care through one team, with a focus on prevention and access." },
              { term: "Accountable Care Organization (ACO)", definition: "A group of providers who share responsibility for the quality and cost of care for a group of patients." },
              { term: "Patient navigator", definition: "A team member who helps patients through the system: appointments, referrals, insurance questions and community resources." },
            ],
          },
          {
            type: "paragraph",
            text: "In these models, medical assistants do more than room patients. You may call patients who are due for screenings, track whether referrals were completed, help a patient understand an insurance letter, or connect a family to a food pantry. Those tasks are how a practice shows it is keeping people healthy, which is what value-based payment rewards.",
          },
          {
            type: "knowledge-check",
            question: "A primary care practice coordinates all of a patient's care through one team and is measured on prevention. This is a:",
            options: ["Ambulatory surgery center", "Patient-Centered Medical Home", "Mobile health unit", "Fee-for-service clinic"],
            correctIndex: 1,
            explanation: "That is the definition of a PCMH.",
            optionRationales: ["Surgery centers do same-day surgery.", "Correct.", "A mobile unit is about location, not coordination.", "Fee-for-service is a payment method."],
          },
          {
            type: "knowledge-check",
            question: "Which task is most typical of a medical assistant in an urgent care center?",
            options: ["Pre-op calls for tomorrow's surgeries", "Fast intake and vitals for walk-in patients", "Mailing monthly statements", "Long-term care planning"],
            correctIndex: 1,
            explanation: "Urgent care runs on walk-ins, so quick, accurate intake keeps it moving.",
            optionRationales: ["That is a surgery center task.", "Correct.", "Billing offices handle statements.", "Urgent care treats immediate problems."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Choose two settings from this lesson. For each, write three duties you would expect, one thing that would suit you, and one thing that would be hard. Then write one interview question you would ask an employer in each setting.",
      },
    ],
  },
];

export const module8ExtraLessons: Lesson[] = [
  {
    slug: "communication-fundamentals",
    title: "Communication Fundamentals: Words, Body Language and Patient Needs",
    description:
      "Use the communication cycle on purpose, remove the barriers that block a message, read and send nonverbal signals, and adjust to what a patient is going through.",
    duration: "26 min",
    videoUrl: "https://www.youtube.com/embed/5XJBe0bLR44",
    objectives: [
      "Name the parts of the communication cycle and use feedback to check understanding",
      "Identify physical, environmental and emotional barriers, and remove them",
      "Use space, posture, eye contact and touch appropriately",
      "Apply Maslow's hierarchy and the stages of grief to patient conversations",
      "Recognize common defense mechanisms without judging them",
    ],
    sections: [
      {
        heading: "The message is what they understood",
        blocks: [
          {
            type: "scenario",
            role: "You are a medical assistant at Lakeside Medical Associates.",
            text: "You explain how to prepare for a fasting blood test. The patient nods and says \"okay.\" The next morning he arrives after eating breakfast. He was worried about his job, he had not slept, and \"fasting\" meant something different to him.",
            task: "Make sure the message the patient leaves with is the one you meant to send.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "The communication cycle",
            prompt: "Put the steps in order.",
            items: [
              { id: "c1", text: "The sender has a message" },
              { id: "c2", text: "The sender puts it into words or signals (encoding)" },
              { id: "c3", text: "The message travels through a channel: speech, writing, gesture" },
              { id: "c4", text: "The receiver interprets it (decoding)" },
              { id: "c5", text: "The receiver responds, showing what they understood (feedback)" },
            ],
            explanation: "Feedback is the step that tells you whether it worked. \"Okay\" and a nod are weak feedback. Ask the patient to tell you in their own words what they will do.",
          },
          {
            type: "table",
            caption: "Barriers and what to do about them",
            columns: ["Barrier", "Examples", "What helps"],
            rows: [
              ["Physical", "Hearing loss, pain, fatigue, speech difficulty", "Face the patient, speak clearly, write it down, address pain first"],
              ["Environmental", "Noise, interruptions, no privacy, a rushed schedule", "Move to a quiet room, close the door, slow down"],
              ["Language and health literacy", "Limited English, medical jargon", "Use a qualified interpreter (not family for medical information), plain words, teach-back"],
              ["Emotional", "Fear, grief, anger, worry about money or work", "Acknowledge the feeling before giving information"],
            ],
          },
        ],
      },
      {
        heading: "What your body says",
        blocks: [
          {
            type: "paragraph",
            text: "Patients read your face, posture and tone as closely as your words. An open posture, eye level, and a calm voice tell a nervous patient you have time for them. Crossed arms, looking at the screen while they talk, or standing over a seated patient send the opposite message.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Proxemics", definition: "How people use space. Social conversation usually happens at about 4 to 12 feet; personal distance is closer. Explain before you move into a patient's personal space for an exam or procedure." },
              { term: "Eye contact", definition: "Usually shows attention, but comfort with it varies by culture and person. Follow the patient's lead." },
              { term: "Therapeutic touch", definition: "A hand on the shoulder can comfort, but only when it is welcome. Ask, and respect a no." },
              { term: "Silence", definition: "A pause gives a patient time to think or to say something hard. Do not rush to fill it." },
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "You may hear that \"93% of communication is nonverbal.\" That figure comes from studies of how people judge feelings when words and tone disagree. It does not mean words do not matter. In healthcare, your words and your body language have to say the same thing.",
          },
        ],
      },
      {
        heading: "Meet patients where they are",
        blocks: [
          {
            type: "paragraph",
            text: "Maslow's hierarchy of needs says basic needs come first: food, water, rest and safety, then belonging and self-esteem. A patient in pain, hungry, or afraid for their privacy cannot take in detailed instructions. Make them comfortable and safe first. Kübler-Ross described five stages people may move through after a loss or a serious diagnosis: denial, anger, bargaining, depression and acceptance. They do not always come in order, and a patient's anger is often fear.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Name the defense mechanism",
            prompt: "Drag each term to the patient behavior it describes.",
            items: [
              { id: "m1", text: "Denial", match: "Acts as if a serious diagnosis was never made" },
              { id: "m2", text: "Projection", match: "Accuses staff of being angry when the patient is the one who is angry" },
              { id: "m3", text: "Rationalization", match: "\"I skip my pills because the doctor doesn't really know what he's doing\"" },
              { id: "m4", text: "Displacement", match: "Yells at the receptionist after hearing bad news from the provider" },
            ],
            explanation: "Defense mechanisms help people cope with stress. Recognize them so you do not take them personally, and tell the provider when one is getting in the way of care.",
          },
          {
            type: "knowledge-check",
            question: "A patient nods and says \"okay\" after your instructions. What is the best next step?",
            options: [
              "Move on; he said okay",
              "Ask him to tell you in his own words what he will do",
              "Repeat the instructions louder",
              "Give him a longer handout",
            ],
            correctIndex: 1,
            explanation: "This is teach-back. It shows you what he actually understood, so you can fix gaps before he leaves.",
            optionRationales: ["A nod is not proof of understanding.", "Correct.", "Volume is not the problem.", "More reading does not check understanding."],
          },
          {
            type: "knowledge-check",
            question: "A patient who just learned she has diabetes snaps at you at check-out. What is the most likely explanation, and the best response?",
            options: [
              "She is rude; ask her to leave",
              "She may be in the anger stage of a hard diagnosis; stay calm, acknowledge it, and help her",
              "Ignore her",
              "Tell her other patients have it worse",
            ],
            correctIndex: 1,
            explanation: "Anger is a normal response to bad news. A calm, kind response keeps her connected to care.",
            optionRationales: ["Respond to the feeling first.", "Correct.", "Ignoring feels dismissive.", "Comparisons belittle her experience."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Rewrite the fasting-test instructions from the scenario in plain language (4 to 6 short sentences). Then write the teach-back question you would ask, and list two barriers from this lesson you would check for before you start.",
      },
    ],
  },
];
