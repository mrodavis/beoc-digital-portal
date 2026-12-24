import { Lesson } from "@/types/lesson";

/**
 * Module 4: Pharmacy Math.
 *
 * The arithmetic behind safe dispensing, from fractions to weight-based
 * doses. Every order, label and patient here is invented for practice. In a
 * pharmacy, the pharmacist verifies every calculation; these lessons teach
 * the math so a technician can prepare accurately and catch errors.
 * No class dates or due dates.
 */

export const mathLessons: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "fractions",
    title: "Fractions",
    description:
      "Simplify, convert and calculate with fractions the way a pharmacy uses them: half tablets, quarter doses and quantities to dispense.",
    duration: "31 min",
    videoUrl: "https://www.youtube.com/embed/uFkjFKC3JYA",
    objectives: [
      "Name the parts of a fraction and tell proper, improper and mixed numbers apart",
      "Simplify a fraction and convert between mixed numbers and improper fractions",
      "Add and subtract fractions with a common denominator",
      "Multiply and divide fractions",
      "Solve a dispensing problem that uses fractions",
    ],
    sections: [
      {
        heading: "Half tablets, every day",
        blocks: [
          {
            type: "scenario",
            role: "You are a pharmacy technician at a community pharmacy.",
            text: "A prescription reads: take 1/2 tablet every morning and 3/4 tablet every night, for 30 days. The patient is waiting, and the pharmacist asks you how many tablets to count.",
            task: "Work with fractions quickly and correctly, and show your steps.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Numerator", definition: "The top number: how many parts you have." },
              { term: "Denominator", definition: "The bottom number: how many equal parts make a whole." },
              { term: "Proper fraction", definition: "The top is smaller than the bottom, such as 3/4. It is less than one." },
              { term: "Improper fraction", definition: "The top is equal to or larger than the bottom, such as 5/4." },
              { term: "Mixed number", definition: "A whole number and a fraction, such as 1 1/4." },
            ],
          },
          {
            type: "table",
            caption: "The four moves",
            columns: ["To", "Do this", "Example"],
            rows: [
              ["Simplify", "Divide top and bottom by the largest number that goes into both", "6/8 = 3/4 (divide both by 2)"],
              ["Mixed to improper", "Whole x bottom, plus top, over the same bottom", "2 1/2 = (2 x 2 + 1)/2 = 5/2"],
              ["Improper to mixed", "Divide top by bottom; the remainder is the new top", "7/4 = 1 3/4"],
              ["Add or subtract", "Give both the same bottom first, then add or subtract the tops", "1/2 + 3/4 = 2/4 + 3/4 = 5/4"],
              ["Multiply", "Top x top, bottom x bottom, then simplify", "2/3 x 3/4 = 6/12 = 1/2"],
              ["Divide", "Flip the second fraction, then multiply", "3/4 / 1/4 = 3/4 x 4/1 = 3"],
            ],
          },
        ],
      },
      {
        heading: "Solve the prescription",
        blocks: [
          {
            type: "worked-example",
            title: "How many tablets for 30 days?",
            task: "Take 1/2 tablet in the morning and 3/4 tablet at night, for 30 days.",
            steps: [
              { move: "Daily dose: 1/2 + 3/4. Change 1/2 to 2/4, then 2/4 + 3/4 = 5/4.", why: "You can only add fractions with the same bottom number." },
              { move: "5/4 = 1 1/4 tablets per day.", why: "A mixed number is easier to check: a little more than one tablet a day makes sense." },
              { move: "For 30 days: 5/4 x 30 = 150/4 = 37 1/2 tablets.", why: "Multiply the daily amount by the number of days." },
              { move: "You cannot dispense half a tablet, so the count is 38. Confirm with the pharmacist.", why: "Rounding down would leave the patient short at the end of the month." },
            ],
            result: "38 tablets, with the pharmacist's approval.",
            takeaway: "Find the daily amount first, then multiply by the days. Always check that the answer makes sense.",
          },
          {
            type: "drag-drop",
            mode: "order",
            title: "Smallest to largest",
            prompt: "Put the fractions in order, smallest first.",
            items: [
              { id: "f1", text: "1/8" },
              { id: "f2", text: "1/4" },
              { id: "f3", text: "1/3" },
              { id: "f4", text: "1/2" },
              { id: "f5", text: "2/3" },
              { id: "f6", text: "3/4" },
            ],
            explanation: "With the same top number, a bigger bottom means a smaller piece: 1/8 is less than 1/4. To compare others, change them to decimals: 2/3 is about 0.67 and 3/4 is 0.75.",
          },
          {
            type: "knowledge-check",
            question: "Write 2 1/2 as an improper fraction.",
            options: ["3/2", "5/2", "4/2", "2/5"],
            correctIndex: 1,
            explanation: "(2 x 2 + 1)/2 = 5/2.",
            optionRationales: ["That is 1 1/2.", "Correct.", "That is 2.", "The top and bottom are switched."],
          },
          {
            type: "knowledge-check",
            question: "A patient takes 1/4 tablet twice a day. How many whole tablets last 28 days?",
            options: ["7", "14", "28", "56"],
            correctIndex: 1,
            explanation: "1/4 + 1/4 = 1/2 tablet per day. 1/2 x 28 = 14 tablets.",
            optionRationales: ["That is one quarter tablet a day.", "Correct.", "That is one tablet a day.", "That is two tablets a day."],
          },
          {
            type: "knowledge-check",
            question: "3/4 divided by 1/4 equals:",
            options: ["3/16", "1/3", "3", "4"],
            correctIndex: 2,
            explanation: "Flip the second fraction and multiply: 3/4 x 4/1 = 12/4 = 3.",
            optionRationales: ["That multiplies instead of dividing.", "That divides the wrong way.", "Correct.", "Check the top numbers."],
          },
        ],
      },
      {
        heading: "Mixed numbers and decimals in directions",
        blocks: [
          {
            type: "paragraph",
            text: "Directions often mix fractions, whole numbers and decimals. Converting everything to one form before you multiply prevents the most common mistakes."
          },
          {
            type: "table",
            caption: "Common conversions",
            columns: [
              "Fraction",
              "Decimal"
            ],
            rows: [
              [
                "1/4",
                "0.25"
              ],
              [
                "1/2",
                "0.5"
              ],
              [
                "3/4",
                "0.75"
              ],
              [
                "1/3",
                "about 0.33"
              ],
              [
                "1 1/2",
                "1.5"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Tablets for 14 days",
            task: "\"Take 1 1/2 tablets by mouth twice daily for 14 days.\" How many tablets are needed?",
            steps: [
              {
                move: "Convert the mixed number: 1 1/2 = 1.5 tablets per dose.",
                why: "One form of number is easier to multiply correctly."
              },
              {
                move: "Tablets per day: 1.5 × 2 = 3 tablets.",
                why: "Twice daily means two doses a day."
              },
              {
                move: "Tablets for the course: 3 × 14 = 42 tablets.",
                why: "Multiply the daily amount by the number of days."
              },
              {
                move: "Check: does 42 tablets for two weeks seem reasonable?",
                why: "A quick sense check catches a slip, such as multiplying by 4 instead of 2."
              }
            ],
            result: "42 tablets.",
            takeaway: "Convert, then multiply per dose, per day, then per course."
          },
          {
            type: "knowledge-check",
            question: "\"Take 3/4 tablet once daily.\" How many tablets are needed for 28 days?",
            options: [
              "21",
              "28",
              "7",
              "37"
            ],
            correctIndex: 0,
            explanation: "3/4 × 28 = 84/4 = 21 tablets."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "list",
        ordered: true,
        items: [
          "Simplify: 10/15, 12/16, 9/27.",
          "Convert to improper fractions: 1 3/4, 3 1/3. Convert to mixed numbers: 11/4, 17/5.",
          "A patient takes 1 1/2 tablets three times a day for 10 days. How many tablets?",
          "A bottle holds 60 tablets. The patient takes 1/2 tablet daily. How many days will it last?",
        ],
      },
      {
        type: "callout",
        variant: "info",
        text: "Answer check: problem 3 is 45 tablets, and problem 4 is 120 days.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "decimals-and-safe-numbers",
    title: "Decimals, Rounding and Writing Numbers Safely",
    description:
      "Calculate with decimals, round the way pharmacy does, and write doses so nobody can misread them by a factor of ten.",
    duration: "24 min",
    videoUrl: "https://www.youtube.com/embed/zEIVvBrWa60",
    objectives: [
      "Add, subtract, multiply and divide decimals",
      "Convert a fraction to a decimal",
      "Round to the nearest tenth and the nearest whole number",
      "Always write a leading zero and never a trailing zero",
    ],
    sections: [
      {
        heading: "One decimal point, ten times the dose",
        blocks: [
          {
            type: "scenario",
            role: "You are entering a prescription into the pharmacy system.",
            text: "The handwritten prescription says \".5 mg.\" On a crowded line, the decimal point is easy to miss, and \".5\" can be read as \"5,\" ten times the dose. Errors like this are why pharmacies and hospitals have rules about how numbers are written.",
            task: "Calculate with decimals correctly, and write every number so it cannot be misread.",
          },
          {
            type: "table",
            caption: "Decimal operations",
            columns: ["Operation", "Rule", "Example"],
            rows: [
              ["Add or subtract", "Line up the decimal points", "0.25 + 1.5 = 1.75"],
              ["Multiply", "Multiply as whole numbers, then count the decimal places in both numbers", "2.5 x 0.4 = 1.00 = 1"],
              ["Divide", "Move the decimal in the divisor to make it whole; move the other the same number of places", "7.5 / 2.5 = 75 / 25 = 3"],
              ["Fraction to decimal", "Divide the top by the bottom", "3/8 = 3 / 8 = 0.375"],
            ],
          },
          {
            type: "paragraph",
            text: "To round, look at the digit just to the right of the place you are rounding to. If it is 5 or more, round up; if it is less than 5, leave it. 4.66 mL rounds to 4.7 mL (nearest tenth). Liquid doses are often rounded to the nearest tenth of a mL; tablets are counted in whole or scored portions. Follow the pharmacist's direction on rounding.",
          },
        ],
      },
      {
        heading: "Write it so it cannot be misread",
        blocks: [
          {
            type: "callout",
            variant: "warning",
            text: "Always use a leading zero before a decimal: write 0.5 mg, never .5 mg. Never use a trailing zero after a whole number: write 5 mg, never 5.0 mg. A missed decimal point turns .5 into 5, and 5.0 into 50. Both rules are on safety organizations' lists of error-prone notations.",
          },
        ],
      },
      {
        heading: "Do-not-use abbreviations",
        blocks: [
          {
            type: "paragraph",
            text: "Beyond leading and trailing zeros, some abbreviations are so often misread that The Joint Commission requires accredited organizations to ban them, and the Institute for Safe Medication Practices (ISMP) keeps a longer list. If you see one on a prescription, do not guess: ask the pharmacist.",
          },
          {
            type: "table",
            caption: "Abbreviations to avoid",
            columns: ["Do not write", "Mistaken for", "Write instead"],
            rows: [
              ["U, u", "0 (zero), 4 or cc", "unit"],
              ["IU", "IV or 10", "international unit"],
              ["Q.D., Q.O.D.", "Each other", "daily, every other day"],
              ["Trailing zero (5.0 mg)", "50 mg", "5 mg"],
              ["No leading zero (.5 mg)", "5 mg", "0.5 mg"],
              [
                "MS, MSO4, MgSO4",
                "Morphine and magnesium sulfate confused",
                "morphine sulfate, magnesium sulfate",
              ],
              ["µg", "mg", "mcg"],
            ],
          },
          {
            type: "worked-example",
            title: "Rounding a liquid dose",
            task: "A calculation gives 2.347 mL. The pharmacist asks for the nearest tenth of a mL.",
            steps: [
              {
                move: "Find the tenths place: 2.3",
                why: "The first digit after the decimal point is tenths.",
              },
              {
                move: "Look at the next digit: 4",
                why: "Only the digit just to the right decides the rounding.",
              },
              {
                move: "4 is less than 5, so keep 2.3",
                why: "Do not round in steps (2.347 to 2.35 to 2.4). Round once.",
              },
            ],
            result: "2.3 mL.",
            takeaway: "Round once, from the digit just to the right of the place you need.",
          },
        ],
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Safe or error-prone?",
            prompt: "Sort each way of writing a dose.",
            buckets: [
              { id: "safe", label: "Safe" },
              { id: "risk", label: "Error-prone" },
            ],
            items: [
              { id: "n1", text: "0.5 mg", bucket: "safe" },
              { id: "n2", text: ".5 mg", bucket: "risk" },
              { id: "n3", text: "5 mg", bucket: "safe" },
              { id: "n4", text: "5.0 mg", bucket: "risk" },
              { id: "n5", text: "0.25 mg", bucket: "safe" },
              { id: "n6", text: "10.0 mL", bucket: "risk" },
            ],
            explanation: "A leading zero makes the decimal point impossible to miss. A trailing zero adds a decimal point that can be missed.",
          },
          {
            type: "knowledge-check",
            question: "2.5 x 0.4 =",
            options: ["10", "1", "0.1", "8"],
            correctIndex: 1,
            explanation: "25 x 4 = 100, and there are two decimal places in total, so 1.00, written as 1.",
            optionRationales: ["The decimal places were dropped.", "Correct.", "Too many decimal places.", "That subtracted instead."],
          },
          {
            type: "knowledge-check",
            question: "Round 2.35 mL to the nearest tenth.",
            options: ["2.3 mL", "2.4 mL", "2 mL", "2.35 mL"],
            correctIndex: 1,
            explanation: "The digit after the tenths place is 5, so round up to 2.4.",
            optionRationales: ["5 or more rounds up.", "Correct.", "That rounds to the nearest whole.", "That is not rounded."],
          },
          {
            type: "knowledge-check",
            question: "Change 3/8 to a decimal.",
            options: ["0.38", "0.375", "2.67", "0.83"],
            correctIndex: 1,
            explanation: "3 divided by 8 is 0.375.",
            optionRationales: ["Close, but rounded too early.", "Correct.", "That is 8 divided by 3.", "Check the division."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "list",
        ordered: true,
        items: [
          "Calculate: 1.25 + 0.5; 3 - 0.75; 0.6 x 1.5; 4.5 / 0.15.",
          "Change to decimals: 1/4, 2/5, 5/8.",
          "Rewrite each dose safely: .25 mg, 2.0 mg, .1 mL, 10.0 mg.",
        ],
      },
      {
        type: "callout",
        variant: "info",
        text: "Answer check: 0.6 x 1.5 = 0.9, and 4.5 / 0.15 = 30.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "ratios-proportions-and-doses",
    title: "Ratios, Proportions and Dosage",
    description:
      "Set up a proportion, solve for the unknown, and use it to find how many tablets or milliliters deliver an ordered dose.",
    duration: "28 min",
    videoUrl: "https://www.youtube.com/embed/jtKoy2XvZ-s",
    objectives: [
      "Write a ratio and set up a proportion",
      "Solve a proportion by cross-multiplying",
      "Calculate the number of tablets or mL for an ordered dose",
      "Convert units before you set up the problem",
    ],
    sections: [
      {
        heading: "What you have, what you want",
        blocks: [
          {
            type: "scenario",
            role: "You are preparing an oral liquid.",
            text: "The order is 400 mg. The bottle on the shelf says 250 mg per 5 mL. The pharmacist will check your work, but she expects your number to be right the first time.",
            task: "Turn \"what the order wants\" and \"what the bottle has\" into milliliters.",
          },
          {
            type: "paragraph",
            text: "A ratio compares two amounts: 250 mg in 5 mL is the ratio 250 mg : 5 mL. A proportion says two ratios are equal. If 250 mg is in 5 mL, then the ordered 400 mg is in x mL. Cross-multiply to find x.",
          },
          {
            type: "worked-example",
            title: "How many mL for 400 mg?",
            task: "Order: 400 mg. On hand: 250 mg per 5 mL.",
            steps: [
              { move: "Set up: 250 mg / 5 mL = 400 mg / x mL.", why: "Keep the same units on the top and on the bottom on both sides." },
              { move: "Cross-multiply: 250 x x = 400 x 5, so 250x = 2,000.", why: "Multiplying across the equal sign keeps the two sides balanced." },
              { move: "Divide: x = 2,000 / 250 = 8 mL.", why: "Get x by itself." },
              { move: "Check: 400 mg is more than 250 mg, so the answer should be more than 5 mL. 8 mL is.", why: "A quick sense check catches a flipped proportion." },
            ],
            result: "8 mL.",
            takeaway: "Desired / Have x Quantity gives the same answer: 400 / 250 x 5 = 8 mL.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Units must match before you calculate. If the order is in grams and the label is in milligrams, convert first. An order for 0.5 g with 250 mg tablets is 500 mg / 250 mg = 2 tablets, not 0.002.",
          },
        ],
      },
      {
        heading: "Doses by body weight",
        blocks: [
          {
            type: "paragraph",
            text: "Many doses, especially for children, are ordered per kilogram of body weight, such as 10 mg/kg. Two steps come first: make sure the weight is in kilograms, and work out the total dose before you work out the volume.",
          },
          {
            type: "worked-example",
            title: "A weight-based liquid dose",
            task: "Order: 15 mg/kg. Patient weight: 44 lb. On hand: 160 mg per 5 mL. How many mL?",
            steps: [
              {
                move: "Convert pounds to kilograms: 44 ÷ 2.2 = 20 kg",
                why: "Doses per kilogram need the weight in kilograms. 1 kg = 2.2 lb.",
              },
              {
                move: "Total dose: 15 mg × 20 = 300 mg",
                why: "Multiply the dose per kilogram by the weight.",
              },
              {
                move: "Set up the proportion: 160 mg / 5 mL = 300 mg / x mL",
                why: "Same units on top, same units on the bottom.",
              },
              {
                move: "Solve: x = (300 × 5) ÷ 160 = 9.375 mL",
                why: "Cross-multiply and divide.",
              },
              {
                move: "Round as the pharmacist directs: 9.4 mL",
                why: "Oral liquids are usually rounded to the nearest tenth.",
              },
              {
                move: "Check: 300 mg is a little less than twice 160 mg, so the volume should be a little less than 10 mL",
                why: "9.4 mL is.",
              },
            ],
            result: "9.4 mL per dose.",
            takeaway: "Weight in kilograms first, then total dose, then volume. Then check the answer against common sense.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "A weight entered in pounds where the system expects kilograms more than doubles the dose. When a profile shows a weight, check which unit it is in. Every calculation is checked by the pharmacist before it is dispensed.",
          },
        ],
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Match the order to the answer",
            prompt: "Drag each answer to its problem.",
            items: [
              { id: "p1", text: "Order 25 mg; tablets are 12.5 mg", match: "2 tablets" },
              { id: "p2", text: "Order 150 mg; liquid is 100 mg/mL", match: "1.5 mL" },
              { id: "p3", text: "Order 0.5 g; tablets are 250 mg", match: "2 tablets, after converting 0.5 g to 500 mg" },
              { id: "p4", text: "Order 300 mg; liquid is 125 mg/5 mL", match: "12 mL" },
            ],
            explanation: "300 / 125 x 5 = 12 mL. In every problem, check whether the answer should be more or less than one tablet or one measured amount.",
          },
          {
            type: "knowledge-check",
            question: "Order: 75 mg. On hand: 50 mg per 2 mL. How many mL?",
            options: ["1.5 mL", "3 mL", "2 mL", "37.5 mL"],
            correctIndex: 1,
            explanation: "75 / 50 x 2 = 3 mL.",
            optionRationales: ["That is 75 / 50 without the 2 mL.", "Correct.", "That would give 50 mg.", "That multiplies instead of dividing."],
          },
          {
            type: "knowledge-check",
            question: "Order: 0.125 mg. Tablets are 125 mcg. How many tablets?",
            options: ["1", "10", "0.1", "1,000"],
            correctIndex: 0,
            explanation: "0.125 mg = 125 mcg, so one tablet.",
            optionRationales: ["Correct.", "Check the conversion: 1 mg = 1,000 mcg.", "The units were not converted.", "That multiplied by 1,000 twice."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "list",
        ordered: true,
        items: [
          "Order 500 mg; tablets are 250 mg. How many tablets?",
          "Order 200 mg; liquid is 80 mg per 5 mL. How many mL?",
          "Order 1 g; capsules are 500 mg. How many capsules?",
          "Order 40 mg; liquid is 10 mg per mL. How many mL? Then the sig is twice daily for 7 days: what total volume is needed?",
        ],
      },
      {
        type: "callout",
        variant: "info",
        text: "Answer check: problem 2 is 12.5 mL, and problem 4 is 4 mL per dose and 56 mL total.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "percents-and-percent-strength",
    title: "Percents and Percent Strength",
    description:
      "Move between percents, decimals and fractions, and read percent strengths on solutions and creams as grams and milligrams.",
    duration: "24 min",
    videoUrl: "https://www.youtube.com/embed/Md8Px96VKDA",
    objectives: [
      "Convert between percents, decimals and fractions",
      "Find a percent of a number",
      "Read a w/v percent as grams per 100 mL",
      "Find the amount of drug in a cream or solution",
    ],
    sections: [
      {
        heading: "Percent means per hundred",
        blocks: [
          {
            type: "scenario",
            role: "You are filling prescriptions at a hospital outpatient pharmacy.",
            text: "Today's work includes a 2% lidocaine solution, a 1% hydrocortisone cream and a bag of D5W. Each strength is a percent, and each one means a specific number of grams.",
            task: "Turn every percent on a label into an amount you can measure.",
          },
          {
            type: "table",
            caption: "Converting percents",
            columns: ["Percent", "Decimal", "Fraction"],
            rows: [
              ["50%", "0.5", "1/2"],
              ["25%", "0.25", "1/4"],
              ["20%", "0.2", "1/5"],
              ["5%", "0.05", "1/20"],
              ["0.9%", "0.009", "9/1,000"],
            ],
          },
          {
            type: "paragraph",
            text: "To find a percent of a number, change the percent to a decimal and multiply: 20% of $85 is 0.2 x 85 = $17. To change a percent to a decimal, move the decimal point two places to the left.",
          },
        ],
      },
      {
        heading: "Percent strength",
        blocks: [
          {
            type: "table",
            caption: "What the percent means",
            columns: ["Type", "Means", "Used for"],
            rows: [
              ["w/v (weight in volume)", "Grams of drug in 100 mL", "Solutions and IV fluids"],
              ["w/w (weight in weight)", "Grams of drug in 100 g", "Creams and ointments"],
              ["v/v (volume in volume)", "mL of drug in 100 mL", "Liquids mixed with liquids, such as alcohol"],
            ],
          },
          {
            type: "worked-example",
            title: "How much drug is in it?",
            task: "Three products: D5W 500 mL, lidocaine 2% 10 mL, and hydrocortisone 1% cream 30 g.",
            steps: [
              { move: "D5W is 5% dextrose w/v: 5 g in 100 mL. In 500 mL: 5 x 5 = 25 g.", why: "500 mL is five times 100 mL." },
              { move: "Lidocaine 2% w/v is 2 g in 100 mL, which is 20 mg per mL. In 10 mL: 200 mg.", why: "Shortcut: multiply the percent by 10 to get mg per mL." },
              { move: "Hydrocortisone 1% w/w is 1 g in 100 g. In 30 g: 0.3 g = 300 mg.", why: "Creams use weight in weight." },
            ],
            result: "25 g dextrose, 200 mg lidocaine, 300 mg hydrocortisone.",
            takeaway: "Percent strength is always \"per 100.\" Scale to the amount you actually have.",
          },
        ],
      },
      {
        heading: "Ratio strength and diluting a solution",
        blocks: [
          {
            type: "paragraph",
            text: "Some strengths are written as a ratio instead of a percent. 1:1,000 means 1 g of drug in 1,000 mL of solution. Ratio strengths have caused serious dosing errors, so drug labels now show the strength in mg per mL as well, but you will still see ratios on older references and in conversation.",
          },
          {
            type: "table",
            caption: "Ratio, percent and mg per mL",
            columns: ["Ratio strength", "Percent", "mg per mL"],
            rows: [
              ["1:100", "1%", "10 mg/mL"],
              ["1:1,000", "0.1%", "1 mg/mL"],
              ["1:10,000", "0.01%", "0.1 mg/mL"],
            ],
          },
          {
            type: "paragraph",
            text: "To make a weaker solution from a stronger one, use C1 × V1 = C2 × V2: the strength and volume you start with equal the strength and volume you end with. The amount of drug does not change; only the amount of liquid does.",
          },
          {
            type: "worked-example",
            title: "Making a 2% solution from a 10% stock",
            task: "The pharmacist asks you to calculate how to prepare 100 mL of a 2% solution from a 10% stock solution.",
            steps: [
              {
                move: "Write what you know: C1 = 10%, C2 = 2%, V2 = 100 mL",
                why: "V1, the volume of stock, is the unknown.",
              },
              {
                move: "Set up: 10 × V1 = 2 × 100",
                why: "Both sides describe the same amount of drug.",
              },
              {
                move: "Solve: V1 = 200 ÷ 10 = 20 mL",
                why: "Divide both sides by 10.",
              },
              {
                move: "Add diluent: 100 − 20 = 80 mL",
                why: "The diluent brings the total to the final volume.",
              },
              {
                move: "Check: the final strength is weaker, so the stock volume should be smaller than 100 mL",
                why: "20 mL is.",
              },
            ],
            result: "20 mL of 10% stock plus 80 mL of diluent makes 100 mL of 2%.",
            takeaway: "In any dilution the final strength is lower than the stock. If your answer is stronger, the proportion is upside down.",
          },
          {
            type: "callout",
            variant: "warning",
            text: "Calculations like these are always checked by the pharmacist before anything is prepared or dispensed. Show your work so the check is fast.",
          },
        ],
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Percent to mg per mL",
            prompt: "Drag each concentration to its w/v percent.",
            items: [
              { id: "c1", text: "0.9%", match: "9 mg/mL" },
              { id: "c2", text: "2%", match: "20 mg/mL" },
              { id: "c3", text: "5%", match: "50 mg/mL" },
              { id: "c4", text: "0.5%", match: "5 mg/mL" },
            ],
            explanation: "For w/v solutions, percent x 10 = mg per mL. 0.9% normal saline is 9 mg of sodium chloride in every mL.",
          },
          {
            type: "knowledge-check",
            question: "How many grams of dextrose are in 1,000 mL of D10W (10% w/v)?",
            options: ["10 g", "100 g", "1 g", "1,000 g"],
            correctIndex: 1,
            explanation: "10 g per 100 mL x 10 = 100 g.",
            optionRationales: ["That is the amount in 100 mL.", "Correct.", "Check the percent.", "That would be a 100% solution."],
          },
          {
            type: "knowledge-check",
            question: "A patient's coinsurance is 20% of an $85 prescription. What does the patient pay?",
            options: ["$8.50", "$17", "$20", "$68"],
            correctIndex: 1,
            explanation: "0.2 x 85 = 17.",
            optionRationales: ["That is 10%.", "Correct.", "That treats 20% as $20.", "That is what the plan pays."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "list",
        ordered: true,
        items: [
          "Convert to decimals and fractions: 75%, 12.5%, 0.45%.",
          "How many grams of sodium chloride are in 250 mL of 0.9% saline?",
          "How many mg of drug are in 15 g of a 2.5% cream?",
          "How many mg are in 5 mL of a 1% solution?",
        ],
      },
      {
        type: "callout",
        variant: "info",
        text: "Answer check: problem 2 is 2.25 g, problem 3 is 375 mg, and problem 4 is 50 mg.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "conversions-and-labels",
    title: "Conversions, Medication Labels and Dosage Problems",
    description:
      "Convert metric and household units, read every part of a medication label, and solve days-supply and weight-based problems from start to finish.",
    duration: "30 min",
    videoUrl: "https://www.youtube.com/embed/ZVtTRRx856Y",
    objectives: [
      "Convert between kg, g, mg and mcg, and between L and mL",
      "Use the household equivalents pharmacies use",
      "Read the name, strength, quantity, NDC, lot and expiration on a label",
      "Calculate a days supply for a liquid",
      "Convert pounds to kilograms for a weight-based dose",
    ],
    sections: [
      {
        heading: "The conversions to know cold",
        blocks: [
          {
            type: "scenario",
            role: "You are a pharmacy technician.",
            text: "A parent asks why the label says \"5 mL\" instead of \"1 teaspoon,\" and the next prescription is dosed by the child's weight in kilograms while the parent tells you the weight in pounds.",
            task: "Convert units without a calculator for the common ones, and with care for the rest.",
          },
          {
            type: "table",
            caption: "Conversions",
            columns: ["From", "To", "Equivalent"],
            rows: [
              ["1 kilogram (kg)", "grams", "1,000 g"],
              ["1 gram (g)", "milligrams", "1,000 mg"],
              ["1 milligram (mg)", "micrograms", "1,000 mcg"],
              ["1 liter (L)", "milliliters", "1,000 mL"],
              ["1 kg", "pounds", "2.2 lb"],
              ["1 teaspoon (tsp)", "milliliters", "5 mL"],
              ["1 tablespoon (tbsp)", "milliliters", "15 mL"],
              ["1 fluid ounce (fl oz)", "milliliters", "30 mL (used in pharmacy; exactly 29.57 mL)"],
              ["1 inch", "centimeters", "2.54 cm"],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Moving between metric units is moving the decimal three places: mg to g, divide by 1,000; g to mg, multiply by 1,000. Labels use mL instead of teaspoons because kitchen spoons vary in size. Always recommend an oral syringe or dosing cup marked in mL.",
          },
        ],
      },
      {
        heading: "Read the label",
        blocks: [
          {
            type: "table",
            caption: "Parts of a medication label",
            columns: ["Part", "What it tells you"],
            rows: [
              ["Generic and brand name", "What the drug is; the generic name is always present"],
              ["Strength or concentration", "Amount per unit: 250 mg per tablet, or 160 mg per 5 mL"],
              ["Total quantity", "How many tablets or how many mL are in the package"],
              ["Dosage form and route", "Tablet, suspension, cream; by mouth, topical, injection"],
              ["NDC (National Drug Code)", "Identifies the manufacturer, the product and the package size"],
              ["Lot number and expiration date", "For recalls, and to make sure it is not expired"],
              ["Storage and warnings", "Refrigerate, shake well, protect from light"],
            ],
          },
          {
            type: "worked-example",
            title: "A weight-based dose, start to finish",
            task: "A child weighs 44 lb. The order is 10 mg/kg per dose. The suspension is 160 mg per 5 mL.",
            steps: [
              { move: "Pounds to kilograms: 44 / 2.2 = 20 kg.", why: "The dose is per kilogram, so the weight must be in kilograms." },
              { move: "Dose: 20 kg x 10 mg/kg = 200 mg.", why: "Weight x dose per kg." },
              { move: "Volume: 200 / 160 x 5 = 6.25 mL.", why: "Desired / Have x Quantity." },
              { move: "Round as the pharmacist directs, often to 6.3 mL, and check: 200 mg is a bit more than 160 mg, so a bit more than 5 mL makes sense.", why: "Sense-check every answer." },
            ],
            result: "About 6.25 mL per dose, verified by the pharmacist.",
            takeaway: "Convert the weight first. The most common weight-based error is using pounds as kilograms, which more than doubles the dose.",
          },
        ],
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "knowledge-check",
            question: "The sig is 5 mL twice a day. The bottle holds 150 mL. What is the days supply?",
            options: ["30 days", "15 days", "10 days", "75 days"],
            correctIndex: 1,
            explanation: "5 mL x 2 = 10 mL per day. 150 / 10 = 15 days.",
            optionRationales: ["That uses one dose a day.", "Correct.", "Check the daily volume.", "That divides by 2 only."],
          },
          {
            type: "knowledge-check",
            question: "Convert 0.25 g to mg.",
            options: ["2.5 mg", "25 mg", "250 mg", "2,500 mg"],
            correctIndex: 2,
            explanation: "g to mg: multiply by 1,000.",
            optionRationales: ["Too few places.", "Too few places.", "Correct.", "Too many places."],
          },
          {
            type: "knowledge-check",
            question: "A patient weighs 66 lb. What is the weight in kg?",
            options: ["145.2 kg", "30 kg", "33 kg", "3 kg"],
            correctIndex: 1,
            explanation: "66 / 2.2 = 30 kg.",
            optionRationales: ["That multiplied instead of dividing.", "Correct.", "That divided by 2.", "Check the decimal."],
          },
          {
            type: "knowledge-check",
            question: "Which number on a label is used to find out whether a package is part of a recall?",
            options: ["The strength", "The lot number", "The NDC alone", "The total quantity"],
            correctIndex: 1,
            explanation: "Recalls name specific lots. Check the lot number, and the NDC, against the recall notice.",
            optionRationales: ["Strength does not identify a batch.", "Correct.", "The NDC names the product, not the batch.", "Quantity does not identify a batch."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "list",
        ordered: true,
        items: [
          "Convert: 2.5 L to mL; 750 mcg to mg; 3 tsp to mL; 4 fl oz to mL (pharmacy equivalent).",
          "A patient weighs 154 lb. Convert to kg.",
          "The sig is 7.5 mL three times a day. The bottle holds 225 mL. What is the days supply?",
          "Order: 15 mg/kg per dose for a 22 lb child. Suspension: 100 mg per 5 mL. How many mL per dose?",
        ],
      },
      {
        type: "callout",
        variant: "info",
        text: "Answer check: problem 2 is 70 kg, problem 3 is 10 days, and problem 4 is 7.5 mL.",
      },
    ],
  },
];
