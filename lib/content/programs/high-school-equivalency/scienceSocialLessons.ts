import { Lesson } from "@/types/lesson";

/**
 * HSE Module 3 additions: science practice, social studies practice, and a
 * mixed practice set. All passages, tables and data are invented for
 * practice; they are not exam items. Content weightings are the ones
 * GED Testing Service publishes for the Science and Social Studies tests.
 */

export const scienceSocialLessons: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "science-practice",
    title: "Science Practice: Experiments and Data",
    description:
      "Read an experiment the way the science test asks you to: find the variables and the control, read the data table, and pick the conclusion the data actually support.",
    duration: "26 min",
    videoUrl: "https://www.youtube.com/embed/PyDpxM5cJy4",
    objectives: [
      "Identify the independent variable, dependent variable and control group",
      "Tell a hypothesis from a conclusion",
      "Calculate a mean from a data table",
      "Choose a conclusion that stays inside the data",
    ],
    sections: [
      {
        heading: "What the science test covers",
        blocks: [
          {
            type: "table",
            caption: "GED Science content (as published by GED Testing Service)",
            columns: ["Area", "Share of the test", "Examples"],
            rows: [
              ["Life science", "About 40%", "Cells, the human body, genetics, ecosystems"],
              ["Physical science", "About 40%", "Matter, chemical reactions, energy, motion and forces"],
              ["Earth and space science", "About 20%", "Weather, the water cycle, natural resources, the solar system"],
            ],
          },
          {
            type: "paragraph",
            text: "Whatever the topic, most questions give you a passage, a table or a graph and ask what it shows. The skills on this page work on all three areas.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Hypothesis", definition: "A testable prediction made before the experiment: \"If plants get more fertilizer, they will grow taller.\"" },
              { term: "Independent variable", definition: "The thing the scientist changes on purpose." },
              { term: "Dependent variable", definition: "The thing that is measured to see if it changed." },
              { term: "Controlled variables", definition: "Things kept the same so they cannot explain the result." },
              { term: "Control group", definition: "The group that gets no treatment, used for comparison." },
              { term: "Conclusion", definition: "What the data show, stated after the experiment." },
            ],
          },
        ],
      },
      {
        heading: "Practice with a made-up experiment",
        blocks: [
          {
            type: "scenario",
            role: "A student tests fertilizer on bean plants.",
            text: "She plants 20 bean plants in the same soil, in the same window, and waters each one the same amount. She splits them into four groups of 5 and gives each group a different amount of fertilizer each week. After 4 weeks she measures each plant and records the average height of each group.",
            task: "Find the variables and decide what the data support.",
          },
          {
            type: "table",
            caption: "Average plant height after 4 weeks (invented data)",
            columns: ["Fertilizer per week", "Average height (cm)"],
            rows: [
              ["0 g", "12"],
              ["5 g", "18"],
              ["10 g", "22"],
              ["15 g", "21"],
            ],
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Name the parts of the experiment",
            prompt: "Match each part of the bean plant experiment to its role.",
            items: [
              { id: "v1", text: "Amount of fertilizer", match: "Independent variable" },
              { id: "v2", text: "Plant height", match: "Dependent variable" },
              { id: "v3", text: "Same soil, window and water", match: "Controlled variables" },
              { id: "v4", text: "The group that got 0 g", match: "Control group" },
            ],
            explanation: "She changed the fertilizer, measured the height, kept everything else the same, and compared against plants with none.",
          },
          {
            type: "worked-example",
            title: "Finding a mean",
            task: "The five plants in the 5 g group measured 14, 16, 18, 20 and 22 cm. What is the mean height?",
            steps: [
              { move: "Add them: 14 + 16 + 18 + 20 + 22 = 90", why: "The mean starts with the total." },
              { move: "Divide by how many: 90 ÷ 5 = 18", why: "Five plants, so divide by 5." },
            ],
            result: "18 cm, which matches the table.",
            takeaway: "Mean = total ÷ number of values. The test also asks for the median (middle value) and range (highest minus lowest). Here the median is 18 and the range is 22 − 14 = 8.",
          },
          {
            type: "knowledge-check",
            question: "Which conclusion do the data support?",
            options: [
              "More fertilizer always makes plants taller",
              "Height increased up to 10 g per week, then stayed about the same at 15 g",
              "Fertilizer has no effect on plant height",
              "Fertilizer is harmful to bean plants",
            ],
            correctIndex: 1,
            explanation: "From 0 to 10 g height rose; at 15 g it was about the same (21 vs 22). \"Always\" goes beyond the data.",
            optionRationales: ["15 g did not beat 10 g.", "Correct.", "All fertilized groups grew taller than the control.", "Every fertilized group grew more than the control."],
          },
          {
            type: "knowledge-check",
            question: "Why did the student keep the soil, window and water the same for every plant?",
            options: [
              "To save money",
              "So that only the fertilizer could explain differences in height",
              "Because bean plants need sunlight",
              "To make the plants grow faster",
            ],
            correctIndex: 1,
            explanation: "Controlled variables rule out other explanations for the result.",
            optionRationales: ["Not the scientific reason.", "Correct.", "True, but not why they were kept the same.", "Keeping them equal does not speed growth."],
          },
          {
            type: "knowledge-check",
            question: "Which statement is a hypothesis?",
            options: [
              "The 10 g group grew to 22 cm",
              "If plants get more fertilizer, then they will grow taller",
              "The plants were measured after 4 weeks",
              "Height leveled off after 10 g",
            ],
            correctIndex: 1,
            explanation: "A hypothesis is a testable prediction, often written as if... then....",
            optionRationales: ["That is a result.", "Correct.", "That is a step in the method.", "That is a conclusion."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Design your own simple experiment, such as whether the temperature of water changes how fast sugar dissolves. Write the hypothesis, the independent and dependent variables, three controlled variables, and what your control group would be.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "social-studies-practice",
    title: "Social Studies Practice: Civics, Maps and Economics",
    description:
      "Practice the topics the social studies test returns to most: how the branches check each other, what key amendments protect, reading a map, and supply and demand.",
    duration: "31 min",
    videoUrl: "https://www.youtube.com/embed/letptU_Ty_o",
    objectives: [
      "Match each branch of government to a check it has on another",
      "Connect key amendments to the rights they protect",
      "Use a map's legend and scale",
      "Predict how price changes when supply or demand changes",
    ],
    sections: [
      {
        heading: "What the social studies test covers",
        blocks: [
          {
            type: "table",
            caption: "GED Social Studies content (as published by GED Testing Service)",
            columns: ["Area", "Share of the test"],
            rows: [
              ["Civics and government", "About 50%"],
              ["U.S. history", "About 20%"],
              ["Economics", "About 15%"],
              ["Geography and the world", "About 15%"],
            ],
          },
          {
            type: "paragraph",
            text: "Civics is half the test, so it pays to know how government works. As with science, most questions give you a document, a chart or a map and ask what it shows.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Checks and balances",
            prompt: "Match each check to the branch that holds it.",
            items: [
              { id: "k1", text: "Can veto a bill passed by Congress", match: "Executive (the President)" },
              { id: "k2", text: "Can override a veto with a two-thirds vote in both houses", match: "Legislative (Congress)" },
              { id: "k3", text: "Can rule a law unconstitutional", match: "Judicial (the courts)" },
              { id: "k4", text: "Senate confirms federal judges the President nominates", match: "Legislative (the Senate)" },
            ],
            explanation: "Each branch can limit the others, so no single branch holds all the power.",
          },
          {
            type: "table",
            caption: "Amendments that come up often",
            columns: ["Amendment", "What it protects"],
            rows: [
              ["1st", "Freedom of religion, speech, press, assembly and petition"],
              ["4th", "Protection from unreasonable searches and seizures"],
              ["5th", "Right not to testify against yourself; due process"],
              ["6th", "Right to a speedy, public trial and to a lawyer"],
              ["13th", "Ended slavery"],
              ["19th", "Women's right to vote"],
            ],
          },
        ],
      },
      {
        heading: "Maps and economics",
        blocks: [
          {
            type: "worked-example",
            title: "Using a map scale",
            task: "A map's scale says 1 inch = 50 miles. Two towns are 3.5 inches apart on the map. How far apart are they?",
            steps: [
              { move: "Multiply map distance by the scale: 3.5 × 50", why: "Each inch stands for 50 miles." },
              { move: "3.5 × 50 = 175", why: "Half an inch is 25 miles, so 3 inches is 150 and 0.5 is 25." },
            ],
            result: "175 miles.",
            takeaway: "Always read the legend (what the colors and symbols mean) and the scale before answering a map question.",
          },
          {
            type: "paragraph",
            text: "Supply is how much of something sellers offer. Demand is how much buyers want. When demand rises and supply stays the same, prices tend to rise. When supply rises and demand stays the same, prices tend to fall.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "What happens to the price?",
            prompt: "Sort each situation by what usually happens to price.",
            buckets: [
              { id: "up", label: "Price tends to rise" },
              { id: "down", label: "Price tends to fall" },
            ],
            items: [
              { id: "p1", text: "A heat wave makes everyone want fans; stores have the same number", bucket: "up" },
              { id: "p2", text: "A huge apple harvest fills the markets", bucket: "down" },
              { id: "p3", text: "A storm destroys half the orange crop", bucket: "up" },
              { id: "p4", text: "A new factory doubles the number of phones made, with the same number of buyers", bucket: "down" },
            ],
            explanation: "More demand or less supply pushes prices up. More supply or less demand pushes them down.",
          },
          {
            type: "knowledge-check",
            question: "Congress passes a bill and the President vetoes it. What can Congress do?",
            options: [
              "Nothing; the bill is dead",
              "Override the veto with a two-thirds vote in both the House and the Senate",
              "Ask the Supreme Court to sign it",
              "Pass it again with a simple majority",
            ],
            correctIndex: 1,
            explanation: "A two-thirds vote in both houses overrides a veto.",
            optionRationales: ["Congress can still override.", "Correct.", "The courts do not sign bills.", "A simple majority is not enough to override."],
          },
          {
            type: "knowledge-check",
            question: "Police search a home without a warrant or a legal reason. Which amendment is most involved?",
            options: ["1st", "4th", "6th", "19th"],
            correctIndex: 1,
            explanation: "The 4th Amendment protects against unreasonable searches and seizures.",
            optionRationales: ["That covers speech and religion.", "Correct.", "That covers trials.", "That covers voting."],
          },
          {
            type: "knowledge-check",
            question: "A map scale reads 1 inch = 20 miles. Two cities are 4 inches apart. How far apart are they?",
            options: ["24 miles", "40 miles", "80 miles", "5 miles"],
            correctIndex: 2,
            explanation: "4 × 20 = 80 miles.",
            optionRationales: ["That adds instead of multiplies.", "That uses 10 miles per inch.", "Correct.", "That divides."],
          },
        ],
      },
      {
        heading: "Branches of government and primary sources",
        blocks: [
          {
            type: "table",
            caption: "The three branches and how they check each other",
            columns: [
              "Branch",
              "Main job",
              "One check on another branch"
            ],
            rows: [
              [
                "Legislative (Congress)",
                "Makes laws",
                "Can override a presidential veto with a two-thirds vote in both houses"
              ],
              [
                "Executive (the President)",
                "Carries out laws",
                "Can veto bills passed by Congress"
              ],
              [
                "Judicial (the courts)",
                "Interprets laws",
                "Can rule that a law is unconstitutional"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "A primary source is something created at the time, by someone who was there: a letter, a speech, a law or a photograph. Test questions often quote one and ask what the author meant or wanted."
          },
          {
            type: "worked-example",
            title: "Reading a line from the Declaration of Independence",
            task: "\"We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness.\"",
            steps: [
              {
                move: "Ask who wrote it, when, and why: the Continental Congress, in 1776, to explain why the colonies were breaking from Britain.",
                why: "Context tells you the author's purpose."
              },
              {
                move: "Find the main claim: people have rights that cannot be taken away.",
                why: "Questions usually ask for the main idea, not a detail."
              },
              {
                move: "Translate hard words: self-evident means obvious; unalienable means cannot be taken away.",
                why: "Many wrong answers depend on misreading one word."
              },
              {
                move: "Choose the answer that matches the text, not your opinion of it.",
                why: "The test asks what the source says or means."
              }
            ],
            result: "The author's main point: governments exist to protect rights that every person has.",
            takeaway: "Who, when, why, then the main claim in your own words."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Pick a news story about a law, a court case or a price change. Write which branch of government or economic idea it involves, and one question the social studies test could ask about it.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "science-social-studies-practice-set",
    title: "Practice Set: Science and Social Studies",
    description:
      "Ten mixed practice questions with explanations. Every passage and table is invented for practice.",
    duration: "25 min",
    videoUrl: "https://www.youtube.com/embed/lG5JbbBZbd0",
    objectives: [
      "Apply data reading and civics skills under light time pressure",
      "Find the evidence for each answer before choosing",
      "Spot correlation-as-cause and too-broad distractors",
    ],
    sections: [
      {
        heading: "How to use this set",
        blocks: [
          {
            type: "list",
            items: [
              "Give yourself about 25 minutes for all ten.",
              "For each one, find the sentence or number that proves your answer before you choose.",
              "Read every explanation, including for the ones you got right.",
            ],
          },
        ],
      },
      {
        heading: "Science questions",
        blocks: [
          {
            type: "knowledge-check",
            question: "A car travels 120 miles in 2 hours. What is its average speed?",
            options: ["30 mph", "60 mph", "122 mph", "240 mph"],
            correctIndex: 1,
            explanation: "Speed = distance ÷ time = 120 ÷ 2 = 60 miles per hour.",
            optionRationales: ["That divides by 4.", "Correct.", "That adds.", "That multiplies."],
          },
          {
            type: "knowledge-check",
            question: "Plants use sunlight, water and carbon dioxide to make sugar during photosynthesis. Which gas do they release?",
            options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
            correctIndex: 2,
            explanation: "Photosynthesis takes in carbon dioxide and releases oxygen.",
            optionRationales: ["That is taken in.", "Not a product of photosynthesis.", "Correct.", "Not released by photosynthesis."],
          },
          {
            type: "knowledge-check",
            question: "Two parents each carry one dominant allele (B) and one recessive allele (b) for eye color: Bb × Bb. What is the chance a child is bb?",
            options: ["0%", "25%", "50%", "75%"],
            correctIndex: 1,
            explanation: "The Punnett square gives BB, Bb, Bb and bb: 1 out of 4 is bb, or 25%.",
            optionRationales: ["bb is possible.", "Correct.", "That is the chance of Bb.", "That is the chance of at least one B."],
          },
          {
            type: "table",
            caption: "Daily water use in a fictional town (millions of gallons)",
            columns: ["Year", "Water use"],
            rows: [["2021", "4.0"], ["2022", "4.4"], ["2023", "4.8"], ["2024", "5.2"]],
          },
          {
            type: "knowledge-check",
            question: "If the trend in the table continues, what would daily water use most likely be in 2025?",
            options: ["4.8 million gallons", "5.2 million gallons", "5.6 million gallons", "8.0 million gallons"],
            correctIndex: 2,
            explanation: "Use rises by 0.4 each year: 5.2 + 0.4 = 5.6.",
            optionRationales: ["That is 2023.", "That is 2024; the trend is rising.", "Correct.", "That doubles the 2021 value, far beyond the trend."],
          },
          {
            type: "knowledge-check",
            question: "The same town's population also grew every year from 2021 to 2024. Which statement is best supported?",
            options: [
              "Population growth definitely caused all of the increase in water use",
              "Water use and population both increased; population growth may be one reason water use rose",
              "Water use caused the population to grow",
              "The two have nothing to do with each other",
            ],
            correctIndex: 1,
            explanation: "Rising together is an association. Population growth is a reasonable explanation, but the data alone cannot prove it is the whole cause.",
            optionRationales: ["\"Definitely\" and \"all\" go beyond the data.", "Correct.", "Reverses the likely direction and asserts cause.", "Denies a clear association."],
          },
        ],
      },
      {
        heading: "Social studies questions",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which is a primary source about life in a 1930s factory town?",
            options: [
              "A 2019 textbook chapter about the Great Depression",
              "A letter a factory worker wrote to her sister in 1934",
              "A documentary made in 2010",
              "An encyclopedia article about labor history",
            ],
            correctIndex: 1,
            explanation: "A primary source was created by someone who was there at the time.",
            optionRationales: ["Written long after, by someone not there.", "Correct.", "Made decades later.", "A summary written later."],
          },
          {
            type: "knowledge-check",
            question: "A city council member says a new law limits what newspapers can print about the mayor. Which right is most at stake?",
            options: ["Right to bear arms", "Freedom of the press", "Right to a speedy trial", "Right to vote"],
            correctIndex: 1,
            explanation: "Freedom of the press is protected by the 1st Amendment.",
            optionRationales: ["That is the 2nd Amendment.", "Correct.", "That is about trials.", "That is about voting."],
          },
          {
            type: "knowledge-check",
            question: "Power in the United States is shared between the national government and the state governments. What is this called?",
            options: ["Separation of powers", "Federalism", "Judicial review", "Checks and balances"],
            correctIndex: 1,
            explanation: "Federalism divides power between national and state governments.",
            optionRationales: ["That divides power among the three branches.", "Correct.", "That is the courts' power to strike down laws.", "That is how the branches limit each other."],
          },
          {
            type: "knowledge-check",
            question: "Prices for most goods rose 4% this year, but Maria's pay stayed the same. What happened to her purchasing power?",
            options: ["It went up", "It went down", "It stayed the same", "It doubled"],
            correctIndex: 1,
            explanation: "When prices rise faster than pay, each dollar buys less. Rising prices across the economy are called inflation.",
            optionRationales: ["Her dollars buy less, not more.", "Correct.", "Prices changed, so it did not.", "Nothing in the question supports that."],
          },
          {
            type: "knowledge-check",
            question: "A political cartoon shows a giant labeled \"Big Business\" stepping on small shops. What is the cartoonist most likely arguing?",
            options: [
              "Small shops are growing quickly",
              "Large companies are crushing small businesses",
              "Big business helps small shops",
              "Shops should be bigger",
            ],
            correctIndex: 1,
            explanation: "Cartoons use symbols and size to make a point. The giant stepping on shops shows harm to small businesses.",
            optionRationales: ["The image shows the opposite.", "Correct.", "Stepping on them is not helping.", "That is not the point of the image."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Count how many you got right in each half. Go back to the lesson for the half with more misses, then take an official practice test for that subject through your testing program.",
      },
    ],
  },
];
