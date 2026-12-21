import { Lesson } from "@/types/lesson";

/**
 * Module 6 practice lesson: trace one visit from scheduling to the remittance.
 * Every patient, payer and dollar amount here is invented for training.
 * The site is self-paced, so nothing here carries a class date or a due date.
 */

export const module6PracticeLessons: Lesson[] = [
  {
    slug: "follow-the-claim",
    title: "Follow the Claim: From Visit to Remittance",
    description:
      "Trace one visit through every step of the revenue cycle, tell a rejected claim from a denied one, and read a remittance down to the last dollar.",
    duration: "28 min",
    videoUrl: "https://www.youtube.com/embed/RalOEPjkVkk",
    objectives: [
      "Put the steps of the revenue cycle in order and name who does each one",
      "Choose the CMS-1500 or the UB-04 for a claim",
      "Tell a clean, a rejected and a denied claim apart, and say what to do with each",
      "Read a remittance: billed, allowed, adjustment, plan paid and patient responsibility",
      "Explain an Explanation of Benefits to a worried patient",
    ],
    sections: [
      {
        heading: "\"This is not a bill\"",
        blocks: [
          {
            type: "scenario",
            role: "You answer the billing line at Lakeside Medical Associates.",
            text: "A patient calls, upset. She is holding a paper from her insurance that says THIS IS NOT A BILL. It shows $450 billed and $0 paid. \"Am I supposed to pay $450?\"",
            task: "Know where every claim is in the cycle, read what the payer sent back, and explain it in plain words.",
          },
          {
            type: "paragraph",
            text: "What she is holding is an Explanation of Benefits (EOB). Payers send an EOB to the patient after they process a claim. It shows what was billed, what the plan allowed, what it paid, and what the patient may owe. $0 paid usually means the amount went to her deductible, or the claim was denied. Either way, she should wait for the statement from your office, and you can look up the claim while she is on the phone.",
          },
        ],
      },
      {
        heading: "The cycle, step by step",
        blocks: [
          {
            type: "table",
            caption: "Who does what",
            columns: ["Step", "What happens", "Usually done by"],
            rows: [
              ["Scheduling and pre-registration", "Collect demographics and insurance", "Front desk, patient access"],
              ["Eligibility and authorization", "Verify coverage; get referrals and approvals", "Front desk, referral coordinator"],
              ["Check-in", "Confirm information, get forms signed, collect the copay", "Front desk"],
              ["Encounter and documentation", "The provider sees the patient and documents the visit", "Provider, clinical staff"],
              ["Coding", "Turn the documentation into ICD-10-CM, CPT and HCPCS codes", "Coder"],
              ["Charge capture", "Enter the services and fees", "Coder or biller"],
              ["Claim scrubbing and submission", "Check the claim for errors and send it through a clearinghouse", "Biller"],
              ["Adjudication", "The payer reviews the claim and decides what to pay", "Payer"],
              ["Payment posting", "Record payments and adjustments from the remittance", "Payment poster"],
              ["Denials and appeals", "Fix and resubmit, or appeal", "Biller, A/R specialist"],
              ["Patient billing", "Send a statement for what the patient owes", "Patient accounts"],
            ],
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Put the cycle in order",
            prompt: "Arrange these steps from first to last.",
            items: [
              { id: "o1", text: "Verify eligibility" },
              { id: "o2", text: "Check the patient in and collect the copay" },
              { id: "o3", text: "Provider documents the visit" },
              { id: "o4", text: "Code the visit" },
              { id: "o5", text: "Scrub and submit the claim" },
              { id: "o6", text: "Payer adjudicates the claim" },
              { id: "o7", text: "Post the payment from the remittance" },
              { id: "o8", text: "Send the patient a statement" },
            ],
            explanation:
              "The patient statement comes last on purpose. Until the payer has paid and the payment is posted, you do not know what the patient owes.",
          },
          {
            type: "table",
            caption: "Two claim forms",
            columns: ["Form", "Used by", "Electronic version"],
            rows: [
              ["CMS-1500", "Physicians, practices and other professional providers", "837P"],
              ["UB-04 (CMS-1450)", "Hospitals and other facilities", "837I"],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Almost every claim goes out electronically through a clearinghouse, which checks it for errors and forwards it to the right payer. Each payer also sets a timely filing limit. A claim that arrives after the deadline can be denied, and the practice usually cannot bill the patient for it.",
          },
        ],
      },
      {
        heading: "Clean, rejected or denied",
        blocks: [
          {
            type: "key-terms",
            terms: [
              { term: "Clean claim", definition: "Complete and correct, so the payer can process it without asking for anything else." },
              { term: "Rejected claim", definition: "Fails edits before it is processed, for example a missing NPI or a bad member ID. It was never adjudicated. Fix it and resubmit." },
              { term: "Denied claim", definition: "Processed, but the payer refused to pay, for example no prior authorization or a non-covered service. Correct it if you can, or appeal." },
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Rejected or denied?",
            prompt: "Sort each claim by what happened to it.",
            buckets: [
              { id: "rej", label: "Rejected" },
              { id: "den", label: "Denied" },
            ],
            items: [
              { id: "d1", text: "The clearinghouse sends it back: the member ID is too short", bucket: "rej" },
              { id: "d2", text: "The payer processed it and refused payment: no prior authorization for the MRI", bucket: "den" },
              { id: "d3", text: "Returned because the patient's date of birth is blank", bucket: "rej" },
              { id: "d4", text: "The payer processed it: the service is not a covered benefit", bucket: "den" },
              { id: "d5", text: "The payer processed it: it arrived after the filing deadline", bucket: "den" },
              { id: "d6", text: "Returned because the provider's NPI is missing", bucket: "rej" },
            ],
            explanation:
              "Ask one question: did the payer actually process it? If it bounced on an error first, it was rejected. If the payer looked at it and said no, it was denied.",
          },
        ],
      },
      {
        heading: "Read the remittance",
        blocks: [
          {
            type: "paragraph",
            text: "The payer sends the provider a remittance advice (RA), or an electronic remittance advice (ERA, also called an 835). The patient gets the EOB. Both show the same lines: billed, allowed, adjustment, what the plan paid, and the patient's responsibility.",
          },
          {
            type: "worked-example",
            title: "Posting one line from a remittance",
            task: "Billed $320. Allowed $210. Deductible $60. Coinsurance 20% of what is left after the deductible.",
            steps: [
              {
                move: "Contractual adjustment: $320 - $210 = $110.",
                why: "An in-network provider writes off everything above the allowed amount. The patient never sees this part.",
              },
              {
                move: "After the deductible: $210 - $60 = $150.",
                why: "The patient's deductible comes off the allowed amount first.",
              },
              {
                move: "Coinsurance: 20% of $150 = $30.",
                why: "Coinsurance applies only after the deductible.",
              },
              {
                move: "Plan paid: $150 - $30 = $120. Patient responsibility: $60 + $30 = $90.",
                why: "Check your work: $120 + $90 = $210, the allowed amount. $210 + $110 = $320, the billed amount.",
              },
            ],
            result: "Post $120 paid and a $110 adjustment, and move $90 to patient responsibility.",
            takeaway: "Paid + patient responsibility = allowed. Allowed + adjustment = billed. If either check fails, look again.",
          },
          {
            type: "knowledge-check",
            question: "Billed $150. Allowed $100. The patient's coinsurance is $20. What does the plan pay?",
            options: ["$100", "$150", "$80", "$130"],
            correctIndex: 2,
            explanation: "The plan pays the allowed amount minus the patient's share: $100 - $20 = $80. The $50 above the allowed amount is the contractual adjustment.",
            optionRationales: [
              "$100 is the allowed amount. The patient's coinsurance comes out of it.",
              "$150 is the billed amount. The plan never pays more than it allows.",
              "Correct. $100 - $20 = $80.",
              "That subtracts the coinsurance from the billed amount instead of the allowed amount.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Which document explains a processed claim to the patient?",
            options: ["The ERA (835)", "The EOB", "The CMS-1500", "The aging report"],
            correctIndex: 1,
            explanation: "The Explanation of Benefits goes to the patient. The ERA goes to the provider.",
            optionRationales: [
              "The ERA is the electronic remittance sent to the provider.",
              "Correct.",
              "The CMS-1500 is the claim the provider sends to the payer.",
              "An aging report tracks unpaid balances inside the practice.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Follow the Claim. Type your answers and show all of your math.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Write the revenue cycle as a numbered list of at least 10 steps. Next to each step, name who usually does it.",
          "Explain the difference between a rejected claim and a denied claim, with one example of each.",
          "Post this remittance: Billed $410. Allowed $250. Deductible $50. Coinsurance 20% of what is left. Find the adjustment, the coinsurance, what the plan paid, and what the patient owes. (Check: the plan pays $160.)",
          "Compare the CMS-1500 and the UB-04 in 2 to 3 sentences.",
          "Name three things the front desk can do to prevent denials.",
          "Write what you would say to the patient in this lesson's scenario, in 3 to 4 plain sentences.",
        ],
      },
    ],
  },
];
