import { Lesson } from "@/types/lesson";

export const excelModule3Lessons: Lesson[] = [
  {
    slug: "working-with-multiple-worksheets",
    title: "Working with Multiple Worksheets",
    description: "Learn how to insert, rename, move, copy, group, and organize worksheets within a workbook.",
    objectives: [
      "Add, rename, reorder, color, and delete worksheets",
      "Reference a cell on another sheet in a formula",
      "Group sheets to edit several at once",
      "Structure a workbook so data, calculations, and output are separated"
    ],
    videoUrl: "https://www.youtube.com/embed/6Ku4D0z-R6o",
    sections: [
      {
        heading: "One sheet per purpose",
        blocks: [
          {
            type: "scenario",
            role: "You rebuild the supply tracker at Lakeside Medical Associates.",
            text: "The current workbook has everything on one sheet: raw orders, a summary, notes, and three abandoned attempts at a chart, side by side. Nobody can tell which region is authoritative, and every sort risks scrambling something unrelated.",
            task: "Separate the workbook into sheets with distinct jobs, so each region has one purpose."
          },
          {
            type: "paragraph",
            text: "A durable convention is three kinds of sheet: raw data that is only ever added to, calculations that read from it, and output that people actually look at. Keeping them apart means a change to a formula cannot corrupt source data, and a person reading the summary never has to scroll past 900 rows to find it."
          },
          {
            type: "paragraph",
            text: "Cross-sheet references use the sheet name and an exclamation mark: =Data!C7, or ='Q3 Orders'!C7 when the name contains a space. Rather than typing them, start the formula, then click the other sheet's tab and the cell — Excel writes the reference correctly, including quoting names that need it."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Grouping sheets — clicking one tab, then Ctrl+clicking others — applies every edit to all of them at once. It is efficient for building twelve identical monthly sheets and dangerous afterwards, because it is easy to forget the group is active and overwrite eleven sheets with one change. Right-click and Ungroup Sheets the moment you are finished, and check the title bar, which says [Group] while grouping is on."
          },
          {
            type: "tip",
            text: "Right-click a tab to set a Tab Color. Coloring input sheets one color and output sheets another gives anyone opening the workbook an immediate sense of its structure, without a word of documentation."
          }
        ]
      },
      {
        heading: "Why use more than one sheet",
        blocks: [
          {
            type: "paragraph",
            text: "Separate sheets keep different kinds of information apart: raw data on one, calculations on another, a summary or chart on a third. A common layout is one sheet per month or per location, with a summary sheet that pulls the totals together. Nobody has to wonder which block of cells is the real data."
          }
        ]
      },
      {
        heading: "Add, rename and color sheets",
        blocks: [
          {
            type: "list",
            items: [
              "**Add:** click the plus sign to the right of the sheet tabs. The new sheet appears after the current one. Shift+F11 inserts one before it.",
              "**Rename:** double-click the tab, type a new name and press Enter. Short, clear names like \"Jan\" or \"Summary\" make formulas easier to read.",
              "**Color:** right-click the tab and choose Tab Color. Use color to group related sheets, such as all the monthly sheets in one color."
            ]
          }
        ]
      },
      {
        heading: "Move and copy sheets",
        blocks: [
          {
            type: "list",
            items: [
              "Drag a tab left or right to move the sheet. A small black triangle shows where it will land.",
              "Hold Ctrl while you drag to drop a copy instead.",
              "Right-click a tab and choose Move or Copy for more control. Pick the position from the list, check Create a copy if you want a duplicate, and use To book to send the sheet to a different open workbook."
            ]
          }
        ]
      },
      {
        heading: "Hide and delete sheets",
        blocks: [
          {
            type: "paragraph",
            text: "Right-click a tab and choose Hide to tuck a sheet away, or Unhide to bring a hidden sheet back. Hidden sheets are still in the file and anyone can unhide them."
          },
          {
            type: "paragraph",
            text: "Right-click a tab and choose Delete to remove a sheet. Excel asks for confirmation if the sheet has data. Deleting a sheet cannot be undone with Ctrl+Z, so check twice."
          }
        ]
      },
      {
        heading: "Move between sheets",
        blocks: [
          {
            type: "paragraph",
            text: "Click a tab, or press Ctrl+Page Down and Ctrl+Page Up. When there are too many tabs to see, right-click the arrows at the left end of the tab bar for a list of every sheet, and pick one."
          }
        ]
      },
      {
        heading: "Group sheets to edit them together",
        blocks: [
          {
            type: "paragraph",
            text: "When several sheets share the same layout, you can change them all at once."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Click the first tab, then Shift+click the last tab to select the sheets between them, or Ctrl+click to pick individual sheets.",
              "The title bar shows Group. Anything you type or format now happens on every grouped sheet, in the same cells.",
              "To ungroup, click any tab that is not in the group, or right-click a tab and choose Ungroup Sheets."
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "Always ungroup as soon as you finish. While sheets are grouped, typing on one sheet overwrites the same cells on all the others."
          }
        ]
      },
      {
        heading: "Refer to other sheets in formulas",
        blocks: [
          {
            type: "paragraph",
            text: "A formula can use a cell from another sheet. Type = and then click the other sheet's tab and the cell, and press Enter. Excel writes a reference like =Jan!B8. A sheet name with spaces is written in single quotes: ='Jan Orders'!B8."
          },
          {
            type: "paragraph",
            text: "To add the same cell across a run of sheets, use a 3-D reference: =SUM(Jan:Mar!B8) adds B8 on Jan, Mar and every sheet between them."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Total three months on a summary sheet",
            prompt: "Put the steps in order to build a quarterly total from three monthly sheets.",
            items: [
              { id: "a", text: "Name the sheet tabs January, February and March" },
              { id: "b", text: "Insert a new sheet and name it Summary" },
              { id: "c", text: "In Summary, click the cell for the total and type =SUM(" },
              { id: "d", text: "Click the January tab, hold Shift, click the March tab, then click the cell to total" },
              { id: "e", text: "Press Enter" },
            ],
            explanation: "Grouping sheets in a formula (January:March!B5) adds the same cell across every sheet in between.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "How do you rename a worksheet tab in Excel?",
            options: [
              "Go to File → Rename Sheet",
              "Press F2 while the sheet is selected",
              "Double-click the tab and type a new name",
              "Use the Format menu on the Home tab"
            ],
            correctIndex: 2,
            explanation: "Double-clicking a sheet tab puts its name into edit mode so you can type a new one. Right-click > Rename does the same thing.",
            optionRationales: [
              "There is no Rename Sheet command in Backstage view. Sheet operations live on the tab's own context menu.",
              "F2 edits the active cell's contents, not the sheet name.",
              "Correct. Double-click the tab and type the new name.",
              "The Home tab's Format menu does include Rename Sheet, but double-clicking the tab is the direct method and the one people actually use."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook. It has a sheet for each of three months, a Summary sheet and an old sheet nobody uses."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Group the three monthly sheets and, in one step, make their header rows bold with a light fill. Ungroup them and check each sheet.",
          "Rename the monthly sheets \"Jan\", \"Feb\" and \"Mar\", and give all three the same tab color.",
          "Use Move or Copy to make a copy of the Mar sheet at the end, rename it \"Apr\", and clear its numbers while keeping the headers and formulas.",
          "On the Summary sheet, show each month's total with a formula that refers to the total cell on that month's sheet.",
          "Add a Quarter Total on the Summary sheet with a 3-D SUM across Jan to Mar.",
          "Move the Summary sheet so it is the first tab.",
          "Hide the Old Notes sheet, then decide whether it should be deleted instead. Delete it if nothing on it is needed, and explain your decision in one sentence."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Quarterly Supply Tracker.xlsx",
        url: "/practice/excel/working-with-multiple-worksheets/Lakeside%20Quarterly%20Supply%20Tracker.xlsx"
      }
    ]
  },
  {
    slug: "find-and-replace",
    title: "Using Find & Replace",
    description: "Search for specific data and quickly correct or replace repeated content throughout a worksheet or workbook.",
    objectives: [
      "Find values and formulas across a worksheet or workbook",
      "Use Replace All safely with Match case and whole-cell matching",
      "Search within formulas as well as displayed values",
      "Recognize when Find and Replace is the wrong tool for a data problem"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/Qxn6h2dYLK8",
    sections: [
      {
        heading: "Replace All reaches further than you think",
        blocks: [
          {
            type: "scenario",
            role: "You standardize vendor names in the supply tracker at Lakeside Medical Associates.",
            text: "You replace 'Med' with 'Medical' across the sheet. 'MedSupply Co' becomes 'MedicalSupply Co', 'Medline' becomes 'Medicalline', and a formula referencing a defined name called MedRate breaks entirely. One click, several hundred cells.",
            task: "Constrain the search before running it, and know what Replace can reach."
          },
          {
            type: "paragraph",
            text: "Excel's Find and Replace has an option Word does not: 'Match entire cell contents.' It requires the whole cell to equal your search term rather than merely containing it, and it is the single most effective protection against a runaway replacement in a data column."
          },
          {
            type: "paragraph",
            text: "The Options button also exposes 'Look in,' which decides whether Excel searches Values, Formulas, or Comments. Searching Formulas is how you find every cell referencing a particular sheet or hard-coded number — genuinely useful when auditing an inherited workbook. It is also how a careless replacement damages formulas rather than data."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Before any Replace All on a workbook you cannot easily rebuild, save a copy. Replace All is a single undo step in principle, but if you save, close, or run several operations before noticing the damage, undo will not reach it. Ten seconds for a copy is cheap against rebuilding a data set."
          }
        ]
      },
      {
        heading: "Find data",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Press Ctrl+F, or go to Home › Find & Select › Find.",
              "Type what you are looking for in Find what.",
              "Click Find Next to jump to each match in turn, or Find All to list every match at the bottom of the box, with the sheet, cell, value and formula for each. Click a result to go to that cell."
            ]
          },
          {
            type: "paragraph",
            text: "To search only part of a sheet, select that range before you open Find."
          }
        ]
      },
      {
        heading: "Search options",
        blocks: [
          {
            type: "paragraph",
            text: "Click Options in the Find and Replace box:"
          },
          {
            type: "table",
            columns: [
              "Option",
              "What it does"
            ],
            rows: [
              [
                "Within",
                "Sheet searches the current sheet; Workbook searches every sheet"
              ],
              [
                "Search",
                "Goes across By Rows or down By Columns"
              ],
              [
                "Look in",
                "Formulas searches what is typed in cells, including formulas; Values searches the results you see; Notes and Comments search those"
              ],
              [
                "Match case",
                "Matches capital and small letters exactly"
              ],
              [
                "Match entire cell contents",
                "Finds only cells that contain exactly what you typed and nothing else"
              ],
              [
                "Format",
                "Finds cells with particular formatting, such as red text or a yellow fill"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Wildcards help when you are not sure of the exact text: an asterisk stands for any number of characters (Bay* finds Bay Fasteners and Bayside) and a question mark for one character (gr?y finds gray and grey). To find an actual asterisk or question mark, put a tilde before it: ~*."
          }
        ]
      },
      {
        heading: "Replace data",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Press Ctrl+H, or go to Home › Find & Select › Replace.",
              "Type the old text in Find what and the new text in Replace with.",
              "Set the options you need, such as Match entire cell contents.",
              "Click Find Next and Replace to change matches one at a time, or Replace All to change them all at once."
            ]
          },
          {
            type: "paragraph",
            text: "Replace All tells you how many changes it made. Read the number: if it is higher than you expected, press Ctrl+Z and narrow the search."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Replace also changes text inside formulas. Replacing \"Q1\" with \"Quarter 1\", for example, can break a formula that refers to a sheet named Q1. Check with Find All before you replace."
          }
        ]
      },
      {
        heading: "When Find and Replace is the wrong tool",
        blocks: [
          {
            type: "paragraph",
            text: "Find and Replace fixes text that is consistently wrong. It is not good at messy data, such as names typed in five different ways or extra spaces at the end of entries. For those, the cleanup functions such as TRIM and PROPER, Flash Fill, or a drop-down list made with data validation work better, and data validation stops the mess from coming back."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Search with options",
            prompt: "Match each Find and Replace option to what it does.",
            items: [
              { id: "a", text: "Within: Workbook", match: "Searches every sheet, not just this one" },
              { id: "b", text: "Look in: Values", match: "Searches the results you see, not the formulas" },
              { id: "c", text: "Match case", match: "Matches capital and small letters exactly" },
              { id: "d", text: "Match entire cell contents", match: "Finds only cells that contain exactly what you typed" },
            ],
            explanation: "Replace All can reach formulas and other sheets. Click Find All first and check the list before replacing.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which keyboard shortcut opens the Replace dialog in Excel?",
            options: [
              "Ctrl + F",
              "Ctrl + G",
              "Ctrl + H",
              "Ctrl + R"
            ],
            correctIndex: 2,
            explanation: "Ctrl+H opens Find and Replace with the Replace tab active. Ctrl+F opens Find alone, which is what you want when locating data rather than changing it.",
            optionRationales: [
              "Ctrl+F opens Find, which locates values but does not replace them.",
              "Ctrl+G opens Go To, which jumps to a specified reference or named range.",
              "Correct. Ctrl+H opens the Replace tab, ready to substitute one value for another.",
              "Ctrl+R fills right, copying the leftmost cell of a selection across it — a fill command, not a search."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a vendor and order list kept by several people over a year."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Use Find All to list every cell that contains \"Supply\" anywhere in the workbook. Write down how many sheets they are on.",
          "Use a wildcard to find every vendor whose name starts with the same first word as the first vendor on the list.",
          "The abbreviation \"NS\" should become \"North Shore\", but only where a cell contains exactly \"NS\". Replace it without changing cells like \"NS-204\".",
          "Replace \"e-mail\" with \"email\" one match at a time with Find Next and Replace, skipping the one that is part of a website address.",
          "Find every cell with red text using Format, and replace the formatting with black text and a yellow fill.",
          "The Summary sheet refers to a sheet named \"Old\". Rename that sheet and use Find with Look in set to Formulas to confirm the formulas updated by themselves.",
          "Write down the count from each Replace All and compare it with what you expected."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Vendor and Order List.xlsx",
        url: "/practice/excel/find-and-replace/Lakeside%20Vendor%20and%20Order%20List.xlsx"
      }
    ]
  },
  {
    slug: "checking-spelling",
    title: "Checking Spelling in Excel",
    description: "Learn how to use Excel’s Spell Check tool to identify and correct spelling errors before sharing a workbook.",
    objectives: [
      "Run spell check across a worksheet and a whole workbook",
      "Use Add to Dictionary and AutoCorrect appropriately",
      "Explain why spell check cannot catch the errors that matter most in Excel",
      "Build validation that catches data errors spell check never will"
    ],
    duration: "4 min",
    videoUrl: "https://www.youtube.com/embed/gE_0RX36ftg",
    sections: [
      {
        heading: "Spell check does not check your numbers",
        blocks: [
          {
            type: "scenario",
            role: "You prepare the quarterly supply report at Lakeside Medical Associates.",
            text: "Spell check reports no errors. The report goes to the board with a quantity entered as 1200 instead of 120, which inflates the supply forecast by nine thousand dollars. Every word in the workbook is spelled correctly.",
            task: "Use spell check for what it can do, and build separate checks for the errors that actually cost money."
          },
          {
            type: "paragraph",
            text: "Spell check examines text in cells, headers, and comments. It cannot evaluate whether a number is plausible, whether a formula references the right range, or whether a value landed in the right row. In a spreadsheet, those are the errors with consequences."
          },
          {
            type: "paragraph",
            text: "Data Validation (Data > Data Validation) is the tool that does catch them. Restrict a quantity column to whole numbers between 1 and 500 and Excel rejects 1200 at the moment of entry, with a message you write yourself. Catching an error at entry is far cheaper than finding it in a board report."
          },
          {
            type: "tip",
            text: "Add to Dictionary is right for terms that are genuinely correct and recur — drug names, vendor names, clinical abbreviations. Adding a word you are not certain about teaches Excel to stop flagging a real mistake, so verify the spelling before adding it."
          }
        ]
      },
      {
        heading: "Run spell check",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click in cell A1 so the check starts at the top. (It starts at the active cell and wraps around.)",
              "Go to Review › Spelling, or press F7.",
              "For each word Excel questions, choose one of the buttons described below.",
              "Excel tells you when the check is complete."
            ]
          },
          {
            type: "list",
            items: [
              "**Change** uses the selected suggestion; **Change All** fixes every copy of the word.",
              "**Ignore Once** or **Ignore All** leaves it as it is.",
              "**Add to Dictionary** is for a correct word Excel does not know, such as a product or company name, so it is never flagged again.",
              "**AutoCorrect** fixes the word now and every time you mistype it the same way in future."
            ]
          },
          {
            type: "paragraph",
            text: "Spell check covers the active sheet only. To check several sheets, group them first by Ctrl+clicking their tabs, then run it."
          },
          {
            type: "paragraph",
            text: "Spell check reads text in cells, comments and charts, but not inside formulas."
          }
        ]
      },
      {
        heading: "What spell check cannot catch",
        blocks: [
          {
            type: "paragraph",
            text: "Every word in a workbook can be spelled correctly while the numbers are badly wrong: a quantity of 1200 instead of 120, a date in the wrong year, a price in the wrong column. Spell check knows nothing about numbers. Data validation does."
          }
        ]
      },
      {
        heading: "Limit what can be typed with data validation",
        blocks: [
          {
            type: "paragraph",
            text: "Data validation lets you set rules for a cell, so wrong entries are refused before they cause trouble."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select the cells, such as a quantity column.",
              "Go to Data › Data Validation.",
              "On the Settings tab, choose what to Allow:"
            ]
          },
          {
            type: "table",
            columns: [
              "Allow",
              "Use it for"
            ],
            rows: [
              [
                "Whole number",
                "Quantities, with a minimum and maximum"
              ],
              [
                "Decimal",
                "Prices or measurements"
              ],
              [
                "List",
                "A drop-down menu of choices, typed with commas or taken from a range of cells"
              ],
              [
                "Date",
                "Dates within a sensible range"
              ],
              [
                "Text length",
                "Codes that must be a certain number of characters"
              ]
            ]
          },
          {
            type: "list",
            ordered: true,
            items: [
              "On the Input Message tab, type a short message that appears when someone selects the cell, such as \"Enter 1 to 500.\"",
              "On the Error Alert tab, choose a style and write the message for a wrong entry. Stop refuses the entry; Warning and Information let the person keep it after a warning.",
              "Click OK."
            ],
            start: 4
          }
        ]
      },
      {
        heading: "Find mistakes that are already there",
        blocks: [
          {
            type: "paragraph",
            text: "Validation only checks new entries. To find existing values that break the rule, go to Data › Data Validation › Circle Invalid Data. Excel draws red circles around them. Clear Validation Circles removes the circles once you have fixed the values."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Stop mistakes before they are typed",
            prompt: "Match each data validation setting to a column it suits.",
            items: [
              { id: "a", text: "Whole number between 1 and 100", match: "Quantity ordered" },
              { id: "b", text: "List", match: "Department, chosen from a drop-down" },
              { id: "c", text: "Date within a range", match: "Appointment date in this year" },
              { id: "d", text: "Text length of exactly 5", match: "ZIP code" },
              { id: "e", text: "Decimal", match: "Unit price" },
            ],
            explanation: "Spell check can't tell whether a number is wrong. Data validation stops a bad entry before anyone types it.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What happens when you click 'Add to Dictionary' in Spell Check?",
            options: [
              "The word is deleted from the worksheet",
              "The word is automatically corrected to the nearest suggestion",
              "The word is saved so Excel won't flag it as an error again",
              "All instances of the word are replaced with the first suggestion"
            ],
            correctIndex: 2,
            explanation: "Add to Dictionary stores the word in your custom dictionary so Excel accepts it from then on, in this and every future workbook. Use it for correct terms that recur — and verify the spelling first, because you are switching off future warnings.",
            optionRationales: [
              "Nothing is deleted. The word stays exactly as you typed it.",
              "That describes Change, which applies the selected suggestion. Add to Dictionary accepts your spelling as correct.",
              "Correct. The word is saved to your custom dictionary and will not be flagged again.",
              "That describes Change All. Add to Dictionary changes nothing in the worksheet."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a supply request with spelling mistakes on two sheets and a few impossible numbers."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Group both sheets and run spell check once to check them together. Correct the real mistakes.",
          "One word is a correct product name that Excel flags. Add it to the dictionary.",
          "One mistake appears several times. Fix it with Change All, and add an AutoCorrect entry so it fixes itself if anyone types it again.",
          "Add data validation to the Quantity column: whole numbers from 1 to 250, with an input message and a Stop error alert you write yourself.",
          "Make the Department column a drop-down list using the department names in the Lists sheet.",
          "Use Circle Invalid Data to find the quantities that were already wrong. Fix them and clear the circles.",
          "Restrict the Needed By column to dates from today forward, with a Warning alert. Try typing yesterday's date to test it."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Supply Request.xlsx",
        url: "/practice/excel/checking-spelling/Lakeside%20Supply%20Request.xlsx"
      }
    ]
  },
  {
    slug: "page-layout-and-printing",
    title: "Page Layout and Printing",
    description: "Learn how to control margins, orientation, scaling, print area, print titles, and page breaks to produce professional printed reports.",
    objectives: [
      "Set a print area and control what appears on each page",
      "Repeat header rows on every printed page",
      "Use Page Break Preview to control pagination",
      "Fit a wide worksheet onto a sensible number of pages"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/7-S2ogP7w34",
    sections: [
      {
        heading: "Spreadsheets print badly by default",
        blocks: [
          {
            type: "scenario",
            role: "You print the supply report for a meeting at Lakeside Medical Associates.",
            text: "You press print. Fourteen pages emerge: columns A through F on pages one to seven, columns G through J on pages eight to fourteen, with no headers on any page but the first. Nobody can reassemble it into anything readable.",
            task: "Configure the print setup so a spreadsheet becomes a document someone can read on paper."
          },
          {
            type: "paragraph",
            text: "The default assumes you want everything at full size, which almost never suits a worksheet wider than a page. Four settings fix nearly every printing problem, and they take about a minute."
          },
          {
            type: "table",
            caption: "The four settings that fix spreadsheet printing",
            columns: [
              "Setting",
              "Where",
              "What it does"
            ],
            rows: [
              [
                "Print Area",
                "Page Layout > Print Area > Set",
                "Prints only the selected range, not every stray cell"
              ],
              [
                "Print Titles",
                "Page Layout > Print Titles > Rows to repeat at top",
                "Repeats the header row on every page"
              ],
              [
                "Fit All Columns on One Page",
                "File > Print > Scaling",
                "Stops columns splitting across separate pages"
              ],
              [
                "Orientation",
                "Page Layout > Orientation",
                "Landscape suits most worksheets, which are wider than tall"
              ]
            ]
          },
          {
            type: "tip",
            text: "Page Break Preview (View tab) shows blue lines marking where pages will break, and you can drag them. It is far more direct than adjusting scaling percentages and guessing — you see the pagination and set it explicitly."
          },
          {
            type: "callout",
            variant: "warning",
            text: "'Fit Sheet on One Page' will shrink a large worksheet until it is genuinely unreadable — six-point type is common. If a sheet will not fit legibly, print it in sections with repeated headers, or reconsider whether the recipient needs all the columns."
          }
        ]
      },
      {
        heading: "Preview before you print",
        blocks: [
          {
            type: "paragraph",
            text: "Press Ctrl+P, or go to File › Print. The preview on the right shows exactly what will print, page by page; the page count is at the bottom. Excel sheets often print badly by default, with columns split across pages and headers only on the first page, so always check here first."
          }
        ]
      },
      {
        heading: "Choose what to print",
        blocks: [
          {
            type: "paragraph",
            text: "The first setting under Settings chooses:"
          },
          {
            type: "list",
            items: [
              "**Print Active Sheets:** the sheet or grouped sheets you are on.",
              "**Print Entire Workbook:** every sheet.",
              "**Print Selection:** only the cells you selected."
            ]
          },
          {
            type: "paragraph",
            text: "To print the same range every time, set a print area: select the range and choose Page Layout › Print Area › Set Print Area. Clear Print Area removes it. Ignore Print Area, in the Print pane, prints everything once without removing it."
          }
        ]
      },
      {
        heading: "Fit the sheet to the page",
        blocks: [
          {
            type: "table",
            columns: [
              "Setting",
              "Where",
              "Effect"
            ],
            rows: [
              [
                "Orientation",
                "Page Layout › Orientation, or the Print pane",
                "Landscape fits more columns on a page"
              ],
              [
                "Margins",
                "Page Layout › Margins",
                "Narrow margins give more room for data"
              ],
              [
                "Scaling",
                "Print pane, under Settings",
                "Fit Sheet on One Page, Fit All Columns on One Page, or Fit All Rows on One Page"
              ],
              [
                "Scale to Fit",
                "Page Layout tab, Scale to Fit group",
                "Set Width to 1 page and Height to Automatic for a sheet that is tall but should be one page wide"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Fit All Columns on One Page is usually the best choice for a long list: every column fits across, and the rows continue onto as many pages as they need. Fit Sheet on One Page can shrink a big sheet until it is unreadable."
          }
        ]
      },
      {
        heading: "Repeat headers on every page",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to Page Layout › Print Titles.",
              "Click in Rows to repeat at top, then click the header row on the sheet. Excel fills in something like $1:$1.",
              "For a wide sheet, use Columns to repeat at left to repeat a column of names on every page.",
              "Click OK."
            ]
          },
          {
            type: "paragraph",
            text: "On the same Sheet tab of Page Setup you can choose to print gridlines and the row and column headings, which helps readers find their place in a dense sheet."
          }
        ]
      },
      {
        heading: "Control page breaks",
        blocks: [
          {
            type: "paragraph",
            text: "View › Page Break Preview shows each page with a blue border and a gray page number. Drag a blue line to move a page break. To force a break, select the row below where the page should end and choose Page Layout › Breaks › Insert Page Break. Reset All Page Breaks undoes manual breaks."
          }
        ]
      },
      {
        heading: "Headers, footers and centering",
        blocks: [
          {
            type: "paragraph",
            text: "Insert › Header & Footer switches to Page Layout view with header and footer boxes. Use the Header & Footer tab to add the page number, number of pages, sheet name, file name or date, which update by themselves. In Page Setup, the Margins tab has Center on page: Horizontally, which centers a narrow table between the side margins."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Make the sheet print well",
            prompt: "Match each problem to the setting that fixes it.",
            items: [
              { id: "a", text: "Only part of the sheet should print", match: "Print Area > Set Print Area" },
              { id: "b", text: "The header row disappears after page 1", match: "Print Titles > Rows to repeat at top" },
              { id: "c", text: "One column spills onto its own page", match: "Scaling: Fit All Columns on One Page" },
              { id: "d", text: "The sheet is wide, with many columns", match: "Landscape orientation" },
            ],
            explanation: "Spreadsheets print badly by default. Check Print Preview, then fix the print area, the titles and the scaling.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does setting a print area do in Excel?",
            options: [
              "Adds a colored border around the selected cells",
              "Saves the selected cells as a separate file",
              "Limits printing to only the selected cells",
              "Automatically fits all columns to one page"
            ],
            correctIndex: 2,
            explanation: "The print area defines the range Excel will print, so everything outside it is ignored. This is how you print a summary without also printing the 900 rows of source data beside it.",
            optionRationales: [
              "The print area shows as a thin dashed line on screen, but that is an indicator rather than the point of the feature.",
              "Nothing is saved as a separate file. The print area is a setting stored in the workbook.",
              "Correct. Only the cells inside the print area are printed.",
              "Fitting columns to a page is a scaling setting under File > Print. The print area controls what prints, not how it is scaled."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a long and wide visit log that prints on far too many pages."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the Print pane and write down how many pages it would print today.",
          "Change to Landscape and set Fit All Columns on One Page. Write down the new page count.",
          "Set print titles so the header row repeats at the top and the first column repeats on the left.",
          "Add a footer that shows \"Page 1 of 4\" style numbering and a header with the sheet name.",
          "In Page Break Preview, add a page break so each month starts on a new page.",
          "Turn on printed gridlines and center the sheet horizontally.",
          "Set a print area that leaves out the notes at the bottom, then print only the first page to a PDF with Microsoft Print to PDF."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Visit Log 2026.xlsx",
        url: "/practice/excel/page-layout-and-printing/Lakeside%20Visit%20Log%202026.xlsx"
      }
    ]
  },
  {
    slug: "comments-and-coauthoring",
    title: "Comments and Co-authoring",
    description: "Learn how to add, edit, delete, and manage comments, collaborate in real time, and restore previous versions of a workbook.",
    objectives: [
      "Add threaded comments and notes, and explain the difference",
      "Co-author a workbook stored in OneDrive or SharePoint",
      "Manage sharing permissions on a workbook",
      "Judge what should never be written in a comment"
    ],
    duration: "11 min",
    videoUrl: "https://www.youtube.com/embed/bDfoB6PqLbY",
    sections: [
      {
        heading: "Comments explain the reasoning behind a number",
        blocks: [
          {
            type: "scenario",
            role: "You forecast supply needs at Lakeside Medical Associates.",
            text: "One line in the budget is 40% above last year. You know why — a vendor contract ended and the replacement costs more. Six months later, nobody remembers, and the figure looks like an error to everyone reviewing it.",
            task: "Record the reasoning where the number lives, so the workbook explains itself."
          },
          {
            type: "paragraph",
            text: "A spreadsheet shows what, rarely why. Comments attach the reasoning to the exact cell, so the explanation is found by whoever questions the number — including you, later. This is one of the highest-value habits in spreadsheet work and one of the least practiced."
          },
          {
            type: "paragraph",
            text: "Modern Excel distinguishes threaded Comments, which support replies and are built for discussion, from Notes, which are the older single-author annotations. Use Comments for conversation and Notes for standing documentation such as 'source: vendor invoice 4471.'"
          },
          {
            type: "callout",
            variant: "warning",
            text: "Comments travel with the file. A frank remark about a colleague or a vendor is visible to everyone the workbook is ever sent to, and comments are among the most common things people forget to remove before sharing. Write every comment as though the subject will read it, and run Document Inspector before the file leaves the practice."
          }
        ]
      },
      {
        heading: "Comments and notes are different",
        blocks: [
          {
            type: "paragraph",
            text: "Excel has two kinds of cell annotation:"
          },
          {
            type: "table",
            columns: [
              "",
              "Comments",
              "Notes"
            ],
            rows: [
              [
                "Purpose",
                "A conversation: questions, answers and @mentions",
                "A sticky note that explains a cell"
              ],
              [
                "Replies",
                "Yes, in a thread",
                "No"
              ],
              [
                "Can be resolved",
                "Yes",
                "No"
              ],
              [
                "Insert",
                "Review › New Comment, or Ctrl+Alt+M",
                "Review › Notes › New Note, or Shift+F2"
              ],
              [
                "Marked by",
                "A purple corner on the cell",
                "A red triangle in the corner of the cell"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Use a note to record why a number is what it is. Use a comment when you need someone to answer or act."
          }
        ]
      },
      {
        heading: "Add, reply to and resolve comments",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select a cell and press Ctrl+Alt+M.",
              "Type the comment. To notify a coworker, type @ and their name; they get an email with a link to the comment.",
              "Post it with the arrow button or Ctrl+Enter."
            ]
          },
          {
            type: "paragraph",
            text: "Point at a cell with a comment to read it, and type in the Reply box to answer. When the discussion is finished, open More thread actions (the three dots) and choose Resolve thread. Delete thread removes it completely."
          }
        ]
      },
      {
        heading: "View all comments and notes",
        blocks: [
          {
            type: "paragraph",
            text: "Review › Show Comments opens a pane listing every comment on the sheet. Review › Notes › Show All Notes displays every note on the sheet at once. Previous and Next buttons step through them one at a time."
          },
          {
            type: "paragraph",
            text: "Older workbooks may hold notes that were comments in earlier versions of Excel. Review › Notes › Convert to Comments turns them into threaded comments."
          }
        ]
      },
      {
        heading: "Co-author a workbook",
        blocks: [
          {
            type: "paragraph",
            text: "When a workbook is saved in OneDrive or SharePoint and shared with editing permission, several people can work in it at the same time."
          },
          {
            type: "list",
            items: [
              "Each person's selected cell shows a colored outline, and their picture or initials appear at the top of the window.",
              "AutoSave must be on; changes appear for everyone within seconds.",
              "**Sheet View** (on the View tab) lets you sort or filter just for yourself without rearranging the sheet for everyone else. Choose Exit when you are done."
            ]
          }
        ]
      },
      {
        heading: "Restore an earlier version",
        blocks: [
          {
            type: "paragraph",
            text: "File › Info › Version History lists earlier saves. Open one to compare, then restore it or copy the cells you need back into the current version."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Comments and notes travel with the file. Never write anything in them that you would not want the whole team, or someone outside the company, to read, such as remarks about a coworker or private details about a patient."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Comment or note?",
            prompt: "Sort each feature by which tool it belongs to.",
            buckets: [
              { id: "comment", label: "Comment" },
              { id: "note", label: "Note" },
            ],
            items: [
              { id: "a", text: "A threaded conversation with replies", bucket: "comment" },
              { id: "b", text: "A sticky note that explains a cell", bucket: "note" },
              { id: "c", text: "Can be resolved when the question is answered", bucket: "comment" },
              { id: "d", text: "Marked by a red triangle in the corner of the cell", bucket: "note" },
              { id: "e", text: "Use @ to mention a coworker", bucket: "comment" },
            ],
            explanation: "Use a comment to ask or answer a question. Use a note to leave a lasting explanation on a cell.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What allows multiple people to edit an Excel file at the same time?",
            options: [
              "Enabling Track Changes from the Review tab",
              "Saving the file as a CSV and emailing it",
              "Sharing via OneDrive and using co-authoring",
              "Using the Protect Workbook feature"
            ],
            correctIndex: 2,
            explanation: "Co-authoring requires the workbook to be stored in OneDrive or SharePoint, which provides the sync channel that lets several people edit at once and see each other's changes.",
            optionRationales: [
              "Track Changes in Excel is a legacy feature for a different sharing model. It does not enable simultaneous editing.",
              "CSV files hold plain text with no collaboration support, and emailing copies creates the version conflicts co-authoring exists to prevent.",
              "Correct. Cloud storage in OneDrive or SharePoint is what makes co-authoring possible.",
              "Protect Workbook restricts what people can change. It limits editing rather than enabling shared editing."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a budget forecast with old-style notes left by the last person who edited it."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Show all notes on the sheet and read them. Write down which one explains the biggest change in the budget.",
          "Convert the notes to comments.",
          "Reply to the comment that asks a question.",
          "Add a note to the cell with the largest increase that explains it in one sentence, the way a coworker reading it in a year would need.",
          "Add a comment that @mentions a classmate (or yourself) asking them to confirm one number.",
          "Resolve the thread whose question is answered, and delete the comment that is out of date.",
          "If you can, save the workbook to OneDrive, share it with a partner, and both sort the data in Sheet View at the same time. Then open Version History."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Budget Forecast.xlsx",
        url: "/practice/excel/comments-and-coauthoring/Lakeside%20Budget%20Forecast.xlsx"
      }
    ]
  },
  {
    slug: "inspecting-and-protecting-workbooks",
    title: "Inspecting and Protecting Workbooks",
    description: "Learn how to inspect your workbook for hidden information and protect it before sharing by using Document Inspector and Protect Workbook tools.",
    objectives: [
      "Use Document Inspector to find hidden and personal data",
      "Protect a worksheet so formulas cannot be overwritten",
      "Explain the difference between protecting a sheet and protecting a workbook",
      "Understand the limits of Excel's password protection"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/V4twN2euuL4",
    sections: [
      {
        heading: "Protect the formulas, not the people",
        blocks: [
          {
            type: "scenario",
            role: "You built the supply tracker three staff members use daily at Lakeside Medical Associates.",
            text: "Within a fortnight, two formula cells have been overwritten with typed numbers. Nobody did it deliberately — they tabbed into the wrong cell and typed. The tracker now reports figures that are simply wrong, and nothing on screen indicates it.",
            task: "Lock the calculated cells and leave the data entry cells open, so the tool survives daily use."
          },
          {
            type: "paragraph",
            text: "Sheet protection works in two stages, and the order surprises people. Every cell is marked Locked by default, but locking has no effect until the sheet is protected. So you first unlock the cells people should edit, then protect the sheet — which activates the lock on everything you did not unlock."
          },
          {
            type: "worked-example",
            title: "Protecting a shared tracker",
            task: "Let three staff enter quantities and prices while making the formula columns impossible to overwrite by accident.",
            steps: [
              {
                move: "Select the data entry cells, then Format Cells > Protection and uncheck Locked.",
                why: "This is the step that feels backwards. You are unlocking the cells you want editable, because protection will lock everything else. Skipping straight to Protect Sheet locks the entire sheet and nobody can enter anything."
              },
              {
                move: "Give the unlocked cells a distinct fill color.",
                why: "People should be able to see where they may type before they try. A consistent color for input cells prevents most of the confused clicking that protection would otherwise produce."
              },
              {
                move: "Review > Protect Sheet, and leave 'Select unlocked cells' checked.",
                why: "This activates the locks. Leaving selection of unlocked cells enabled means staff can still tab through the sheet normally — protection should stop mistakes without making the tool awkward."
              },
              {
                move: "Set a password only if you will still have it in a year, and record it somewhere durable.",
                why: "Sheet protection is designed to prevent accidents, not to resist attack — the passwords are trivially removable with freely available tools. Its real value is stopping honest mistakes, and a lost password locks you out of your own workbook for no security benefit."
              }
            ],
            result: "A tracker three people use daily where the formulas cannot be overwritten by a stray keystroke.",
            takeaway: "Unlock first, then protect. And treat Excel protection as accident prevention rather than security."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Excel's worksheet and workbook passwords are not real security. They stop accidents and casual curiosity. If a workbook genuinely must be confidential, use File > Info > Protect Workbook > Encrypt with Password, which encrypts the file contents — and rely primarily on where the file is stored and who has access to it."
          }
        ]
      },
      {
        heading: "Inspect before you share",
        blocks: [
          {
            type: "paragraph",
            text: "The Document Inspector finds information that travels with a workbook without being obvious: comments and notes, hidden rows, columns and sheets, document properties with your name, and more."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Save a copy of the workbook. Removing items cannot be undone.",
              "Go to File › Info › Check for Issues › Inspect Document.",
              "Click Inspect.",
              "Click Remove All beside each kind of item you want removed."
            ]
          }
        ]
      },
      {
        heading: "Lock formulas so they cannot be overwritten",
        blocks: [
          {
            type: "paragraph",
            text: "Protecting a sheet stops people from changing locked cells. Every cell is locked by default, but the lock does nothing until the sheet is protected, so you unlock the cells people should type in first."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select the cells where people enter data.",
              "Press Ctrl+1, go to the Protection tab, clear Locked, and click OK.",
              "Go to Review › Protect Sheet.",
              "Choose what people may still do, such as Select unlocked cells, Format columns or Sort.",
              "Type a password if you want one, then click OK."
            ]
          },
          {
            type: "paragraph",
            text: "Now typing works in the unlocked cells and Excel refuses changes everywhere else. Review › Unprotect Sheet turns protection off."
          },
          {
            type: "tip",
            text: "Give unlocked cells a light fill so everyone can see where to type. A protected sheet with no visual cue just feels broken."
          }
        ]
      },
      {
        heading: "Protect the workbook structure",
        blocks: [
          {
            type: "paragraph",
            text: "Review › Protect Workbook protects the structure: nobody can add, delete, rename, move, hide or unhide sheets. It does not stop editing inside the sheets; use Protect Sheet for that."
          }
        ]
      },
      {
        heading: "Know the limits of protection",
        blocks: [
          {
            type: "paragraph",
            text: "Sheet and workbook protection are guardrails against accidents, not security. Their passwords are not strong encryption, and the data is still visible to anyone who opens the file."
          },
          {
            type: "paragraph",
            text: "To stop people from opening a file at all, use File › Info › Protect Workbook › Encrypt with Password. This is real encryption: without the password, the file cannot be opened, and Microsoft cannot recover a forgotten password. Store the password somewhere safe."
          }
        ]
      },
      {
        heading: "Mark as Final",
        blocks: [
          {
            type: "paragraph",
            text: "File › Info › Protect Workbook › Mark as Final makes the workbook read-only and shows a bar telling readers it is finished. Anyone can click Edit Anyway, so it is a signal, not a lock."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Protect a budget before sharing it",
            prompt: "Put the steps in order to protect the formulas but leave the input cells editable.",
            items: [
              { id: "a", text: "Run File > Info > Check for Issues > Inspect Document" },
              { id: "b", text: "Select the input cells and turn off Locked in Format Cells > Protection" },
              { id: "c", text: "Review > Protect Sheet, and allow selecting unlocked cells" },
              { id: "d", text: "Test it: try to type over a formula cell" },
              { id: "e", text: "Save and share the workbook" },
            ],
            explanation: "Every cell is Locked by default, but locking only takes effect when the sheet is protected. Unlock the input cells first.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does Document Inspector help you do?",
            options: [
              "Check formulas for calculation errors",
              "Fix spelling mistakes throughout the workbook",
              "Find and remove hidden or personal data before sharing",
              "Verify that all cells have the correct number format"
            ],
            correctIndex: 2,
            explanation: "Document Inspector scans for hidden worksheets, hidden rows and columns, comments, personal metadata, and other content that would travel with the file unnoticed. Run it before any workbook leaves the practice.",
            optionRationales: [
              "Formula auditing is done with Formulas > Error Checking and the trace tools. Document Inspector looks for hidden content, not calculation errors.",
              "Spelling is handled by Review > Spelling. The Inspector does not read text for correctness.",
              "Correct. It finds hidden and personal information so you can remove it before sharing.",
              "Number formats are not part of the inspection. The Inspector reports hidden content and metadata."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a tracker that three people update every day."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Unlock the cells where people type quantities and dates, and give them a light fill.",
          "Protect the sheet with no password, allowing users to select unlocked cells and format columns.",
          "Try typing over a formula and over an entry cell, and write down what happens each time.",
          "Protect the workbook structure, then try to delete a sheet.",
          "Unprotect both, and use Allow Edit Ranges (Review tab) to name the entry range, then protect the sheet again.",
          "Save a copy named \"Tracker - Outgoing\" and run the Document Inspector on it, removing comments and personal information.",
          "Mark the outgoing copy as final.",
          "In two sentences, explain to a coworker the difference between protecting a sheet and encrypting the file with a password."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Daily Tracker.xlsx",
        url: "/practice/excel/inspecting-and-protecting-workbooks/Lakeside%20Daily%20Tracker.xlsx"
      }
    ]
  }
];
