import { Lesson } from "@/types/lesson";

/**
 * EMT Modules 2 to 4: airway, breathing and circulation; medical
 * emergencies; trauma and operations. Concept preparation for an approved
 * EMT program only. Everything an EMT does is governed by state protocols
 * and medical direction; these lessons teach the ideas so classroom and
 * skills time is spent practicing. Figures follow current AHA adult CPR
 * guidance and Stop the Bleed teaching. Every patient is invented.
 * No class dates or due dates.
 */

export const m2: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "airway-and-breathing",
    title: "Airway and Breathing",
    description:
      "Recognize a patient who is not breathing well, open and keep the airway open, and understand the tools you will learn to use in your program.",
    duration: "31 min",
    videoUrl: "https://www.youtube.com/embed/WY3HVZQ-RmA",
    objectives: [
      "Recognize adequate and inadequate breathing",
      "Choose a head-tilt, chin-lift or a jaw-thrust to open the airway",
      "Describe what oral and nasal airways do, and when each is avoided",
      "Explain why oxygen and ventilation follow protocol",
    ],
    sections: [
      {
        heading: "Nothing else matters without an airway",
        blocks: [
          {
            type: "scenario",
            role: "You are an EMT student on your first ride-along.",
            text: "A man was found on the floor of a laundromat. He is snoring loudly, will not wake to his name, and there is a bump on his forehead. Your partner says, \"Airway first. And remember the bump.\"",
            task: "Open and protect the airway in a way that fits what happened to the patient.",
          },
          {
            type: "table",
            caption: "Is the breathing adequate?",
            columns: ["Adequate", "Inadequate: act now"],
            rows: [
              ["Adult rate about 12 to 20 per minute, regular", "Too fast, too slow, or irregular"],
              ["Chest rises and falls equally", "Shallow or uneven chest rise"],
              ["Speaks in full sentences", "Can only say a few words at a time"],
              ["Normal skin color", "Blue or gray lips or skin (cyanosis)"],
              ["Quiet breathing", "Snoring, gurgling, wheezing or stridor (a high-pitched sound)"],
            ],
          },
          {
            type: "paragraph",
            text: "Snoring in an unresponsive patient usually means the tongue is blocking the airway. Gurgling means fluid, which needs suction. Stridor means the upper airway is narrowing. Each sound points to a different fix.",
          },
        ],
      },
      {
        heading: "Opening the airway",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Which technique?",
            prompt: "Drag each technique to when you use it.",
            items: [
              { id: "a1", text: "Head-tilt, chin-lift", match: "An unresponsive patient with no reason to suspect a spinal injury" },
              { id: "a2", text: "Jaw-thrust", match: "An unresponsive patient who may have a head or neck injury" },
              { id: "a3", text: "Suction", match: "Gurgling: fluid, blood or vomit in the mouth" },
              { id: "a4", text: "Recovery position", match: "A breathing patient with no suspected spinal injury who cannot protect their own airway" },
            ],
            explanation: "The man in the laundromat has a bump on his head, so a jaw-thrust is the safer way to open his airway.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Oropharyngeal airway (OPA)", definition: "A curved device that holds the tongue off the back of the throat. Used only in patients with no gag reflex." },
              { term: "Nasopharyngeal airway (NPA)", definition: "A soft tube placed through the nose. Tolerated by patients with a gag reflex; avoided with suspected skull fractures, by protocol." },
              { term: "Bag-valve mask (BVM)", definition: "A hand-squeezed device to breathe for a patient who is not breathing or not breathing adequately." },
              { term: "Supplemental oxygen", definition: "Given by protocol to patients with low oxygen levels or signs of respiratory distress; it is a drug with indications, not a reflex." },
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "You will practice every one of these skills, with sizing and insertion, in your program's skills lab under an instructor. This lesson is so you recognize what they are for before you get there.",
          },
          {
            type: "knowledge-check",
            question: "An unresponsive patient fell down a flight of stairs and is snoring. How do you open the airway?",
            options: ["Head-tilt, chin-lift", "Jaw-thrust", "Sit the patient up", "Wait for ALS"],
            correctIndex: 1,
            explanation: "A fall down stairs suggests a possible spinal injury, so use the jaw-thrust.",
            optionRationales: ["Tilting the head can move an injured neck.", "Correct.", "Moving an injured patient upright is unsafe.", "The airway cannot wait."],
          },
          {
            type: "knowledge-check",
            question: "What does gurgling in the airway usually mean?",
            options: ["The tongue is blocking it", "Fluid in the airway that needs suction", "Narrowing of the upper airway", "Normal breathing"],
            correctIndex: 1,
            explanation: "Gurgling is fluid. Snoring is usually the tongue; stridor is narrowing.",
            optionRationales: ["That causes snoring.", "Correct.", "That causes stridor.", "It is never normal."],
          },
        ],
      },
      {
        heading: "Oxygen and suction: what the tools do",
        blocks: [
          {
            type: "paragraph",
            text: "Once the airway is open, you decide whether the patient needs oxygen, help breathing, or suction. Your protocol and medical direction set the details. These are the tools you will practice in the skills lab."
          },
          {
            type: "table",
            caption: "Oxygen and ventilation devices",
            columns: [
              "Device",
              "Typical flow",
              "Used for"
            ],
            rows: [
              [
                "Nasal cannula",
                "1 to 6 L/min",
                "Patients breathing adequately who need a little oxygen"
              ],
              [
                "Nonrebreather mask",
                "10 to 15 L/min, bag full before placing",
                "Patients breathing adequately who need a lot of oxygen"
              ],
              [
                "Bag-valve mask with oxygen",
                "15 L/min",
                "Patients who are not breathing, or not breathing adequately"
              ]
            ]
          },
          {
            type: "list",
            items: [
              "Use pulse oximetry to guide oxygen, with the target your protocol sets.",
              "Suction when you hear gurgling. For adults, many programs teach no more than 15 seconds of suction at a time.",
              "Reassess breathing after every change: rate, chest rise, color and the sounds you hear."
            ]
          },
          {
            type: "worked-example",
            title: "A patient struggling to breathe",
            task: "A fictional 70-year-old woman is sitting upright, breathing fast, and can say only three words at a time. Her lips look slightly blue.",
            steps: [
              {
                move: "Let her stay in the position she chose.",
                why: "Patients in respiratory distress often sit up because it helps them breathe."
              },
              {
                move: "Check her oxygen saturation and give oxygen as your protocol directs.",
                why: "Speaking only a few words and blue lips mean inadequate breathing."
              },
              {
                move: "Watch her rate and effort closely.",
                why: "If she tires and breathing becomes inadequate, she may need ventilation with a BVM."
              },
              {
                move: "Reassess and report the changes to the receiving hospital.",
                why: "The hospital team needs to know how she responded."
              }
            ],
            result: "She is positioned well, getting oxygen per protocol, and being watched for signs of tiring.",
            takeaway: "Match the device to how well the patient is breathing, then reassess."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Make a one-page reference card: the normal adult breathing rate, five signs of inadequate breathing, what snoring, gurgling and stridor each mean, and when to use a jaw-thrust instead of a head-tilt, chin-lift.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "bleeding-control-and-shock",
    title: "Bleeding Control and Shock",
    description:
      "Stop life-threatening bleeding with pressure, packing and tourniquets, and recognize shock before the blood pressure drops.",
    duration: "26 min",
    videoUrl: "https://www.youtube.com/embed/lLeWrynX4Jk",
    objectives: [
      "Recognize life-threatening bleeding",
      "Control bleeding with direct pressure, wound packing and a tourniquet",
      "Recognize the early signs of shock",
      "Describe the EMT's care for a patient in shock",
    ],
    sections: [
      {
        heading: "Bleeding kills fast",
        blocks: [
          {
            type: "scenario",
            role: "You arrive at a construction site.",
            text: "A worker has a deep cut on his thigh from a saw. Bright red blood is pulsing through his jeans and pooling on the ground. He is pale, sweaty and asking for water.",
            task: "Stop the bleeding now, and recognize that he is already going into shock.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Protect yourself: gloves on.",
              "Find the source and apply firm, direct pressure with gauze or a dressing.",
              "For a deep wound in the thigh, groin, armpit or neck, pack the wound tightly with gauze (hemostatic gauze if available) and hold pressure.",
              "For life-threatening bleeding from an arm or leg, apply a tourniquet 2 to 3 inches above the wound, not over a joint, and tighten until the bleeding stops.",
              "Note the time the tourniquet was applied, and tell the receiving team. Do not loosen it in the field.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Spurting or pooling blood, blood soaking through dressings, or bleeding from a lost limb is life-threatening. Control it before anything else in the primary assessment except a blocked airway, and some protocols put it first of all.",
          },
        ],
      },
      {
        heading: "Shock",
        blocks: [
          {
            type: "paragraph",
            text: "Shock means the body's tissues are not getting enough blood and oxygen. After major bleeding the body compensates at first: the heart speeds up and blood is pulled away from the skin. Blood pressure often stays normal until late. By the time it drops, the patient is in serious danger.",
          },
        ],
      },
      {
        heading: "Early shock, late shock and internal bleeding",
        blocks: [
          {
            type: "table",
            caption: "Signs of shock",
            columns: ["Early (compensated)", "Late (decompensated)"],
            rows: [
              ["Anxiety or restlessness", "Confusion, sleepiness or unresponsiveness"],
              ["Fast pulse", "Weak or absent pulses at the wrist"],
              ["Pale, cool, sweaty skin", "Gray or blue skin"],
              ["Fast breathing", "Slow or irregular breathing"],
              ["Thirst, nausea", "Falling blood pressure"],
            ],
          },
          {
            type: "paragraph",
            text: "Internal bleeding can cause shock with no blood in sight. Suspect it after a hard blow, a fall or a crash, or when shock signs appear with no obvious cause. Look for bruising or swelling over the abdomen or chest, a tender or rigid abdomen, vomiting blood or material that looks like coffee grounds, and black, tarry stool. EMTs cannot stop internal bleeding in the field. The care is to treat for shock and transport quickly.",
          },
          {
            type: "list",
            items: [
              "If bleeding continues after a tourniquet is tightened, apply a second one just above the first, per protocol.",
              "Do not loosen or remove a tourniquet once it is applied. Leave it for the hospital.",
              "Leave the tourniquet visible. Do not cover it with a blanket or clothing.",
              "Recheck the wound and the patient's signs often during transport. Shock can progress quickly.",
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Reassess vital signs every 5 minutes for an unstable patient and every 15 minutes for a stable one, or as your protocol directs.",
          },
          {
            type: "table",
            caption: "EMT care for shock (follow your protocols)",
            columns: ["Do", "Why"],
            rows: [
              ["Control the bleeding", "Stop the cause"],
              ["Keep the airway open; give oxygen per protocol", "Support oxygen delivery"],
              ["Keep the patient warm and lying flat", "Cold worsens bleeding and shock"],
              ["Give nothing by mouth", "The patient may need surgery"],
              ["Transport quickly, and reassess often", "Shock needs a hospital"],
            ],
          },
        ],
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Early or late sign?",
            prompt: "Sort each sign of shock.",
            buckets: [
              { id: "early", label: "Early sign" },
              { id: "late", label: "Late sign" },
            ],
            items: [
              { id: "s1", text: "Anxiety or restlessness", bucket: "early" },
              { id: "s2", text: "Fast heart rate", bucket: "early" },
              { id: "s3", text: "Pale, cool, clammy skin", bucket: "early" },
              { id: "s4", text: "Thirst", bucket: "early" },
              { id: "s5", text: "Falling blood pressure", bucket: "late" },
              { id: "s6", text: "Confusion or unresponsiveness", bucket: "late" },
            ],
            explanation: "The worker in the scenario is pale, sweaty and thirsty: early shock, before the blood pressure falls.",
          },
          {
            type: "knowledge-check",
            question: "Where should a tourniquet go on a bleeding leg wound?",
            options: [
              "Directly on top of the wound",
              "2 to 3 inches above the wound, not over a joint",
              "Below the wound",
              "Over the knee joint",
            ],
            correctIndex: 1,
            explanation: "Above the wound, toward the heart, and not on a joint where it cannot compress the artery.",
            optionRationales: ["Too close to work reliably.", "Correct.", "Blood flows from above the wound.", "A joint prevents good compression."],
          },
          {
            type: "knowledge-check",
            question: "Why is a normal blood pressure not reassuring right after major bleeding?",
            options: [
              "Blood pressure cannot be measured in the field",
              "The body compensates at first, so blood pressure often falls late",
              "Blood pressure always rises in shock",
              "It is reassuring",
            ],
            correctIndex: 1,
            explanation: "Fast heart rate and pale, cool skin show shock earlier than blood pressure does.",
            optionRationales: ["It can be measured.", "Correct.", "It does not rise in hemorrhagic shock.", "Waiting for a low pressure means waiting too long."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Take a free bleeding control class, such as Stop the Bleed, if you can. Then write the steps you would take for the worker in the scenario, in order, and the three things you would tell the ambulance crew or ED nurse at handoff.",
      },
    ],
  },
];

export const m3: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "cardiac-and-respiratory-emergencies",
    title: "Cardiac Arrest, Chest Pain and Breathing Emergencies",
    description:
      "Start high-quality CPR and use an AED, recognize a heart attack that does not look like the movies, and tell asthma from other breathing emergencies.",
    duration: "33 min",
    videoUrl: "https://www.youtube.com/embed/FxSnDhWw3ig",
    objectives: [
      "Recognize cardiac arrest and start CPR with an AED",
      "Describe high-quality adult compressions",
      "Recognize typical and atypical signs of a heart attack",
      "Describe assessment and care for asthma and COPD per protocol",
    ],
    sections: [
      {
        heading: "Every minute without CPR counts",
        blocks: [
          {
            type: "scenario",
            role: "You are an EMT on a call to a gym.",
            text: "A 52-year-old man collapsed on a treadmill. He is unresponsive and taking occasional gasping breaths. A bystander says, \"He's still breathing, so he's okay, right?\"",
            task: "Recognize cardiac arrest, start CPR and use the AED without delay.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Occasional gasping is not normal breathing. An unresponsive patient who is not breathing normally gets CPR and an AED right away.",
          },
          {
            type: "table",
            caption: "High-quality adult CPR (current AHA guidance)",
            columns: ["Element", "Target"],
            rows: [
              ["Rate", "100 to 120 compressions per minute"],
              ["Depth", "At least 2 inches, not more than 2.4 inches"],
              ["Recoil", "Let the chest come all the way back up"],
              ["Interruptions", "As few and as short as possible"],
              ["Ratio without an advanced airway", "30 compressions to 2 breaths"],
              ["AED", "Turn it on and follow the prompts as soon as it arrives"],
            ],
          },
        ],
      },
      {
        heading: "Chest pain and breathing",
        blocks: [
          {
            type: "paragraph",
            text: "A heart attack often causes chest pressure or squeezing that may spread to the arm, jaw or back, with sweating, nausea and shortness of breath. Women, older adults and people with diabetes may have only fatigue, nausea, shortness of breath or vague discomfort. Treat any patient with possible heart symptoms as a heart attack until proven otherwise, and follow your protocol, which may include aspirin and oxygen.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Possible heart attack?",
            prompt: "Sort each patient.",
            buckets: [
              { id: "yes", label: "Treat as a possible heart attack" },
              { id: "no", label: "Something else is more likely" },
            ],
            items: [
              { id: "c1", text: "A 60-year-old with crushing chest pressure and sweating", bucket: "yes" },
              { id: "c2", text: "A 70-year-old woman with diabetes, sudden fatigue, nausea and shortness of breath", bucket: "yes" },
              { id: "c3", text: "A 45-year-old with jaw pain and sweating that started while shoveling snow", bucket: "yes" },
              { id: "c4", text: "A 20-year-old with sharp chest pain only when someone presses on one rib after a fall", bucket: "no" },
            ],
            explanation: "Atypical presentations are common, which is why the bar for treating chest symptoms as cardiac is low. Pain that is reproduced by pressing on a recent injury points elsewhere, but your protocol still guides assessment.",
          },
          {
            type: "table",
            caption: "Breathing emergencies",
            columns: ["Condition", "What you may see", "EMT care per protocol"],
            rows: [
              ["Asthma attack", "Wheezing, tight chest, trouble speaking", "Position of comfort, oxygen, help with the patient's prescribed inhaler if protocol allows"],
              ["COPD flare", "Long history, chronic cough, pursed-lip breathing", "Position of comfort, oxygen as protocol directs, transport"],
              ["Severe allergic reaction (anaphylaxis)", "Hives, swelling of face or throat, wheezing, low blood pressure", "Epinephrine auto-injector per protocol, oxygen, rapid transport"],
            ],
          },
          {
            type: "knowledge-check",
            question: "In the scenario, the man is unresponsive with occasional gasps. What do you do?",
            options: [
              "Watch him; he is breathing",
              "Start CPR and attach the AED",
              "Sit him up",
              "Give him water",
            ],
            correctIndex: 1,
            explanation: "Gasping is a sign of cardiac arrest, not normal breathing.",
            optionRationales: ["Waiting loses minutes he does not have.", "Correct.", "He needs compressions, not positioning.", "Never give anything by mouth to an unresponsive patient."],
          },
          {
            type: "knowledge-check",
            question: "What compression rate is recommended for adult CPR?",
            options: ["60 to 80 per minute", "80 to 100 per minute", "100 to 120 per minute", "As fast as possible"],
            correctIndex: 2,
            explanation: "100 to 120 compressions per minute, with full recoil.",
            optionRationales: ["Too slow.", "Too slow.", "Correct.", "Too fast reduces depth and recoil."],
          },
        ],
      },
      {
        heading: "Using an AED",
        blocks: [
          {
            type: "list",
            items: [
              "Turn the AED on and follow its voice prompts.",
              "Expose the chest. Dry it if it is wet, and remove any medication patch, wiping the skin.",
              "Place the pads as shown on them. If the patient has an implanted device, place the pad beside it, not over it.",
              "Make sure no one is touching the patient while it analyzes.",
              "If a shock is advised, clear everyone and press the shock button.",
              "Resume CPR right away, starting with compressions, for about 2 minutes until the AED analyzes again."
            ],
            ordered: true
          },
          {
            type: "table",
            caption: "Special situations",
            columns: [
              "Situation",
              "What to do"
            ],
            rows: [
              [
                "Child under 8",
                "Use pediatric pads or a pediatric setting if available; if not, use adult pads"
              ],
              [
                "Wet chest or patient in water",
                "Move the patient out of standing water and dry the chest"
              ],
              [
                "Hairy chest",
                "Press firmly; if the pads will not stick, remove them to pull the hair, or shave if a razor is in the kit"
              ],
              [
                "Medication patch",
                "Remove it and wipe the skin before placing a pad"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "The gym call, with the AED",
            task: "Back at the gym: the man on the floor is unresponsive and gasping. Your partner starts compressions as you open the AED.",
            steps: [
              {
                move: "Turn on the AED first and follow its prompts.",
                why: "The prompts walk you through every step under stress."
              },
              {
                move: "Place the pads while compressions continue.",
                why: "Every pause in compressions lowers blood flow to the heart and brain."
              },
              {
                move: "Call \"clear\" and check visually before analysis and before any shock.",
                why: "Nobody touching the patient keeps the rhythm reading accurate and keeps rescuers safe."
              },
              {
                move: "Restart compressions immediately after the shock.",
                why: "The heart needs blood flow right away, even if the shock worked."
              }
            ],
            result: "Compressions with very short pauses, and a shock delivered as soon as the AED advised it.",
            takeaway: "Pads on early, pauses short, compressions right after the shock."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "If you are not already certified, find a BLS or CPR class near you; most EMT programs require one. Then write a short script of what you would say and do in the first 60 seconds of the gym call, including what you tell the bystander.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "stroke-diabetes-and-seizures",
    title: "Stroke, Diabetic Emergencies and Seizures",
    description:
      "Spot a stroke with BE-FAST and find the last known well time, recognize low blood sugar, and keep a seizing patient safe.",
    duration: "31 min",
    videoUrl: "https://www.youtube.com/embed/GXKTIX1QquY",
    objectives: [
      "Use BE-FAST to recognize a possible stroke",
      "Explain why the last known well time matters",
      "Recognize hypoglycemia and know when oral glucose is safe",
      "Protect a patient during and after a seizure",
    ],
    sections: [
      {
        heading: "Three emergencies that look alike",
        blocks: [
          {
            type: "scenario",
            role: "You respond to an office for a \"confused woman.\"",
            text: "A 58-year-old woman is slurring her words and cannot lift her right arm. A coworker says she skipped lunch and takes insulin. Another says she had a seizure last year. Low blood sugar, a stroke and the time after a seizure can all look like this.",
            task: "Gather the facts that tell them apart, and get the timing right.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "B: Balance", definition: "Sudden loss of balance or coordination." },
              { term: "E: Eyes", definition: "Sudden vision loss or blurred vision in one or both eyes." },
              { term: "F: Face", definition: "One side of the face droops when the patient smiles." },
              { term: "A: Arms", definition: "One arm drifts down when both are raised." },
              { term: "S: Speech", definition: "Slurred speech, or trouble finding words or understanding." },
              { term: "T: Time", definition: "Find the last known well time and transport fast; stroke treatments depend on time." },
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Last known well is the last time someone saw the patient normal, not when the symptoms were found. A patient found at 8 AM who went to bed normal at 11 PM has a last known well of 11 PM. Hospitals use this time to decide on treatment.",
          },
        ],
      },
      {
        heading: "Blood sugar and seizures",
        blocks: [
          {
            type: "table",
            caption: "Hypoglycemia (low blood sugar)",
            columns: ["Signs", "EMT care per protocol"],
            rows: [
              ["Confusion, odd behavior, sweating, shakiness, pale skin, fast heart rate; can mimic a stroke or being drunk", "Check blood glucose if your protocol allows. Give oral glucose only if the patient is awake enough to swallow and protect the airway. If not, keep the airway open and transport."],
            ],
          },
          {
            type: "list",
            items: [
              "During a seizure: protect the head, move hard objects away, and time it.",
              "Do not restrain the patient and never put anything in the mouth.",
              "After the seizure: place the patient on their side, check the airway and breathing, and expect confusion for a while (the postictal period).",
              "A seizure lasting more than 5 minutes, or seizures back to back without waking, is an emergency.",
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Do or don't?",
            prompt: "Sort each action for a seizing patient.",
            buckets: [
              { id: "do", label: "Do" },
              { id: "dont", label: "Don't" },
            ],
            items: [
              { id: "z1", text: "Time the seizure", bucket: "do" },
              { id: "z2", text: "Put a bite block or spoon in the mouth", bucket: "dont" },
              { id: "z3", text: "Cushion the head", bucket: "do" },
              { id: "z4", text: "Hold the arms and legs down", bucket: "dont" },
              { id: "z5", text: "Turn the patient on their side afterward", bucket: "do" },
              { id: "z6", text: "Give oral glucose during the seizure", bucket: "dont" },
            ],
            explanation: "Protect, time and position. Anything in the mouth or restraint can cause injury.",
          },
          {
            type: "knowledge-check",
            question: "A man was last seen normal at 10 PM and found with arm weakness at 7 AM. What is the last known well time?",
            options: ["7 AM", "10 PM", "Midnight", "Unknown, so it does not matter"],
            correctIndex: 1,
            explanation: "Last known well is the last time he was seen normal: 10 PM.",
            optionRationales: ["That is when symptoms were found.", "Correct.", "That is a guess.", "It always matters; report it exactly."],
          },
          {
            type: "knowledge-check",
            question: "When is oral glucose appropriate for a diabetic patient, by protocol?",
            options: [
              "Always",
              "Only if the patient can swallow and protect their airway",
              "Only if the patient is unresponsive",
              "Never",
            ],
            correctIndex: 1,
            explanation: "An unresponsive patient could choke. Oral glucose is for a patient awake enough to swallow.",
            optionRationales: ["Not for patients who cannot swallow.", "Correct.", "That is when it is most dangerous.", "It is a standard EMT treatment where protocols allow."],
          },
        ],
      },
      {
        heading: "High or low sugar, and the report to the hospital",
        blocks: [
          {
            type: "table",
            caption: "Hypoglycemia and hyperglycemia",
            columns: [
              "",
              "Low blood sugar (hypoglycemia)",
              "High blood sugar, possible DKA"
            ],
            rows: [
              [
                "How fast it comes on",
                "Minutes",
                "Hours to days"
              ],
              [
                "Skin",
                "Pale, cool and sweaty",
                "Warm and dry"
              ],
              [
                "Breathing",
                "Usually normal",
                "Deep and fast, sometimes with a fruity smell"
              ],
              [
                "Other signs",
                "Shaky, confused, may act drunk",
                "Very thirsty, urinating a lot, nausea, weakness"
              ],
              [
                "EMT care per protocol",
                "Oral glucose only if awake and able to swallow",
                "Airway, oxygen as needed, rapid transport"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Calling in a possible stroke",
            task: "The woman at the office has right arm weakness and slurred speech. Her blood glucose is normal, so low sugar is not the cause. Her coworker last saw her normal at 1:15 PM.",
            steps: [
              {
                move: "Give her age and sex, and the chief complaint: a possible stroke.",
                why: "The hospital decides in seconds whether to activate its stroke team."
              },
              {
                move: "Give the last known well time: 1:15 PM.",
                why: "Treatment choices depend on how long ago symptoms began."
              },
              {
                move: "Report what BE-FAST found: right arm drift and slurred speech.",
                why: "Specific findings are more useful than \"looks like a stroke.\""
              },
              {
                move: "Report her blood glucose, vital signs, what you did, and your arrival time.",
                why: "A normal glucose rules out the most common stroke mimic."
              }
            ],
            result: "The hospital's stroke team is ready when you arrive, with the time and findings they need.",
            takeaway: "Last known well, BE-FAST findings, glucose and arrival time."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "For the woman in the scenario, list the questions you would ask her coworkers and the checks you would make to tell a stroke from low blood sugar. Then write your radio report to the hospital in 4 to 5 sentences, including the last known well time.",
      },
    ],
  },
];

export const m4: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "trauma-and-splinting",
    title: "Trauma, Splinting and Burns",
    description:
      "Use the mechanism of injury, check pulse, movement and sensation, splint the joints above and below, and estimate a burn with the rule of nines.",
    duration: "26 min",
    videoUrl: "https://www.youtube.com/embed/ngG6UnD1nhw",
    objectives: [
      "Use the mechanism of injury to anticipate hidden injuries",
      "Check pulse, motor and sensation before and after splinting",
      "Splint to immobilize the joint above and below a bone injury",
      "Estimate burn size with the rule of nines",
    ],
    sections: [
      {
        heading: "The mechanism tells you where to look",
        blocks: [
          {
            type: "scenario",
            role: "You respond to a bicycle crash.",
            text: "A 30-year-old cyclist hit a car door at speed. His left forearm is bent at an odd angle, and that is all he wants to talk about. His helmet is cracked.",
            task: "Treat the obvious injury well, without missing the ones the mechanism suggests.",
          },
          {
            type: "paragraph",
            text: "The mechanism of injury is how the force reached the body: a fall, a crash, a blow. A cracked helmet means a hard blow to the head; a high-speed crash can injure organs you cannot see. Your primary assessment still comes first, and the mechanism decides how carefully you look for hidden injury and whether your protocol calls for spinal motion restriction.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Check pulse, motor function and sensation (PMS) beyond the injury.",
              "Immobilize the joint above and the joint below a suspected fracture.",
              "Pad the splint and secure it without cutting off circulation.",
              "Recheck pulse, motor and sensation after splinting, and often during transport.",
              "Apply cold and elevate when appropriate, per protocol.",
            ],
          },
        ],
      },
      {
        heading: "Specific injuries",
        blocks: [
          {
            type: "table",
            caption: "Common injuries and EMT care (follow your protocols)",
            columns: ["Injury", "Care"],
            rows: [
              [
                "Open fracture (bone ends through the skin)",
                "Control bleeding, cover the wound with a sterile dressing, and splint. Do not push bone ends back in.",
              ],
              [
                "Dislocation",
                "Splint the joint in the position you found it. Do not try to put it back.",
              ],
              [
                "Impaled object",
                "Stabilize it in place with bulky dressings. Remove it only if it blocks the airway or prevents CPR, as your protocol allows.",
              ],
              [
                "Amputation",
                "Control bleeding at the stump. Wrap the part in sterile gauze as your protocol directs, seal it in a plastic bag and keep it cool, never directly on ice. Transport it with the patient.",
              ],
              [
                "Open chest wound",
                "Cover with an occlusive dressing per protocol and watch closely for worsening breathing.",
              ],
              [
                "Possible head injury",
                "Watch for confusion, repeated vomiting, unequal pupils or a falling level of consciousness, and report changes immediately.",
              ],
            ],
          },
        ],
      },
      {
        heading: "Burns",
        blocks: [
          {
            type: "table",
            caption: "Rule of nines (adult)",
            columns: ["Area", "Percent of body surface"],
            rows: [
              ["Head and neck", "9%"],
              ["Each arm", "9%"],
              ["Front of the torso", "18%"],
              ["Back of the torso", "18%"],
              ["Each leg", "18%"],
              ["Genital area", "1%"],
            ],
          },
          {
            type: "paragraph",
            text: "Stop the burning first: remove the patient from the source, and cool a burn with clean, cool water, not ice. Remove jewelry before swelling starts. Cover the burn with a dry, clean dressing and keep the patient warm. Children use a different chart because their heads are larger in proportion.",
          },
          {
            type: "table",
            caption: "Burn depth",
            columns: ["Depth", "What you see"],
            rows: [
              ["Superficial", "Red, painful, no blisters, like a sunburn"],
              ["Partial thickness", "Red, blistered, very painful, may look wet"],
              [
                "Full thickness",
                "White, brown, leathery or charred; may have little pain because nerve endings are damaged",
              ],
            ],
          },
          {
            type: "paragraph",
            text: "For scattered or irregular burns, the patient's own palm, including the fingers, is about 1% of their body surface. Burns to the face, hands, feet, genitals or major joints, burns that go all the way around a limb, electrical and chemical burns, and burns with possible smoke inhalation are serious even when they are small. Your protocols say when a patient goes to a burn center.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "With electrical burns, make sure the power is off before you touch the patient. With chemical burns, protect yourself, brush off dry chemical first, then flush with large amounts of water.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Estimate the burn",
            prompt: "Drag each percentage to the burn it describes (adult rule of nines).",
            items: [
              { id: "b1", text: "One arm", match: "9%" },
              { id: "b2", text: "Both arms", match: "18%" },
              { id: "b3", text: "The front of the torso and the head", match: "27%" },
              { id: "b4", text: "Both legs", match: "36%" },
            ],
            explanation: "Add the regions: 9 for one arm; 9 + 9 for both arms; 18 + 9 for the front torso and head; 18 + 18 for both legs.",
          },
          {
            type: "knowledge-check",
            question: "Before and after splinting a broken forearm, what do you check?",
            options: ["Blood pressure only", "Pulse, motor function and sensation in the hand", "The patient's pain score only", "Nothing"],
            correctIndex: 1,
            explanation: "PMS before and after shows whether the injury or the splint is cutting off circulation or nerves.",
            optionRationales: ["Blood pressure does not check the limb.", "Correct.", "Pain matters, but it does not check circulation.", "A splint can do harm if not rechecked."],
          },
          {
            type: "knowledge-check",
            question: "An adult has burns on the front of the torso and both arms. About how much body surface?",
            options: ["18%", "27%", "36%", "45%"],
            correctIndex: 2,
            explanation: "18 (front torso) + 9 + 9 (arms) = 36%.",
            optionRationales: ["That is the torso only.", "That counts one arm.", "Correct.", "That adds too much."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "For the cyclist, list the hidden injuries the mechanism suggests, the steps to splint his forearm, and what you will reassess during transport.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "lifting-documentation-and-handoff",
    title: "Lifting, Documentation and Handoff",
    description:
      "Protect your back with safe lifting, document a call so it holds up, and hand off a patient with a report the hospital can act on.",
    duration: "24 min",
    videoUrl: "https://www.youtube.com/embed/rZ-NILBnRk8",
    objectives: [
      "Use a power lift and communicate during every move",
      "Write a patient care report with objective, complete information",
      "Give a short, structured handoff report",
      "Protect patient privacy during and after the call",
    ],
    sections: [
      {
        heading: "The job is not over at the stretcher",
        blocks: [
          {
            type: "scenario",
            role: "You are finishing a call with your partner.",
            text: "You carried a 230-pound patient down three flights of stairs, the ED is busy, and the nurse has 30 seconds to listen to you. Your patient care report still has to be written before the next call.",
            task: "Move patients without getting hurt, and pass on information clearly in person and in writing.",
          },
          {
            type: "list",
            items: [
              "Plan the lift and the route before you lift. Know your own limits, and get more hands when you need them.",
              "Power lift: feet shoulder-width apart, back straight, lift with your legs, and keep the load close to your body.",
              "Do not twist while carrying. Move your feet instead.",
              "Count out loud so everyone lifts at the same time: \"On three. One, two, three.\"",
            ],
          },
        ],
      },
      {
        heading: "Handoff and documentation",
        blocks: [
          {
            type: "table",
            caption: "A structured handoff (one common format)",
            columns: ["Part", "Example"],
            rows: [
              ["Patient", "\"58-year-old woman\""],
              ["Chief complaint and history", "\"Right arm weakness and slurred speech, last known well 11:40. History of diabetes.\""],
              ["Findings", "\"BE-FAST positive for face, arm and speech. Glucose 104. BP 168/94, pulse 88, breathing 18.\""],
              ["Treatment and response", "\"Oxygen per protocol, no change in symptoms during transport.\""],
            ],
          },
          {
            type: "paragraph",
            text: "The patient care report (PCR) is a medical and legal record. Write what you saw, measured and did, with times, in objective language. Use quotes for what the patient said. If it is not documented, it did not happen. The PCR is protected health information: share it only as your agency's policy allows.",
          },
        ],
      },
      {
        heading: "Moving equipment and the PCR narrative",
        blocks: [
          {
            type: "table",
            caption: "Choose the right device (follow your agency's protocols)",
            columns: ["Device", "Used for"],
            rows: [
              [
                "Wheeled stretcher",
                "Moving the patient to and from the ambulance on level ground",
              ],
              [
                "Stair chair",
                "Carrying a seated patient down stairs or through narrow halls, when the patient can sit",
              ],
              [
                "Scoop stretcher",
                "Lifting a patient off the ground with little movement, by splitting it and sliding the halves under",
              ],
              [
                "Long backboard or vacuum mattress",
                "Moving a patient who must stay flat, per protocol",
              ],
              [
                "Emergency drag (clothes, blanket or shoulder drag)",
                "Only when the scene is immediately dangerous, such as fire, and there is no time for a device",
              ],
            ],
          },
          {
            type: "paragraph",
            text: "The narrative is the part of the PCR where you tell the story of the call in order. Many agencies use a structure so nothing is left out. One common structure is CHART: Chief complaint, History, Assessment, Rx (treatment), Transport.",
          },
          {
            type: "worked-example",
            title: "A short CHART narrative",
            task: "You transported the stroke patient from the handoff example. Write the narrative.",
            steps: [
              {
                move: "C: \"58 y/o female, chief complaint right arm weakness and slurred speech.\"",
                why: "Start with why EMS was called, in the patient's or caller's terms.",
              },
              {
                move: "H: \"Per husband, last known well 11:40. Hx diabetes. Meds per list given to ED.\"",
                why: "Say where the history came from. The source matters if it is wrong.",
              },
              {
                move: "A: \"Pt alert, speech slurred. BE-FAST positive face, arm, speech. Glucose 104 mg/dL. BP 168/94, P 88, R 18.\"",
                why: "Record what you measured and observed, with the actual numbers.",
              },
              {
                move: "R: \"O2 per protocol. No change in symptoms en route.\"",
                why: "Every treatment, with its time and the patient's response.",
              },
              {
                move: "T: \"Transported to stroke center, report given to ED RN at 12:22. Pt condition unchanged.\"",
                why: "Close with where the patient went, to whom, and when.",
              },
            ],
            result: "A narrative another provider can read in a minute and know exactly what happened.",
            takeaway: "Objective, in order, with times. If you made a mistake, follow your agency's correction process. Never erase or overwrite an entry.",
          },
        ],
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Objective or not?",
            prompt: "Sort each statement for a PCR.",
            buckets: [
              { id: "obj", label: "Objective: write it" },
              { id: "sub", label: "Opinion: rewrite it" },
            ],
            items: [
              { id: "o1", text: "\"Pulse 112, skin pale and cool\"", bucket: "obj" },
              { id: "o2", text: "\"Patient was drunk\"", bucket: "sub" },
              { id: "o3", text: "\"Patient states, 'I had four beers'\"", bucket: "obj" },
              { id: "o4", text: "\"Patient was faking pain\"", bucket: "sub" },
              { id: "o5", text: "\"Tourniquet applied to left thigh at 14:32\"", bucket: "obj" },
            ],
            explanation: "Write what you observed and what the patient said. Labels like drunk or faking are conclusions that may be wrong and can follow the patient.",
          },
          {
            type: "knowledge-check",
            question: "What is the safest way to lift a stretcher?",
            options: [
              "Bend at the waist and lift fast",
              "Keep your back straight, lift with your legs, keep the load close, and lift on a count",
              "Lift and twist toward the ambulance",
              "Lift alone to save time",
            ],
            correctIndex: 1,
            explanation: "The power lift and a shared count protect both of you.",
            optionRationales: ["Bending at the waist strains the back.", "Correct.", "Twisting while loaded causes back injury.", "Get help for heavy patients."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write a PCR narrative (6 to 8 sentences) for the bleeding worker in Module 2 or the cardiac arrest in Module 3, with made-up times and vital signs. Then write the 30-second handoff you would give the ED nurse.",
      },
    ],
  },
];
