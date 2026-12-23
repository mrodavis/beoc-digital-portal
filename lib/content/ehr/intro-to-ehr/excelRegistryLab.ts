import { Lesson } from "@/types/lesson";

/**
 * Module 7 addition: working an EHR patient-registry export in Excel.
 * The practice workbook in public/practice/ehr/patient-registry holds
 * invented patients at a fictional practice. No class dates or due dates.
 */

const FILE = "/practice/ehr/patient-registry/Lakeside%20Diabetes%20Registry.xlsx";

export const excelRegistryLab: Lesson = {
  slug: "ehr-data-in-excel",
  title: "EHR Data in Excel: Sort, Filter and Summarize a Patient Registry",
  description:
    "Take a registry exported from the EHR and answer the questions a care team asks: who is out of control, who is overdue, and how each provider's panel is doing.",
  duration: "35 min",
  videoUrl: "https://www.youtube.com/embed/a0lqz5eZdYA",
  objectives: [
    "Explain what a patient registry is and why practices build one",
    "Filter a registry on a lab value and on days since the last visit",
    "Combine two filters to find the patients who need outreach first",
    "Summarize the registry by provider with a PivotTable",
    "Protect PHI when you work with exported data",
  ],
  practiceFiles: [{ name: "Lakeside Diabetes Registry.xlsx", url: FILE }],
  sections: [
    {
      heading: "From database to to-do list",
      blocks: [
        {
          type: "scenario",
          role: "You support the care team at Lakeside Medical Associates.",
          text: "The medical director asks: \"How many of our diabetic patients have an A1c of 9 or higher, and how many of those haven't been seen in six months? I want them called this week. And show me how each provider's panel looks.\"",
          task: "Export the registry, find the patients who need a call first, and summarize by provider.",
        },
        {
          type: "paragraph",
          text: "In the previous lesson you saw that the EHR is a database. A registry is one of the most useful things it produces: a list of every patient with a condition, with the values the team tracks, such as the last A1c, the last visit and whether the yearly eye exam is done. Practices in value-based and medical home models use registries to find patients who are falling through the cracks.",
        },
        {
          type: "callout",
          variant: "warning",
          text: "A registry export is full of PHI. Save it only where your employer allows, never email it to yourself, close it when you are done, and delete working copies according to policy. The practice file here is invented, so you can practice freely.",
        },
      ],
    },
    {
      heading: "Work the registry",
      blocks: [
        {
          type: "paragraph",
          text: "Download the practice workbook. It has 80 patients and these columns: MRN, Patient, Date of Birth, Age, Provider, Payer, Last Visit, Days Since Last Visit, Last A1c (%), A1c Date, Last BP, On Insulin and Eye Exam This Year. The \"About this file\" sheet lists the clinic's goals.",
        },
        {
          type: "worked-example",
          title: "Who gets a call first?",
          task: "Find patients with an A1c of 9.0 or higher who have not been seen in more than 180 days.",
          steps: [
            {
              move: "Click any cell in the data and turn on Data > Filter.",
              why: "Filters narrow the list without changing or deleting anything.",
            },
            {
              move: "On Last A1c (%), choose Number Filters > Greater Than Or Equal To > 9.",
              why: "9.0 is the clinic's line for poor control. Read the count in the status bar at the bottom left.",
            },
            {
              move: "Now, on Days Since Last Visit, choose Number Filters > Greater Than > 180.",
              why: "Filters stack. The list now shows only patients who meet both conditions.",
            },
            {
              move: "Sort the result by Last A1c (%), largest to smallest.",
              why: "The highest values go to the top of the call list.",
            },
          ],
          result: "A short, sorted call list of patients who are both poorly controlled and overdue.",
          takeaway: "Each filter answers one question. Stacking them answers the question the director actually asked.",
        },
        {
          type: "worked-example",
          title: "How is each provider's panel doing?",
          task: "Count patients and average A1c by provider.",
          steps: [
            {
              move: "Clear all filters. Insert > PivotTable, New Worksheet.",
              why: "A PivotTable summarizes the whole registry without formulas.",
            },
            {
              move: "Put Provider in Rows. Put MRN in Values; it will Count.",
              why: "That is each provider's panel size.",
            },
            {
              move: "Put Last A1c (%) in Values, then Value Field Settings > Average.",
              why: "Excel sums numbers by default. An average A1c is what the team compares.",
            },
            {
              move: "Format the average to one decimal place.",
              why: "A1c is reported to one decimal; more digits suggest a precision that is not there.",
            },
          ],
          result: "A three-row table: each provider's patient count and average A1c.",
        },
        {
          type: "tip",
          text: "To flag values on the sheet itself, select the Last A1c column and use Home > Conditional Formatting > Highlight Cells Rules > Greater Than... 8.9 with a red fill.",
        },
      ],
    },
    {
      heading: "Check yourself",
      blocks: [
        {
          type: "drag-drop",
          mode: "match",
          title: "Which Excel tool answers it?",
          prompt: "Drag each tool to the question it answers.",
          items: [
            { id: "x1", text: "Filter", match: "Which patients have an A1c of 9 or higher?" },
            { id: "x2", text: "Sort", match: "Who has the highest A1c?" },
            { id: "x3", text: "PivotTable", match: "What is the average A1c for each provider?" },
            { id: "x4", text: "Conditional formatting", match: "Make every overdue patient stand out on the sheet" },
          ],
          explanation: "Filter narrows, sort orders, a PivotTable summarizes, and conditional formatting highlights.",
        },
        {
          type: "knowledge-check",
          question: "You filtered A1c to 9 or higher, then filtered Days Since Last Visit to more than 180. What does the list show?",
          options: [
            "Patients who meet either condition",
            "Patients who meet both conditions",
            "Only the overdue patients",
            "Every patient",
          ],
          correctIndex: 1,
          explanation: "Filters on different columns stack, so a row must pass both.",
          optionRationales: ["Stacked filters mean AND, not OR.", "Correct.", "The A1c filter is still on.", "Both filters are hiding rows."],
        },
        {
          type: "knowledge-check",
          question: "You put Last A1c (%) in a PivotTable's Values and see numbers in the hundreds. What went wrong?",
          options: [
            "The data is wrong",
            "Excel is summing the values; change the field to Average",
            "PivotTables cannot handle decimals",
            "You need to sort first",
          ],
          correctIndex: 1,
          explanation: "Numbers default to Sum. Change Value Field Settings to Average.",
          optionRationales: ["The data is fine.", "Correct.", "They handle decimals.", "Sorting does not change a sum."],
        },
      ],
    },
  ],
  challenge: [
    {
      type: "paragraph",
      text: "Answer the medical director with the practice workbook.",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "How many patients have an A1c of 9.0 or higher?",
        "How many of those have not been seen in more than 180 days? List their MRNs, highest A1c first.",
        "Build the PivotTable by provider: patient count and average A1c. Which provider's panel has the highest average?",
        "How many patients have not had an eye exam this year?",
        "Write a three-sentence summary for the director.",
      ],
    },
    {
      type: "callout",
      variant: "info",
      text: "Answer check: 22 patients have an A1c of 9.0 or higher, and 13 of them are more than 180 days past their last visit. 43 patients have not had an eye exam this year.",
    },
  ],
};
