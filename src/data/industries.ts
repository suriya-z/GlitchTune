export interface TranscriptLine {
  role: 'ai' | 'user';
  text: string;
}

export interface Industry {
  slug: string;
  title: string;
  metric: string;
  punch: string;
  transcript: TranscriptLine[];
}

export const industries: Industry[] = [
  {
    slug: 'callcenter', title: 'Call Centers', metric: '80%', punch: 'first-call resolution',
    transcript: [
      { role: 'ai', text: 'Hi, I see your order #4821 was delayed. Let me fix that right now.' },
      { role: 'user', text: 'Yes, it was supposed to arrive yesterday.' },
      { role: 'ai', text: "Done — reshipped with priority. You'll have it by tomorrow 9 AM." },
    ],
  },
  {
    slug: 'healthcare', title: 'Healthcare', metric: '3x', punch: 'fewer no-shows',
    transcript: [
      { role: 'ai', text: 'Hi Sarah, this is a reminder about your appointment tomorrow at 2 PM with Dr. Chen.' },
      { role: 'user', text: 'Oh right, can I reschedule to Thursday?' },
      { role: 'ai', text: 'Thursday 3 PM is open. Confirmed and added to your calendar.' },
    ],
  },
  {
    slug: 'ecommerce', title: 'E-Commerce', metric: '40%', punch: 'cost obliterated',
    transcript: [
      { role: 'ai', text: 'I found 3 options matching your search. The top-rated one is on sale today.' },
      { role: 'user', text: 'Add it to my cart with the blue color.' },
      { role: 'ai', text: 'Added. Applied your loyalty discount — saved $24. Ready to checkout?' },
    ],
  },
  {
    slug: 'gaming', title: 'Gaming', metric: '10x', punch: 'player engagement',
    transcript: [
      { role: 'ai', text: 'Your guild raid starts in 10 minutes. Want me to notify your party?' },
      { role: 'user', text: 'Yes, and check if anyone needs healing potions.' },
      { role: 'ai', text: 'Notified 5 members. Two need potions — sent from your inventory.' },
    ],
  },
  {
    slug: 'realestate', title: 'Real Estate', metric: '65%', punch: 'leads qualified',
    transcript: [
      { role: 'ai', text: 'I have 4 listings matching your criteria in Westside under $800K.' },
      { role: 'user', text: 'Any with a backyard and garage?' },
      { role: 'ai', text: "Two match. I've scheduled viewings for Saturday — check your email." },
    ],
  },
  {
    slug: 'education', title: 'Education', metric: '2.5x', punch: 'engagement lift',
    transcript: [
      { role: 'ai', text: 'You scored 85% on Chapter 4. Want to review the questions you missed?' },
      { role: 'user', text: 'Yeah, especially the calculus ones.' },
      { role: 'ai', text: "Here's a personalized practice set. I'll quiz you again in 2 days." },
    ],
  },
  {
    slug: 'travel', title: 'Travel', metric: '90%', punch: 'faster resolution',
    transcript: [
      { role: 'ai', text: 'Your flight UA442 is delayed 2 hours. I found an alternative departing in 40 min.' },
      { role: 'user', text: 'Book it, same class.' },
      { role: 'ai', text: 'Rebooked on UA510, Gate B12. Boarding pass sent to your phone.' },
    ],
  },
  {
    slug: 'restaurants', title: 'Restaurants', metric: '35%', punch: 'larger orders',
    transcript: [
      { role: 'ai', text: 'Welcome back! Your usual — spicy salmon roll with miso soup?' },
      { role: 'user', text: 'Yes, and add the new truffle edamame.' },
      { role: 'ai', text: 'Great choice. Order placed — ready in 18 minutes for pickup.' },
    ],
  },
  {
    slug: 'automotive', title: 'Automotive', metric: '50%', punch: 'more bookings',
    transcript: [
      { role: 'ai', text: "Your car's service is due. I have openings Tuesday and Thursday morning." },
      { role: 'user', text: 'Thursday works. Is the loaner available?' },
      { role: 'ai', text: 'Booked Thursday 8 AM with loaner reserved. See you then.' },
    ],
  },
  {
    slug: 'finance', title: 'Finance', metric: '70%', punch: 'calls contained',
    transcript: [
      { role: 'ai', text: 'I noticed an unusual $3,200 charge on your account. Was this you?' },
      { role: 'user', text: "No, that's not mine. Block it." },
      { role: 'ai', text: "Card frozen, charge disputed, new card shipping overnight. You're protected." },
    ],
  },
  {
    slug: 'hospitality', title: 'Hospitality', metric: '4.8★', punch: 'guest rating',
    transcript: [
      { role: 'ai', text: 'Good evening, Mr. Park. Your room is ready — upgraded to ocean view.' },
      { role: 'user', text: 'Wonderful. Can I get late checkout Sunday?' },
      { role: 'ai', text: 'Done, checkout extended to 2 PM. Spa menu sent to your room tablet.' },
    ],
  },
  {
    slug: 'recruiting', title: 'Recruiting', metric: '60%', punch: 'time reclaimed',
    transcript: [
      { role: 'ai', text: 'I screened 47 applicants. 8 match your senior React role perfectly.' },
      { role: 'user', text: 'Show me the top 3 with availability this week.' },
      { role: 'ai', text: 'Here they are. Interview slots sent — 2 already confirmed.' },
    ],
  },
];
