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
        heading: "What are Slide Transitions?",
        blocks: [
          {
            type: "paragraph",
            text: "A slide transition is a visual effect that occurs when moving from one slide to the next during a presentation."
          },
          {
            type: "paragraph",
            text: "Transitions can be simple effects like fading between slides or more dynamic animations that add movement and energy to your presentation."
          },
          {
            type: "paragraph",
            text: "When used appropriately, transitions can give your presentation a polished and professional appearance."
          }
        ]
      },
      {
        heading: "Transition Categories",
        blocks: [
          {
            type: "paragraph",
            text: "PowerPoint groups transitions into three categories: Subtle, Exciting, and Dynamic Content."
          },
          {
            type: "paragraph",
            text: "Subtle transitions use simple animations and are the most commonly used for professional presentations."
          },
          {
            type: "paragraph",
            text: "Exciting transitions contain more complex animations. These can add visual interest but should be used sparingly."
          },
          {
            type: "paragraph",
            text: "Dynamic Content transitions animate only slide elements instead of the entire slide, helping maintain visual continuity between slides."
          }
        ]
      },
      {
        heading: "Applying a Transition",
        blocks: [
          {
            type: "paragraph",
            text: "Transitions are applied from the Transitions tab on the PowerPoint ribbon."
          },
          {
            type: "paragraph",
            text: "To apply a transition, first select the slide that you want the transition to appear on."
          },
          {
            type: "paragraph",
            text: "Open the Transitions tab and locate the Transition to This Slide group."
          },
          {
            type: "paragraph",
            text: "Click a transition to apply it to the selected slide. PowerPoint will automatically preview the transition."
          }
        ]
      },
      {
        heading: "Previewing Transitions",
        blocks: [
          {
            type: "paragraph",
            text: "You can preview transitions at any time to see how they will appear during your slideshow."
          },
          {
            type: "paragraph",
            text: "Click the Preview button on the Transitions tab to watch the effect."
          },
          {
            type: "paragraph",
            text: "You can also preview the transition by clicking the Play Animations button beside a slide in the slide navigation pane."
          }
        ]
      },
      {
        heading: "Applying Transitions to All Slides",
        blocks: [
          {
            type: "paragraph",
            text: "If you want every slide to use the same transition, you can apply it to all slides at once."
          },
          {
            type: "paragraph",
            text: "After selecting a transition, click Apply to All in the Timing group."
          }
        ]
      },
      {
        heading: "Changing Transition Effects",
        blocks: [
          {
            type: "paragraph",
            text: "Some transitions allow you to customize the direction or style of the effect."
          },
          {
            type: "paragraph",
            text: "Click Effect Options to choose different variations such as From Left, From Right, From Top, or From Bottom."
          }
        ]
      },
      {
        heading: "Adjusting Duration and Sound",
        blocks: [
          {
            type: "paragraph",
            text: "You can control how fast a transition plays by adjusting the duration setting."
          },
          {
            type: "paragraph",
            text: "PowerPoint also allows you to add sound effects to transitions. However, these should be used sparingly to avoid distracting the audience."
          }
        ]
      },
      {
        heading: "Automatically Advancing Slides",
        blocks: [
          {
            type: "paragraph",
            text: "Normally slides advance when you click the mouse during a presentation."
          },
          {
            type: "paragraph",
            text: "You can configure slides to automatically advance after a set amount of time."
          },
          {
            type: "paragraph",
            text: "This feature is useful for presentations that run automatically, such as kiosk displays or trade show presentations."
          }
        ]
      },
      {
        heading: "Removing Transitions",
        blocks: [
          {
            type: "paragraph",
            text: "If you decide you no longer want a transition on a slide, you can remove it easily."
          },
          {
            type: "paragraph",
            text: "Select the slide, open the Transitions tab, and choose None from the transition gallery."
          }
        ]
      },
      {
        heading: "Completed Slideshow Example",
        blocks: [
          {
            type: "paragraph",
            text: "When transitions are applied consistently and used in moderation, they can improve the flow and professionalism of your presentation."
          }
        ]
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
        heading: "What Are Animations?",
        blocks: [
          {
            type: "paragraph",
            text: "Animations in PowerPoint control how individual objects — text, images, and shapes — appear, move, or disappear on a slide."
          },
          {
            type: "paragraph",
            text: "Unlike transitions, which affect the entire slide, animations target specific objects. This makes them useful for revealing bullet points one at a time or drawing attention to a key graphic."
          },
          {
            type: "callout",
            variant: "info",
            text: "Use animations purposefully. Too many competing effects on a single slide can distract your audience instead of helping them follow along."
          }
        ]
      },
      {
        heading: "Animation Categories",
        blocks: [
          {
            type: "paragraph",
            text: "Entrance brings something onto the slide, Emphasis draws attention to something already there, Exit removes it, and Motion Path moves it along a route you draw. Entrance is the one with a legitimate everyday use — revealing points as you discuss them — and the other three are usually decoration."
          },
          {
            type: "list",
            ordered: false,
            items: [
              "Entrance — controls how an object appears on the slide (e.g., Fade, Fly In, Appear).",
              "Emphasis — draws attention to an object that is already visible (e.g., Pulse, Spin, Grow/Shrink).",
              "Exit — controls how an object leaves the slide (e.g., Fade Out, Fly Out).",
              "Motion Paths — moves an object along a defined path on the slide."
            ]
          }
        ]
      },
      {
        heading: "Applying an Animation",
        blocks: [
          {
            type: "paragraph",
            text: "To apply an animation, select an object on the slide and open the Animations tab."
          },
          {
            type: "paragraph",
            text: "Click an effect from the Animation gallery. PowerPoint will immediately preview the animation on your slide."
          },
          {
            type: "paragraph",
            text: "A small number badge appears beside each animated object. Those badges are the running order, and they do not renumber when you rearrange objects on the slide. If your reveals fire in an order that surprises you during a rehearsal, the badges will show you why."
          }
        ]
      },
      {
        heading: "Effect Options",
        blocks: [
          {
            type: "paragraph",
            text: "Many animations offer additional variations through Effect Options. For example, a text box can fade in all at once, or paragraph by paragraph."
          },
          {
            type: "paragraph",
            text: "Click Effect Options on the Animations tab to see the available choices for the selected animation."
          }
        ]
      },
      {
        heading: "The Animation Pane",
        blocks: [
          {
            type: "paragraph",
            text: "The Animation Pane gives you a detailed list of every animation on the current slide and the order in which they play."
          },
          {
            type: "paragraph",
            text: "To open it, click Animation Pane on the Animations tab."
          },
          {
            type: "paragraph",
            text: "You can drag items up or down in the pane to reorder them, and click the Play All button at the top to preview the full sequence."
          }
        ]
      },
      {
        heading: "Start, Duration, and Delay",
        blocks: [
          {
            type: "paragraph",
            text: "Start decides what triggers it: On Click waits for you, With Previous fires alongside the animation before it, and After Previous fires automatically once that one finishes. Duration sets the speed — under half a second for most things, because anything slower makes the audience wait. Delay staggers a sequence without needing extra clicks."
          },
          {
            type: "list",
            ordered: false,
            items: [
              "Start — On Click (default), With Previous (plays at the same time as the animation before it), or After Previous (plays automatically after the previous animation ends).",
              "Duration — how long the animation takes to complete.",
              "Delay — how many seconds to wait before the animation begins."
            ]
          },
          {
            type: "tip",
            text: "Set multiple animations to With Previous or After Previous so the sequence plays automatically without requiring extra clicks."
          }
        ]
      },
      {
        heading: "Reordering Animations",
        blocks: [
          {
            type: "paragraph",
            text: "To change the order that animations play, select an animation in the Animation Pane and use the Move Earlier or Move Later buttons on the Animations tab."
          }
        ]
      },
      {
        heading: "Removing an Animation",
        blocks: [
          {
            type: "paragraph",
            text: "To remove an animation, select the object on the slide or select the animation entry in the Animation Pane, then press the Delete key."
          },
          {
            type: "paragraph",
            text: "You can also select the object and choose None from the Animation gallery to clear all animations from that object."
          }
        ]
      },
      {
        heading: "Completed Slide Example",
        blocks: [
          {
            type: "paragraph",
            text: "When animations are applied consistently and sequenced correctly, they guide the audience through your content in a controlled and professional way."
          }
        ]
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
        heading: "Why Add Audio to a Presentation?",
        blocks: [
          {
            type: "paragraph",
            text: "Audio is worth adding for narration on a self-running deck and rarely worth it in a live presentation, where you are the narration. Two constraints apply whatever the use: any information carried by audio must also appear on screen, because deaf and hard-of-hearing viewers and anyone with the sound off receive none of it; and music must be licensed for the setting, since commercial recordings are not free to play in a waiting room or a classroom."
          },
          {
            type: "paragraph",
            text: "Common uses include background music for kiosk displays, recorded narration for self-running presentations, and sound cues that accompany specific slides."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Use audio with purpose. Background music or sounds that don't match your content can distract your audience."
          }
        ]
      },
      {
        heading: "Inserting Audio from Your Computer",
        blocks: [
          {
            type: "paragraph",
            text: "To add an audio file, go to the Insert tab and select Audio, then choose Audio on My PC."
          },
          {
            type: "paragraph",
            text: "Browse to and select your audio file. PowerPoint supports common formats including MP3 and WAV."
          },
          {
            type: "paragraph",
            text: "After inserting, a speaker icon appears on the slide along with a small audio player bar."
          }
        ]
      },
      {
        heading: "The Audio Format and Playback Tabs",
        blocks: [
          {
            type: "paragraph",
            text: "When the audio icon is selected, two new tabs appear on the ribbon: Audio Format and Playback."
          },
          {
            type: "paragraph",
            text: "The Playback tab is where you configure most audio settings including start behavior, looping, and volume."
          }
        ]
      },
      {
        heading: "Playback Settings",
        blocks: [
          {
            type: "paragraph",
            text: "Audio stops when the slide changes unless you also turn on Play Across Slides on the Playback tab. That is the setting people miss when background music cuts out one slide in — the file is fine, it simply belongs to the slide it was inserted on."
          },
          {
            type: "list",
            ordered: false,
            items: [
              "In Click Sequence — audio plays when you reach it during your click sequence.",
              "Automatically — audio starts as soon as the slide appears.",
              "When Clicked On — audio only plays when the audience clicks the icon."
            ]
          },
          {
            type: "paragraph",
            text: "You can also enable Loop until Stopped to repeat the audio continuously, and Hide During Show to keep the speaker icon invisible during the presentation."
          }
        ]
      },
      {
        heading: "Playing Audio Across Slides",
        blocks: [
          {
            type: "paragraph",
            text: "By default, audio stops when you move to the next slide. To have music continue across multiple slides, check Play Across Slides in the Playback tab."
          },
          {
            type: "tip",
            text: "Combine Play Across Slides with Hide During Show and Loop until Stopped for seamless background music throughout a presentation."
          }
        ]
      },
      {
        heading: "Trimming Audio",
        blocks: [
          {
            type: "paragraph",
            text: "Trimming in PowerPoint is non-destructive: it changes the start and end points used during playback and leaves the original file whole, so you can always widen the trim again. It does not shrink the file, though — the untrimmed audio is still embedded, which matters when you are emailing the deck."
          },
          {
            type: "paragraph",
            text: "Click Trim Audio on the Playback tab. Drag the green start marker and red end marker to define the portion you want to keep."
          },
          {
            type: "paragraph",
            text: "Click OK to apply the trim. The audio clip will now start and stop at the points you selected."
          }
        ]
      },
      {
        heading: "Adjusting Volume",
        blocks: [
          {
            type: "paragraph",
            text: "Use the Volume button on the Playback tab to set the default playback level to Low, Medium, High, or Mute."
          }
        ]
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
        heading: "Why Embed Video in a Presentation?",
        blocks: [
          {
            type: "paragraph",
            text: "Videos can make a presentation far more engaging than static slides. A short clip can demonstrate a process, share a testimonial, or show a product in action."
          },
          {
            type: "paragraph",
            text: "Embedding video directly into your presentation keeps everything in one file, so you don't need to switch applications during a live presentation."
          },
          {
            type: "callout",
            variant: "info",
            text: "Keep embedded videos short. Long clips can increase file size significantly and may slow down your presentation."
          }
        ]
      },
      {
        heading: "Inserting Video from Your Computer",
        blocks: [
          {
            type: "paragraph",
            text: "Go to the Insert tab, click Video, then select This Device."
          },
          {
            type: "paragraph",
            text: "Browse to your video file and click Insert. PowerPoint supports common formats including MP4, MOV, and AVI."
          },
          {
            type: "paragraph",
            text: "The video appears on the slide as a preview image with a playback bar beneath it."
          }
        ]
      },
      {
        heading: "Inserting an Online Video",
        blocks: [
          {
            type: "paragraph",
            text: "You can also embed a video from an online source such as YouTube without downloading it first."
          },
          {
            type: "paragraph",
            text: "Copy the video's web address from your browser. Then go to Insert → Video → Online Videos, paste the address into the box, and click Insert."
          },
          {
            type: "callout",
            variant: "warning",
            text: "Online videos require an internet connection during your presentation. If connectivity is uncertain, use a locally saved video file instead."
          }
        ]
      },
      {
        heading: "The Video Format and Playback Tabs",
        blocks: [
          {
            type: "paragraph",
            text: "When a video is selected, the Video Format and Playback tabs appear on the ribbon."
          },
          {
            type: "paragraph",
            text: "Video Format lets you apply styles, adjust borders, and crop the video frame. Playback controls how the video behaves during the presentation."
          }
        ]
      },
      {
        heading: "Playback Settings",
        blocks: [
          {
            type: "paragraph",
            text: "The Start setting works the same as audio — In Click Sequence, Automatically, or When Clicked On."
          },
          {
            type: "paragraph",
            text: "Additional useful options include:"
          },
          {
            type: "list",
            ordered: false,
            items: [
              "Play Full Screen — expands the video to fill the entire screen during playback.",
              "Hide While Not Playing — hides the video frame until it starts playing.",
              "Loop until Stopped — repeats the video continuously.",
              "Rewind after Playing — returns the video to the first frame when it ends."
            ]
          }
        ]
      },
      {
        heading: "Trimming Video",
        blocks: [
          {
            type: "paragraph",
            text: "To use only part of a video, click Trim Video on the Playback tab."
          },
          {
            type: "paragraph",
            text: "Drag the green start marker and the red end marker to define the clip you want to keep, then click OK."
          },
          {
            type: "tip",
            text: "Trimming is non-destructive — the original video file is not modified. You can re-open the dialog and adjust the markers at any time."
          }
        ]
      },
      {
        heading: "Adding a Video Poster Frame",
        blocks: [
          {
            type: "paragraph",
            text: "A poster frame is the still image shown on the video before it plays. By default, PowerPoint shows the first frame."
          },
          {
            type: "paragraph",
            text: "To set a custom poster frame, play the video to the frame you want, pause it, then click Poster Frame → Current Frame on the Video Format tab."
          }
        ]
      },
      {
        heading: "Formatting the Video Frame",
        blocks: [
          {
            type: "paragraph",
            text: "Just like images, videos can be styled with borders, shadows, and reflections using the Video Styles gallery on the Video Format tab."
          },
          {
            type: "paragraph",
            text: "You can also resize and reposition the video frame on the slide the same way you would resize an image."
          }
        ]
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
    ]
  }
];
