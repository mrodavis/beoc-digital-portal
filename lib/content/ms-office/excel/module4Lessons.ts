import { Lesson } from "@/types/lesson";

export const excelModule4Lessons: Lesson[] = [
  {
    slug: "complex-formulas-order-of-operations",
    title: "Complex Formulas & Order of Operations",
    description: "Use PEMDAS and parentheses to control calculation order when building multi-step formulas such as subtotals and tax.",
    objectives: [
      "Predict the result of a formula using the order of operations",
      "Use parentheses to make evaluation order explicit",
      "Break a long formula into intermediate steps for auditability",
      "Use Evaluate Formula to see how Excel works through a calculation"
    ],
    duration: "12 min",
    videoUrl: "https://www.youtube.com/embed/NDBCx-JikwY",
    sections: [
      {
        heading: "Excel follows precedence, not reading order",
        blocks: [
          {
            type: "scenario",
            role: "You calculate supply costs with tax at Lakeside Medical Associates.",
            text: "You want 8% tax on each line's item cost (C2) plus shipping (D2), which needs =(C2+D2)*0.08, but you type =C2+D2*0.08. Excel multiplies first, so that formula takes 8% of the shipping and adds it to the item cost, which is not the tax at all. Copy it down the sheet and every line is wrong, which is exactly the kind of error that slips through when nobody checks the math.",
            task: "Know the order Excel evaluates in, and use parentheses so intent is never ambiguous."
          },
          {
            type: "paragraph",
            text: "Excel evaluates in a fixed order regardless of how the formula reads left to right: parentheses first, then exponents, then multiplication and division, then addition and subtraction. Operators at the same level evaluate left to right. So =2+3*4 is 14, not 20 — the multiplication happens first."
          },
          {
            type: "table",
            caption: "Order of operations",
            columns: [
              "Order",
              "Operators",
              "Example"
            ],
            rows: [
              [
                "1",
                "Parentheses ( )",
                "=(2+3)*4 gives 20"
              ],
              [
                "2",
                "Exponents ^",
                "=2^3*4 gives 32"
              ],
              [
                "3",
                "Multiplication and division * /",
                "=2+3*4 gives 14"
              ],
              [
                "4",
                "Addition and subtraction + -",
                "=2+3-1 gives 4"
              ],
              [
                "5",
                "Comparison = < > <= >= <>",
                "=A1>B1 gives TRUE or FALSE"
              ]
            ]
          },
          {
            type: "tip",
            text: "Add parentheses even where precedence already gives the right answer. =(C2*D2)+(E2*F2) and =C2*D2+E2*F2 produce the same number, but the first states its intent, and the next person to edit it — quite possibly you — will not have to work out whether the omission was deliberate."
          },
          {
            type: "callout",
            variant: "info",
            text: "For a formula you cannot reason about, select the cell and use Formulas > Evaluate Formula. It steps through the calculation one operation at a time, showing intermediate results. It is the fastest way to find where a long formula diverges from what you intended."
          }
        ]
      },
      {
        heading: "The order Excel calculates in",
        blocks: [
          {
            type: "paragraph",
            text: "When a formula has more than one operator, Excel does not simply work left to right. It follows a fixed order:"
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Parentheses, innermost first.",
              "Exponents (^).",
              "Multiplication and division, left to right.",
              "Addition and subtraction, left to right."
            ]
          },
          {
            type: "paragraph",
            text: "Many people remember it as PEMDAS. So =10+20*3 is 70, because the multiplication happens first, while =(10+20)*3 is 90."
          }
        ]
      },
      {
        heading: "Use parentheses to say what you mean",
        blocks: [
          {
            type: "paragraph",
            text: "Parentheses are the only way to make Excel add before it multiplies. They also make a formula easier for the next person to read, even when they are not strictly needed."
          },
          {
            type: "table",
            columns: [
              "You want",
              "Write",
              "Not"
            ],
            rows: [
              [
                "8% tax on the item cost plus shipping",
                "=(C2+D2)*8%",
                "=C2+D2*8%"
              ],
              [
                "The average of two numbers",
                "=(B2+C2)/2",
                "=B2+C2/2"
              ],
              [
                "A 15% discount off a total",
                "=D8*(1-15%)",
                "=D8*1-15%"
              ],
              [
                "Profit as a share of sales",
                "=(Sales-Cost)/Sales",
                "=Sales-Cost/Sales"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Excel shows matching pairs of parentheses in matching colors while you type, so you can check that every opening parenthesis has a closing one."
          }
        ]
      },
      {
        heading: "Break long formulas into steps",
        blocks: [
          {
            type: "paragraph",
            text: "A single formula that calculates a subtotal, a discount, tax and shipping all at once is hard to check and easy to get wrong. Spread it over several labeled cells instead:"
          },
          {
            type: "table",
            columns: [
              "Label",
              "Formula"
            ],
            rows: [
              [
                "Subtotal",
                "=SUM(D3:D6)"
              ],
              [
                "Discount",
                "=D7*10%"
              ],
              [
                "After discount",
                "=D7-D8"
              ],
              [
                "Tax",
                "=D9*7.5%"
              ],
              [
                "Total",
                "=D9+D10"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Each step can be checked by eye, and when a rate changes you change one cell. Better still, put each rate in its own labeled cell and refer to it."
          }
        ]
      },
      {
        heading: "Watch Excel work through a formula",
        blocks: [
          {
            type: "paragraph",
            text: "Formulas › Evaluate Formula steps through a formula one calculation at a time."
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Select the cell with the formula.",
              "Go to Formulas › Evaluate Formula.",
              "Click Evaluate repeatedly. Excel underlines the part it will calculate next, then replaces it with the result."
            ]
          },
          {
            type: "paragraph",
            text: "It is the clearest way to see why a formula gives an unexpected answer. Trace Precedents, in the same group, draws arrows from the cells a formula uses, which helps you check you pointed at the right ones."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Write what you mean",
            prompt: "Match each calculation to the correct formula.",
            items: [
              { id: "a", text: "8% tax on the item cost plus shipping", match: "=(C2+D2)*8%" },
              { id: "b", text: "The average of two numbers", match: "=(B2+C2)/2" },
              { id: "c", text: "A 15% discount off a total", match: "=D8*(1-15%)" },
              { id: "d", text: "Profit as a share of sales", match: "=(Sales-Cost)/Sales" },
            ],
            explanation: "Excel multiplies and divides before it adds and subtracts. Parentheses make it calculate in the order you mean.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "In the formula =2+3*4, what is the result?",
            options: [
              "20",
              "14",
              "24",
              "11"
            ],
            correctIndex: 1,
            explanation: "Multiplication is evaluated before addition, so Excel computes 3*4 = 12 first and then adds 2, giving 14. Writing =(2+3)*4 would give 20.",
            optionRationales: [
              "20 is what you get from =(2+3)*4, where parentheses force the addition first.",
              "Correct. 3*4 is evaluated first, then 2 is added, giving 14.",
              "24 would require multiplying 2, 3, and 4 together, which the formula does not do.",
              "11 would result from 2+3*3 or a similar variation. The multiplication here yields 12, not 9."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook, an order calculation with some formulas that give the wrong answer."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Before using Excel, write down what you think each of the five formulas in the Predict section will return. Then type them into the yellow cells and compare.",
          "The tax formula multiplies before it adds. Rewrite it with parentheses so tax is charged on the item cost plus shipping.",
          "Break the one-cell \"Grand total\" formula into labeled steps: subtotal, discount, amount after discount, tax and total. Check that the final result matches what the long formula should have given.",
          "Move the discount rate and tax rate into their own labeled cells and change your formulas to refer to them.",
          "Use Evaluate Formula on the original long formula and write down the step where it went wrong.",
          "Use Trace Precedents on your new total to confirm it uses the right cells, then remove the arrows."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Order Calculations.xlsx",
        url: "/practice/excel/complex-formulas-order-of-operations/Lakeside%20Order%20Calculations.xlsx"
      }
    ]
  },
  {
    slug: "relative-and-absolute-cell-references",
    title: "Relative & Absolute Cell References",
    description: "Learn how relative, absolute, and mixed references behave when formulas are copied, and how to reference cells across worksheets.",
    objectives: [
      "Explain how relative references shift when a formula is copied",
      "Use absolute references to anchor a formula to a fixed cell",
      "Use mixed references to lock only a row or only a column",
      "Cycle reference types with F4 while editing"
    ],
    duration: "25 min",
    videoUrl: "https://www.youtube.com/embed/HDnGb7pUl9w",
    sections: [
      {
        heading: "The dollar sign means 'do not move this'",
        blocks: [
          {
            type: "scenario",
            role: "You apply a tax rate across the supply sheet at Lakeside Medical Associates.",
            text: "The rate is in F1. You write =E2*F1 in the first row and fill down. Row 3 becomes =E3*F2, row 4 becomes =E4*F3 — the reference slid down with the formula, off the rate and into empty cells. Every row below the first is now wrong, and most show a plausible-looking zero.",
            task: "Control which parts of a reference move when a formula is copied."
          },
          {
            type: "paragraph",
            text: "A relative reference like F1 is really an instruction about position: 'the cell one column right and one row up from me.' Copy the formula down and that instruction is re-evaluated from the new location, which is why it slides. This is exactly what you want for =C2*D2, and exactly what you do not want for a rate cell."
          },
          {
            type: "paragraph",
            text: "A dollar sign freezes the part it precedes. $F$1 is fully absolute and never moves. F$1 locks the row but lets the column shift. $F1 locks the column but lets the row shift. These mixed forms are what let a single formula fill across a whole grid — a rate table where one axis is fixed by row and the other by column."
          },
          {
            type: "table",
            caption: "Reference types",
            columns: [
              "Written",
              "Called",
              "When copied"
            ],
            rows: [
              [
                "F1",
                "Relative",
                "Both column and row shift"
              ],
              [
                "$F$1",
                "Absolute",
                "Never changes"
              ],
              [
                "F$1",
                "Mixed — row locked",
                "Column shifts, row stays at 1"
              ],
              [
                "$F1",
                "Mixed — column locked",
                "Row shifts, column stays at F"
              ]
            ]
          },
          {
            type: "tip",
            text: "While editing a formula, put the cursor in a reference and press F4 to cycle F1 → $F$1 → F$1 → $F1 → F1. It is far faster than typing dollar signs and is the standard way experienced users set reference types."
          }
        ]
      },
      {
        heading: "Relative references move when you copy",
        blocks: [
          {
            type: "paragraph",
            text: "A normal reference such as B4 is relative. When you copy a formula, Excel shifts the references by the same number of rows and columns. =B4*C4 in row 4, copied down, becomes =B5*C5 in row 5. That is exactly what you want when each row has its own numbers."
          }
        ]
      },
      {
        heading: "Absolute references stay put",
        blocks: [
          {
            type: "paragraph",
            text: "Sometimes every row needs the same cell, such as one tax rate in E1. A relative reference to E1 would slide to E2, E3 and so on as the formula is copied, pointing at empty cells. Lock it with dollar signs: $E$1. Copied anywhere, it still points at E1."
          },
          {
            type: "paragraph",
            text: "=C4*$E$1 copied down becomes =C5*$E$1, =C6*$E$1, and so on."
          }
        ]
      },
      {
        heading: "Switch reference types with F4",
        blocks: [
          {
            type: "paragraph",
            text: "While editing a formula, click in a reference or just after it and press F4. Each press cycles through the four types:"
          },
          {
            type: "table",
            columns: [
              "Press F4",
              "Reference",
              "When copied"
            ],
            rows: [
              [
                "Once",
                "$E$1",
                "Neither column nor row changes"
              ],
              [
                "Twice",
                "E$1",
                "The row stays; the column changes"
              ],
              [
                "Three times",
                "$E1",
                "The column stays; the row changes"
              ],
              [
                "Four times",
                "E1",
                "Both change (back to relative)"
              ]
            ]
          }
        ]
      },
      {
        heading: "Mixed references for grids",
        blocks: [
          {
            type: "paragraph",
            text: "A mixed reference locks only the column or only the row. It is what makes one formula fill a whole table where values run across the top and down the side, such as hours down the side and pay rates across the top."
          },
          {
            type: "paragraph",
            text: "In the top-left result cell, =$A3*B$2 multiplies the hours in column A (column locked) by the rate in row 2 (row locked). Copy it across and down, and every cell multiplies its own row's hours by its own column's rate."
          }
        ]
      },
      {
        heading: "Names: a readable alternative",
        blocks: [
          {
            type: "paragraph",
            text: "Instead of $E$1 you can give the cell a name. Select it, click in the Name Box, type a name such as TaxRate and press Enter. Now =C4*TaxRate works anywhere in the workbook and stays fixed when copied, and the formula explains itself."
          }
        ]
      },
      {
        heading: "References to other sheets",
        blocks: [
          {
            type: "paragraph",
            text: "To use a cell from another sheet, type =, click the other sheet's tab, click the cell and press Enter. Excel writes =Rates!B2. References to other sheets follow the same relative and absolute rules, so lock them with F4 when needed."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Which reference stays put?",
            prompt: "Match each reference to what happens when you copy it.",
            items: [
              { id: "a", text: "F1", match: "Both the column and the row shift" },
              { id: "b", text: "$F$1", match: "Never changes" },
              { id: "c", text: "F$1", match: "The column shifts, the row stays at 1" },
              { id: "d", text: "$F1", match: "The row shifts, the column stays at F" },
            ],
            explanation: "Press F4 while editing a reference to cycle through the four types. The dollar sign means \"don't move this part.\"",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which symbol makes a cell reference absolute in Excel?",
            options: [
              "Ampersand (&)",
              "Asterisk (*)",
              "Hash (#)",
              "Dollar sign ($)"
            ],
            correctIndex: 3,
            explanation: "The dollar sign locks the part of the reference that follows it. $F$1 is fully absolute and never shifts when copied; F$1 and $F1 lock only the row or only the column.",
            optionRationales: [
              "The ampersand joins text values together — =A1&\" \"&B1 concatenates. It has nothing to do with reference behavior.",
              "The asterisk is the multiplication operator, and also a wildcard in searches.",
              "The hash appears in error displays like ##### and in modern spill references, but it does not make a reference absolute.",
              "Correct. The dollar sign locks the column or row it precedes, so $F$1 never moves when copied."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook. It has a price list, a pay grid and a Rates sheet."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "On the Price List sheet, calculate the sale price for the first item using the markup percentage in the yellow cell. Copy the formula down. Every result except the first is wrong; explain why in one sentence, then fix the formula with an absolute reference and copy it again.",
          "Change the markup percentage and confirm every sale price updates.",
          "Give the markup cell the name Markup and rewrite the formula to use the name.",
          "On the Pay Grid sheet, write one formula in the top-left cell that multiplies the hours in column A by the rate in row 2. Use mixed references so the same formula can be filled across and down to complete the whole grid.",
          "Show formulas and check three cells in different corners of the grid.",
          "On the Price List sheet, add a delivery charge column that refers to the delivery fee on the Rates sheet, locked so it can be copied down."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Pricing and Pay.xlsx",
        url: "/practice/excel/relative-and-absolute-cell-references/Lakeside%20Pricing%20and%20Pay.xlsx"
      }
    ]
  },
  {
    slug: "excel-functions",
    title: "Working with Functions",
    description: "Learn how to use Excel functions including SUM, AVERAGE, COUNT, MAX, MIN, COUNTA, and NETWORKDAYS. Understand syntax, arguments, and how to insert functions using AutoSum and the Function Library.",
    objectives: [
      "Use SUM, AVERAGE, COUNT, MIN, and MAX correctly",
      "Explain what COUNT counts and how COUNTA differs",
      "Use IF to return different values based on a condition",
      "Read a function's arguments from the ScreenTip while typing"
    ],
    duration: "35 min",
    videoUrl: "https://www.youtube.com/embed/5mqoTYR1IXg",
    sections: [
      {
        heading: "Functions are named calculations that survive editing",
        blocks: [
          {
            type: "scenario",
            role: "You total supply costs at Lakeside Medical Associates.",
            text: "You write =E2+E3+E4+E5+E6 to total five items. A sixth item is added on a new row inside that range, and the total silently ignores it. The number looks entirely reasonable, so the omission is never questioned.",
            task: "Use range-based functions, which absorb inserted rows instead of ignoring them."
          },
          {
            type: "paragraph",
            text: "=SUM(E2:E6) refers to a region rather than a list of cells. Insert a row inside that region and Excel expands the range automatically, so the new value is included. This is the practical reason to prefer functions over chains of arithmetic, quite apart from the typing they save."
          },
          {
            type: "table",
            caption: "The functions worth knowing first",
            columns: [
              "Function",
              "Returns",
              "Note"
            ],
            rows: [
              [
                "=SUM(A1:A10)",
                "The total",
                "Ignores text and empty cells"
              ],
              [
                "=AVERAGE(A1:A10)",
                "The mean",
                "Skips empty cells but includes zeros — these give different answers"
              ],
              [
                "=COUNT(A1:A10)",
                "How many cells hold numbers",
                "Text and blanks are not counted"
              ],
              [
                "=COUNTA(A1:A10)",
                "How many cells are not empty",
                "Counts text as well as numbers"
              ],
              [
                "=MIN / =MAX(A1:A10)",
                "The smallest or largest value",
                "Useful for range checks on entered data"
              ],
              [
                "=IF(A1>100,\"Over\",\"OK\")",
                "One of two values, by condition",
                "The basis of every status column"
              ]
            ]
          },
          {
            type: "callout",
            variant: "warning",
            text: "AVERAGE ignores empty cells but includes zeros, and the difference matters. Ten items where two are genuinely zero average differently from ten items where two were never filled in. If blanks mean 'not yet recorded,' leave them blank; if they mean zero, enter 0. The distinction changes the answer."
          },
          {
            type: "tip",
            text: "As you type =SUM( Excel shows a ScreenTip listing the arguments, with the current one in bold. Reading it is faster than looking a function up, and clicking an argument name in the tip selects that part of the formula."
          }
        ]
      },
      {
        heading: "How a function is written",
        blocks: [
          {
            type: "paragraph",
            text: "A function is a built-in formula with a name. It is written as the name followed by its inputs, called arguments, in parentheses:"
          },
          {
            type: "paragraph",
            text: "=SUM(D2:D20)"
          },
          {
            type: "paragraph",
            text: "Arguments are separated by commas: =ROUND(C4,2). As you type a function, Excel shows a ScreenTip with its arguments; the one you are on is bold, and optional arguments are in square brackets."
          }
        ]
      },
      {
        heading: "Functions everyone uses",
        blocks: [
          {
            type: "table",
            columns: [
              "Function",
              "Returns",
              "Example"
            ],
            rows: [
              [
                "SUM",
                "The total",
                "=SUM(D2:D20)"
              ],
              [
                "AVERAGE",
                "The mean",
                "=AVERAGE(B3:E3)"
              ],
              [
                "COUNT",
                "How many cells contain numbers",
                "=COUNT(B2:B40)"
              ],
              [
                "COUNTA",
                "How many cells are not empty, whatever they contain",
                "=COUNTA(A2:A40)"
              ],
              [
                "MIN and MAX",
                "The smallest and largest number",
                "=MAX(F2:F40)"
              ],
              [
                "MEDIAN",
                "The middle value, less affected by a few extreme numbers than AVERAGE",
                "=MEDIAN(F2:F40)"
              ],
              [
                "ROUND",
                "A number rounded to a set number of digits",
                "=ROUND(C4,0)"
              ],
              [
                "TODAY",
                "Today's date, updated each day",
                "=TODAY()"
              ]
            ]
          },
          {
            type: "paragraph",
            text: "Functions that take a range keep working when you insert a row inside that range, which is the big advantage over adding cells one by one with +."
          }
        ]
      },
      {
        heading: "AutoSum",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Click the empty cell just below a column of numbers, or just to the right of a row.",
              "Click Home › AutoSum, or press Alt+=.",
              "Excel guesses the range and outlines it. Check it, adjust it by dragging if needed, and press Enter."
            ]
          },
          {
            type: "paragraph",
            text: "The arrow beside AutoSum offers Average, Count Numbers, Max and Min, which work the same way."
          }
        ]
      },
      {
        heading: "The Function Library and Insert Function",
        blocks: [
          {
            type: "paragraph",
            text: "The Formulas tab groups functions by type: Financial, Logical, Text, Date & Time, Lookup & Reference, Math & Trig and More Functions. Choose one to open a box with a field for each argument and a description of what it needs."
          },
          {
            type: "paragraph",
            text: "If you do not know a function's name, click Insert Function (or press Shift+F3), describe what you want, such as \"count days\", and click Go."
          }
        ]
      },
      {
        heading: "Make a decision with IF",
        blocks: [
          {
            type: "paragraph",
            text: "IF returns one result when a condition is true and another when it is false:"
          },
          {
            type: "paragraph",
            text: "=IF(B2<C2,\"Reorder\",\"OK\")"
          },
          {
            type: "paragraph",
            text: "reads as: if On Hand in B2 is less than the Reorder Level in C2, show \"Reorder\"; otherwise show \"OK\". Text results go in double quotes. The comparison can use = (equal), <> (not equal), <, >, <= or >=."
          }
        ]
      },
      {
        heading: "Count working days with NETWORKDAYS",
        blocks: [
          {
            type: "paragraph",
            text: "NETWORKDAYS counts the weekdays between two dates, including both ends and skipping Saturdays and Sundays:"
          },
          {
            type: "paragraph",
            text: "=NETWORKDAYS(B2,C2)"
          },
          {
            type: "paragraph",
            text: "Add a third argument pointing at a list of holiday dates to skip those too: =NETWORKDAYS(B2,C2,H2:H8). It answers questions such as how many working days a job or a request took."
          }
        ]
      },
      {
        heading: "Practice",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "Pick the function",
            prompt: "Match each question to the function that answers it.",
            items: [
              { id: "a", text: "What is the total of these expenses?", match: "SUM" },
              { id: "b", text: "How many cells in this list are filled in, text included?", match: "COUNTA" },
              { id: "c", text: "How many cells hold numbers?", match: "COUNT" },
              { id: "d", text: "What is the middle value, ignoring a few extreme ones?", match: "MEDIAN" },
              { id: "e", text: "Is each amount over budget or OK?", match: "IF" },
            ],
            explanation: "COUNT counts only numbers; COUNTA counts every cell that isn't empty. Choose the one that matches your question.",
          },
        ],
      },
      {
        heading: "Knowledge Check",
        blocks: [
          {
            type: "knowledge-check",
            question: "Which function adds all values in the range A1:A10?",
            options: [
              "=ADD(A1:A10)",
              "=TOTAL(A1:A10)",
              "=SUM(A1:A10)",
              "=COUNT(A1:A10)"
            ],
            correctIndex: 2,
            explanation: "=SUM(A1:A10) adds every numeric value in the range. Because it refers to a range rather than individual cells, inserting a row inside it extends the range automatically.",
            optionRationales: [
              "There is no ADD function in Excel. This returns #NAME?, the error meaning Excel does not recognize a name in the formula.",
              "There is no TOTAL function either. It also returns #NAME?.",
              "Correct. SUM adds all numeric values in the specified range.",
              "COUNT returns how many cells contain numbers — it would give 10, not the total of the values."
            ]
          }
        ]
      }
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Download the practice workbook. It has an inventory sheet and a requests sheet."
      },
      {
        type: "list",
        ordered: true,
        items: [
          "On the Inventory sheet, use AutoSum to total the On Hand column, then use the AutoSum arrow to find the average and the maximum.",
          "Count how many items have a number in the On Hand column, and how many items are on the list at all. Explain in one sentence why the two counts are different.",
          "Find the median unit cost and compare it with the average unit cost. Which one better describes a typical item on this list, and why?",
          "Write an IF formula in the Status column that shows \"Reorder\" when On Hand is at or below the Reorder Level and \"OK\" otherwise. Copy it down.",
          "Insert a new row in the middle of the list and add an item. Check that your SUM and COUNT formulas include it without being edited.",
          "On the Requests sheet, use NETWORKDAYS to count the working days between each request date and the date it was filled, skipping the holidays listed on the sheet.",
          "Use Insert Function to find a function that returns today's date, and put it in the \"Report date\" cell."
        ]
      }
    ],
    practiceFiles: [
      {
        name: "Lakeside Inventory and Requests.xlsx",
        url: "/practice/excel/excel-functions/Lakeside%20Inventory%20and%20Requests.xlsx"
      }
    ]
  }
];
