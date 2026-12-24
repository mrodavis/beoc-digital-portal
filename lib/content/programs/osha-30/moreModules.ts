import { Lesson } from "@/types/lesson";

/**
 * OSHA 30 Modules 3 and 4.
 *
 * Covers the remaining required topics of OSHA's 30-hour construction
 * outreach outline (Health Hazards in Construction, Stairways and Ladders,
 * Managing Safety and Health) and two common electives (Scaffolds,
 * Excavations). Figures are from 29 CFR 1926 as published by OSHA; the
 * standards themselves are always the authority. Concept preparation only;
 * it does not issue an OSHA card. Every site and worker is invented.
 * No class dates or due dates.
 */

export const m3: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "health-hazards-in-construction",
    title: "Health Hazards in Construction",
    description:
      "The hazards that hurt you slowly: silica dust, noise, heat and lead. Recognize them on site and use the controls that actually work.",
    duration: "28 min",
    videoUrl: "https://www.youtube.com/embed/cJN8uySWNDI",
    objectives: [
      "Tell a safety hazard from a health hazard",
      "Recognize tasks that create respirable crystalline silica, and the controls for them",
      "Judge when noise is likely hazardous, and protect your hearing",
      "Recognize heat illness and respond to heat stroke",
      "Know when lead is a risk on renovation work",
    ],
    sections: [
      {
        heading: "Injuries you do not feel today",
        blocks: [
          {
            type: "scenario",
            role: "You are a laborer on a renovation crew in Queens.",
            text: "Your crew dry-cuts concrete block with a handheld saw in a basement. There is a cloud of gray dust, the saw screams, and it is 91 degrees outside. Nobody gets hurt today. Twenty years from now, one of you may have silicosis, another hearing loss, and none of it will be traced back to this afternoon.",
            task: "Recognize health hazards and insist on the controls that prevent them.",
          },
          {
            type: "paragraph",
            text: "A safety hazard hurts you right away: a fall, a cut, a shock. A health hazard does damage over time, often without pain, through what you breathe, hear, touch or absorb. Because the harm comes later, health hazards are easy to ignore and hard to undo.",
          },
          {
            type: "table",
            caption: "Common construction health hazards",
            columns: ["Hazard", "Where it comes from", "Main controls"],
            rows: [
              ["Respirable crystalline silica", "Cutting, grinding, drilling or crushing concrete, brick, block, stone, mortar", "Water to keep dust down, saws and grinders with dust collection (vacuum), respirators when required"],
              ["Noise", "Saws, jackhammers, compressors, heavy equipment", "Quieter equipment, distance, limiting time, hearing protection"],
              ["Heat", "Hot weather, direct sun, heavy work, protective clothing", "Water, rest, shade; new workers build up heat tolerance gradually"],
              ["Lead", "Sanding, scraping, cutting or burning old paint; demolition of older buildings", "Testing, wet methods, HEPA vacuums, washing before eating, respirators when required"],
              ["Chemicals", "Solvents, adhesives, coatings, cleaners", "Read the SDS, ventilation, gloves and eye protection"],
            ],
          },
        ],
      },
      {
        heading: "Silica and noise",
        blocks: [
          {
            type: "paragraph",
            text: "OSHA's silica standard for construction sets a permissible exposure limit of 50 micrograms per cubic meter of air, averaged over an 8-hour day. The standard includes a table of common tasks, like cutting with a handheld saw, with the specific controls that meet it: usually water delivered to the blade, or a dust collection system. Dry sweeping and compressed air are not allowed for silica dust where safer methods are available.",
          },
          {
            type: "paragraph",
            text: "OSHA's construction noise limit is 90 dBA averaged over an 8-hour day. A practical test: if you have to raise your voice to be heard by someone an arm's length away, the noise is probably loud enough to damage hearing over time. Wear hearing protection, and wear it correctly; foam plugs only work when they are rolled and fully inserted.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Safety hazard or health hazard?",
            prompt: "Sort each hazard.",
            buckets: [
              { id: "safety", label: "Safety hazard (harms right away)" },
              { id: "health", label: "Health hazard (harms over time)" },
            ],
            items: [
              { id: "h1", text: "An unguarded floor opening", bucket: "safety" },
              { id: "h2", text: "Dust from dry-cutting concrete every day", bucket: "health" },
              { id: "h3", text: "Running a jackhammer without hearing protection for years", bucket: "health" },
              { id: "h4", text: "A frayed extension cord in a puddle", bucket: "safety" },
              { id: "h5", text: "Sanding lead paint without controls", bucket: "health" },
              { id: "h6", text: "A suspended load swinging overhead", bucket: "safety" },
            ],
            explanation: "Some hazards are both: heat can cause heat stroke today and kidney damage over time. The point is not to skip health hazards because nothing hurts yet.",
          },
        ],
      },
      {
        heading: "Heat",
        blocks: [
          {
            type: "table",
            caption: "Heat illness",
            columns: ["Condition", "Signs", "What to do"],
            rows: [
              ["Heat exhaustion", "Heavy sweating, weakness, dizziness, headache, nausea", "Move to shade or a cool place, loosen clothing, sip water, rest; get medical help if it does not improve"],
              ["Heat stroke", "Confusion, slurred speech, passing out, very high body temperature; skin may be hot and dry or sweating heavily", "Call 911. Cool the person right away with water, ice or wet cloths while you wait"],
            ],
          },
          {
            type: "knowledge-check",
            question: "Your coworker is confused and slurring words after hours of work in the sun. What do you do first?",
            options: [
              "Give him water and send him back to work",
              "Call 911 and start cooling him right away",
              "Let him sit in the truck with the windows up",
              "Wait to see if it passes",
            ],
            correctIndex: 1,
            explanation: "Confusion points to heat stroke, a medical emergency. Call 911 and cool him while you wait.",
            optionRationales: [
              "Heat stroke is life-threatening; he must not return to work.",
              "Correct.",
              "A closed vehicle gets hotter.",
              "Delay can be fatal.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Which is the best way to control silica dust from a handheld concrete saw?",
            options: [
              "Cut dry and sweep the dust afterward",
              "Use a saw with water delivered to the blade",
              "Blow the dust away with compressed air",
              "Work faster to cut exposure time",
            ],
            correctIndex: 1,
            explanation: "Water at the blade stops the dust before it gets into the air.",
            optionRationales: ["Dry cutting and dry sweeping both put dust in the air.", "Correct.", "Compressed air spreads the dust.", "Speed does not remove the dust."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Walk through a job you have done or seen. List three health hazards, where each came from, and the control that should have been used. Then write the two sentences you would say to a foreman to ask for one of those controls.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "stairways-and-ladders",
    title: "Stairways and Ladders",
    description:
      "Choose the right ladder, set it up at the right angle and height, climb it safely, and know when a stairway is required.",
    duration: "29 min",
    videoUrl: "https://www.youtube.com/embed/PR6eg_yb1uE",
    objectives: [
      "Inspect a ladder before use",
      "Set an extension ladder at the 4-to-1 angle and 3 feet above the landing",
      "Use three points of contact, and keep the top steps off limits",
      "Know when OSHA requires a stairway or ladder for access",
    ],
    sections: [
      {
        heading: "The most ordinary tool on site",
        blocks: [
          {
            type: "scenario",
            role: "You need to get onto a 12-foot roof to check a gutter.",
            text: "The closest ladder is a 6-foot stepladder with a cracked rail, and there is a box you could stand on to reach the top step. It would only take a minute.",
            task: "Pick the right ladder, set it up correctly, and climb it safely every time.",
          },
          {
            type: "table",
            caption: "Ladder rules",
            columns: ["Rule", "Why"],
            rows: [
              ["Inspect before each use; tag and remove a damaged ladder", "Cracked rails and loose rungs fail under load"],
              ["Set an extension ladder 1 foot out for every 4 feet up", "The 4-to-1 angle keeps it from sliding or tipping back"],
              ["Extend it at least 3 feet above the landing", "You need something to hold while getting on and off"],
              ["Keep three points of contact while climbing", "Two hands and a foot, or two feet and a hand, at all times"],
              ["Do not stand on the top or top step of a stepladder", "It is not designed to carry you there"],
              ["Use a stepladder only fully open and locked; never as a straight ladder", "A folded stepladder kicks out"],
              ["Keep metal ladders away from power lines", "Metal conducts electricity"],
            ],
          },
          {
            type: "worked-example",
            title: "Setting up for the 12-foot roof",
            task: "Reach a roof edge 12 feet high with an extension ladder.",
            steps: [
              { move: "Choose a ladder long enough to extend 3 feet past the roof edge: at least 15 feet of working length at the angle.", why: "The extra 3 feet gives you a handhold to step on and off." },
              { move: "Place the feet 3 feet from the wall (12 / 4 = 3).", why: "One foot out for every 4 feet of height to the support point." },
              { move: "Secure the top, or have someone hold the base, and check the ground is firm and level.", why: "Most ladder falls start with the ladder moving." },
              { move: "Climb facing the ladder with three points of contact; carry tools on a belt or hoist them.", why: "Your hands belong on the ladder." },
            ],
            result: "A secured extension ladder at a 4-to-1 angle, reaching 3 feet above the roof.",
            takeaway: "The right ladder, set up the right way, every time, even for one minute.",
          },
        ],
      },
      {
        heading: "Inspecting a ladder and using a stepladder",
        blocks: [
          {
            type: "table",
            caption: "Check before every use",
            columns: [
              "Look at",
              "Take it out of service if"
            ],
            rows: [
              [
                "Rails and rungs",
                "Cracked, bent, split or missing"
              ],
              [
                "Feet",
                "Worn, missing or loose"
              ],
              [
                "Locks and spreaders",
                "Do not lock or are bent"
              ],
              [
                "Rungs and steps",
                "Oily, muddy or slippery"
              ],
              [
                "Labels",
                "Missing, so you cannot check the load rating"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "A damaged ladder must be marked as defective or tagged \"Do Not Use\" and removed from service until it is repaired. Never leave it where someone else might grab it."
          },
          {
            type: "table",
            caption: "Stepladder rules",
            columns: [
              "Rule",
              "Why"
            ],
            rows: [
              [
                "Open it fully and lock the spreaders",
                "A partly opened stepladder can fold under you"
              ],
              [
                "Do not stand on the top cap or the step below it, if the label says not to",
                "Those positions are unstable"
              ],
              [
                "Do not use it folded as a straight ladder",
                "It is not designed to lean against a wall"
              ],
              [
                "Keep your body between the side rails",
                "Leaning out shifts your weight and tips the ladder"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "A cracked rung",
            task: "On your morning check, you find a cracked rung on an extension ladder the crew uses every day.",
            steps: [
              {
                move: "Do not use it, even for a quick job.",
                why: "A cracked rung can fail without warning under load."
              },
              {
                move: "Tag it \"Do Not Use\" and move it away from the work area.",
                why: "Tagging stops a coworker from grabbing it."
              },
              {
                move: "Tell your supervisor.",
                why: "The supervisor arranges a repair or replacement and a substitute ladder."
              },
              {
                move: "Use a ladder that passes inspection for the job.",
                why: "The work gets done without the risk."
              }
            ],
            result: "The damaged ladder is out of service, and nobody climbs it.",
            takeaway: "Inspect every time, and tag what fails."
          }
        ]
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "callout",
            variant: "info",
            text: "OSHA requires a stairway or ladder at any point of access where there is a break in elevation of 19 inches or more and no ramp, runway, embankment or personnel hoist is provided.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Safe or unsafe?",
            prompt: "Sort each ladder practice.",
            buckets: [
              { id: "safe", label: "Safe" },
              { id: "unsafe", label: "Unsafe" },
            ],
            items: [
              { id: "l1", text: "Standing on the top step of a stepladder to reach higher", bucket: "unsafe" },
              { id: "l2", text: "Setting an extension ladder 4 feet out for a 16-foot height", bucket: "safe" },
              { id: "l3", text: "Climbing with a bucket of tools in one hand", bucket: "unsafe" },
              { id: "l4", text: "Tagging a ladder with a cracked rail \"Do not use\"", bucket: "safe" },
              { id: "l5", text: "Using a closed stepladder leaned against a wall", bucket: "unsafe" },
              { id: "l6", text: "Extending the ladder 3 feet above the roof edge", bucket: "safe" },
            ],
            explanation: "16 / 4 = 4, so 4 feet out is correct. Carrying tools by hand breaks three points of contact.",
          },
          {
            type: "knowledge-check",
            question: "An extension ladder reaches a support point 20 feet up. How far from the wall should the base be?",
            options: ["2 feet", "4 feet", "5 feet", "10 feet"],
            correctIndex: 2,
            explanation: "20 / 4 = 5 feet.",
            optionRationales: ["Too steep; it can tip back.", "Too steep.", "Correct.", "Too shallow; the base can slide out."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Inspect a ladder you have access to, or study a photo of one. List what you checked (rails, rungs, feet, locks, labels) and whether it passes. Then calculate the base distance for support points of 8, 14 and 24 feet.",
      },
      {
        type: "callout",
        variant: "info",
        text: "Answer check: 2 feet, 3 1/2 feet and 6 feet.",
      },
    ],
  },
];

export const m4: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "managing-safety-and-health",
    title: "Managing Safety and Health on the Job",
    description:
      "How good sites prevent injuries: a safety and health program, job hazard analysis, near-miss reporting, competent persons, and the toolbox talk.",
    duration: "29 min",
    videoUrl: "https://www.youtube.com/embed/TOVZMUk8ojc",
    objectives: [
      "Name the core elements of a safety and health program",
      "Break a task into steps, hazards and controls in a job hazard analysis",
      "Report a near miss and explain why it matters",
      "Explain what a competent person is",
    ],
    sections: [
      {
        heading: "Safety is managed, not hoped for",
        blocks: [
          {
            type: "scenario",
            role: "You are a newly promoted lead on a small framing crew.",
            text: "Last week a bundle of studs slid off a forklift and landed where a worker had been standing a minute earlier. Nobody was hurt, so nobody wrote it down. This week the same forklift is lifting the same bundles.",
            task: "Use the tools good sites use to catch the next accident before it happens.",
          },
          {
            type: "table",
            caption: "Core elements of a safety and health program (OSHA's recommended practices)",
            columns: ["Element", "On a jobsite"],
            rows: [
              ["Management leadership", "Leaders set safety goals, provide resources, and follow the rules themselves"],
              ["Worker participation", "Workers report hazards and help find solutions without fear of retaliation"],
              ["Hazard identification and assessment", "Regular inspections and job hazard analyses"],
              ["Hazard prevention and control", "Fix hazards using the hierarchy of controls"],
              ["Education and training", "Everyone knows the hazards of their work and how to control them"],
              ["Program evaluation and improvement", "Track what is working and fix what is not"],
              ["Communication and coordination", "Host employers, contractors and staffing agencies share hazard information"],
            ],
          },
        ],
      },
      {
        heading: "Tools you will use",
        blocks: [
          {
            type: "key-terms",
            terms: [
              { term: "Job hazard analysis (JHA)", definition: "Break a job into steps, list the hazards in each step, and set a control for each hazard before work starts." },
              { term: "Near miss", definition: "An event that could have caused injury or damage but did not. It is a free warning." },
              { term: "Competent person", definition: "Someone who can identify existing and predictable hazards and has the authority to correct them right away. Several standards, including scaffolds and excavations, require one." },
              { term: "Toolbox talk", definition: "A short safety meeting, often at the start of a shift, on one hazard relevant to that day's work." },
            ],
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Build a job hazard analysis",
            prompt: "Put the JHA steps in order.",
            items: [
              { id: "j1", text: "Pick the job to analyze" },
              { id: "j2", text: "Break it into basic steps" },
              { id: "j3", text: "Identify the hazards in each step" },
              { id: "j4", text: "Choose a control for each hazard" },
              { id: "j5", text: "Review it with the crew before work starts" },
            ],
            explanation: "The JHA is only as good as the review with the people doing the work. They often know hazards that are not on paper.",
          },
          {
            type: "knowledge-check",
            question: "In the scenario, what should have happened after the bundle slid off?",
            options: [
              "Nothing, since no one was hurt",
              "Report the near miss, find out why the load slid, and fix it before the next lift",
              "Blame the forklift operator",
              "Stop using forklifts",
            ],
            correctIndex: 1,
            explanation: "A near miss shows exactly where the next injury will come from.",
            optionRationales: ["The same hazard is still there.", "Correct.", "Blame discourages reporting.", "Fix the cause, such as banding or load securing."],
          },
          {
            type: "knowledge-check",
            question: "What makes someone a competent person under OSHA's construction standards?",
            options: [
              "Having worked on site the longest",
              "Being able to identify hazards and having the authority to correct them promptly",
              "Holding an OSHA 30 card",
              "Being the foreman",
            ],
            correctIndex: 1,
            explanation: "It is defined by knowledge and authority, not by title or a card.",
            optionRationales: ["Experience alone is not enough.", "Correct.", "A card does not make someone competent.", "A foreman may or may not be designated."],
          },
        ],
      },
      {
        heading: "A job hazard analysis, step by step",
        blocks: [
          {
            type: "paragraph",
            text: "A job hazard analysis (JHA) breaks a task into steps, names the hazards in each step, and picks controls. Controls are chosen from the hierarchy of controls, starting with the most effective."
          },
          {
            type: "table",
            caption: "The hierarchy of controls, most to least effective",
            columns: [
              "Control",
              "Example"
            ],
            rows: [
              [
                "Elimination",
                "Prefabricate a part so nobody cuts it on a roof"
              ],
              [
                "Substitution",
                "Use a less toxic product"
              ],
              [
                "Engineering controls",
                "Guardrails, ventilation, or a saw with dust collection"
              ],
              [
                "Administrative controls",
                "Training, job rotation, and warning signs"
              ],
              [
                "PPE",
                "Hard hats, gloves, eye protection and respirators"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Cutting an opening in a floor deck",
            task: "Your crew must cut an opening for a stairway in a second-floor deck.",
            steps: [
              {
                move: "List the steps: mark the opening, cut it, remove the cut piece, protect the hole.",
                why: "Hazards hide in the steps, so name each one."
              },
              {
                move: "Name the hazards: a fall through the opening, saw kickback, dust and noise.",
                why: "Each step can have more than one hazard."
              },
              {
                move: "Choose controls from the top of the hierarchy: guardrails around the opening (engineering) before relying on PPE.",
                why: "A guardrail protects everyone, every minute; PPE only protects the person wearing it correctly."
              },
              {
                move: "Add administrative controls and PPE: a toolbox talk on the plan, eye and hearing protection, and a cover for the hole that is secured and labeled.",
                why: "Layers of controls catch what one layer misses."
              }
            ],
            result: "A written plan where the biggest hazard, the fall, is controlled by a guardrail, not by luck.",
            takeaway: "Start at the top of the hierarchy and work down."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write a job hazard analysis for one task you know, such as unloading drywall or cutting pipe. Use a table: step, hazard, control. Include at least four steps.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "scaffolds",
    title: "Scaffolds",
    description:
      "Recognize a safe scaffold before you climb it: capacity, planking, guardrails, access, and the competent person's inspection.",
    duration: "24 min",
    videoUrl: "https://www.youtube.com/embed/4Jl4G7fr0II",
    objectives: [
      "Know when scaffold fall protection is required",
      "Check planking, guardrails and access before you climb",
      "Explain the scaffold capacity rule",
      "Know who inspects a scaffold and when",
    ],
    sections: [
      {
        heading: "Look before you climb",
        blocks: [
          {
            type: "scenario",
            role: "You are a painter on a four-story façade job.",
            text: "The frame scaffold has a missing guardrail on the second level, two planks overlap only a few inches past a support, and the crew climbs the cross braces because the ladder is on the other end. You are 25 feet up.",
            task: "Spot what makes a scaffold unsafe, and do not climb until it is fixed.",
          },
          {
            type: "table",
            caption: "Key scaffold requirements (29 CFR 1926 Subpart L)",
            columns: ["Requirement", "What it means"],
            rows: [
              ["Fall protection at 10 feet", "Guardrails or personal fall arrest for anyone more than 10 feet above a lower level"],
              ["Capacity", "Each scaffold and component supports its own weight plus at least 4 times the maximum intended load"],
              ["Fully planked platforms", "No gaps; planks secured and overlapping supports as the standard requires"],
              ["Guardrail height", "Top rail between 38 and 45 inches on most scaffolds, with a midrail"],
              ["Safe access", "A ladder, stair tower or ramp when the platform is more than 2 feet above or below the access point. Never climb cross braces"],
              ["Competent person", "Inspects the scaffold before each shift and after anything that could affect it"],
            ],
          },
        ],
      },
      {
        heading: "Platforms, power lines and falling objects",
        blocks: [
          {
            type: "paragraph",
            text: "Guardrails and capacity get the most attention, but scaffold injuries also come from narrow or loose platforms, power lines and tools falling on people below. These are the numbers a competent person checks on most supported scaffolds (29 CFR 1926.451).",
          },
          {
            type: "table",
            caption: "More scaffold requirements",
            columns: ["Item", "Requirement"],
            rows: [
              ["Platform width", "At least 18 inches wide for most scaffolds"],
              [
                "Distance to the work",
                "Front edge no more than 14 inches from the face of the work, unless guardrails or fall arrest protect that side",
              ],
              [
                "Plank ends",
                "Extend at least 6 inches past the center of the support, unless cleated or restrained, and no more than 12 inches on planks 10 feet or shorter",
              ],
              [
                "Overlapping planks",
                "Overlap at least 12 inches over a support, unless nailed or otherwise restrained",
              ],
              [
                "Toeboards",
                "At least 3½ inches high where tools or materials could fall on people below",
              ],
              [
                "Power lines",
                "Keep at least 10 feet from power lines in most cases (3 feet only for insulated lines under 300 volts), and more for lines over 50 kV",
              ],
            ],
          },
          {
            type: "list",
            items: [
              "Falling objects: wear a hard hat under and around a scaffold, keep tools and materials away from the platform edge, and barricade the area below or use debris nets or screens.",
              "Collapse: base plates on mudsills on firm, level ground; no concrete blocks or bricks used to level the legs; ties to the building as the manufacturer requires.",
              "Weather: do not work on a scaffold during storms or high winds unless the competent person decides it is safe and fall protection or wind screens are in place. Clear ice and snow before anyone climbs.",
              "Training: everyone who works on a scaffold must be trained by a qualified person to recognize its hazards and use it safely.",
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "These are general rules for supported scaffolds. Suspended scaffolds, mobile scaffolds and some special types have additional or different requirements. Your competent person and the scaffold's manufacturer instructions decide what applies on your site.",
          },
        ],
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Climb it or stop?",
            prompt: "Sort each condition.",
            buckets: [
              { id: "ok", label: "Acceptable" },
              { id: "stop", label: "Stop and report" },
            ],
            items: [
              { id: "s1", text: "A missing guardrail on a platform 14 feet up", bucket: "stop" },
              { id: "s2", text: "An access ladder attached at the end of the scaffold", bucket: "ok" },
              { id: "s3", text: "Workers climbing the cross braces", bucket: "stop" },
              { id: "s4", text: "A tag showing the competent person inspected it this morning", bucket: "ok" },
              { id: "s5", text: "A gap between planks big enough for a foot", bucket: "stop" },
              { id: "s6", text: "Base plates on mudsills on firm ground", bucket: "ok" },
            ],
            explanation: "Many sites use a green, yellow or red tag system to show the inspection result. No tag, or a red tag, means do not use it.",
          },
          {
            type: "knowledge-check",
            question: "At what height does OSHA require fall protection on a scaffold?",
            options: ["6 feet", "10 feet", "15 feet", "20 feet"],
            correctIndex: 1,
            explanation: "Scaffold work requires fall protection above 10 feet. Most other construction work uses 6 feet.",
            optionRationales: ["6 feet is the general construction trigger, not the scaffold one.", "Correct.", "Too high.", "Too high."],
          },
          {
            type: "knowledge-check",
            question: "A scaffold's maximum intended load is 1,000 pounds. What must it be able to support, at minimum?",
            options: ["1,000 lb", "2,000 lb", "4,000 lb plus its own weight", "Its own weight only"],
            correctIndex: 2,
            explanation: "Its own weight plus 4 times the maximum intended load.",
            optionRationales: ["No safety margin.", "Not enough margin.", "Correct.", "It must carry workers and materials too."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Using the scenario, write a short message to the competent person listing every problem you saw on the scaffold and what you need fixed before you climb.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "excavations-and-trenching",
    title: "Excavations and Trenching",
    description:
      "Why trenches kill, when a protective system is required, how to get in and out, and what the competent person checks before anyone enters.",
    duration: "26 min",
    videoUrl: "https://www.youtube.com/embed/kNWju9JThQs",
    objectives: [
      "Explain why trench collapses are so deadly",
      "Know when a protective system is required",
      "Compare sloping, shoring and shielding",
      "Apply the rules for egress, spoil piles and daily inspection",
      "Call 811 before digging",
    ],
    sections: [
      {
        heading: "A wall of dirt weighs as much as a car",
        blocks: [
          {
            type: "scenario",
            role: "You are on a utility crew laying pipe.",
            text: "The trench is 6 feet deep with straight walls and no trench box, the excavated dirt is piled right at the edge, and the only way out is to climb the wall. It rained last night. The foreman says, \"Just jump in, it's a quick connection.\"",
            task: "Recognize the deadly setup and know what has to be in place before anyone goes in.",
          },
          {
            type: "paragraph",
            text: "A cubic yard of soil can weigh as much as a car. When a trench wall collapses, a worker can be buried in seconds, with no time to climb out. That is why OSHA's excavation rules are strict, and why the protective system comes before the work, not after.",
          },
          {
            type: "table",
            caption: "Key excavation rules (29 CFR 1926 Subpart P)",
            columns: ["Rule", "Detail"],
            rows: [
              ["Protective system", "Required in trenches 5 feet deep or more, unless the excavation is entirely in stable rock"],
              ["Engineer design", "Trenches 20 feet deep or more need a protective system designed by a registered professional engineer"],
              ["Egress", "A ladder, stairway or ramp in trenches 4 feet deep or more, within 25 feet of lateral travel"],
              ["Spoil piles", "Kept at least 2 feet back from the edge"],
              ["Competent person", "Inspects daily before work starts, and after rain or anything that changes conditions"],
              ["Utilities", "Call 811 before digging so buried lines are marked"],
            ],
          },
        ],
      },
      {
        heading: "Soil types and the daily inspection",
        blocks: [
          {
            type: "paragraph",
            text: "The competent person classifies the soil, because the soil decides how much the walls must be sloped or supported. Weaker soil needs a flatter slope. These are the maximum allowable slopes for excavations under 20 feet deep in OSHA's sloping appendix.",
          },
          {
            type: "table",
            caption: "Soil types and maximum slopes (Subpart P, Appendix B)",
            columns: ["Soil", "Description", "Maximum slope (horizontal : vertical)"],
            rows: [
              ["Stable rock", "Solid rock that stays intact when exposed", "Vertical (90°)"],
              ["Type A", "The most stable soil, such as clay", "¾ : 1 (53°)"],
              [
                "Type B",
                "Medium stability, such as silt or soil that has been disturbed",
                "1 : 1 (45°)",
              ],
              [
                "Type C",
                "The least stable, such as gravel, sand, submerged soil or soil with water seeping out",
                "1½ : 1 (34°)",
              ],
            ],
          },
          {
            type: "list",
            items: [
              "Call 811 before digging, so underground utility lines are located and marked.",
              "The competent person inspects the excavation daily before work, as needed during the shift, and after rain or anything else that increases the hazard.",
              "In excavations deeper than 4 feet where a hazardous atmosphere could exist, test the air before anyone enters.",
              "Keep heavy equipment and materials back from the edge, and never work under a raised bucket or suspended load.",
              "Do not work in a trench with water collecting in it unless the competent person has taken steps to protect against the hazards, such as removing the water.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "If the competent person finds evidence of a possible cave-in or other hazard, everyone gets out until it is fixed. If you are told to enter a trench without protection, ask for the hazard to be fixed and report it. Under certain conditions, the law protects workers who refuse work that puts them in imminent danger.",
          },
        ],
      },
      {
        heading: "Protective systems",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Three ways to protect a trench",
            prompt: "Drag each description to its method.",
            items: [
              { id: "p1", text: "Sloping or benching", match: "Cutting the walls back at an angle so they cannot collapse in" },
              { id: "p2", text: "Shoring", match: "Supporting the walls with hydraulic or timber supports to prevent movement" },
              { id: "p3", text: "Shielding", match: "A trench box that protects workers inside if the walls do collapse" },
            ],
            explanation: "The competent person picks the method based on soil type, depth, water and nearby loads.",
          },
          {
            type: "knowledge-check",
            question: "In the scenario, which problems must be fixed before anyone enters? Choose the most complete answer.",
            options: [
              "Only the spoil pile",
              "A protective system, egress, spoil pile moved back, and an inspection after the rain",
              "Only a ladder",
              "Nothing, since it is a quick job",
            ],
            correctIndex: 1,
            explanation: "At 6 feet a protective system is required, egress is required at 4 feet, spoil must be 2 feet back, and rain calls for a new inspection.",
            optionRationales: ["That is only one of four problems.", "Correct.", "A ladder does not stop a collapse.", "Most trench deaths happen on quick jobs."],
          },
          {
            type: "knowledge-check",
            question: "How deep must a trench be before a protective system is required (outside stable rock)?",
            options: ["3 feet", "4 feet", "5 feet", "20 feet"],
            correctIndex: 2,
            explanation: "5 feet. At 20 feet the system must also be designed by a professional engineer.",
            optionRationales: ["Too shallow for the rule, though a competent person may still require protection.", "4 feet is the egress trigger.", "Correct.", "20 feet is the engineer-design trigger."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "You are the competent person for the trench in the scenario. Write your pre-entry checklist with at least six items, and the two sentences you would say to the foreman about why no one enters yet.",
      },
    ],
  },
];
