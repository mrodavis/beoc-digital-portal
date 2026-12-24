import { Lesson } from "@/types/lesson";

/**
 * Tourism and Hospitality Modules 2 to 4: rooms and food and beverage;
 * sales, events and distribution; safety, security and careers.
 * Every property, guest, group and figure is invented. Procedures vary
 * by property, so the lessons teach the common pattern and say so.
 * No class dates or due dates.
 */

export const m2: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "housekeeping-and-room-status",
    title: "Housekeeping and Room Status",
    description:
      "Read room status codes, keep housekeeping and the front desk in step, and know what a room must pass before it is sold.",
    duration: "29 min",
    videoUrl: "https://www.youtube.com/embed/TR4TwMUwKvI",
    objectives: [
      "Read common room status codes",
      "Explain why room status must match between housekeeping and the front desk",
      "Describe what an inspected room looks like",
      "Tell out of order from out of service",
    ],
    sections: [
      {
        heading: "The room is the product",
        blocks: [
          {
            type: "scenario",
            role: "You are a front desk agent at the Harborview Inn, a fictional 120-room hotel.",
            text: "It is 3:10 PM. Twelve guests are waiting to check in, and your screen shows only four clean rooms. Housekeeping says six more are done, but nobody updated the system. One guest was sent to a room that still had the last guest's luggage in it.",
            task: "Understand the room status system so the front desk never sells a room that is not ready.",
          },
          {
            type: "table",
            caption: "Common room status codes (names vary by property and system)",
            columns: ["Code", "Meaning", "Can it be sold?"],
            rows: [
              ["VC: Vacant clean", "Empty and cleaned", "Yes, once inspected if your property requires it"],
              ["VD: Vacant dirty", "Guest checked out; not yet cleaned", "No"],
              ["OC: Occupied clean", "A guest is staying; room has been serviced today", "Already sold"],
              ["OD: Occupied dirty", "A guest is staying; not yet serviced today", "Already sold"],
              ["OOO: Out of order", "Cannot be used, for example a broken heater or a leak; taken out of inventory", "No"],
              ["OOS: Out of service", "Usable but held back for a short task, such as a deep clean or a lamp to replace", "Usually not, until released"],
              ["DND: Do not disturb", "The guest asked not to be disturbed", "Already sold; follow your property's welfare check policy"],
            ],
          },
          {
            type: "paragraph",
            text: "Housekeeping updates status as rooms are finished, usually from a phone, tablet or the room phone. The front desk sells from that status. If the two do not match, guests wait for rooms that are ready, or get sent to rooms that are not. A discrepancy report compares the two lists so mistakes are caught early.",
          },
        ],
      },
      {
        heading: "What clean means",
        blocks: [
          {
            type: "list",
            items: [
              "Bed made with fresh linen, no hair or stains",
              "Bathroom cleaned and dry, fresh towels, amenities restocked",
              "Trash emptied, floors vacuumed, surfaces dusted",
              "Everything works: lights, TV, heat and air, phone, safe",
              "Nothing left behind by the last guest. Lost and found items are logged, not kept",
            ],
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Which status?",
            prompt: "Match each room to the status it should show.",
            items: [
              { id: "r1", text: "Guest checked out at 10 AM; attendant has not started", match: "Vacant dirty" },
              { id: "r2", text: "The toilet is leaking and maintenance needs a part tomorrow", match: "Out of order" },
              { id: "r3", text: "Room finished and inspected by the supervisor", match: "Vacant clean" },
              { id: "r4", text: "A guest staying three nights; room not yet serviced today", match: "Occupied dirty" },
            ],
            explanation: "A leak that keeps the room unusable until a part arrives makes it out of order, so it comes out of the rooms available to sell.",
          },
          {
            type: "knowledge-check",
            question: "In the scenario, what caused the guest to be sent to a room with luggage in it?",
            options: [
              "The guest arrived too early",
              "Room status in the system did not match the real condition of the room",
              "Housekeeping cleaned too fast",
              "The hotel was overbooked",
            ],
            correctIndex: 1,
            explanation: "The front desk sells from the system. If status is wrong, mistakes like this follow.",
            optionRationales: ["Arrival time did not cause it.", "Correct.", "Speed was not the problem.", "Overbooking is a different problem."],
          },
          {
            type: "knowledge-check",
            question: "What is the difference between out of order and out of service?",
            options: [
              "There is no difference",
              "Out of order means the room cannot be used; out of service means it is held back briefly for a small task",
              "Out of service means the room is occupied",
              "Out of order means the guest asked not to be disturbed",
            ],
            correctIndex: 1,
            explanation: "Out of order comes out of inventory. Out of service is a short hold.",
            optionRationales: ["They are different.", "Correct.", "That would be occupied.", "That is do not disturb."],
          },
        ],
      },
      {
        heading: "Planning the day's cleaning",
        blocks: [
          {
            type: "paragraph",
            text: "Each morning, the housekeeping manager plans how many room attendants are needed. The plan starts from the number of rooms to clean and the property's standard for how many rooms one attendant cleans in a shift."
          },
          {
            type: "worked-example",
            title: "Staffing for a busy day",
            task: "The fictional Harborview Inn has 120 rooms. Today there are 38 departures and 57 stayovers. The property's standard is 15 rooms per attendant per shift.",
            steps: [
              {
                move: "Add the rooms to clean: 38 departures + 57 stayovers = 95 rooms.",
                why: "Both need cleaning, though departures take longer."
              },
              {
                move: "Divide by the standard: 95 ÷ 15 = 6.33.",
                why: "A partial attendant is still a person you need."
              },
              {
                move: "Round up to 7 attendants.",
                why: "Rounding down would leave rooms unready at check-in time."
              },
              {
                move: "Assign departures first, grouped by floor, and tell the front desk which rooms will be ready first.",
                why: "Grouping saves walking time, and the desk can match early arrivals to ready rooms."
              }
            ],
            result: "Seven attendants scheduled, and the front desk knows which rooms come first.",
            takeaway: "Rooms to clean ÷ the standard, then round up."
          },
          {
            type: "table",
            caption: "A room attendant's cleaning order",
            columns: [
              "Step",
              "Why"
            ],
            rows: [
              [
                "Knock, announce, and check the room status",
                "Respect guest privacy and avoid walking in on a guest"
              ],
              [
                "Strip the bed and remove trash and used linens",
                "Clears the way for clean work"
              ],
              [
                "Clean from top to bottom, and dry to wet areas last",
                "Dust falls down, and the bathroom is cleaned last so you do not spread germs"
              ],
              [
                "Make the bed and restock supplies",
                "The guest's first impression"
              ],
              [
                "Do a final check and update the room status",
                "The front desk can sell the room as soon as you report it ready"
              ]
            ]
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write a short note (5 to 6 sentences) from the front desk manager to housekeeping that fixes the 3:10 PM problem in the scenario: when status should be updated, who checks it, and how discrepancies are reported. Keep it polite and specific.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "food-and-beverage-service",
    title: "Food and Beverage Service",
    description:
      "Serve guests in the right order, handle allergies with care, upsell without pushing, and read food cost and check average.",
    duration: "31 min",
    videoUrl: "https://www.youtube.com/embed/zW50c0kK5Rw",
    objectives: [
      "Describe the steps of table service",
      "Take an allergy seriously from order to table",
      "Suggest items in a way that helps the guest",
      "Calculate food cost percentage and check average",
    ],
    sections: [
      {
        heading: "From greeting to goodbye",
        blocks: [
          {
            type: "scenario",
            role: "You are a server in the hotel restaurant.",
            text: "A family of four sits down. The mother says her son has a peanut allergy. Your manager also wants servers to raise the check average this month.",
            task: "Keep the son safe, give the family a good meal, and help the restaurant without being pushy.",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Greet the table quickly, even if you are busy: \"I'll be right with you.\"",
              "Offer drinks and explain any specials.",
              "Take the order, repeat it back, and ask about allergies.",
              "Serve each course and check back within a couple of minutes.",
              "Clear plates when everyone at the table is finished.",
              "Present the check when asked or when the table is clearly done, and thank them.",
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "Treat every allergy as serious. Write it on the order, tell the kitchen directly, and confirm the dish is safe before you serve it. If you are not sure what is in a dish, say so and ask the chef. Never guess. The major food allergens in the US are milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, soybeans and sesame.",
          },
          {
            type: "paragraph",
            text: "Good suggestive selling helps the guest decide. \"Our soup today is a roasted tomato; it goes well with the grilled cheese\" is helpful. \"Do you want to add something?\" is not. Suggest one specific item that fits what they ordered, and accept no gracefully.",
          },
        ],
      },
      {
        heading: "The numbers behind the restaurant",
        blocks: [
          {
            type: "worked-example",
            title: "Food cost and check average",
            task: "Last week the restaurant sold $10,500 of food. The food used cost $3,150. It served 350 covers (guests). What is the food cost percentage and the check average?",
            steps: [
              { move: "Food cost % = cost of food ÷ food sales × 100", why: "Shows how much of each sales dollar went to ingredients." },
              { move: "$3,150 ÷ $10,500 = 0.30, so 30%", why: "Thirty cents of every dollar went to food." },
              { move: "Check average = total sales ÷ covers", why: "Shows what the average guest spends." },
              { move: "$10,500 ÷ 350 = $30.00", why: "Each guest spent about $30 on food." },
            ],
            result: "Food cost 30%, check average $30.00.",
            takeaway: "Waste, theft and large portions push food cost up. Suggestive selling that fits the guest raises the check average.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Helpful or pushy?",
            prompt: "Sort each thing a server might say.",
            buckets: [
              { id: "help", label: "Helpful suggestion" },
              { id: "push", label: "Pushy or unhelpful" },
            ],
            items: [
              { id: "f1", text: "\"The salmon pairs well with our lemon rice.\"", bucket: "help" },
              { id: "f2", text: "\"Are you sure you don't want dessert? Everyone gets dessert.\"", bucket: "push" },
              { id: "f3", text: "\"We have a kids' plate that's smaller and a bit cheaper.\"", bucket: "help" },
              { id: "f4", text: "\"You should really get the most expensive steak.\"", bucket: "push" },
            ],
            explanation: "A helpful suggestion fits what the guest wants, even when it costs less. Guests trust servers who do this and come back.",
          },
          {
            type: "knowledge-check",
            question: "A restaurant had $8,000 in food sales and $2,400 in food cost. What is the food cost percentage?",
            options: ["24%", "30%", "33%", "40%"],
            correctIndex: 1,
            explanation: "$2,400 ÷ $8,000 = 0.30, or 30%.",
            optionRationales: ["Check the division.", "Correct.", "That would be about $2,640.", "That would be $3,200."],
          },
          {
            type: "knowledge-check",
            question: "The boy's mother says he has a peanut allergy. What do you do?",
            options: [
              "Tell her the kitchen is usually careful",
              "Note it on the order, tell the kitchen directly, and confirm the dish is safe before serving",
              "Suggest he order something plain and skip telling the kitchen",
              "Guess which dishes have no peanuts",
            ],
            correctIndex: 1,
            explanation: "Allergies are a safety issue. Communicate and confirm, never assume.",
            optionRationales: ["Usually is not good enough.", "Correct.", "Plain dishes can still contain allergens.", "Never guess."],
          },
        ],
      },
      {
        heading: "Serving alcohol responsibly",
        blocks: [
          {
            type: "paragraph",
            text: "Servers who pour alcohol have legal responsibilities. In New York, it is illegal to sell alcohol to anyone under 21 or to anyone who is visibly intoxicated, and a business can be held responsible when a person it served unlawfully goes on to injure someone. Many employers require responsible-service training."
          },
          {
            type: "table",
            caption: "Signs of intoxication to watch for",
            columns: [
              "Sign",
              "Examples"
            ],
            rows: [
              [
                "Speech",
                "Slurred, very loud, or repeating themselves"
              ],
              [
                "Movement",
                "Stumbling, swaying or spilling drinks"
              ],
              [
                "Behavior",
                "Arguing, rudeness or sudden mood changes"
              ],
              [
                "Judgment",
                "Ordering doubles quickly, or encouraging others to drink fast"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Cutting off a guest",
            task: "A fictional guest at the hotel bar is slurring his words and asks for another drink.",
            steps: [
              {
                move: "Tell your manager or a coworker before you speak to him.",
                why: "Backup helps if the conversation goes badly, and the manager should know."
              },
              {
                move: "Speak privately and calmly: \"I can't serve you another drink tonight, but I'd be happy to get you water or something to eat.\"",
                why: "A calm, private message avoids embarrassing him in front of others."
              },
              {
                move: "Do not argue or debate how much he has had.",
                why: "The decision is made; arguing invites escalation."
              },
              {
                move: "Offer to call a taxi or rideshare, and note the incident per policy.",
                why: "Making sure he gets home safely is part of the responsibility."
              }
            ],
            result: "The guest is refused politely, offered a safe way home, and the incident is recorded.",
            takeaway: "Refuse the drink, not the guest."
          }
        ]
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write what you would say to the family in the scenario at three moments: when you take the order (including the allergy), one suggestion that fits their meal, and when you bring the check. Then calculate the check average if the restaurant sells $6,300 to 210 guests.",
      },
    ],
  },
];

export const m3: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "group-sales-and-events",
    title: "Group Sales, Room Blocks and Events",
    description:
      "Read a room block, a cutoff date and an attrition clause, and use a banquet event order to run an event.",
    duration: "31 min",
    videoUrl: "https://www.youtube.com/embed/f28Jwu7qcCA",
    objectives: [
      "Explain a room block, pickup and a cutoff date",
      "Calculate an attrition charge",
      "Read the main parts of a banquet event order (BEO)",
      "Explain why every department works from the same BEO",
    ],
    sections: [
      {
        heading: "Groups fill hotels",
        blocks: [
          {
            type: "scenario",
            role: "You are a sales coordinator at the fictional Lakeshore Conference Hotel.",
            text: "A nursing association booked 40 rooms a night for 2 nights for its regional meeting, plus a lunch for 120 people. The cutoff date has passed, and only 56 of the 80 room nights were booked. The planner asks whether the hotel will charge them.",
            task: "Read the contract terms and explain the numbers clearly.",
          },
          {
            type: "key-terms",
            terms: [
              { term: "Room block", definition: "Rooms the hotel holds for a group, usually at a group rate." },
              { term: "Room night", definition: "One room for one night. 40 rooms for 2 nights is 80 room nights." },
              { term: "Pickup", definition: "How many rooms in the block attendees have actually booked." },
              { term: "Cutoff date", definition: "The date after which unbooked rooms return to the hotel to sell to anyone." },
              { term: "Attrition clause", definition: "The part of the contract that says how far below the block the group can fall before it pays for the unused rooms." },
            ],
          },
          {
            type: "worked-example",
            title: "An attrition charge",
            task: "The block is 80 room nights at $149. The contract allows 20% attrition. The group used 56 room nights. What does it owe?",
            steps: [
              { move: "Allowed attrition: 80 × 20% = 16 room nights", why: "The group may fall 16 short with no charge." },
              { move: "Minimum the group must use: 80 − 16 = 64 room nights", why: "This is the floor in the contract." },
              { move: "Shortfall: 64 − 56 = 8 room nights", why: "Only the rooms below the floor are charged." },
              { move: "Charge: 8 × $149 = $1,192", why: "Many contracts charge the group rate; some use a lower figure that leaves out the profit the hotel didn't lose. Read the contract." },
            ],
            result: "$1,192, under the terms in this example.",
            takeaway: "Explain attrition with the numbers in front of the planner. Clear math keeps the relationship.",
          },
        ],
      },
      {
        heading: "Reading the pickup report",
        blocks: [
          {
            type: "paragraph",
            text: "After a group signs a contract, the hotel tracks how many rooms the group's members actually book. This is called pickup. A pickup report compares the booked rooms with the block, so the sales team can act before the cutoff date."
          },
          {
            type: "table",
            caption: "Pickup terms",
            columns: [
              "Term",
              "Means"
            ],
            rows: [
              [
                "Block",
                "The rooms held for the group, often counted in room nights"
              ],
              [
                "Pickup",
                "The rooms group members have actually reserved"
              ],
              [
                "Pickup percentage",
                "Pickup ÷ block × 100"
              ],
              [
                "Cutoff date",
                "After this date, unbooked rooms go back to general sale"
              ],
              [
                "Attrition",
                "The shortfall the group may have to pay for, under the contract"
              ]
            ]
          },
          {
            type: "worked-example",
            title: "Four weeks before the cutoff",
            task: "A group's block is 80 room nights. Four weeks before the cutoff, 50 room nights have been picked up.",
            steps: [
              {
                move: "Calculate pickup: 50 ÷ 80 = 62.5%.",
                why: "The number tells you whether to worry."
              },
              {
                move: "Compare with past groups of the same type at the same point.",
                why: "Some groups always book late; others do not."
              },
              {
                move: "Contact the group's planner, share the numbers, and offer to send a reminder to their members.",
                why: "The planner wants to avoid an attrition charge as much as the hotel wants the rooms filled."
              },
              {
                move: "Track it weekly until the cutoff.",
                why: "Steady follow-up keeps surprises small."
              }
            ],
            result: "The planner knows the pickup is behind, and both sides have a plan before the cutoff.",
            takeaway: "Watch pickup against the block, and act before the cutoff."
          }
        ]
      },
      {
        heading: "The banquet event order",
        blocks: [
          {
            type: "paragraph",
            text: "A banquet event order (BEO) is the instruction sheet for one event. Sales writes it with the client, the client signs it, and copies go to every department that touches the event. If it is not on the BEO, the kitchen and setup crew will not know about it.",
          },
          {
            type: "drag-drop",
            mode: "match",
            title: "Who uses which part of the BEO?",
            prompt: "Match each BEO detail to the department that acts on it.",
            items: [
              { id: "e1", text: "Menu, guaranteed headcount and dietary needs", match: "Kitchen" },
              { id: "e2", text: "Room setup: rounds of 8, a podium and a head table", match: "Setup or banquet crew" },
              { id: "e3", text: "Projector, microphone and screen", match: "Audiovisual" },
              { id: "e4", text: "Billing instructions and deposit", match: "Accounting" },
            ],
            explanation: "One signed document keeps every department working from the same plan.",
          },
          {
            type: "knowledge-check",
            question: "What is a cutoff date?",
            options: [
              "The last day of the event",
              "The date after which unbooked rooms in the block go back to the hotel",
              "The date the group pays the deposit",
              "The date the menu is printed",
            ],
            correctIndex: 1,
            explanation: "After the cutoff date the hotel can sell those rooms to anyone, and the group rate may no longer be available.",
            optionRationales: ["Not the event's end.", "Correct.", "Deposits have their own dates.", "Not a menu term."],
          },
          {
            type: "knowledge-check",
            question: "A block is 50 room nights with 10% attrition allowed. The group uses 42. How many room nights are charged?",
            options: ["0", "3", "8", "45"],
            correctIndex: 1,
            explanation: "Allowed: 5. Minimum: 45. Shortfall: 45 − 42 = 3 room nights.",
            optionRationales: ["They fell below the minimum of 45.", "Correct.", "That ignores the 5 allowed.", "That is the minimum, not the charge."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write a short, polite email to the nursing association planner in the scenario explaining the attrition charge, with the math shown step by step. Then list four things you would expect to see on the BEO for their lunch.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "tourism-industry-and-distribution",
    title: "The Tourism Industry and How Rooms Are Sold",
    description:
      "See how the parts of tourism connect, and how rooms reach guests through direct bookings, online travel agencies and the travel trade.",
    duration: "22 min",
    videoUrl: "https://www.youtube.com/embed/IIAI4Rh8lvY",
    objectives: [
      "Name the main sectors of tourism",
      "Compare direct bookings with online travel agency bookings",
      "Calculate what a property keeps after commission",
      "Explain why properties try to turn OTA guests into direct guests",
    ],
    sections: [
      {
        heading: "One trip, many businesses",
        blocks: [
          {
            type: "paragraph",
            text: "A single trip touches many businesses: an airline or bus, a hotel, restaurants, a museum or ballpark, a tour operator, and the people who sell the trip. Jobs in any of them count as tourism and hospitality, and skills move between them. A front desk agent's service recovery skills work at an airline counter or a stadium.",
          },
          {
            type: "table",
            caption: "Sectors of tourism",
            columns: ["Sector", "Examples", "Entry-level roles"],
            rows: [
              ["Lodging", "Hotels, motels, resorts, short-term rentals", "Front desk, housekeeping, night audit"],
              ["Food and beverage", "Restaurants, banquets, catering, bars", "Server, host, banquet staff"],
              ["Transportation", "Airlines, rail, buses, cruise lines, car rental", "Customer service agent, ticketing"],
              ["Attractions and events", "Museums, parks, stadiums, festivals", "Guest services, ticketing, ushers"],
              ["Travel trade", "Travel agencies, tour operators, online travel agencies", "Reservations agent, tour coordinator"],
            ],
          },
        ],
      },
      {
        heading: "The numbers behind a room rate",
        blocks: [
          {
            type: "paragraph",
            text: "Managers judge a hotel by a few numbers, and front desk staff hear them in every shift meeting. You do not set the rates, but knowing what the numbers mean explains why rates change from night to night.",
          },
          {
            type: "key-terms",
            terms: [
              {
                term: "Occupancy",
                definition: "The share of available rooms that were sold: rooms sold ÷ rooms available.",
              },
              {
                term: "ADR (average daily rate)",
                definition: "The average price paid per sold room: room revenue ÷ rooms sold.",
              },
              {
                term: "RevPAR (revenue per available room)",
                definition: "Room revenue ÷ rooms available. It combines occupancy and rate in one number.",
              },
              {
                term: "BAR (best available rate)",
                definition: "The standard public rate for a night, which changes with demand.",
              },
            ],
          },
          {
            type: "worked-example",
            title: "One night at the Midtown Garden Hotel",
            task: "The hotel has 200 rooms. Last night 160 were sold, for $28,800 in room revenue.",
            steps: [
              {
                move: "Occupancy: 160 ÷ 200 = 0.80 = 80%",
                why: "Four out of five rooms were sold.",
              },
              {
                move: "ADR: $28,800 ÷ 160 = $180",
                why: "The average guest paid $180.",
              },
              {
                move: "RevPAR: $28,800 ÷ 200 = $144",
                why: "Spread across every room, sold or not. Also equal to 80% × $180.",
              },
            ],
            result: "80% occupancy, $180 ADR, $144 RevPAR.",
            takeaway: "A hotel can raise RevPAR by selling more rooms or by selling them at a higher rate. That is why rates go up on busy nights.",
          },
          {
            type: "table",
            caption: "Rates guests may ask about",
            columns: ["Rate", "Who gets it"],
            rows: [
              ["Best available rate", "Anyone booking that night"],
              ["Corporate or negotiated rate", "Employees of a company with a contract"],
              ["Group rate", "Guests in a room block for a wedding, conference or team"],
              ["Package rate", "A room bundled with parking, breakfast or tickets"],
              [
                "Discount rate (for example, government or member rates)",
                "Guests who qualify, often with ID shown at check-in",
              ],
            ],
          },
        ],
      },
      {
        heading: "Direct and third-party bookings",
        blocks: [
          {
            type: "scenario",
            role: "You work at the front desk of the fictional Midtown Garden Hotel.",
            text: "Two guests stayed the same night at the same $200 rate. One booked on the hotel's website. The other booked through an online travel agency (OTA) that charges the hotel an 18% commission.",
            task: "Work out what the hotel keeps from each booking, and why it matters at check-in.",
          },
          {
            type: "worked-example",
            title: "What the hotel keeps",
            task: "Rate: $200. OTA commission: 18%. What does the hotel keep from the OTA booking?",
            steps: [
              { move: "Commission: $200 × 18% = $36", why: "The OTA's fee for bringing the guest." },
              { move: "Hotel keeps: $200 − $36 = $164", why: "Compared with about $200 from the direct booking, before card fees." },
            ],
            result: "$164 from the OTA booking.",
            takeaway: "OTAs bring guests a property might not reach, but every booking costs a commission. Properties invite OTA guests to join loyalty programs and book direct next time.",
          },
          {
            type: "drag-drop",
            mode: "sort",
            title: "Direct or third party?",
            prompt: "Sort each booking.",
            buckets: [
              { id: "direct", label: "Direct booking" },
              { id: "third", label: "Third-party booking" },
            ],
            items: [
              { id: "t1", text: "Guest calls the hotel's reservation line", bucket: "direct" },
              { id: "t2", text: "Guest books on a large travel website", bucket: "third" },
              { id: "t3", text: "Guest books on the hotel's own app", bucket: "direct" },
              { id: "t4", text: "A travel agent books for a client", bucket: "third" },
              { id: "t5", text: "A tour operator includes the hotel in a package", bucket: "third" },
            ],
            explanation: "Anyone between the guest and the property usually takes a commission or a discount.",
          },
          {
            type: "knowledge-check",
            question: "A $180 room is booked through an OTA at 15% commission. How much does the hotel keep?",
            options: ["$153", "$165", "$27", "$180"],
            correctIndex: 0,
            explanation: "$180 × 15% = $27 commission; $180 − $27 = $153.",
            optionRationales: ["Correct.", "Check the commission amount.", "That is the commission.", "That ignores the commission."],
          },
          {
            type: "callout",
            variant: "info",
            text: "Treat every guest the same, however they booked. The difference shows up in how the property invites them back, not in the service they get.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Pick a hotel you know. Write three ways the front desk could encourage an OTA guest to book direct next time without pressuring them. Then calculate what the hotel keeps on a $240 room at 20% commission.",
      },
    ],
  },
];

export const m4: Lesson[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "guest-safety-and-security",
    title: "Guest Safety and Security",
    description:
      "Protect guests' privacy and safety: key control, room numbers, identity checks, emergencies, and knowing when to call a manager.",
    duration: "24 min",
    videoUrl: "https://www.youtube.com/embed/lLzEVFhaHbo",
    objectives: [
      "Protect guests' room numbers and personal information",
      "Verify identity before issuing a key",
      "Describe your role in a fire or medical emergency",
      "Report concerns to a manager rather than confronting anyone",
    ],
    sections: [
      {
        heading: "A key is access to a person",
        blocks: [
          {
            type: "scenario",
            role: "You are working the front desk at night.",
            text: "A man walks up and says, \"I'm in 412 with my girlfriend, but I lost my key. Can you make me another?\" You do not recognize him. The lobby has other guests nearby.",
            task: "Help a real guest without giving a stranger access to someone's room.",
          },
          {
            type: "list",
            items: [
              "Ask for photo ID and check that the name is registered to that room before making a key.",
              "If his name is not on the room, do not make a key. Offer to call the room, and follow your manager's guidance.",
              "Never say a room number out loud. Write it on the key packet or point to it.",
              "Never tell a caller or visitor which room a guest is in. Offer to connect the call or take a message.",
              "Report lost master keys, propped-open doors and broken locks right away.",
            ],
          },
          {
            type: "knowledge-check",
            question: "In the scenario, the man's name is not registered to room 412. What do you do?",
            options: [
              "Make the key; he knew the room number",
              "Do not make a key; offer to call the room and follow your property's policy",
              "Tell him the guest's name so he can confirm",
              "Give him a key to a different room",
            ],
            correctIndex: 1,
            explanation: "Knowing a room number does not prove someone belongs there. The registered guest decides who gets access.",
            optionRationales: ["Anyone could know a room number.", "Correct.", "That shares private information.", "That makes no sense and is unsafe."],
          },
        ],
      },
      {
        heading: "Emergencies and concerns",
        blocks: [
          {
            type: "table",
            caption: "Your role in common emergencies (follow your property's plan)",
            columns: ["Emergency", "Front desk role"],
            rows: [
              ["Fire alarm", "Follow the fire plan: call 911 if your plan says so, print the guest list and the list of guests who need help to evacuate, and meet the fire department"],
              ["Medical emergency", "Call 911, send someone to meet responders at the door, bring the AED if trained, and notify the manager"],
              ["Severe weather or power outage", "Follow the plan, keep guests informed, and check on guests who need help"],
              ["Threat or violence", "Get to safety, call 911, and notify the manager"],
            ],
          },
          {
            type: "callout",
            variant: "warning",
            text: "If something about a guest or visitor worries you, such as signs that someone may be in danger or under someone else's control, do not confront anyone. Tell your manager or security right away, and call 911 if someone is in immediate danger. Your property will train you on what to watch for and who to tell.",
          },
        ],
      },
      {
        heading: "Callers, visitors and incident reports",
        blocks: [
          {
            type: "worked-example",
            title: "A caller asks for a guest's room",
            task: "The phone rings: \"Hi, my sister Ana Morales is staying there. What room is she in? I want to surprise her.\"",
            steps: [
              {
                move: "Do not confirm or deny that she is a guest",
                why: "Even saying \"she's here\" tells a stranger where someone is staying.",
              },
              {
                move: "Offer to connect the call: \"I can't give out room information, but I can try to connect you.\"",
                why: "If she is registered, the call goes to her room and she decides whether to answer.",
              },
              {
                move: "If there is no answer, offer to take a message",
                why: "The guest can call back if she chooses.",
              },
              {
                move: "Never give a key or the room number to a visitor at the desk",
                why: "Call the room and let the guest come down or invite the visitor up.",
              },
            ],
            result: "The caller can reach the guest, and the guest stays in control of who knows where she is.",
            takeaway: "Privacy protects every guest the same way, including from people who sound friendly.",
          },
          {
            type: "paragraph",
            text: "Anything unusual that happens on property gets written up the same shift: an injury, a theft report, a guest complaint about safety, a lost master key, a police visit. Your property will have its own incident report form. A good report answers who, what, where, when and what you did, in plain facts.",
          },
          {
            type: "table",
            caption: "Incident report: weak and strong",
            columns: ["Weak", "Strong"],
            rows: [
              [
                "\"Guest fell in lobby, was fine.\"",
                "\"21:40. Guest in room 618 slipped on wet floor near the lobby entrance during rain. No wet floor sign was out. Guest said her left wrist hurt; declined ambulance. Ice provided. Manager R. Grant notified 21:45. Sign placed and floor dried 21:50.\"",
              ],
            ],
          },
          {
            type: "callout",
            variant: "info",
            text: "Write only what you saw, heard and did. Do not guess at causes or admit fault in the report. Your manager handles anything beyond the facts.",
          },
        ],
      },
      {
        heading: "Check yourself",
        blocks: [
          {
            type: "drag-drop",
            mode: "sort",
            title: "Safe or unsafe?",
            prompt: "Sort each front desk practice.",
            buckets: [
              { id: "safe", label: "Safe practice" },
              { id: "unsafe", label: "Unsafe practice" },
            ],
            items: [
              { id: "g1", text: "Writing the room number on the key packet", bucket: "safe" },
              { id: "g2", text: "Saying \"You're in room 218\" across a busy lobby", bucket: "unsafe" },
              { id: "g3", text: "Checking photo ID before a replacement key", bucket: "safe" },
              { id: "g4", text: "Telling a caller which room their friend is in", bucket: "unsafe" },
              { id: "g5", text: "Reporting a door propped open with a towel", bucket: "safe" },
            ],
            explanation: "Every unsafe item gives a stranger a way to find or reach a guest.",
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write the exact words you would say to the man in the scenario if his name is not on the room. Be polite, protect the guest, and offer something you can do.",
      },
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "hospitality-careers",
    title: "Hospitality Careers and Professionalism",
    description:
      "Map career paths from entry-level roles, understand the schedule the industry runs on, and present your service skills to an employer.",
    duration: "22 min",
    videoUrl: "https://www.youtube.com/embed/CKJWO9Xx-qo",
    objectives: [
      "Describe career paths from front desk, housekeeping and food service",
      "Explain how hospitality schedules work",
      "Turn guest service experience into résumé lines",
      "Answer a common hospitality interview question",
    ],
    sections: [
      {
        heading: "Where an entry-level job can lead",
        blocks: [
          {
            type: "table",
            caption: "Common career paths (titles vary by property)",
            columns: ["Start", "Next step", "Later"],
            rows: [
              ["Front desk agent", "Front desk supervisor, night auditor", "Front office manager, rooms division manager"],
              ["Room attendant", "Housekeeping inspector or supervisor", "Executive housekeeper"],
              ["Server or banquet staff", "Captain, banquet supervisor", "Food and beverage manager, catering or events manager"],
              ["Reservations agent", "Sales coordinator", "Sales manager, revenue manager"],
            ],
          },
          {
            type: "paragraph",
            text: "Hotels, restaurants and attractions run every day, so schedules include nights, weekends and holidays, especially early on. Reliability is noticed fast: people who show up on time, in uniform, and ready to work are the ones offered more hours, training and promotions. Many large hotel companies promote from within and offer tuition help or management training.",
          },
        ],
      },
      {
        heading: "Professional standards and credentials",
        blocks: [
          {
            type: "paragraph",
            text: "Hospitality managers decide quickly who is ready for more responsibility. They watch the same handful of habits on every shift, long before anyone mentions a promotion.",
          },
          {
            type: "table",
            caption: "What managers notice",
            columns: ["Standard", "What it looks like on the job"],
            rows: [
              [
                "Appearance",
                "Clean, complete uniform; name tag on; hair, nails and jewelry within the property's standard",
              ],
              [
                "Timeliness",
                "In uniform and at your station at the start of the shift, not walking in the door",
              ],
              [
                "Phone use",
                "Personal phone put away during the shift, used only on breaks",
              ],
              [
                "Guest privacy",
                "Room numbers, names and guest details never shared, posted or discussed off the job",
              ],
              [
                "Teamwork",
                "Covering a coworker's section in a rush, and handing off clearly at shift change",
              ],
              [
                "Calling out",
                "Calling the manager as early as possible, following the property's call-out policy, and never just not showing up",
              ],
            ],
          },
          {
            type: "table",
            caption: "Credentials that can help (check what your employer or city requires)",
            columns: ["Credential", "What it covers"],
            rows: [
              [
                "Food handler or food protection certificate",
                "Safe food handling. Many cities and employers require one for kitchen staff and supervisors",
              ],
              [
                "Responsible alcohol service training",
                "Checking IDs and refusing service safely. Often required for servers and bartenders",
              ],
              [
                "Guest service or front desk certifications",
                "Industry certificates, such as those from the American Hotel & Lodging Educational Institute, that show service and front office skills",
              ],
              [
                "CPR and first aid",
                "Useful in any guest-facing role, and required for some, such as pool and recreation staff",
              ],
            ],
          },
          {
            type: "tip",
            text: "Ask during the interview: \"What does it take to move up from this position here?\" It shows you plan to stay, and the answer tells you what to work on first.",
          },
        ],
      },
      {
        heading: "Selling your service skills",
        blocks: [
          {
            type: "drag-drop",
            mode: "match",
            title: "From experience to résumé line",
            prompt: "Match each experience to a strong résumé line.",
            items: [
              { id: "h1", text: "Worked a busy cashier line at a grocery store", match: "Served 150+ customers per shift while keeping lines moving and the cash drawer accurate" },
              { id: "h2", text: "Handled upset customers at a call center", match: "Resolved customer complaints by phone, turning problems into repeat business" },
              { id: "h3", text: "Helped run a church or community event", match: "Coordinated setup and guest check-in for a 200-person community event" },
              { id: "h4", text: "Speaks Spanish and English", match: "Bilingual in Spanish and English; assisted customers in both languages" },
            ],
            explanation: "Strong lines start with an action and include a number or result. Use only real experience.",
          },
          {
            type: "worked-example",
            title: "Answering \"Tell me about a time you handled an upset customer\"",
            task: "Use the STAR method: Situation, Task, Action, Result.",
            steps: [
              { move: "Situation: \"A customer's online order was missing two items.\"", why: "Set the scene in one sentence." },
              { move: "Task: \"I needed to fix it before they left.\"", why: "Say what you were responsible for." },
              { move: "Action: \"I apologized, found the items, and offered a discount on their next order.\"", why: "Show the steps you took. This is the longest part." },
              { move: "Result: \"They thanked me and came back the next week.\"", why: "End with a clear outcome." },
            ],
            result: "A short, specific answer that shows the recovery sequence from Module 1.",
            takeaway: "Prepare two or three STAR stories before any hospitality interview.",
          },
          {
            type: "knowledge-check",
            question: "Which résumé line is strongest?",
            options: [
              "Responsible for customer service",
              "Good with people",
              "Checked in 60+ guests per shift and resolved room issues with a manager's guidance",
              "Worked at a hotel",
            ],
            correctIndex: 2,
            explanation: "It starts with an action, includes a number, and shows a result.",
            optionRationales: ["Vague.", "A claim with no evidence.", "Correct.", "Says where, not what you did."],
          },
        ],
      },
    ],
    challenge: [
      {
        type: "paragraph",
        text: "Write three résumé lines from your own work, school or volunteer experience that show guest service skills, and one STAR story you could tell in a hospitality interview.",
      },
    ],
  },
];
