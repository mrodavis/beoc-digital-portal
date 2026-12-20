import { Lesson } from "@/types/lesson";

export const powerpointModule1Lessons: Lesson[] = [
  {
    slug: "getting-started-with-powerpoint",
    title: "Getting Started with PowerPoint",
    description: "Learn your way around the PowerPoint interface including the Ribbon, Quick Access Toolbar, slide views, zoom controls, and Backstage view.",
    objectives: [
      "Identify the Ribbon, slide pane, thumbnail pane, and notes pane",
      "Switch between Normal, Slide Sorter, Reading, and Presenter views",
      "Explain what a placeholder is and why it matters",
      "Navigate a deck efficiently while building it"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/2RzOpd5rmO0",
    sections: [
      {
        heading: "PowerPoint is a visual aid, not the presentation",
        blocks: [
          {
            type: "scenario",
            role: "You prepare the monthly all-staff briefing at Lakeside Medical Associates.",
            text: "Your first deck has fourteen slides carrying every word you plan to say. During the meeting the room reads ahead, stops listening, and you end up reading your own slides aloud to people who finished them a minute ago.",
            task: "Learn the tool, and learn what belongs on a slide versus what belongs in your mouth."
          },
          {
            type: "paragraph",
            text: "The most useful principle in this entire course is that the audience cannot read and listen at the same time. Text-heavy slides force a choice, and the audience reliably chooses reading — which makes the presenter redundant. Slides should carry the few things that genuinely benefit from being seen: an image, a number, a chart, a short phrase that anchors what you are saying."
          },
          {
            type: "paragraph",
            text: "Everything else goes in the notes pane, which only you see in Presenter View. This is what the notes pane is actually for, and using it properly is the difference between a deck that supports you and a deck that replaces you."
          },
          {
            type: "key-terms",
            terms: [
              {
                term: "Placeholder",
                definition: "A pre-positioned content box defined by the slide layout. Typing into placeholders rather than free text boxes is what keeps a deck consistent."
              },
              {
                term: "Layout",
                definition: "A named arrangement of placeholders — Title Slide, Title and Content, Two Content. Chosen per slide."
              },
              {
                term: "Slide Master",
                definition: "The design definition behind every layout. Change it once and the whole deck follows."
              },
              {
                term: "Theme",
                definition: "The coordinated colors, fonts, and effects applied across the presentation."
              },
              {
                term: "Notes pane",
                definition: "Text attached to a slide that the audience never sees. Visible to you in Presenter View."
              }
            ]
          },
          {
            type: "table",
            caption: "The views and when to use each",
            columns: [
              "View",
              "Shows",
              "Use it to"
            ],
            rows: [
              [
                "Normal",
                "One slide plus thumbnails and notes",
                "Build and edit slides"
              ],
              [
                "Outline",
                "Text only, as a hierarchy",
                "Draft and reorder the argument before designing anything"
              ],
              [
                "Slide Sorter",
                "All slides as thumbnails",
                "Reorder, delete, and check visual consistency"
              ],
              [
                "Reading",
                "Full screen in a window",
                "Review the flow without leaving your desktop"
              ],
              [
                "Presenter",
                "Notes, timer, and next slide",
                "Actually present"
              ]
            ]
          },
          {
            type: "tip",
            text: "Build the deck in Outline View first. It shows only the text hierarchy, so you are forced to work on the argument before you can be distracted by design. A deck whose outline does not make sense will not be rescued by a theme."
          }
        ]
      },
      {
        heading: "A tour of the PowerPoint window",
        blocks: [
          {
            type: "paragraph",
            text: "Open PowerPoint and choose Blank Presentation. In Normal view, the window has these parts:"
          },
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
                "Tabs of commands: Home for text and slides, Insert for pictures, tables and charts, Design for themes, Transitions and Animations for movement, Slide Show for presenting"
              ],
              [
                "Thumbnail pane",
                "Left side",
                "A small picture of every slide. Click one to edit it; drag to reorder."
              ],
              [
                "Slide pane",
                "Center",
                "The slide you are editing"
              ],
              [
                "Notes pane",
                "Below the slide",
                "Speaker notes that you see while presenting and the audience does not. Click Notes on the status bar to show or hide it."
              ],
              [
                "Status bar",
                "Bottom edge",
                "Slide number, Notes and Comments buttons, view buttons and zoom"
              ]
            ]
          }
        ]
      },
      {
        heading: "Placeholders",
        blocks: [
          {
            type: "paragraph",
            text: "New slides arrive with dotted boxes that say \"Click to add title\" or \"Click to add text\". These are placeholders, set by the slide's layout. Click inside one and type. A content placeholder also shows small icons for inserting a table, chart, SmartArt graphic, picture, video or icon."
          },
          {
            type: "paragraph",
            text: "Text in placeholders stays in the same position and style from slide to slide, follows the theme, and appears in Outline View and to screen readers. Text boxes you draw yourself do none of that, so use placeholders whenever the layout offers one."
          }
        ]
      },
      {
        heading: "The Ribbon, Quick Access Toolbar and Search",
        blocks: [
          {
            type: "paragraph",
            text: "These work the same way as in Word and Excel. Double-click a tab to collapse the Ribbon, use the arrow at its bottom-right for display options, add your own commands to the Quick Access Toolbar, and press Alt+Q to search for a command by name."
          }
        ]
      },
      {
        heading: "Ruler, gridlines and guides",
        blocks: [
          {
            type: "paragraph",
            text: "On the View tab, in the Show group:"
          },
          {
            type: "list",
            items: [
              "**Ruler** shows measurements and indent markers for the text you are editing.",
              "**Gridlines** show a grid of dots to line objects up against.",
              "**Guides** show a horizontal and a vertical line through the center of the slide. Drag them to move them; hold Ctrl and drag to add another."
            ]
          },
          {
            type: "paragraph",
            text: "PowerPoint also shows smart guides by itself: red dashed lines that appear while you drag an object, when it lines up with the center or edge of the slide or another object."
          }
        ]
      },
      {
        heading: "Views",
        blocks: [
          {
            type: "table",
            columns: [
              "View",
              "Use it for"
            ],
            rows: [
              [
                "Normal",
                "Building slides. The default."
              ],
              [
                "Outline View",
                "Reading and editing all the slide text as an outline in the left pane"
              ],
              [
                "Slide Sorter",
                "Seeing every slide as a thumbnail, reordering and organizing sections"
              ],
              [
                "Notes Page",
                "Editing speaker notes on a full-page layout, as they will print"
              ],
              [
                "Reading View",
                "Watching the slide show in a window, with the taskbar still available"
              ],
              [
                "Slide Show",
                "Presenting full screen. F5 starts from the first slide; Shift+F5 from the current one. Esc ends it."
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Find them on the View tab, and Normal, Slide Sorter, Reading View and Slide Show on the status bar."
          }
        ]
      },
      {
        heading: "Zoom",
        blocks: [
          {
            type: "paragraph",
            text: "Use the zoom slider on the status bar or View › Zoom. The Fit Slide to Current Window button, at the far right of the status bar, sizes the slide to fill the space you have."
          }
        ]
      },
      {
        heading: "Backstage view",
        blocks: [
          {
            type: "paragraph",
            text: "File opens Backstage view: Info, New, Open, Save, Save As, Print, Share, Export, Close and Options. Press Esc or click the back arrow to return to your slides."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Pick the view",
            prompt: "Match each job to the PowerPoint view for it.",
            items: [
              { id: "a", text: "Build and edit one slide at a time", match: "Normal" },
              { id: "b", text: "Draft and reorder the argument as text", match: "Outline View" },
              { id: "c", text: "Reorder many slides and check consistency", match: "Slide Sorter" },
              { id: "d", text: "Present with your notes, a timer and the next slide", match: "Presenter View" },
              { id: "e", text: "Watch the show in a window at your desk", match: "Reading View" },
            ],
            explanation: "Most work happens in Normal view. Slide Sorter is the fastest way to see the whole deck at once.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Where are most PowerPoint commands organized?",
            options: [
              "The status bar at the bottom of the screen",
              "The Quick Access Toolbar above the slide",
              "The Ribbon at the top of the screen",
              "The slide navigation pane on the left"
            ],
            correctIndex: 2,
            explanation: "The Ribbon organizes PowerPoint's commands into task-based tabs — Home for text and slides, Insert for objects, Design for themes, Transitions and Animations for motion.",
            optionRationales: [
              "The status bar reports the slide number, view controls, and zoom. It displays information rather than housing commands.",
              "The Quick Access Toolbar holds a few shortcuts you choose yourself. It is a convenience layer over the Ribbon.",
              "Correct. The Ribbon organizes commands into task-based tabs.",
              "The navigation pane shows slide thumbnails for reordering and selecting. It manages slides rather than holding commands."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation, a short all-staff briefing."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Use Outline View to read every slide's text, and write down the one slide whose title is not in a title placeholder (it does not appear in the outline as a title).",
          "Use Slide Sorter to count the slides, then return to Normal view.",
          "Open the Notes pane and add a speaker note to slide 3 reminding you of one thing to say.",
          "Turn on the guides. Add a second vertical guide and move it to the left third of the slide.",
          "Zoom to 150%, then use Fit Slide to Current Window.",
          "Start the slide show from slide 2 with the keyboard, move through two slides, and end it with Esc.",
          "Use the Search box to find the command that hides a slide during the show, and hide the last slide."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside All-Staff Briefing.pptx",
        url: "/practice/powerpoint/getting-started-with-powerpoint/Lakeside%20All-Staff%20Briefing.pptx"
      }
    ]
  },
  {
    slug: "understanding-onedrive-for-powerpoint",
    title: "Understanding OneDrive for PowerPoint",
    description: "Learn how to sign in to PowerPoint, connect your Microsoft account, and use OneDrive to save and access presentations from anywhere.",
    objectives: [
      "Save a presentation to OneDrive and open it elsewhere",
      "Explain why cloud storage matters for a deck you will present",
      "Share a presentation with appropriate permissions",
      "Plan for presenting when the network is unavailable"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/0bjHZ2L9F4w",
    sections: [
      {
        heading: "The file has to be there when you stand up to present",
        blocks: [
          {
            type: "scenario",
            role: "You present at the quarterly staff meeting at Lakeside Medical Associates.",
            text: "Your deck is on your desk computer. The meeting is in the conference room, on a different machine, and the guest network is refusing connections. You have four minutes and thirty people waiting.",
            task: "Store the deck so it is reachable from anywhere, and carry a fallback for when the network is not."
          },
          {
            type: "paragraph",
            text: "OneDrive makes the presentation reachable from any machine you can sign in on, which solves the ordinary case well. It also gives you version history, so an accidental deletion of six slides is recoverable rather than final."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Never let the cloud be your only copy of something you must present. Networks fail in conference rooms specifically. Before any presentation that matters, put a copy on a USB drive or the local desktop, and export a PDF as a last-resort fallback — a PDF will open on literally any machine, and a static deck is far better than no deck."
          },
          {
            type: "tip",
            text: "Embedded video and audio are the usual cause of a deck that works on your machine and fails on the presentation machine. File > Info > Optimize Media Compatibility embeds and converts media so it travels with the file. Always run it before presenting from a different computer."
          }
        ]
      },
      {
        heading: "Why a presentation belongs in the cloud",
        blocks: [
          {
            type: "paragraph",
            text: "A deck saved on your desk computer is no use when you are presenting from the conference room computer, a laptop or a borrowed machine. Saved in OneDrive, the same file opens anywhere you sign in, and coworkers can review or edit it without email attachments."
          }
        ]
      },
      {
        heading: "Sign in and save",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Check that PowerPoint is signed in: your name or picture should appear at the top-right. File › Account shows which account.",
              "Press Ctrl+S or go to File › Save As.",
              "Type a name, choose OneDrive as the location, and pick a folder.",
              "Click Save. The AutoSave switch at the top-left turns on."
            ]
          },
          {
            type: "paragraph",
            text: "AutoSave, version history and sharing work the same way they do in Word and Excel. They need the file in OneDrive or SharePoint, a signed-in account and the .pptx format."
          }
        ]
      },
      {
        heading: "Open a presentation from another computer",
        blocks: [
          {
            type: "list",
            items: [
              "In PowerPoint, go to File › Open › OneDrive.",
              "In a browser, sign in at onedrive.com or office.com and click the file to open it in PowerPoint for the web, which can edit and present with no installation.",
              "On a phone or tablet, use the PowerPoint app."
            ]
          }
        ]
      },
      {
        heading: "Share for review",
        blocks: [
          {
            type: "paragraph",
            text: "Click Share, enter names or addresses, choose Can view or Can edit, and send. Copy link gives you a link to paste into a meeting invitation. Reviewers can add comments while you keep working."
          }
        ]
      },
      {
        heading: "Plan for no network",
        blocks: [
          {
            type: "paragraph",
            text: "Cloud files need a connection, and meeting rooms do not always have one. Before an important talk:"
          },
          {
            type: "list",
            items: [
              "Open the presentation on the computer you will use, ahead of time, so a copy is downloaded and fonts and videos are checked.",
              "Keep a local copy on the laptop or a USB drive: File › Save a Copy, and choose This PC.",
              "Export a PDF (File › Export › Create PDF/XPS Document) as a fallback that opens on almost any computer, without animations or video.",
              "If the deck uses unusual fonts, check File › Options › Save › Embed fonts in the file, so the slides look the same on a computer that does not have them."
            ]
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Ready to present anywhere?",
            prompt: "Sort each habit for a presentation you'll give on another computer.",
            buckets: [
              { id: "good", label: "Good plan" },
              { id: "risky", label: "Risky" },
            ],
            items: [
              { id: "a", text: "Saving the deck to OneDrive before you leave", bucket: "good" },
              { id: "b", text: "Keeping the only copy on your home computer's desktop", bucket: "risky" },
              { id: "c", text: "Bringing a PDF or a USB copy in case the network is down", bucket: "good" },
              { id: "d", text: "Assuming the room's computer will have internet", bucket: "risky" },
              { id: "e", text: "Opening the deck from OneDrive on the room's computer to check it", bucket: "good" },
            ],
            explanation: "The file has to be there when you stand up to present. Save it to the cloud and carry a backup copy that doesn't need the network.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is the benefit of saving a presentation to OneDrive?",
            options: [
              "It automatically adds transitions to every slide",
              "It compresses the file size to save disk space",
              "You can access and share it from any device",
              "It protects the presentation from being edited by anyone"
            ],
            correctIndex: 2,
            explanation: "OneDrive stores the presentation on Microsoft's servers so you can open it from any device you sign in on, and share it by link. It also provides version history and co-authoring.",
            optionRationales: [
              "Storage location has no effect on transitions, which are applied from the Transitions tab.",
              "OneDrive does not compress files. Reducing file size is done with Compress Pictures and media optimization.",
              "Correct. The presentation is reachable from any device you sign in on, and can be shared by link.",
              "Sharing permissions are something you set deliberately. Saving to OneDrive does not lock a file against editing."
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
          "Create a two-slide presentation: a title slide for a staff meeting at Lakeside Medical Associates, and a slide with three agenda items.",
          "Save it to OneDrive as \"Lakeside Meeting Agenda\" and confirm AutoSave is on.",
          "Open the presentation in a browser at onedrive.com and change one agenda item in PowerPoint for the web. Reopen it in desktop PowerPoint and confirm the change.",
          "Copy a sharing link set to view only and paste it into a new email or chat message to yourself.",
          "Make an offline backup: save a copy to This PC and export a PDF.",
          "Turn on Embed fonts in the file, and explain in one sentence why you would do this before presenting on someone else's computer."
        ]
      }
    ]
  },
  {
    slug: "creating-and-opening-presentations",
    title: "Creating and Opening Presentations",
    description: "Learn how to create new PowerPoint presentations, use templates, open existing files, pin presentations, and understand Compatibility Mode.",
    objectives: [
      "Create presentations from blank files and from templates",
      "Open and pin recent presentations",
      "Evaluate whether a template suits your content",
      "Explain what a template supplies beyond appearance"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/qqAKdvi6pvg",
    sections: [
      {
        heading: "A template is a set of decisions already made",
        blocks: [
          {
            type: "scenario",
            role: "You produce recurring briefings at Lakeside Medical Associates.",
            text: "Every month you rebuild the same deck: the same title arrangement, the same colors, the same closing slide. Twenty minutes each time, spent re-making decisions you already made in January — and the decks still do not quite match each other.",
            task: "Build the practice's design once as a template, then start every deck from it."
          },
          {
            type: "paragraph",
            text: "A template supplies the theme, the slide layouts, and often placeholder content — all the structural decisions. Starting from one means starting with the design settled, so your attention goes to the argument rather than to fonts."
          },
          {
            type: "callout",
            variant: "info",
            text: "Judge a template by its layouts, not its title slide. Many attractive templates supply three usable layouts and nothing else, so the moment you need a comparison slide or a full-width chart you are improvising with text boxes — and the consistency you chose the template for is gone. Open the Slide Master and look at what layouts exist before committing to a template."
          }
        ]
      },
      {
        heading: "Start a new presentation",
        blocks: [
          {
            type: "paragraph",
            text: "On the Home screen, click Blank Presentation. If PowerPoint is already open, press Ctrl+N, or go to File › New › Blank Presentation."
          }
        ]
      },
      {
        heading: "Start from a theme or template",
        blocks: [
          {
            type: "list",
            items: [
              "**Themes** supply colors, fonts and slide backgrounds but no content. Pick one on the Home screen or under File › New and choose a color variation.",
              "**Templates** supply a design plus sample slides with suggested content, such as a training deck or project status report."
            ]
          },
          {
            type: "paragraph",
            text: "To use one, go to File › New, browse or search (for example \"training\" or \"status report\"), click a thumbnail to preview it, and click Create."
          },
          {
            type: "tip",
            text: "Judge a template by your content, not its cover. Click through the sample slides: if most of the layouts do not fit what you need to say, a simple theme will serve you better."
          }
        ]
      },
      {
        heading: "Open an existing presentation",
        blocks: [
          {
            type: "paragraph",
            text: "Press Ctrl+O or go to File › Open. Choose from the Recent list, or a location such as OneDrive or This PC, or click Browse. Point at a file in the Recent list and click its pin to keep it in the Pinned section."
          }
        ]
      },
      {
        heading: "Compatibility Mode and converting",
        blocks: [
          {
            type: "paragraph",
            text: "Presentations made in PowerPoint 2003 and earlier use the .ppt format and open in Compatibility Mode, shown in the title bar. Some newer features, such as certain transitions, are unavailable."
          },
          {
            type: "list",
            items: [
              "**File › Info › Convert** replaces the file with a modern .pptx version.",
              "**File › Save As**, choosing PowerPoint Presentation (*.pptx), keeps the old file and makes a converted copy."
            ]
          },
          {
            type: "paragraph",
            text: "Check the converted deck slide by slide; fonts and layouts can shift slightly."
          }
        ]
      },
      {
        heading: "Make your own template",
        blocks: [
          {
            type: "paragraph",
            text: "When your office uses the same deck structure again and again, save a finished, cleaned-up deck as a template: File › Save As, and choose PowerPoint Template (*.potx) as the type. PowerPoint saves it in your Custom Office Templates folder, and it appears under File › New › Personal. Opening it starts a new, untitled presentation based on it."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Start from the right place",
            prompt: "Match each situation to what you should do.",
            items: [
              { id: "a", text: "You need a quick deck with a professional look", match: "Start from a theme or template" },
              { id: "b", text: "You open an old .ppt file", match: "Convert it to .pptx" },
              { id: "c", text: "Your office makes the same kind of deck every month", match: "Save your own template (.potx)" },
              { id: "d", text: "You want full control and no set design", match: "Start a blank presentation" },
            ],
            explanation: "A template saves decisions about colors, fonts and layouts, so every deck starts out consistent.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is a PowerPoint template?",
            options: [
              "A blank slide with no formatting or placeholders",
              "A slideshow that plays automatically without editing",
              "A pre-designed presentation you can customize as a starting point",
              "A file saved in read-only mode"
            ],
            correctIndex: 2,
            explanation: "A template is a pre-designed presentation supplying the theme, slide layouts, and often sample content, used as a starting point. Opening one creates a new presentation and leaves the template intact.",
            optionRationales: [
              "A blank slide with no formatting is what you get from a blank presentation, which is the opposite of a template.",
              "That describes a self-running or kiosk presentation, configured under Set Up Slide Show.",
              "Correct. A template is a pre-designed presentation you customize as a starting point.",
              "Read-only status is a file property, unrelated to what a template is."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, an old presentation."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open it and confirm Compatibility Mode appears in the title bar.",
          "Save a converted copy named \"Lakeside Orientation (Updated)\" as a PowerPoint Presentation, keeping the original.",
          "Click through the converted copy and note one thing that looks out of date.",
          "Pin the converted copy to the Recent list.",
          "Create a new presentation from a template that fits a monthly staff update. Delete the sample slides you would not use, and write down how many were left.",
          "Replace the title and subtitle with your own text and save the result as a PowerPoint Template named \"Lakeside Monthly Update\". Open a new presentation from it under File › New › Personal."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Orientation (old).ppt",
        url: "/practice/powerpoint/creating-and-opening-presentations/Lakeside%20Orientation%20(old).ppt"
      }
    ]
  },
  {
    slug: "saving-presentations",
    title: "Saving Presentations",
    description: "Learn how to save PowerPoint presentations, change file types, export presentations, and recover unsaved work.",
    objectives: [
      "Save in the format that matches how the deck will be used",
      "Export to PDF and to video",
      "Explain what each export format preserves and loses",
      "Prepare a deck for a machine that may not have PowerPoint"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/Ab4k-xIGrYY",
    sections: [
      {
        heading: "Choose the format for how it will be opened",
        blocks: [
          {
            type: "scenario",
            role: "You distribute the orientation deck at Lakeside Medical Associates.",
            text: "You email the .pptx to twelve new hires. Three cannot open it, two see substituted fonts that break every slide layout, and one edits it and forwards their version to the rest.",
            task: "Match the distribution format to what recipients actually need to do with it."
          },
          {
            type: "table",
            caption: "Export formats",
            columns: [
              "Format",
              "Preserves",
              "Use for"
            ],
            rows: [
              [
                ".pptx",
                "Everything, fully editable",
                "Colleagues who must edit it"
              ],
              [
                "PDF",
                "Layout and fonts; loses animation and video",
                "Distributing to read — opens anywhere"
              ],
              [
                "MP4 video",
                "Animation, timing, and narration",
                "Self-paced training people watch without you"
              ],
              [
                "PowerPoint Show (.ppsx)",
                "Everything; opens straight into the slide show",
                "Handing to someone who should present, not edit"
              ],
              [
                "Images (PNG/JPG)",
                "One picture per slide",
                "Dropping a slide into another document"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "Fonts are the most common cause of a deck that looks wrong on someone else's machine. If a font is not installed there, PowerPoint substitutes another and your layout reflows — text overflows placeholders and line breaks land in the wrong places. File > Options > Save > Embed fonts in the file prevents it, and PDF sidesteps the problem entirely."
          }
        ]
      },
      {
        heading: "Save and Save As",
        blocks: [
          {
            type: "paragraph",
            text: "Ctrl+S saves your changes to the open file; the first time, it asks for a name and location. F12, or File › Save As, saves a new file and leaves the original alone. When AutoSave is on in OneDrive, the menu shows Save a Copy instead."
          }
        ]
      },
      {
        heading: "Choose a format for how the deck will be used",
        blocks: [
          {
            type: "table",
            columns: [
              "Format",
              "Extension",
              "Use it when"
            ],
            rows: [
              [
                "PowerPoint Presentation",
                ".pptx",
                "You or others will keep editing it"
              ],
              [
                "PowerPoint Show",
                ".ppsx",
                "It should open straight into the slide show, such as a lobby screen"
              ],
              [
                "PowerPoint Template",
                ".potx",
                "It is a starting point for future decks"
              ],
              [
                "PDF",
                ".pdf",
                "People need to read it, not edit it, or may not have PowerPoint"
              ],
              [
                "MPEG-4 Video",
                ".mp4",
                "People will watch it without a presenter"
              ],
              [
                "PNG or JPEG",
                ".png, .jpg",
                "You need one slide as a picture, for a website or social post"
              ],
              [
                "PowerPoint 97-2003",
                ".ppt",
                "Only for very old software"
              ]
            ]
          }
        ]
      },
      {
        heading: "Export a PDF or handouts",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to File › Export › Create PDF/XPS Document › Create PDF/XPS.",
              "Click Options. Under Publish what, choose Slides, or Handouts with several slides per page, or Notes pages to include speaker notes.",
              "Choose a name and location, and click Publish."
            ]
          },
          {
            type: "paragraph",
            text: "A PDF keeps the layout and fonts but not animations, transitions, video or audio."
          }
        ]
      },
      {
        heading: "Export a video",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to File › Export › Create a Video.",
              "Choose a quality. Higher quality means a larger file; Full HD (1080p) suits most screens.",
              "Choose whether to use recorded timings and narrations, or set the seconds to spend on each slide.",
              "Click Create Video, choose a name and location, and save. Larger decks can take several minutes; the status bar shows progress."
            ]
          }
        ]
      },
      {
        heading: "Save a slide as a picture",
        blocks: [
          {
            type: "paragraph",
            text: "File › Save As, then choose PNG Portable Network Graphics Format or JPEG File Interchange Format as the type. PowerPoint asks whether to export all slides or just this one."
          }
        ]
      },
      {
        heading: "Recover unsaved work",
        blocks: [
          {
            type: "paragraph",
            text: "AutoRecover saves a backup every few minutes for files not in OneDrive; set the interval in File › Options › Save. After a crash, the Document Recovery pane lists recovered versions when PowerPoint restarts. For a presentation you closed without saving, go to File › Info › Manage Presentation › Recover Unsaved Presentations."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Save for how it will be used",
            prompt: "Match each situation to the format you would save as.",
            items: [
              { id: "a", text: "A coworker needs to edit the deck", match: ".pptx" },
              { id: "b", text: "People need to read it, not edit it", match: "PDF" },
              { id: "c", text: "People will watch it without you there", match: "MP4 video" },
              { id: "d", text: "It should open straight into the slide show", match: ".ppsx (PowerPoint Show)" },
              { id: "e", text: "You need one slide as a picture for another document", match: "PNG or JPEG" },
            ],
            explanation: "A PDF keeps the layout but loses animation and video. An MP4 keeps animation, timing and narration.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What should you do if you want to share a presentation that others cannot edit?",
            options: [
              "Save it as a .pptx file and email it",
              "Use the Share button to invite collaborators",
              "Export it as a PDF",
              "Mark it as Final in the Info pane"
            ],
            correctIndex: 2,
            explanation: "PDF preserves layout and fonts exactly and is not casually editable, so it is right for distributing a deck people should read rather than change. It does lose animation, transitions, and embedded video.",
            optionRationales: [
              "A .pptx is fully editable, which is precisely what you are trying to avoid — and it also risks font substitution on the recipient's machine.",
              "Sharing with collaborators grants editing access, which is the opposite of the goal.",
              "Correct. PDF locks the layout and fonts and is not casually editable.",
              "Mark as Final is only an advisory flag. It shows a notice and is dismissed with one click, so it prevents nothing."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation, a short orientation deck."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Save your own copy named with today's date and \"Orientation\" using Save As.",
          "Export a PDF handout with three slides per page for people who want to take notes.",
          "Export a second PDF of the notes pages, so a substitute presenter can see what to say.",
          "Save a copy as a PowerPoint Show for the waiting room screen. Open it from File Explorer and note how it opens.",
          "Export the title slide alone as a PNG picture.",
          "Create a video in HD (720p) with 4 seconds per slide. Play it and check one slide's timing.",
          "Set AutoRecover to every 5 minutes."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Orientation Deck.pptx",
        url: "/practice/powerpoint/saving-presentations/Lakeside%20Orientation%20Deck.pptx"
      }
    ]
  },
  {
    slug: "slide-basics",
    title: "Slide Basics",
    description: "Learn how to create slides, choose layouts, work with placeholders, duplicate and reorder slides, and apply design changes in PowerPoint.",
    objectives: [
      "Add, duplicate, delete, and reorder slides",
      "Choose a layout that matches the slide's content",
      "Explain why placeholders beat free-floating text boxes",
      "Use the outline to structure a deck before designing it"
    ],
    duration: "14 min",
    videoUrl: "https://www.youtube.com/embed/OB0jvBj55TM",
    sections: [
      {
        heading: "Layouts are what keep a deck from drifting",
        blocks: [
          {
            type: "scenario",
            role: "You build a twenty-slide orientation deck at Lakeside Medical Associates.",
            text: "You add text boxes wherever you need them rather than using layouts. Your titles land at slightly different heights on almost every slide. Watching the deck, the title jitters up and down from slide to slide, and the whole thing feels amateurish for reasons nobody can name.",
            task: "Use layouts and placeholders so alignment is structural rather than something you re-achieve each time."
          },
          {
            type: "paragraph",
            text: "A layout is a set of placeholders positioned by the Slide Master. Type into placeholders and every title lands in exactly the same place on every slide, with the same font and size. That invisible consistency is most of what separates a professional deck from a homemade one."
          },
          {
            type: "paragraph",
            text: "Free text boxes place themselves wherever you drop them, which is why title jitter happens. They have a legitimate role — a caption over an image, an annotation on a diagram — but they should never be doing a placeholder's job."
          },
          {
            type: "worked-example",
            title: "Building a slide that stays consistent with the rest of the deck",
            task: "Add a slide comparing two intake processes, without breaking the deck's alignment.",
            steps: [
              {
                move: "Home > New Slide, and pick the Two Content layout rather than accepting the default.",
                why: "The layout is chosen for the content, not the other way round. Two Content gives two side-by-side placeholders already aligned to the master, so the comparison structure is built in before you type anything."
              },
              {
                move: "Click into each placeholder and type.",
                why: "Placeholder text inherits the master's font, size, and position automatically, and it appears in the outline. Text in a free box does neither, which is also why it will not appear if anyone builds a summary from the outline."
              },
              {
                move: "If the text does not fit, cut the text rather than shrinking the font.",
                why: "PowerPoint offers to autofit by reducing the size, which is how a deck ends up with eight different body sizes. Overflow is a signal that the slide is carrying too much — move the detail to the notes, which is where it belonged."
              },
              {
                move: "Use Outline View to check the slide's place in the argument.",
                why: "The outline shows the deck as structure, stripped of design. If a slide's title does not make sense in that list, the problem is with the content rather than the layout."
              }
            ],
            result: "A comparison slide that matches every other slide's alignment and typography exactly.",
            takeaway: "Pick the layout that fits the content, type into placeholders, and treat overflow as a content problem rather than a font-size problem."
          }
        ]
      },
      {
        heading: "Add slides and choose layouts",
        blocks: [
          {
            type: "list",
            items: [
              "Click Home › New Slide, or press Ctrl+M, to add a slide after the current one. It uses the same layout as the current slide, except after a title slide, when it uses Title and Content.",
              "Click the arrow on the New Slide button to choose a layout first."
            ]
          },
          {
            type: "table",
            columns: [
              "Layout",
              "Holds"
            ],
            rows: [
              [
                "Title Slide",
                "A title and subtitle, for the opening slide"
              ],
              [
                "Title and Content",
                "A title and one content area: a list, picture, table or chart"
              ],
              [
                "Section Header",
                "A title that introduces a new part of the talk"
              ],
              [
                "Two Content",
                "A title and two side-by-side content areas"
              ],
              [
                "Comparison",
                "Like Two Content, with a heading over each side"
              ],
              [
                "Title Only",
                "A title and open space for your own objects"
              ],
              [
                "Blank",
                "Nothing at all"
              ],
              [
                "Content with Caption / Picture with Caption",
                "A content area or picture with a short caption beside it"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "To change an existing slide's layout, select it and choose Home › Layout. PowerPoint moves the content into the new layout's placeholders."
          }
        ]
      },
      {
        heading: "Reset a slide",
        blocks: [
          {
            type: "paragraph",
            text: "If placeholders have been moved, resized or formatted by hand, Home › Reset puts them back to the position and formatting set by the layout, keeping your text. Use it to stop titles from jumping around from slide to slide."
          }
        ]
      },
      {
        heading: "Duplicate, delete and reorder",
        blocks: [
          {
            type: "list",
            items: [
              "**Duplicate:** select a thumbnail and press Ctrl+D, or right-click it and choose Duplicate Slide.",
              "**Delete:** select one or more thumbnails and press Delete.",
              "**Reorder:** drag thumbnails up or down, or drag them in Slide Sorter view.",
              "**Select several:** Ctrl+click thumbnails, or click the first and Shift+click the last."
            ]
          }
        ]
      },
      {
        heading: "Organize with sections",
        blocks: [
          {
            type: "paragraph",
            text: "In a long deck, sections group slides under names such as \"Welcome\" or \"Safety\". Right-click a thumbnail where a section should start and choose Add Section, then type a name. Click a section's arrow to collapse it, and drag the section name to move all its slides at once."
          }
        ]
      },
      {
        heading: "Hide a slide",
        blocks: [
          {
            type: "paragraph",
            text: "Select a slide and choose Slide Show › Hide Slide. It stays in the file, grayed out in the thumbnails, but is skipped during the show. Use it for backup slides you might need to answer a question."
          }
        ]
      },
      {
        heading: "Text boxes, placeholders and size",
        blocks: [
          {
            type: "paragraph",
            text: "Insert › Text Box adds free-floating text when no placeholder fits, such as a short label beside a picture. Drag a placeholder's or text box's border to move it, and drag its handles to resize it."
          }
        ]
      },
      {
        heading: "Slide size and background",
        blocks: [
          {
            type: "list",
            items: [
              "**Design › Slide Size** chooses Widescreen (16:9), the default that fits modern screens, or Standard (4:3). Custom Slide Size sets any size, such as letter paper for a printed handout. When shrinking, PowerPoint asks whether to Maximize content or Ensure Fit.",
              "**Design › Format Background** opens a pane for a solid color, gradient, picture or pattern. Click Apply to All to use it on every slide."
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
            title: "Choose the layout",
            prompt: "Match each slide to the layout it needs.",
            items: [
              { id: "a", text: "The opening slide with the deck title", match: "Title Slide" },
              { id: "b", text: "A title and one list or picture", match: "Title and Content" },
              { id: "c", text: "A slide that starts a new part of the talk", match: "Section Header" },
              { id: "d", text: "Before-and-after, each with its own heading", match: "Comparison" },
              { id: "e", text: "A title and open space for your own diagram", match: "Title Only" },
            ],
            explanation: "Layouts keep placeholders in the same position on every slide, so the deck stays consistent.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is a layout in PowerPoint?",
            options: [
              "A theme that changes the fonts and colors of a presentation",
              "A color palette used across all slides",
              "A pre-arranged set of placeholders for content on a slide",
              "A saved view that shows all slides at once"
            ],
            correctIndex: 2,
            explanation: "A layout is a pre-arranged set of placeholders defining where content sits on a slide. Because placeholder positions come from the Slide Master, using layouts keeps every slide aligned consistently.",
            optionRationales: [
              "That describes a theme, which sets colors and fonts across the whole presentation. A layout arranges content areas.",
              "A color palette is part of the theme. Layouts govern arrangement, not color.",
              "Correct. A layout is a pre-arranged set of placeholders for a slide's content.",
              "That describes Slide Sorter view. A layout is a property of a slide rather than a way of viewing the deck."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation. Someone built it with text boxes and the wrong layouts."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Change slide 2 to the Two Content layout, and move its two lists into the two content placeholders.",
          "Slide 3's title was dragged and recolored by hand. Reset the slide.",
          "Add a Section Header slide before the privacy slides, and a Comparison slide after them with headings for two options.",
          "Add sections named Welcome, Privacy and Wrap-Up, and collapse them all.",
          "Move the Wrap-Up section to the end by dragging the section name.",
          "Duplicate the agenda slide and use the copy as a closing summary. Hide the slide titled \"Backup figures\".",
          "Apply a light gradient background to all slides, then check the slide size and change it to Widescreen if it is not already."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Training Deck Draft.pptx",
        url: "/practice/powerpoint/slide-basics/Lakeside%20Training%20Deck%20Draft.pptx"
      }
    ]
  }
];
