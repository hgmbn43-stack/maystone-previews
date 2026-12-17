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
    id: 'm1-tools', module: 1, title: 'Tools and accounts to set up', minutes: 6,
    blocks: [
      { type: 'text', title: 'Keep it simple', body: "You don't need to pay for loads of software to start. Most builds in this course use free tiers, and you only pay once a client is paying you." },
      { type: 'cards', items: [['Claude', 'Writes and fixes the code, plans builds, drafts messages'], ['Google account', 'Sheets, Forms and Gmail: where most small businesses already work'], ['WhatsApp Business', 'Where trades and local businesses actually read messages'], ['A notebook or Google Doc', 'Your audit notes and homework']] },
      { type: 'points', title: 'Before the next lesson', items: ['Make a Claude account', 'Make (or tidy up) a Google account just for this', 'Download WhatsApp Business on your phone', 'Start a doc called "My Hours Audits"'] },
      { type: 'tip', body: 'Stuck on setup? Post in the community. Tech questions get answered every week.' },
      { type: 'quiz', questions: [
        { q: 'When should you start paying for tools?', opts: ['Before you start, so you look professional', 'Once a client is paying for the build', 'Never'], ans: 1, why: 'Free tiers cover learning and your first builds. Pay when the money is coming in.' },
        { q: 'Why WhatsApp Business?', opts: ['It looks good on a CV', 'Local businesses actually read it', 'It\'s the only app that works'], ans: 1, why: 'An automation is only useful if it lands where the owner already looks.' }
      ] }
    ]
  },
  {
    id: 'm1-homework', module: 1, title: 'Homework: your 10 worst jobs', minutes: 10,
    blocks: [
      { type: 'text', title: 'Start with you', body: "Before you audit anyone else, look at your own week. Write down 10 jobs you do every week that you can't stand: at work, in a side hustle or at home." },
      { type: 'points', title: 'For each one, write', items: ['What the job is', 'How long it takes', 'How often you do it', 'Why it annoys you'] },
      { type: 'tip', body: "The jobs that annoy you most are usually the easiest to sell a fix for. If it annoys you, it annoys business owners too." },
      { type: 'quiz', questions: [
        { q: 'Why do the homework on yourself first?', opts: ['It\'s quicker than finding a client', 'You learn to spot leaks where you already know every detail', 'Your own jobs are worth more'], ans: 1, why: 'You know your own week inside out, so it\'s the easiest place to practise spotting leaks.' }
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
    id: 'm2-audit-steps', module: 2, title: 'The Hours Audit, step by step', minutes: 10,
    blocks: [
      { type: 'video', label: 'Hours Audit walkthrough', note: 'Walkthrough video coming soon.' },
      { type: 'text', title: 'What it does', body: 'The Hours Audit takes you from "I don\'t know what to sell" to "this business loses 6 hours a week on X, and here\'s the fix worth £Y a month". It works on any business.' },
      { type: 'points', title: 'The 7 steps', items: ['Get in the door: a 20-minute chat, or watch how they work. Check their website, reviews and socials first.', 'Map their week: every job, who does it, how long, how often. This is the Time Map.', 'Spot the leaks using the 6 signs.', 'Score each leak 1–5 on hours lost, pain and how easy it is to build.', 'Put a number on it: hours saved a week × what an hour is worth.', 'Match it to an automation.', 'Pitch it in one line.'] },
      { type: 'tip', body: '"You lose X hours a week on Y. This fixes it, and it\'s worth £Z a month to you." That one line is the end goal of every audit.' },
      { type: 'quiz', questions: [
        { q: 'What do you do before the chat with the owner?', opts: ['Build a demo', 'Check their website, reviews and socials', 'Send a price list'], ans: 1, why: 'Their public stuff gives you clues before you even speak to them.' },
        { q: 'What is the Time Map?', opts: ['A list of every job, who does it, how long and how often', 'A calendar of your appointments', 'A map of where their customers live'], ans: 0, why: 'It\'s the full picture of their week, so you can see where the hours go.' },
        { q: 'What comes right after spotting the leaks?', opts: ['Pitching', 'Scoring them', 'Building the fix'], ans: 1, why: 'You score them so you fix the ones that matter, not just the first one you saw.' }
      ] }
    ]
  },
  {
    id: 'm2-time-map', module: 2, title: 'Building a Time Map', minutes: 8,
    blocks: [
      { type: 'text', title: 'Why it matters', body: "Owners never know where their week goes. They'll say \"admin\" or \"messages\". The Time Map turns that into real jobs with real hours, and that's what you sell against." },
      { type: 'points', title: 'Questions to ask', items: ['Walk me through a normal Monday.', 'What do you do every single day that isn\'t the actual work?', 'Who answers the phone and the DMs?', 'How do jobs get booked, quoted and invoiced?', 'What do you do on a Sunday night to get ready for the week?'] },
      { type: 'cards', items: [['Job', 'Writing up quotes'], ['Who', 'The owner'], ['How long', '30 mins each'], ['How often', '12 a week = 6 hours']] },
      { type: 'tip', body: 'Ask about Sunday nights. That\'s where owners hide the admin they hate most.' },
      { type: 'quiz', questions: [
        { q: 'An owner says they lose time on "admin". What do you do?', opts: ['Sell them an admin automation', 'Ask them to walk you through a normal day', 'Move on'], ans: 1, why: '"Admin" isn\'t a job. Walking through a day turns it into jobs you can fix.' },
        { q: '12 quotes a week at 30 minutes each is how many hours?', opts: ['3', '6', '12'], ans: 1, why: '12 × 0.5 = 6 hours a week.' }
      ] }
    ]
  },
  {
    id: 'm2-scoring', module: 2, title: 'Scoring leaks: hours, pain, ease', minutes: 8,
    blocks: [
      { type: 'text', title: 'Not every leak is worth fixing', body: 'Score each leak 1–5 on three things, then add them up. The top 1–3 are the ones to fix first.' },
      { type: 'cards', items: [['Hours', 'How much time it eats each week'], ['Pain', 'How much the owner hates it'], ['Ease', 'How quickly you could build the fix']] },
      { type: 'bars', title: 'Example scores (out of 15)', items: [['Typing quotes from scratch', 13], ['Chasing unpaid invoices', 11], ['Sending the staff rota', 7], ['Counting stock', 6]] },
      { type: 'text', title: 'Putting a number on it', body: 'Hours saved a week × what an hour is worth to them × 4 = value a month. 6 hours × £30 × 4 = £720 a month. That number is your price argument.' },
      { type: 'quiz', questions: [
        { q: 'Which three things do you score?', opts: ['Hours, pain, ease', 'Price, speed, looks', 'Staff, money, time'], ans: 0, why: 'Hours lost, how much it annoys them, and how easy it is to build.' },
        { q: '5 hours a week saved, an hour is worth £20. Value a month?', opts: ['£100', '£400', '£1,000'], ans: 1, why: '5 × £20 × 4 = £400 a month.' },
        { q: 'A leak scores high on pain but takes months to build. What now?', opts: ['Always do it first', 'It may drop below an easier fix', 'Ignore pain scores'], ans: 1, why: 'Ease counts too. Quick wins build trust for the bigger jobs.' }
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
  },
  {
    id: 'm2-barbershop', module: 2, title: 'Worked example: a barbershop', minutes: 10,
    blocks: [
      { type: 'text', title: 'The business', body: 'A 3-chair barbershop. Walk-ins and bookings by Instagram DM. The owner cuts all day and answers DMs between clients. (Sample business made up for this lesson.)' },
      { type: 'bars', title: 'Hours lost a week', items: [['Answering "are you free today?" DMs', 5], ['No-shows and empty slots', 4], ['Posting the week\'s availability', 1]] },
      { type: 'points', title: 'The audit', items: ['Leak 1: same DMs every day (sign 3). Fix: an auto reply with a live booking link.', 'Leak 2: no-shows (sign 6). Fix: automatic reminders the day before.', 'Leak 3: walk-ins not knowing the wait. Fix: a live queue they can check on their phone.'] },
      { type: 'tip', body: 'A no-show is lost money, not just lost time. 4 empty slots at £20 is £80 a week, before you count the DM hours.' },
      { type: 'quiz', questions: [
        { q: 'Which of the 6 signs is "answering the same DMs"?', opts: ['Counting by hand', 'Answering the same questions every day', 'Copying info'], ans: 1, why: 'Same question, same answer, every day: a perfect job for an auto reply.' },
        { q: 'What fixes no-shows?', opts: ['A new logo', 'Automatic reminders', 'A bigger shop'], ans: 1, why: 'Most no-shows just forgot. A reminder the day before fixes most of them.' }
      ] }
    ]
  },
  {
    id: 'm2-homework', module: 2, title: 'Homework: your first real audit', minutes: 15,
    blocks: [
      { type: 'text', title: 'Do it for real', body: 'Run a full Hours Audit on one real business. Family and friends are fine: a parent\'s job, a mate\'s side hustle, your local café.' },
      { type: 'points', title: 'Hand in', items: ['Their Time Map (every job, who, how long, how often)', 'The leaks you spotted and which sign each one is', 'Your scores for the top 3', 'The value a month for your number 1 leak', 'Your one-line pitch'] },
      { type: 'tip', body: 'Don\'t pitch them yet. This audit is practice. You\'ll build the fix in Module 3.' },
      { type: 'quiz', questions: [
        { q: 'What do you do with your number 1 leak?', opts: ['Pitch it straight away', 'Build the fix in Module 3', 'Forget it'], ans: 1, why: 'Your audit becomes your first build.' }
      ] }
    ]
  }
];
