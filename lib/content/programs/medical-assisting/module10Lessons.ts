import { Lesson } from "@/types/lesson";

/**
 * Module 10: Healthcare Law and Ethics.
 *
 * Where the rules come from, contracts and consent, patient rights and the
 * disclosures the law requires, and negligence and risk management. This is
 * general education about how the law works in healthcare, not legal advice.
 * Every patient and practice is invented. No class dates or due dates.
 */

export const module10Lessons: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "law-and-ethics-basics",
    title: "Law, Ethics and Where the Rules Come From",
    description:
      "Tell law from ethics, criminal law from civil law, and apply the ethical principles every healthcare worker uses when the rules do not give a clear answer.",
    duration: "29 min",
    videoUrl: "https://www.youtube.com/embed/XnbS68RqyHU",
    objectives: [
      "Explain the difference between law and ethics",
      "Name the sources of law: statutes, ordinances, regulations and court decisions",
      "Compare criminal and civil law, and the proof each requires",
      "Apply autonomy, beneficence, nonmaleficence, justice, fidelity, veracity and confidentiality",
      "Recognize a bioethics question",
    ],
    sections: [
      {
        heading: "Legal is not the same as right",
        blocks: [
          {
            type: "scenario",
            role: "You are a medical assistant at Lakeside Medical Associates.",
            text: "A coworker looks up her neighbor's chart \"just to see if she's okay.\" Another coworker tells a patient's daughter that the test \"probably isn't serious\" to calm her down. One of these breaks the law. Both break the rules of ethics.",
            task: "Know which rules are laws, which are ethics, and why you follow both.",
          },
          {
            type: "paragraph",
            text: "Laws are rules set and enforced by government. Breaking one can bring a fine, a lawsuit, the loss of a license or certification, or jail. Ethics are standards of right and wrong conduct. Professions write them into codes, such as the medical assistant code of ethics. An unethical act may be perfectly legal, but it can still cost you your job and your patients' trust.",
          },
          {
            type: "table",
            caption: "Where laws come from",
            columns: ["Source", "Made by", "Example"],
            rows: [
              ["Statutes", "Congress and state legislatures", "HIPAA (federal); New York's Public Health Law (state)"],
              ["Ordinances", "Cities and counties", "Local health codes"],
              ["Regulations", "Government agencies, to carry out statutes", "The HIPAA Privacy Rule, written by HHS"],
              ["Common law", "Court decisions, followed in later cases", "Rules on negligence and informed consent"],
            ],
          },
          {
            type: "table",
            caption: "Criminal and civil law",
            columns: ["", "Criminal law", "Civil law"],
            rows: [
              ["Wrong against", "Society, brought by the government", "A person or business, brought by the injured party"],
              ["Examples", "Fraud, theft of drugs, assault", "Malpractice, breach of contract, invasion of privacy"],
              ["Proof needed", "Beyond a reasonable doubt", "A preponderance of the evidence (more likely than not)"],
              ["Result", "Fines, probation, prison", "Money damages"],
            ],
          },
        ],
      },
      {
        heading: "Ethical principles",
        blocks: [
          {
            type: "key-terms",
            terms: [
              { term: "Autonomy", definition: "The patient's right to make decisions about their own care, including saying no." },
              { term: "Beneficence", definition: "Doing good for the patient." },
              { term: "Nonmaleficence", definition: "Doing no harm." },
              { term: "Justice", definition: "Treating patients fairly and equally." },
              { term: "Fidelity", definition: "Keeping promises and being loyal to the patient." },
              { term: "Veracity", definition: "Telling the truth." },
              { term: "Confidentiality", definition: "Keeping what you learn about patients private." },
            ],
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Which principle is at stake?",
            prompt: "Drag each principle to the situation it fits.",
            items: [
              { id: "e1", text: "Autonomy", match: "A competent adult refuses a flu shot after hearing the risks" },
              { id: "e2", text: "Veracity", match: "You admit to a patient that you forgot to send her referral" },
              { id: "e3", text: "Confidentiality", match: "You do not tell your friend that her coworker is a patient" },
              { id: "e4", text: "Justice", match: "Uninsured patients wait the same as everyone else" },
              { id: "e5", text: "Nonmaleficence", match: "You stop a procedure because the patient's blood pressure drops" },
              { id: "e6", text: "Fidelity", match: "You call a patient back today, as you promised" },
            ],
            explanation: "Most real situations involve more than one principle. Naming them helps you explain why you acted, especially when two of them pull in different directions.",
          },
          {
            type: "paragraph",
            text: "Bioethics covers the hard questions that technology and medicine create: end-of-life care, organ allocation, genetic testing, and public health versus individual choice. As a medical assistant you will not decide these questions, but you will meet patients living through them. Your job is to stay respectful, keep your personal opinions out of patient care, and bring concerns to the provider.",
          },
          {
            type: "knowledge-check",
            question: "Your coworker looked up her neighbor's chart out of concern, then told no one. Which is true?",
            options: [
              "It is fine, because she told no one",
              "It is a HIPAA violation, because she had no work reason to access the chart",
              "It is only an ethics issue",
              "It is fine if the neighbor would not mind",
            ],
            correctIndex: 1,
            explanation: "Accessing records without a job-related need is a violation by itself, even if nothing is shared. Electronic records log every access.",
            optionRationales: [
              "The access itself is the violation.",
              "Correct.",
              "It is also a legal issue under HIPAA.",
              "What matters is a work reason, not a guess about the patient's feelings.",
            ],
          },
        ],
      },
      {
        heading: "Working through an ethics problem",
        blocks: [
          {
            type: "paragraph",
            text: "Ethics problems rarely announce themselves. They show up as a request that feels wrong, or two good choices that pull in different directions. A short routine keeps your personal opinions out of it and gets the right people involved."
          },
          {
            type: "list",
            items: [
              "Get the facts. What exactly happened, and what was asked?",
              "Name the principles involved, such as autonomy against beneficence.",
              "List the options, including doing nothing.",
              "Decide who else needs to be involved: the provider, the office manager, or the compliance officer.",
              "Act, and document what you did and why."
            ],
            ordered: true
          },
          {
            type: "worked-example",
            title: "A patient refuses a recommended vaccine",
            task: "The provider recommends a vaccine for a fictional patient, Gloria Mendez. She says she does not want it.",
            steps: [
              {
                move: "Ask what her concerns are, and listen.",
                why: "Understanding the reason is respectful, and it may be something the provider can address."
              },
              {
                move: "Name the conflict: her autonomy against the benefit the provider expects.",
                why: "Naming it reminds you that her right to decide is a principle, not an obstacle."
              },
              {
                move: "Tell the provider, who can talk with her about risks and benefits.",
                why: "Education about a clinical decision is the provider's role."
              },
              {
                move: "If she still declines, respect it and document the refusal as office policy requires.",
                why: "A competent adult may refuse care. The record shows she was informed."
              }
            ],
            result: "Ms. Mendez's decision is respected, she had the information to make it, and the chart shows both.",
            takeaway: "Your values guide your conduct. The patient's values guide her care."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Describe a situation, real or made up, where two ethical principles pull in different directions in a medical office. Name both principles, explain the conflict in 3 to 4 sentences, and say what you would do and who you would involve.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "contracts-and-consent",
    title: "Contracts and Consent",
    description:
      "Understand the provider-patient relationship as a contract, know who can give consent, and tell expressed, implied and informed consent apart.",
    duration: "24 min",
    videoUrl: "https://www.youtube.com/embed/TxwZK3_LyQA",
    objectives: [
      "Explain the provider-patient relationship as a contract",
      "Decide who has the capacity to consent",
      "Tell expressed, implied and informed consent apart",
      "Describe the medical assistant's role in informed consent",
      "Recognize abandonment and how a provider ends a relationship properly",
    ],
    sections: [
      {
        heading: "Every visit is a contract",
        blocks: [
          {
            type: "scenario",
            role: "You room patients at Lakeside Medical Associates.",
            text: "A 16-year-old arrives alone for a procedure her mother scheduled. The consent form is unsigned. The provider is running late and says, \"Just have her sign it, we'll explain it after.\"",
            task: "Know who can consent, who explains the procedure, and what you may and may not do.",
          },
          {
            type: "paragraph",
            text: "When a provider agrees to see a patient, a contract forms. The provider offers care, the patient accepts, and the patient or a payer pays. The provider must use reasonable skill and care, keep the patient informed, and not end care without notice. The patient is expected to give accurate information, follow the plan, and pay.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Capacity", definition: "The legal and mental ability to make a decision: generally an adult of sound mind, not impaired by drugs, alcohol or illness." },
              { term: "Age of majority", definition: "The age at which a person is an adult for legal purposes: 18 in New York." },
              { term: "Emancipated minor", definition: "A person under 18 who is treated as an adult, for example because they are married, in the armed forces, or living on their own and self-supporting. State law decides who qualifies, and they may consent for themselves." },
              { term: "Guardian or health care agent", definition: "A person with legal authority to decide for someone who cannot decide for themselves." },
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "State laws let minors consent on their own to some kinds of care, such as certain reproductive health services, and in an emergency, treatment is not delayed to find a parent. Know your state's rules and your office's policy, and ask the provider when you are unsure.",
          },
        ],
      },
      {
        heading: "Three kinds of consent",
        blocks: [
          {
            type: "table",
            caption: "Consent at a glance",
            columns: ["Type", "How it is given", "Example"],
            rows: [
              ["Expressed", "Clearly stated, out loud or in writing", "\"Yes, you can draw my blood.\""],
              ["Implied", "Shown by actions or circumstances", "A patient rolls up a sleeve for a flu shot; an unconscious patient receives emergency care"],
              ["Informed", "The provider explains the procedure, risks, benefits and alternatives, and the patient agrees", "A signed consent form before a minor surgical procedure"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Explaining risks, benefits and alternatives is the provider's job. A medical assistant may give the patient the form and witness the signature, which confirms the patient signed it. If the patient says they do not understand, or have not been told, stop and tell the provider before anything is signed.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Which kind of consent?",
            prompt: "Sort each situation.",
            buckets: [
              { id: "exp", label: "Expressed" },
              { id: "imp", label: "Implied" },
              { id: "inf", label: "Informed" },
            ],
            items: [
              { id: "k1", text: "A patient holds out her arm when you pick up the tourniquet", bucket: "imp" },
              { id: "k2", text: "A patient says, \"Yes, you can take my blood pressure\"", bucket: "exp" },
              { id: "k3", text: "The provider explains a mole removal, its risks and options, and the patient signs", bucket: "inf" },
              { id: "k4", text: "An unconscious patient is treated in an emergency", bucket: "imp" },
            ],
            explanation: "Implied consent covers routine, low-risk care and emergencies. Anything invasive or risky needs informed consent from the provider.",
          },
        ],
      },
      {
        heading: "Ending the relationship",
        blocks: [
          {
            type: "paragraph",
            text: "Abandonment is ending care without giving the patient reasonable notice and time to find another provider. A provider who needs to end a relationship sends a letter by Certified Mail with Return Receipt, gives a date care will end (often 30 days), offers emergency care until then, and offers to transfer records.",
          },
          {
            type: "knowledge-check",
            question: "In the scenario, what should you do?",
            options: [
              "Have the 16-year-old sign, as the provider asked",
              "Sign for her mother",
              "Tell the provider the form is unsigned, the patient is a minor and alone, and the explanation has not happened",
              "Cancel the appointment yourself",
            ],
            correctIndex: 2,
            explanation: "A minor generally cannot consent for herself here, and informed consent requires the explanation first. Raise it with the provider; do not cover the gap.",
            optionRationales: [
              "She likely lacks capacity to consent, and the explanation has not happened.",
              "You can never sign for anyone else.",
              "Correct.",
              "Scheduling decisions about care belong to the provider.",
            ],
          },
          {
            type: "knowledge-check",
            question: "A patient rolls up his sleeve when you say it is time for his flu shot. This is:",
            options: ["Expressed consent", "Implied consent", "Informed consent", "No consent"],
            correctIndex: 1,
            explanation: "His action shows agreement.",
            optionRationales: ["He did not say or write it.", "Correct.", "Informed consent requires the provider's explanation of risks, benefits and alternatives.", "His action is consent."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "For each person, say whether they can consent to their own routine care, and why: (a) a 17-year-old who is married; (b) a 45-year-old who arrives intoxicated; (c) a 19-year-old college student; (d) an 80-year-old with advanced dementia whose son is her health care agent.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "patient-rights-and-disclosures",
    title: "Patient Rights and Required Disclosures",
    description:
      "Know the rights every patient has, when HIPAA lets you share information without a signature, what the law requires you to report, and what advance directives say.",
    duration: "26 min",
    videoUrl: "https://www.youtube.com/embed/Cb1XwB7bBUY",
    objectives: [
      "Name the basic rights in the Patient Care Partnership",
      "Explain treatment, payment and operations (TPO)",
      "Identify situations that must be reported by law",
      "Compare a living will, a health care proxy, a DNR order and a MOLST form",
    ],
    sections: [
      {
        heading: "What every patient can expect",
        blocks: [
          {
            type: "scenario",
            role: "You work the front desk at Lakeside Medical Associates.",
            text: "In one morning: a specialist's office calls for a patient's last visit note, an insurer asks for records to process a claim, a man asks whether his adult son was seen today, and a provider asks you to file a child-abuse report she just made.",
            task: "Know which requests you can fill without a signature, which you cannot, and which the law requires.",
          },
          {
            type: "paragraph",
            text: "The Patient Care Partnership, published by the American Hospital Association, replaced the old Patient's Bill of Rights. It says patients can expect high-quality care, a clean and safe environment, involvement in their care, protection of their privacy, help when leaving the hospital, and help with billing. Under HIPAA, patients also have the right to see and get copies of their records, to ask for corrections, and to receive a Notice of Privacy Practices.",
          },
        ],
      },
      {
        heading: "Sharing without a signature",
        blocks: [
          {
            type: "table",
            caption: "When HIPAA permits or requires disclosure without the patient's authorization",
            columns: ["Category", "Examples"],
            rows: [
              ["Treatment", "Sending notes to a specialist the patient was referred to"],
              ["Payment", "Sending claims and supporting records to the patient's insurer"],
              ["Health care operations", "Quality reviews, audits, staff training"],
              ["Public health", "Reporting certain communicable diseases; adverse reactions to drugs or devices"],
              ["Abuse and neglect", "Suspected child abuse or neglect, by mandated reporters"],
              ["Law and courts", "Court orders and subpoenas; in New York, gunshot wounds and certain stab wounds must be reported to police"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Family members are not automatically entitled to information, even a parent about an adult child or a spouse. Check what the patient has authorized. Always apply minimum necessary: share only what the request needs.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Can you share it without a signed authorization?",
            prompt: "Sort each request.",
            buckets: [
              { id: "yes", label: "Yes, permitted" },
              { id: "no", label: "No, needs authorization" },
            ],
            items: [
              { id: "d1", text: "The specialist treating the patient asks for the last visit note", bucket: "yes" },
              { id: "d2", text: "The insurer asks for records to process the patient's claim", bucket: "yes" },
              { id: "d3", text: "The patient's employer asks why she was out sick", bucket: "no" },
              { id: "d4", text: "A father asks whether his 30-year-old son was seen today", bucket: "no" },
              { id: "d5", text: "A lawyer asks for records with a letter, but no court order or authorization", bucket: "no" },
              { id: "d6", text: "The health department receives a required report of a communicable disease", bucket: "yes" },
            ],
            explanation: "Treatment, payment, operations and required reports do not need a signature. Employers, family members and lawyers without a court order need the patient's written authorization.",
          },
        ],
      },
      {
        heading: "Advance directives",
        blocks: [
          {
            type: "table",
            caption: "Documents patients use to plan ahead",
            columns: ["Document", "What it does"],
            rows: [
              ["Living will", "States the treatments a person does or does not want if they cannot speak for themselves"],
              ["Health care proxy", "Names a health care agent to make decisions if the person cannot. This is New York's form."],
              ["DNR (do not resuscitate) order", "A provider's order not to perform CPR if the heart or breathing stops"],
              ["MOLST (Medical Orders for Life-Sustaining Treatment)", "New York's provider-signed form for seriously ill patients, covering CPR and other treatments"],
            ],
          },
          {
            type: "knowledge-check",
            question: "Which document names a person to make health care decisions for a patient who cannot?",
            options: ["Living will", "Health care proxy", "DNR order", "Notice of Privacy Practices"],
            correctIndex: 1,
            explanation: "A health care proxy appoints a health care agent.",
            optionRationales: ["A living will states wishes; it does not name an agent.", "Correct.", "A DNR is a provider's order about CPR.", "That explains privacy rights."],
          },
          {
            type: "knowledge-check",
            question: "A patient's sister calls asking what the doctor said at today's visit. Nothing is on file authorizing her. What do you do?",
            options: [
              "Tell her, since she is family",
              "Politely say you cannot share information, and offer to take a message for the patient",
              "Read her the visit note",
              "Hang up",
            ],
            correctIndex: 1,
            explanation: "Without the patient's authorization, family members do not receive information. Taking a message for the patient is courteous and safe.",
            optionRationales: ["Being family does not grant access.", "Correct.", "That is an unauthorized disclosure.", "Stay polite and professional."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "For each request in this lesson's scenario, write whether you can fill it, what you would need first if anything, and which rule applies.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "torts-negligence-and-risk",
    title: "Torts, Negligence and Risk Management",
    description:
      "Recognize intentional torts and negligence, prove or disprove the four D's in a case, and use the habits that keep patients safe and lawsuits away.",
    duration: "31 min",
    videoUrl: "https://www.youtube.com/embed/F2zj_M0QEI4",
    objectives: [
      "Define a tort and name the intentional torts",
      "Tell malfeasance, misfeasance and nonfeasance apart",
      "Apply the four D's of negligence to a case",
      "Explain respondeat superior",
      "Use risk-management habits every day",
    ],
    sections: [
      {
        heading: "Civil wrongs",
        blocks: [
          {
            type: "scenario",
            role: "You are a medical assistant at Lakeside Medical Associates.",
            text: "A boy with a deep cut on his leg is sent home without the wound being cleaned well. Three days later it is infected and he is admitted to the hospital. His mother asks a lawyer whether she has a case.",
            task: "Understand what she would have to prove, and the everyday habits that prevent cases like this.",
          },
          {
            type: "paragraph",
            text: "A tort is a civil wrong that causes harm, for which the injured person can sue for money damages. Some torts are intentional. Most healthcare cases are about negligence: failing to give the care a reasonable professional would give. Malpractice is negligence by a professional.",
          },
          {
            type: "table",
            caption: "Intentional torts in healthcare",
            columns: ["Tort", "Example"],
            rows: [
              ["Assault", "Threatening a patient: \"If you don't hold still, I'll strap you down\""],
              ["Battery", "Touching a patient without consent, such as giving an injection the patient refused"],
              ["False imprisonment", "Keeping a competent patient from leaving"],
              ["Defamation", "False statements that hurt a reputation: spoken (slander) or written (libel)"],
              ["Invasion of privacy", "Sharing a patient's information or photo without permission"],
            ],
          },
        ],
      },
      {
        heading: "Negligence and the four D's",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Three ways to be negligent",
            prompt: "Drag each term to its example.",
            items: [
              { id: "n1", text: "Malfeasance", match: "Doing something you should not do at all, such as giving an injection that was not ordered" },
              { id: "n2", text: "Misfeasance", match: "Doing an allowed task wrong, such as reusing a thermometer probe cover" },
              { id: "n3", text: "Nonfeasance", match: "Failing to act, such as not telling the provider a patient has chest pain" },
            ],
            explanation: "All three can support a negligence claim if they cause harm.",
          },
          {
            type: "table",
            caption: "The four D's: a patient must prove all four",
            columns: ["D", "Means", "In the scenario"],
            rows: [
              ["Duty", "A provider-patient relationship existed", "The boy was a patient of the practice"],
              ["Dereliction", "The care fell below the standard", "The wound was not cleaned properly"],
              ["Direct cause", "That failure caused the harm", "The infection came from the poorly cleaned wound"],
              ["Damages", "Real harm resulted", "A hospital stay, pain and medical bills"],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Respondeat superior (\"let the master answer\") means an employer is responsible for what employees do within the scope of their jobs. It does not make you blameless: you can still be named in a suit, and working outside your scope can leave you on your own.",
          },
          {
            type: "knowledge-check",
            question: "A medical assistant forgets to tell the provider that a patient in the waiting room reported chest pain. This is:",
            options: ["Malfeasance", "Misfeasance", "Nonfeasance", "Not negligence"],
            correctIndex: 2,
            explanation: "Failing to do something you were supposed to do is nonfeasance.",
            optionRationales: ["Malfeasance is doing something wrongful.", "Misfeasance is doing an allowed task badly.", "Correct.", "If harm follows, failing to act can be negligence."],
          },
        ],
      },
      {
        heading: "Risk management every day",
        blocks: [
          {
            type: "list",
            items: [
              "Treat every patient with respect, and listen to complaints.",
              "Document accurately and on time; correct errors the right way.",
              "Stay within your scope and follow written protocols.",
              "Follow up on test results and referrals, and document missed appointments.",
              "Keep information confidential, and release records only by the rules.",
              "Report incidents and near misses through the office's incident report process.",
            ],
          },
          {
            type: "knowledge-check",
            question: "A patient falls in the waiting room but says she is fine. What do you do?",
            options: [
              "Nothing, since she is fine",
              "Make sure she is checked, tell the provider, and complete an incident report",
              "Ask her not to mention it",
              "Write about it in her chart only",
            ],
            correctIndex: 1,
            explanation: "Incident reports record the facts while they are fresh, help prevent the next fall, and protect everyone.",
            optionRationales: ["Injuries can show up later.", "Correct.", "That is unethical and may be unlawful.", "Incident reports are kept separately from the medical record under most office policies."],
          },
        ],
      },
      {
        heading: "Consent and incident reports",
        blocks: [
          {
            type: "table",
            caption: "Types of consent",
            columns: [
              "Type",
              "Means",
              "Example"
            ],
            rows: [
              [
                "Implied",
                "Shown by the patient's actions",
                "Rolling up a sleeve for a blood pressure check"
              ],
              [
                "Express",
                "Stated out loud or in writing",
                "Saying yes to a flu shot"
              ],
              [
                "Informed",
                "Agreement after the provider explains the procedure, its risks, benefits and alternatives, and answers questions",
                "A signed consent form before a biopsy"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "The provider who performs a procedure is responsible for the informed consent conversation. A medical assistant may witness the patient's signature, which means confirming who signed, not that the patient understood. If the patient has questions or seems unsure, stop and get the provider."
          },
          {
            type: "worked-example",
            title: "A fall in the waiting room",
            task: "A fictional patient, Henry Ross, trips on a floor mat in the waiting room. He says he is fine, but his wrist hurts.",
            steps: [
              {
                move: "Make sure he is safe and tell the provider right away.",
                why: "His care comes before any paperwork."
              },
              {
                move: "Write an incident report with only facts: what you saw, where, when and what he said.",
                why: "\"Patient tripped on the mat at the entrance\" is a fact. \"The mat was a hazard someone ignored\" is an opinion."
              },
              {
                move: "Keep the incident report separate from his medical record, following office policy.",
                why: "Incident reports are for the practice's risk management, not part of his chart."
              },
              {
                move: "Document his care, such as the provider's exam, in his record.",
                why: "The medical record covers the care he received."
              }
            ],
            result: "Mr. Ross is cared for, and the practice has a factual record it can use to prevent the next fall.",
            takeaway: "Report facts, not blame."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write a short case of your own (4 to 5 sentences) about a medical office mistake. Then make a table showing whether each of the four D's is present, and name one risk-management habit that would have prevented it.",
      },
    ],
  },
];
