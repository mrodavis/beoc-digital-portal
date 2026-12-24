import { Lesson } from "@/types/lesson";

/**
 * College Preparation Module 4: choosing a program, finding and judging
 * sources, and applying and starting. Credit counts are the usual ones for
 * each credential; colleges set their own requirements, and the lessons say
 * so. All students and colleges in examples are invented. No class dates or
 * due dates.
 */

export const pathLessons: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "choosing-a-program",
    title: "Choosing a Program and a Major",
    description:
      "Compare certificates, associate degrees and bachelor's degrees, plan for transfer, and research a career before you commit to it.",
    duration: "31 min",
    videoUrl: "https://www.youtube.com/embed/ZeHqEX-DCvU",
    objectives: [
      "Compare certificates, associate degrees and bachelor's degrees",
      "Tell a transfer degree from a career degree",
      "Use reliable sources to research pay, growth and training for a career",
      "Ask the questions that protect your credits if you transfer",
    ],
    sections: [
      {
        heading: "Start with where you want to end up",
        blocks: [
          {
            type: "scenario",
            role: "You are choosing a program at a community college.",
            text: "Jordan wants to work in healthcare and maybe become a registered nurse someday. A friend says to take whatever classes fit around work. Another says to pick the cheapest certificate and start earning. Jordan is not sure which path leads where.",
            task: "Match the credential to the goal, and check that early credits will count later.",
          },
          {
            type: "table",
            caption: "Common credentials (typical; your college sets the exact requirements)",
            columns: ["Credential", "Typical length", "Usually built for"],
            rows: [
              ["Certificate", "A few months to about a year", "A specific job skill, such as medical billing or welding"],
              ["Associate in Applied Science (AAS)", "About 60 credits; 2 years full time", "Going straight to work in a field"],
              ["Associate in Arts or Science (AA, AS)", "About 60 credits; 2 years full time", "Transferring into a bachelor's degree"],
              ["Bachelor's degree (BA, BS)", "About 120 credits; 4 years full time", "Careers that require a four-year degree, and graduate school"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "An AAS is built for work, so some of its courses may not count toward a bachelor's degree. If you might transfer, ask early which courses will transfer and whether your college has an articulation agreement (a written transfer plan) with the school you want.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Which credential fits?",
            prompt: "Match each goal to the credential that fits it best.",
            items: [
              { id: "c1", text: "Start working as a pharmacy technician soon", match: "Certificate" },
              { id: "c2", text: "Go straight to work as a dental hygienist or a technician in a field that hires with a two-year degree", match: "Associate in Applied Science" },
              { id: "c3", text: "Finish two years cheaply, then transfer to a four-year college", match: "Associate in Arts or Science" },
              { id: "c4", text: "Become a teacher, which requires a four-year degree", match: "Bachelor's degree" },
            ],
            explanation: "Credentials can stack. Many people earn a certificate, work, and keep going toward a degree.",
          },
        ],
      },
      {
        heading: "Research before you commit",
        blocks: [
          {
            type: "list",
            items: [
              "What does the job pay where you live, and how many openings are there?",
              "What training, license or exam does it require?",
              "Does the program you are looking at lead to that license or exam?",
              "What do people in the job say about it? Ask someone who does the work.",
            ],
          },
          {
            type: "link",
            href: "https://www.bls.gov/ooh/",
            label: "Occupational Outlook Handbook (U.S. Bureau of Labor Statistics)",
            description: "Free, government-published information on pay, job outlook and training for hundreds of careers.",
          },
          {
            type: "knowledge-check",
            question: "Jordan wants to transfer to a bachelor's in nursing later. What should Jordan ask first?",
            options: [
              "Which classes are easiest?",
              "Which courses will transfer, and is there a transfer agreement with the nursing school?",
              "Which classes meet on Fridays?",
              "How many students are in each class?",
            ],
            correctIndex: 1,
            explanation: "Credits that do not transfer cost time and money. Ask an advisor before registering.",
            optionRationales: ["Easy classes may not count.", "Correct.", "Scheduling matters, but transfer comes first.", "Not the key question."],
          },
          {
            type: "knowledge-check",
            question: "Which degree is usually built for transfer to a four-year college?",
            options: ["AAS", "AA or AS", "A certificate", "A high school equivalency diploma"],
            correctIndex: 1,
            explanation: "AA and AS degrees are designed to transfer. An AAS is designed for going to work.",
            optionRationales: ["Built for work.", "Correct.", "Usually a job skill, not transfer.", "That is a prerequisite, not a college degree."],
          },
        ],
      },
      {
        heading: "Reading a program sheet",
        blocks: [
          {
            type: "paragraph",
            text: "Every program has a sheet (sometimes called a curriculum map or degree map) listing its required courses. Reading it before you enroll tells you how long the program really takes and whether it fits your plans."
          },
          {
            type: "table",
            caption: "What to look for on a program sheet",
            columns: [
              "Item",
              "Why it matters"
            ],
            rows: [
              [
                "Total credits",
                "Tells you the length; 60 credits is usually about two years full time"
              ],
              [
                "Prerequisites",
                "A course you must pass first can add a semester if you miss it"
              ],
              [
                "Placement requirements",
                "Some programs require placement tests or developmental courses before you can start"
              ],
              [
                "Clinical or lab hours",
                "These often have fixed schedules that are hard to fit around a job"
              ],
              [
                "Transfer notes",
                "Which courses count toward a bachelor's degree at partner colleges"
              ]
            ]
          },
          {
            type: "list",
            items: [
              "Which courses in this program transfer, and to which four-year colleges?",
              "Is there a waitlist or a separate application to get into the program?",
              "What do graduates of this program usually do, and where do they work?",
              "Can I take it part time, and how long does that take?"
            ]
          },
          {
            type: "worked-example",
            title: "Comparing two programs",
            task: "Jordan, from the opening scenario, is choosing between an AAS in a health field and an AS in health sciences.",
            steps: [
              {
                move: "Compare the total credits and how long each takes full time and part time.",
                why: "Length affects cost and when Jordan can start working."
              },
              {
                move: "Check which courses in each one transfer to a bachelor's program.",
                why: "If a bachelor's degree is likely later, transfer matters now."
              },
              {
                move: "Look for a separate application, prerequisites or clinical hours.",
                why: "These can delay a start date or conflict with a job."
              },
              {
                move: "Ask an advisor to check the plan before registering.",
                why: "Advisors know about changes that are not on last year's sheet."
              }
            ],
            result: "A choice made with the time, transfer and schedule facts in front of Jordan.",
            takeaway: "Read the program sheet before you choose, not after."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Pick a career that interests you. Look it up in the Occupational Outlook Handbook and write down the typical training, the median pay and the job outlook. Then find one program near you that leads to it and note which credential it awards.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "finding-and-judging-sources",
    title: "Finding and Judging Sources",
    description:
      "Find sources through your college library, judge whether a source can be trusted, and keep track of what you use so you can cite it.",
    duration: "29 min",
    videoUrl: "https://www.youtube.com/embed/vCEXOEgfplM",
    objectives: [
      "Use the library and its databases, not just a search engine",
      "Judge a source by who wrote it, when, what evidence it gives, and why",
      "Tell scholarly sources from popular ones",
      "Keep a source log as you research",
    ],
    sections: [
      {
        heading: "Where to look",
        blocks: [
          {
            type: "scenario",
            role: "You are writing your first college research paper.",
            text: "The topic is whether a four-day work week improves productivity. Your first search turns up a company's sales page, a blog with no author, a news article, and a study published by a university. Your instructor wants \"credible sources.\"",
            task: "Decide which sources to use, and find better ones.",
          },
          {
            type: "list",
            items: [
              "Start with your college library's website. It pays for databases of journal articles, newspapers and books that a regular search will not show.",
              "Ask a librarian. Helping students find sources is their job, in person, by chat or by email.",
              "Use a search engine for background, then follow it to the original report or study.",
            ],
          },
        ],
      },
      {
        heading: "Can you trust it?",
        blocks: [
          {
            type: "table",
            caption: "Four questions for any source",
            columns: ["Ask", "Look for"],
            rows: [
              ["Who wrote it?", "A named author or organization with expertise in the topic"],
              ["When?", "A date, and whether it is recent enough for your topic"],
              ["What evidence?", "Data, studies or sources you can check, not just opinions"],
              ["Why was it written?", "To inform, to persuade or to sell. Selling or persuading is a reason to check further"],
            ],
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Use it or check further?",
            prompt: "Sort each source for the four-day work week paper.",
            buckets: [
              { id: "use", label: "Likely credible" },
              { id: "check", label: "Check further or avoid" },
            ],
            items: [
              { id: "s1", text: "A study in a journal, found through the library database", bucket: "use" },
              { id: "s2", text: "A sales page for scheduling software that says productivity doubles", bucket: "check" },
              { id: "s3", text: "A blog post with no author and no date", bucket: "check" },
              { id: "s4", text: "A news article that links to the research it describes", bucket: "use" },
              { id: "s5", text: "A social media post sharing a chart with no source", bucket: "check" },
            ],
            explanation: "A source that wants to sell you something, or that you cannot trace to an author or evidence, needs checking before you rely on it.",
          },
          {
            type: "paragraph",
            text: "Keep a source log as you go: the title, author, date, where you found it, the link, and the page or paragraph for anything you quote or paraphrase. It turns citing into copying from your own list, and it protects you from the accidental plagiarism covered in the integrity lesson in Module 3.",
          },
          {
            type: "knowledge-check",
            question: "Which source is the strongest for a college paper?",
            options: [
              "A blog post with no author",
              "A company ad that cites no data",
              "A journal study found through the college library",
              "A viral video",
            ],
            correctIndex: 2,
            explanation: "A study with named authors, data and an editorial process is the strongest choice.",
            optionRationales: ["No author or evidence.", "Written to sell.", "Correct.", "Hard to trace or check."],
          },
          {
            type: "knowledge-check",
            question: "A website makes strong claims and sells a product that fixes the problem it describes. What should you do?",
            options: [
              "Use it; the claims are specific",
              "Treat it with caution and look for independent evidence",
              "Copy its statistics without citing them",
              "Use it only for quotes",
            ],
            correctIndex: 1,
            explanation: "A source that profits from your belief has a reason to persuade. Look for independent evidence.",
            optionRationales: ["Specific does not mean accurate.", "Correct.", "Never use material without citing it.", "Quotes still need a credible source."],
          },
        ],
      },
      {
        heading: "Giving credit: citing what you use",
        blocks: [
          {
            type: "paragraph",
            text: "Every source you quote, paraphrase or take an idea from needs a citation. Citations let your reader find the source, and they keep you clear of plagiarism, which colleges treat as a serious violation. Your instructor tells you which style to use. APA and MLA are the most common."
          },
          {
            type: "table",
            caption: "Quote, paraphrase or summarize",
            columns: [
              "Use",
              "When",
              "Citation needed?"
            ],
            rows: [
              [
                "Quote",
                "The exact words matter",
                "Yes, with quotation marks"
              ],
              [
                "Paraphrase",
                "You restate one idea in your own words and sentence structure",
                "Yes"
              ],
              [
                "Summarize",
                "You give the main point of a longer source briefly",
                "Yes"
              ],
              [
                "Common knowledge",
                "Facts most readers already know, such as the number of US states",
                "Usually no"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "An APA reference for a web article",
            task: "You used a web article by a fictional author, Dana Lee, titled \"Four-Day Weeks and Productivity,\" published March 3, 2025, on a site called Workplace Review.",
            steps: [
              {
                move: "Start with the author, last name first and initials: Lee, D.",
                why: "Readers and reference lists sort by last name."
              },
              {
                move: "Add the date in parentheses: (2025, March 3).",
                why: "APA puts the date right after the author."
              },
              {
                move: "Add the title in italics: Four-day weeks and productivity.",
                why: "APA uses sentence case for article titles on web pages."
              },
              {
                move: "Add the site name and the URL.",
                why: "The URL lets the reader find it."
              },
              {
                move: "In your paper, cite it where you use it: (Lee, 2025).",
                why: "The in-text citation points to the full reference at the end."
              }
            ],
            result: "Lee, D. (2025, March 3). Four-day weeks and productivity. Workplace Review. followed by the URL.",
            takeaway: "If you used it, cite it, in the style your instructor asks for."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Choose a topic you care about. Find two sources through your college or public library and one through a search engine. For each, answer the four questions in the table and decide whether you would use it.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "applying-and-starting",
    title: "Applying, Enrolling and Your First Semester",
    description:
      "Work through the steps from application to the first day, plan a first semester you can manage, and write to an advisor.",
    duration: "24 min",
    videoUrl: "https://www.youtube.com/embed/WIUkdGgADs8",
    objectives: [
      "List the steps from applying to attending",
      "Plan a realistic first-semester load",
      "Write a clear email to an advisor",
      "Know what to do in the first two weeks",
    ],
    sections: [
      {
        heading: "From application to first day",
        blocks: [
          {
            type: "drag-drop",
            mode: "order",
            title: "Put the steps in order",
            prompt: "Drag the steps into a typical order. Your college's steps may differ slightly.",
            items: [
              { id: "a1", text: "Apply and send your high school transcript or HSE diploma" },
              { id: "a2", text: "File the FAFSA, and state aid such as New York's TAP if you qualify" },
              { id: "a3", text: "Complete any placement or proficiency requirement" },
              { id: "a4", text: "Attend orientation and meet an advisor" },
              { id: "a5", text: "Register for classes" },
              { id: "a6", text: "Set up your student email, portal and learning platform, and get your books" },
            ],
            explanation: "File financial aid early and alongside your application, not after. Your college's admissions office will list exactly what it needs.",
          },
          {
            type: "callout",
            variant: "info",
            text: "Check your student email every day once you apply. Colleges send holds, deadlines and aid requests there, not by text or mail.",
          },
        ],
      },
      {
        heading: "Words and offices you will need",
        blocks: [
          {
            type: "key-terms",
            terms: [
              {
                term: "Hold",
                definition: "A block on your account, often for a missing document or an unpaid balance. It can stop you from registering or getting a transcript.",
              },
              {
                term: "Prerequisite",
                definition: "A course you must pass before you can take another one.",
              },
              {
                term: "Add/drop period",
                definition: "The first days of the term, when you can change classes without a grade on your record.",
              },
              {
                term: "Withdrawal (W)",
                definition: "Leaving a course after add/drop. It shows on your transcript as a W and can affect financial aid.",
              },
              {
                term: "Full-time",
                definition: "Usually 12 or more credits a term. Some aid and benefits require it.",
              },
              {
                term: "GPA",
                definition: "Grade point average, from 0.0 to 4.0 at most colleges. Aid and good standing require a minimum.",
              },
            ],
          },
          {
            type: "table",
            caption: "Where to go for what",
            columns: ["Office", "Go there for"],
            rows: [
              ["Admissions", "Your application, transcripts and admission status"],
              [
                "Financial aid",
                "FAFSA, TAP, grants, loans, work-study and missing documents",
              ],
              ["Bursar (student accounts)", "Your bill, payment plans and refunds"],
              [
                "Registrar",
                "Registration, transcripts, grades and changing your major on record",
              ],
              ["Advising", "Choosing courses, degree requirements and planning your terms"],
              [
                "Accessibility (disability) services",
                "Accommodations such as extra test time. Contact them before the term starts",
              ],
              ["Tutoring and the library", "Help with a course, writing and research"],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Before you withdraw from a course, talk to financial aid. Dropping below full-time or withdrawing can reduce aid you already received, and the office can tell you exactly what would change.",
          },
        ],
      },
      {
        heading: "A first semester you can finish",
        blocks: [
          {
            type: "worked-example",
            title: "Planning around a job",
            task: "Maria works 30 hours a week and has a child. She wants to finish an associate degree. How many credits should she take her first semester?",
            steps: [
              { move: "Estimate weekly hours per credit: about 1 hour in class plus 2 hours of study", why: "A common planning rule; heavy courses can take more." },
              { move: "12 credits × 3 hours = 36 hours, on top of 30 work hours", why: "That is 66 hours a week before family time." },
              { move: "9 credits × 3 hours = 27 hours, so about 57 hours a week", why: "Still a lot, but more manageable." },
              { move: "Check aid rules: some aid requires a minimum number of credits", why: "Ask financial aid how part-time enrollment affects her award before she decides." },
            ],
            result: "A lighter first semester, after checking how it affects her aid.",
            takeaway: "Finishing 9 credits with good grades beats failing 15. You can add credits once you know the workload.",
          },
          {
            type: "paragraph",
            text: "A good email to an advisor has a clear subject, says who you are, asks one specific question and is signed with your full name and student ID. For example: \"Subject: Question about transfer credits. Hello, I am a first-semester student in the Liberal Arts AA. Will BIO 101 count toward a nursing degree at a four-year college? Thank you, [your name], Student ID [number].\"",
          },
          {
            type: "list",
            items: [
              "Week 1: go to every class, read every syllabus, and put every deadline in one calendar.",
              "Week 1: find the tutoring center, the library and your advisor's office.",
              "Week 2: check that you are registered correctly and that you have no holds.",
              "Week 2: talk to an instructor during office hours, even just to introduce yourself.",
            ],
          },
          {
            type: "knowledge-check",
            question: "When should you file the FAFSA?",
            options: [
              "After classes start",
              "As early as you can, alongside your application",
              "Only if your college asks",
              "After your first semester",
            ],
            correctIndex: 1,
            explanation: "Some aid is limited and given first come, first served. Filing early protects it.",
            optionRationales: ["Too late for some aid.", "Correct.", "File regardless.", "You could miss aid for the first semester."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write your own application checklist for a college you are considering, with the steps from this lesson and a target date for each. Then draft a short email to an advisor asking one question you have about your program.",
      },
    ],
  },
];
