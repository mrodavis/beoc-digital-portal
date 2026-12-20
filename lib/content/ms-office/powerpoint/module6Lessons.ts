import { Lesson } from "@/types/lesson";

export const powerpointModule6Lessons: Lesson[] = [
  {
    slug: "applying-transitions",
    title: "Applying Slide Transitions",
    description: "Learn how to add visual effects between slides, preview transitions, and control timing in PowerPoint.",
    objectives: [
      "Apply transitions and control their duration",
      "Explain the difference between a transition and an animation",
      "Choose transitions that support rather than distract",
      "Apply a consistent transition across a whole deck"
    ],
    duration: "9 min",
    videoUrl: "https://www.youtube.com/embed/HprSDm6JSo0",
    sections: [
      {
        heading: "Restraint is the whole skill here",
        blocks: [
          {
            type: "scenario",
            role: "You present to the board at Lakeside Medical Associates.",
            text: "You give each slide a different transition — one spins, one checkerboards, one flips in three dimensions. The board remembers the effects and not a single figure. Each transition also adds a second and a half, which across forty slides is a minute of watching animation.",
            task: "Use one subtle transition throughout, or none at all."
          },
          {
            type: "paragraph",
            text: "A transition is the effect between slides; an animation is the effect applied to an object on a slide. Both cost attention, and attention is the scarcest thing in a presentation."
          },
          {
            type: "paragraph",
            text: "The working guidance is: pick one subtle transition — Fade or Push — apply it to every slide with Apply To All, and set the duration to around 0.5 seconds. Consistency makes the transition invisible, which is exactly what you want. Anything the audience notices is competing with your content."
          },
          {
            type: "tip",
            text: "Reserve a distinct transition for genuine structural breaks — the move from one section to the next. Used sparingly it becomes a signal that the topic is changing, which is real communication rather than decoration."
          }
        ]
      },
      {
        heading: "Transitions and animations are different",
        blocks: [
          {
            type: "paragraph",
            text: "A **transition** is the effect between one slide and the next. An **animation** moves an object on a slide, such as a bullet appearing or a shape spinning. Transitions are set on the Transitions tab, animations on the Animations tab. A small star beside a thumbnail means the slide has a transition or animation."
          }
        ]
      },
      {
        heading: "Apply a transition",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the slide in the thumbnail pane. Select several to change them at once.",
              "Go to the Transitions tab and click a transition in the gallery. PowerPoint plays a preview.",
              "Click the More arrow to see all of them, grouped as Subtle, Exciting and Dynamic Content."
            ]
          },
          {
            type: "paragraph",
            text: "Click Preview at the left of the tab to see it again."
          }
        ]
      },
      {
        heading: "Effect options, duration and sound",
        blocks: [
          {
            type: "list",
            items: [
              "**Effect Options** changes the direction or style, such as a Push from the right or from the bottom.",
              "**Duration**, in the Timing group, sets how long the transition takes in seconds. Shorter feels crisper; 0.5 to 1 second is plenty for most decks.",
              "**Sound** adds a sound effect. Leave it at No Sound for nearly every business presentation."
            ]
          }
        ]
      },
      {
        heading: "Use one transition for the whole deck",
        blocks: [
          {
            type: "paragraph",
            text: "After setting a transition, duration and timing on one slide, click Apply To All. One quiet transition throughout, such as Fade, looks deliberate. A different effect on every slide pulls attention from your content, and the time adds up. A different transition is best saved for a real change, such as the start of a new section."
          }
        ]
      },
      {
        heading: "Advance slides automatically",
        blocks: [
          {
            type: "paragraph",
            text: "Under Advance Slide in the Timing group:"
          },
          {
            type: "list",
            items: [
              "**On Mouse Click** waits for you. It is on by default.",
              "**After** moves on automatically after the number of seconds you set."
            ]
          },
          {
            type: "paragraph",
            text: "Self-running decks, such as a lobby display, need After on every slide. Leave both checked if you want the option to click ahead early."
          }
        ]
      },
      {
        heading: "Morph",
        blocks: [
          {
            type: "paragraph",
            text: "In Microsoft 365, the Morph transition animates objects from their position on one slide to their position on the next. Duplicate a slide, move, resize or recolor objects on the copy, and apply Morph to the second slide. PowerPoint creates the movement between them. It is an easy way to show change without building animations by hand."
          }
        ]
      },
      {
        heading: "Remove a transition",
        blocks: [
          {
            type: "paragraph",
            text: "Select the slide and choose None at the start of the gallery. To remove transitions from every slide, choose None and click Apply To All."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Restraint or distraction?",
            prompt: "Sort each transition choice for a staff training deck.",
            buckets: [
              { id: "good", label: "Restrained" },
              { id: "bad", label: "Distracting" },
            ],
            items: [
              { id: "a", text: "One subtle Fade for every slide", bucket: "good" },
              { id: "b", text: "A different transition on every slide", bucket: "bad" },
              { id: "c", text: "Morph to zoom into one part of a diagram", bucket: "good" },
              { id: "d", text: "A sound effect on every slide change", bucket: "bad" },
              { id: "e", text: "A short duration, under a second", bucket: "good" },
            ],
            explanation: "Restraint is the whole skill. Pick one simple transition for the deck and save effects for slides where motion has a purpose.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is a slide transition?",
            options: [
              "An animation that moves text onto a slide",
              "A sound effect that plays during a presentation",
              "A visual effect that plays when moving from one slide to the next",
              "A way to hide certain slides during a presentation"
            ],
            correctIndex: 2,
            explanation: "A transition is the visual effect that plays as one slide replaces the next. Effects applied to objects on a single slide are animations, which are a separate tab.",
            optionRationales: [
              "That describes an animation, which applies to an object on a slide.",
              "Transitions can include a sound, but the transition itself is the visual effect between slides.",
              "Correct. A transition plays when moving from one slide to the next.",
              "Hiding slides is done with right-click > Hide Slide and is unrelated to transitions."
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
          "Apply the Fade transition to slide 1 with a duration of 0.75 seconds, then use Apply To All.",
          "Give the first slide of each section a Push transition from the bottom so new sections stand out. Preview each one.",
          "Set the two slides marked \"Lobby\" to advance automatically after 5 seconds while still allowing a click.",
          "Remove the transition from the closing slide.",
          "Duplicate slide 3, then on the copy move the highlighted shape to the other side of the slide and make it larger. Apply Morph to the copy and preview it.",
          "Run the slide show from the beginning and write one sentence about whether the transitions help or distract."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Waiting Room Slides.pptx",
        url: "/practice/powerpoint/applying-transitions/Lakeside%20Waiting%20Room%20Slides.pptx"
      }
    ]
  },
  {
    slug: "animating-text-and-objects",
    title: "Animating Text and Objects",
    description: "Learn how to apply animation effects to text and objects, customize timing, use the Animation Pane, and control the order animations play.",
    objectives: [
      "Apply entrance, emphasis, and exit animations",
      "Control animation order and start timing",
      "Use the Animation Pane to manage a sequence",
      "Judge when animation clarifies and when it distracts"
    ],
    duration: "11 min",
    videoUrl: "https://www.youtube.com/embed/0XMDKcUcuEA",
    sections: [
      {
        heading: "Animate to control attention, not to decorate",
        blocks: [
          {
            type: "scenario",
            role: "You explain a four-stage process at Lakeside Medical Associates.",
            text: "All four stages appear at once and the audience reads ahead to stage four while you are still on stage one. Revealing each stage as you reach it keeps everyone with you — which is the one thing animation genuinely does well.",
            task: "Use animation to control when information arrives, and leave it alone otherwise."
          },
          {
            type: "paragraph",
            text: "The legitimate use of animation is sequencing: revealing points as you discuss them so the audience attends to the one you are on. Almost every other use costs attention without returning any."
          },
          {
            type: "table",
            caption: "Start timing options",
            columns: [
              "Setting",
              "Plays",
              "Use for"
            ],
            rows: [
              [
                "On Click",
                "When you click",
                "Revealing points at your own pace"
              ],
              [
                "With Previous",
                "At the same time as the previous animation",
                "Two elements that belong together"
              ],
              [
                "After Previous",
                "Automatically when the previous one finishes",
                "A self-running sequence with no clicking"
              ]
            ]
          },
          {
            type: "callout",
            variant: "info",
            text: "The Animation Pane (Animations > Animation Pane) lists every animation on the slide in order, with its trigger and duration. On any slide with more than two animations it is the only practical way to see and reorder the sequence — dragging entries in the pane is far easier than guessing from the numbered markers on the slide."
          }
        ]
      },
      {
        heading: "Why animate",
        blocks: [
          {
            type: "paragraph",
            text: "Animation is useful when it controls what the audience sees and when: revealing steps one at a time so nobody reads ahead, or drawing the eye to the one number that matters. Animation that only decorates gets in the way."
          }
        ]
      },
      {
        heading: "Kinds of animation",
        blocks: [
          {
            type: "table",
            columns: [
              "Kind",
              "Color in the gallery",
              "What it does"
            ],
            rows: [
              [
                "Entrance",
                "Green",
                "Brings an object onto the slide, such as Appear, Fade, Wipe or Fly In"
              ],
              [
                "Emphasis",
                "Yellow",
                "Draws attention to an object already showing, such as Pulse or Grow/Shrink"
              ],
              [
                "Exit",
                "Red",
                "Takes an object off the slide"
              ],
              [
                "Motion Paths",
                "Lines",
                "Moves an object along a path"
              ]
            ]
          }
        ]
      },
      {
        heading: "Apply an animation",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the object or placeholder.",
              "Go to the Animations tab and choose an effect from the gallery. PowerPoint previews it.",
              "Use Effect Options for the direction, and for text, the sequence: As One Object, All at Once, or By Paragraph, which reveals one bullet per click."
            ]
          },
          {
            type: "paragraph",
            text: "A small number appears beside each animated object showing its order."
          },
          {
            type: "paragraph",
            text: "To give an object a second animation, such as an entrance and later an emphasis, use Add Animation. Choosing from the main gallery replaces the existing animation instead."
          }
        ]
      },
      {
        heading: "Timing",
        blocks: [
          {
            type: "paragraph",
            text: "In the Timing group:"
          },
          {
            type: "table",
            columns: [
              "Setting",
              "Choices"
            ],
            rows: [
              [
                "Start",
                "On Click (waits for you), With Previous (at the same time as the one before), After Previous (as soon as the one before finishes)"
              ],
              [
                "Duration",
                "How long the effect takes"
              ],
              [
                "Delay",
                "How long to wait before it starts"
              ]
            ]
          }
        ]
      },
      {
        heading: "Manage animations in the Animation Pane",
        blocks: [
          {
            type: "paragraph",
            text: "Click Animation Pane to list every animation on the slide in order. From the pane you can:"
          },
          {
            type: "list",
            items: [
              "Drag items, or use Move Earlier and Move Later, to change the order.",
              "Click an item's arrow for Effect Options and Timing, including a Trigger that starts the animation when a particular object is clicked.",
              "Click Play From to preview from that point.",
              "Select an item and press Delete to remove its animation."
            ]
          }
        ]
      },
      {
        heading: "Copy animations with Animation Painter",
        blocks: [
          {
            type: "paragraph",
            text: "Select an animated object, click Animation Painter, then click another object to give it the same animation. Double-click Animation Painter to paint several objects in a row."
          }
        ]
      },
      {
        heading: "Animate a chart one part at a time",
        blocks: [
          {
            type: "paragraph",
            text: "Select a chart, apply an entrance animation such as Wipe, and choose Effect Options › By Category or By Series. The chart then builds one column group or one series at a time, so you can talk about each in turn."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Kinds of animation",
            prompt: "Match each animation type to what it does.",
            items: [
              { id: "a", text: "Entrance (green)", match: "Brings an object onto the slide" },
              { id: "b", text: "Emphasis (yellow)", match: "Draws attention to an object already showing" },
              { id: "c", text: "Exit (red)", match: "Takes an object off the slide" },
              { id: "d", text: "Motion Path", match: "Moves an object along a path" },
            ],
            explanation: "Animate to control attention: reveal one point at a time with On Click, so the audience stays with you.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which animation start setting causes an animation to play automatically after the previous one ends?",
            options: [
              "On Click",
              "With Previous",
              "After Previous",
              "Delayed Start"
            ],
            correctIndex: 2,
            explanation: "After Previous starts the animation automatically once the preceding one finishes, requiring no click. With Previous starts it simultaneously with the preceding animation instead.",
            optionRationales: [
              "On Click waits for you to click before playing.",
              "With Previous plays at the same time as the previous animation rather than after it.",
              "Correct. After Previous plays automatically once the preceding animation completes.",
              "There is no 'Delayed Start' option. Delay is a separate timing field applied to any of the three start settings."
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
          "On slide 2, make the four process shapes appear one at a time with Wipe from the left, each on its own click.",
          "Change the second, third and fourth shapes to start After Previous with a 0.5-second delay, so one click reveals the whole process in order. Decide which version works better for a live talk.",
          "Use Animation Painter to give the bulleted list on slide 3 the same entrance, then set it to appear By Paragraph.",
          "On slide 4, add a Pulse emphasis to the key number, set to play after the number appears.",
          "Make the chart on slide 5 build By Category.",
          "Open the Animation Pane on slide 2 and reorder one animation, then remove the animation from the slide title.",
          "Run the show and judge whether every animation earns its place. Remove any that do not."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Process Talk.pptx",
        url: "/practice/powerpoint/animating-text-and-objects/Lakeside%20Process%20Talk.pptx"
      }
    ]
  },
  {
    slug: "working-with-audio",
    title: "Working with Audio",
    description: "Learn how to insert audio files into your presentation, control playback settings, trim audio clips, and configure music to play across multiple slides.",
    objectives: [
      "Insert audio and control how it plays",
      "Set audio to continue across multiple slides",
      "Hide the audio icon during a show",
      "Consider accessibility when a presentation relies on sound"
    ],
    duration: "8 min",
    videoUrl: "https://www.youtube.com/embed/ML6aExRe4vQ",
    sections: [
      {
        heading: "Audio that stops at the slide boundary",
        blocks: [
          {
            type: "scenario",
            role: "You build a self-running display for the waiting room at Lakeside Medical Associates.",
            text: "You add background music to the first slide. It stops the moment the deck advances, because by default audio belongs to the slide it was inserted on.",
            task: "Configure audio playback so it behaves the way the presentation requires."
          },
          {
            type: "paragraph",
            text: "Select the audio icon and use the Playback tab. 'Play Across Slides' lets it continue as the deck advances; 'Loop until Stopped' repeats it; 'Hide During Show' removes the speaker icon from view. For a looping waiting-room display you generally want all three."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Never let audio be the only way information is conveyed. Deaf and hard-of-hearing viewers, and anyone watching with the sound off — which is most people in a waiting room — receive nothing. Any narration needs on-screen text carrying the same content. Music must be licensed for the use; commercial recordings are not free to play in a public waiting area."
          }
        ]
      },
      {
        heading: "When sound helps",
        blocks: [
          {
            type: "paragraph",
            text: "Sound can set a mood for a self-running display, carry narration for a deck people watch on their own, or play a short recording a speaker refers to. In a live talk, unexpected sound usually distracts. Remember that some viewers cannot hear audio; anything important in a recording should also be in text, such as the slide or the speaker notes."
          }
        ]
      },
      {
        heading: "Insert audio",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the slide where the sound should start.",
              "Go to Insert › Audio › Audio on My PC, choose a file and click Insert. Record Audio, in the same menu, records from your microphone instead.",
              "A speaker icon appears on the slide. Click it to see play controls and the Audio Format and Playback tabs."
            ]
          }
        ]
      },
      {
        heading: "Playback settings",
        blocks: [
          {
            type: "table",
            columns: [
              "Setting (Playback tab)",
              "What it does"
            ],
            rows: [
              [
                "Start",
                "In Click Sequence, Automatically, or When Clicked On (only when you click the icon)"
              ],
              [
                "Play Across Slides",
                "Keeps playing when the slide changes. Without it, audio stops at the next slide."
              ],
              [
                "Loop until Stopped",
                "Repeats until the show ends or the slide changes"
              ],
              [
                "Hide During Show",
                "Hides the speaker icon in Slide Show"
              ],
              [
                "Rewind after Playing",
                "Returns to the start when finished"
              ],
              [
                "Volume",
                "Low, Medium, High or Mute"
              ],
              [
                "Fade In / Fade Out",
                "Eases the sound in and out over the seconds you set"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "**Play in Background** sets Automatically, Play Across Slides, Loop until Stopped and Hide During Show in one click, which is exactly what background music for a display needs. **No Style** resets them."
          }
        ]
      },
      {
        heading: "Trim audio",
        blocks: [
          {
            type: "paragraph",
            text: "Click Trim Audio on the Playback tab. Drag the green start marker and the red end marker, or type the Start Time and End Time, then click OK. The original recording is kept, so you can trim again later."
          }
        ]
      },
      {
        heading: "Bookmarks",
        blocks: [
          {
            type: "paragraph",
            text: "Play the audio, pause at a moment you want to mark, and click Add Bookmark. A bookmark lets you jump to that point, or trigger an animation when playback reaches it."
          },
          {
            type: "tip",
            text: "Embedded audio makes the file larger. File › Info › Compress Media reduces the size, and also prepares the sound to play on other computers."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Set up the audio",
            prompt: "Match each need to the Playback setting.",
            items: [
              { id: "a", text: "Keep music playing when the slide changes", match: "Play Across Slides" },
              { id: "b", text: "Repeat a short clip until you move on", match: "Loop until Stopped" },
              { id: "c", text: "Hide the speaker icon during the show", match: "Hide During Show" },
              { id: "d", text: "Ease the sound in instead of starting loud", match: "Fade In" },
              { id: "e", text: "Return to the beginning when finished", match: "Rewind after Playing" },
            ],
            explanation: "Test audio on the computer and speakers you'll present with. Volume and playback can be different on other hardware.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which setting keeps audio playing as you advance through multiple slides?",
            options: [
              "Loop until Stopped",
              "Hide During Show",
              "Play Across Slides",
              "When Clicked On"
            ],
            correctIndex: 2,
            explanation: "Play Across Slides lets the audio continue as the presentation advances, instead of stopping when the slide it belongs to is replaced.",
            optionRationales: [
              "Loop until Stopped repeats the clip, but it still stops when the slide changes unless Play Across Slides is also set.",
              "Hide During Show only conceals the speaker icon. It has no effect on playback.",
              "Correct. Play Across Slides keeps the audio playing as you move between slides.",
              "When Clicked On means the audio starts on a click rather than automatically."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation and the audio file."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "On slide 1, insert the audio file.",
          "Use Play in Background, then open the Playback tab and confirm which four settings it turned on.",
          "Trim the audio so it plays only the first 20 seconds, and add a 2-second fade out.",
          "Set the volume to Low.",
          "Add a bookmark at about 10 seconds.",
          "Run the show from the beginning and check that the music keeps playing as the slides advance and that no speaker icon shows.",
          "Add a speaker note to slide 1 explaining what the audio is, for anyone who cannot hear it."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Waiting Room Loop.pptx",
        url: "/practice/powerpoint/working-with-audio/Lakeside%20Waiting%20Room%20Loop.pptx"
      },
      {
        name: "Lakeside Background Music.wav",
        url: "/practice/powerpoint/working-with-audio/Lakeside%20Background%20Music.wav"
      }
    ]
  },
  {
    slug: "working-with-video",
    title: "Working with Video",
    description: "Learn how to insert videos from your computer or online, control playback settings, trim clips, and format the video frame on your slides.",
    objectives: [
      "Insert video from a file or an online source",
      "Trim a video and set a poster frame",
      "Control playback options",
      "Prepare video so it works on another machine"
    ],
    duration: "10 min",
    videoUrl: "https://www.youtube.com/embed/Kc9Qch6SknU",
    sections: [
      {
        heading: "Video is where presentations fail on unfamiliar hardware",
        blocks: [
          {
            type: "scenario",
            role: "You present a training deck at Lakeside Medical Associates.",
            text: "Your video plays perfectly at your desk. On the conference room machine the slide shows a black rectangle, because the deck was linked to a file still sitting on your computer, and the guest network cannot reach the online copy either.",
            task: "Embed and optimize media so the deck is genuinely self-contained."
          },
          {
            type: "paragraph",
            text: "Video inserted from your PC is embedded in the file, which is what makes the deck portable — at the cost of size. Online video is linked, so it needs a working connection and an unblocked site at presentation time. Conference room networks frequently block video platforms."
          },
          {
            type: "paragraph",
            text: "A poster frame is the still image shown before the video plays. By default it is the first frame, which is often black. Video Format > Poster Frame lets you choose a meaningful frame, so the slide looks intentional rather than broken while you introduce it."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Before presenting from another machine, run File > Info > Optimize Media Compatibility. It embeds and re-encodes media into formats that play reliably elsewhere. Then test the deck on the actual presentation machine — media is the most common single point of failure in a presentation, and it fails silently until you are standing in front of people."
          }
        ]
      },
      {
        heading: "Embedded versus linked video",
        blocks: [
          {
            type: "list",
            items: [
              "**Embedded:** Insert › Video › This Device puts a copy of the video inside the presentation. The file gets larger, but the video goes wherever the file goes. This is usually the right choice.",
              "**Linked:** choosing Link to File from the Insert button's arrow keeps the video as a separate file. The presentation stays small, but the video plays only if the linked file is in the same place on the presenting computer.",
              "**Online:** Insert › Video › Online Videos plays a video from a supported site such as YouTube. It needs an internet connection during the show."
            ]
          }
        ]
      },
      {
        heading: "Insert a video",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Select the slide, or click the Insert Video icon in a content placeholder.",
              "Go to Insert › Video and choose This Device, Stock Videos or Online Videos.",
              "Select the video and click Insert, or paste the online video's address.",
              "Resize the video with a corner handle and drag it into place."
            ]
          }
        ]
      },
      {
        heading: "Playback settings",
        blocks: [
          {
            type: "paragraph",
            text: "On the Playback tab:"
          },
          {
            type: "table",
            columns: [
              "Setting",
              "What it does"
            ],
            rows: [
              [
                "Start",
                "In Click Sequence, Automatically, or When Clicked On"
              ],
              [
                "Play Full Screen",
                "Fills the screen while the video plays"
              ],
              [
                "Hide While Not Playing",
                "Keeps the video invisible until it starts"
              ],
              [
                "Loop until Stopped",
                "Repeats the video"
              ],
              [
                "Rewind after Playing",
                "Returns to the first frame at the end"
              ],
              [
                "Volume, Fade In, Fade Out",
                "Sound level and gentle starts and ends"
              ],
              [
                "Insert Captions",
                "Adds a captions file (.vtt) for viewers who are deaf or hard of hearing"
              ]
            ]
          }
        ]
      },
      {
        heading: "Trim a video",
        blocks: [
          {
            type: "paragraph",
            text: "Click Trim Video, drag the green and red markers or type start and end times, and click OK. Like audio, the trimmed parts are kept in the file until you compress media."
          }
        ]
      },
      {
        heading: "Poster frame and styling",
        blocks: [
          {
            type: "paragraph",
            text: "The poster frame is the picture shown before the video plays. Play the video to a good frame, pause, and choose Video Format › Poster Frame › Current Frame. Image from File uses any picture instead."
          },
          {
            type: "paragraph",
            text: "The Video Format tab also offers Video Styles, Video Shape, Video Border and Video Effects, which work like their picture equivalents."
          }
        ]
      },
      {
        heading: "Prepare video for another computer",
        blocks: [
          {
            type: "list",
            items: [
              "Embed rather than link, unless the file would be too large.",
              "Go to File › Info › Compress Media and choose a quality to shrink the file; Optimize Media Compatibility appears there when a video might not play elsewhere.",
              "Test the video on the presenting computer before the audience arrives, and have a backup plan, such as a printed screenshot or a sentence describing what it shows."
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
            title: "Ready for another computer?",
            prompt: "Sort each video choice for a deck you'll present on a computer you've never used.",
            buckets: [
              { id: "safe", label: "Safe" },
              { id: "risky", label: "Risky" },
            ],
            items: [
              { id: "a", text: "Embedding the video in the deck", bucket: "safe" },
              { id: "b", text: "Linking to a video file on your home computer", bucket: "risky" },
              { id: "c", text: "Adding a captions file (.vtt)", bucket: "safe" },
              { id: "d", text: "Trimming the clip to the 30 seconds you need", bucket: "safe" },
              { id: "e", text: "Counting on streaming a long video over the room's Wi-Fi", bucket: "risky" },
            ],
            explanation: "Embedded video travels with the file. A linked video breaks if the file isn't on the new computer.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "What is a video poster frame?",
            options: [
              "The final frame that plays when the video ends",
              "The still image displayed on the video before it plays",
              "A picture inserted behind the video on the slide",
              "A style applied to the video border"
            ],
            correctIndex: 1,
            explanation: "The poster frame is the still image displayed on the slide before the video plays. Setting a meaningful one avoids the black rectangle that the default first frame often produces.",
            optionRationales: [
              "The final frame is simply where playback ends. It is not a separate setting.",
              "Correct. The poster frame is the still image shown before playback begins.",
              "A picture placed behind the video would be a separate object on the slide.",
              "Border styling is applied from Video Format. The poster frame is the preview image."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice presentation and the video file."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "On slide 3, insert the video from your computer into the content placeholder.",
          "Trim 2 seconds from the start and 2 from the end.",
          "Set the video to start when clicked on, play full screen, and rewind after playing.",
          "Choose a poster frame from the middle of the clip that shows a clear step.",
          "Apply a video style with a frame, then add a short caption text box under the video describing what it shows.",
          "Note the presentation's file size, use Compress Media at Standard quality, save, and compare the size.",
          "Write two sentences on why this video should be embedded rather than linked for a talk in someone else's meeting room."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Hand Washing Class.pptx",
        url: "/practice/powerpoint/working-with-video/Lakeside%20Hand%20Washing%20Class.pptx"
      },
      {
        name: "Lakeside Hand Washing Steps.mp4",
        url: "/practice/powerpoint/working-with-video/Lakeside%20Hand%20Washing%20Steps.mp4"
      }
    ]
  }
];
