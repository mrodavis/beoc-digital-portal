import { Lesson } from "@/types/lesson";

export const excelModule7Lessons: Lesson[] = [
  {
    slug: "doing-more-with-pivottables",
    title: "Doing More with PivotTables",
    description: "Learn how to perform deeper analysis with PivotTables by filtering, grouping, and refreshing summarized data.",
    objectives: [
      "Add slicers and timelines as visual filters",
      "Group dates and numeric values into meaningful bands",
      "Change value calculations to show percentages and running totals",
      "Connect one slicer to several PivotTables"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/kGVaNXlaGBk",
    sections: [
      {
        heading: "Making a PivotTable usable by someone else",
        blocks: [
          {
            type: "scenario",
            role: "You build the spending dashboard at Lakeside Medical Associates.",
            text: "The practice manager needs to look at one department at a time. Explaining the PivotTable field list means explaining Rows, Columns, Values, and Filters. Adding a slicer means saying 'click the department you want.'",
            task: "Add controls that let a non-Excel user explore the data without instruction."
          },
          {
            type: "paragraph",
            text: "A slicer is a filter with buttons. It does exactly what the Filters area does, but visibly — and crucially, it shows the current filter state, so nobody misreads a filtered table as the full picture. That failure mode is common enough with the Filters dropdown to justify slicers on its own."
          },
          {
            type: "paragraph",
            text: "A timeline is the equivalent for dates: a slider for choosing months, quarters, or years. Both can be connected to several PivotTables at once through Report Connections, so one click filters an entire dashboard consistently."
          },
          {
            type: "tip",
            text: "Show Values As (right-click a value > Show Values As) reframes numbers without any formula work: % of Grand Total, % of Parent Row, Running Total, or Difference From the previous period. 'Medical supplies are 46% of spending' often lands better than the raw dollar figure."
          },
          {
            type: "callout",
            variant: "info",
            text: "Right-click a date field and choose Group to band dates by month, quarter, or year; the same command bands numbers into ranges. This is how a thousand individual transaction dates become a readable twelve-row monthly summary."
          }
        ]
      },
      {
        heading: "Filter a PivotTable three ways",
        blocks: [
          {
            type: "list",
            items: [
              "**Report filter:** drag a field to the Filters area, then use the drop-down above the PivotTable. Check Select Multiple Items to show more than one value.",
              "**Row and column filters:** click the arrow beside Row Labels or Column Labels. Besides checking items, Label Filters match text (such as begins with) and Value Filters match the numbers, including Top 10, which can show just the top 3 vendors by total.",
              "**Slicers and timelines:** clickable filter panels, described below."
            ]
          }
        ]
      },
      {
        heading: "Slicers",
        blocks: [
          {
            type: "paragraph",
            text: "A slicer is a panel of buttons, one for each value in a field. Click a button to filter; it is the easiest filter for anyone to use."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Click in the PivotTable and go to PivotTable Analyze › Insert Slicer.",
              "Check one or more fields and click OK.",
              "Click a button to show only that value. Hold Ctrl and click to choose several, or turn on the Multi-Select button at the top of the slicer.",
              "Click Clear Filter (the funnel with a red X) at the top-right of the slicer to show everything again."
            ]
          },
          {
            type: "paragraph",
            text: "The Slicer tab sets the slicer's style and the number of button columns."
          }
        ]
      },
      {
        heading: "One slicer for several PivotTables",
        blocks: [
          {
            type: "paragraph",
            text: "Two PivotTables built from the same data can share a slicer, so one click filters both."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select the slicer.",
              "Go to Slicer › Report Connections.",
              "Check every PivotTable it should control, and click OK."
            ]
          }
        ]
      },
      {
        heading: "Timelines for dates",
        blocks: [
          {
            type: "paragraph",
            text: "PivotTable Analyze › Insert Timeline adds a slider for a date field. Choose whether it steps by years, quarters, months or days, then drag across the periods you want. It is the clearest way to filter by date range."
          }
        ]
      },
      {
        heading: "Group dates and numbers",
        blocks: [
          {
            type: "list",
            items: [
              "**Dates:** in a PivotTable, Excel often groups a date field into years, quarters and months automatically. To choose yourself, right-click a date in the PivotTable and choose Group, then select Months, Quarters, Years or Days.",
              "**Numbers:** right-click a number used as a row label, such as Amount, choose Group, and set Starting at, Ending at and By. Grouping amounts by 500 shows how many purchases fall in each band.",
              "**Items:** select several row labels, right-click and choose Group to combine them into a named group."
            ]
          },
          {
            type: "paragraph",
            text: "Right-click a group and choose Ungroup to undo it."
          }
        ]
      },
      {
        heading: "Show values as percentages or running totals",
        blocks: [
          {
            type: "paragraph",
            text: "Click a field in the Values area, choose Value Field Settings, and open the Show Values As tab:"
          },
          {
            type: "table",
            columns: [
              "Choice",
              "Shows"
            ],
            rows: [
              [
                "% of Grand Total",
                "Each value's share of everything"
              ],
              [
                "% of Column Total / % of Row Total",
                "Each value's share within its column or row"
              ],
              [
                "Running Total In",
                "A cumulative total down a field, such as month by month"
              ],
              [
                "Difference From",
                "The change from a chosen item, such as the previous month"
              ],
              [
                "Rank Largest to Smallest",
                "Each item's rank"
              ]
            ]
          }
        ]
      },
      {
        heading: "PivotCharts",
        blocks: [
          {
            type: "paragraph",
            text: "Click in the PivotTable and choose PivotTable Analyze › PivotChart. Pick a chart type and click OK. The chart is tied to the PivotTable: filtering or rearranging one changes the other. The gray field buttons on the chart work as filters too; right-click any of them to hide them before printing or presenting."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Show values differently",
            prompt: "Match each question to the Show Values As choice.",
            items: [
              { id: "a", text: "What share of all spending is each department?", match: "% of Grand Total" },
              { id: "b", text: "What is the running total month by month?", match: "Running Total In" },
              { id: "c", text: "How much did each month change from January?", match: "Difference From" },
              { id: "d", text: "Which department spent the most, second most and so on?", match: "Rank Largest to Smallest" },
            ],
            explanation: "Show Values As changes only how the numbers are displayed. The data underneath stays the same.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does a Slicer do in a PivotTable?",
            options: [
              "Splits the PivotTable into two separate tables",
              "Deletes rows that do not match a selected value",
              "Provides a visual, clickable filter to quickly narrow PivotTable results",
              "Converts PivotTable data into a regular cell range"
            ],
            correctIndex: 2,
            explanation: "A slicer is a visual filter: clickable buttons for each value in a field. Its advantage over the Filters dropdown is that the current filter state is always visible, so nobody mistakes a filtered table for the whole data set.",
            optionRationales: [
              "Slicers filter a PivotTable. They never split it into separate tables.",
              "Nothing is deleted. Slicers filter what is displayed, leaving the source data untouched.",
              "Correct. A slicer provides visible, clickable filter buttons, with the current selection always on screen.",
              "Converting a PivotTable to a range is a separate operation. A slicer only filters."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a year of spending records in a table."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Build two PivotTables on one new sheet: total Amount by Department, and total Amount by Vendor.",
          "Insert one Category slicer and connect it to both PivotTables with Report Connections. Click two categories at once and check that both tables change.",
          "Insert a timeline for the Date field and use it to show only the third quarter.",
          "In the Department PivotTable, add Date to Rows and group it by Quarters and Months.",
          "In a third PivotTable, group Amount into bands of 500 and count how many purchases fall in each band.",
          "Show the Vendor PivotTable as a percentage of the grand total, then use a Top 10 value filter to show only the top 3 vendors.",
          "Insert a PivotChart from the Department PivotTable and filter it with the chart's field buttons."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Spending 2026.xlsx",
        url: "/practice/excel/doing-more-with-pivottables/Lakeside%20Spending%202026.xlsx"
      }
    ]
  },
  {
    slug: "what-if-analysis",
    title: "What-If Analysis",
    description: "Learn how to experiment with data using Excel’s What-If Analysis tools. In this lesson you will use Goal Seek to determine unknown values, explore Scenario Manager, and understand how Data Tables allow you to test multiple possibilities at once.",
    objectives: [
      "Use Goal Seek to find the input needed for a target result",
      "Compare alternatives with Scenario Manager",
      "Use a Data Table to see results across many input values",
      "Explain what What-If tools can and cannot tell you"
    ],
    duration: "35 min",
    videoUrl: "https://www.youtube.com/embed/qQUgv9UkFKI",
    sections: [
      {
        heading: "Working backwards from the answer you need",
        blocks: [
          {
            type: "scenario",
            role: "You plan next year's supply budget at Lakeside Medical Associates.",
            text: "The budget must come in at $85,000. Current projections say $92,400. The question is not what the total is — it is how much the per-visit supply cost would have to fall to reach the target. Guessing and re-checking is slow and imprecise.",
            task: "Let Excel solve for the input value that produces the result you need."
          },
          {
            type: "paragraph",
            text: "Goal Seek (Data > What-If Analysis > Goal Seek) reverses a calculation. You name the formula cell, the result you want, and the input cell to vary. Excel adjusts that input until the formula produces the target. It answers 'what would this need to be?' rather than 'what is this?'"
          },
          {
            type: "table",
            caption: "The three What-If tools",
            columns: [
              "Tool",
              "Answers",
              "Varies"
            ],
            rows: [
              [
                "Goal Seek",
                "What input gives me this exact result?",
                "One input"
              ],
              [
                "Data Table",
                "What happens across a range of inputs?",
                "One or two inputs, many values"
              ],
              [
                "Scenario Manager",
                "How do named alternatives compare?",
                "Several inputs, saved as named sets"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "Goal Seek finds the arithmetic answer, not the achievable one. It may report that the per-visit supply cost needs to fall 31%, which is a real number and possibly an impossible operational target. The tool tells you what the model requires; whether that is attainable is a judgment it cannot make. Always state the required change to a decision-maker rather than presenting it as a plan."
          }
        ]
      },
      {
        heading: "What-if analysis asks the question backward",
        blocks: [
          {
            type: "paragraph",
            text: "A worksheet normally works forward: you enter inputs and formulas give a result. What-if analysis works with the same formulas to answer other questions: what input gives the result I need, how do these three plans compare, what happens across a whole range of values. The tools live under Data › What-If Analysis."
          },
          {
            type: "paragraph",
            text: "All three tools need a model built with formulas and cell references, with each input in its own cell."
          }
        ]
      },
      {
        heading: "Goal Seek: find the input for a target",
        blocks: [
          {
            type: "paragraph",
            text: "Goal Seek changes one input until a formula reaches the value you want."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Go to Data › What-If Analysis › Goal Seek.",
              "**Set cell:** the cell with the formula whose result you want to control, such as the total cost.",
              "**To value:** the target number, such as 85000.",
              "**By changing cell:** the input Excel may change, such as cost per job. It must be a typed value, not a formula.",
              "Click OK. Excel shows the solution. Click OK to keep it or Cancel to put the original value back."
            ]
          },
          {
            type: "paragraph",
            text: "Goal Seek changes only one cell and finds one answer. If the target cannot be reached, it tells you."
          }
        ]
      },
      {
        heading: "Scenario Manager: compare whole plans",
        blocks: [
          {
            type: "paragraph",
            text: "A scenario is a named set of values for several input cells, such as a slow year, an expected year and a busy year."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Go to Data › What-If Analysis › Scenario Manager and click Add.",
              "Name the scenario and select the changing cells (up to 32). Click OK.",
              "Type the values for this scenario and click OK.",
              "Add the other scenarios the same way.",
              "Select a scenario and click Show to put its values into the sheet.",
              "Click Summary, choose the result cells, and click OK. Excel builds a new sheet comparing every scenario side by side."
            ]
          },
          {
            type: "paragraph",
            text: "Name the input cells first (with the Name Box) so the summary shows names instead of cell addresses."
          }
        ]
      },
      {
        heading: "Data tables: many answers at once",
        blocks: [
          {
            type: "paragraph",
            text: "A data table calculates a formula for a list of different input values and shows all the results together."
          },
          {
            type: "paragraph",
            text: "**One input:**"
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Type the input values down a column, such as cost per job from 40 to 60.",
              "In the cell above and one column to the right of the first value, enter a formula that refers to the model's result cell, such as =B7.",
              "Select the whole block: the input values and the formula column.",
              "Go to Data › What-If Analysis › Data Table, enter the model's input cell as the Column input cell, and click OK."
            ]
          },
          {
            type: "paragraph",
            text: "**Two inputs:** put one set of input values down a column and the other across a row, with the formula in the top-left corner where they meet. In the Data Table box, set both the Row input cell and the Column input cell."
          },
          {
            type: "paragraph",
            text: "The results form a single array, so you cannot edit one cell of a data table; select the whole result area to clear it."
          }
        ]
      },
      {
        heading: "What these tools cannot tell you",
        blocks: [
          {
            type: "paragraph",
            text: "What-if answers are only as good as the model. Goal Seek can tell you the cost per job needed to hit a budget; it cannot tell you whether that cost is realistic. Check the answer against what you know before you build a plan on it."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Which what-if tool?",
            prompt: "Match each question to the tool that answers it.",
            items: [
              { id: "a", text: "What price gives exactly $10,000 in profit?", match: "Goal Seek" },
              { id: "b", text: "What is the monthly payment at 5 different interest rates?", match: "Data Table" },
              { id: "c", text: "How do the best-case, expected and worst-case plans compare?", match: "Scenario Manager" },
            ],
            explanation: "Goal Seek changes one input to hit a target. A data table tries many values at once, and Scenario Manager saves whole sets of inputs to compare.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which What-If Analysis tool finds the input value needed to reach a specific result?",
            options: [
              "Scenario Manager",
              "Data Tables",
              "Solver",
              "Goal Seek"
            ],
            correctIndex: 3,
            explanation: "Goal Seek works backwards from a target: you specify the result you want and which input may change, and Excel finds the input value that produces it.",
            optionRationales: [
              "Scenario Manager compares named sets of input values. It shows how alternatives differ rather than solving for a target.",
              "A Data Table shows results across a range of input values in a grid. It surveys outcomes rather than finding one specific input.",
              "Solver handles complex problems with multiple variables and constraints. It is the heavier tool; Goal Seek is the right one for a single input and a single target.",
              "Correct. Goal Seek finds the input value needed to reach a specified result."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook. The Budget sheet is a simple model: number of visits, cost per visit, fixed costs and a total."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Use Goal Seek to find the cost per visit that brings the total to the target in the yellow cell. Write down the answer and whether it seems realistic.",
          "Cancel, then use Goal Seek to find how many visits the budget could cover at the current cost.",
          "Name the input cells, then create three scenarios: Slow, Expected and Busy, each changing the number of visits and the cost per visit.",
          "Show each scenario, then create a scenario summary report.",
          "On the Pricing sheet, build a one-input data table that shows the total for costs per visit from 40 to 60 in steps of 5.",
          "Build a two-input data table that shows the total for every combination of three volumes and five costs.",
          "In two sentences, explain one thing the model leaves out that could make its answers wrong."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Budget Model.xlsx",
        url: "/practice/excel/what-if-analysis/Lakeside%20Budget%20Model.xlsx"
      }
    ]
  },
  {
    slug: "reference-styles",
    title: "What are Reference Styles?",
    description: "Learn the difference between A1 and R1C1 reference styles in Excel and how to switch between them using the Excel Options menu.",
    objectives: [
      "Explain the difference between A1 and R1C1 reference styles",
      "Switch between reference styles in Excel Options",
      "Read an R1C1 formula and recognize relative offsets",
      "Recognize when R1C1 is genuinely useful"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/-f-4HvH69QM",
    sections: [
      {
        heading: "The same cell, described two ways",
        blocks: [
          {
            type: "scenario",
            role: "You audit an inherited workbook at Lakeside Medical Associates.",
            text: "You open a colleague's file and the column headers are numbers instead of letters. Formulas read =RC[-1]*R1C6. Nothing is broken — the workbook is simply using the other reference style, and R1C1 is not something most people ever see.",
            task: "Recognize R1C1 notation, know how to switch it off, and understand why it exists."
          },
          {
            type: "paragraph",
            text: "A1 style names a cell by column letter and row number. R1C1 style names it by row and column number, so row 3 column 2 is R3C2 — the same cell A1 style calls B3. Both describe an identical grid; only the notation differs."
          },
          {
            type: "paragraph",
            text: "R1C1's real utility is that it makes relative references explicit. In R1C1, brackets mean an offset from the current cell: RC[-1] is 'the cell one column to my left,' whatever row it is in. Copy that formula anywhere and it still reads RC[-1] — which makes it obvious that every cell in a column holds the same logic, something A1 style hides behind changing addresses."
          },
          {
            type: "tip",
            text: "To switch, go to File > Options > Formulas and check or uncheck 'R1C1 reference style.' The setting is saved with the workbook, so opening a colleague's R1C1 file can switch your Excel to R1C1 until you uncheck it again."
          }
        ]
      },
      {
        heading: "Two ways to name a cell",
        blocks: [
          {
            type: "paragraph",
            text: "Excel can show cell references in two styles:"
          },
          {
            type: "table",
            columns: [
              "Style",
              "Columns are",
              "A cell is named",
              "Example"
            ],
            rows: [
              [
                "A1 (default)",
                "Letters",
                "Column letter, then row number",
                "C5"
              ],
              [
                "R1C1",
                "Numbers",
                "R and the row number, then C and the column number",
                "R5C3"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Both styles point at the same cells. Only the display changes; switching back and forth does not change any formula or result."
          }
        ]
      },
      {
        heading: "Read R1C1 references",
        blocks: [
          {
            type: "paragraph",
            text: "R1C1 shows the difference between absolute and relative references plainly:"
          },
          {
            type: "table",
            columns: [
              "R1C1",
              "Means",
              "A1 equivalent, in a formula in E5"
            ],
            rows: [
              [
                "R1C7",
                "Row 1, column 7, always",
                "$G$1"
              ],
              [
                "RC[-1]",
                "Same row, one column to the left",
                "D5"
              ],
              [
                "R[-1]C",
                "One row up, same column",
                "E4"
              ],
              [
                "R[2]C[-3]",
                "Two rows down, three columns left",
                "B7"
              ],
              [
                "R5C[-2]",
                "Row 5 always, two columns left",
                "C$5"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Square brackets mean an offset from the formula's own cell; numbers without brackets mean a fixed row or column."
          }
        ]
      },
      {
        heading: "Why R1C1 is useful",
        blocks: [
          {
            type: "paragraph",
            text: "In A1 style, a formula copied down a column looks different in every row: =D2*$G$1, =D3*$G$1, =D4*$G$1. In R1C1 style, every copy looks exactly the same: =RC[-1]*R1C7. That makes R1C1 handy for checking a column of formulas: any row that reads differently is the one that was typed by hand or broken. People who write VBA macros also meet R1C1, because macros often build formulas that way."
          }
        ]
      },
      {
        heading: "Switch reference styles",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to File › Options › Formulas.",
              "Under Working with formulas, check R1C1 reference style to turn it on, or clear it to go back to A1.",
              "Click OK."
            ]
          },
          {
            type: "paragraph",
            text: "The setting applies to Excel as a whole, not just one workbook, and Excel remembers it. If you open Excel and see numbers across the top instead of letters, this is the setting to change."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Translate R1C1",
            prompt: "A formula sits in cell E5. Match each R1C1 reference to its A1 version.",
            items: [
              { id: "a", text: "R1C7", match: "$G$1" },
              { id: "b", text: "RC[-1]", match: "D5" },
              { id: "c", text: "R[-1]C", match: "E4" },
              { id: "d", text: "R[2]C[-3]", match: "B7" },
            ],
            explanation: "Brackets mean relative to the formula's cell. No brackets means a fixed row or column.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "In R1C1 reference style, how is the cell in row 3, column 2 identified?",
            options: [
              "B3",
              "C2R3",
              "R3C2",
              "3B"
            ],
            correctIndex: 2,
            explanation: "R1C1 style names the row first and the column second, so row 3 column 2 is R3C2 — the cell that A1 style calls B3.",
            optionRationales: [
              "B3 is the A1-style name for the same cell. The question asks for the R1C1 form.",
              "This reverses the order. R1C1 style always puts the row before the column, which is what the name itself indicates.",
              "Correct. R3C2 means row 3, column 2.",
              "This mixes the two notations and is not valid in either style."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook. One formula in the Tax column was typed by hand and is wrong."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Switch Excel to R1C1 reference style. Note what happened to the column headings.",
          "Click through the Tax column and compare the formulas. Find the row whose formula reads differently from the others, and write down both versions.",
          "Select the cell at R4C2 and write down what it holds.",
          "The rate cell is referred to as an absolute reference. Write down its R1C1 address and its A1 address.",
          "Switch back to A1 style and fix the broken formula by copying a correct one over it.",
          "Explain in two sentences why the broken formula was easier to spot in R1C1 style."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Tax Sheet.xlsx",
        url: "/practice/excel/reference-styles/Lakeside%20Tax%20Sheet.xlsx"
      }
    ]
  }
];
