import { Lesson } from "@/types/lesson";

export const excelModule5Lessons: Lesson[] = [
  {
    slug: "basic-tips-working-with-data",
    title: "Basic Tips for Working with Data",
    description: "Learn how Excel helps you organize, sort, filter, summarize, and visualize large amounts of information efficiently.",
    objectives: [
      "Structure a data range so Excel's data tools work correctly",
      "Explain why one row per record and one column per field matters",
      "Avoid the layout choices that break sorting and filtering",
      "Use Data Validation to prevent bad entries at the source"
    ],
    duration: "6 min",
    videoUrl: "https://www.youtube.com/embed/be3-8lXQtYk",
    sections: [
      {
        heading: "Excel's data tools assume a shape",
        blocks: [
          {
            type: "scenario",
            role: "You inherit the supply log at Lakeside Medical Associates.",
            text: "The sheet has a title in A1, two blank rows, merged headings, a blank row separating each month, and totals in the middle of the data. Sorting scrambles it, filtering catches only the first month, and a PivotTable refuses to build at all.",
            task: "Learn the layout Excel's data tools expect, because every one of them assumes it."
          },
          {
            type: "paragraph",
            text: "Sorting, filtering, subtotals, tables, and PivotTables all assume the same structure: one header row, one record per row, one field per column, and no blank rows or columns inside the data. Meet that and every tool works. Break it and each tool fails in its own confusing way."
          },
          {
            type: "table",
            caption: "Layout rules that make the data tools work",
            columns: [
              "Rule",
              "Why",
              "Common violation"
            ],
            rows: [
              [
                "One header row",
                "Tools read row 1 as field names",
                "A title above the headers, or two header rows"
              ],
              [
                "One record per row",
                "Each row is treated as a unit when sorted",
                "One item's data split across two rows"
              ],
              [
                "No blank rows inside the data",
                "A blank row is read as the end of the range",
                "Blank rows used as visual separators"
              ],
              [
                "No merged cells",
                "Merging destroys the row and column grid",
                "Merged section headings"
              ],
              [
                "Totals outside the data",
                "A total inside the range sorts along with the data",
                "A subtotal row in the middle of the records"
              ],
              [
                "One type per column",
                "Mixed text and numbers break sorting and summing",
                "Notes typed into a numeric column"
              ]
            ]
          },
          {
            type: "tip",
            text: "Put titles and notes on a separate sheet, or above a blank row that sits outside the range you select. Keep the data region itself clean — a rectangle with a header row and nothing else. Presentation belongs on the output sheet, not in the data."
          }
        ]
      },
      {
        heading: "Lay out data the way Excel expects",
        blocks: [
          {
            type: "paragraph",
            text: "Excel's data tools (sorting, filtering, subtotals, tables, PivotTables and charts) all assume a simple layout. When the layout breaks the rules, the tools quietly give wrong results."
          },
          {
            type: "table",
            columns: [
              "Rule",
              "Why it matters"
            ],
            rows: [
              [
                "One header row, directly above the data",
                "Excel uses it to name each column and to keep headers out of a sort"
              ],
              [
                "One row per record, such as one order or one visit",
                "Every tool treats a row as one thing"
              ],
              [
                "One column per field, such as Date, Vendor or Amount",
                "Filters and PivotTables work column by column"
              ],
              [
                "No blank rows or columns inside the data",
                "Excel stops at the first blank row and misses everything after it"
              ],
              [
                "No merged cells",
                "Merged cells block sorting and confuse selection"
              ],
              [
                "No totals or subtotals mixed in with the records",
                "They get sorted, filtered and counted as if they were records"
              ],
              [
                "One kind of value per column",
                "A number typed as text, or a note typed in a date column, breaks math and sorting"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Titles, notes and totals belong above, below or on another sheet, separated from the data by at least one blank row or column."
          }
        ]
      },
      {
        heading: "Store values, not descriptions of them",
        blocks: [
          {
            type: "list",
            items: [
              "Put the month in its own column instead of as a heading over each block of rows. Then sorting and filtering by month just works.",
              "Type dates as real dates and amounts as plain numbers. Let number formats handle dollar signs and commas.",
              "Spell repeated entries the same way every time. \"Bay Fasteners\", \"Bay Fasteners Inc\" and \"bay fastners\" are three different vendors to Excel. A drop-down list made with data validation keeps them consistent."
            ]
          }
        ]
      },
      {
        heading: "The tools this module covers",
        blocks: [
          {
            type: "paragraph",
            text: "Once data is laid out well, these tools are each a few clicks away:"
          },
          {
            type: "list",
            items: [
              "**Freeze Panes** keeps headers visible while you scroll.",
              "**Sort** puts rows in a useful order.",
              "**Filter** shows only the rows you need.",
              "**Subtotal and Group** summarize and collapse sections.",
              "**Conditional Formatting** colors cells based on their values, so patterns stand out.",
              "**Tables, Charts and PivotTables** (Module 6) organize, show and summarize the data."
            ]
          },
          {
            type: "tip",
            text: "Before you clean up a messy sheet, make a copy of it with Move or Copy. If a fix goes wrong you still have the original."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Ready for Excel's data tools?",
            prompt: "Sort each layout choice.",
            buckets: [
              { id: "ok", label: "Follows the rules" },
              { id: "bad", label: "Breaks the data tools" },
            ],
            items: [
              { id: "a", text: "One header row directly above the data", bucket: "ok" },
              { id: "b", text: "A subtotal row in the middle of the records", bucket: "bad" },
              { id: "c", text: "Blank rows between months as separators", bucket: "bad" },
              { id: "d", text: "One record per row", bucket: "ok" },
              { id: "e", text: "Notes typed into a column of numbers", bucket: "bad" },
            ],
            explanation: "Sorting, filtering, tables and PivotTables all expect one header row, one record per row, and nothing else mixed into the data.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which Excel feature highlights cells based on rules you define?",
            options: [
              "Data Validation",
              "Sparklines",
              "Conditional Formatting",
              "Cell Styles"
            ],
            correctIndex: 2,
            explanation: "Conditional Formatting applies formatting automatically based on rules you define, so cells change appearance as their values change. It is dynamic — unlike manually applied formatting, which stays put.",
            optionRationales: [
              "Data Validation restricts what can be entered into a cell. It prevents bad input rather than highlighting it after the fact.",
              "Sparklines are miniature charts drawn inside a single cell. They visualize a trend rather than highlighting cells by rule.",
              "Correct. Conditional Formatting applies formatting automatically according to rules you define.",
              "Cell Styles apply saved formatting when you choose them. They are applied manually and do not respond to values."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a supply log that breaks most of the rules above."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Make a copy of the Log sheet before you change anything.",
          "List every rule from this lesson that the Log sheet breaks, with one example of each.",
          "Unmerge the merged headings and replace the month headings with a Month column, filled in for every row.",
          "Delete the blank separator rows and the subtotal rows inside the data. Put one grand total below the data, separated by a blank row.",
          "Find the amounts stored as text and the vendor names spelled more than one way, and fix them.",
          "Add a drop-down list to the Vendor column so future entries are spelled the same way.",
          "Test your work: sort by Amount and filter by one vendor. If anything goes wrong, find out which rule is still broken."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Supply Log (messy).xlsx",
        url: "/practice/excel/basic-tips-working-with-data/Lakeside%20Supply%20Log%20(messy).xlsx"
      }
    ]
  },
  {
    slug: "freezing-panes-view-options",
    title: "Freezing Panes and View Options",
    description: "Learn how to freeze rows and columns, split worksheets, and open multiple windows to compare data more effectively.",
    objectives: [
      "Freeze rows and columns so headers stay visible while scrolling",
      "Split a window to view distant parts of a sheet at once",
      "Open a second window onto the same workbook",
      "Choose the right view tool for a given navigation problem"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/ZbPbs-k-L6s",
    sections: [
      {
        heading: "Losing the headers is a data-entry hazard",
        blocks: [
          {
            type: "scenario",
            role: "You update quantities in a 900-row tracker at Lakeside Medical Associates.",
            text: "At row 340 the headers are long gone. You are counting columns from the left to work out which is Reorder Level and which is Quantity on Hand. Eventually you miscount, and the entries go into the wrong column.",
            task: "Keep the headers on screen, so every row is entered against a visible label."
          },
          {
            type: "paragraph",
            text: "Freeze Panes keeps chosen rows and columns fixed while the rest scrolls. The rule that catches everyone: Excel freezes everything above and to the left of the selected cell. To freeze row 1 and column A together, select B2 — not A1 — and then Freeze Panes."
          },
          {
            type: "table",
            caption: "Which view tool to use",
            columns: [
              "You want",
              "Use",
              "How"
            ],
            rows: [
              [
                "Headers visible while scrolling",
                "Freeze Panes",
                "Select the cell below and right of what should stay, then freeze"
              ],
              [
                "To compare row 5 with row 400",
                "Split",
                "View > Split — each pane scrolls independently"
              ],
              [
                "Two sheets side by side",
                "New Window",
                "View > New Window, then Arrange All"
              ],
              [
                "To hide detail temporarily",
                "Group",
                "Data > Group creates collapsible sections"
              ]
            ]
          },
          {
            type: "tip",
            text: "View > New Window opens a second window onto the same workbook — not a copy. Edits in one appear instantly in the other, so you can watch a summary sheet update as you type into the data sheet. Arrange All tiles them side by side."
          }
        ]
      },
      {
        heading: "Freeze the header row or first column",
        blocks: [
          {
            type: "paragraph",
            text: "In a long sheet, the header row scrolls out of sight and you lose track of which column is which. Freezing keeps rows or columns in place while the rest of the sheet scrolls."
          },
          {
            type: "paragraph",
            text: "Go to View › Freeze Panes and choose:"
          },
          {
            type: "list",
            items: [
              "**Freeze Top Row** to keep row 1 visible.",
              "**Freeze First Column** to keep column A visible."
            ]
          },
          {
            type: "paragraph",
            text: "A thin line marks the edge of the frozen area."
          }
        ]
      },
      {
        heading: "Freeze several rows and columns",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click the cell just below the last row and just to the right of the last column you want to keep visible. To keep rows 1 to 3 and columns A and B, click C4.",
              "Go to View › Freeze Panes › Freeze Panes."
            ]
          },
          {
            type: "paragraph",
            text: "Everything above and to the left of the cell you clicked stays put. To freeze rows only, click a cell in column A."
          }
        ]
      },
      {
        heading: "Unfreeze",
        blocks: [
          {
            type: "paragraph",
            text: "View › Freeze Panes › Unfreeze Panes. You have to unfreeze before you can freeze a different set of rows or columns."
          }
        ]
      },
      {
        heading: "Split the window",
        blocks: [
          {
            type: "paragraph",
            text: "Split divides the sheet into two or four panes that scroll separately, so you can compare rows 10 and 900 without scrolling back and forth."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Click the cell where the split should be. Splits appear above and to the left of it.",
              "Go to View › Split.",
              "Drag the split bars to adjust them, and scroll each pane independently.",
              "Click Split again to remove it."
            ]
          }
        ]
      },
      {
        heading: "A second window on the same workbook",
        blocks: [
          {
            type: "paragraph",
            text: "View › New Window opens another window showing the same workbook. The title bars show the file name with :1 and :2. Each window can show a different sheet or a different part of the same sheet, and an edit in one appears in both, because it is the same file."
          },
          {
            type: "list",
            items: [
              "**Arrange All** places the open windows side by side, stacked or tiled.",
              "**View Side by Side** puts two windows next to each other, and **Synchronous Scrolling** makes them scroll together, which is useful for comparing two similar sheets row by row."
            ]
          },
          {
            type: "paragraph",
            text: "Close the extra window when you are done; the workbook stays open in the first one."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Which view tool?",
            prompt: "Match each need to the tool that meets it.",
            items: [
              { id: "a", text: "Keep the headers visible while scrolling", match: "Freeze Panes" },
              { id: "b", text: "Compare row 5 with row 400", match: "Split" },
              { id: "c", text: "See two sheets side by side", match: "New Window, then Arrange All" },
              { id: "d", text: "Collapse detail rows for now", match: "Group" },
            ],
            explanation: "Freeze Panes keeps the header rows and columns on screen. Split lets two parts of the same sheet scroll separately.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does freezing the top row in Excel do?",
            options: [
              "Prevents the row from being edited",
              "Locks the row so it cannot be deleted",
              "Keeps the header row visible when you scroll down",
              "Applies bold formatting to all cells in the row"
            ],
            correctIndex: 2,
            explanation: "Freezing keeps the top row fixed on screen while the rest of the sheet scrolls beneath it, so column headers stay visible at any row. It affects display only — nothing about the data changes.",
            optionRationales: [
              "Freezing does not restrict editing. Preventing edits is sheet protection, a separate feature.",
              "The row can still be deleted. Freezing is purely a viewing setting.",
              "Correct. The row stays visible while the rest of the sheet scrolls.",
              "Freezing applies no formatting. Bold headers are a separate, and worthwhile, choice."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook. It has two years of data on two sheets, too long and too wide to see at once."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Freeze the panes on the 2026 sheet so the header row and the first two columns stay visible. Scroll down and right to test it.",
          "Unfreeze, then freeze only the top row. Explain in one sentence when you would choose each setup.",
          "Split the 2026 sheet so you can see January's rows in the top pane and December's in the bottom pane.",
          "Remove the split. Open a new window on the workbook, show the 2025 sheet in one window and 2026 in the other, and use View Side by Side.",
          "Turn on Synchronous Scrolling and scroll to compare the same month in both years. Write down one difference you find.",
          "Close the extra window and check that the workbook is still open."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Two-Year Supply Data.xlsx",
        url: "/practice/excel/freezing-panes-view-options/Lakeside%20Two-Year%20Supply%20Data.xlsx"
      }
    ]
  },
  {
    slug: "sorting-data",
    title: "Sorting Data",
    description: "Learn how to sort text, numbers, and custom lists in Excel. Master basic sorting, multi-level sorting, and logical ordering using the Sort dialog box.",
    objectives: [
      "Sort by one column and by several columns in priority order",
      "Explain why selecting a single column before sorting corrupts data",
      "Use custom sort orders for non-alphabetical sequences",
      "Recognize when a sort has gone wrong and recover"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/bq-4OgpG754",
    sections: [
      {
        heading: "The most destructive mistake in Excel",
        blocks: [
          {
            type: "scenario",
            role: "You organize the supply list at Lakeside Medical Associates.",
            text: "You click the Item Name column, select just that column, and sort A to Z. The names reorder. The quantities, prices, and vendors do not. Every row now pairs a name with another item's data, and there is no way to tell what belonged with what.",
            task: "Sort in a way that keeps each record intact, and know how to recover when it goes wrong."
          },
          {
            type: "paragraph",
            text: "This is the error worth being genuinely careful about, because it is silent and often unrecoverable. Sorting one selected column reorders only that column. Every other column stays put, so the association between a name and its data is destroyed — and nothing on screen indicates anything is wrong."
          },
          {
            type: "paragraph",
            text: "The safe method is to click a single cell inside the data and use Data > Sort. Excel then detects the whole contiguous range and sorts complete rows, keeping records together. If a warning offers to 'Expand the selection,' always accept it — that dialog is Excel catching this exact mistake."
          },
          {
            type: "callout",
            variant: "warning",
            text: "If you realize you have mis-sorted, press Ctrl+Z immediately and do nothing else first. Once you save and close, the original pairing is gone — there is no way to reconstruct which name belonged to which quantity. This is the strongest practical argument for storing working files in OneDrive, where version history can recover the previous state."
          },
          {
            type: "tip",
            text: "Add an index column numbered 1, 2, 3 before you start sorting a data set. Sorting by that column returns the sheet to its original order at any point, which turns an irreversible operation into a reversible one."
          }
        ]
      },
      {
        heading: "Never sort a single column",
        blocks: [
          {
            type: "paragraph",
            text: "Click any single cell inside the data before sorting, not a whole column. Excel then sorts the whole block of data together, keeping each row intact. If you select just one column, Excel may sort only that column and pull every value away from the rest of its row. When Excel shows a Sort Warning, choose Expand the selection."
          },
          {
            type: "tip",
            text: "Before sorting a list you might want back in its original order, add a column of row numbers (1, 2, 3 with the fill handle). Sorting by that column restores the original order at any time."
          }
        ]
      },
      {
        heading: "Quick sorts",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click a cell in the column you want to sort by.",
              "Go to Data › Sort A to Z or Sort Z to A. The same buttons are under Home › Sort & Filter."
            ]
          },
          {
            type: "paragraph",
            text: "For numbers, A to Z means smallest to largest; for dates, oldest to newest."
          }
        ]
      },
      {
        heading: "Sort by more than one column",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click a cell in the data and go to Data › Sort.",
              "Check My data has headers.",
              "In the first level, choose the column to Sort by, what to Sort On (usually Cell Values) and the Order.",
              "Click Add Level for the next column, such as Department first and then Amount within each department.",
              "Use the arrows to change the priority of levels, and click OK."
            ]
          }
        ]
      },
      {
        heading: "Sort by color",
        blocks: [
          {
            type: "paragraph",
            text: "If cells or text are colored, by hand or by conditional formatting, the Sort On box can be set to Cell Color, Font Color or Conditional Formatting Icon. Choose the color and whether it goes On Top or On Bottom. Add more levels to sort several colors in order."
          }
        ]
      },
      {
        heading: "Custom sort orders",
        blocks: [
          {
            type: "paragraph",
            text: "Some lists have an order that is not alphabetical, such as High, Medium, Low or a set of days of the week."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "In the Sort dialog box, open the Order box and choose Custom List.",
              "Pick an existing list, such as the days of the week, or type your own entries in order, one per line, and click Add.",
              "Click OK twice."
            ]
          },
          {
            type: "paragraph",
            text: "Lists you add stay available in every workbook on that computer."
          }
        ]
      },
      {
        heading: "When a sort goes wrong",
        blocks: [
          {
            type: "paragraph",
            text: "Press Ctrl+Z right away. If the workbook has been saved and closed since, use the row number column if you added one, or Version History if the file is in OneDrive."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Safe sort or disaster?",
            prompt: "Sort each way of sorting data.",
            buckets: [
              { id: "safe", label: "Safe" },
              { id: "danger", label: "Scrambles the data" },
            ],
            items: [
              { id: "a", text: "Selecting only the Last Name column and sorting it", bucket: "danger" },
              { id: "b", text: "Clicking one cell in the data and choosing Sort A to Z", bucket: "safe" },
              { id: "c", text: "Using Custom Sort with Last Name, then First Name", bucket: "safe" },
              { id: "d", text: "Sorting a range that has a blank column in the middle", bucket: "danger" },
            ],
            explanation: "Sorting a single selected column moves it away from the rest of each record. Click one cell inside the data and let Excel find the whole range.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What type of sort would you use to organize a list from A to Z?",
            options: [
              "Descending sort",
              "Custom sort",
              "Ascending sort",
              "Multi-level sort"
            ],
            correctIndex: 2,
            explanation: "An ascending sort runs smallest to largest — A to Z for text, earliest to latest for dates, lowest to highest for numbers.",
            optionRationales: [
              "Descending is the reverse: Z to A, latest to earliest, highest to lowest.",
              "A custom sort defines a non-alphabetical order, such as Low, Medium, High. Useful, but not what A to Z means.",
              "Correct. Ascending sorts A to Z for text.",
              "A multi-level sort orders by several columns in priority. Each level is still ascending or descending."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a list of open requests."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Add a column of row numbers so you can restore the original order later.",
          "Sort the list by Date Received, oldest first, with one click.",
          "Use the Sort dialog box to sort by Department A to Z, then by Priority using a custom list in the order High, Medium, Low, then by Amount largest to smallest.",
          "Some rows are highlighted yellow because a patient has called about them. Sort so the yellow rows come first, keeping your other levels underneath.",
          "Select only the Amount column and sort it on purpose. Read the Sort Warning and choose the option that keeps rows together.",
          "Restore the original order using your row number column."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Open Requests.xlsx",
        url: "/practice/excel/sorting-data/Lakeside%20Open%20Requests.xlsx"
      }
    ]
  },
  {
    slug: "filtering-data",
    title: "Filtering Data",
    description: "Learn how to filter lists and tables to show only the records you need. Use checkbox filters, search, text/number/date filters, and clear filters confidently.",
    objectives: [
      "Apply and clear filters on one or more columns",
      "Use text, number, and date filters for specific criteria",
      "Explain what filtering hides and what it does not remove",
      "Recognize when filtered rows are affecting your totals"
    ],
    duration: "14 min",
    videoUrl: "https://www.youtube.com/embed/G02m-rCC2tU",
    sections: [
      {
        heading: "Filtered rows are hidden, not gone",
        blocks: [
          {
            type: "scenario",
            role: "You report on medical supply spending at Lakeside Medical Associates.",
            text: "You filter the sheet to Medical Supplies and read the total at the bottom: $18,400. That figure is the total of every row in the sheet, including the office and cleaning supplies currently hidden. You report it as the medical supply spend, and it is wrong by about two-thirds.",
            task: "Understand that filtering changes what you see, not what formulas calculate."
          },
          {
            type: "paragraph",
            text: "Filtering hides rows that do not match. The data is entirely intact and returns when the filter is cleared — which is what makes it safe. But SUM and AVERAGE include hidden rows, because they operate on the range, not on what happens to be visible."
          },
          {
            type: "paragraph",
            text: "=SUBTOTAL(109, E2:E900) is the fix: it sums only visible rows and updates as the filter changes. The 109 specifies sum-ignoring-hidden-rows. There is a parallel code for each function — 101 for average, 102 for count of numbers, 103 for count of non-empty cells. Converting the range to an Excel Table gives you a Total Row that uses SUBTOTAL automatically."
          },
          {
            type: "tip",
            text: "When a filter is active, Excel's status bar reports the count of visible rows, and the filtered column's dropdown arrow shows a funnel icon. If a sheet looks like it is missing data, check for that funnel before concluding anything was deleted — an unnoticed filter is a very common false alarm."
          }
        ]
      },
      {
        heading: "Turn on filters",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click any cell in the data. Make sure the data has a single header row.",
              "Go to Data › Filter, or press Ctrl+Shift+L."
            ]
          },
          {
            type: "paragraph",
            text: "A drop-down arrow appears in each header. Filtering hides the rows that do not match; it does not delete anything."
          }
        ]
      },
      {
        heading: "Filter with checkboxes and search",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click the arrow in a column's header.",
              "Clear (Select All), then check the values you want to see. Or type in the Search box to narrow the list, then click OK."
            ]
          },
          {
            type: "paragraph",
            text: "The arrow changes to a funnel to show the column is filtered, the row numbers of the visible rows turn blue, and the status bar shows something like \"12 of 80 records found.\""
          },
          {
            type: "paragraph",
            text: "Filters on several columns stack: each one narrows what the others leave."
          }
        ]
      },
      {
        heading: "Text, number and date filters",
        blocks: [
          {
            type: "paragraph",
            text: "The filter menu adds a specialized submenu depending on the kind of data in the column:"
          },
          {
            type: "table",
            columns: [
              "Submenu",
              "Examples"
            ],
            rows: [
              [
                "Text Filters",
                "Equals, Begins With, Contains, Does Not Contain"
              ],
              [
                "Number Filters",
                "Greater Than, Between, Top 10, Above Average"
              ],
              [
                "Date Filters",
                "Today, This Month, Last Month, Between, Before, After"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Filter by Color shows only cells with a certain fill or font color."
          }
        ]
      },
      {
        heading: "Clear filters",
        blocks: [
          {
            type: "list",
            items: [
              "To clear one column, open its menu and choose Clear Filter From followed by the column name.",
              "To clear every filter but keep the arrows, go to Data › Clear.",
              "To turn filtering off completely, click Data › Filter again."
            ]
          },
          {
            type: "paragraph",
            text: "After changing data, Data › Reapply runs the current filters again."
          }
        ]
      },
      {
        heading: "Totals and filtered rows",
        blocks: [
          {
            type: "paragraph",
            text: "SUM adds every row, including the ones a filter has hidden. For a total that matches what you see, use SUBTOTAL:"
          },
          {
            type: "paragraph",
            text: "=SUBTOTAL(9,E2:E80)"
          },
          {
            type: "paragraph",
            text: "The 9 tells SUBTOTAL to add; 1 averages and 3 counts non-empty cells. SUBTOTAL ignores rows hidden by a filter. The status bar's Sum also counts only visible cells when a filter is on."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Choose the filter",
            prompt: "Match each question to the filter that answers it.",
            items: [
              { id: "a", text: "Which vendors have names starting with M?", match: "Text Filters > Begins With" },
              { id: "b", text: "Which orders were over $500?", match: "Number Filters > Greater Than" },
              { id: "c", text: "What was ordered last month?", match: "Date Filters > Last Month" },
              { id: "d", text: "What are the 10 largest expenses?", match: "Number Filters > Top 10" },
            ],
            explanation: "Filtered rows are hidden, not deleted. SUBTOTAL and table total rows count only the rows you can see.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does applying a filter to a column do?",
            options: [
              "Permanently deletes rows that do not match the filter",
              "Sorts the column in ascending order automatically",
              "Shows only rows that match the selected criteria",
              "Highlights matching cells with a color"
            ],
            correctIndex: 2,
            explanation: "A filter temporarily hides rows that do not match your criteria. The data is untouched and returns the moment the filter is cleared — but be aware that ordinary SUM and AVERAGE still include the hidden rows.",
            optionRationales: [
              "Nothing is deleted. Clearing the filter brings every row back, which is what makes filtering safe to use freely.",
              "Filtering and sorting are independent. A filter changes which rows are visible, not their order.",
              "Correct. Only rows matching the criteria remain visible; the rest are hidden but intact.",
              "That describes Conditional Formatting, which changes appearance. Filtering changes visibility."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a year of orders."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Turn on filters and show only the two largest categories. Read the record count on the status bar.",
          "Add a second filter to show only one vendor within those categories, then clear the vendor filter without clearing the category filter.",
          "Clear all filters. Use a Number Filter to show the top 5 orders by amount.",
          "Show only orders above average in amount, then only orders between $200 and $500.",
          "Use a Date Filter to show orders from one quarter of the year.",
          "Use a Text Filter to show items that contain a word of your choice, and filter by color to show the rows marked as returned.",
          "The total under the data uses SUM. Add a SUBTOTAL total beside it, apply any filter, and explain in one sentence why the two totals differ."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Orders 2026.xlsx",
        url: "/practice/excel/filtering-data/Lakeside%20Orders%202026.xlsx"
      }
    ]
  },
  {
    slug: "groups-and-subtotals",
    title: "Groups and Subtotals",
    description: "Learn how to organize large datasets using grouping and automatically summarize data with the Subtotal command.",
    objectives: [
      "Group rows and columns into collapsible outlines",
      "Apply automatic subtotals to a sorted data set",
      "Explain why data must be sorted before subtotalling",
      "Remove subtotals and return to a clean data range"
    ],
    duration: "15 min",
    videoUrl: "https://www.youtube.com/embed/7ydpG1HB68c",
    sections: [
      {
        heading: "Subtotals require a sort first",
        blocks: [
          {
            type: "scenario",
            role: "You summarize spending by category at Lakeside Medical Associates.",
            text: "You run Data > Subtotal on the supply sheet without sorting it first. Excel inserts a subtotal every time the category changes from one row to the next — producing forty-one subtotals across a sheet with four categories.",
            task: "Sort by the grouping column first, so each category occupies one contiguous block."
          },
          {
            type: "paragraph",
            text: "The Subtotal command inserts a summary row whenever the value in your chosen column changes. It has no memory of categories it has already seen, so if the categories are scattered it dutifully subtotals each run. Sorting by that column first gathers each category into one block, and you get one subtotal per category."
          },
          {
            type: "paragraph",
            text: "Subtotals add an outline down the left edge with numbered buttons. Clicking 1 shows the grand total alone, 2 shows category subtotals, and 3 shows every row. That collapsibility is the real benefit — the same sheet serves both a manager wanting four numbers and an analyst wanting all 900 rows."
          },
          {
            type: "callout",
            variant: "info",
            text: "Subtotals insert real rows into your data, which means the range is no longer a clean data set — sorting it again will scramble the subtotal rows in with the data. Remove them with Data > Subtotal > Remove All before doing anything else with the range. For repeated analysis, a PivotTable is the better tool, because it summarizes without altering the source at all."
          }
        ]
      },
      {
        heading: "Group rows or columns",
        blocks: [
          {
            type: "paragraph",
            text: "Grouping lets you collapse rows or columns you do not need to see, the way an outline collapses sections."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select the rows (or columns) to group, such as the three months of a quarter.",
              "Go to Data › Group.",
              "A bar with a minus button appears beside the row numbers or above the column letters. Click it to collapse the group to a plus button; click the plus to expand it."
            ]
          },
          {
            type: "paragraph",
            text: "Data › Ungroup removes one group. Data › Ungroup › Clear Outline removes them all; the data is untouched."
          }
        ]
      },
      {
        heading: "Outline level buttons",
        blocks: [
          {
            type: "paragraph",
            text: "Numbered buttons (1, 2, 3) appear at the top-left of the sheet when there are groups. Level 1 shows only the highest summary, level 2 the next layer, and the highest number shows every row. They collapse or expand every group at once."
          }
        ]
      },
      {
        heading: "Sort before you subtotal",
        blocks: [
          {
            type: "paragraph",
            text: "The Subtotal command inserts a subtotal row every time the value in the chosen column changes from one row to the next. If the data is not sorted by that column, the same category appears in scattered runs and gets many separate subtotals. Sort first, by the column you will subtotal on."
          }
        ]
      },
      {
        heading: "Insert subtotals",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Sort the data by the column to group on, such as Category.",
              "Click a cell in the data and go to Data › Subtotal.",
              "Set At each change in to that column.",
              "Choose the function to Use: Sum, Count, Average, Max, Min and others.",
              "Under Add subtotal to, check each column to calculate.",
              "Click OK."
            ]
          },
          {
            type: "paragraph",
            text: "Excel inserts a subtotal row under each group, a grand total at the end, and outline buttons to collapse the detail. The subtotal rows use the SUBTOTAL function, so subtotals inside the grand total are not counted twice."
          },
          {
            type: "paragraph",
            text: "To add a second kind of subtotal, such as a count as well as a sum, run Subtotal again and clear Replace current subtotals."
          }
        ]
      },
      {
        heading: "Remove subtotals",
        blocks: [
          {
            type: "paragraph",
            text: "Click in the data, go to Data › Subtotal, and click Remove All. The subtotal rows and outline disappear and the data returns to a plain list."
          },
          {
            type: "tip",
            text: "Subtotal does not work inside an Excel table. Convert the table to a range first (Table Design › Convert to Range), or use a PivotTable to summarize it instead."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Add subtotals by department",
            prompt: "Put the steps in order.",
            items: [
              { id: "a", text: "Click a cell in the data" },
              { id: "b", text: "Sort by Department" },
              { id: "c", text: "Data > Subtotal" },
              { id: "d", text: "At each change in Department, use Sum, and add to the Amount column" },
              { id: "e", text: "Click outline level 2 to see only the subtotals" },
            ],
            explanation: "Sort first. Subtotal adds a total every time the value changes, so an unsorted list gets a subtotal for every row.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does the Subtotal command do?",
            options: [
              "Sorts the dataset alphabetically before calculating",
              "Removes duplicate rows from the dataset",
              "Automatically calculates summary values (sum, average, etc.) for grouped data",
              "Converts a data range into an Excel Table"
            ],
            correctIndex: 2,
            explanation: "Subtotal inserts summary rows into a sorted data set, calculating a sum, average, count, or similar for each group, and adds a collapsible outline so you can move between summary and detail.",
            optionRationales: [
              "Subtotal does not sort — which is exactly the trap. You must sort by the grouping column yourself first, or you get a subtotal at every change of value.",
              "Removing duplicates is a separate command on the Data tab.",
              "Correct. It calculates summary values for each group and adds an outline for collapsing detail.",
              "Converting to a Table is Insert > Table, a different feature. Subtotal inserts summary rows into the existing range."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a list of expenses that is not in any order."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Run Subtotal by Category without sorting first, look at the result, and write down how many subtotals appeared. Remove them.",
          "Sort the data by Category, then by Vendor.",
          "Add subtotals that sum the Amount at each change in Category.",
          "Add a second set of subtotals that counts the number of expenses at each change in Category, without replacing the sums.",
          "Use the outline level buttons to show only the category totals and the grand total, then expand just one category.",
          "Remove all subtotals.",
          "On the Monthly sheet, group the January to March columns and the April to June columns, collapse both, then clear the outline."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Expenses.xlsx",
        url: "/practice/excel/groups-and-subtotals/Lakeside%20Expenses.xlsx"
      }
    ]
  },
  {
    slug: "conditional-formatting",
    title: "Conditional Formatting",
    description: "Automatically highlight patterns, trends, and performance using Conditional Formatting rules, color scales, data bars, and icon sets.",
    objectives: [
      "Apply highlight rules, data bars, color scales, and icon sets",
      "Write a formula-based conditional formatting rule",
      "Manage rule precedence when several rules apply",
      "Use conditional formatting to surface data problems"
    ],
    duration: "15 min",
    videoUrl: "https://www.youtube.com/embed/7RP8xWCHoZo",
    sections: [
      {
        heading: "Formatting that keeps itself up to date",
        blocks: [
          {
            type: "scenario",
            role: "You monitor stock levels at Lakeside Medical Associates.",
            text: "You highlight the below-reorder items in red by hand. A week later the quantities have all changed, but the red highlights have not — they are still marking the items that were low last week. The color is now actively misleading.",
            task: "Make the formatting a rule about the data, so it can never go stale."
          },
          {
            type: "paragraph",
            text: "Conditional formatting applies formatting according to a rule evaluated continuously. Set 'highlight cells less than the value in the reorder column' and the highlights follow the data as it changes, with no maintenance at all."
          },
          {
            type: "table",
            caption: "Rule types and what each is for",
            columns: [
              "Type",
              "Shows",
              "Best for"
            ],
            rows: [
              [
                "Highlight Cells Rules",
                "Formatting when a condition is met",
                "Flagging exceptions — below reorder, over budget"
              ],
              [
                "Top/Bottom Rules",
                "The highest or lowest values",
                "Finding the ten largest expenses"
              ],
              [
                "Data Bars",
                "An in-cell bar proportional to the value",
                "Comparing magnitudes across a column at a glance"
              ],
              [
                "Color Scales",
                "A color gradient across the range",
                "Seeing the distribution — where the highs and lows cluster"
              ],
              [
                "Icon Sets",
                "Arrows, flags, or traffic lights",
                "Status at a glance, with a legend"
              ],
              [
                "Formula rule",
                "Formatting driven by any formula",
                "Highlighting a whole row based on one cell's value"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Highlighting an entire row when stock is low",
            task: "Make the whole row turn amber when Quantity on Hand falls below Reorder Level, so a scan down the sheet shows what needs ordering.",
            steps: [
              {
                move: "Select the full data range, A2:F900, starting from the top-left data cell.",
                why: "A formula rule is evaluated relative to the active cell in your selection, so where the selection starts determines how the formula is interpreted. Selecting from A2 means the rule is written as though it lives in A2."
              },
              {
                move: "New Rule > Use a formula to determine which cells to format, and enter =$D2<$E2.",
                why: "The dollar signs before D and E lock the columns, so every cell in the row tests the same two columns. Leaving the row number relative lets it advance down the sheet. This mixed reference is precisely what makes whole-row formatting work."
              },
              {
                move: "Set the format to an amber fill, and confirm.",
                why: "Amber rather than red leaves red available for something genuinely urgent, such as out of stock. Reserving intensity for severity keeps the sheet readable."
              },
              {
                move: "Add a status column reading 'Reorder' driven by the same condition.",
                why: "Color alone fails in greyscale printing and for colorblind readers, and it cannot be filtered on. A text column can be filtered, sorted, and counted — the color becomes a helpful accent rather than the only signal."
              }
            ],
            result: "Rows that flag themselves as stock falls, with a text status that also works on paper and can be filtered.",
            takeaway: "Lock the column, leave the row relative, and always pair color with something non-visual."
          }
        ]
      },
      {
        heading: "What conditional formatting does",
        blocks: [
          {
            type: "paragraph",
            text: "Conditional formatting changes how a cell looks based on its value, and it updates by itself when the value changes. Formatting by hand goes stale; a rule does not."
          },
          {
            type: "paragraph",
            text: "Select the cells first, then go to Home › Conditional Formatting."
          }
        ]
      },
      {
        heading: "Highlight cells and top or bottom values",
        blocks: [
          {
            type: "table",
            columns: [
              "Menu",
              "Choices"
            ],
            rows: [
              [
                "Highlight Cells Rules",
                "Greater Than, Less Than, Between, Equal To, Text that Contains, A Date Occurring, Duplicate Values"
              ],
              [
                "Top/Bottom Rules",
                "Top 10 Items, Top 10%, Bottom 10 Items, Bottom 10%, Above Average, Below Average"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Each opens a small box where you set the value and choose a format. The numbers in Top 10 are adjustable, so Top 10 Items can be the top 3."
          }
        ]
      },
      {
        heading: "Data bars, color scales and icon sets",
        blocks: [
          {
            type: "list",
            items: [
              "**Data Bars** draw a bar in each cell sized by its value, like a small bar chart inside the column.",
              "**Color Scales** shade cells along a gradient, such as green for high and red for low.",
              "**Icon Sets** place an icon, such as arrows or traffic lights, beside each value based on where it falls in the range."
            ]
          },
          {
            type: "paragraph",
            text: "By default these split the range by percentages. To set your own thresholds, edit the rule in Manage Rules."
          }
        ]
      },
      {
        heading: "Rules based on a formula",
        blocks: [
          {
            type: "paragraph",
            text: "For conditions the menus do not cover, such as coloring a whole row, write a formula:"
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select the whole range to format, such as A2:F40, starting from the top-left cell.",
              "Go to Conditional Formatting › New Rule › Use a formula to determine which cells to format.",
              "Write a formula that is true for the top-left cell, such as =$C2<$D2 (On Hand below Reorder Level).",
              "Click Format, choose the formatting, and click OK twice."
            ]
          },
          {
            type: "paragraph",
            text: "The dollar sign before the column letters keeps every cell in a row looking at columns C and D, so the whole row is colored. Leaving the row number unlocked lets each row test its own values."
          }
        ]
      },
      {
        heading: "Manage and clear rules",
        blocks: [
          {
            type: "paragraph",
            text: "Conditional Formatting › Manage Rules lists the rules for the selection or the whole sheet. From there you can edit a rule, change the range it Applies to, delete it, or change the order. When rules conflict, the one higher in the list wins. Check Stop If True to prevent the rules below it from being applied to a cell that matches."
          },
          {
            type: "paragraph",
            text: "Conditional Formatting › Clear Rules removes rules from the selected cells or the entire sheet."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Pair color with a word or symbol for anything important, such as a Status column that says \"Reorder.\" Color alone disappears in black-and-white printing and is hard for some readers to see."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Pick the rule",
            prompt: "Match each goal to the conditional formatting type.",
            items: [
              { id: "a", text: "Flag items below the reorder level", match: "Highlight Cells Rules" },
              { id: "b", text: "Find the ten largest expenses", match: "Top/Bottom Rules" },
              { id: "c", text: "Compare amounts down a column at a glance", match: "Data Bars" },
              { id: "d", text: "Show status as traffic lights, with a legend", match: "Icon Sets" },
              { id: "e", text: "Highlight a whole row based on one cell", match: "A formula rule" },
            ],
            explanation: "Conditional formatting updates itself when the data changes, so the flags are always current.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which Conditional Formatting option fills cells with a color gradient based on their value?",
            options: [
              "Highlight Cells Rules",
              "Icon Sets",
              "Data Bars",
              "Color Scales"
            ],
            correctIndex: 3,
            explanation: "Color Scales apply a gradient across the range, so each cell's color reflects its value relative to the others. It is the fastest way to see how values are distributed.",
            optionRationales: [
              "Highlight Cells Rules apply one fixed format when a condition is met, rather than a gradient across values.",
              "Icon Sets place a symbol in the cell — an arrow or traffic light — instead of shading it.",
              "Data Bars draw a bar inside each cell proportional to its value. Close, but the bar is a shape rather than a color gradient.",
              "Correct. Color Scales shade cells along a gradient according to their values."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a stock list with expiration dates."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Highlight duplicate item codes so you can find the two that were entered twice.",
          "Highlight items whose expiration date occurs next month.",
          "Add data bars to the Stock Value column and an icon set to On Hand.",
          "Edit the icon set rule so the green icon means 50 or more, yellow 20 to 49, and red below 20.",
          "Write a formula rule that colors the entire row when On Hand is below the Reorder Level.",
          "Add a rule that highlights Unit Cost values above average. Use Manage Rules to put the row rule first and turn on Stop If True for it; describe what changes.",
          "Add a Status column with a formula that says \"Reorder\" or \"OK\", so the information does not depend on color.",
          "Clear the rules from the Unit Cost column only."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Stock List.xlsx",
        url: "/practice/excel/conditional-formatting/Lakeside%20Stock%20List.xlsx"
      }
    ]
  }
];
