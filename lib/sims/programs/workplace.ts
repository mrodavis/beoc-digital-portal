import type { CellFormat, ExcelBook, SimDefinition, WordDoc } from "@/types/sim";
import { grid, HEAD, MONEY, PCT, serial, TITLE } from "../excel/helpers";

/**
 * Hands-on practice for the career programs whose work happens in everyday
 * office tools rather than an EHR: Pharmacy Technician, College Preparation,
 * High School Equivalency, Tourism and Hospitality, OSHA 30 (Excel), and
 * Security Guard, EMT and ESOL (Word). Every name, number and place is
 * fictional training data.
 */

const DATE: CellFormat = { numFmt: "Short Date" };
const ONE: CellFormat = { numFmt: "Number", decimals: 1 };

const book = (name: string, cells: ExcelBook["sheets"][number]["cells"], colWidths: Record<string, number>, extra: Partial<ExcelBook["sheets"][number]> = {}): ExcelBook => ({
  active: name,
  sheets: [{ name, cells, colWidths, ...extra }],
});

const fill = (range: string, from: string) => ({
  action: { kind: "command" as const, id: "excel.fill", value: range },
  alt: [{ kind: "command" as const, id: "home.fillSeries", value: "Down", requires: { selection: range } }],
  requires: { selection: [from, range] },
  selectHint: `Start from ${from}, the cell with the formula (or select ${range} for Ctrl+D).`,
});

/* ------------------------------------------------------------------ */
/* Pharmacy Technician                                                 */
/* ------------------------------------------------------------------ */

const doseVolumes: SimDefinition = {
  id: "pharm-m4-dose-volumes-1",
  app: "excel",
  title: "Work out the volume for each liquid dose",
  scenario:
    "You are a technician at Lakeside Community Pharmacy. The pharmacist keeps a worksheet for the afternoon's oral liquid orders. For each one, the volume to give is the ordered dose divided by the strength on hand, times the volume that strength comes in. Work the first two by hand, then let Excel do the rest.",
  fileName: "Liquid Dose Volumes.xlsx",
  minutes: 6,
  initial: book(
    "Doses",
    {
      A1: { v: "Lakeside Community Pharmacy · Liquid dose volumes (training data)", fmt: TITLE },
      ...grid(
        "A3",
        [
          ["Medication", "Ordered dose (mg)", "Strength on hand (mg)", "Per volume (mL)", "Volume to give (mL)", "Rounded (mL)"],
          ["Amoxicillin suspension", 400, 250, 5, null, null],
          ["Cephalexin suspension", 375, 250, 5, null, null],
          ["Acetaminophen solution", 480, 160, 5, null, null],
          ["Ibuprofen suspension", 150, 100, 5, null, null],
          ["Prednisolone solution", 20, 15, 5, null, null],
        ],
        { header: true, colFmt: { E: ONE } },
      ),
    },
    { A: 190, B: 130, C: 150, D: 120, E: 150, F: 110 },
  ),
  tasks: [
    {
      instruction: "Amoxicillin: 400 mg ordered, 250 mg per 5 mL on hand. Type the volume to give in E4.",
      hint: "400 ÷ 250 = 1.6, and 1.6 × 5 mL = 8 mL. Click E4, type 8 and press Enter.",
      steps: [{ action: { kind: "type", target: "E4", value: ["8", "8.0", "8 mL"] } }],
    },
    {
      instruction: "Cephalexin: 375 mg ordered, 250 mg per 5 mL. Type the volume in E5.",
      hint: "375 ÷ 250 = 1.5, and 1.5 × 5 = 7.5 mL. Click E5, type 7.5 and press Enter.",
      steps: [{ action: { kind: "type", target: "E5", value: ["7.5", "7.50"] } }],
    },
    {
      instruction: "In E6, enter a formula that does the same math for the acetaminophen row: ordered dose divided by strength, times the volume.",
      hint: "Click E6, type =B6/C6*D6 and press Enter. 480 ÷ 160 × 5 = 15 mL.",
      steps: [{ action: { kind: "type", target: "E6", value: ["=B6/C6*D6", "=B6*D6/C6", "=(B6/C6)*D6", "=D6*B6/C6", "=D6*(B6/C6)"], match: "formula" } }],
    },
    {
      instruction: "Copy the formula in E6 down through E8.",
      hint: "Select E6 and drag the fill handle down to E8 (or select E6:E8 and press Ctrl+D).",
      steps: [fill("E6:E8", "E6")],
    },
    {
      instruction: "The prednisolone volume comes out to 6.666… mL. The syringe is marked in tenths. Type the volume rounded to the nearest tenth in F8.",
      hint: "6.666… rounds up to 6.7 (the hundredths digit is 6). Click F8, type 6.7 and press Enter.",
      steps: [{ action: { kind: "type", target: "F8", value: ["6.7", "6.7 mL"] } }],
    },
  ],
};

