import { Lesson } from "@/types/lesson";

export const excelModule2Lessons: Lesson[] = [
  {
    slug: "cell-basics",
    title: "Cell Basics",
    description: "Learn how to insert and delete cells and cell content, drag and drop cells, use the fill handle, and use cut, copy, and paste.",
    objectives: [
      "Enter, edit, and clear cell content, and distinguish clearing from deleting",
      "Use the fill handle to copy values and extend patterns",
      "Use Paste Special to paste values, formats, or formulas selectively",
      "Explain why Excel treats some entries as text and others as numbers"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/ET1pe16w57M",
    sections: [
      {
        heading: "Excel is always deciding what you typed",
        blocks: [
          {
            type: "scenario",
            role: "You are entering supply orders at Lakeside Medical Associates.",
            text: "You type a catalog number as 03-4521 and Excel displays a date. You type another as 1/2 and get January 2nd. Your totals column will not sum, because half its values are text that merely looks numeric.",
            task: "Understand how Excel interprets what you type, so your data behaves as data."
          },
          {
            type: "paragraph",
            text: "Every entry is classified the moment you press Enter: number, date, or text. That classification governs everything afterwards — whether it sums, how it sorts, whether a formula can use it. Numbers align right by default and text aligns left, which gives you a free visual check: a column of right-aligned figures with one left-aligned entry has one text value hiding in it."
          },
          {
            type: "paragraph",
            text: "To force text, format the cells as Text before typing, or begin the entry with an apostrophe: '03-4521. The apostrophe is not stored — it tells Excel to keep what follows verbatim. This is the standard fix for catalog numbers, account codes, and any identifier with leading zeros."
          },
          {
            type: "table",
            caption: "The fill handle's behaviors",
            columns: [
              "You enter and drag",
              "Excel produces",
              "Why"
            ],
            rows: [
              [
                "One cell containing 5",
                "5, 5, 5, 5",
                "A single value is copied"
              ],
              [
                "Two cells containing 5 and 10",
                "15, 20, 25",
                "Two cells establish a pattern — a step of 5"
              ],
              [
                "A cell containing Monday",
                "Tuesday, Wednesday…",
                "Excel knows built-in lists for days and months"
              ],
              [
                "A cell containing =A1+B1",
                "=A2+B2, =A3+B3",
                "Relative references shift as the formula moves down"
              ],
              [
                "Ctrl held while dragging",
                "One number: 5, 6, 7. Monday: Monday, Monday…",
                "Ctrl switches between copying and filling a series, the opposite of what a plain drag would do"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "Delete clears a cell's contents but leaves the cell in place. Right-click > Delete removes the cell itself and shifts its neighbors, which will break formulas that referred to the shifted cells. When you mean to empty cells, press Delete; when you mean to remove rows, select the whole row."
          }
        ]
      },
      {
        heading: "Select cells and ranges",
        blocks: [
          {
            type: "list",
            items: [
              "Click a cell to select it. It gets a green border and becomes the active cell.",
              "Drag across cells, or click the first and Shift+click the last, to select a range.",
              "Hold Ctrl and click or drag to add separate cells or ranges to the selection.",
              "Click a column letter or row number to select the whole column or row.",
              "Press Ctrl+A to select the whole block of data around the active cell; press it again for the entire sheet."
            ]
          }
        ]
      },
      {
        heading: "Enter and edit content",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select a cell and type. What you type appears in the cell and in the formula bar.",
              "Press Enter to finish and move down, or Tab to finish and move right. Esc cancels."
            ]
          },
          {
            type: "paragraph",
            text: "To change part of an entry rather than retype it, double-click the cell or press F2, then edit inside the cell. Or click in the formula bar and edit there."
          },
          {
            type: "paragraph",
            text: "Excel decides as you type whether an entry is a number, a date or text. By default numbers and dates line up on the right of the cell and text on the left, which is a quick way to spot a number that Excel has stored as text."
          },
          {
            type: "tip",
            text: "To keep an entry exactly as typed, such as the part number 03-4521 that Excel would turn into a date, type an apostrophe first: '03-4521. The apostrophe does not show in the cell."
          }
        ]
      },
      {
        heading: "Clear versus delete",
        blocks: [
          {
            type: "paragraph",
            text: "Pressing Delete clears the contents of the selected cells but leaves the cells and their formatting in place. Home › Clear offers more: Clear All, Clear Formats, Clear Contents, Clear Comments and Notes, and Clear Hyperlinks."
          },
          {
            type: "paragraph",
            text: "Deleting cells is different: it removes the cells themselves and shifts the cells around them to fill the gap. Right-click and choose Delete, then pick Shift cells left, Shift cells up, Entire row or Entire column. Insert works the same way in reverse."
          }
        ]
      },
      {
        heading: "Cut, copy and paste",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the cells and press Ctrl+C to copy or Ctrl+X to cut. A moving dashed border marks them.",
              "Click the top-left cell of where they should go.",
              "Press Ctrl+V."
            ]
          },
          {
            type: "paragraph",
            text: "The dashed border stays after a copy so you can paste again; press Esc to clear it."
          },
          {
            type: "paragraph",
            text: "To move cells by dragging, point at the edge of the selection until the pointer becomes a four-headed arrow, then drag. Hold Ctrl while you drop to copy instead."
          }
        ]
      },
      {
        heading: "Paste only what you need",
        blocks: [
          {
            type: "paragraph",
            text: "After pasting, the Paste Options button offers choices. Or use Home › Paste › Paste Special (Ctrl+Alt+V) for the full list:"
          },
          {
            type: "table",
            columns: [
              "Option",
              "Pastes"
            ],
            rows: [
              [
                "Values",
                "Results only, without formulas or formatting. Use it to freeze numbers before sending them on."
              ],
              [
                "Formulas",
                "The formulas, adjusted for their new position, without formatting"
              ],
              [
                "Formatting",
                "Only the look: fonts, fills, borders and number formats"
              ],
              [
                "Transpose",
                "Rows turned into columns and columns into rows"
              ],
              [
                "Keep Source Column Widths",
                "The contents plus the original column widths"
              ]
            ]
          }
        ]
      },
      {
        heading: "The fill handle",
        blocks: [
          {
            type: "paragraph",
            text: "The small square at the bottom-right corner of a selection is the fill handle."
          },
          {
            type: "list",
            items: [
              "Drag it to copy a cell's content into the cells you drag across.",
              "Select two cells that start a pattern, such as 1 and 2, or Monday and Tuesday, and drag to continue the pattern.",
              "Months, weekdays and dates continue automatically from a single cell.",
              "Double-click the fill handle to fill down as far as the column next to it has data."
            ]
          },
          {
            type: "paragraph",
            text: "After filling, the Auto Fill Options button lets you switch between Copy Cells, Fill Series and Fill Formatting Only."
          }
        ]
      },
      {
        heading: "Flash Fill",
        blocks: [
          {
            type: "paragraph",
            text: "When you type a pattern next to existing data, such as first names pulled out of a column of full names, Excel can finish it for you. Type the first one or two examples, then press Ctrl+E or choose Data › Flash Fill. Check the results; Flash Fill guesses from examples and can guess wrong on unusual entries."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "What does the fill handle do?",
            prompt: "Match what you type and drag to what Excel fills in.",
            items: [
              { id: "a", text: "One cell containing 5", match: "5, 5, 5, 5" },
              { id: "b", text: "Two cells containing 5 and 10", match: "15, 20, 25" },
              { id: "c", text: "A cell containing Monday", match: "Tuesday, Wednesday, Thursday" },
              { id: "d", text: "A cell containing =A1+B1", match: "=A2+B2, =A3+B3" },
            ],
            explanation: "Two cells set a pattern for Excel to continue. A formula's relative references shift by one row each time it is filled down.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does the fill handle do in Excel?",
            options: [
              "Deletes the contents of selected cells",
              "Formats cells with a fill color",
              "Copies content or continues a pattern into adjacent cells",
              "Inserts a new row below the selected cell"
            ],
            correctIndex: 2,
            explanation: "The fill handle — the small square at the bottom-right of a selection — copies content into adjacent cells or continues a pattern. Select two cells that establish a step and it extends the series rather than repeating the value.",
            optionRationales: [
              "Clearing contents is done with the Delete key or Home > Clear. The fill handle adds content rather than removing it.",
              "Fill color is applied from the Home tab's paint bucket. The fill handle fills cells with content, not with color — an easy confusion given the name.",
              "Correct. It copies a value or continues a detected pattern into the cells you drag across.",
              "Inserting rows is done by right-clicking a row header and choosing Insert. The fill handle does not change the structure of the sheet."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, an order log that needs to be finished."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Order numbers stop at row 6. Continue the series down to the last order with the fill handle.",
          "The first order date is filled in. Drag its fill handle down the Date column, then use Auto Fill Options to switch to Fill Weekdays.",
          "In the Part No. column, enter the part number shown in the note at the top so Excel keeps it exactly as typed.",
          "Clear only the formatting from the yellow cells, leaving the numbers in place. Then clear the contents of the cancelled order's quantity and price without deleting the cells.",
          "Insert two blank rows above the row marked \"Rush\", then delete the empty column F between Quantity and Price.",
          "Copy the totals column and paste it as values in the Billing column, then copy the header formatting onto the new header with Paste Special › Formats.",
          "Copy the small table of vendors on the right and paste it transposed below the order log.",
          "In the First Name column, type the first two first names from the Contact column, then use Flash Fill to finish the rest."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Order Log.xlsx",
        url: "/practice/excel/cell-basics/Lakeside%20Order%20Log.xlsx"
      }
    ]
  },
  {
    slug: "modifying-columns-rows-and-cells",
    title: "Modifying Columns, Rows, and Cells",
    description: "Learn how to resize, insert, delete, hide, move, and format rows and columns in Excel.",
    objectives: [
      "Adjust column width and row height, including AutoFit",
      "Insert, delete, hide, and unhide rows and columns",
      "Explain why merged cells cause problems in data ranges",
      "Wrap text so long entries stay readable"
    ],
    duration: "15 min",
    videoUrl: "https://www.youtube.com/embed/H_E4Mh0Dq6I",
    sections: [
      {
        heading: "Merged cells break more than they fix",
        blocks: [
          {
            type: "scenario",
            role: "You inherit the supply tracker at Lakeside Medical Associates.",
            text: "Your predecessor merged cells across the top of each section to make headings look centered. Now sorting throws an error, filtering behaves unpredictably, and selecting a column selects far more than you asked for.",
            task: "Learn the layout tools that make a sheet readable without damaging its structure."
          },
          {
            type: "paragraph",
            text: "Merging combines cells into one, which destroys the grid the merged region covered. Sorting, filtering, and many formulas depend on every row having the same shape, so a merged range breaks them. In a data table, merged cells are close to always the wrong tool."
          },
          {
            type: "paragraph",
            text: "'Center Across Selection' gives the same visual result without the damage. Select the cells, open Format Cells > Alignment, and set Horizontal to Center Across Selection. The text appears centered across the range while every cell remains individually addressable — so sorting and filtering keep working."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Hiding a column does not remove its data. Hidden columns are fully present in the file and unhide in two clicks, so hiding is never a way to withhold information from someone you send the workbook to. If data should not travel, delete it from a copy."
          },
          {
            type: "tip",
            text: "Double-clicking the boundary between two column headers AutoFits that column to its widest entry. Select every column first and one double-click sizes them all — the fastest way to make an inherited sheet readable."
          }
        ]
      },
      {
        heading: "Change column width",
        blocks: [
          {
            type: "list",
            items: [
              "Drag the right edge of a column's letter heading. A tip shows the width as you drag.",
              "Double-click the right edge to AutoFit the column to its longest entry.",
              "For an exact width, select the column and go to Home › Format › Column Width, then type a number."
            ]
          },
          {
            type: "paragraph",
            text: "Select several columns first to size them all at once. A cell filled with #### means the column is too narrow to show its number or date; widen it."
          }
        ]
      },
      {
        heading: "Change row height",
        blocks: [
          {
            type: "paragraph",
            text: "Drag the bottom edge of a row number, double-click it to AutoFit, or use Home › Format › Row Height. Rows usually adjust themselves to fit the font, but a row you sized by hand stays that size until you AutoFit it."
          }
        ]
      },
      {
        heading: "Wrap text",
        blocks: [
          {
            type: "paragraph",
            text: "Long text spills into the next cell if it is empty and is cut off if it is not. Select the cells and click Home › Wrap Text to break the text into lines inside the cell. The row grows to fit. To start a new line at an exact spot inside a cell, press Alt+Enter while typing."
          }
        ]
      },
      {
        heading: "Insert and delete rows and columns",
        blocks: [
          {
            type: "list",
            items: [
              "Right-click a row number and choose Insert to add a row above it, or Delete to remove it.",
              "Right-click a column letter and choose Insert to add a column to its left, or Delete to remove it.",
              "Select several rows or columns first to insert or delete that many at once.",
              "Home › Insert and Home › Delete do the same."
            ]
          },
          {
            type: "paragraph",
            text: "Formulas that refer to cells in a moved row or column adjust automatically. A formula that pointed at a deleted cell shows #REF!."
          }
        ]
      },
      {
        heading: "Hide and unhide",
        blocks: [
          {
            type: "paragraph",
            text: "Right-click a column letter or row number and choose Hide. The column or row disappears, and a doubled line marks where it was. To bring it back, select the columns or rows on both sides of the hidden one, right-click and choose Unhide."
          },
          {
            type: "paragraph",
            text: "Hidden data is still in the file and still counts in formulas. Hiding is for tidying a view, not for keeping a secret."
          }
        ]
      },
      {
        heading: "Move rows and columns",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the row or column and press Ctrl+X.",
              "Right-click the row or column where it should go and choose Insert Cut Cells."
            ]
          },
          {
            type: "paragraph",
            text: "The cut row or column slides in, and the others move over to make room. Or hold Shift and drag the selection's border to the new spot."
          }
        ]
      },
      {
        heading: "Merge cells, or center across them",
        blocks: [
          {
            type: "paragraph",
            text: "Merge & Center joins cells into one and centers the content. It is tempting for titles, but merged cells get in the way of sorting, filtering, copying and selecting columns."
          },
          {
            type: "paragraph",
            text: "A better choice for a title over a table is Center Across Selection:"
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select the title cell and the cells it should span.",
              "Press Ctrl+1 to open Format Cells and go to the Alignment tab.",
              "Set Horizontal to Center Across Selection and click OK."
            ]
          },
          {
            type: "paragraph",
            text: "The title looks centered but every cell stays separate."
          }
        ]
      },
      {
        heading: "Select the whole sheet",
        blocks: [
          {
            type: "paragraph",
            text: "Click the triangle in the top-left corner where the column letters meet the row numbers, or press Ctrl+A twice. Useful for setting one column width across the whole sheet or clearing all formatting."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Good habit or trouble later?",
            prompt: "Sort each way of laying out a sheet.",
            buckets: [
              { id: "good", label: "Good habit" },
              { id: "bad", label: "Causes trouble later" },
            ],
            items: [
              { id: "a", text: "Using Center Across Selection for a title", bucket: "good" },
              { id: "b", text: "Merging cells across the header row of a data table", bucket: "bad" },
              { id: "c", text: "Hiding a column you don't need to see right now", bucket: "good" },
              { id: "d", text: "Wrapping text in a long header so the column stays narrow", bucket: "good" },
              { id: "e", text: "Leaving blank rows between groups of records", bucket: "bad" },
            ],
            explanation: "Merged cells and blank rows break sorting, filtering and selecting. Center Across Selection gives the same look without merging.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does AutoFit do to a column?",
            options: [
              "Applies a preset width of 10 characters",
              "Hides the column from view",
              "Adjusts the column width to fit the widest content",
              "Merges the column with the one to its right"
            ],
            correctIndex: 2,
            explanation: "AutoFit sizes a column to exactly fit its widest entry, so nothing is cut off and no space is wasted. Double-clicking the boundary in the column header is the fastest way to apply it.",
            optionRationales: [
              "AutoFit measures the actual content rather than applying any fixed width. Excel's default width is about 8.43 characters, but AutoFit ignores it.",
              "Hiding is a separate command on the right-click menu. AutoFit changes width, and never to zero.",
              "Correct. The column is sized to fit its widest entry.",
              "Merging is a separate command on the Home tab, and it is best avoided in data ranges. AutoFit only changes width."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, an inventory list that is hard to read."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "AutoFit every column at once, then set the Description column to a width of exactly 40.",
          "Wrap the text in the Notes column so every note is fully visible. Add a line break with Alt+Enter after the first sentence of the longest note.",
          "The title at the top is merged across the table. Unmerge it and use Center Across Selection instead.",
          "Insert a column before Unit Cost titled \"Location\" and fill in \"Shelf A\" for the first three items.",
          "Delete the Old Code column and the row marked \"Discontinued\".",
          "Move the last row so it sits right under the header row, using Insert Cut Cells.",
          "Hide the Unit Cost column. Write the total of that column using the status bar, then unhide it.",
          "Set the header row's height to 28 and center its text vertically."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Inventory List.xlsx",
        url: "/practice/excel/modifying-columns-rows-and-cells/Lakeside%20Inventory%20List.xlsx"
      }
    ]
  },
  {
    slug: "formatting-cells",
    title: "Formatting Cells in Excel",
    description: "Learn how to format fonts, apply colors, borders, alignment, cell styles, and enhance worksheet presentation.",
    objectives: [
      "Apply fonts, borders, and fill colors purposefully",
      "Use cell styles for consistency across a workbook",
      "Explain why formatting should never be the only carrier of meaning",
      "Use Format Painter to copy formatting across ranges"
    ],
    duration: "20 min",
    videoUrl: "https://www.youtube.com/embed/dLv5ePCSPpg",
    sections: [
      {
        heading: "Formatting should help someone read the numbers",
        blocks: [
          {
            type: "scenario",
            role: "You prepare the monthly budget review at Lakeside Medical Associates.",
            text: "You shade the over-budget rows red. The report is printed in black and white for the board meeting, where every row is now identical gray. The one thing the report existed to communicate is invisible.",
            task: "Format so the meaning survives printing, photocopying, and colorblind readers."
          },
          {
            type: "paragraph",
            text: "The rule is that color may reinforce meaning but must never be the only thing carrying it. Add a status column reading 'Over budget,' or a symbol, or bold. Then the red shading is a helpful accent rather than the sole signal — and the report still works in greyscale."
          },
          {
            type: "paragraph",
            text: "Cell Styles (Home > Cell Styles) are Excel's equivalent of Word's styles: named formatting you apply by reference. Using the built-in Heading, Total, and Input styles means a workbook stays consistent, and restyling it later is one change rather than a hunt through every sheet."
          },
          {
            type: "tip",
            text: "A widely used convention marks input cells — the ones a person types into — in one distinct color, and leaves calculated cells unshaded. Anyone opening the workbook then knows immediately which cells are safe to change and which contain formulas they would break."
          }
        ]
      },
      {
        heading: "Font, size and emphasis",
        blocks: [
          {
            type: "paragraph",
            text: "Select the cells, then use the Font group on the Home tab: font, size, Increase Font Size and Decrease Font Size, Bold (Ctrl+B), Italic (Ctrl+I) and Underline (Ctrl+U). Formatting applies to everything in the selected cells."
          }
        ]
      },
      {
        heading: "Font color and fill color",
        blocks: [
          {
            type: "paragraph",
            text: "**Font Color** colors the text. **Fill Color** (the paint bucket) shades the cell behind it. Choose from Theme Colors so the colors follow the workbook's theme, or Standard Colors for colors that never change. No Fill removes shading."
          },
          {
            type: "paragraph",
            text: "Keep fills light enough for dark text to read clearly, and remember that a worksheet printed in black and white turns every color gray."
          }
        ]
      },
      {
        heading: "Borders",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the cells.",
              "Open the arrow beside the Borders button in the Font group.",
              "Choose a border such as Bottom Border, All Borders, Outside Borders or Thick Box Border."
            ]
          },
          {
            type: "paragraph",
            text: "More Borders opens the Border tab of Format Cells, where you choose line style and color first, then click the edges to apply them. The gray gridlines you see on screen do not print unless you turn on Print under Gridlines on the Page Layout tab."
          }
        ]
      },
      {
        heading: "Alignment",
        blocks: [
          {
            type: "paragraph",
            text: "The Alignment group controls where content sits in its cell:"
          },
          {
            type: "table",
            columns: [
              "Control",
              "Choices"
            ],
            rows: [
              [
                "Horizontal",
                "Align Left, Center, Align Right"
              ],
              [
                "Vertical",
                "Top Align, Middle Align, Bottom Align"
              ],
              [
                "Orientation",
                "Angle text or turn it sideways, useful for narrow column headers"
              ],
              [
                "Indent",
                "Increase Indent or Decrease Indent moves content in from the edge"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Numbers read best right-aligned so the place values line up. Headers usually look best centered over their column."
          }
        ]
      },
      {
        heading: "Cell styles",
        blocks: [
          {
            type: "paragraph",
            text: "Home › Cell Styles offers named formatting such as Title, Heading 1, Total, Good, Bad, Neutral, Input and Note. Like styles in Word, they keep a workbook consistent; right-click a style and choose Modify to change it everywhere it is used."
          }
        ]
      },
      {
        heading: "Format Painter and the Format Cells dialog",
        blocks: [
          {
            type: "paragraph",
            text: "**Format Painter** copies the look of one cell to others: select the cell, click Format Painter, then drag across the target cells. Double-click it to paint several ranges, and press Esc to stop."
          },
          {
            type: "paragraph",
            text: "**Format Cells** (Ctrl+1) holds every formatting option in one dialog box, on the Number, Alignment, Font, Border, Fill and Protection tabs."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Never let color alone carry meaning. If red fill means over budget, also add a word such as \"Over\" or a symbol in a status column, so the message survives printing in black and white and reaches readers who cannot tell red from green."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Format for the reader",
            prompt: "Match each formatting control to a good use for it.",
            items: [
              { id: "a", text: "Bold and a fill color on the header row", match: "Making the column labels stand out" },
              { id: "b", text: "A border on the bottom of the totals row", match: "Showing where the data ends and the totals begin" },
              { id: "c", text: "Middle Align", match: "Centering text up and down in a tall row" },
              { id: "d", text: "Increase Indent", match: "Showing sub-items under a category" },
              { id: "e", text: "Format Painter", match: "Copying a finished look to other cells" },
            ],
            explanation: "Every bit of formatting should help someone read the numbers faster.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which formatting option applies color to the background of a cell?",
            options: [
              "Font Color",
              "Cell Style",
              "Fill Color",
              "Border Color"
            ],
            correctIndex: 2,
            explanation: "Fill Color sets the background of the cell. Font Color changes the text itself, and Border Color affects only the cell's outline.",
            optionRationales: [
              "Font Color changes the color of the characters, leaving the cell background unchanged.",
              "Cell Styles apply a saved combination of formatting, which may include a fill — but the specific control for the background is Fill Color.",
              "Correct. Fill Color sets the cell's background color.",
              "Border Color affects the lines around the cell, not the area inside it."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a monthly budget with no formatting."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Apply the Title cell style to the title and the Heading 2 style to the subtitle.",
          "Make the header row bold, give it a light theme-color fill, and center it horizontally and vertically.",
          "Turn the long header \"Budgeted Amount This Month\" to an angle so the column can be narrower.",
          "Give the table thin inside borders and a thick outside border, using More Borders to make the outside border dark blue.",
          "Apply the Total cell style to the totals row.",
          "Indent the item names under each category one step.",
          "Two rows are over budget. Add the word \"Over\" in the Status column for each, and give those rows a light fill. Use Format Painter to copy the first row's formatting to the second.",
          "Print preview the sheet in black and white, if your printer settings allow, and check that the over-budget rows are still clear."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Monthly Budget.xlsx",
        url: "/practice/excel/formatting-cells/Lakeside%20Monthly%20Budget.xlsx"
      }
    ]
  },
  {
    slug: "understanding-number-formats",
    title: "Understanding Number Formats in Excel",
    description: "Learn how to apply Date, Currency, Percentage, and Decimal number formats, and understand how formatting affects calculations.",
    objectives: [
      "Apply currency, percentage, date, and accounting formats appropriately",
      "Explain the difference between a displayed value and a stored value",
      "Diagnose why a percentage or date displays unexpectedly",
      "Use custom number formats for identifiers with leading zeros"
    ],
    duration: "18 min",
    videoUrl: "https://www.youtube.com/embed/wyAlvpstMgA",
    sections: [
      {
        heading: "What you see is not always what is stored",
        blocks: [
          {
            type: "scenario",
            role: "You reconcile invoices at Lakeside Medical Associates.",
            text: "A column of costs displays as whole dollars and the total is off by four dollars against the vendor statement. Nothing looks wrong. The cells actually contain cents, and the display is rounding each one for you while the total sums the real values.",
            task: "Separate what a cell displays from what it stores, because formulas always use the stored value."
          },
          {
            type: "paragraph",
            text: "Number formatting changes appearance only. A cell holding 1240.4567 formatted to no decimals displays 1240, but every formula referring to it uses 1240.4567. This is why a column of rounded-looking numbers produces a total that appears not to add up — the total is correct, and the display is what is lying."
          },
          {
            type: "paragraph",
            text: "If you need the value itself rounded, use the ROUND function: =ROUND(A1,2). Formatting is for presentation; ROUND is for changing the number. Confusing the two is one of the most common sources of reconciliation discrepancies."
          },
          {
            type: "table",
            caption: "Formats and their traps",
            columns: [
              "Format",
              "Displays 0.25 as",
              "Watch out for"
            ],
            rows: [
              [
                "General",
                "0.25",
                "No formatting applied"
              ],
              [
                "Percentage",
                "25%",
                "Excel multiplies by 100 to display — typing 25 into a percent cell gives 2500%"
              ],
              [
                "Currency",
                "$0.25",
                "Places the symbol next to the number"
              ],
              [
                "Accounting",
                "$   0.25",
                "Aligns symbols and decimals in a column; shows zero as a dash"
              ],
              [
                "Text",
                "0.25",
                "Excel stops treating it as a number — it will not sum"
              ]
            ]
          },
          {
            type: "callout",
            variant: "info",
            text: "Dates are stored as serial numbers counting from 1 January 1900, which is why a date can suddenly display as 45,292 if the format is reset to General. The data is intact — apply a date format and it returns. It is also why dates can be used in arithmetic: subtracting one date from another gives the number of days between them."
          }
        ]
      },
      {
        heading: "Stored value versus displayed value",
        blocks: [
          {
            type: "paragraph",
            text: "A number format changes how a value looks, not what it is. If a cell holds 18.4567 and is formatted to show no decimals, it displays 18, but calculations still use 18.4567. Click the cell and look at the formula bar to see the stored value."
          }
        ]
      },
      {
        heading: "Apply a number format",
        blocks: [
          {
            type: "paragraph",
            text: "Select the cells, then open the Number Format list in the Number group on the Home tab:"
          },
          {
            type: "table",
            columns: [
              "Format",
              "Shows 1234.5 as",
              "Use it for"
            ],
            rows: [
              [
                "General",
                "1234.5",
                "No specific format. Excel's default."
              ],
              [
                "Number",
                "1234.50",
                "Quantities and measurements"
              ],
              [
                "Currency",
                "$1,234.50",
                "Money, with the symbol next to the number"
              ],
              [
                "Accounting",
                "$ 1,234.50",
                "Money in columns, with symbols lined up at the left edge and zeros shown as dashes"
              ],
              [
                "Short Date / Long Date",
                "5/18/1903 / Monday, May 18, 1903",
                "Dates (this number happens to be a date in 1903)"
              ],
              [
                "Percentage",
                "123450.00%",
                "Rates and shares, where 0.15 means 15%"
              ],
              [
                "Text",
                "1234.5",
                "Codes and ID numbers that should never be calculated"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "The buttons below the list apply Accounting, Percent Style and Comma Style in one click. Increase Decimal and Decrease Decimal show more or fewer decimal places."
          }
        ]
      },
      {
        heading: "How dates work",
        blocks: [
          {
            type: "paragraph",
            text: "Excel stores a date as a whole number counting days from January 1, 1900, and a time as a fraction of a day. That is why you can subtract one date from another to get the number of days between them. If a date suddenly shows as a number like 46357, its format was changed to General or Number; apply a date format to see it as a date again."
          }
        ]
      },
      {
        heading: "Percentages",
        blocks: [
          {
            type: "paragraph",
            text: "Percentage format multiplies the stored value by 100 for display. So 0.075 shows as 7.5%. Two common surprises:"
          },
          {
            type: "list",
            items: [
              "Formatting a cell that already holds 7.5 as a percentage shows 750%. The stored value was 7.5, not 0.075.",
              "Typing 7.5 into a cell that is already formatted as a percentage shows 7.5%, because Excel divides by 100 for you as you type."
            ]
          }
        ]
      },
      {
        heading: "Rounding: display versus math",
        blocks: [
          {
            type: "paragraph",
            text: "Decrease Decimal only changes the display. A column of amounts that each display as whole dollars can add up to a total that looks a few dollars off, because the hidden cents still count. When the math itself needs rounded numbers, use the ROUND function: =ROUND(C4,0) rounds C4 to a whole number, and =ROUND(C4,2) to cents."
          }
        ]
      },
      {
        heading: "Custom formats and leading zeros",
        blocks: [
          {
            type: "paragraph",
            text: "Excel drops leading zeros from numbers, so the account number 004417 becomes 4417. Two fixes:"
          },
          {
            type: "list",
            items: [
              "Format the cells as Text before typing, so Excel stores exactly what you type.",
              "Or keep it a number and use a custom format. Press Ctrl+1, choose Custom, and type 000000 as the type. Every number shows with six digits, padded with zeros."
            ]
          },
          {
            type: "paragraph",
            text: "Custom formats can also add words: 0 \"boxes\" shows 12 as 12 boxes while the cell still holds the number 12."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Same value, different display",
            prompt: "Match each format to how it shows the value 1234.5.",
            items: [
              { id: "a", text: "General", match: "1234.5" },
              { id: "b", text: "Number (2 decimals)", match: "1234.50" },
              { id: "c", text: "Currency", match: "$1,234.50" },
              { id: "d", text: "Percentage", match: "123450.00%" },
              { id: "e", text: "Text", match: "1234.5, stored as text and no longer calculated" },
            ],
            explanation: "A number format changes only how the value looks. The value Excel stores and calculates with stays the same.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "If a cell is formatted as Percentage, what does the value 0.25 display as?",
            options: [
              "0.25%",
              "2.5%",
              "25%",
              "250%"
            ],
            correctIndex: 2,
            explanation: "Percentage format multiplies the stored value by 100 for display and adds a percent sign, so 0.25 displays as 25%. This is also the trap: typing 25 into a cell already formatted as percentage gives 2500%.",
            optionRationales: [
              "That would be the result of formatting 0.0025. Percentage format multiplies the stored value by 100 for display.",
              "That would be the result of formatting 0.025.",
              "Correct. 0.25 multiplied by 100 displays as 25%.",
              "That would be the result of formatting 2.5. It is what you get by typing 25 into a cell already formatted as percentage."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, an invoice list where every number is in General format."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Format the report date at the top as Long Date.",
          "Most invoice dates show as dates, but a few show as five-digit numbers. Format the whole column as Short Date, and explain in one sentence why those few looked that way.",
          "Format the amounts in Accounting format and the balance column in Currency.",
          "The discount column holds decimals like 0.075. Format it as a percentage with one decimal place.",
          "One discount was typed as 10 instead of 0.10. Find it, fix the stored value, and check that it displays as 10.0%.",
          "The account numbers lost their leading zeros. Use a custom format so every account number shows six digits.",
          "Show the amounts with no decimals, then compare the total shown to the sum on the status bar. Add a column that uses ROUND so the rounded amounts are what gets totaled."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Invoice List.xlsx",
        url: "/practice/excel/understanding-number-formats/Lakeside%20Invoice%20List.xlsx"
      }
    ]
  },
  {
    slug: "intro-to-formulas",
    title: "Intro to Formulas",
    description: "Learn how to create basic formulas in Excel using cell references, mathematical operators, and the fill handle.",
    objectives: [
      "Write formulas using cell references rather than typed values",
      "Explain why references make a spreadsheet maintainable",
      "Use the fill handle to copy a formula down a column",
      "Recognize and interpret Excel's common error values"
    ],
    duration: "15 min",
    videoUrl: "https://www.youtube.com/embed/n95HOAxldN8",
    sections: [
      {
        heading: "Never type a number a formula could calculate",
        blocks: [
          {
            type: "scenario",
            role: "You maintain the supply budget at Lakeside Medical Associates.",
            text: "The totals row contains typed numbers your predecessor calculated by hand. A price correction arrives for one item. The item's cost updates, the totals do not, and the workbook now quietly disagrees with itself — with nothing on screen indicating a problem.",
            task: "Build formulas that recalculate, so the workbook can never fall out of step with its own data."
          },
          {
            type: "paragraph",
            text: "Every formula begins with an equals sign, which is how Excel knows to calculate rather than store what you typed. =C2*D2 multiplies whatever is currently in those two cells and updates the instant either changes."
          },
          {
            type: "paragraph",
            text: "The discipline is to reference rather than embed. =C2*0.08 for tax works until the rate changes, and then it is wrong in every cell that used it, invisibly. Put the rate in its own labeled cell and write =C2*$F$1. When the rate changes you edit one cell, and the entire workbook is correct again."
          },
          {
            type: "table",
            caption: "Error values and what they actually mean",
            columns: [
              "Error",
              "Means",
              "Usual cause"
            ],
            rows: [
              [
                "#####",
                "The column is too narrow to display the value",
                "Widen the column — the value is fine"
              ],
              [
                "#DIV/0!",
                "Division by zero or by an empty cell",
                "A divisor cell is empty or zero"
              ],
              [
                "#VALUE!",
                "The formula received the wrong type of data",
                "Text where a number was expected"
              ],
              [
                "#REF!",
                "A reference points at a cell that no longer exists",
                "A row or column the formula used was deleted"
              ],
              [
                "#NAME?",
                "Excel does not recognize a name in the formula",
                "A misspelled function name, or text without quotation marks"
              ],
              [
                "#N/A",
                "A lookup found no match",
                "The value being looked up is not present in the lookup range"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Building a supply cost sheet that maintains itself",
            task: "Calculate line totals, a subtotal, and tax so that any price change updates everything automatically.",
            steps: [
              {
                move: "Put the tax rate in its own labeled cell, say F1, rather than inside formulas.",
                why: "A rate typed into thirty formulas has to be found and changed thirty times, and any one you miss stays wrong silently. A rate in a labeled cell is changed once, and it is visible to anyone opening the workbook."
              },
              {
                move: "In E2 enter =C2*D2 for quantity times unit price.",
                why: "References rather than numbers. If the quantity in C2 changes, the line total follows immediately — the sheet can never disagree with its own inputs."
              },
              {
                move: "Select E2 and double-click the fill handle to copy down the column.",
                why: "Double-clicking fills down to the extent of the adjacent data, which is far more reliable than dragging on a 900-row sheet. The relative references shift as the formula moves, so row 3 gets =C3*D3."
              },
              {
                move: "Subtotal with =SUM(E2:E30), then tax with =E31*$F$1.",
                why: "The dollar signs make F1 absolute, so copying the formula never shifts it off the rate cell. SUM over a range also keeps working when rows are inserted inside it, which typed addition does not."
              }
            ],
            result: "A sheet where changing any quantity, price, or the tax rate updates every dependent figure instantly.",
            takeaway: "Put every input in its own labeled cell and reference it. Numbers buried inside formulas are the single most common cause of spreadsheets that are quietly wrong."
          }
        ]
      },
      {
        heading: "What a formula is",
        blocks: [
          {
            type: "paragraph",
            text: "A formula is a calculation in a cell. It always starts with an equal sign. The cell shows the result; the formula bar shows the formula."
          },
          {
            type: "table",
            columns: [
              "Operator",
              "Meaning",
              "Example"
            ],
            rows: [
              [
                "+",
                "Add",
                "=C2+D2"
              ],
              [
                "-",
                "Subtract",
                "=C2-D2"
              ],
              [
                "*",
                "Multiply",
                "=C2*D2"
              ],
              [
                "/",
                "Divide",
                "=C2/D2"
              ],
              [
                "^",
                "Raise to a power",
                "=C2^2"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Excel calculates in the standard order: anything in parentheses first, then powers, then multiplication and division, then addition and subtraction. =2+3*4 is 14; =(2+3)*4 is 20."
          }
        ]
      },
      {
        heading: "Use cell references, not typed numbers",
        blocks: [
          {
            type: "paragraph",
            text: "=C2*D2 multiplies whatever is in C2 by whatever is in D2. If either number changes, the result updates automatically. A formula with typed numbers, such as =12*4.5, never updates; it is just a calculator result that has been saved. Put each number in its own cell and refer to the cell."
          }
        ]
      },
      {
        heading: "Build a formula by pointing",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the cell for the result and type =.",
              "Click the first cell you want to use. Its address appears in the formula, and the cell gets a colored border.",
              "Type an operator, such as *.",
              "Click the next cell.",
              "Press Enter."
            ]
          },
          {
            type: "paragraph",
            text: "Pointing avoids typing mistakes like C12 when you meant C21."
          }
        ]
      },
      {
        heading: "Edit a formula",
        blocks: [
          {
            type: "paragraph",
            text: "Double-click the cell or press F2 to edit it in the cell, or click in the formula bar. The cells the formula uses are outlined in color. Drag an outline to a different cell to change that reference. Press Enter to save the change or Esc to cancel it."
          }
        ]
      },
      {
        heading: "Copy a formula down a column",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the cell with the formula.",
              "Drag the fill handle down, or double-click it to fill as far as the data next to it goes."
            ]
          },
          {
            type: "paragraph",
            text: "Excel adjusts the references for each row: =C2*D2 in row 2 becomes =C3*D3 in row 3. These are called relative references; the Relative and Absolute Cell References lesson shows how to stop a reference from changing."
          }
        ]
      },
      {
        heading: "Check your formulas",
        blocks: [
          {
            type: "paragraph",
            text: "Formulas › Show Formulas, or Ctrl+` (the key above Tab), switches the whole sheet to show formulas instead of results. Use it to scan for typed numbers and inconsistent formulas. Press it again to go back."
          }
        ]
      },
      {
        heading: "Common error values",
        blocks: [
          {
            type: "table",
            columns: [
              "Error",
              "Usually means"
            ],
            rows: [
              [
                "#####",
                "The column is too narrow to show the result. Widen it."
              ],
              [
                "#DIV/0!",
                "The formula divides by zero or by an empty cell"
              ],
              [
                "#VALUE!",
                "The formula uses text where it needs a number"
              ],
              [
                "#NAME?",
                "Excel does not recognize a name, often a misspelled function"
              ],
              [
                "#REF!",
                "A cell the formula used was deleted"
              ],
              [
                "#N/A",
                "A lookup could not find what it was looking for"
              ]
            ]
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Read the error",
            prompt: "Match each error value to what usually causes it.",
            items: [
              { id: "a", text: "#####", match: "The column is too narrow to show the result" },
              { id: "b", text: "#DIV/0!", match: "Dividing by zero or by an empty cell" },
              { id: "c", text: "#VALUE!", match: "Text where a number was expected" },
              { id: "d", text: "#REF!", match: "A cell the formula used was deleted" },
              { id: "e", text: "#NAME?", match: "A misspelled function name" },
            ],
            explanation: "##### is not really an error; widen the column and the value appears. The others mean the formula itself needs fixing.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "How must every Excel formula begin?",
            options: [
              "With a plus sign (+)",
              "With a cell reference like A1",
              "With an equals sign (=)",
              "With a function name like SUM"
            ],
            correctIndex: 2,
            explanation: "Every formula begins with an equals sign. Without it Excel stores what you typed as text, which is why a 'formula' sometimes just sits in the cell displaying itself.",
            optionRationales: [
              "Excel accepts a leading + for compatibility with old Lotus habits and converts it to =, but the equals sign is the actual rule.",
              "Starting with a cell reference produces text. A1+B1 typed without an equals sign is stored as the literal characters.",
              "Correct. The equals sign tells Excel to calculate rather than store the text.",
              "Even a function needs the equals sign. SUM(A1:A10) without it is text; =SUM(A1:A10) calculates."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, a supply order with no formulas yet."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "In the first Line Total cell, build a formula by pointing that multiplies quantity by unit price. Copy it down the column with a double-click on the fill handle.",
          "Build a Subtotal formula that adds the line totals. Do not use a function yet; use + between cells, then check your answer against the status bar.",
          "Calculate the delivery fee using the rate in the yellow cell, and add a Total formula.",
          "The cell next to \"Discount\" holds a typed number instead of a formula. Replace it with a formula that takes 5 percent of the subtotal.",
          "Change two unit prices and confirm every total updates.",
          "Use Show Formulas to check your work. Every total on the sheet should be a formula, not a typed number.",
          "The Average Cost per Item cell shows an error value. Write down which error it is and what caused it, then fix it by entering the number of items in the Number of items cell."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Supply Order.xlsx",
        url: "/practice/excel/intro-to-formulas/Lakeside%20Supply%20Order.xlsx"
      }
    ]
  }
];
