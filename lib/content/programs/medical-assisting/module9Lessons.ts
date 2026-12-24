import { Lesson } from "@/types/lesson";

/**
 * Module 9: Front Office Operations.
 *
 * The administrative half of the MA role: phones, scheduling, opening and
 * closing the office, supplies, business letters and mail, and filing.
 * Every patient, practice and address is invented for training.
 * The site is self-paced, so nothing here carries a class date or a due date.
 */

export const module9Lessons: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "telephone-procedures",
    title: "Telephone Procedures and Call Screening",
    description:
      "Answer like a professional, screen and route every call, recognize an emergency in the first sentence, and take a message nobody has to call back about.",
    duration: "24 min",
    videoUrl: "https://www.youtube.com/embed/1Sadc9DVXTA",
    objectives: [
      "Answer and close a call with a complete, professional greeting",
      "Route calls to the right person using a screening question",
      "Recognize calls that need 911 or the provider right away",
      "Take a complete phone message",
      "Protect patient privacy on the phone",
    ],
    sections: [
      {
        heading: "Ten seconds to make an impression",
        blocks: [
          {
            type: "scenario",
            role: "You cover the phones at Lakeside Medical Associates.",
            text: "Line 1 is a refill request. Line 2 is a pharmacy. Line 3 is a woman who says, quietly, \"My husband has chest pain and he's sweating, but he doesn't want to go to the hospital. Can the doctor see him this afternoon?\"",
            task: "Answer every line well, and know which call cannot wait even one more minute.",
          },
          {
            type: "paragraph",
            text: "Callers decide what kind of office you are in the first few seconds, from your voice alone. Answer by the third ring. Greet the caller, name the office, give your name, and offer help: \"Good morning, Lakeside Medical Associates, this is Dana. How may I help you?\" Speak slowly and clearly, at a calm volume. Smiling while you talk really does change how you sound.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Chest pain, trouble breathing, severe bleeding, signs of a stroke, or a person who cannot be woken up: tell the caller to hang up and call 911 now, and tell the provider right away. You never decide that an emergency can wait for an appointment.",
          },
        ],
      },
      {
        heading: "Screen and route",
        blocks: [
          {
            type: "paragraph",
            text: "Screening means asking a few standard questions to learn what the caller needs and how urgent it is. Clinical screening, often called telephone triage, follows written protocols the provider has approved. A medical assistant follows the protocol and routes the call. A medical assistant does not diagnose or give medical advice.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Where does this call go?",
            prompt: "Sort each call.",
            buckets: [
              { id: "911", label: "Call 911 now" },
              { id: "prov", label: "Provider or nurse today" },
              { id: "front", label: "Front office can handle it" },
            ],
            items: [
              { id: "t1", text: "\"My wife's face is drooping on one side and her speech is slurred.\"", bucket: "911" },
              { id: "t2", text: "\"My husband has chest pain and he's sweating.\"", bucket: "911" },
              { id: "t3", text: "\"I started the new medicine and I have a rash on my arms.\"", bucket: "prov" },
              { id: "t4", text: "\"My son's fever has been 102 for three days.\"", bucket: "prov" },
              { id: "t5", text: "\"I need to move my appointment to next week.\"", bucket: "front" },
              { id: "t6", text: "\"Can you send my records to my new doctor?\"", bucket: "front" },
            ],
            explanation:
              "Signs of a heart attack or stroke go to 911, every time. New symptoms and medication reactions go to a clinician the same day. Scheduling and records requests stay at the front desk.",
          },
        ],
      },
      {
        heading: "A message nobody has to call back about",
        blocks: [
          {
            type: "table",
            caption: "Every phone message includes",
            columns: ["Item", "Why"],
            rows: [
              ["Date and time of the call", "Shows when the clock started on the request"],
              ["Caller's name, and the patient's name and date of birth", "Two identifiers prevent the wrong chart"],
              ["Callback number, and the best time to call", "Saves a second round of phone tag"],
              ["Reason for the call, in the caller's words", "The provider reads what was said, not your summary"],
              ["Action requested, and any screening answers", "Tells the provider what to decide"],
              ["Your initials", "Shows who took it, for follow-up"],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Protect privacy on the phone. Verify the caller's identity with two identifiers before you discuss anything. Only share information with people the patient has authorized. When leaving a voicemail, give your name, the office and a callback number, and nothing about the reason for the call.",
          },
          {
            type: "knowledge-check",
            question: "A patient calls and asks whether her lab results are normal. The provider has not reviewed them yet. What do you say?",
            options: [
              "\"They look normal to me.\"",
              "\"The provider will review them and call you; may I confirm your best callback number?\"",
              "\"I can read you the numbers.\"",
              "\"You will have to come in.\"",
            ],
            correctIndex: 1,
            explanation: "Interpreting results is outside a medical assistant's scope. Take the message, confirm the callback number, and route it to the provider.",
            optionRationales: [
              "That is interpreting results, which is not your role, and you may be wrong.",
              "Correct.",
              "Raw numbers without the provider's interpretation can frighten or mislead a patient.",
              "That may not be needed, and it is the provider's decision.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Which voicemail is appropriate?",
            options: [
              "\"Hi, this is Dana from Lakeside calling about your pregnancy test.\"",
              "\"This is Dana from Lakeside Medical Associates. Please call us back at 718-555-0190.\"",
              "\"Your results are in; they are positive.\"",
              "Leave no message at all, ever",
            ],
            correctIndex: 1,
            explanation: "Name, office and callback number only. Anyone in the household might hear the message.",
            optionRationales: [
              "That discloses health information to whoever hears the message.",
              "Correct.",
              "Never leave results on voicemail.",
              "A minimum-necessary message is fine and keeps care moving.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write the greeting and closing you will use on the phone. Then take this message as you would write it in the chart: Mrs. Gloria Patel (date of birth 04/12/1961) called at 10:40 AM about her blood pressure medicine. She says she has felt dizzy every morning since the dose was changed on Monday and wants to know if she should keep taking it. Her number is 718-555-0144, and she is home all day.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Include every item from the table in this lesson.",
          "Decide who the message goes to, and how soon.",
          "Write what you said to Mrs. Patel before you hung up.",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "scheduling-appointments",
    title: "Scheduling Appointments",
    description:
      "Choose the right appointment type and length, use the scheduling method the office runs on, and keep the schedule as the legal record it is.",
    duration: "26 min",
    videoUrl: "https://www.youtube.com/embed/ai3higXMT0k",
    objectives: [
      "Match a patient's request to the right appointment type and length",
      "Build a schedule matrix by blocking unavailable time",
      "Compare wave, modified wave, clustering, double-booking and open hours",
      "Document cancellations, no-shows and changes correctly",
    ],
    sections: [
      {
        heading: "The schedule runs the day",
        blocks: [
          {
            type: "scenario",
            role: "You manage the schedule at Lakeside Medical Associates.",
            text: "A new patient with several problems is booked into a 15-minute slot at 9:00. By 9:40 the provider is half an hour behind, the waiting room is full, and two patients are threatening to leave. Nothing went wrong clinically. The appointment was the wrong type.",
            task: "Book every visit for the right amount of time, so the day runs on time.",
          },
          {
            type: "paragraph",
            text: "Before you offer a time, find out three things: is the patient new or established, what is the reason for the visit, and is it urgent? Review the chart for chronic conditions, then verify insurance and remind the patient of the copay and what to bring.",
          },
          {
            type: "table",
            caption: "Common appointment types (lengths vary by provider and practice)",
            columns: ["Type", "Who or what", "Typical length"],
            rows: [
              ["New patient", "No professional services from this provider or group, same specialty, in 3 years", "30 to 60 min"],
              ["Established, follow-up or sick", "Seen by this provider or group within 3 years", "15 to 20 min"],
              ["Preventive or annual physical", "Complete exam and screenings", "30 to 60 min"],
              ["Urgent", "Needs to be seen within 24 hours", "Hold same-day slots for these"],
              ["Telehealth", "Video visit for problems that do not need hands-on exam", "Same as the in-person type"],
            ],
          },
        ],
      },
      {
        heading: "The matrix and the methods",
        blocks: [
          {
            type: "paragraph",
            text: "The matrix comes first. Block every time a provider is not available: hospital rounds, surgery, lunch, meetings, and administrative time. In a paper book you mark it with an X; in an electronic schedule you set a block. Only then do you book patients into what is left.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Name the scheduling method",
            prompt: "Drag each description to its method.",
            items: [
              { id: "m1", text: "Wave", match: "Several patients booked at the top of each hour, seen in order of arrival" },
              { id: "m2", text: "Modified wave", match: "Patients booked in the first half hour, with single appointments in the second half" },
              { id: "m3", text: "Clustering", match: "Similar visits grouped together, such as all physicals on Tuesday mornings" },
              { id: "m4", text: "Double-booking", match: "Two patients given the same time slot" },
              { id: "m5", text: "Open hours", match: "No appointments; patients are seen in the order they sign in" },
              { id: "m6", text: "Specific time (stream)", match: "Each patient gets a set time and length" },
            ],
            explanation:
              "Most offices use specific-time scheduling with some same-day slots. Double-booking works only when one patient will be waiting on something, such as a test, while the provider sees the other.",
          },
        ],
      },
      {
        heading: "The schedule is a legal record",
        blocks: [
          {
            type: "callout",
            variant: "warning",
            text: "The appointment schedule can be used as evidence of when a patient was seen, cancelled or did not show. Never delete a missed appointment. Mark no-shows and cancellations in the schedule and in the chart, with the date and your initials, so there is a record that the office tried to provide care.",
          },
          {
            type: "knowledge-check",
            question: "A patient last seen 18 months ago calls with a new problem. Which appointment do you book?",
            options: ["New patient", "Established patient", "Preventive visit", "Telehealth only"],
            correctIndex: 1,
            explanation: "Seen within the last 3 years by this practice, same specialty: established. A new problem does not make the patient new.",
            optionRationales: [
              "New-patient status depends on the 3-year rule, not on whether the problem is new.",
              "Correct.",
              "A preventive visit is for a physical or screening, not a new problem.",
              "Telehealth may be an option, but the patient is still established.",
            ],
          },
          {
            type: "knowledge-check",
            question: "A patient does not show up for her appointment. What do you do?",
            options: [
              "Delete the appointment to keep the schedule clean",
              "Mark it as a no-show in the schedule and the chart, and follow the office's no-show policy",
              "Nothing",
              "Bill her insurance for the visit",
            ],
            correctIndex: 1,
            explanation: "Documenting the no-show protects the practice and supports follow-up care.",
            optionRationales: [
              "Deleting it erases the record that the office tried to provide care.",
              "Correct.",
              "An undocumented no-show can look like a missed patient.",
              "You can never bill insurance for a visit that did not happen.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Build one morning schedule (8:00 AM to 12:00 PM) for one provider, on paper or in a spreadsheet.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Block 8:00 to 8:30 for hospital rounds and 11:30 to 12:00 for administrative time.",
          "Book: one new patient, one annual physical, four established follow-ups, and one blood pressure check with the medical assistant.",
          "Keep one same-day slot open for an urgent visit.",
          "Write two sentences on which scheduling method you used and why.",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "opening-closing-and-supplies",
    title: "Opening and Closing the Office, Supplies and Inventory",
    description:
      "Open the office safely, close it securely, and keep supplies stocked without running out or wasting money on expired items.",
    duration: "29 min",
    videoUrl: "https://www.youtube.com/embed/PcPoO6L8LNc",
    objectives: [
      "Follow an opening checklist for the reception area, front desk and exam rooms",
      "Follow a closing checklist for records, equipment, money and security",
      "Set a reorder point and keep an inventory log",
      "Sort supplies into disposable, reusable and durable equipment",
    ],
    sections: [
      {
        heading: "Before the first patient",
        blocks: [
          {
            type: "scenario",
            role: "You open Lakeside Medical Associates on Mondays.",
            text: "At 8:50 the first patient is in the waiting room. Exam room 2 has no table paper, the glucose meter's control check was not done, and the refrigerator that holds the vaccines shows a temperature nobody wrote down over the weekend.",
            task: "Open the office so that nothing a patient touches, and nothing a provider needs, is a surprise.",
          },
          {
            type: "table",
            caption: "Opening checklist",
            columns: ["Area", "Check"],
            rows: [
              ["Reception", "Clean, comfortable, well lit; no trip hazards or frayed cords; current reading material; smoke-free sign posted"],
              ["Front desk", "Computers, scanners and printers on; schedule printed or open; messages and the overnight answering service reviewed"],
              ["Exam rooms", "Clean; fresh table paper; supplies stocked; equipment plugged in and working"],
              ["Lab and storage", "Refrigerator temperature checked and logged; quality controls run; sharps and biohazard containers not over the fill line"],
              ["Security", "Prescription pads, medications and chemicals locked away"],
            ],
          },
        ],
      },
      {
        heading: "Closing the day",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Put a closing routine in order",
            prompt: "Arrange the closing tasks in a sensible order.",
            items: [
              { id: "c1", text: "Restock and clean each exam room for tomorrow" },
              { id: "c2", text: "Scan or file any paper documents, and lock paper charts away" },
              { id: "c3", text: "Reconcile the day's payments and lock up or deposit the money" },
              { id: "c4", text: "Turn off equipment the office does not leave running" },
              { id: "c5", text: "Turn on the answering service, then lock up and set the alarm" },
            ],
            explanation:
              "Rooms and records first, while people can still help. Money next, so it is never left out. The answering service and the alarm come last, as you walk out.",
          },
        ],
      },
      {
        heading: "Supplies and inventory",
        blocks: [
          {
            type: "paragraph",
            text: "Running out of gloves stops the clinic. Over-ordering wastes money, and many supplies expire. Good inventory control means counting on a schedule, signing items out, using the oldest stock first, and reordering at a set point.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Reorder point", definition: "The count at which you order more, set so new stock arrives before you run out." },
              { term: "Inventory log", definition: "A list, often a spreadsheet, of each item, how many are on hand, the reorder point, the vendor and the expiration date." },
              { term: "First in, first out", definition: "Use the oldest stock first, so nothing expires on the shelf." },
              { term: "Vendor list", definition: "Every supplier, with contact details and what you buy from them, so you can compare prices." },
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "What kind of supply is it?",
            prompt: "Sort each item.",
            buckets: [
              { id: "disp", label: "Disposable (single use)" },
              { id: "reuse", label: "Reusable (cleaned or sterilized)" },
              { id: "dme", label: "Durable medical equipment" },
            ],
            items: [
              { id: "u1", text: "Exam gloves", bucket: "disp" },
              { id: "u2", text: "Syringes and needles", bucket: "disp" },
              { id: "u3", text: "Surgical scissors and forceps", bucket: "reuse" },
              { id: "u4", text: "Stethoscope", bucket: "reuse" },
              { id: "u5", text: "Wheelchair", bucket: "dme" },
              { id: "u6", text: "Home oxygen concentrator", bucket: "dme" },
            ],
            explanation:
              "Disposables are thrown away after one use. Reusables are cleaned or sterilized between patients. Durable medical equipment is built to last and is often ordered for a patient's home.",
          },
          {
            type: "knowledge-check",
            question: "Gloves are used at about 40 boxes a month, and new stock takes one week to arrive. What is a sensible reorder point?",
            options: ["0 boxes", "About 10 boxes", "About 40 boxes", "Order whenever someone notices"],
            correctIndex: 1,
            explanation: "One week of use is about 10 boxes. Reordering at 10 means new stock arrives just as you would run out. Many offices add a small safety margin.",
            optionRationales: [
              "Ordering at zero means a week without gloves.",
              "Correct.",
              "That ties up a full month of stock you do not need yet.",
              "That is how offices run out.",
            ],
          },
        ],
      },
      {
        heading: "When to reorder: the reorder point",
        blocks: [
          {
            type: "paragraph",
            text: "Running out of a supply stops patient care, and over-ordering ties up money in items that expire on the shelf. A reorder point tells you exactly when to order: when stock falls to the amount you will use while waiting for the delivery, plus a cushion."
          },
          {
            type: "table",
            caption: "Reorder point",
            columns: [
              "Piece",
              "Means"
            ],
            rows: [
              [
                "Daily use",
                "How many you use on an average day"
              ],
              [
                "Lead time",
                "How many days an order takes to arrive"
              ],
              [
                "Safety stock",
                "A cushion for busy days and late deliveries"
              ],
              [
                "Reorder point",
                "Daily use × lead time + safety stock"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Exam gloves",
            task: "The office uses about 2 boxes of medium gloves a day. The supplier takes 5 business days to deliver, and the office keeps 4 extra boxes as safety stock.",
            steps: [
              {
                move: "Multiply daily use by lead time: 2 × 5 = 10 boxes.",
                why: "That is what you will use while the order is on its way."
              },
              {
                move: "Add the safety stock: 10 + 4 = 14 boxes.",
                why: "The cushion covers a busy week or a late truck."
              },
              {
                move: "Mark 14 boxes as the reorder point on the inventory sheet.",
                why: "Anyone doing the count knows when to order, not just you."
              },
              {
                move: "When new stock arrives, put it behind the older boxes.",
                why: "First in, first out keeps older stock from expiring unused."
              }
            ],
            result: "Gloves are reordered at 14 boxes, so the office never runs out and nothing expires on the shelf.",
            takeaway: "Order before you need it, and use the oldest first."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Build an inventory log in Excel or Google Sheets for eight exam-room supplies. Columns: item, category, on hand, monthly use, reorder point, vendor, expiration date. Use conditional formatting to turn a row red when the count on hand is at or below the reorder point.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "business-letters-and-mail",
    title: "Business Letters and Mail",
    description:
      "Format a professional letter in full block, modified block or simplified style, and handle incoming and outgoing mail the way a medical office must.",
    duration: "26 min",
    videoUrl: "https://www.youtube.com/embed/iOC-1RtgWkc",
    objectives: [
      "Name and place the parts of a business letter",
      "Choose between full block, modified block and simplified style",
      "Sort, date-stamp and route incoming mail",
      "Choose the right USPS service, including Certified Mail with Return Receipt",
    ],
    sections: [
      {
        heading: "Letters still matter",
        blocks: [
          {
            type: "scenario",
            role: "You handle correspondence at Lakeside Medical Associates.",
            text: "The provider asks you to send a patient a letter ending the provider-patient relationship, with 30 days of emergency coverage and help transferring records. It has to look professional, and the office has to be able to prove the patient received it.",
            task: "Write and send letters that are correct on the page and provable in the mail.",
          },
          {
            type: "table",
            caption: "Parts of a business letter, top to bottom",
            columns: ["Part", "What goes there"],
            rows: [
              ["Letterhead or sender's address", "The practice's name and address"],
              ["Date", "Month first, written out: March 5, 2026"],
              ["Inside address", "The recipient's name, title and full mailing address"],
              ["Salutation", "\"Dear Ms. Carter:\" (a colon in business letters)"],
              ["Body", "Single spaced, a blank line between paragraphs; main point first"],
              ["Complimentary closing", "\"Sincerely,\" with only the first word capitalized"],
              ["Signature block", "About four lines of space, then the sender's typed name and title"],
              ["Reference initials and enclosures", "The typist's initials if someone else typed it; \"Enclosure\" if something is included"],
            ],
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Which letter style?",
            prompt: "Drag each description to its style.",
            items: [
              { id: "l1", text: "Full block", match: "Every line starts at the left margin" },
              { id: "l2", text: "Modified block", match: "Date, closing and signature start at the center" },
              { id: "l3", text: "Simplified", match: "No salutation or closing; an all-capital subject line instead" },
            ],
            explanation: "Full block is the most common in medical offices because it is the fastest to type and the easiest to read.",
          },
        ],
      },
      {
        heading: "Incoming mail",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Sort the mail by type: patient reports, payments, insurance, bills, and everything else.",
              "Open everything addressed to the provider or the practice, except envelopes marked \"Personal\" or \"Confidential.\"",
              "Date-stamp each item when you open it.",
              "Route patient reports to the provider for review before they are scanned or filed. Never file a report the provider has not seen.",
              "Post payments and route insurance correspondence to billing the same day.",
            ],
          },
        ],
      },
      {
        heading: "Outgoing mail",
        blocks: [
          {
            type: "table",
            caption: "Choosing a USPS service",
            columns: ["Send it by", "When"],
            rows: [
              ["First-Class Mail", "Ordinary letters and patient statements"],
              ["Priority Mail Express", "It must arrive overnight or in a day or two, with a guarantee"],
              ["Certified Mail with Return Receipt", "You need proof it was mailed and a signature showing it was received, such as a dismissal letter"],
              ["USPS Ground Advantage", "Packages and supplies that are not urgent"],
              ["Media Mail", "Books, DVDs and printed educational material, at a lower rate"],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Address envelopes with every line at the same left margin, the recipient's name on the first line, and nothing in the lower-right corner, where the post office prints its barcode. A standard business envelope is a #10, 4 1/8 by 9 1/2 inches. Window envelopes save time for statements and protect privacy, because nothing is handwritten on the outside.",
          },
          {
            type: "knowledge-check",
            question: "The provider is ending the relationship with a patient. How should the letter be sent?",
            options: ["First-Class Mail", "Email", "Certified Mail with Return Receipt", "Media Mail"],
            correctIndex: 2,
            explanation: "The office needs proof that the patient received notice. A Return Receipt gives a signature and date of delivery.",
            optionRationales: [
              "First-Class Mail has no proof of delivery.",
              "Email may not reach the patient and does not prove receipt.",
              "Correct.",
              "Media Mail is for books and media, not letters.",
            ],
          },
          {
            type: "knowledge-check",
            question: "A lab report arrives in the mail. What do you do before it is filed?",
            options: [
              "File it right away",
              "Date-stamp it and give it to the provider to review",
              "Call the patient with the results",
              "Shred it after scanning",
            ],
            correctIndex: 1,
            explanation: "The provider must see every report before it is filed, so abnormal results are acted on.",
            optionRationales: [
              "A filed report the provider never saw is how abnormal results get missed.",
              "Correct.",
              "Results go to the patient after the provider reviews them.",
              "Follow the office's retention policy; first it goes to the provider.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write a full-block letter from Lakeside Medical Associates, 1250 Harbor Avenue, Brooklyn, NY 11201, to a patient, Mr. Darnell Hughes, 48 Maple Lane, Brooklyn, NY 11215. It confirms his follow-up appointment and reminds him to bring his insurance card and medication list. Include every part from the table, then address the envelope.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "medical-records-and-filing",
    title: "Medical Records, Filing and Patient Identifiers",
    description:
      "Know what belongs in the medical record, find any chart with the right identifier, and file by alphabetic, numeric and terminal-digit rules.",
    duration: "26 min",
    videoUrl: "https://www.youtube.com/embed/LcbAegA2ESk",
    objectives: [
      "Name the main sections of a medical record",
      "Tell a medical record number (MRN) from a master patient index (MPI)",
      "File names in correct alphabetic order",
      "File chart numbers by terminal digit",
      "Use a tickler file for follow-up",
    ],
    sections: [
      {
        heading: "One patient, one record",
        blocks: [
          {
            type: "scenario",
            role: "You work in medical records at a clinic that belongs to a larger health system.",
            text: "Two patients named Maria Gonzalez were born the same year. A lab result was scanned into the wrong chart, and nobody noticed until the second Maria came in. The fix starts with how patients are identified and how records are filed.",
            task: "Put every document in the right record, every time.",
          },
          {
            type: "table",
            caption: "Main sections of a medical record",
            columns: ["Section", "Holds"],
            rows: [
              ["Demographics and administrative", "Name, date of birth, contact information, consents, signed forms"],
              ["Insurance and financial", "Cards, authorizations, billing information"],
              ["Clinical", "History, problem list, medications and allergies, progress notes"],
              ["Orders and results", "Lab, imaging and other diagnostic reports"],
              ["Correspondence", "Letters, referrals and records from other providers"],
            ],
          },
          {
            type: "key-terms",
            terms: [
              { term: "MRN (medical record number)", definition: "A unique number for a patient's record at one facility or system." },
              { term: "MPI (master patient index)", definition: "A system-wide database that links one patient's records across every facility, so each person has one identity." },
              { term: "HITECH Act", definition: "A 2009 federal law that pushed providers to adopt electronic health records and strengthened HIPAA, including breach notification and direct liability for business associates." },
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Records must be kept for years. Each state sets the minimum; in New York, physicians keep records for at least six years, and longer for minors. Follow your office's retention policy, and never destroy a record early.",
          },
        ],
      },
      {
        heading: "Alphabetic filing",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "File by last name, then first name, then middle name or initial.",
              "Nothing comes before something: \"Ruiz, A\" comes before \"Ruiz, Ana.\"",
              "A hyphenated name is one unit: \"Lewis-Moore\" is filed as \"LewisMoore.\"",
              "Ignore punctuation and spaces in prefixes: \"O'Neal\" is filed as \"ONeal,\" and \"De La Cruz\" as \"DeLaCruz.\"",
              "Titles and suffixes (Dr., Jr., III) come last and are used only to break a tie.",
            ],
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "File these charts",
            prompt: "Put the names in correct alphabetic filing order.",
            items: [
              { id: "f1", text: "De La Cruz, Maria" },
              { id: "f2", text: "Delgado, Ana" },
              { id: "f3", text: "Lewis, Tasha" },
              { id: "f4", text: "Lewis-Moore, Kevin" },
              { id: "f5", text: "O'Neal, James" },
              { id: "f6", text: "Ong, Wei" },
            ],
            explanation: "DeLaCruz comes before Delgado because \"Dela\" comes before \"Delg.\" Lewis comes before LewisMoore because nothing comes before something. ONeal comes before Ong because \"ONe\" comes before \"Ong.\"",
          },
        ],
      },
      {
        heading: "Numeric and terminal-digit filing",
        blocks: [
          {
            type: "paragraph",
            text: "Large practices file by number, which also protects privacy because no name shows on the folder. In terminal-digit filing, a number such as 42-17-08 is read from right to left in pairs. The last pair (08) is the primary unit: it tells you the section. The middle pair (17) tells you the folder group. The first pair (42) puts the chart in order within the group. New charts spread evenly across the file room instead of piling up at the end.",
          },
          {
            type: "worked-example",
            title: "Filing 42-17-08",
            task: "Find where chart 42-17-08 goes.",
            steps: [
              { move: "Go to section 08.", why: "The last two digits are the primary unit." },
              { move: "Find group 17 within section 08.", why: "The middle digits are the secondary unit." },
              { move: "File it in order by 42 within that group.", why: "The first digits are the tertiary unit." },
            ],
            result: "Section 08, group 17, between 41 and 43.",
            takeaway: "Read terminal-digit numbers from right to left.",
          },
          {
            type: "knowledge-check",
            question: "In terminal-digit filing, which number decides the section for chart 55-30-12?",
            options: ["55", "30", "12", "The whole number"],
            correctIndex: 2,
            explanation: "The last pair, 12, is the primary unit.",
            optionRationales: ["55 is the tertiary unit.", "30 is the secondary unit.", "Correct.", "Terminal-digit filing reads the number in pairs."],
          },
          {
            type: "knowledge-check",
            question: "What is a tickler file?",
            options: [
              "A file of patients with unpaid bills",
              "A file by date that reminds you of tasks due on a certain day",
              "The master patient index",
              "A locked file for sensitive records",
            ],
            correctIndex: 1,
            explanation: "A tickler file, paper or electronic, brings up follow-ups on the day they are due: recalls, equipment service, monthly orders.",
            optionRationales: [
              "That would be a collections list.",
              "Correct.",
              "The MPI identifies patients across a system.",
              "Sensitive records are secured, but that is not a tickler file.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "list",
        ordered: true,
        items: [
          "Put these names in filing order: Washington, Keisha; Mc Donald, Ian; McDonald, Ana; Washington, K.; St. Clair, Rose; Saint Louis, Pierre.",
          "Put these chart numbers in terminal-digit order: 31-07-44, 12-90-44, 09-07-44, 77-15-02.",
          "Write two sentences explaining why the MPI matters in a health system with five clinics.",
        ],
      },
    ],
  },
];
