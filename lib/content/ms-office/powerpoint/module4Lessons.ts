import { Lesson } from "@/types/lesson";

export const powerpointModule4Lessons: Lesson[] = [
  {
    slug: "managing-slides",
    title: "Managing Slides",
    description: "Learn how to organize slides using slide views, notes, and sections to manage large presentations more effectively.",
    objectives: [
      "Reorder, duplicate, hide, and delete slides",
      "Organize a long deck into sections",
      "Use speaker notes effectively",
      "Choose the right view for reorganizing a presentation"
    ],
    duration: "11 min",
    videoUrl: "https://www.youtube.com/embed/QpTd7nzvNwE",
    sections: [
      {
        heading: "Structure the deck before you polish it",
        blocks: [
          {
            type: "scenario",
            role: "You assemble the annual review deck at Lakeside Medical Associates.",
            text: "Forty-five slides in Normal view means scrolling a thumbnail strip to find anything. Reordering means dragging a slide past thirty others and hoping it lands where you meant.",
            task: "Use Slide Sorter and sections to work on the deck's shape rather than one slide at a time."
          },
          {
            type: "paragraph",
            text: "Slide Sorter view shows every slide as a thumbnail on one screen, which is the right place to reorder, delete, and check visual consistency. Seeing all forty-five at once also reveals patterns you cannot notice one slide at a time — six consecutive bullet slides, or a title that jumps position."
          },
          {
            type: "paragraph",
            text: "Sections group slides under named headings that collapse and expand. In a long deck they make navigation practical, and they let you jump directly to a section when a question comes up during the presentation."
          },
          {
            type: "tip",
            text: "Hiding a slide (right-click > Hide Slide) keeps it in the file but skips it during the show. It is the right way to hold backup detail for a question you might be asked — the slide is there if you need it and never appears if you do not."
          }
        ]
      },
      {
        heading: "Pick the right view for the job",
        blocks: [
          {
            type: "table",
            columns: [
              "Job",
              "View"
            ],
            rows: [
              [
                "Writing and designing individual slides",
                "Normal"
              ],
              [
                "Reordering many slides or seeing the whole deck",
                "Slide Sorter"
              ],
              [
                "Checking the argument from start to finish as text",
                "Outline View"
              ],
              [
                "Writing speaker notes with room to work, or seeing how they print",
                "Notes Page"
              ],
              [
                "Previewing the show in a window",
                "Reading View"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "All are on the View tab; Normal, Slide Sorter and Reading View also have buttons on the status bar."
          }
        ]
      },
      {
        heading: "Reorder slides",
        blocks: [
          {
            type: "list",
            items: [
              "In Normal view, drag a thumbnail up or down the thumbnail pane.",
              "In Slide Sorter, drag a slide to a new position among the others; the remaining slides move aside. Use the zoom slider to fit more slides on screen.",
              "Select several slides with Ctrl+click or Shift+click and drag them together.",
              "Cut and paste works too: Ctrl+X a slide, click between two slides, Ctrl+V."
            ]
          }
        ]
      },
      {
        heading: "Speaker notes",
        blocks: [
          {
            type: "paragraph",
            text: "The Notes pane under the slide holds what you plan to say. You see it in Presenter View; the audience never does. Click Notes on the status bar to show the pane, and drag its top edge to make it taller."
          },
          {
            type: "paragraph",
            text: "Notes Page view (View › Notes Page) shows each slide with its notes below, the way they print. Notes are the right place for the detail you took off a crowded slide."
          }
        ]
      },
      {
        heading: "Organize with sections",
        blocks: [
          {
            type: "paragraph",
            text: "Sections divide a long deck into named parts."
          },
          {
            type: "list",
            items: [
              "**Add:** right-click the thumbnail where the section should start and choose Add Section. Type a name and click Rename.",
              "**Rename:** right-click the section name and choose Rename Section.",
              "**Move:** drag a section name, or right-click it and choose Move Section Up or Down. All its slides move with it.",
              "**Collapse and expand:** click the arrow beside a section name, or right-click and choose Collapse All or Expand All.",
              "**Remove:** right-click and choose Remove Section to keep the slides, or Remove Section & Slides to delete them too."
            ]
          }
        ]
      },
      {
        heading: "Jump around with Zoom",
        blocks: [
          {
            type: "paragraph",
            text: "Insert › Zoom creates clickable thumbnails that jump to other parts of the deck during the show:"
          },
          {
            type: "list",
            items: [
              "**Summary Zoom** builds a new slide with a thumbnail for each section; click one to go to that section and return to the summary afterward.",
              "**Section Zoom** adds a thumbnail for one section to the current slide.",
              "**Slide Zoom** adds a thumbnail for a single slide."
            ]
          },
          {
            type: "paragraph",
            text: "Zooms are useful when the audience's questions decide which part comes next."
          }
        ]
      },
      {
        heading: "Hide and delete",
        blocks: [
          {
            type: "paragraph",
            text: "Slide Show › Hide Slide keeps a slide in the file but skips it in the show, which is ideal for backup slides. Delete removes it for good; select the thumbnail and press Delete."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "The right view for the job",
            prompt: "Match each job to the view that suits it.",
            items: [
              { id: "a", text: "Writing and designing individual slides", match: "Normal" },
              { id: "b", text: "Reordering many slides", match: "Slide Sorter" },
              { id: "c", text: "Checking the argument from start to finish", match: "Outline View" },
              { id: "d", text: "Writing speaker notes with room to work", match: "Notes Page" },
            ],
            explanation: "Structure the deck before you polish it. Outline View and Slide Sorter make the structure easy to see.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which view is best for rearranging slides quickly?",
            options: [
              "Reading View",
              "Slide Sorter View",
              "Notes Page View",
              "Slide Show View"
            ],
            correctIndex: 1,
            explanation: "Slide Sorter view shows every slide as a thumbnail on one screen, so you can drag slides into a new order and see the whole deck's structure at once.",
            optionRationales: [
              "Reading View plays the presentation in a window for review. It does not support reordering.",
              "Correct. Slide Sorter shows all slides as thumbnails, making reordering and structural review straightforward.",
              "Notes Page view shows one slide with its notes below, for working on what you will say.",
              "Slide Show view presents full screen to an audience and cannot be used for editing."
            ]
          },
          {
            type: "knowledge-check",
            question: "What are slide notes mainly used for?",
            options: [
              "Changing the design of a slide",
              "Adding speaker reminders and talking points",
              "Animating slide transitions",
              "Creating new sections"
            ],
            correctIndex: 1,
            explanation: "Speaker notes hold what you plan to say. The audience never sees them, and they appear in Presenter View alongside a timer and the next slide.",
            optionRationales: [
              "Design changes are made on the slide itself or through the Slide Master.",
              "Correct. Notes hold reminders and talking points, visible only to you in Presenter View.",
              "Transitions are applied from the Transitions tab, independently of notes.",
              "Sections are created by right-clicking between slides. Notes are attached to a single slide."
            ]
          },
          {
            type: "knowledge-check",
            question: "What is the main benefit of using sections?",
            options: [
              "They automatically animate slides",
              "They print slides faster",
              "They organize large presentations into groups",
              "They replace slide layouts"
            ],
            correctIndex: 2,
            explanation: "Sections group slides under named, collapsible headings, which makes a long deck navigable and lets you move a whole group of slides at once.",
            optionRationales: [
              "Sections have no effect on animation.",
              "Sections are an organizational tool and do not affect printing speed.",
              "Correct. Sections organize a large presentation into named groups.",
              "Layouts and sections do different jobs — a layout arranges one slide's content, a section groups many slides."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation, a year-in-review deck that has grown messy."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "In Slide Sorter, move the two slides about patient ratings so they sit together after the results slides.",
          "Create sections named Welcome, Results, People and Next Year, starting at the right slides.",
          "Move the People section so it comes after Next Year, then decide whether that order is better. Move it back if not.",
          "Collapse all sections, then expand only Results.",
          "Write speaker notes for two slides, then check them in Notes Page view.",
          "Add a Summary Zoom slide after the title slide that links to each section. Run the show and use it to jump to Next Year.",
          "Hide the two backup slides at the end, and delete the slide marked \"Old draft\"."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Year in Review.pptx",
        url: "/practice/powerpoint/managing-slides/Lakeside%20Year%20in%20Review.pptx"
      }
    ]
  },
  {
    slug: "printing-presentations",
    title: "Printing Presentations",
    description: "Learn how to print slides, handouts, and notes pages, and understand PowerPoint’s print settings for different presentation needs.",
    objectives: [
      "Choose an appropriate print layout for a given purpose",
      "Print handouts with a sensible number of slides per page",
      "Print speaker notes for yourself",
      "Reduce ink and improve legibility on printed slides"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/DN2_8dmYK7k",
    sections: [
      {
        heading: "A printed deck serves a different purpose from a projected one",
        blocks: [
          {
            type: "scenario",
            role: "You prepare materials for the board meeting at Lakeside Medical Associates.",
            text: "You print forty slides full page, one per sheet, on a dark-backgrounded theme. Forty sheets per attendee, most of the toner cartridge, and pages so dark the text is barely legible on paper.",
            task: "Pick the print layout that matches what the reader will do with it."
          },
          {
            type: "table",
            caption: "Print layouts",
            columns: [
              "Layout",
              "Produces",
              "Use for"
            ],
            rows: [
              [
                "Full Page Slides",
                "One slide per sheet",
                "Rarely — only when detail genuinely needs the size"
              ],
              [
                "Notes Pages",
                "Slide plus your notes",
                "Your own copy while presenting"
              ],
              [
                "Handouts, 3 per page",
                "Slides with ruled lines beside them",
                "Audience handouts — the lines invite notes"
              ],
              [
                "Handouts, 6 per page",
                "Six thumbnails per sheet",
                "A compact reference after the session"
              ],
              [
                "Outline",
                "Text only",
                "Reviewing the argument without design"
              ]
            ]
          },
          {
            type: "tip",
            text: "For a dark-themed deck, choose Color/Grayscale > Pure Black and White in the print settings. It prints readable text on a white background instead of reproducing the dark background, saving most of the toner and producing something people can actually read and annotate."
          }
        ]
      },
      {
        heading: "Open the Print pane",
        blocks: [
          {
            type: "paragraph",
            text: "Press Ctrl+P, or go to File › Print. Settings are on the left and a preview on the right, with arrows below it to page through."
          }
        ]
      },
      {
        heading: "Choose which slides to print",
        blocks: [
          {
            type: "paragraph",
            text: "The first setting offers Print All Slides, Print Selection (the slides you selected in the thumbnail pane), Print Current Slide and Custom Range. In the Slides box, type numbers with commas and hyphens, such as 1,3,5-8."
          }
        ]
      },
      {
        heading: "Choose a print layout",
        blocks: [
          {
            type: "table",
            columns: [
              "Layout",
              "Prints",
              "Use it for"
            ],
            rows: [
              [
                "Full Page Slides",
                "One slide per page",
                "Posters or slides people will read closely"
              ],
              [
                "Notes Pages",
                "Each slide with its speaker notes",
                "Your own script, or a substitute presenter"
              ],
              [
                "Outline",
                "Just the text, as an outline",
                "Checking the argument without the design"
              ],
              [
                "Handouts",
                "1, 2, 3, 4, 6 or 9 slides per page",
                "Packets for the audience. 3 per page adds lines for writing notes."
              ]
            ]
          },
          {
            type: "paragraph",
            text: "The same menu has options to Frame Slides with a thin border, Scale to Fit Paper, and print in High Quality."
          }
        ]
      },
      {
        heading: "Color, grayscale and saving ink",
        blocks: [
          {
            type: "paragraph",
            text: "The last setting chooses Color, Grayscale or Pure Black and White. Dark backgrounds use a lot of toner and can print muddy; grayscale or black and white usually prints them as light backgrounds with dark text, which is easier to read and cheaper."
          },
          {
            type: "paragraph",
            text: "To check before printing, use View › Grayscale or View › Black and White. These views show exactly what each object will look like; you can even change how a single object prints in grayscale from the Grayscale tab that appears. Click Back to Color View when you are done."
          }
        ]
      },
      {
        heading: "Headers and footers for handouts and notes",
        blocks: [
          {
            type: "paragraph",
            text: "Click Edit Header & Footer at the bottom of the Print settings, or go to Insert › Header & Footer, and open the Notes and Handouts tab. Add a date, page numbers, a header and a footer, then click Apply to All. Handouts with the date and page numbers are much easier to keep in order."
          }
        ]
      },
      {
        heading: "Print",
        blocks: [
          {
            type: "paragraph",
            text: "Set the number of copies and Collated, pick the printer, and click Print. To make a PDF instead of paper, choose Microsoft Print to PDF as the printer, or use File › Export."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Choose the print layout",
            prompt: "Match each need to the layout to print.",
            items: [
              { id: "a", text: "Audience handouts with lines for notes", match: "Handouts, 3 per page" },
              { id: "b", text: "Your own copy with your speaker notes", match: "Notes Pages" },
              { id: "c", text: "A compact reference after the session", match: "Handouts, 6 per page" },
              { id: "d", text: "Checking the argument without the design", match: "Outline" },
              { id: "e", text: "A detailed slide people will read closely", match: "Full Page Slides" },
            ],
            explanation: "A printed deck has a different job from a projected one. Choose the layout for what the reader will do with it.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which print layout includes space for audience notes beside each slide?",
            options: [
              "Full Page Slides",
              "Notes Pages",
              "Handouts",
              "Outline"
            ],
            correctIndex: 2,
            explanation: "The Handouts layouts print slide thumbnails, and the 3-per-page option adds ruled lines beside each slide specifically so the audience can write notes.",
            optionRationales: [
              "Full Page Slides prints one slide per sheet with no room for notes.",
              "Notes Pages prints the presenter's own notes below each slide, which is for you rather than the audience.",
              "Correct. Handouts, particularly 3 per page, include ruled lines for audience notes.",
              "Outline prints the text hierarchy only, with no slides and no note space."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation. It uses a dark background that would waste toner. Use Microsoft Print to PDF if you do not have a printer."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Look at the presentation in Grayscale view and in Black and White view. Write down which one makes slide 3 easier to read.",
          "Print handouts with 3 slides per page in grayscale to a PDF named \"Handouts\". Turn on Frame Slides.",
          "Add a header with the meeting name and page numbers to the handouts, then print them again and check the PDF.",
          "Print your notes pages for slides 2 to 4 only.",
          "Print slides 1, 3 and 5 to 6 as full page slides in color.",
          "Print the outline and use it to check that every slide has a clear title. Note any slide that does not."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Board Meeting Deck.pptx",
        url: "/practice/powerpoint/printing-presentations/Lakeside%20Board%20Meeting%20Deck.pptx"
      }
    ]
  },
  {
    slug: "presenting-your-slide-show",
    title: "Presenting Your Slide Show",
    description: "Learn how to deliver your presentation using Slide Show view, navigation tools, Presenter View, and interactive presentation features.",
    objectives: [
      "Start a slide show and navigate it confidently",
      "Use Presenter View to see notes, timing, and the next slide",
      "Use presentation tools such as the pen and screen blanking",
      "Prepare for the practical failures that occur during presentations"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/F06DfR-tBzs",
    sections: [
      {
        heading: "Presenter View is the reason to stop reading your slides",
        blocks: [
          {
            type: "scenario",
            role: "You present at the all-staff meeting at Lakeside Medical Associates.",
            text: "Without Presenter View you turn to the screen to see what is on the slide, which means talking to the wall. You cannot see what is coming next, and you have no idea whether you are running long.",
            task: "Use Presenter View so your notes, the next slide, and a timer are in front of you and the audience sees only the presentation."
          },
          {
            type: "paragraph",
            text: "Presenter View puts your notes, a timer, a preview of the next slide, and navigation controls on your screen while the audience sees the slide alone. It is the single feature that most improves how a presentation is delivered, because it removes every reason to look at the projection."
          },
          {
            type: "table",
            caption: "Controls worth knowing before you stand up",
            columns: [
              "Key",
              "Does"
            ],
            rows: [
              [
                "F5",
                "Starts the show from the beginning"
              ],
              [
                "Shift + F5",
                "Starts from the current slide — what you want when rehearsing"
              ],
              [
                "B or W",
                "Blanks the screen to black or white"
              ],
              [
                "Number then Enter",
                "Jumps directly to that slide"
              ],
              [
                "Esc",
                "Ends the show"
              ],
              [
                "Ctrl + P",
                "Turns the pointer into a pen for annotating"
              ]
            ]
          },
          {
            type: "tip",
            text: "Pressing B blanks the screen to black. When discussion starts, or a question takes you off the deck, blanking removes the slide as a distraction and brings attention back to the room. It is the most useful key in the list and almost nobody knows it."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Have a fallback. Carry the deck on a USB drive and a PDF export, know your opening two minutes well enough to start without slides, and arrive early enough to test the display. Presentations fail on unfamiliar hardware more often than on anything you did wrong in PowerPoint."
          }
        ]
      },
      {
        heading: "Start and end the show",
        blocks: [
          {
            type: "table",
            columns: [
              "To",
              "Do this"
            ],
            rows: [
              [
                "Start from the first slide",
                "Press F5, or Slide Show › From Beginning"
              ],
              [
                "Start from the current slide",
                "Press Shift+F5, or click the Slide Show button on the status bar"
              ],
              [
                "End the show",
                "Press Esc"
              ]
            ]
          }
        ]
      },
      {
        heading: "Move through the slides",
        blocks: [
          {
            type: "table",
            columns: [
              "To go",
              "Press"
            ],
            rows: [
              [
                "Forward",
                "Right Arrow, Space, Enter, Page Down or N, or click"
              ],
              [
                "Back",
                "Left Arrow, Backspace, Page Up or P"
              ],
              [
                "To a specific slide",
                "Type its number and press Enter"
              ],
              [
                "To the first or last slide",
                "Home or End"
              ],
              [
                "To any slide, by picture",
                "Click See All Slides on the toolbar at the bottom-left, then click a slide"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Black out the screen with B (press it again to come back) or switch to white with W. A blank screen draws the room's attention back to you during a discussion."
          }
        ]
      },
      {
        heading: "Draw and point",
        blocks: [
          {
            type: "paragraph",
            text: "Point at the bottom-left of the slide to see the presentation toolbar. The pen button offers:"
          },
          {
            type: "list",
            items: [
              "**Laser Pointer** (Ctrl+L) to point without drawing.",
              "**Pen** (Ctrl+P) and **Highlighter** to draw on the slide.",
              "**Eraser** (Ctrl+E) to remove marks; press E to erase everything on the slide."
            ]
          },
          {
            type: "paragraph",
            text: "When you end the show, PowerPoint asks whether to keep your ink annotations. Keep them to save the marks on the slides; discard them to leave the deck as it was."
          },
          {
            type: "paragraph",
            text: "The Zoom button on the toolbar enlarges part of a slide, which helps the back of the room see a detail."
          }
        ]
      },
      {
        heading: "Use Presenter View",
        blocks: [
          {
            type: "paragraph",
            text: "Presenter View shows you the current slide, the next slide, your notes, a timer and the tools, while the audience sees only the slide. When a second screen or projector is connected and Slide Show › Use Presenter View is checked, it starts automatically. To practice with one screen, press Alt+F5."
          },
          {
            type: "paragraph",
            text: "If the slides appear on your laptop instead of the projector, click Display Settings at the top of Presenter View and choose Swap Presenter View and Slide Show."
          }
        ]
      },
      {
        heading: "Set up how the show runs",
        blocks: [
          {
            type: "paragraph",
            text: "Slide Show › Set Up Slide Show chooses:"
          },
          {
            type: "list",
            items: [
              "**Presented by a speaker**, the normal full-screen show.",
              "**Browsed by an individual**, in a window.",
              "**Browsed at a kiosk**, which loops until someone presses Esc. Pair it with automatic slide timings for a lobby screen."
            ]
          },
          {
            type: "paragraph",
            text: "It can also limit the show to a range of slides. Slide Show › Custom Slide Show saves a named subset of slides, such as a short version for a 10-minute slot."
          }
        ]
      },
      {
        heading: "Prepare for what goes wrong",
        blocks: [
          {
            type: "list",
            items: [
              "Run through the deck on the room's computer and projector before the audience arrives.",
              "Check that videos play and fonts look right on that machine.",
              "Bring a copy on a USB drive and a PDF backup.",
              "Know Windows+P, which switches a laptop between duplicating and extending to a projector.",
              "Rehearse with Slide Show › Rehearse Timings to see how long each slide takes."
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
            title: "Run the show from the keyboard",
            prompt: "Match each key to what it does during a slide show.",
            items: [
              { id: "a", text: "F5", match: "Starts from the first slide" },
              { id: "b", text: "Shift+F5", match: "Starts from the current slide" },
              { id: "c", text: "B or W", match: "Blanks the screen to black or white" },
              { id: "d", text: "A number, then Enter", match: "Jumps to that slide" },
              { id: "e", text: "Esc", match: "Ends the show" },
            ],
            explanation: "Knowing these keys lets you recover calmly if a question takes you back to an earlier slide.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which feature allows you to view notes and upcoming slides while the audience sees only the presentation?",
            options: [
              "Slide Sorter View",
              "Presenter View",
              "Reading View",
              "Outline View"
            ],
            correctIndex: 1,
            explanation: "Presenter View shows your notes, a timer, and the upcoming slide on your screen while the audience sees only the current slide — which is what lets you speak to the room rather than read the projection.",
            optionRationales: [
              "Slide Sorter is an editing view showing thumbnails. It is not used while presenting.",
              "Correct. Presenter View gives you notes, timing, and the next slide privately.",
              "Reading View plays the show in a window for your own review, with no separate presenter display.",
              "Outline View shows the text hierarchy for drafting and is not a presentation view."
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
          "Press Alt+F5 to practice in Presenter View. Read the notes for the first three slides and note the timer.",
          "Without leaving the show, type a slide number and press Enter to jump to the slide about flu season.",
          "Use the highlighter to mark one number on that slide, then use the laser pointer. End the show and keep the ink.",
          "Start again from the current slide, black out the screen, bring it back, and end the show. Remove the ink you kept.",
          "Create a custom slide show named \"Short Version\" with only five slides, and run it.",
          "For the waiting room screen, set every slide to advance after 6 seconds (Transitions tab, After, then Apply To All) and set the show to loop at a kiosk. Run it, then press Esc.",
          "Write three things you would check in the meeting room before presenting this deck."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Flu Season Update.pptx",
        url: "/practice/powerpoint/presenting-your-slide-show/Lakeside%20Flu%20Season%20Update.pptx"
      }
    ]
  }
];
