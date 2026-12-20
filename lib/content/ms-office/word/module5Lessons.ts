import { Lesson } from "@/types/lesson";

export const wordModule5Lessons: Lesson[] = [
  {
    slug: "inserting-tables",
    title: "Inserting Tables",
    description: "Learn how to insert tables in Microsoft Word, navigate cells, and understand the different methods for creating tables.",
    objectives: [
      "Insert a table using the grid, the dialog box, or by converting existing text",
      "Navigate a table with Tab and Shift+Tab without reaching for the mouse",
      "Choose a table over tabs when data has real rows and columns",
      "Mark a header row so the table stays readable across pages and for screen readers"
    ],
    duration: "9 min",
    videoUrl: "https://www.youtube.com/embed/Uw3rCTU9x2I",
    sections: [
      {
        heading: "Tables are for data, not for layout",
        blocks: [
          {
            type: "scenario",
            role: "You maintain the provider schedule at Lakeside Medical Associates.",
            text: "You build the weekly schedule using tabs and spaces to line up the columns. It looks correct. Then a provider's name gets one character longer, and every row below shifts out of alignment. You spend twenty minutes nudging tab stops that will break again next week.",
            task: "Use a real table so alignment is structural and survives editing."
          },
          {
            type: "paragraph",
            text: "Anything with genuine rows and columns belongs in a table. Cells hold their alignment no matter what you type into them, columns resize as a unit, and the structure carries meaning that spaces and tabs cannot. Spaces produce alignment that is accidental — it holds only until the content changes."
          },
          {
            type: "paragraph",
            text: "There is an accessibility dimension too. A screen reader announces a real table's structure — 'row 3, column 2, Dr. Okafor' — so a blind user can navigate it. Columns faked with tabs are read as one long run of words with no relationships at all."
          },
          {
            type: "callout",
            variant: "warning",
            text: "On any table that might run past one page, select the first row and turn on Table Layout > Repeat Header Rows. The headings then reprint at the top of every page, so page two is not an unlabeled grid of numbers. In Table Properties > Row, also uncheck 'Allow row to break across pages' to stop a single row splitting across a page boundary."
          },
          {
            type: "tip",
            text: "Tab moves to the next cell and Shift+Tab moves back. Pressing Tab in the last cell adds a new row — which is the fastest way to build a table, since you never need to decide the row count in advance. To insert an actual tab character inside a cell, press Ctrl+Tab."
          }
        ]
      },
      {
        heading: "Insert a table with the grid",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click where the table should go.",
              "Go to Insert › Table.",
              "Move the pointer across the grid to highlight the number of columns and rows you need. The table previews in your document as you move.",
              "Click to insert it."
            ]
          },
          {
            type: "paragraph",
            text: "The grid goes up to 10 columns and 8 rows. Rows are easy to add later, so it is fine to start small."
          }
        ]
      },
      {
        heading: "Insert a table with the dialog box",
        blocks: [
          {
            type: "paragraph",
            text: "Insert › Table › Insert Table opens a dialog box for exact sizes and for how the columns should behave:"
          },
          {
            type: "table",
            columns: [
              "AutoFit setting",
              "Columns"
            ],
            rows: [
              [
                "Fixed column width",
                "Stay the width you set, or share the page equally when set to Auto"
              ],
              [
                "AutoFit to contents",
                "Grow and shrink to fit what you type"
              ],
              [
                "AutoFit to window",
                "Stretch so the table always fills the space between the margins"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Check Remember dimensions for new tables if you make the same size table often."
          }
        ]
      },
      {
        heading: "Move around a table from the keyboard",
        blocks: [
          {
            type: "table",
            columns: [
              "Key",
              "Does"
            ],
            rows: [
              [
                "Tab",
                "Moves to the next cell. In the last cell, adds a new row."
              ],
              [
                "Shift+Tab",
                "Moves to the previous cell"
              ],
              [
                "Arrow keys",
                "Move one character, or into the next cell at the edge of the text"
              ],
              [
                "Ctrl+Tab",
                "Types an actual tab character inside a cell"
              ],
              [
                "Enter",
                "Starts a new line inside the same cell"
              ]
            ]
          }
        ]
      },
      {
        heading: "Turn existing text into a table",
        blocks: [
          {
            type: "paragraph",
            text: "If the information is already typed with tabs or commas between the items, Word can build the table for you."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select the lines of text. Each line becomes a row.",
              "Go to Insert › Table › Convert Text to Table.",
              "Under Separate text at, choose what divides the columns: Tabs, Commas, Paragraphs, or Other with the character you used.",
              "Check that the number of columns looks right, then click OK."
            ]
          },
          {
            type: "paragraph",
            text: "The reverse works too. Click in a table and go to Layout › Convert to Text to turn it back into lines separated by tabs."
          }
        ]
      },
      {
        heading: "The Table Design and Layout tabs",
        blocks: [
          {
            type: "paragraph",
            text: "Clicking inside a table shows two extra tabs on the Ribbon."
          },
          {
            type: "list",
            items: [
              "**Table Design** controls the look: table styles, shading, borders, and the Table Style Options checkboxes such as Header Row and Banded Rows.",
              "**Layout** (the one to the right of Table Design) controls the structure: inserting and deleting rows and columns, merging cells, cell size and alignment, sorting, and header rows."
            ]
          },
          {
            type: "paragraph",
            text: "The next lesson works through both tabs."
          }
        ]
      },
      {
        heading: "Repeat the header row and add alt text",
        blocks: [
          {
            type: "paragraph",
            text: "When a table runs onto a second page, readers lose track of which column is which. Click in the first row and go to Layout › Repeat Header Rows. Word repeats that row at the top of every page the table reaches, and screen readers announce it as the table's header."
          },
          {
            type: "paragraph",
            text: "To describe the table for screen reader users, right-click it, choose Table Properties, and fill in the Alt Text tab with a short title and description."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Move around a table",
            prompt: "Match each key to what it does inside a table.",
            items: [
              { id: "a", text: "Tab", match: "Moves to the next cell, or adds a row in the last cell" },
              { id: "b", text: "Shift+Tab", match: "Moves to the previous cell" },
              { id: "c", text: "Ctrl+Tab", match: "Types a real tab character inside a cell" },
              { id: "d", text: "Enter", match: "Starts a new line in the same cell" },
            ],
            explanation: "Tables are for data. Using the keyboard to move around one keeps you typing instead of reaching for the mouse.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What happens when you press Tab in the very last cell of a table?",
            options: [
              "The cursor moves to the cell above",
              "Word inserts a new row at the end of the table",
              "The table is deleted and replaced with plain text",
              "A new column is added to the right"
            ],
            correctIndex: 1,
            explanation: "Tab in the final cell adds a new row and puts the cursor in its first cell, so you can keep typing without breaking rhythm. This is why you never need to know the row count when you insert a table.",
            optionRationales: [
              "Shift+Tab moves backwards to the previous cell. Tab alone always moves forward.",
              "Correct. Word adds a new row and moves the cursor into it, letting you keep typing continuously.",
              "Converting a table to text is a deliberate command under Table Layout > Convert to Text. Tab never does this.",
              "Tab never adds columns. Columns are added from the Table Layout tab or by right-clicking and choosing Insert."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file. It has information that belongs in tables."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Under the heading \"Staff phone list\", insert a table with the Insert Table dialog box: 3 columns, 6 rows, AutoFit to window.",
          "Type the headings Name, Role and Extension, then enter the five people listed in the paragraph above the table. Move between cells with Tab only.",
          "Press Tab in the last cell to add a row, and enter a sixth person of your own.",
          "The supply list further down is typed with tabs between the columns. Convert it to a table.",
          "Make the first row of the converted table repeat as a header row, then add enough blank rows (with Tab) to push the table onto a second page and check that the header repeats.",
          "Delete the extra blank rows. Add alt text to both tables.",
          "Convert the phone list back to text, look at the result, then undo."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Office Reference Sheet.docx",
        url: "/practice/word/inserting-tables/Lakeside%20Office%20Reference%20Sheet.docx"
      }
    ]
  },
  {
    slug: "modifying-tables",
    title: "Modifying Tables",
    description: "Learn how to add and delete rows and columns, merge and split cells, resize columns, and apply table styles in Microsoft Word.",
    objectives: [
      "Add and delete rows and columns precisely",
      "Merge and split cells to build headers that span columns",
      "Resize columns to fit content using AutoFit",
      "Apply table styles that aid reading rather than decorate"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/tskVdAodDpY",
    sections: [
      {
        heading: "Table formatting should make data easier to read",
        blocks: [
          {
            type: "scenario",
            role: "You are formatting the quarterly supply report at Lakeside Medical Associates.",
            text: "The table is accurate and nobody can read it. Every cell has a heavy border, the header row looks identical to the data, and the columns are all the same width whether they hold a date or a paragraph. The reader has to work to find anything.",
            task: "Format the table so its structure does the reading work — headers that announce themselves, columns sized to their content."
          },
          {
            type: "paragraph",
            text: "Merging cells combines adjacent cells into one, which is how you build a header spanning several columns — a single 'Q3 Expenses' cell above three month columns. Splitting does the reverse. Both are on the Table Layout tab, and both operate on whatever you have selected."
          },
          {
            type: "paragraph",
            text: "For column widths, AutoFit to Contents (Table Layout > AutoFit) sizes each column to what it actually holds, so the date column stops being as wide as the description column. It is one click and it fixes most of what makes a table look amateurish."
          },
          {
            type: "table",
            caption: "Table formatting that helps, and formatting that hurts",
            columns: [
              "Do",
              "Instead of",
              "Because"
            ],
            rows: [
              [
                "Bold header row with a fill",
                "Headers styled like data",
                "The reader needs to see where the labels are"
              ],
              [
                "Light horizontal rules or banded rows",
                "A full grid of heavy borders",
                "Borders on every cell compete with the data for attention"
              ],
              [
                "Right-align numbers",
                "Left-align everything",
                "Aligned decimal points make columns of figures comparable at a glance"
              ],
              [
                "AutoFit to Contents",
                "Equal-width columns",
                "Column width should reflect what the column holds"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "Merged cells complicate screen reader navigation and can break sorting. Use them for genuine spanning headers, and avoid them inside the data area of a table someone may need to sort or read with assistive technology."
          }
        ]
      },
      {
        heading: "Select parts of a table",
        blocks: [
          {
            type: "table",
            columns: [
              "To select",
              "Do this"
            ],
            rows: [
              [
                "A cell",
                "Point just inside its left edge until the pointer becomes a small black arrow, then click"
              ],
              [
                "A row",
                "Point just outside the table's left edge, beside the row, and click"
              ],
              [
                "A column",
                "Point at the top border of the column until a black down arrow appears, then click"
              ],
              [
                "The whole table",
                "Click the four-headed arrow handle at the table's top-left corner"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Or click in a cell and use Layout › Select."
          }
        ]
      },
      {
        heading: "Add rows and columns",
        blocks: [
          {
            type: "list",
            items: [
              "Click in a cell and use Layout › Insert Above, Insert Below, Insert Left or Insert Right.",
              "Point at the left edge of the table between two rows, or above it between two columns. A plus sign appears; click it to insert a row or column there.",
              "Select several rows first to insert that many at once."
            ]
          }
        ]
      },
      {
        heading: "Delete rows, columns or the table",
        blocks: [
          {
            type: "paragraph",
            text: "Click in the row or column and go to Layout › Delete, then choose Delete Cells, Delete Columns, Delete Rows or Delete Table."
          },
          {
            type: "paragraph",
            text: "Pressing Delete on a selected row only clears the text and leaves the empty row. To remove a whole selected row, column or table, press Backspace or use the Delete menu."
          }
        ]
      },
      {
        heading: "Merge and split cells",
        blocks: [
          {
            type: "paragraph",
            text: "**Merge Cells** joins selected neighboring cells into one, for example a title that spans every column. Select the cells and go to Layout › Merge Cells."
          },
          {
            type: "paragraph",
            text: "**Split Cells** divides a cell into the number of columns and rows you choose. **Split Table** breaks the table into two at the row your cursor is in."
          }
        ]
      },
      {
        heading: "Size columns and rows",
        blocks: [
          {
            type: "list",
            items: [
              "Drag a column's border to resize it. Double-click the border to fit the column to its longest entry.",
              "Layout › AutoFit offers AutoFit Contents, AutoFit Window and Fixed Column Width for the whole table.",
              "Distribute Rows and Distribute Columns make the selected rows or columns exactly the same size.",
              "Type exact measurements in the Height and Width boxes in the Cell Size group."
            ]
          }
        ]
      },
      {
        heading: "Align text in cells and change cell margins",
        blocks: [
          {
            type: "paragraph",
            text: "The Alignment group on the Layout tab has nine buttons that set where text sits in a cell: top, center or bottom, and left, center or right. Numbers usually read best aligned right; headings often look best centered. Cell Margins sets the space between the text and the cell borders for the whole table."
          }
        ]
      },
      {
        heading: "Sort a table",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click in the table and go to Layout › Sort.",
              "Check My list has a Header row so the headings stay at the top.",
              "Choose the column to Sort by, the Type (Text, Number or Date) and Ascending or Descending.",
              "Click OK."
            ]
          }
        ]
      },
      {
        heading: "Apply a table style",
        blocks: [
          {
            type: "paragraph",
            text: "On the Table Design tab, point at styles in the Table Styles gallery to preview them, then click one. The Table Style Options checkboxes change how the style is applied:"
          },
          {
            type: "list",
            items: [
              "**Header Row** formats the first row differently.",
              "**Total Row** formats the last row as a total.",
              "**Banded Rows** shades every other row, which helps the eye follow a wide row.",
              "**First Column** highlights the first column, useful when it holds labels."
            ]
          },
          {
            type: "paragraph",
            text: "Shading and Borders on the same tab change individual cells. Use them sparingly; a clean style with one strong header row is easier to read than a grid of heavy lines."
          }
        ]
      },
      {
        heading: "Add a total with a formula",
        blocks: [
          {
            type: "paragraph",
            text: "Word tables can do simple math. Click in the empty cell below a column of numbers, go to Layout › Formula, and accept =SUM(ABOVE). Word adds the numbers above. If a number changes, right-click the total and choose Update Field. For anything more complex, use Excel."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Easier to read or not?",
            prompt: "Sort each formatting choice for a table of figures.",
            buckets: [
              { id: "do", label: "Do this" },
              { id: "dont", label: "Avoid this" },
            ],
            items: [
              { id: "a", text: "A bold header row with a light fill", bucket: "do" },
              { id: "b", text: "Heavy borders on every cell", bucket: "dont" },
              { id: "c", text: "Numbers right-aligned", bucket: "do" },
              { id: "d", text: "Every column the same width, whatever it holds", bucket: "dont" },
              { id: "e", text: "Light banded rows", bucket: "do" },
            ],
            explanation: "Table formatting should help the data stand out, not compete with it.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does the Merge Cells command do in a Word table?",
            options: [
              "Combines selected adjacent cells into a single cell",
              "Copies the content of one cell into all selected cells",
              "Automatically fills cells with sequential numbers",
              "Removes the borders between all cells in the table"
            ],
            correctIndex: 0,
            explanation: "Merge Cells combines the selected adjacent cells into one larger cell, keeping the contents of each. Its main use is a header that spans several columns.",
            optionRationales: [
              "Correct. Selected adjacent cells become a single cell, which is how you build a spanning header.",
              "That describes copying and pasting. Merging changes the structure of the table, not the contents of cells.",
              "Sequential numbering is not a Word table feature at all — that is Excel's fill handle. Merging alters structure only.",
              "Removing borders is a formatting change under Table Design > Borders. The cells remain separate; merging genuinely combines them."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file. The table works but is hard to read."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Insert a new column to the right of the Item column titled \"Supplier\", and fill in two made-up supplier names for the first rows.",
          "Delete the row marked \"Discontinued\".",
          "Sort the table by the Cost column from largest to smallest, keeping the header row at the top.",
          "Insert a row at the very top, merge its cells, and type \"Fourth Quarter Supply Order\" as a title across the table.",
          "Split the cell that holds two notes into two cells side by side, one note in each.",
          "Make every column fit its contents, then distribute the rows evenly.",
          "Right-align the Quantity and Cost columns.",
          "Apply a table style with a header row and banded rows, and turn off First Column.",
          "Add a total row at the bottom and use a formula to total the Cost column."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Supply Order.docx",
        url: "/practice/word/modifying-tables/Lakeside%20Supply%20Order.docx"
      }
    ]
  },
  {
    slug: "inserting-charts",
    title: "Inserting Charts",
    description: "Learn how to insert and customize charts in Microsoft Word to visually represent data from a built-in spreadsheet editor.",
    objectives: [
      "Insert a chart in Word and edit its underlying data",
      "Choose a chart type that matches the question the data answers",
      "Add titles and labels so the chart is readable without explanation",
      "Decide when to build the chart in Excel and link it instead"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/6FT0vPxPC_c",
    sections: [
      {
        heading: "The chart type is an argument about the data",
        blocks: [
          {
            type: "scenario",
            role: "You are preparing the quarterly report at Lakeside Medical Associates.",
            text: "You need to show how supply spending changed across six months. You choose a pie chart because it looks good. A pie chart cannot show change over time — it shows composition at one moment. The reader sees six slices and no trend, and asks you to redo it.",
            task: "Match the chart type to the question, so the picture answers what the reader is actually asking."
          },
          {
            type: "paragraph",
            text: "Inserting a chart in Word opens a small spreadsheet window holding the chart's data. Replace the sample values with yours and the chart redraws. That data lives inside the Word file, which is convenient for a small static chart and a poor choice for figures that update — for those, build the chart in Excel and paste it as a link, so refreshing the workbook updates the document."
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
                "A continuous line is read as continuity — the shape is the trend"
              ],
              [
                "How do these categories compare?",
                "Column or bar",
                "Length is the easiest visual quantity to compare accurately"
              ],
              [
                "What share of the total is each part?",
                "Pie",
                "Only for parts of one whole, and only with five or fewer slices"
              ],
              [
                "Are these two things related?",
                "Scatter",
                "Shows the relationship between two measures directly"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "A column chart whose value axis does not start at zero exaggerates differences, because the reader compares bar lengths and those lengths no longer represent the values. Truncating the axis on a column chart is a well-known way to mislead, including by accident. Line charts may start elsewhere when the variation matters more than the absolute level, but say so in the axis label."
          },
          {
            type: "tip",
            text: "Give every chart a title that states the finding, not the subject. 'Supply spending rose 18% in Q3' tells the reader what to see. 'Supply Spending' makes them work it out for themselves, and some will not bother."
          }
        ]
      },
      {
        heading: "Insert a chart",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click where the chart should go.",
              "Go to Insert › Chart.",
              "Choose a chart type on the left and a style at the top, and look at the preview.",
              "Click OK. Word inserts a sample chart and opens a small spreadsheet window titled Chart in Microsoft Word.",
              "Replace the sample numbers and labels with your own. The chart updates as you type.",
              "Drag the small blue corner of the data range to include more or fewer rows or columns.",
              "Close the spreadsheet window when you are done."
            ]
          },
          {
            type: "paragraph",
            text: "To change the data later, select the chart and go to Chart Design › Edit Data. Edit Data in Excel opens the full Excel window instead."
          }
        ]
      },
      {
        heading: "Pick a chart that answers the question",
        blocks: [
          {
            type: "table",
            columns: [
              "Question",
              "Chart type"
            ],
            rows: [
              [
                "How do these categories compare?",
                "Column, or Bar when the labels are long"
              ],
              [
                "How did this change over time?",
                "Line"
              ],
              [
                "What share of the whole is each part?",
                "Pie, with no more than five or six slices"
              ],
              [
                "How do two measurements relate?",
                "Scatter (X Y)"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "To change your mind after inserting, select the chart and go to Chart Design › Change Chart Type. Your data stays the same."
          }
        ]
      },
      {
        heading: "Add titles, labels and a legend",
        blocks: [
          {
            type: "paragraph",
            text: "Select the chart and click the plus sign (Chart Elements) beside its top-right corner. Check the elements you want:"
          },
          {
            type: "list",
            items: [
              "**Chart Title.** Click the title on the chart and type a title that says what the chart shows.",
              "**Axis Titles.** Labels for the units, such as \"Dollars\" or \"Month\".",
              "**Data Labels.** The value printed on each bar, point or slice.",
              "**Legend.** The key that explains each color. Turn it off if there is only one series.",
              "**Gridlines.** Light lines that help readers estimate values."
            ]
          }
        ]
      },
      {
        heading: "Style and color",
        blocks: [
          {
            type: "paragraph",
            text: "The brush button beside the chart (Chart Styles) offers coordinated designs and color sets. The Chart Design tab has the same galleries plus Quick Layout, which rearranges titles, labels and legend in one click. For individual pieces, select a bar, line or label and use the Format tab."
          }
        ]
      },
      {
        heading: "Rearrange and filter the data",
        blocks: [
          {
            type: "list",
            items: [
              "**Switch Row/Column** on the Chart Design tab swaps what is shown along the bottom and what appears in the legend. The data window must be open for it to work.",
              "**Chart Filters**, the funnel button beside the chart, hides categories or series without deleting the data."
            ]
          }
        ]
      },
      {
        heading: "Bring a chart in from Excel",
        blocks: [
          {
            type: "paragraph",
            text: "When the numbers already live in an Excel workbook, build the chart there and copy it. In Word, paste, then click the Paste Options button and choose Use Destination Theme & Link Data. The chart stays linked to the workbook; when the workbook changes, select the chart in Word and click Chart Design › Refresh Data."
          },
          {
            type: "paragraph",
            text: "Like any picture, a chart needs alt text. Right-click it and choose View Alt Text."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Pick the chart that answers the question",
            prompt: "Match each question to the best chart type.",
            items: [
              { id: "a", text: "How did patient visits change month by month?", match: "Line" },
              { id: "b", text: "Which clinic had the most visits?", match: "Column or bar" },
              { id: "c", text: "What share of visits was each insurance type?", match: "Pie" },
              { id: "d", text: "Do longer waits go with lower satisfaction scores?", match: "Scatter" },
            ],
            explanation: "Choose the chart that fits the question you are answering. A pie only works for the parts of one whole, with no more than five or six slices.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What opens automatically when you insert a chart in Word?",
            options: [
              "A file browser to import chart data from a CSV file",
              "A small spreadsheet editor where you enter the chart data",
              "A wizard that asks you to choose colors and fonts",
              "The Format Cells dialog from Microsoft Excel"
            ],
            correctIndex: 1,
            explanation: "Word opens a small embedded spreadsheet holding the chart's data, prefilled with sample values. Replace them with your own and the chart redraws immediately. That data is stored inside the Word file.",
            optionRationales: [
              "Word does not prompt for a CSV. You can paste data into the embedded sheet, but no file browser opens.",
              "Correct. A small spreadsheet window opens with sample data for you to replace.",
              "There is no color-and-font wizard. You pick the chart type first, then style it afterwards from the Chart Design tab.",
              "Format Cells is an Excel dialog for number formatting. Inserting a chart in Word does not open it."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file. It holds a small table of numbers but no chart."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Below the table, insert a Clustered Column chart and replace the sample data with the numbers from the table.",
          "Delete the extra sample column in the data window so only your data shows. Close the window.",
          "Give the chart a title that says what it shows, and add a vertical axis title.",
          "Switch Row/Column, compare the two versions, and keep the one that answers the question in the paragraph above the table. Write one sentence explaining your choice.",
          "Change the chart to a Line chart, then back to Clustered Column. Decide which suits the data better and keep it.",
          "Add data labels and apply a chart style and color set.",
          "Use Chart Filters to hide one month, then show it again.",
          "Add alt text that states the main finding, not just \"a chart\"."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Quarterly Visits Report.docx",
        url: "/practice/word/inserting-charts/Lakeside%20Quarterly%20Visits%20Report.docx"
      }
    ]
  },
  {
    slug: "mail-merge-basics",
    title: "Mail Merge Basics",
    description: "Learn how to use Mail Merge in Word to automatically generate personalized letters, envelopes, and labels from a data source.",
    objectives: [
      "Explain the roles of the main document and the data source",
      "Run a mail merge from start to finish using the Mailings tab",
      "Preview merged results and catch data problems before printing",
      "Judge when mail merge saves time and when it is overkill"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/hTVSaei6mjs",
    sections: [
      {
        heading: "One letter, many recipients, no retyping",
        blocks: [
          {
            type: "scenario",
            role: "You handle recall notices at Lakeside Medical Associates.",
            text: "Two hundred and forty patients are due for an annual visit. Each needs a letter with their name, address, and appointment date. Typed individually, that is two full days of work and a guarantee that at least one letter carries the wrong name.",
            task: "Produce all 240 personalized letters from one template and one list, in about fifteen minutes."
          },
          {
            type: "paragraph",
            text: "Mail merge combines two things. The main document is the letter — everything that stays the same, plus merge fields marking where personal data belongs. The data source is the list — a Word table, an Excel sheet, or Outlook contacts — with one row per recipient and one column per field. Merging produces one output letter per row."
          },
          {
            type: "paragraph",
            text: "Most merge failures are data problems, not Word problems. Your data source needs a clean header row where every column has a distinct name, no blank rows in the middle, and consistent formatting — because whatever is in the cell is what appears in the letter. A date stored as text as '3/4' will print as '3/4', not as March 4."
          },
          {
            type: "worked-example",
            title: "Producing 240 recall letters",
            task: "Merge a recall letter template with a patient list, verifying the output before anything reaches the printer.",
            steps: [
              {
                move: "Prepare the data source first, and open it to check it.",
                why: "The merge inherits every flaw in the list. Confirm one header row, distinct column names, no blank rows, and dates formatted the way they should appear. Fixing this after generating 240 letters means generating them again."
              },
              {
                move: "Mailings > Start Mail Merge > Letters, then Select Recipients > Use an Existing List.",
                why: "This binds the letter to the data. Choosing Letters as the type tells Word to produce one page per record, as opposed to labels or envelopes, which lay out several records per sheet."
              },
              {
                move: "Insert merge fields where personal data belongs, including the address block.",
                why: "Fields appear in chevrons as «FirstName». Use Address Block rather than assembling address lines from individual fields — it handles missing second address lines correctly instead of leaving a blank line in the middle of the address."
              },
              {
                move: "Click Preview Results and step through several records, including the last one.",
                why: "This is the step that catches everything: a missing surname, a date that came through as a serial number, a patient whose name overflows the line. Check the first, a few in the middle, and the last — the last record is where truncated data sources reveal themselves."
              },
              {
                move: "Finish & Merge > Edit Individual Documents, not straight to print.",
                why: "This produces a single document containing all 240 letters, which you can scroll and check before committing paper. Printing directly from the merge means the first sign of a problem is a stack of wrong letters."
              }
            ],
            result: "240 verified personalized letters produced in one pass, checked before printing.",
            takeaway: "Clean the data first, preview several records including the last, and merge to a document before merging to the printer."
          },
          {
            type: "callout",
            variant: "warning",
            text: "A merged recall letter contains patient names and appointment details. Merge output is protected information: do not leave the merged document on a shared drive, do not email it as one file to anyone, and shred any misprints rather than binning them. The convenience of generating 240 letters at once is also the risk of exposing 240 patients at once."
          }
        ]
      },
      {
        heading: "How mail merge works",
        blocks: [
          {
            type: "paragraph",
            text: "Mail merge combines two files:"
          },
          {
            type: "list",
            items: [
              "**The main document:** the letter, envelope or label with fixed text and placeholders called merge fields.",
              "**The data source:** a list with one row per person and one column per piece of information, such as First_Name, Street or Visit_Date. An Excel sheet works well."
            ]
          },
          {
            type: "paragraph",
            text: "Word makes one copy of the main document for each row of the data source, filling in the fields."
          },
          {
            type: "tip",
            text: "Check the data source before you start. The first row must hold the column headings, there should be no blank rows, and every column should hold one kind of information. Most merge problems come from the list, not from Word."
          }
        ]
      },
      {
        heading: "Step 1: Start the merge",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Open or write the letter that will be your main document.",
              "Go to Mailings › Start Mail Merge and choose Letters. Other choices include E-mail Messages, Envelopes and Labels."
            ]
          },
          {
            type: "paragraph",
            text: "If you prefer a guided version, Mailings › Start Mail Merge › Step-by-Step Mail Merge Wizard walks you through the same steps in a pane."
          }
        ]
      },
      {
        heading: "Step 2: Choose the recipients",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click Select Recipients › Use an Existing List.",
              "Find the Excel workbook and click Open.",
              "Pick the sheet that holds the list. Leave First row of data contains column headers checked. Click OK."
            ]
          },
          {
            type: "paragraph",
            text: "Click Edit Recipient List to see the rows. Clear a checkbox to leave someone out, or use Sort and Filter to merge only certain rows, such as everyone in one town."
          }
        ]
      },
      {
        heading: "Step 3: Insert merge fields",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click where a piece of information should appear.",
              "Choose a field from the Write & Insert Fields group (see the list below).",
              "Fields appear in the letter in chevrons, such as «Visit_Date». Leave a space between fields and the words around them, just as you would type normally."
            ]
          },
          {
            type: "list",
            items: [
              "**Address Block** inserts the whole name and address in a standard layout.",
              "**Greeting Line** inserts \"Dear\" and a name in the format you choose.",
              "**Insert Merge Field** inserts any single column, such as Visit_Date."
            ]
          },
          {
            type: "paragraph",
            text: "**Rules › If...Then...Else** inserts text that changes based on the data. For example: if the Plan column says Gold, insert \"Your inspection is free\"; otherwise insert \"Your inspection costs $95.\""
          }
        ]
      },
      {
        heading: "Step 4: Preview the results",
        blocks: [
          {
            type: "paragraph",
            text: "Click Preview Results. The chevrons are replaced by real data from the first row. Use the arrows beside it to step through recipients, or Find Recipient to check a particular person. Look for missing spaces, odd capitalization and blank lines where data was empty."
          }
        ]
      },
      {
        heading: "Step 5: Finish the merge",
        blocks: [
          {
            type: "paragraph",
            text: "Click Finish & Merge and choose:"
          },
          {
            type: "list",
            items: [
              "**Edit Individual Documents** to create a new document with every letter, one after another, which you can check and edit before printing. This is the safest choice.",
              "**Print Documents** to send the letters straight to the printer.",
              "**Send Email Messages** to send each copy as an email through Outlook, using an email column from your data source."
            ]
          },
          {
            type: "paragraph",
            text: "Save the main document. Its connection to the data source is saved with it, so you can run the same merge again next time."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Run a mail merge",
            prompt: "Put the mail merge steps in order.",
            items: [
              { id: "a", text: "Start the merge and choose the document type" },
              { id: "b", text: "Choose the recipient list" },
              { id: "c", text: "Insert merge fields into the letter" },
              { id: "d", text: "Preview the results" },
              { id: "e", text: "Finish the merge" },
            ],
            explanation: "Always preview before finishing. One wrong field shows up in every letter.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is the role of the data source in a Mail Merge?",
            options: [
              "It stores the letter template with the merge fields",
              "It contains the list of recipients and their personalized information",
              "It controls the page layout and print settings",
              "It defines the styles and themes applied to each letter"
            ],
            correctIndex: 1,
            explanation: "The data source is the list — one row per recipient, one column per field. The main document holds the letter and the merge fields. Word combines them to produce one output letter per row of the data source.",
            optionRationales: [
              "That describes the main document, which holds the letter text and the field placeholders.",
              "Correct. The data source is the recipient list, with one row per person and one column per piece of information.",
              "Page layout and print settings belong to the main document and the print dialog, not to the data source.",
              "Styles and themes come from the main document. The data source supplies only content."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download both practice files: the letter and the recipient list."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the recipient list in Excel and find the one problem that would break the merge, such as a blank row or a missing heading. Fix it, save and close it.",
          "Open the letter and start a Letters mail merge using the recipient list.",
          "Replace the address placeholder with an Address Block and the greeting placeholder with a Greeting Line that uses the first name only.",
          "Replace the date placeholder with the visit date field.",
          "Add an If...Then...Else rule after the first paragraph that says one sentence to patients with Member set to Yes and a different sentence to everyone else.",
          "Preview the results and step through every recipient. Fix any spacing problem around the fields.",
          "Filter the recipient list so only people in one ZIP code are included.",
          "Finish the merge with Edit Individual Documents and count the letters. Save the main document."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Checkup Letter.docx",
        url: "/practice/word/mail-merge-basics/Lakeside%20Checkup%20Letter.docx"
      },
      {
        name: "Lakeside Checkup List.xlsx",
        url: "/practice/word/mail-merge-basics/Lakeside%20Checkup%20List.xlsx"
      }
    ]
  }
];
