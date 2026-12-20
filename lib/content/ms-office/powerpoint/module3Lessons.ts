import { Lesson } from "@/types/lesson";

export const powerpointModule3Lessons: Lesson[] = [
  {
    slug: "applying-themes",
    title: "Applying Themes",
    description: "Learn how to quickly change the design of your presentation using built-in PowerPoint themes.",
    objectives: [
      "Apply a theme and explain what it changes",
      "Choose theme variants and understand what they alter",
      "Judge a theme by legibility rather than attractiveness",
      "Keep a deck consistent with organizational branding"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/DO4s9b4MLug",
    sections: [
      {
        heading: "Choose a theme for the room, not for the monitor",
        blocks: [
          {
            type: "scenario",
            role: "You design the annual staff briefing at Lakeside Medical Associates.",
            text: "You pick a theme with pale gray text on a white background. It looks refined on your monitor. Projected in a room where the lights must stay on, the text is close to invisible from the fourth row.",
            task: "Evaluate a theme by whether it survives a real projector in a real room."
          },
          {
            type: "paragraph",
            text: "A theme sets colors, fonts, and effects across every slide at once, so the whole deck stays coherent and a redesign is one click rather than forty. That is its value. Its risk is that theme choice is usually made on a bright monitor a foot from your face, under conditions nothing like a presentation."
          },
          {
            type: "paragraph",
            text: "Projection loses contrast, and ambient light loses more. Strong contrast — genuinely dark text on a genuinely light background, or the reverse — is the single most important property of a presentation theme. Mid-gray on white, or any two mid-tones together, will fail in the room."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Test on the actual equipment when the presentation matters. Colors shift on projectors, thin fonts lose their strokes, and a subtle background gradient can turn into visible banding. Ten minutes in the room beforehand catches all of it — and is also when you discover the resolution is different from your laptop's."
          }
        ]
      },
      {
        heading: "What a theme is",
        blocks: [
          {
            type: "paragraph",
            text: "A theme is the design of a whole presentation: a set of theme colors, a pair of theme fonts (one for headings, one for body text), theme effects for shapes, and slide backgrounds and layouts that use them. Changing the theme restyles every slide at once, as long as the slides use placeholders and theme colors rather than hand-picked formatting."
          }
        ]
      },
      {
        heading: "Apply a theme",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to the Design tab.",
              "Point at the themes in the Themes gallery. The current slide previews each one.",
              "Click a theme to apply it to every slide. Click the More arrow to see the whole gallery."
            ]
          },
          {
            type: "paragraph",
            text: "To apply a theme to only some slides, select those thumbnails, right-click the theme and choose Apply to Selected Slides. Use this sparingly; one theme per deck looks more professional."
          }
        ]
      },
      {
        heading: "Theme variants",
        blocks: [
          {
            type: "paragraph",
            text: "The Variants group, next to the themes, offers versions of the current theme with different color schemes or backgrounds. Point and click to apply one. The arrow at the bottom-right of Variants opens menus for the theme's Colors, Fonts, Effects and Background Styles, covered in the next lesson."
          }
        ]
      },
      {
        heading: "Designer",
        blocks: [
          {
            type: "paragraph",
            text: "In Microsoft 365, Design › Designer suggests ready-made layouts for the current slide based on its content, such as arranging a title and three pictures. Click a design idea to apply it. Designer needs an internet connection, and its suggestions are a starting point to check, not a finished slide."
          }
        ]
      },
      {
        heading: "Judge a theme by how it projects",
        blocks: [
          {
            type: "paragraph",
            text: "A theme that looks elegant on your screen can fail in a room:"
          },
          {
            type: "list",
            items: [
              "**Contrast:** dark text on a light background, or light text on a dark one. Pale gray on white disappears on a projector in a lit room.",
              "**Font size:** body text should stay readable at the back of the room; the theme's default sizes are usually a reasonable minimum.",
              "**Busy backgrounds:** textures and pictures behind text make it harder to read.",
              "**Your organization's look:** many workplaces have a required template or colors. Use it if one exists."
            ]
          },
          {
            type: "paragraph",
            text: "Run the slide show and stand back from the screen before you commit to a theme."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Will it project well?",
            prompt: "Sort each theme choice for a bright meeting room with an older projector.",
            buckets: [
              { id: "good", label: "Good choice" },
              { id: "bad", label: "Poor choice" },
            ],
            items: [
              { id: "a", text: "Dark text on a light background with strong contrast", bucket: "good" },
              { id: "b", text: "Pale gray text on a white background", bucket: "bad" },
              { id: "c", text: "Large, simple fonts", bucket: "good" },
              { id: "d", text: "A busy photo behind every slide's text", bucket: "bad" },
              { id: "e", text: "One consistent theme for the whole deck", bucket: "good" },
            ],
            explanation: "Choose a theme for the room, not your monitor. Projectors wash out pale colors and low contrast.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does applying a theme to a presentation do?",
            options: [
              "Changes only the font used in the presentation",
              "Adds animations to every slide automatically",
              "Changes the overall visual design including colors, fonts, and backgrounds",
              "Replaces all slide content with placeholder text"
            ],
            correctIndex: 2,
            explanation: "A theme applies a coordinated set of colors, fonts, backgrounds, and effects across every slide, so the deck stays visually consistent and can be redesigned in one action.",
            optionRationales: [
              "Fonts are one part of a theme. It also changes colors, backgrounds, and effects.",
              "Themes are static design. Animation is applied separately from the Animations tab.",
              "Correct. A theme changes the overall visual design — colors, fonts, and backgrounds — across the deck.",
              "Themes never alter content. Only the design changes."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation, which uses the plain Office theme."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Point at at least six themes and choose two to try. Apply each and run the first three slides as a slide show.",
          "Choose the one with the better contrast and apply it. Then try each of its variants and keep the most readable.",
          "One slide still looks the same no matter which theme you choose. Find out why (hint: look at how its text was colored) and fix it so it follows the theme.",
          "Select only the closing slide and apply a different variant to it, then decide whether it helps or distracts. Undo it if it distracts.",
          "If Designer is available, use it on the slide with three pictures and pick a design idea. Write one sentence on whether you would keep it.",
          "Write down the theme and variant you chose and one reason it suits a room with the lights on."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Annual Staff Briefing.pptx",
        url: "/practice/powerpoint/applying-themes/Lakeside%20Annual%20Staff%20Briefing.pptx"
      }
    ]
  },
  {
    slug: "modifying-themes",
    title: "Modifying Themes",
    description: "Learn how to customize PowerPoint themes by changing theme colors, fonts, effects, and background styles.",
    objectives: [
      "Change theme colors, fonts, and effects independently",
      "Create and save a custom theme for reuse",
      "Check color contrast for legibility",
      "Apply organizational branding consistently"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/iA1UxyV1Mnw",
    sections: [
      {
        heading: "Build the practice's theme once",
        blocks: [
          {
            type: "scenario",
            role: "You standardize presentations across Lakeside Medical Associates.",
            text: "Five staff produce decks and all five look different. Patients and partners see materials that do not appear to come from the same organization. Everyone is choosing colors from scratch each time, because there is nothing to choose from.",
            task: "Define the practice's colors and fonts once as a saved theme, so consistency is the easy path."
          },
          {
            type: "paragraph",
            text: "Theme colors, fonts, and effects can each be changed independently from the Design tab's Variants dropdown. Set the practice's palette and typefaces, then Save Current Theme. The theme appears in your theme gallery in PowerPoint, Word, and Excel; share the saved .thmx file so colleagues get it too."
          },
          {
            type: "paragraph",
            text: "Once the theme exists, staff choose from theme colors rather than inventing them, and every deck matches without anyone needing to remember a hex code. Making the consistent choice the easy one is what actually produces consistency."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Check contrast when you set the palette, not afterwards. Body text should reach at least a 4.5:1 contrast ratio against its background; large display text can go to 3:1. Free checkers online will give you the number from two hex values. Building the palette to pass means no one downstream has to think about it."
          }
        ]
      },
      {
        heading: "Change part of a theme",
        blocks: [
          {
            type: "paragraph",
            text: "The arrow at the bottom-right of the Variants group on the Design tab opens four menus. Each changes one part of the theme and leaves the rest alone:"
          },
          {
            type: "table",
            columns: [
              "Menu",
              "Changes"
            ],
            rows: [
              [
                "Colors",
                "The 12 theme colors used by text, backgrounds, shapes, charts and tables"
              ],
              [
                "Fonts",
                "The heading font and body font"
              ],
              [
                "Effects",
                "The look of shapes and SmartArt: shadows, bevels, outlines"
              ],
              [
                "Background Styles",
                "A small set of background colors and gradients built from the theme colors"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Point at any choice to preview it on the slide."
          }
        ]
      },
      {
        heading: "Create custom theme colors",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to Design › Variants › Colors › Customize Colors.",
              "Click each color you want to change, such as Accent 1, and choose a new color. More Colors lets you type an exact value, such as a brand color's hex code.",
              "Watch the sample on the right; check that Text/Background - Dark 1 is still easy to read on Light 1.",
              "Type a name and click Save."
            ]
          },
          {
            type: "paragraph",
            text: "Your set appears in the Custom section of the Colors menu in PowerPoint, Word and Excel."
          }
        ]
      },
      {
        heading: "Create custom theme fonts",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to Design › Variants › Fonts › Customize Fonts.",
              "Choose a Heading font and a Body font. Pairing a distinctive heading font with a plain, readable body font works well.",
              "Name the pair and click Save."
            ]
          }
        ]
      },
      {
        heading: "Background styles and Format Background",
        blocks: [
          {
            type: "paragraph",
            text: "Background Styles offers quick choices built from the theme colors. For anything else, Design › Format Background opens a pane with solid, gradient, picture and pattern fills; Apply to All uses it on every slide, and Reset Background undoes it."
          }
        ]
      },
      {
        heading: "Save a custom theme",
        blocks: [
          {
            type: "paragraph",
            text: "Once colors, fonts, effects and backgrounds are set, save them together:"
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Go to Design › Themes › More arrow › Save Current Theme.",
              "Type a name and click Save. PowerPoint saves a .thmx file."
            ]
          },
          {
            type: "paragraph",
            text: "The theme appears in the Custom section of the Themes gallery and can be applied to any presentation, or shared with coworkers so everyone's decks match."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Change part of a theme",
            prompt: "Match each Variants menu to what it changes.",
            items: [
              { id: "a", text: "Colors", match: "The 12 theme colors used by text, backgrounds and charts" },
              { id: "b", text: "Fonts", match: "The heading font and the body font" },
              { id: "c", text: "Effects", match: "Shadows and outlines on shapes and SmartArt" },
              { id: "d", text: "Background Styles", match: "A small set of background colors and gradients" },
            ],
            explanation: "Build your office's theme once with custom colors and fonts, then save it so every deck can use it.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which element of a theme controls the color palette used throughout the presentation?",
            options: [
              "Theme effects",
              "Theme fonts",
              "Background styles",
              "Theme colors"
            ],
            correctIndex: 3,
            explanation: "Theme colors define the palette applied across the presentation — backgrounds, text, accents, chart series, and shape fills all draw from it.",
            optionRationales: [
              "Theme effects control shadows, reflections, and 3-D treatments on shapes.",
              "Theme fonts set the heading and body typefaces.",
              "Background styles are variations built from the theme colors, so they follow the palette rather than defining it.",
              "Correct. Theme colors define the palette used throughout the presentation."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation. Lakeside Medical Associates wants its decks to share one look."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Change the theme colors to three different built-in sets and note what changes on the chart and the shapes.",
          "Create custom theme colors named \"Lakeside Colors\" with a dark blue for Accent 1 and a warm color for Accent 2. Check that text stays readable.",
          "Create custom theme fonts named \"Lakeside Fonts\" with a heading font and a body font you choose.",
          "Switch between two theme effects and describe what happens to the shapes on slide 3.",
          "Apply a background style, then use Format Background to make only the title slide a gradient.",
          "Save the current theme as \"Lakeside Brand\", open a new blank presentation, and apply your theme to it."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Branding Draft.pptx",
        url: "/practice/powerpoint/modifying-themes/Lakeside%20Branding%20Draft.pptx"
      }
    ]
  },
  {
    slug: "slide-master-view",
    title: "Slide Master View",
    description: "Learn how to use Slide Master view to make global design changes, create custom layouts, manage placeholders, and keep an entire presentation consistent.",
    objectives: [
      "Open Slide Master view and explain what it controls",
      "Distinguish the master from the layouts beneath it",
      "Add a logo or standing element to every slide at once",
      "Edit a layout without affecting the rest of the deck"
    ],
    duration: "16 min",
    videoUrl: "https://www.youtube.com/embed/G0_PdA8v_GQ",
    sections: [
      {
        heading: "One change instead of forty",
        blocks: [
          {
            type: "scenario",
            role: "You maintain the standard deck at Lakeside Medical Associates.",
            text: "The practice logo must appear on every slide of a forty-slide deck. Pasted onto each slide by hand, it lands in forty slightly different positions and takes twenty minutes. Placed on the Slide Master, it appears once on every slide, in exactly the same place, in about fifteen seconds.",
            task: "Use the master for anything that should appear on every slide."
          },
          {
            type: "paragraph",
            text: "Slide Master view (View > Slide Master) shows a hierarchy. The master is at the top, and every layout beneath inherits from it. A change to the master reaches all layouts; a change to one layout affects only slides using that layout. This is the same inheritance idea as styles in Word, applied to slide design."
          },
          {
            type: "table",
            caption: "Where to make a change",
            columns: [
              "You want to change",
              "Edit",
              "Effect"
            ],
            rows: [
              [
                "Logo on every slide",
                "The master",
                "Appears on all layouts at once"
              ],
              [
                "Title font throughout",
                "The master's title placeholder",
                "Every layout's title updates"
              ],
              [
                "The title slide only",
                "The Title Slide layout",
                "Other slides are unaffected"
              ],
              [
                "Add a new arrangement",
                "Insert Layout",
                "Becomes available in the New Slide gallery"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Putting the practice logo on every slide",
            task: "Add the logo to a forty-slide deck so it sits identically on every slide and stays there as slides are added.",
            steps: [
              {
                move: "View > Slide Master, and select the top thumbnail — the master itself.",
                why: "The top thumbnail is larger and sits above the indented layouts. Selecting a layout instead is the usual mistake, and it puts the logo on only the slides using that one layout."
              },
              {
                move: "Insert the logo and position it, allowing clear space from the edges.",
                why: "Projectors and video calls sometimes crop the outer edge of a slide. Keeping the logo a little inside the boundary means it survives that, and it looks deliberate rather than jammed into the corner."
              },
              {
                move: "Close Master View and check several slides, including the title slide.",
                why: "The Title Slide layout often has its own background and may position or hide the logo differently. Checking a few slides of different layouts confirms the change reached them as intended."
              },
              {
                move: "Add a new slide and confirm the logo appears on it too.",
                why: "This is the actual test of whether you edited the master rather than individual slides. A logo that appears on new slides automatically is inherited; one that does not was pasted onto existing slides."
              }
            ],
            result: "The logo on every slide, in one position, appearing automatically on any slide added later.",
            takeaway: "Edit the master for what belongs everywhere and a layout for what belongs on one kind of slide. Never paste a standing element onto individual slides."
          }
        ]
      },
      {
        heading: "What the Slide Master controls",
        blocks: [
          {
            type: "paragraph",
            text: "Every presentation has a hidden layer of design behind the slides. Go to View › Slide Master to see it. The thumbnail pane now shows:"
          },
          {
            type: "list",
            items: [
              "**The slide master**, the large thumbnail at the top. Anything placed or formatted here appears on every slide.",
              "**Layouts**, the smaller thumbnails under it, one for each layout such as Title Slide or Two Content. A change to a layout affects only slides that use it."
            ]
          },
          {
            type: "paragraph",
            text: "Changing the master once is faster and far more consistent than formatting forty slides by hand."
          }
        ]
      },
      {
        heading: "Change text and add a logo for every slide",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "In Slide Master view, select the slide master at the top.",
              "Click the title placeholder's border and change its font, size or color. Every slide's title follows.",
              "Click in the body placeholder's first-level text to change bulleted text the same way.",
              "To put a logo on every slide, go to Insert › Pictures, insert it on the master, then size it and drag it into a corner. It appears behind the content on every slide and cannot be moved by accident in Normal view."
            ]
          },
          {
            type: "paragraph",
            text: "To keep the logo off certain layouts, select the layout and check Hide Background Graphics on the Slide Master tab."
          }
        ]
      },
      {
        heading: "Footers and slide numbers",
        blocks: [
          {
            type: "paragraph",
            text: "Insert › Header & Footer chooses whether slides show the date, slide number and footer text, and Don't show on title slide keeps them off the first slide. Click Apply to All. Their position and formatting come from the placeholders on the slide master, so style them there."
          }
        ]
      },
      {
        heading: "Create a custom layout",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "On the Slide Master tab, click Insert Layout. A new layout appears under the others with a title placeholder.",
              "Click Insert Placeholder and choose a kind, such as Picture or Content, then drag on the layout to draw it. Add as many as the layout needs.",
              "Use the Title and Footers checkboxes to show or hide those placeholders.",
              "Right-click the layout and choose Rename Layout, and give it a name that describes its job, such as \"Photo and Caption\"."
            ]
          },
          {
            type: "paragraph",
            text: "Back in Normal view, the new layout appears in the New Slide and Layout galleries."
          }
        ]
      },
      {
        heading: "Edit one layout without changing the rest",
        blocks: [
          {
            type: "paragraph",
            text: "Select just that layout's thumbnail before making a change. For example, add a text box with the office phone number to the Title Only layout, and only slides using Title Only will show it."
          }
        ]
      },
      {
        heading: "Close Slide Master view",
        blocks: [
          {
            type: "paragraph",
            text: "Click Close Master View on the Slide Master tab, or choose Normal on the View tab. To keep your master changes for other presentations, save the presentation as a template (.potx) or save the theme."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Edit in the right place",
            prompt: "Match each change to where you make it.",
            items: [
              { id: "a", text: "A logo on every slide", match: "The Slide Master" },
              { id: "b", text: "The title font on every slide", match: "The master's title placeholder" },
              { id: "c", text: "The title slide only", match: "The Title Slide layout" },
              { id: "d", text: "A new arrangement for the New Slide gallery", match: "Insert Layout" },
            ],
            explanation: "One change on the master replaces forty changes on individual slides.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does Slide Master control?",
            options: [
              "Only one slide",
              "The entire presentation design",
              "Animations only"
            ],
            correctIndex: 1,
            explanation: "The Slide Master sits at the top of the design hierarchy: changes there flow down to every layout and therefore to the whole presentation.",
            optionRationales: [
              "A single slide is edited directly in Normal view. The master's purpose is precisely that it is not limited to one slide.",
              "Correct. The master controls the design for the entire presentation through the layouts that inherit from it.",
              "Animation is applied per object from the Animations tab. The master governs design and layout."
            ]
          },
          {
            type: "knowledge-check",
            question: "What is a layout?",
            options: [
              "A color theme",
              "A slide structure template",
              "A font style"
            ],
            correctIndex: 1,
            explanation: "A layout is a slide structure template — a named arrangement of placeholders that inherits its design from the master. Choosing a layout decides where content sits on that slide.",
            optionRationales: [
              "A color theme is part of the theme, set from the Design tab.",
              "Correct. A layout is a slide structure template defining the placeholder arrangement.",
              "Font styles come from the theme fonts, not from a layout."
            ]
          },
          {
            type: "knowledge-check",
            question: "Why are placeholders important?",
            options: [
              "To lock slides",
              "To define content areas",
              "To animate slides"
            ],
            correctIndex: 1,
            explanation: "Placeholders define where content belongs on a slide. Because their position comes from the master, typing into placeholders rather than free text boxes is what keeps every slide aligned consistently.",
            optionRationales: [
              "Placeholders do not lock anything. Restricting changes is a separate feature.",
              "Correct. Placeholders define the content areas, which is what keeps slides consistent.",
              "Animation is applied separately. A placeholder can be animated, but that is not its purpose."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation and the logo picture."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open Slide Master view. On the slide master, change the title font and color so every slide's title changes. Check in Normal view, then go back.",
          "Insert the logo on the slide master, make it about 1.25 inches wide and place it in the top-right corner.",
          "Hide the logo on the Title Slide and Section Header layouts.",
          "Turn on slide numbers and footer text that reads \"Lakeside Medical Associates\", hidden on the title slide.",
          "Create a custom layout named \"Photo and Caption\" with a title, a picture placeholder on the left and a text placeholder on the right.",
          "Close Slide Master view and change slide 4 to your new layout. Insert any picture into its picture placeholder.",
          "Save the presentation as a template named \"Lakeside Standard Deck\"."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Standard Deck.pptx",
        url: "/practice/powerpoint/slide-master-view/Lakeside%20Standard%20Deck.pptx"
      },
      {
        name: "Lakeside Logo.png",
        url: "/practice/powerpoint/slide-master-view/Lakeside%20Logo.png"
      }
    ]
  }
];
