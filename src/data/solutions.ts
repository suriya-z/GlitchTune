// What each solution page says. Every page has the same parts: the calls on that line, one call
// from start to finish with what it left in the client's systems, the hand-off rule and two
// questions of its own. Capabilities named here are the ones the rest of the site already states
// (FAQ, plans, service pages); nothing here is a measured result.
import { solutionLinks, type SolutionLink } from './solutionLinks';
import { guides, type Guide } from './solutionGuides';

type Detail = {
  seoTitle?: string;
  /** the page's h1 */
  title: string;
  lead: string;
  /** heading over the four tiles */
  callsTitle: string;
  calls: [label: string, text: string][];
  /** the name of the line the sample call comes in on */
  desk: string;
  talk: [who: 'agent' | 'caller', text: string][];
  /** what the call left behind: the system, and what changed in it */
  done: [system: string, change: string][];
  handoff: string;
  faq: [q: string, a: string][];
  /** practice software the page names: what connecting to it really takes */
  systems?: { title: string; lead: string; items: [name: string, how: string][]; note: string };
};
export type Solution = SolutionLink & Detail & { guide: Guide };

const detail: Record<string, Detail> = {
  'overflow-call-answering': {
    title: 'Overflow call answering service',
    seoTitle: 'AI Overflow Answering Service for Missed Calls',
    lead: 'Your team gets the first chance to answer. When the line is busy or nobody picks up, an AI receptionist takes the call, books a slot or sends a message.',
    callsTitle: 'When your team is busy',
    calls: [
      ['Two calls at once', 'Your receptionist stays with the first caller. A busy-line rule sends the next call to the agent.'],
      ['Nobody picks up', 'Set a ring limit with your phone provider. Test that the call forwards before voicemail takes it.'],
      ['A new booking', 'The agent checks your connected calendar and confirms an open time. If it cannot verify a slot, your team gets a request.'],
      ['A caller needs help', 'Name a separate person or extension for transfers so a call never has to start again at the busy desk.'],
    ],
    desk: 'Overflow line',
    talk: [
      ['agent', 'Hi, I’m the AI assistant. The office is on another call. How can I help?'],
      ['caller', 'Can I get a window estimate on Friday? My ZIP code is 30306.'],
      ['agent', 'We cover your ZIP code. I have Friday at 10 AM for an estimate. Does that work?'],
      ['caller', 'Yes, please text me the details.'],
      ['agent', 'You’re booked for Friday at 10. I’ve sent your confirmation.'],
    ],
    done: [
      ['Calendar', 'Estimate, Fri 10 AM'],
      ['Text message', 'Confirmation sent'],
      ['Office', 'Call summary sent'],
    ],
    handoff: 'For a disputed bill or a request to speak to a person, use your designated backup. Agree on a callback message if that person is unavailable.',
    faq: [
      ['Do we have to change numbers?', 'You keep your business number. Check which busy and no-answer forwarding rules your provider supports. Save the original settings so you can restore them and test the line afterward.'],
      ['Is overflow the same as after-hours coverage?', 'Overflow depends on whether someone answers during your working day. After-hours coverage follows your opening hours. Test the rule that matches when you actually miss calls.'],
      ['Who takes a live transfer?', 'Someone on your team. If you need a supplier to provide a human receptionist for every call, choose a staffed answering service.'],
    ],
  },
  healthcare: {
    title: 'AI receptionist for medical offices',
    lead: 'An agent that answers the clinic phone, books and moves visits, and reminds patients the day before. Each change lands in your calendar during the call.',
    callsTitle: 'The calls a clinic gets',
    calls: [
      ['Book a visit', 'New and returning patients get a slot that fits the provider, the visit type and their week.'],
      ['Reschedule or cancel', 'The agent moves the visit and frees the old slot for the next caller.'],
      ['Reminders', 'It calls patients about tomorrow’s visit and moves the ones who cannot come.'],
      ['Front desk questions', 'Hours, directions, parking, insurance accepted and how to prepare for a visit.'],
    ],
    desk: 'Clinic line',
    talk: [
      ['agent', 'Hi Sarah, this is a reminder about your appointment tomorrow at 2 PM with Dr. Chen.'],
      ['caller', 'Oh right, can I reschedule to Thursday?'],
      ['agent', 'Thursday at 3 PM is open. You are confirmed, and I have sent you a text with the details.'],
    ],
    done: [
      ['Calendar', 'Visit moved to Thu, 3 PM'],
      ['Text message', 'Confirmation sent'],
      ['Old slot', 'Open for booking'],
    ],
    handoff: 'Clinical questions, symptoms and anything urgent go to your staff, with the conversation so far.',
    faq: [
      ['Is the agent HIPAA compliant?', 'That depends on how the deployment is set up and on the agreements in place. Before launch we review your HIPAA requirements with you, including whether you need a Business Associate Agreement. Patient information is encrypted at rest and in transit.'],
      ['Does the agent give medical advice?', 'No. It books, moves and reminds, and answers front desk questions. Clinical questions go to your staff under the escalation rules you set.'],
    ],
  },
  dental: {
    title: 'AI receptionist for dental offices',
    lead: 'An agent that answers the practice phone, books cleanings and new-patient exams, calls patients due for recall and gets dental emergencies to a person fast.',
    callsTitle: 'The calls a dental practice gets',
    calls: [
      ['New patients', 'Name, contact details, insurance carrier and the reason for the visit, then the first open exam slot.'],
      ['Cleanings and recalls', 'It calls patients who are due and books them while they are on the line.'],
      ['Moves and cancellations', 'The visit moves to a time that suits the patient and the old chair time opens up again.'],
      ['Front desk questions', 'Hours, location, parking, the insurance plans you accept and what to bring.'],
    ],
    desk: 'Practice line',
    talk: [
      ['agent', 'Hi Daniel, this is Bright Smile Dental. You are due for your six-month cleaning. Can I find you a time?'],
      ['caller', 'Sure. Anything early next week?'],
      ['agent', 'Tuesday at 9 AM with Maria is open. You are booked, and I have texted you the details.'],
    ],
    done: [
      ['Schedule', 'Cleaning, Tue 9 AM'],
      ['Recall list', 'Marked as booked'],
      ['Text message', 'Confirmation sent'],
    ],
    handoff: 'Pain, swelling, bleeding, a knocked-out tooth and any clinical question go straight to your team or the dentist on call.',
    faq: [
      ['Does it work with Dentrix, Open Dental or Eaglesoft?', 'It depends on the system and your setup. Open Dental has a documented API. Dentrix connects through Henry Schein One’s partner programs. Eaglesoft has no public API. We check your own system before you sign anything, and if a direct link is not possible the agent sends booking requests to your front desk to confirm.'],
      ['Can it answer insurance questions?', 'It can tell callers which plans you accept and take down their carrier and member details. Coverage and cost questions for a specific treatment go to your team.'],
    ],
    systems: {
      title: 'Your practice software',
      lead: 'What connecting the agent to each system really takes. We only call a system connected once it works with your own practice’s schedule.',
      items: [
        ['Open Dental', 'Open Dental publishes an API for approved developers. Once your office turns on API access, the agent can read open slots and book appointments into your schedule.'],
        ['Dentrix', 'Henry Schein One opens Dentrix to outside software through its partner programs: the Dentrix Developer Program for Dentrix, and API Exchange for Dentrix Ascend. What the agent can do depends on your edition and on approval, so we confirm it with you first.'],
        ['Eaglesoft', 'Patterson does not publish an open API for Eaglesoft. Whether the agent can write to your schedule depends on your version and how it is hosted. We check that before we quote.'],
      ],
      note: 'If a direct connection is not possible, the agent takes the booking request with the patient’s preferred times and sends it to your front desk, and tells the patient the practice will confirm.',
    },
  },
  'real-estate': {
    title: 'AI receptionist for real estate agents',
    lead: 'An AI receptionist for real estate agents and property managers. It picks up every enquiry, asks about budget and area, and books the viewing.',
    callsTitle: 'The calls an agency gets',
    calls: [
      ['Property enquiries', 'Price, size, location and availability, answered from your listings.'],
      ['Viewings', 'It offers the open times and books the viewing in the agent’s calendar.'],
      ['Buyer qualification', 'Budget, area and timing are asked on the call and written into the lead.'],
      ['Follow-up calls', 'The agent rings back people who enquired and never booked.'],
    ],
    desk: 'Agency line',
    talk: [
      ['agent', 'I have 4 listings matching your criteria in Westside under $800K.'],
      ['caller', 'Any with a backyard and garage?'],
      ['agent', 'Two match. I have scheduled both viewings for Saturday, and the details are in your email.'],
    ],
    done: [
      ['Calendar', 'Two viewings, Saturday'],
      ['CRM', 'Lead saved with notes'],
      ['Email', 'Viewing details sent'],
    ],
    handoff: 'Offers, negotiations and contract questions go to the listing agent, with the notes from the call.',
    faq: [
      ['Where do the listing details come from?', 'From your own listings. If your listing system or CRM has an API, we connect the agent to it, so it answers from current data.'],
      ['Can it call back old enquiries?', 'Yes. On plans with an outbound agent it rings people who enquired and never booked, and books the viewing if they are still looking.'],
    ],
  },
  restaurants: {
    title: 'AI voice agents for restaurants',
    lead: 'An agent that takes phone orders and table bookings through the rush, so nobody leaves the pass to answer the phone.',
    callsTitle: 'The calls a restaurant gets',
    calls: [
      ['Phone orders', 'Regulars get their usual, new callers get the menu, and the order goes to the kitchen.'],
      ['Table bookings', 'Party size, time and special requests, booked while the caller is on the line.'],
      ['Hours and menu', 'Opening times, allergens, parking and today’s specials.'],
      ['Changes', 'Callers move a booking or add to an order without waiting on hold.'],
    ],
    desk: 'Restaurant line',
    talk: [
      ['agent', 'Welcome back! Your usual, spicy salmon roll with miso soup?'],
      ['caller', 'Yes, and add the new truffle edamame.'],
      ['agent', 'Great choice. Your order is placed and will be ready for pickup in 18 minutes.'],
    ],
    done: [
      ['Kitchen', 'Order ticket sent'],
      ['Pickup time', '18 minutes'],
      ['Text message', 'Order confirmed'],
    ],
    handoff: 'Complaints, large events and anything off the menu go to the manager on shift.',
    faq: [
      ['How does the order reach the kitchen?', 'Through the ordering or point-of-sale system you already use. If it has an API, we connect the agent to it.'],
      ['Can it handle the dinner rush?', 'Yes. The agent answers every call on the first ring, however many come in together, so callers do not wait on hold.'],
    ],
  },
  automotive: {
    title: 'AI voice agents for automotive',
    seoTitle: 'Automotive Answering Service for Auto Repair Shops',
    lead: 'An AI receptionist for auto repair shops. Book service visits and check how calls route across locations, from the first ring to a confirmed bay.',
    callsTitle: 'Calls to a repair shop or dealership',
    calls: [
      ['Service booking', 'It offers the open mornings and books the bay.'],
      ['Service reminders', 'The agent rings customers whose service is due and books them in the same call.'],
      ['Test drives', 'A model, a day and a time, booked with the right salesperson.'],
      ['Status calls', 'Whether the car is ready, answered without pulling an advisor off the floor.'],
    ],
    desk: 'Service desk',
    talk: [
      ['agent', 'Your car’s service is due. I have openings Tuesday and Thursday morning.'],
      ['caller', 'Thursday works. Is the loaner available?'],
      ['agent', 'You are booked for Thursday at 8 AM with a loaner reserved. See you then.'],
    ],
    done: [
      ['Workshop calendar', 'Thu, 8 AM booked'],
      ['Loaner car', 'Reserved'],
      ['Text message', 'Confirmation sent'],
    ],
    handoff: 'Repair quotes, warranty disputes and trade-in prices go to an advisor.',
    faq: [
      ['Can it call customers when service is due?', 'Yes. On plans with an outbound agent it works through your list, offers the open slots and books the visit.'],
      ['How do we test more than one location?', 'Give us a calendar and service list for each shop. Check that the agent confirms the branch before booking. If software access is limited, agree on who confirms the request.'],
    ],
  },
  hospitality: {
    title: 'AI voice agents for travel and hospitality',
    lead: 'An agent for hotels, guesthouses and travel desks. It takes reservations, answers guest requests and handles changes at any hour.',
    callsTitle: 'The calls a front desk gets',
    calls: [
      ['Reservations', 'Dates, room type and guests, booked on the call.'],
      ['Guest requests', 'Late checkout, extra towels, a table for dinner.'],
      ['Changes and cancellations', 'The agent moves the stay or the trip and confirms the new details.'],
      ['Before arrival', 'Check-in times, parking, directions and what is included.'],
    ],
    desk: 'Front desk',
    talk: [
      ['agent', 'Good evening, Mr. Park. Your room is ready, upgraded to ocean view.'],
      ['caller', 'Wonderful. Can I get late checkout Sunday?'],
      ['agent', 'Done, checkout is extended to 2 PM.'],
    ],
    done: [
      ['Reservation', 'Checkout moved to 2 PM'],
      ['Housekeeping', 'Room schedule updated'],
      ['Guest record', 'Request noted'],
    ],
    handoff: 'Complaints, refunds and group bookings go to the duty manager.',
    faq: [
      ['Does it work at night?', 'Yes. The agent answers at 3 AM, on weekends and on holidays, the same way it does at noon.'],
      ['Does it connect to my booking system?', 'If your booking or property system has an API, we connect the agent to it, so it reads availability and writes reservations.'],
    ],
  },
  'financial-services': {
    title: 'AI voice agents for financial services',
    lead: 'An agent for lenders, advisors and banks. It answers routine calls, books advisor meetings and hands sensitive requests to your team.',
    callsTitle: 'The calls a finance team gets',
    calls: [
      ['Routine questions', 'Opening hours, fees and which documents to bring.'],
      ['Application status', 'Where a loan or account application stands and what is still missing.'],
      ['Advisor meetings', 'The agent books the meeting with the right advisor.'],
      ['Payment reminders', 'A polite call before the due date, with the options you allow.'],
    ],
    desk: 'Service line',
    talk: [
      ['caller', 'I sent my loan documents last week. Has anything happened?'],
      ['agent', 'Your application is in review, and one document is missing: last month’s pay slip. Shall I text you a link to upload it?'],
      ['caller', 'Yes please.'],
      ['agent', 'Sent. I have also noted this call on your application.'],
    ],
    done: [
      ['Application', 'Call noted'],
      ['Text message', 'Upload link sent'],
      ['Task list', 'Missing pay slip flagged'],
    ],
    handoff: 'Advice, disputes and anything beyond the identity checks you allow go to a licensed person.',
    faq: [
      ['Is caller data secure?', 'Yes. Data is encrypted at rest and in transit, recordings and transcripts are stored in isolated environments with configurable retention, and your data is never used to train models for other customers.'],
      ['Does the agent give financial advice?', 'No. It answers routine questions, books meetings and makes reminder calls. Advice goes to your team under the escalation rules you set.'],
    ],
  },
  insurance: {
    title: 'AI voice agents for insurance',
    lead: 'An agent for brokers and insurers. It starts quotes, logs new claims and tells callers where their claim stands.',
    callsTitle: 'The calls a broker gets',
    calls: [
      ['Quote requests', 'The agent collects the details a quote needs and passes them to a broker.'],
      ['First notice of loss', 'What happened, when and where, logged while the caller remembers it.'],
      ['Claim status', 'Where the claim stands and what is still needed.'],
      ['Renewals', 'A call before the policy lapses, with a meeting booked if the client wants one.'],
    ],
    desk: 'Claims line',
    talk: [
      ['caller', 'Someone backed into my car this morning.'],
      ['agent', 'I am sorry to hear that. Is everyone all right, and is the car safe to drive?'],
      ['caller', 'Yes, it is only the bumper.'],
      ['agent', 'Good. I have opened a claim with the time and place and passed it to an adjuster, who will call you back.'],
    ],
    done: [
      ['Claims system', 'New claim opened'],
      ['Adjuster', 'Call-back assigned'],
      ['Text message', 'Claim number sent'],
    ],
    handoff: 'Coverage decisions, disputes and injuries go to a licensed person at once.',
    faq: [
      ['Can it log a claim outside office hours?', 'Yes. The agent answers at any hour, takes the details and opens the claim in your system, so your team starts the morning with it on file.'],
      ['Does it sell policies?', 'No. It collects what a quote needs and books the call with a broker. Advice and binding cover stay with your licensed staff.'],
    ],
  },
  retail: {
    title: 'AI voice agents for retail and e-commerce',
    lead: 'An agent that answers the questions that fill a support line: where is my order, can I return it, is it in stock.',
    callsTitle: 'The calls a shop gets',
    calls: [
      ['Order status', 'Where the parcel is and when it arrives.'],
      ['Returns and exchanges', 'The agent starts the return and sends the label.'],
      ['Stock and products', 'Sizes, availability and store hours.'],
      ['Delivery problems', 'A late or missing parcel is reshipped or passed to your team.'],
    ],
    desk: 'Support line',
    talk: [
      ['agent', 'Hi, I see your order 4821 was delayed. Let me fix that right now.'],
      ['caller', 'Yes, it was supposed to arrive yesterday.'],
      ['agent', 'Done. It is reshipped with priority and will reach you tomorrow by 9 AM.'],
    ],
    done: [
      ['Order system', 'Order reshipped'],
      ['Helpdesk', 'Ticket closed with notes'],
      ['Email', 'New tracking sent'],
    ],
    handoff: 'Refunds above your limit, damaged goods and upset customers go to a person.',
    faq: [
      ['Does it see my orders?', 'Yes, once connected. The agent reads order and tracking data from your shop system through its API.'],
      ['Can it take calls during a sale?', 'Yes. Call volume does not change how fast it answers, so a peak does not turn into a hold queue.'],
    ],
  },
  plumbing: {
    title: 'AI receptionist for plumbers',
    seoTitle: 'Plumbing Answering Service with Scheduling',
    lead: 'A plumbing answering service for busy crews. Your AI receptionist checks the ZIP code, books open visit windows and routes urgent calls to the plumber on duty.',
    callsTitle: 'The calls a plumbing company gets',
    calls: [
      ['Emergencies', 'Burst pipes, sewage backing up, no water. Sorted by the questions you write and sent to the plumber on call.'],
      ['New jobs', 'What is wrong, where, and since when. Booked into the next open visit window.'],
      ['After-hours calls', 'Answered on the first ring at 2 AM. Routine jobs are booked for the morning.'],
      ['Estimates', 'The details you need to price a water heater, a repipe or a bathroom, collected on the call.'],
    ],
    desk: 'Plumbing line',
    talk: [
      ['caller', 'I need a plumber for a slow kitchen drain. My ZIP code is 30306.'],
      ['agent', 'We cover that area. Is anything overflowing, or is the sink draining slowly?'],
      ['caller', 'Just slowly. Please book the first opening tomorrow morning.'],
      ['agent', 'You’re booked for tomorrow, 7 to 9 AM. I’ve sent the visit window by text.'],
    ],
    done: [
      ['Job board', 'Drain, tomorrow 7 to 9 AM'],
      ['Message to owner', 'Drain job and ZIP sent'],
      ['Text message', 'Visit window sent'],
    ],
    handoff: 'Active flooding, sewage, a gas smell and anything unsafe are transferred to the plumber on call at once.',
    faq: [
      ['Can the answering service schedule plumbing jobs?', 'Yes, with calendar access. Give us your ZIP codes, job types and visit lengths. The AI receptionist checks those rules before offering a window. A leak that meets your urgent criteria goes to your plumber instead.'],
      ['Does it work with ServiceTitan, Jobber or Housecall Pro?', 'Your account must allow the agent to read availability and create the job. We check access before you commit. If the connection cannot save a booking, your dispatcher receives a request by text or email and confirms it. Compare that workflow with your platform’s own answering option.'],
      ['Can it tell an emergency from a job that can wait?', 'It asks the questions you give it, such as whether water is still running and whether the main valve is off, and follows your rule for each answer. It does not diagnose, and it does not talk callers through repairs.'],
    ],
  },
  hvac: {
    title: 'AI receptionist for HVAC companies',
    seoTitle: 'HVAC Answering Service for After-Hours Calls',
    lead: 'An HVAC answering service for nights, weekends and peak season. Your AI receptionist books routine visits and routes urgent calls to your on-call technician.',
    callsTitle: 'The calls an HVAC company gets',
    calls: [
      ['No heat, no cooling', 'Sorted by your rules: who is in the home, how cold or hot it is, and whether it can wait until morning.'],
      ['Service and repair', 'The system, the symptom and the address, booked into the next open visit window.'],
      ['Maintenance visits', 'Tune-ups booked, moved or cancelled without a call back from the office.'],
      ['Replacement quotes', 'The details your estimator needs, collected on the call and passed on.'],
    ],
    desk: 'HVAC line',
    talk: [
      ['caller', 'Our furnace stopped working and it is freezing in here.'],
      ['agent', 'I am sorry. Is anyone in the home elderly, unwell or under two years old?'],
      ['caller', 'My mother is 84 and she lives with us.'],
      ['agent', 'Then this goes to our technician on call now. Please stay on the line while I connect you.'],
    ],
    done: [
      ['On-call technician', 'Call transferred with notes'],
      ['Job board', 'No heat, priority'],
      ['Message to owner', 'Transcript sent'],
    ],
    handoff: 'A gas or burning smell, a carbon monoxide alarm and the no-heat or no-cool cases you define are transferred to the technician on call at once.',
    faq: [
      ['Who answers after hours for my HVAC company?', 'An AI receptionist takes the call. It can book a tune-up for your next opening or transfer a no-heat call under your rules. Your technician handles the live transfer. Choose a staffed service if every caller needs a person.'],
      ['Does it work with ServiceTitan, Jobber or Housecall Pro?', 'We check your account and booking permissions first. Ask for a test that respects technician availability and after-hours limits. Without direct access, the agent sends the request to your dispatcher by text or email for confirmation.'],
      ['How do I compare HVAC answering services?', 'Test three peak-season calls with each provider. Ask for a weekend repair outside your service area, a tune-up on a full day and an urgent transfer. Check the calendar and who actually picked up.'],
    ],
  },
  'home-services': {
    title: 'AI receptionist for home service businesses',
    seoTitle: 'AI Receptionist for Home Services',
    lead: 'An AI receptionist for electricians, roofers and cleaning crews. It checks your service area, books estimates and passes urgent calls to your on-call team.',
    callsTitle: 'The calls a service business gets',
    calls: [
      ['New jobs', 'What is wrong, where, and when someone can come.'],
      ['Emergencies', 'A burst pipe at night reaches the technician on call.'],
      ['Visit windows', 'Customers confirm, move or cancel a visit.'],
      ['Estimates', 'The agent collects what you need to price the job.'],
    ],
    desk: 'Dispatch line',
    talk: [
      ['caller', 'My water heater is leaking all over the garage.'],
      ['agent', 'I can help with that. Have you been able to turn the water off?'],
      ['caller', 'Yes, I turned it off.'],
      ['agent', 'Good. A technician can be with you between 2 and 4 PM today. It is booked, and the details are on your phone.'],
    ],
    done: [
      ['Job board', 'New job, today 2 to 4 PM'],
      ['Technician', 'Assigned with notes'],
      ['Text message', 'Visit window sent'],
    ],
    handoff: 'Gas leaks, flooding and anything unsafe are transferred to the person on call at once.',
    faq: [
      ['What happens with a call at 2 AM?', 'The agent answers it. Routine jobs are booked for the next day, and the emergencies you define are transferred to the person on call.'],
      ['Can it quote prices?', 'It can read out the fixed prices you give it. For anything else it collects the details and your team sends the estimate.'],
    ],
  },
  legal: {
    title: 'AI receptionist for law firms',
    seoTitle: 'Law Firm AI Receptionist for Client Intake',
    lead: 'Screen new enquiries, route urgent calls to your legal team and book consultations. Test after-hours intake with your firm’s own questions.',
    callsTitle: 'The calls a law firm gets',
    calls: [
      ['New client intake', 'The matter, the parties and the deadline, asked in order and written down.'],
      ['Consultations', 'Booked with the lawyer who handles that kind of matter.'],
      ['Existing clients', 'Messages reach the right lawyer or paralegal with the details.'],
      ['Front desk questions', 'Office hours, directions and which documents to bring.'],
    ],
    desk: 'Intake line',
    talk: [
      ['caller', 'I was let go last week and I do not think it was legal.'],
      ['agent', 'I am sorry. I can book you a consultation with an employment lawyer. When did it happen, and do you have your contract?'],
      ['caller', 'Last Friday, and yes.'],
      ['agent', 'Thank you. You are booked for Wednesday at 10 AM. Please bring the contract and the termination letter.'],
    ],
    done: [
      ['Intake form', 'Matter and dates recorded'],
      ['Calendar', 'Consultation, Wed 10 AM'],
      ['Email', 'Document list sent'],
    ],
    handoff: 'Legal questions, urgent deadlines and existing matters go to a lawyer or paralegal.',
    faq: [
      ['Does the agent give legal advice?', 'No. It asks the intake questions you write, books the consultation and takes messages. Advice stays with your lawyers.'],
      ['Can it screen for the matters we take?', 'Yes. You decide which matters the firm takes, and the agent asks the questions that sort a call before it reaches a lawyer.'],
    ],
  },
  recruiting: {
    title: 'AI voice agents for recruiting',
    lead: 'An agent that calls applicants, asks the screening questions and books the interviews, so recruiters spend their time on the shortlist.',
    callsTitle: 'The calls a recruiter makes',
    calls: [
      ['Phone screens', 'Availability, experience and pay expectations, asked the same way every time.'],
      ['Interview booking', 'The agent finds a time that suits the candidate and the hiring manager.'],
      ['Reminders', 'A call before the interview, and a new time if the candidate cannot make it.'],
      ['Candidate questions', 'Location, shifts, start date and the next step.'],
    ],
    desk: 'Hiring line',
    talk: [
      ['agent', 'Hi Maya, I am calling about your application for the warehouse supervisor role. Are you available for evening shifts?'],
      ['caller', 'Evenings are fine. I can start in two weeks.'],
      ['agent', 'Thank you. The next step is an interview. Does Tuesday at 11 AM suit you?'],
      ['caller', 'Yes.'],
    ],
    done: [
      ['Applicant tracking', 'Screening answers saved'],
      ['Calendar', 'Interview, Tue 11 AM'],
      ['Email', 'Invite sent to both sides'],
    ],
    handoff: 'Salary negotiation, offers and anything sensitive go to a recruiter.',
    faq: [
      ['Does it decide who gets hired?', 'No. It asks your screening questions, records the answers and books interviews for candidates who meet the criteria you set. Hiring decisions stay with your team.'],
      ['Can it work through a long list?', 'Yes. An outbound agent calls through your applicant list and books interviews as it goes.'],
    ],
  },
  logistics: {
    title: 'AI voice agents for logistics',
    lead: 'An agent for carriers and delivery teams. It tells callers where the shipment is, rebooks missed deliveries and confirms pickup slots.',
    callsTitle: 'The calls a dispatcher gets',
    calls: [
      ['Shipment status', 'Where it is and when it arrives, read from your tracking.'],
      ['Missed deliveries', 'A new day and time window, booked on the call.'],
      ['Pickup slots', 'Drivers and customers confirm or move a pickup.'],
      ['Delivery notices', 'The agent calls ahead when a delivery is on its way.'],
    ],
    desk: 'Dispatch line',
    talk: [
      ['agent', 'Great news: your shipment has cleared customs and is on its way to the distribution center.'],
      ['caller', 'When will it get here?'],
      ['agent', 'Delivery is expected within 2 business days. Would you like a text when it leaves the center?'],
      ['caller', 'Yes please.'],
    ],
    done: [
      ['Tracking', 'Status read to the caller'],
      ['Text alert', 'Set for departure'],
      ['Shipment record', 'Call noted'],
    ],
    handoff: 'Damaged freight, customs problems and claims go to a dispatcher.',
    faq: [
      ['Does it read live tracking?', 'Yes, once connected. If your tracking or transport system has an API, the agent reads status from it on the call.'],
      ['Can it call customers before a delivery?', 'Yes. An outbound agent calls ahead with the time window and rebooks if nobody will be there.'],
    ],
  },

  'inbound-calls': {
    title: 'AI voice agents for inbound calls',
    seoTitle: 'AI Phone Answering Service for Small Business',
    lead: 'An inbound AI voice agent answers your business number, books appointments and takes messages. Calls that need a person reach your team with notes.',
    callsTitle: 'What the agent does with a call',
    calls: [
      ['Answers', 'First ring, any hour, however many calls arrive together.'],
      ['Understands', 'The caller says what they need in their own words. No menu, no keypad.'],
      ['Handles', 'It books, answers, takes the order or logs the request in your systems.'],
      ['Hands over', 'Calls that need a person are transferred with the conversation so far.'],
    ],
    desk: 'Main line',
    talk: [
      ['caller', 'Hi, I need to move my appointment, and is there parking?'],
      ['agent', 'Of course. I can move it to Thursday at 3 PM, and parking is free behind the building.'],
      ['caller', 'Perfect.'],
      ['agent', 'Done. I have sent you a text with the new time.'],
    ],
    done: [
      ['Calendar', 'Appointment moved'],
      ['Text message', 'New time sent'],
      ['Call log', 'Summary saved'],
    ],
    handoff: 'You set the rules and thresholds. Past them, the call goes to a person with everything said so far.',
    faq: [
      ['Does it replace my phone menu?', 'It can. Callers say what they need and the agent handles or routes the call, so nobody has to press 1 for sales.'],
      ['What if many people call at once?', 'You can route all inbound calls to the agent or let your team answer first. For backup only, check how your phone system handles a busy line and simultaneous calls.'],
    ],
  },
  'outbound-calls': {
    title: 'AI voice agents for outbound calls',
    seoTitle: 'Managed Outbound AI Calls for Leads and Demo Booking',
    lead: 'Follow up with opted-in leads, qualify interest and book demos on your sales calendar. Compare attempts, completed calls and meetings attended.',
    callsTitle: 'The calls it makes',
    calls: [
      ['Reminders', 'Tomorrow’s appointment, a payment due, a service interval.'],
      ['Follow-ups', 'People who enquired and went quiet get a call, and a booking if they are still interested.'],
      ['Call-backs', 'Missed calls are returned so they do not pile up in voicemail.'],
      ['Renewals', 'A call before a contract or policy runs out.'],
    ],
    desk: 'Outbound line',
    talk: [
      ['agent', 'Hi Daniel, you asked about our kitchen fitting last week. Are you still looking?'],
      ['caller', 'Yes, I have just been busy.'],
      ['agent', 'No problem. A designer can visit on Friday at 4 PM to measure up. Shall I book it?'],
      ['caller', 'Go ahead.'],
    ],
    done: [
      ['CRM', 'Lead marked as booked'],
      ['Calendar', 'Visit, Fri 4 PM'],
      ['Text message', 'Details sent'],
    ],
    handoff: 'If the person asks for someone or raises a complaint, the call goes to your team with the notes.',
    faq: [
      ['Which plans include outbound calls?', 'Growth includes outbound calls and CRM sync for $697 a month plus $2,497 setup. Its 4,000 monthly minutes cover inbound and outbound calls together.'],
      ['Where does the call list come from?', 'From your CRM or calendar, or a list you give us. The agent writes each result back, so your team sees who was reached and what was booked.'],
    ],
  },
  'appointment-scheduling': {
    title: 'AI voice agents for appointment scheduling',
    seoTitle: 'AI Answering Service That Books Appointments',
    lead: 'An AI phone agent checks your calendar during the call, books an open slot and sends confirmation. Callers can reschedule or cancel by phone, too.',
    callsTitle: 'What it does with your calendar',
    calls: [
      ['Books', 'It checks real availability and offers times that fit.'],
      ['Moves', 'A caller who cannot come gets a new slot, and the old one opens up.'],
      ['Reminds', 'A call the day before, with a new time for anyone who cannot make it.'],
      ['Confirms', 'A text or email with the time goes out when the call ends.'],
    ],
    desk: 'Booking line',
    talk: [
      ['caller', 'I need a cleaning, some time next week.'],
      ['agent', 'I have Tuesday at 10 AM or Thursday at 2 PM. Which suits you?'],
      ['caller', 'Thursday afternoon.'],
      ['agent', 'You are booked for Thursday at 2 PM with Dr. Martinez. A confirmation text is on its way.'],
    ],
    done: [
      ['Calendar', 'Thu 2 PM, Dr. Martinez'],
      ['Text message', 'Confirmation sent'],
      ['Client record', 'Visit added'],
    ],
    handoff: 'Requests outside your booking rules, such as a double slot or a new kind of client, go to your staff.',
    faq: [
      ['Which calendars does it work with?', 'We work with Google Calendar, Calendly and Acuity. For a custom system, check read and write access first. Without that access the agent can take a request for your staff to confirm.'],
      ['What if the slot disappears during the call?', 'Test this by taking the offered slot from a second calendar. Check that the agent offers another time or passes the request to staff. Only a saved appointment should get a confirmation.'],
    ],
  },
  'lead-qualification': {
    title: 'AI voice agents for lead qualification',
    seoTitle: 'AI Lead Qualification for Inbound Sales Calls',
    lead: 'An AI phone agent asks new callers about budget, timing and fit. It books qualified leads into your calendar and hands exceptions to your sales team.',
    callsTitle: 'What it does with a lead',
    calls: [
      ['Answers', 'A new caller gets a short introduction and a question about what they need.'],
      ['Asks', 'Budget, need, timing and who decides, in a normal conversation.'],
      ['Sorts', 'Each lead is marked by the criteria you set.'],
      ['Books', 'Good fits get a meeting with a salesperson, and the notes go with them.'],
    ],
    desk: 'Sales line',
    talk: [
      ['agent', 'Hi Priya, thanks for asking about our fleet tracking. How many vehicles do you run?'],
      ['caller', 'About forty, across two depots.'],
      ['agent', 'And are you hoping to start this quarter?'],
      ['caller', 'Yes, if the price is right.'],
      ['agent', 'Then a demo is worth your time. I can book you with Sam on Thursday at 11 AM.'],
    ],
    done: [
      ['CRM', 'Lead qualified, notes saved'],
      ['Calendar', 'Demo with Sam, Thu 11 AM'],
      ['Email', 'Invite sent'],
    ],
    handoff: 'A caller who is ready to buy now, or asks for a person, is transferred to sales on the spot.',
    faq: [
      ['Who decides what a good lead is?', 'You do. We turn your criteria into the questions the agent asks and the way it marks each lead.'],
      ['Does the lead reach my CRM?', 'CRM sync starts on Growth. For HubSpot or Salesforce, confirm access to the contact and note fields first. Ask to see the saved record alongside the transcript.'],
    ],
  },
  'customer-support': {
    title: 'AI voice agents for customer support',
    lead: 'An agent that solves the routine calls on your support line and hands the hard ones to your team with the story already written down.',
    callsTitle: 'The calls it takes off your team',
    calls: [
      ['Status questions', 'Orders, bookings, tickets and deliveries.'],
      ['How-to questions', 'Answered from your own help articles.'],
      ['Simple changes', 'An address, a date or a plan, changed on the call.'],
      ['Everything else', 'Logged as a ticket and transferred, with the conversation attached.'],
    ],
    desk: 'Support line',
    talk: [
      ['agent', 'I completely understand your concern about the delivery delay. Let me look into this right away.'],
      ['caller', 'It was meant to come on Monday.'],
      ['agent', 'I can see it is held at the depot. I have booked a new delivery for tomorrow morning and opened a ticket so your case is on file.'],
    ],
    done: [
      ['Helpdesk', 'Ticket opened with notes'],
      ['Delivery', 'Rebooked for tomorrow'],
      ['Email', 'Update sent'],
    ],
    handoff: 'Angry callers, refunds past your limit and anything the agent is unsure about go to a person.',
    faq: [
      ['Where does it get its answers?', 'From your own knowledge base and the systems it is connected to. A question outside them goes to a person.'],
      ['Does it work with my helpdesk?', 'Yes. It connects to the helpdesk your team already uses, such as Zendesk, and writes tickets with the call notes.'],
    ],
  },
  'after-hours': {
    title: 'AI after-hours answering service',
    seoTitle: 'After-Hours Answering Service for Nights & Weekends',
    lead: 'An AI receptionist covers nights, weekends and holidays. It books routine calls for your next opening and transfers urgent calls to the person on duty.',
    callsTitle: 'What happens after closing time',
    calls: [
      ['It answers', 'The same greeting and the same care at 3 AM as at noon.'],
      ['It books', 'Next-day appointments go into the calendar overnight.'],
      ['It sorts urgency', 'The emergencies you define are transferred to the person on call.'],
      ['It takes messages', 'Name, number, reason and urgency, waiting for your team in the morning.'],
    ],
    desk: 'Night line',
    talk: [
      ['caller', 'Sorry to call so late. I have cracked a tooth and I am not sure what to do.'],
      ['agent', 'No need to be sorry. I can get you in first thing: 8 AM tomorrow with Dr. Martinez. Does that work?'],
      ['caller', 'Yes, thank you.'],
      ['agent', 'You are booked. If it gets worse tonight, call back and I will connect you to the dentist on call.'],
    ],
    done: [
      ['Calendar', 'Tomorrow, 8 AM'],
      ['Message', 'Left for the morning team'],
      ['Text message', 'Confirmation sent'],
    ],
    handoff: 'You define what counts as an emergency. Those calls are connected to the person on call.',
    faq: [
      ['Can it cover only nights and weekends?', 'Yes. The agent can take every call or only the hours you choose, such as after closing and on holidays.'],
      ['How does my team hear about the calls?', 'Messages are delivered by email, text or Slack, with the caller’s name, number, reason and urgency.'],
    ],
  },
};

export const solutions: Solution[] = solutionLinks.map((l) => {
  if (!guides[l.slug]) throw new Error(`No guide for solution ${l.slug}`);
  return { ...l, ...detail[l.slug], guide: guides[l.slug] };
});
