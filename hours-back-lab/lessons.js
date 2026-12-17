// Hours Back Lab: course content. Add a lesson by adding an object to LESSONS.
// Block types: text, points, cards, bars, video, tip, quiz.
export const MODULES = [
  { n: 1, title: 'Start Here', open: true },
  { n: 2, title: 'Find the Problem', open: true },
  { n: 3, title: 'Build the Fix', open: false },
  { n: 4, title: 'Make It Bulletproof', open: false },
  { n: 5, title: 'Price It', open: false },
  { n: 6, title: 'Find and Close Clients', open: false },
  { n: 7, title: 'Deliver and Keep Clients', open: false }
];

export const LESSONS = [
  {
    id: 'm1-welcome', module: 1, title: 'Welcome to Hours Back', minutes: 6,
    blocks: [
      { type: 'video', label: "Harvey's story", note: 'Origin story video coming soon.' },
      { type: 'text', title: 'What this course is', body: "Every business is wasting hours on jobs a computer could do. This course teaches you to spot those jobs, build the fix and get paid for it. It works on other people's businesses and on your own." },
      { type: 'points', title: 'How it works', items: ['Find the problem: the Hours Audit', 'Build the fix with AI tools', 'Make it reliable', 'Price it on value', 'Find clients and close them', 'Deliver and keep them'] },
      { type: 'tip', body: 'Keep notes in your own notebook or Google Doc. Writing it yourself is what makes it stick.' },
      { type: 'quiz', questions: [
        { q: 'What does this course teach first?', opts: ['Which tools to buy', 'How to spot what is wasting a business\'s time', 'How to code an app'], ans: 1, why: 'The skill is finding the problem. Tools change; the method doesn\'t.' },
        { q: 'Who can use the method?', opts: ['Only people selling to businesses', 'Only business owners', 'Both'], ans: 2, why: 'Sellers use it on other businesses, owners use it on their own.' }
      ] }
    ]
  },
  {
    id: 'm1-mindset', module: 1, title: 'Earn off your skills, not your time', minutes: 5,
    blocks: [
      { type: 'text', title: 'The idea', body: "Most people swap hours for money. Same hours, same pay, however good they are. An automation keeps working when you're not there, so the value comes from what you can do, not how long you're there." },
      { type: 'cards', items: [['Saved 1 hour a day', 'An automatic map maker on the doors'], ['Another hour a day', 'Team meetings that set themselves up'], ['10 hours a week', 'From two small automations']] },
      { type: 'text', title: 'Honest bit', body: "Nobody can promise you results. You're the one who has to take the steps. This course points you in the right direction." },
      { type: 'quiz', questions: [
        { q: 'Why does an automation beat selling your hours?', opts: ['It\'s cheaper to make', 'It keeps working when you\'re not there', 'Clients prefer robots'], ans: 1, why: 'Your skill builds it once and it keeps saving time after.' }
      ] }
    ]
  },
  {
    id: 'm2-six-signs', module: 2, title: 'The 6 signs of a leak', minutes: 8,
    blocks: [
      { type: 'text', title: 'What is a leak?', body: "A leak is a job that eats time but doesn't make money. It's usually repeated, copied or chased, and the owner has often stopped noticing it." },
      { type: 'points', title: 'The 6 signs a job should be automated', items: ['The same job, done the same way, over and over', 'Copying info from one place to another', 'Answering the same questions every day', 'Chasing people: leads, payments, staff', 'Counting or reporting by hand', 'Things getting forgotten: follow-ups, reminders, reviews'] },
      { type: 'tip', body: 'Ask the owner: "What do you do every week that you can\'t stand?" The answer is usually a leak.' },
      { type: 'quiz', questions: [
        { q: 'A salon replies to "how much for gel nails?" 30 times a week. Which sign is that?', opts: ['Counting by hand', 'Answering the same questions', 'Things getting forgotten'], ans: 1, why: 'Same question, same answer, every day. An auto reply fixes it.' },
        { q: 'A builder copies every enquiry from email into a spreadsheet. Which sign?', opts: ['Copying info from place to place', 'Chasing people', 'Same job over and over'], ans: 0, why: 'Copying is the giveaway. A form can drop it straight into the sheet.' },
        { q: 'A plumber keeps forgetting to ask happy customers for reviews. Which sign?', opts: ['Chasing people', 'Things getting forgotten', 'Counting by hand'], ans: 1, why: 'Reminders and review requests are easy first automations.' }
      ] }
    ]
  },
  {
    id: 'm2-spot-leak', module: 2, title: 'Spot the leak: Brightwell Joinery', minutes: 12,
    blocks: [
      { type: 'text', title: 'The business', body: 'Brightwell Joinery is a 12-person workshop making kitchens. Orders come in by phone, email and Instagram. The owner, Sam, says he\'s "drowning in admin". (Sample business made up for this lesson.)' },
      { type: 'video', label: 'Watch a real workshop at work', url: 'https://www.youtube.com/results?search_query=small+joinery+workshop+tour+uk', note: 'Spot every job that looks repeated, copied or chased.' },
      { type: 'bars', title: "Sam's admin hours a week", items: [['Writing up orders into job sheets and the calendar', 9], ['Typing quotes from scratch', 6], ['Chasing unpaid invoices', 3], ['Counting timber and fittings', 2], ['Sending the staff rota on WhatsApp', 1]] },
      { type: 'quiz', questions: [
        { q: 'Which fix gives Sam the most hours back?', opts: ['Rota auto-send', 'Stock alerts', 'Invoice reminders', 'Quote builder', 'Order to job sheet'], ans: 4, why: 'Turning every order into a job sheet and calendar slot saves about 8 of his 9 hours. Fix the biggest, most repeated leak first, not the easiest one.' },
        { q: 'If an hour of Sam\'s time is worth £30, what is an 8-hour-a-week saving worth a month?', opts: ['About £240', 'About £1,040', 'About £3,000'], ans: 1, why: '8 hours × £30 × 4.33 weeks ≈ £1,040 a month. That\'s your price argument.' }
      ] }
    ]
  }
];
