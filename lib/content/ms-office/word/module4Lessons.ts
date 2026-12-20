import { Lesson } from "@/types/lesson";

export const wordModule4Lessons: Lesson[] = [
  {
    slug: "headers-and-footers",
    title: "Headers & Footers",
    description: "Create, edit, and customize headers and footers in Microsoft Word. Insert preset headers, add dates, page numbers, and format different first pages.",
    objectives: [
      "Add headers and footers, including automatic page numbers and dates",
      "Use a different first page so a letterhead does not repeat",
      "Explain how section breaks let headers differ between parts of a document",
      "Choose between a date that updates automatically and one that stays fixed"
    ],
    duration: "7 min",
    videoUrl: "https://www.youtube.com/embed/mKh_p5f7-FU",
    sections: [
      {
        heading: "Headers are how a page proves where it came from",
        blocks: [
          {
            type: "scenario",
            role: "You prepare clinical documentation packets at Lakeside Medical Associates.",
            text: "A twelve-page packet goes to a specialist. It is unstapled at the other end, mixed with pages from two other practices, and reassembled. Half the pages carry no identification and no page numbers. Nobody can tell which pages belong together, or whether any are missing.",
            task: "Put identifying information on every page automatically, so a loose sheet is never anonymous."
          },
          {
            type: "paragraph",
            text: "A header or footer is defined once and repeats on every page — the practice name, the document title, and 'Page X of Y' so a reader can tell at a glance that page 7 of 12 is missing. Typing that on each page by hand is not just slow; it breaks the moment the document repaginates."
          },
          {
            type: "paragraph",
            text: "The date field has a subtlety worth getting right. Insert > Date & Time offers an 'Update automatically' checkbox. Checked, the date rewrites itself to today every time the document opens — correct for a template, and actively wrong for a letter, because reopening a letter from March in September silently changes its date. For anything with a fixed issuance date, leave that box unchecked."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Different First Page (on the Header & Footer contextual tab) stops the header appearing on page one, which is what you want when page one carries a full letterhead. For headers that differ between parts of a longer document, you need section breaks — and you must also turn off 'Link to Previous' in the new section, or Word keeps inheriting the previous section's header and the change appears to do nothing."
          }
        ]
      },
      {
        heading: "Open the header or footer",
        blocks: [
          {
            type: "paragraph",
            text: "The header is the strip in the top margin of every page; the footer is the strip in the bottom margin. Whatever you put there repeats on every page."
          },
          {
            type: "list",
            items: [
              "Double-click in the top or bottom margin of any page, or",
              "Go to Insert › Header or Insert › Footer."
            ]
          },
          {
            type: "paragraph",
            text: "The body text fades, the header or footer area opens with a dashed line, and the Header & Footer tab appears on the Ribbon."
          }
        ]
      },
      {
        heading: "Use a built-in design or start blank",
        blocks: [
          {
            type: "paragraph",
            text: "Insert › Header and Insert › Footer each open a gallery of designs. Blank gives you an empty area with the insertion point ready. Other designs include placeholders, such as [Document title] or [Date], laid out in columns or with a colored bar. Click a placeholder to replace it with your own text."
          },
          {
            type: "paragraph",
            text: "Some placeholders are linked to the document's properties. Typing in a Title placeholder, for example, also fills in the title in File › Info. Delete any placeholder you do not need so it does not print as a bracketed label."
          }
        ]
      },
      {
        heading: "Add page numbers",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to Insert › Page Number (or Header & Footer › Page Number while the header is open).",
              "Point at Top of Page, Bottom of Page or Page Margins, and choose a design. The Page X of Y designs show the total page count too."
            ]
          },
          {
            type: "paragraph",
            text: "Word numbers the pages automatically and updates the numbers as pages are added or removed. Never type page numbers by hand."
          },
          {
            type: "paragraph",
            text: "To change how numbers look or where they start, choose Page Number › Format Page Numbers. You can pick a format such as i, ii, iii, or set Start at to any number."
          }
        ]
      },
      {
        heading: "Add the date",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "With the header or footer open, click where the date should go.",
              "Go to Header & Footer › Date & Time.",
              "Choose a format.",
              "Decide whether to check Update automatically (see below).",
              "Click OK."
            ]
          },
          {
            type: "list",
            items: [
              "**Checked:** the date changes to today's date each time the document is opened or printed. Use it for a working draft.",
              "**Cleared:** the date stays fixed as it is today. Use it for a letter, a signed quote or anything that records when it was written."
            ]
          }
        ]
      },
      {
        heading: "Give the first page its own header",
        blocks: [
          {
            type: "paragraph",
            text: "Cover pages and letterhead pages usually should not repeat the running header or show a page number."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Open the header or footer.",
              "On the Header & Footer tab, check Different First Page.",
              "The first page now has its own empty header and footer. Leave them blank, or add something different."
            ]
          },
          {
            type: "paragraph",
            text: "Different Odd & Even Pages works the same way for documents printed on both sides and bound like a book, where page numbers sit on the outside edge of each page."
          }
        ]
      },
      {
        heading: "Headers that change partway through",
        blocks: [
          {
            type: "paragraph",
            text: "A header applies to a whole section. To give part of a document a different header, such as an appendix, insert a section break at that point (Layout › Breaks › Next Page). In the new section's header, click Link to Previous on the Header & Footer tab to turn it off. Now changes in that header no longer affect the section before it. The Breaks lesson in Module 6 covers section breaks in detail."
          }
        ]
      },
      {
        heading: "Close the header and remove one",
        blocks: [
          {
            type: "paragraph",
            text: "To return to the body, click Close Header and Footer, double-click anywhere in the body, or press Esc."
          },
          {
            type: "paragraph",
            text: "To delete a header or footer completely, go to Insert › Header › Remove Header (or Footer › Remove Footer)."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Where does it go?",
            prompt: "Sort each item by where it usually belongs on a multi-page report.",
            buckets: [
              { id: "head", label: "Header" },
              { id: "foot", label: "Footer" },
              { id: "body", label: "Body of the page" },
            ],
            items: [
              { id: "a", text: "The practice name and report title", bucket: "head" },
              { id: "b", text: "Page 3 of 12", bucket: "foot" },
              { id: "c", text: "The paragraph explaining this month's results", bucket: "body" },
              { id: "d", text: "Confidential: internal use only", bucket: "foot" },
              { id: "e", text: "The table of appointment counts", bucket: "body" },
            ],
            explanation: "Headers and footers repeat on every page, so they hold the information that shows where a printed page came from.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is the purpose of a header in a Word document?",
            options: [
              "To add decorative borders around the page",
              "To set the document's font and color theme",
              "To display repeated content at the top of every page",
              "To insert a table of contents automatically"
            ],
            correctIndex: 2,
            explanation: "A header is content defined once in the top margin that Word repeats on every page — practice name, document title, page numbers. That repetition is the point: it identifies a page that has been separated from the rest of its document.",
            optionRationales: [
              "Page borders are set under Design > Page Borders. That is decoration around the page edge, unrelated to headers.",
              "Fonts and colors come from the document theme under the Design tab. A header holds content, not theme settings.",
              "Correct. Content placed in the header repeats automatically at the top of every page.",
              "A table of contents is inserted from References > Table of Contents and appears in the body of the document, not in the header."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, a multi-page new patient packet with a cover page."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Insert a built-in header design that has a title placeholder. Type the document's title into it and delete any other placeholders you will not use.",
          "Add a footer with page numbers in the Page X of Y style at the bottom center.",
          "Turn on Different First Page so the cover shows no header and no page number.",
          "Format the page numbers so the first page after the cover shows \"Page 1\". Hint: think about what number the cover page would need to be.",
          "In the footer, add the date the proposal was written so that it never changes, on the left side.",
          "Find the appendix at the end. Insert a Next Page section break before it, unlink its header from the previous section, and change its header text to \"Appendix\".",
          "Scroll through every page and confirm the cover, the body and the appendix each show the right header and footer."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside New Patient Packet.docx",
        url: "/practice/word/headers-and-footers/Lakeside%20New%20Patient%20Packet.docx"
      }
    ]
  },
  {
    slug: "track-changes",
    title: "Track Changes",
    description: "Learn how to track edits in a Word document, accept or reject changes, and review a document's revision history for professional collaboration.",
    objectives: [
      "Turn Track Changes on and recognize how edits are displayed",
      "Switch between markup views and explain what each one hides",
      "Accept and reject changes individually or in bulk",
      "Remove all tracked changes and comments before sending a document externally"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/E_X1ncjji2E",
    sections: [
      {
        heading: "The markup you cannot see is still in the file",
        blocks: [
          {
            type: "scenario",
            role: "You are finalizing a policy document at Lakeside Medical Associates.",
            text: "The draft went through three reviewers. You switch the display to 'No Markup,' the document looks clean, and you email it to the practice's insurer. The insurer opens it, switches to All Markup, and reads every deleted sentence, including a reviewer's comment questioning whether a colleague is competent to sign off on the policy.",
            task: "Understand that display mode hides markup from you, not from anyone else — and learn the step that actually removes it."
          },
          {
            type: "paragraph",
            text: "This is the single most consequential misunderstanding in Word. Simple Markup and No Markup change what you see on screen. They do not alter the file. Every deletion, insertion, and comment remains stored in the document and is one dropdown away for whoever opens it next."
          },
          {
            type: "paragraph",
            text: "To actually remove tracked changes you must resolve them: Review > Accept > Accept All Changes, and Review > Delete > Delete All Comments in Document. Then verify with File > Info > Check for Issues > Inspect Document, which reports any remaining revisions, comments, or hidden metadata."
          },
          {
            type: "table",
            caption: "What each display mode shows",
            columns: [
              "Mode",
              "You see",
              "The file contains"
            ],
            rows: [
              [
                "Simple Markup",
                "Clean text with change bars in the margin",
                "All tracked changes"
              ],
              [
                "All Markup",
                "Every insertion, deletion, and comment",
                "All tracked changes"
              ],
              [
                "No Markup",
                "The document as if all changes were accepted",
                "All tracked changes — nothing has been removed"
              ],
              [
                "Original",
                "The document before any edits",
                "All tracked changes"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Clearing a reviewed document before it leaves the practice",
            task: "Take a policy draft with three rounds of tracked edits and comments and produce a file that genuinely contains none of them.",
            steps: [
              {
                move: "Switch to All Markup and read the document through.",
                why: "You cannot make good accept-or-reject decisions on changes you have not seen. All Markup is the only view that shows everything, and reading it once is how you catch a reviewer's change you actually disagree with."
              },
              {
                move: "Review > Accept > Accept All Changes, or step through with Accept and Reject individually.",
                why: "Accepting is what physically applies each edit and removes the revision record. Bulk-accept when you have already reviewed and agree with everything; step through individually when the edits are contested."
              },
              {
                move: "Review > Delete > Delete All Comments in Document.",
                why: "Comments are stored separately from tracked changes, so accepting all changes leaves every comment intact. This is the step people skip, and comments are usually the more embarrassing of the two."
              },
              {
                move: "File > Info > Check for Issues > Inspect Document, then remove what it finds.",
                why: "The Document Inspector reports tracked changes, comments, hidden text, and author metadata that the Review tab does not surface. It is the only reliable verification, and it takes about fifteen seconds."
              },
              {
                move: "Turn Track Changes off before saving.",
                why: "If it is still on, your own final cleanup edits become a new round of tracked changes — and you ship the problem you just spent five minutes fixing."
              }
            ],
            result: "A file that contains no revisions, no comments, and no reviewer metadata — verified, not assumed.",
            takeaway: "Changing the view hides markup from you alone. Accept, delete comments, inspect, and turn tracking off — anything less ships the edit history with the document."
          }
        ]
      },
      {
        heading: "Turn on Track Changes",
        blocks: [
          {
            type: "paragraph",
            text: "On the Review tab, in the Tracking group, click Track Changes. The button stays highlighted while tracking is on. The shortcut is Ctrl+Shift+E."
          },
          {
            type: "paragraph",
            text: "While tracking is on, Word records every insertion, deletion and formatting change, with the name of the person who made it and when. Make sure your name is correct in File › Options › General, under Personalize your copy of Microsoft Office, before you start editing someone else's document."
          },
          {
            type: "callout",
            variant: "version",
            text: "In Word for Microsoft 365, the arrow under Track Changes offers For Everyone and Just Mine. Just Mine records only your edits on a shared document while others' edits are not tracked."
          }
        ]
      },
      {
        heading: "Read the markup",
        blocks: [
          {
            type: "table",
            columns: [
              "Change",
              "How it looks in All Markup"
            ],
            rows: [
              [
                "Inserted text",
                "Underlined, in the reviewer's color"
              ],
              [
                "Deleted text",
                "Struck through, or shown in a balloon in the margin"
              ],
              [
                "Formatting change",
                "Described in a balloon in the margin"
              ],
              [
                "Any changed line",
                "A vertical bar in the left margin"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Each reviewer gets a different color, so you can tell who changed what."
          }
        ]
      },
      {
        heading: "Choose how much markup to show",
        blocks: [
          {
            type: "paragraph",
            text: "The Display for Review box in the Tracking group changes what you see, not what is in the file:"
          },
          {
            type: "list",
            items: [
              "**Simple Markup** shows the document with changes applied and a red bar in the margin wherever something changed. Click the bar to switch to All Markup.",
              "**All Markup** shows every insertion and deletion in place.",
              "**No Markup** shows how the document would look if every change were accepted.",
              "**Original** shows the document as it was before any tracked changes."
            ]
          },
          {
            type: "paragraph",
            text: "Show Markup, beside it, lets you hide certain kinds of changes or certain reviewers."
          },
          {
            type: "callout",
            variant: "warning",
            text: "No Markup only hides the changes on your screen. The tracked changes are still in the file, and anyone who opens it can display them. Accept or reject every change before a document leaves the company."
          }
        ]
      },
      {
        heading: "Accept or reject changes",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Press Ctrl+Home to go to the start, then click Next in the Changes group on the Review tab to jump to the first change.",
              "Click Accept to keep the change or Reject to undo it. Word moves to the next change.",
              "Repeat until Word tells you there are no more changes."
            ]
          },
          {
            type: "paragraph",
            text: "The arrows under Accept and Reject offer bulk options: Accept All Changes, Reject All Changes, and Accept All Changes and Stop Tracking. Right-clicking a single change also offers Accept and Reject."
          }
        ]
      },
      {
        heading: "Use the Reviewing pane",
        blocks: [
          {
            type: "paragraph",
            text: "Click Reviewing Pane in the Tracking group to list every change and comment in a pane beside or below the document, with a count at the top. It is the easiest way to confirm nothing is left before you send a file."
          }
        ]
      },
      {
        heading: "Lock tracking",
        blocks: [
          {
            type: "paragraph",
            text: "To stop anyone from turning tracking off, click the arrow under Track Changes and choose Lock Tracking. Enter a password if you want one. Reviewers can still edit, but every edit will be tracked."
          }
        ]
      },
      {
        heading: "Compare two versions",
        blocks: [
          {
            type: "paragraph",
            text: "If someone edited a copy without tracking, go to Review › Compare › Compare. Choose the original and the revised document, and Word produces a third document showing the differences as tracked changes."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "What does each markup view show?",
            prompt: "Match each markup view to what you see on screen.",
            items: [
              { id: "a", text: "Simple Markup", match: "Clean text with change bars in the margin" },
              { id: "b", text: "All Markup", match: "Every insertion, deletion and comment" },
              { id: "c", text: "No Markup", match: "The document as if every change were accepted" },
              { id: "d", text: "Original", match: "The document before any edits" },
            ],
            explanation: "Changing the view does not remove anything. Every tracked change stays in the file until someone accepts or rejects it.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does the Track Changes feature do in Word?",
            options: [
              "Automatically corrects spelling errors as you type",
              "Records insertions, deletions, and formatting edits so reviewers can see what was changed",
              "Saves a new version of the document every time you make an edit",
              "Restricts editing so only the document owner can make changes"
            ],
            correctIndex: 1,
            explanation: "Track Changes records every insertion, deletion, and formatting change with an attribution to the person who made it, so a reviewer can see exactly what was altered and accept or reject each edit individually.",
            optionRationales: [
              "That describes AutoCorrect, which fixes typing as you go. Track Changes records edits; it does not make them for you.",
              "Correct. Word marks each insertion, deletion, and formatting change and attributes it to its author, so every edit can be reviewed individually.",
              "That describes version history, which OneDrive and SharePoint provide separately. Track Changes marks up edits within a single file.",
              "That describes Restrict Editing under the Review tab. Track Changes records edits rather than preventing them — though you can lock tracking on so reviewers cannot turn it off."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file. Two coworkers have already reviewed it with Track Changes on."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Switch to All Markup and open the Reviewing pane. Write down how many changes each reviewer made.",
          "Turn on Track Changes and make two edits of your own: add a sentence to the first section and delete an unneeded word somewhere else. Check that your edits appear in your own color.",
          "Switch between Simple Markup, No Markup and Original. In one sentence each, describe what changes on the screen.",
          "Starting from the top, go through every change with Next. Accept the changes that fix mistakes or add something useful, and reject the two that change a price or a time without explanation.",
          "Lock tracking with no password, then try to turn Track Changes off and note what happens. Unlock it.",
          "Confirm that the Reviewing pane shows no changes left. Save the document as \"Lakeside Policy - Final\"."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Visitor Policy Draft.docx",
        url: "/practice/word/track-changes/Lakeside%20Visitor%20Policy%20Draft.docx"
      }
    ]
  },
  {
    slug: "comments",
    title: "Comments",
    description: "Add, reply to, resolve, and delete comments in Word to communicate feedback and collaborate on documents without altering the main content.",
    objectives: [
      "Insert, reply to, resolve, and delete comments",
      "Explain the difference between resolving and deleting a comment",
      "Navigate between comments efficiently during a review",
      "Write comments that a colleague can act on without asking a follow-up question"
    ],
    duration: "6 min",
    videoUrl: "https://www.youtube.com/embed/o3dAN9V8gVg",
    sections: [
      {
        heading: "Comments are a conversation with a future reader",
        blocks: [
          {
            type: "scenario",
            role: "You are reviewing a colleague's intake form revision at Lakeside Medical Associates.",
            text: "You leave a comment that says 'This is confusing.' Your colleague opens it three days later, reads the paragraph five times, cannot work out which part you meant or what would fix it, and either guesses or comes to find you. Either way the comment cost more time than it saved.",
            task: "Write comments specific enough to act on, and manage the review so nothing is silently lost."
          },
          {
            type: "paragraph",
            text: "A comment attaches a note to a specific selection without altering the text. That specificity is its value — select the exact phrase you mean, not the whole paragraph, so the reader knows precisely what you are pointing at."
          },
          {
            type: "paragraph",
            text: "Say what is wrong and what would resolve it. 'This is confusing' gives the author nothing. 'Does \"within 24 hours\" mean business hours or calendar hours? Suggest stating it explicitly' names the ambiguity and proposes the fix, and it can be actioned in thirty seconds without a conversation."
          },
          {
            type: "callout",
            variant: "info",
            text: "Resolving and deleting are different. A resolved thread is marked Resolved and stays in the document, preserving the record of what was raised and that it was addressed. A deleted thread is gone. During an active review, resolve rather than delete — the thread is the evidence of why the document says what it says. Delete everything only in the final cleanup before the document leaves the practice."
          },
          {
            type: "tip",
            text: "Ctrl+Alt+M inserts a comment on the current selection. Review > Previous and Next step through comments in order, which is the reliable way to make sure none is missed in a long document — scrolling and looking is not."
          }
        ]
      },
      {
        heading: "Comments versus edits",
        blocks: [
          {
            type: "paragraph",
            text: "A comment is a note attached to part of the document that does not change the text. Use a comment to ask a question, explain a change, or suggest something the author should decide. Use a tracked edit when the fix is obvious and small."
          }
        ]
      },
      {
        heading: "Add a comment",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the text the comment is about. If you select nothing, the comment attaches to the word at the insertion point.",
              "Go to Review › New Comment, or press Ctrl+Alt+M. You can also right-click the selection and choose New Comment.",
              "Type your comment in the comment card that opens in the margin.",
              "Click the Post button (the paper airplane) or press Ctrl+Enter."
            ]
          },
          {
            type: "tip",
            text: "Write comments a busy person can act on without asking you anything. Say what the problem is and what would fix it: \"This date conflicts with page 2 (March 4). Which one is right?\" works; \"Check this\" does not."
          }
        ]
      },
      {
        heading: "Mention a coworker",
        blocks: [
          {
            type: "paragraph",
            text: "In a document saved in OneDrive or SharePoint, type @ followed by a coworker's name in a comment. Word lets you pick the person from your organization, and they get an email with a link straight to the comment."
          }
        ]
      },
      {
        heading: "Reply to a comment",
        blocks: [
          {
            type: "paragraph",
            text: "Click in the Reply box at the bottom of a comment card, type your reply, and post it. Replies stay with the original comment as a conversation thread, so the whole discussion is in one place."
          }
        ]
      },
      {
        heading: "Edit, resolve and reopen",
        blocks: [
          {
            type: "list",
            items: [
              "To change a comment you posted, point at it and click the pencil icon.",
              "When the issue in a comment has been handled, click More thread actions (the three dots) on the comment card and choose Resolve thread. The thread grays out and collapses but stays in the document as a record of what was decided.",
              "Click Reopen on a resolved thread to bring it back."
            ]
          }
        ]
      },
      {
        heading: "Delete comments",
        blocks: [
          {
            type: "paragraph",
            text: "Deleting removes the comment completely."
          },
          {
            type: "list",
            items: [
              "For one comment, click More thread actions › Delete thread, or select it and click Delete in the Comments group of the Review tab.",
              "For every comment at once, click the arrow under Delete and choose Delete All Comments in Document."
            ]
          },
          {
            type: "paragraph",
            text: "Resolve a comment when the conversation is worth keeping during editing. Delete comments before a document goes outside the company, so private notes are not sent along with it."
          }
        ]
      },
      {
        heading: "Move between comments",
        blocks: [
          {
            type: "paragraph",
            text: "Previous and Next in the Comments group jump from one comment to the next without scrolling. Show Comments switches between contextual view, where comment cards sit in the margin beside their text, and list view, which shows every comment in a pane."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Comment or edit?",
            prompt: "Sort each reaction to a coworker's draft.",
            buckets: [
              { id: "comment", label: "Leave a comment" },
              { id: "edit", label: "Make the edit (with Track Changes on)" },
            ],
            items: [
              { id: "a", text: "A typo in the second paragraph", bucket: "edit" },
              { id: "b", text: "You think a whole section should be cut, but it's their call", bucket: "comment" },
              { id: "c", text: "You need the author to confirm a date you can't check", bucket: "comment" },
              { id: "d", text: "A missing period at the end of a sentence", bucket: "edit" },
              { id: "e", text: "You want to ask a teammate to check a figure", bucket: "comment" },
            ],
            explanation: "Fix small, certain errors yourself. Use a comment for questions and for anything that is the author's decision.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What happens when you resolve a comment in Word?",
            options: [
              "The comment is permanently deleted from the document",
              "The comment is saved as a footnote at the bottom of the page",
              "The thread is marked Resolved and stays in the document as a record",
              "The commented text is automatically accepted and formatted"
            ],
            correctIndex: 2,
            explanation: "Resolving marks the thread as dealt with while keeping it in the document as a record of what was raised and settled. It drops out of the margin in the default view but still appears in the Comments pane's List view. Deleting removes it entirely, along with that history.",
            optionRationales: [
              "That describes deleting. Resolving deliberately keeps the comment so the review history survives.",
              "Comments and footnotes are unrelated features. Resolving never converts one into the other.",
              "Correct. The thread is marked Resolved and kept in the document as a record of the discussion.",
              "Resolving a comment changes nothing in the document text. Comments annotate; they never edit."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file. A manager has already left some comments on it."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Read every comment using Previous and Next, without scrolling.",
          "Reply to the comment that asks a question with a clear answer.",
          "One comment asks for a change you can make. Make the change in the text, then resolve that comment.",
          "Add two comments of your own. Each must name a specific problem and suggest a fix, the way the tip in this lesson describes.",
          "Edit one of your comments to make it shorter.",
          "Delete the comment that says it needs no action.",
          "Switch to list view, check what is left, then use Delete All Comments in Document on a copy saved as \"Lakeside Form - Outgoing\", as if it were going to someone outside the company."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Patient Intake Form Draft.docx",
        url: "/practice/word/comments/Lakeside%20Patient%20Intake%20Form%20Draft.docx"
      }
    ]
  }
];