const weightDoses: SimDefinition = {
  id: "pharm-m4-weight-doses-1",
  app: "excel",
  title: "Convert pounds to kilograms, then dose by weight",
  scenario:
    "Lakeside Community Pharmacy checks every weight-based dose. Scales at home read in pounds; dosing is written in mg per kg. Convert each weight (1 kg = 2.2 lb), then work out the dose.",
  fileName: "Weight-Based Doses.xlsx",
  minutes: 5,
  initial: book(
    "Weight doses",
    {
      A1: { v: "Weight-based dose check (training data)", fmt: TITLE },
      ...grid(
        "A3",
        [
          ["Patient", "Weight (lb)", "Weight (kg)", "Dose (mg per kg)", "Dose (mg)"],
          ["Patient A (child)", 44, null, 15, null],
          ["Patient B (child)", 33, null, 10, null],
          ["Patient C (adult)", 176, null, 2.5, null],
        ],
        { header: true, colFmt: { C: ONE, E: ONE } },
      ),
      A9: { v: "Conversion check", fmt: { bold: true } },
      A10: { v: "How many mcg are in 0.25 mg?" },
    },
    { A: 170, B: 110, C: 110, D: 130, E: 100 },
  ),
  tasks: [
    {
      instruction: "In C4, enter a formula that converts Patient A's weight from pounds to kilograms.",
      hint: "Divide pounds by 2.2. Click C4, type =B4/2.2 and press Enter: 44 lb = 20 kg.",
      steps: [{ action: { kind: "type", target: "C4", value: ["=B4/2.2", "=B4/2.2046", "=B4/2.205"], match: "formula" } }],
    },
    {
      instruction: "Copy the conversion down through C6.",
      hint: "Select C4 and drag the fill handle to C6 (or select C4:C6 and press Ctrl+D).",
      steps: [fill("C4:C6", "C4")],
    },
    {
      instruction: "In E4, multiply the weight in kilograms by the dose per kilogram, then copy it down through E6.",
      hint: "Click E4, type =C4*D4 and press Enter (20 kg × 15 mg = 300 mg), then fill E4 down to E6.",
      steps: [{ action: { kind: "type", target: "E4", value: ["=C4*D4", "=D4*C4"], match: "formula" } }, fill("E4:E6", "E4")],
    },
    {
      instruction: "Answer the conversion check in B10: how many micrograms are in 0.25 mg?",
      hint: "1 mg = 1,000 mcg, so 0.25 mg = 250 mcg. Click B10, type 250 and press Enter.",
      steps: [{ action: { kind: "type", target: "B10", value: ["250", "250 mcg"] } }],
    },
  ],
};

const daysSupply: SimDefinition = {
  id: "pharm-m2-days-supply-1",
  app: "excel",
  title: "Calculate days supply before the claim goes out",
  scenario:
    "You enter prescriptions at Lakeside Community Pharmacy. Every claim to an insurance plan carries a days supply: the quantity dispensed divided by how much the patient uses each day. A wrong days supply is one of the most common rejected claims.",
  fileName: "Days Supply.xlsx",
  minutes: 5,
  initial: book(
    "Days supply",
    {
      A1: { v: "Days supply check (training data)", fmt: TITLE },
      ...grid(
        "A3",
        [
          ["Rx", "Drug", "Quantity dispensed", "Units per dose", "Doses per day", "Days supply"],
          ["RX-4410", "Metformin 500 mg tablets", 60, 1, 2, null],
          ["RX-4411", "Lisinopril 10 mg tablets", 90, 1, 1, null],
          ["RX-4412", "Albuterol inhaler (200 puffs)", 200, 2, 4, null],
          ["RX-4413", "Amoxicillin 500 mg capsules", 30, 1, 3, null],
        ],
        { header: true },
      ),
      A9: { v: "Plan limit for RX-4411: 30 days supply per fill." },
    },
    { A: 80, B: 230, C: 140, D: 110, E: 110, F: 100 },
  ),
  tasks: [
    {
      instruction: "In F4, enter a formula for days supply: the quantity divided by the units used per day (units per dose times doses per day).",
      hint: "Click F4, type =C4/(D4*E4) and press Enter: 60 ÷ (1 × 2) = 30 days.",
      steps: [{ action: { kind: "type", target: "F4", value: ["=C4/(D4*E4)", "=C4/(E4*D4)", "=C4/D4/E4", "=C4/E4/D4"], match: "formula" } }],
    },
    {
      instruction: "Copy the formula down through F7.",
      hint: "Select F4 and drag the fill handle to F7 (or select F4:F7 and press Ctrl+D). The inhaler is 25 days: 200 puffs ÷ 8 puffs a day.",
      steps: [fill("F4:F7", "F4")],
    },
    {
      instruction: "RX-4411's plan pays for 30 days at a time. Change the quantity dispensed so the days supply is 30.",
      hint: "One tablet a day for 30 days is 30 tablets. Click C5, type 30 and press Enter. F5 updates to 30.",
      steps: [{ action: { kind: "type", target: "C5", value: "30" } }],
    },
  ],
};

