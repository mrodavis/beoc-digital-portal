import { Lesson } from "@/types/lesson";

export const excelModule1Lessons: Lesson[] = [
  {
    slug: "getting-started-with-excel",
    title: "Getting Started with Excel",
    description: "Learn your way around the Excel interface, including the Ribbon, Backstage view, Quick Access Toolbar, workbook views, and zoom controls.",
    objectives: [
      "Identify the Ribbon, formula bar, Name Box, and status bar and say what each does",
      "Describe a cell address and how rows and columns are labeled",
      "Read the status bar's automatic sum, average, and count",
      "Move around a large worksheet efficiently with keyboard navigation"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/WNlfhAr8zRg",
    sections: [
      {
        heading: "A spreadsheet is a grid of addresses",
        blocks: [
          {
            type: "scenario",
            role: "You are taking over supply tracking at Lakeside Medical Associates.",
            text: "Your predecessor left a workbook with four sheets and about 900 rows. Your supervisor asks a simple question: what did we spend on medical supplies last quarter? You can see all the numbers. You just have no way to make the file answer the question.",
            task: "Learn how a worksheet is addressed and navigated, because every Excel skill after this depends on referring to cells precisely."
          },
          {
            type: "paragraph",
            text: "Excel's power rests on one idea: every cell has an address. Columns are lettered, rows are numbered, and their intersection names the cell — C7 is column C, row 7. Because each cell has a stable address, a formula can refer to it, and when the value at that address changes, everything referring to it recalculates. That is the whole basis of a spreadsheet."
          },
          {
            type: "paragraph",
            text: "The formula bar is the other thing to understand early. A cell shows you a result; the formula bar shows you what is actually in it. A cell displaying 1,240 might contain the number 1240 or the formula =SUM(C2:C15). Those are very different things, and only the formula bar tells you which. When a spreadsheet behaves unexpectedly, clicking a cell and reading the formula bar is nearly always the first diagnostic step."
          },
          {
            type: "key-terms",
            terms: [
              {
                term: "Cell reference",
                definition: "A cell's address, formed from its column letter and row number — C7. Formulas use references rather than values so they update when the data changes."
              },
              {
                term: "Range",
                definition: "A block of cells written with a colon. C2:C15 means every cell from C2 through C15."
              },
              {
                term: "Formula bar",
                definition: "The bar above the grid showing the actual contents of the selected cell, as opposed to its displayed result."
              },
              {
                term: "Name Box",
                definition: "The box left of the formula bar showing the selected cell's address. Type an address into it to jump straight there."
              },
              {
                term: "Worksheet vs workbook",
                definition: "A workbook is the file. A worksheet is one tab inside it. One workbook can hold many worksheets."
              }
            ]
          },
          {
            type: "table",
            caption: "Navigation worth learning on day one",
            columns: [
              "Keys",
              "Does",
              "Why it matters"
            ],
            rows: [
              [
                "Ctrl + Arrow",
                "Jumps to the edge of the current block of data",
                "Reaches the end of 900 rows instantly"
              ],
              [
                "Ctrl + Home",
                "Returns to A1",
                "Gets you back from anywhere"
              ],
              [
                "Ctrl + End",
                "Jumps to the last used cell",
                "Shows the true extent of a sheet, including stray data"
              ],
              [
                "Ctrl + Shift + Arrow",
                "Selects to the edge of the block",
                "Selects a whole column of data without dragging"
              ],
              [
                "F2",
                "Edits the active cell in place",
                "Faster than double-clicking, and shows the formula"
              ]
            ]
          },
          {
            type: "tip",
            text: "Select several numbers and look at the bottom-right of the status bar: Excel is already showing their sum, average, and count. For a quick total you never need a formula at all. Right-click the status bar to choose which statistics appear there."
          }
        ]
      },
      {
        heading: "Workbooks, worksheets and cells",
        blocks: [
          {
            type: "paragraph",
            text: "An Excel file is a **workbook**. Each workbook holds one or more **worksheets**, shown as tabs along the bottom of the window. A worksheet is a grid: columns are labeled with letters across the top (A, B, C and on to XFD) and rows with numbers down the side (1 to more than a million)."
          },
          {
            type: "paragraph",
            text: "The box where a column and row meet is a **cell**, named by its column letter and row number. C7 is the cell in column C, row 7. A group of cells is a **range**, written with a colon between the top-left and bottom-right cells: A1:C7 is the block from A1 to C7."
          }
        ]
      },
      {
        heading: "A tour of the Excel window",
        blocks: [
          {
            type: "table",
            columns: [
              "Part",
              "Where it sits",
              "What it does"
            ],
            rows: [
              [
                "Ribbon",
                "Top of the window",
                "Tabs of commands: Home for formatting, Insert for charts and tables, Formulas, Data for sorting and filtering, Page Layout for printing"
              ],
              [
                "Name Box",
                "Left end of the bar above the grid",
                "Shows the address of the selected cell. Type an address, such as G25, and press Enter to jump there."
              ],
              [
                "Formula bar",
                "Right of the Name Box",
                "Shows what is really in the selected cell, including any formula behind a result"
              ],
              [
                "Column and row headings",
                "Along the top and left of the grid",
                "Click one to select the whole column or row"
              ],
              [
                "Sheet tabs",
                "Bottom-left",
                "Click to switch worksheets. The plus sign adds a new sheet."
              ],
              [
                "Status bar",
                "Bottom edge",
                "Shows the Sum, Average and Count of selected numbers, plus view buttons and zoom"
              ]
            ]
          }
        ]
      },
      {
        heading: "Move around a large sheet",
        blocks: [
          {
            type: "table",
            columns: [
              "Keys",
              "Go to"
            ],
            rows: [
              [
                "Arrow keys",
                "The next cell in that direction"
              ],
              [
                "Ctrl+arrow key",
                "The last filled cell in that direction, the edge of the data"
              ],
              [
                "Ctrl+Home",
                "Cell A1"
              ],
              [
                "Ctrl+End",
                "The last cell that has ever held data"
              ],
              [
                "Page Up or Page Down",
                "One screen up or down"
              ],
              [
                "Ctrl+Page Up or Ctrl+Page Down",
                "The previous or next worksheet"
              ],
              [
                "Ctrl+G, or F5",
                "The Go To box, where you type any address"
              ]
            ]
          }
        ]
      },
      {
        heading: "Get quick answers from the status bar",
        blocks: [
          {
            type: "paragraph",
            text: "Select a range of numbers and look at the status bar. Excel shows their Average, Count and Sum without any formula. Right-click the status bar to add Minimum, Maximum or Numerical Count. It is the fastest way to answer \"what's the total of these?\" before you build anything permanent."
          }
        ]
      },
      {
        heading: "Backstage view, the Quick Access Toolbar and Search",
        blocks: [
          {
            type: "paragraph",
            text: "These work the same way as in Word:"
          },
          {
            type: "list",
            items: [
              "**File** opens Backstage view for saving, printing, sharing, exporting and Options.",
              "**The Quick Access Toolbar** holds the commands you choose. Turn it on from the arrow at the bottom-right of the Ribbon, and add any command by right-clicking it.",
              "**The Search box** at the top of the window (Alt+Q) finds commands by name. Type \"freeze\" or \"chart\" and pick the action."
            ]
          }
        ]
      },
      {
        heading: "Views and zoom",
        blocks: [
          {
            type: "paragraph",
            text: "The three buttons near the right end of the status bar switch views. They are also on the View tab."
          },
          {
            type: "table",
            columns: [
              "View",
              "Shows",
              "Use it when"
            ],
            rows: [
              [
                "Normal",
                "The grid with no page edges",
                "Everyday work"
              ],
              [
                "Page Layout",
                "Each printed page, with margins, headers and footers",
                "Checking how the sheet will print and editing headers"
              ],
              [
                "Page Break Preview",
                "Blue lines where pages break, which you can drag",
                "Controlling what prints on each page"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Change the zoom with the slider, by holding Ctrl and rolling the mouse wheel, or with View › Zoom. Zoom to Selection fills the window with the cells you selected."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Move around a big sheet",
            prompt: "Match each shortcut to where it takes you.",
            items: [
              { id: "a", text: "Ctrl+Home", match: "Cell A1" },
              { id: "b", text: "Ctrl+End", match: "The last cell that has ever held data" },
              { id: "c", text: "Ctrl+arrow key", match: "The last filled cell in that direction" },
              { id: "d", text: "Ctrl+Page Down", match: "The next worksheet" },
              { id: "e", text: "Ctrl+G or F5", match: "The Go To box, where you type an address" },
            ],
            explanation: "On a sheet with hundreds of rows, Ctrl+arrow keys get you to the edge of the data in one keystroke.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Where are most Excel commands found?",
            options: [
              "The status bar at the bottom of the screen",
              "The formula bar above the worksheet",
              "The Ribbon at the top of the screen",
              "The Quick Access Toolbar"
            ],
            correctIndex: 2,
            explanation: "The Ribbon holds Excel's commands, grouped into tabs by task — Home for formatting, Formulas for functions, Data for sorting and filtering. The formula bar and status bar display information about your data rather than housing commands.",
            optionRationales: [
              "The status bar reports information — the sum of your selection, the zoom level, the current mode. It displays rather than commands.",
              "The formula bar shows and edits the contents of the active cell. It is essential, but it is not where commands live.",
              "Correct. The Ribbon organizes Excel's commands into task-based tabs.",
              "The Quick Access Toolbar holds a few shortcuts you choose. It is a convenience layer over the Ribbon, not the source of commands."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook. It holds a year of supply orders for the office."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Use the Name Box to jump to cell F150. Write down what is in it, and what the formula bar shows.",
          "Use Ctrl and the arrow keys to find the last row of data without scrolling. Write down its row number.",
          "Press Ctrl+Home, then Ctrl+End, and write down where each one took you.",
          "Select every order total in column F and read the Sum, Average and Count on the status bar. Add Maximum to the status bar and write down the largest order.",
          "Switch to the Notes sheet with the keyboard, then back to Orders.",
          "Look at the sheet in Page Break Preview and count how many pages it would print on. Return to Normal view.",
          "Select A1:F20 and use Zoom to Selection, then set the zoom back to 100%.",
          "Use the Search box to find the command that inserts a new worksheet, and add one."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Supply Orders 2026.xlsx",
        url: "/practice/excel/getting-started-with-excel/Lakeside%20Supply%20Orders%202026.xlsx"
      }
    ]
  },
  {
    slug: "understanding-onedrive-for-excel",
    title: "Understanding OneDrive for Excel",
    description: "Learn how to sign in to Excel, connect to your Microsoft account, and use OneDrive to save and access workbooks from anywhere.",
    objectives: [
      "Save a workbook to OneDrive and open it from another device",
      "Explain what AutoSave requires and why it may be greyed out",
      "Use version history to recover an earlier state of a workbook",
      "Judge what data may and may not go into a personal cloud account"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/cp7HPjt_oJo",
    sections: [
      {
        heading: "Version history is the feature worth the move",
        blocks: [
          {
            type: "scenario",
            role: "You maintain the supply budget at Lakeside Medical Associates.",
            text: "You sort a 900-row sheet, but you select only one column instead of the whole range. Every name is now attached to the wrong number and you cannot tell which row was which. You saved ten minutes ago. Ctrl+Z has already been exhausted.",
            task: "Understand what cloud storage gives you beyond access from anywhere — specifically, the ability to go back."
          },
          {
            type: "paragraph",
            text: "Saving to OneDrive puts the workbook on Microsoft's servers so it follows you between devices. That much matches Word. What matters more in Excel is version history: OneDrive keeps previous versions, and File > Info > Version History lets you open or restore any of them."
          },
          {
            type: "paragraph",
            text: "Excel damage is often silent. A mis-sorted column, a formula overwritten with a typed number, a deleted row — none of these announce themselves, and you may not notice for days, long past what undo can reach. Version history is the only realistic recovery, and it exists only for cloud-stored files."
          },
          {
            type: "callout",
            variant: "warning",
            text: "AutoSave changes a habit you may rely on. With AutoSave on, every change is written immediately — there is no 'close without saving' to abandon an experiment. Before trying something drastic on a live workbook, use File > Save a Copy first and experiment on the copy."
          },
          {
            type: "callout",
            variant: "warning",
            text: "A spreadsheet holding patient names, dates of birth, or visit details is protected health information. It belongs only in systems your employer has assessed and covered by a business associate agreement — never in a personal OneDrive account. If you are unsure whether a workbook qualifies, ask before you save it."
          }
        ]
      },
      {
        heading: "Sign in and check the account",
        blocks: [
          {
            type: "paragraph",
            text: "OneDrive features work only when Excel is signed in. Look at the top-right corner of the window for your name or picture. Go to File › Account to see which account is in use. A personal Microsoft account saves to OneDrive - Personal; a work or school account saves to your organization's OneDrive or SharePoint."
          }
        ]
      },
      {
        heading: "Save a workbook to OneDrive",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Press Ctrl+S on a new workbook, or go to File › Save As.",
              "Type a name.",
              "Choose OneDrive from the location list and pick a folder.",
              "Click Save."
            ]
          },
          {
            type: "paragraph",
            text: "Once the workbook is in OneDrive, the AutoSave switch at the top-left turns on and saves every change within seconds."
          }
        ]
      },
      {
        heading: "Open a workbook from anywhere",
        blocks: [
          {
            type: "list",
            items: [
              "In Excel on any computer, go to File › Open › OneDrive.",
              "In a browser, sign in at onedrive.com or office.com and click the file to open it in Excel for the web.",
              "On a phone, use the Excel app or the OneDrive app."
            ]
          }
        ]
      },
      {
        heading: "Why AutoSave is sometimes gray",
        blocks: [
          {
            type: "paragraph",
            text: "AutoSave needs all of the following:"
          },
          {
            type: "list",
            items: [
              "The file stored in OneDrive or SharePoint.",
              "Excel signed in with the account that owns that storage.",
              "A modern format such as .xlsx or .xlsm. A .csv or older .xls file cannot use AutoSave."
            ]
          },
          {
            type: "paragraph",
            text: "If any of these is missing, the switch is gray and you are back to saving by hand."
          }
        ]
      },
      {
        heading: "Recover an earlier version",
        blocks: [
          {
            type: "paragraph",
            text: "OneDrive keeps earlier versions of the workbook as you work. Click the file name in the title bar and choose Version History, or go to File › Info › Version History. Open an earlier version to look at it; if it is the one you need, restore it, or copy the cells you need back into the current version."
          },
          {
            type: "paragraph",
            text: "This is the rescue for the mistakes Ctrl+Z cannot reach, such as a bad sort you only noticed after closing the file."
          },
          {
            type: "callout",
            variant: "warning",
            text: "A personal OneDrive is for your own files. Workbooks with patient information, insurance details, employee pay rates or vendor pricing belong in the account your employer provides, where access is controlled and records are kept."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Is AutoSave available?",
            prompt: "Sort each workbook by whether AutoSave can be turned on.",
            buckets: [
              { id: "on", label: "AutoSave can be on" },
              { id: "off", label: "AutoSave stays gray" },
            ],
            items: [
              { id: "a", text: "A workbook saved in your OneDrive", bucket: "on" },
              { id: "b", text: "A workbook saved only on the C: drive", bucket: "off" },
              { id: "c", text: "A workbook on the team's SharePoint site", bucket: "on" },
              { id: "d", text: "A workbook opened as an email attachment without saving it", bucket: "off" },
            ],
            explanation: "AutoSave and version history only work for files saved in OneDrive or SharePoint while you are signed in.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What allows you to access your Excel files from any device?",
            options: [
              "Enabling AutoRecover in Excel Options",
              "Saving your workbook to OneDrive",
              "Keeping Excel open in the background",
              "Using the Quick Access Toolbar"
            ],
            correctIndex: 1,
            explanation: "Saving to OneDrive stores the workbook on Microsoft's servers and syncs it to any device you sign in on. It is also the prerequisite for AutoSave, co-authoring, and version history.",
            optionRationales: [
              "AutoRecover keeps temporary local copies to survive a crash. It protects against Excel closing unexpectedly, not against being at a different machine.",
              "Correct. The workbook lives in the cloud and syncs to any device you sign in on, which also enables version history and co-authoring.",
              "Leaving Excel running has no effect on where the file is stored or who can reach it.",
              "The Quick Access Toolbar holds command shortcuts. It has nothing to do with file storage or access."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "list",
        ordered: true,
        items: [
          "Check which account Excel is signed in with, and write it down.",
          "Create a new workbook with a short list: five office supplies in column A and a quantity for each in column B.",
          "Save it to OneDrive as \"Lakeside Supply Count\" and confirm AutoSave is on.",
          "Sort the list by quantity, smallest to largest, selecting only column B by mistake so the items and quantities get mixed up. Close the workbook.",
          "Reopen it and use Version History to find the version from before the bad sort. Restore it.",
          "Open the workbook in a browser at onedrive.com and change one quantity. Reopen it in desktop Excel and confirm the change.",
          "In two sentences, explain why AutoSave would not work if you saved this list as a CSV file."
        ]
      }
    ]
  },
  {
    slug: "creating-and-opening-workbooks",
    title: "Creating and Opening Workbooks",
    description: "Learn how to create new workbooks, open existing files, use templates, pin recent files, and understand Compatibility Mode in Excel.",
    objectives: [
      "Create workbooks from blank files and from templates",
      "Open, pin, and manage recent workbooks",
      "Recognize the risks of opening workbooks from outside the practice",
      "Explain what CSV files lose compared with .xlsx"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/ykvwAtxWGf8",
    sections: [
      {
        heading: "Where a workbook comes from is a security question",
        blocks: [
          {
            type: "scenario",
            role: "You process vendor invoices at Lakeside Medical Associates.",
            text: "A supplier emails a price list as an .xlsm file. Excel opens it in Protected View with a yellow bar offering to enable content. Clicking that button on a file from outside the practice is one of the most common ways an organization gets compromised.",
            task: "Know what Protected View is protecting you from, and what the different file types mean."
          },
          {
            type: "paragraph",
            text: "Protected View opens files from email, the internet, or unsafe locations in a read-only sandbox where macros and external links cannot run. The yellow bar asking you to enable editing or enable content is a genuine decision point, not a formality. Enable editing on a file you were expecting from a known sender; be far more cautious about enabling content, which permits macros to execute."
          },
          {
            type: "table",
            caption: "Excel file types",
            columns: [
              "Extension",
              "What it is",
              "Note"
            ],
            rows: [
              [
                ".xlsx",
                "The standard workbook format",
                "Cannot contain macros, which makes it the safer default"
              ],
              [
                ".xlsm",
                "A macro-enabled workbook",
                "Can run code. Only enable content from a source you trust"
              ],
              [
                ".csv",
                "Plain comma-separated text",
                "Holds one sheet of values only — no formulas, formatting, or multiple tabs"
              ],
              [
                ".xltx",
                "A template",
                "Opening one creates a new workbook and leaves the template intact"
              ],
              [
                ".xls",
                "The pre-2007 format",
                "Limited to 65,536 rows; convert unless you must return it"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "Saving an .xlsx as .csv discards everything except the values on the current sheet — formulas become their results, formatting disappears, and other sheets are simply not saved. Excel warns you, and the warning is worth reading. CSV is an exchange format for moving data between systems, not a format to keep your work in."
          }
        ]
      },
      {
        heading: "Start a new workbook",
        blocks: [
          {
            type: "paragraph",
            text: "On the Home screen, click Blank workbook. If Excel is already open, press Ctrl+N or go to File › New › Blank workbook."
          }
        ]
      },
      {
        heading: "Start from a template",
        blocks: [
          {
            type: "paragraph",
            text: "Templates give you a finished layout with formulas, formatting and sample data: budgets, invoices, schedules, trackers and more."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Go to File › New.",
              "Browse the featured templates, or search for a word such as budget, invoice or schedule.",
              "Click a template to preview it, then click Create.",
              "Replace the sample data with your own. Check which cells hold formulas before you type over anything."
            ]
          }
        ]
      },
      {
        heading: "Open a workbook",
        blocks: [
          {
            type: "paragraph",
            text: "Press Ctrl+O or go to File › Open. Choose a file from the Recent list, or pick a location: OneDrive, This PC, or Browse for the full file window. You can also double-click a workbook in File Explorer."
          },
          {
            type: "paragraph",
            text: "To keep a workbook you use daily at the top of the list, point at it under Recent and click its pin icon. It moves to the Pinned section."
          }
        ]
      },
      {
        heading: "Compatibility Mode",
        blocks: [
          {
            type: "paragraph",
            text: "Workbooks made in Excel 2003 or earlier use the .xls format. Excel opens them in Compatibility Mode, shown in the title bar. In Compatibility Mode a sheet is limited to 65,536 rows and 256 columns, and newer features are unavailable."
          },
          {
            type: "paragraph",
            text: "To convert:"
          },
          {
            type: "list",
            items: [
              "**File › Info › Convert** replaces the old file with a modern .xlsx version.",
              "**File › Save As**, choosing Excel Workbook (*.xlsx), keeps the old file and makes a new converted copy."
            ]
          }
        ]
      },
      {
        heading: "Protected View and files from outside",
        blocks: [
          {
            type: "paragraph",
            text: "Files that come from the internet or from email attachments open in Protected View: read only, with a bar across the top. Click Enable Editing only when you trust where the file came from."
          },
          {
            type: "paragraph",
            text: "A macro-enabled workbook (.xlsm) can also show a security warning offering to enable content. Macros are small programs, and a macro in a file from an unknown sender can damage your computer or steal information. Do not enable content in a file you were not expecting; check with the sender, or your IT team, first."
          }
        ]
      },
      {
        heading: "What a CSV file keeps and loses",
        blocks: [
          {
            type: "paragraph",
            text: "CSV (comma-separated values) is a plain-text format that almost every program can read, which is why systems export and import it. A CSV stores one sheet of values and nothing else:"
          },
          {
            type: "table",
            columns: [
              "Kept",
              "Lost"
            ],
            rows: [
              [
                "The values in each cell",
                "Formatting, colors, column widths"
              ],
              [
                "One worksheet",
                "Every other sheet"
              ],
              [
                "",
                "Formulas (only their results are saved)"
              ],
              [
                "",
                "Charts, comments and pictures"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "When Excel opens a CSV, it guesses each column's type. Numbers with leading zeros, such as part numbers like 00417, lose the zeros, and long numbers may turn into scientific notation. To keep them, bring the file in with Data › From Text/CSV instead: choose Transform Data, set those columns' data type to Text (choose Replace current when Excel asks), then click Close & Load."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Know the file type",
            prompt: "Match each file extension to what it is.",
            items: [
              { id: "a", text: ".xlsx", match: "The standard workbook; cannot contain macros" },
              { id: "b", text: ".xlsm", match: "A macro-enabled workbook; enable content only from trusted sources" },
              { id: "c", text: ".csv", match: "Plain text with one sheet of values only" },
              { id: "d", text: ".xltx", match: "A template that opens as a new workbook" },
              { id: "e", text: ".xls", match: "The pre-2007 format" },
            ],
            explanation: "Saving as .csv keeps only the values on one sheet. Formulas, formatting, other sheets and charts are lost.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is a template in Excel?",
            options: [
              "A locked workbook that cannot be edited",
              "A saved chart format you can reuse",
              "A pre-formatted workbook you can use as a starting point",
              "A file that contains only formulas"
            ],
            correctIndex: 2,
            explanation: "A template is a pre-built starting point holding layout, formatting, and often formulas. Opening one creates a new workbook from it, leaving the template itself unchanged so it can be reused.",
            optionRationales: [
              "Templates are fully editable. You are thinking of workbook protection, which is a separate feature under the Review tab.",
              "Chart formatting can be saved as a chart template, but an Excel template is a whole workbook rather than a chart style.",
              "Correct. A template is a pre-formatted workbook used as a starting point, and opening it produces a new copy.",
              "A template can contain formulas, data, formatting, and charts. There is no restriction to formulas alone."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download both practice files: an old workbook and a CSV export."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the old workbook and confirm Compatibility Mode appears in the title bar.",
          "Save a converted copy as an Excel Workbook named \"Lakeside Price List 2027\", keeping the original file.",
          "Pin the converted workbook to the Recent list.",
          "Open the CSV file by double-clicking it. Find what happened to the part numbers in column A, and write down one example.",
          "Close the CSV without saving. Start a new blank workbook and bring the same CSV in with Data › From Text/CSV. Choose Transform Data, set the part number column's data type to Text, choose Replace current when asked, and click Close & Load. Check that the leading zeros stayed.",
          "Create a new workbook from a budget or expense template, and replace three pieces of sample data with your own."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Price List (old).xls",
        url: "/practice/excel/creating-and-opening-workbooks/Lakeside%20Price%20List%20(old).xls"
      },
      {
        name: "Lakeside Supplies Export.csv",
        url: "/practice/excel/creating-and-opening-workbooks/Lakeside%20Supplies%20Export.csv"
      }
    ]
  },
  {
    slug: "saving-exporting-and-sharing",
    title: "Saving, Exporting & Sharing Workbooks",
    description: "Learn how to save workbooks, use AutoRecover, export to PDF, change file types, and share files using OneDrive.",
    objectives: [
      "Choose a save format that matches how the workbook will be used",
      "Export a worksheet to PDF with sensible page setup",
      "Share a workbook by link with appropriate permissions",
      "Explain what a recipient can still see in a shared workbook"
    ],
    duration: "14 min",
    videoUrl: "https://www.youtube.com/embed/E7yTzMSHErs",
    sections: [
      {
        heading: "Sending a workbook sends more than you can see",
        blocks: [
          {
            type: "scenario",
            role: "You report supply spending to the practice manager at Lakeside Medical Associates.",
            text: "You email the quarterly summary as an .xlsx. It also contains a hidden sheet with staff salary assumptions, a filtered-out set of rows, and the vendor's confidential pricing. All of it travels with the file, and the recipient can unhide it in two clicks.",
            task: "Understand what actually leaves with a workbook, and choose a format that shares only what you intend."
          },
          {
            type: "paragraph",
            text: "A workbook carries everything: hidden sheets, hidden rows and columns, filtered-out data, comments, defined names, cell formulas revealing your method, and file metadata naming the author. Hiding is a display setting, not a security control — hidden data is fully present in the file."
          },
          {
            type: "paragraph",
            text: "This is the practical case for exporting to PDF. A PDF contains only what was visible when you exported it, and cannot be unhidden or reverse-engineered. Send the PDF when the recipient needs the numbers; send the workbook only when they genuinely need to work with the data."
          },
          {
            type: "worked-example",
            title: "Sending a quarterly summary safely",
            task: "Share the supply spending summary with the practice manager without exposing hidden sheets, source pricing, or underlying formulas.",
            steps: [
              {
                move: "Run File > Info > Check for Issues > Inspect Document.",
                why: "The Document Inspector reports hidden worksheets, hidden rows and columns, comments, and personal metadata. It surfaces things you have genuinely forgotten about — which is exactly the category of information that causes problems."
              },
              {
                move: "Decide what the recipient actually needs: numbers, or data to work with.",
                why: "This determines the format, and it is a decision most people skip. A manager reading a summary needs a PDF. An analyst continuing the work needs the workbook. Sending the workbook by default is how source pricing reaches people who should not have it."
              },
              {
                move: "For numbers only, set the print area and export with File > Export > Create PDF/XPS.",
                why: "Setting the print area first is what keeps the PDF to the summary rather than 900 rows of source data. The PDF then contains only what was visible — nothing hidden travels with it."
              },
              {
                move: "If you must send the workbook, save a copy and delete what should not travel.",
                why: "Delete the hidden sheets in the copy rather than re-hiding them. Hiding is reversible by the recipient; deletion is not. Never edit the original for this — work on the copy so your own source data stays intact."
              }
            ],
            result: "The manager receives exactly the summary, with no hidden sheets, no vendor pricing, and no formulas exposing the method.",
            takeaway: "Inspect first, then match the format to the actual need. Hidden is not the same as removed."
          }
        ]
      },
      {
        heading: "Save and Save As",
        blocks: [
          {
            type: "paragraph",
            text: "Ctrl+S saves changes to the workbook that is open. F12, or File › Save As, saves a new file with a new name, location or format, leaving the original as it was. When a file is in OneDrive with AutoSave on, the menu shows Save a Copy instead of Save As."
          }
        ]
      },
      {
        heading: "Choose a file format",
        blocks: [
          {
            type: "table",
            columns: [
              "Format",
              "Extension",
              "Use it for"
            ],
            rows: [
              [
                "Excel Workbook",
                ".xlsx",
                "Everyday work. The default."
              ],
              [
                "Excel Macro-Enabled Workbook",
                ".xlsm",
                "Workbooks that contain macros"
              ],
              [
                "Excel Template",
                ".xltx",
                "A starting point others will reuse"
              ],
              [
                "CSV UTF-8",
                ".csv",
                "Sending data to another system. Values only, one sheet."
              ],
              [
                "PDF",
                ".pdf",
                "A finished report that should look the same everywhere and not be edited"
              ],
              [
                "Excel 97-2003 Workbook",
                ".xls",
                "Very old software only"
              ]
            ]
          }
        ]
      },
      {
        heading: "AutoRecover and unsaved workbooks",
        blocks: [
          {
            type: "paragraph",
            text: "File › Options › Save sets how often AutoRecover saves a backup of workbooks that are not in OneDrive; 10 minutes is the default. After a crash, Excel offers recovered files in the Document Recovery pane when it restarts."
          },
          {
            type: "paragraph",
            text: "To find a workbook you closed without saving, go to File › Info › Manage Workbook › Recover Unsaved Workbooks."
          }
        ]
      },
      {
        heading: "Export a PDF that prints the right part",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Set what should print first. Select the range and choose Page Layout › Print Area › Set Print Area if only part of a sheet belongs in the report.",
              "Go to File › Export › Create PDF/XPS Document › Create PDF/XPS.",
              "Click Options to choose the active sheet, the entire workbook, or a selection.",
              "Choose a name and location, then click Publish."
            ]
          },
          {
            type: "paragraph",
            text: "Check the PDF before you send it. A wide sheet may split across pages; the Page Layout and Printing lesson shows how to fit it."
          }
        ]
      },
      {
        heading: "Check for hidden information before sharing",
        blocks: [
          {
            type: "paragraph",
            text: "A workbook can carry more than you see: hidden rows, columns and sheets, comments, filtered-out data, and your name in the file properties. Anyone who receives the file can reveal all of it."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Save a copy of the workbook first.",
              "Go to File › Info › Check for Issues › Inspect Document.",
              "Click Inspect. The Document Inspector reports what it found.",
              "Click Remove All beside each kind of item you want gone, then close the inspector."
            ]
          },
          {
            type: "paragraph",
            text: "Removing hidden rows and sheets cannot be undone, which is why you inspect a copy. If the reader only needs the numbers, sending a PDF avoids the problem entirely."
          }
        ]
      },
      {
        heading: "Share a workbook",
        blocks: [
          {
            type: "paragraph",
            text: "Save the workbook to OneDrive or SharePoint, click Share at the top-right, enter names or email addresses, choose Can edit or Can view, and send. Copy link gives you a link to paste into a chat instead. People with Can edit can work in the workbook at the same time as you."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Save it the right way",
            prompt: "Match each situation to the format you would choose.",
            items: [
              { id: "a", text: "Everyday work you will keep editing", match: ".xlsx" },
              { id: "b", text: "Sending data to another system's import", match: ".csv (CSV UTF-8)" },
              { id: "c", text: "A finished report that should look the same everywhere", match: ".pdf" },
              { id: "d", text: "A starting point others will reuse", match: ".xltx" },
              { id: "e", text: "A workbook that contains macros", match: ".xlsm" },
            ],
            explanation: "Before sharing a workbook, check it for hidden sheets, comments and personal information. A PDF shows only what you choose to print.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What format should you use to share a workbook that others cannot edit?",
            options: [
              "CSV (.csv)",
              "Excel Macro-Enabled Workbook (.xlsm)",
              "PDF (.pdf)",
              "Excel 97-2003 Workbook (.xls)"
            ],
            correctIndex: 2,
            explanation: "PDF captures only what is visible and cannot be casually edited, which makes it right for distributing figures. It also leaves behind hidden sheets, filtered rows, and formulas that an .xlsx would carry along.",
            optionRationales: [
              "CSV is plain text and fully editable. It also discards formatting, formulas, and every sheet but the active one.",
              "A macro-enabled workbook is more editable, not less, and macro files raise security concerns for recipients.",
              "Correct. A PDF preserves the visible layout, is not casually editable, and does not carry hidden sheets or formulas.",
              "The legacy .xls format is fully editable and imposes old row limits. It addresses compatibility, not editing control."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a quarterly summary that is about to go to someone outside the practice."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Before you change anything, use Save As to make a copy named \"Q4 Summary - Outgoing\".",
          "Unhide everything you can find in the copy: hidden columns, hidden rows and hidden sheets. Write down what each one holds.",
          "Run the Document Inspector on the copy and remove hidden rows and columns, hidden worksheets, comments and document properties.",
          "Set the print area of the Summary sheet so the internal notes below the table are left out.",
          "Export the Summary sheet as a PDF named \"Q4 Summary\".",
          "Save the Summary sheet's data as a CSV UTF-8 file, then open the CSV and note two things that were lost.",
          "Set AutoRecover to every 5 minutes.",
          "If you have OneDrive, share the original workbook with a classmate as view only."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Q4 Summary.xlsx",
        url: "/practice/excel/saving-exporting-and-sharing/Lakeside%20Q4%20Summary.xlsx"
      }
    ]
  }
];
