import { Lesson } from "@/types/lesson";

export const powerpointModule5Lessons: Lesson[] = [
  {
    slug: "inserting-pictures",
    title: "Inserting Pictures",
    description: "Learn how to insert pictures from your computer, online sources, screenshots, and screen clippings, then resize and position them on your slides.",
    objectives: [
      "Insert pictures from your computer, online sources, and screen captures",
      "Use Screen Clipping to capture part of the screen",
      "Choose images that carry meaning rather than decorate",
      "Respect licensing when using images you did not create"
    ],
    duration: "13 min",
    videoUrl: "https://www.youtube.com/embed/JXbKrYQzsKU",
    sections: [
      {
        heading: "An image should do a job",
        blocks: [
          {
            type: "scenario",
            role: "You build a training deck at Lakeside Medical Associates.",
            text: "You add a stock photo of smiling people in scrubs to every slide because the slides looked bare. None of the photos relate to what the slides say. They add nothing, they cost the audience a moment of attention each time, and the file is now 40 MB.",
            task: "Use images that carry information, and leave slides alone when they do not need one."
          },
          {
            type: "paragraph",
            text: "A picture earns its place when it shows something words handle poorly — what a form looks like, where a control sits, how a workflow branches, what a trend does. A screenshot of the actual EHR screen teaches. A stock photo of anonymous clinicians does not."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Images found through a web search are not free to use. Most are copyrighted, and using one in materials your organization distributes creates real exposure. Use PowerPoint's built-in stock images, photographs your practice owns, or sources with an explicit license that permits your use — and keep a note of where each came from."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Screenshots of clinical systems are a particular risk. Before capturing any screen showing patient data, use a training or demo environment, or fully redact the information — and redact by editing the image itself, not by covering it with a shape. A shape laid over a name in PowerPoint can simply be dragged aside by anyone who opens the file."
          }
        ]
      },
      {
        heading: "Choose pictures that carry meaning",
        blocks: [
          {
            type: "paragraph",
            text: "A picture earns its place when it shows something words cannot: the product, the place, the problem, the person. A decorative stock photo on every slide costs the audience attention and adds nothing. Ask what the picture tells the viewer before you insert it."
          }
        ]
      },
      {
        heading: "Insert a picture into a placeholder",
        blocks: [
          {
            type: "paragraph",
            text: "Content placeholders show a Pictures icon. Click it, find the picture on your computer and click Insert. The picture fills the placeholder's position, so it lines up with the same spot on other slides."
          }
        ]
      },
      {
        heading: "Insert from the Ribbon",
        blocks: [
          {
            type: "paragraph",
            text: "Go to Insert › Pictures and choose:"
          },
          {
            type: "list",
            items: [
              "**This Device** for a picture saved on your computer.",
              "**Stock Images** for photos, icons, illustrations and cutout people that Microsoft 365 subscribers may use in their presentations.",
              "**Online Pictures** for a Bing web search. Turn on Creative Commons only, then check each picture's license, credit the creator if the license asks, and avoid anything without clear permission."
            ]
          },
          {
            type: "paragraph",
            text: "In Microsoft 365, Designer may open beside the slide with layout ideas for the picture. Click one to apply it, or close the pane."
          }
        ]
      },
      {
        heading: "Capture a screenshot",
        blocks: [
          {
            type: "paragraph",
            text: "To show a website or another program on a slide:"
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Open the window you want to capture, then go back to PowerPoint.",
              "Go to Insert › Screenshot. Thumbnails of your open windows appear under Available Windows.",
              "Click a window to insert a picture of it, or choose Screen Clipping, then drag a rectangle around just the part of the screen you need."
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "Screenshots capture everything visible, including names, email addresses and account details. Check every screenshot for private information before it goes on a slide, and crop or blur what should not be shared."
          }
        ]
      },
      {
        heading: "Resize, move and rotate",
        blocks: [
          {
            type: "list",
            items: [
              "Drag a corner handle to resize without distorting. Side handles stretch the picture.",
              "Type an exact Height or Width in the Size group on the Picture Format tab; the other dimension follows to keep the proportions.",
              "Drag the picture to move it. Red smart guides appear when it lines up with the slide's center or edges.",
              "Drag the curved arrow to rotate; hold Shift for 15-degree steps."
            ]
          }
        ]
      },
      {
        heading: "Add alt text",
        blocks: [
          {
            type: "paragraph",
            text: "Right-click the picture and choose View Alt Text, then describe what it shows and why it matters, or check Mark as decorative. PowerPoint may suggest a description automatically; read it and correct it, since automatic descriptions are often vague or wrong."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Does the picture do a job?",
            prompt: "Sort each picture for a slide about a new patient check-in kiosk.",
            buckets: [
              { id: "job", label: "Does a job" },
              { id: "decor", label: "Decoration only" },
            ],
            items: [
              { id: "a", text: "A photo of the actual kiosk in the lobby", bucket: "job" },
              { id: "b", text: "A screenshot of the kiosk's first screen", bucket: "job" },
              { id: "c", text: "Generic stock photo of people shaking hands", bucket: "decor" },
              { id: "d", text: "Clip art of a smiling cartoon computer", bucket: "decor" },
            ],
            explanation: "Choose pictures that carry meaning. A picture that only decorates takes attention away from your point.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which tool allows you to capture only part of your screen?",
            options: [
              "Screenshot",
              "Screen Clipping",
              "Online Pictures",
              "Insert Object"
            ],
            correctIndex: 1,
            explanation: "Screen Clipping, on the Screenshot dropdown, dims the screen and lets you drag a rectangle around just the region you want, inserting that area alone.",
            optionRationales: [
              "Screenshot inserts a whole available window. Screen Clipping is the option on its menu for capturing a region.",
              "Correct. Screen Clipping captures only the part of the screen you drag around.",
              "Online Pictures searches the web for images rather than capturing your own screen.",
              "Insert Object embeds a file or another application's content, which is a different feature."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation and the picture file."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "On slide 2, insert the picture file into the content placeholder using the placeholder's Pictures icon.",
          "On slide 3, insert a stock image that shows the topic of the slide. If Stock Images is not available, use an online picture filtered to Creative Commons only, and write down its license.",
          "Open a web browser to any page about healthy living. Use Screen Clipping to capture just the page's heading area onto slide 4.",
          "Resize the slide 2 picture to exactly 4 inches high without distorting it, then center it on the slide with smart guides.",
          "Rotate the slide 3 picture slightly, then reset it to 0 degrees with the Size pane.",
          "Add alt text to every picture, and replace any automatic description with a better one."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Healthy Living Class.pptx",
        url: "/practice/powerpoint/inserting-pictures/Lakeside%20Healthy%20Living%20Class.pptx"
      },
      {
        name: "Lakeside Health Fair Photo.png",
        url: "/practice/powerpoint/inserting-pictures/Lakeside%20Health%20Fair%20Photo.png"
      }
    ]
  },
  {
    slug: "formatting-pictures",
    title: "Formatting Pictures",
    description: "Learn how to enhance and customize images using picture styles, corrections, color adjustments, artistic effects, cropping, and compression tools in PowerPoint.",
    objectives: [
      "Crop, resize, and adjust images without distorting them",
      "Compress images to control presentation file size",
      "Remove a background to isolate a subject",
      "Add alt text so images are accessible"
    ],
    duration: "14 min",
    videoUrl: "https://www.youtube.com/embed/5VasmDhTQq0",
    sections: [
      {
        heading: "Never resize an image by dragging a side handle",
        blocks: [
          {
            type: "scenario",
            role: "You finish the orientation deck at Lakeside Medical Associates.",
            text: "You widen a staff photo by dragging the right-hand handle to fill the space. Everyone in the photo is now noticeably stretched. The file is also 60 MB, because eleven phone photos are embedded at full resolution, and it bounces from the practice's email.",
            task: "Resize proportionally and compress deliberately."
          },
          {
            type: "paragraph",
            text: "Dragging a side or top handle changes one dimension only, which distorts the image — obvious and unflattering on any photo containing a face. Always drag a corner handle, which preserves the aspect ratio, and hold Shift if you want to be certain."
          },
          {
            type: "paragraph",
            text: "Compression is the other habit. Picture Format > Compress Pictures reduces embedded images to a resolution appropriate for the output. For a projected presentation, 150 ppi is ample and will typically cut the file size by an order of magnitude. Uncheck 'Apply only to this picture' to compress the whole deck at once."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Check 'Delete cropped areas of pictures' when compressing. Cropping only hides the removed region — the pixels remain in the file, and anyone can drag the crop handles back out to reveal them. If you cropped a photo to remove a patient in the background, that person is still in the file until you delete the cropped areas."
          },
          {
            type: "tip",
            text: "Add alt text to every meaningful image: right-click > View Alt Text (or Picture Format > Alt Text). Describe what the image conveys rather than what it depicts. Mark purely decorative images as decorative so screen readers skip them."
          }
        ]
      },
      {
        heading: "Crop",
        blocks: [
          {
            type: "paragraph",
            text: "Select the picture and click Picture Format › Crop. Drag the black crop handles inward to trim the edges, and drag the picture inside the frame to choose what shows. Click Crop again or press Esc to finish."
          },
          {
            type: "paragraph",
            text: "The arrow under Crop adds:"
          },
          {
            type: "list",
            items: [
              "**Crop to Shape** to trim the picture to any shape, such as a circle.",
              "**Aspect Ratio** to crop to a set shape such as 1:1 or 16:9, so a set of pictures matches.",
              "**Fill** and **Fit** to make a cropped picture fill its frame or fit entirely inside it."
            ]
          }
        ]
      },
      {
        heading: "Fix and adjust",
        blocks: [
          {
            type: "table",
            columns: [
              "Command (Picture Format tab)",
              "Use it to"
            ],
            rows: [
              [
                "Remove Background",
                "Cut a subject out of a plain background"
              ],
              [
                "Corrections",
                "Sharpen or soften, and adjust brightness and contrast"
              ],
              [
                "Color",
                "Change saturation and tone, or recolor to match the theme"
              ],
              [
                "Artistic Effects",
                "Apply filters like pencil sketch (sparingly)"
              ],
              [
                "Transparency",
                "Fade a picture, for example behind text"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Point at any option to preview it."
          }
        ]
      },
      {
        heading: "Borders, styles and effects",
        blocks: [
          {
            type: "paragraph",
            text: "Picture Styles applies frames, shadows and shapes in one click. Picture Border sets an outline's color, weight and dashes. Picture Effects adds shadow, reflection, glow, soft edges, bevel or 3-D rotation. Use one consistent treatment for every photo in a deck."
          }
        ]
      },
      {
        heading: "Swap a picture and keep its formatting",
        blocks: [
          {
            type: "paragraph",
            text: "Picture Format › Change Picture replaces the image while keeping the size, position, crop shape and style. It is the fastest way to update a photo in a finished layout."
          },
          {
            type: "paragraph",
            text: "Reset Picture removes every adjustment; Reset Picture & Size also undoes resizing and cropping."
          }
        ]
      },
      {
        heading: "Turn several pictures into a layout",
        blocks: [
          {
            type: "paragraph",
            text: "Select two or more pictures and click Picture Format › Picture Layout. Choose a SmartArt layout and the pictures are arranged neatly, often with a caption box for each."
          }
        ]
      },
      {
        heading: "Compress pictures",
        blocks: [
          {
            type: "paragraph",
            text: "Photos from phones are large, and a deck full of them can be too big to email or slow to open."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select a picture and click Picture Format › Compress Pictures.",
              "Clear Apply only to this picture to compress them all.",
              "Check Delete cropped areas of pictures.",
              "Choose a resolution: Print (220 ppi) for printing, Web (150 ppi) for screens and projectors, E-mail (96 ppi) for the smallest file.",
              "Click OK."
            ]
          },
          {
            type: "paragraph",
            text: "Compression cannot be undone once the file is saved, so keep an uncompressed copy if the deck might be printed large."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Fix the picture",
            prompt: "Match each task to the Picture Format command.",
            items: [
              { id: "a", text: "Cut a person out of a plain background", match: "Remove Background" },
              { id: "b", text: "Brighten a dark photo", match: "Corrections" },
              { id: "c", text: "Recolor every photo to match the theme", match: "Color" },
              { id: "d", text: "Fade a picture behind text", match: "Transparency" },
              { id: "e", text: "Shrink a deck that's too big to email", match: "Compress Pictures" },
            ],
            explanation: "Resize pictures from a corner handle. Dragging a side handle stretches and distorts the image.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which tool helps reduce presentation file size?",
            options: [
              "Picture Styles",
              "Crop",
              "Compress Pictures",
              "Corrections"
            ],
            correctIndex: 2,
            explanation: "Compress Pictures reduces the resolution of embedded images to what the output actually needs, which is usually the largest single reduction available to a presentation's file size.",
            optionRationales: [
              "Picture Styles add frames and effects. They change appearance and can slightly increase file size.",
              "Cropping hides part of an image but leaves the hidden pixels in the file unless you also delete cropped areas during compression.",
              "Correct. Compress Pictures lowers embedded image resolution and can discard cropped regions.",
              "Corrections adjusts brightness and sharpness without reducing the stored data."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation, which has several large photos."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Note the file size of the presentation.",
          "On slide 2, crop the first photo to a 16:9 aspect ratio, then crop the second to a circle.",
          "Remove the background from the picture on slide 3.",
          "Brighten the dark photo on slide 4 and lower its saturation slightly.",
          "Apply the same picture style to every photo on slides 2 and 4.",
          "Use Change Picture to swap one photo on slide 2 for the picture on slide 3, and check that its crop and style stayed.",
          "Select the three photos on slide 5 and arrange them with a Picture Layout that adds captions. Type a caption for each.",
          "Compress all pictures to Web (150 ppi), deleting cropped areas. Save and compare the file size."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Office Photos.pptx",
        url: "/practice/powerpoint/formatting-pictures/Lakeside%20Office%20Photos.pptx"
      }
    ]
  },
  {
    slug: "shapes-in-powerpoint",
    title: "Shapes in PowerPoint",
    description: "Learn how to insert, format, resize, rotate, and customize shapes to make your slides more visually engaging and professional.",
    objectives: [
      "Insert, resize, and rotate shapes precisely",
      "Change one shape into another without rebuilding it",
      "Use shape styles consistently across a diagram",
      "Build simple diagrams that explain a process"
    ],
    duration: "9 min",
    videoUrl: "https://www.youtube.com/embed/8VjozAQVBcI",
    sections: [
      {
        heading: "Shapes make relationships visible",
        blocks: [
          {
            type: "scenario",
            role: "You explain the referral workflow at Lakeside Medical Associates.",
            text: "Described in bullets, the workflow takes three slides and still leaves people unsure where the decision point sits. Drawn as boxes, a diamond, and arrows, it fits on one slide and needs no explanation at all.",
            task: "Use shapes where the relationship between steps is the actual content."
          },
          {
            type: "paragraph",
            text: "Diagrams are worth building when structure is the point — a sequence, a branch, a hierarchy. Bullets flatten all of these into a list of equal-looking items, which is exactly what loses the structure."
          },
          {
            type: "table",
            caption: "Handles on a selected shape",
            columns: [
              "Handle",
              "Appearance",
              "Does"
            ],
            rows: [
              [
                "Sizing",
                "White squares at corners and edges",
                "Resizes — use corners to keep proportions"
              ],
              [
                "Rotation",
                "Circular arrow above the shape",
                "Rotates; hold Shift for 15° increments"
              ],
              [
                "Adjustment",
                "Yellow dot",
                "Changes the shape's proportions, such as an arrow's head size"
              ],
              [
                "Connection",
                "Gray dots on the outline",
                "Anchors a connector so it follows the shape when moved"
              ]
            ]
          },
          {
            type: "tip",
            text: "Edit Shape > Change Shape converts an existing shape to a different one while keeping its size, position, text, and formatting. When a rectangle should have been a diamond, this is one command instead of rebuilding and re-styling it."
          }
        ]
      },
      {
        heading: "Insert and size a shape",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to Insert › Shapes and choose a shape.",
              "Click the slide to drop a shape at its default size, or drag to draw it. Hold Shift for a perfect circle or square, or a straight line.",
              "Drag the sizing handles to resize and the curved arrow to rotate. For an exact angle, right-click, choose Format Shape, and set Rotation under Size & Properties."
            ]
          },
          {
            type: "paragraph",
            text: "Hold Ctrl and drag a shape to make a copy. Select a shape and start typing to put text in it."
          }
        ]
      },
      {
        heading: "Adjust a shape's form",
        blocks: [
          {
            type: "paragraph",
            text: "Many shapes have yellow handles. Drag one to change the shape's proportions: how round a rounded rectangle's corners are, how long an arrow's head is, how deep a callout's pointer reaches."
          },
          {
            type: "paragraph",
            text: "To swap a shape for another while keeping its text and formatting, go to Shape Format › Edit Shape › Change Shape. Edit Points, under the same button, lets you drag the corner points of a shape to make a custom outline."
          }
        ]
      },
      {
        heading: "Style a shape",
        blocks: [
          {
            type: "paragraph",
            text: "On the Shape Format tab:"
          },
          {
            type: "list",
            items: [
              "**Shape Styles** applies a fill, outline and effect that follow the theme.",
              "**Shape Fill** chooses a color, picture, gradient or texture, or No Fill.",
              "**Shape Outline** chooses the border's color, weight and dashes, or No Outline.",
              "**Shape Effects** adds shadow, glow, soft edges, bevel and 3-D rotation."
            ]
          },
          {
            type: "paragraph",
            text: "Right-click a finished shape and choose Set as Default Shape so every new shape in this deck starts the same way."
          }
        ]
      },
      {
        heading: "Connect shapes into a diagram",
        blocks: [
          {
            type: "paragraph",
            text: "Lines and arrows from the Shapes gallery snap to connection points on a shape's edges. A connected line follows the shape when you move it, which keeps a process diagram tidy as you rearrange it. Elbow connectors route around other shapes with right-angle bends."
          }
        ]
      },
      {
        heading: "Combine shapes with Merge Shapes",
        blocks: [
          {
            type: "paragraph",
            text: "Select two or more overlapping shapes and choose Shape Format › Merge Shapes:"
          },
          {
            type: "table",
            columns: [
              "Command",
              "Result"
            ],
            rows: [
              [
                "Union",
                "One shape that covers both outlines"
              ],
              [
                "Combine",
                "One shape with the overlap cut out"
              ],
              [
                "Fragment",
                "Separate pieces wherever outlines cross"
              ],
              [
                "Intersect",
                "Only the overlapping area"
              ],
              [
                "Subtract",
                "The first shape you selected, minus the others"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Merge Shapes is a quick way to build simple custom icons out of circles, rectangles and triangles."
          }
        ]
      },
      {
        heading: "Keep diagrams simple",
        blocks: [
          {
            type: "paragraph",
            text: "A diagram should make a process clearer than words would: a box for each step, a diamond for each decision, arrows showing the order. Use one shape style for steps and one for decisions, and keep the text in each shape short."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Know the handles",
            prompt: "Match each handle to what it does.",
            items: [
              { id: "a", text: "White squares at the corners", match: "Resize; corners keep proportions" },
              { id: "b", text: "Circular arrow above the shape", match: "Rotate; hold Shift for 15° steps" },
              { id: "c", text: "Yellow dot", match: "Changes the shape's proportions" },
              { id: "d", text: "Gray dots on the outline", match: "Anchor a connector so it follows the shape" },
            ],
            explanation: "Connect shapes with connectors attached to the gray dots, so the lines move when you move the shapes.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which handle allows you to rotate a shape in PowerPoint?",
            options: [
              "The yellow adjustment handle",
              "The corner sizing handle",
              "The circular rotation handle above the shape",
              "The center point of the shape"
            ],
            correctIndex: 2,
            explanation: "The circular arrow handle above a selected shape rotates it. Holding Shift while dragging constrains rotation to 15-degree increments.",
            optionRationales: [
              "The yellow adjustment handle changes a shape's internal proportions, such as the thickness of an arrow.",
              "Corner sizing handles resize the shape while preserving its proportions.",
              "Correct. The circular handle above the shape rotates it.",
              "The center point is not a handle. Dragging inside a shape moves it."
            ]
          },
          {
            type: "knowledge-check",
            question: "Which command lets you turn one shape into a different shape without starting over?",
            options: [
              "Shape Fill",
              "Shape Effects",
              "Picture Border",
              "Edit Shape → Change Shape"
            ],
            correctIndex: 3,
            explanation: "Edit Shape > Change Shape swaps the shape's geometry while preserving its size, position, text, and formatting — so you never have to rebuild and re-style it.",
            optionRationales: [
              "Shape Fill changes the interior color, not the geometry.",
              "Shape Effects adds shadows and reflections, leaving the shape itself unchanged.",
              "Picture Border applies to pictures rather than shapes.",
              "Correct. Edit Shape > Change Shape converts one shape into another, keeping everything else."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Start a new blank presentation with a Title Only slide titled \"How a Refill Request Moves\"."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Draw four rounded rectangles for the steps and one diamond for the decision \"Approved?\". Hold Shift while drawing the first rectangle.",
          "Type a short label in each shape, and style the first rectangle with a fill, outline and shadow. Set it as the default shape and restyle the others to match.",
          "Connect the shapes with elbow connectors that snap to connection points. Move the diamond and confirm the connectors follow.",
          "Use the yellow handle to make the corners of the rectangles rounder.",
          "Change the last rectangle to an oval with Change Shape, keeping its text and formatting.",
          "Build a simple icon by overlapping a circle and a small rectangle and using Merge Shapes › Union. Then try Subtract on a copy and keep whichever you like.",
          "Rotate the icon to exactly 15 degrees using Format Shape."
        ]
      }
    ]
  },
  {
    slug: "aligning-grouping-objects",
    title: "Aligning, Ordering, and Grouping Objects",
    description: "Learn how to align objects, distribute them evenly, group and ungroup items, control object layering, and rotate objects to create cleaner, more professional slides.",
    objectives: [
      "Align and distribute objects precisely",
      "Group objects so they move and scale together",
      "Use guides and smart guides for consistent placement",
      "Diagnose why the Group command is sometimes unavailable"
    ],
    duration: "13 min",
    videoUrl: "https://www.youtube.com/embed/rD28H6GO3S0",
    sections: [
      {
        heading: "Alignment is what the audience notices without noticing",
        blocks: [
          {
            type: "scenario",
            role: "You finish the workflow diagram at Lakeside Medical Associates.",
            text: "Five boxes positioned by dragging. Projected at three meters wide, the small misalignments become very visible, and the diagram reads as careless — which is not a good impression for a document describing a clinical process.",
            task: "Use alignment and distribution so the layout is exact, then group it so it stays that way."
          },
          {
            type: "paragraph",
            text: "Select several objects and use Shape Format > Align. Align Left puts every left edge on the same coordinate; Distribute Horizontally makes the gaps mathematically equal. Both are exact, and projection magnifies every error that dragging leaves behind."
          },
          {
            type: "paragraph",
            text: "Group (Ctrl+G) then binds the finished diagram into one object, so moving or resizing it preserves every internal relationship. Without grouping, moving a diagram means moving each piece and re-aligning at the destination."
          },
          {
            type: "callout",
            variant: "info",
            text: "If Group is greyed out, the usual cause is that one selected item is a placeholder rather than a free object. Placeholders belong to the layout and cannot be grouped with ordinary shapes. Either build the diagram entirely from inserted shapes, or copy the placeholder's content into a text box first."
          }
        ]
      },
      {
        heading: "Select several objects",
        blocks: [
          {
            type: "paragraph",
            text: "Click the first object, then Shift+click or Ctrl+click the others. To select objects that are behind other objects, use the Selection Pane. Placeholders behave differently from free shapes and pictures: they cannot be grouped with them, which is the usual reason the Group command is grayed out."
          }
        ]
      },
      {
        heading: "Align and distribute",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the objects.",
              "Go to Shape Format (or Picture Format) › Align.",
              "At the bottom of the menu, choose Align to Slide to line objects up with the slide's edges or center, or Align Selected Objects to line them up with each other.",
              "Choose Align Left, Center or Right, or Align Top, Middle or Bottom.",
              "To make the gaps equal, choose Distribute Horizontally or Distribute Vertically."
            ]
          },
          {
            type: "paragraph",
            text: "Smart guides help when you drag a single object, and View › Guides adds lines you can position yourself."
          }
        ]
      },
      {
        heading: "Group and ungroup",
        blocks: [
          {
            type: "paragraph",
            text: "Select the objects and choose Arrange › Group › Group, or press Ctrl+G. The group moves, resizes and copies as one object; click again inside it to select one member. Ctrl+Shift+G, or Group › Ungroup, separates it. Regroup puts the last ungrouped objects back together."
          }
        ]
      },
      {
        heading: "Layers and the Selection Pane",
        blocks: [
          {
            type: "paragraph",
            text: "Objects stack in the order they were added. Bring Forward, Bring to Front, Send Backward and Send to Back in the Arrange group change an object's layer."
          },
          {
            type: "paragraph",
            text: "Open the Selection Pane with Arrange › Selection Pane, or Alt+F10:"
          },
          {
            type: "list",
            items: [
              "The list runs from the top layer down. Drag names to restack.",
              "Click the eye icon to hide an object while you work.",
              "Double-click a name to rename it, so \"Step 1\" replaces \"Rectangle 12\"."
            ]
          },
          {
            type: "paragraph",
            text: "Screen readers read objects in their layer order, starting from the bottom of this list, so meaningful names and a sensible order matter. Review › Check Accessibility › Reading Order Pane shows that order directly."
          }
        ]
      },
      {
        heading: "Rotate and flip",
        blocks: [
          {
            type: "paragraph",
            text: "Arrange › Rotate turns an object 90 degrees left or right, or flips it horizontally or vertically. Flipping turns an arrow around without redrawing it."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Line up four icons",
            prompt: "Put the steps in order to line up four icons evenly and keep them together.",
            items: [
              { id: "a", text: "Click the first icon, then Shift+click the other three" },
              { id: "b", text: "Arrange > Align > Align Top" },
              { id: "c", text: "Arrange > Align > Distribute Horizontally" },
              { id: "d", text: "Arrange > Group" },
            ],
            explanation: "Select, align, space evenly, then group. The Selection Pane helps when objects are stacked on top of each other.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which PowerPoint command spaces selected objects evenly across a slide?",
            options: [
              "Align Middle",
              "Distribute Horizontally",
              "Send Backward",
              "Group"
            ],
            correctIndex: 1,
            explanation: "Distribute Horizontally makes the horizontal gaps between selected objects equal. It needs at least three objects to be meaningful, since it adjusts the ones between the outermost two.",
            optionRationales: [
              "Align Middle lines objects up on a shared horizontal axis. It aligns rather than spaces them.",
              "Correct. Distribute Horizontally equalizes the horizontal spacing between the selected objects.",
              "Send Backward changes stacking order, which controls what sits on top of what.",
              "Group combines objects into one unit but does not reposition them."
            ]
          },
          {
            type: "knowledge-check",
            question: "If the Group command is unavailable, what is a likely reason?",
            options: [
              "The objects are too large",
              "The file is read-only",
              "One of the selected objects is inside a placeholder",
              "You must rotate the objects first"
            ],
            correctIndex: 2,
            explanation: "Placeholders belong to the slide layout rather than to the slide, so they cannot be grouped with ordinary shapes. Selecting one alongside free shapes disables Group.",
            optionRationales: [
              "Object size has no effect on whether Group is available.",
              "A read-only file disables editing altogether, not the Group command specifically.",
              "Correct. A placeholder in the selection prevents grouping, because placeholders belong to the layout.",
              "Rotation is unrelated to grouping."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation. Slide 2 has a process diagram whose pieces were placed by eye, and slide 3 has a set of pictures and labels."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "On slide 2, align the four step boxes to their middles and distribute them horizontally.",
          "The arrows point the wrong way. Flip them horizontally.",
          "Open the Selection Pane and rename the boxes Step 1 to Step 4 and the background panel Background. Send the background to the back.",
          "Group the boxes and arrows with the keyboard shortcut, then center the group on the slide with Align to Slide.",
          "On slide 3, select the three pictures and align their tops, then distribute them across the slide.",
          "Hide the extra label you do not need with the eye icon in the Selection Pane, then delete it.",
          "Try to group a picture with the title placeholder, and explain in one sentence why it does not work."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Process Diagram.pptx",
        url: "/practice/powerpoint/aligning-grouping-objects/Lakeside%20Process%20Diagram.pptx"
      }
    ]
  }
];
