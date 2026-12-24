// The guide section of each solution page: what is particular about the calls, what the business hands over
// before kickoff, the rules the setup respects, and what to check in the first month. Nothing here is a measured
// result; regulatory points say what the agent does and leave the decision with the business and its counsel.
export type Guide = { title: string; paras: string[]; measure: string[] };

export const guides: Record<string, Guide> = {
  "overflow-call-answering": {
    "title": "Test a busy line before you forward real calls",
    "paras": [
      "Look at a week of calls during business hours. Separate calls that rang out from calls that reached a busy line. Remove repeat attempts from the same customer and mark any jobs you won on a callback. Those are jobs you already had.",
      "Ask your carrier whether call waiting or voicemail takes priority over conditional forwarding. With the desk occupied, dial in from a second phone. Then leave the desk free and let it ring past the agreed limit. Finally, answer promptly and check that the agent stays out of the call. Try a failed transfer as well.",
      "During the free one-week test, match each transcript to a booking, a message or a transfer. For example, 40 forwarded calls a week at three minutes each would use about 520 minutes a month. Starter includes 1,000 minutes for $297 a month plus $997 once for setup. Compare the cost with the margin on extra jobs you actually complete."
    ],
    "measure": [
      "Calls the desk answered before forwarding kicked in",
      "Forwarded calls that still went to voicemail",
      "New bookings you can match to a calendar entry",
      "Transfers that reached the backup without looping"
    ]
  },
  "healthcare": {
    "title": "How we set up an agent for a clinic front desk",
    "paras": [
      "A clinic’s phone rings hardest when the doors open and again after lunch, when patients who woke up unwell try to get seen the same day. Mondays and the days after a holiday are heavier still. The calls that cost you most are the ones you never hear about: a new patient who hangs up and books elsewhere, or a cancellation nobody records, which leaves a provider idle. Patients expect a real time, the right provider and a plain confirmation they can find later.",
      "Before kickoff you give us your visit types and how long each one runs for each provider, along with the days and hours each provider sees patients. We also need the rules your front desk follows without thinking: which visits need a referral, which need fasting or paperwork beforehand, how far ahead new patients may book, and how many same-day slots you hold back. Tell us the symptoms that must reach a nurse at once, who covers out of hours, and what callers hear while they wait.",
      "Health information is the part to get right. Before launch we go through your HIPAA requirements with you, including whether you need a Business Associate Agreement, and you decide with your own advisers what the setup must meet. The agent confirms identity in the way you choose before it discusses an existing appointment. It does not read out test results, diagnoses or medication details. Reminder calls say only what you approve, because the person who answers may not be the patient."
    ],
    "measure": [
      "New-patient calls answered and booked, compared with a usual week",
      "No-shows on visits that got a reminder call from the agent",
      "Same-day slots filled from calls that came in before opening",
      "Calls passed to a nurse, and whether each one belonged there"
    ]
  },
  "dental": {
    "title": "What a dental agent needs to know about your chairs",
    "paras": [
      "Dental phones follow the school calendar and the working day. Early mornings, lunch breaks and the first hour after you close bring the most calls, and the weeks before a school term starts bring parents booking several children at once. The costliest missed call is a new patient, who may stay with a practice for years, followed by a toothache caller who goes to the practice down the road. Callers want to know if you take their plan and how soon they can be seen.",
      "Send us your appointment types with the length of each per provider, since a new-patient exam with a dentist and a cleaning with a hygienist rarely fit the same block. We also need your recall intervals, the insurers you accept and those you are out of network with, and any rules on booking children with a parent. Most important, write down what you treat as a dental emergency, which hours each dentist is on call, and how many emergency slots you keep open each day.",
      "Patient privacy matters in a dental office as much as in a clinic, so the agent asks only for what booking needs and confirms identity before it changes an existing visit. Messages left for a patient say only your practice name and a call-back number. Recall calls are outbound calls, and US rules on automated calls set out when and whom you may call. We set the call hours and the opt-out wording you give us, and you confirm the approach with your own counsel."
    ],
    "measure": [
      "Overdue recall patients reached, and how many booked a cleaning",
      "New-patient exams booked from calls outside office hours",
      "Emergency calls passed to the dentist on call, and how fast",
      "Hygiene chair gaps left open after cancellations, week by week"
    ]
  },
  "real-estate": {
    "title": "How the phone works in a busy property agency",
    "paras": [
      "Property calls cluster around new listings. The day a home goes live, and the evening after a portal alert, your phone fills with people who want to see it before anyone else does. Weekends are busy too, often while your agents are out running viewings. The call that costs most is the motivated buyer or seller who gets voicemail and rings the next agency on the list. Callers expect an answer about the property they saw, not a general pitch.",
      "We start from your listings: price, status, address, key features and whether a viewing needs the seller’s approval. You tell us which agent covers which area or property, their viewing hours and how long they need between appointments to drive across town. Give us the questions you ask every buyer and the answers that move a lead up your list. We also need your rules for rental enquiries, for listings under offer, and for callers who want a valuation of their own home.",
      "In the US, fair housing rules apply to every call. The agent answers about the property and the process, and it does not describe an area by who lives there or steer callers toward or away from a part of town. It does not comment on what a home is worth or what offer might succeed. Calls back to past enquiries fall under US rules on automated calls and do-not-call lists, so you decide with your counsel who is called and when, and the agent works only from that list."
    ],
    "measure": [
      "Calls on new listings answered in the first days after going live",
      "Viewings booked by the agent that went ahead as planned",
      "Old enquiries reached by follow-up calls, and how many booked",
      "Leads your agents rated useful from the call notes alone"
    ]
  },
  "restaurants": {
    "title": "What a restaurant’s phone agent needs before service",
    "paras": [
      "A restaurant phone rings at the worst moment, in the half hour before service and through the peak, when every hand is busy. Friday and Saturday evenings, holidays and sunny days bring bookings and pickup orders together. The costly misses are a large party that books elsewhere and a regular whose order never gets placed. Callers expect a quick answer on whether you have a table, an honest pickup time and someone who can tell them what is in a dish.",
      "Give us your full menu with prices, modifiers and the dishes you run out of, plus the times each item is served. For bookings we need your table layout, how long a table is held for each party size, the largest party you take before a deposit or a manager is involved, and your rules for walk-ins. Tell us how many phone orders your kitchen can take in a busy quarter hour, when you stop taking them, and whether the agent may quote a delay when the kitchen is behind.",
      "Food allergies are the area where we take most care. The agent reads out only the allergen information you have written down for each dish, and it does not promise that a dish is safe or free of cross-contact. When a caller has a serious allergy, it notes it on the booking or order and passes the call to staff if they want a person to confirm. Alcohol orders for delivery and any age checks follow the rules you set with your own advisers."
    ],
    "measure": [
      "Phone orders taken during your busiest hours, night by night",
      "Bookings made outside opening hours, and how many showed up",
      "Order errors the kitchen traced back to the phone call",
      "Allergy notes that reached the kitchen with the order"
    ]
  },
  "automotive": {
    "title": "Before your dealership’s agent books its first car",
    "paras": [
      "Service lanes are busiest first thing, when customers drop cars off and ring about the ones left overnight, and again late in the afternoon, when everyone wants to know if their car is ready. Monday mornings and the first cold or hot week of a season bring a rush of bookings. The calls that cost most are a service customer who books with an independent garage instead, and a sales enquiry that nobody calls back. Callers expect a firm time and a straight answer.",
      "We need your service menu with the time each job takes in a bay, the number of bays and technicians per day, and which jobs need a specific technician or tool. Tell us how many loaner cars you have, who qualifies for one, and the rules for shuttle rides. For sales, list which salespeople handle which brands or models and when test drives can start. We also ask for your due-service list, how you mark open recalls, and when a booking should go to an advisor instead.",
      "Safety recalls and warranty work carry their own rules, so the agent books the visit and leaves eligibility to your advisors. It does not diagnose a fault from a description or estimate a repair. Service-due calls are outbound, and US rules on automated calls and do-not-call lists apply to them, so you decide with your counsel which customers are called and at what hours. If you record calls, the agent can tell callers at the start, in wording you approve."
    ],
    "measure": [
      "Service-due customers reached, and how many booked a bay",
      "Status calls handled by the agent instead of your advisors",
      "Loaner cars reserved, checked against loaners actually free that day",
      "Test drives booked that the salesperson knew about in advance"
    ]
  },
  "hospitality": {
    "title": "Preparing an agent for a hotel’s reservations line",
    "paras": [
      "Hotel calls follow the guest’s day. Mornings bring checkouts and extensions, late afternoon brings arrivals asking for directions and early check-in, and late evening brings people who have just landed or missed a train. Direct bookings by phone are the ones you most want, since they skip a third-party commission. A missed call from a guest already in the building is costly in another way, because it shows up in a review. Callers expect the agent to know the property as well as your night porter does.",
      "We need your room types with their beds, views, occupancy limits and the rates a phone booker may be offered, along with minimum stays and blackout dates. Tell us your check-in and checkout times, what early or late access costs, your pet, extra bed and parking rules, and your cancellation terms by rate. Give us the hours of the restaurant, pool and spa, who handles group and event enquiries, and how the agent should treat a guest calling from a room.",
      "Card details are the main risk on a reservations line. The agent does not take card numbers by voice. Where a stay needs a guarantee, it sends the guest a payment link if your booking system provides one. It confirms who a caller is before it changes or reveals a reservation, and it never confirms that a named person is staying with you. Cancellation and no-show charges are explained using your published terms, and any dispute goes to a person."
    ],
    "measure": [
      "Direct phone bookings made outside front desk hours",
      "Guest requests from rooms that reached housekeeping or the restaurant",
      "Reservation changes confirmed by the agent with no follow-up needed",
      "Calls passed to the duty manager, and the reason for each"
    ]
  },
  "financial-services": {
    "title": "What a finance firm decides before its agent answers",
    "paras": [
      "Finance calls bunch around dates. Payday, the days before a payment is due, month end and tax deadlines all bring a wave of people checking where things stand. Rate changes bring another, from borrowers asking what it means for them. The costly calls are an applicant who gives up and goes to another lender, and a worried borrower who cannot get through before a missed payment. Callers expect accuracy and discretion, and they notice when they are asked the same thing twice.",
      "Tell us which identity checks the agent may run before it discusses an account, and what it may reveal after each one. We need your application stages in plain words, the documents each product requires, and the fee and hours information you publish. List your advisors with their specialties, the products each one is licensed for and their meeting lengths. For reminder calls, give us the payment options you allow, the dates and hours to call, and the signs that a caller is in hardship and must reach a person.",
      "Everything the agent says about products and rates comes from wording you have approved, and it stops at facts. It does not suggest a product or say whether a rate suits a caller. Payment reminder calls can fall under debt collection rules as well as US rules on automated calls, so you set the scripts, hours and opt-out handling with your own counsel, and the agent follows them. Callers who sound confused, distressed or pressured by someone else go to your staff."
    ],
    "measure": [
      "Application status calls answered without a staff member stepping in",
      "Missing documents received after the agent sent an upload link",
      "Reminder calls completed before the due date, and any opt-outs",
      "Calls passed to staff for hardship, reviewed one by one"
    ]
  },
  "insurance": {
    "title": "Readying an agent for a broker’s claims and quotes",
    "paras": [
      "Insurance calls follow the weather and the calendar. A storm, a flood warning or an icy morning fills the claims line within hours, often outside office hours. Renewal season and the start of the year bring quote requests in bulk. The costliest misses are a client with a new loss who cannot report it, and a renewal that lapses because nobody called. Callers on a claims line are often shaken, so they expect calm, short questions and a clear next step.",
      "Give us the questions each line of business needs for a quote, in the order your brokers ask them, and the details that make a quote request complete. For first notice of loss we need your intake fields by claim type, which carriers you place with, and how each one wants a claim reported. Tell us your renewal list with dates, who handles which clients, and the situations that must reach a person at once, such as injury, theft in progress or a home that is unsafe to stay in.",
      "The agent stays on facts: what the caller reports and what your system shows. It does not say whether a loss is likely to be covered, and it does not compare policies. Claim calls may involve injuries and personal details, so the agent asks only for what intake needs. Renewal calls are outbound and may be covered by US rules on automated calls, so you decide the call list, hours and wording with your own counsel. Recording notices follow your instructions."
    ],
    "measure": [
      "Claims opened outside office hours, and how complete each file was",
      "Quote requests passed to brokers with no details missing",
      "Renewal clients reached before their policy end date",
      "Urgent claims sent to a person, and how quickly they were picked up"
    ]
  },
  "retail": {
    "title": "Getting a shop’s support line ready for an agent",
    "paras": [
      "Retail calls follow your promotions and the post. A sale, a product launch or a courier delay brings a wave of calls within hours, and the days after a holiday bring returns. Most calls are about one order, so the caller wants the answer for their parcel, not a general policy. The costly ones are a customer who cannot get through and disputes the charge with their bank, and a shopper ready to buy who wanted one question answered first.",
      "We need your return and exchange policy in the exact words you publish, with the exceptions: final sale items, opened goods, gifts and orders from marketplaces. Tell us the couriers you ship with, what each tracking status means, and when an order counts as lost. Give us your stock rules for store and warehouse, your size guides, and the limits on what the agent may do without a person, such as how often it may reship and which goods always go to your team.",
      "The agent does not take card details on the phone, and it confirms the caller through the order number and the details you choose before it discusses an order. It does not promise a refund or a delivery date your systems do not show. Consumer rules on returns and cancellations differ by country and state, so the agent repeats your published policy and does not interpret the law. Order update calls follow the consent rules you set with your counsel."
    ],
    "measure": [
      "Order status calls closed without a ticket for your team",
      "Returns started on the phone, checked against your returns log",
      "Calls during your sale that reached a person, and why",
      "Reshipments the agent made, checked against the limits you set"
    ]
  },
  "plumbing": {
    "title": "What a plumbing company settles before the agent answers",
    "paras": [
      "Plumbing calls do not wait for office hours. A pipe bursts at night, a water heater fails on a Sunday, a drain backs up before guests arrive. During the day the people who could answer are under a sink or driving between jobs. The call that costs most is the homeowner with water on the floor: they ring the next plumber in the search results straight away, and that job is gone. Callers want to know when someone will arrive, not that a message was taken.",
      "Before kickoff you give us your service area by zip code or postcode, the jobs you take and the ones you turn down, and how long each kind of visit blocks a plumber. Tell us who is on call each night and weekend and how they want to be reached. Give us the questions that sort an emergency from a job for the morning, such as whether water is still running, whether the main valve is off and whether sewage is involved. If you charge an after-hours call-out fee, tell us the amount and whether the agent may quote it.",
      "A good test for a plumbing answering service with scheduling is to call twice about the same slow drain. Give an address inside your service area first, then one just outside it. Check that only the first call creates a visit. For a third call, describe an active leak and check who gets the transfer. Review each transcript against the job board before deciding whether to forward more calls."
    ],
    "measure": [
      "Night and weekend calls answered, against the voicemails you had before",
      "Calls sorted correctly into emergency and next-morning jobs",
      "On-call transfers that reached the plumber on the first attempt",
      "Booked jobs that fell inside your service area and job list"
    ]
  },
  "hvac": {
    "title": "Getting an HVAC phone line ready for the first cold snap",
    "paras": [
      "An HVAC after-hours answering service has two different jobs on the first hot weekend. A caller asking for a tune-up needs an open visit window. A caller with no cooling may need your on-call technician. Give us the questions your dispatcher uses to tell those calls apart. Test both calls before the season starts and look for a calendar entry in one case and a completed transfer in the other.",
      "Before kickoff you give us your service area, the brands and systems you work on, and how long a diagnostic, a tune-up and an install each block a technician. You set the rule for what counts as urgent: for example, no heat below a set outdoor temperature, or any call from a home with an elderly person, an infant or someone unwell. Tell us who is on call, how to reach them, your diagnostic fee if the agent may quote it, and how many emergency slots you hold back each day.",
      "After every call you get the transcript and the caller's details by text or email. For a gas or burning smell or a carbon monoxide alarm, the agent tells the caller to leave the home and call the gas company or emergency services, using the wording you approve, then transfers the call. It does not diagnose a system over the phone or promise an arrival time you have not given it. Maintenance reminders and follow-ups on quotes are outbound calls, so you settle consent and call hours with your own counsel first. A sensible start is after-hours and overflow calls, adding daytime calls before the next season."
    ],
    "measure": [
      "Calls answered on the busiest day of the month, against a normal day",
      "No-heat and no-cool calls sorted correctly by your urgency rule",
      "On-call transfers that reached the technician on the first attempt",
      "Tune-ups booked without a call back from the office"
    ]
  },
  "home-services": {
    "title": "Before your service business puts an agent on the phone",
    "paras": [
      "Home service calls follow the weather. The first cold snap brings heating calls, a heatwave brings air conditioning calls, and a hard frost brings burst pipes, often at night. During the day, the people who would answer are on a ladder or under a sink. The costliest missed call is a homeowner with water on the floor, who rings the next number in the search results straight away. Callers want to know when someone will arrive, not just that a message was taken.",
      "We need your service area by postcode or zip code, the jobs you take and the ones you turn down, and how long each kind of visit usually blocks a technician. Tell us who is on call each night and weekend, how they want to be reached, and what you charge for an emergency visit if you quote it. Give us the questions that sort a real emergency from a job that can wait until morning, and the safety advice you want read to callers word for word.",
      "Safety comes first on these calls. For a suspected gas leak or a sparking outlet, the agent reads only the safety instructions you have approved, such as leaving the building and calling the gas company or emergency services, then transfers the call. It does not walk callers through repairs. It gives no firm price for work you have not priced in advance. Follow-up calls about estimates and seasonal maintenance are outbound, so you settle consent and call hours with your counsel first."
    ],
    "measure": [
      "Night calls sorted correctly into emergency and next-morning jobs",
      "Booked jobs that fell inside your service area and job list",
      "On-call transfers that reached the technician on the first attempt",
      "Estimate requests with enough detail to price without a call back"
    ]
  },
  "legal": {
    "title": "What your firm settles before the intake line goes live",
    "paras": [
      "Intake calls at a firm do not arrive evenly. They come after something happens to the caller: a letter from the other side, an arrest, a dismissal, a court date that is suddenly close. Many come at lunch or after work, when the caller finally has a private moment. The call you can least afford to miss is the one with a filing deadline behind it. Callers expect to be heard out, asked sensible questions and told plainly when a lawyer will be in touch.",
      "Before kickoff, you give us the practice areas you take and the ones you decline, with the words callers use for each. You list the fields your conflict check needs, such as every party’s full name and any company involved. You tell us which matters count as urgent because a deadline may be running, and who should hear about them first. You also map which lawyer handles which kind of matter, the consultation length for each, and whether a fee applies to the first meeting.",
      "Confidentiality starts before anyone is a client. The agent collects only the facts your intake form asks for, so a caller does not pour a full story into the record before conflicts are cleared. It never says whether the caller has a case or what they should do next. Whether calls are recorded, how callers are told, and what your rules require for prospective client information are questions you decide with your own counsel. We set the agent to follow those decisions."
    ],
    "measure": [
      "Booked consultations that fell outside the practice areas you take",
      "Deadline matters flagged to a lawyer on the same day",
      "Intake records with every conflict-check field filled in",
      "Callers who asked for legal advice, and how the agent declined"
    ]
  },
  "recruiting": {
    "title": "What your hiring team defines before the first screen",
    "paras": [
      "Recruiting calls bunch around job posts. A new listing brings a wave of applicants within days, and the first ones to hear back are the ones most likely to still be available. Hourly and shift roles move fastest, because good candidates often accept the first reasonable offer. The costliest miss is a candidate who called back about an interview and reached nobody. Applicants expect a short, polite call at a time that suits them, a clear next step and no hard sell.",
      "Before kickoff, you give us each open role with its location, shifts, start date and the pay range as you want it stated. You write the screening questions and the answers that move someone forward, and tell us which answers should go to a recruiter for review instead of an automatic decline. You set the hours candidates may be called, the interview slots each hiring manager offers, and what the agent says about a role that has just been filled.",
      "Consistency is the main safeguard. Every candidate for a role hears the same questions in the same order, and the agent does not ask about age, family plans, health, religion or any topic outside your script. Rules on pay history and background checks differ by state and city, so you decide with your own counsel which questions are allowed where you hire. For automated outbound calls and recordings, the consent rules that apply are also yours to confirm with counsel before the list goes live."
    ],
    "measure": [
      "Time from application to first screening call, role by role",
      "Booked interviews that the candidate actually attended",
      "Screening answers sent to a recruiter for review, and why",
      "Candidate complaints or confused replies about the call itself"
    ]
  },
  "logistics": {
    "title": "What dispatch hands over before the agent answers",
    "paras": [
      "Logistics calls follow the clock. They pile up early when drivers head out, again when a delivery window opens and the customer is waiting at the door, and late in the day when receivers want to know what will not arrive. The costliest missed call is often a receiver who will not be on site, because the truck makes the trip anyway. Callers want a straight answer, a window they can plan around and a reference number they can quote later.",
      "Before kickoff, you give us how a caller identifies a shipment: tracking number, order reference, ZIP code or phone number. You tell us which status codes the agent may read out, how to phrase each one, and which it must pass to a person. You define the delivery windows you can offer, the cut-off for rebooking the same day, the dock hours at each pickup site, and what the agent says when a shipment has gone too long without a scan.",
      "A shipment record holds addresses, names and sometimes what is inside the box, so the agent reads back only what a verified caller should hear. It does not promise a delivery time your tracking does not show, and it does not accept liability or discuss claim value for damaged freight. When it calls receivers ahead of a delivery, rules on automated calls and recording consent apply, and you confirm with your own counsel which ones cover your customers before outbound calling starts."
    ],
    "measure": [
      "Missed deliveries rebooked on the call instead of by dispatch",
      "Status answers that matched what the driver later scanned",
      "Calls passed to dispatch for no-scan or exception statuses",
      "Pickups moved by phone before the driver set out"
    ]
  },
  "inbound-calls": {
    "title": "Mapping your inbound line before the agent picks up",
    "paras": [
      "Inbound volume has a shape, and every business has its own: Monday mornings, the hour after a mailing goes out, the minutes after an ad runs, the last hour before closing. The calls that cost most when missed are from first-time callers, who rarely leave a voicemail and often dial the next number on their list. Existing customers will try again, but they remember waiting. Every caller expects to say why they called once, in plain words, and not repeat it after a transfer.",
      "Before kickoff, you give us the reasons people call you, roughly in order of how often, and what a good outcome looks like for each. You list who takes transfers, their hours and a fallback when they are busy. You tell us what the agent may answer on its own, such as hours, published prices and service areas, and what it must never guess at. You also send the edge cases your receptionist already knows: wrong numbers, sales pitches, callers asking for a former employee.",
      "Callers should know they are talking to an automated agent, and the greeting says so in words you approve. If calls are recorded or transcribed, some US states require every party to agree, and you choose with your own counsel how callers are told. The agent does not take card numbers or passwords out loud unless you have approved a secure method. It identifies a caller only by the checks you define before it shares anything from an account."
    ],
    "measure": [
      "Calls the agent resolved without a transfer, by reason for calling",
      "Transfers where your person had to ask the caller again",
      "Calls that ended before the caller said why they called",
      "Reasons for calling that your list did not cover"
    ]
  },
  "outbound-calls": {
    "title": "Building the call list and rules for outbound work",
    "paras": [
      "Outbound calls succeed or fail on timing. A reminder lands best the afternoon before, a follow-up within a day or two of the enquiry, a renewal while there is still time to act. Lunch hours and early evenings often reach more people than mid-morning, though your own list will show its own pattern. The costliest mistake is not a missed call but a wrong one: the wrong person, the wrong hour, or a second call after someone asked to be left alone.",
      "Before kickoff, you give us the lists the agent will work: who is on them, where each contact came from and what they agreed to. You set the purpose of each campaign, the offer or reminder in your own words, and the outcomes you want written back. You define how many attempts each contact gets, how far apart, when to leave a voicemail and what it says, and which phone number the calls show so people recognize you.",
      "Automated and AI voice calls in the US are covered by federal consent rules, and several states add their own, including limits on calling hours and how often a person may be called. Your do-not-call list and any internal opt-out list are loaded before the first dial, and the agent honors a stop request on the call itself. Which consent you need for each list is a question for your own counsel. The agent follows the rules you confirm and skips contacts who do not meet them."
    ],
    "measure": [
      "Opt-out requests logged and removed from every list that day",
      "Contacts reached per attempt, by time of day and weekday",
      "Bookings from follow-ups that later showed up or bought",
      "Any call placed outside the hours you set"
    ]
  },
  "appointment-scheduling": {
    "title": "The calendar rules an agent needs before booking",
    "paras": [
      "An answering service that books appointments needs permission to read openings and save a booking. Test a caller in a different time zone. Ask for a slot near closing, move it to another day and compare the time read back with the invitation and the calendar. The old slot should open up again. If all the agent can do is send a request, the caller should hear who will confirm it.",
      "Before kickoff, you give us every appointment type with its length, who can deliver it and where. You tell us the minimum notice for booking and for cancelling, how far ahead people may book, and which slots you hold back for urgent cases or existing clients. You list the questions to ask first, such as whether this is a first visit, and your rules for deposits, late arrivals and repeat no-shows, so the agent offers only times you would accept.",
      "An appointment can reveal more than it seems, such as the service a person booked or where they will be and when. The agent confirms identity before it reads out or changes an existing booking, and it sends reminders only to the contact details on file. If you take deposits, payment goes through the secure method you already use and is never spoken on the call. Any rules on reminder messages and data retention in your field are yours to confirm with your own counsel."
    ],
    "measure": [
      "Bookings later moved by staff because a rule was missing",
      "Reschedules handled on the call instead of left as messages",
      "Double bookings or clashes found on the day",
      "Calendar gaps refilled after a cancellation came in"
    ]
  },
  "lead-qualification": {
    "title": "Turning your sales criteria into questions that sort",
    "paras": [
      "Leads go cold fast. Form fills spike after a campaign launches, a webinar ends or a pricing page gets attention, and the first company to call back often sets the terms. The costliest lead to miss is not the biggest one but the ready one: someone with a budget and a date who simply chose the vendor that answered. Prospects expect a short call that respects their time, questions that make sense for them and a clear reason to take the meeting.",
      "Before kickoff, you give us what makes a lead worth a meeting, written as answers you can hear on a call: team size, budget band, timeline, who signs. You tell us which answers rule a lead out, which send it to nurture and which go straight to a salesperson. You also share the objections your team hears most and the honest replies to them, how leads are assigned by territory or product, and which salesperson calendars the agent may book into.",
      "Qualification is a sales conversation, so the agent states who it is calling for and why at the start. It never presents a price, discount or contract term your team has not approved, and it does not promise what the product can do beyond the answers you supply. Calling people who filled in a form still falls under US consent rules for automated calls, so you decide with your own counsel what your form wording covers before the agent starts dialing."
    ],
    "measure": [
      "Meetings the agent booked that your sales team kept",
      "Leads marked out of fit that sales would have taken",
      "Time between a form fill and the first call",
      "Objections the agent could not answer from your notes"
    ]
  },
  "customer-support": {
    "title": "Teaching the agent your support desk before launch",
    "paras": [
      "Support calls follow your own events. A shipping delay, a billing run, an outage or a product change can fill the line within an hour, and most of those callers want the same answer. The costliest calls to miss are from customers already upset about a first problem, because a second bad experience is often when they leave. Callers expect the agent to know their account, give a straight answer and not make them repeat themselves if a person takes over.",
      "Before kickoff, you give us the help articles that are current and mark the ones that are out of date. You list the changes the agent may make on a call, with limits, such as the size of a credit or how far a date may move. You send your known issues with approved wording, the steps that identify a customer before account details are shared, and the categories and priority your helpdesk uses for each kind of ticket.",
      "A support call often touches personal data, so the agent shares account details only after the checks you define. It does not admit fault, promise compensation or describe a defect beyond your approved wording, because those statements can matter later. Refund and cancellation rights vary by state and by product, and your policies on them are set with your own counsel. If calls are recorded for quality, the greeting tells callers so in the words you choose."
    ],
    "measure": [
      "Tickets reopened after the agent marked them resolved",
      "Calls where a help article gave a wrong or stale answer",
      "Transfers that arrived with the right category and priority",
      "Changes made on calls that stayed inside your limits"
    ]
  },
  "after-hours": {
    "title": "Setting the night rules before the office closes",
    "paras": [
      "After-hours calls are few but heavy. The quiet stretch after closing hides the calls that matter most: a burst pipe, a patient in pain, a tenant locked out, a customer who can only phone at night. Weekend and holiday mornings often bring the backlog of people who waited. The costliest miss is a true emergency that went to voicemail. The next costliest is waking your on-call person for something that could have waited until eight.",
      "Before kickoff, you give us the exact hours the agent covers, including holidays and early closes. You write the emergency list as plain tests, such as water still running or no heat in freezing weather, and what the agent says when a call falls just short of them. You give us the on-call rota with phone numbers, the order to try them, how long to wait for each, and what happens if nobody answers in that time.",
      "At night the agent may be the only voice a caller hears, so it says plainly what it can and cannot do. It never tells someone a situation is safe, and for any danger to life or health it tells the caller to contact emergency services first. What your field requires of after-hours cover, such as reaching a licensed person within a set time, is for you to decide with your own counsel. The agent follows the rota and records every transfer attempt."
    ],
    "measure": [
      "On-call transfers that turned out to be true emergencies",
      "Emergencies that waited for morning when they should not have",
      "Overnight bookings that held once your team arrived",
      "Transfer attempts that failed because nobody on the rota answered"
    ]
  }
};
