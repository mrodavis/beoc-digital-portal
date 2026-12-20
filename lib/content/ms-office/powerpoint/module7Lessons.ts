import { Lesson } from "@/types/lesson";

export const powerpointModule7Lessons: Lesson[] = [
  {
    slug: "inserting-tables",
    title: "Inserting Tables",
    description: "Learn how to create and insert tables in PowerPoint, add and remove rows and columns, merge cells, and apply table styles to organize data clearly.",
    objectives: [
      "Insert and format a table on a slide",
      "Navigate a table and add rows efficiently",
      "Use table style options to aid reading",
      "Judge when a table belongs on a slide at all"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/P9EIqRqZAEA",
    sections: [
      {
        heading: "Most tables do not belong on a slide",
        blocks: [
          {
            type: "scenario",
            role: "You present budget figures at Lakeside Medical Associates.",
            text: "You paste a twelve-column, thirty-row table from Excel onto a slide. At the back of the room it is a gray texture. Nobody reads a single figure, and the two numbers that actually mattered are lost among four hundred that did not.",
            task: "Put the few figures that matter on the slide, and give the full table out as a handout."
          },
          {
            type: "paragraph",
            text: "A slide is glanced at from a distance. A table with more than about five columns and six rows exceeds what that allows. If the audience needs the full data set, it belongs in a handout or an appendix — and the slide should carry the three numbers your point actually rests on."
          },
          {
            type: "tip",
            text: "Banded rows are the highest-value table formatting on a slide: alternating shading lets the eye track across a row without losing its place, which matters much more at a distance than up close. Turn on Header Row as well, so the labels are visibly distinct from the data."
          }
        ]
      },
      {
        heading: "Does this belong in a table on a slide?",
        blocks: [
          {
            type: "paragraph",
            text: "A slide table should hold only a few rows and columns that people can read from across the room, and it should support one point. If the audience needs to study dozens of numbers, give them a handout and put the two or three numbers that matter on the slide."
          }
        ]
      },
      {
        heading: "Insert a table",
        blocks: [
          {
            type: "list",
            items: [
              "In a content placeholder, click the Insert Table icon, set the number of columns and rows, and click OK.",
              "Or go to Insert › Table and drag across the grid, or choose Insert Table for exact numbers."
            ]
          },
          {
            type: "paragraph",
            text: "Type in the first cell, then press Tab to move to the next cell and Shift+Tab to go back. Tab in the last cell adds a new row."
          }
        ]
      },
      {
        heading: "Change rows and columns",
        blocks: [
          {
            type: "paragraph",
            text: "Click in a cell and use the Layout tab (the one beside Table Design):"
          },
          {
            type: "list",
            items: [
              "**Insert Above, Insert Below, Insert Left, Insert Right** add rows or columns.",
              "**Delete** removes columns, rows or the whole table.",
              "**Merge Cells** joins selected cells, for a heading that spans columns; **Split Cells** divides one.",
              "**Distribute Rows** and **Distribute Columns** make sizes equal; Height and Width set exact sizes.",
              "**Alignment** buttons place text left, center or right, and at the top, middle or bottom of each cell.",
              "**Cell Margins** controls the space between text and borders."
            ]
          },
          {
            type: "paragraph",
            text: "Drag a column's border to resize it, or double-click it to fit the contents."
          }
        ]
      },
      {
        heading: "Style the table",
        blocks: [
          {
            type: "paragraph",
            text: "On the Table Design tab, point at styles in the Table Styles gallery to preview them, and click one. Styles follow the theme colors. Use Table Style Options to turn on a Header Row, Total Row, Banded Rows or a First Column that stands out. Shading, Borders and Effects change selected cells."
          },
          {
            type: "paragraph",
            text: "For readability, use a strong header row, plenty of space, and large enough text. Bold or color only the cells you will talk about."
          }
        ]
      },
      {
        heading: "Bring a table in from Excel",
        blocks: [
          {
            type: "paragraph",
            text: "Copy the cells in Excel and paste them on the slide. The Paste Options button offers Use Destination Styles (matches the deck), Keep Source Formatting, Embed (an Excel object you double-click to edit in Excel), Picture or Keep Text Only. Copy only the rows and columns you need; trimming a big table before you paste is easier than after."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Table on a slide or not?",
            prompt: "Sort each set of figures.",
            buckets: [
              { id: "slide", label: "A simple table on the slide" },
              { id: "handout", label: "A handout or a chart instead" },
            ],
            items: [
              { id: "a", text: "Three clinics and their visit counts this month", bucket: "slide" },
              { id: "b", text: "Twelve months of figures for eight departments", bucket: "handout" },
              { id: "c", text: "A trend in visits over two years", bucket: "handout" },
              { id: "d", text: "Two plans compared on four features", bucket: "slide" },
            ],
            explanation: "Most tables don't belong on a slide. Keep slide tables small, and put large data in a handout or turn it into a chart.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What happens when you press Tab in the last cell of a table?",
            options: [
              "The table is deselected",
              "A new column is inserted to the right",
              "The cursor moves back to the first cell",
              "A new row is added at the bottom of the table"
            ],
            correctIndex: 3,
            explanation: "Tab in the last cell adds a new row and moves the cursor into it, so you can keep typing without deciding the row count in advance.",
            optionRationales: [
              "The table stays selected and active.",
              "Tab never adds columns; columns are added from the Table Layout tab.",
              "That is what Ctrl+Home does. Tab moves forward.",
              "Correct. A new row is added at the bottom and the cursor moves into it."
            ]
          },
          {
            type: "knowledge-check",
            question: "Which Table Style Option emphasizes alternating rows with different shading?",
            options: [
              "Header Row",
              "Total Row",
              "Banded Rows",
              "First Column"
            ],
            correctIndex: 2,
            explanation: "Banded Rows applies alternating shading to rows, which helps the eye track across a row — particularly valuable when the table is being read from a distance.",
            optionRationales: [
              "Header Row formats the first row distinctly as column labels.",
              "Total Row emphasizes a summary row at the bottom.",
              "Correct. Banded Rows shades alternate rows to aid horizontal tracking.",
              "First Column emphasizes the leftmost column, usually the row labels."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Slide 2 lists four departments and their numbers as plain text. Replace it with a table: one header row and one row per department.",
          "Add a column at the right for \"Change from last year\" and fill it in from the notes on the slide.",
          "Apply a table style with a header row and banded rows, and center the numbers.",
          "Add a row at the top, merge its cells, and type a one-line title that states the main point.",
          "Slide 3 has a table with twelve months and five measures, far too much to read. Cut it down to the three rows and columns that support the slide's title, and move the full version to the speaker notes as a sentence pointing to the handout.",
          "Highlight the one cell you would talk about with a fill color, and check the slide in Slide Show view from across the room."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Department Numbers.pptx",
        url: "/practice/powerpoint/inserting-tables/Lakeside%20Department%20Numbers.pptx"
      }
    ]
  },
  {
    slug: "inserting-charts",
    title: "Inserting Charts",
    description: "Learn how to insert charts into PowerPoint, choose the right chart type, edit chart data, and format your chart to communicate information visually.",
    objectives: [
      "Insert a chart and edit its underlying data",
      "Choose a chart type that answers the audience's question",
      "Simplify a chart so it reads from the back of a room",
      "Update a chart when the source figures change"
    ],
    duration: "11 min",
    videoUrl: "https://www.youtube.com/embed/cBpu_mdtu4s",
    sections: [
      {
        heading: "A presentation chart needs to be simpler than a report chart",
        blocks: [
          {
            type: "scenario",
            role: "You present spending trends at Lakeside Medical Associates.",
            text: "You paste the chart from your Excel report: eight series, gridlines, a legend on the right, and axis labels at nine point. In the report, where a reader can study it, it works. Projected, it is a colored tangle.",
            task: "Rebuild the chart for a glance from six meters away, not for a reader at a desk."
          },
          {
            type: "paragraph",
            text: "A report chart is read; a presentation chart is glanced at. That difference means fewer series — two or three, not eight — larger type, no gridlines, and direct labels on the lines rather than a legend the eye has to travel to and match by color."
          },
          {
            type: "table",
            caption: "Choosing a chart type",
            columns: [
              "The question",
              "Chart"
            ],
            rows: [
              [
                "How did this change over time?",
                "Line"
              ],
              [
                "How do these categories compare?",
                "Column or bar"
              ],
              [
                "What share of the whole is each part?",
                "Pie, five or fewer slices"
              ],
              [
                "Are these two measures related?",
                "Scatter"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "Start a column chart's value axis at zero. Readers judge bar length, so a truncated axis makes a small difference look dramatic. Presenting a misleading chart damages your credibility even when the distortion was accidental — and it usually is."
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
              "Click the Insert Chart icon in a content placeholder, or go to Insert › Chart.",
              "Choose a type and style and click OK. A spreadsheet window titled Chart in Microsoft PowerPoint opens with sample data.",
              "Type your labels and numbers over the sample data. Drag the corner of the blue outline to include more or fewer rows and columns, and delete sample rows you do not need.",
              "Close the spreadsheet window."
            ]
          },
          {
            type: "paragraph",
            text: "To change the numbers later, select the chart and click Chart Design › Edit Data."
          }
        ]
      },
      {
        heading: "Pick the chart for the question",
        blocks: [
          {
            type: "table",
            columns: [
              "Question",
              "Chart"
            ],
            rows: [
              [
                "Which is biggest?",
                "Column or bar"
              ],
              [
                "How did it change over time?",
                "Line"
              ],
              [
                "What share of the whole?",
                "Pie with five or fewer slices"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Chart Design › Change Chart Type switches types without re-entering data."
          }
        ]
      },
      {
        heading: "Make it readable from the back of the room",
        blocks: [
          {
            type: "paragraph",
            text: "A chart on a slide has seconds, not minutes, to make its point. Simplify it:"
          },
          {
            type: "list",
            items: [
              "Use the plus button (Chart Elements) to turn off gridlines and the legend when labels already identify the data, and turn on data labels for the few values that matter.",
              "Make text large: select the chart and increase the font size on the Home tab.",
              "Give the chart a title, or use the slide title, that states the finding.",
              "Use one bright color for the item you are talking about and a neutral color for the rest; select a single column and change its fill on the Format tab."
            ]
          }
        ]
      },
      {
        heading: "Style and layout",
        blocks: [
          {
            type: "paragraph",
            text: "Chart Styles (the brush button) and Change Colors apply coordinated looks that follow the theme. Quick Layout rearranges titles, labels and legend in one click. Chart Filters (the funnel button) hides series or categories without deleting the data."
          }
        ]
      },
      {
        heading: "Update a chart",
        blocks: [
          {
            type: "paragraph",
            text: "If the numbers change, click Edit Data and type the new values; the chart redraws. If you paste a chart from Excel and choose a linked paste option, Chart Design › Refresh Data pulls in changes from the workbook."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Pick the chart for the room",
            prompt: "Match each question to the best chart type.",
            items: [
              { id: "a", text: "Which clinic is busiest?", match: "Column or bar" },
              { id: "b", text: "How did visits change over the year?", match: "Line" },
              { id: "c", text: "What share of patients use each insurance type?", match: "Pie, five or fewer slices" },
              { id: "d", text: "Do longer waits go with lower ratings?", match: "Scatter" },
            ],
            explanation: "A presentation chart needs to be simpler than a report chart: one message, large labels, and no clutter.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which chart type is best suited for showing a trend over a period of time?",
            options: [
              "Pie",
              "Column",
              "Line",
              "Scatter"
            ],
            correctIndex: 2,
            explanation: "A line chart shows change over a continuous period. The connecting line is read as continuity, which makes the shape of the trend immediately visible.",
            optionRationales: [
              "Pie charts show composition at one moment and cannot express change over time.",
              "Column charts compare discrete categories well and can show time, but a line expresses a continuous trend more directly.",
              "Correct. Line charts show trends over time.",
              "Scatter charts show the relationship between two measures rather than a trend over time."
            ]
          },
          {
            type: "knowledge-check",
            question: "How do you update the data in a chart after it has been inserted?",
            options: [
              "Delete the chart and insert a new one",
              "Right-click the chart and select Edit Data",
              "Use the Format tab to enter new values",
              "Double-click the chart legend"
            ],
            correctIndex: 1,
            explanation: "Right-clicking the chart and choosing Edit Data opens the embedded worksheet holding the chart's values. Change them there and the chart redraws immediately.",
            optionRationales: [
              "Deleting and rebuilding discards all your formatting for no reason.",
              "Correct. Edit Data opens the underlying worksheet.",
              "The Format tab styles the chart's appearance; it does not hold the values.",
              "Double-clicking the legend opens legend formatting options."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation. Slide 3 holds the numbers you need in its notes."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "On slide 3, insert a clustered column chart and enter the numbers from the speaker notes, deleting any leftover sample data.",
          "Change the slide title so it states the main finding the chart shows.",
          "Remove the gridlines and legend, add data labels, and make all chart text at least 18 points.",
          "Color the one column you will talk about in a bright theme color and the others in gray.",
          "One number was entered wrong. The speaker notes say which. Fix it with Edit Data.",
          "Change the chart to a bar chart, compare, and keep the one that reads better.",
          "Make the chart build one column at a time with a Wipe animation set to By Category."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Spending Talk.pptx",
        url: "/practice/powerpoint/inserting-charts/Lakeside%20Spending%20Talk.pptx"
      }
    ]
  },
  {
    slug: "using-smartart",
    title: "Using SmartArt",
    description: "Learn how to insert SmartArt graphics, choose the right layout for your content, add and edit text, and apply styles to create professional diagrams.",
    objectives: [
      "Insert SmartArt and choose a category that fits the relationship",
      "Add and reorder items using the Text Pane",
      "Convert bullet lists into SmartArt",
      "Recognize when SmartArt clarifies and when it merely decorates"
    ],
    duration: "9 min",
    videoUrl: "https://www.youtube.com/embed/JAa9U3YGbKw",
    sections: [
      {
        heading: "SmartArt is only useful when the shape means something",
        blocks: [
          {
            type: "scenario",
            role: "You present the referral process at Lakeside Medical Associates.",
            text: "Six sequential steps as bullets read as six equal items. The same six in a Process graphic show direction, order, and where the flow branches — the structure becomes visible rather than merely stated.",
            task: "Choose the SmartArt category that matches the actual relationship in your content."
          },
          {
            type: "paragraph",
            text: "SmartArt builds a diagram from text you type, keeping every element aligned and consistently styled. Its value is that the layout carries meaning — but only if you choose the category that matches your content's real structure. A Cycle graphic applied to a linear process tells the audience something untrue."
          },
          {
            type: "table",
            caption: "SmartArt categories",
            columns: [
              "Category",
              "Shows",
              "Use for"
            ],
            rows: [
              [
                "Process",
                "A sequence with direction",
                "Steps in a workflow"
              ],
              [
                "Cycle",
                "A repeating loop",
                "A process that genuinely returns to its start"
              ],
              [
                "Hierarchy",
                "Levels of reporting or containment",
                "Org charts, classification"
              ],
              [
                "Relationship",
                "Connection between items",
                "Overlaps, opposing forces"
              ],
              [
                "Matrix",
                "Parts of a whole in quadrants",
                "Two-axis categorization"
              ],
              [
                "List",
                "Grouped items, no sequence",
                "Bullets that need visual grouping"
              ]
            ]
          },
          {
            type: "tip",
            text: "Type in the Text Pane rather than clicking each shape. Enter adds an item, Tab demotes it, Shift+Tab promotes it — and SmartArt re-lays out and resizes everything automatically. Building a diagram this way takes a fraction of the time of positioning shapes by hand."
          }
        ]
      },
      {
        heading: "Choose a SmartArt category",
        blocks: [
          {
            type: "paragraph",
            text: "SmartArt turns a list into a diagram that shows how the items relate. Pick the category that matches the relationship:"
          },
          {
            type: "table",
            columns: [
              "Category",
              "Shows"
            ],
            rows: [
              [
                "List",
                "Items with no particular order"
              ],
              [
                "Process",
                "Steps in order"
              ],
              [
                "Cycle",
                "Steps that repeat"
              ],
              [
                "Hierarchy",
                "Reporting lines or levels, such as an organization chart"
              ],
              [
                "Relationship",
                "How items connect or overlap"
              ],
              [
                "Matrix",
                "Items in four quadrants"
              ],
              [
                "Pyramid",
                "Levels that build on each other"
              ],
              [
                "Picture",
                "Any of the above with pictures"
              ]
            ]
          }
        ]
      },
      {
        heading: "Insert SmartArt",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click the SmartArt icon in a content placeholder, or go to Insert › SmartArt.",
              "Choose a category on the left and a layout in the middle. A description appears on the right.",
              "Click OK."
            ]
          },
          {
            type: "paragraph",
            text: "To start from an existing list, select it and click Home › Convert to SmartArt."
          }
        ]
      },
      {
        heading: "Type in the Text Pane",
        blocks: [
          {
            type: "paragraph",
            text: "Click the small arrow on the left edge of the graphic to open the Text Pane, which works like a bulleted list:"
          },
          {
            type: "list",
            items: [
              "Type to fill in a shape.",
              "Press Enter for a new shape at the same level.",
              "Press Tab to demote an item (it becomes a sub-item or a lower box in a hierarchy) and Shift+Tab to promote it.",
              "Delete a line to delete its shape."
            ]
          },
          {
            type: "paragraph",
            text: "You can also click a shape and type directly in it."
          }
        ]
      },
      {
        heading: "Add, move and rearrange shapes",
        blocks: [
          {
            type: "paragraph",
            text: "On the SmartArt Design tab:"
          },
          {
            type: "list",
            items: [
              "**Add Shape** adds a shape after, before, above or below the selected one.",
              "**Promote** and **Demote** change a shape's level.",
              "**Move Up** and **Move Down** change its position in the order.",
              "**Right to Left** flips the direction of the layout."
            ]
          }
        ]
      },
      {
        heading: "Change the layout, colors and style",
        blocks: [
          {
            type: "paragraph",
            text: "Point at layouts in the Layouts gallery on the SmartArt Design tab to try them; your text moves into the new design. Change Colors applies a color scheme from the theme, and SmartArt Styles adds effects such as subtle shadows or 3-D. Reset Graphic removes formatting changes you made by hand."
          }
        ]
      },
      {
        heading: "When SmartArt is the wrong tool",
        blocks: [
          {
            type: "paragraph",
            text: "SmartArt shapes shrink their text to fit, so a diagram with long sentences in each box becomes unreadable. Keep the words in each shape short. If the items have no real relationship, a simple list is clearer. Convert › Convert to Text, on the SmartArt Design tab, turns a graphic back into a list."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Choose the SmartArt category",
            prompt: "Match each content type to the SmartArt category.",
            items: [
              { id: "a", text: "Steps in a workflow", match: "Process" },
              { id: "b", text: "A process that returns to its start", match: "Cycle" },
              { id: "c", text: "An org chart", match: "Hierarchy" },
              { id: "d", text: "Items in four quadrants", match: "Matrix" },
              { id: "e", text: "Levels that build on each other", match: "Pyramid" },
            ],
            explanation: "SmartArt only helps when the shape means something. If the items have no order or relationship, a plain list works better.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which SmartArt category is most appropriate for showing the steps in a workflow?",
            options: [
              "Cycle",
              "Hierarchy",
              "Process",
              "Matrix"
            ],
            correctIndex: 2,
            explanation: "Process graphics show a sequence with direction, which is exactly what a workflow is. The arrows communicate order — something a bulleted list cannot do.",
            optionRationales: [
              "Cycle shows a repeating loop returning to its start, which misrepresents a linear workflow.",
              "Hierarchy shows levels of reporting or containment, as in an org chart.",
              "Correct. Process graphics show sequential steps with direction.",
              "Matrix shows parts of a whole arranged in quadrants."
            ]
          },
          {
            type: "knowledge-check",
            question: "How do you add a new item to a SmartArt graphic using the Text Pane?",
            options: [
              "Click Insert → Shape",
              "Press Enter in the Text Pane to create a new bullet",
              "Drag a shape from the Format tab",
              "Type directly in the slide title"
            ],
            correctIndex: 1,
            explanation: "In the Text Pane, pressing Enter creates a new bullet and SmartArt adds a corresponding shape, re-laying out the whole graphic automatically.",
            optionRationales: [
              "Insert > Shape adds a free shape to the slide, which is not part of the SmartArt graphic.",
              "Correct. Enter in the Text Pane adds an item and SmartArt creates the shape for it.",
              "Shapes cannot be dragged in from the Format tab.",
              "The slide title is a separate placeholder and has no connection to the SmartArt."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Convert the list of steps on slide 2 into a Process SmartArt graphic. Try three process layouts and keep the clearest one.",
          "Using the Text Pane, add a missing step in the right place, and move one step that is out of order with Move Up or Move Down.",
          "On slide 3, insert a Hierarchy graphic for the people listed in the notes, with the practice manager at the top. Use Tab and Shift+Tab to set the levels.",
          "Add one more person below a manager with Add Shape.",
          "Apply a color scheme and a SmartArt style to both graphics so they match.",
          "Convert the long list on slide 4 to a SmartArt graphic and watch the text shrink. Shorten each item to a few words until it reads well, or convert it back to text if a list is clearer, and explain your choice."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Onboarding Steps.pptx",
        url: "/practice/powerpoint/using-smartart/Lakeside%20Onboarding%20Steps.pptx"
      }
    ]
  }
];
