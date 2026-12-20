import { Lesson } from "@/types/lesson";

export const powerpointModule8Lessons: Lesson[] = [
  {
    slug: "checking-spelling-and-comments",
    title: "Checking Spelling & Using Comments",
    description: "Learn how to run a spell check, use the built-in thesaurus, add and review comments, and review a colleague's changes in a shared file so your presentation is polished before delivery.",
    objectives: [
      "Run spell check across a presentation",
      "Add, reply to, and resolve comments",
      "Review a colleague's changes with a shared file, @mentions, and Version History",
      "Remove comments before presenting or distributing",
      "Proofread the things spell check cannot catch"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/t10bRb-ctDE",
    sections: [
      {
        heading: "Errors are magnified by a projector",
        blocks: [
          {
            type: "scenario",
            role: "You present to external partners at Lakeside Medical Associates.",
            text: "Slide four carries a typo in a heading, three inches tall on the screen. A reviewer's comment is also still attached — 'is this number even right?' — visible to the room.",
            task: "Clear comments and proofread properly before anything is projected."
          },
          {
            type: "paragraph",
            text: "Spell check catches misspellings and nothing else. It will not notice 'from' where you meant 'form,' a title that is wrong, or a number that contradicts the previous slide. Reading the deck through once in Reading View is what catches those, and it takes a few minutes."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Comments travel with the file and show in Normal view, so a frank internal remark reaches anyone who opens your copy, and it is on screen if you edit or share your screen in front of a client. Delete every comment before presenting or distributing, and run File > Info > Check for Issues > Inspect Document to confirm none remain, along with any presentation notes or metadata you would not want shared."
          }
        ]
      },
      {
        heading: "Run spell check",
        blocks: [
          {
            type: "paragraph",
            text: "Go to Review › Spelling, or press F7. PowerPoint checks every slide and opens the Spelling pane at the first word it questions:"
          },
          {
            type: "list",
            items: [
              "**Change** or **Change All** to use the suggestion.",
              "**Ignore Once** or **Ignore All** to leave the word.",
              "**Add** to put a correct word, such as a product or family name, in your dictionary."
            ]
          },
          {
            type: "paragraph",
            text: "Words with red wavy underlines in Normal view are the same ones spell check will question. Right-click one for quick suggestions."
          }
        ]
      },
      {
        heading: "Find a better word with the Thesaurus",
        blocks: [
          {
            type: "paragraph",
            text: "Click in a word and choose Review › Thesaurus (Shift+F7). The Thesaurus pane lists words with similar meanings; point at one, click its arrow and choose Insert. Right-clicking a word and choosing Synonyms gives a quick short list."
          }
        ]
      },
      {
        heading: "What spell check cannot catch",
        blocks: [
          {
            type: "paragraph",
            text: "Spell check misses real words in the wrong place (\"form\" for \"from\"), wrong names and numbers, and any text that is part of a picture. Before presenting, read every slide aloud, check every number against its source, and read the speaker notes too. A typo on a projected title is three inches tall."
          }
        ]
      },
      {
        heading: "Add and reply to comments",
        blocks: [
          {
            type: "paragraph",
            text: "Comments let reviewers ask questions without changing the slides."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select a slide, or an object on it, and choose Review › New Comment (Ctrl+Alt+M).",
              "Type the comment. Type @ and a name to notify a coworker in a file saved in OneDrive or SharePoint.",
              "Post it with the arrow button or Ctrl+Enter."
            ]
          },
          {
            type: "paragraph",
            text: "Show Comments opens the Comments pane with every thread. Type in a thread's Reply box to answer, and use the pencil icon to edit your own comment."
          }
        ]
      },
      {
        heading: "Resolve and delete",
        blocks: [
          {
            type: "list",
            items: [
              "**Resolve thread**, from the thread's More actions menu, marks it done and keeps it as a record.",
              "**Delete thread** removes it.",
              "**Review › Delete › Delete All Comments in This Presentation** removes every comment at once."
            ]
          },
          {
            type: "paragraph",
            text: "Comments can appear on screen during reviews and stay in the file when you share it. Delete them before a deck goes outside the company, and use File › Info › Check for Issues › Inspect Document to catch anything left behind."
          }
        ]
      },
      {
        heading: "Review a coworker's changes",
        blocks: [
          {
            type: "paragraph",
            text: "When several people edit a shared deck in OneDrive, Version History (click the file name in the title bar) lists earlier versions, so you can open one beside the current deck to compare, or restore it. Ask reviewers to explain larger changes in a comment so the reason stays with the slide."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Will spell check catch it?",
            prompt: "Sort each mistake.",
            buckets: [
              { id: "yes", label: "Spell check catches it" },
              { id: "no", label: "You have to catch it" },
            ],
            items: [
              { id: "a", text: "\"Recieve\" instead of \"receive\"", bucket: "yes" },
              { id: "b", text: "\"Their\" instead of \"there\"", bucket: "no" },
              { id: "c", text: "The wrong date for the staff meeting", bucket: "no" },
              { id: "d", text: "\"Apointment\" with one p", bucket: "yes" },
              { id: "e", text: "A coworker's name spelled correctly but it's the wrong person", bucket: "no" },
            ],
            explanation: "Spell check catches misspelled words, not wrong words or wrong facts. Read every slide out loud before you present.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What should you do with all comments before presenting to a live audience?",
            options: [
              "Print them as handouts",
              "Convert them to footnotes",
              "Delete or resolve them so they are not visible on slide",
              "Move them to the Notes pane"
            ],
            correctIndex: 2,
            explanation: "Comments should be deleted or resolved before presenting so no internal remark can appear on screen or travel with copies of the file. Inspect Document confirms none remain.",
            optionRationales: [
              "Printing internal comments as handouts distributes exactly what should not be shared.",
              "PowerPoint has no footnotes, and converting would not remove the content anyway.",
              "Correct. Delete or resolve comments so they cannot be seen during the presentation.",
              "Moving comments to the Notes pane keeps them in the file, and notes are visible in Presenter View."
            ]
          },
          {
            type: "knowledge-check",
            question: "A colleague needs to review your presentation and suggest changes. What is the current way to do this in PowerPoint for Microsoft 365?",
            options: [
              "Email them a copy, then use Review > Compare to merge their copy into yours",
              "Share the file from OneDrive so you both work in one copy, and follow the changes with comments and Version History",
              "Turn on Track Changes on the Review tab",
              "Ask them to type their changes into the Notes pane"
            ],
            correctIndex: 1,
            explanation: "Compare was retired in version 2502. A shared file keeps everyone's edits in one place, comments carry the discussion, and Version History lets you see or restore an earlier version.",
            optionRationales: [
              "Compare was retired in PowerPoint for Microsoft 365 version 2502, so there is no command to merge a returned copy.",
              "Correct. One shared file, comments for discussion, and Version History for earlier versions.",
              "PowerPoint's Review tab has no Track Changes button; that is a Word feature.",
              "Notes are speaker notes that show in Presenter View; they are not a review tool."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation, a deck going to people outside the practice."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Run spell check and correct every real mistake. One flagged word is a correct name; add it to the dictionary.",
          "Find the two mistakes spell check did not catch: one wrong-but-real word and one wrong number (the speaker notes give the right number).",
          "One slide has a typo inside a picture. Find it and add a comment saying the picture must be replaced.",
          "Use the Thesaurus to replace a weak word in the slide 2 title with a stronger one.",
          "Add two comments with questions, then reply to one of them as if you were the reviewer.",
          "Resolve one thread, then delete all comments in the presentation.",
          "Run the Document Inspector and remove comments and presentation notes from a copy you save as \"Lakeside Deck - Outgoing\"."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Partner Briefing.pptx",
        url: "/practice/powerpoint/checking-spelling-and-comments/Lakeside%20Partner%20Briefing.pptx"
      }
    ]
  },
  {
    slug: "presenting-your-slideshow",
    title: "Presenting Your Slideshow",
    description: "Learn how to start a slide show, navigate slides during a presentation, use Presenter View, draw on slides, and use the laser pointer to guide your audience.",
    objectives: [
      "Start a slide show from the beginning or the current slide",
      "Use Presenter View during a live presentation",
      "Use pen, highlighter, and screen blanking",
      "Set up a self-running presentation"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/wFth5q7ERdU",
    sections: [
      {
        heading: "Know the controls before you are standing up",
        blocks: [
          {
            type: "scenario",
            role: "You present at the staff meeting at Lakeside Medical Associates.",
            text: "Someone asks about slide 22 while you are on slide 8. You either click forward fourteen times while everyone watches, or you know that typing 22 and pressing Enter jumps straight there.",
            task: "Learn the handful of controls that let you respond to a room instead of fighting the software."
          },
          {
            type: "table",
            caption: "Presentation controls",
            columns: [
              "Key",
              "Does"
            ],
            rows: [
              [
                "F5",
                "Starts from the beginning"
              ],
              [
                "Shift + F5",
                "Starts from the current slide"
              ],
              [
                "Number then Enter",
                "Jumps to that slide"
              ],
              [
                "B / W",
                "Blanks the screen black or white"
              ],
              [
                "Ctrl + P",
                "Pen; Ctrl+A returns to the arrow"
              ],
              [
                "Esc",
                "Ends the show"
              ]
            ]
          },
          {
            type: "tip",
            text: "Shift+F5 starts from the slide you are on, which is what you want when rehearsing a single section. Restarting from slide one every time you want to check slide 30 is a surprisingly large waste of a rehearsal."
          }
        ]
      },
      {
        heading: "Rehearse before you present",
        blocks: [
          {
            type: "paragraph",
            text: "**Rehearse Timings** (Slide Show tab) runs the show with a timer in the corner. Talk through each slide as you would in the room and advance normally. At the end, PowerPoint shows the total time and asks whether to keep the timings. Keep them for a self-running show; for a live talk, the total tells you whether to cut slides."
          },
          {
            type: "paragraph",
            text: "To clear saved timings, go to Slide Show › Record › Clear › Clear Timings on All Slides."
          }
        ]
      },
      {
        heading: "Use Presenter View well",
        blocks: [
          {
            type: "paragraph",
            text: "Presenter View starts when a second screen is connected and Slide Show › Use Presenter View is checked. Press Alt+F5 to practice it on one screen. It shows:"
          },
          {
            type: "list",
            items: [
              "The current slide and the next one, so you can lead into the next point.",
              "Your speaker notes. Use the A buttons under the notes to make the text bigger.",
              "A timer you can pause and reset.",
              "Buttons for the pen, See All Slides, Zoom and blacking out the screen."
            ]
          },
          {
            type: "paragraph",
            text: "Keep notes to short prompts rather than full paragraphs; you should glance at them, not read them."
          }
        ]
      },
      {
        heading: "Jump to any slide, including hidden ones",
        blocks: [
          {
            type: "paragraph",
            text: "During the show, type a slide number and press Enter to go straight there, or click See All Slides and pick a thumbnail. Hidden slides do not appear in the normal sequence, but you can jump to them this way, which makes them perfect for backup answers."
          }
        ]
      },
      {
        heading: "Subtitles",
        blocks: [
          {
            type: "paragraph",
            text: "PowerPoint for Microsoft 365 can show live subtitles of what you say. Under Slide Show › Subtitle Settings, choose the spoken language, the subtitle language and where the subtitles appear, then turn on Always Use Subtitles or use the Subtitles button on the presentation toolbar. Subtitles help people who are deaf or hard of hearing, people in the back of a noisy room, and anyone listening in a second language."
          }
        ]
      },
      {
        heading: "Record a presentation",
        blocks: [
          {
            type: "paragraph",
            text: "For people who cannot attend, record the deck with your voice. Go to the Record tab (or Slide Show › Record) and choose From Beginning. Click Record, present each slide aloud, and use the pen if you like; PowerPoint saves your narration, ink and timings on each slide. When finished, export the result as a video with File › Export › Create a Video, using recorded timings and narrations."
          }
        ]
      },
      {
        heading: "End well",
        blocks: [
          {
            type: "paragraph",
            text: "Plan your last slide: a summary of the one thing to remember, or a slide for questions with your contact details. Press Esc to end the show, or advance past the last slide to the black end screen."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Get ready to present",
            prompt: "Put the steps in order for the day of the presentation.",
            items: [
              { id: "a", text: "Rehearse with Rehearse Timings the day before" },
              { id: "b", text: "Open the deck on the room's computer and test the projector" },
              { id: "c", text: "Start Presenter View and check your notes show" },
              { id: "d", text: "Press F5 to start from the beginning" },
              { id: "e", text: "End with a closing slide, not the black end-of-show screen" },
            ],
            explanation: "Rehearsing and testing on the real equipment prevents most problems before the audience arrives.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What keyboard shortcut starts a slide show from the beginning?",
            options: [
              "Ctrl+P",
              "F5",
              "Shift+F5",
              "Ctrl+F5"
            ],
            correctIndex: 1,
            explanation: "F5 starts the slide show from the first slide. Shift+F5 starts from the slide you are currently on, which is the one to use when rehearsing a section.",
            optionRationales: [
              "Ctrl+P opens the print dialog outside a show, and switches to the pen during one.",
              "Correct. F5 starts the presentation from the beginning.",
              "Shift+F5 starts from the current slide rather than the beginning.",
              "Ctrl+F5 is not a PowerPoint presentation shortcut."
            ]
          },
          {
            type: "knowledge-check",
            question: "What does Presenter View show that the audience screen does not?",
            options: [
              "The slide theme",
              "All slide animations",
              "Speaker notes, the next slide, and a timer",
              "The file name and save location"
            ],
            correctIndex: 2,
            explanation: "Presenter View shows your speaker notes, the next slide, and an elapsed timer on your screen, while the audience display shows only the current slide.",
            optionRationales: [
              "The theme is visible to everyone — it is how the slides look.",
              "Animations play on the audience display as designed.",
              "Correct. Presenter View privately shows notes, the next slide, and a timer.",
              "File details are not shown in Presenter View."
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
          "Rehearse the timings for the whole deck, speaking as if presenting. Write down the total time and keep the timings.",
          "Clear the timings, since this deck will be presented live.",
          "Press Alt+F5 to open Presenter View. Make the notes text larger and pause and reset the timer.",
          "Hide the slide titled \"Backup: details by month\". Start the show from slide 2 and jump to the hidden slide with its number, then return.",
          "If subtitles are available on your computer, turn them on and say two sentences to test them.",
          "Record narration for the first two slides, then export a video of those slides with recorded timings and narrations. If you have no microphone, write out what you would say in the speaker notes instead.",
          "Rewrite the notes on one slide as three short prompts instead of full sentences."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Quarterly Results Talk.pptx",
        url: "/practice/powerpoint/presenting-your-slideshow/Lakeside%20Quarterly%20Results%20Talk.pptx"
      }
    ]
  },
  {
    slug: "sharing-and-exporting",
    title: "Sharing and Exporting Presentations",
    description: "Learn how to share your presentation via OneDrive, export it as a PDF, create a video from your slides, and package your file for delivery on another computer.",
    objectives: [
      "Export a presentation to PDF, video, and other formats",
      "Package a presentation with its media for another machine",
      "Share by link with appropriate permissions",
      "Choose a distribution format based on the recipient's need"
    ],
    duration: "9 min",
    videoUrl: "https://www.youtube.com/embed/EtyOEyYNmP4",
    sections: [
      {
        heading: "Decide what the recipient needs to do with it",
        blocks: [
          {
            type: "scenario",
            role: "You distribute the orientation deck at Lakeside Medical Associates.",
            text: "Three audiences: new hires who need to watch it, a colleague who must update it next quarter, and a partner organization that only needs to read it. One format cannot serve all three.",
            task: "Match the export format to what each recipient actually needs to do."
          },
          {
            type: "table",
            caption: "Distribution formats",
            columns: [
              "Recipient needs to",
              "Send",
              "Why"
            ],
            rows: [
              [
                "Watch it without you",
                "MP4 video",
                "Preserves animation, timing, and narration"
              ],
              [
                "Edit it",
                ".pptx via OneDrive link",
                "Editable, and everyone stays on one version"
              ],
              [
                "Read it",
                "PDF",
                "Opens anywhere and cannot be altered casually"
              ],
              [
                "Present it elsewhere",
                "Package for CD",
                "Bundles fonts and media into a portable folder"
              ]
            ]
          },
          {
            type: "callout",
            variant: "info",
            text: "Package Presentation for CD is badly named — it produces a folder, and CDs are long gone. What it actually does is still useful: it bundles the presentation with all linked media and embedded fonts, so the whole thing works on a machine that has neither. Copy that folder to a USB drive when you are presenting somewhere unfamiliar."
          }
        ]
      },
      {
        heading: "Match the format to the reader",
        blocks: [
          {
            type: "table",
            columns: [
              "Reader",
              "Send"
            ],
            rows: [
              [
                "A coworker who will edit the deck",
                "A sharing link with Can edit, from a file in OneDrive or SharePoint"
              ],
              [
                "Someone who only needs to read it",
                "A PDF, or a link with Can view"
              ],
              [
                "People who will watch without a presenter",
                "A video"
              ],
              [
                "A presenter using another computer",
                "A packaged folder with the deck and its media"
              ]
            ]
          }
        ]
      },
      {
        heading: "Share with a link",
        blocks: [
          {
            type: "paragraph",
            text: "Save the deck to OneDrive or SharePoint, click Share, enter names or email addresses, choose Can edit or Can view, add a message and send. Copy link gives you a link to paste anywhere. Link settings decide whether anyone with the link, people in your organization, or only the people you name can open it."
          }
        ]
      },
      {
        heading: "Send a copy by email",
        blocks: [
          {
            type: "paragraph",
            text: "Share › Send a copy, or attaching the file to an email, sends a separate copy. Changes the recipient makes do not come back to your file, so use a link instead when you want feedback in one place."
          }
        ]
      },
      {
        heading: "Export a PDF",
        blocks: [
          {
            type: "paragraph",
            text: "File › Export › Create PDF/XPS Document. Under Options, choose slides, handouts or notes pages, and a range of slides if needed. A PDF keeps the layout and fonts, but not animations, transitions, audio or video."
          }
        ]
      },
      {
        heading: "Create a video",
        blocks: [
          {
            type: "paragraph",
            text: "File › Export › Create a Video. Choose a quality (Full HD suits most screens), choose whether to use recorded timings and narrations or a set number of seconds per slide, and click Create Video. Watch the finished video before sending it."
          }
        ]
      },
      {
        heading: "Package a presentation for another computer",
        blocks: [
          {
            type: "paragraph",
            text: "File › Export › Package Presentation for CD › Copy to Folder copies the presentation into a new folder together with any linked files, such as linked videos. Copy the folder to a USB drive or shared folder. The name comes from older versions; most people copy to a folder now, not a CD."
          }
        ]
      },
      {
        heading: "Mark as final",
        blocks: [
          {
            type: "paragraph",
            text: "File › Info › Protect Presentation › Mark as Final makes the deck read-only and tells readers it is finished. Anyone can click Edit Anyway, so it is a signal, not a lock. To truly stop changes, share with Can view or send a PDF."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Send what the reader needs",
            prompt: "Match each person to what you should send.",
            items: [
              { id: "a", text: "A coworker who will edit the deck", match: "A OneDrive link with Can edit" },
              { id: "b", text: "Someone who only needs to read it", match: "A PDF" },
              { id: "c", text: "People who will watch without a presenter", match: "An MP4 video" },
              { id: "d", text: "A presenter using another computer", match: "A packaged folder with the deck and its media" },
            ],
            explanation: "Decide what the recipient needs to do with the deck, then choose the format.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which export format preserves slide formatting and can be opened without PowerPoint?",
            options: [
              ".pptx",
              ".docx",
              "PDF",
              ".xlsx"
            ],
            correctIndex: 2,
            explanation: "PDF preserves layout and fonts exactly and opens on any device without PowerPoint. It loses animation, transitions, and embedded media, so it suits reading rather than presenting.",
            optionRationales: [
              ".pptx requires PowerPoint or a compatible viewer and remains fully editable.",
              ".docx is a Word document format and is not a presentation export.",
              "Correct. PDF preserves formatting and opens without PowerPoint.",
              ".xlsx is an Excel workbook format, unrelated to presentations."
            ]
          },
          {
            type: "knowledge-check",
            question: "What is the primary purpose of Package Presentation for CD?",
            options: [
              "To compress the file for email",
              "To bundle the presentation and media into a portable folder for use on other computers",
              "To convert the presentation to a video",
              "To share the file on OneDrive"
            ],
            correctIndex: 1,
            explanation: "Package Presentation for CD bundles the presentation with its linked media and embedded fonts into one folder, so it plays correctly on a computer that lacks those fonts or media files.",
            optionRationales: [
              "It usually increases total size, since it gathers all linked files together.",
              "Correct. It bundles the presentation and its media into a portable folder for use on other machines.",
              "Converting to video is a separate option under File > Export > Create a Video.",
              "Sharing on OneDrive is done with the Share button."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation. Three audiences need it in different forms."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Save it to OneDrive and share it with a classmate as an editor. Copy a view-only link for a second person and paste it into an email to yourself.",
          "Export a PDF of the slides for the partner organization, and a second PDF of notes pages for a substitute presenter.",
          "Create a video at HD (720p) with 4 seconds per slide for new hires who will watch on their own.",
          "Use Package Presentation for CD › Copy to Folder to package the deck, then open the folder and list what is inside.",
          "Mark your OneDrive copy as final and note what changes on screen.",
          "In two or three sentences, explain which format you would send to someone using a phone with no PowerPoint app, and why."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside New Hire Orientation.pptx",
        url: "/practice/powerpoint/sharing-and-exporting/Lakeside%20New%20Hire%20Orientation.pptx"
      }
    ]
  }
];
