import { Lesson } from "@/types/lesson";

export const powerpointModule2Lessons: Lesson[] = [
  {
    slug: "powerpoint-text-basics",
    title: "PowerPoint Text Basics",
    description: "Learn how to select text, cut, copy, paste, drag text, and format text using the tools on the Home tab.",
    objectives: [
      "Add and edit text in placeholders and text boxes",
      "Select text efficiently with keyboard shortcuts",
      "Apply formatting that stays consistent with the deck's theme",
      "Recognize when a slide is carrying too much text"
    ],
    duration: "9 min",
    videoUrl: "https://www.youtube.com/embed/IXEEtJNtUt8",
    sections: [
      {
        heading: "The word limit is the design",
        blocks: [
          {
            type: "scenario",
            role: "You present quarterly results at Lakeside Medical Associates.",
            text: "Your key slide holds ninety words in five bullets. You watch the room read it, and by the time you reach your second sentence they have finished and are checking their phones. The information was delivered. The point was not.",
            task: "Reduce each slide to what genuinely benefits from being seen, and move the rest to the notes."
          },
          {
            type: "paragraph",
            text: "A commonly cited guide is roughly six words per line and six lines per slide. The number matters less than the principle behind it: a slide is glanced at, not read. Anything requiring sustained reading belongs in a handout or in the notes pane."
          },
          {
            type: "paragraph",
            text: "Font size is the other half. Twenty-four point is a sensible floor for body text — not for aesthetics, but because it is what remains legible from the back of a room. If your content only fits at eighteen point, the slide has too much on it, and shrinking the type just makes it unreadable as well as crowded."
          },
          {
            type: "table",
            caption: "Where content belongs",
            columns: [
              "Content",
              "Put it",
              "Because"
            ],
            rows: [
              [
                "The single point of the slide",
                "The slide, as a short phrase",
                "It anchors what you are saying"
              ],
              [
                "Your supporting explanation",
                "The notes pane",
                "You say it; the audience listens rather than reads"
              ],
              [
                "Detailed figures and tables",
                "A handout",
                "Detail needs reading time a live audience does not have"
              ],
              [
                "The source of a statistic",
                "A small line on the slide",
                "It establishes credibility without being read aloud"
              ]
            ]
          }
        ]
      },
      {
        heading: "Select and edit text",
        blocks: [
          {
            type: "paragraph",
            text: "Click inside a placeholder or text box to place the insertion point, then type. The selection shortcuts from Word work here too: double-click a word, triple-click a paragraph, Shift+click to extend, Ctrl+A to select all the text in the box."
          },
          {
            type: "paragraph",
            text: "There are two ways to select a placeholder, and they act differently:"
          },
          {
            type: "list",
            items: [
              "**Click inside it.** The border is dashed and commands apply to the text you select.",
              "**Click its border.** The border turns solid and commands apply to all the text in the box at once. Pressing Delete now removes the whole box."
            ]
          }
        ]
      },
      {
        heading: "Cut, copy, paste and drag",
        blocks: [
          {
            type: "paragraph",
            text: "Ctrl+X, Ctrl+C and Ctrl+V cut, copy and paste as in any Office app. After pasting, the Paste Options button offers:"
          },
          {
            type: "list",
            items: [
              "**Use Destination Theme** to make the text match this presentation.",
              "**Keep Source Formatting** to keep the look it had where you copied it.",
              "**Picture** to paste the text as an image (avoid this; it cannot be edited or read aloud).",
              "**Keep Text Only** to bring just the words."
            ]
          },
          {
            type: "paragraph",
            text: "To move text, select it and drag it to a new spot, in the same placeholder or another one. Hold Ctrl as you drop to copy instead."
          }
        ]
      },
      {
        heading: "Format text",
        blocks: [
          {
            type: "paragraph",
            text: "The Font group on the Home tab sets font, size, bold, italic, underline, shadow, strikethrough, character spacing, change case and font color. Increase and Decrease Font Size step the size up and down, and Clear All Formatting returns text to the placeholder's style. Format Painter copies formatting from one piece of text to another, just as in Word."
          },
          {
            type: "paragraph",
            text: "Formatting placeholder text by hand on one slide makes it inconsistent with the rest of the deck. When the same change should apply everywhere, such as a different title font, change it once in Slide Master view (Module 3) instead."
          }
        ]
      },
      {
        heading: "When text does not fit",
        blocks: [
          {
            type: "paragraph",
            text: "As text overflows a placeholder, PowerPoint shrinks it to fit, and the AutoFit Options button appears at the box's bottom-left. Click it to choose:"
          },
          {
            type: "table",
            columns: [
              "Option",
              "Result"
            ],
            rows: [
              [
                "AutoFit Text to Placeholder",
                "Keep shrinking the text (the default)"
              ],
              [
                "Stop Fitting Text to This Placeholder",
                "Let the text run past the edge"
              ],
              [
                "Split Text Between Two Slides",
                "Move the second half to a new slide with the same title"
              ],
              [
                "Continue on a New Slide",
                "Start a new slide for the extra text"
              ],
              [
                "Change to Two Columns",
                "Arrange the text in two columns"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Shrinking text is a warning sign. Text small enough to fit too many bullets is too small to read from the back of a room. Split the slide or cut words instead."
          },
          {
            type: "tip",
            text: "A good slide supports what you say rather than repeating it. Aim for a few words per line and no more than about six lines; put the rest in your speaker notes."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Where does it go?",
            prompt: "Match each piece of content to where it belongs.",
            items: [
              { id: "a", text: "The single point of the slide", match: "On the slide, as a short phrase" },
              { id: "b", text: "Your supporting explanation", match: "The notes pane" },
              { id: "c", text: "Detailed figures and tables", match: "A handout" },
              { id: "d", text: "The source of a statistic", match: "A small line on the slide" },
            ],
            explanation: "The slide supports what you say. The detail goes in your notes or a handout, so the audience listens instead of reading.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "How do you select all text in a text box in PowerPoint?",
            options: [
              "Right-click the text box and choose Select All",
              "Click the text box, then press Ctrl + A",
              "Double-click the text box border",
              "Go to Home → Select → Select All Text"
            ],
            correctIndex: 1,
            explanation: "Clicking the text box places your cursor inside it, and Ctrl+A then selects all the text within that box rather than every object on the slide.",
            optionRationales: [
              "PowerPoint's right-click menu for a text box has no Select All command.",
              "Correct. Click into the box to place the cursor, then Ctrl+A selects all the text inside it.",
              "Double-clicking the border selects the text box as an object, which lets you format the box rather than edit its text. Useful, but not the same thing.",
              "Home > Select offers Select All for objects on the slide, not for text inside one box."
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
          "Slide 3 has far too much text and PowerPoint has shrunk it. Use the AutoFit Options button to split the text between two slides, then shorten each bullet to eight words or fewer.",
          "Move the bullet that is in the wrong place on slide 2 by dragging it.",
          "Copy the paragraph from the Word document text on slide 5 (it was pasted with its own font and color). Paste it again on the same slide using Keep Text Only, then delete the original.",
          "Change the title on slide 4 to Capitalize Each Word with Change Case, and fix any short words that should stay lowercase.",
          "Use Format Painter to make the highlighted phrase on slide 2 match the one on slide 4.",
          "Slide 6's title was formatted by hand. Clear its formatting so it matches the other titles.",
          "Move the extra sentences you cut in step 1 into the speaker notes."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Patient Class.pptx",
        url: "/practice/powerpoint/powerpoint-text-basics/Lakeside%20Patient%20Class.pptx"
      }
    ]
  },
  {
    slug: "powerpoint-lists",
    title: "PowerPoint Lists",
    description: "Learn how to create bulleted and numbered lists to organize information clearly on slides.",
    objectives: [
      "Create bulleted and numbered lists and change their levels",
      "Choose between bullets and numbers based on whether order matters",
      "Explain why long bulleted lists undermine a presentation",
      "Convert a list into a stronger visual when appropriate"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/Lolgy1bLe2k",
    sections: [
      {
        heading: "The bullet list is the default, and rarely the best choice",
        blocks: [
          {
            type: "scenario",
            role: "You explain the referral workflow at Lakeside Medical Associates.",
            text: "Six bullets describing six sequential steps. The audience sees six equal-looking items and cannot tell that order matters, that step three depends on step two, or where the decision point is. A simple diagram would have shown all three instantly.",
            task: "Use numbers when sequence matters, and consider whether a list is the right form at all."
          },
          {
            type: "paragraph",
            text: "Bullets signal a set with no order. Numbers signal sequence. Using bullets for a procedure actively misinforms, because readers take the formatting as meaning — the same rule that applies in Word applies here, and matters more, because a slide gets a glance rather than a careful read."
          },
          {
            type: "paragraph",
            text: "It is also worth asking whether a list is the right form at all. A sequence is usually clearer as a process diagram, a comparison as a two-column table, and a proportion as a chart. Bullets are the default because they are easy to type, not because they communicate well."
          },
          {
            type: "tip",
            text: "Tab demotes a bullet to the next level and Shift+Tab promotes it, which works as you type. If you find yourself needing a third or fourth level on a slide, the content has outgrown the format — split it into several slides or move it to a handout."
          }
        ]
      },
      {
        heading: "Bullets and numbers on slides",
        blocks: [
          {
            type: "paragraph",
            text: "Content placeholders start with bullets already on. Each time you press Enter, a new bullet starts. To change or remove bullets, select the list and use Bullets or Numbering in the Paragraph group on the Home tab."
          },
          {
            type: "paragraph",
            text: "Use numbers when the order matters, such as steps in a procedure. Use bullets when it does not."
          }
        ]
      },
      {
        heading: "Change the bullet or number style",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the list (click its placeholder's border to select all of it).",
              "Click the arrow beside Bullets or Numbering and pick a style from the gallery.",
              "For more control, choose Bullets and Numbering at the bottom of the gallery (see below)."
            ]
          },
          {
            type: "list",
            items: [
              "**Size** sets the bullet's size as a percentage of the text.",
              "**Color** sets its color; theme colors follow the theme.",
              "**Customize** picks any symbol from any font.",
              "**Picture** uses an image as the bullet.",
              "**Start at**, on the Numbered tab, sets the first number."
            ]
          }
        ]
      },
      {
        heading: "Change list levels",
        blocks: [
          {
            type: "paragraph",
            text: "Press Tab at the start of an item to demote it one level (indented, smaller, often a different bullet), and Shift+Tab to promote it. Alt+Shift+Right Arrow and Alt+Shift+Left Arrow do the same from anywhere in the line. The Increase List Level and Decrease List Level buttons in the Paragraph group work too."
          },
          {
            type: "paragraph",
            text: "Two levels are usually the most an audience can follow on a slide."
          }
        ]
      },
      {
        heading: "Continue numbering across slides",
        blocks: [
          {
            type: "paragraph",
            text: "Each placeholder numbers from 1. When a list continues from an earlier slide, open Bullets and Numbering, go to the Numbered tab, and set Start at to the next number."
          }
        ]
      },
      {
        heading: "Turn a list into a diagram",
        blocks: [
          {
            type: "paragraph",
            text: "A list of steps, a cycle or a hierarchy often reads better as a diagram. Select the list and click Convert to SmartArt in the Paragraph group, then point at the designs to preview them. Each first-level item becomes a shape; second-level items go inside or beside it. The Using SmartArt lesson covers SmartArt in detail."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Bullets, numbers or a diagram?",
            prompt: "Sort each piece of content by the best way to show it.",
            buckets: [
              { id: "bul", label: "Bulleted list" },
              { id: "num", label: "Numbered list" },
              { id: "diag", label: "Diagram (SmartArt)" },
            ],
            items: [
              { id: "a", text: "Three benefits of a new patient portal, in no order", bucket: "bul" },
              { id: "b", text: "The steps to check in a patient, in order", bucket: "num" },
              { id: "c", text: "A cycle that repeats every month", bucket: "diag" },
              { id: "d", text: "The ranked top three priorities for the year", bucket: "num" },
              { id: "e", text: "Who reports to whom in the office", bucket: "diag" },
            ],
            explanation: "Use numbers when order matters, bullets when it doesn't, and a diagram when the shape itself shows the relationship.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "When should you use a numbered list on a slide?",
            options: [
              "When you want to add visual variety with different bullet symbols",
              "When the order of items does not matter",
              "When the order of items matters",
              "When you have more than five items to list"
            ],
            correctIndex: 2,
            explanation: "Numbers communicate sequence. Use them whenever steps must happen in a particular order; bullets tell the audience the order does not matter, which misleads them on a procedure.",
            optionRationales: [
              "Visual variety is not a reason to change list type. The list type carries meaning, and choosing it for looks misinforms.",
              "That is exactly when bullets are appropriate — numbers would imply an order that does not exist.",
              "Correct. Numbers signal sequence, so use them whenever order matters.",
              "Item count has no bearing on the choice. If anything, more than five or six items suggests the slide should be split."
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
          "The steps on slide 2 are in order. Change them to a numbered list with the A. B. C. style.",
          "The steps on slide 3 continue from slide 2. Number them so they start where slide 2 left off.",
          "Change the bullets on slide 4 to a symbol of your choice from the Wingdings font, at 90% of the text size, in a theme color.",
          "On slide 5, demote the details under each heading with Alt+Shift+Right Arrow, so the list has two levels.",
          "Promote one item on slide 5 that should be a heading.",
          "Convert the list on slide 6 to a SmartArt process diagram and choose a design that shows the order clearly.",
          "Remove the bullets from the closing slide's single sentence."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Check-In Steps.pptx",
        url: "/practice/powerpoint/powerpoint-lists/Lakeside%20Check-In%20Steps.pptx"
      }
    ]
  },
  {
    slug: "indents-and-line-spacing",
    title: "Indents and Line Spacing",
    description: "Learn how to adjust paragraph indentation and spacing to improve slide readability.",
    objectives: [
      "Adjust line spacing and paragraph spacing in a placeholder",
      "Use indent levels to show hierarchy",
      "Explain how whitespace affects legibility from a distance",
      "Recognize when spacing changes are hiding a content problem"
    ],
    duration: "11 min",
    videoUrl: "https://www.youtube.com/embed/El1867TDXgs",
    sections: [
      {
        heading: "Whitespace is what makes a slide readable from the back",
        blocks: [
          {
            type: "scenario",
            role: "You prepare a training slide at Lakeside Medical Associates.",
            text: "You cram five bullets in by cutting line spacing to 0.8. On your monitor it is fine. Projected in a room with the lights on, the lines run together into a gray block and the people at the back read none of it.",
            task: "Use spacing to aid legibility, and treat crowding as a signal to cut content."
          },
          {
            type: "paragraph",
            text: "Line spacing between about 1.0 and 1.2 suits most slide text. Tighter than that and lines start to merge visually at a distance, particularly with a projector's reduced contrast. Space between paragraphs matters more on a slide than in a document, because it is what separates one idea from the next at a glance."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Reducing line spacing to fit more content is treating the symptom. Crowding means the slide is carrying more than a slide can carry — the fix is to split it or move detail to the notes. A slide that only fits at 0.8 spacing and 16 point will not be read by anyone beyond the second row."
          }
        ]
      },
      {
        heading: "Show the ruler and read the markers",
        blocks: [
          {
            type: "paragraph",
            text: "View › Ruler shows a ruler above the slide. Click in a list, and the ruler shows indent markers for each list level: the top triangle for where the bullet sits, the bottom triangle for where the text starts, and the small rectangle to move both together. Dragging the bottom triangle changes the space between bullet and text."
          }
        ]
      },
      {
        heading: "Set indents exactly",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the paragraphs.",
              "Click the small arrow at the bottom-right of the Paragraph group to open the Paragraph dialog box.",
              "Under Indentation, set Before text (the distance from the placeholder's edge) and choose Special: Hanging or First line, with a distance in By.",
              "Click OK."
            ]
          },
          {
            type: "paragraph",
            text: "A hanging indent is what keeps the second line of a bullet lined up with the text above it, rather than under the bullet."
          }
        ]
      },
      {
        heading: "Line spacing",
        blocks: [
          {
            type: "paragraph",
            text: "Click Line Spacing in the Paragraph group and choose 1.0, 1.5, 2.0, 2.5 or 3.0. Line Spacing Options opens the Paragraph dialog box, where Line Spacing offers Single, 1.5 lines, Double, Exactly (a fixed height in points) and Multiple (any value, such as 1.2)."
          }
        ]
      },
      {
        heading: "Space between paragraphs",
        blocks: [
          {
            type: "paragraph",
            text: "In the same dialog box, Spacing Before and After add space above or below each paragraph, in points. A few points after each bullet separates items without making the lines inside a bullet drift apart."
          }
        ]
      },
      {
        heading: "Use space to make slides readable",
        blocks: [
          {
            type: "paragraph",
            text: "White space is what lets an audience read a slide from across a room. If you have to squeeze line spacing below single or shrink the text to fit, the slide has too much on it; split it or cut words rather than spacing it tighter."
          },
          {
            type: "table",
            columns: [
              "Setting",
              "Comfortable starting point"
            ],
            rows: [
              [
                "Line spacing inside a bullet",
                "1.0 to 1.2"
              ],
              [
                "Space after each bullet",
                "6 to 12 points"
              ],
              [
                "Bullet levels",
                "One or two"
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
            title: "Space for the back row",
            prompt: "Match each setting to a comfortable starting point.",
            items: [
              { id: "a", text: "Line spacing inside a bullet", match: "1.0 to 1.2" },
              { id: "b", text: "Space after each bullet", match: "6 to 12 points" },
              { id: "c", text: "Number of bullet levels", match: "One or two" },
            ],
            explanation: "White space is what makes a slide readable from the back of the room. Add space between bullets instead of pressing Enter twice.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does increasing line spacing do?",
            options: [
              "Increases the font size of the selected text",
              "Adds more space between lines of text, improving readability",
              "Moves the text box higher on the slide",
              "Changes the indent level of bullet points"
            ],
            correctIndex: 1,
            explanation: "Line spacing controls the vertical gap between lines within a paragraph. On a slide, adequate spacing is what keeps lines from merging visually when projected at a distance.",
            optionRationales: [
              "Font size is a separate setting. Line spacing changes the gaps between lines, not the size of the characters.",
              "Correct. It adds space between lines, which improves legibility — especially when projected.",
              "Position on the slide is controlled by moving the placeholder. Line spacing works inside it.",
              "Indent level is changed with Tab and Shift+Tab or the indent buttons. Spacing and indentation are independent."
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
          "Turn on the ruler. On slide 2, the second lines of the bullets wrap under the bullet. Fix them with a hanging indent of 0.3 inch using the Paragraph dialog box.",
          "On slide 3, set the list's line spacing to 1.2 using Multiple, and add 10 points after each paragraph.",
          "Slide 4 was squeezed to fit with line spacing of 0.8. Set it back to single spacing, then fix the overcrowding by moving two items to a new slide.",
          "On slide 5, move the whole list 0.5 inch in from the left edge with Before text, keeping the hanging indent.",
          "Drag the bottom indent marker on slide 6 to increase the gap between bullets and text, then use Undo and set the same change exactly in the dialog box.",
          "Compare slide 3 before and after your changes in Slide Show view, and write one sentence about the difference from the back of a room."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Infection Control Talk.pptx",
        url: "/practice/powerpoint/indents-and-line-spacing/Lakeside%20Infection%20Control%20Talk.pptx"
      }
    ]
  },
  {
    slug: "using-find-and-replace",
    title: "Using Find & Replace in PowerPoint",
    description: "Learn how to quickly locate text in your presentation and replace it with new content using the Find and Replace tools.",
    objectives: [
      "Find text across all slides in a presentation",
      "Replace text throughout a deck",
      "Use Replace Fonts to swap a typeface everywhere",
      "Check that a replacement has not broken anything"
    ],
    duration: "7 min",
    videoUrl: "https://www.youtube.com/embed/5hhSO8f5QLI",
    sections: [
      {
        heading: "One command for a change that touches every slide",
        blocks: [
          {
            type: "scenario",
            role: "You update the orientation deck at Lakeside Medical Associates.",
            text: "The practice changes its name. The old name appears on thirty-one of forty slides, including several inside diagrams. Slide by slide, this is half an hour and a guarantee of missing two.",
            task: "Replace throughout the deck in one action, then verify the result."
          },
          {
            type: "paragraph",
            text: "Replace (Ctrl+H) works across every slide at once. Match case is available and worth using for a proper noun, so you change the practice name without touching an ordinary word that happens to contain the same letters."
          },
          {
            type: "callout",
            variant: "info",
            text: "Replace Fonts, on the Replace dropdown, swaps one typeface for another everywhere in the deck. It is the correct fix when you inherit a presentation using a font your machine does not have, and far faster than selecting text on every slide. Check the deck afterwards — different fonts have different widths, so text that fitted before may now overflow its placeholder."
          },
          {
            type: "tip",
            text: "Find and Replace does not reach text inside images or embedded objects. After a replacement, use Outline View to confirm the old text is gone from all the real text, and then look through the slides for any that appears in a picture or a screenshot."
          }
        ]
      },
      {
        heading: "Find text in a presentation",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Press Ctrl+F, or click Find at the right end of the Home tab.",
              "Type the word or phrase.",
              "Click Find Next to jump to each match. PowerPoint searches the text on every slide, in placeholders, text boxes, tables and shapes.",
              "Check Match case or Find whole words only to narrow the search."
            ]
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
              "Press Ctrl+H, or click Replace.",
              "Type the old text in Find what and the new text in Replace with.",
              "Click Replace to change one match at a time, or Replace All to change every match. PowerPoint reports how many it replaced."
            ]
          },
          {
            type: "paragraph",
            text: "Match case and Find whole words only matter as much here as in Word: replacing \"Bell\" without whole words also changes \"Campbell\" and \"doorbell\"."
          }
        ]
      },
      {
        heading: "Replace a font everywhere",
        blocks: [
          {
            type: "paragraph",
            text: "Click the arrow beside Replace and choose Replace Fonts. Pick the font to replace and the new font, then click Replace. Every piece of text in that font changes, on every slide. It is a quick fix for a deck someone built in a font your organization does not use, though changing the theme fonts is the better long-term fix."
          }
        ]
      },
      {
        heading: "Check that nothing was missed or broken",
        blocks: [
          {
            type: "list",
            items: [
              "Find cannot read words that are part of a picture, such as a screenshot or a logo. Look through the slides for pictures that show the old text.",
              "Replacing a word can make a line longer and push text out of its placeholder. Look at every slide that changed.",
              "Outline View shows the text of every title and content placeholder in one list, which is a fast way to check a replacement.",
              "Check the speaker notes too, since presenters read them aloud."
            ]
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Rename a clinic across the whole deck",
            prompt: "Put the steps in order to change \"Eastside Clinic\" to \"Harbor Health Center\" everywhere.",
            items: [
              { id: "a", text: "Home > Replace" },
              { id: "b", text: "Type Eastside Clinic in Find what" },
              { id: "c", text: "Type Harbor Health Center in Replace with" },
              { id: "d", text: "Check Match case" },
              { id: "e", text: "Click Replace All, then page through the slides to check for overflow" },
            ],
            explanation: "A longer name can push text out of its placeholder. Check each slide after a Replace All.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is the main use of Replace in PowerPoint?",
            options: [
              "To format all instances of a word with bold or italic",
              "To delete a word or phrase from every slide",
              "To swap one word or phrase for another throughout the whole presentation",
              "To move text from one slide to another"
            ],
            correctIndex: 2,
            explanation: "Replace swaps one word or phrase for another throughout the entire presentation in a single action, rather than requiring you to edit each slide.",
            optionRationales: [
              "Replace changes the text itself, not its formatting. Formatting every instance is a separate task.",
              "Deleting is possible by replacing with nothing, but that is a special case rather than what Replace is for.",
              "Correct. It swaps one word or phrase for another across every slide at once.",
              "Moving text between slides is done by cutting and pasting. Replace changes text in place."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation, which was made before the office moved."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Use Find to count how many slides mention the old street name.",
          "Replace the old street name with the new one, using Find whole words only, and write down how many replacements PowerPoint made.",
          "The old phone extension appears in several places. Replace it, but only where it is the whole number, not part of a longer number.",
          "Replace the font Times New Roman with the theme's body font everywhere.",
          "One slide shows the old address in a picture. Find it and add a note to yourself in the speaker notes that the picture needs replacing.",
          "Use Outline View to confirm the old street name is gone from all slide text, then check the speaker notes for it too."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Welcome Deck.pptx",
        url: "/practice/powerpoint/using-find-and-replace/Lakeside%20Welcome%20Deck.pptx"
      }
    ]
  }
];
