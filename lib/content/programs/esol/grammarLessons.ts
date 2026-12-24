import { Lesson } from "@/types/lesson";

/**
 * Module 3: Grammar Basics for Work.
 *
 * Short grammar lessons for English learners, written with workplace and
 * healthcare examples: parts of speech, capitalization and punctuation.
 * Every name and workplace is invented. No class dates or due dates.
 */

const SENTENCE_SKILLS = "/eng0300/writing-lab/sentence-skills";

export const grammarLessons: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "parts-of-speech",
    title: "Parts of Speech",
    description:
      "Learn the eight kinds of words in English, find each one in a real work sentence, and use them to fix common mistakes.",
    duration: "24 min",
    videoUrl: "https://www.youtube.com/embed/BsCfHu_rth4",
    objectives: [
      "Name the eight parts of speech",
      "Find the noun, verb and adjective in a sentence",
      "Choose the right pronoun",
      "Use prepositions of time and place: in, on, at",
    ],
    sections: [
      {
        heading: "Every word has a job",
        blocks: [
          {
            type: "scenario",
            role: "You work at the front desk of a clinic.",
            text: "You write a note for your supervisor: \"The patient call. She need new appointment on Monday at morning.\" Your supervisor understands, but the note does not look professional.",
            task: "Know the job of each word, so your sentences are clear and correct.",
          },
          {
            type: "table",
            caption: "The eight parts of speech",
            columns: ["Part", "Job", "Example in a sentence"],
            rows: [
              ["Noun", "A person, place, thing or idea", "The patient called the clinic."],
              ["Pronoun", "Takes the place of a noun", "She called it this morning."],
              ["Verb", "An action or a state", "She needs a new appointment."],
              ["Adjective", "Describes a noun", "She needs a new appointment."],
              ["Adverb", "Describes a verb, adjective or another adverb", "She called again quickly."],
              ["Preposition", "Shows time, place or direction", "The appointment is on Monday at 9:00."],
              ["Conjunction", "Joins words or sentences", "She called, and I booked her."],
              ["Interjection", "Shows feeling", "Oh, I forgot the form!"],
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Noun, verb or adjective?",
            prompt: "Sort each word from this sentence: \"The busy nurse checked the patient's high blood pressure.\"",
            buckets: [
              { id: "n", label: "Noun" },
              { id: "v", label: "Verb" },
              { id: "a", label: "Adjective" },
            ],
            items: [
              { id: "w1", text: "nurse", bucket: "n" },
              { id: "w2", text: "checked", bucket: "v" },
              { id: "w3", text: "busy", bucket: "a" },
              { id: "w4", text: "pressure", bucket: "n" },
              { id: "w5", text: "high", bucket: "a" },
            ],
            explanation: "\"Busy\" describes the nurse and \"high\" describes the pressure, so they are adjectives. \"Checked\" is the action.",
          },
        ],
      },
      {
        heading: "Articles and word families",
        blocks: [
          {
            type: "paragraph",
            text: "Two of the most common problems in work writing are small words (a, an, the) and using the wrong form of a word, such as \"careful\" when you need \"carefully.\"",
          },
          {
            type: "table",
            caption: "A, an and the",
            columns: ["Use", "When", "Example"],
            rows: [
              [
                "a",
                "One thing, not a specific one, before a consonant sound",
                "She needs a new appointment. Please fill out a form.",
              ],
              [
                "an",
                "One thing, not a specific one, before a vowel sound",
                "an X-ray, an hour, an email",
              ],
              [
                "the",
                "A specific thing the reader knows",
                "The doctor is ready. Please sign the form I gave you.",
              ],
              [
                "no article",
                "General plurals and things you do not count",
                "Patients must bring ID. Insurance is required.",
              ],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Listen to the sound, not the letter: \"an hour\" (the h is silent), but \"a uniform\" (it starts with a \"you\" sound).",
          },
          {
            type: "table",
            caption: "Word families",
            columns: ["Noun", "Verb", "Adjective", "Adverb"],
            rows: [
              ["care", "care", "careful", "carefully"],
              ["payment", "pay", "paid", "—"],
              ["information", "inform", "informative", "—"],
              ["safety", "—", "safe", "safely"],
              ["completion", "complete", "complete", "completely"],
            ],
          },
          {
            type: "worked-example",
            title: "Choose the right form",
            task: "\"Please read the form ___ and sign it.\" Which word: careful or carefully?",
            steps: [
              {
                move: "Find what the blank describes: how you read",
                why: "It describes the action, the verb \"read.\"",
              },
              {
                move: "A word that describes a verb is an adverb",
                why: "Adverbs often end in -ly.",
              },
              {
                move: "Choose \"carefully\"",
                why: "\"Careful\" is an adjective; it describes a noun: \"a careful worker.\"",
              },
            ],
            result: "\"Please read the form carefully and sign it.\"",
            takeaway: "Ask what the word describes. A noun needs an adjective; a verb needs an adverb.",
          },
        ],
      },
      {
        heading: "Fix the note",
        blocks: [
          {
            type: "table",
            caption: "Common mistakes and fixes",
            columns: ["You wrote", "Write this", "Why"],
            rows: [
              ["The patient call.", "The patient called.", "Past action: add -ed"],
              ["She need", "She needs", "He, she and it take -s in the present"],
              ["need new appointment", "needs a new appointment", "One countable thing needs \"a\" or \"an\""],
              ["on Monday at morning", "on Monday morning", "Use \"on\" for days; \"in the morning\" alone"],
            ],
          },
          {
            type: "table",
            caption: "In, on, at",
            columns: ["Word", "Time", "Place"],
            rows: [
              ["in", "months, years, parts of the day: in May, in 2026, in the morning", "inside a space: in the waiting room"],
              ["on", "days and dates: on Monday, on June 3", "a surface or street: on the desk, on Main Street"],
              ["at", "clock times: at 9:00, at noon", "a specific point: at the front desk"],
            ],
          },
          {
            type: "knowledge-check",
            question: "Choose the correct sentence.",
            options: [
              "The doctor see patients in Tuesday.",
              "The doctor sees patients on Tuesday.",
              "The doctor seeing patients at Tuesday.",
              "The doctor see patients on Tuesday.",
            ],
            correctIndex: 1,
            explanation: "\"The doctor\" is he or she, so the verb takes -s. Days use \"on.\"",
            optionRationales: [
              "Two errors: \"see\" and \"in.\"",
              "Correct.",
              "\"Seeing\" needs \"is,\" and days use \"on.\"",
              "\"See\" needs -s.",
            ],
          },
          {
            type: "knowledge-check",
            question: "\"Ms. Ruiz called. ___ wants to change ___ appointment.\"",
            options: ["Her, she", "She, her", "She, she", "Her, her"],
            correctIndex: 1,
            explanation: "\"She\" is the subject. \"Her\" shows the appointment belongs to her.",
            optionRationales: ["The subject must be \"she.\"", "Correct.", "Ownership uses \"her.\"", "The subject must be \"she.\""],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Rewrite the note from the scenario correctly. Then write three sentences about your own work or school day: one with \"in,\" one with \"on\" and one with \"at.\" Underline the verb in each sentence.",
      },
      {
        type: "link",
        href: SENTENCE_SKILLS,
        label: "More practice: Sentence Skills",
        description: "Short grammar warm-ups with instant feedback.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "capitalization",
    title: "Capitalization",
    description:
      "Know when a word starts with a capital letter, especially names, titles, places, days and the names of medicines and companies.",
    duration: "25 min",
    videoUrl: "https://www.youtube.com/embed/EZ1vSA7rlmc",
    objectives: [
      "Capitalize the first word of a sentence and the word \"I\"",
      "Capitalize names of people, places, companies, days and months",
      "Capitalize a title before a name, but not alone",
      "Write brand-name and generic medicines correctly",
    ],
    sections: [
      {
        heading: "Capital letters carry meaning",
        blocks: [
          {
            type: "scenario",
            role: "You are writing an email to a coworker.",
            text: "You type: \"dr. patel will see mrs. lee on friday at brooklyn community clinic.\" Every word is spelled correctly, but the email looks careless, and it is harder to read.",
            task: "Use capital letters the way English readers expect.",
          },
          {
            type: "table",
            caption: "Capitalize these",
            columns: ["Rule", "Example"],
            rows: [
              ["The first word of a sentence", "Please call the patient."],
              ["The word \"I\"", "I booked the appointment."],
              ["Names of people", "Maria Lopez"],
              ["A title before a name", "Dr. Patel, Ms. Lee"],
              ["Days, months and holidays", "Friday, March, Labor Day"],
              ["Places, streets and buildings", "Brooklyn, Main Street, Northstar Hospital"],
              ["Companies and organizations", "Kestrel Health Plan"],
              ["Languages and nationalities", "Spanish, Haitian, Bengali"],
              ["Brand-name medicines", "Tylenol (the generic name, acetaminophen, is lowercase)"],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Do not capitalize a title when it is used alone: \"The doctor is running late,\" but \"Dr. Patel is running late.\" Seasons are lowercase too: spring, summer, fall, winter.",
          },
        ],
      },
      {
        heading: "Capitals in work writing",
        blocks: [
          {
            type: "paragraph",
            text: "Most capital letter mistakes at work happen in the same few places: medical words, job titles, email subject lines and abbreviations. Learn these and your notes and emails will look careful.",
          },
          {
            type: "table",
            caption: "Capital or not?",
            columns: ["Word or phrase", "Write it", "Why"],
            rows: [
              [
                "diabetes, asthma, high blood pressure",
                "lowercase",
                "Most illness names are ordinary nouns",
              ],
              [
                "Parkinson's disease, Down syndrome",
                "Capital on the person's name only",
                "Named after a person; \"disease\" and \"syndrome\" stay lowercase",
              ],
              [
                "the billing department / the Billing Department of Kestrel Health Plan",
                "lowercase when general, capitals when it is the official name",
                "Only proper names get capitals",
              ],
              [
                "front desk supervisor / Supervisor Grant",
                "lowercase alone, capital before a name",
                "The same rule as Dr. and Ms.",
              ],
              [
                "DOB, ID, NY, ER, MRN",
                "all capitals",
                "Abbreviations made from first letters are written in capitals",
              ],
              ["Apt. 4B, Suite 210", "Capital on Apt. and Suite", "Part of an address"],
            ],
          },
          {
            type: "worked-example",
            title: "Fix the email from the scenario",
            task: "\"dr. patel will see mrs. lee on friday at brooklyn community clinic.\"",
            steps: [
              {
                move: "Capitalize the first word: \"Dr.\"",
                why: "Every sentence starts with a capital, and Dr. is a title before a name.",
              },
              {
                move: "Capitalize the names: \"Patel\", \"Lee\"",
                why: "Names of people always take capitals.",
              },
              {
                move: "Capitalize the title: \"Mrs.\"",
                why: "A title before a name is capitalized.",
              },
              {
                move: "Capitalize the day: \"Friday\"",
                why: "Days of the week are always capitalized.",
              },
              {
                move: "Capitalize every word of the clinic's name: \"Brooklyn Community Clinic\"",
                why: "It is the official name of a place.",
              },
            ],
            result: "\"Dr. Patel will see Mrs. Lee on Friday at Brooklyn Community Clinic.\"",
            takeaway: "Ask two questions about each word: does it start the sentence, and is it the name of one specific person, place, day or organization?",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Do not type a whole message in capital letters. In email and chat, ALL CAPITALS reads as shouting, and it is harder to read. Do not capitalize every important word in a sentence either: \"Please Bring Your Insurance Card\" looks like a mistake.",
          },
        ],
      },
      {
        heading: "Capitals in titles and headings",
        blocks: [
          {
            type: "paragraph",
            text: "Titles of books, articles, reports and email subjects follow one of two styles. Title case capitalizes most words. Sentence case capitalizes only the first word and names, the same as a sentence. Your workplace or instructor may prefer one. The important thing is to use one style consistently."
          },
          {
            type: "table",
            caption: "Two styles for the same title",
            columns: [
              "Style",
              "Example"
            ],
            rows: [
              [
                "Title case",
                "How to Prepare for Your First Day at Work"
              ],
              [
                "Sentence case",
                "How to prepare for your first day at work"
              ]
            ]
          },
          {
            type: "list",
            items: [
              "In title case, capitalize the first and last word, and nouns, verbs, adjectives and adverbs.",
              "In most title case styles, short words like a, an, the, and, but, or, in, on, at, to and of stay lowercase unless they are first or last.",
              "Names keep their capitals in both styles: \"Meeting with Dr. Patel in Brooklyn.\""
            ]
          },
          {
            type: "worked-example",
            title: "Fixing a report title",
            task: "A coworker typed the title of a report as \"monthly safety report for the brooklyn office\".",
            steps: [
              {
                move: "Choose the style: the office uses title case for reports.",
                why: "Consistency matters more than which style you choose."
              },
              {
                move: "Capitalize the first word and the main words: Monthly, Safety, Report, Office.",
                why: "These are the nouns and adjectives."
              },
              {
                move: "Keep the short words lowercase: for, the.",
                why: "They are not first or last."
              },
              {
                move: "Capitalize the place name: Brooklyn.",
                why: "A name is always capitalized."
              }
            ],
            result: "Monthly Safety Report for the Brooklyn Office",
            takeaway: "Pick one style for titles and use it every time."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Capital or lowercase?",
            prompt: "Sort each word as it would appear in the middle of a sentence.",
            buckets: [
              { id: "cap", label: "Capital letter" },
              { id: "low", label: "Lowercase" },
            ],
            items: [
              { id: "c1", text: "monday", bucket: "cap" },
              { id: "c2", text: "doctor (alone, no name)", bucket: "low" },
              { id: "c3", text: "spanish", bucket: "cap" },
              { id: "c4", text: "winter", bucket: "low" },
              { id: "c5", text: "brooklyn", bucket: "cap" },
              { id: "c6", text: "acetaminophen", bucket: "low" },
            ],
            explanation: "Days, languages and places are always capitalized. Seasons, a title used alone and generic medicine names are lowercase.",
          },
          {
            type: "knowledge-check",
            question: "Which sentence is correct?",
            options: [
              "dr. Patel will see mrs. Lee on friday.",
              "Dr. Patel will see Mrs. Lee on Friday.",
              "Dr. patel Will see Mrs. lee on Friday.",
              "DR. PATEL will see MRS. LEE on Friday.",
            ],
            correctIndex: 1,
            explanation: "Titles before names, names and days are capitalized. Other words are not.",
            optionRationales: ["Titles and the day need capitals.", "Correct.", "Names need capitals; \"will\" does not.", "All capitals reads like shouting."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Fix the email from the scenario. Then write a short email (3 to 4 sentences) to a coworker about a meeting. Include a person's name with a title, a day, a month and a place.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "punctuation",
    title: "Punctuation",
    description:
      "Use periods, question marks, commas, apostrophes and colons so your messages are clear and professional.",
    duration: "24 min",
    videoUrl: "https://www.youtube.com/embed/vW-q3y5LQ-0",
    objectives: [
      "End sentences with a period or a question mark",
      "Use commas in lists, dates, addresses and after an introduction",
      "Use apostrophes for ownership and contractions",
      "Fix run-on sentences",
    ],
    sections: [
      {
        heading: "Small marks, big difference",
        blocks: [
          {
            type: "scenario",
            role: "You are leaving a written message for a nurse.",
            text: "You write: \"patient in room 4 says shes dizzy her pressure is low call the doctor\" The nurse has to read it twice to understand it, and she is busy.",
            task: "Punctuate so a busy reader understands the message the first time.",
          },
          {
            type: "table",
            caption: "The marks you will use most",
            columns: ["Mark", "Use", "Example"],
            rows: [
              ["Period .", "Ends a statement", "The patient is in room 4."],
              ["Question mark ?", "Ends a question", "Is the patient in room 4?"],
              ["Comma ,", "Separates items in a list", "Bring your card, ID and medicine list."],
              ["Comma ,", "After an introduction", "In the morning, she felt dizzy."],
              ["Comma ,", "In dates and addresses", "June 3, 2026; Brooklyn, NY"],
              ["Apostrophe '", "Ownership", "the patient's chart"],
              ["Apostrophe '", "Contraction (two words joined)", "she's = she is; don't = do not"],
              ["Colon :", "Before a list or a time", "Bring three things: your card, ID and list. 9:30"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "\"Its\" and \"it's\" are different. \"It's\" means \"it is.\" \"Its\" shows ownership: \"The clinic changed its hours.\" If you can say \"it is,\" use the apostrophe.",
          },
        ],
      },
      {
        heading: "Fix the run-on",
        blocks: [
          {
            type: "paragraph",
            text: "A run-on sentence joins two complete sentences with no punctuation. Fix it with a period, or with a comma and a joining word such as and, but or so.",
          },
          {
            type: "table",
            caption: "Three ways to fix a run-on",
            columns: ["Run-on", "Fixed"],
            rows: [
              ["She is dizzy her pressure is low", "She is dizzy. Her pressure is low."],
              ["She is dizzy her pressure is low", "She is dizzy, and her pressure is low."],
              ["I called the patient he did not answer", "I called the patient, but he did not answer."],
            ],
          },
        ],
      },
      {
        heading: "Punctuation in messages and notes",
        blocks: [
          {
            type: "table",
            caption: "More marks you will use at work",
            columns: ["Use", "Example"],
            rows: [
              [
                "A comma after a person's name when you speak to them",
                "Maria, please call the patient in room 4.",
              ],
              [
                "A colon before a list",
                "Bring three things: your card, your ID and your medicine list.",
              ],
              [
                "Quotation marks around a person's exact words",
                "The patient said, \"I feel dizzy when I stand up.\"",
              ],
              ["Times with a colon, and a.m. or p.m.", "The appointment is at 9:30 a.m."],
              ["Hyphens in phone numbers", "Call 718-555-0142."],
            ],
          },
          {
            type: "worked-example",
            title: "Fix the message from the scenario",
            task: "\"patient in room 4 says shes dizzy her pressure is low call the doctor\"",
            steps: [
              {
                move: "Capitalize the first word and the room: \"Patient in Room 4\"",
                why: "Sentences start with a capital. Many offices also capitalize room names.",
              },
              {
                move: "Add the apostrophe: \"she's\"",
                why: "\"She's\" is short for \"she is.\"",
              },
              {
                move: "End the first sentence after \"dizzy\" with a period",
                why: "\"Patient in Room 4 says she's dizzy\" is a complete sentence.",
              },
              {
                move: "Make \"Her pressure is low.\" its own sentence",
                why: "It is a second complete idea.",
              },
              {
                move: "Add \"Please\" and end with a period: \"Please call the doctor.\"",
                why: "A request in a note is clearer and more polite with please.",
              },
            ],
            result: "\"Patient in Room 4 says she's dizzy. Her pressure is low. Please call the doctor.\"",
            takeaway: "Read your message once before you send it. Each complete idea gets its own sentence.",
          },
          {
            type: "tip",
            text: "Use one exclamation point at most, and only for real urgency. \"Call now!!!\" looks unprofessional; \"Urgent: please call the doctor now.\" is clear and calm.",
          },
        ],
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Correct or not?",
            prompt: "Sort each sentence.",
            buckets: [
              { id: "ok", label: "Correct" },
              { id: "no", label: "Needs a fix" },
            ],
            items: [
              { id: "p1", text: "The patient's daughter is here.", bucket: "ok" },
              { id: "p2", text: "The patients daughter is here.", bucket: "no" },
              { id: "p3", text: "Please bring your card, ID and medicine list.", bucket: "ok" },
              { id: "p4", text: "I called the pharmacy they said it is ready.", bucket: "no" },
              { id: "p5", text: "The clinic changed it's hours.", bucket: "no" },
              { id: "p6", text: "Is the doctor in today?", bucket: "ok" },
            ],
            explanation: "\"Patients\" needs an apostrophe for ownership. The pharmacy sentence is a run-on. \"It's\" should be \"its\" because it shows ownership.",
          },
          {
            type: "knowledge-check",
            question: "Choose the correct message.",
            options: [
              "patient in room 4 says shes dizzy her pressure is low",
              "Patient in room 4 says she's dizzy. Her pressure is low. Please call the doctor.",
              "Patient, in room 4, says, shes dizzy, her pressure is low.",
              "Patient in room 4 says she's dizzy her pressure is low please call the doctor",
            ],
            correctIndex: 1,
            explanation: "Capital letters start each sentence, \"she's\" has its apostrophe, and periods separate the three ideas.",
            optionRationales: [
              "No capitals, no apostrophe, no end punctuation.",
              "Correct.",
              "Too many commas, and \"shes\" needs an apostrophe.",
              "A run-on with no periods.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Rewrite the message from the scenario with correct punctuation. Then write a three-sentence message to a coworker that uses a list with commas, one apostrophe for ownership, and a question.",
      },
      {
        type: "link",
        href: SENTENCE_SKILLS,
        label: "More practice: Sentence Skills",
        description: "Short grammar warm-ups with instant feedback.",
      },
    ],
  },
];
