import { Lesson } from "@/types/lesson";

/**
 * Security Guard Modules 2 to 4: emergency situations, access control and
 * patrol, and communications and public relations. These follow the topic
 * areas New York's 8-hour pre-assignment course covers (role, legal powers
 * and limitations, emergency situations, communications and public
 * relations, access control, ethics and conduct), as listed by NYS DCJS.
 * Concept preparation only; it is not approved training. Every site and
 * person is invented. No class dates or due dates.
 */

export const m2: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "fire-and-evacuation",
    title: "Fire, Alarms and Evacuation",
    description:
      "Know your site's emergency plan before you need it, respond to a fire alarm with RACE, choose and use the right extinguisher, and run an evacuation that accounts for everyone.",
    duration: "26 min",
    videoUrl: "https://www.youtube.com/embed/A8HoPJjsIgY",
    objectives: [
      "Find the parts of a site emergency plan that apply to your post",
      "Respond to a fire with RACE",
      "Match extinguisher classes to the fires they fight, and use PASS",
      "Help run an evacuation and report who is accounted for",
    ],
    sections: [
      {
        heading: "The plan is read before the alarm",
        blocks: [
          {
            type: "scenario",
            role: "You are the overnight guard at a 12-story office building in Brooklyn.",
            text: "At 2:10 AM the fire alarm panel lights up: smoke detector, 7th floor, east stairwell. You have never read the building's emergency plan, so you do not know whether there is a cleaning crew upstairs, which stairs they should use, or where the fire department wants to meet you.",
            task: "Know the plan before your first shift, and act on it in the right order when the alarm sounds.",
          },
          {
            type: "list",
            items: [
              "Where the alarm panel, the post orders and the emergency phone list are",
              "Exits, stairwells, and which ones are for evacuation",
              "The assembly point, and who counts people there",
              "Who is in the building on your shift: cleaning crews, contractors, tenants working late",
              "Where the fire department connection, sprinkler controls and elevator recall key are",
              "Who you notify, and in what order",
            ],
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "RACE",
            prompt: "Put the fire response steps in order.",
            items: [
              { id: "r1", text: "Rescue: move anyone in immediate danger, if you can do it safely" },
              { id: "r2", text: "Alarm: pull the alarm and call 911" },
              { id: "r3", text: "Contain: close doors to slow the fire and smoke" },
              { id: "r4", text: "Extinguish or evacuate: use an extinguisher only on a small fire with a clear exit behind you; otherwise get out" },
            ],
            explanation:
              "Life safety comes first, and the fire department needs to be on its way before you try anything else. A closed door can hold back smoke for many minutes.",
          },
        ],
      },
      {
        heading: "Extinguishers",
        blocks: [
          {
            type: "table",
            caption: "Fire classes",
            columns: ["Class", "Fuel", "Example"],
            rows: [
              ["A", "Ordinary combustibles", "Paper, wood, trash, cloth"],
              ["B", "Flammable liquids and gases", "Gasoline, solvents, propane"],
              ["C", "Energized electrical equipment", "A server rack, a panel, an appliance"],
              ["D", "Combustible metals", "Some industrial and lab settings"],
              ["K", "Cooking oils and fats", "Commercial kitchens"],
            ],
          },
          {
            type: "paragraph",
            text: "Most buildings use ABC extinguishers, which work on the three most common classes. To use one, remember PASS: Pull the pin, Aim at the base of the fire, Squeeze the handle, Sweep side to side. Never use water on a grease or electrical fire.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Fight a fire only if it is small, you have the right extinguisher and have been trained on it, the room is not filling with smoke, and your exit is behind you. If any of those is not true, close the door and leave. Your job is to get people out and get the fire department in.",
          },
        ],
      },
      {
        heading: "Running the evacuation",
        blocks: [
          {
            type: "paragraph",
            text: "In an evacuation a guard directs people to the right exits, keeps them out of elevators, checks the areas the plan assigns to you, and meets the fire department with what they need: the location of the alarm, who may still be inside, and keys or access cards. At the assembly point, help account for everyone and report anyone missing to the fire department, not by going back in yourself.",
          },
          {
            type: "knowledge-check",
            question: "A trash can is burning in a lobby. Smoke is light, you have an ABC extinguisher and the main exit is behind you. What comes first?",
            options: [
              "Spray the fire right away",
              "Make sure the alarm is pulled and 911 is called, then use PASS",
              "Open the windows",
              "Go upstairs to warn tenants",
            ],
            correctIndex: 1,
            explanation: "RACE puts the alarm before extinguishing. A small fire can grow fast, and the fire department should already be coming if it does.",
            optionRationales: [
              "Extinguishing comes after the alarm.",
              "Correct.",
              "Fresh air feeds the fire.",
              "The alarm warns everyone faster and keeps you near the exit.",
            ],
          },
          {
            type: "knowledge-check",
            question: "Which extinguisher class is for a kitchen grease fire?",
            options: ["A", "C", "D", "K"],
            correctIndex: 3,
            explanation: "Class K is made for cooking oils and fats.",
            optionRationales: ["A is ordinary combustibles.", "C is electrical.", "D is metals.", "Correct."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Pick a building you know: a school, a store, your workplace. Find and write down its exits, the alarm pull stations near the entrance, the nearest extinguisher and its class, and where you would expect the assembly point to be. Then write the first three things you would say on the phone to 911 for a fire on the 7th floor.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "medical-threats-and-hazards",
    title: "Medical Emergencies, Threats and Suspicious Items",
    description:
      "Respond to a medical emergency within your training, handle a bomb threat call, recognize a suspicious item, and follow Run, Hide, Fight in an active-threat event.",
    duration: "31 min",
    videoUrl: "https://www.youtube.com/embed/w2-9vBIuTkE",
    objectives: [
      "Call 911 with the right information and guide responders in",
      "Act within your training in a medical emergency",
      "Take a bomb threat call and record what the caller says",
      "Respond to a suspicious item without touching or moving it",
      "Explain Run, Hide, Fight",
    ],
    sections: [
      {
        heading: "Call, guide, protect",
        blocks: [
          {
            type: "scenario",
            role: "You are the lobby guard at a busy hospital clinic building.",
            text: "A visitor collapses near the elevators. Minutes later the front desk takes a call: a man says there is a bomb in the building and hangs up. That afternoon a backpack sits by itself next to a pillar for twenty minutes.",
            task: "Handle each one the way your training and the site plan say, and nothing more.",
          },
          {
            type: "table",
            caption: "A useful 911 call",
            columns: ["Say", "Example"],
            rows: [
              ["Where you are, exactly", "\"480 Fulton Street, main lobby, by the elevators\""],
              ["What happened", "\"An adult man collapsed and is not responding\""],
              ["What is being done", "\"Someone is starting CPR; I'm getting the AED\""],
              ["Where you will meet them", "\"A guard will meet you at the Fulton Street entrance\""],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Give only the first aid you are trained and certified to give, such as CPR and using an AED. Keep the area clear, send someone to meet EMS, and hold the elevator for them. Write the report afterward: times, what you saw, who helped.",
          },
        ],
      },
      {
        heading: "Threats and suspicious items",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Bomb threat by phone: stay calm, keep the caller talking, and do not hang up. Use your site's bomb threat checklist to write down the exact words, the voice, background sounds and the time.",
              "Notify your supervisor and 911 at once, following the site plan. Management decides whether to evacuate.",
              "Suspicious item: do not touch, move or open it. Note what it looks like and where it is, move people away, and call it in.",
              "Do not use a radio or cell phone close to a suspicious item. Follow your site's distance rule and step away before you transmit.",
            ],
          },
          {
            type: "key-terms",
            terms: [
              { term: "Run", definition: "If there is a safe way out, leave, leave your belongings, help others if you can, and call 911 when you are safe." },
              { term: "Hide", definition: "If you cannot get out, hide out of view, lock or block the door, silence your phone and stay quiet." },
              { term: "Fight", definition: "Only as a last resort, when your life is in immediate danger, act with as much force as you can to stop the attacker." },
            ],
          },
          {
            type: "paragraph",
            text: "Run, Hide, Fight is the federal government's public guidance for an active-threat event. When police arrive, keep your hands empty and visible, follow their commands, and do not run toward them. Their first job is to stop the threat, not to help the injured.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Do or don't?",
            prompt: "Sort each action.",
            buckets: [
              { id: "do", label: "Do" },
              { id: "dont", label: "Don't" },
            ],
            items: [
              { id: "d1", text: "Write down the caller's exact words during a bomb threat", bucket: "do" },
              { id: "d2", text: "Pick up an unattended bag to look for an ID tag", bucket: "dont" },
              { id: "d3", text: "Move people away from a suspicious item and call it in", bucket: "do" },
              { id: "d4", text: "Key your radio right next to the suspicious item", bucket: "dont" },
              { id: "d5", text: "Send someone to meet EMS at the entrance", bucket: "do" },
              { id: "d6", text: "Run toward arriving police with your hands full", bucket: "dont" },
            ],
            explanation: "Your value is in observing, reporting and moving people to safety. Handling the item or the threat yourself is not your job and puts lives at risk.",
          },
          {
            type: "knowledge-check",
            question: "A caller says there is a bomb in the building. What do you do first?",
            options: [
              "Hang up and evacuate everyone yourself",
              "Keep the caller talking and record everything on the bomb threat checklist",
              "Search the building alone",
              "Ignore it; most are hoaxes",
            ],
            correctIndex: 1,
            explanation: "Details from the call help police judge the threat. Notify your supervisor and 911 as the plan says; management decides on evacuation.",
            optionRationales: [
              "You lose information, and the evacuation decision usually belongs to management with police advice.",
              "Correct.",
              "Searching alone is not your role and is dangerous.",
              "Every threat is reported.",
            ],
          },
        ],
      },
      {
        heading: "Evacuation and an active threat",
        blocks: [
          {
            type: "table",
            caption: "Evacuate or shelter in place?",
            columns: [
              "Situation",
              "Usual action",
              "Your role"
            ],
            rows: [
              [
                "Fire or smoke in the building",
                "Evacuate by the nearest safe exit",
                "Guide people out, check assigned areas if safe, and meet at the assembly point"
              ],
              [
                "Severe weather or an outside hazard",
                "Shelter in place",
                "Move people away from windows to interior areas, as your post orders say"
              ],
              [
                "Active threat inside",
                "Run, hide, fight",
                "Follow your site's plan and call 911 when it is safe"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "For an active threat, federal guidance teaches three options. Run if there is a safe way out, and help others leave. Hide if you cannot get out: lock or block doors, silence phones, and stay out of sight. Fight only as a last resort, if your life is in immediate danger. When police arrive, keep your hands visible and follow their commands."
          },
          {
            type: "worked-example",
            title: "A fire alarm in the lobby",
            task: "The fire alarm sounds while you are posted at the front desk of a busy office building.",
            steps: [
              {
                move: "Follow the building's emergency plan and your post orders.",
                why: "The plan assigns who does what, so nobody has to improvise."
              },
              {
                move: "Keep the entrance clear for firefighters and direct people to the exits, not the elevators.",
                why: "Elevators can fail or open onto a fire floor."
              },
              {
                move: "Do not let anyone back in until the fire department says it is safe.",
                why: "People often try to go back for belongings."
              },
              {
                move: "Meet the fire department and give them what you know: alarm location, anyone who needs help, and access.",
                why: "Firefighters act faster with information from someone on site."
              },
              {
                move: "Write a report after the event.",
                why: "The building and the fire department may need a record."
              }
            ],
            result: "People are out, firefighters have access and information, and the event is documented.",
            takeaway: "Know the plan before the alarm, and follow it when it sounds."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write the incident report for the visitor who collapsed in this lesson's scenario. Use made-up but realistic times. Include who called 911, who did CPR, when EMS arrived, and where the patient was taken. Write observations only.",
      },
    ],
  },
];

export const m3: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "access-control",
    title: "Access Control and Visitor Management",
    description:
      "Control who gets in: check credentials, sign in visitors and deliveries, stop tailgating, and handle keys and badges so the system cannot be beaten by a friendly face.",
    duration: "29 min",
    videoUrl: "https://www.youtube.com/embed/7z07vwPGR3o",
    objectives: [
      "Check identification and credentials consistently",
      "Run a visitor sign-in, escort and badge process",
      "Recognize and stop tailgating",
      "Control keys, access cards and deliveries",
      "Deny entry politely and professionally",
    ],
    sections: [
      {
        heading: "The front door is the job",
        blocks: [
          {
            type: "scenario",
            role: "You staff the lobby desk of an office building.",
            text: "A man in a delivery vest carrying a box says, \"Floor 9, they're expecting me,\" and walks toward the turnstile behind an employee who has just badged in. He is friendly, it is busy, and stopping him feels rude.",
            task: "Apply the access rules to everyone, the same way, every time.",
          },
          {
            type: "table",
            caption: "Access control at a glance",
            columns: ["Who", "What you check", "What you do"],
            rows: [
              ["Employees and tenants", "A valid badge, every time", "Watch each badge scan; one badge, one person"],
              ["Visitors", "Photo ID and a host who expects them", "Sign them in, call the host, issue a visitor badge, escort if required"],
              ["Contractors", "Company ID and a work order or approval", "Sign them in, note the work area and expected end time"],
              ["Deliveries", "The recipient and the package", "Use the delivery process: the loading dock, the mailroom, or the host comes down"],
            ],
          },
          {
            type: "key-terms",
            terms: [
              { term: "Tailgating (piggybacking)", definition: "Following an authorized person through a controlled door without using your own credential. The most common way access control fails." },
              { term: "Visitor log", definition: "A record of every visitor: name, company, host, time in, time out and badge number." },
              { term: "Key control", definition: "Signing out every key and access card, getting it back, and reporting any that are lost right away." },
            ],
          },
        ],
      },
      {
        heading: "Saying no, politely",
        blocks: [
          {
            type: "paragraph",
            text: "Most people who try to walk past the desk are not a threat. They are in a hurry, or they assume the rules are for someone else. A calm, consistent script works on both: \"Good morning. I just need to sign you in. Who are you here to see?\" If the host cannot be reached, the visitor waits in the lobby. You are not refusing the person; you are following the process.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Let them in, or follow the process?",
            prompt: "Sort each situation.",
            buckets: [
              { id: "in", label: "Allow, as the rules say" },
              { id: "proc", label: "Stop and follow the process" },
            ],
            items: [
              { id: "a1", text: "A tenant scans a valid badge alone", bucket: "in" },
              { id: "a2", text: "A person walks in right behind a tenant without scanning", bucket: "proc" },
              { id: "a3", text: "A visitor shows ID and the host confirms by phone", bucket: "in" },
              { id: "a4", text: "A contractor has no work order and says the manager knows", bucket: "proc" },
              { id: "a5", text: "A delivery driver wants to take a box to floor 9 himself", bucket: "proc" },
              { id: "a6", text: "An employee says she left her badge at home", bucket: "proc" },
            ],
            explanation: "A forgotten badge, a missing work order and a delivery all have a process, usually a temporary badge or a call to the host. Following it every time is what makes access control work.",
          },
          {
            type: "knowledge-check",
            question: "In the scenario, what should you say?",
            options: [
              "Nothing; he has a box and a vest",
              "\"Hi, I'll need to sign you in, or I can call floor 9 to come down for the package.\"",
              "\"You can't come in here.\"",
              "Call the police",
            ],
            correctIndex: 1,
            explanation: "A friendly, specific request applies the delivery process without accusing anyone.",
            optionRationales: [
              "A vest and a box are exactly how people tailgate.",
              "Correct.",
              "Too blunt, and it does not tell him what to do.",
              "Nothing here is a crime; follow the process.",
            ],
          },
          {
            type: "knowledge-check",
            question: "An employee loses her access card. What should happen?",
            options: [
              "Nothing until she finds it",
              "Report it at once so the card can be turned off, and issue a temporary badge by the site process",
              "Lend her yours",
              "Prop the door so she can get in",
            ],
            correctIndex: 1,
            explanation: "A lost card is a working key in someone else's hand until it is turned off.",
            optionRationales: ["Anyone who finds it can use it.", "Correct.", "Never share credentials.", "A propped door defeats the whole system."],
          },
        ],
      },
      {
        heading: "Badges, logs and tailgating",
        blocks: [
          {
            type: "table",
            caption: "Keeping access records",
            columns: [
              "Record",
              "What it holds",
              "Why"
            ],
            rows: [
              [
                "Visitor log",
                "Name, company, person visited, time in and time out, badge number",
                "Shows who was in the building and when"
              ],
              [
                "Temporary badges",
                "Issued at check-in, returned at check-out",
                "An unreturned badge can let someone back in later"
              ],
              [
                "Lost badge reports",
                "Whose badge, when it was lost, and when it was deactivated",
                "A lost badge must stop working quickly"
              ],
              [
                "Key log",
                "Who signed out each key, and when it came back",
                "Keys are as important as badges"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Tailgating (also called piggybacking) is when someone follows an authorized person through a secured door without using their own credential. It is one of the most common ways unauthorized people get in, because stopping it feels rude."
          },
          {
            type: "worked-example",
            title: "Someone following through the door",
            task: "You see a woman with no visible badge walk through a secured door right behind an employee who badged in.",
            steps: [
              {
                move: "Approach politely: \"Hi, can I see your badge, please?\"",
                why: "A friendly, direct question is usually all it takes."
              },
              {
                move: "If she has no badge, direct her to the visitor desk to sign in.",
                why: "Every visitor follows the same process."
              },
              {
                move: "If she refuses or leaves quickly, note her description and direction, and report it per your post orders.",
                why: "Your job is to observe and report, not to chase or restrain."
              },
              {
                move: "Write it up, and remind employees at the next briefing not to hold doors for people without badges.",
                why: "Tailgating is stopped mostly by changing habits."
              }
            ],
            result: "The person is either properly signed in or reported, and the gap is addressed.",
            takeaway: "Everyone badges in, every time."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write a one-page visitor procedure for a small office lobby: what the guard says, what ID is checked, what is written in the log, how the host is contacted, when an escort is required, and what happens at sign-out.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "patrol-and-observation",
    title: "Patrol and Observation",
    description:
      "Patrol so you notice what matters: vary routes and times, use every sense, check what your post orders require, and document what you find.",
    duration: "22 min",
    videoUrl: "https://www.youtube.com/embed/mUkz9YQ3mGc",
    objectives: [
      "Plan a patrol that is not predictable",
      "Spot safety hazards as well as security problems",
      "Use checkpoints and post orders correctly",
      "Write a patrol log entry that someone else can act on",
    ],
    sections: [
      {
        heading: "Predictable patrols protect no one",
        blocks: [
          {
            type: "scenario",
            role: "You patrol a parking garage and warehouse on the overnight shift.",
            text: "You walk the same route at the top of every hour because it is easy to remember. A week later, a car break-in happens at 2:40 AM, twenty minutes after you passed and twenty minutes before you would return.",
            task: "Patrol in a way that deters, notices and records.",
          },
          {
            type: "list",
            items: [
              "Vary your route, direction and timing, within what your post orders allow.",
              "Use every sense: a smell of smoke or gas, the sound of running water, a door that is warm.",
              "Look for safety hazards, not just intruders: blocked exits, propped fire doors, spills, broken lights, damaged fences.",
              "Scan checkpoints or tour points if your site uses them; they record that the patrol happened.",
              "Know what normal looks like, so you notice what is different.",
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Security or safety?",
            prompt: "Sort what you find on patrol.",
            buckets: [
              { id: "sec", label: "Security issue" },
              { id: "saf", label: "Safety hazard" },
            ],
            items: [
              { id: "p1", text: "A cut in the perimeter fence", bucket: "sec" },
              { id: "p2", text: "A fire door propped open with a wedge", bucket: "saf" },
              { id: "p3", text: "A car window smashed in the garage", bucket: "sec" },
              { id: "p4", text: "Oil spilled across a walkway", bucket: "saf" },
              { id: "p5", text: "An exit sign with its light out", bucket: "saf" },
              { id: "p6", text: "A loading dock door left unlocked", bucket: "sec" },
            ],
            explanation: "Both go in your log. A propped fire door is also a security gap, and some findings are both. Report what you see; the post orders say who fixes it.",
          },
        ],
      },
      {
        heading: "What to do with what you find",
        blocks: [
          {
            type: "table",
            caption: "Common findings on patrol (follow your post orders)",
            columns: ["You find", "Do this"],
            rows: [
              [
                "A door that should be locked is open",
                "Look for signs of forced entry. If there are none, secure it and log it. If there are, do not go in alone: call your supervisor or 911 and watch from a safe spot.",
              ],
              [
                "Smoke, fire or a burning smell",
                "Pull the alarm or call 911 as your plan says, help people get out, and meet the fire department. Do not fight a fire unless trained and it is small.",
              ],
              [
                "Water leak or flooding",
                "Report it right away so facilities can shut off the water. Keep people away from water near electrical equipment.",
              ],
              [
                "An injured or ill person",
                "Call 911, give first aid only if trained, and send someone to meet responders.",
              ],
              [
                "An unattended bag or package that seems suspicious",
                "Do not touch or move it. Move people away, call 911 and your supervisor, and follow your site plan, which may say not to use a radio or phone close to it.",
              ],
              [
                "Someone breaking in or stealing",
                "Observe and report. Do not chase or try to stop the person unless your post orders and training allow it.",
              ],
            ],
          },
          {
            type: "paragraph",
            text: "A description is only useful if it is specific. Describe people from head to toe: sex, approximate age, height and build, hair, clothing from top to bottom, and anything distinctive such as a tattoo, a limp or a bag. Describe vehicles by color, year, make, model and body style, then any damage or stickers, and the license plate and state.",
          },
          {
            type: "tip",
            text: "Write times as you go, in the 24-hour format your site uses. Reconstructing times at the end of the shift is where most report errors come from.",
          },
        ],
      },
      {
        heading: "Write it so someone can act",
        blocks: [
          {
            type: "table",
            caption: "Weak and strong log entries",
            columns: ["Weak", "Strong"],
            rows: [
              ["\"Patrol done, all good.\"", "\"0215 Patrol levels P1 to P3 and warehouse. All doors secure. Light out at P2 stairwell, reported to facilities.\""],
              ["\"Suspicious guy in garage.\"", "\"0240 Male, about 6 ft, black hoodie, gray backpack, trying car door handles on P2 row C. Called 911 at 0241. Left on foot toward Atlantic Ave.\""],
            ],
          },
          {
            type: "knowledge-check",
            question: "Why vary patrol times?",
            options: [
              "To make the shift less boring",
              "So no one can predict when you will pass and plan around it",
              "Because checkpoints require it",
              "It does not matter",
            ],
            correctIndex: 1,
            explanation: "A predictable patrol tells a thief exactly when the coast is clear.",
            optionRationales: ["That is a side benefit at most.", "Correct.", "Checkpoints record patrols; they do not require random times.", "It is the main point of patrol."],
          },
          {
            type: "knowledge-check",
            question: "On patrol you find a fire door propped open with a wedge. What do you do?",
            options: [
              "Leave it; someone must need it",
              "Remove the wedge, close the door, log it, and report it per post orders",
              "Report it at the end of the week",
              "Lock it permanently",
            ],
            correctIndex: 1,
            explanation: "A propped fire door lets fire and smoke spread and lets anyone in. Fix it if your orders allow, and always log it.",
            optionRationales: ["It is a fire and security hazard.", "Correct.", "Report it now.", "Fire doors must stay usable as exits."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write a patrol log for one hour of an overnight shift at a parking garage, with at least four entries. Include one safety hazard, one security issue and one all-clear check, each with a time, a location and what you did.",
      },
    ],
  },
];

export const m4: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "public-relations-and-radio",
    title: "Public Relations and Radio Communication",
    description:
      "Represent the site well to everyone you meet, give clear directions and answers, and talk on the radio in short, plain messages.",
    duration: "22 min",
    videoUrl: "https://www.youtube.com/embed/78MCzNyFB74",
    objectives: [
      "Greet, help and redirect members of the public professionally",
      "Handle complaints without arguing",
      "Use radio procedure: identify, keep it short, use plain language",
      "Spell names and plates with the phonetic alphabet",
    ],
    sections: [
      {
        heading: "You are the face of the building",
        blocks: [
          {
            type: "scenario",
            role: "You are the guard at a shopping center entrance.",
            text: "In ten minutes you give directions to a lost shopper, calm a driver who was ticketed in the fire lane, and radio a supervisor about a child separated from her mother. Each person will remember how you spoke to them.",
            task: "Help people well, and communicate clearly with your team.",
          },
          {
            type: "list",
            items: [
              "Stand where you can be seen and approached. Greet people.",
              "Give specific directions: \"Down this hall, second left, next to the pharmacy.\"",
              "Listen to a complaint all the way through before answering. Acknowledge it: \"I understand that's frustrating.\"",
              "Explain the rule and what the person can do next, instead of arguing about the rule.",
              "Know where to send people: management, customer service, lost and found.",
            ],
          },
        ],
      },
      {
        heading: "When someone is upset",
        blocks: [
          {
            type: "paragraph",
            text: "Most of the difficult conversations a guard has are about rules: parking, bag checks, closing time, a door the person is not allowed through. The person is usually upset with the rule, not with you. Your job is to keep the conversation calm and give the person a way forward.",
          },
          {
            type: "worked-example",
            title: "The ticketed driver from the scenario",
            task: "A driver got a ticket for parking in the fire lane. He walks up angry: \"I was gone for two minutes. This is a joke.\"",
            steps: [
              {
                move: "Let him finish without interrupting",
                why: "People calm down faster when they feel heard. Interrupting restarts the complaint.",
              },
              {
                move: "Acknowledge: \"I understand. That's frustrating when you were only gone a few minutes.\"",
                why: "Acknowledging the feeling is not agreeing that the ticket is wrong.",
              },
              {
                move: "Explain the reason briefly: \"The fire lane has to stay clear so a fire truck can reach the building.\"",
                why: "A reason makes the rule feel less personal than \"those are the rules.\"",
              },
              {
                move: "Give him an option: \"Management can explain how to dispute it. The office is past the escalator on the left.\"",
                why: "Ending with something he can do moves the conversation forward.",
              },
              {
                move: "If he keeps escalating, step back and call your supervisor on the radio",
                why: "You never have to win the argument. Getting help is part of the job.",
              },
            ],
            result: "The driver leaves to talk to management instead of arguing with you.",
            takeaway: "Listen, acknowledge, explain, give an option. Stay calm and keep your distance.",
          },
          {
            type: "table",
            caption: "Radio words worth knowing (follow your site's procedures)",
            columns: ["Word", "Meaning"],
            rows: [
              ["Go ahead", "I'm ready for your message"],
              ["Stand by", "Wait; I will get back to you"],
              ["Say again", "Repeat your last message"],
              ["Copy / Received", "I heard and understood"],
              ["Emergency traffic", "Clear the channel for an urgent message"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Never give personal information about a tenant, employee or visitor over the radio or to a person who asks at the desk, such as which office someone works in or when they leave. Offer to call the person or take a message.",
          },
        ],
      },
      {
        heading: "On the radio",
        blocks: [
          {
            type: "table",
            caption: "Radio procedure",
            columns: ["Rule", "Example"],
            rows: [
              ["Think before you key", "Know what you will say before you press the button"],
              ["Call who you want, then say who you are", "\"Base, Post 3.\" Wait for \"Post 3, go ahead.\""],
              ["Keep it short and plain", "\"Lost child, female, about 5, pink jacket, at the food court entrance.\""],
              ["Confirm", "\"Copy\" or \"Received\" when you understand"],
              ["No personal talk, no names over the air unless needed", "Radios can be overheard"],
            ],
          },
          {
            type: "paragraph",
            text: "Many agencies now use plain language instead of 10-codes, because codes mean different things at different sites. Use the phonetic alphabet to spell names and license plates: A is Alpha, B is Bravo, C is Charlie, D is Delta, E is Echo, and so on to Z, Zulu.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Phonetic alphabet",
            prompt: "Drag each word to its letter.",
            items: [
              { id: "ph1", text: "K", match: "Kilo" },
              { id: "ph2", text: "M", match: "Mike" },
              { id: "ph3", text: "R", match: "Romeo" },
              { id: "ph4", text: "T", match: "Tango" },
              { id: "ph5", text: "V", match: "Victor" },
              { id: "ph6", text: "Y", match: "Yankee" },
            ],
            explanation: "\"KMR 4T\" becomes \"Kilo Mike Romeo four Tango.\" Over a noisy radio, M and N, or B and D, sound alike; the words do not.",
          },
          {
            type: "knowledge-check",
            question: "Which radio message is best?",
            options: [
              "\"Hey, um, is anybody there? There's something going on over here maybe.\"",
              "\"Base, Post 3. Water leak, second floor men's room, spreading into the hall.\"",
              "\"10-4, 10-20, 10-33!\"",
              "\"It's me, call me on my cell.\"",
            ],
            correctIndex: 1,
            explanation: "Who you are calling, who you are, what, and where, in plain words.",
            optionRationales: ["No identification, no facts.", "Correct.", "Codes may not mean the same thing to everyone.", "Radio exists so the team hears it."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write three radio messages for this lesson's scenario: the lost child, a car blocking the fire lane (plate KMR 4T), and a request for a supervisor to talk with the ticketed driver. Then write what you would say to the driver in 3 to 4 sentences.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "ethics-licensing-and-career",
    title: "Ethics, Licensing and Your First Year",
    description:
      "Hold the ethical line when no one is watching, follow New York's training and registration path, and build a reputation that gets you better posts.",
    duration: "22 min",
    videoUrl: "https://www.youtube.com/embed/5qT1UK_I88E",
    objectives: [
      "Recognize the ethical pressures guards face",
      "Describe New York's training and registration requirements",
      "Plan the first 90 days on a new post",
      "Explain what keeps a registration in good standing",
    ],
    sections: [
      {
        heading: "Integrity on the overnight shift",
        blocks: [
          {
            type: "scenario",
            role: "You are three weeks into your first security job.",
            text: "A coworker suggests you sign the patrol log for each other so you can both take longer breaks. A store manager offers you free merchandise to \"look the other way\" on employee bag checks. Nobody would ever know.",
            task: "Know why these matter, and what keeps you employed and registered.",
          },
          {
            type: "list",
            items: [
              "Never sign a log for a patrol you did not do. A false log can surface in a lawsuit or an investigation, with your name on it.",
              "Do not accept gifts or favors that could affect how you do the job.",
              "Treat everyone the same. Suspicion must rest on behavior you can describe, not on how someone looks.",
              "Keep what you learn on the job confidential.",
              "Do not sleep, drink, or use your phone for personal things on post.",
            ],
          },
        ],
      },
      {
        heading: "New York's path",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Put the steps in order",
            prompt: "Arrange New York's requirements for an unarmed guard in the order they happen.",
            items: [
              { id: "s1", text: "Complete the 8-hour pre-assignment course at a DCJS-approved school" },
              { id: "s2", text: "Apply to the Department of State for a security guard registration card" },
              { id: "s3", text: "Start working, and complete 16 hours of on-the-job training within 90 days" },
              { id: "s4", text: "Complete an 8-hour annual in-service course every year you hold the registration" },
            ],
            explanation: "The 8-hour course comes first and is required for the application. Armed work adds a pistol license, a 47-hour firearms course and annual firearms training.",
          },
          {
            type: "callout",
            variant: "info",
            text: "This site's coursework is preparation only. It is not a DCJS-approved course and does not count toward any requirement. Take your required courses at an approved school, and keep every certificate.",
          },
        ],
      },
      {
        heading: "Keeping your registration, and moving up",
        blocks: [
          {
            type: "paragraph",
            text: "Your New York registration card is good for two years. To renew it, you must have completed two 8-hour annual in-service courses during that registration period. Once the card expires you may not work as a guard, and if it stays expired for six months or more you have to apply for a new registration instead of renewing.",
          },
          {
            type: "table",
            caption: "Keep a simple career file",
            columns: ["What to keep", "Why"],
            rows: [
              [
                "Every training certificate (8-hour, 16-hour, each annual in-service)",
                "You need proof of the courses for renewal and for new employers",
              ],
              [
                "Your registration card's expiration date, on your calendar 90 days ahead",
                "You can renew up to 90 days before it expires",
              ],
              [
                "Copies of commendations, good reviews and extra training",
                "Evidence for a raise, a supervisor job or a better post",
              ],
              [
                "A list of posts you have worked and their types (retail, hospital, residential, construction)",
                "Employers place guards by experience",
              ],
            ],
          },
          {
            type: "list",
            items: [
              "Learn your post orders better than anyone. Guards who know the site are trusted with more.",
              "Write clean, complete reports. Supervisors read them, and so do clients.",
              "Ask about additional training. Fire safety, first aid and CPR, and site-specific certificates make you eligible for more posts. In New York City, many building posts also require an FDNY Certificate of Fitness, such as a fire guard certificate.",
              "A common path is guard, then site supervisor, then account or operations manager. Each step depends on reliability first.",
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Requirements change. Check the New York Department of State and DCJS websites for the current rules before you renew, and keep every certificate.",
          },
        ],
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "knowledge-check",
            question: "A coworker asks you to sign the patrol log for his rounds while he takes a long break. What do you do?",
            options: [
              "Sign it; he would do it for you",
              "Decline, and log only the patrols you did",
              "Sign it once",
              "Leave the log blank",
            ],
            correctIndex: 1,
            explanation: "The log is a legal record. Signing a false entry is dishonest and can cost you your job and your registration.",
            optionRationales: ["That is falsifying a record.", "Correct.", "Once is still a false record.", "Your own patrols should be logged."],
          },
          {
            type: "knowledge-check",
            question: "When must the 16-hour on-the-job training be completed in New York?",
            options: ["Before applying", "Within 90 days of starting work", "Within one year", "Only if armed"],
            correctIndex: 1,
            explanation: "The 8-hour course comes before applying; the 16-hour course within 90 days of employment.",
            optionRationales: ["That is the 8-hour course.", "Correct.", "Too late.", "All guards complete it."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write a 90-day plan for your first security job: when you will finish your on-the-job training, three things you will learn about your post in week one, and two habits that will make your supervisor trust you with a better post.",
      },
    ],
  },
];
