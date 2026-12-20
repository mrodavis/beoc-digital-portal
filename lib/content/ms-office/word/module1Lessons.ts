import { Lesson } from "@/types/lesson";

export const wordModule1Lessons: Lesson[] = [
  {
    slug: "getting-started",
    title: "Getting Started with Word",
    description: "Learn how to navigate the Word interface and understand the Ribbon, Quick Access Toolbar, and Backstage view.",
    objectives: [
      "Name the Ribbon, Quick Access Toolbar, ruler, and status bar, and say what each one is for",
      "Use the Search box to find a command you cannot locate on the Ribbon",
      "Switch between Print Layout, Read Mode, and Web Layout, and explain when each is useful",
      "Collapse and restore the Ribbon to gain screen space on a small laptop display"
    ],
    videoUrl: "https://www.youtube.com/embed/Jzd27GgCyx8",
    duration: "8 min",
    sections: [
      {
        heading: "Why the interface is worth ten minutes",
        blocks: [
          {
            type: "scenario",
            role: "You are a new administrative assistant at Lakeside Medical Associates.",
            text: "Your supervisor forwards a referral letter and asks you to 'clean it up and add our letterhead before it goes out at four.' You open Word and face a screen with roughly two hundred commands. You know what the letter should look like. The only thing standing between you and finishing is knowing where things live.",
            task: "Learn the map of the Word window well enough that you spend your time on the writing, not on the hunting."
          },
          {
            type: "paragraph",
            text: "Almost every Word command is organized by a single principle: the Ribbon groups commands by the kind of work you are doing, not by the menu someone filed them under. Home holds the things you change constantly — font, alignment, lists, styles. Insert holds things you add to a page — pictures, tables, page numbers. Layout holds things that affect the page itself — margins, orientation, columns. Once you know that logic, you can usually predict which tab a command is on before you look."
          },
          {
            type: "paragraph",
            text: "That prediction is the real skill. Memorizing button positions stops working the moment Microsoft moves one, and they do move. Understanding the organizing logic survives every update, and it transfers to Excel and PowerPoint, which use the same system."
          },
          {
            type: "key-terms",
            terms: [
              {
                term: "Ribbon",
                definition: "The tabbed command bar across the top. Tabs group commands by task; each tab is divided into labeled groups such as Font or Paragraph."
              },
              {
                term: "Contextual tab",
                definition: "A tab that appears only when it is relevant — click a picture and a Picture Format tab appears. If a command seems missing, you often just need to select the object it applies to."
              },
              {
                term: "Quick Access Toolbar",
                definition: "The small always-visible strip above or below the Ribbon. It holds the few commands you want regardless of which tab is open, and you choose what goes on it."
              },
              {
                term: "Backstage view",
                definition: "Everything behind the File tab. This is where you act on the file as a whole — open, save, print, share, inspect — rather than on the text inside it."
              },
              {
                term: "Search box",
                definition: "The box at the top of the window (Alt+Q). Type what you want to do in plain words and choose the command from the results, without needing to know its tab. Office 2016 and 2019 called it Tell Me and put it on the Ribbon."
              }
            ]
          },
          {
            type: "callout",
            variant: "version",
            text: "Two things moved in recent versions. The Tell Me box that Office 2016 and 2019 showed on the Ribbon is now the Search box at the top of the window in Word for Microsoft 365 (press Alt+Q to jump to it). And the Ribbon Display Options button is now at the bottom-right corner of the Ribbon, with new option names. Both are covered below."
          }
        ]
      },
      {
        heading: "A tour of the Word window",
        blocks: [
          {
            type: "paragraph",
            text: "Open Word and choose Blank document from the Home screen. Every part of the window below has one job. Learn the job and you will know where to look."
          },
          {
            type: "table",
            columns: [
              "Part",
              "Where it sits",
              "What you use it for"
            ],
            rows: [
              [
                "Title bar and Search box",
                "Very top of the window",
                "Shows the file name. Click the Search box (or press Alt+Q) to find any command by typing what you want to do."
              ],
              [
                "Ribbon",
                "Under the title bar",
                "Tabs of commands grouped by task: Home for everyday formatting, Insert for things you add, Layout for the page itself, Review for proofing and comments."
              ],
              [
                "Quick Access Toolbar",
                "Above or below the Ribbon, when it is turned on",
                "A short row of commands you choose yourself, such as Save, Undo and Quick Print."
              ],
              [
                "Ruler",
                "Above the page, when it is turned on",
                "Shows margins, indents and tab stops for the paragraph your cursor is in."
              ],
              [
                "Document area",
                "The middle of the screen",
                "The page you type on. The blinking line is the insertion point, where your next keystroke lands."
              ],
              [
                "Status bar",
                "Bottom edge of the window",
                "Page count, word count, proofing status, view buttons and the zoom slider."
              ]
            ]
          },
          {
            type: "tip",
            text: "Hover over any Ribbon button and wait a second. A ScreenTip appears with the command name, its shortcut key and a one-line explanation. It is the fastest way to learn the Ribbon."
          }
        ]
      },
      {
        heading: "Collapse and restore the Ribbon",
        blocks: [
          {
            type: "paragraph",
            text: "On a small laptop screen the Ribbon can take up a quarter of your view. You can shrink it to just the tab names and bring it back when you need it."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Double-click any tab name, such as Home. The Ribbon collapses to a single row of tab names.",
              "Click a tab name once. The Ribbon drops down over the page so you can pick a command, then tucks itself away again.",
              "Double-click a tab name again to pin the full Ribbon back in place."
            ]
          },
          {
            type: "paragraph",
            text: "Ctrl+F1 does the same thing from the keyboard. For more choices, click the small arrow at the bottom-right corner of the Ribbon. Ribbon display options offers Full-screen mode, Show tabs only and Always show Ribbon."
          },
          {
            type: "callout",
            variant: "version",
            text: "Older versions of Word kept Ribbon Display Options as a button in the title bar. In Word for Microsoft 365 the choices sit behind the arrow at the bottom-right of the Ribbon."
          }
        ]
      },
      {
        heading: "Find a command with the Search box",
        blocks: [
          {
            type: "paragraph",
            text: "You do not need to know which tab a command lives on. Describe the job instead."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Click the Search box at the top of the window, or press Alt+Q.",
              "Type a few plain words, such as page number, word count or line spacing.",
              "Under Actions, choose the command. Word runs it, or opens its menu, right there."
            ]
          },
          {
            type: "paragraph",
            text: "Results can also include help articles and matching text in your document. When you find a command this way that you use often, note which tab it belongs to. Next time you will go straight to it."
          }
        ]
      },
      {
        heading: "Set up the Quick Access Toolbar",
        blocks: [
          {
            type: "paragraph",
            text: "The Quick Access Toolbar holds the commands you want no matter which tab is open."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "If you cannot see it, click the arrow at the bottom-right of the Ribbon and choose Show Quick Access Toolbar.",
              "Click the small down arrow at the end of the toolbar to see a list of popular commands, such as Quick Print, Spelling & Grammar and Open.",
              "Click a command in the list to add it. Click it again later to remove it.",
              "To add any other Ribbon command, right-click the button on the Ribbon and choose Add to Quick Access Toolbar."
            ]
          },
          {
            type: "paragraph",
            text: "The same down arrow lets you move the toolbar above or below the Ribbon. Below the Ribbon puts it closer to the page, which saves mouse travel."
          }
        ]
      },
      {
        heading: "Turn on the ruler and use the status bar",
        blocks: [
          {
            type: "paragraph",
            text: "The ruler is off by default. Go to the View tab and, in the Show group, check Ruler. The light strip on the ruler is the typing area; the darker ends are the margins."
          },
          {
            type: "paragraph",
            text: "The status bar along the bottom reports on your document as you work:"
          },
          {
            type: "list",
            items: [
              "Page 2 of 4 tells you where you are. Click it to open the Navigation pane.",
              "The word count updates as you type. Click it for characters, paragraphs and lines.",
              "The proofing icon shows whether Word has found spelling or grammar issues. Click it to start reviewing them.",
              "The buttons near the right switch views, and the slider beside them changes the zoom."
            ]
          },
          {
            type: "paragraph",
            text: "Right-click an empty part of the status bar to choose what it shows. Line Number, for example, helps when someone on the phone says \"look at line 12.\""
          }
        ]
      },
      {
        heading: "Backstage view: work on the file, not the text",
        blocks: [
          {
            type: "paragraph",
            text: "Click File to open Backstage view. The Ribbon disappears and a menu runs down the left side. Everything here acts on the document as a whole:"
          },
          {
            type: "list",
            items: [
              "Info shows the file's location and properties, version history, and tools for protecting and inspecting the document.",
              "New and Open start or reopen documents.",
              "Save As (called Save a Copy when AutoSave is on) stores the file under a new name, location or type.",
              "Print, Share and Export send the document somewhere else.",
              "Options, at the bottom, holds Word's settings."
            ]
          },
          {
            type: "paragraph",
            text: "To get back to your document, click the arrow at the top of the menu or press Esc."
          }
        ]
      },
      {
        heading: "Choose a view and zoom level",
        blocks: [
          {
            type: "paragraph",
            text: "Word shows the same document several ways. Switch views on the View tab, in the Views group, or with the buttons on the status bar."
          },
          {
            type: "table",
            columns: [
              "View",
              "What you see",
              "Use it when"
            ],
            rows: [
              [
                "Print Layout",
                "Pages exactly as they will print, with margins, headers and page breaks",
                "Most of the time. It is the default."
              ],
              [
                "Read Mode",
                "Large text in columns that fit the screen, with editing tools hidden",
                "Proofreading or reading a long document on screen. Press Esc to leave it."
              ],
              [
                "Web Layout",
                "One long page with no page breaks",
                "Checking how text will look as a web page or an email"
              ],
              [
                "Outline",
                "Headings as a collapsible list",
                "Reorganizing a long document by dragging headings"
              ],
              [
                "Draft",
                "Plain text without page edges",
                "Fast typing when layout does not matter yet"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "To zoom, drag the slider on the status bar, hold Ctrl and roll the mouse wheel, or use the View tab's Zoom group. Page Width fills the window with the page. One Page shows a whole page at once for checking layout."
          }
        ]
      },
      {
        heading: "Finding a command you have never used",
        blocks: [
          {
            type: "worked-example",
            title: "Adding a non-breaking space without knowing where it lives",
            task: "Your referral letter breaks the line between 'Dr.' and 'Okafor,' leaving the title stranded at the end of a line. You need a non-breaking space, which keeps two words together. You have no idea which tab that is on.",
            steps: [
              {
                move: "Predict the tab before searching.",
                why: "A non-breaking space is a character you are adding to the page, so Insert is a reasonable first guess — it lives under Insert > Symbol > More Symbols > Special Characters. Making the prediction first is what builds the mental map, even when the guess is wrong."
              },
              {
                move: "Use the Search box rather than opening every tab.",
                why: "Press Alt+Q (or click Search at the top of the window) and type 'symbol.' Word lists matching commands directly. Hunting tab by tab can take a minute; Search takes five seconds, and it works for any command whose name you can approximately describe."
              },
              {
                move: "Note where Search found it.",
                why: "This is the step most people skip. Search runs the command but does not teach you the location. Afterwards, go look at Insert > Symbol so the next time you need a special character you go straight there. Search is a shortcut, not a substitute for the map."
              },
              {
                move: "Put it on the Quick Access Toolbar if you will repeat it.",
                why: "Right-click any Ribbon command and choose Add to Quick Access Toolbar. For a task you do twenty times a day — like Save As or Print Preview — this removes two clicks each time. For something you do twice a year, leave it where it is; a cluttered toolbar is its own kind of slow."
              }
            ],
            result: "The title and surname stay together on one line, and you now know both the shortcut for finding commands and the actual home of special characters.",
            takeaway: "Predict the tab, use Search when the prediction fails, then go learn where it actually lives. That loop turns two hundred commands into a map you can navigate."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Find your way around Word",
            prompt: "Match each part of the Word window to what you use it for.",
            items: [
              { id: "a", text: "Ribbon", match: "Tabs of commands grouped by task" },
              { id: "b", text: "Quick Access Toolbar", match: "A short row of commands you choose yourself" },
              { id: "c", text: "Backstage view", match: "Saving, printing and sharing the file (behind the File tab)" },
              { id: "d", text: "Status bar", match: "Page count, word count and view buttons" },
              { id: "e", text: "Search box", match: "Typing what you want to do when you can't find a command" },
            ],
            explanation: "If you can't find a command, type it into the Search box (Alt+Q). The Ribbon is for working on the text, and Backstage view is for working on the file.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Where are most Word formatting commands found?",
            options: [
              "The File menu",
              "The status bar",
              "The Ribbon",
              "The Quick Access Toolbar"
            ],
            correctIndex: 2,
            explanation: "The Ribbon is Word's primary command surface, organized into tabs by the kind of work you are doing. The File tab is the exception — it opens Backstage view, which acts on the file as a whole rather than on the text inside it.",
            optionRationales: [
              "The File tab opens Backstage view, which handles the document as a file — opening, saving, printing, sharing. It is not where you find formatting commands.",
              "The status bar along the bottom reports information — page count, word count, zoom level. It displays state; it does not format text.",
              "Correct. The Ribbon's tabs group formatting and editing commands by task: Home for text, Insert for objects, Layout for the page.",
              "The Quick Access Toolbar holds a handful of shortcuts you choose yourself. It is a convenience layer on top of the Ribbon, not the source of the commands."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Set Word up the way you would on your first morning at Lakeside Medical Associates. Start with a new blank document."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Turn on the Quick Access Toolbar if it is hidden, move it below the Ribbon, and add Quick Print and Spelling & Grammar to it.",
          "Turn on the ruler.",
          "Use the Search box to find the command that inserts today's date. Insert the date in a format that spells out the month, such as December 2, 2026.",
          "Type two short sentences describing what Lakeside Medical Associates does. Then customize the status bar so it also shows the line number.",
          "Change the zoom to Page Width, then to One Page.",
          "Switch to Read Mode, then use Esc to return to Print Layout.",
          "Set the Ribbon to Show tabs only. Use a command from the Home tab without restoring the Ribbon, then restore it to Always show Ribbon.",
          "Open Backstage view and write down three things the Info page tells you about your document. Close the document without saving."
        ]
      }
    ]
  },
  {
    slug: "understanding-onedrive",
    title: "Understanding OneDrive (Word)",
    description: "Learn how to sign in, save files to OneDrive, and share documents online.",
    objectives: [
      "Explain what OneDrive does and how it differs from saving to the C: drive",
      "Save a document to OneDrive and open it again from a different device",
      "Describe what AutoSave requires in order to work",
      "Judge when a clinical or personal document should not go into a personal OneDrive account"
    ],
    videoUrl: "https://www.youtube.com/embed/79quunztnwk",
    duration: "2 min",
    sections: [
      {
        heading: "What OneDrive actually changes",
        blocks: [
          {
            type: "scenario",
            role: "You are covering the front desk at Lakeside Medical Associates.",
            text: "You spent Tuesday afternoon building a new patient intake packet on the front-desk computer. On Wednesday that machine will not boot, and IT says the drive is being replaced. Your supervisor asks for the packet. If you saved it to the desktop, it is gone. If you saved it to OneDrive, you open it on any other machine in the building and carry on.",
            task: "Understand where your files physically live, so that a failed hard drive is an inconvenience rather than a lost week."
          },
          {
            type: "paragraph",
            text: "The single most useful idea here is the difference between local and cloud storage. A file saved to This PC lives on the physical drive inside that one computer. A file saved to OneDrive is uploaded to Microsoft's servers and synchronized back down to any device you sign in on. The document looks identical either way — the difference only becomes visible when the machine fails, when you need the file from home, or when a colleague needs to work on it with you."
          },
          {
            type: "paragraph",
            text: "OneDrive also unlocks two features that do not work on locally saved files at all. AutoSave, which writes your changes continuously instead of when you remember to press Ctrl+S, requires a file stored in OneDrive or SharePoint. So does real-time co-authoring, where two people edit the same document simultaneously. If AutoSave is greyed out, the reason is almost always that the file is saved locally."
          },
          {
            type: "table",
            caption: "Choosing where to save",
            columns: [
              "Situation",
              "Save to",
              "Why"
            ],
            rows: [
              [
                "Draft you will finish on another machine",
                "OneDrive",
                "Follows you to any device you sign in on."
              ],
              [
                "Document a colleague must edit with you",
                "OneDrive or SharePoint",
                "Co-authoring and AutoSave only work on cloud-stored files."
              ],
              [
                "Anything containing patient information",
                "The practice's approved system only",
                "Protected health information belongs in systems your employer has assessed. Never a personal OneDrive."
              ],
              [
                "Large video or scratch file",
                "Local drive",
                "Avoids consuming your sync quota and bandwidth for a file nobody else needs."
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "A personal OneDrive account is not an approved place for protected health information. At a real practice, patient data belongs only in systems your employer has vetted and covered under a business associate agreement. When you are unsure whether a document counts, ask your supervisor before saving it anywhere — that question is never the wrong thing to ask."
          }
        ]
      },
      {
        heading: "Local storage and cloud storage",
        blocks: [
          {
            type: "paragraph",
            text: "When you save to This PC, the file lives on one computer's drive. If that computer is lost, stolen, or will not start, the file is gone with it, and you can only open it while you sit at that machine."
          },
          {
            type: "paragraph",
            text: "OneDrive is Microsoft's cloud storage. A file saved there is stored on Microsoft's servers and copied to the devices you sign in on. That gives you three things a local file cannot:"
          },
          {
            type: "list",
            items: [
              "You can open it from any computer, tablet or phone by signing in to your Microsoft account.",
              "It survives the loss of any one device.",
              "It can be shared with a link instead of an email attachment, so everyone works on the same copy."
            ]
          },
          {
            type: "paragraph",
            text: "A free Microsoft account includes 5 GB of OneDrive storage. Microsoft 365 subscriptions include much more. Workplaces usually provide OneDrive for work or school, which is managed by the company's IT team."
          }
        ]
      },
      {
        heading: "Sign in to Word",
        blocks: [
          {
            type: "paragraph",
            text: "OneDrive features need you to be signed in. Look at the top-right corner of the Word window. If you see your name or picture, you are signed in. If you see Sign in, click it and use your Microsoft account or your work or school account."
          },
          {
            type: "paragraph",
            text: "To check which account Word is using, go to File › Account. The account you are signed in with decides which OneDrive your files save to."
          }
        ]
      },
      {
        heading: "Save a document to OneDrive",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Press Ctrl+S, or go to File › Save As.",
              "In the save box, type a file name.",
              "Open the location list and choose OneDrive. A personal account shows as OneDrive - Personal; a work account shows your organization's name.",
              "Pick a folder, or use More options to browse, then click Save."
            ]
          },
          {
            type: "paragraph",
            text: "Once a file is in OneDrive, the AutoSave switch at the top-left of the window turns on. From then on Word saves every change within seconds. There is no need to press Save."
          }
        ]
      },
      {
        heading: "Reopen your file anywhere",
        blocks: [
          {
            type: "list",
            items: [
              "**In Word on any computer:** sign in with the same account, go to File › Open, and choose OneDrive.",
              "**In a web browser:** go to onedrive.com or office.com, sign in, and click the file. It opens in Word for the web, which has the core editing tools and needs no installation.",
              "**On a phone:** install the Word or OneDrive app, sign in, and open the file from the file list."
            ]
          }
        ]
      },
      {
        heading: "What AutoSave needs to work",
        blocks: [
          {
            type: "paragraph",
            text: "AutoSave is not a setting you can switch on for any file. It works only when all of these are true:"
          },
          {
            type: "list",
            ordered: true,
            items: [
              "The file is saved in OneDrive, OneDrive for work or school, or SharePoint.",
              "You are signed in to Word with the account that owns that storage.",
              "The file is in a current format, such as .docx, not an older .doc file."
            ]
          },
          {
            type: "paragraph",
            text: "If the AutoSave switch is gray, one of these is missing. Files saved to This PC rely on manual saving plus AutoRecover, which is covered in Saving and Sharing Documents."
          }
        ]
      },
      {
        heading: "Version history: the safety net",
        blocks: [
          {
            type: "paragraph",
            text: "Because OneDrive saves constantly, it also keeps earlier versions. Click the file name in the title bar and choose Version History, or go to File › Info › Version History. A pane lists earlier saves by date and author. Open one to read it, and restore it if today's edits went wrong."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Use the account your job gives you. Customer records, employee information and anything with account numbers belong in your employer's OneDrive for work or school, where the company controls access and keeps the records. Never move them into a personal OneDrive account, even to work from home."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Where should it be saved?",
            prompt: "Sort each file by where it belongs.",
            buckets: [
              { id: "cloud", label: "OneDrive or SharePoint" },
              { id: "approved", label: "The practice's approved system only" },
              { id: "local", label: "Your local drive" },
            ],
            items: [
              { id: "a", text: "A draft you will finish on your laptop at home", bucket: "cloud" },
              { id: "b", text: "A schedule a coworker needs to edit with you", bucket: "cloud" },
              { id: "c", text: "A letter that includes a patient's diagnosis", bucket: "approved" },
              { id: "d", text: "A large video file you are only testing", bucket: "local" },
            ],
            explanation: "OneDrive follows you to any device and makes AutoSave and co-authoring possible. Patient information belongs only in the systems the practice has approved.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is the main benefit of saving a Word document to OneDrive?",
            options: [
              "It automatically formats your document",
              "It allows you to access your files from any device",
              "It converts your file to PDF automatically",
              "It increases your document storage limit"
            ],
            correctIndex: 1,
            explanation: "OneDrive stores the file on Microsoft's servers rather than one physical machine, so you can sign in from any device and pick up where you left off. It is also what makes AutoSave and real-time co-authoring possible — both are unavailable for files saved locally.",
            optionRationales: [
              "OneDrive is storage. It moves and syncs your file; it never changes the formatting inside it.",
              "Correct. The file lives on Microsoft's servers and syncs to any device you sign in on, which also survives a failed hard drive.",
              "Saving to OneDrive keeps the file in its original format. Creating a PDF is a separate step under File > Export.",
              "A OneDrive plan does come with storage space, but that is a billing detail, not the reason to use it. The point is access from anywhere, plus AutoSave and co-authoring."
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
          "Check that Word is signed in. Go to File › Account and write down which account is in use and whether it is a personal or a work or school account.",
          "Create a new document titled \"Lakeside Office Phone List\". Add a two-column list of four made-up names with an extension for each.",
          "Save it to a folder named Office Practice in your OneDrive. Confirm that AutoSave turns on.",
          "Close Word. In a web browser, sign in at onedrive.com, find the file, and open it in Word for the web.",
          "In the browser, add a fifth name and extension. Close the tab. You do not need to save; watch for the Saved status first.",
          "Open the file again in desktop Word and confirm the fifth name is there.",
          "Open Version History and find the version from before your browser edit.",
          "In two or three sentences, explain to a new coworker why this phone list can go in OneDrive but a list of patient insurance numbers should never go in a personal account."
        ]
      }
    ]
  },
  {
    slug: "creating-and-opening-documents",
    title: "Creating and Opening Documents",
    description: "Learn how to create new documents from templates, open existing files, pin documents, and convert older Word files.",
    objectives: [
      "Create a document from a blank page or from a template, and choose sensibly between them",
      "Reopen recent work and pin the files you return to daily",
      "Recognize Compatibility Mode and decide whether to convert the file",
      "Explain what converting a .doc file changes and who it might affect"
    ],
    videoUrl: "https://www.youtube.com/embed/lSb227QHO1Q",
    duration: "8 min",
    sections: [
      {
        heading: "Starting from the right place",
        blocks: [
          {
            type: "scenario",
            role: "You are preparing correspondence at Lakeside Medical Associates.",
            text: "You need to send fourteen referral letters this week. The first time, you build one from a blank page: margins, letterhead, address block, closing. It takes twenty minutes. If you start the next thirteen from blank pages too, you will spend four hours and produce fourteen letters that do not quite match each other.",
            task: "Learn when to start from blank, when to start from a template, and how to stop re-solving a problem you already solved."
          },
          {
            type: "paragraph",
            text: "A blank document is the right choice when the format is genuinely new or so simple that setup costs nothing. A template is the right choice the second time you produce the same kind of document. Templates carry margins, fonts, styles, and boilerplate, which means every letter that leaves the practice looks like it came from the same organization — and consistency is most of what 'professional' means in document design."
          },
          {
            type: "paragraph",
            text: "Compatibility Mode is the other thing to understand here. When you open a .doc file created in Word 2003 or earlier, Word disables features that old format cannot store, and the title bar says Compatibility Mode. Your document is not broken; Word is protecting the file so it still opens correctly for whoever sent it. Converting unlocks modern features but produces a file that older Word versions may render differently — so convert when the file is yours going forward, and leave it alone when you are editing something you must hand back."
          },
          {
            type: "key-terms",
            terms: [
              {
                term: "Template (.dotx)",
                definition: "A reusable starting point. Opening one creates a new copy and leaves the original untouched, so you cannot accidentally overwrite your master."
              },
              {
                term: "Compatibility Mode",
                definition: "A restricted mode Word enters for pre-2007 file formats, disabling features the old format cannot represent."
              },
              {
                term: "Pinning",
                definition: "Fixing a file to the top of the Recent list so it stays there permanently instead of scrolling off as you open other documents."
              }
            ]
          }
        ]
      },
      {
        heading: "Start a blank document",
        blocks: [
          {
            type: "paragraph",
            text: "When Word opens, the Home screen offers Blank document at the top. Click it to start with an empty page. If Word is already open, press Ctrl+N for a new blank document, or go to File › New › Blank document."
          },
          {
            type: "paragraph",
            text: "A blank document uses Word's default settings: Aptos 12 point text, 1-inch margins and letter-size paper in the United States."
          }
        ]
      },
      {
        heading: "Start from a template",
        blocks: [
          {
            type: "paragraph",
            text: "A template is a ready-made document with layout, fonts and placeholder text already in place. Templates save the most time on documents you make again and again, such as letters, invoices, flyers and meeting agendas."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Go to File › New.",
              "Browse the featured templates, or type a word such as letter, invoice or agenda in the search box and press Enter.",
              "Click a template to see a larger preview and a description.",
              "Click Create. Word opens a new, untitled document based on the template. The template itself stays unchanged.",
              "Click each bracketed placeholder, such as [Your Name], and type your own text over it."
            ]
          },
          {
            type: "paragraph",
            text: "When you have built a document your office will reuse, you can save it as your own template. That is covered in Saving and Sharing Documents."
          }
        ]
      },
      {
        heading: "Open a document you already have",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Press Ctrl+O, or go to File › Open.",
              "The Recent list shows the documents you opened most recently. Click one to open it.",
              "If the file is not there, choose a location: OneDrive, This PC, or Browse to open the familiar Windows file window.",
              "Find the file and double-click it."
            ]
          },
          {
            type: "paragraph",
            text: "You can also open a document by double-clicking it in File Explorer, or by dragging it from a folder onto the Word window."
          }
        ]
      },
      {
        heading: "Pin the files you use every day",
        blocks: [
          {
            type: "paragraph",
            text: "Recent lists change constantly, so a file you open daily can drop out of view. Pin it instead."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Go to File › Open (or look at the Home screen).",
              "Point at the file in the Recent list. A pin icon appears at the right end of its row.",
              "Click the pin. The file moves to the Pinned list and stays there."
            ]
          },
          {
            type: "paragraph",
            text: "Click the pin again to unpin it. You can pin folders the same way from the Folders list."
          }
        ]
      },
      {
        heading: "Compatibility Mode and converting old files",
        blocks: [
          {
            type: "paragraph",
            text: "Files made in Word 2003 and earlier use the .doc format. Word still opens them, but in Compatibility Mode, shown beside the file name in the title bar. Compatibility Mode turns off features the old format cannot store, such as newer chart types and some layout options, so the file still works for someone using the old software."
          },
          {
            type: "paragraph",
            text: "To bring the file up to date:"
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Go to File › Info.",
              "Click Convert. Word explains that the layout may change slightly.",
              "Click OK. Word replaces the old file with a .docx version, and Compatibility Mode disappears."
            ]
          },
          {
            type: "paragraph",
            text: "If you want to keep the original .doc file untouched, use File › Save As instead, and choose Word Document (*.docx) as the file type. You end up with two files: the old one and a new converted copy."
          },
          {
            type: "tip",
            text: "Before converting a file other people use, ask whether anyone still relies on very old software. Nearly every current device opens .docx, but converting a shared form without warning can surprise the person who maintains it."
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
              { id: "a", text: "You write the same kind of letter every week", match: "Start from a template (.dotx)" },
              { id: "b", text: "You open an old .doc file and see Compatibility Mode", match: "Convert it to the current format" },
              { id: "c", text: "You open the same file every morning", match: "Pin it to the top of the Recent list" },
              { id: "d", text: "You need a one-time document with no set layout", match: "Start a blank document" },
            ],
            explanation: "A template gives you a fresh copy each time and leaves the original untouched. Pinning keeps a file at the top of Recent so you don't have to look for it.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What feature lets you quickly reopen a file you worked on recently?",
            options: [
              "The New tab",
              "The Recent list",
              "The Template gallery",
              "The Browse button"
            ],
            correctIndex: 1,
            explanation: "The Recent list on the Word start screen and under File > Open shows the documents you worked on most recently. For a file you return to constantly, pin it so it stays at the top instead of scrolling off as other documents push it down.",
            optionRationales: [
              "The New tab is where you start something that does not exist yet, from a blank page or a template.",
              "Correct. The Recent list holds recently opened documents, and pinning keeps the important ones permanently at the top.",
              "The template gallery offers starting points for new documents. It does not track files you have already worked on.",
              "Browse opens a file picker for navigating the folder structure. It works, but it is the slow path when the file is one you opened yesterday."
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
          "Create a new document from a template that fits your office: a business letter, a memo or a meeting agenda. Replace at least three placeholders with details for Lakeside Medical Associates, then save it as \"Lakeside Template Practice\" in your Documents folder or OneDrive.",
          "Close the document. Open it again from the Recent list, then pin it so it stays at the top.",
          "Download the practice file and open it from your Downloads folder with File › Open › Browse. Confirm that Compatibility Mode appears in the title bar.",
          "Read the file. In one sentence, note anything in it that looks out of date.",
          "Keep the original by using Save As to save a converted copy named \"Lakeside Equipment Sign-Out (Updated)\" as a Word Document (.docx). Check that Compatibility Mode is gone from the new file.",
          "Unpin your template practice file when you are finished."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Equipment Sign-Out.doc",
        url: "/practice/word/creating-and-opening-documents/Lakeside%20Equipment%20Sign-Out.doc"
      }
    ]
  },
  {
    slug: "saving-and-sharing-documents",
    title: "Saving and Sharing Documents",
    description: "Learn how to save documents, use AutoRecover, change file types, export to PDF, and share documents with others.",
    objectives: [
      "Distinguish Save from Save As and predict which one overwrites your original",
      "Choose a file format that matches how the document will be used",
      "Set AutoRecover to an interval that matches how much work you can afford to lose",
      "Share a document by link and choose an appropriate permission level"
    ],
    videoUrl: "https://www.youtube.com/embed/PTtqa5a3hCg",
    duration: "8 min",
    sections: [
      {
        heading: "Saving is a decision, not a reflex",
        blocks: [
          {
            type: "scenario",
            role: "You handle outgoing correspondence at Lakeside Medical Associates.",
            text: "Your supervisor asks you to adapt last month's insurance appeal letter for a new patient. You open it, replace the names and dates, and press Ctrl+S. You have just destroyed the original letter — the one the practice may need if the first appeal is questioned. The keystroke was automatic. The decision behind it was never made.",
            task: "Build the habit of asking one question before saving: am I updating this file, or creating a new one from it?"
          },
          {
            type: "paragraph",
            text: "Save writes your changes back into the file you opened, replacing what was there. Save As creates a new file and leaves the original as it was. Whenever you open an existing document as the starting point for a new one, Save As is the first thing you do — before you type a single change, not after. Doing it first means a reflexive Ctrl+S later lands on the new file instead of the old one."
          },
          {
            type: "callout",
            variant: "version",
            text: "Files stored in OneDrive or SharePoint work differently. In Microsoft 365, AutoSave is on by default for those files and writes every change to the original as you type, so there is no unsaved version to fall back on. For those files the File menu shows Save a Copy instead of Save As. The rule is the same, only earlier: use File > Save a Copy before you change anything, then open and edit the copy."
          },
          {
            type: "paragraph",
            text: "Format is the second decision. A .docx is the working format: editable, and what you keep for yourself. A PDF is the delivery format: it locks layout and fonts so the document looks the same on the recipient's machine, and it signals that the content is final. Send the PDF, keep the .docx. If you send the .docx, you have handed over an editable copy of your practice's letterhead."
          },
          {
            type: "table",
            caption: "Format by purpose",
            columns: [
              "Format",
              "Use it when",
              "Watch out for"
            ],
            rows: [
              [
                ".docx",
                "The document is still being written or someone must edit it",
                "Recipients can change it, including your letterhead"
              ],
              [
                ".pdf",
                "Sending a final document outside the practice",
                "Editing means going back to the .docx and re-exporting"
              ],
              [
                ".dotx",
                "You will produce this same kind of document repeatedly",
                "Opening it creates a copy — edit the template itself through File > Open"
              ],
              [
                ".txt",
                "You need raw text with no formatting at all",
                "Every font, image, and table is discarded"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "Sharing a document by link is faster than emailing an attachment, but a link carries permissions. 'Anyone with the link' means exactly that — forwarded, it works for whoever receives it. For anything sensitive, restrict the link to specific people, and choose Can view rather than Can edit unless the recipient genuinely needs to make changes."
          }
        ]
      },
      {
        heading: "Save and Save As are different commands",
        blocks: [
          {
            type: "list",
            items: [
              "**Save (Ctrl+S)** writes your changes over the file that is open. The first time you save a new document, Word asks for a name and location; after that, Save simply updates that file.",
              "**Save As (F12)** creates a new file with whatever name, location or file type you give it. The original stays exactly as it was when you last saved it."
            ]
          },
          {
            type: "paragraph",
            text: "The rule of thumb: when you open an existing document to make a new version of it, use Save As before you change anything. Then every later Ctrl+S updates the new file, and the original stays safe."
          },
          {
            type: "callout",
            variant: "version",
            text: "When a file is stored in OneDrive with AutoSave on, the Backstage menu shows Save a Copy in place of Save As. It does the same job: it makes a new file and leaves the original alone."
          }
        ]
      },
      {
        heading: "Save to a specific folder",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Press F12, or go to File › Save As › Browse.",
              "In the Save As window, choose a folder on the left, or create one with New folder.",
              "Type a file name. Names that say what and when, such as \"Estimate Letter - Ramos - 2026-11\", are easier to find later than \"Letter2\".",
              "Check the Save as type box, then click Save."
            ]
          }
        ]
      },
      {
        heading: "Set up AutoRecover",
        blocks: [
          {
            type: "paragraph",
            text: "AutoRecover saves a backup copy in the background while you work on files that are not in OneDrive. If Word crashes or the power goes out, the next time you open Word a Document Recovery pane offers the recovered versions."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Go to File › Options › Save.",
              "Make sure Save AutoRecover information every is checked, and set the number of minutes. The default is 10. A smaller number means less lost work.",
              "Leave Keep the last AutoRecovered version if I close without saving checked.",
              "Click OK."
            ]
          },
          {
            type: "paragraph",
            text: "AutoRecover is a backup, not a replacement for saving. Its files are deleted once you save and close normally."
          },
          {
            type: "tip",
            text: "To find a document you closed without saving, go to File › Info › Manage Document › Recover Unsaved Documents."
          }
        ]
      },
      {
        heading: "Choose where Word saves by default",
        blocks: [
          {
            type: "paragraph",
            text: "In File › Options › Save, the Default local file location box sets the folder Word suggests for new files. Check Save to Computer by default if you would rather Word suggest This PC than OneDrive. Your workplace may have its own rule, so follow it."
          }
        ]
      },
      {
        heading: "Pick the right file type",
        blocks: [
          {
            type: "paragraph",
            text: "Save As lets you change the format. The format should match what the reader needs to do with the file."
          },
          {
            type: "table",
            columns: [
              "Format",
              "Extension",
              "Choose it when"
            ],
            rows: [
              [
                "Word Document",
                ".docx",
                "You or others will keep editing the file. This is the default."
              ],
              [
                "PDF",
                ".pdf",
                "The document is final and should look the same on every device, such as a signed estimate or a policy."
              ],
              [
                "Word Template",
                ".dotx",
                "You want a reusable starting point. Each time someone opens it, Word creates a new untitled copy."
              ],
              [
                "Plain Text",
                ".txt",
                "You need words only, with no formatting, for pasting into another system"
              ],
              [
                "Rich Text Format",
                ".rtf",
                "Someone uses a program that cannot open .docx files"
              ],
              [
                "Word 97-2003 Document",
                ".doc",
                "A recipient has very old Word. Rare today."
              ]
            ]
          }
        ]
      },
      {
        heading: "Export a PDF",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to File › Export › Create PDF/XPS Document › Create PDF/XPS.",
              "Choose a folder and file name.",
              "Under Optimize for, choose Standard for printing or Minimum size for email.",
              "Click Options to export only certain pages, if you need to.",
              "Click Publish. Your Word file stays as it is; the PDF is a separate copy."
            ]
          }
        ]
      },
      {
        heading: "Share a document with a link",
        blocks: [
          {
            type: "paragraph",
            text: "Sharing lets other people open the same copy of a document instead of separate attachments. The file must be saved in OneDrive or SharePoint first; Word offers to move it there if it is not."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Click Share at the top-right of the window.",
              "Enter the names or email addresses of the people to share with, and add a short message.",
              "Open the permission setting and choose Can edit or Can view. Choose Can view whenever the person only needs to read.",
              "Click Send. Or choose Copy link to paste the link into a chat or email yourself."
            ]
          },
          {
            type: "paragraph",
            text: "Link settings decide who the link works for: anyone who has it, people in your organization, or only the people you name. For anything sensitive, choose specific people."
          }
        ]
      },
      {
        heading: "Reusing a letter without destroying it",
        blocks: [
          {
            type: "worked-example",
            title: "Adapting an existing letter safely",
            task: "Turn last month's insurance appeal letter into this month's, keeping the original intact and sending the new one in a format the insurer cannot alter.",
            steps: [
              {
                move: "Open the original, then immediately File > Save As with a new name (File > Save a Copy if the letter is in OneDrive with AutoSave on).",
                why: "Before editing, not after. Once the new file is the active document, every later Ctrl+S — including the automatic one you press without thinking — writes to the copy. Editing first and renaming afterwards leaves a window where one reflex, or AutoSave, overwrites the original."
              },
              {
                move: "Name it so a stranger could identify it: 'Appeal Letter - Ramirez - 2026-09.docx'.",
                why: "Include the subject, the identifier, and the date in year-month order. Year-first dates sort chronologically in any file list, which 09-2026 does not. 'Letter2 final FINAL.docx' is the file nobody can find in March."
              },
              {
                move: "Edit the content, then check for anything left from the source document.",
                why: "Reused letters are where the wrong patient name reaches an insurer. Read the whole letter, not just the parts you changed — Ctrl+F for last month's surname is a fast way to catch a reference you missed in a paragraph you did not touch."
              },
              {
                move: "File > Export > Create PDF/XPS to produce the version you send.",
                why: "The PDF locks layout and fonts so the insurer sees exactly what you laid out, and it cannot be edited casually. You keep the .docx for your own records and for the next appeal."
              }
            ],
            result: "Two files: the original letter untouched, and a new correctly named .docx plus the PDF you actually send.",
            takeaway: "Save As before you edit, name for retrieval, and send the format that matches the purpose. The habit costs ten seconds and prevents the errors that are hardest to walk back."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Pick the right file type",
            prompt: "Match each situation to the file type you would save as.",
            items: [
              { id: "a", text: "You or others will keep editing the file", match: ".docx" },
              { id: "b", text: "The document is final and must look the same everywhere", match: ".pdf" },
              { id: "c", text: "You want a reusable starting point", match: ".dotx" },
              { id: "d", text: "You need words only, with no formatting", match: ".txt" },
              { id: "e", text: "A recipient's program cannot open .docx", match: ".rtf" },
            ],
            explanation: ".docx is for files still being written. Send a .pdf when it is final, so nobody can change it and it looks the same on every screen.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which file format should you use when sending a final document that others should not edit?",
            options: [
              "Word 97-2003 (.doc)",
              "Plain Text (.txt)",
              "PDF (.pdf)",
              "Rich Text Format (.rtf)"
            ],
            correctIndex: 2,
            explanation: "PDF preserves layout and fonts exactly as you designed them and is not casually editable, which is why it is the standard for final documents sent outside an organization. Keep the .docx for yourself so you can revise and re-export later.",
            optionRationales: [
              "The legacy .doc format is editable and drops features Word has added since 2003. It solves a compatibility problem, not an editing-control one.",
              "Plain text discards all formatting — fonts, spacing, images, letterhead. The recipient would receive unformatted characters.",
              "Correct. PDF locks the layout so it renders identically everywhere, and signals the document is final rather than a working draft.",
              "RTF preserves basic formatting but remains fully editable, so it does not address the concern about others changing the document."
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
          "Download and open the practice file. Before you change anything, use Save As to save your own copy named \"Warranty Reminder - Your Last Name\" in a new folder called Saving Practice.",
          "In your copy, change the name and date in the letter to a made-up patient and today's date. Save with Ctrl+S, then confirm the original practice file still has the old name.",
          "Set AutoRecover to save every 5 minutes.",
          "Export your letter as a PDF, optimized for minimum size.",
          "Save the letter again as Plain Text. Open the .txt file and write down two kinds of formatting that disappeared.",
          "Save one more copy as a Word Template named \"Lakeside Reminder Template\". Close everything, then open the template from File Explorer and note what Word names the new document.",
          "If you have OneDrive, share your PDF with a classmate or with yourself at another email address so they can view it but not edit it."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Annual Visit Reminder.docx",
        url: "/practice/word/saving-and-sharing-documents/Lakeside%20Annual%20Visit%20Reminder.docx"
      }
    ]
  }
];
