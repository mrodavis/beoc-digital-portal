import { Lesson } from "@/types/lesson";

/**
 * Module 5 practice lessons.
 *
 * Hands-on companions to the two Module 5 lessons: plan types and cost
 * sharing, reading an insurance card into a clean registration, and deciding
 * between a referral and a prior authorization. Every plan, patient, card,
 * phone number and dollar amount here is invented for training.
 *
 * The site is self-paced, so nothing here carries a class date or a due date.
 */

export const module5PracticeLessons: Lesson[] = [
  /* ------------------------------------------------------------------ 3 */
  {
    slug: "plan-types-and-patient-cost",
    title: "Plan Types and What the Patient Owes",
    description:
      "Tell HMO, PPO, EPO and POS plans apart, match each patient to the right program, and calculate exactly what a patient owes before you quote a number.",
    duration: "28 min",
    videoUrl: "https://www.youtube.com/embed/sbejbz1Zte4",
    objectives: [
      "Define premium, deductible, copay, coinsurance and out-of-pocket maximum",
      "Compare HMO, PPO, EPO and POS plans on PCPs, referrals and out-of-network care",
      "Match a patient to Medicare, Medicaid, CHIP, TRICARE, CHAMPVA or workers' compensation",
      "Calculate the patient's share of an allowed amount, step by step",
      "Use the birthday rule to decide which parent's plan is primary for a child",
    ],
    sections: [
      {
        heading: "The question every patient asks",
        blocks: [
          {
            type: "scenario",
            role: "You work the front desk at Lakeside Medical Associates.",
            text: "A patient holds up her phone: \"My plan says I have a $2,000 deductible. The MRI's allowed amount is $1,200. Why are you telling me I owe all of it?\" She is upset, and the patient behind her is waiting.",
            task: "Explain cost sharing in plain words, and do the math correctly every time.",
          },
          {
            type: "paragraph",
            text: "Patients ask the front desk and the billing office about money more than anything else. You do not need to be an insurance expert to answer well. You need five words, four plan types, and one calculation you can do the same way every time.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Premium", definition: "What the subscriber pays, usually every month, to keep the plan active. It is owed whether or not any care is used." },
              { term: "Deductible", definition: "What the patient pays each year for covered care before the plan starts paying its share." },
              { term: "Copay", definition: "A fixed dollar amount for a service, such as $25 for a primary care visit." },
              { term: "Coinsurance", definition: "A percentage of the allowed amount the patient pays after the deductible is met, such as 20%." },
              { term: "Out-of-pocket maximum", definition: "The most a patient pays in a year for covered in-network care. After that, the plan pays 100% of covered services." },
              { term: "Allowed amount", definition: "The most the plan will pay for a covered service. Cost sharing is always figured from this number, not from the provider's full charge." },
            ],
          },
        ],
      },
      {
        heading: "Four plan types",
        blocks: [
          {
            type: "paragraph",
            text: "Most private plans fall into four types. The type tells you whether the patient needs a primary care provider (PCP), whether specialist visits need a referral, and what happens outside the network. The plan type is printed on the front of the insurance card.",
          },
          {
            type: "table",
            caption: "Private plan types at a glance",
            columns: ["Plan", "PCP required?", "Referral to see a specialist?", "Out-of-network care"],
            rows: [
              ["HMO (Health Maintenance Organization)", "Yes, the PCP is the gatekeeper", "Yes, usually", "Not covered, except emergencies"],
              ["PPO (Preferred Provider Organization)", "No", "No, usually", "Covered, but the patient pays more"],
              ["EPO (Exclusive Provider Organization)", "No, usually", "No, usually", "Not covered, except emergencies"],
              ["POS (Point of Service)", "Yes", "Yes, for in-network specialists", "Covered at a higher cost"],
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Which plan type is this?",
            prompt: "Sort each feature under the plan type it describes best.",
            buckets: [
              { id: "hmo", label: "HMO" },
              { id: "ppo", label: "PPO" },
              { id: "epo", label: "EPO" },
            ],
            items: [
              { id: "p1", text: "The PCP must send a referral before the patient sees a dermatologist", bucket: "hmo" },
              { id: "p2", text: "The patient may see an out-of-network specialist and still get some coverage", bucket: "ppo" },
              { id: "p3", text: "No referrals, but the plan pays nothing outside its network except emergencies", bucket: "epo" },
              { id: "p4", text: "Choosing a PCP is the first thing a new member must do", bucket: "hmo" },
              { id: "p5", text: "The most freedom of choice, and usually the highest premium", bucket: "ppo" },
            ],
            explanation:
              "Ask two questions about any plan: does the patient need a PCP and referrals, and does the plan pay anything out of network? Those two answers sort almost every plan.",
          },
        ],
      },
      {
        heading: "Government programs",
        blocks: [
          {
            type: "table",
            caption: "Who each program covers",
            columns: ["Program", "Covers", "Note for the billing office"],
            rows: [
              ["Medicare", "People 65 and older, some younger people with disabilities, and people with end-stage renal disease", "Part A hospital, Part B medical, Part C Medicare Advantage (private plans), Part D drugs"],
              ["Medicaid", "People with low income; each state runs its own program within federal rules", "The payer of last resort: it pays after every other coverage"],
              ["CHIP", "Children whose families earn too much for Medicaid but cannot afford private coverage", "In New York, CHIP is called Child Health Plus"],
              ["TRICARE", "Active-duty and retired military members and their families", "Federal program for the uniformed services"],
              ["CHAMPVA", "Certain spouses and children of veterans", "Different from TRICARE; often for families of veterans with a permanent, total service-connected disability"],
              ["Workers' compensation", "Injuries and illnesses caused by work", "Bill the employer's workers' comp carrier, not the patient's health plan"],
            ],
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Which program covers this patient?",
            prompt: "Drag each program to the patient it fits best.",
            items: [
              { id: "g1", text: "A 72-year-old retired bus driver", match: "Medicare" },
              { id: "g2", text: "A cook who burned her hand on the job", match: "Workers' compensation" },
              { id: "g3", text: "The 6-year-old son of a Navy petty officer", match: "TRICARE" },
              { id: "g4", text: "A 10-year-old whose parents earn too much for Medicaid", match: "CHIP (Child Health Plus)" },
              { id: "g5", text: "An adult with very low income and no other coverage", match: "Medicaid" },
            ],
            explanation:
              "Age 65 points to Medicare, a work injury points to workers' compensation, a military family points to TRICARE, and income decides between Medicaid and CHIP.",
          },
        ],
      },
      {
        heading: "Figure the patient's share",
        blocks: [
          {
            type: "worked-example",
            title: "One calculation, the same order every time",
            task: "Allowed amount $900. Deductible $500, with $200 already met this year. Coinsurance 20%. Out-of-pocket maximum not reached.",
            steps: [
              {
                move: "Find what is left of the deductible: $500 - $200 = $300.",
                why: "Only the unmet part of the deductible applies. Patients often forget what they have already paid this year, so check the eligibility response.",
              },
              {
                move: "The patient pays that $300 first. Subtract it from the allowed amount: $900 - $300 = $600.",
                why: "The plan does not share costs until the deductible is met.",
              },
              {
                move: "Apply coinsurance to what is left: 20% of $600 = $120.",
                why: "Coinsurance applies after the deductible, never to the full allowed amount.",
              },
              {
                move: "Add the patient's parts: $300 + $120 = $420. The plan pays the rest: $900 - $420 = $480.",
                why: "The two numbers must add back up to the allowed amount. If they do not, you made a mistake.",
              },
            ],
            result: "The patient owes $420 and the plan pays $480.",
            takeaway: "Deductible first, then coinsurance on what is left, then check that both parts add up to the allowed amount.",
          },
          {
            type: "paragraph",
            text: "Back to the patient with the MRI. Her deductible is $2,000 and none of it is met. The allowed amount, $1,200, is smaller than her deductible, so all $1,200 counts toward her deductible and she pays it. Next time, she will have $800 left to meet. Saying it that way, in numbers, calms most patients down.",
          },
          {
            type: "callout",
            variant: "info",
            text: "The birthday rule: when a child is covered by both parents' plans, the plan of the parent whose birthday comes first in the calendar year is primary. Only the month and day count, not the year. Custody orders and other rules can change this, so always confirm with the parents and the plans.",
          },
          {
            type: "knowledge-check",
            question:
              "The allowed amount is $600. The deductible is already met. Coinsurance is 20%. What does the patient owe?",
            options: ["$600", "$120", "$480", "$20"],
            correctIndex: 1,
            explanation: "With the deductible met, the patient pays only the coinsurance: 20% of $600 = $120. The plan pays $480.",
            optionRationales: [
              "That is the full allowed amount. The patient would owe that only if the deductible were unmet and at least $600.",
              "Correct. 20% of $600 is $120.",
              "That is what the plan pays, not the patient.",
              "That treats 20% as a $20 copay. Coinsurance is a percentage.",
            ],
          },
          {
            type: "knowledge-check",
            question:
              "A child is on both parents' plans. Dad was born March 30, 1985. Mom was born January 12, 1988. Which plan is primary under the birthday rule?",
            options: ["Dad's plan, because he is older", "Mom's plan, because January comes before March", "Whichever plan pays more", "Both plans pay equally"],
            correctIndex: 1,
            explanation: "Only the month and day count. January 12 comes before March 30, so Mom's plan is primary.",
            optionRationales: [
              "The birth year does not matter under the birthday rule.",
              "Correct. The earlier birthday in the calendar year decides.",
              "Primary order is set by rules, not by which plan pays more.",
              "One plan is primary and the other is secondary. They do not split the bill evenly.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Coverage Detective. Type your answers in a document and show all of your math.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Define premium, deductible, copay, coinsurance and out-of-pocket maximum in your own words, with one example each.",
          "Make a table comparing HMO, PPO, EPO and POS plans. Columns: PCP required? Referrals required? Out-of-network coverage? Who is it a good fit for?",
          "Calculate the patient's share and the plan's share: allowed amount $3,000; deductible $1,000 with $400 already met; coinsurance 20%; out-of-pocket maximum not reached. (Check your answer: the patient owes $1,080.)",
          "Name the program for each patient: (a) a 68-year-old with no employer coverage; (b) the daughter of an active-duty Marine; (c) a low-income pregnant woman in New York; (d) a mechanic who cut his hand at work.",
          "Write the birthday rule in your own words, with an example family you make up.",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "reading-the-insurance-card",
    title: "Reading the Insurance Card and Registering It Right",
    description:
      "Read both sides of an insurance card, put every number in the right place, and catch the registration errors that cause most claim rejections.",
    duration: "28 min",
    videoUrl: "https://www.youtube.com/embed/OdJFiG0cOMc",
    objectives: [
      "Find the member ID, group number, plan type, copays and payer phone numbers on a card",
      "Sort claim information into patient, subscriber, provider and payer",
      "Enter the patient's relationship to the subscriber correctly",
      "Recognize a Medicare Beneficiary Identifier and a Medicare Advantage card",
      "Find and fix registration errors before a claim goes out",
    ],
    sections: [
      {
        heading: "Small errors, rejected claims",
        blocks: [
          {
            type: "scenario",
            role: "You work in patient registration at Lakeside Medical Associates.",
            text: "A claim comes back rejected: \"Subscriber/insured not found.\" The patient is a 14-year-old on his mother's plan. Whoever registered him entered him as the subscriber, typed his own name in the subscriber fields, and left off the two-digit suffix at the end of his member ID.",
            task: "Read the card the way the payer reads it, and register every patient so the claim goes through the first time.",
          },
          {
            type: "paragraph",
            text: "Most rejections are not coding problems. They are data problems: a misspelled name, a missing digit, the wrong subscriber. Every one of them starts at registration, and every one is caught by reading the card carefully.",
          },
        ],
      },
      {
        heading: "Both sides of the card",
        blocks: [
          {
            type: "table",
            caption: "Training card: Kestrel Health Plan (fictional plan and member)",
            columns: ["Field", "On this card"],
            rows: [
              ["Payer", "Kestrel Health Plan"],
              ["Plan type", "HMO"],
              ["Member name", "ANDRE K. THOMPSON"],
              ["Member ID", "KHP730415526-03"],
              ["Group number", "40518"],
              ["Subscriber", "LENA M. THOMPSON"],
              ["Employer group", "Flatbush Metro Bakery Co."],
              ["Copays", "PCP $25 · Specialist $60 · Urgent care $50 · ER $200"],
              ["Back: Member services", "1-800-555-0131"],
              ["Back: Provider services and prior authorization", "1-800-555-0147"],
              ["Back: Electronic payer ID", "KHP27"],
              ["Back: Claims address", "PO Box 4410, Albany NY 12201"],
            ],
          },
          {
            type: "paragraph",
            text: "The front of a card tells you who is covered and by which plan: the payer, the plan type, the member's name and ID, the group number, and the copays. The back tells you how to reach the payer: phone numbers, the prior authorization line, the electronic payer ID, and the claims address. Scan or copy both sides of every card, and a photo ID, at every visit.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Enter names and IDs exactly as they appear on the card, including suffixes like -03. The suffix often tells the payer which family member is being treated. A name that is spelled differently on the claim is one of the most common reasons a claim is rejected.",
          },
          {
            type: "knowledge-check",
            question: "Using the training card, Andre sees a cardiologist. What copay should you collect?",
            options: ["$25", "$50", "$60", "$200"],
            correctIndex: 2,
            explanation: "A cardiologist is a specialist, so the specialist copay of $60 applies. Andre's plan is an HMO, so check that a referral is on file too.",
            optionRationales: [
              "$25 is the PCP copay. A cardiologist is a specialist.",
              "$50 is the urgent care copay.",
              "Correct. Specialist visits are $60 on this card.",
              "$200 is the emergency room copay.",
            ],
          },
        ],
      },
      {
        heading: "Who's who on the claim",
        blocks: [
          {
            type: "paragraph",
            text: "A claim carries information about four parties. Mixing them up, especially the patient and the subscriber, is how claims get rejected. The subscriber (also called the insured or policyholder) holds the policy. The patient is the person who was treated. They are the same person only when the patient's relationship to the subscriber is \"self.\"",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Patient, subscriber, provider or payer?",
            prompt: "Sort each piece of claim information under the party it belongs to.",
            buckets: [
              { id: "pt", label: "Patient" },
              { id: "sub", label: "Subscriber" },
              { id: "prov", label: "Provider" },
              { id: "payer", label: "Payer" },
            ],
            items: [
              { id: "c1", text: "Home address and phone number of the person who was treated", bucket: "pt" },
              { id: "c2", text: "Relationship to the insured: child", bucket: "pt" },
              { id: "c3", text: "Date of birth of the policyholder", bucket: "sub" },
              { id: "c4", text: "Employer of the person who holds the policy", bucket: "sub" },
              { id: "c5", text: "10-digit NPI of the doctor who saw the patient", bucket: "prov" },
              { id: "c6", text: "The practice's tax ID number", bucket: "prov" },
              { id: "c7", text: "Electronic payer ID KHP27", bucket: "payer" },
              { id: "c8", text: "Claims mailing address from the back of the card", bucket: "payer" },
            ],
            explanation:
              "The NPI (National Provider Identifier) identifies providers, never patients. The payer ID and claims address come from the back of the card. The subscriber's details belong to the policyholder, even when the patient is a child.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Guarantor", definition: "The person responsible for paying the bill, such as a parent for a minor." },
              { term: "Assignment of benefits", definition: "A form the patient signs so the payer sends payment directly to the provider." },
              { term: "MBI (Medicare Beneficiary Identifier)", definition: "The 11-character ID on the red, white and blue Medicare card." },
              { term: "Medicare Advantage card", definition: "A private plan's card for a Medicare Part C member. Bill the Advantage plan with this card, not Original Medicare." },
            ],
          },
        ],
      },
      {
        heading: "Find the errors",
        blocks: [
          {
            type: "paragraph",
            text: "A coworker registered Andre from the training card like this: Patient: Andre Thomson. Relationship to subscriber: Self. Member ID: KHP730415526. Group: 40581. Subscriber: Andre K. Thompson.",
          },
          {
            type: "table",
            caption: "Five errors, and what each one does to the claim",
            columns: ["Entered", "Should be", "What happens if it goes out"],
            rows: [
              ["Andre Thomson", "Andre K. Thompson", "Name does not match the payer's file; rejected"],
              ["Relationship: Self", "Relationship: Child", "Payer looks for Andre as a policyholder and cannot find him"],
              ["KHP730415526", "KHP730415526-03", "Missing suffix; member not found"],
              ["Group 40581", "Group 40518", "Digits reversed; wrong employer plan"],
              ["Subscriber: Andre K. Thompson", "Subscriber: Lena M. Thompson", "Wrong policyholder; rejected"],
            ],
          },
          {
            type: "callout",
            variant: "success",
            text: "Ask every returning patient the same three questions at check-in: Has your address or phone number changed? Has your insurance changed, or did you get a new card? Is this still your primary insurance, or do you have any other coverage? Then scan the card again, even if the patient says it is the same plan.",
          },
          {
            type: "knowledge-check",
            question: "A returning patient hands you a new card and says, \"Same plan, just a new card.\" What should you do?",
            options: [
              "Hand it back; the plan is already on file",
              "Scan both sides and compare the member ID, group number and plan type to what is on file",
              "Scan the front only",
              "Wait until a claim is denied, then update the file",
            ],
            correctIndex: 1,
            explanation: "A new card often means a new member ID, group or plan type, even when the payer is the same. Compare every field and update what changed.",
            optionRationales: [
              "Payers reissue cards when IDs or plan details change. Assume something changed until you check.",
              "Correct. Compare field by field and update the registration.",
              "The back holds the payer ID, claims address and authorization number, which can change too.",
              "Fixing it after the denial costs far more than checking now.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Registration Accuracy Check. Use the Kestrel Health Plan training card in this lesson.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Make a registration summary table for Andre K. Thompson with these fields: patient name, relationship to subscriber, subscriber name, subscriber employer, payer, plan type, member ID, group number, payer ID, prior authorization phone number, specialist copay.",
          "Andre turns 14 this year and lives with both parents. His father, born May 3, also covers him on another plan. His mother was born October 19. Which plan is primary, and why?",
          "Write 2 to 3 sentences on what happens to a claim when the member ID suffix is left off.",
          "List the three questions you will ask every returning patient at check-in.",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "referrals-and-authorization-workflow",
    title: "Referral or Prior Authorization? Working the Workflow",
    description:
      "Decide what a visit needs before it happens, follow the referral and authorization workflow in order, and explain network rules to a patient without overpromising.",
    duration: "26 min",
    videoUrl: "https://www.youtube.com/embed/uqdfbk-vMQo",
    objectives: [
      "Tell a referral, a prior authorization and a predetermination apart",
      "Decide which one a service needs from the plan type and the service",
      "Put the authorization workflow in order and document it correctly",
      "Explain in-network, out-of-network, the contractual adjustment and balance billing",
      "Describe what the No Surprises Act protects patients from",
    ],
    sections: [
      {
        heading: "Three requests that sound the same",
        blocks: [
          {
            type: "scenario",
            role: "You handle referrals and authorizations at Lakeside Medical Associates.",
            text: "An HMO patient calls: \"I booked my own appointment with a gastroenterologist for next Tuesday. Do I need to do anything?\" She does. If she goes without a referral, the plan will not pay, and she will get the bill.",
            task: "Know what each service needs, get it before the visit, and tell the patient clearly.",
          },
          {
            type: "table",
            caption: "Referral, prior authorization and predetermination",
            columns: ["Request", "Who gives it", "What it does"],
            rows: [
              ["Referral", "The patient's PCP", "Sends the patient to a specialist. Required by HMO and most POS plans."],
              ["Prior authorization (preauthorization, precertification)", "The payer", "Approves a specific service before it is done, such as an MRI, a surgery or some medications."],
              ["Predetermination", "The payer", "An optional request asking what the plan would pay for a planned service."],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Prior authorization is not a guarantee of payment. The patient must still be eligible on the date of service, and the service performed must match what was approved: the same code, the same dates, and the same provider. Emergency care never needs prior authorization before the patient is treated.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "What does the office need first?",
            prompt: "Read the plan type, then sort each service.",
            buckets: [
              { id: "ref", label: "Referral" },
              { id: "auth", label: "Prior authorization" },
              { id: "none", label: "Neither" },
            ],
            items: [
              { id: "r1", text: "An HMO member's first visit to a dermatologist", bucket: "ref" },
              { id: "r2", text: "A PPO member's planned MRI of the lower back", bucket: "auth" },
              { id: "r3", text: "A PPO member's yearly physical with her own PCP", bucket: "none" },
              { id: "r4", text: "A patient with chest pain arrives at the emergency room", bucket: "none" },
              { id: "r5", text: "An elective knee replacement", bucket: "auth" },
              { id: "r6", text: "A POS member sees an in-network cardiologist", bucket: "ref" },
            ],
            explanation:
              "HMO and POS specialist visits point to a referral. High-cost planned services like imaging and surgery point to prior authorization. Routine PCP care and emergencies need neither. When in doubt, the eligibility response or the payer's portal tells you.",
          },
        ],
      },
      {
        heading: "The workflow, in order",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Put the authorization workflow in order",
            prompt: "Arrange the steps from first to last.",
            items: [
              { id: "w1", text: "The provider orders the service" },
              { id: "w2", text: "Check the plan's rules: referral, prior authorization, or both?" },
              { id: "w3", text: "Submit the request with the diagnosis, procedure codes and supporting notes" },
              { id: "w4", text: "Follow up until the payer decides" },
              { id: "w5", text: "Record the authorization number, approved dates and number of visits" },
              { id: "w6", text: "Tell the patient and schedule within the approved dates" },
            ],
            explanation:
              "The order matters because each step depends on the one before it. Scheduling before the approval is recorded is how a patient ends up in the scanner without an authorization on file.",
          },
          {
            type: "paragraph",
            text: "Documentation is the step people skip. Once a request is approved, record the authorization number, the approved service and code, the approved date range, the number of visits or units, and the name of the person you spoke with or the portal reference. The billing office will need every one of these to put on the claim.",
          },
        ],
      },
      {
        heading: "Networks and what the patient can be billed",
        blocks: [
          {
            type: "key-terms",
            terms: [
              { term: "In-network (participating) provider", definition: "Has a contract with the plan and accepts the plan's allowed amount as payment in full." },
              { term: "Contractual adjustment", definition: "The difference between the provider's charge and the allowed amount. An in-network provider writes it off. The patient never pays it." },
              { term: "Out-of-network provider", definition: "Has no contract with the plan. The plan may pay less or nothing." },
              { term: "Balance billing", definition: "An out-of-network provider billing the patient for the difference between its charge and what the plan paid." },
              { term: "No Surprises Act", definition: "A federal law, in effect since 2022, that protects patients from surprise out-of-network bills for most emergency care and for certain care at in-network facilities. Uninsured and self-pay patients can get a Good Faith Estimate before scheduled care." },
            ],
          },
          {
            type: "knowledge-check",
            question:
              "An in-network provider charges $300. The plan's allowed amount is $180. What happens to the $120 difference?",
            options: [
              "The patient pays it",
              "It is written off as a contractual adjustment",
              "It is billed to the secondary plan",
              "The payer pays it later",
            ],
            correctIndex: 1,
            explanation: "An in-network provider agreed to accept the allowed amount. The difference is written off and is never billed to the patient.",
            optionRationales: [
              "Billing an in-network patient for that difference breaks the provider's contract.",
              "Correct. That is the contractual adjustment.",
              "A secondary plan pays toward the patient's share of the allowed amount, not the written-off difference.",
              "The payer has already said its maximum is $180.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Which one is true about prior authorization?",
            options: [
              "It guarantees the claim will be paid",
              "It is required before emergency treatment",
              "The patient must still be eligible, and the service must match the approval",
              "The PCP gives it",
            ],
            correctIndex: 2,
            explanation: "An authorization approves the service in advance. It does not override eligibility, and it only covers what was approved.",
            optionRationales: [
              "Payers say plainly that authorization is not a guarantee of payment.",
              "Emergency care is never delayed for authorization.",
              "Correct.",
              "The payer gives prior authorization. The PCP gives a referral.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Referral and Authorization Workflow. Mr. Rivera is an HMO member with back pain. His PCP refers him to an orthopedist, and the orthopedist orders an MRI of the lumbar spine.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "List at least five things you must verify before the orthopedist visit.",
          "Explain what is needed for (a) the orthopedist visit and (b) the MRI, and who approves each one.",
          "Write the MRI prior authorization workflow in 6 to 8 numbered steps.",
          "List four things you will document once the MRI is approved.",
          "Write a short, friendly phone script (4 to 6 sentences) telling Mr. Rivera his MRI is approved and the dates it must be done by. Verify his identity first.",
        ],
      },
    ],
  },
];
