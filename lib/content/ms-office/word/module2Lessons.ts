import { Lesson } from "@/types/lesson";

export const wordModule2Lessons: Lesson[] = [
  {
    slug: "text-basics",
    title: "Text Basics",
    description: "Learn how to insert, delete, select, cut, copy, paste, and move text efficiently in Word.",
    objectives: [
      "Select text precisely with the mouse, keyboard, and click shortcuts",
      "Explain the difference between cut, copy, and the clipboard",
      "Use Paste Special to bring in text without importing its formatting",
      "Insert symbols and special characters that are not on the keyboard"
    ],
    duration: "9 min",
    videoUrl: "https://www.youtube.com/embed/10zX9F3mDu8",
    sections: [
      {
        heading: "Selection is the skill underneath everything else",
        blocks: [
          {
            type: "scenario",
            role: "You are assembling a patient handout at Lakeside Medical Associates.",
            text: "A nurse sends you three paragraphs pasted from a manufacturer's website. You drop them into your handout and the text arrives in blue Arial 14 with a gray background, nothing like the rest of your document. You spend eleven minutes manually re-formatting it. There is a keystroke that would have prevented all eleven.",
            task: "Learn to control what comes along when text moves — and to select exactly the text you mean, the first time."
          },
          {
            type: "paragraph",
            text: "Every edit in Word begins with a selection. Word applies commands to whatever is selected, so imprecise selection is the root cause of a surprising share of formatting problems — the stray space that gets bolded, the paragraph mark that carries its formatting into the next paragraph. Learning to select with intent removes a whole category of mistakes before it starts."
          },
          {
            type: "table",
            caption: "Selection shortcuts worth committing to memory",
            columns: [
              "To select",
              "Do this",
              "Use it when"
            ],
            rows: [
              [
                "A word",
                "Double-click it",
                "Replacing a single term"
              ],
              [
                "A sentence",
                "Ctrl + click anywhere in it",
                "Rewriting one sentence in a dense paragraph"
              ],
              [
                "A paragraph",
                "Triple-click in it",
                "Restyling or moving a whole block"
              ],
              [
                "A block of text",
                "Click at the start, Shift + click at the end",
                "Any span too long to drag comfortably"
              ],
              [
                "The whole document",
                "Ctrl + A",
                "Applying a font or spacing change everywhere"
              ],
              [
                "A vertical block",
                "Hold Alt and drag",
                "Stripping a column of numbers out of pasted text"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "The clipboard is the second idea. Cut removes text and holds it; copy duplicates it and holds it; paste places what is held. What most people never learn is that paste has options. Pasting normally brings the source formatting with it, which is why website text arrives looking like a website. Ctrl+Shift+V, or Paste Special > Keep Text Only, brings the words and leaves the formatting behind — and it is the single most useful keystroke in this lesson."
          },
          {
            type: "callout",
            variant: "version",
            text: "In Microsoft 365, Word can be set to default to Keep Text Only for pasted content: File > Options > Advanced > Cut, copy, and paste, and set 'Pasting from other programs' to 'Keep Text Only.' If you paste from the web frequently, changing this once saves the cleanup every time. Word 2024 has the same setting in the same place."
          }
        ]
      },
      {
        heading: "Place the insertion point",
        blocks: [
          {
            type: "paragraph",
            text: "The blinking vertical line is the insertion point. Whatever you type appears there. Click anywhere in the text to move it, or use the keyboard:"
          },
          {
            type: "table",
            columns: [
              "Keys",
              "Moves the insertion point"
            ],
            rows: [
              [
                "Arrow keys",
                "One character or one line at a time"
              ],
              [
                "Ctrl+Left or Ctrl+Right",
                "One word at a time"
              ],
              [
                "Home or End",
                "To the start or end of the line"
              ],
              [
                "Ctrl+Home or Ctrl+End",
                "To the very start or end of the document"
              ],
              [
                "Page Up or Page Down",
                "One screen at a time"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Backspace deletes the character to the left of the insertion point. Delete removes the character to the right. Add Ctrl to either key to delete a whole word."
          },
          {
            type: "tip",
            text: "If typing starts erasing the letters ahead of it, Overtype mode is on. Press the Insert key to turn it off."
          }
        ]
      },
      {
        heading: "Select exactly what you mean",
        blocks: [
          {
            type: "paragraph",
            text: "Word applies a command to whatever is selected, so selecting precisely is the first skill of editing."
          },
          {
            type: "table",
            columns: [
              "To select",
              "Do this"
            ],
            rows: [
              [
                "A word",
                "Double-click it"
              ],
              [
                "A sentence",
                "Hold Ctrl and click anywhere in the sentence"
              ],
              [
                "A paragraph",
                "Triple-click it"
              ],
              [
                "A line",
                "Point in the left margin until the pointer turns into a right-leaning arrow, then click"
              ],
              [
                "Any stretch of text",
                "Click at the start, then Shift+click at the end"
              ],
              [
                "A little more or less",
                "Hold Shift and press the arrow keys"
              ],
              [
                "The whole document",
                "Ctrl+A"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "To deselect, click anywhere in the text or press an arrow key."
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
              "Select the text.",
              "Press Ctrl+X to cut it (remove it and hold it) or Ctrl+C to copy it (leave it and hold a duplicate). The same commands are on the Home tab in the Clipboard group.",
              "Click where the text should go.",
              "Press Ctrl+V to paste."
            ]
          },
          {
            type: "paragraph",
            text: "Right after you paste, a small Paste Options button appears beside the text. Click it, or press Ctrl, to choose how the text should arrive:"
          },
          {
            type: "list",
            items: [
              "**Keep Source Formatting** brings the font, color and size from where you copied it.",
              "**Merge Formatting** keeps simple emphasis such as bold but matches the surrounding font.",
              "**Keep Text Only** brings the words alone and adopts the formatting around the insertion point."
            ]
          },
          {
            type: "paragraph",
            text: "Ctrl+Shift+V pastes text only in one step. Use it whenever you copy from a website or an email."
          }
        ]
      },
      {
        heading: "Move text by dragging",
        blocks: [
          {
            type: "paragraph",
            text: "For short moves on the same screen, dragging is faster than cutting and pasting."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select the text.",
              "Point at the selection, press and hold the mouse button, and drag. A small gray bar shows where the text will land.",
              "Release the button."
            ]
          },
          {
            type: "paragraph",
            text: "Hold Ctrl while you release to drop a copy and leave the original in place."
          }
        ]
      },
      {
        heading: "Collect several items with the Clipboard pane",
        blocks: [
          {
            type: "paragraph",
            text: "Ctrl+C normally holds one item at a time. The Office Clipboard holds up to 24."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "On the Home tab, click the small arrow at the bottom-right of the Clipboard group. The Clipboard pane opens on the left.",
              "Copy or cut several pieces of text, one after another. Each one appears in the pane, newest at the top.",
              "Click where you want an item, then click it in the pane to paste it. Paste All pastes every item in order."
            ]
          }
        ]
      },
      {
        heading: "Undo and redo",
        blocks: [
          {
            type: "paragraph",
            text: "Ctrl+Z undoes your last action. Press it again to keep stepping back. Ctrl+Y redoes what you undid. The Undo and Redo buttons are at the left end of the Home tab, and the arrow beside Undo shows a list of recent actions you can step back through."
          }
        ]
      },
      {
        heading: "Insert symbols the keyboard does not have",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click where the symbol should go.",
              "Go to Insert › Symbols › Symbol. A short list of recent symbols appears.",
              "Click More Symbols for the full set. The Special Characters tab lists common marks such as ©, ™, the nonbreaking hyphen and the section sign.",
              "Select a symbol and click Insert, then Close."
            ]
          },
          {
            type: "paragraph",
            text: "Word also converts some typing automatically. Type (c) for ©, (r) for ®, (tm) for ™, and 1/2 becomes ½."
          }
        ]
      },
      {
        heading: "Bringing in outside text cleanly",
        blocks: [
          {
            type: "worked-example",
            title: "Pasting three paragraphs from a website into a formatted handout",
            task: "Add manufacturer instructions to a patient handout so they match the handout's existing fonts and spacing rather than the website's.",
            steps: [
              {
                move: "Select the source text on the web page and copy it with Ctrl+C.",
                why: "Standard so far. The problem is not the copy — it is that the clipboard is carrying HTML formatting along with the words, and a normal paste will honor it."
              },
              {
                move: "In Word, place the insertion point where the text belongs, then press Ctrl+Shift+V.",
                why: "This is Paste Text Only. Word discards the source fonts, colors, and background shading and inserts plain characters, which immediately take on the formatting of the paragraph they land in. The eleven minutes of cleanup never happen."
              },
              {
                move: "If you already pasted normally, press Ctrl+Z and redo it — do not clean up by hand.",
                why: "Manually stripping formatting almost always leaves something behind: a hidden style, a character-level color, a residual background. Undoing and re-pasting correctly takes two seconds and leaves nothing."
              },
              {
                move: "Turn on Show/Hide (¶) and check what actually arrived.",
                why: "Pasted web text often carries line breaks where paragraph marks belong, which breaks spacing and list numbering later. Seeing the marks lets you fix the structure now rather than wondering later why a style will not apply correctly."
              }
            ],
            result: "Three paragraphs that match the handout exactly, with no residual web formatting and no manual cleanup.",
            takeaway: "Ctrl+Shift+V is the difference between importing words and importing someone else's design. Make it the default reflex for anything from outside your document."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Select exactly what you mean",
            prompt: "Match each selection to the fastest way to make it.",
            items: [
              { id: "a", text: "One word", match: "Double-click it" },
              { id: "b", text: "One sentence", match: "Hold Ctrl and click anywhere in it" },
              { id: "c", text: "One paragraph", match: "Triple-click it" },
              { id: "d", text: "Any stretch of text", match: "Click at the start, then Shift+click at the end" },
              { id: "e", text: "The whole document", match: "Ctrl+A" },
            ],
            explanation: "Selecting precisely is what makes cutting, copying and formatting quick and accurate.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which keyboard shortcut copies selected text?",
            options: [
              "Ctrl + X",
              "Ctrl + V",
              "Ctrl + C",
              "Ctrl + Z"
            ],
            correctIndex: 2,
            explanation: "Ctrl+C copies the selection to the clipboard, leaving the original in place. Its neighbors are worth learning together: Ctrl+X cuts (removes and holds), Ctrl+V pastes, and Ctrl+Z undoes.",
            optionRationales: [
              "Ctrl+X is cut — it removes the selected text and holds it on the clipboard rather than leaving it in place.",
              "Ctrl+V pastes whatever is currently on the clipboard. It is the other half of the operation, not the copy itself.",
              "Correct. Ctrl+C copies the selection to the clipboard and leaves the original text untouched.",
              "Ctrl+Z is undo, which reverses your last action. Useful, but unrelated to the clipboard."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file. It is a checklist that was put together in a hurry."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "The steps are out of order. Use cut and paste to move each step under the correct time of day, as the note at the top of the file explains.",
          "Use drag and drop to move the \"Last one out\" step to the very end.",
          "The checklist repeats one step twice. Delete the duplicate with a single selection and one keystroke.",
          "The pasted note near the bottom came from a website and has its own font and color. Copy it, paste it at the end of the document as text only, then delete the original.",
          "Open the Clipboard pane. Copy the phone number and the email address from the header, then use the pane to paste both at the bottom under \"Questions\".",
          "Insert a © symbol before the company name in the last line, and a ½ in place of \"one half\" in the steps.",
          "Delete a paragraph on purpose, then undo it. Redo it, then undo again so the paragraph is back."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Daily Front Desk Checklist.docx",
        url: "/practice/word/text-basics/Lakeside%20Daily%20Front%20Desk%20Checklist.docx"
      }
    ]
  },
  {
    slug: "formatting-text",
    title: "Formatting Text",
    description: "Learn how to change font, size, case, color, alignment, bold, italic, underline, and highlighting in Microsoft Word.",
    objectives: [
      "Apply font, size, color, and emphasis deliberately rather than decoratively",
      "Explain why bold, italic, and underline carry different conventional meanings",
      "Use Format Painter to copy formatting from one passage to another",
      "Recognize when direct formatting should be replaced by a style"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/EF8eSk-RrxM",
    sections: [
      {
        heading: "Formatting is communication, not decoration",
        blocks: [
          {
            type: "scenario",
            role: "You are producing a discharge instruction sheet at Lakeside Medical Associates.",
            text: "A patient needs to know two things above all: take the medication with food, and call immediately if a fever passes 101°F. You have written both. They sit in the middle of a wall of identical gray text, and the patient will read neither.",
            task: "Use formatting to make the most important information impossible to miss — and to make everything else recede."
          },
          {
            type: "paragraph",
            text: "Emphasis works by contrast, which means it is a budget. If you bold six things on a page, you have bolded nothing — the reader's eye has no landing place. A page with two bold phrases directs attention exactly where you want it. The discipline is not learning what the buttons do; it is restraint about how often you press them."
          },
          {
            type: "paragraph",
            text: "Conventions matter too, because readers have absorbed them. Bold signals importance and survives scanning. Italic signals a title, a term being defined, or a mild emphasis, and it is harder to read in long runs. Underline, on screen, reads as a hyperlink — underlining ordinary text is the fastest way to make readers click something that is not there. Use bold for emphasis and reserve underline for links."
          },
          {
            type: "table",
            caption: "What each treatment conventionally means",
            columns: [
              "Treatment",
              "Conventional meaning",
              "Avoid"
            ],
            rows: [
              [
                "Bold",
                "This is critical; do not skip it",
                "More than two or three per page"
              ],
              [
                "Italic",
                "Title of a work, a defined term, or light emphasis",
                "Long passages — it slows reading"
              ],
              [
                "Underline",
                "A hyperlink",
                "Ordinary emphasis, on screen especially"
              ],
              [
                "ALL CAPS",
                "Short labels and warnings only",
                "Sentences — capitals remove word shape and slow reading"
              ],
              [
                "Color",
                "Category or status, when there is a legend",
                "Color alone as the only signal — it fails for colorblind readers"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "Never let color be the only thing carrying meaning. Roughly one in twelve men has some form of color vision deficiency, and a red 'urgent' line that is otherwise identical to the rest of the text is invisible to them. Pair color with bold, an icon, or a word — 'Urgent: call the office' works for everyone."
          },
          {
            type: "tip",
            text: "Format Painter (the paintbrush on the Home tab) copies formatting rather than text. Click inside text formatted the way you want, click Format Painter, then drag across the target. Double-click the paintbrush to keep it active for multiple targets, and press Esc when you are done."
          }
        ]
      },
      {
        heading: "Fonts and sizes",
        blocks: [
          {
            type: "paragraph",
            text: "Select the text first, then use the Font group on the Home tab."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Open the Font box and point at a font name. Word shows a live preview on your selection before you commit.",
              "Click the font to apply it.",
              "Open the Font Size box and choose a size, or type any size, such as 13 or 15.5, and press Enter."
            ]
          },
          {
            type: "paragraph",
            text: "The Increase Font Size and Decrease Font Size buttons (A with an up or down arrow) step the size up or down. From the keyboard, press Ctrl+Shift+> or Ctrl+Shift+<."
          },
          {
            type: "paragraph",
            text: "Body text in most business documents sits between 10 and 12 points. Headings are usually 14 points or larger."
          }
        ]
      },
      {
        heading: "Bold, italic, underline and more",
        blocks: [
          {
            type: "table",
            columns: [
              "Command",
              "Shortcut",
              "Common use"
            ],
            rows: [
              [
                "Bold",
                "Ctrl+B",
                "Words a reader must not miss, such as a deadline"
              ],
              [
                "Italic",
                "Ctrl+I",
                "Titles of publications, or a light touch of emphasis"
              ],
              [
                "Underline",
                "Ctrl+U",
                "Rare in modern documents, because readers mistake it for a link"
              ],
              [
                "Strikethrough",
                "none",
                "Showing a change, such as an old price crossed out"
              ],
              [
                "Subscript",
                "Ctrl+=",
                "The 2 in H₂O"
              ],
              [
                "Superscript",
                "Ctrl+Shift+=",
                "The st in 1st, or the 2 in ft²"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Each command is a toggle. Click it again, or press the shortcut again, to turn it off."
          }
        ]
      },
      {
        heading: "Font color and highlighting",
        blocks: [
          {
            type: "list",
            items: [
              "**Font Color** (the A with a colored bar) changes the color of the letters. Click the arrow beside it for the full palette.",
              "**Text Highlight Color** (the highlighter pen) colors the background behind the letters, like a marker on paper. It works best as a temporary flag for a reviewer."
            ]
          },
          {
            type: "paragraph",
            text: "To use the highlighter freely, click its button with nothing selected. The pointer turns into a pen; drag across any text you want to mark. Press Esc when you are done."
          }
        ]
      },
      {
        heading: "Change case without retyping",
        blocks: [
          {
            type: "paragraph",
            text: "Select the text, then open Change Case (the Aa button) in the Font group:"
          },
          {
            type: "list",
            items: [
              "**Sentence case.** Capitalizes the first letter of each sentence.",
              "**lowercase** and **UPPERCASE.** All small or all capital letters.",
              "**Capitalize Each Word.** Useful for titles, though you may need to lowercase short words like \"of\" and \"the\" by hand.",
              "**tOGGLE cASE.** Fixes text typed with Caps Lock on."
            ]
          },
          {
            type: "paragraph",
            text: "Shift+F3 cycles through lowercase, UPPERCASE and Capitalize Each Word on the selected text."
          }
        ]
      },
      {
        heading: "Align text",
        blocks: [
          {
            type: "paragraph",
            text: "Alignment applies to whole paragraphs, so you only need to click inside the paragraph."
          },
          {
            type: "table",
            columns: [
              "Alignment",
              "Shortcut",
              "Use it for"
            ],
            rows: [
              [
                "Align Left",
                "Ctrl+L",
                "Body text in nearly every document"
              ],
              [
                "Center",
                "Ctrl+E",
                "Titles and short lines on flyers or certificates"
              ],
              [
                "Align Right",
                "Ctrl+R",
                "Dates, or numbers you want lined up on the right"
              ],
              [
                "Justify",
                "Ctrl+J",
                "Text in newspaper-style columns. It can leave uneven gaps between words."
              ]
            ]
          }
        ]
      },
      {
        heading: "Copy formatting with Format Painter",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click inside text that already looks the way you want.",
              "On the Home tab, click Format Painter (the paintbrush). The pointer turns into a brush.",
              "Drag across the text you want to match. It takes on the same formatting."
            ]
          },
          {
            type: "paragraph",
            text: "Double-click Format Painter instead to keep the brush on, so you can paint several places in a row. Press Esc to turn it off."
          }
        ]
      },
      {
        heading: "The Font dialog box and clearing formatting",
        blocks: [
          {
            type: "paragraph",
            text: "For options that are not on the Ribbon, press Ctrl+D or click the small arrow at the bottom-right of the Font group. The Font dialog box adds effects such as Small caps and All caps, and its Advanced tab controls the spacing between letters."
          },
          {
            type: "paragraph",
            text: "If formatting has piled up and you want to start over, select the text and click Clear All Formatting (the A with an eraser). Ctrl+Space removes character formatting, such as font changes and bold, but keeps paragraph settings like alignment."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Shortcuts that save clicks",
            prompt: "Match each command to its keyboard shortcut.",
            items: [
              { id: "a", text: "Bold", match: "Ctrl+B" },
              { id: "b", text: "Italic", match: "Ctrl+I" },
              { id: "c", text: "Center", match: "Ctrl+E" },
              { id: "d", text: "Align Left", match: "Ctrl+L" },
              { id: "e", text: "Justify", match: "Ctrl+J" },
            ],
            explanation: "Bold is for words a reader must not miss. Use it on only a few words per page so it keeps its effect.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which formatting option makes text appear slanted?",
            options: [
              "Bold",
              "Italic",
              "Underline",
              "Strikethrough"
            ],
            correctIndex: 1,
            explanation: "Italic slants the letterforms. It conventionally marks titles, defined terms, or light emphasis — but it is harder to read in long passages, so keep italic runs short.",
            optionRationales: [
              "Bold thickens the strokes to signal importance. It does not slant the letters.",
              "Correct. Italic slants the letterforms, conventionally marking titles, defined terms, or gentle emphasis.",
              "Underline draws a line beneath the text without changing its shape. On screen it reads as a hyperlink, so use it sparingly.",
              "Strikethrough draws a line through the text, marking it as deleted or superseded rather than slanting it."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, a notice that was typed with no formatting at all."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Make the title 24 point, bold and centered, in a different font from the body. Change it to UPPERCASE with Change Case, not by retyping.",
          "Make the subtitle italic and centered.",
          "Make every heading line 14 point, bold and dark blue. Format the first one by hand, then use Format Painter (double-click it) to copy the look to the others.",
          "The body text was typed with Caps Lock on in one paragraph. Fix it with tOGGLE cASE or Sentence case.",
          "Bold the one sentence a reader must not miss. Then explain, in a comment to yourself at the bottom of the page, why you chose that sentence.",
          "Apply superscript where the notice uses ordinal numbers, such as the 1st or 15th.",
          "Highlight the two details a coworker still needs to confirm, then right-align the \"Posted\" date line.",
          "Clear All Formatting from the last line, then make it small caps using the Font dialog box."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Flu Season Notice.docx",
        url: "/practice/word/formatting-text/Lakeside%20Flu%20Season%20Notice.docx"
      }
    ]
  },
  {
    slug: "find-and-replace",
    title: "Using Find & Replace",
    description: "Learn how to search for text, navigate results, and replace words or phrases efficiently in Microsoft Word.",
    objectives: [
      "Find text quickly and navigate results with the Navigation pane",
      "Use Replace All safely, and know when to replace one at a time instead",
      "Apply Match case and Find whole words only to avoid unintended matches",
      "Find and replace formatting, not just words"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/1KjDZRCjRTk",
    sections: [
      {
        heading: "The command that saves an hour and the mistake that costs one",
        blocks: [
          {
            type: "scenario",
            role: "You maintain practice documents at Lakeside Medical Associates.",
            text: "The practice's billing contact changes and you must update the name in a forty-page policy manual. You open Replace, type the old surname, type the new one, and click Replace All. Word reports 63 replacements. The name appeared 61 times — the other two were inside the words 'Manning' and 'planning,' which are now nonsense.",
            task: "Learn the two checkboxes that turn Replace All from a risk into a reliable tool."
          },
          {
            type: "paragraph",
            text: "Find (Ctrl+F) opens the Navigation pane and lists every match, letting you jump between them. Replace (Ctrl+H) swaps one string for another. The power of Replace All is genuine — it does in one second what would take forty minutes by hand — and so is its danger, because it does exactly what you asked across the entire document, including places you did not think about."
          },
          {
            type: "paragraph",
            text: "Two options in the More menu prevent nearly every Replace accident. Find whole words only stops 'Ann' from matching inside 'Manning' and 'planning.' Match case stops 'IT' from matching inside 'it,' 'with,' and 'admit.' Together they narrow the search to what you actually meant."
          },
          {
            type: "worked-example",
            title: "Replacing a name across a long document without breaking words",
            task: "Change every occurrence of the billing contact's surname in a forty-page manual, without touching words that merely contain those letters.",
            steps: [
              {
                move: "Press Ctrl+H, then click More to expand the options.",
                why: "The default Replace dialog hides the settings that make it safe. Expanding it first is the habit that prevents the mistake, because the checkboxes are not visible in the collapsed view."
              },
              {
                move: "Check 'Find whole words only' and 'Match case.'",
                why: "Whole words stops the match from landing inside a longer word. Match case ensures you replace the proper noun and not a lowercase coincidence. These two settings account for the overwhelming majority of Replace All accidents."
              },
              {
                move: "Click Find Next two or three times before replacing anything.",
                why: "This is the step that separates a careful operator from a hopeful one. Stepping through a few matches shows you what the search is actually catching. If the first three look right, the remaining sixty almost certainly are."
              },
              {
                move: "Click Replace All, then read the count Word reports.",
                why: "The count is a free verification. If you expected about sixty and Word says sixty-one, that is plausible. If it says two hundred, something matched far more broadly than you intended — press Ctrl+Z immediately, before doing anything else."
              }
            ],
            result: "Sixty-one accurate replacements and no corrupted words, verified by a count that matched expectation.",
            takeaway: "Expand More, restrict the match, spot-check with Find Next, then read the count. Replace All is safe when you have told it precisely what you mean."
          },
          {
            type: "tip",
            text: "Replace also works on formatting. With the cursor in the Find field, click Format > Font to search for, say, all red text and replace it with black — useful for stripping the editing marks out of a draft that circulated for comment."
          }
        ]
      },
      {
        heading: "Find text with the Navigation pane",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Press Ctrl+F, or click Find in the Editing group at the right end of the Home tab. The Navigation pane opens on the left with a search box at the top.",
              "Type the word or phrase you are looking for.",
              "Word highlights every match in yellow and reports how many it found. The Results tab lists each match with a little of the text around it.",
              "Click a result to jump to it, or use the up and down arrows under the search box to step through them."
            ]
          },
          {
            type: "paragraph",
            text: "Clear the search box, or close the pane, to remove the highlighting."
          }
        ]
      },
      {
        heading: "Replace text",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Press Ctrl+H, or click Replace in the Editing group. The Find and Replace dialog box opens on the Replace tab.",
              "In Find what, type the text to look for. In Replace with, type the new text.",
              "Click Find Next, Replace or Replace All.",
              "Click Close when you are finished."
            ]
          },
          {
            type: "list",
            items: [
              "**Find Next** moves to the next match without changing anything.",
              "**Replace** changes the current match and moves to the next one.",
              "**Replace All** changes every match at once and tells you how many it changed."
            ]
          },
          {
            type: "paragraph",
            text: "Replace one at a time when the word can mean different things in different places. Use Replace All only when you are sure every match should change, and read the count it reports. A surprisingly high number is a warning."
          }
        ]
      },
      {
        heading: "Narrow the search with More options",
        blocks: [
          {
            type: "paragraph",
            text: "Click More >> in the Find and Replace dialog box to see search options:"
          },
          {
            type: "table",
            columns: [
              "Option",
              "What it does",
              "Example"
            ],
            rows: [
              [
                "Match case",
                "Finds only the exact capitalization you typed",
                "Finds the name \"Hope\" but skips the word \"hope\""
              ],
              [
                "Find whole words only",
                "Skips matches that are part of a longer word",
                "Finds \"art\" but skips \"start\" and \"party\""
              ],
              [
                "Use wildcards",
                "Lets you search with patterns",
                "Advanced searches, such as any four-digit number"
              ],
              [
                "Sounds like (English)",
                "Finds words that sound similar",
                "Searching \"Smith\" also finds \"Smyth\""
              ],
              [
                "Ignore white-space characters",
                "Treats extra spaces as if they were not there",
                "Finds \"job site\" even if typed with two spaces"
              ]
            ]
          }
        ]
      },
      {
        heading: "Find and replace formatting and special characters",
        blocks: [
          {
            type: "paragraph",
            text: "The Format and Special buttons at the bottom of the expanded dialog box let you search for things that are not ordinary words."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Click in Find what. Leave it empty to search for formatting alone, or type text to find that text only when it has the formatting.",
              "Click Format › Font and choose the formatting to find, such as Bold. It appears under the Find what box.",
              "Click in Replace with and use Format again to set the new formatting.",
              "Click Replace All."
            ]
          },
          {
            type: "paragraph",
            text: "Click No Formatting to clear a format setting before your next search."
          },
          {
            type: "paragraph",
            text: "Special lets you find characters you cannot type into the box, such as a paragraph mark (^p) or a tab (^t). Replacing two spaces with one is a classic cleanup: type two spaces in Find what, one space in Replace with, and click Replace All until Word reports 0 replacements."
          }
        ]
      },
      {
        heading: "Jump to a page with Go To",
        blocks: [
          {
            type: "paragraph",
            text: "The Go To tab in the same dialog box (Ctrl+G) jumps to a page, section, line, heading or comment by number. It is the quickest way to answer \"can you check page 14?\""
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Narrow the search",
            prompt: "Match each More option to what it does.",
            items: [
              { id: "a", text: "Match case", match: "Finds only the exact capitalization you typed" },
              { id: "b", text: "Find whole words only", match: "Skips matches inside longer words, so art doesn't match start" },
              { id: "c", text: "Sounds like", match: "Finds words that sound alike, such as Smith and Smyth" },
              { id: "d", text: "Ignore white-space characters", match: "Treats extra spaces as if they were not there" },
            ],
            explanation: "Before you click Replace All, turn on Find whole words only and Match case so you don't change words you meant to keep.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which keyboard shortcut opens Find & Replace?",
            options: [
              "Ctrl + F",
              "Ctrl + G",
              "Ctrl + H",
              "Ctrl + R"
            ],
            correctIndex: 2,
            explanation: "Ctrl+H opens Find and Replace with the Replace tab active. Ctrl+F opens Find alone in the Navigation pane, which is what you want when you only need to locate something rather than change it.",
            optionRationales: [
              "Ctrl+F opens Find in the Navigation pane. It locates text but offers no way to replace it.",
              "Ctrl+G opens Go To, which jumps to a specific page, section, or bookmark rather than searching for text.",
              "Correct. Ctrl+H opens the dialog with the Replace tab active, ready to swap one string for another.",
              "Ctrl+R right-aligns the current paragraph. It is a formatting shortcut, unrelated to searching."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, a policy document that needs several updates."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Use the Navigation pane to find out how many times \"deposit\" appears. Write the number down.",
          "The office manager has changed. Replace every \"Bell\" with \"Okafor\". Turn on Match case and Find whole words only first, and explain in one sentence what would have gone wrong without them.",
          "Replace each \"e-mail\" with \"email\" one at a time, checking each match. Skip the one inside the web address.",
          "Somebody typed two spaces after many periods. Replace two spaces with one until Word reports 0 replacements.",
          "Use Format with Replace to change all underlined text to bold with no underline.",
          "Use Go To to jump to page 3, and add a line at the top of it that reads \"Reviewed\" followed by the current month and year.",
          "Write down how many replacements each Replace All made. Compare the numbers to your count from step 1 for any surprises."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Billing and Payment Policy.docx",
        url: "/practice/word/find-and-replace/Lakeside%20Billing%20and%20Payment%20Policy.docx"
      }
    ]
  },
  {
    slug: "lists",
    title: "Lists (Bulleted, Numbered & Multilevel)",
    description: "Learn how to create, customize, and manage bulleted, numbered, and multilevel lists in Microsoft Word.",
    objectives: [
      "Choose between a bulleted and a numbered list based on whether order matters",
      "Build a multilevel list and promote or demote items with Tab and Shift+Tab",
      "Restart or continue numbering when Word guesses wrong",
      "Explain why manually typed numbers cause problems that list formatting avoids"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/IoLbk8SUR6I",
    sections: [
      {
        heading: "The choice between bullets and numbers is a meaning choice",
        blocks: [
          {
            type: "scenario",
            role: "You are writing front-desk procedures at Lakeside Medical Associates.",
            text: "You document the check-in process as a bulleted list. A new hire reads it, verifies insurance before confirming the patient's identity, and discloses coverage details to the wrong person. The steps were all correct. Nothing told the reader they had to happen in order.",
            task: "Use list type to communicate whether sequence matters — because readers genuinely read it that way."
          },
          {
            type: "paragraph",
            text: "Numbers mean sequence: do this, then this, then this. Bullets mean membership: these items belong to a set, in no particular order. Readers process that distinction automatically, which is exactly why using the wrong one misleads them. Any procedure where doing step three before step two causes a problem must be numbered."
          },
          {
            type: "paragraph",
            text: "There is also a mechanical reason to use Word's list formatting rather than typing numbers yourself. A real numbered list renumbers itself when you insert or delete an item. A list of hand-typed numbers does not — insert a step in the middle and you must retype everything below it, and sooner or later a document goes out with two step fours. Let Word own the numbering."
          },
          {
            type: "table",
            caption: "Which list type to use",
            columns: [
              "Content",
              "List type",
              "Reason"
            ],
            rows: [
              [
                "Check-in procedure",
                "Numbered",
                "Order is required; doing them out of sequence causes harm"
              ],
              [
                "Documents to bring to an appointment",
                "Bulleted",
                "All are needed; order is irrelevant"
              ],
              [
                "Policy manual with sections and subsections",
                "Multilevel",
                "Hierarchy is part of the meaning and cross-references depend on it"
              ],
              [
                "Ranked priorities",
                "Numbered",
                "The numbers carry the ranking, not just the sequence"
              ]
            ]
          },
          {
            type: "tip",
            text: "Inside a list, Tab demotes an item to the next level and Shift+Tab promotes it. This is far faster than the Multilevel List menu, and it works while you are typing, so you never have to break your rhythm to restructure."
          }
        ]
      },
      {
        heading: "Bulleted or numbered?",
        blocks: [
          {
            type: "paragraph",
            text: "Use a numbered list when the order matters: steps in a procedure, ranked choices, items someone will refer to by number. Use a bulleted list when the order does not matter: supplies to bring, features to remember."
          }
        ]
      },
      {
        heading: "Create a list",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the lines you want in the list. Each line must be its own paragraph, ending with Enter.",
              "On the Home tab, in the Paragraph group, click Bullets or Numbering."
            ]
          },
          {
            type: "paragraph",
            text: "Or start a list as you type. Type an asterisk and a space (* ) for bullets, or 1. and a space for numbers. Word turns the line into a list item. Each time you press Enter a new item starts. Press Enter twice, or Backspace at the start of an empty item, to end the list."
          },
          {
            type: "tip",
            text: "Never type numbers by hand in a long procedure. Inserting a step in the middle means renumbering everything after it, and a list built with the Numbering button renumbers itself."
          }
        ]
      },
      {
        heading: "Choose a bullet or number style",
        blocks: [
          {
            type: "paragraph",
            text: "Click the arrow beside Bullets or Numbering for the library of styles, such as check marks and squares, or 1), a. and i."
          },
          {
            type: "paragraph",
            text: "To make your own bullet, click Bullets › Define New Bullet:"
          },
          {
            type: "list",
            items: [
              "**Symbol** picks any character from any font, such as a check mark from Wingdings.",
              "**Picture** uses a small image.",
              "**Font** changes the bullet's size and color without changing the text."
            ]
          }
        ]
      },
      {
        heading: "Indent items to build levels",
        blocks: [
          {
            type: "paragraph",
            text: "Press Tab at the start of a list item to demote it one level. It moves right and takes a different bullet or number style. Shift+Tab promotes it back to the left. The Increase Indent and Decrease Indent buttons in the Paragraph group do the same."
          },
          {
            type: "paragraph",
            text: "A multilevel list gives each level its own style, such as 1. then a. then i. To choose a scheme, select the list and click Multilevel List in the Paragraph group."
          }
        ]
      },
      {
        heading: "Restart or continue numbering",
        blocks: [
          {
            type: "paragraph",
            text: "Word guesses whether a new list continues the last one. When it guesses wrong:"
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Right-click the first number of the list you want to fix.",
              "Choose Restart at 1 to begin again, or Continue Numbering to pick up where the last list stopped."
            ]
          },
          {
            type: "paragraph",
            text: "To start at any other number, right-click and choose Set Numbering Value, then type the number."
          }
        ]
      },
      {
        heading: "Fix list spacing and alignment",
        blocks: [
          {
            type: "paragraph",
            text: "Lists use the paragraph spacing of your document. To tighten a long list, select it, open Line and Paragraph Spacing in the Paragraph group, and remove the space after paragraphs. To change how far the bullets sit from the text, right-click a bullet or number and choose Adjust List Indents."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Bullets, numbers or multilevel?",
            prompt: "Sort each piece of content by the list type it needs.",
            buckets: [
              { id: "num", label: "Numbered" },
              { id: "bul", label: "Bulleted" },
              { id: "multi", label: "Multilevel" },
            ],
            items: [
              { id: "a", text: "Check-in steps that must be done in order", bucket: "num" },
              { id: "b", text: "Documents to bring to an appointment", bucket: "bul" },
              { id: "c", text: "A policy manual with sections and subsections", bucket: "multi" },
              { id: "d", text: "Priorities ranked from most to least important", bucket: "num" },
              { id: "e", text: "Items to pack for a staff training day", bucket: "bul" },
            ],
            explanation: "Use numbers when order or ranking matters, bullets when it doesn't, and multilevel when the structure itself carries meaning.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What type of list should you use when the order of items matters?",
            options: [
              "Bulleted list",
              "Multilevel list",
              "Numbered list",
              "Custom symbol list"
            ],
            correctIndex: 2,
            explanation: "Numbers signal sequence, so numbered lists are correct whenever the steps must happen in order. Bullets signal membership in a set, which tells the reader that order does not matter — a genuinely misleading signal on a procedure.",
            optionRationales: [
              "Bullets tell the reader the items form a set with no required order, which is precisely the wrong signal for a sequence.",
              "Multilevel lists express hierarchy — sections and subsections. They can be numbered, but the hierarchy is what they are for.",
              "Correct. Numbers communicate sequence, and Word renumbers automatically when you insert or remove a step.",
              "Custom symbols change how a bullet looks. That is decoration; it does not convey order."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, a new front desk employee guide where every list was typed as plain lines."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Format the \"First day\" steps as a numbered list using the 1) style.",
          "Format \"What to bring\" as a bulleted list. Define a new bullet using a symbol from the Wingdings font, and make the bullets dark green.",
          "The \"Who to ask\" section has a person on each line followed by the topics they handle. Turn it into a two-level list: each person at level 1 and their topics demoted to level 2.",
          "The \"First week\" steps should continue the numbering from \"First day\". Make them continue instead of restarting.",
          "Change the \"Emergency procedure\" list to start at 1 and use the A. B. C. style.",
          "Remove the space between the items in the \"What to bring\" list so it fits on fewer lines.",
          "Add one more item to the middle of the \"First day\" list and confirm the numbers below it update on their own."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside New Employee Guide.docx",
        url: "/practice/word/lists/Lakeside%20New%20Employee%20Guide.docx"
      }
    ]
  },
  {
    slug: "hyperlinks",
    title: "Links (Hyperlinks)",
    description: "Learn how to insert, edit, follow, and remove hyperlinks in Microsoft Word.",
    objectives: [
      "Insert, edit, and remove hyperlinks, including links to places within the document",
      "Write link text that makes sense to someone reading it out of context",
      "Explain why 'click here' is a problem for screen reader users",
      "Control Word's automatic hyperlink formatting"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/RKHWsWVjLJ0",
    sections: [
      {
        heading: "Link text is read out loud",
        blocks: [
          {
            type: "scenario",
            role: "You are publishing the patient resources page at Lakeside Medical Associates.",
            text: "Your document has nine links, and every one says 'click here.' A patient using a screen reader asks it to list the links on the page — a standard way to navigate. The software reads: click here, click here, click here, nine times. The page is unusable, and nothing about it looks wrong on screen.",
            task: "Write link text that says where the link goes, so the document works for everyone reading it."
          },
          {
            type: "paragraph",
            text: "Screen readers can extract a list of every link in a document, and many people navigate that way rather than reading linearly. That means link text has to make sense standing alone. 'Click here' conveys nothing out of context. 'Download the new patient intake form' conveys everything, and it reads better on screen too."
          },
          {
            type: "paragraph",
            text: "The rule is simple: put the destination in the link text itself. Instead of 'For directions, click here,' write 'See directions to our Lakeside office.' Instead of 'Our hours are listed here,' write 'View our current office hours.' The sentence gets shorter and the document gets more accessible at the same time."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Printed documents cannot be clicked. If a document will be printed as well as read on screen, write the destination so it survives on paper — 'visit lakesidemedical.example/forms' — or add the address in parentheses after a descriptive link. A printed page full of blue underlined 'click here' is a dead end."
          },
          {
            type: "tip",
            text: "Ctrl+K inserts or edits a hyperlink on the selected text. In the same dialog, the ScreenTip button sets the tooltip that appears on hover, which is a good place for a note like 'opens in a new window' or 'PDF, 400 KB.'"
          }
        ]
      },
      {
        heading: "Insert a link",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the text that should become the link. Choose words that say where the link goes, such as \"Pay your invoice online\", not \"click here\".",
              "Press Ctrl+K, or go to Insert › Links › Link. The Insert Hyperlink dialog box opens with your text in the Text to display box.",
              "Under Link to, choose the kind of link, then fill in the address (see the list below).",
              "Click ScreenTip to add a short note that appears when someone points at the link.",
              "Click OK. The text turns blue and underlined."
            ]
          },
          {
            type: "list",
            items: [
              "**Existing File or Web Page:** type or paste the full web address, starting with https://.",
              "**Place in This Document:** pick a heading or bookmark to jump to inside the same document.",
              "**E-mail Address:** type an email address and, if you like, a subject line. Clicking the link opens a new email."
            ]
          }
        ]
      },
      {
        heading: "Follow a link",
        blocks: [
          {
            type: "paragraph",
            text: "Point at the link to see its address. To open it, hold Ctrl and click. Word requires the Ctrl key so that clicking a link while editing does not jump you away from your work. That setting lives in File › Options › Advanced, under Use Ctrl+Click to follow hyperlink."
          }
        ]
      },
      {
        heading: "Edit a link",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Right-click the link and choose Edit Link.",
              "Change the Text to display, the address, or both.",
              "Click OK."
            ]
          },
          {
            type: "paragraph",
            text: "You can also change a link's words by typing over them in the document, as long as you do not select the whole link and delete it."
          }
        ]
      },
      {
        heading: "Remove a link",
        blocks: [
          {
            type: "paragraph",
            text: "Right-click the link and choose Remove Link. The words stay, but they are no longer clickable and lose the blue underline. To remove the link and the text, select it and press Delete."
          }
        ]
      },
      {
        heading: "Automatic links",
        blocks: [
          {
            type: "paragraph",
            text: "When you type a web address or email address and press Space or Enter, Word turns it into a link automatically. If you did not want that, press Ctrl+Z immediately. The link goes away but the text stays."
          },
          {
            type: "paragraph",
            text: "To stop automatic links completely, go to File › Options › Proofing › AutoCorrect Options. On the AutoFormat As You Type tab, clear Internet and network paths with hyperlinks."
          }
        ]
      },
      {
        heading: "Link to a place in the same document",
        blocks: [
          {
            type: "paragraph",
            text: "Long documents are easier to use when a summary at the top links to the sections below. For the target to appear under Place in This Document, it must use a heading style such as Heading 1, or have a bookmark. To make a bookmark, select the text, go to Insert › Links › Bookmark, type a name with no spaces, and click Add."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Good link text or not?",
            prompt: "Sort each link text. A screen reader may read links on their own, out of context.",
            buckets: [
              { id: "good", label: "Makes sense on its own" },
              { id: "bad", label: "Needs rewriting" },
            ],
            items: [
              { id: "a", text: "Download the patient intake form", bucket: "good" },
              { id: "b", text: "click here", bucket: "bad" },
              { id: "c", text: "Read the 2026 holiday schedule", bucket: "good" },
              { id: "d", text: "https://www.example.com/forms/intake-v3.pdf", bucket: "bad" },
              { id: "e", text: "more", bucket: "bad" },
            ],
            explanation: "Link text should say where the link goes. Text like \"click here\" or a long web address tells a listener nothing.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "How do you follow a hyperlink in a Word document?",
            options: [
              "Double-click the link",
              "Hold Ctrl and click the link",
              "Right-click and select Open Hyperlink",
              "Press Enter while the link is selected"
            ],
            correctIndex: 1,
            explanation: "In the Word desktop app, links are Ctrl+click by default so that a normal click can place your cursor for editing without launching a browser.",
            optionRationales: [
              "Double-clicking selects the word under the cursor. It edits the link text rather than following the link.",
              "Correct. Ctrl+click follows the link, while a plain click places the insertion point so you can edit the text.",
              "Right-click does offer Open Hyperlink on its menu, so this works — but it is three actions where Ctrl+click is one, and it is not the standard method.",
              "Pressing Enter with a link selected replaces the selected text with a new paragraph. That deletes the link rather than following it."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, a resource sheet for patients."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Turn \"Lakeside online portal\" into a link to https://portal.lakesidemedical.example with a ScreenTip that reads \"Sign in with your account number\".",
          "Make \"email our office\" a link that opens an email to office@lakesidemedical.example with the subject line \"Question about my appointment\".",
          "The \"Jump to\" list at the top names three sections. Link each one to its heading in the same document. Ctrl+click each link to test it.",
          "Two links in the \"Useful websites\" section say \"click here\". Edit each one so its text says where it goes, without changing the address.",
          "One web address in the file was typed incorrectly. Ctrl+click each link to test it, then fix the broken one.",
          "Remove the link from \"our front door\", which is directions, not a web page.",
          "Type the address https://www.ready.gov at the end of the document and press Enter, then undo only the automatic link so the address stays as plain text."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Patient Resource Sheet.docx",
        url: "/practice/word/hyperlinks/Lakeside%20Patient%20Resource%20Sheet.docx"
      }
    ]
  },
  {
    slug: "printing-documents",
    title: "Printing Documents",
    description: "Learn how to access the Print pane, select a printer, adjust print settings, and print specific pages in Microsoft Word.",
    objectives: [
      "Preview a document accurately before committing it to paper",
      "Print a specific page range, selection, or set of pages",
      "Choose duplex, collation, and scaling settings appropriately",
      "Diagnose the common causes of a document that prints differently than it appears"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/WyGxKzUjUS8",
    sections: [
      {
        heading: "Print preview is a proofreading tool",
        blocks: [
          {
            type: "scenario",
            role: "You are preparing packets for tomorrow's new-patient orientation at Lakeside Medical Associates.",
            text: "You send forty copies of a six-page packet to the printer. Two hundred and forty sheets later, you discover a seventh page containing one orphaned line — 'Thank you for choosing Lakeside.' Forty extra sheets, forty stapling errors, and a recycling bin full of paper.",
            task: "Use the print pane to catch layout problems before they become physical objects."
          },
          {
            type: "paragraph",
            text: "The print pane in Backstage view shows the document as the printer will produce it, including margins the screen view can hide. Check the page count first — a document that shows six pages on screen and seven in preview has an orphaned line, a stray page break, or an empty paragraph at the end. Deleting that is thirty seconds of work that saves forty sheets."
          },
          {
            type: "table",
            caption: "Print settings worth understanding before a large job",
            columns: [
              "Setting",
              "What it does",
              "When it matters"
            ],
            rows: [
              [
                "Print Range",
                "Prints specific pages, e.g. 1-3, 7",
                "Reprinting one corrected page instead of the whole packet"
              ],
              [
                "Print Selection",
                "Prints only the highlighted text",
                "Pulling one section out of a long document"
              ],
              [
                "Collated",
                "Produces complete sets in order",
                "Any multi-page document you will hand out as packets"
              ],
              [
                "Print on Both Sides",
                "Duplex printing",
                "Halves the paper for anything over two pages"
              ],
              [
                "Scale to Paper Size",
                "Fits the layout to the loaded paper",
                "A document laid out for Letter printing on A4, or the reverse"
              ]
            ]
          },
          {
            type: "tip",
            text: "If a document prints with different line breaks than it shows on screen, the usual cause is a font the printer does not have, or a printer driver substituting one. Exporting to PDF and printing that instead embeds the fonts and guarantees the output matches what you designed."
          }
        ]
      },
      {
        heading: "Open the Print pane",
        blocks: [
          {
            type: "paragraph",
            text: "Press Ctrl+P, or go to File › Print. The Print pane has settings on the left and a preview of your document on the right. Nothing prints until you click the Print button at the top."
          },
          {
            type: "paragraph",
            text: "Use the arrows under the preview to page through the document, and the zoom slider at the bottom-right to look closer. The preview is your last chance to catch a stray blank page or a table split across two pages."
          }
        ]
      },
      {
        heading: "Choose a printer and number of copies",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Open the Printer list and choose a printer. Printer Properties, under the list, opens the printer's own settings, such as paper tray and print quality.",
              "Type the number of copies in the Copies box."
            ]
          },
          {
            type: "tip",
            text: "To save a document as a PDF without paper, choose Microsoft Print to PDF as the printer. It is also a good way to practice print settings on a computer with no printer attached."
          }
        ]
      },
      {
        heading: "Print only some pages",
        blocks: [
          {
            type: "paragraph",
            text: "Under Settings, the first box decides how much of the document prints:"
          },
          {
            type: "list",
            items: [
              "**Print All Pages.** The whole document.",
              "**Print Selection.** Only the text you selected before opening the Print pane.",
              "**Print Current Page.** The page your insertion point is on.",
              "**Custom Print.** The pages you type in the Pages box."
            ]
          },
          {
            type: "paragraph",
            text: "In the Pages box, use commas and hyphens. \"1-3, 5\" prints pages 1, 2, 3 and 5. \"4-\" prints from page 4 to the end. Typing page numbers in the Pages box switches the setting to Custom Print on its own."
          }
        ]
      },
      {
        heading: "Choose sides, collation, orientation and paper",
        blocks: [
          {
            type: "table",
            columns: [
              "Setting",
              "Choices",
              "Notes"
            ],
            rows: [
              [
                "Sides",
                "Print One Sided, Print on Both Sides (flip on long edge or short edge), Manually Print on Both Sides",
                "Long edge is for portrait pages bound on the side. Manual duplex prompts you to turn the stack over."
              ],
              [
                "Collation",
                "Collated or Uncollated",
                "Collated prints complete sets: 1, 2, 3, then 1, 2, 3. Uncollated prints all copies of page 1, then all of page 2."
              ],
              [
                "Orientation",
                "Portrait or Landscape",
                "This changes the document's page setup, not just the printout."
              ],
              [
                "Paper size",
                "Letter, Legal and others",
                "Match the paper actually in the printer."
              ],
              [
                "Margins",
                "Normal, Narrow, Wide and others",
                "Also changes the document itself"
              ],
              [
                "Pages per sheet",
                "1, 2, 4, 6, 8 or 16",
                "Shrinks several pages onto one sheet, such as a pocket copy"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Changes to orientation, paper size and margins in the Print pane change your document. Check the preview after each one."
          }
        ]
      },
      {
        heading: "Print and check",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Check the page count in the preview against what you expect.",
              "Click Print.",
              "Collect the pages and check the first copy before printing a large batch."
            ]
          },
          {
            type: "paragraph",
            text: "When something prints differently from the screen, the usual causes are a mismatched paper size, margins narrower than the printer can handle, or a blank page made by an extra paragraph mark at the end. Turn on Show/Hide ¶ on the Home tab to spot stray paragraph marks."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Print only what you need",
            prompt: "Match each print setting to when you would use it.",
            items: [
              { id: "a", text: "Print Range (e.g. 1-3, 7)", match: "Reprinting one corrected page instead of the whole file" },
              { id: "b", text: "Collated", match: "Handing out complete sets of a multi-page document" },
              { id: "c", text: "Print on Both Sides", match: "Saving paper on anything over two pages" },
              { id: "d", text: "Pages per sheet", match: "Fitting several pages onto one sheet for a quick review" },
              { id: "e", text: "Print Selection", match: "Printing only the highlighted text" },
            ],
            explanation: "Check Print Preview before you print. It is the last chance to catch a stray blank page or a table that runs off the edge.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Where can you preview how your document will look before printing?",
            options: [
              "The View tab",
              "The Home tab",
              "The Print pane in Backstage view",
              "The Page Layout dialog box"
            ],
            correctIndex: 2,
            explanation: "File > Print opens Backstage view with a live preview beside the settings, so you can check pagination and margins and adjust settings in the same place before committing to paper.",
            optionRationales: [
              "The View tab changes how you see the document while editing — Read Mode, zoom, multiple pages. It is not the print preview.",
              "The Home tab holds text formatting commands. Nothing there previews printed output.",
              "Correct. File > Print shows a live preview next to the print settings, so you can catch and fix problems before printing.",
              "The Page Layout dialog sets margins, orientation, and paper size. It changes the layout but does not preview the printed result."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, an orientation packet. Use Microsoft Print to PDF as your printer if you do not have a real one."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the Print pane and page through the preview. One page holds almost nothing. Close the Print pane, turn on Show/Hide ¶, find what pushes that text onto its own page, and fix it so the page disappears.",
          "Print only pages 2 and 4 to a PDF named \"Packet Pages 2 and 4\".",
          "Select the contact table on the last page and print only the selection.",
          "Set up the print settings for 25 complete, two-sided copies of the whole packet, flipped on the long edge. Write down each setting you chose instead of printing all 25.",
          "Print the whole packet with 2 pages per sheet to a PDF named \"Pocket Packet\". Open the PDF and judge whether the text is still readable.",
          "Change the orientation to Landscape in the Print pane, look at the preview, then explain in one sentence why you changed it back."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Orientation Packet.docx",
        url: "/practice/word/printing-documents/Lakeside%20Orientation%20Packet.docx"
      }
    ]
  }
];
