import { Lesson } from "@/types/lesson";

export const wordModule8Lessons: Lesson[] = [
  {
    slug: "using-word-online",
    title: "Using Word for the Web",
    description: "Learn how to open and use Word for the web (formerly Word Online) in a browser, edit documents in the cloud, and understand how it differs from the Word desktop app.",
    objectives: [
      "Open Word for the web and create or edit a document in a browser",
      "Explain which features the browser version lacks and why that matters",
      "Move a document between Word for the web and the desktop app",
      "Decide which version to use for a given task"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/Svrpev3NSYQ",
    sections: [
      {
        heading: "The browser version is a different tool, not a smaller one",
        blocks: [
          {
            type: "scenario",
            role: "You are covering reception at Lakeside Medical Associates.",
            text: "You need to fix a typo in a handout while working at a shared workstation that does not have Office installed. Word for the web opens the file in a browser and the fix takes forty seconds. Later you try to run a mail merge in the same browser tab and find the command does not exist.",
            task: "Know what the browser version does well and where you need the desktop app."
          },
          {
            type: "paragraph",
            text: "Word for the web runs in any modern browser with no installation, which makes it genuinely useful on a shared or borrowed machine. It handles typing, basic formatting, comments, and real-time co-authoring well, and it saves continuously to OneDrive."
          },
          {
            type: "table",
            caption: "Where each version fits",
            columns: [
              "Task",
              "Word for the web",
              "Desktop"
            ],
            rows: [
              [
                "Quick edit on a borrowed machine",
                "Yes",
                "Requires installation"
              ],
              [
                "Real-time co-authoring",
                "Yes",
                "Yes, for files in OneDrive or SharePoint"
              ],
              [
                "Mail merge",
                "No",
                "Yes"
              ],
              [
                "Advanced layout: sections, columns, precise object placement",
                "Limited",
                "Yes"
              ],
              [
                "Macros and add-ins",
                "No",
                "Yes"
              ],
              [
                "Working offline",
                "No",
                "Yes"
              ]
            ]
          },
          {
            type: "tip",
            text: "Open in Desktop App hands the file from the browser to the installed Word application with your edits intact. Start in the browser for speed, and switch when you hit a feature the browser does not have."
          }
        ]
      },
      {
        heading: "What Word for the web is",
        blocks: [
          {
            type: "paragraph",
            text: "Word for the web is a version of Word that runs in a web browser. Nothing is installed, so it works on a shared computer, a library computer or a Chromebook. It is free with a Microsoft account, and it saves every document to OneDrive automatically."
          },
          {
            type: "paragraph",
            text: "It has the everyday tools: fonts, styles, lists, tables, pictures, comments, track changes and sharing. Some features need the desktop app, such as macros, the full mail merge and some advanced layout and reference tools."
          }
        ]
      },
      {
        heading: "Open Word for the web",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "In a browser, go to office.com and sign in with your Microsoft account or your work or school account. It takes you to the Microsoft 365 home page.",
              "Choose Word from the list of apps.",
              "Start a blank document, pick a template, or open a recent file. You can also open any Word file stored in OneDrive by clicking it at onedrive.com."
            ]
          }
        ]
      },
      {
        heading: "Create, name and save a document",
        blocks: [
          {
            type: "paragraph",
            text: "Click Blank document. Word for the web gives it a name such as Document 1 and saves it to OneDrive straight away. There is no Save button because every change is saved as you work; the word Saved appears next to the file name."
          },
          {
            type: "paragraph",
            text: "To rename the document, click its name at the top of the window, type a new name and press Enter. The same box shows which folder the file is in."
          }
        ]
      },
      {
        heading: "Editing, Reviewing and Viewing modes",
        blocks: [
          {
            type: "paragraph",
            text: "A mode menu near the top-right of the window controls what you can do:"
          },
          {
            type: "table",
            columns: [
              "Mode",
              "What happens"
            ],
            rows: [
              [
                "Editing",
                "You can change anything"
              ],
              [
                "Reviewing",
                "Your edits are recorded as tracked changes"
              ],
              [
                "Viewing",
                "Read only, so you cannot change the document by accident"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "When someone shares a file with you as view only, you can only use Viewing."
          }
        ]
      },
      {
        heading: "Move between the browser and the desktop app",
        blocks: [
          {
            type: "paragraph",
            text: "When you need a feature that only the desktop app has, open the same file there. Choose Open in Desktop App from the mode menu or the ribbon. Word opens the file from OneDrive, so changes made in either place end up in the same file."
          }
        ]
      },
      {
        heading: "Choose the right version for the job",
        blocks: [
          {
            type: "table",
            columns: [
              "Task",
              "Better choice"
            ],
            rows: [
              [
                "Quick fix on a computer without Office",
                "Word for the web"
              ],
              [
                "Editing a document with coworkers at the same time",
                "Either one; the web version needs nothing installed"
              ],
              [
                "Mail merge, macros, or complex page layout",
                "Desktop app"
              ],
              [
                "Working with no internet connection",
                "Desktop app"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "The ribbon in Word for the web can be shown as a simplified single row or a classic full ribbon. Use the arrow at the right end of the ribbon to switch."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Browser or desktop?",
            prompt: "Sort each task by the better version of Word for it.",
            buckets: [
              { id: "web", label: "Word for the web" },
              { id: "desk", label: "Desktop app" },
            ],
            items: [
              { id: "a", text: "A quick fix on a library computer without Office", bucket: "web" },
              { id: "b", text: "Running a mail merge", bucket: "desk" },
              { id: "c", text: "Working with no internet connection", bucket: "desk" },
              { id: "d", text: "Using macros or add-ins", bucket: "desk" },
              { id: "e", text: "Viewing a shared file from a phone", bucket: "web" },
            ],
            explanation: "Both versions handle real-time co-authoring. Use the desktop app for mail merge, macros, complex layouts and offline work.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is one key advantage of Word for the web over the desktop app?",
            options: [
              "It supports macros and advanced automation features",
              "It can be accessed from any device with a browser without installing software",
              "It stores files locally on your hard drive instead of the cloud",
              "It offers more advanced layout tools than the desktop version"
            ],
            correctIndex: 1,
            explanation: "Word for the web runs entirely in a browser, so it works on any machine with internet access and no installed copy of Office. That accessibility is its central advantage; the trade-off is a smaller feature set.",
            optionRationales: [
              "Macros and add-ins are desktop-only. The browser version does not run them.",
              "Correct. It runs in any modern browser with no installation, which is what makes it useful on a shared machine.",
              "The opposite is true: Word for the web works from files stored in OneDrive, not on a local drive.",
              "The desktop app has the more advanced layout tools. The browser version is deliberately simpler."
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
          "In a web browser, go to office.com, sign in, and open Word.",
          "Create a blank document and rename it \"Lakeside Lobby Sign\".",
          "Type a heading and two lines of text for a sign that tells patients where to wait. Apply the Heading 1 style to the heading and center everything.",
          "Switch to Reviewing mode, change one word, and see how the change is shown. Switch to Viewing mode and try to type.",
          "Go back to Editing mode. Open onedrive.com in a new tab and find where the document was saved.",
          "If the desktop app is installed, open the document in it with Open in Desktop App, add one line, and close it. Return to the browser and confirm the new line is there.",
          "Write down one task from your own work that you would do in Word for the web and one you would save for the desktop app, with a reason for each."
        ]
      }
    ]
  },
  {
    slug: "co-authoring-in-word",
    title: "Co-Authoring in Word",
    description: "Learn how to share a Word document and collaborate with others in real time using Microsoft 365 co-authoring features.",
    objectives: [
      "Share a document for co-authoring and choose appropriate permissions",
      "Explain what co-authoring requires in order to work",
      "Work alongside others without overwriting their edits",
      "Manage and revoke sharing permissions"
    ],
    duration: "9 min",
    videoUrl: "https://www.youtube.com/embed/Bp2zsZW4Y14",
    sections: [
      {
        heading: "Two people, one document, no emailed versions",
        blocks: [
          {
            type: "scenario",
            role: "You are revising the intake form with a nurse manager at Lakeside Medical Associates.",
            text: "Emailing versions back and forth produces 'Intake Form v3 FINAL (JM edits) revised.docx' and a genuine question about which copy is current. Two of the three changes made on Tuesday are in a file nobody opens again.",
            task: "Work in one shared document so there is only ever one current version."
          },
          {
            type: "paragraph",
            text: "Co-authoring lets several people edit the same document simultaneously. Each person's cursor is visible with their name, edits appear within seconds, and there is exactly one file — so the question of which version is current stops existing."
          },
          {
            type: "paragraph",
            text: "It has one hard requirement: the file must be stored in OneDrive or SharePoint. Co-authoring works by syncing changes through the cloud, so a document on a local drive or a USB stick cannot support it. This is the same requirement AutoSave has, for the same reason."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Sharing permissions outlive the task. A link shared for one afternoon's revision keeps working next year unless you revoke it. Review sharing periodically through Share > Manage Access, set an expiry date on links to anything sensitive, and grant Can view rather than Can edit unless the person genuinely needs to make changes."
          },
          {
            type: "tip",
            text: "AutoSave must be on for co-authoring to feel real-time. If it is off, or greyed out, the file is not in OneDrive or SharePoint — which is also the first thing to check when a colleague reports they cannot see your edits."
          }
        ]
      },
      {
        heading: "What co-authoring is",
        blocks: [
          {
            type: "paragraph",
            text: "Co-authoring means two or more people edit the same document at the same time. Each person sees the others' changes within seconds, and there is only one copy, so nobody ends up with an outdated version."
          },
          {
            type: "paragraph",
            text: "Co-authoring needs:"
          },
          {
            type: "list",
            ordered: true,
            items: [
              "The document saved in OneDrive or SharePoint.",
              "A current file format such as .docx.",
              "Everyone using Word for Microsoft 365, a recent desktop version, Word for the web, or the Word mobile app.",
              "AutoSave on in the desktop app."
            ]
          }
        ]
      },
      {
        heading: "Share the document",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Save the document to OneDrive or SharePoint.",
              "Click Share at the top-right.",
              "Enter the coworkers' names or email addresses.",
              "Set the permission to Can edit for people who will write with you, or Can view for people who only need to read.",
              "Add a message and click Send."
            ]
          },
          {
            type: "paragraph",
            text: "People you share with get an email with a link. When they open it, they are in the same file as you."
          }
        ]
      },
      {
        heading: "See who is working and where",
        blocks: [
          {
            type: "list",
            items: [
              "Profile pictures or initials of everyone in the document appear near the top-right of the window. Click a person to see where they are working and go to that spot.",
              "A small colored flag with the person's name marks the paragraph they are editing. Their changes appear as they type."
            ]
          },
          {
            type: "paragraph",
            text: "Two people can work in the same paragraph, but editing the same sentence at the same moment is confusing. Divide the work by section, or talk first."
          }
        ]
      },
      {
        heading: "Talk inside the document",
        blocks: [
          {
            type: "paragraph",
            text: "Use comments to ask questions and @mentions to get someone's attention. Type @ and a coworker's name in a comment, and they get an email that takes them straight to it. Reply in the comment thread rather than by email so the conversation stays with the document."
          }
        ]
      },
      {
        heading: "AutoSave and version history",
        blocks: [
          {
            type: "paragraph",
            text: "With AutoSave on, every change is saved within seconds. If someone deletes something by mistake, open Version History (click the file name at the top, or go to File › Info) and open or restore an earlier version."
          }
        ]
      },
      {
        heading: "Manage who has access",
        blocks: [
          {
            type: "paragraph",
            text: "To see who can open the file and change it:"
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Click Share, then open the menu with the three dots and choose Manage access.",
              "Change a person's permission between Can edit and Can view, or stop sharing with them.",
              "To turn off a sharing link, remove the link from the list."
            ]
          },
          {
            type: "paragraph",
            text: "Review access when a project ends or someone leaves the team."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Edit a document together",
            prompt: "Put the steps in order to edit a document with a coworker.",
            items: [
              { id: "a", text: "Save the document to OneDrive or SharePoint" },
              { id: "b", text: "Click Share and choose who can edit" },
              { id: "c", text: "Your coworker opens the link" },
              { id: "d", text: "You both edit and see each other's cursors" },
              { id: "e", text: "Check version history if anything needs restoring" },
            ],
            explanation: "Co-authoring only works for files saved in the cloud, so save to OneDrive or SharePoint before you share.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Where does a Word document need to be saved to enable co-authoring?",
            options: [
              "On a USB flash drive shared between users",
              "In a local folder on your desktop",
              "On OneDrive or SharePoint",
              "Emailed as an attachment to all collaborators"
            ],
            correctIndex: 2,
            explanation: "Co-authoring syncs each person's changes through the cloud, so the file must live in OneDrive or SharePoint. A local file has no sync channel, which is also why AutoSave is unavailable for it.",
            optionRationales: [
              "A USB drive offers no synchronization. Two people editing copies from it would simply create two divergent files.",
              "A local folder is not synced, so there is no mechanism for anyone else's changes to reach you.",
              "Correct. OneDrive or SharePoint provides the sync that co-authoring depends on.",
              "Emailing attachments creates separate copies for each recipient — exactly the version-conflict problem co-authoring solves."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Work with a partner for this challenge. If you have no partner, use a second account or a second device signed in as yourself."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Create a document named \"Lakeside Holiday Schedule Draft\" with two headings: \"Week of December 21\" and \"Week of December 28\". Save it to OneDrive.",
          "Share it with your partner with permission to edit.",
          "Each of you writes a few lines under a different heading at the same time. Watch for your partner's flag.",
          "Click your partner's picture at the top of the window to jump to where they are working.",
          "Add a comment that @mentions your partner with a question. Have your partner reply in the thread.",
          "Have your partner delete a line. Use Version History to find the earlier version and restore the deleted line.",
          "Change your partner's permission to Can view in Manage access. Have them confirm they can no longer type."
        ]
      }
    ]
  },
  {
    slug: "smart-lookup-and-researcher",
    title: "Researching & Citing Sources",
    description: "Find and judge sources for a document, then record them with Word's References tools: citation style, Insert Citation, Source Manager, and a bibliography. Use the Thesaurus to choose words carefully.",
    objectives: [
      "Judge whether a source is reliable enough to use before you cite it",
      "Set a citation style and insert citations with References > Insert Citation",
      "Reuse sources from earlier documents with Manage Sources (Source Manager)",
      "Insert a bibliography and update it after you add sources",
      "Replace a word with a synonym using the Thesaurus"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/ygVqgnxO4RA",
    sections: [
      {
        heading: "Finding sources is your job; formatting them is Word's",
        blocks: [
          {
            type: "scenario",
            role: "You are drafting a patient education handout at Lakeside Medical Associates.",
            text: "The handout says that a reading of 130/80 or higher is considered high blood pressure for most adults, and that home readings can be more reliable than a single office reading. Your supervisor asks where each claim came from. A browser search returns dozens of pages, and they range from a medical journal to a blog selling supplements.",
            task: "Choose sources you can defend, then cite them so every claim in the handout can be traced."
          },
          {
            type: "paragraph",
            text: "Research and citation are two separate jobs. Finding a source and deciding whether to trust it happens in your web browser and in your own judgment. Recording the source and formatting the citation happens in Word, on the References tab, where Word builds each in-text citation and the bibliography in the style you choose."
          },
          {
            type: "callout",
            variant: "version",
            text: "Older guides show two research panes inside Word: Smart Lookup (right-click a word > Search) and Researcher (References > Researcher). Microsoft retired both. Smart Lookup was retired starting January 1, 2025, and Researcher was removed from Word for Windows and Mac between late December 2024 and January 2025. If an older computer still shows them, do not rely on them. Search for sources in a web browser instead, and cite them with the References tab as this lesson shows."
          },
          {
            type: "key-terms",
            terms: [
              {
                term: "Citation",
                definition: "A short reference in the text, such as (Alvarez, 2024), that points the reader to a full entry in the bibliography."
              },
              {
                term: "Bibliography",
                definition: "The list of every source cited, at the end of the document. APA calls it References; MLA calls it Works Cited."
              },
              {
                term: "Citation style",
                definition: "A set of formatting rules (APA, MLA, Chicago and others). Use the style your instructor or employer asks for."
              },
              {
                term: "Source Manager",
                definition: "The Manage Sources dialog. Its Master List holds sources from your earlier documents; its Current List holds the sources in this document."
              }
            ]
          }
        ]
      },
      {
        heading: "Judging a source before you use it",
        blocks: [
          {
            type: "paragraph",
            text: "A citation makes a claim traceable; it does not make it correct. Before a source goes into a document, ask four questions about it. A source that fails any of them needs a second look, and for health information that patients will rely on, the bar is high."
          },
          {
            type: "table",
            caption: "Four questions for any source",
            columns: [
              "Question",
              "Look for",
              "Warning signs"
            ],
            rows: [
              [
                "Who published it?",
                "A named author or organization with relevant expertise: a medical school, a government health agency, a peer-reviewed journal",
                "No author or organization, or a seller of the product being discussed"
              ],
              [
                "When?",
                "A publication or review date recent enough for the topic",
                "No date, or guidance old enough to have been replaced"
              ],
              [
                "What is the evidence?",
                "References to studies or data, and claims that match other reliable sources",
                "Promises of a cure, \"one simple trick,\" or claims nobody else makes"
              ],
              [
                "Why does it exist?",
                "To inform or educate",
                "To sell, persuade, or collect your information"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Choosing between three search results",
            task: "Find a source for the sentence about home blood pressure readings in the handout.",
            steps: [
              {
                move: "Open each result and find the publisher and the date before you read the content.",
                why: "Who wrote something and when tells you how much weight it can carry. Reading first and checking later makes it easy to talk yourself into a source because it says what you hoped."
              },
              {
                move: "Keep the journal article: a named author, a 2024 review in a health journal, with references to studies.",
                why: "It passes all four questions. A review article summarizes many studies, which is exactly the kind of support a general claim needs."
              },
              {
                move: "Skip the blog post promising to cure high blood pressure in seven days.",
                why: "It fails on evidence and purpose: it sells a product and makes a claim no clinical source supports. Citing it would make the whole handout look careless."
              },
              {
                move: "Write down what Word will need: author, title, year, and the website or journal name.",
                why: "These are the fields of Word's Create Source dialog. Capturing them while the page is open saves a second search later."
              }
            ],
            result: "One defensible source per claim, with the details Word needs already in hand.",
            takeaway: "Check who and when before what. Then have clinical staff review any claim about care before the handout goes to patients."
          },
          {
            type: "callout",
            variant: "info",
            text: "If your school or employer's Microsoft 365 account includes Copilot, a Copilot button appears in the corner of your Word document. Copilot in Word can summarize a long document you have open or answer questions about it, which can speed up reading a source. It works within Word and your Microsoft 365 content, so it does not replace searching for sources, and its answers still need checking: confirm every fact in the original source and cite that source. If you do not see Copilot, your account does not include it or your organization has not turned it on. Never paste patient information into an AI tool your employer has not approved for it."
          }
        ]
      },
      {
        heading: "Choosing a citation style",
        blocks: [
          {
            type: "paragraph",
            text: "Choose the style before you insert citations so they all come out in the same format. On the References tab, in the Citations & Bibliography group, select the arrow next to Style and pick the style you need, such as APA or MLA."
          }
        ]
      },
      {
        heading: "Inserting a citation",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click at the end of the sentence or phrase you want to cite.",
              "On the References tab, select Insert Citation > Add New Source.",
              "In the Create Source dialog, choose the Type of Source (for example, Web site or Journal Article) and fill in the author, title, year and the other fields. Select Show All Bibliography Fields if you need more.",
              "Select OK. Word inserts the citation at the cursor and saves the source in the document."
            ]
          },
          {
            type: "paragraph",
            text: "To cite a source that is already in the document, click where the citation goes, select Insert Citation, and choose the source from the list at the top of the menu. If you do not have a source's details yet, choose Add New Placeholder and fill it in later."
          }
        ]
      },
      {
        heading: "Managing sources",
        blocks: [
          {
            type: "paragraph",
            text: "Select References > Manage Sources to open Source Manager. The Master List holds sources you created in earlier documents, and the Current List holds the sources in this document. Select a source in the Master List and choose Copy to bring it into this document; it then appears under Insert Citation. Use Edit to correct a source's details and Delete to remove one you no longer need."
          },
          {
            type: "tip",
            text: "The Master List remembers every source you have created, including weak ones. Reuse a source only after asking the same four questions you would ask about a new one."
          }
        ]
      },
      {
        heading: "Adding the bibliography",
        blocks: [
          {
            type: "paragraph",
            text: "Click where the list of sources belongs, usually on its own page at the end. Select References > Bibliography and choose a built-in format, such as References for APA or Works Cited for MLA. Word lists every source in the document in the current style."
          },
          {
            type: "paragraph",
            text: "The bibliography does not change by itself. After you cite a new source, click anywhere in the bibliography and select Update Citations and Bibliography."
          }
        ]
      },
      {
        heading: "Using the Thesaurus",
        blocks: [
          {
            type: "paragraph",
            text: "To vary a word you have used too often, right-click it and choose Synonyms for a quick list, or click the word and select Review > Thesaurus to open the Thesaurus pane. Point to a result, select the arrow, and choose Insert to replace your word."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Two cautions. In health writing a synonym can change the meaning: \"chronic\" and \"long-lasting\" are close, but \"hypertension\" and \"stress\" are not, so check each replacement. And swapping a source's words for synonyms is not paraphrasing. Quote a source's exact words in quotation marks, or restate the idea fully in your own words, and cite it either way."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Trust this source?",
            prompt: "Sort each source using the four questions from the lesson.",
            buckets: [
              { id: "use", label: "Likely trustworthy" },
              { id: "check", label: "Warning signs" },
            ],
            items: [
              { id: "a", text: "A health agency page with a named author and a recent review date", bucket: "use" },
              { id: "b", text: "A site selling a supplement that promises a cure", bucket: "check" },
              { id: "c", text: "A page with no author and no date", bucket: "check" },
              { id: "d", text: "A study that cites its data and methods", bucket: "use" },
            ],
            explanation: "Ask who published it, when, what evidence it gives, and why it exists. Anything selling something or with no author needs checking.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Smart Lookup and Researcher are gone from Word. Where do you find sources for a document now?",
            options: [
              "References > Researcher, after signing in again",
              "In a web browser, judging each source before you use it",
              "Right-click a word > Search",
              "References > Bibliography, which searches the web for sources"
            ],
            correctIndex: 1,
            explanation: "Microsoft retired Smart Lookup and Researcher in January 2025. You search in a browser and decide which sources are reliable; Word's References tab then records and formats the citations.",
            optionRationales: [
              "Researcher was removed from Word for Windows and Mac. Signing in again does not bring it back.",
              "Correct. Finding and judging sources happens in the browser and in your judgment; Word formats the citations.",
              "Right-click > Search was Smart Lookup, which was retired starting January 1, 2025.",
              "Bibliography lists the sources already in your document. It does not search for new ones."
            ]
          },
          {
            type: "knowledge-check",
            question: "You cite a new source after inserting the bibliography. What do you do so the new source appears in it?",
            options: [
              "Delete the bibliography and type the new entry by hand",
              "Nothing; the bibliography updates as you type",
              "Click in the bibliography and select Update Citations and Bibliography",
              "Change the citation style and change it back"
            ],
            correctIndex: 2,
            explanation: "A bibliography is built from the sources in the document when you insert it. After you add a source, update it so the list matches what you cite.",
            optionRationales: [
              "Typing entries by hand loses the automatic formatting and drifts out of step with your citations.",
              "The bibliography does not update itself. Until you update it, a new source is missing from the list.",
              "Correct. Update Citations and Bibliography rebuilds the list from every source in the document.",
              "Switching styles does not add anything to the list. Update Citations and Bibliography is the step that rebuilds it."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Use a short document you are writing for a class or for work, or the practice simulation's handout."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "In a web browser, find two sources for claims in your document. For each one, write one sentence answering the four questions: who published it, when, what evidence it gives, and why it exists.",
          "Set the citation style your instructor asks for (APA if none is given).",
          "Cite the first source with Insert Citation > Add New Source.",
          "Cite the second source the same way, then cite the first source again in a different sentence by choosing it from the Insert Citation list.",
          "Insert a bibliography at the end of the document.",
          "Use the Thesaurus to replace one overused word, and check that the meaning did not change.",
          "Submit the document and your source notes to your instructor or course folder."
        ]
      }
    ]
  },
  {
    slug: "dictation-and-voice",
    title: "Dictation & Voice Features",
    description: "Use Word's Dictation feature to type hands-free using your voice, and learn how to use voice commands to edit, format, and punctuate as you speak.",
    objectives: [
      "Start and stop dictation and dictate punctuation by voice",
      "Use voice commands for basic editing",
      "Change the dictation language",
      "Judge when dictation is appropriate given the setting and the content"
    ],
    duration: "7 min",
    videoUrl: "https://www.youtube.com/embed/jqTJDZsvEyo",
    sections: [
      {
        heading: "Dictation is fast, and it is spoken out loud",
        blocks: [
          {
            type: "scenario",
            role: "You are writing up notes at the front desk of Lakeside Medical Associates.",
            text: "Dictation would let you produce the summary in a third of the time. The front desk is also within earshot of the waiting room, and the summary contains a patient's name and reason for visit.",
            task: "Use dictation where it genuinely helps, and recognize where speaking aloud is the wrong choice."
          },
          {
            type: "paragraph",
            text: "Dictation (Home > Dictate) converts speech to text using cloud speech recognition, which means it requires an internet connection. Most people speak far faster than they type, so for long-form drafting it is a substantial gain — and for anyone for whom typing is painful or difficult, it is an accessibility tool rather than a convenience."
          },
          {
            type: "paragraph",
            text: "Punctuation is spoken: say 'period,' 'comma,' 'question mark,' 'new line,' 'new paragraph.' Speak at a natural pace in complete phrases — recognition accuracy is better on flowing speech than on isolated, over-enunciated words."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Two cautions in a clinical setting. First, dictation is audible: never dictate patient information anywhere it can be overheard, which rules out most reception areas. Second, speech recognition makes confident errors, and clinical terms and drug names are exactly where it errs most. Always read dictated text before saving or sending it."
          }
        ]
      },
      {
        heading: "What dictation does",
        blocks: [
          {
            type: "paragraph",
            text: "Dictation turns your speech into text as you talk. It is useful for getting a first draft down quickly, for long notes, and for anyone who finds typing slow or painful. It needs a microphone and an internet connection, because the speech is processed by Microsoft's online service. In the desktop app, dictation is part of a Microsoft 365 subscription; it is also in Word for the web."
          }
        ]
      },
      {
        heading: "Start and stop dictating",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click in the document where the text should go.",
              "Go to Home › Dictate (the microphone), or press Alt+` (the key above Tab).",
              "Wait for the microphone icon to show it is listening, then speak in a normal voice at a steady pace.",
              "To stop, click the microphone again or say \"exit dictation\". To pause, say \"pause dictation\"."
            ]
          }
        ]
      },
      {
        heading: "Speak punctuation and line breaks",
        blocks: [
          {
            type: "paragraph",
            text: "Dictation does not guess most punctuation, so say it:"
          },
          {
            type: "table",
            columns: [
              "Say",
              "To get"
            ],
            rows: [
              [
                "\"period\" or \"full stop\"",
                "."
              ],
              [
                "\"comma\"",
                ","
              ],
              [
                "\"question mark\"",
                "?"
              ],
              [
                "\"exclamation point\"",
                "!"
              ],
              [
                "\"colon\"",
                ":"
              ],
              [
                "\"new line\"",
                "A new line"
              ],
              [
                "\"new paragraph\"",
                "A new paragraph"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "The Enable auto punctuation setting lets Word add some punctuation on its own. Check the result either way."
          }
        ]
      },
      {
        heading: "Edit with your voice",
        blocks: [
          {
            type: "paragraph",
            text: "Some editing commands work while you dictate, such as \"undo\", \"delete\" to remove the last word or phrase you said, and \"select\" followed by a word or phrase. For anything more, it is usually faster to stop and fix it with the keyboard."
          }
        ]
      },
      {
        heading: "Settings and languages",
        blocks: [
          {
            type: "paragraph",
            text: "Click the gear on the dictation toolbar to choose:"
          },
          {
            type: "list",
            items: [
              "**Spoken language**, such as English (United States) or Spanish (Mexico). Choose the language before you start speaking it.",
              "**Microphone**, if your computer has more than one.",
              "**Enable auto punctuation**.",
              "**Filter sensitive phrases**, which masks offensive words."
            ]
          }
        ]
      },
      {
        heading: "Proofread by ear",
        blocks: [
          {
            type: "paragraph",
            text: "Dictation mishears homophones such as \"their\" and \"there\", names and numbers. Review › Read Aloud reads your text back to you, highlighting each word as it goes. Listening is a good way to catch errors your eyes skip over."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Dictation is spoken out loud. Do not dictate patients' names, health details or insurance numbers where others can hear you, such as at a front counter or in a shared office."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Speak your punctuation",
            prompt: "Match what you say to what Dictate types.",
            items: [
              { id: "a", text: "\"period\"", match: "." },
              { id: "b", text: "\"comma\"", match: "," },
              { id: "c", text: "\"question mark\"", match: "?" },
              { id: "d", text: "\"new line\"", match: "A new line" },
              { id: "e", text: "\"new paragraph\"", match: "A new paragraph" },
            ],
            explanation: "Dictate types what it hears. Proofread every dictated draft, because words that sound alike are easy to get wrong.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "How do you insert a period (full stop) when using Dictation in Word?",
            options: [
              "Press the period key on your keyboard",
              "Pause for two seconds and Word adds the period automatically",
              "Say the word 'period' while dictating",
              "Click the Punctuation button in the Dictation toolbar"
            ],
            correctIndex: 2,
            explanation: "Punctuation is dictated as spoken commands — say 'period,' 'comma,' 'question mark,' 'new paragraph.' Word converts the spoken command into the mark rather than typing the word.",
            optionRationales: [
              "This works, but it defeats the purpose of dictating hands-free and is not how the feature is designed to be used.",
              "Pausing is not a reliable way to punctuate. Speaking the mark is the dependable way to insert it.",
              "Correct. Saying 'period' inserts the punctuation mark rather than the word.",
              "Punctuation is spoken, not clicked: say the name of the mark where it belongs."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Use a microphone in a quiet spot where you can speak freely."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open a blank document and start dictation with the keyboard shortcut.",
          "Dictate a three-sentence note about your day at Lakeside Medical Associates, including one question. Speak all the punctuation.",
          "Say \"new paragraph\" and dictate a short list of three things to do tomorrow, saying \"new line\" between them.",
          "Say \"pause dictation\", then start again and dictate one more sentence.",
          "Stop dictation. Fix any words it got wrong by typing, and count how many you fixed.",
          "Turn on auto punctuation in the settings, dictate one more sentence without saying any punctuation, and compare.",
          "Use Read Aloud to listen to the whole note and fix anything that sounds wrong.",
          "In one or two sentences, name a task at work where dictation would be a bad idea and say why."
        ]
      }
    ]
  },
  {
    slug: "accessibility-features",
    title: "Accessibility Features",
    description: "Learn how to use Word's Accessibility Checker to identify and fix issues that make documents difficult to use for people with disabilities.",
    objectives: [
      "Run the Accessibility Checker and act on what it reports",
      "Write alt text that conveys the image's purpose",
      "Use heading styles to give a document a navigable structure",
      "Check color contrast and avoid color as the sole carrier of meaning"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/hgJB0pP1vbY",
    sections: [
      {
        heading: "Accessibility is a requirement, not a courtesy",
        blocks: [
          {
            type: "scenario",
            role: "You produce patient materials at Lakeside Medical Associates.",
            text: "A patient with low vision requests the new patient handbook in a format their screen reader can use. You send the .docx. Their software reports 'image' fourteen times with no descriptions, finds no headings to navigate by, and reads a table as one continuous run of words. The document is technically delivered and practically unusable.",
            task: "Build accessibility in as you write, rather than retrofitting it under time pressure."
          },
          {
            type: "paragraph",
            text: "For an organization providing healthcare services, this is also a legal matter. Section 504 of the Rehabilitation Act and the Americans with Disabilities Act require that people with disabilities have meaningful access to services and information. A document that cannot be read by assistive technology is a barrier to access."
          },
          {
            type: "paragraph",
            text: "Review > Check Accessibility scans the document and lists problems with explanations and one-click fixes. Running it before distribution takes under a minute and catches the great majority of issues."
          },
          {
            type: "table",
            caption: "The five checks that matter most",
            columns: [
              "Check",
              "What to do",
              "Why"
            ],
            rows: [
              [
                "Alt text on images",
                "Describe purpose, not appearance",
                "Screen readers announce alt text in place of the image"
              ],
              [
                "Real heading styles",
                "Use Heading 1-3, not bold body text",
                "Lets users jump between sections instead of reading linearly"
              ],
              [
                "Table header rows",
                "Mark the header row in Table Layout",
                "Lets a screen reader announce which column a cell belongs to"
              ],
              [
                "Meaningful link text",
                "'Download the intake form', not 'click here'",
                "Links are often read as a standalone list"
              ],
              [
                "Color contrast",
                "At least 4.5:1 for body text",
                "Low-contrast text is unreadable for many, especially in print"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Writing alt text that is actually useful",
            task: "Describe a bar chart showing appointment volume by month in a patient handbook.",
            steps: [
              {
                move: "Ask what the image is doing in the document.",
                why: "Alt text conveys purpose, not appearance. 'Bar chart with blue bars' describes pixels. The reader needs the information the chart carries, which is why the answer depends on why you put it there."
              },
              {
                move: "State the finding: 'Bar chart showing appointment volume rising from 320 in January to 480 in June.'",
                why: "A sighted reader takes the trend from the chart in a second. Alt text should deliver that same trend, not force the reader to reconstruct it from a description of the axes."
              },
              {
                move: "For a complex figure, put the full data in a table nearby and keep the alt text short.",
                why: "Alt text is announced as one unbroken run of speech, so it becomes unusable past a sentence or two. A real table beside the figure is navigable cell by cell — genuinely better than a long description."
              },
              {
                move: "Mark purely decorative images as decorative.",
                why: "A border flourish with alt text interrupts reading for no benefit. The Alt Text pane has a 'Mark as decorative' checkbox that tells screen readers to skip it — which is the accessible choice, not a shortcut."
              }
            ],
            result: "Images that convey the same information to every reader, without padding the document with noise.",
            takeaway: "Ask what the image tells a sighted reader, then write that. If it tells them nothing, mark it decorative."
          }
        ]
      },
      {
        heading: "Run the Accessibility Checker",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to Review › Check Accessibility. A pane opens listing what it found. (In some versions the pane is called Accessibility Assistant.)",
              "Problems are grouped as Errors, which make content very hard or impossible to use; Warnings, which make it harder; and Tips, which improve it.",
              "Click an issue to jump to it in the document. The pane explains why it matters and often offers a one-click fix in a menu beside it.",
              "Fix each issue and watch the list shrink."
            ]
          },
          {
            type: "paragraph",
            text: "Check Keep accessibility checker running while I work at the bottom of the pane. The status bar then shows the document's accessibility status all the time."
          }
        ]
      },
      {
        heading: "Describe pictures with alt text",
        blocks: [
          {
            type: "paragraph",
            text: "Alt text is read aloud by screen readers in place of a picture. Right-click a picture, chart or shape and choose View Alt Text."
          },
          {
            type: "list",
            items: [
              "Describe what the picture shows and why it is there, in one or two sentences.",
              "For a chart, state the finding, such as \"Requests rose from 320 in January to 480 in June,\" not \"a chart.\"",
              "Do not start with \"Picture of\"; the screen reader already says it is a picture.",
              "If the picture is decoration only, check Mark as decorative so screen readers skip it."
            ]
          }
        ]
      },
      {
        heading: "Give the document a real structure",
        blocks: [
          {
            type: "paragraph",
            text: "Screen reader users move through a document by its headings, the way sighted readers skim. Use the built-in heading styles, in order: Heading 1 for main sections, Heading 2 under them, and so on, without skipping a level. Text made big and bold by hand is not a heading to a screen reader."
          },
          {
            type: "paragraph",
            text: "Use real lists (the Bullets and Numbering buttons) instead of typed dashes or numbers, so screen readers announce \"list of five items.\""
          }
        ]
      },
      {
        heading: "Make tables readable",
        blocks: [
          {
            type: "list",
            items: [
              "Mark the first row as a header row: on the Table Design tab, check Header Row, and on the Layout tab, click Repeat Header Rows.",
              "Keep tables simple. Avoid merged cells, split cells and blank rows or columns used for spacing, which confuse the reading order.",
              "Never use a table just to lay out a page."
            ]
          }
        ]
      },
      {
        heading: "Write link text that makes sense on its own",
        blocks: [
          {
            type: "paragraph",
            text: "Screen reader users often pull up a list of every link on a page. \"Click here\" repeated five times tells them nothing. Link text should name the destination, such as \"Pay your invoice online\". To change it, right-click the link, choose Edit Link, and change Text to display."
          }
        ]
      },
      {
        heading: "Color, contrast and size",
        blocks: [
          {
            type: "list",
            items: [
              "Make sure text stands out from its background. The checker flags hard-to-read color combinations.",
              "Never use color as the only way to show meaning. \"Items in red are overdue\" fails for anyone who cannot see red; add a word or symbol too.",
              "Keep body text at 11 points or larger, and avoid long passages in all capital letters or italics.",
              "Give the document a title in File › Info › Properties, so screen readers announce it."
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
            title: "Fix it for every reader",
            prompt: "Match each accessibility check to what to do.",
            items: [
              { id: "a", text: "Images", match: "Add alt text that describes the purpose of the picture" },
              { id: "b", text: "Headings", match: "Use Heading 1-3 styles, not bold body text" },
              { id: "c", text: "Tables", match: "Mark the header row" },
              { id: "d", text: "Links", match: "Write text that says where the link goes" },
              { id: "e", text: "Text color", match: "Keep contrast at 4.5:1 or higher for body text" },
            ],
            explanation: "Run the Accessibility Checker before you share any document, then fix what it finds.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is the purpose of alt text on images in a Word document?",
            options: [
              "It appears as a caption below the image when printed",
              "It describes the image for screen readers so visually impaired users understand the content",
              "It compresses the image file size for faster sharing",
              "It locks the image so it cannot be moved or resized"
            ],
            correctIndex: 1,
            explanation: "Alt text is the description a screen reader announces in place of an image, so a blind or low-vision reader receives the information the image carries. It should convey the image's purpose rather than describe its appearance.",
            optionRationales: [
              "Captions are visible text added below an image with References > Insert Caption. Alt text is not printed and not visible on screen.",
              "Correct. Screen readers announce alt text in place of the image, so the information reaches readers who cannot see it.",
              "Compression is done with Picture Format > Compress Pictures. Alt text has no effect on file size.",
              "Position is controlled by layout and wrapping options. Alt text describes the image; it does not lock it."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, a patient guide with several accessibility problems."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Run the Accessibility Checker and write down how many errors and warnings it finds.",
          "Add alt text to the photo and the chart. The chart's alt text must state what the chart shows.",
          "Mark the decorative divider as decorative.",
          "Fix the headings: one heading skips a level, and one section title is bold text instead of a heading style.",
          "The office hours table has no header row and uses an empty row for spacing. Mark the header row, repeat it, and delete the empty row.",
          "Change the \"click here\" link text so it says where the link goes.",
          "Find the light gray text and change it to a color with strong contrast. Fix the sentence that uses color alone to show meaning.",
          "Add a document title in the file properties. Run the checker again until it shows no errors."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Patient Guide.docx",
        url: "/practice/word/accessibility-features/Lakeside%20Patient%20Guide.docx"
      }
    ]
  }
];
