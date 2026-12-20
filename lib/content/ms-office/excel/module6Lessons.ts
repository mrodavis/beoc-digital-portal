import { Lesson } from "@/types/lesson";

export const excelModule6Lessons: Lesson[] = [
  {
    slug: "working-with-tables",
    title: "Working with Tables",
    description: "Learn how to convert datasets into Excel tables, apply styles, add rows automatically, and manage structured data more efficiently.",
    objectives: [
      "Convert a range to an Excel Table and explain what changes",
      "Use structured references in formulas",
      "Add a total row that respects filtering",
      "Judge when a Table helps and when a plain range is fine"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/DS8nWogg0Ew",
    sections: [
      {
        heading: "A Table knows where its data ends",
        blocks: [
          {
            type: "scenario",
            role: "You maintain the supply tracker at Lakeside Medical Associates.",
            text: "Your chart and PivotTable are built on A1:F200. Twelve new rows are added at row 201. The chart does not include them, the PivotTable does not include them, and both look completely normal. Nobody notices for a month.",
            task: "Use a Table so the range grows with the data and everything built on it follows."
          },
          {
            type: "paragraph",
            text: "Insert > Table converts a range into a named object that tracks its own extent. Type into the row below and the Table absorbs it — and so does every chart, PivotTable, and formula referencing the Table. This is the single feature that prevents the silent staleness above."
          },
          {
            type: "paragraph",
            text: "Tables also change how formulas read. =SUM(Orders[Cost]) says what it means, where =SUM(E2:E200) requires you to go and look. Structured references make formulas self-documenting, and they cannot drift out of alignment with the data the way fixed ranges do."
          },
          {
            type: "table",
            caption: "What converting to a Table gives you",
            columns: [
              "Feature",
              "Effect"
            ],
            rows: [
              [
                "Auto-expanding range",
                "New rows and columns are included automatically everywhere"
              ],
              [
                "Structured references",
                "=SUM(Orders[Cost]) instead of =SUM(E2:E200)"
              ],
              [
                "Filter buttons",
                "Added to every header automatically"
              ],
              [
                "Total row",
                "Uses SUBTOTAL, so it respects filtering"
              ],
              [
                "Banded rows",
                "Readability that survives sorting and inserting"
              ],
              [
                "Formula fill",
                "A formula entered in one cell fills the whole column"
              ]
            ]
          },
          {
            type: "tip",
            text: "Name the Table as soon as you create it — Table Design > Table Name. 'Orders' reads far better in formulas than 'Table1', and in a workbook with several tables the default names become impossible to keep straight."
          }
        ]
      },
      {
        heading: "What an Excel table is",
        blocks: [
          {
            type: "paragraph",
            text: "An Excel table is a range that Excel knows is one set of data. Turning a range into a table gives it:"
          },
          {
            type: "list",
            items: [
              "Banded formatting and filter buttons, turned on automatically.",
              "Automatic growth: a row or column typed right next to the table becomes part of it, and charts, formulas and PivotTables built on the table follow along.",
              "Formulas that copy themselves down the whole column.",
              "Readable formulas that use column names instead of cell addresses.",
              "A total row that only counts the rows a filter is showing."
            ]
          }
        ]
      },
      {
        heading: "Create a table",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click any cell in the data. It should have one header row and no blank rows.",
              "Press Ctrl+T, or go to Insert › Table.",
              "Check that the range is right and that My table has headers is checked.",
              "Click OK."
            ]
          },
          {
            type: "paragraph",
            text: "Home › Format as Table does the same thing and lets you pick a style first."
          }
        ]
      },
      {
        heading: "Name the table",
        blocks: [
          {
            type: "paragraph",
            text: "Click in the table and go to the Table Design tab. Type a short name with no spaces, such as Orders, in the Table Name box at the left and press Enter. Formulas, charts and PivotTables can then refer to the table by name."
          }
        ]
      },
      {
        heading: "Add and remove rows and columns",
        blocks: [
          {
            type: "list",
            items: [
              "Type in the row directly below the table, or press Tab in the last cell of the last row, to add a row.",
              "Type a header in the column directly to the right to add a column.",
              "To delete rows, select a cell in each, right-click and choose Delete › Table Rows.",
              "Table Design › Resize Table changes the range by hand."
            ]
          }
        ]
      },
      {
        heading: "Calculated columns and structured references",
        blocks: [
          {
            type: "paragraph",
            text: "Type a formula in the first cell of an empty table column and press Enter. Excel fills it down the whole column, and new rows get it too."
          },
          {
            type: "paragraph",
            text: "Click cells while you build the formula and Excel writes structured references:"
          },
          {
            type: "table",
            columns: [
              "Reference",
              "Means"
            ],
            rows: [
              [
                "[@Qty]",
                "The Qty value in this row"
              ],
              [
                "=[@Qty]*[@Price]",
                "Qty times Price for this row"
              ],
              [
                "Orders[Cost]",
                "The whole Cost column of the table named Orders"
              ],
              [
                "=SUM(Orders[Cost])",
                "The total of that column, from anywhere in the workbook"
              ]
            ]
          }
        ]
      },
      {
        heading: "Table Design options",
        blocks: [
          {
            type: "table",
            columns: [
              "Option",
              "What it does"
            ],
            rows: [
              [
                "Header Row, Banded Rows, First Column",
                "Turn parts of the style on or off"
              ],
              [
                "Total Row",
                "Adds a row at the bottom. Click a cell in it to pick Sum, Average, Count, Max and others. Totals ignore rows hidden by a filter."
              ],
              [
                "Filter Button",
                "Shows or hides the header arrows"
              ],
              [
                "Insert Slicer",
                "Adds clickable filter buttons for a column, easier to use than drop-downs"
              ],
              [
                "Remove Duplicates",
                "Deletes rows that repeat values in the columns you choose"
              ],
              [
                "Convert to Range",
                "Turns the table back into ordinary cells, keeping the formatting"
              ]
            ]
          }
        ]
      },
      {
        heading: "When a table is not needed",
        blocks: [
          {
            type: "paragraph",
            text: "A small range that never grows, or a sheet laid out as a form or report rather than a list, gains little from being a table. Tables also block a few features, such as Subtotal and merged cells. For any list that grows over time, a table is almost always worth it."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Read structured references",
            prompt: "Match each table reference to what it means.",
            items: [
              { id: "a", text: "[@Qty]", match: "The Qty value in this row" },
              { id: "b", text: "=[@Qty]*[@Price]", match: "Qty times Price for this row" },
              { id: "c", text: "Orders[Cost]", match: "The whole Cost column of the Orders table" },
              { id: "d", text: "=SUM(Orders[Cost])", match: "The total of that column, from anywhere in the workbook" },
            ],
            explanation: "Table references use column names, so formulas are easy to read and grow automatically when new rows are added.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is one advantage of converting a data range to an Excel Table?",
            options: [
              "The table locks cells so no one can edit them",
              "New rows added at the bottom are automatically included in the table",
              "Formulas are converted to plain text for safety",
              "The table removes duplicate values automatically"
            ],
            correctIndex: 1,
            explanation: "A Table tracks its own extent, so rows added at the bottom are absorbed automatically — and every chart, PivotTable, and formula referencing the Table picks them up without being updated.",
            optionRationales: [
              "Tables do not lock cells. Protection is a separate feature on the Review tab.",
              "Correct. The Table expands to include new rows, and everything referencing it follows.",
              "Formulas stay formulas. Tables actually make formulas more readable through structured references.",
              "Removing duplicates is a separate command on the Data tab. Converting to a Table does not alter your data."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a purchase order list."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Turn the data into a table and name it \"Orders\".",
          "Add a calculated column called Line Total that multiplies quantity by unit price using structured references.",
          "Add two new orders by typing directly below the table. Check that Line Total filled in by itself.",
          "Turn on the Total Row. Show the sum of Line Total and the average of Qty.",
          "Insert a slicer for the Vendor column and use it to show one vendor at a time. Watch the total row change.",
          "Use Remove Duplicates to remove the order that was entered twice. Note how many rows Excel removed.",
          "On the Summary sheet, write =SUM(Orders[Line Total]) and confirm it matches the table's total when no filter is applied.",
          "Convert a copy of the table back to a range and note what changes in the formulas."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Purchase Orders.xlsx",
        url: "/practice/excel/working-with-tables/Lakeside%20Purchase%20Orders.xlsx"
      }
    ]
  },
  {
    slug: "charts",
    title: "Creating Charts in Excel",
    description: "Learn how to visualize data in Excel using charts. Charts help transform raw numbers into visual insights that make trends, comparisons, and patterns easier to understand.",
    objectives: [
      "Choose a chart type that matches the question the data answers",
      "Create and format a chart with clear titles and labels",
      "Explain how axis choices can mislead a reader",
      "Decide when a table communicates better than a chart"
    ],
    duration: "30 min",
    videoUrl: "https://www.youtube.com/embed/UkYj6yGDLa4",
    sections: [
      {
        heading: "The chart type is a claim about the data",
        blocks: [
          {
            type: "scenario",
            role: "You present supply spending to the board at Lakeside Medical Associates.",
            text: "You build a pie chart with eleven slices to show spending by category. Four slices are under 3% and their labels overlap into an unreadable tangle. A board member asks which of two similar slices is larger, and nobody can tell by looking.",
            task: "Match the chart to the question, and recognize when a table would serve better."
          },
          {
            type: "paragraph",
            text: "Human perception judges length far more accurately than angle or area. That single fact explains most chart guidance: bar and column charts are read accurately, pie charts poorly. A pie chart works only for parts of one whole, with few enough slices that the comparison is obvious — five or fewer is the usual advice."
          },
          {
            type: "table",
            caption: "Choosing a chart type",
            columns: [
              "The question",
              "Chart",
              "Why"
            ],
            rows: [
              [
                "How did this change over time?",
                "Line",
                "A continuous line is read as continuity"
              ],
              [
                "How do these categories compare?",
                "Column or bar",
                "Length is judged accurately"
              ],
              [
                "What share is each part of the whole?",
                "Pie",
                "Only for parts of one whole, five or fewer slices"
              ],
              [
                "Are these two measures related?",
                "Scatter",
                "Shows the relationship directly"
              ],
              [
                "How does this distribute?",
                "Histogram",
                "Shows shape and spread"
              ],
              [
                "Exact values matter more than shape",
                "A table",
                "Charts show patterns; tables give precision"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "On a column or bar chart, always start the value axis at zero. Readers compare bar lengths, so truncating the axis makes a 3% difference look like a doubling. Excel sometimes chooses a non-zero start automatically, which means a misleading chart can be produced entirely by accident — check the axis before you present it."
          },
          {
            type: "tip",
            text: "Title the chart with the finding, not the subject. 'Medical supply spending rose 18% in Q3' does the interpretive work for the reader. 'Supply Spending by Quarter' leaves them to work it out, and some will reach the wrong conclusion."
          }
        ]
      },
      {
        heading: "Choose the chart for the question",
        blocks: [
          {
            type: "table",
            columns: [
              "Question",
              "Chart"
            ],
            rows: [
              [
                "How do categories compare?",
                "Column, or Bar for long category names"
              ],
              [
                "How did something change over time?",
                "Line"
              ],
              [
                "What share of the whole is each part?",
                "Pie, for a single series of five or six parts at most"
              ],
              [
                "How do two measurements relate?",
                "Scatter"
              ],
              [
                "How does a total break down by category over time?",
                "Stacked column"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "If you are not sure, Insert › Recommended Charts suggests charts based on your data and previews each one."
          }
        ]
      },
      {
        heading: "Create a chart",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the data, including the header row and the labels column. Or click one cell in a clean range.",
              "Go to Insert and choose a chart type from the Charts group, or Recommended Charts.",
              "Excel places the chart on the sheet. Drag it to move it and drag a corner to resize it."
            ]
          },
          {
            type: "paragraph",
            text: "Two shortcuts: Alt+F1 inserts the default chart on the same sheet, and F11 puts it on its own chart sheet."
          }
        ]
      },
      {
        heading: "Titles and chart elements",
        blocks: [
          {
            type: "paragraph",
            text: "Click the plus button (Chart Elements) beside the chart to turn on Chart Title, Axis Titles, Data Labels, Legend and Gridlines. Click the title on the chart to type your own."
          },
          {
            type: "tip",
            text: "Make the title say what the chart shows, such as \"Fuel costs rose every quarter\", rather than just naming the data. Readers see the finding before they read the axes."
          }
        ]
      },
      {
        heading: "Style, layout and colors",
        blocks: [
          {
            type: "paragraph",
            text: "The Chart Design tab has Quick Layout (preset arrangements of titles and legends), Change Colors and the Chart Styles gallery. The brush button beside the chart offers the same styles and colors. To format one part, such as a single bar or the axis numbers, click it and use the Format tab or double-click it to open the Format pane."
          }
        ]
      },
      {
        heading: "Change what the chart shows",
        blocks: [
          {
            type: "list",
            items: [
              "**Switch Row/Column** swaps what runs along the horizontal axis and what appears in the legend.",
              "**Select Data** adds, removes or edits series, or changes the range the chart uses.",
              "**Change Chart Type** switches to another type, keeping the data.",
              "**Chart Filters** (the funnel button) hides series or categories without deleting them."
            ]
          }
        ]
      },
      {
        heading: "Move a chart to its own sheet",
        blocks: [
          {
            type: "paragraph",
            text: "Chart Design › Move Chart › New sheet puts the chart on a chart sheet of its own, useful for printing or presenting. Type a name for the sheet and click OK."
          }
        ]
      },
      {
        heading: "Charts that mislead",
        blocks: [
          {
            type: "paragraph",
            text: "A vertical axis that starts well above zero makes small differences look huge. Excel sometimes chooses such an axis automatically. Double-click the axis, and in the Format Axis pane set the Minimum bound to 0 for column and bar charts. Line charts can start above zero, but say so in the title or axis label."
          },
          {
            type: "paragraph",
            text: "Sometimes a small table says more than a chart. With only two or three numbers to compare, a sentence or table is often clearer."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Pick the chart",
            prompt: "Match each question to the best chart type.",
            items: [
              { id: "a", text: "How did monthly sales change over the year?", match: "Line" },
              { id: "b", text: "Which region sold the most?", match: "Column or bar" },
              { id: "c", text: "What share of the budget is each category?", match: "Pie" },
              { id: "d", text: "Do ad spending and sales rise together?", match: "Scatter" },
              { id: "e", text: "How are delivery times spread out?", match: "Histogram" },
            ],
            explanation: "The chart type should match the question. When exact values matter more than the pattern, use a table instead.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which chart type is best for showing how individual parts make up a whole?",
            options: [
              "Bar chart",
              "Line chart",
              "Pie chart",
              "Area chart"
            ],
            correctIndex: 2,
            explanation: "A pie chart shows parts of a single whole. Keep it to five or fewer slices — beyond that, differences in angle become hard to judge and a bar chart communicates far better.",
            optionRationales: [
              "Bar charts compare values across categories, which readers judge accurately — but the bars do not inherently represent shares of a whole.",
              "Line charts show change over a continuous variable, usually time.",
              "Correct. Pie charts show each category's share of a single total.",
              "Area charts show change over time with the area filled beneath. They emphasize magnitude over time rather than composition at a moment."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, quarterly spending by category."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Use Recommended Charts to insert a clustered column chart of all four quarters.",
          "Give the chart a title that states the main finding, and add a vertical axis title.",
          "Switch Row/Column and decide which version answers \"how did each category change over the year?\" Keep that version.",
          "Change the chart to a line chart, then back. Keep the type that suits the question and explain why in one sentence.",
          "Make a pie chart of a single quarter. Use Select Data or Chart Filters so it has no more than five slices.",
          "On the column chart, set the vertical axis minimum to 2,000 and look at how the chart changes. Set it back to 0 and write one sentence about why that matters.",
          "Move the column chart to its own chart sheet named \"Spending Chart\"."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Quarterly Spending.xlsx",
        url: "/practice/excel/charts/Lakeside%20Quarterly%20Spending.xlsx"
      }
    ]
  },
  {
    slug: "pivot-tables",
    title: "Introduction to PivotTables",
    description: "PivotTables allow you to summarize large datasets instantly and reorganize your data to answer questions quickly.",
    objectives: [
      "Build a PivotTable from a clean data range",
      "Arrange fields across Rows, Columns, Values, and Filters",
      "Change how values are summarized",
      "Refresh a PivotTable when the source data changes"
    ],
    videoUrl: "https://www.youtube.com/embed/JpCrHruWlnY",
    duration: "35 min",
    sections: [
      {
        heading: "Answering four questions in three minutes",
        blocks: [
          {
            type: "scenario",
            role: "You are asked for a spending breakdown at Lakeside Medical Associates.",
            text: "Your supervisor asks: what did we spend per department last month, what are the top categories, which vendors got the most, and how does May compare with April? Answered with formulas and manual summary tables, that is most of an afternoon. Answered with one PivotTable, it is about three minutes.",
            task: "Learn to summarize a large data set by rearranging fields rather than writing formulas."
          },
          {
            type: "paragraph",
            text: "A PivotTable summarizes a data set by whatever fields you drag into it, without altering the source in any way. Drag Department to Rows and Amount to Values and you have spending per department. Drag Month to Columns as well and you have a full cross-tab. Each rearrangement is a new question answered, and the underlying data is never touched."
          },
          {
            type: "table",
            caption: "The four areas",
            columns: [
              "Area",
              "Field goes here to",
              "Example"
            ],
            rows: [
              [
                "Rows",
                "Become the row labels",
                "Department, one per row"
              ],
              [
                "Columns",
                "Become the column headings",
                "Month, one per column"
              ],
              [
                "Values",
                "Be summarized — summed, counted, averaged",
                "Amount, summed"
              ],
              [
                "Filters",
                "Filter the whole table",
                "Year, to show one year at a time"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "PivotTables do not update automatically when the source data changes. You must click Refresh on the PivotTable Analyze tab, and forgetting is one of the most common ways a stale figure reaches a report. Building the PivotTable on an Excel Table rather than a fixed range at least ensures new rows are included when you do refresh."
          },
          {
            type: "tip",
            text: "If Excel summarizes a numeric column with Count instead of Sum, that column contains text or blank cells somewhere — often a stray note or a number stored as text. The PivotTable is telling you about a data quality problem worth fixing at the source."
          }
        ]
      },
      {
        heading: "What a PivotTable does",
        blocks: [
          {
            type: "paragraph",
            text: "A PivotTable summarizes a large list in seconds: totals by department, counts by vendor, averages by month. You drag field names into place, and Excel builds the summary. Nothing in the original data changes."
          },
          {
            type: "paragraph",
            text: "The data needs the clean layout from Basic Tips: one header row, one record per row, no blanks or subtotals. Converting it to an Excel table first means new rows are included every time you refresh."
          }
        ]
      },
      {
        heading: "Create a PivotTable",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click a cell in the data.",
              "Go to Insert › PivotTable.",
              "Check the range or table name, choose New Worksheet, and click OK."
            ]
          },
          {
            type: "paragraph",
            text: "Excel adds a new sheet with an empty PivotTable on the left and the PivotTable Fields pane on the right. Insert › Recommended PivotTables offers ready-made summaries if you want a starting point."
          }
        ]
      },
      {
        heading: "Build the summary",
        blocks: [
          {
            type: "paragraph",
            text: "The Fields pane lists every column header. Drag fields into the four areas at the bottom of the pane:"
          },
          {
            type: "table",
            columns: [
              "Area",
              "Does",
              "Example"
            ],
            rows: [
              [
                "Rows",
                "Lists each unique value down the side",
                "Department"
              ],
              [
                "Columns",
                "Lists each unique value across the top",
                "Month"
              ],
              [
                "Values",
                "Calculates numbers for each row and column",
                "Sum of Amount"
              ],
              [
                "Filters",
                "Adds a drop-down above the PivotTable to narrow everything",
                "Vendor"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Checking a field's box also places it: number fields go to Values and text fields to Rows. Drag a field out of an area, or clear its box, to remove it. Drag fields between areas to look at the data a different way."
          }
        ]
      },
      {
        heading: "Change how values are calculated",
        blocks: [
          {
            type: "paragraph",
            text: "Number fields in Values add up by default; text fields count. To change it, click the field in the Values area and choose Value Field Settings:"
          },
          {
            type: "list",
            items: [
              "**Summarize Values By** chooses Sum, Count, Average, Max, Min and others.",
              "**Show Values As** shows each value as a % of Grand Total, % of Column Total, and more.",
              "**Number Format** applies currency or another format to the whole field, which stays in place when the PivotTable changes."
            ]
          }
        ]
      },
      {
        heading: "Sort and filter",
        blocks: [
          {
            type: "paragraph",
            text: "Click the arrow beside Row Labels to sort or filter the rows. To sort by the numbers instead of the labels, right-click a value and choose Sort › Sort Largest to Smallest."
          }
        ]
      },
      {
        heading: "Refresh after the data changes",
        blocks: [
          {
            type: "paragraph",
            text: "A PivotTable does not update by itself. After editing the source data, click in the PivotTable and choose PivotTable Analyze › Refresh (Alt+F5). Refresh All (Ctrl+Alt+F5) updates every PivotTable in the workbook. If the source is a plain range and you added rows below it, use Change Data Source to include them, or convert the data to a table so it happens automatically."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Build the PivotTable",
            prompt: "Match each field to the area that gives this summary: total Amount by Department (down the side) and Month (across the top), for one Year at a time.",
            items: [
              { id: "a", text: "Department", match: "Rows" },
              { id: "b", text: "Month", match: "Columns" },
              { id: "c", text: "Amount", match: "Values" },
              { id: "d", text: "Year", match: "Filters" },
            ],
            explanation: "Rows and Columns become the labels, Values gets summed or counted, and Filters narrows the whole table.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does a PivotTable allow you to do?",
            options: [
              "Create a chart from a selected cell range",
              "Apply conditional formatting across the entire workbook",
              "Summarize and reorganize large datasets without changing the original data",
              "Automatically correct formulas that return errors"
            ],
            correctIndex: 2,
            explanation: "A PivotTable summarizes and reorganizes a large data set — totalling, counting, and cross-tabulating by whatever fields you choose — without altering the source data at all. Rearranging fields answers a new question in seconds.",
            optionRationales: [
              "Charts are created from Insert > Chart. A PivotChart can be built on a PivotTable, but summarizing is what the PivotTable itself does.",
              "Conditional Formatting is a separate feature and works on ranges rather than being a PivotTable function.",
              "Correct. It summarizes and reorganizes large data sets while leaving the source data untouched.",
              "PivotTables do not repair formulas. Error checking is under the Formulas tab."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, six months of spending records. The data is already an Excel table."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Create a PivotTable on a new sheet that shows the total amount for each department.",
          "Add Month to Columns, then move it to Filters and show a single month.",
          "Put Month back in Columns. Add Amount to Values a second time and change it to a count, so you see both the total and the number of purchases.",
          "Change the first Amount field to show % of Grand Total. Write down which department takes the largest share.",
          "Format the total amounts as currency with Value Field Settings.",
          "Replace Department in Rows with Vendor and sort vendors from largest total to smallest.",
          "On the data sheet, add three new purchases at the bottom of the table. Refresh the PivotTable and confirm the new purchases appear.",
          "Try Recommended PivotTables and describe one summary it offered that you had not thought of."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Spending Records.xlsx",
        url: "/practice/excel/pivot-tables/Lakeside%20Spending%20Records.xlsx"
      }
    ]
  }
];