const inventory: SimDefinition = {
  id: "pharm-m3-inventory-1",
  app: "excel",
  title: "Build the order and pull what has expired",
  scenario:
    "It is 10/20/2026 at Lakeside Community Pharmacy and you are doing the weekly inventory. For each item, order enough to bring the shelf back to its par level, never a negative amount. Any lot past its expiration date comes off the shelf.",
  fileName: "Weekly Inventory.xlsx",
  minutes: 5,
  initial: book(
    "Inventory",
    {
      A1: { v: "Weekly inventory · 10/20/2026 (training data)", fmt: TITLE },
      ...grid(
        "A3",
        [
          ["Item", "Item code", "Par level", "On hand", "Order quantity", "Expiration", "Action"],
          ["Amoxicillin 500 mg caps (100)", "TRN-0101", 6, 2, null, serial(4, 30, 2027), null],
          ["Lisinopril 10 mg tabs (1000)", "TRN-0102", 3, 4, null, serial(1, 31, 2028), null],
          ["Metformin 500 mg tabs (500)", "TRN-0103", 5, 1, null, serial(8, 31, 2027), null],
          ["Insulin glargine pens (5)", "TRN-0104", 4, 3, null, serial(10, 1, 2026), null],
          ["Albuterol inhalers", "TRN-0105", 10, 7, null, serial(2, 28, 2027), null],
        ],
        { header: true, colFmt: { F: DATE } },
      ),
    },
    { A: 230, B: 90, C: 80, D: 80, E: 120, F: 100, G: 150 },
  ),
  tasks: [
    {
      instruction: "In E4, enter a formula for the order quantity: par level minus on hand, but never less than zero.",
      hint: "Click E4, type =MAX(0,C4-D4) and press Enter. MAX returns 0 when you already have more than par.",
      steps: [{ action: { kind: "type", target: "E4", value: ["=MAX(0,C4-D4)", "=MAX(C4-D4,0)"], match: "formula" } }],
    },
    {
      instruction: "Copy the formula down through E8. Lisinopril should show 0.",
      hint: "Select E4 and drag the fill handle to E8 (or select E4:E8 and press Ctrl+D).",
      steps: [fill("E4:E8", "E4")],
    },
    {
      instruction: "One lot is past its expiration date. Type Pull in its Action cell.",
      hint: "The insulin pens expired 10/01/2026, before today. Click G7, type Pull and press Enter. Expired stock goes to the returns area, away from the shelf.",
      steps: [{ action: { kind: "type", target: "G7", value: "pull", match: "includes" } }],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* College Preparation                                                 */
/* ------------------------------------------------------------------ */

const semesterBudget: SimDefinition = {
  id: "college-m3-budget-1",
  app: "excel",
  title: "Find the gap between your costs and your aid",
  scenario:
    "You are planning your first semester at a CUNY-style community college (all numbers are made up for practice). Your aid offer lists two grants and a work-study job. Total what the semester costs, total the aid, and find what is left for you to cover each month.",
  fileName: "Spring Semester Budget.xlsx",
  minutes: 5,
  initial: book(
    "Spring",
    {
      A1: { v: "Spring semester budget (practice numbers)", fmt: TITLE },
      ...grid(
        "A3",
        [
          ["Cost", "Amount"],
          ["Tuition (12 credits at $310)", null],
          ["Student fees", 445],
          ["Books and supplies", 600],
          ["Transit (4 months at $132)", 528],
          ["Total costs", null],
        ],
        { header: true, colFmt: { B: MONEY } },
      ),
      ...grid(
        "D3",
        [
          ["Aid", "Amount"],
          ["Federal grant", 2600],
          ["State grant", 1200],
          ["Work-study", 1000],
          ["Total aid", null],
        ],
        { header: true, colFmt: { E: MONEY } },
      ),
      A11: { v: "Gap to cover", fmt: { bold: true } },
      A12: { v: "Per month (4 months)", fmt: { bold: true } },
      B11: { fmt: MONEY },
      B12: { fmt: MONEY },
    },
    { A: 220, B: 110, C: 30, D: 140, E: 110 },
  ),
  tasks: [
    {
      instruction: "In B4, enter a formula for tuition: 12 credits times $310.",
      hint: "Click B4, type =12*310 and press Enter: $3,720.",
      steps: [{ action: { kind: "type", target: "B4", value: ["=12*310", "=310*12", "3720"], match: "formula" } }],
    },
    {
      instruction: "Total the costs in B8 and the aid in E7.",
      hint: "Click B8, type =SUM(B4:B7) › Enter. Click E7, type =SUM(E4:E6) › Enter. (AutoSum works too.)",
      anyOrder: true,
      steps: [
        { action: { kind: "type", target: "B8", value: ["=SUM(B4:B7)", "=B4+B5+B6+B7"], match: "formula" } },
        { action: { kind: "type", target: "E7", value: ["=SUM(E4:E6)", "=E4+E5+E6"], match: "formula" } },
      ],
    },
    {
      instruction: "In B11, subtract total aid from total costs.",
      hint: "Click B11, type =B8-E7 and press Enter: $5,293 - $4,800 = $493.",
      steps: [{ action: { kind: "type", target: "B11", value: "=B8-E7", match: "formula" } }],
    },
    {
      instruction: "In B12, divide the gap by the 4 months of the semester.",
      hint: "Click B12, type =B11/4 and press Enter: about $123 a month.",
      steps: [{ action: { kind: "type", target: "B12", value: "=B11/4", match: "formula" } }],
    },
  ],
};

const weeklyHours: SimDefinition = {
  id: "college-m2-weekly-hours-1",
  app: "excel",
  title: "Will your week actually fit?",
  scenario:
    "A common college rule of thumb is about 2 hours of study outside class for every credit. You are planning 12 credits and a 20-hour-a-week job. Build the week in Excel before you register, so the schedule fits before it starts.",
  fileName: "My Week.xlsx",
  minutes: 5,
  initial: book(
    "Week",
    {
      A1: { v: "Weekly plan", fmt: TITLE },
      ...grid(
        "A3",
        [
          ["Course", "Credits", "Class hours", "Study hours"],
          ["English 101", 3, 3, null],
          ["Math 110", 4, 4, null],
          ["Intro to Psychology", 3, 3, null],
          ["Computer Applications", 2, 2, null],
          ["Totals", null, null, null],
        ],
        { header: true },
      ),
      A10: { v: "Job hours", fmt: { bold: true } },
      B10: { v: 20 },
      A11: { v: "Total committed hours", fmt: { bold: true } },
    },
    { A: 200, B: 80, C: 100, D: 100 },
  ),
  tasks: [
    {
      instruction: "In D4, enter a formula for study hours: 2 hours per credit.",
      hint: "Click D4, type =B4*2 and press Enter.",
      steps: [{ action: { kind: "type", target: "D4", value: ["=B4*2", "=2*B4"], match: "formula" } }],
    },
    {
      instruction: "Copy the study-hours formula down through D7.",
      hint: "Select D4 and drag the fill handle to D7 (or select D4:D7 and press Ctrl+D).",
      steps: [fill("D4:D7", "D4")],
    },
    {
      instruction: "Total the class hours in C8 and the study hours in D8.",
      hint: "Click C8, type =SUM(C4:C7) › Enter. Click D8, type =SUM(D4:D7) › Enter.",
      anyOrder: true,
      steps: [
        { action: { kind: "type", target: "C8", value: ["=SUM(C4:C7)", "=C4+C5+C6+C7"], match: "formula" } },
        { action: { kind: "type", target: "D8", value: ["=SUM(D4:D7)", "=D4+D5+D6+D7"], match: "formula" } },
      ],
    },
    {
      instruction: "In B11, add class hours, study hours and job hours.",
      hint: "Click B11, type =C8+D8+B10 and press Enter: 12 + 24 + 20 = 56 hours a week, before commuting, sleep or family time.",
      steps: [{ action: { kind: "type", target: "B11", value: ["=C8+D8+B10", "=SUM(C8,D8,B10)", "=SUM(C8:D8)+B10", "=B10+C8+D8"], match: "formula" } }],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* High School Equivalency                                             */
/* ------------------------------------------------------------------ */

const hseData: SimDefinition = {
  id: "hse-m2-data-1",
  app: "excel",
  title: "Mean, median, range and percent change",
  scenario:
    "HSE math and science questions ask you to describe a set of numbers. Here are a part-time worker's weekly earnings for seven weeks. Let Excel do the arithmetic, and check that each answer makes sense.",
  fileName: "Weekly Earnings.xlsx",
  minutes: 5,
  initial: book(
    "Earnings",
    {
      A1: { v: "Weekly earnings", fmt: TITLE },
      ...grid("A3", [["Week", "Earnings"], ["1", 240], ["2", 310], ["3", 275], ["4", 310], ["5", 190], ["6", 360], ["7", 300]], { header: true, colFmt: { B: MONEY } }),
      ...grid("D3", [["Measure", "Value"], ["Mean", null], ["Median", null], ["Range", null], ["Percent change, week 1 to week 7", null]], { header: true }),
      E4: { fmt: MONEY },
      E5: { fmt: MONEY },
      E6: { fmt: MONEY },
      E7: { fmt: PCT },
    },
    { A: 70, B: 100, C: 30, D: 250, E: 100 },
  ),
  tasks: [
    {
      instruction: "In E4, find the mean (average) of the earnings in B4:B10.",
      hint: "Click E4, type =AVERAGE(B4:B10) and press Enter: $283.57.",
      steps: [{ action: { kind: "type", target: "E4", value: ["=AVERAGE(B4:B10)", "=SUM(B4:B10)/7", "=SUM(B4:B10)/COUNT(B4:B10)"], match: "formula" } }],
    },
    {
      instruction: "In E5, find the median.",
      hint: "Click E5, type =MEDIAN(B4:B10) and press Enter. Sorted, the middle (4th) value is $300.",
      steps: [{ action: { kind: "type", target: "E5", value: "=MEDIAN(B4:B10)", match: "formula" } }],
    },
    {
      instruction: "In E6, find the range: the highest value minus the lowest.",
      hint: "Click E6, type =MAX(B4:B10)-MIN(B4:B10) and press Enter: 360 - 190 = $170.",
      steps: [{ action: { kind: "type", target: "E6", value: "=MAX(B4:B10)-MIN(B4:B10)", match: "formula" } }],
    },
    {
      instruction: "In E7, find the percent change from week 1 to week 7: (new - old) ÷ old.",
      hint: "Click E7, type =(B10-B4)/B4 and press Enter: (300 - 240) ÷ 240 = 25%.",
      steps: [{ action: { kind: "type", target: "E7", value: ["=(B10-B4)/B4", "=B10/B4-1"], match: "formula" } }],
    },
  ],
};

const hseScience: SimDefinition = {
  id: "hse-m3-experiment-1",
  app: "excel",
  title: "Average the trials before you compare the groups",
  scenario:
    "A student tested whether a plant fertilizer changes growth. Three plants got fertilizer and three got only water, and she measured growth in centimeters after two weeks. One trial can be a fluke, so scientists compare averages, not single plants.",
  fileName: "Plant Growth.xlsx",
  minutes: 4,
  initial: book(
    "Experiment",
    {
      A1: { v: "Plant growth after 14 days (cm)", fmt: TITLE },
      ...grid(
        "A3",
        [
          ["Group", "Trial 1", "Trial 2", "Trial 3", "Average"],
          ["Fertilizer", 6.2, 5.8, 6.5, null],
          ["Water only (control)", 4.1, 4.6, 4.3, null],
        ],
        { header: true, colFmt: { E: { numFmt: "Number", decimals: 2 } } },
      ),
      A7: { v: "Difference in averages (cm)", fmt: { bold: true } },
      B7: { fmt: { numFmt: "Number", decimals: 2 } },
      A8: { v: "Which group is the control?", fmt: { bold: true } },
    },
    { A: 230, B: 80, C: 80, D: 80, E: 90 },
  ),
  tasks: [
    {
      instruction: "In E4, average the three fertilizer trials, then copy the formula to E5.",
      hint: "Click E4, type =AVERAGE(B4:D4) › Enter, then drag the fill handle to E5.",
      steps: [{ action: { kind: "type", target: "E4", value: ["=AVERAGE(B4:D4)", "=SUM(B4:D4)/3"], match: "formula" } }, fill("E4:E5", "E4")],
    },
    {
      instruction: "In B7, subtract the control average from the fertilizer average.",
      hint: "Click B7, type =E4-E5 and press Enter: about 1.83 cm more growth with fertilizer.",
      steps: [{ action: { kind: "type", target: "B7", value: "=E4-E5", match: "formula" } }],
    },
    {
      instruction: "Answer in B8: type the name of the control group.",
      hint: "The control is the group that did not get the thing being tested. Click B8, type Water only and press Enter.",
      steps: [{ action: { kind: "type", target: "B8", value: "water", match: "includes" } }],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Tourism and Hospitality                                             */
/* ------------------------------------------------------------------ */

const reservations: SimDefinition = {
  id: "tour-m1-reservations-1",
  app: "excel",
  title: "Price tonight's arrivals",
  scenario:
    "You work the front desk at the Harbor Point Hotel (a training property). Before the evening rush, the manager wants every arriving reservation priced: number of nights, room revenue, and room tax (15% in this training exercise).",
  fileName: "Arrivals 10-20.xlsx",
  minutes: 6,
  initial: book(
    "Arrivals",
    {
      A1: { v: "Harbor Point Hotel · Arrivals 10/20/2026 (training data)", fmt: TITLE },
      ...grid(
        "A3",
        [
          ["Guest", "Arrival", "Departure", "Nights", "Nightly rate", "Room revenue", "Room tax (15%)"],
          ["Alvarez, M.", serial(10, 20), serial(10, 23), null, 189, null, null],
          ["Chen, L.", serial(10, 20), serial(10, 21), null, 219, null, null],
          ["Okafor, D.", serial(10, 20), serial(10, 25), null, 169, null, null],
          ["Rossi, A.", serial(10, 20), serial(10, 22), null, 249, null, null],
        ],
        { header: true, colFmt: { B: DATE, C: DATE, E: MONEY, F: MONEY, G: MONEY } },
      ),
    },
    { A: 120, B: 90, C: 90, D: 70, E: 100, F: 120, G: 120 },
  ),
  tasks: [
    {
      instruction: "In D4, calculate the number of nights: departure date minus arrival date. Copy it down through D7.",
      hint: "Click D4, type =C4-B4 › Enter (Excel stores dates as numbers, so subtraction gives days). Then fill D4 down to D7.",
      steps: [{ action: { kind: "type", target: "D4", value: "=C4-B4", match: "formula" } }, fill("D4:D7", "D4")],
    },
    {
      instruction: "In F4, calculate room revenue: nights times the nightly rate. Copy it down through F7.",
      hint: "Click F4, type =D4*E4 › Enter, then fill F4 down to F7. Alvarez: 3 nights × $189 = $567.",
      steps: [{ action: { kind: "type", target: "F4", value: ["=D4*E4", "=E4*D4"], match: "formula" } }, fill("F4:F7", "F4")],
    },
    {
      instruction: "In G4, calculate room tax at 15% of room revenue. Copy it down through G7.",
      hint: "Click G4, type =F4*0.15 (or =F4*15%) › Enter, then fill G4 down to G7.",
      steps: [{ action: { kind: "type", target: "G4", value: ["=F4*0.15", "=F4*15%", "=0.15*F4"], match: "formula" } }, fill("G4:G7", "G4")],
    },
  ],
};

const roomBlock: SimDefinition = {
  id: "tour-m3-room-block-1",
  app: "excel",
  title: "Track a wedding room block against its contract",
  scenario:
    "The Harbor Point Hotel holds a block of rooms for the Grant–Lopez wedding. The contract says the group must pick up (book) at least 80% of the block, or it pays for part of the shortfall. Cutoff is in two weeks. Find out where the pickup stands.",
  fileName: "Grant-Lopez Room Block.xlsx",
  minutes: 5,
  initial: book(
    "Block",
    {
      A1: { v: "Grant–Lopez wedding · room block (training data)", fmt: TITLE },
      ...grid(
        "A3",
        [
          ["Night", "Rooms blocked", "Rooms picked up", "Pickup %"],
          ["Fri 11/13", 20, 14, null],
          ["Sat 11/14", 30, 27, null],
          ["Sun 11/15", 10, 4, null],
          ["Total", null, null, null],
        ],
        { header: true, colFmt: { D: PCT } },
      ),
      A9: { v: "Contract minimum (80% of total block)", fmt: { bold: true } },
    },
    { A: 230, B: 120, C: 130, D: 90 },
  ),
  tasks: [
    {
      instruction: "Total the rooms blocked in B7 and the rooms picked up in C7.",
      hint: "Click B7, type =SUM(B4:B6) › Enter. Click C7, type =SUM(C4:C6) › Enter.",
      anyOrder: true,
      steps: [
        { action: { kind: "type", target: "B7", value: ["=SUM(B4:B6)", "=B4+B5+B6"], match: "formula" } },
        { action: { kind: "type", target: "C7", value: ["=SUM(C4:C6)", "=C4+C5+C6"], match: "formula" } },
      ],
    },
    {
      instruction: "In D4, calculate the pickup percentage (picked up ÷ blocked) and copy it down through D7.",
      hint: "Click D4, type =C4/B4 › Enter, then fill D4 down to D7. The total row shows 75%.",
      steps: [{ action: { kind: "type", target: "D4", value: "=C4/B4", match: "formula" } }, fill("D4:D7", "D4")],
    },
    {
      instruction: "In B9, calculate the contract minimum: 80% of the total rooms blocked.",
      hint: "Click B9, type =B7*0.8 (or =B7*80%) and press Enter: 48 rooms. The group has 45, so it is 3 rooms short before cutoff.",
      steps: [{ action: { kind: "type", target: "B9", value: ["=B7*0.8", "=B7*80%", "=0.8*B7"], match: "formula" } }],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* OSHA 30                                                             */
/* ------------------------------------------------------------------ */

const incidentRates: SimDefinition = {
  id: "osha-m4-incident-rates-1",
  app: "excel",
  title: "Turn the injury log into rates you can compare",
  scenario:
    "You help the safety manager at Brightline Builders (a training company) prepare the year-end numbers from the OSHA 300 log. Raw counts mean little on their own, because a bigger crew works more hours. OSHA rates scale every count to 200,000 hours: 100 full-time workers for a year.",
  fileName: "Year-End Safety Rates.xlsx",
  minutes: 5,
  initial: book(
    "Rates",
    {
      A1: { v: "Brightline Builders · year-end safety rates (training data)", fmt: TITLE },
      ...grid(
        "A3",
        [
          ["Item", "Value"],
          ["Total hours worked", 210000],
          ["Recordable cases", 6],
          ["Days away, restricted or transferred (DART) cases", 4],
          ["Total recordable incident rate (TRIR)", null],
          ["DART rate", null],
          ["Comparison rate for this industry (training figure)", 2.4],
          ["Is our TRIR higher or lower?", null],
        ],
        { header: true, colFmt: { B: { numFmt: "Number", decimals: 2 } } },
      ),
    },
    { A: 360, B: 120 },
  ),
  tasks: [
    {
      instruction: "In B7, calculate the TRIR: recordable cases × 200,000 ÷ hours worked.",
      hint: "Click B7, type =B5*200000/B4 and press Enter: 6 × 200,000 ÷ 210,000 = 5.71.",
      steps: [{ action: { kind: "type", target: "B7", value: ["=B5*200000/B4", "=(B5*200000)/B4", "=200000*B5/B4", "=B5/B4*200000"], match: "formula" } }],
    },
    {
      instruction: "In B8, calculate the DART rate the same way, using the DART cases.",
      hint: "Click B8, type =B6*200000/B4 and press Enter: 3.81.",
      steps: [{ action: { kind: "type", target: "B8", value: ["=B6*200000/B4", "=(B6*200000)/B4", "=200000*B6/B4", "=B6/B4*200000"], match: "formula" } }],
    },
    {
      instruction: "Compare the TRIR with the industry figure in B9. Type Higher or Lower in B10.",
      hint: "5.71 is more than twice 2.4. Click B10, type Higher and press Enter. That is a reason to look at what the six cases have in common.",
      steps: [{ action: { kind: "type", target: "B10", value: "higher", match: "includes" } }],
    },
  ],
};

const ladders: SimDefinition = {
  id: "osha-m3-ladders-1",
  app: "excel",
  title: "Set every ladder at 4 to 1",
  scenario:
    "Brightline Builders is setting extension ladders against five roof edges. For a safe angle, the base goes 1 foot out from the wall for every 4 feet of height to where the ladder rests. To step off at the top, the side rails must extend at least 3 feet above the landing. Work out each setup before anyone climbs.",
  fileName: "Ladder Setups.xlsx",
  minutes: 5,
  initial: book(
    "Ladders",
    {
      A1: { v: "Extension ladder setups (training data)", fmt: TITLE },
      ...grid(
        "A3",
        [
          ["Location", "Height to landing (ft)", "Base distance (ft)", "Ladder length needed (ft)", "Ladder on hand (ft)", "OK to use?"],
          ["Garage roof", 12, null, null, 24, null],
          ["Porch roof", 10, null, null, 16, null],
          ["Second-floor deck", 16, null, null, 20, null],
          ["Shed roof", 8, null, null, 16, null],
          ["Main roof edge", 20, null, null, 20, null],
        ],
        { header: true, colFmt: { C: ONE } },
      ),
      A10: { v: "Length needed is a working estimate: the landing height plus 3 feet above it. Check the ladder's label for its real working length." },
    },
    { A: 170, B: 150, C: 130, D: 170, E: 140, F: 100 },
  ),
  tasks: [
    {
      instruction: "In C4, calculate the base distance: the height divided by 4. Copy it down through C8.",
      hint: "Click C4, type =B4/4 › Enter (12 ft high → 3 ft out), then fill C4 down to C8.",
      steps: [{ action: { kind: "type", target: "C4", value: ["=B4/4", "=B4*0.25"], match: "formula" } }, fill("C4:C8", "C4")],
    },
    {
      instruction: "In D4, calculate the ladder length needed: the height plus 3 feet above the landing. Copy it down through D8.",
      hint: "Click D4, type =B4+3 › Enter, then fill D4 down to D8.",
      steps: [{ action: { kind: "type", target: "D4", value: ["=B4+3", "=3+B4"], match: "formula" } }, fill("D4:D8", "D4")],
    },
    {
      instruction: "The 20-foot ladder for the main roof edge cannot extend 3 feet above a 20-foot landing. Type No in F8.",
      hint: "Click F8, type No and press Enter. A longer ladder, or another way up, is needed there.",
      steps: [{ action: { kind: "type", target: "F8", value: "no", match: "includes" } }],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Security Guard, EMT, ESOL (Word)                                    */
/* ------------------------------------------------------------------ */

const incidentReport: WordDoc = {
  paragraphs: [
    { id: "p1", style: "Title", text: "Incident Report" },
    { id: "p2", style: "Subtitle", text: "Lakeside Medical Associates · Security Desk (training form)" },
    { id: "p3", style: "Heading 2", text: "Date and time of incident" },
    { id: "p4", text: "", placeholder: "Type the date and the 24-hour time" },
    { id: "p5", style: "Heading 2", text: "Location" },
    { id: "p6", text: "", placeholder: "Where it happened, exactly" },
    { id: "p7", style: "Heading 2", text: "What you observed" },
    { id: "p8", text: "", placeholder: "Facts only: what you saw and heard, in order" },
    { id: "p9", style: "Heading 2", text: "Actions taken" },
    { id: "p10", text: "", placeholder: "What you did, and who you notified" },
    { id: "p11", style: "Heading 2", text: "Reporting officer" },
    { id: "p12", text: "BEOC Student, Security Officer, Badge 0417" },
  ],
};

const securityReport: SimDefinition = {
  id: "guard-m1-incident-report-1",
  app: "word",
  title: "Write the report someone else will rely on",
  scenario:
    "You are the night security officer at Lakeside Medical Associates. On your 10:41 PM round on 10/20/2026, you found the loading dock door at the back of the building propped open with a wooden wedge. No one was in the area. You removed the wedge, closed and tested the door, checked the hallway, and called your supervisor, M. Rivera. Write it up: facts only, no guesses about who did it or why.",
  fileName: "Incident Report 10-20.docx",
  minutes: 6,
  initial: incidentReport,
  tasks: [
    {
      instruction: "Type the date and time of the incident under its heading. Use 24-hour time.",
      hint: "Click the empty line under Date and time of incident, type 10/20/2026, 22:41 and press Enter. 10:41 PM is 22:41.",
      steps: [{ action: { kind: "type", target: "p4", value: ["10/20/2026", "22:41"], match: "all" } }],
    },
    {
      instruction: "Type the exact location.",
      hint: "Click the line under Location, type: Loading dock door, rear of the building. Press Enter.",
      steps: [{ action: { kind: "type", target: "p6", value: "loading dock", match: "includes" } }],
    },
    {
      instruction: "Describe what you observed. Include the time, the door, the wedge, and that no one was there.",
      hint: "Example: At 22:41 on a routine round I found the loading dock door propped open with a wooden wedge. No one was in the area. Write what you saw, not what you think happened.",
      steps: [{ action: { kind: "type", target: "p8", value: ["22:41", "propped open", "wedge", "no one"], match: "all" } }],
    },
    {
      instruction: "List the actions you took and who you notified.",
      hint: "Example: I removed the wedge, closed and tested the door, checked the hallway, and notified Supervisor M. Rivera by radio.",
      steps: [{ action: { kind: "type", target: "p10", value: ["removed the wedge", "rivera"], match: "all" } }],
    },
  ],
};

const pcr: WordDoc = {
  paragraphs: [
    { id: "p1", style: "Title", text: "Patient Care Report: Narrative" },
    { id: "p2", style: "Subtitle", text: "Training form · Unit 7" },
    { id: "p3", style: "Heading 2", text: "Chief complaint" },
    { id: "p4", text: "", placeholder: "In the patient's words" },
    { id: "p5", style: "Heading 2", text: "Vital signs (time, BP, pulse, respirations, SpO2)" },
    { id: "p6", text: "", placeholder: "Each set with its time" },
    { id: "p7", style: "Heading 2", text: "Treatment" },
    { id: "p8", text: "", placeholder: "What you did and the patient's response" },
    { id: "p9", style: "Heading 2", text: "Handoff to the receiving nurse" },
    { id: "p10", text: "", placeholder: "Who, what happened, what you found, what you did" },
  ],
};

const emtReport: SimDefinition = {
  id: "emt-m4-pcr-1",
  app: "word",
  title: "Document the call and hand the patient off",
  scenario:
    "Your unit transported a 58-year-old man who said, \"It feels like an elephant is sitting on my chest.\" Pain started 30 minutes before you arrived. At 14:05 his BP was 158/94, pulse 102, respirations 22, SpO2 93%. You gave oxygen by nasal cannula at 2 L/min and helped him take his own prescribed nitroglycerin, one tablet. At 14:15 his BP was 142/88, pulse 96, respirations 20, SpO2 97%, and his pain went from 8 to 5 out of 10. You arrive at Lakeside Regional's emergency department.",
  fileName: "PCR Narrative.docx",
  minutes: 7,
  initial: pcr,
  tasks: [
    {
      instruction: "Write the chief complaint in the patient's own words.",
      hint: "Click the line under Chief complaint and type: \"It feels like an elephant is sitting on my chest.\" Quotes show they are his words.",
      steps: [{ action: { kind: "type", target: "p4", value: "elephant", match: "includes" } }],
    },
    {
      instruction: "Record both sets of vital signs, each with its time.",
      hint: "Example: 14:05 BP 158/94, P 102, R 22, SpO2 93%. 14:15 BP 142/88, P 96, R 20, SpO2 97%.",
      steps: [{ action: { kind: "type", target: "p6", value: ["14:05", "158/94", "14:15", "142/88"], match: "all" } }],
    },
    {
      instruction: "Document the treatment and how he responded.",
      hint: "Example: Oxygen by nasal cannula at 2 L/min. Assisted with patient's own nitroglycerin, 1 tablet. Pain decreased from 8/10 to 5/10.",
      steps: [{ action: { kind: "type", target: "p8", value: ["oxygen", "nitroglycerin", "5"], match: "all" } }],
    },
    {
      instruction: "Write the verbal handoff you will give the nurse: age and sex, complaint, key findings, treatment and response.",
      hint: "Example: 58-year-old male, crushing chest pain for about 45 minutes. Initial BP 158/94, SpO2 93%. Given O2 at 2 L and one of his own nitroglycerin; pain down from 8 to 5, BP now 142/88.",
      steps: [{ action: { kind: "type", target: "p10", value: ["58", "chest", "nitroglycerin"], match: "all" } }],
    },
  ],
};

const jobApp: WordDoc = {
  paragraphs: [
    { id: "p1", style: "Title", text: "Application for Employment" },
    { id: "p2", style: "Subtitle", text: "Brightway Home Care (training form)" },
    { id: "p3", style: "Heading 2", text: "Full name (Last, First)" },
    { id: "p4", text: "", placeholder: "Last name, first name" },
    { id: "p5", style: "Heading 2", text: "Phone number" },
    { id: "p6", text: "", placeholder: "(000) 000-0000" },
    { id: "p7", style: "Heading 2", text: "Position you are applying for" },
    { id: "p8", text: "", placeholder: "Job title from the posting" },
    { id: "p9", style: "Heading 2", text: "Days and times available" },
    { id: "p10", text: "", placeholder: "Example: Monday to Friday, 8 AM to 4 PM" },
  ],
};

const esolForm: SimDefinition = {
  id: "esol-m2-application-1",
  app: "word",
  title: "Fill out a job application correctly",
  scenario:
    "You are Rosa Mendez. Your phone number is (718) 555-0163. You saw a job posting for a Home Health Aide at Brightway Home Care. You can work Monday to Friday, 7 AM to 3 PM. Fill out the form the way an employer expects: last name first where the form asks for it, and the job title exactly as the posting says.",
  fileName: "Job Application.docx",
  minutes: 5,
  initial: jobApp,
  tasks: [
    {
      instruction: "Type your full name the way the form asks: last name, then first name.",
      hint: "Click the line under Full name (Last, First) and type: Mendez, Rosa.",
      steps: [{ action: { kind: "type", target: "p4", value: ["Mendez, Rosa", "Mendez Rosa"] } }],
    },
    {
      instruction: "Type your phone number.",
      hint: "Click the line under Phone number and type: (718) 555-0163.",
      steps: [{ action: { kind: "type", target: "p6", value: "555-0163", match: "includes" } }],
    },
    {
      instruction: "Type the position you are applying for, exactly as the posting says.",
      hint: "Click the line under Position and type: Home Health Aide.",
      steps: [{ action: { kind: "type", target: "p8", value: "home health aide", match: "includes" } }],
    },
    {
      instruction: "Type the days and times you can work.",
      hint: "Click the line under Days and times available and type: Monday to Friday, 7 AM to 3 PM.",
      steps: [{ action: { kind: "type", target: "p10", value: ["monday", "friday", "7"], match: "all" } }],
    },
  ],
};

const punctuationDoc: WordDoc = {
  paragraphs: [
    { id: "p1", style: "Title", text: "Message Check" },
    { id: "p2", text: "Each message below has errors in capital letters and punctuation. Retype each one correctly on its own line." },
    { id: "p3", style: "Heading 2", text: "Message 1" },
    { id: "p4", text: "my appointment is on tuesday at lakeside clinic" },
    { id: "p5", style: "Heading 2", text: "Message 2" },
    { id: "p6", text: "can you call me back today" },
    { id: "p7", style: "Heading 2", text: "Message 3" },
    { id: "p8", text: "please bring your id your insurance card and a list of your medicines" },
  ],
};

const esolPunctuation: SimDefinition = {
  id: "esol-m3-punctuation-1",
  app: "word",
  title: "Fix the capitals and punctuation in three messages",
  scenario:
    "You are checking short messages before they go to patients at Lakeside Clinic. Each one has no capital letters and is missing punctuation. Fix each message: capitalize the first word and proper names (days, places), and end each sentence with the right mark.",
  fileName: "Message Check.docx",
  minutes: 5,
  initial: punctuationDoc,
  tasks: [
    {
      instruction: "Fix Message 1.",
      hint: "Click Message 1 and retype it: My appointment is on Tuesday at Lakeside Clinic. (Capitalize My, the day and the name of the clinic; end with a period.)",
      steps: [{ action: { kind: "type", target: "p4", value: ["My appointment is on Tuesday at Lakeside Clinic.", "My appointment is on Tuesday at the Lakeside Clinic."] } }],
    },
    {
      instruction: "Fix Message 2. It is a question.",
      hint: "Click Message 2 and retype it: Can you call me back today?",
      steps: [{ action: { kind: "type", target: "p6", value: "Can you call me back today?" } }],
    },
    {
      instruction: "Fix Message 3. It lists three things, so it needs commas.",
      hint: "Click Message 3 and retype it: Please bring your ID, your insurance card, and a list of your medicines. (ID is an abbreviation, so both letters are capitals.)",
      steps: [
        {
          action: {
            kind: "type",
            target: "p8",
            value: ["Please bring your ID, your insurance card, and a list of your medicines.", "Please bring your ID, your insurance card and a list of your medicines."],
          },
        },
      ],
    },
  ],
};

export const pharmacySims: Record<string, SimDefinition[]> = {
  "module-2::pharmacy-calculations": [daysSupply],
  "module-3::insurance-inventory-and-law": [inventory],
  "module-4::ratios-proportions-and-doses": [doseVolumes],
  "module-4::conversions-and-labels": [weightDoses],
};
export const collegePrepSims: Record<string, SimDefinition[]> = {
  "module-2::time-and-workload": [weeklyHours],
  "module-3::paying-for-college": [semesterBudget],
};
export const hseSims: Record<string, SimDefinition[]> = {
  "module-2::math-reasoning": [hseData],
  "module-3::science-practice": [hseScience],
};
export const tourismSims: Record<string, SimDefinition[]> = {
  "module-1::front-desk-and-reservations": [reservations],
  "module-3::group-sales-and-events": [roomBlock],
};
export const oshaSims: Record<string, SimDefinition[]> = {
  "module-3::stairways-and-ladders": [ladders],
  "module-4::managing-safety-and-health": [incidentRates],
};
export const securitySims: Record<string, SimDefinition[]> = {
  "module-1::observation-reporting-and-conduct": [securityReport],
};
export const emtSims: Record<string, SimDefinition[]> = {
  "module-4::lifting-documentation-and-handoff": [emtReport],
};
export const esolSims: Record<string, SimDefinition[]> = {
  "module-2::reading-forms-and-documents": [esolForm],
  "module-3::punctuation": [esolPunctuation],
};
