import { Lesson } from "@/types/lesson";

export const wordModule6Lessons: Lesson[] = [
  {
    slug: "page-layout",
    title: "Page Layout",
    description: "Learn how to adjust margins, orientation, paper size, and use the Page Setup dialog box in Microsoft Word.",
    objectives: [
      "Set margins, orientation, and paper size for a specific purpose",
      "Explain when landscape orientation is genuinely the right choice",
      "Use the Page Setup dialog for settings not on the Ribbon",
      "Account for binding and hole-punching when setting margins"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/OH3ZYob9120",
    sections: [
      {
        heading: "Margins are a reading decision",
        blocks: [
          {
            type: "scenario",
            role: "You are producing the staff handbook at Lakeside Medical Associates.",
            text: "To save paper you set every margin to half an inch. The handbook is then three-hole punched for binders, and the punch removes the first character of every line on odd pages. Sixty pages, reprinted.",
            task: "Set margins for how the document will physically be used, not only for how it looks on screen."
          },
          {
            type: "paragraph",
            text: "Margins do three jobs: they leave room for hands and binding, they give the eye a rest at the end of each line, and they control line length. Very wide text is genuinely harder to read, because the eye loses its place traveling back to the start of the next line. The one-inch default is a reasonable compromise for most documents, not an arbitrary number."
          },
          {
            type: "paragraph",
            text: "Orientation should follow the content. Portrait suits text, because it produces comfortable line lengths. Landscape suits wide tables, timelines, and charts that do not fit across a portrait page. A landscape page of body text has lines so long they are tiring to read — if you are reaching for landscape to fit text, the real fix is usually columns."
          },
          {
            type: "table",
            caption: "Margin settings by purpose",
            columns: [
              "Purpose",
              "Setting",
              "Note"
            ],
            rows: [
              [
                "Standard letter or report",
                "1 inch on all sides",
                "Word's default; safe for any printer"
              ],
              [
                "Bound or hole-punched",
                "Gutter margin 0.5 in, left",
                "Page Setup > Margins > Gutter adds extra space on the binding edge, on top of the regular margin"
              ],
              [
                "Double-sided binding",
                "Mirror margins",
                "Inside margins face each other so binding space lands correctly on both sides"
              ],
              [
                "Maximum content per page",
                "0.5 in",
                "Only for documents that stay flat and unbound"
              ]
            ]
          },
          {
            type: "tip",
            text: "Almost every printer has an unprintable edge, typically a quarter inch. Margins narrower than that will have content clipped, regardless of what the screen shows. If you must go narrow, print one test page before running the job."
          }
        ]
      },
      {
        heading: "Margins",
        blocks: [
          {
            type: "paragraph",
            text: "Margins are the empty borders between the text and the edge of the paper. Go to Layout › Margins and choose a preset:"
          },
          {
            type: "table",
            columns: [
              "Preset",
              "Top and bottom",
              "Left and right",
              "Good for"
            ],
            rows: [
              [
                "Normal",
                "1 inch",
                "1 inch",
                "Most letters, reports and forms"
              ],
              [
                "Narrow",
                "0.5 inch",
                "0.5 inch",
                "Fitting a table or schedule on one page"
              ],
              [
                "Moderate",
                "1 inch",
                "0.75 inch",
                "A little more room without looking cramped"
              ],
              [
                "Wide",
                "1 inch",
                "2 inches",
                "Short documents, or leaving room for handwritten notes"
              ],
              [
                "Mirrored",
                "1 inch",
                "1.25 inside, 1 outside",
                "Two-sided documents bound like a book"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Check what your printer can handle before going below half an inch. Many printers cannot print right to the edge of the paper."
          }
        ]
      },
      {
        heading: "Custom margins and binding",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to Layout › Margins › Custom Margins. The Page Setup dialog box opens on the Margins tab.",
              "Type exact values for Top, Bottom, Left and Right.",
              "For a document that will be bound or hole-punched, set a Gutter. The gutter adds extra space on the binding side, so the binding or punch does not eat into the text.",
              "For two-sided printing, set Multiple pages to Mirror margins. The margins become Inside and Outside, and the gutter stays on the binding edge of both odd and even pages.",
              "Under Apply to, choose Whole document, or This point forward to change only the pages from the insertion point on.",
              "Click OK."
            ]
          }
        ]
      },
      {
        heading: "Orientation",
        blocks: [
          {
            type: "paragraph",
            text: "Layout › Orientation switches between Portrait (taller than wide) and Landscape (wider than tall). Portrait suits almost every text document. Landscape suits wide tables, schedules with many columns, certificates and slide-style handouts."
          },
          {
            type: "paragraph",
            text: "Orientation applies to the whole section. To turn only one page sideways, the page needs to be in its own section; the Breaks lesson shows how."
          }
        ]
      },
      {
        heading: "Paper size",
        blocks: [
          {
            type: "paragraph",
            text: "Layout › Size lists common sizes. Letter (8.5 by 11 inches) is standard in the United States and Legal is 8.5 by 14 inches. A4, slightly narrower and taller than Letter, is used in most other countries. More Paper Sizes at the bottom lets you type any size, such as 5 by 7 inches for a card."
          },
          {
            type: "paragraph",
            text: "Match the paper size to the paper actually in the printer, or the printer may scale the page or ask for different paper."
          }
        ]
      },
      {
        heading: "The Page Setup dialog box",
        blocks: [
          {
            type: "paragraph",
            text: "Click the small arrow at the bottom-right of the Page Setup group to open the full dialog box. Besides margins and paper, it has a Layout tab with two useful settings:"
          },
          {
            type: "list",
            items: [
              "**Vertical alignment** places the text at the top, center or bottom of the page. Center works well for a cover page or a short letter.",
              "**Headers and footers** distances and the Different first page option."
            ]
          },
          {
            type: "paragraph",
            text: "The Set As Default button at the bottom changes the settings for every new document you create. Use it only on your own computer, and only when you are sure."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Choose the margins",
            prompt: "Match each document to the margin setting it needs.",
            items: [
              { id: "a", text: "A standard letter or report", match: "1 inch on all sides" },
              { id: "b", text: "A document that will be hole-punched", match: "A 0.5-inch gutter on the left" },
              { id: "c", text: "A booklet printed on both sides and bound", match: "Mirror margins" },
              { id: "d", text: "A flyer that stays flat and needs room", match: "0.5-inch narrow margins" },
            ],
            explanation: "Margins decide how much fits on the page and how easy it is to read. Wider margins usually make a page easier to read.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which page orientation makes the page wider than it is tall?",
            options: [
              "Portrait",
              "Landscape",
              "Custom",
              "Letter"
            ],
            correctIndex: 1,
            explanation: "Landscape rotates the page so the long edge runs horizontally, making it wider than tall. It suits wide tables and charts; portrait suits body text because it produces more comfortable line lengths.",
            optionRationales: [
              "Portrait is the taller-than-wide default, right for most text documents.",
              "Correct. Landscape orients the page so it is wider than it is tall, which suits wide tables and charts.",
              "Custom refers to a user-defined paper size, not an orientation.",
              "Letter is a paper size, 8.5 by 11 inches. Size and orientation are independent settings."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, a staff handbook that will be printed on both sides and put in a binder."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Apply the Moderate margin preset, then open the margin settings and note the exact measurements it used.",
          "Set custom margins for binding: 1 inch top and bottom, 0.75 inch inside and outside, a 0.5-inch gutter, and Mirror margins.",
          "The cover page should have its text centered between top and bottom. Use the Page Setup dialog box to do that, then explain in one sentence why the other pages look strange now.",
          "Undo the vertical centering. Put the cover page in its own section (Layout › Breaks › Next Page after the cover), then center only the cover page.",
          "The equipment list table near the end is too wide. Put it in its own section and make only that section Landscape.",
          "Change the paper size to Legal, look at how the page count changes, then change it back to Letter."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Staff Handbook.docx",
        url: "/practice/word/page-layout/Lakeside%20Staff%20Handbook.docx"
      }
    ]
  },
  {
    slug: "indents-and-tabs",
    title: "Indents and Tabs",
    description: "Learn how to use the ruler, tab selector, and indentation tools to control paragraph layout in Microsoft Word.",
    objectives: [
      "Set first-line and hanging indents using the ruler and the Paragraph dialog",
      "Explain what a hanging indent is for and where it is required",
      "Set and clear tab stops, including decimal and right-aligned tabs",
      "Recognize why spaces are never a substitute for tabs or indents"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/FKD-qL7RyvI",
    sections: [
      {
        heading: "Never align with the space bar",
        blocks: [
          {
            type: "scenario",
            role: "You are compiling a reference list for a staff training packet at Lakeside Medical Associates.",
            text: "You align the second line of each reference with spaces until it looks right. You then change the font from Calibri to Times New Roman, and every alignment collapses, because the new font's space character is a different width. Forty references, all wrong.",
            task: "Use indents and tab stops, so alignment is a property of the paragraph and survives every font change."
          },
          {
            type: "paragraph",
            text: "The distinction is worth stating plainly. A space is a character whose width depends on the font. An indent is a measured property of the paragraph. A tab stop is a defined position on the ruler. Indents and tab stops are exact and stable; spaces are approximate and break the moment anything changes."
          },
          {
            type: "paragraph",
            text: "A hanging indent puts the first line at the margin and indents every subsequent line. It is what citation styles require for reference lists, because it makes the author surnames line up down the left edge so a reader can scan them. Set it in Paragraph > Indentation > Special > Hanging, or by dragging the lower triangle on the ruler."
          },
          {
            type: "table",
            caption: "Tab stop types",
            columns: [
              "Type",
              "Aligns text",
              "Use for"
            ],
            rows: [
              [
                "Left",
                "Left edge at the stop",
                "Ordinary columns of text"
              ],
              [
                "Center",
                "Centered on the stop",
                "Column headings"
              ],
              [
                "Right",
                "Right edge at the stop",
                "Page numbers in a contents list"
              ],
              [
                "Decimal",
                "Decimal points at the stop",
                "Columns of currency or measurements"
              ],
              [
                "Bar",
                "Draws a vertical line",
                "A visual divider between columns"
              ]
            ]
          },
          {
            type: "tip",
            text: "Decimal tabs are the reason a column of prices lines up on the decimal point regardless of how many digits each number has. Click the tab selector at the left end of the ruler until it shows the decimal tab, then click on the ruler where the decimal points should sit."
          }
        ]
      },
      {
        heading: "Indents versus tabs",
        blocks: [
          {
            type: "paragraph",
            text: "An indent moves a whole paragraph, or part of it, away from the margin. A tab stop sets a point that the insertion point jumps to when you press Tab, so text can line up in columns within a line. Both replace pressing the spacebar to push text over. Spaces change width with the font, so text lined up with spaces falls out of line as soon as the font changes."
          }
        ]
      },
      {
        heading: "Read the indent markers on the ruler",
        blocks: [
          {
            type: "paragraph",
            text: "Turn on the ruler with View › Ruler. The markers at the left end of the ruler control the paragraph your insertion point is in:"
          },
          {
            type: "table",
            columns: [
              "Marker",
              "Shape",
              "Controls"
            ],
            rows: [
              [
                "First Line Indent",
                "Top triangle, pointing down",
                "Where the first line starts"
              ],
              [
                "Hanging Indent",
                "Bottom triangle, pointing up",
                "Where the second and later lines start"
              ],
              [
                "Left Indent",
                "Small rectangle under the triangles",
                "The whole paragraph; moves both triangles together"
              ],
              [
                "Right Indent",
                "Triangle at the right end",
                "Where every line ends"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Select several paragraphs first to adjust them all at once."
          }
        ]
      },
      {
        heading: "Indent a whole paragraph",
        blocks: [
          {
            type: "list",
            items: [
              "Click Increase Indent or Decrease Indent in the Paragraph group on the Home tab to move the paragraph half an inch at a time.",
              "Or drag the Left Indent rectangle on the ruler.",
              "For a block quotation, indent from both sides: drag the Left Indent and the Right Indent marker inward."
            ]
          }
        ]
      },
      {
        heading: "First-line and hanging indents",
        blocks: [
          {
            type: "paragraph",
            text: "A **first-line indent** starts the first line of each paragraph a little to the right, a traditional way of marking new paragraphs in books and letters."
          },
          {
            type: "paragraph",
            text: "A **hanging indent** does the opposite: the first line starts at the margin and the lines below it are indented. It is the required format for reference lists in MLA and APA style, and it makes alphabetical lists easy to scan."
          },
          {
            type: "paragraph",
            text: "The precise way to set either one:"
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Click in the paragraph, or select several.",
              "Click the small arrow at the bottom-right of the Paragraph group to open the Paragraph dialog box.",
              "Under Indentation, open Special and choose First line or Hanging.",
              "Type the distance in By, such as 0.5\", and click OK."
            ]
          },
          {
            type: "tip",
            text: "Pressing Tab at the start of a paragraph adds a first-line indent automatically. Press Backspace right away if you meant a tab character instead."
          }
        ]
      },
      {
        heading: "Set tab stops",
        blocks: [
          {
            type: "paragraph",
            text: "Word has a default tab stop every half inch. Custom tab stops let you choose exactly where text lines up and how."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Click the tab selector at the far left end of the ruler until it shows the type you want (see the table below).",
              "Click on the ruler where the stop should be. A tab marker appears.",
              "Press Tab before the text you want to line up at that stop."
            ]
          },
          {
            type: "table",
            columns: [
              "Tab stop",
              "Lines up"
            ],
            rows: [
              [
                "Left",
                "The text's left edge at the stop"
              ],
              [
                "Center",
                "The middle of the text on the stop"
              ],
              [
                "Right",
                "The text's right edge at the stop, good for page numbers or amounts at the margin"
              ],
              [
                "Decimal",
                "Numbers on their decimal point"
              ],
              [
                "Bar",
                "Draws a vertical line at the stop instead of positioning text"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "To move a tab stop, drag its marker. To remove one, drag it down off the ruler."
          }
        ]
      },
      {
        heading: "The Tabs dialog box and leaders",
        blocks: [
          {
            type: "paragraph",
            text: "For exact positions and dotted lines, open the Paragraph dialog box and click Tabs at the bottom."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Type a position, such as 6\".",
              "Choose the alignment.",
              "Choose a Leader: dots, dashes or a solid line that fills the space before the tab stop, as in a table of contents or a phone list.",
              "Click Set, then OK."
            ]
          },
          {
            type: "paragraph",
            text: "Clear and Clear All remove stops you no longer need."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Which tab stop?",
            prompt: "Match each tab stop type to what you would use it for.",
            items: [
              { id: "a", text: "Left", match: "Ordinary columns of text" },
              { id: "b", text: "Center", match: "Column headings" },
              { id: "c", text: "Right", match: "Page numbers in a contents list" },
              { id: "d", text: "Decimal", match: "Columns of prices lined up on the decimal point" },
              { id: "e", text: "Bar", match: "A vertical divider between columns" },
            ],
            explanation: "Use tab stops and indents to line things up, never the space bar. Spaces shift when the font changes.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is a hanging indent?",
            options: [
              "All lines of a paragraph are indented equally",
              "Only the first line is indented; remaining lines stay at the margin",
              "All lines except the first are indented",
              "The paragraph is indented from the right margin only"
            ],
            correctIndex: 2,
            explanation: "A hanging indent leaves the first line at the margin and indents all following lines. Reference lists use it so the author surnames align down the left edge and can be scanned quickly.",
            optionRationales: [
              "Indenting every line equally is a block indent, used for long quotations.",
              "That is a first-line indent, the traditional way to mark the start of a paragraph in continuous prose. A hanging indent is its mirror image.",
              "Correct. The first line sits at the margin and every subsequent line is indented.",
              "Indenting from the right is a right indent, which is usually combined with a left indent for block quotations."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file. Everything in it was lined up with spaces."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Turn on the ruler and Show/Hide ¶ so you can see what was used.",
          "Give the two body paragraphs a 0.5-inch first-line indent using the Paragraph dialog box.",
          "Indent the quotation 0.75 inch from both the left and right margins.",
          "Format the three references with a 0.5-inch hanging indent.",
          "The price list uses spaces between the item and its price. Replace the spaces with one tab each, then set a decimal tab stop at 5.5 inches so the prices line up on the decimal point.",
          "Format the after-hours phone list with a right tab stop at 6.5 inches and a dot leader.",
          "Center the three-part line at the bottom (Care, Respect, Privacy) with a center tab at 3.25 inches, then add a left tab and a right tab so the words sit at the left margin, the center and the right margin.",
          "Use the Tabs dialog box to clear all tab stops from the price list, then undo."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Training Packet Excerpt.docx",
        url: "/practice/word/indents-and-tabs/Lakeside%20Training%20Packet%20Excerpt.docx"
      }
    ]
  },
  {
    slug: "line-paragraph-spacing",
    title: "Line and Paragraph Spacing",
    description: "Learn how to adjust line spacing and paragraph spacing for professional document formatting.",
    objectives: [
      "Set line spacing and space before and after paragraphs",
      "Explain why blank paragraphs are a poor way to create vertical space",
      "Choose spacing appropriate to the document's purpose",
      "Use Keep with next to stop headings being stranded at the foot of a page"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/UjjwvppOzyU",
    sections: [
      {
        heading: "Press Enter twice and you have made a formatting problem",
        blocks: [
          {
            type: "scenario",
            role: "You are formatting a twelve-page policy document at Lakeside Medical Associates.",
            text: "You separate paragraphs by pressing Enter twice throughout. Your supervisor asks for slightly tighter spacing. There is no setting to change — the spacing is made of empty paragraphs, so you must find and delete a hundred and forty of them by hand, and some of them are now stranded at the tops of pages.",
            task: "Create vertical space with paragraph spacing settings, so it can be adjusted everywhere in one action."
          },
          {
            type: "paragraph",
            text: "Space Before and Space After are properties of a paragraph, set in the Paragraph dialog or under Layout > Spacing. Because they are properties, they can be changed globally — or built into a style, so every paragraph using that style updates at once. Blank paragraphs are content, and content has to be edited one instance at a time."
          },
          {
            type: "paragraph",
            text: "Empty paragraphs cause a second problem: they land at page boundaries. A blank paragraph pushed to the top of a page leaves an unexplained gap, and screen readers announce empty paragraphs, so a document padded this way is read aloud with meaningless pauses."
          },
          {
            type: "table",
            caption: "Spacing conventions",
            columns: [
              "Document",
              "Line spacing",
              "Paragraph spacing"
            ],
            rows: [
              [
                "Business letter",
                "Single",
                "6-12 pt after"
              ],
              [
                "Academic paper",
                "Double",
                "0 pt, first-line indent instead"
              ],
              [
                "Document for review",
                "1.5 lines",
                "Extra room for handwritten notes"
              ],
              [
                "Dense reference table",
                "Single",
                "Minimal — the structure does the separating"
              ]
            ]
          },
          {
            type: "tip",
            text: "Paragraph > Line and Page Breaks > Keep with next binds a paragraph to the one after it, so a heading can never be left alone at the bottom of a page. Setting it on your heading styles fixes the problem permanently across the whole document."
          }
        ]
      },
      {
        heading: "Line spacing and paragraph spacing",
        blocks: [
          {
            type: "paragraph",
            text: "Two different settings control vertical space:"
          },
          {
            type: "list",
            items: [
              "**Line spacing** is the space between the lines inside a paragraph.",
              "**Paragraph spacing** is the space added above or below a whole paragraph."
            ]
          },
          {
            type: "paragraph",
            text: "Both belong to the paragraph, so you only need to click in it, or select several paragraphs, before changing them. Using spacing settings instead of pressing Enter twice means you can tighten or loosen a whole document in one step."
          }
        ]
      },
      {
        heading: "Change line spacing",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click in the paragraph or select several.",
              "On the Home tab, click Line and Paragraph Spacing in the Paragraph group.",
              "Choose a value: 1.0 is single spacing, 2.0 is double spacing, and values in between add a little air."
            ]
          },
          {
            type: "paragraph",
            text: "Shortcuts: Ctrl+1 for single, Ctrl+5 for 1.5 lines, Ctrl+2 for double."
          }
        ]
      },
      {
        heading: "Add space before and after paragraphs",
        blocks: [
          {
            type: "paragraph",
            text: "The same menu has Add Space Before Paragraph and Remove Space After Paragraph, which add or remove a standard amount. For exact amounts, use the Layout tab: in the Paragraph group, type points in the Before and After boxes. Six points is about half a line of 12-point text."
          }
        ]
      },
      {
        heading: "Line Spacing Options",
        blocks: [
          {
            type: "paragraph",
            text: "Line and Paragraph Spacing › Line Spacing Options opens the Paragraph dialog box with every spacing setting:"
          },
          {
            type: "table",
            columns: [
              "Setting",
              "What it does"
            ],
            rows: [
              [
                "Before and After",
                "Space above and below the paragraph, in points"
              ],
              [
                "Single, 1.5 lines, Double",
                "Line spacing based on the font size"
              ],
              [
                "Multiple",
                "Any multiple of single spacing, such as 1.15 or 3"
              ],
              [
                "At least",
                "A minimum line height that grows for large text or pictures"
              ],
              [
                "Exactly",
                "A fixed line height that never changes, even if tall text gets cut off"
              ],
              [
                "Don't add space between paragraphs of the same style",
                "Removes paragraph spacing inside a run of list items or address lines"
              ]
            ]
          }
        ]
      },
      {
        heading: "Spacing for the whole document",
        blocks: [
          {
            type: "paragraph",
            text: "Design › Paragraph Spacing applies a preset to every paragraph in the document at once: No Paragraph Space, Compact, Tight, Open, Relaxed or Double. Point at each one to preview it. It is the fastest way to tighten or loosen an entire document."
          }
        ]
      },
      {
        heading: "Keep headings with their text",
        blocks: [
          {
            type: "paragraph",
            text: "The Line and Page Breaks tab of the Paragraph dialog box controls how paragraphs split across pages:"
          },
          {
            type: "list",
            items: [
              "**Widow/Orphan control** stops a single line of a paragraph from sitting alone at the top or bottom of a page. It is on by default.",
              "**Keep with next** keeps a paragraph on the same page as the one after it. Headings use it so they are never stranded at the bottom of a page.",
              "**Keep lines together** stops a paragraph from splitting across two pages.",
              "**Page break before** always starts the paragraph on a new page."
            ]
          },
          {
            type: "paragraph",
            text: "Built-in heading styles already have Keep with next turned on, which is one more reason to use them."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Space it right",
            prompt: "Match each document to the spacing that suits it.",
            items: [
              { id: "a", text: "Business letter", match: "Single lines, 6-12 pt after each paragraph" },
              { id: "b", text: "Academic paper", match: "Double lines, first-line indent instead of extra space" },
              { id: "c", text: "Draft for review", match: "1.5 lines, room for handwritten notes" },
              { id: "d", text: "Dense reference table", match: "Single lines, minimal paragraph spacing" },
            ],
            explanation: "Set paragraph spacing instead of pressing Enter twice. The extra empty paragraphs cause problems when the document changes.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which spacing setting adds extra space between paragraphs without using blank lines?",
            options: [
              "Line spacing set to Double",
              "Spacing Before or After paragraphs",
              "Increase Indent",
              "Column spacing"
            ],
            correctIndex: 1,
            explanation: "Space Before and Space After are paragraph properties, so they can be adjusted document-wide in one action or built into a style. Blank paragraphs are content, which must be found and deleted individually.",
            optionRationales: [
              "Double line spacing increases the gap between every line inside a paragraph, not the gap between paragraphs.",
              "Correct. Space Before and After are paragraph properties, adjustable everywhere at once and safe at page boundaries.",
              "Increase Indent moves the paragraph horizontally. It has no effect on vertical space.",
              "Column spacing controls the gutter between columns in a multi-column layout — horizontal, not vertical."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file. Its spacing was made by pressing Enter over and over."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Turn on Show/Hide ¶ and delete every empty paragraph that is being used as spacing.",
          "Apply the Open paragraph spacing preset from the Design tab, then try Compact. Keep whichever is easier to read and explain why in one sentence.",
          "Set the visit notes section to double spacing for a reviewer who wants to write between the lines.",
          "Give each heading 18 points before and 6 points after.",
          "Turn on Don't add space between paragraphs of the same style for the address block at the top, so its lines sit together.",
          "Set the signature line to Exactly 14 pt, then make the font 20 pt and see what happens. Change it to At least 14 pt and compare.",
          "The headings in this report are bold body text, not heading styles. Select each heading and turn on Keep with next so none can be stranded at the bottom of a page. In one sentence, explain why a built-in heading style would have done this for you."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Quality Review Report.docx",
        url: "/practice/word/line-paragraph-spacing/Lakeside%20Quality%20Review%20Report.docx"
      }
    ]
  },
  {
    slug: "breaks",
    title: "Breaks (Page, Column & Section)",
    description: "Learn how to insert, manage, and delete page breaks, column breaks, and section breaks in Microsoft Word.",
    objectives: [
      "Insert page, column, and section breaks and explain how they differ",
      "Choose the right section break type for a layout change",
      "Reveal breaks with Show/Hide to diagnose layout problems",
      "Replace repeated Enter presses with a proper page break"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/YZTZmDnfbzQ",
    sections: [
      {
        heading: "The difference between a page break and a section break",
        blocks: [
          {
            type: "scenario",
            role: "You are assembling the annual report at Lakeside Medical Associates.",
            text: "The report is portrait, but the budget table in the middle needs a landscape page. You set orientation to landscape and every page in the document rotates. You undo, try again, and get the same result.",
            task: "Learn which break creates an independent region of the document, because orientation applies to sections, not pages."
          },
          {
            type: "paragraph",
            text: "A page break simply moves the following content to the next page. Everything stays in the same section, so it keeps the same margins, orientation, headers, and page numbering. It is the right tool for starting a new chapter on a fresh page."
          },
          {
            type: "paragraph",
            text: "A section break creates a genuinely independent region that can have its own orientation, margins, columns, headers, and page numbering. That is why the landscape budget table needs section breaks before and after it: only then can that one region rotate while the rest of the report stays portrait."
          },
          {
            type: "table",
            caption: "Break types",
            columns: [
              "Break",
              "Effect",
              "Use for"
            ],
            rows: [
              [
                "Page",
                "Content continues on the next page",
                "Starting a chapter on a new page"
              ],
              [
                "Column",
                "Content continues in the next column",
                "Controlling where a column ends in a newsletter"
              ],
              [
                "Section: Next Page",
                "New section starting on a new page",
                "A landscape page inside a portrait document"
              ],
              [
                "Section: Continuous",
                "New section on the same page",
                "Changing column count partway down a page"
              ],
              [
                "Section: Even/Odd Page",
                "New section on the next even or odd page",
                "Chapters that must always start on a right-hand page"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "Never create a page break by pressing Enter repeatedly. Those empty paragraphs stay where they are while the text around them reflows, so adding one sentence earlier in the document pushes your heading to the middle of the next page. Ctrl+Enter inserts a real page break that always starts a new page regardless of what changes above it."
          },
          {
            type: "tip",
            text: "Turn on Show/Hide (¶ on the Home tab, or Ctrl+Shift+8) to see breaks as labeled dotted lines. When a document's layout is misbehaving in a way you cannot explain, this is the first diagnostic — an unexpected section break is one of the most common causes."
          }
        ]
      },
      {
        heading: "Why breaks matter",
        blocks: [
          {
            type: "paragraph",
            text: "A break tells Word to stop the current page, column or section and start a new one. Pressing Enter until text moves to the next page seems to work until something above it changes; then the text lands in the wrong place. A break holds its position no matter what changes before it."
          }
        ]
      },
      {
        heading: "See the breaks you already have",
        blocks: [
          {
            type: "paragraph",
            text: "Turn on Show/Hide ¶ in the Paragraph group of the Home tab (Ctrl+Shift+8). Breaks appear as dotted lines labeled Page Break, Column Break or Section Break, along with paragraph marks and tab arrows. Turn it off again when you are done; the marks never print."
          }
        ]
      },
      {
        heading: "Page breaks",
        blocks: [
          {
            type: "paragraph",
            text: "A page break starts the next text at the top of a new page."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Click at the start of the text that should begin the new page.",
              "Press Ctrl+Enter, or go to Insert › Page Break, or Layout › Breaks › Page."
            ]
          }
        ]
      },
      {
        heading: "Section breaks",
        blocks: [
          {
            type: "paragraph",
            text: "A section is a part of the document that can have its own margins, orientation, paper size, columns, page numbering and headers and footers. A section break starts a new section."
          },
          {
            type: "table",
            columns: [
              "Section break",
              "The new section starts"
            ],
            rows: [
              [
                "Next Page",
                "On a new page. Use it to change orientation or margins from a certain page on."
              ],
              [
                "Continuous",
                "On the same page. Use it to switch to columns partway down a page."
              ],
              [
                "Even Page",
                "On the next even-numbered page, adding a blank page if needed"
              ],
              [
                "Odd Page",
                "On the next odd-numbered page. Chapters of a printed book traditionally start on a right-hand, odd page."
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Insert one from Layout › Breaks, under Section Breaks. Click at the place where the new section should start first."
          },
          {
            type: "paragraph",
            text: "To give one page a different layout, put a Next Page break before it and another after it. That page is now its own section, and changing its orientation does not affect the rest of the document."
          }
        ]
      },
      {
        heading: "Column breaks and text wrapping breaks",
        blocks: [
          {
            type: "paragraph",
            text: "**Column** (Ctrl+Shift+Enter) ends a column and moves the text after it to the top of the next column. It only does something visible in a section with more than one column."
          },
          {
            type: "paragraph",
            text: "**Text Wrapping** ends the current line and continues on the next line below a picture or other object. It is mostly used to place a caption under a floating picture."
          }
        ]
      },
      {
        heading: "Delete a break",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Turn on Show/Hide ¶.",
              "Click just before the break's dotted line, or select it.",
              "Press Delete."
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "A section break stores the formatting of the section above it. When you delete one, the text above takes on the formatting of the section below. If margins or orientation suddenly change after deleting a section break, press Ctrl+Z."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Which break?",
            prompt: "Match each task to the break that does it.",
            items: [
              { id: "a", text: "Start a new chapter on a new page", match: "Page break" },
              { id: "b", text: "Put one landscape page in a portrait document", match: "Section break: Next Page" },
              { id: "c", text: "Switch to two columns halfway down a page", match: "Section break: Continuous" },
              { id: "d", text: "End a newsletter column early", match: "Column break" },
              { id: "e", text: "Start every chapter on a right-hand page", match: "Section break: Odd Page" },
            ],
            explanation: "A page break only starts a new page. A section break lets that part of the document have its own layout.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What type of break forces content to start on a new page?",
            options: [
              "Page break",
              "Column break",
              "Continuous section break",
              "Next Page section break"
            ],
            correctIndex: 0,
            explanation: "A page break moves subsequent content to the next page while keeping it in the same section, so margins, orientation, and headers are unchanged. Ctrl+Enter inserts one.",
            optionRationales: [
              "Correct. A page break starts a new page while leaving the section — and therefore the layout settings — unchanged.",
              "A column break moves content to the top of the next column, which only reaches a new page in the last column of a page.",
              "A continuous section break starts a new section without starting a new page, so it deliberately does not force a page change.",
              "A Next Page section break does start a new page, but it also creates a new section. When you only need a new page, that is more than you want — the extra section can cause header and numbering surprises later."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, a short annual report that needs its layout fixed."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Turn on Show/Hide ¶ and find every place where empty paragraphs push a heading onto a new page. Replace each run of empty paragraphs with a single page break.",
          "Insert a Continuous section break before the \"Staff News\" section and another after it, then put only that section in two columns.",
          "Put the wide budget table on a page of its own in Landscape, using Next Page section breaks, while every other page stays Portrait.",
          "Make the appendix start on an odd-numbered page with the right section break.",
          "Delete the section break you added after the two-column section, look at what happens to the text below it, then undo.",
          "Insert a page break with the keyboard shortcut before \"Thank You\", then remove it."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Annual Report.docx",
        url: "/practice/word/breaks/Lakeside%20Annual%20Report.docx"
      }
    ]
  },
  {
    slug: "columns",
    title: "Columns",
    description: "Learn how to create, customize, and remove columns in Microsoft Word, including how to use column breaks and adjust column spacing.",
    objectives: [
      "Apply a multi-column layout to a whole document or a selection",
      "Control where a column ends with a column break",
      "Choose a column count and width appropriate to the page",
      "Explain why columns are a readability tool"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/wNj9hHE1SrQ",
    sections: [
      {
        heading: "Columns exist to shorten the line",
        blocks: [
          {
            type: "scenario",
            role: "You are laying out the patient newsletter at Lakeside Medical Associates.",
            text: "Your first draft runs the text full width across the page. Readers report it feels like hard work, though they cannot say why. The sentences are fine. The lines are simply too long — the eye keeps losing its place traveling back to the start of the next one.",
            task: "Use columns to bring the line length into the range people read comfortably."
          },
          {
            type: "paragraph",
            text: "Typographers generally aim for roughly 50 to 75 characters per line. Beyond that, the return sweep from the end of one line to the start of the next becomes unreliable and readers lose their place. On a letter-size page at 11 point, full-width text runs closer to 100 characters, which is why newsletters and magazines are almost always set in columns."
          },
          {
            type: "paragraph",
            text: "Apply columns from Layout > Columns. Applied with nothing selected, it affects the whole section; with text selected, Word adds continuous section breaks around the selection so only that part becomes multi-column. This is how a newsletter has a full-width masthead above two-column body text."
          },
          {
            type: "tip",
            text: "A column break (Ctrl+Shift+Enter) pushes the following text to the top of the next column. Use it to stop an article ending with one stranded line, or to make two columns end level at the foot of the page."
          },
          {
            type: "callout",
            variant: "info",
            text: "Two columns suit letter-size portrait pages. Three is workable for short items such as listings but gets tight for body text — narrow columns force awkward hyphenation and ragged spacing. If a three-column layout looks cramped, the answer is usually two columns or a smaller font, not narrower gutters."
          }
        ]
      },
      {
        heading: "Add columns",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "To put the whole document in columns, click anywhere in it. To put only part of it in columns, select that text.",
              "Go to Layout › Columns.",
              "Choose One, Two, Three, Left or Right. Left and Right make two columns of different widths, with the narrow one on that side."
            ]
          },
          {
            type: "paragraph",
            text: "When you apply columns to selected text, Word adds Continuous section breaks before and after it automatically, so the rest of the document stays in one column."
          }
        ]
      },
      {
        heading: "Customize columns",
        blocks: [
          {
            type: "paragraph",
            text: "Layout › Columns › More Columns opens the Columns dialog box:"
          },
          {
            type: "list",
            items: [
              "**Number of columns:** any number your page width allows.",
              "**Width and spacing:** the width of each column and the gap between them. Clear Equal column width to set each column separately.",
              "**Line between:** draws a thin vertical rule between columns.",
              "**Apply to:** Whole document, Selected text, or This point forward to start columns at the insertion point."
            ]
          },
          {
            type: "paragraph",
            text: "The Preview box shows the result before you click OK."
          }
        ]
      },
      {
        heading: "Control where a column ends",
        blocks: [
          {
            type: "paragraph",
            text: "Text flows to the bottom of one column before it starts the next. To start the next column early, click where the new column should begin and go to Layout › Breaks › Column, or press Ctrl+Shift+Enter."
          },
          {
            type: "paragraph",
            text: "To make two columns end at the same height, insert a Continuous section break at the end of the columned text. Word balances the text between the columns."
          }
        ]
      },
      {
        heading: "Remove columns or a column break",
        blocks: [
          {
            type: "paragraph",
            text: "To go back to a single column, click in the columned text and choose Layout › Columns › One. If Word left extra section breaks, you can delete them with Show/Hide ¶ turned on."
          },
          {
            type: "paragraph",
            text: "To remove a column break, turn on Show/Hide ¶, click just before the Column Break line and press Delete."
          },
          {
            type: "tip",
            text: "Columns shorten line length, which makes text easier to read in newsletters and flyers. In an ordinary letter or report, full-width text is easier to edit and read on screen."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Lay out a newsletter in two columns",
            prompt: "Put the steps in order to put just the body of a newsletter in two columns.",
            items: [
              { id: "a", text: "Select the body text below the headline" },
              { id: "b", text: "Layout > Columns > Two" },
              { id: "c", text: "Place the cursor where the first column should end" },
              { id: "d", text: "Layout > Breaks > Column" },
            ],
            explanation: "Applying columns to selected text adds section breaks for you, so the headline stays full width.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is a column break used for?",
            options: [
              "To remove all columns and return to a single-column layout",
              "To add a line between two columns",
              "To force text to the top of the next column",
              "To change the number of columns in the document"
            ],
            correctIndex: 2,
            explanation: "A column break forces the following text to the top of the next column. Use it to control where a column ends rather than letting the text break wherever it happens to fall.",
            optionRationales: [
              "Returning to a single column is done from Layout > Columns > One, which changes the layout rather than inserting a break.",
              "The line between columns is the 'Line between' option in the Columns dialog, a formatting setting rather than a break.",
              "Correct. The text after the break moves to the top of the next column.",
              "The number of columns is set in the Columns dialog. A column break works within whatever layout is already applied."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, a newsletter with three short articles."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Put only the first article in three columns. Check that the title above it stays full width.",
          "Put the second article in the Left preset, with the narrow column on the left.",
          "Open More Columns for the second article, clear Equal column width, and set the first column to 1.75 inches with 0.4 inch spacing. Add a line between.",
          "Start a new column at the paragraph that begins with the word \"Remember\" using a column break.",
          "Put the third article in two columns. Its columns end at very different heights; make them end at the same height.",
          "Click at the start of the last section, \"Contact Us\", and use This point forward to put everything from there on in one column.",
          "Remove the column break from step 4 and turn the first article back into one column."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Patient Newsletter.docx",
        url: "/practice/word/columns/Lakeside%20Patient%20Newsletter.docx"
      }
    ]
  }
];
