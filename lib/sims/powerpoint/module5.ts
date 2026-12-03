import type { SimDefinition } from "@/types/sim";

/** PowerPoint Module 5: Images and Objects. Keys are `${moduleSlug}::${lessonSlug}`. */
export const pptModule5Sims: Record<string, SimDefinition[]> = {
  "module-5::inserting-pictures": [
    {
      id: "ppt-m5-inserting-pictures-1",
      app: "powerpoint",
      title: "Add pictures that teach to the patient guide",
      scenario: "You are building a healthy habits guide for the Lakeside Medical Associates waiting room. Use your own photos, PowerPoint's licensed stock images, and Creative Commons pictures, never random web images.",
      fileName: "Healthy Habits Patient Guide.pptx",
      minutes: 6,
      initial: {
        active: "s1",
        theme: "Facet",
        slides: [
          { id: "s1", layout: "Title Slide", title: "Healthy Habits", subtitle: "A Patient Guide from Lakeside Medical Associates" },
          { id: "s2", layout: "Title and Content", title: "Build a Healthy Plate" },
          { id: "s3", layout: "Two Content", title: "Stay Active", body: ["Aim for 150 minutes a week", "Walking counts", "Take the stairs"] },
          { id: "s4", layout: "Title Only", title: "Find What You Enjoy" },
        ],
      },
      tasks: [
        {
          instruction: "On slide 2, insert the picture healthy-plate.jpg from your computer into the content placeholder.",
          hint: "Go to slide 2 and click the Pictures icon in the middle of the placeholder (or Insert tab › Pictures › This Device…). Choose healthy-plate.jpg, then click Insert.",
          steps: [{ action: { kind: "dialog", id: "insertPicture", values: { file: "healthy-plate.jpg" } }, requires: { slide: "s2" }, selectHint: "Go to slide 2 first." }],
        },
        {
          instruction: "On slide 3, insert the stock image “Person jogging in a park” into the empty right placeholder.",
          hint: "Go to slide 3 and click the Stock Images icon in the right placeholder (or Insert tab › Pictures › Stock Images…). Choose Person jogging in a park, then click Insert.",
          steps: [{ action: { kind: "dialog", id: "stockImages", values: { image: "Person jogging in a park" } }, requires: { slide: "s3" }, selectHint: "Go to slide 3 first." }],
        },
        {
          instruction: "On slide 4, insert the Creative Commons online picture walking-for-health.jpg.",
          hint: "Go to slide 4. Insert tab › Pictures › Online Pictures…. Keep Creative Commons only checked, choose walking-for-health.jpg, then click Insert.",
          steps: [{ action: { kind: "dialog", id: "onlinePictures", values: { image: "walking-for-health.jpg (Creative Commons)" } }, requires: { slide: "s4" }, selectHint: "Go to slide 4 first." }],
        },
        {
          instruction: "Resize the walking picture on slide 4 to 6\" wide so it fills most of the slide without stretching.",
          hint: "With the picture selected: Picture Format tab › Size group › Width: 6. The height adjusts to keep the proportions.",
          steps: [{ action: { kind: "command", id: "object.size", value: "6" }, alt: [{ kind: "dialog", id: "rotation", values: { width: 6 } }], requires: { slide: "s4", selection: "s4.o1" }, selectHint: "Click the walking picture on slide 4 first." }],
        },
        {
          instruction: "After slide 4, add a new slide with the Title Only layout.",
          hint: "With slide 4 selected: Home tab › New Slide arrow › Title Only.",
          steps: [{ action: { kind: "command", id: "slides.new", value: "Title Only" }, requires: { slide: "s4" }, selectHint: "Click slide 4 in the thumbnails first." }],
        },
        {
          instruction: "Type the title “Learn More at Fitness.gov” on the new slide.",
          hint: "Click “Click to add title”, type the title, then click outside the placeholder.",
          steps: [{ action: { kind: "type", target: "s5.title", value: "Learn More at Fitness.gov" } }],
        },
        {
          instruction: "On the new slide, insert a screen clipping of the Fitness.gov website that is open in your browser.",
          hint: "Insert tab › Images › Screenshot › Screen Clipping (the Fitness.gov - Microsoft Edge window under Available Windows also works).",
          steps: [{ action: { kind: "command", id: "insert.screenshot", value: "Screen Clipping" }, alt: [{ kind: "command", id: "insert.screenshot", value: "Fitness.gov - Microsoft Edge" }], requires: { slide: "s5" }, selectHint: "Stay on the new slide 5." }],
        },
      ],
    },
  ],

  "module-5::formatting-pictures": [
    {
      id: "ppt-m5-formatting-pictures-1",
      app: "powerpoint",
      title: "Polish the wellness center photos and shrink the file",
      scenario: "The Lakeside wellness center tour deck is 60 MB because of full-size phone photos, and it keeps bouncing from email. Clean up the pictures, compress them, and make them accessible.",
      fileName: "Wellness Center Tour.pptx",
      minutes: 6,
      initial: {
        active: "s1",
        slides: [
          { id: "s1", layout: "Title Slide", title: "Lakeside Wellness Center", subtitle: "Take the Tour" },
          { id: "s2", layout: "Title Only", title: "Our Cardio Room", objects: [{ id: "o1", kind: "image", label: "treadmill-room.jpg", glyph: "🏃", x: 18, y: 24, w: 64, h: 70 }] },
          { id: "s3", layout: "Title Only", title: "Healthy Cooking Classes", objects: [{ id: "o1", kind: "image", label: "cooking-class.jpg", glyph: "🥗", x: 30, y: 24, w: 40, h: 70 }] },
          {
            id: "s4",
            layout: "Title Only",
            title: "Meet the Wellness Team",
            objects: [
              { id: "o1", kind: "image", label: "care-team.jpg", glyph: "🧑‍⚕️", x: 25, y: 24, w: 50, h: 60 },
              { id: "o2", kind: "image", label: "leaf-divider.png", glyph: "🌿", x: 5, y: 87, w: 90, h: 9 },
            ],
          },
        ],
      },
      tasks: [
        {
          instruction: "On slide 2, crop the treadmill picture so the treadmills fill more of the frame.",
          hint: "Click the picture. Picture Format tab › Size group › Crop. (In PowerPoint you then drag the black crop handles inward and click Crop again.)",
          steps: [{ action: { kind: "command", id: "picture.crop" }, requires: { slide: "s2", selection: "s2.o1" }, selectHint: "Click the treadmill picture on slide 2 first." }],
        },
        {
          instruction: "Apply the Drop Shadow Rectangle picture style to the treadmill picture.",
          hint: "With the picture selected: Picture Format tab › Picture Styles gallery › Drop Shadow Rectangle.",
          steps: [{ action: { kind: "command", id: "picture.style", value: "Drop Shadow Rectangle" }, requires: { slide: "s2", selection: "s2.o1" }, selectHint: "Click the treadmill picture on slide 2 first." }],
        },
        {
          instruction: "Brighten the treadmill picture by 20% without changing its contrast.",
          hint: "Picture Format tab › Adjust group › Corrections › Brightness: +20% Contrast: 0% (Normal).",
          steps: [{ action: { kind: "command", id: "picture.corrections", value: "Brightness: +20% Contrast: 0% (Normal)" }, requires: { slide: "s2", selection: "s2.o1" }, selectHint: "Click the treadmill picture on slide 2 first." }],
        },
        {
          instruction: "Compress every picture in the presentation for email and delete the cropped areas.",
          hint: "With any picture selected: Picture Format tab › Adjust › Compress Pictures. Clear Apply only to this picture, keep Delete cropped areas of pictures checked, choose E-mail (96 ppi), then click OK.",
          steps: [{
            action: { kind: "dialog", id: "compressPictures", values: { applyOnly: false, deleteCropped: true, resolution: "E-mail (96 ppi)" } },
            requires: { selection: ["s2.o1", "s3.o1", "s4.o1", "s4.o2"] },
            selectHint: "Select any picture first so the Picture Format tab appears.",
          }],
        },
        {
          instruction: "On slide 3, crop the cooking class picture to an oval.",
          hint: "Click the picture on slide 3. Picture Format tab › Crop arrow › Crop to Shape › Oval.",
          steps: [{ action: { kind: "command", id: "picture.cropShape", value: "Oval" }, requires: { slide: "s3", selection: "s3.o1" }, selectHint: "Click the cooking class picture on slide 3 first." }],
        },
        {
          instruction: "Add the alt text “Patients preparing a vegetable stir-fry in the teaching kitchen” to the cooking class picture.",
          hint: "Right-click the picture › View Alt Text… (or Picture Format tab › Alt Text). Type the description, then click OK.",
          steps: [{ action: { kind: "dialog", id: "altText", values: { text: "Patients preparing a vegetable stir-fry in the teaching kitchen" } }, requires: { slide: "s3", selection: "s3.o1" }, selectHint: "Click the cooking class picture on slide 3 first." }],
        },
        {
          instruction: "On slide 4, mark the leaf divider at the bottom of the slide as decorative so screen readers skip it.",
          hint: "Right-click the leaf divider › View Alt Text… (or Picture Format tab › Alt Text). Check Mark as decorative, then click OK.",
          steps: [{ action: { kind: "dialog", id: "altText", values: { decorative: true } }, requires: { slide: "s4", selection: "s4.o2" }, selectHint: "Click the thin leaf divider picture at the bottom of slide 4 first." }],
        },
      ],
    },
  ],

  "module-5::shapes-in-powerpoint": [
    {
      id: "ppt-m5-shapes-1",
      app: "powerpoint",
      title: "Draw the refill request flowchart",
      scenario: "New front desk staff keep asking what happens after a patient calls for a refill. Start a small flowchart on the last slide of the training deck, with a start shape and a decision, each styled so its job is clear at a glance.",
      fileName: "Refill Request Training.pptx",
      minutes: 5,
      initial: {
        active: "s1",
        slides: [
          {
            id: "s1",
            layout: "Title Slide",
            title: "Refill Request Training",
            subtitle: "Front Desk · Lakeside Medical Associates"
          },
          {
            id: "s2",
            layout: "Title and Content",
            title: "Taking the Call",
            body: [
              "Get the patient's name and date of birth",
              "Ask which medication and which pharmacy",
              "Check when the patient was last seen"
            ]
          },
          {
            id: "s3",
            layout: "Title and Content",
            title: "Who Approves Refills",
            body: [
              "Routine refills: the patient's provider",
              "Overdue for a visit: book an appointment first",
              "Medication questions: the nurse on duty"
            ]
          },
          {
            id: "s4",
            layout: "Title Only",
            title: "How a Refill Request Moves"
          }
        ]
      },
      tasks: [
        {
          instruction: "On slide 4, insert a Rectangle: Rounded Corners shape for the first box of the flowchart.",
          hint: "Go to slide 4. Insert tab › Illustrations group › Shapes › Rectangle: Rounded Corners.",
          steps: [
            {
              action: {
                kind: "command",
                id: "insert.shape",
                value: "Rectangle: Rounded Corners"
              },
              requires: {
                slide: "s4"
              },
              selectHint: "Go to slide 4 first."
            }
          ]
        },
        {
          instruction: "Type “Call received” in the shape.",
          hint: "With the shape selected, just start typing. Click outside the shape when you finish.",
          steps: [
            {
              action: {
                kind: "type",
                target: "s4.o1",
                value: "Call received"
              }
            }
          ]
        },
        {
          instruction: "Apply the Colored Fill - Blue, Accent 1 shape style, so later boxes can match it.",
          hint: "Click the shape. Shape Format tab › Shape Styles gallery › Colored Fill - Blue, Accent 1.",
          steps: [
            {
              action: {
                kind: "command",
                id: "shape.style",
                value: "Colored Fill - Blue, Accent 1"
              },
              requires: {
                slide: "s4",
                selection: "s4.o1"
              },
              selectHint: "Click the first shape you drew first."
            }
          ]
        },
        {
          instruction: "Add a Shadow effect to the first box so it lifts off the slide.",
          hint: "Click the first box. Shape Format tab › Shape Effects › Shadow.",
          steps: [
            {
              action: {
                kind: "command",
                id: "shape.effects",
                value: "Shadow"
              },
              requires: {
                slide: "s4",
                selection: "s4.o1"
              },
              selectHint: "Click the first shape you drew first."
            }
          ]
        },
        {
          instruction: "Flowcharts mark the start of a process with an oval. Change the first box to an Oval without losing its text or formatting.",
          hint: "Click the first box. Shape Format tab › Insert Shapes group › Edit Shape › Change Shape › Oval.",
          steps: [
            {
              action: {
                kind: "command",
                id: "shape.change",
                value: "Oval"
              },
              requires: {
                slide: "s4",
                selection: "s4.o1"
              },
              selectHint: "Click the first shape you drew first."
            }
          ]
        },
        {
          instruction: "Insert a Diamond for the decision, then drag it to the right of the oval.",
          hint: "Insert tab › Shapes › Diamond. Then drag the new diamond by its edge so it sits to the right of the oval.",
          steps: [
            {
              action: {
                kind: "command",
                id: "insert.shape",
                value: "Diamond"
              },
              requires: {
                slide: "s4"
              },
              selectHint: "Go to slide 4 first."
            }
          ]
        },
        {
          instruction: "Type “Approved?” in the diamond.",
          hint: "With the diamond selected, start typing.",
          steps: [
            {
              action: {
                kind: "type",
                target: "s4.o2",
                value: "Approved?"
              }
            }
          ]
        },
        {
          instruction: "Decisions should look different from steps. Give the diamond the Colored Fill - Orange, Accent 2 style.",
          hint: "Click the diamond. Shape Format tab › Shape Styles gallery › Colored Fill - Orange, Accent 2.",
          steps: [
            {
              action: {
                kind: "command",
                id: "shape.style",
                value: "Colored Fill - Orange, Accent 2"
              },
              requires: {
                slide: "s4",
                selection: "s4.o2"
              },
              selectHint: "Click the diamond first."
            }
          ]
        }
      ]
    },
  ],

  "module-5::aligning-grouping-objects": [
    {
      id: "ppt-m5-aligning-1",
      app: "powerpoint",
      title: "Line up the refill process diagram",
      scenario: "Someone built the refill process diagram by dragging boxes around. The steps sit at different heights, the arrows point backward, and a background panel covers everything. Fix the layers, line it up, turn the arrows around, and group it so it moves as one piece.",
      fileName: "Front Desk Training.pptx",
      minutes: 5,
      initial: {
        active: "s3",
        slides: [
          {
            id: "s1",
            layout: "Title Slide",
            title: "Front Desk Training",
            subtitle: "Lakeside Medical Associates"
          },
          {
            id: "s2",
            layout: "Title and Content",
            title: "Your First Week",
            body: [
              "Shadow a senior receptionist",
              "Learn the scheduling system",
              "Take your first patient calls"
            ]
          },
          {
            id: "s3",
            layout: "Title Only",
            title: "How a Refill Request Moves",
            objects: [
              {
                id: "o1",
                kind: "shape",
                label: "Rectangle: Rounded Corners",
                shape: "rounded",
                fill: "#2F5597",
                text: "1. Call received",
                props: {
                  size: 13
                },
                x: 5,
                y: 36,
                w: 13,
                h: 20
              },
              {
                id: "o2",
                kind: "shape",
                label: "Rectangle: Rounded Corners",
                shape: "rounded",
                fill: "#2F5597",
                text: "2. Chart checked",
                props: {
                  size: 13
                },
                x: 29,
                y: 48,
                w: 13,
                h: 20
              },
              {
                id: "o3",
                kind: "shape",
                label: "Rectangle: Rounded Corners",
                shape: "rounded",
                fill: "#2F5597",
                text: "3. Provider approves",
                props: {
                  size: 13
                },
                x: 54,
                y: 38,
                w: 13,
                h: 20
              },
              {
                id: "o4",
                kind: "shape",
                label: "Rectangle: Rounded Corners",
                shape: "rounded",
                fill: "#2F5597",
                text: "4. Pharmacy notified",
                props: {
                  size: 13
                },
                x: 82,
                y: 52,
                w: 13,
                h: 20
              },
              {
                id: "o5",
                kind: "shape",
                label: "Arrow: Right",
                shape: "arrow",
                fill: "#7F7F7F",
                flipH: true,
                x: 21,
                y: 46,
                w: 5,
                h: 9
              },
              {
                id: "o6",
                kind: "shape",
                label: "Arrow: Right",
                shape: "arrow",
                fill: "#7F7F7F",
                flipH: true,
                x: 46,
                y: 52,
                w: 5,
                h: 9
              },
              {
                id: "o7",
                kind: "shape",
                label: "Arrow: Right",
                shape: "arrow",
                fill: "#7F7F7F",
                flipH: true,
                x: 71,
                y: 44,
                w: 5,
                h: 9
              },
              {
                id: "o8",
                kind: "shape",
                label: "Background Panel",
                shape: "rect",
                fill: "#DEEBF7",
                x: 3,
                y: 26,
                w: 94,
                h: 64
              }
            ]
          }
        ]
      },
      tasks: [
        {
          instruction: "Open the Selection Pane. The background panel is at the top of the list, which means it sits in front of the diagram.",
          hint: "Home tab › Editing group › Select › Selection Pane… (or press Alt+F10).",
          steps: [
            {
              action: {
                kind: "command",
                id: "view.selectionPane"
              }
            }
          ]
        },
        {
          instruction: "Send the background panel to the back.",
          hint: "Click Background Panel in the Selection Pane (or the light blue panel on the slide). Shape Format tab › Arrange group › Send Backward arrow › Send to Back.",
          steps: [
            {
              action: {
                kind: "command",
                id: "object.sendToBack"
              },
              requires: {
                slide: "s3",
                selection: "s3.o8"
              },
              selectHint: "Click the light blue background panel first."
            }
          ]
        },
        {
          instruction: "Select the four boxes and the three arrows, then line up their middles.",
          hint: "Click one box, then Shift+click the other boxes and the arrows. Shape Format tab › Arrange group › Align › Align Middle.",
          steps: [
            {
              action: {
                kind: "command",
                id: "object.align",
                value: "Align Middle"
              },
              requires: {
                slide: "s3",
                selection: "s3.o1,s3.o2,s3.o3,s3.o4,s3.o5,s3.o6,s3.o7"
              },
              selectHint: "Select the four boxes and the three arrows: click one, then Shift+click the others (not the background panel)."
            }
          ]
        },
        {
          instruction: "With all seven still selected, space them evenly from left to right.",
          hint: "Shape Format tab › Align › Distribute Horizontally.",
          steps: [
            {
              action: {
                kind: "command",
                id: "object.align",
                value: "Distribute Horizontally"
              },
              requires: {
                slide: "s3",
                selection: "s3.o1,s3.o2,s3.o3,s3.o4,s3.o5,s3.o6,s3.o7"
              },
              selectHint: "Select the four boxes and the three arrows: click one, then Shift+click the others (not the background panel)."
            }
          ]
        },
        {
          instruction: "The arrows point backward. Select just the three arrows and flip them horizontally.",
          hint: "Click one arrow, then Shift+click the other two. Shape Format tab › Arrange group › Rotate › Flip Horizontal.",
          steps: [
            {
              action: {
                kind: "command",
                id: "object.rotate",
                value: "Flip Horizontal"
              },
              requires: {
                slide: "s3",
                selection: "s3.o5,s3.o6,s3.o7"
              },
              selectHint: "Select only the three arrows: click one, then Shift+click the other two."
            }
          ]
        },
        {
          instruction: "Group the boxes and arrows so the diagram moves as one piece.",
          hint: "Select the four boxes and three arrows again. Shape Format tab › Arrange group › Group › Group (or press Ctrl+G).",
          steps: [
            {
              action: {
                kind: "command",
                id: "object.group"
              },
              requires: {
                slide: "s3",
                selection: "s3.o1,s3.o2,s3.o3,s3.o4,s3.o5,s3.o6,s3.o7"
              },
              selectHint: "Select the four boxes and the three arrows: click one, then Shift+click the others (not the background panel)."
            }
          ]
        }
      ]
    },
  ],
};
