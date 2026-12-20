import { Lesson } from "@/types/lesson";

export const wordModule7Lessons: Lesson[] = [
  {
    slug: "working-with-styles",
    title: "Working with Styles",
    description: "Learn how to apply and manage Word's built-in paragraph and character styles to format documents consistently and efficiently.",
    objectives: [
      "Apply paragraph and character styles from the Styles gallery",
      "Explain the difference between a style and direct formatting",
      "Use the Styles pane to see what is applied and clear it",
      "Describe the three things heading styles enable beyond appearance"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/Z6G9vthWhBw",
    sections: [
      {
        heading: "Styles are the single highest-leverage skill in Word",
        blocks: [
          {
            type: "scenario",
            role: "You maintain the policy manual at Lakeside Medical Associates.",
            text: "The manual has sixty section headings, each formatted by hand: select, set 14 point, bold, dark blue. Leadership adopts a new visual identity and headings must become 16 point in a different typeface. Formatted by hand, that is sixty repetitions. Formatted with a style, it is one change.",
            task: "Understand styles well enough that a document-wide formatting change is one action, not sixty."
          },
          {
            type: "paragraph",
            text: "Direct formatting applies appearance to the specific text you selected — Word remembers 'this text is bold' and nothing more. A style is a named, saved package of formatting applied by reference: the text is marked as Heading 1, and Heading 1 is defined once. Redefine the style and every paragraph carrying it updates instantly."
          },
          {
            type: "paragraph",
            text: "The larger point is that heading styles carry meaning, not just looks. Three important features depend on them and work only when they are used properly. An automatic table of contents is built from heading styles. The Navigation pane's document outline comes from heading styles. And screen readers announce heading levels so a blind reader can jump between sections — text that merely looks like a heading provides none of this."
          },
          {
            type: "table",
            caption: "Style types",
            columns: [
              "Type",
              "Applies to",
              "Example"
            ],
            rows: [
              [
                "Paragraph",
                "The whole paragraph, including spacing and indents",
                "Heading 1, Normal, Quote"
              ],
              [
                "Character",
                "Only the selected characters",
                "Emphasis, Strong, Book Title"
              ],
              [
                "Linked",
                "Either, depending on your selection",
                "Most heading styles"
              ],
              [
                "Table",
                "A whole table's borders, shading, and banding",
                "Grid Table 4 Accent 1"
              ],
              [
                "List",
                "The numbering scheme of a multilevel list",
                "List Paragraph"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "Formatting a paragraph to look like a heading — bigger, bold, blue — produces something that only looks structural. It will not appear in a table of contents, will not show in the Navigation pane, and will not be announced as a heading by a screen reader. Use the real Heading styles and change how they look, rather than making body text look like headings."
          },
          {
            type: "tip",
            text: "Ctrl+Alt+1, 2, and 3 apply Heading 1, 2, and 3. Ctrl+Shift+N returns a paragraph to Normal. Learning these three keystrokes makes structuring a long document dramatically faster than reaching for the gallery each time."
          }
        ]
      },
      {
        heading: "What a style is",
        blocks: [
          {
            type: "paragraph",
            text: "A style is a saved set of formatting with a name. Heading 1, for example, might mean a particular font, 16 point, dark blue, with space above and Keep with next turned on. Apply the style and the paragraph gets all of that at once. Change the style later and every paragraph that uses it changes too."
          },
          {
            type: "paragraph",
            text: "Formatting applied directly with the Font group, such as clicking Bold, is called direct formatting. It is fine for a word or two. For anything that repeats, such as headings, notes or captions, a style saves time and keeps the document consistent."
          }
        ]
      },
      {
        heading: "Apply a style from the gallery",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click in the paragraph, or select the text.",
              "On the Home tab, point at styles in the Styles gallery. Your text previews each one.",
              "Click a style to apply it. Click the More arrow at the bottom-right of the gallery to see every style in it."
            ]
          },
          {
            type: "paragraph",
            text: "Keyboard shortcuts: Ctrl+Alt+1, Ctrl+Alt+2 and Ctrl+Alt+3 apply Heading 1, 2 and 3. Ctrl+Shift+N applies Normal."
          }
        ]
      },
      {
        heading: "Paragraph styles and character styles",
        blocks: [
          {
            type: "table",
            columns: [
              "Kind",
              "Applies to",
              "Examples"
            ],
            rows: [
              [
                "Paragraph style",
                "The whole paragraph, including alignment, spacing and indents",
                "Normal, Title, Heading 1, Quote, List Paragraph"
              ],
              [
                "Character style",
                "Only the selected characters",
                "Emphasis, Strong, Subtle Reference, Book Title"
              ],
              [
                "Linked style",
                "The whole paragraph if nothing is selected, or just the selection",
                "Most headings behave this way"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "In the Styles pane, a ¶ symbol marks a paragraph style, an a marks a character style, and ¶a marks a linked style."
          }
        ]
      },
      {
        heading: "What heading styles do beyond looks",
        blocks: [
          {
            type: "paragraph",
            text: "Heading styles do more than make text big and bold:"
          },
          {
            type: "list",
            items: [
              "They appear in the Navigation pane, so you can jump around a long document and drag sections to rearrange them.",
              "They build an automatic table of contents.",
              "They let screen reader users move from heading to heading instead of listening to every line.",
              "They have Keep with next on, so a heading is never stranded at the bottom of a page."
            ]
          },
          {
            type: "paragraph",
            text: "Making text big and bold by hand gives none of these."
          }
        ]
      },
      {
        heading: "Open the Styles pane",
        blocks: [
          {
            type: "paragraph",
            text: "Click the small arrow at the bottom-right of the Styles group, or press Ctrl+Alt+Shift+S. The Styles pane lists the styles in the document and highlights the one at your insertion point."
          },
          {
            type: "list",
            items: [
              "Check Show Preview to see each style name drawn in its own formatting.",
              "Point at a style to see a description of its settings.",
              "Right-click a style and choose Select All instances to select every paragraph that uses it, which is a quick way to check or change them together.",
              "Options, at the bottom, chooses which styles the pane lists."
            ]
          }
        ]
      },
      {
        heading: "Find out what formatting is applied",
        blocks: [
          {
            type: "paragraph",
            text: "To see exactly what is formatting a paragraph, click in it and press Shift+F1. The Reveal Formatting pane lists the font, paragraph and section settings, and separates what comes from the style from what was added directly."
          }
        ]
      },
      {
        heading: "Clear a style",
        blocks: [
          {
            type: "paragraph",
            text: "To return text to plain body text, select it and choose Clear Formatting from the bottom of the Styles gallery. It removes direct formatting and applies Normal. Ctrl+Space removes only the character formatting and leaves the paragraph's style."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Kinds of styles",
            prompt: "Match each style type to what it applies to.",
            items: [
              { id: "a", text: "Paragraph style", match: "The whole paragraph, including spacing" },
              { id: "b", text: "Character style", match: "Only the selected characters" },
              { id: "c", text: "Linked style", match: "Either one, depending on what you select" },
              { id: "d", text: "Table style", match: "A whole table's borders, shading and banding" },
            ],
            explanation: "Heading styles do more than change the look: they build the Navigation pane and the table of contents.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is the main advantage of using Styles in Word?",
            options: [
              "They automatically translate the document into other languages",
              "They let you apply consistent, saved formatting combinations with a single click",
              "They lock the document so no one else can edit it",
              "They convert a Word document into a PDF automatically"
            ],
            correctIndex: 1,
            explanation: "A style is a named, saved set of formatting applied by reference. Redefining the style updates every paragraph using it at once — and heading styles additionally drive the table of contents, the Navigation pane, and screen reader navigation.",
            optionRationales: [
              "Translation is under Review > Translate and is unrelated to styles.",
              "Correct. Styles apply saved formatting combinations in one click, and redefining a style updates every paragraph that uses it.",
              "Locking a document is Restrict Editing under the Review tab. Styles control formatting, not permissions.",
              "PDF export is File > Export. Styles affect how the document looks and is structured, not what format it saves to."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file. Every heading in it was formatted by hand."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Apply the Title style to the first line and the Subtitle style to the second.",
          "Apply Heading 1 to the main section headings and Heading 2 to the subsections. Use the keyboard shortcuts for at least two of them.",
          "Open the Navigation pane and confirm every heading appears. Fix any heading that is missing.",
          "Apply the Quote style to the patient quotation and the Strong character style to the one phrase in the policy section that must not be missed.",
          "Open the Styles pane with Show Preview on. Right-click Heading 2 and select all instances; write down how many there are.",
          "Click in the paragraph that looks different from the other body text and use Reveal Formatting to find out why. Then clear its formatting.",
          "Explain in two sentences why the hand-formatted headings would not have worked in a table of contents."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Policy Manual Excerpt.docx",
        url: "/practice/word/working-with-styles/Lakeside%20Policy%20Manual%20Excerpt.docx"
      }
    ]
  },
  {
    slug: "modifying-styles",
    title: "Modifying Styles",
    description: "Learn how to customize existing Word styles so that formatting updates apply automatically throughout the entire document.",
    objectives: [
      "Modify a built-in style so the change propagates document-wide",
      "Update a style to match selected formatting",
      "Create a new custom style",
      "Explain the difference between changing this document and changing the template"
    ],
    duration: "9 min",
    videoUrl: "https://www.youtube.com/embed/X14AHCz8Nh4",
    sections: [
      {
        heading: "Change the style, not the sixty paragraphs",
        blocks: [
          {
            type: "scenario",
            role: "You are updating the policy manual at Lakeside Medical Associates.",
            text: "Every Heading 1 in the manual must become 16 point in the practice's new typeface. The headings already use the Heading 1 style, so the work is one dialog rather than sixty selections.",
            task: "Modify a style once and watch the whole document follow."
          },
          {
            type: "paragraph",
            text: "There are two routes and they suit different moments. Right-click the style in the gallery and choose Modify to open a dialog where you set the formatting explicitly — best when you know exactly what you want. Or format one paragraph until it looks right, then right-click the style and choose 'Update Heading 1 to Match Selection' — best when you are designing visually and want to lock in what you have arrived at."
          },
          {
            type: "callout",
            variant: "info",
            text: "The Modify dialog offers 'Only in this document' and 'New documents based on this template.' The first changes this file alone. The second writes the change into the underlying template, so every future document inherits it. Choose the template option deliberately — it is how you make practice-wide standards stick, and also how you accidentally change the look of everything you create from then on."
          },
          {
            type: "tip",
            text: "Keep the number of styles small. A document with six well-defined styles is easy to maintain; one with forty near-identical variants is worse than no styles at all, because nobody can tell which to apply. If you need a variant, ask first whether an existing style should simply be adjusted."
          }
        ]
      },
      {
        heading: "Two ways to change a style",
        blocks: [
          {
            type: "paragraph",
            text: "When the look of a style needs to change, change the style itself rather than the paragraphs. Every paragraph that uses it updates at once."
          },
          {
            type: "list",
            items: [
              "**Update to match selection:** format one paragraph the way you want, then copy that look into its style.",
              "**Modify:** open a dialog box and set the style's formatting directly."
            ]
          }
        ]
      },
      {
        heading: "Update a style to match a paragraph",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Format one paragraph that uses the style, for example a Heading 1, with the new font, size or color.",
              "Keep the insertion point in that paragraph.",
              "In the Styles gallery, right-click the style's name and choose Update Heading 1 to Match Selection."
            ]
          },
          {
            type: "paragraph",
            text: "Every Heading 1 in the document now looks like the one you formatted."
          }
        ]
      },
      {
        heading: "Modify a style with the dialog box",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Right-click the style in the Styles gallery or the Styles pane and choose Modify.",
              "Use the controls under Formatting to set the font, size, emphasis, color, alignment, line spacing and indents.",
              "For anything else, click Format at the bottom-left. Font, Paragraph, Tabs, Border, Numbering and Shortcut key each open the full set of options for that part of the style.",
              "Click OK."
            ]
          }
        ]
      },
      {
        heading: "Settings at the top and bottom of the Modify dialog box",
        blocks: [
          {
            type: "table",
            columns: [
              "Setting",
              "What it means"
            ],
            rows: [
              [
                "Style based on",
                "The style this one starts from. Change the Normal style's font and every style based on Normal changes too, unless it sets its own font."
              ],
              [
                "Style for following paragraph",
                "The style the next paragraph gets when you press Enter. Headings are usually followed by Normal."
              ],
              [
                "Add to the Styles gallery",
                "Shows the style in the gallery on the Home tab"
              ],
              [
                "Automatically update",
                "Updates the style every time you format a paragraph that uses it. Leave this off; it causes surprise changes."
              ],
              [
                "Only in this document",
                "Changes this document only. This is the safe choice."
              ],
              [
                "New documents based on this template",
                "Also changes the template, usually Normal, so every new document uses the new look"
              ]
            ]
          }
        ]
      },
      {
        heading: "Create a new style",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Format a paragraph the way you want the new style to look.",
              "In the Styles gallery, click More, then Create a Style.",
              "Type a name that describes the job, such as \"Warning Note\" or \"Caption\".",
              "Click Modify to set the style type, the following-paragraph style and anything else, or click OK to create it as it is."
            ]
          },
          {
            type: "paragraph",
            text: "The new style appears in the gallery and the Styles pane, ready to apply anywhere in the document."
          },
          {
            type: "tip",
            text: "Name styles after what the text is, not what it looks like. \"Warning Note\" still makes sense after you change its color; \"Red Italic\" does not."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Read the Modify Style dialog",
            prompt: "Match each setting to what it means.",
            items: [
              { id: "a", text: "Style based on", match: "The style this one starts from" },
              { id: "b", text: "Style for following paragraph", match: "The style the next paragraph gets when you press Enter" },
              { id: "c", text: "Automatically update", match: "Changes the style every time you format a paragraph that uses it" },
              { id: "d", text: "Only in this document", match: "Keeps the change out of your other documents" },
            ],
            explanation: "Leave Automatically update off. Otherwise one quick format change can change every paragraph that uses the style.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What happens when you modify a style in Word?",
            options: [
              "Only the currently selected paragraph is changed",
              "All paragraphs in the document using that style update automatically",
              "The style is deleted and replaced with a new one",
              "Word creates a copy of the style with a new name"
            ],
            correctIndex: 1,
            explanation: "Styles are applied by reference, so redefining one updates every paragraph carrying it at the same moment. This is precisely why styles are worth the small effort of learning.",
            optionRationales: [
              "Changing only the selection is what direct formatting does. Modifying a style deliberately reaches every paragraph using it.",
              "Correct. Every paragraph using that style updates at once, because the formatting is applied by reference.",
              "Modifying a style edits its definition in place. The style keeps its name and its links to the text using it.",
              "That describes creating a new style from the selection, which is a different command. Modify changes the existing style."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file. It already uses styles, so every change you make to a style should show up everywhere."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Change the first Heading 1 to a different font, 18 point, in a theme color. Update Heading 1 to match it and check that every main heading changed.",
          "Use the Modify dialog box to give Heading 2 12 points of space before and 4 after, and make it italic.",
          "Modify the Normal style to use a different body font and 1.15 line spacing, Only in this document. Note which other styles changed with it and explain why.",
          "Create a new paragraph style named \"Privacy Note\": bold text, light shading, a left border, and Normal as the style for the following paragraph. Apply it to the two notes in the document.",
          "Change the shading of your new style and confirm both notes update.",
          "Open the Modify dialog box for your new style and give it a keyboard shortcut. Use the shortcut to apply it to one more paragraph."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Front Desk Handbook Draft.docx",
        url: "/practice/word/modifying-styles/Lakeside%20Front%20Desk%20Handbook%20Draft.docx"
      }
    ]
  },
  {
    slug: "style-sets",
    title: "Style Sets",
    description: "Learn how to switch between Word's built-in Style Sets to instantly change the look and feel of headings and body text across your entire document.",
    objectives: [
      "Apply a style set to restyle a whole document at once",
      "Explain the relationship between style sets, styles, and themes",
      "Return to the default style set",
      "Save a custom style set for reuse"
    ],
    duration: "7 min",
    videoUrl: "https://www.youtube.com/embed/MiBMuCTNMes",
    sections: [
      {
        heading: "A coordinated redesign in one click",
        blocks: [
          {
            type: "scenario",
            role: "You are preparing a report for the board at Lakeside Medical Associates.",
            text: "The content is finished but the document looks like a first draft. You could adjust each style by hand, or you could apply a style set and see the whole document restyled coherently in one click — then fine-tune from there.",
            task: "Use style sets to reach a professional baseline quickly, instead of designing every style from scratch."
          },
          {
            type: "paragraph",
            text: "A style set is a coordinated collection of definitions for the built-in styles — Heading 1 through 3, Normal, Quote, and the rest — designed to look right together. Applying one from Design > Document Formatting changes fonts, sizes, and spacing across the whole document simultaneously."
          },
          {
            type: "paragraph",
            text: "Style sets only reach text that uses styles. This is where the value of the previous lessons becomes concrete: a document built with real Heading and Normal styles transforms completely, while a document formatted by hand barely changes, because none of its formatting is connected to a style definition."
          },
          {
            type: "callout",
            variant: "info",
            text: "Style sets and themes overlap but are distinct. A theme (Design > Themes) sets the colors, fonts, and effects available document-wide, including in charts and shapes. A style set decides how the paragraph styles use them — sizes, spacing, and which theme font each style takes. Change the theme for palette; change the style set for typographic treatment."
          }
        ]
      },
      {
        heading: "What a style set is",
        blocks: [
          {
            type: "paragraph",
            text: "A style set is a coordinated group of style definitions: one look for Title, the headings, Normal and the rest, designed to work together. Switching style sets restyles every built-in style in the document at once, so a whole report can change from plain to polished in one click."
          },
          {
            type: "paragraph",
            text: "Style sets work on the styles, so they only affect text that uses styles. Text formatted by hand keeps its hand formatting."
          }
        ]
      },
      {
        heading: "Apply a style set",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to the Design tab.",
              "In the Document Formatting group, point at each style set in the gallery. The whole document previews it.",
              "Click the one you want. Click the More arrow to see the full gallery."
            ]
          }
        ]
      },
      {
        heading: "Fine-tune with paragraph spacing, colors and fonts",
        blocks: [
          {
            type: "paragraph",
            text: "The Document Formatting group also has these controls, which apply on top of the style set:"
          },
          {
            type: "list",
            items: [
              "**Paragraph Spacing:** preset spacing for the whole document, from No Paragraph Space to Double.",
              "**Colors** and **Fonts:** change the theme's colors and fonts, which most style sets use. The Using Themes lesson covers these."
            ]
          }
        ]
      },
      {
        heading: "Go back to the default",
        blocks: [
          {
            type: "paragraph",
            text: "Open the style set gallery and choose Reset to the Default Style Set. The document returns to the style set from its template, normally the Word default."
          }
        ]
      },
      {
        heading: "Save your own style set",
        blocks: [
          {
            type: "paragraph",
            text: "After you have adjusted a style set and the individual styles until the document looks right, save the result so you can use it again."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Open the style set gallery and choose Save as a New Style Set.",
              "Type a name and click Save."
            ]
          },
          {
            type: "paragraph",
            text: "Your style set appears in the Custom section at the top of the gallery, in every document. To make it the starting look for all new documents, click Set as Default in the Document Formatting group, but only on your own computer."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "What does a style set change?",
            prompt: "Sort each item by whether a style set changes it.",
            buckets: [
              { id: "yes", label: "Changes with the style set" },
              { id: "no", label: "Stays the same" },
            ],
            items: [
              { id: "a", text: "The look of every Heading 1", bucket: "yes" },
              { id: "b", text: "The spacing of body paragraphs", bucket: "yes" },
              { id: "c", text: "The words you typed", bucket: "no" },
              { id: "d", text: "Text you formatted by hand instead of with a style", bucket: "no" },
              { id: "e", text: "The look of the Title style", bucket: "yes" },
            ],
            explanation: "A style set restyles everything that uses styles. Text you formatted by hand keeps its formatting, which is one more reason to use styles.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does switching a Style Set do to your document?",
            options: [
              "It deletes all existing paragraphs and replaces them with placeholder text",
              "It changes the fonts, sizes, and spacing of all built-in styles across the entire document",
              "It applies a background color to every page in the document",
              "It locks the document formatting so no more changes can be made"
            ],
            correctIndex: 1,
            explanation: "A style set redefines the built-in styles together — fonts, sizes, and spacing for headings, body text, and quotes — so the whole document is restyled coherently in one action. It changes formatting only; content is untouched.",
            optionRationales: [
              "Style sets never alter content. Only the formatting definitions change.",
              "Correct. The built-in styles are redefined as a coordinated set, restyling the document in one click.",
              "Page background color is Design > Page Color, a separate setting that style sets do not touch.",
              "Style sets do not lock anything. Restricting further changes is Review > Restrict Editing."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, a report that uses built-in styles throughout."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Point at at least five style sets and pick the two that suit a report for a patient. Apply each one and take note of what changed: fonts, colors, spacing or heading decoration.",
          "Find the one paragraph that does not change when you switch style sets. Explain why, then fix it so it does.",
          "Apply your final choice of style set, then set the paragraph spacing to Compact.",
          "Modify the Heading 1 style so it suits Lakeside better.",
          "Save the look as a new style set named \"Lakeside Reports\".",
          "Reset to the default style set, then apply your saved style set from the Custom section to confirm it works."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Year-End Report.docx",
        url: "/practice/word/style-sets/Lakeside%20Year-End%20Report.docx"
      }
    ]
  },
  {
    slug: "using-themes",
    title: "Using Themes",
    description: "Learn how to apply and customize document themes to control the color palette, fonts, and graphic effects used throughout your Word document.",
    objectives: [
      "Apply a theme and explain the three elements it controls",
      "Change theme colors, fonts, and effects independently",
      "Save a custom theme for consistent branding",
      "Explain why theme colors are better than fixed colors"
    ],
    duration: "9 min",
    videoUrl: "https://www.youtube.com/embed/3xfjQouNkWI",
    sections: [
      {
        heading: "Themes keep everything in a document agreeing with itself",
        blocks: [
          {
            type: "scenario",
            role: "You produce patient-facing materials at Lakeside Medical Associates.",
            text: "The practice adopts a new color palette. Your documents contain headings, chart series, table shading, and shape fills, all colored by hand from the standard palette. Updating them means finding every colored object in every document.",
            task: "Use theme colors, so a palette change is one selection rather than an audit."
          },
          {
            type: "paragraph",
            text: "A theme controls three things: a palette of colors, a pair of fonts for headings and body text, and a set of graphic effects for shapes and charts. Together they keep every element in a document visually consistent — and consistent across Word, Excel, and PowerPoint, since all three share the same theme system."
          },
          {
            type: "paragraph",
            text: "The practical detail is in the color picker. Colors under 'Theme Colors' at the top are references to the theme; colors under 'Standard Colors' are fixed values. Choose a theme color and it updates automatically when the theme changes. Choose a standard color and it stays that exact color forever, regardless of any rebrand."
          },
          {
            type: "tip",
            text: "Set up the practice's palette and fonts once, then Design > Themes > Save Current Theme. The theme appears in the gallery in Word, Excel, and PowerPoint, so a report, its spreadsheet, and the presentation about it all match without anyone having to remember hex codes."
          }
        ]
      },
      {
        heading: "What a theme controls",
        blocks: [
          {
            type: "paragraph",
            text: "A theme sets three things for the whole document:"
          },
          {
            type: "table",
            columns: [
              "Part",
              "Controls"
            ],
            rows: [
              [
                "Theme colors",
                "A palette of 12 colors used by headings, tables, charts, SmartArt and shapes"
              ],
              [
                "Theme fonts",
                "One font for headings and one for body text"
              ],
              [
                "Theme effects",
                "The look of shapes and graphics: shadows, outlines, bevels and fills"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Change the theme and everything that uses theme colors, theme fonts and theme effects changes with it. Themes are shared across Word, Excel and PowerPoint, so a brand look can match in all three."
          }
        ]
      },
      {
        heading: "Apply a theme",
        blocks: [
          {
            type: "paragraph",
            text: "Go to Design › Themes and point at a theme to preview it on your document, then click to apply it. Office is the default theme."
          }
        ]
      },
      {
        heading: "Change one part of the theme",
        blocks: [
          {
            type: "paragraph",
            text: "The Colors, Fonts and Effects buttons in the Document Formatting group change just that part, leaving the rest of the theme alone. Each has a gallery to point at and preview."
          },
          {
            type: "paragraph",
            text: "To build your own:"
          },
          {
            type: "list",
            items: [
              "**Colors › Customize Colors** lets you choose each of the 12 theme colors and name the set.",
              "**Fonts › Customize Fonts** lets you choose a heading font and a body font and name the pair."
            ]
          }
        ]
      },
      {
        heading: "Theme colors versus fixed colors",
        blocks: [
          {
            type: "paragraph",
            text: "In any color palette, such as Font Color or Shape Fill, the top section shows Theme Colors and the row below shows Standard Colors. A theme color changes when the theme changes. A standard color, or any color picked with More Colors, never changes."
          },
          {
            type: "paragraph",
            text: "Use theme colors for anything that should follow the brand. Use standard colors only when a color must stay exactly the same no matter what, which is rare."
          }
        ]
      },
      {
        heading: "Save a theme for reuse",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Set the theme, colors, fonts and effects you want.",
              "Go to Design › Themes › Save Current Theme.",
              "Type a name and click Save. Word saves a .thmx file."
            ]
          },
          {
            type: "paragraph",
            text: "The saved theme appears in the Custom section of the Themes gallery in Word, Excel and PowerPoint. Share the .thmx file with coworkers so everyone's documents match. Themes › Reset to Theme from Template returns to the original theme."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "What does a theme control?",
            prompt: "Match each part of a theme to what it controls.",
            items: [
              { id: "a", text: "Theme colors", match: "The palette used by headings, tables and charts" },
              { id: "b", text: "Theme fonts", match: "One font for headings and one for body text" },
              { id: "c", text: "Theme effects", match: "Shadows, outlines and other looks for shapes" },
            ],
            explanation: "Choose colors from the theme palette, not fixed colors, so the whole document changes together when the theme changes.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What three elements does a Word theme control?",
            options: [
              "Page margins, line spacing, and tab stops",
              "Colors, fonts, and graphic effects",
              "Header text, footer text, and page numbers",
              "Document language, currency format, and date format"
            ],
            correctIndex: 1,
            explanation: "A theme bundles a color palette, a heading and body font pair, and a set of graphic effects for shapes and charts. The same theme applies across Word, Excel, and PowerPoint, which is how a report, its spreadsheet, and its presentation stay visually consistent.",
            optionRationales: [
              "Margins, line spacing, and tab stops are layout and paragraph settings, controlled independently of the theme.",
              "Correct. A theme controls colors, fonts, and effects — and applies the same three across the Office applications.",
              "Header and footer content is document content. Themes affect how it looks, not what it says.",
              "Language and regional formats are set under File > Options and the Review tab, unrelated to themes."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, a one-page flyer with headings and a table."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Add a shape with one of the Shape Styles and a small column chart at the bottom, so you can watch them change too. Then apply three different themes and note which parts of the flyer change and which do not.",
          "One heading stays the same color no matter which theme you choose. Find it and fix it so it follows the theme.",
          "Choose a theme you like, then customize its colors so Accent 1 is a color that fits Lakeside. Name the color set \"Lakeside Colors\".",
          "Customize the fonts with a heading font and a body font that pair well. Name the pair \"Lakeside Fonts\".",
          "Change the theme effects and look at what happens to the shape.",
          "Save the current theme as \"Lakeside Brand\". Open a new blank document and apply your saved theme to check that it is there.",
          "Reset the flyer to the theme from its template, then apply \"Lakeside Brand\" again."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Health Fair Flyer.docx",
        url: "/practice/word/using-themes/Lakeside%20Health%20Fair%20Flyer.docx"
      }
    ]
  },
  {
    slug: "table-of-contents",
    title: "Table of Contents",
    description: "Learn how to insert an automatic Table of Contents in Word using heading styles, and how to update it as your document changes.",
    objectives: [
      "Insert an automatic table of contents built from heading styles",
      "Update a table of contents after the document changes",
      "Explain why heading styles are a prerequisite",
      "Navigate a long document using the Navigation pane"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/jHjEesAHl1Y",
    sections: [
      {
        heading: "The table of contents is the payoff for using styles",
        blocks: [
          {
            type: "scenario",
            role: "You are finishing the staff handbook at Lakeside Medical Associates.",
            text: "The handbook runs to eighty pages with forty sections, and it is revised every quarter. A hand-typed contents list would be wrong within a week of every revision — each edit shifts the page numbers below it.",
            task: "Generate a contents list that rebuilds itself from the document's own headings."
          },
          {
            type: "paragraph",
            text: "An automatic table of contents scans the document for paragraphs styled Heading 1, 2, and 3, and builds an entry for each with its current page number. Nothing is typed manually, so nothing can drift out of date — you click Update Table and it is correct again."
          },
          {
            type: "paragraph",
            text: "This is why the styles lessons come first. If your section titles are merely bold 14-point text, Word has no way to identify them, and the contents list comes back empty. The heading styles are what make a heading a heading as far as Word is concerned."
          },
          {
            type: "worked-example",
            title: "Building a contents list that maintains itself",
            task: "Add a working table of contents to an eighty-page handbook and keep it accurate through quarterly revisions.",
            steps: [
              {
                move: "Apply Heading 1 to each main section and Heading 2 to subsections throughout.",
                why: "This is the actual work, and everything else is one click. Use the Navigation pane as you go — it shows the outline Word can see, so a section missing from the pane is a section that will be missing from the contents."
              },
              {
                move: "Place the cursor where the contents belongs, then References > Table of Contents > Automatic Table 1.",
                why: "Word inserts every heading with its page number. Choosing an automatic table rather than the manual one is what makes it updatable — the manual option inserts placeholder text you would have to maintain yourself."
              },
              {
                move: "After any revision, click in the table and press Update Table > Update entire table.",
                why: "Page numbers only refreshes the numbers; entire table also picks up renamed, added, and deleted headings. After a real revision you always want the second option."
              },
              {
                move: "Update once more immediately before printing or exporting to PDF.",
                why: "The table does not refresh on its own. A document edited and sent without a final update ships a contents list pointing at the wrong pages, which is worse than having none — readers trust it and are sent to the wrong place."
              }
            ],
            result: "A contents list that is correct after every revision, at the cost of one click.",
            takeaway: "Heading styles make the table possible; updating before you export keeps it honest."
          }
        ]
      },
      {
        heading: "How an automatic table of contents works",
        blocks: [
          {
            type: "paragraph",
            text: "An automatic table of contents is built from the headings in the document. Word looks for paragraphs with Heading 1, Heading 2 and Heading 3 styles, lists them in order with their page numbers, and makes each entry a link to its heading. Text that only looks like a heading, because someone made it big and bold, will not appear."
          }
        ]
      },
      {
        heading: "Prepare the headings",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Apply Heading 1 to each main section title and Heading 2 to each subsection.",
              "Open the Navigation pane (View › Navigation Pane, or Ctrl+F and then Headings). The outline there is exactly what the table of contents will show. Fix any missing or misplaced heading before you insert the table."
            ]
          }
        ]
      },
      {
        heading: "Insert the table of contents",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click where the table should go, usually on its own page after the title page.",
              "Go to References › Table of Contents.",
              "Choose Automatic Table 1 or Automatic Table 2. Each inserts a heading and lists your headings with page numbers."
            ]
          },
          {
            type: "paragraph",
            text: "Manual Table, in the same gallery, inserts placeholders you type yourself. It does not update, so avoid it."
          }
        ]
      },
      {
        heading: "Customize the table of contents",
        blocks: [
          {
            type: "paragraph",
            text: "References › Table of Contents › Custom Table of Contents opens a dialog box:"
          },
          {
            type: "list",
            items: [
              "**Show levels:** how many heading levels to include. Two levels is enough for most documents.",
              "**Tab leader:** dots, dashes or a line between the entry and its page number.",
              "**Formats:** different overall looks.",
              "**Options:** include other styles as table of contents levels."
            ]
          }
        ]
      },
      {
        heading: "Update the table of contents",
        blocks: [
          {
            type: "paragraph",
            text: "The table does not change by itself when you edit the document. After adding headings or when page numbers shift:"
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Click in the table of contents and click Update Table at its top, or go to References › Update Table.",
              "Choose Update page numbers only if you have only added or removed text, or Update entire table if you have added, removed or renamed headings.",
              "Click OK."
            ]
          },
          {
            type: "paragraph",
            text: "Update it once more just before you print or share the document."
          }
        ]
      },
      {
        heading: "Use the table of contents and the Navigation pane",
        blocks: [
          {
            type: "paragraph",
            text: "Hold Ctrl and click an entry to jump to that heading. In the Navigation pane, click a heading to jump to it, click the small arrow beside it to collapse its subsections, or drag it up or down to move the whole section, text and all."
          },
          {
            type: "paragraph",
            text: "To add an existing paragraph to the table without retyping it, click in it and choose References › Add Text, then pick a level."
          }
        ]
      },
      {
        heading: "Remove the table of contents",
        blocks: [
          {
            type: "paragraph",
            text: "Go to References › Table of Contents › Remove Table of Contents."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Build a table of contents",
            prompt: "Put the steps in order.",
            items: [
              { id: "a", text: "Apply Heading 1 and Heading 2 styles to the headings" },
              { id: "b", text: "Place the cursor where the table of contents should go" },
              { id: "c", text: "References > Table of Contents and pick a style" },
              { id: "d", text: "Edit the document" },
              { id: "e", text: "Click Update Table and choose Update entire table" },
            ],
            explanation: "The table of contents is built from heading styles, so the styles must come first. Update it after every round of edits.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What must you do before inserting an automatic Table of Contents?",
            options: [
              "Save the document in PDF format",
              "Apply heading styles (Heading 1, 2, 3) to your section titles",
              "Insert page breaks before each section",
              "Enable Track Changes so Word can find the headings"
            ],
            correctIndex: 1,
            explanation: "Word builds the table from paragraphs styled as Heading 1, 2, and 3. Without heading styles applied there is nothing for Word to find, and the inserted table comes back empty.",
            optionRationales: [
              "A table of contents is built in the .docx. Exporting to PDF happens afterwards and is unrelated.",
              "Correct. Word scans for paragraphs carrying heading styles and builds an entry for each.",
              "Page breaks control pagination. They do not identify headings, and a table of contents works fine without them.",
              "Track Changes records edits. It plays no part in how Word locates headings."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, a long staff handbook with no table of contents."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the Navigation pane. Some section titles are missing because they were formatted by hand. Apply the correct heading styles so every section and subsection shows up.",
          "After the title page, insert a custom table of contents that shows two levels with a dot leader.",
          "Ctrl+click two entries to test the links.",
          "In the Navigation pane, drag the \"Breaks and Lunch\" section so it comes right after \"Hours and Attendance\". Then update the table of contents. Decide whether to update page numbers only or the entire table, and explain your choice.",
          "Add a new section called \"Remote Work\" at the end with the References › Add Text command instead of the Styles gallery, and update the table again.",
          "Remove the table of contents and insert Automatic Table 2 in its place."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Employee Handbook.docx",
        url: "/practice/word/table-of-contents/Lakeside%20Employee%20Handbook.docx"
      }
    ]
  }
];
