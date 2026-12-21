import { Lesson } from "@/types/lesson";

/**
 * Module 9 addition: a second "Excel at Work" lesson on the Discharged Not
 * Final Billed (DNFB) report. The practice workbook in
 * public/practice/medical-billing-coding/discharged-not-final-billed is built
 * from invented accounts at a fictional training hospital. No class dates or
 * due dates.
 */

const FILE =
  "/practice/medical-billing-coding/discharged-not-final-billed/Northstar%20DNFB%20Report.xlsx";

export const module9ExtraLessons: Lesson[] = [
  {
    slug: "excel-at-work-dnfb",
    title: "Excel at Work: Discharged Not Final Billed",
    description:
      "Work a hospital DNFB report in Excel: find the accounts past the bill hold, total them by hold reason, and tell each department what it owes the billing office.",
    duration: "35 min",
    videoUrl: "https://www.youtube.com/embed/AUu_uZRvBIQ",
    objectives: [
      "Explain what DNFB means and why it is watched every day",
      "Match each hold reason to the department that can clear it",
      "Sort and filter a DNFB report to the accounts that need work",
      "Subtotal or pivot the report by hold reason and responsible area",
      "Write a short status update a supervisor can act on",
    ],
    practiceFiles: [{ name: "Northstar DNFB Report.xlsx", url: FILE }],
    sections: [
      {
        heading: "Money that has not been billed yet",
        blocks: [
          {
            type: "scenario",
            role: "You are a patient financial services specialist at Northstar Training Hospital.",
            text: "Your supervisor stops by: \"DNFB is over a million dollars this morning. I need to know how much of it is past the bill hold, what is holding it, and which departments I need to call. Can you have it by ten?\"",
            task: "Turn a raw DNFB report into a three-line answer, backed by numbers.",
          },
          {
            type: "paragraph",
            text: "DNFB stands for Discharged Not Final Billed. These are accounts for patients who have gone home, but whose final bill has not been sent to the payer. Until the bill goes out, the hospital cannot be paid, and the payer's filing deadline keeps running. That is why revenue cycle leaders look at DNFB every day.",
          },
          {
            type: "paragraph",
            text: "Many hospitals hold every bill for a few days after discharge so late charges can post. This is called the bill hold. Accounts inside the hold are normal. Accounts past it are stuck, and each one is stuck for a reason that a specific department has to fix.",
          },
          {
            type: "table",
            caption: "Why accounts get stuck",
            columns: ["Hold reason", "What it means", "Who clears it"],
            rows: [
              ["Awaiting Coding", "The record has not been coded yet", "HIM / Coding"],
              ["Physician Query Open", "A coder asked the provider to clarify the documentation", "Physician"],
              ["Discharge Summary Not Signed", "The final summary is missing or unsigned", "Physician"],
              ["Late Charges", "A department has not entered all of its charges", "Charge Capture (Department)"],
              ["Authorization Missing", "No authorization on file for the stay or procedure", "Patient Access"],
              ["Billing Edit", "The claim failed a scrubber edit", "Patient Financial Services"],
            ],
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Who do you call?",
            prompt: "Drag each department to the hold reason it can clear.",
            items: [
              { id: "h1", text: "Awaiting Coding", match: "HIM / Coding" },
              { id: "h2", text: "Discharge Summary Not Signed", match: "Physician" },
              { id: "h3", text: "Late Charges", match: "Charge Capture (Department)" },
              { id: "h4", text: "Authorization Missing", match: "Patient Access" },
              { id: "h5", text: "Billing Edit", match: "Patient Financial Services" },
            ],
            explanation:
              "Billing cannot clear most of these holds alone. The value of a DNFB report is that it tells you exactly who to ask, and for how much money.",
          },
        ],
      },
      {
        heading: "Work the report in Excel",
        blocks: [
          {
            type: "paragraph",
            text: "Download the practice workbook. It has 64 accounts with these columns: Account Number, Patient, Patient Type, Admit Date, Discharge Date, Days Since Discharge, Financial Class, Payer, Total Charges, Hold Reason and Responsible Area. The \"About this file\" sheet says the bill hold is 3 days.",
          },
          {
            type: "worked-example",
            title: "From 64 rows to an answer",
            task: "How much is past the bill hold, what is holding it, and who needs to act?",
            steps: [
              {
                move: "Select any cell in the data and turn on Data > Filter.",
                why: "Filter arrows let you narrow the report without deleting anything.",
              },
              {
                move: "Filter Days Since Discharge with Number Filters > Greater Than > 3.",
                why: "Accounts inside the 3-day bill hold are normal. You only want the ones that are stuck.",
              },
              {
                move: "Select the Total Charges column and read the Sum in the status bar at the bottom of the window.",
                why: "The status bar sums only the visible cells, so it gives you the past-hold total in one click.",
              },
              {
                move: "Clear the filters. Insert > PivotTable. Put Hold Reason in Rows, Total Charges in Values (Sum), and Account Number in Values again (Count). Put Days Since Discharge in Filters and keep only values above 3.",
                why: "A PivotTable totals every hold reason at once, and you can swap Hold Reason for Responsible Area to get the department view.",
              },
              {
                move: "Sort the PivotTable by Sum of Total Charges, largest to smallest.",
                why: "The biggest dollar amount goes first in your update, because that is the call that frees the most money.",
              },
            ],
            result: "A table of hold reasons with an account count and a dollar total, largest first, for accounts past the bill hold.",
            takeaway: "Filter to what needs work, then summarize by the cause. The same two moves answer almost every report a supervisor asks for.",
          },
          {
            type: "callout",
            variant: "info",
            text: "No PivotTable? Sort the data by Hold Reason first, then use Data > Subtotal: at each change in Hold Reason, use Sum, add subtotal to Total Charges. Subtotal only works on data that is sorted by the column you group on.",
          },
          {
            type: "tip",
            text: "Add Home > Conditional Formatting > Highlight Cells Rules > Greater Than 7 on Days Since Discharge. Anything a week past discharge should jump out of the screen.",
          },
        ],
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "knowledge-check",
            question: "Two accounts are past the bill hold. Account A: $4,100, 12 days. Account B: $38,600, 5 days, Awaiting Coding. Which do you raise first with your supervisor?",
            options: [
              "Account A, because it is older",
              "Account B, because it is a much larger amount and coding can usually clear it quickly",
              "Neither, both are inside the bill hold",
              "Whichever has the lower account number",
            ],
            correctIndex: 1,
            explanation: "Both need work. A DNFB update leads with the dollars and the cause, and a large coding hold is often the fastest money to release. The older account still goes on the list.",
            optionRationales: [
              "Age matters, and Account A stays on the list, but the update leads with the larger dollars.",
              "Correct.",
              "Both are past a 3-day bill hold.",
              "Account numbers say nothing about priority.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Why must the data be sorted by Hold Reason before you use Data > Subtotal?",
            options: [
              "Subtotal only works on numbers",
              "Subtotal adds a total each time the value in the grouping column changes, so unsorted data gives many small subtotals",
              "Sorting deletes the duplicates",
              "It does not matter",
            ],
            correctIndex: 1,
            explanation: "Subtotal inserts a total row at every change in the grouping column. Sorting puts each reason's rows together so each reason gets one subtotal.",
            optionRationales: [
              "You group by a text column and total a number column.",
              "Correct.",
              "Sorting rearranges rows. It does not remove any.",
              "On unsorted data you would get a subtotal after almost every row.",
            ],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Answer your supervisor with the practice workbook. Use the 3-day bill hold.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "How many accounts are past the bill hold, and what are their total charges?",
          "Build a PivotTable of those accounts by Hold Reason, with a count and a sum, sorted largest first.",
          "Change the PivotTable to show Responsible Area instead. Which area has the most dollars waiting on it?",
          "How many accounts are more than 14 days past discharge?",
          "Write a three-sentence update for your supervisor: the total past the hold, the top two reasons with dollars, and who you will contact first.",
        ],
      },
      {
        type: "callout",
        variant: "info",
        text: "Answer check: 50 accounts and $877,670.11 are past the bill hold. Awaiting Coding is the largest reason, at $343,938.97 across 18 accounts. 11 accounts are more than 14 days past discharge.",
      },
    ],
  },
];
