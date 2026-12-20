import { Lesson } from "@/types/lesson";

export const wordModule3Lessons: Lesson[] = [
  {
    slug: "pictures-text-wrapping",
    title: "Pictures & Text Wrapping",
    description: "Learn how to insert images, resize them properly, and control how text wraps around pictures in Microsoft Word.",
    objectives: [
      "Insert images from your computer and from online sources",
      "Choose a text wrapping mode that matches how the image relates to the text",
      "Explain the difference between In Line with Text and the floating wrap modes",
      "Anchor an image so it stays with the content it illustrates"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/2FE0lIM_ltc",
    sections: [
      {
        heading: "Wrapping decides whether an image behaves like a letter or like a sticker",
        blocks: [
          {
            type: "scenario",
            role: "You are laying out a wellness newsletter at Lakeside Medical Associates.",
            text: "You place a photo beside a paragraph about flu season. You add two sentences higher up the page and the photo leaps to page three, landing beside an unrelated article about parking. You drag it back. You add another sentence. It jumps again.",
            task: "Understand anchoring and wrapping well enough that images stay where you put them."
          },
          {
            type: "paragraph",
            text: "There are really only two behaviors, and everything else is a variation. In Line with Text treats the image as an enormous character — it sits in the line, moves when text moves, and cannot have text beside it. Every other mode makes the image floating: it sits in its own layer, text flows around it according to the mode you choose, and it is tied to a paragraph by an anchor."
          },
          {
            type: "paragraph",
            text: "The anchor is the part almost nobody is taught, and it explains the jumping. A floating image is attached to a specific paragraph; when that paragraph moves to another page, the image follows. Turn on the anchor symbol display and you can see which paragraph owns the image — and drag the anchor to a different paragraph if it is attached to the wrong one."
          },
          {
            type: "table",
            caption: "Wrap modes and what they are for",
            columns: [
              "Mode",
              "Behavior",
              "Use for"
            ],
            rows: [
              [
                "In Line with Text",
                "Sits in the text line like a character",
                "Icons, signatures, anything in a table cell"
              ],
              [
                "Square",
                "Text flows around the bounding box",
                "A photo beside a paragraph — the common newsletter case"
              ],
              [
                "Tight",
                "Text follows the image's actual shape",
                "Cut-out images with transparent backgrounds"
              ],
              [
                "Top and Bottom",
                "Text stops above and resumes below",
                "A wide figure that should own its horizontal band"
              ],
              [
                "Behind Text",
                "Image sits under the text",
                "Watermarks and background graphics"
              ],
              [
                "In Front of Text",
                "Image covers the text",
                "Callout arrows and annotations over a screenshot"
              ]
            ]
          },
          {
            type: "tip",
            text: "If an image will not stop moving, select it, open Layout Options, and choose 'Fix position on page.' The image stays put on that page regardless of text edits. Use it sparingly — it is right for a masthead and wrong for a figure that must stay next to its caption."
          }
        ]
      },
      {
        heading: "Insert a picture",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click in the paragraph where the picture should go.",
              "Go to Insert › Pictures.",
              "Choose where the picture comes from (see the list below).",
              "Select the picture and click Insert."
            ]
          },
          {
            type: "list",
            items: [
              "**This Device** opens a file window for pictures saved on your computer.",
              "**Stock Images** offers a library of photos, icons and illustrations that Microsoft 365 subscribers can use.",
              "**Online Pictures** searches the web through Bing."
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "A picture found online is not automatically free to use. In the Online Pictures search, the Creative Commons only filter narrows the results, but you still need to check each picture's license and give credit where it asks. Pictures your company owns, or Stock Images in Microsoft 365, are the safer choice for work documents."
          }
        ]
      },
      {
        heading: "Resize a picture without distorting it",
        blocks: [
          {
            type: "paragraph",
            text: "Click the picture to select it. Small circles called sizing handles appear around its edge."
          },
          {
            type: "list",
            items: [
              "Drag a corner handle to resize. Corner handles keep the picture's proportions.",
              "Avoid the handles in the middle of each side. They stretch or squash the picture.",
              "For an exact size, type a height or width in the Size group on the Picture Format tab. Word changes the other measurement to match."
            ]
          },
          {
            type: "paragraph",
            text: "The curved arrow above the picture is the rotation handle. Drag it to turn the picture; hold Shift while dragging to rotate in 15-degree steps."
          }
        ]
      },
      {
        heading: "How text wrapping works",
        blocks: [
          {
            type: "paragraph",
            text: "Every picture has a wrapping setting that decides how it relates to the text around it. There are two families."
          },
          {
            type: "paragraph",
            text: "**In Line with Text** is the default. The picture behaves like one very large character inside a line of text. It moves when the text moves and cannot be dragged anywhere you like. It is the most predictable choice and the best for accessibility."
          },
          {
            type: "paragraph",
            text: "**Floating** settings let the picture sit anywhere on the page while text arranges itself around it:"
          },
          {
            type: "table",
            columns: [
              "Wrapping",
              "Text behavior",
              "Good for"
            ],
            rows: [
              [
                "Square",
                "Wraps in a straight edge around the picture's box",
                "A photo beside a paragraph"
              ],
              [
                "Tight",
                "Wraps close to the picture's outline",
                "Pictures with irregular edges or no background"
              ],
              [
                "Through",
                "Fills any open spaces inside the picture's outline",
                "Rarely needed; works like Tight on most pictures"
              ],
              [
                "Top and Bottom",
                "Stops above and resumes below, leaving the sides empty",
                "A map or chart that needs its own row"
              ],
              [
                "Behind Text",
                "Runs over the picture",
                "Watermarks and background images"
              ],
              [
                "In Front of Text",
                "Runs underneath the picture, hidden",
                "Placing a picture over a specific spot, such as a signature line"
              ]
            ]
          }
        ]
      },
      {
        heading: "Change the wrapping",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the picture.",
              "Click the Layout Options button that appears just outside its top-right corner. Or go to Picture Format › Wrap Text.",
              "Choose a wrapping style. Point at each one first to preview it."
            ]
          }
        ]
      },
      {
        heading: "Keep a picture with its paragraph",
        blocks: [
          {
            type: "paragraph",
            text: "A floating picture is attached to a paragraph by an anchor. When a picture is selected, the anchor icon in the margin shows which paragraph owns it."
          },
          {
            type: "list",
            items: [
              "**Move with text** (in Layout Options) keeps the picture beside its paragraph as text is added or deleted above it. Use it for a photo that illustrates a specific paragraph.",
              "**Fix position on page** keeps the picture at the same spot on the page no matter what happens to the text. Use it for a logo in a corner."
            ]
          },
          {
            type: "paragraph",
            text: "If a picture keeps jumping to the wrong page, drag its anchor icon to the paragraph it belongs with. For more control, open Layout Options › See more, and on the Position tab check Lock anchor."
          }
        ]
      },
      {
        heading: "Position and align",
        blocks: [
          {
            type: "paragraph",
            text: "Picture Format › Position offers nine preset spots on the page, such as top right or middle center, each with Square wrapping applied. For alignment, use Picture Format › Align and choose Align Center, Align Right or another option. Check whether Align to Margin or Align to Page is ticked at the bottom of that menu, because it changes what the picture lines up with."
          }
        ]
      },
      {
        heading: "Add alt text",
        blocks: [
          {
            type: "paragraph",
            text: "People who use screen readers hear a description of each picture instead of seeing it. Right-click the picture and choose View Alt Text, or go to Picture Format › Alt Text. Write one or two sentences that say what the picture shows and why it is there. If the picture is purely decorative, check Mark as decorative."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Choose the wrapping",
            prompt: "Match each wrapping mode to the job it does best.",
            items: [
              { id: "a", text: "In Line with Text", match: "An icon or signature that moves with the text" },
              { id: "b", text: "Square", match: "A photo beside a paragraph" },
              { id: "c", text: "Top and Bottom", match: "A wide chart that needs its own row" },
              { id: "d", text: "Behind Text", match: "A watermark or background graphic" },
              { id: "e", text: "In Front of Text", match: "An arrow placed over a screenshot" },
            ],
            explanation: "In Line with Text treats the picture like one big letter. All the other modes let it float, and text flows around it.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which text wrapping style keeps an image on the same line as surrounding text?",
            options: [
              "In Line with Text",
              "Square",
              "Tight",
              "Behind Text"
            ],
            correctIndex: 0,
            explanation: "In Line with Text places the image inside the text flow itself, as though it were a very large character. This is why text cannot appear beside it — the image occupies the whole line. Every other mode makes the image float in its own layer.",
            optionRationales: [
              "Correct. The image sits in the line like a character, moving with the text and preventing text from appearing beside it.",
              "Square floats the image and flows text around its rectangular bounding box, which places text beside it rather than on the same line.",
              "Tight floats the image and flows text around its actual contours, so it also places text alongside rather than in line.",
              "Behind Text floats the image on a lower layer, with text running over the top of it."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download both practice files: the newsletter and the picture."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "In the newsletter, click at the start of the paragraph about the spring health fair. Insert the picture file from this device.",
          "Resize the picture with a corner handle so it is about 2.5 inches wide. Check the exact width in the Size group.",
          "Apply Square wrapping, then move the picture to the right side of the paragraph using the Position presets.",
          "Add three new lines of text above the paragraph. Watch the picture. Then switch it to Fix position on page, add another line, and note in one sentence what changed.",
          "Switch it back to Move with text and drag its anchor so it is attached to the health fair paragraph.",
          "The map near the end of the newsletter is In Line with Text. Change it to Top and Bottom and center it on the page.",
          "Add alt text to both pictures. Mark the decorative divider line at the top of the newsletter as decorative."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Spring Newsletter.docx",
        url: "/practice/word/pictures-text-wrapping/Lakeside%20Spring%20Newsletter.docx"
      },
      {
        name: "Lakeside Health Fair Photo.png",
        url: "/practice/word/pictures-text-wrapping/Lakeside%20Health%20Fair%20Photo.png"
      }
    ]
  },
  {
    slug: "formatting-pictures",
    title: "Formatting Pictures",
    description: "Learn how to crop images, apply picture styles, add borders, adjust color and corrections, and compress images in Microsoft Word.",
    objectives: [
      "Crop an image to improve its composition, and crop to a shape",
      "Adjust brightness, contrast, and color to make an image usable",
      "Compress images to keep file size manageable",
      "Judge when a picture style helps and when it distracts"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/IsrRcnXoY4M",
    sections: [
      {
        heading: "Cropping is editing, not trimming",
        blocks: [
          {
            type: "scenario",
            role: "You are building a staff directory at Lakeside Medical Associates.",
            text: "Eleven staff photos arrive from eleven different phones. Some are portrait, some landscape, some show the whole waiting room with a person somewhere in it. Dropped into the directory as-is, they make the page look like a scrapbook. The document is going to new patients.",
            task: "Crop and adjust the photos so they read as one consistent set."
          },
          {
            type: "paragraph",
            text: "Cropping serves composition, not just size. Cropping every headshot to the same aspect ratio and framing each face in roughly the same position makes eleven unrelated photos read as one deliberate set. Resizing alone cannot do that — a wide photo scaled down is still a wide photo of a waiting room."
          },
          {
            type: "paragraph",
            text: "Compression is the practical companion. A modern phone photo can be several megabytes; eleven of them produce a document too large to email. Picture Format > Compress Pictures reduces resolution to what the output actually needs. Use 220 ppi for something that will be printed, 150 ppi for on-screen reading, and 96 ppi for email. Always uncheck 'Apply only to this picture' when you want the whole document reduced."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Cropping hides the cropped-away area; it does not delete it by default. Anyone who receives the file can drag the crop handles back out and reveal what you removed. If you cropped to hide something — another patient in the background, a name badge, a screen with data on it — you must also run Compress Pictures with 'Delete cropped areas of pictures' checked. Otherwise you have concealed it visually while still shipping the pixels."
          },
          {
            type: "tip",
            text: "Crop to Shape (Crop dropdown > Crop to Shape) trims the image to a circle or rounded rectangle in one step. Circular headshots are a quick, reliable way to make photos of mixed quality look coordinated."
          }
        ]
      },
      {
        heading: "Crop out what does not belong",
        blocks: [
          {
            type: "paragraph",
            text: "Cropping trims the edges of a picture without shrinking what is left."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select the picture and go to Picture Format › Crop.",
              "Thick black crop handles appear on the edges and corners. Drag a handle inward to hide that part of the picture.",
              "Drag the picture itself, inside the crop frame, to choose which part shows.",
              "Click Crop again, or press Esc, to finish."
            ]
          },
          {
            type: "paragraph",
            text: "The arrow under the Crop button offers two shortcuts. **Aspect Ratio** crops to a fixed shape such as 1:1 (square) or 4:3, so a set of photos can match. **Crop to Shape** trims the picture to any shape, such as a circle or rounded rectangle. For a perfect circle, crop to a 1:1 aspect ratio first, then crop to the Oval shape."
          },
          {
            type: "paragraph",
            text: "Cropped areas are only hidden until you compress the picture, so you can always crop again to bring them back."
          }
        ]
      },
      {
        heading: "Remove a background",
        blocks: [
          {
            type: "paragraph",
            text: "For a picture of an object on a plain background, Word can cut the background away."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select the picture and go to Picture Format › Remove Background.",
              "Word colors the parts it plans to remove magenta.",
              "Use Mark Areas to Keep and Mark Areas to Remove to draw over anything it got wrong.",
              "Click Keep Changes."
            ]
          }
        ]
      },
      {
        heading: "Adjust brightness, color and sharpness",
        blocks: [
          {
            type: "paragraph",
            text: "The Adjust group on the Picture Format tab fixes most problems with a photo taken on a phone:"
          },
          {
            type: "table",
            columns: [
              "Button",
              "What it changes",
              "Use it when"
            ],
            rows: [
              [
                "Corrections",
                "Sharpness, brightness and contrast",
                "A photo is too dark, washed out or slightly blurry"
              ],
              [
                "Color",
                "Saturation, color tone and recoloring",
                "Colors look too cold or too strong, or every picture should match a brand color"
              ],
              [
                "Transparency",
                "How see-through the picture is",
                "Placing a faint picture behind text"
              ],
              [
                "Artistic Effects",
                "Filters such as pencil sketch or blur",
                "Decoration only. Use sparingly in business documents."
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Each gallery previews its options as you point at them. The bottom of each gallery has an Options link for exact percentages."
          }
        ]
      },
      {
        heading: "Borders and picture styles",
        blocks: [
          {
            type: "paragraph",
            text: "**Picture Border** in the Picture Styles group adds an outline. Choose a color first, then Weight for the thickness and Dashes for the line style."
          },
          {
            type: "paragraph",
            text: "**Picture Styles** applies a ready-made look in one click, such as a white frame with a shadow or a rounded, soft-edged corner. Point at each style to preview it. Apply the same style to every picture of the same kind so a document looks consistent."
          },
          {
            type: "paragraph",
            text: "**Picture Effects** adds shadow, reflection, glow, soft edges, bevel or 3-D rotation one at a time."
          },
          {
            type: "paragraph",
            text: "To undo everything at once, use Reset Picture in the Adjust group. Reset Picture & Size also restores the original size and removes cropping."
          }
        ]
      },
      {
        heading: "Compress pictures to shrink the file",
        blocks: [
          {
            type: "paragraph",
            text: "Photos from modern phones are often much larger than a document needs, which makes files slow to open and too big to email."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select any picture and go to Picture Format › Compress Pictures.",
              "Clear Apply only to this picture to compress every picture in the document.",
              "Check Delete cropped areas of pictures to throw away what you cropped out. You will not be able to bring it back.",
              "Choose a resolution. Print (220 ppi) is enough for printed documents, Web (150 ppi) for screens, and E-mail (96 ppi) for the smallest file.",
              "Click OK."
            ]
          },
          {
            type: "tip",
            text: "Compress a copy, not your only version, if the pictures might be printed large later. Compression cannot add back the detail it removes."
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
            prompt: "Match each problem to the button that fixes it.",
            items: [
              { id: "a", text: "The photo is too dark or slightly blurry", match: "Corrections" },
              { id: "b", text: "The colors look too cold or too strong", match: "Color" },
              { id: "c", text: "You need a faint picture behind the text", match: "Transparency" },
              { id: "d", text: "Part of the photo doesn't belong", match: "Crop" },
              { id: "e", text: "The document file is too large to email", match: "Compress Pictures" },
            ],
            explanation: "Cropping removes what doesn't belong. Compressing makes the file smaller after you have finished cropping.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What tool would you use to remove the outer edge of an image?",
            options: [
              "Corrections",
              "Artistic Effects",
              "Crop",
              "Picture Styles"
            ],
            correctIndex: 2,
            explanation: "Crop trims away the outer parts of an image so you keep only the region you want. Note that by default Word hides rather than discards the cropped area — use Compress Pictures with 'Delete cropped areas' to remove it for good.",
            optionRationales: [
              "Corrections adjusts sharpness, brightness, and contrast. It changes how the existing image looks, not how much of it is visible.",
              "Artistic Effects applies stylized filters such as pencil sketch or blur. It restyles the whole image rather than trimming it.",
              "Correct. Crop removes the outer edges of the image, letting you keep only the part you want to show.",
              "Picture Styles apply frames, shadows, and borders around the image. They decorate the edge rather than remove it."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file. It holds three pictures for a staff spotlight page."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Crop the first picture to a 1:1 aspect ratio, then crop it to an Oval so it becomes a circle.",
          "Remove the plain background from the second picture so only the object is left.",
          "The third picture is too dark. Use Corrections to brighten it, then use Color to lower the saturation so it matches the other two.",
          "Give the first and third pictures the same 3-point dark blue border.",
          "Try two Artistic Effects on the second picture, then use Reset Picture to remove them.",
          "Apply one picture style to all three pictures so they look like a set.",
          "Note the file size of the practice file. Compress every picture to Web (150 ppi) with cropped areas deleted, save, and compare the new file size."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Staff Spotlight.docx",
        url: "/practice/word/formatting-pictures/Lakeside%20Staff%20Spotlight.docx"
      }
    ]
  },
  {
    slug: "shapes",
    title: "Shapes",
    description: "Learn how to insert, resize, rotate, reorder, and format shapes in Microsoft Word, including fill, outline, styles, and special effects.",
    objectives: [
      "Insert and resize shapes, and constrain proportions while drawing",
      "Add and format text inside a shape",
      "Apply fills, outlines, and effects consistently across several shapes",
      "Understand stacking order and how it affects what is visible"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/k6L4juZXAg8",
    sections: [
      {
        heading: "Shapes are for showing relationships",
        blocks: [
          {
            type: "scenario",
            role: "You are documenting the referral process at Lakeside Medical Associates.",
            text: "The referral workflow has six steps and two decision points. Written as a paragraph, it takes four readings to follow. Drawn as six boxes with arrows and two diamonds, it takes about eight seconds — and new staff stop asking which form goes where.",
            task: "Use shapes to make a process visible instead of describing it."
          },
          {
            type: "paragraph",
            text: "A diagram earns its place when the relationship between things is the point. A sequence, a hierarchy, a decision with branches — these are genuinely hard to hold in your head from prose and immediately obvious as a drawing. A shape added because the page looked plain earns nothing and costs the reader attention."
          },
          {
            type: "paragraph",
            text: "Text goes directly inside a shape: click the shape and start typing. There is no need to lay a separate text box over it, and doing so creates two objects that must be moved together and inevitably drift apart. Text typed inside the shape moves with it, wraps within it, and stays centered automatically."
          },
          {
            type: "table",
            caption: "Conventional shape meanings in a process diagram",
            columns: [
              "Shape",
              "Means",
              "Example"
            ],
            rows: [
              [
                "Rectangle",
                "A step or action",
                "Verify insurance eligibility"
              ],
              [
                "Diamond",
                "A decision with branches",
                "Referral requires prior authorization?"
              ],
              [
                "Rounded rectangle / oval",
                "Start or end point",
                "Referral received"
              ],
              [
                "Arrow",
                "Flow from one step to the next",
                "Connects each step in order"
              ],
              [
                "Parallelogram",
                "Input or output — a document or form",
                "Completed referral form"
              ]
            ]
          },
          {
            type: "tip",
            text: "Hold Shift while drawing to constrain proportions — a perfect circle from the oval tool, a true square from the rectangle, or a straight line locked to 15-degree increments. Hold Ctrl while dragging an existing shape to duplicate it, which is the fastest way to build six identical process boxes."
          }
        ]
      },
      {
        heading: "Draw a shape",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to Insert › Shapes and choose a shape from the gallery: lines, rectangles, basic shapes, arrows, flowchart symbols, callouts and more.",
              "Click and drag on the page to draw it. Hold Shift while you drag for a perfect square or circle, or a perfectly straight line.",
              "Release the mouse. The shape stays selected and the Shape Format tab appears."
            ]
          },
          {
            type: "paragraph",
            text: "To draw several shapes in a flowchart or diagram, start with Insert › Shapes › New Drawing Canvas. Shapes on a canvas move together and stay in place while you edit the text around them."
          }
        ]
      },
      {
        heading: "Put text in a shape",
        blocks: [
          {
            type: "paragraph",
            text: "Select the shape and start typing. The text is centered in the shape. Format it like any other text with the Home tab. If the text does not fit, make the shape larger, or right-click it, choose Format Shape, and under Text Options › Text Box choose Resize shape to fit text."
          }
        ]
      },
      {
        heading: "Resize, rotate and reshape",
        blocks: [
          {
            type: "list",
            items: [
              "Drag a sizing handle to resize. Hold Shift on a corner handle to keep the proportions.",
              "Drag the curved rotation arrow to turn the shape.",
              "Some shapes have a small yellow handle. Drag it to change the shape's form, such as how round the corners of a rounded rectangle are, or how wide the head of an arrow is.",
              "To swap a shape for a different one without losing its text and formatting, go to Shape Format › Edit Shape › Change Shape."
            ]
          }
        ]
      },
      {
        heading: "Fill, outline and effects",
        blocks: [
          {
            type: "paragraph",
            text: "The Shape Styles group on the Shape Format tab controls a shape's look."
          },
          {
            type: "list",
            items: [
              "**Shape Styles** gallery: a coordinated fill, outline and effect in one click. Styles follow the document's theme colors.",
              "**Shape Fill:** a solid color, a picture, a gradient or a texture. No Fill makes the inside see-through.",
              "**Shape Outline:** the border's color, weight and dashes. No Outline removes it.",
              "**Shape Effects:** shadow, reflection, glow, soft edges, bevel and 3-D rotation."
            ]
          },
          {
            type: "paragraph",
            text: "Once one shape looks right, right-click it and choose Set as Default Shape. Every new shape you draw in that document will start with the same formatting."
          }
        ]
      },
      {
        heading: "Stack shapes in order",
        blocks: [
          {
            type: "paragraph",
            text: "When shapes overlap, the one drawn last sits on top. To change the order, select a shape and use the Arrange group on the Shape Format tab: Bring Forward moves it up one layer, Bring to Front moves it to the top, and Send Backward and Send to Back move it down. The Align, Order and Group lesson covers arranging many shapes at once."
          }
        ]
      },
      {
        heading: "Connect shapes with lines",
        blocks: [
          {
            type: "paragraph",
            text: "Lines and arrows from the Shapes gallery can snap to a shape. As you start or end a line on a shape, small gray connection points appear on its edges. Release on one of them and the line stays connected when you move the shape. Connected lines are what keep a flowchart tidy when you rearrange it."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Read a flowchart",
            prompt: "Match each flowchart shape to what it means.",
            items: [
              { id: "a", text: "Rectangle", match: "A step or action" },
              { id: "b", text: "Diamond", match: "A decision with branches" },
              { id: "c", text: "Rounded rectangle or oval", match: "The start or end point" },
              { id: "d", text: "Arrow", match: "The flow from one step to the next" },
              { id: "e", text: "Parallelogram", match: "An input or output, such as a form" },
            ],
            explanation: "Use the same shape for the same meaning every time, so anyone reading the chart knows how to follow it.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What must you do to add text inside a shape in Word?",
            options: [
              "Insert a text box first, then place it over the shape",
              "Click the shape and start typing",
              "Use the Insert > Text > Text Box command",
              "Right-click the shape and select Add Text from a dialog box"
            ],
            correctIndex: 1,
            explanation: "Shapes accept text directly — select the shape and type. The text becomes part of the shape, so it moves, resizes, and rotates with it. Overlaying a separate text box creates two objects that will eventually separate.",
            optionRationales: [
              "This works visually but creates two independent objects. Move the shape and the text box stays behind, which is why the approach falls apart in any document that gets edited.",
              "Correct. Click the shape and type — the text belongs to the shape and travels with it.",
              "That command inserts a standalone text box, which is a different object. It is the right tool for free-floating text, not for labeling a shape.",
              "Right-clicking a shape does offer Add Text on the context menu, but it opens no dialog — and simply clicking and typing achieves the same thing in one step."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Draw a simple flowchart for how a patient's prescription refill request moves through the office. Start a new blank document."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Insert a drawing canvas.",
          "Draw four rounded rectangles for these steps: Request received, Check the details, Approve or schedule, Tell the patient. Hold Shift while you draw the first one.",
          "Type the step names into the shapes.",
          "Format the first shape with a fill, outline and shadow you like, then set it as the default shape. Draw one more rectangle to check that it picks up the formatting, then delete it.",
          "Change the third shape to a Diamond, the flowchart symbol for a decision, without retyping its text.",
          "Connect the shapes in order with arrows that snap to the connection points. Move one shape and confirm the arrow follows.",
          "Use the yellow handle to make the corners of the first and last shapes rounder.",
          "Draw a large light gray rectangle behind everything as a background panel. Send it to the back."
        ]
      }
    ]
  },
  {
    slug: "text-boxes",
    title: "Text Boxes",
    description: "Learn how to insert built-in text boxes, draw custom text boxes, resize, move, format, apply styles, and change shapes in Microsoft Word.",
    objectives: [
      "Insert built-in and custom text boxes and position them precisely",
      "Format text box fills, borders, and internal margins",
      "Explain when a text box is the right tool and when a table or paragraph is better",
      "Keep text boxes accessible for screen reader users"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/jev_i7r2h8w",
    sections: [
      {
        heading: "A text box breaks text out of the flow",
        blocks: [
          {
            type: "scenario",
            role: "You are designing a patient information sheet at Lakeside Medical Associates.",
            text: "The sheet needs a bordered box in the margin holding the after-hours number, visible no matter which paragraph a patient is reading. Ordinary paragraphs cannot do that — they sit in the flow and move as text is added above them.",
            task: "Use a text box to place content precisely, and know when not to reach for one."
          },
          {
            type: "paragraph",
            text: "A text box is a container that floats independently of the main text flow, so you can put words anywhere on the page — in a margin, over an image, in a sidebar. That independence is the whole point, and also the reason to be careful with it."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Screen readers may read text boxes out of order, or skip them entirely, because they sit outside the main document flow. Never put essential information only in a text box. If the after-hours number matters, it also belongs in the body text — the box is emphasis, not the sole delivery mechanism. Run Review > Check Accessibility before distributing any document that uses text boxes heavily."
          },
          {
            type: "table",
            columns: [
              "You want",
              "Use",
              "Why"
            ],
            rows: [
              [
                "A pull quote or sidebar",
                "Text box",
                "Needs to sit outside the flow, in a fixed place"
              ],
              [
                "Aligned rows and columns of data",
                "Table",
                "Tables handle alignment and stay accessible"
              ],
              [
                "An indented block quotation",
                "Paragraph with indents",
                "Stays in the flow and in the reading order"
              ],
              [
                "A label over a screenshot",
                "Text box, In Front of Text",
                "Must sit on top of an image at an exact spot"
              ]
            ]
          },
          {
            type: "tip",
            text: "Right-click a text box and choose Format Shape > Text Options > Text Box to set internal margins. The default padding is often too tight when you add a border — a little breathing room between the border and the text is most of what makes a box look professional rather than cramped."
          }
        ]
      },
      {
        heading: "When to use a text box",
        blocks: [
          {
            type: "paragraph",
            text: "A text box holds text that sits apart from the main flow of the document: a sidebar, a pull quote, a label on a diagram, or a box of contact details in the margin. If the text is simply part of the reading order, a regular paragraph, a bordered paragraph, or a table is easier for everyone to edit and easier for screen readers to follow."
          }
        ]
      },
      {
        heading: "Insert a built-in text box",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to Insert › Text Box.",
              "Choose a design from the gallery, such as Simple Text Box or a sidebar. Word places it on the page with placeholder text.",
              "Click the placeholder text and type your own. It is selected already, so typing replaces it."
            ]
          }
        ]
      },
      {
        heading: "Draw your own text box",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Go to Insert › Text Box › Draw Text Box.",
              "Drag on the page to draw the box.",
              "Type inside it."
            ]
          }
        ]
      },
      {
        heading: "Move and resize",
        blocks: [
          {
            type: "paragraph",
            text: "Point at the edge of the text box until the pointer turns into a four-headed arrow, then drag to move the box. Drag a sizing handle to resize it. Like a picture, a text box has a Layout Options button for text wrapping and the same position presets under Shape Format › Position."
          }
        ]
      },
      {
        heading: "Format the box",
        blocks: [
          {
            type: "paragraph",
            text: "Select the box by clicking its edge, then use the Shape Format tab:"
          },
          {
            type: "list",
            items: [
              "**Shape Styles, Shape Fill, Shape Outline and Shape Effects** work the same way they do for shapes.",
              "**Text Direction** turns the text sideways, useful for a label along a page edge.",
              "**Align Text** sets the text to the top, middle or bottom of the box.",
              "**Edit Shape › Change Shape** turns the box into another shape, such as a rounded rectangle or a callout."
            ]
          },
          {
            type: "paragraph",
            text: "For the space between the text and the box's edge, right-click the box and choose Format Shape. Under Text Options › Text Box, set the left, right, top and bottom margins, and choose whether the shape should resize to fit the text."
          }
        ]
      },
      {
        heading: "Flow text from one box to another",
        blocks: [
          {
            type: "paragraph",
            text: "For a newsletter story that continues in another spot, you can link text boxes so overflowing text moves to the next box."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Draw both text boxes. The second must be empty.",
              "Select the first box and go to Shape Format › Create Link. The pointer turns into a small pitcher.",
              "Click inside the second box."
            ]
          },
          {
            type: "paragraph",
            text: "Text that does not fit in the first box now continues in the second. Break Link undoes the connection."
          }
        ]
      },
      {
        heading: "Make text boxes accessible",
        blocks: [
          {
            type: "paragraph",
            text: "Screen readers may read floating text boxes out of order, or skip them. If a text box holds something every reader needs, such as an emergency phone number, also include that information in the main text. Run Review › Check Accessibility before you share the document; it flags objects that are not in line with text."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Text box or something else?",
            prompt: "Match what you want to the right tool.",
            items: [
              { id: "a", text: "A pull quote or sidebar", match: "A text box" },
              { id: "b", text: "Rows and columns of data", match: "A table" },
              { id: "c", text: "An indented quotation", match: "A paragraph with indents" },
              { id: "d", text: "A label on top of a screenshot", match: "A text box set to In Front of Text" },
            ],
            explanation: "A text box takes text out of the normal reading order. Use one only when the text truly needs to sit apart from the rest.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is the purpose of a text box in Word?",
            options: [
              "To insert a table with formatted cells",
              "To apply a border to a paragraph",
              "To place text anywhere on the page, independent of the main text flow",
              "To create a hyperlink around a block of text"
            ],
            correctIndex: 2,
            explanation: "A text box floats independently of the main text flow, so you can position words anywhere on the page — a margin, a sidebar, or on top of an image. That independence is exactly why screen readers may miss it, so never let a text box be the only place important information appears.",
            optionRationales: [
              "Tables organize content into rows and columns within the text flow. That is a different tool with different behavior.",
              "Paragraph borders (Home > Borders) put a box around a paragraph while it stays in the flow. Useful, but it cannot be positioned freely.",
              "Correct. A text box floats independently of the text flow, so it can be placed anywhere on the page.",
              "Hyperlinks are created with Ctrl+K on selected text. A text box is a container, not a linking tool."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice file, an information sheet that needs two boxes of highlighted information."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Insert a built-in sidebar text box and move the \"Before you arrive\" tips from the main text into it. Delete them from the main text afterward.",
          "Draw a custom text box at the bottom of the page for the office phone number and hours.",
          "Give the custom box a light fill, a 1.5-point outline in a theme color, and 0.2-inch internal margins on every side.",
          "Set the custom box so it resizes to fit its text, then add one more line and watch it grow.",
          "Draw two small empty text boxes side by side. Paste the long \"Our story\" paragraph into the first box, then link the two boxes so the text continues in the second one.",
          "Change the shape of the custom box to a rounded rectangle.",
          "Run Check Accessibility and write down what it says about your text boxes. Then make sure the phone number also appears in the main text."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Visit Information Sheet.docx",
        url: "/practice/word/text-boxes/Lakeside%20Visit%20Information%20Sheet.docx"
      }
    ]
  },
  {
    slug: "align-order-group",
    title: "Align, Order & Group Objects",
    description: "Learn how to align objects, distribute spacing, change object order, flip images, group items, and use the Selection Pane in Microsoft Word.",
    objectives: [
      "Align and distribute multiple objects precisely instead of by eye",
      "Control stacking order with Bring Forward and Send Backward",
      "Use the Selection pane to find and select objects that are hidden behind others",
      "Group objects so they move and scale as a unit"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/zycZQmSaZH4",
    sections: [
      {
        heading: "Aligning by eye is why layouts look almost right",
        blocks: [
          {
            type: "scenario",
            role: "You are finishing the referral workflow diagram at Lakeside Medical Associates.",
            text: "Six process boxes, positioned by dragging. On screen at 100% they look fine. Printed and pinned by the front desk, three of them are visibly two millimetres out of line, and the diagram reads as sloppy — which is what people then assume about the process it describes.",
            task: "Use the alignment tools so the layout is actually correct rather than approximately correct."
          },
          {
            type: "paragraph",
            text: "Human eyes are good at detecting misalignment and bad at preventing it. Select several objects, then Shape Format > Align > Align Left, and Word puts every left edge on precisely the same coordinate. Align > Distribute Horizontally makes the gaps between them mathematically equal. Both take one click and are exact in a way dragging never is."
          },
          {
            type: "paragraph",
            text: "Grouping is the follow-up. Once a diagram is aligned, select every piece and choose Shape Format > Group > Group (Picture Format > Group for pictures) to join them into a single object. From then on, moving or resizing the group preserves every internal relationship. Without grouping, moving a six-box diagram means moving six objects and re-aligning them at the destination."
          },
          {
            type: "tip",
            text: "The Selection pane (Home > Select > Selection Pane, or Alt+F10) lists every object on the page. It is the only practical way to select something completely hidden behind another object, and you can rename entries — 'Step 3 box' rather than 'Rectangle 47' — which makes a complex diagram far easier to maintain."
          },
          {
            type: "worked-example",
            title: "Turning six dragged boxes into a clean diagram",
            task: "Take six roughly positioned process boxes and make them exactly aligned, evenly spaced, and movable as one object.",
            steps: [
              {
                move: "Click the first box, then Shift+click the other five.",
                why: "Shift+click adds to a selection rather than replacing it. Every alignment command works on the current selection, so getting all six selected is the prerequisite for everything that follows."
              },
              {
                move: "Shape Format > Align > Align Left.",
                why: "Word moves every selected object so its left edge sits at the leftmost edge in the selection. This is exact to the pixel, which is the difference between a diagram that looks intentional and one that looks hand-placed."
              },
              {
                move: "Shape Format > Align > Distribute Vertically.",
                why: "This equalizes the vertical gaps between all six. Distribution needs at least three objects to be meaningful, and it fixes the uneven spacing that dragging always produces."
              },
              {
                move: "With all six still selected, choose Shape Format > Group > Group.",
                why: "The diagram becomes one object. It can now be moved, resized, or wrapped as a unit without any internal drift. Shape Format > Group > Ungroup separates the pieces again when you need to edit an individual box."
              }
            ],
            result: "A precisely aligned, evenly distributed diagram that behaves as a single object.",
            takeaway: "Align, distribute, then group. Three commands convert an approximate layout into an exact one, and stop it from degrading the next time someone edits the page."
          }
        ]
      },
      {
        heading: "Select several objects at once",
        blocks: [
          {
            type: "paragraph",
            text: "Click the first shape or picture, then hold Shift and click each of the others. When the objects are hard to click because they overlap, open the Selection pane (described below) and Ctrl+click their names."
          },
          {
            type: "paragraph",
            text: "Pictures must use a floating wrapping setting, not In Line with Text, before they can be aligned, layered or grouped with other objects."
          }
        ]
      },
      {
        heading: "Align objects to each other",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the objects.",
              "Go to Shape Format (or Picture Format) › Align.",
              "At the bottom of the menu, choose Align Selected Objects to line them up with each other, or Align to Margin or Align to Page to line them up with the page.",
              "Choose an alignment:"
            ]
          },
          {
            type: "table",
            columns: [
              "Command",
              "Lines up"
            ],
            rows: [
              [
                "Align Left, Center, Right",
                "The left edges, the centers, or the right edges, in a vertical line"
              ],
              [
                "Align Top, Middle, Bottom",
                "The top edges, the middles, or the bottom edges, in a horizontal row"
              ]
            ]
          }
        ]
      },
      {
        heading: "Space objects evenly",
        blocks: [
          {
            type: "paragraph",
            text: "Distribute Horizontally and Distribute Vertically, at the bottom of the Align menu, make the gaps between three or more objects equal. Line the objects up first, then distribute them."
          },
          {
            type: "tip",
            text: "Align and distribute are more accurate than dragging by eye. A gap that looks even on screen can be visibly uneven once it is printed."
          }
        ]
      },
      {
        heading: "Rotate and flip",
        blocks: [
          {
            type: "paragraph",
            text: "Arrange › Rotate turns an object 90 degrees right or left, or flips it vertically or horizontally. Flipping is the quick way to turn an arrow around without redrawing it."
          }
        ]
      },
      {
        heading: "Bring forward and send backward",
        blocks: [
          {
            type: "paragraph",
            text: "Overlapping objects sit in layers. Use these commands in the Arrange group:"
          },
          {
            type: "list",
            items: [
              "**Bring Forward / Bring to Front:** up one layer, or all the way to the top.",
              "**Send Backward / Send to Back:** down one layer, or all the way to the bottom.",
              "**Bring in Front of Text / Send Behind Text:** set the object's layer relative to the document's text."
            ]
          }
        ]
      },
      {
        heading: "Use the Selection pane",
        blocks: [
          {
            type: "paragraph",
            text: "Arrange › Selection Pane lists every object on the page. The top of the list is the top layer."
          },
          {
            type: "list",
            items: [
              "Click a name to select that object, even if it is hidden behind others.",
              "Drag names up or down to change the layering.",
              "Click the eye icon beside a name to hide or show that object while you work.",
              "Double-click a name to rename it. Names like \"Step 1\" or \"Logo\" are easier to work with than \"Rectangle 7\"."
            ]
          }
        ]
      },
      {
        heading: "Group objects",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the objects.",
              "Go to Arrange › Group › Group."
            ]
          },
          {
            type: "paragraph",
            text: "The objects now move, resize and copy as one. You can still click inside the group to select and format a single member. To separate them, select the group and choose Group › Ungroup."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Line up three logos",
            prompt: "Put the steps in order to line up three logos and keep them together.",
            items: [
              { id: "a", text: "Click the first logo, then Shift+click the other two" },
              { id: "b", text: "Choose Align > Align Middle" },
              { id: "c", text: "Choose Align > Distribute Horizontally" },
              { id: "d", text: "Choose Group so they move as one object" },
            ],
            explanation: "Select everything first, align it, space it evenly, then group it so a later move can't knock it out of line.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What does grouping multiple objects do in Word?",
            options: [
              "Locks the objects so they cannot be moved",
              "Merges their fill colors together",
              "Applies the same style to all selected objects",
              "Lets you move and resize them together as one unit"
            ],
            correctIndex: 3,
            explanation: "Grouping combines several objects into one, so moving, resizing, or rotating the group applies to everything inside it and preserves the relationships between the pieces. Group > Ungroup separates them again.",
            optionRationales: [
              "Grouping does not lock anything — the group moves freely. You are thinking of 'Fix position on page,' which is a layout option rather than grouping.",
              "Grouping leaves every object's fill exactly as it was. It changes how they are selected and moved, not how they look.",
              "Grouping applies no formatting at all. To style several objects identically, select them all and apply the style, which is a separate operation.",
              "Correct. The objects behave as a single unit, so the diagram keeps its internal alignment wherever you move it."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Start a new blank document and build a small waiting room sign out of shapes."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Draw five shapes of different sizes anywhere on the page: a large rectangle, three small circles and a text box with the words \"Lakeside Safety First\".",
          "Open the Selection pane and rename the shapes Background, Dot 1, Dot 2, Dot 3 and Title.",
          "Align the three dots to their middles, then distribute them horizontally.",
          "Center the title text box over the background using Align Center and Align Middle with Align Selected Objects.",
          "The background covers everything. Send it to the back.",
          "Draw an arrow pointing left, then flip it so it points right.",
          "Hide Dot 2 with the Selection pane, then show it again.",
          "Group everything except the arrow, then move the group to the center of the page with Align to Page. Ungroup it and regroup it to practice both commands."
        ]
      }
    ]
  }
];
