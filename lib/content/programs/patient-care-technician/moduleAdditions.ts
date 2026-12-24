import { Lesson } from "@/types/lesson";

/**
 * Additional Patient Care Technician lessons: the healthcare system and care
 * team, law and patient rights at the bedside, therapeutic communication
 * (Module 1), and regulation, safety and compliance (Module 2). Every patient
 * and facility is invented for training. No class dates or due dates.
 */

export const module1ExtraLessons: Lesson[] = [
  /* ------------------------------------------------------------------ 3 */
  {
    slug: "healthcare-system-and-care-team",
    title: "The Healthcare System and Your Care Team",
    description:
      "Map the system you are entering: levels of care, settings, who is on the team and what each person does, and where a PCT's scope begins and ends.",
    duration: "29 min",
    videoUrl: "https://www.youtube.com/embed/fBMsBVGXsEc",
    objectives: [
      "Name the four players in U.S. health care: patients, providers, payers and regulators",
      "Tell primary, secondary and tertiary care apart, and inpatient from outpatient",
      "Describe the roles of the physician, PA, NP, RN, LPN, CNA, PCT and MA",
      "Match specialists to the body systems they treat",
      "Decide whether a task is within a PCT's scope",
    ],
    sections: [
      {
        heading: "A map of the system",
        blocks: [
          {
            type: "scenario",
            role: "You are starting as a PCT on a medical-surgical unit at Northstar Training Hospital.",
            text: "In your first hour you meet a hospitalist, two RNs, an LPN, a respiratory therapist, a case manager and a pharmacist. A patient asks you why his own doctor sent him \"to a different doctor, who sent me here.\" You want to explain, and you want to know who to go to for what.",
            task: "Learn who does what, where care happens, and where your role fits.",
          },
          {
            type: "table",
            caption: "Four players",
            columns: ["Player", "Who", "Role"],
            rows: [
              ["Patients", "The people receiving care", "Everything should center on them"],
              ["Providers", "Physicians, NPs, PAs, hospitals, clinics", "Deliver care"],
              ["Payers", "Private insurers, Medicare, Medicaid, patients themselves", "Pay for care"],
              ["Regulators", "Government agencies and accrediting bodies", "Set and enforce the rules for safety, quality and privacy"],
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Which level of care?",
            prompt: "Sort each example.",
            buckets: [
              { id: "p", label: "Primary" },
              { id: "s", label: "Secondary" },
              { id: "t", label: "Tertiary" },
            ],
            items: [
              { id: "l1", text: "A yearly checkup with a family doctor", bucket: "p" },
              { id: "l2", text: "A flu visit at a neighborhood clinic", bucket: "p" },
              { id: "l3", text: "A cardiology visit after a referral", bucket: "s" },
              { id: "l4", text: "A routine gallbladder surgery at a community hospital", bucket: "s" },
              { id: "l5", text: "A heart transplant at a major medical center", bucket: "t" },
              { id: "l6", text: "Care in a burn unit", bucket: "t" },
            ],
            explanation:
              "Primary care is the first point of contact. Secondary care is specialist care, usually after a referral. Tertiary care is highly specialized and usually happens in large medical centers. That is the path the patient in the scenario followed.",
          },
        ],
      },
      {
        heading: "The care team",
        blocks: [
          {
            type: "table",
            caption: "Who does what",
            columns: ["Role", "Main work", "Who the PCT reports to them about"],
            rows: [
              ["Physician (MD or DO)", "Diagnoses, prescribes, performs procedures", "Through the RN, unless it is an emergency"],
              ["Nurse practitioner (NP), physician assistant (PA)", "Examine, diagnose, order tests, prescribe", "Through the RN"],
              ["Registered nurse (RN)", "Plans and gives care, assesses patients, delegates tasks to you", "Directly: your usual first stop"],
              ["Licensed practical nurse (LPN)", "Basic nursing care under an RN", "As your unit assigns"],
              ["CNA and PCT", "Daily needs, vital signs, specimens; PCTs often also do EKGs and phlebotomy", "Peers"],
              ["Therapists, pharmacists, case managers", "Breathing, movement, medications, discharge planning", "Through the RN"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Scope of practice is set by state law, your training and credential, and your facility's policy. A PCT does not diagnose, prescribe, or give most medications. If you were not trained to do a task, or you are not sure you are allowed, stop and ask the RN. \"The nurse told me to\" does not make an out-of-scope task safe or legal.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Which specialist?",
            prompt: "Drag each specialist to what they treat.",
            items: [
              { id: "sp1", text: "Nephrologist", match: "Kidneys" },
              { id: "sp2", text: "Pulmonologist", match: "Lungs and breathing" },
              { id: "sp3", text: "Gastroenterologist", match: "Stomach and intestines" },
              { id: "sp4", text: "Neurologist", match: "Brain, spinal cord and nerves" },
              { id: "sp5", text: "Oncologist", match: "Cancer" },
              { id: "sp6", text: "Orthopedist", match: "Bones, joints and muscles" },
            ],
            explanation: "You will see these names on orders, consult notes and the patient's whiteboard every day.",
          },
          {
            type: "knowledge-check",
            question: "A patient asks you, \"Is this lump on my neck cancer?\" What do you say?",
            options: [
              "\"I've seen a lot of these; it's probably nothing.\"",
              "\"I can't tell you that, but I'll let your nurse know you're worried so the provider can talk with you.\"",
              "\"Yes, it might be.\"",
              "Change the subject",
            ],
            correctIndex: 1,
            explanation: "Diagnosing is outside your scope. Acknowledge the worry and pass it to the RN.",
            optionRationales: [
              "That is a guess, and it is false reassurance.",
              "Correct.",
              "That is a diagnosis, and it may frighten the patient for no reason.",
              "Ignoring the question leaves the patient worried and alone.",
            ],
          },
        ],
      },
      {
        heading: "Accepting a delegated task",
        blocks: [
          {
            type: "paragraph",
            text: "Nurses delegate tasks to PCTs every shift. Delegation works only when both people check that the task fits. Many nursing programs teach five rights of delegation, and they are a good check for the person receiving a task too."
          },
          {
            type: "table",
            caption: "The five rights of delegation",
            columns: [
              "Right",
              "Ask yourself"
            ],
            rows: [
              [
                "Right task",
                "Is this within my training and my facility's PCT job description?"
              ],
              [
                "Right circumstance",
                "Is the patient stable enough for me to do it?"
              ],
              [
                "Right person",
                "Have I been trained and checked off on it?"
              ],
              [
                "Right direction and communication",
                "Do I know exactly what to do and what to report?"
              ],
              [
                "Right supervision",
                "Do I know who to call if something changes?"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "A task you should not accept",
            task: "A busy nurse asks you to give a fictional patient, Mr. Okafor, his 10 AM pills while she handles an emergency.",
            steps: [
              {
                move: "Recognize that giving medications is outside a PCT's scope in most settings.",
                why: "Scope is set by state law, training and facility policy, not by how busy the floor is."
              },
              {
                move: "Say so clearly and respectfully: \"I'm not allowed to give medications. Can I take his vitals or get the charge nurse?\"",
                why: "Offering what you can do keeps care moving."
              },
              {
                move: "Tell the charge nurse if the medication is time-sensitive.",
                why: "Someone licensed needs to know it is waiting."
              },
              {
                move: "Document only what you actually did.",
                why: "You are accountable for your own tasks."
              }
            ],
            result: "Mr. Okafor gets his medication from a licensed nurse, and you stayed within your scope.",
            takeaway: "Saying no to a task outside your scope protects the patient and you."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "In 3 to 4 plain sentences, explain to the patient in the scenario why his care moved from his own doctor to a specialist to the hospital. Then list three tasks from your own training that are within a PCT's scope, and two that are not.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "law-rights-and-privacy-at-the-bedside",
    title: "Law, Patient Rights and Privacy at the Bedside",
    description:
      "The legal lines a PCT meets every shift: consent and refusal, restraint, negligence, HIPAA in a shared room, mandatory reports, and advance directives.",
    duration: "28 min",
    videoUrl: "https://www.youtube.com/embed/mfJHRWgaXL8",
    objectives: [
      "Recognize assault, battery and false imprisonment at the bedside",
      "Respect a patient's right to refuse care, and report it",
      "Apply the four D's of negligence",
      "Protect privacy in shared rooms, hallways and on the phone",
      "Know what must be reported, and what a DNR or MOLST means for you",
    ],
    sections: [
      {
        heading: "When the patient says no",
        blocks: [
          {
            type: "scenario",
            role: "You are the PCT for six patients on a medical-surgical unit.",
            text: "It is 6 AM. Your patient in bed 12 refuses his morning blood draw and pulls his arm away. Your coworker says, \"Just hold his arm, it'll take ten seconds.\" Across the hall, a visitor asks you what her neighbor in bed 14 is \"in for.\"",
            task: "Know where the legal lines are before you are standing on them.",
          },
          {
            type: "table",
            caption: "Intentional torts you could commit without meaning harm",
            columns: ["Tort", "At the bedside"],
            rows: [
              ["Assault", "Threatening: \"If you don't hold still, I'll get security to hold you down\""],
              ["Battery", "Touching without consent: drawing blood from a patient who refused"],
              ["False imprisonment", "Keeping a competent patient from leaving, or restraining without an order"],
              ["Defamation", "False statements that damage a reputation, spoken (slander) or written (libel)"],
              ["Invasion of privacy", "Discussing a patient where others can hear, or exposing a patient unnecessarily"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "A competent adult may refuse any care, including a blood draw or a bath. Do not force it. Stop, make sure the patient is safe, tell the RN right away, and document the refusal in the patient's words. Restraints are used only with a provider's order and the facility's policy, never as a shortcut.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Negligence", definition: "Failing to give the care a reasonably careful professional would give. Malpractice is negligence by a professional." },
              { term: "The four D's", definition: "Duty, dereliction (a breach of the standard of care), direct cause, and damages. A patient must prove all four." },
              { term: "Respondeat superior", definition: "The employer is responsible for employees' actions within the scope of their jobs. You can still be named personally." },
              { term: "Res ipsa loquitur", definition: "\"The thing speaks for itself\": negligence so obvious it needs no expert, such as an instrument left inside a patient." },
              { term: "Good Samaritan laws", definition: "Protect people who give reasonable emergency help in good faith outside their job." },
            ],
          },
        ],
      },
      {
        heading: "Privacy on a busy unit",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "HIPAA OK or violation?",
            prompt: "Sort each action.",
            buckets: [
              { id: "ok", label: "Follows HIPAA" },
              { id: "bad", label: "Violates HIPAA" },
            ],
            items: [
              { id: "h1", text: "Giving report to the next shift's PCT at the station in a low voice", bucket: "ok" },
              { id: "h2", text: "Telling a visitor what the patient in the next bed is being treated for", bucket: "bad" },
              { id: "h3", text: "Logging off the computer before walking away", bucket: "ok" },
              { id: "h4", text: "Posting a photo from work that shows a patient's whiteboard", bucket: "bad" },
              { id: "h5", text: "Looking up a friend's chart because you saw her name on the census", bucket: "bad" },
              { id: "h6", text: "Pulling the curtain and lowering your voice in a shared room", bucket: "ok" },
            ],
            explanation:
              "Sharing information for care with people on the team is allowed. Anything beyond your job, or anything others can see or hear without a need, is not. Every chart access is logged.",
          },
          {
            type: "table",
            caption: "Things the law requires to be reported (rules vary by state)",
            columns: ["Report", "What you do"],
            rows: [
              ["Suspected child abuse or neglect", "Tell the RN or supervisor right away; health care workers are mandated reporters"],
              ["Suspected abuse of an older or vulnerable adult", "Tell the RN or supervisor and follow facility policy"],
              ["Certain communicable diseases", "The facility reports to the health department"],
              ["Gunshot wounds and certain stab wounds", "In New York these must be reported to police; the facility handles the report"],
            ],
          },
        ],
      },
      {
        heading: "Advance directives",
        blocks: [
          {
            type: "table",
            caption: "What each document means for you",
            columns: ["Document", "What it says", "What it means for a PCT"],
            rows: [
              ["Living will", "The treatments a person does or does not want if they cannot speak", "The RN and provider use it to plan care"],
              ["Health care proxy", "Names an agent to make decisions (New York's form)", "The agent speaks for the patient when the patient cannot"],
              ["DNR order", "A provider's order not to perform CPR", "Know which of your patients have one before an emergency; all other care continues"],
              ["MOLST", "New York's provider order form for life-sustaining treatment", "Follow it as an order; ask the RN if you are unsure what it covers"],
            ],
          },
          {
            type: "knowledge-check",
            question: "Your patient refuses his blood draw. Your coworker says to hold his arm. What do you do?",
            options: [
              "Hold his arm; it is quick",
              "Stop, keep him safe, tell the RN, and document the refusal",
              "Come back in five minutes and try again without asking",
              "Tell him he has no choice",
            ],
            correctIndex: 1,
            explanation: "Drawing blood after a refusal is battery. The RN and provider decide what happens next.",
            optionRationales: [
              "That is battery, however quick it is.",
              "Correct.",
              "Trying again without consent is the same problem.",
              "That is assault and ignores his right to refuse.",
            ],
          },
          {
            type: "knowledge-check",
            question: "A patient with a DNR order needs help to the bathroom. What changes?",
            options: [
              "Nothing about routine care; DNR is only about CPR",
              "You should not help, because of the DNR",
              "Only the RN may help",
              "Vital signs stop",
            ],
            correctIndex: 0,
            explanation: "A DNR order is about resuscitation only. Every other kind of care, including comfort and safety, continues.",
            optionRationales: [
              "Correct.",
              "DNR does not mean \"do not care.\"",
              "Routine help is within your role.",
              "Monitoring continues as ordered.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write what you would say to the visitor in the scenario who asked about bed 14. Then write a two-sentence chart note for the patient in bed 12 who refused his blood draw: objective, in his words, and with who you told.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "therapeutic-communication",
    title: "Therapeutic Communication and Patient Behavior",
    description:
      "Listen and respond in ways that help, avoid the phrases that shut patients down, understand fear, grief and defense mechanisms, and calm an angry patient safely.",
    duration: "31 min",
    videoUrl: "https://www.youtube.com/embed/t1C-e9J6AEE",
    objectives: [
      "Use active listening, open-ended questions, reflecting and teach-back",
      "Replace non-therapeutic responses with therapeutic ones",
      "Tell subjective from objective information",
      "Recognize defense mechanisms and the stages of grief",
      "De-escalate an angry patient or visitor and know when to get help",
    ],
    sections: [
      {
        heading: "Words that help, words that hurt",
        blocks: [
          {
            type: "scenario",
            role: "You are the PCT for a patient who learned yesterday she needs surgery.",
            text: "As you take her vital signs she says, \"I can't do this. I have kids at home and no one to help.\" You want to say \"Don't worry, everything will be fine.\" That sentence feels kind, and it would end the conversation.",
            task: "Answer in a way that keeps her talking, and get her concern to the right person.",
          },
          {
            type: "table",
            caption: "Therapeutic and non-therapeutic responses",
            columns: ["Do", "Avoid"],
            rows: [
              ["Listen, and allow silence", "False reassurance: \"Everything will be fine.\""],
              ["Open-ended questions: \"How are you feeling about this?\"", "Personal advice: \"If I were you, I'd skip it.\""],
              ["Reflect: \"You're worried about your kids.\"", "Judging: \"You should have come in sooner.\""],
              ["Clarify: \"Tell me more about what worries you most.\"", "Accusing \"why\" questions: \"Why didn't you take your pills?\""],
              ["Empathy: \"That sounds really hard.\"", "Changing the subject or using clichés"],
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Therapeutic or not?",
            prompt: "Sort each response to the patient in the scenario.",
            buckets: [
              { id: "t", label: "Therapeutic" },
              { id: "n", label: "Non-therapeutic" },
            ],
            items: [
              { id: "r1", text: "\"It sounds like you're worried about who will care for your children.\"", bucket: "t" },
              { id: "r2", text: "\"Don't worry, lots of people have this surgery.\"", bucket: "n" },
              { id: "r3", text: "\"Would it help if I asked the case manager to talk with you about support at home?\"", bucket: "t" },
              { id: "r4", text: "\"Why didn't you plan for this?\"", bucket: "n" },
              { id: "r5", text: "\"If I were you, I'd just postpone it.\"", bucket: "n" },
            ],
            explanation: "Reflecting her worry shows you heard it, and offering to connect her with the case manager moves the real problem to someone who can solve it.",
          },
        ],
      },
      {
        heading: "What patients tell you and what you see",
        blocks: [
          {
            type: "paragraph",
            text: "Subjective information is what the patient tells you: \"I feel dizzy,\" \"my pain is 7 out of 10.\" Objective information is what you can observe or measure: a blood pressure of 88/54, a pale face, a fall. Report both, and keep them separate: \"Patient states she feels dizzy. BP 88/54, skin pale.\"",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Denial", definition: "Refusing to accept reality: \"These results must be wrong.\"" },
              { term: "Displacement", definition: "Taking feelings out on a safer target: yelling at the PCT after bad news from the doctor." },
              { term: "Regression", definition: "Going back to childlike behavior under stress." },
              { term: "Stages of grief", definition: "Denial, anger, bargaining, depression and acceptance. People may move through them in any order and return to earlier ones." },
            ],
          },
        ],
      },
      {
        heading: "Calming an angry patient",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Stay calm. Keep your voice low and slow.",
              "Keep a safe distance, and keep a clear path to the door for yourself.",
              "Acknowledge the feeling: \"I can see you're frustrated about the wait.\"",
              "Do not argue, threaten or take it personally.",
              "Offer a real choice: \"I can find out when the doctor is coming, or I can get your nurse now.\"",
              "If anyone threatens harm, step away and call for help using your facility's safety protocol.",
            ],
          },
          {
            type: "knowledge-check",
            question: "After hearing bad news from his doctor, a patient shouts at you about his breakfast tray. This is most likely:",
            options: ["Projection", "Displacement", "Sublimation", "Compensation"],
            correctIndex: 1,
            explanation: "He is aiming feelings about the news at a safer target. Stay calm, and do not take it personally.",
            optionRationales: [
              "Projection means accusing others of one's own feelings.",
              "Correct.",
              "Sublimation turns feelings into something positive.",
              "Compensation makes up for a weakness in another area.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Which is objective information?",
            options: ["\"I feel short of breath.\"", "Oxygen saturation 89% on room air", "\"My pain is a 6.\"", "\"I'm scared.\""],
            correctIndex: 1,
            explanation: "A measured value is objective. The others are what the patient reports.",
            optionRationales: ["Subjective.", "Correct.", "Subjective, even though it is a number the patient chose.", "Subjective."],
          },
        ],
      },
      {
        heading: "Communicating when there is a barrier",
        blocks: [
          {
            type: "table",
            caption: "Adjusting how you communicate",
            columns: [
              "Barrier",
              "Do",
              "Avoid"
            ],
            rows: [
              [
                "Hearing loss",
                "Face the person, speak clearly at a normal pace, and reduce background noise",
                "Shouting, which distorts words"
              ],
              [
                "Low vision",
                "Say your name when you enter, and describe what you are doing",
                "Moving the person's belongings without telling them"
              ],
              [
                "Dementia or confusion",
                "Use short sentences, one step at a time, and a calm tone",
                "Arguing or correcting them over and over"
              ],
              [
                "Trouble speaking (aphasia)",
                "Ask yes-or-no questions, and give them time",
                "Finishing their sentences for them"
              ],
              [
                "A different language",
                "Use a qualified medical interpreter",
                "Relying on family members, especially children"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "\"I need to go home\"",
            task: "A fictional patient with dementia, Mrs. Fischer, keeps trying to get out of bed, saying she has to go home and feed her children.",
            steps: [
              {
                move: "Approach calmly from the front and use her name.",
                why: "Startling a confused person increases fear."
              },
              {
                move: "Respond to the feeling, not the facts: \"You're worried about your family.\"",
                why: "Correcting her (\"Your children are grown\") often causes more distress."
              },
              {
                move: "Redirect gently: offer a drink, a walk with assistance, or a familiar activity.",
                why: "Redirection meets the need behind the words."
              },
              {
                move: "Report the behavior and when it happened to the nurse, and document it.",
                why: "Changes in behavior can signal pain, infection or another medical problem."
              }
            ],
            result: "Mrs. Fischer is calmer and safe, and the nurse knows about the behavior.",
            takeaway: "Meet the person where they are."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write a therapeutic response (2 to 3 sentences) to the patient in the scenario. Then write what you will tell the RN, and rewrite this instruction in plain language a patient could follow: \"Take 1 tab PO BID with food; notify provider of any adverse reaction.\"",
      },
    ],
  },
];

export const module2ExtraLessons: Lesson[] = [
  {
    slug: "regulation-safety-and-compliance",
    title: "Regulation, Safety and Compliance",
    description:
      "The agencies and laws that shape a PCT's day: OSHA and bloodborne pathogens, SDS, CLIA waived tests, the Joint Commission, EMTALA and the ADA, fraud and abuse, and incident reports.",
    duration: "26 min",
    videoUrl: "https://www.youtube.com/embed/DxTYW5itNyk",
    objectives: [
      "Name what OSHA, CLIA, the FDA, the DEA and the Joint Commission each regulate",
      "Follow the Bloodborne Pathogens Standard after a needlestick",
      "Find chemical hazards on a Safety Data Sheet",
      "Explain what EMTALA and the ADA protect",
      "Tell fraud from abuse, and write an incident report with facts only",
    ],
    sections: [
      {
        heading: "Who makes the safety rules",
        blocks: [
          {
            type: "scenario",
            role: "You are a PCT on a busy unit.",
            text: "Recapping a needle after a blood draw, you stick your finger. You are embarrassed, the unit is short-staffed, and you think about rinsing it and moving on.",
            task: "Know exactly what to do, and why every step protects you.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Which agency or law?",
            prompt: "Drag each agency or law to what it covers.",
            items: [
              { id: "a1", text: "OSHA", match: "Workplace safety, including the Bloodborne Pathogens Standard" },
              { id: "a2", text: "CLIA", match: "Quality standards for lab testing, including waived tests like a urine dipstick" },
              { id: "a3", text: "FDA", match: "Approves drugs, vaccines and medical devices, and handles recalls" },
              { id: "a4", text: "DEA", match: "Controlled substances and their schedules" },
              { id: "a5", text: "The Joint Commission", match: "Accredits hospitals and sets National Patient Safety Goals" },
              { id: "a6", text: "EMTALA", match: "Emergency departments must screen and stabilize anyone, regardless of ability to pay" },
            ],
            explanation: "These names appear on posters, policies and surveys in every hospital. Knowing who sets each rule tells you where it came from and why it is not optional.",
          },
        ],
      },
      {
        heading: "Bloodborne pathogens and chemicals",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Wash the area right away with soap and water. Do not use bleach or other harsh chemicals on the skin.",
              "Tell your supervisor or charge nurse immediately.",
              "Go to employee health or the emergency department as your facility directs, as soon as possible. Some treatments work best when started within hours.",
              "Complete an exposure and incident report with the facts: time, device, patient source, what you did.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Never recap a used needle by hand. Activate the safety device and put the whole unit in a sharps container right away. Your employer must provide the hepatitis B vaccine at no cost, PPE, training, and an exposure control plan under OSHA's Bloodborne Pathogens Standard.",
          },
          {
            type: "paragraph",
            text: "Every hazardous chemical on the unit, from disinfectant wipes to lab reagents, has a Safety Data Sheet (SDS). It lists the hazards, the PPE to wear, first aid, and what to do with a spill. SDS binders or online access must be available to every worker on every shift.",
          },
        ],
      },
      {
        heading: "Patient protections and honest billing",
        blocks: [
          {
            type: "key-terms",
            terms: [
              { term: "ADA (Americans with Disabilities Act)", definition: "Bans discrimination against people with disabilities and requires reasonable accommodations, such as interpreters and accessible rooms." },
              { term: "Fraud", definition: "Knowingly lying or misrepresenting facts to get paid, such as charting care that was never given." },
              { term: "Abuse", definition: "Practices that cause unnecessary costs without proof of intent, such as ordering tests that are not needed." },
              { term: "Incident report", definition: "A factual record of an unexpected event, such as a fall, a needlestick or a medication error. Kept separate from the patient's chart under most policies." },
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Documentation drives billing. Charting vital signs you did not take or care you did not give is falsification, and in a hospital it can become a false claim. Chart only what you did, when you did it.",
          },
          {
            type: "knowledge-check",
            question: "You find a patient on the floor beside the bed. She says she is fine. After making sure she is safe and telling the RN, what goes in the incident report?",
            options: [
              "\"Patient fell because she is confused and didn't call.\"",
              "\"Found patient on floor beside bed at 0315. Patient states she slipped getting up. RN notified at 0316.\"",
              "\"Probably the night shift's fault.\"",
              "Nothing, since she is fine",
            ],
            correctIndex: 1,
            explanation: "Facts only: what you saw, what the patient said, and who you told, with times.",
            optionRationales: [
              "That guesses at the cause and labels the patient.",
              "Correct.",
              "Blame does not belong in a report.",
              "Every fall is reported, even without visible injury.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Which describes a waived test under CLIA?",
            options: [
              "A test that needs no training at all",
              "A simple test with a low risk of error, such as a urine dipstick or fingerstick glucose",
              "Any test done in a hospital lab",
              "A test patients do not need to consent to",
            ],
            correctIndex: 1,
            explanation: "Waived tests are simple and low risk. You still follow the manufacturer's instructions and run quality controls.",
            optionRationales: ["Training and procedures still apply.", "Correct.", "Hospital labs run complex tests too.", "Consent still applies."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write the steps you would take after the needlestick in the scenario, in order. Then find the SDS for one disinfectant used where you train or work, and list its hazards, the PPE it calls for, and its first-aid steps.",
      },
    ],
  },
];
