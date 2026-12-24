import type { ContentBlock } from "@/types/lesson";

type PracticeExamQuestion = Extract<ContentBlock, { type: "practice-exam" }>["questions"][number];

/**
 * CBCS practice exam questions, written for BEOC Digital (not NHA items).
 * 100 questions weighted like NHA's CBCS test plan: Domain 1 = 15, Domain 2 = 20,
 * Domain 3 = 32, Domain 4 = 33. Codes and rules reflect the code sets and
 * guidelines current when written; review them each year when ICD-10-CM
 * (October) and CPT (January) change.
 */
export const cbcsPracticeQuestions: PracticeExamQuestion[] = [
  {
    id: "d1-01",
    domain: "d1",
    question: "Which of these happens first in the revenue cycle for a scheduled office visit?",
    options: [
      "Pre-registration and insurance verification",
      "Claim submission",
      "Payment posting",
      "Charge capture"
    ],
    correctIndex: 0,
    explanation: "The front end of the cycle starts before the patient arrives: scheduling, pre-registration and verifying coverage. Charges, claims and payments all come later."
  },
  {
    id: "d1-02",
    domain: "d1",
    question: "A woman calls asking for her adult father's lab results. He has not authorized the practice to share information with her. What should you do?",
    options: [
      "Give her the results if she can confirm his date of birth",
      "Politely decline, and explain that her father can authorize the practice to share with her",
      "Mail the results to her home address",
      "Give her the results, because she is family"
    ],
    correctIndex: 1,
    explanation: "Knowing a patient's date of birth does not give someone a right to his PHI. Without the patient's permission, or another HIPAA basis, you do not disclose it."
  },
  {
    id: "d1-03",
    domain: "d1",
    question: "HIPAA's minimum necessary standard does NOT apply to which disclosure?",
    options: [
      "Sending a claim to the patient's health plan",
      "Giving the billing staff access to accounts",
      "Sending records to another provider who is treating the patient",
      "Sending an account to a collection agency"
    ],
    correctIndex: 2,
    explanation: "Disclosures to a provider for treatment are exempt from minimum necessary. Payment and operations disclosures, including collections, are limited to what the task needs."
  },
  {
    id: "d1-04",
    domain: "d1",
    question: "Which disclosure requires the patient's written authorization?",
    options: [
      "Sharing the chart with a consulting physician",
      "Using records for the practice's internal quality review",
      "Sending a claim to the patient's insurer",
      "Sending records to a life insurance company reviewing the patient's application"
    ],
    correctIndex: 3,
    explanation: "Treatment, payment and health care operations do not need an authorization. A life insurance application is none of these, so the patient must authorize it in writing."
  },
  {
    id: "d1-05",
    domain: "d1",
    question: "An unencrypted laptop holding the PHI of 600 patients, all New York residents, is stolen. Who must be notified?",
    options: [
      "The affected patients, HHS, and prominent media outlets in New York",
      "Only HHS, in the practice's yearly report",
      "Only the affected patients",
      "The affected patients and HHS, and no one else"
    ],
    correctIndex: 0,
    explanation: "A breach affecting more than 500 residents of one state requires notice to the individuals, to HHS, and to prominent media in that state, without unreasonable delay and no later than 60 days after discovery."
  },
  {
    id: "d1-06",
    domain: "d1",
    question: "A provider documents a low-complexity visit, but the claim is billed at the highest level. What is this called?",
    options: [
      "Unbundling",
      "Upcoding",
      "Downcoding",
      "Balance billing"
    ],
    correctIndex: 1,
    explanation: "Upcoding is billing a higher level of service than the documentation supports."
  },
  {
    id: "d1-07",
    domain: "d1",
    question: "Billing each part of a procedure separately when one comprehensive code describes all of it is called:",
    options: [
      "Charge capture",
      "Coordination of benefits",
      "Unbundling",
      "Upcoding"
    ],
    correctIndex: 2,
    explanation: "Unbundling breaks a procedure that has one comprehensive code into separately billed parts, which overstates payment."
  },
  {
    id: "d1-08",
    domain: "d1",
    question: "What mainly separates fraud from abuse?",
    options: [
      "Whether a coder or a provider made the error",
      "The dollar amount involved",
      "Whether the payer is Medicare",
      "Intent: fraud is knowing and deliberate"
    ],
    correctIndex: 3,
    explanation: "Abuse describes practices that lead to improper payment without proof of intent. Fraud is done knowingly. The same billing pattern can be either, depending on intent."
  },
  {
    id: "d1-09",
    domain: "d1",
    question: "A medical supply company offers the office manager a gift card for each Medicare patient she sends its way. Which law does this violate?",
    options: [
      "The Anti-Kickback Statute",
      "The Fair Debt Collection Practices Act",
      "The HIPAA Security Rule",
      "The Stark Law"
    ],
    correctIndex: 0,
    explanation: "Offering anything of value in exchange for referrals of federal health program business is what the Anti-Kickback Statute prohibits. The Stark Law applies to physician self-referrals."
  },
  {
    id: "d1-10",
    domain: "d1",
    question: "Which law limits a physician from referring Medicare patients for certain designated health services to a business in which the physician has a financial interest?",
    options: [
      "The False Claims Act",
      "The Stark Law",
      "HIPAA",
      "The Anti-Kickback Statute"
    ],
    correctIndex: 1,
    explanation: "The Stark Law is the physician self-referral law. It covers designated health services such as lab work and imaging, and it applies even without intent."
  },
  {
    id: "d1-11",
    domain: "d1",
    question: "An employee knows her practice bills Medicare for visits that never happened. Under which law can she file a whistleblower (qui tam) lawsuit?",
    options: [
      "HIPAA",
      "The Truth in Lending Act",
      "The False Claims Act",
      "The Stark Law"
    ],
    correctIndex: 2,
    explanation: "The False Claims Act lets a private person file a qui tam suit on the government's behalf over false claims to federal programs."
  },
  {
    id: "d1-12",
    domain: "d1",
    question: "Why does a practice check new hires against the OIG's List of Excluded Individuals and Entities?",
    options: [
      "To confirm they passed a coding exam",
      "Because HIPAA requires a background check",
      "To verify their education",
      "Because federal health programs will not pay for services furnished by an excluded person"
    ],
    correctIndex: 3,
    explanation: "Medicare and Medicaid will not pay for items or services furnished, ordered or prescribed by an excluded individual, and employing one can bring penalties."
  },
  {
    id: "d1-13",
    domain: "d1",
    question: "An Original Medicare patient wants a screening test more often than Medicare covers it. When should the Advance Beneficiary Notice (ABN) be given?",
    options: [
      "Before the service, in time for the patient to decide",
      "Only if the patient asks for one",
      "When the patient receives the bill",
      "After the claim is denied"
    ],
    correctIndex: 0,
    explanation: "The ABN must be given before the service, so the patient can choose whether to receive it and accept financial responsibility."
  },
  {
    id: "d1-14",
    domain: "d1",
    question: "A patient calls, upset about a bill she does not understand. What is the best first step?",
    options: [
      "Tell her to call her insurance company",
      "Review the account and the remittance with her, line by line",
      "Write off the balance",
      "Send the account to collections"
    ],
    correctIndex: 1,
    explanation: "Explaining what was billed, what insurance paid and why the balance remains resolves most billing questions and keeps the relationship intact."
  },
  {
    id: "d1-15",
    domain: "d1",
    question: "Under HIPAA, how long does a practice generally have to act on a patient's request for a copy of her records?",
    options: [
      "24 hours",
      "10 business days",
      "30 days, with one possible 30-day extension",
      "90 days"
    ],
    correctIndex: 2,
    explanation: "The Privacy Rule gives a covered entity 30 days to act on a request for access, with one 30-day extension if the patient is told why in writing."
  },
  {
    id: "d2-01",
    domain: "d2",
    question: "When should a patient's insurance eligibility be verified?",
    options: [
      "Once a year, in January",
      "Only at the patient's first visit",
      "Before every visit",
      "Only when a claim is denied"
    ],
    correctIndex: 2,
    explanation: "Coverage changes with jobs, plan years and missed premiums. Verifying before every visit prevents eligibility denials."
  },
  {
    id: "d2-02",
    domain: "d2",
    question: "Which electronic transaction pair is used to ask about and receive a patient's eligibility and benefits?",
    options: [
      "837 and 835",
      "270 and 271",
      "276 and 277",
      "834 and 820"
    ],
    correctIndex: 1,
    explanation: "The 270 is the eligibility inquiry and the 271 is the response. The 837 is a claim, the 835 a remittance, and the 276 and 277 a claim status inquiry and response."
  },
  {
    id: "d2-03",
    domain: "d2",
    question: "Which HIPAA transaction is used to request a prior authorization?",
    options: [
      "270",
      "278",
      "837",
      "835"
    ],
    correctIndex: 1,
    explanation: "The 278 is the health care services review transaction, used for prior authorization and referral requests."
  },
  {
    id: "d2-04",
    domain: "d2",
    question: "A patient has a $1,000 deductible and has met $600 of it. The allowed amount for today's visit is $500, and coinsurance is 20% after the deductible. How much does the patient owe?",
    options: [
      "$100",
      "$400",
      "$420",
      "$500"
    ],
    correctIndex: 2,
    explanation: "The first $400 finishes the deductible. 20% of the remaining $100 is $20. The patient owes $400 + $20 = $420, and the plan pays $80."
  },
  {
    id: "d2-05",
    domain: "d2",
    question: "A plan has a $30 office visit copay and no deductible for office visits. The allowed amount is $120. What does the plan pay?",
    options: [
      "$120",
      "$90",
      "$30",
      "$150"
    ],
    correctIndex: 1,
    explanation: "The patient pays the $30 copay, and the plan pays the rest of the allowed amount: $120 - $30 = $90."
  },
  {
    id: "d2-06",
    domain: "d2",
    question: "A patient has already reached her plan's out-of-pocket maximum for the year. What does she usually owe for another covered, in-network service?",
    options: [
      "20% coinsurance",
      "The full charge",
      "Her usual copay",
      "Nothing; the plan pays 100% of the allowed amount"
    ],
    correctIndex: 3,
    explanation: "Once the out-of-pocket maximum is met, the plan pays covered in-network services in full for the rest of the plan year."
  },
  {
    id: "d2-07",
    domain: "d2",
    question: "The charge is $200 and the in-network allowed amount is $140. The plan pays $112 and the patient owes $28. What is the contractual adjustment?",
    options: [
      "$28",
      "$60",
      "$88",
      "$112"
    ],
    correctIndex: 1,
    explanation: "The contractual adjustment is the charge minus the allowed amount: $200 - $140 = $60, written off under the network contract."
  },
  {
    id: "d2-08",
    domain: "d2",
    question: "A child is covered by both parents' plans. The parents are married. The mother's birthday is March 10 and the father's is July 22. Under the birthday rule, which plan is primary?",
    options: [
      "The mother's, because her birthday comes first in the calendar year",
      "Whichever plan has the lower deductible",
      "Whichever plan the parents choose",
      "The father's, because he is older"
    ],
    correctIndex: 0,
    explanation: "The birthday rule looks only at month and day. The parent whose birthday falls earlier in the year has the primary plan. Birth year does not matter."
  },
  {
    id: "d2-09",
    domain: "d2",
    question: "A patient has coverage through her own job and also as a dependent on her spouse's plan. Which plan is primary for her?",
    options: [
      "Her spouse's plan",
      "Her own employer's plan",
      "The plan with the lower premium",
      "Whichever card she shows first"
    ],
    correctIndex: 1,
    explanation: "A plan that covers the person as an employee is primary over a plan that covers her as a dependent."
  },
  {
    id: "d2-10",
    domain: "d2",
    question: "A 67-year-old still works full time for a company with 250 employees and has its group health plan as well as Medicare Part B. Which is primary?",
    options: [
      "Neither; the patient pays first",
      "Medicare",
      "The employer group health plan",
      "Whichever paid last year"
    ],
    correctIndex: 2,
    explanation: "For a working person 65 or older covered by an employer with 20 or more employees, the group health plan is primary and Medicare is secondary."
  },
  {
    id: "d2-11",
    domain: "d2",
    question: "A retired 70-year-old has Medicare and a retiree plan from his former employer. Which is primary?",
    options: [
      "The retiree plan",
      "The plan with the larger network",
      "They split each claim equally",
      "Medicare"
    ],
    correctIndex: 3,
    explanation: "Retiree coverage is not based on current employment, so Medicare is primary and the retiree plan is secondary."
  },
  {
    id: "d2-12",
    domain: "d2",
    question: "A patient has both a commercial plan and Medicaid. Where does Medicaid fall in the billing order?",
    options: [
      "Always last: Medicaid is the payer of last resort",
      "Primary only for children",
      "It depends on which card is newer",
      "Always primary"
    ],
    correctIndex: 0,
    explanation: "Medicaid pays after all other coverage. Bill every other payer first."
  },
  {
    id: "d2-13",
    domain: "d2",
    question: "A patient is treated for a back injury he got lifting boxes at work. Who should be billed first?",
    options: [
      "His health insurance",
      "Workers' compensation",
      "The patient",
      "Medicaid"
    ],
    correctIndex: 1,
    explanation: "A work-related injury is billed to the employer's workers' compensation carrier, not the patient's health plan."
  },
  {
    id: "d2-14",
    domain: "d2",
    question: "At check-in, a patient says she started a new job and has a new insurance plan. What should registration do?",
    options: [
      "Ask her to call back next month",
      "Keep billing the old plan until it denies",
      "Scan the new card, verify eligibility, and update the account and the order of coverage",
      "Add the new plan as secondary"
    ],
    correctIndex: 2,
    explanation: "Update the coverage before the visit: a new card, a fresh eligibility check, and the right primary plan on the account."
  },
  {
    id: "d2-15",
    domain: "d2",
    question: "On an insurance policy, who is the subscriber?",
    options: [
      "Any dependent on the plan",
      "The employer's benefits office",
      "The provider who sees the patient",
      "The person who holds the policy"
    ],
    correctIndex: 3,
    explanation: "The subscriber (also called the insured or policyholder) is the person the plan is issued to. Dependents are covered through the subscriber."
  },
  {
    id: "d2-16",
    domain: "d2",
    question: "An HMO member wants to see a dermatologist. What is usually needed first?",
    options: [
      "A referral from her primary care provider",
      "An ABN",
      "A secondary insurance card",
      "Nothing; HMO members can see any specialist"
    ],
    correctIndex: 0,
    explanation: "HMOs usually require a referral from the primary care provider before the plan pays for a specialist visit."
  },
  {
    id: "d2-17",
    domain: "d2",
    question: "An MRI that the plan requires to be authorized is performed without a prior authorization. What is the most likely result?",
    options: [
      "The claim is paid at a lower rate",
      "The claim is denied for missing authorization",
      "The patient's deductible is waived",
      "The claim is sent to the secondary plan"
    ],
    correctIndex: 1,
    explanation: "Without a required authorization, the payer denies the claim. Checking authorization rules at scheduling prevents it."
  },
  {
    id: "d2-18",
    domain: "d2",
    question: "Why does registration scan the back of the insurance card as well as the front?",
    options: [
      "It does not; only the front matters",
      "The back shows the patient's diagnosis",
      "The back often lists claim addresses and phone numbers for the payer",
      "The back holds the patient's signature"
    ],
    correctIndex: 2,
    explanation: "The back of the card usually carries the payer's claims address, phone numbers for providers and other contact information billing needs."
  },
  {
    id: "d2-19",
    domain: "d2",
    question: "The eligibility response shows the patient's coverage ended last month. What is the best next step?",
    options: [
      "Cancel the appointment without explanation",
      "Bill Medicaid",
      "See the patient and bill the old plan",
      "Ask the patient about current coverage, and if there is none, discuss self-pay options before the visit"
    ],
    correctIndex: 3,
    explanation: "Find out whether there is new coverage before the visit. If there is not, the patient can decide with full information about cost."
  },
  {
    id: "d2-20",
    domain: "d2",
    question: "What identifier appears on a current Medicare card?",
    options: [
      "A Medicare Beneficiary Identifier (MBI) of 11 characters",
      "The patient's driver's license number",
      "The provider's NPI",
      "The patient's Social Security number"
    ],
    correctIndex: 0,
    explanation: "Medicare cards now carry an 11-character MBI that is not based on the Social Security number."
  },
  {
    id: "d3-01",
    domain: "d3",
    question: "In an outpatient visit, the provider documents fever and cough, \"rule out pneumonia.\" What do you code?",
    options: [
      "J18.9, pneumonia, unspecified organism",
      "R50.9 fever and R05.9 cough",
      "J18.9, R50.9 and R05.9",
      "Z03.89, observation for suspected condition"
    ],
    correctIndex: 1,
    explanation: "In the outpatient setting, do not code a diagnosis described as rule out, probable or suspected. Code the signs and symptoms that are documented."
  },
  {
    id: "d3-02",
    domain: "d3",
    question: "A patient with a sore throat is diagnosed with strep pharyngitis. What do you code?",
    options: [
      "R07.0 only",
      "J02.9 and R07.0",
      "J02.0 only",
      "J02.0 and R07.0 sore throat"
    ],
    correctIndex: 2,
    explanation: "A symptom that is routinely part of a confirmed diagnosis is not coded separately. The sore throat is integral to strep pharyngitis."
  },
  {
    id: "d3-03",
    domain: "d3",
    question: "What happens to an ICD-10-CM code that is reported with fewer characters than the code requires?",
    options: [
      "The payer adds the missing characters",
      "It is treated as unspecified",
      "It is accepted at a lower payment",
      "It is invalid"
    ],
    correctIndex: 3,
    explanation: "A code must be reported to the full number of characters available. A code missing required characters is invalid."
  },
  {
    id: "d3-04",
    domain: "d3",
    question: "Which 7th character is used for a fracture while the patient is receiving active treatment?",
    options: [
      "A",
      "D",
      "S",
      "X"
    ],
    correctIndex: 0,
    explanation: "A is the initial encounter (active treatment), D is a subsequent encounter during healing, and S is a sequela."
  },
  {
    id: "d3-05",
    domain: "d3",
    question: "When is the placeholder X used in an ICD-10-CM code?",
    options: [
      "To fill empty positions when a code needs a 7th character but has fewer than six characters",
      "To show the code is temporary",
      "To show the diagnosis is uncertain",
      "To mark an unspecified diagnosis"
    ],
    correctIndex: 0,
    explanation: "The X holds the empty positions so the 7th character lands in the 7th place."
  },
  {
    id: "d3-06",
    domain: "d3",
    question: "What does an Excludes1 note mean?",
    options: [
      "The two conditions may be coded together if both are present",
      "The two conditions are not reported together",
      "The excluded code must be sequenced first",
      "The excluded code is optional"
    ],
    correctIndex: 1,
    explanation: "Excludes1 means \"not coded here\": the two conditions should not be reported together. An Excludes2 note means the patient may have both, and both may be coded."
  },
  {
    id: "d3-07",
    domain: "d3",
    question: "What does an Excludes2 note mean?",
    options: [
      "The code is no longer valid",
      "The conditions can never be coded together",
      "The condition is not part of this code, but the patient may have both, and both may be coded",
      "The second code is always sequenced first"
    ],
    correctIndex: 2,
    explanation: "Excludes2 means \"not included here.\" When the patient has both conditions, you may report both codes."
  },
  {
    id: "d3-08",
    domain: "d3",
    question: "A code in the Tabular List is a manifestation code (shown in italics, often with a note to code first the underlying disease). How is it sequenced?",
    options: [
      "It is optional",
      "It replaces the underlying condition",
      "It is always first-listed",
      "It is never first-listed; the underlying condition is coded first"
    ],
    correctIndex: 3,
    explanation: "Manifestation codes describe what a disease causes, so the etiology is coded first and the manifestation follows."
  },
  {
    id: "d3-09",
    domain: "d3",
    question: "A patient has type 2 diabetes with diabetic chronic kidney disease, stage 3a. Which codes are correct?",
    options: [
      "E11.22 and N18.31",
      "N18.31 and E11.9",
      "E11.22 only",
      "E11.9 and N18.31"
    ],
    correctIndex: 0,
    explanation: "E11.22 is type 2 diabetes with diabetic CKD, and its note says to use an additional code for the CKD stage, N18.31."
  },
  {
    id: "d3-10",
    domain: "d3",
    question: "A patient has hypertension and stage 2 chronic kidney disease. The provider does not state that they are related. How is this coded?",
    options: [
      "I10 and N18.2",
      "I12.9 and N18.2",
      "N18.2 only",
      "I10 only"
    ],
    correctIndex: 1,
    explanation: "ICD-10-CM presumes a causal relationship between hypertension and CKD unless the provider says they are unrelated, so it is hypertensive CKD, I12.9, with N18.2 for the stage."
  },
  {
    id: "d3-11",
    domain: "d3",
    question: "A patient with type 2 diabetes takes insulin every day. Which code is added for the insulin use?",
    options: [
      "Z79.899",
      "No code is added",
      "Z79.4",
      "E10.9"
    ],
    correctIndex: 2,
    explanation: "Z79.4 reports long-term (current) use of insulin. Insulin use does not make the diabetes type 1."
  },
  {
    id: "d3-12",
    domain: "d3",
    question: "During an annual adult physical, the provider finds new hypertension. Which codes are correct?",
    options: [
      "I10 only",
      "Z00.00 only",
      "Z00.00 and I10",
      "Z00.01 and I10"
    ],
    correctIndex: 3,
    explanation: "Z00.01 is the general adult exam with abnormal findings, and the abnormal finding, I10, is coded as well."
  },
  {
    id: "d3-13",
    domain: "d3",
    question: "In the outpatient setting, which diagnosis is listed first?",
    options: [
      "The condition chiefly responsible for the visit",
      "The oldest chronic condition",
      "Whichever the coder chooses",
      "The most expensive condition"
    ],
    correctIndex: 0,
    explanation: "The first-listed diagnosis is the reason, chiefly responsible, for the encounter."
  },
  {
    id: "d3-14",
    domain: "d3",
    question: "A patient comes in only for a flu shot. Which diagnosis code goes with the vaccine?",
    options: [
      "Z71.89",
      "Z23",
      "Z00.00",
      "J11.1"
    ],
    correctIndex: 1,
    explanation: "Z23 is the encounter for immunization."
  },
  {
    id: "d3-15",
    domain: "d3",
    question: "Which statement about ICD-10-CM external cause codes is true?",
    options: [
      "They are used only for Medicare",
      "They are always first-listed",
      "They are never first-listed",
      "They replace the injury code"
    ],
    correctIndex: 2,
    explanation: "External cause codes explain how an injury happened. They are reported after the injury code and are never the first-listed diagnosis."
  },
  {
    id: "d3-16",
    domain: "d3",
    question: "If the type of diabetes is not documented, what does ICD-10-CM default to?",
    options: [
      "E13, other specified",
      "R73.9, hyperglycemia",
      "E10, type 1",
      "E11, type 2"
    ],
    correctIndex: 3,
    explanation: "The guidelines default to E11, type 2 diabetes, when the type is not documented."
  },
  {
    id: "d3-17",
    domain: "d3",
    question: "CPT Category II codes, which end in the letter F, are used for:",
    options: [
      "Performance measurement and quality tracking",
      "Supplies and drugs",
      "Anesthesia",
      "Emerging technology"
    ],
    correctIndex: 0,
    explanation: "Category II codes are tracking codes for quality measures. Category III codes, which end in T, are temporary codes for emerging technology."
  },
  {
    id: "d3-18",
    domain: "d3",
    question: "The provider gives an intramuscular injection of a drug the office purchased. Which code sets describe the visit's services?",
    options: [
      "CPT for the drug and HCPCS Level II for the injection",
      "CPT for the injection and HCPCS Level II for the drug",
      "ICD-10-CM for both",
      "HCPCS Level II for both"
    ],
    correctIndex: 1,
    explanation: "CPT covers administering the injection. HCPCS Level II, usually a J code, covers the drug itself."
  },
  {
    id: "d3-19",
    domain: "d3",
    question: "J0696 is described as ceftriaxone sodium, per 250 mg. The patient received 500 mg. How many units are billed?",
    options: [
      "1",
      "2",
      "4",
      "500"
    ],
    correctIndex: 1,
    explanation: "Divide the dose by the amount in the descriptor: 500 ÷ 250 = 2 units."
  },
  {
    id: "d3-20",
    domain: "d3",
    question: "The office draws the patient's blood and sends it to an outside lab, which bills the tests. What does the office bill?",
    options: [
      "Both the venipuncture and the tests",
      "The lab tests",
      "The venipuncture (36415) only",
      "Nothing"
    ],
    correctIndex: 2,
    explanation: "The lab that performs the tests bills for them. The office bills for collecting the specimen."
  },
  {
    id: "d3-21",
    domain: "d3",
    question: "On the same day as a minor procedure, the provider also performs a significant, separately identifiable E/M service. Which modifier goes on the E/M code?",
    options: [
      "59",
      "25",
      "51",
      "76"
    ],
    correctIndex: 1,
    explanation: "Modifier 25 tells the payer the E/M service was significant and separately identifiable from the procedure."
  },
  {
    id: "d3-22",
    domain: "d3",
    question: "Which HCPCS modifier is a more specific alternative to modifier 59, used when a service was performed on a separate organ or structure?",
    options: [
      "XE",
      "XS",
      "XP",
      "XU"
    ],
    correctIndex: 1,
    explanation: "XS means separate structure. XE is a separate encounter, XP a separate practitioner, and XU an unusual non-overlapping service."
  },
  {
    id: "d3-23",
    domain: "d3",
    question: "A radiologist reads and reports an X-ray that was taken with the hospital's equipment. Which modifier does the radiologist use?",
    options: [
      "50",
      "91",
      "TC",
      "26"
    ],
    correctIndex: 3,
    explanation: "Modifier 26 is the professional component: the interpretation. The facility that owns the equipment bills the technical component, TC."
  },
  {
    id: "d3-24",
    domain: "d3",
    question: "Which modifier reports that a procedure was performed on both sides of the body in the same session?",
    options: [
      "50",
      "51",
      "LT",
      "RT"
    ],
    correctIndex: 0,
    explanation: "Modifier 50 is bilateral procedure. RT and LT identify one side."
  },
  {
    id: "d3-25",
    domain: "d3",
    question: "A lab test is repeated on the same day because the provider needs a new result to manage the patient. Which modifier applies?",
    options: [
      "76",
      "77",
      "91",
      "59"
    ],
    correctIndex: 2,
    explanation: "Modifier 91 is for a medically necessary repeat clinical lab test on the same day. It is not used when a test is rerun because of a specimen or equipment problem."
  },
  {
    id: "d3-26",
    domain: "d3",
    question: "A patient saw Dr. Lin two years ago. Today she sees Dr. Patel, who is in the same specialty and the same group. Is she a new or established patient?",
    options: [
      "New, because she has not seen Dr. Patel",
      "Established, because she received services from the same specialty in the same group within three years",
      "New, because more than one year has passed",
      "It depends on her insurance"
    ],
    correctIndex: 1,
    explanation: "A patient is established if she received professional services from a provider of the same specialty in the same group within the past three years."
  },
  {
    id: "d3-27",
    domain: "d3",
    question: "Since 2021, office and outpatient E/M levels are chosen based on:",
    options: [
      "The length of the note",
      "History and exam only",
      "Medical decision making or total time on the date of the encounter",
      "The number of diagnoses only"
    ],
    correctIndex: 2,
    explanation: "Office E/M levels are selected using medical decision making or the provider's total time on the date of the visit."
  },
  {
    id: "d3-28",
    domain: "d3",
    question: "An established patient's visit is coded by time. The provider documents 32 minutes of total time on the date of the visit. Which code fits?",
    options: [
      "99213",
      "99214",
      "99215",
      "99212"
    ],
    correctIndex: 1,
    explanation: "32 minutes meets the 30-minute threshold for 99214 but not the 40 minutes for 99215."
  },
  {
    id: "d3-29",
    domain: "d3",
    question: "Which office visit code may be reported for a brief visit that does not require a physician or other qualified provider to be present?",
    options: [
      "99211",
      "99212",
      "99202",
      "99205"
    ],
    correctIndex: 0,
    explanation: "99211 is the established patient visit that may not require the presence of a physician or other qualified health care professional, such as a nurse blood pressure check."
  },
  {
    id: "d3-30",
    domain: "d3",
    question: "A 45-year-old established patient comes in for a routine annual preventive exam. Which code fits?",
    options: [
      "99386",
      "99396",
      "99214",
      "99395"
    ],
    correctIndex: 1,
    explanation: "99396 is the established patient preventive visit for ages 40 to 64. 99386 is the new patient code for the same ages, and 99395 covers ages 18 to 39."
  },
  {
    id: "d3-31",
    domain: "d3",
    question: "The documentation is unclear or conflicting about what the provider diagnosed. What should the coder do?",
    options: [
      "Code the most likely condition",
      "Leave the diagnosis off the claim",
      "Choose the code that pays best",
      "Query the provider"
    ],
    correctIndex: 3,
    explanation: "Coders code from documentation, not assumption. When documentation is unclear or conflicting, query the provider."
  },
  {
    id: "d3-32",
    domain: "d3",
    question: "The provider checks 99215 on the encounter form, but the note supports only low medical decision making. What should happen?",
    options: [
      "Code from the documentation, and query the provider if the level is in doubt",
      "Bill 99215 and add modifier 25",
      "Bill the average of the two levels",
      "Bill 99215, because the provider chose it"
    ],
    correctIndex: 0,
    explanation: "The code must be supported by the note. Billing a level the documentation does not support is upcoding."
  },
  {
    id: "d4-01",
    domain: "d4",
    question: "Where are diagnosis codes entered on the CMS-1500, and how many fit?",
    options: [
      "Box 24A, up to 4",
      "Box 21, up to 12 (A through L)",
      "Box 23, up to 6",
      "Box 33, up to 8"
    ],
    correctIndex: 1,
    explanation: "Box 21 holds up to 12 diagnosis codes, lettered A through L."
  },
  {
    id: "d4-02",
    domain: "d4",
    question: "What goes in Box 24E of the CMS-1500?",
    options: [
      "The rendering provider's NPI",
      "The charge",
      "The diagnosis pointer linking the service line to a diagnosis in Box 21",
      "The place of service"
    ],
    correctIndex: 2,
    explanation: "Box 24E points each service line to the diagnosis letters in Box 21 that support it."
  },
  {
    id: "d4-03",
    domain: "d4",
    question: "On the CMS-1500, Box 24J holds the rendering provider's NPI. Where does the billing provider's NPI go?",
    options: [
      "Box 25",
      "Box 17b",
      "Box 32a",
      "Box 33a"
    ],
    correctIndex: 3,
    explanation: "Box 33 is the billing provider's information, and 33a is its NPI. Box 32a is the service facility and 17b the referring provider."
  },
  {
    id: "d4-04",
    domain: "d4",
    question: "Where is a prior authorization number entered on the CMS-1500?",
    options: [
      "Box 23",
      "Box 11",
      "Box 19",
      "Box 26"
    ],
    correctIndex: 0,
    explanation: "Box 23 holds the prior authorization number."
  },
  {
    id: "d4-05",
    domain: "d4",
    question: "A paid claim had the wrong date of service. You send a corrected claim. What resubmission code goes in Box 22?",
    options: [
      "1",
      "7",
      "8",
      "9"
    ],
    correctIndex: 1,
    explanation: "Frequency code 7 replaces a prior claim. Code 8 voids it."
  },
  {
    id: "d4-06",
    domain: "d4",
    question: "Which CMS-1500 box carries the insured's signature authorizing the plan to pay the provider directly (assignment of benefits)?",
    options: [
      "Box 12",
      "Box 13",
      "Box 31",
      "Box 2"
    ],
    correctIndex: 1,
    explanation: "Box 13 is the authorization to pay benefits to the provider. Box 12 authorizes release of information to process the claim."
  },
  {
    id: "d4-07",
    domain: "d4",
    question: "What place of service code is used for a visit in the physician's office?",
    options: [
      "11",
      "21",
      "22",
      "23"
    ],
    correctIndex: 0,
    explanation: "POS 11 is office. 21 is inpatient hospital, 22 on-campus outpatient hospital, and 23 emergency room."
  },
  {
    id: "d4-08",
    domain: "d4",
    question: "The 837P is the electronic version of which paper claim?",
    options: [
      "Remittance advice",
      "UB-04",
      "CMS-1500",
      "ABN"
    ],
    correctIndex: 2,
    explanation: "The 837P (professional) corresponds to the CMS-1500. The 837I (institutional) corresponds to the UB-04."
  },
  {
    id: "d4-09",
    domain: "d4",
    question: "What does a clearinghouse do?",
    options: [
      "Sets the fee schedule",
      "Collects from patients",
      "Pays claims for the payer",
      "Checks claims for errors and forwards them to payers, returning reports on problems"
    ],
    correctIndex: 3,
    explanation: "A clearinghouse edits claims, formats them for each payer, forwards them, and reports rejections back to the practice."
  },
  {
    id: "d4-10",
    domain: "d4",
    question: "What is the difference between a rejected claim and a denied claim?",
    options: [
      "A rejected claim was not accepted for processing; a denied claim was processed and not paid",
      "A denied claim was never received",
      "A rejected claim must be appealed",
      "There is no difference"
    ],
    correctIndex: 0,
    explanation: "A rejection, such as an invalid member ID, is fixed and resubmitted. A denial was adjudicated, so it is corrected or appealed."
  },
  {
    id: "d4-11",
    domain: "d4",
    question: "What is the most reliable way to find services that were performed but never billed?",
    options: [
      "Wait for patients to call",
      "Reconcile the day's schedule and encounters against the charges entered",
      "Check the aging report",
      "Review denials"
    ],
    correctIndex: 1,
    explanation: "Comparing who was seen with what was charged catches missed charges before the filing deadline."
  },
  {
    id: "d4-12",
    domain: "d4",
    question: "Which payer document shows the allowed amount, payment, adjustments and patient responsibility for each claim line?",
    options: [
      "The superbill",
      "The CMS-1500",
      "The remittance advice (EOB or ERA)",
      "The ABN"
    ],
    correctIndex: 2,
    explanation: "The remittance advice, on paper an EOB and electronically an 835 ERA, explains how each line was paid."
  },
  {
    id: "d4-13",
    domain: "d4",
    question: "The charge is $150 and the allowed amount is $120. The plan pays $96 and applies $24 to coinsurance. After posting, what balance is billed to the patient?",
    options: [
      "$0",
      "$24",
      "$30",
      "$54"
    ],
    correctIndex: 1,
    explanation: "$30 is the contractual adjustment ($150 - $120), and the $24 coinsurance is the patient's share."
  },
  {
    id: "d4-14",
    domain: "d4",
    question: "On a remittance, what does group code PR mean?",
    options: [
      "Paid and reviewed",
      "Prior authorization required",
      "Payer reduction the provider writes off",
      "Patient responsibility, which may be billed to the patient"
    ],
    correctIndex: 3,
    explanation: "PR is patient responsibility, such as deductible, coinsurance or copay. CO is a contractual obligation the provider cannot bill to the patient."
  },
  {
    id: "d4-15",
    domain: "d4",
    question: "A remittance line shows PR-1. What does the patient owe it for?",
    options: [
      "Deductible",
      "Coinsurance",
      "Copay",
      "A non-covered service"
    ],
    correctIndex: 0,
    explanation: "Reason code 1 is the deductible, 2 is coinsurance, and 3 is copay."
  },
  {
    id: "d4-16",
    domain: "d4",
    question: "A claim is denied with CO-16, the claim lacks information or has a billing error. What is the usual fix?",
    options: [
      "Write it off",
      "Correct the missing or wrong information and resubmit",
      "Bill the patient",
      "File a second-level appeal"
    ],
    correctIndex: 1,
    explanation: "CO-16 usually means something on the claim is missing or invalid. Correct it and resubmit."
  },
  {
    id: "d4-17",
    domain: "d4",
    question: "A claim is denied with CO-29, the time limit for filing has expired. What usually happens next?",
    options: [
      "Bill the patient",
      "Resubmit with a new date of service",
      "Write it off unless you have proof the claim was filed on time",
      "Send it to the secondary payer as primary"
    ],
    correctIndex: 2,
    explanation: "A timely filing denial is usually written off. It can be overturned only with proof the original claim was filed within the limit."
  },
  {
    id: "d4-18",
    domain: "d4",
    question: "What is the timely filing limit for most Medicare claims?",
    options: [
      "90 days from the date of service",
      "6 months from the date of service",
      "12 months from the date of service",
      "2 years from the date of service"
    ],
    correctIndex: 2,
    explanation: "Medicare claims must generally be filed within 12 months (one calendar year) of the date of service."
  },
  {
    id: "d4-19",
    domain: "d4",
    question: "What is the first level of appeal for a Medicare Part B claim, and the usual deadline to file it?",
    options: [
      "A hearing before a judge, within 30 days",
      "Review by the Medicare Appeals Council, within 1 year",
      "Reconsideration by a QIC, within 60 days",
      "Redetermination by the Medicare contractor, within 120 days of receiving the initial determination"
    ],
    correctIndex: 3,
    explanation: "The first level is a redetermination by the Medicare Administrative Contractor, generally requested within 120 days."
  },
  {
    id: "d4-20",
    domain: "d4",
    question: "If a Medicare redetermination is unfavorable, what is the second level of appeal?",
    options: [
      "Reconsideration by a Qualified Independent Contractor (QIC)",
      "Federal district court",
      "A new claim",
      "Review by the patient's secondary plan"
    ],
    correctIndex: 0,
    explanation: "The second level is a reconsideration by a QIC, generally requested within 180 days of the redetermination decision."
  },
  {
    id: "d4-21",
    domain: "d4",
    question: "A claim was denied because the coder put the wrong CPT code on it. What is the right way to fix it?",
    options: [
      "File an appeal arguing the payer is wrong",
      "Send a corrected claim with the right code",
      "Bill the patient",
      "Write it off"
    ],
    correctIndex: 1,
    explanation: "When the error is yours, a corrected (replacement) claim is the fix. Appeals are for decisions you believe the payer got wrong."
  },
  {
    id: "d4-22",
    domain: "d4",
    question: "On an aging report, which accounts should usually be worked first?",
    options: [
      "Accounts in alphabetical order",
      "The newest accounts",
      "The oldest, highest-dollar accounts, especially those near a filing deadline",
      "Accounts with balances under $10"
    ],
    correctIndex: 2,
    explanation: "Money gets harder to collect with age, and deadlines do not move. Start with the oldest, largest balances."
  },
  {
    id: "d4-23",
    domain: "d4",
    question: "A practice has $90,000 in accounts receivable and average daily charges of $3,000. What are its days in A/R?",
    options: [
      "3",
      "30",
      "90",
      "270"
    ],
    correctIndex: 1,
    explanation: "Days in A/R = total A/R ÷ average daily charges = $90,000 ÷ $3,000 = 30 days."
  },
  {
    id: "d4-24",
    domain: "d4",
    question: "What does an NCCI procedure-to-procedure (PTP) edit identify?",
    options: [
      "Services that need prior authorization",
      "The patient's deductible",
      "The maximum units of a service per day",
      "Pairs of codes that should not normally be billed together for the same patient on the same day"
    ],
    correctIndex: 3,
    explanation: "PTP edits list code pairs that are not usually reported together. Some can be bypassed with a modifier when documentation supports it."
  },
  {
    id: "d4-25",
    domain: "d4",
    question: "What is a Medically Unlikely Edit (MUE)?",
    options: [
      "A limit on the units of a service usually reported for one patient on one day",
      "A code that is never covered",
      "A list of excluded providers",
      "A diagnosis that does not support a procedure"
    ],
    correctIndex: 0,
    explanation: "An MUE is the maximum number of units of a service that would usually be reported for a patient on a single date of service."
  },
  {
    id: "d4-26",
    domain: "d4",
    question: "The primary payer has paid. How do you bill the secondary payer?",
    options: [
      "Send the same claim again without changes",
      "Send a claim with the primary payer's payment information (its remittance)",
      "Bill the patient instead",
      "Wait for the secondary payer to call"
    ],
    correctIndex: 1,
    explanation: "The secondary payer needs to see what the primary allowed and paid, so its claim includes the primary's remittance information."
  },
  {
    id: "d4-27",
    domain: "d4",
    question: "The federal Fair Debt Collection Practices Act mainly governs:",
    options: [
      "Medicare appeals",
      "Providers collecting copays at check-in",
      "Third-party debt collectors",
      "Insurance companies paying claims"
    ],
    correctIndex: 2,
    explanation: "The FDCPA mainly regulates third-party debt collectors, such as an outside collection agency. State laws may add their own rules."
  },
  {
    id: "d4-28",
    domain: "d4",
    question: "When is the best time to collect a known copay?",
    options: [
      "After the claim is paid",
      "On the first statement",
      "When the account goes to collections",
      "At check-in, before the visit"
    ],
    correctIndex: 3,
    explanation: "Collecting the copay at check-in is the easiest and cheapest collection the practice will ever make."
  },
  {
    id: "d4-29",
    domain: "d4",
    question: "A practice finds that Medicare overpaid a claim. What is it required to do?",
    options: [
      "Report and return the overpayment, generally within 60 days of identifying it",
      "Apply it to the patient's next visit",
      "Wait until year-end",
      "Keep it unless Medicare asks"
    ],
    correctIndex: 0,
    explanation: "Overpayments from Medicare must be reported and returned, generally within 60 days of being identified. Keeping a known overpayment creates False Claims Act exposure."
  },
  {
    id: "d4-30",
    domain: "d4",
    question: "Ten claims to one payer were denied this month for the same missing modifier. What is the best response?",
    options: [
      "Appeal each one separately and change nothing",
      "Correct and resubmit them, and fix the charge setup or rule that caused the error",
      "Write them all off",
      "Stop billing that payer"
    ],
    correctIndex: 1,
    explanation: "Fix the claims, then fix the cause, so the same denial does not repeat next month."
  },
  {
    id: "d4-31",
    domain: "d4",
    question: "A claim is denied as not medically necessary (CO-50). What should you check first?",
    options: [
      "Whether the provider is in network",
      "Whether the patient paid a copay",
      "Whether the diagnosis linked to the service supports it, and what the documentation says",
      "Whether the claim was sent on paper"
    ],
    correctIndex: 2,
    explanation: "Medical necessity is shown by the diagnosis and documentation. Check the diagnosis pointer and the note before correcting or appealing."
  },
  {
    id: "d4-32",
    domain: "d4",
    question: "A service was denied as included in another service paid on the same day (bundled). What should you do?",
    options: [
      "Bill the patient for the bundled service",
      "Resubmit the same claim",
      "Always add modifier 59 and resubmit",
      "Check the NCCI edit and the documentation; use a modifier only if the services were truly distinct"
    ],
    correctIndex: 3,
    explanation: "A modifier is appropriate only when documentation shows the services were distinct. Otherwise the bundled service is adjusted off."
  },
  {
    id: "d4-33",
    domain: "d4",
    question: "An Original Medicare patient signed a valid ABN before a service that Medicare then denied as not medically necessary. What modifier was added to the claim, and who pays?",
    options: [
      "GA; the patient may be billed",
      "GZ; the practice writes it off",
      "25; Medicare pays",
      "GY; the secondary plan pays"
    ],
    correctIndex: 0,
    explanation: "Modifier GA shows a valid ABN is on file. If Medicare denies the service, the patient who signed the ABN may be billed."
  }
];
