// Hours Back Lab: course content. Add a lesson by adding an object to LESSONS.
// Block types: text, points, cards, bars, video, tip, quiz.
export const MODULES = [
  { n: 1, title: 'Start Here', open: true },
  { n: 2, title: 'Find the Problem', open: true },
  { n: 3, title: 'Build the Fix', open: true },
  { n: 4, title: 'Make It Bulletproof', open: true },
  { n: 5, title: 'Price It', open: true },
  { n: 6, title: 'Find and Close Clients', open: true },
  { n: 7, title: 'Deliver and Keep Clients', open: true },
  { n: 8, title: 'Quick-Win Build Guides', open: true }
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
  },
  // ---------- MODULE 3: BUILD THE FIX ----------
  {
    id: 'm3-toolkit', module: 3, title: 'Your build toolkit', minutes: 7,
    blocks: [
      { type: 'text', title: 'You don\'t need to code', body: "Most fixes for small businesses are built from tools they already use, joined together. A form, a Sheet, a message, a calendar. Your job is to join them up so the boring bit happens on its own. Claude writes anything fiddly for you." },
      { type: 'cards', items: [
        ['Google Sheets', 'The brain. Every lead, job, quote or booking lives in one row.'],
        ['Google Forms or Tally', 'The front door. Customers or staff fill it in once.'],
        ['Zapier or Make', 'The glue. "When this happens, do that." No code.'],
        ['WhatsApp Business / SMS', 'Where local customers actually read messages.'],
        ['Cal.com', 'Bookings and reminders.'],
        ['Stripe', 'Payment links and invoices.'],
        ['Claude', 'Writes messages, formulas, scripts, and reads documents.']
      ] },
      { type: 'points', title: 'The rule for picking tools', items: ['Use what the business already pays for first', 'Free or cheap before fancy', 'One tool per job, not five', 'If the owner can\'t understand it, it\'s too complicated'] },
      { type: 'tip', body: 'Set up a free Zapier and Make account now, under your own email. You\'ll build in your own accounts first, then move it into theirs.' },
      { type: 'quiz', questions: [
        { q: 'Where should every lead or job live?', opts: ['In someone\'s head', 'In one row of a Sheet or CRM', 'In WhatsApp chats'], ans: 1, why: 'One place for everything is what makes the rest automatable.' },
        { q: 'Which tool picks first?', opts: ['The newest AI tool', 'What the business already uses', 'The most expensive one'], ans: 1, why: 'Less to learn, less to pay, easier yes.' }
      ] }
    ]
  },
  {
    id: 'm3-trigger', module: 3, title: 'Trigger, steps, result', minutes: 8,
    blocks: [
      { type: 'text', title: 'Every automation is the same shape', body: "Something happens (the trigger). A few things get done (the steps). Something useful comes out (the result). If you can say it in one sentence, you can build it." },
      { type: 'points', title: 'Examples', items: [
        'A call is missed → wait 1 minute → text them a booking link → missed call becomes a booking',
        'A quote is sent → wait 2 days → no reply? text a friendly nudge → more quotes accepted',
        'A job is marked done → send invoice → chase on day 7, 14, 21 → paid without chasing',
        'A form is filled → add a row to the Sheet → message the owner → nothing gets lost'
      ] },
      { type: 'text', title: 'Write it before you build it', body: "Before you open any tool, write your automation as one line: When [trigger], [steps], so that [result]. If you can't write the line, you don't understand the problem yet. Go back to your audit." },
      { type: 'tip', body: 'Paste your one line into the Build Studio coach and ask it to break it into steps for Zapier or Make.' },
      { type: 'quiz', questions: [
        { q: 'What are the three parts of every automation?', opts: ['Idea, code, launch', 'Trigger, steps, result', 'Problem, price, pitch'], ans: 1, why: 'Trigger starts it, steps do the work, result is what the owner cares about.' },
        { q: 'You can\'t write your automation as one line. What now?', opts: ['Start building anyway', 'Go back to the audit and get clearer', 'Buy a course'], ans: 1, why: 'Unclear problem, messy build. Get the line right first.' }
      ] }
    ]
  },
  {
    id: 'm3-first-build', module: 3, title: 'Your first build: missed-call text back', minutes: 15,
    blocks: [
      { type: 'video', label: 'Build it with me: missed-call text back', note: 'Screen recording coming soon.' },
      { type: 'text', title: 'Why this one first', body: "Every trade misses calls on the job, and most of those people ring the next business. A text back within a minute wins loads of them back. It's simple, it's quick to build, and the owner sees it working the same day." },
      { type: 'points', title: 'The build', items: [
        'Trigger: a missed call on the business number (most VoIP apps and Twilio can send this to Zapier)',
        'Step 1: wait 1 minute in case they ring back',
        'Step 2: send a text: "sorry I missed you, I\'m on a job. what do you need? or book here: [link]"',
        'Step 3: add the number and time to the Sheet',
        'Step 4: message the owner so they know who rang',
        'Result: no lost calls, and the owner can see every one'
      ] },
      { type: 'tip', body: 'Test it by ringing the number yourself and not answering. If the text doesn\'t arrive in 2 minutes, check the trigger first.' },
      { type: 'quiz', questions: [
        { q: 'Why wait 1 minute before texting?', opts: ['To save money', 'In case they ring straight back', 'No reason'], ans: 1, why: 'Stops a text landing while you\'re already on the phone to them.' }
      ] }
    ]
  },
  {
    id: 'm3-claude', module: 3, title: 'Getting Claude to build for you', minutes: 9,
    blocks: [
      { type: 'text', title: 'Claude is your developer', body: "You don't need to know code. You need to know how to explain what you want. The better you explain it, the better it builds." },
      { type: 'points', title: 'A good build prompt has', items: [
        'Who it\'s for: "a plumber with 2 vans"',
        'The one line: "when a quote is sent, follow up on day 2, 7 and 14 until they reply"',
        'The tools: "Google Sheets and Zapier, nothing paid"',
        'What you\'ve got already: "the quotes are in this Sheet, columns are..."',
        'What you want back: "click-by-click steps and the exact text for each message"'
      ] },
      { type: 'text', title: 'When it doesn\'t work', body: "Copy the exact error or tell it exactly what happened. \"It doesn't work\" gets you nowhere. \"The text sends but the name shows as {{name}}\" gets you a fix in one go." },
      { type: 'tip', body: 'Every step in the Build Studio writes this prompt for you, with your business already in it. Use it.' },
      { type: 'quiz', questions: [
        { q: 'Which gets the best result from Claude?', opts: ['"Make me an automation"', 'Who it\'s for, the one line, the tools and what you want back', '"Do it like last time"'], ans: 1, why: 'Specific in, specific out.' }
      ] }
    ]
  },
  {
    id: 'm3-homework', module: 3, title: 'Homework: build your number 1 leak', minutes: 5,
    blocks: [
      { type: 'text', title: 'Build it for real', body: "Take the number 1 leak from your Module 2 audit and build the fix. Not perfect, just working. Build it in your own accounts with fake data first." },
      { type: 'points', title: 'Hand in', items: ['Your one line: When..., ..., so that...', 'A screenshot of it working with test data', 'What broke and how you fixed it', 'How many hours a week you think it saves'] },
      { type: 'tip', body: 'Submit it from the Build Studio. Me or Kameron will score it and tell you what to fix.' },
      { type: 'quiz', questions: [
        { q: 'Where should you build it first?', opts: ['Straight into the client\'s accounts', 'In your own accounts with fake data', 'Nowhere, just describe it'], ans: 1, why: 'Break things on your own stuff, not theirs.' }
      ] }
    ]
  },

  // ---------- MODULE 4: MAKE IT BULLETPROOF ----------
  {
    id: 'm4-break', module: 4, title: 'Try to break it', minutes: 8,
    blocks: [
      { type: 'text', title: 'Working once isn\'t working', body: "An automation that works on your test is not done. Real customers type weird things, leave boxes empty, reply at 2am and spell their name three ways. Your job is to break it before they do." },
      { type: 'points', title: 'Test these every time', items: ['Empty fields: what if they skip the phone number?', 'Weird input: emojis, really long names, an email in the phone box', 'Doubles: the same person twice', 'Timing: a reply at midnight, a booking on a bank holiday', 'Volume: 50 at once instead of 1', 'The owner changes something: a price, a column name'] },
      { type: 'tip', body: 'Run 5 normal tests and 3 weird ones before you show anyone. Write down what happened each time.' },
      { type: 'quiz', questions: [
        { q: 'When is an automation done?', opts: ['When it works once', 'When it survives normal and weird tests', 'When the client pays'], ans: 1, why: 'Real customers are messy. Test for messy.' }
      ] }
    ]
  },
  {
    id: 'm4-person', module: 4, title: 'Keep a person in charge', minutes: 7,
    blocks: [
      { type: 'text', title: 'Automate the grind, not the judgement', body: "The best systems do 80% of the boring stuff and flag the odd 20% to a person. Anything risky, unusual or important gets checked by a human before it goes out." },
      { type: 'points', title: 'Always keep a person on', items: ['Money: refunds, big invoices, anything unusual', 'Angry or upset customers', 'Hiring decisions', 'Anything legal or medical', 'Anything the system isn\'t sure about'] },
      { type: 'text', title: 'Build in the hand-off', body: 'Every automation needs a "this needs a person" route. A message to the owner with the full details, so they can sort it in one tap.' },
      { type: 'quiz', questions: [
        { q: 'A customer replies to your auto text really angry. What should happen?', opts: ['The AI argues back', 'It flags the owner straight away', 'Ignore it'], ans: 1, why: 'Upset customers always go to a person.' }
      ] }
    ]
  },
  {
    id: 'm4-data', module: 4, title: 'Logins, data and doing it properly', minutes: 8,
    blocks: [
      { type: 'text', title: 'You\'re touching their customers', body: "When you build for a business, you're handling their customers' names, numbers and sometimes money. Do it properly and you look professional. Get it wrong and you lose the client." },
      { type: 'points', title: 'The rules', items: ['Never ask for their passwords. Get them to add you as a user, or connect with their own login', 'Only message people who are allowed to be contacted (past customers, enquiries), never bought lists', 'Always give people a way to stop messages', 'Keep customer data in their accounts, not yours', 'Write down what you built and where it lives'] },
      { type: 'tip', body: 'UK businesses follow UK GDPR. You don\'t need to be a lawyer, but if a client asks "is this allowed?", check before you build.' },
      { type: 'quiz', questions: [
        { q: 'The owner sends you their Gmail password. What do you do?', opts: ['Use it', 'Ask them to add you as a user or log in themselves', 'Save it in a note'], ans: 1, why: 'Never handle passwords. Their login, their control.' }
      ] }
    ]
  },
  {
    id: 'm4-monitor', module: 4, title: 'Know when it breaks', minutes: 6,
    blocks: [
      { type: 'text', title: 'Everything breaks eventually', body: "A tool updates, a login expires, someone renames a column. The difference between amateurs and pros is who finds out first. It should be you, not the owner." },
      { type: 'points', title: 'Set up', items: ['Error alerts from Zapier or Make to your email', 'A weekly check: did it run as many times as expected?', 'A simple log in the Sheet: every run gets a row', 'A monthly 10-minute check-in with the owner'] },
      { type: 'quiz', questions: [
        { q: 'Who should find out first when it breaks?', opts: ['The owner', 'Their customer', 'You'], ans: 2, why: 'Fix it before they notice and they trust you forever.' }
      ] }
    ]
  },
  {
    id: 'm4-homework', module: 4, title: 'Homework: bulletproof your build', minutes: 5,
    blocks: [
      { type: 'points', title: 'Hand in', items: ['Your 8 tests (5 normal, 3 weird) and what happened', 'What you changed after testing', 'Where the "needs a person" route goes', 'How you\'ll know if it breaks'] },
      { type: 'tip', body: 'Send it in again from the Build Studio. A build that\'s been properly tested scores a lot higher.' },
      { type: 'quiz', questions: [
        { q: 'How many weird tests should you run at least?', opts: ['0', '3', '100'], ans: 1, why: '5 normal, 3 weird is the minimum before anyone sees it.' }
      ] }
    ]
  },

  // ---------- MODULE 5: PRICE IT ----------
  {
    id: 'm5-value', module: 5, title: 'Price on value, not time', minutes: 8,
    blocks: [
      { type: 'text', title: 'Don\'t charge for your hours', body: "If you charge by the hour, the better you get the less you earn. Price on what it's worth to them: the hours it saves and the money it brings in." },
      { type: 'text', title: 'The maths', body: 'Hours saved a week × what an hour costs them × 4.33 = what the problem costs them a month. 6 hours × £20 × 4.33 = about £520 a month.' },
      { type: 'bars', title: 'Where your price should sit (% of the monthly cost)', items: [['Too cheap', 8], ['Cheap', 15], ['Perfect spot', 30], ['Getting pricey', 50], ['Too expensive', 70]] },
      { type: 'tip', body: 'The Plan stage in the Build Studio does this maths for you and shows where your price sits.' },
      { type: 'quiz', questions: [
        { q: 'A leak costs a business £600 a month. Roughly where\'s the perfect spot for your monthly fee?', opts: ['£30', '£150 to £240', '£600'], ans: 1, why: 'About 25 to 40% of the cost. An easy yes for them, worth it for you.' }
      ] }
    ]
  },
  {
    id: 'm5-setup-monthly', module: 5, title: 'Setup fee plus monthly', minutes: 7,
    blocks: [
      { type: 'text', title: 'Two prices, two jobs', body: "The setup fee pays for building it. The monthly fee pays for keeping it running, fixing it and improving it. The monthly fee is what turns this into a real business." },
      { type: 'cards', items: [['Quick win', 'Setup £100–£500, then £50–£300 a month'], ['Big system', 'Setup £1,000–£4,000, then a monthly fee'], ['Mega system', 'Setup £5,000+, done in phases, plus monthly support']] },
      { type: 'text', title: 'Rough guides, not rules', body: 'These are starting points. Your real price comes from the maths in the last lesson and what the business can afford.' },
      { type: 'quiz', questions: [
        { q: 'What does the monthly fee pay for?', opts: ['Nothing, it\'s a bonus', 'Keeping it running, fixing and improving it', 'Your time to build it'], ans: 1, why: 'Ongoing value, ongoing fee.' }
      ] }
    ]
  },
  {
    id: 'm5-first-client', module: 5, title: 'Your first client price', minutes: 6,
    blocks: [
      { type: 'text', title: 'Do the first one cheap, on purpose', body: "Your first one or two clients are for proof, not profit. Do it cheap or free in exchange for a proper case study: real numbers, a review, and permission to show it." },
      { type: 'points', title: 'What to agree upfront', items: ['A lower price for being first, and why', 'You\'ll measure the hours before and after', 'They\'ll give you a review if it works', 'The price goes to normal after the trial'] },
      { type: 'tip', body: 'Never say "it\'s free because I\'m new". Say "you\'re one of my first, so you\'re getting it at cost for a case study."' },
      { type: 'quiz', questions: [
        { q: 'What do you want most from your first client?', opts: ['Maximum money', 'A real case study with numbers', 'Nothing'], ans: 1, why: 'Proof sells the next ten.' }
      ] }
    ]
  },
  {
    id: 'm5-homework', module: 5, title: 'Homework: price your build', minutes: 5,
    blocks: [
      { type: 'points', title: 'Hand in', items: ['The maths: hours × rate × 4.33', 'Your setup fee and monthly fee', 'Where it sits on the price scale', 'Your first-client offer'] },
      { type: 'tip', body: 'Put the numbers into Plan in the Build Studio. It writes your pitch too.' },
      { type: 'quiz', questions: [
        { q: 'What number do you multiply by to go from weekly to monthly?', opts: ['4', '4.33', '52'], ans: 1, why: 'There are about 4.33 weeks in a month.' }
      ] }
    ]
  },

  // ---------- MODULE 6: FIND AND CLOSE CLIENTS ----------
  {
    id: 'm6-who', module: 6, title: 'Pick who you sell to', minutes: 7,
    blocks: [
      { type: 'text', title: 'One type of business', body: "Pick one type of business and one problem. \"Missed calls for plumbers\" is easy to sell. \"AI for anyone\" isn't. Once you've done it for three plumbers, the fourth is easy." },
      { type: 'points', title: 'A good first niche', items: ['Lots of them near you', 'Busy owners who do their own admin', 'They already lose money to the problem', 'You can reach them: you know someone, or they\'re on Instagram'] },
      { type: 'quiz', questions: [
        { q: 'Which is easiest to sell?', opts: ['"AI automations for any business"', '"Quote chasing for electricians"', '"I do tech stuff"'], ans: 1, why: 'Specific problem, specific people.' }
      ] }
    ]
  },
  {
    id: 'm6-find', module: 6, title: 'Finding them', minutes: 8,
    blocks: [
      { type: 'points', title: 'Where to look', items: ['People you know: family, mates\' parents, your barber', 'Google Maps: search the trade + your town', 'Instagram: local businesses posting their work', 'Facebook groups for local trades', 'Walk in: shops, salons, cafés'] },
      { type: 'text', title: 'Do your homework first', body: "Before you message anyone, check their website, reviews and socials. Look for the leak from outside: slow replies, no booking link, reviews saying \"couldn't get hold of them\". That's your opener." },
      { type: 'tip', body: 'Use Find It in the Wild in the Lab to practise spotting problems from the outside.' },
      { type: 'quiz', questions: [
        { q: 'What do you do before messaging a business?', opts: ['Nothing, just send it', 'Check their site, reviews and socials for the leak', 'Ask for their password'], ans: 1, why: 'A message about their actual problem gets replies.' }
      ] }
    ]
  },
  {
    id: 'm6-message', module: 6, title: 'The first message', minutes: 8,
    blocks: [
      { type: 'text', title: 'Short, about them, one question', body: "Nobody reads long messages from strangers. Say what you noticed, what you do, and ask one easy question." },
      { type: 'cards', items: [
        ['Instagram DM', '"yo, saw a couple of your reviews mention not getting hold of you. i build a thing that texts people back when you miss a call. worth a quick chat?"'],
        ['Walk-in', '"how do you handle calls when you\'re mid-job? i help trades stop losing those."'],
        ['Follow-up (3 days)', '"no worries if not, just didn\'t want it to get buried"']
      ] },
      { type: 'points', title: 'Never', items: ['Long intros about yourself', 'Promising results you can\'t prove', '"Hope this finds you well"', 'Messaging the same person every day'] },
      { type: 'quiz', questions: [
        { q: 'What should your first message do?', opts: ['Explain your whole service', 'Mention their problem and ask one question', 'List your prices'], ans: 1, why: 'Get a reply first. The details come on the call.' }
      ] }
    ]
  },
  {
    id: 'm6-call', module: 6, title: 'The call: audit, show, ask', minutes: 10,
    blocks: [
      { type: 'points', title: 'The call in 4 parts', items: ['Ask, don\'t pitch: use the Time Map questions from Module 2', 'Play it back: "so you\'re losing about 6 hours a week on quotes"', 'Show it: a 2-minute demo of the fix working', 'Ask: "want me to set it up for you? I can start next week"'] },
      { type: 'text', title: 'Objections', body: "\"Too expensive\": go back to the maths, it costs them more not to. \"I'll think about it\": ask what they need to know. \"We're fine as we are\": no worries, leave the door open." },
      { type: 'tip', body: 'Hate selling? Maystone can do it for you. Go to Sell & Scale and book a call with me or Kameron.' },
      { type: 'quiz', questions: [
        { q: 'What\'s the first part of the call?', opts: ['Your pitch', 'Asking about their week', 'Your price'], ans: 1, why: 'They tell you the problem, then you show the fix.' }
      ] }
    ]
  },
  {
    id: 'm6-homework', module: 6, title: 'Homework: 20 messages', minutes: 5,
    blocks: [
      { type: 'points', title: 'Do this week', items: ['Pick your niche and write it down', 'Find 20 businesses in it', 'Spot one leak for each from the outside', 'Send 20 short messages', 'Track replies in a Sheet'] },
      { type: 'tip', body: 'Bring your replies (and no-replies) to the weekly call. We\'ll go through what worked.' },
      { type: 'quiz', questions: [
        { q: 'Where do you track your messages?', opts: ['In your head', 'In a Sheet', 'Nowhere'], ans: 1, why: 'Practise what you preach.' }
      ] }
    ]
  },

  // ---------- MODULE 7: DELIVER AND KEEP CLIENTS ----------
  {
    id: 'm7-onboard', module: 7, title: 'Starting a new client', minutes: 7,
    blocks: [
      { type: 'points', title: 'Before you build', items: ['Agree the one line, the price and the start date in writing', 'Take the setup fee first', 'Get access properly: they add you as a user, no passwords', 'Measure the "before": hours a week, missed calls, unpaid invoices'] },
      { type: 'tip', body: 'The "before" numbers are what make your case study. Don\'t skip them.' },
      { type: 'quiz', questions: [
        { q: 'When do you take the setup fee?', opts: ['After it\'s built', 'Before you start', 'Never'], ans: 1, why: 'Paid first means committed on both sides.' }
      ] }
    ]
  },
  {
    id: 'm7-handover', module: 7, title: 'Handing it over', minutes: 7,
    blocks: [
      { type: 'points', title: 'A proper handover', items: ['Show the owner it working, live', 'A short video they can rewatch', 'One page: what it does, where it lives, what to do if it breaks', 'Who to message for help, and how fast you reply', 'A check-in booked for a week later'] },
      { type: 'quiz', questions: [
        { q: 'What should the owner have after handover?', opts: ['Nothing', 'A video and a one-page guide', 'Your passwords'], ans: 1, why: 'They should never feel stuck.' }
      ] }
    ]
  },
  {
    id: 'm7-results', module: 7, title: 'Show them the results', minutes: 6,
    blocks: [
      { type: 'text', title: 'Prove it every month', body: "Owners forget what life was like before. Send a short monthly update: what it did, hours saved, money brought in. That's what keeps them paying." },
      { type: 'cards', items: [['Monthly update', '"this month it sent 43 reminders, 9 missed calls became bookings, and saved about 20 hours"'], ['Ask for a review', 'When the numbers are good, ask for a Google review or a quote you can use']] },
      { type: 'quiz', questions: [
        { q: 'Why send a monthly update?', opts: ['To annoy them', 'So they see the value and keep paying', 'It\'s required by law'], ans: 1, why: 'Out of sight is out of mind.' }
      ] }
    ]
  },
  {
    id: 'm7-grow', module: 7, title: 'Grow the account', minutes: 7,
    blocks: [
      { type: 'text', title: 'Your best next client is your current one', body: "Once one fix is working, they trust you. Go back to their audit. Leak number 2 is your next build. Quick wins lead to big systems." },
      { type: 'points', title: 'Ways to grow', items: ['Fix the next leak from their audit', 'Join two fixes into one bigger system', 'Ask who else they know with the same problem', 'Sell the same build to more businesses like them'] },
      { type: 'quiz', questions: [
        { q: 'Where does your next build for a happy client come from?', opts: ['Guessing', 'Leak number 2 on their audit', 'A new niche'], ans: 1, why: 'You already know their problems.' }
      ] }
    ]
  },
  {
    id: 'm7-homework', module: 7, title: 'Homework: your client plan', minutes: 5,
    blocks: [
      { type: 'points', title: 'Hand in', items: ['Your onboarding checklist', 'Your handover page template', 'Your monthly update template', 'The next build you\'d offer your first client'] },
      { type: 'text', title: 'That\'s the full loop', body: 'Find the problem, build the fix, make it bulletproof, price it, sell it, deliver it, grow it. Then do it again. Keep coming to the weekly calls and keep sending in builds.' },
      { type: 'quiz', questions: [
        { q: 'What\'s the loop?', opts: ['Learn, forget, repeat', 'Find, build, bulletproof, price, sell, deliver, grow', 'Buy tools, hope'], ans: 1, why: 'That\'s Hours Back.' }
      ] }
    ]
  },
  // ---------- MODULE 8: QUICK-WIN BUILD GUIDES ----------
  {
    id: 'm8-missed', module: 8, title: 'Build guide: missed-call text back', minutes: 20,
    blocks: [
      { type: 'video', label: 'Build it with me: missed-call text back', note: 'Screen recording coming soon.' },
      { type: 'text', title: 'What it does', body: 'When the business misses a call, the caller gets a text within a minute with a way to book or reply. The owner gets a message saying who rang. No more lost jobs because someone was up a ladder.' },
      { type: 'cards', items: [['Sell it to', 'Plumbers, electricians, roofers, locksmiths, mobile mechanics'], ['Tools', 'A business number that can send missed-call alerts (Twilio, or most VoIP apps), Zapier or Make, Google Sheets'], ['Running cost', 'A few pounds a month for the number and texts'], ['Build time', '1 to 3 hours']] },
      { type: 'points', title: 'Step by step', items: [
        'Get a number: either use their VoIP app if it can send a webhook on missed calls, or set up a Twilio number that forwards to their mobile',
        'In Zapier or Make, create a new scenario with a webhook as the trigger. Copy the webhook link into the phone app\'s "missed call" setting',
        'Ring the number and don\'t answer, so the webhook receives a test call. Check you can see the caller\'s number',
        'Add a delay of 1 minute',
        'Add a "send SMS" step (Twilio) to the caller\'s number. Text: "hi, sorry I missed your call, I\'m on a job. reply here with what you need, or book a time: [booking link]. [Name], [Business]"',
        'Add a Google Sheets step: new row with the number, date and time',
        'Add a message to the owner (SMS, WhatsApp or email): "missed call from [number] at [time], they\'ve been texted"',
        'Turn it on'
      ] },
      { type: 'points', title: 'Test it', items: ['Ring and don\'t answer: text arrives within 2 minutes?', 'Ring from a withheld number: does it fail safely?', 'Ring twice in a row: do they get two texts? (add a filter: skip if the same number was texted in the last hour)', 'Owner gets the alert?'] },
      { type: 'cards', items: [['Price', 'Setup £100–£250, then £50–£150 a month'], ['Upsell', 'Add the online booking build, or an AI receptionist later']] },
      { type: 'quiz', questions: [
        { q: 'Someone rings twice in 5 minutes. What should happen?', opts: ['They get two texts', 'They get one text', 'Nothing'], ans: 1, why: 'Add a filter so the same number isn\'t texted twice within an hour.' }
      ] }
    ]
  },
  {
    id: 'm8-quotes', module: 8, title: 'Build guide: quote chaser', minutes: 20,
    blocks: [
      { type: 'video', label: 'Build it with me: quote chaser', note: 'Screen recording coming soon.' },
      { type: 'text', title: 'What it does', body: 'Every quote that hasn\'t been accepted gets friendly follow-ups on day 2, 7 and 14. It stops as soon as the customer replies or the quote is marked won or lost. The owner sees every open quote in one place.' },
      { type: 'cards', items: [['Sell it to', 'Any trade that sends quotes: builders, electricians, landscapers, roofers'], ['Tools', 'Google Sheets, Zapier or Make, Gmail or SMS'], ['Running cost', 'Free to a few pounds a month'], ['Build time', '2 to 4 hours']] },
      { type: 'points', title: 'Step by step', items: [
        'Make a Sheet called Quotes with columns: Customer, Phone, Email, Job, Value, Date sent, Status (Open / Won / Lost), Last chased, Times chased',
        'Get quotes into it: either the owner adds a row when they send one, or connect their quoting tool if it has a Zapier trigger',
        'In Zapier or Make, set a schedule to run every morning at 9am',
        'Find rows where Status is Open',
        'For each one, work out days since sent. If it\'s day 2, 7 or 14 and it hasn\'t been chased today, send the matching message',
        'Day 2: "hi [name], just checking you got the quote for [job]. any questions, just reply here"',
        'Day 7: "hi [name], any thoughts on the quote for [job]? happy to talk it through or adjust anything"',
        'Day 14: "hi [name], last one from me on [job]. if now\'s not the right time, no worries at all"',
        'Update Last chased and Times chased in the Sheet',
        'Flag quotes over a set value (say £2,000) to the owner for a personal call instead of a text'
      ] },
      { type: 'points', title: 'Test it', items: ['Add 3 fake quotes dated 2, 7 and 14 days ago: right message to each?', 'Mark one Won: does it stop?', 'Run it twice in one day: does anyone get chased twice?', 'Empty phone number: does it skip or email instead?'] },
      { type: 'cards', items: [['Price', 'Setup £150–£300, then £75–£200 a month'], ['Upsell', 'Instant quote builder, so the quotes go out faster too']] },
      { type: 'quiz', questions: [
        { q: 'A customer replies "yes let\'s go". What should the system do?', opts: ['Keep chasing', 'Stop chasing once the quote is marked Won', 'Send day 14 anyway'], ans: 1, why: 'Only chase quotes that are still Open.' }
      ] }
    ]
  },
  {
    id: 'm8-reviews', module: 8, title: 'Build guide: review getter', minutes: 15,
    blocks: [
      { type: 'video', label: 'Build it with me: review getter', note: 'Screen recording coming soon.' },
      { type: 'text', title: 'What it does', body: 'A couple of hours after a job is done or paid, the customer gets a short message asking for a Google review, with a direct link. Happy customers usually leave one when they\'re asked at the right moment.' },
      { type: 'cards', items: [['Sell it to', 'Salons, barbers, cleaners, trades, garages, cafés'], ['Tools', 'Their job list or booking app, Zapier or Make, SMS or WhatsApp, their Google review link'], ['Running cost', 'Free to a few pounds a month'], ['Build time', '1 to 2 hours']] },
      { type: 'points', title: 'Step by step', items: [
        'Get their Google review link from their Google Business Profile ("Ask for reviews" gives you a short link)',
        'Pick the trigger: a booking marked complete, an invoice paid, or a row added to a "Jobs done" Sheet',
        'Add a delay of 2 hours (or next morning at 10am for evening jobs)',
        'Send: "hi [name], thanks for choosing [business] today. if you were happy, a quick review would really help us: [link]"',
        'Log it in a Sheet so nobody gets asked twice',
        'Optional: if they reply with a complaint, send it straight to the owner'
      ] },
      { type: 'points', title: 'Test it', items: ['Mark a fake job done: message arrives after the delay?', 'Same customer twice in a month: asked only once?', 'Link opens the review box on a phone?'] },
      { type: 'tip', body: 'Never offer anything in return for a review and never ask only happy customers on purpose. Keep it honest: ask everyone, at the right moment.' },
      { type: 'cards', items: [['Price', 'Setup £100–£200, then £40–£100 a month'], ['Upsell', 'Monthly report showing reviews gained']] },
      { type: 'quiz', questions: [
        { q: 'When is the best time to ask for a review?', opts: ['A month later', 'Shortly after the job is done', 'Before the job'], ans: 1, why: 'Ask while they still remember how good it was.' }
      ] }
    ]
  },
  {
    id: 'm8-winback', module: 8, title: 'Build guide: old customer win-back', minutes: 20,
    blocks: [
      { type: 'video', label: 'Build it with me: old customer win-back', note: 'Screen recording coming soon.' },
      { type: 'text', title: 'What it does', body: 'Every business has a list of old customers and enquiries nobody ever messages. This sends them a short, personal message, lets AI help handle the replies, and books interested people in. It\'s a one-off campaign you can run again every few months.' },
      { type: 'cards', items: [['Sell it to', 'Gyms, salons, dentists, kitchen fitters, estate agents: anyone with an old list'], ['Tools', 'Google Sheets, WhatsApp Business or SMS, Zapier or Make, Claude for reply drafts, a booking link'], ['Running cost', 'A few pounds per hundred messages'], ['Build time', '3 to 5 hours']] },
      { type: 'points', title: 'Step by step', items: [
        'Export their old customers and enquiries into a Sheet: name, number, what they had or asked about, when',
        'Clean it: remove duplicates, wrong numbers, and anyone who asked not to be contacted. Only message people the business is allowed to contact',
        'Write the message with the owner. A question, not a pitch: "hi [name], it\'s [owner] from [business]. you came to us for [thing] a while back, are you still looking for [thing]?"',
        'Send in batches of 50 to 100 a day, so the owner can keep up with replies',
        'Replies come into one place. Use Claude to draft a reply for each, which the owner checks and sends, or set rules: interested gets the booking link, "stop" gets removed',
        'Mark each row: Replied, Booked, Not interested, Stop',
        'Send the owner a results summary: sent, replied, booked'
      ] },
      { type: 'points', title: 'Test it', items: ['Send to 5 test numbers first, including yours', 'Reply "stop" from one: removed?', 'Reply "yes": gets the booking link?', 'Check the names show properly, not [name]'] },
      { type: 'tip', body: 'Always include a way to opt out, and never use bought lists. It\'s the law, and it protects the owner\'s name.' },
      { type: 'cards', items: [['Price', '£300–£1,000 per campaign, or setup plus a small fee per booking'], ['Upsell', 'Run it every quarter, and add the review getter for everyone who comes back']] },
      { type: 'quiz', questions: [
        { q: 'Who can you message in a win-back campaign?', opts: ['Anyone on a bought list', 'Past customers and enquiries the business is allowed to contact', 'Their competitors\' customers'], ans: 1, why: 'Only people with a real relationship with the business, and always with a way to opt out.' }
      ] }
    ]
  },
  {
    id: 'm8-booking', module: 8, title: 'Build guide: online booking and reminders', minutes: 20,
    blocks: [
      { type: 'video', label: 'Build it with me: online booking and reminders', note: 'Screen recording coming soon.' },
      { type: 'text', title: 'What it does', body: 'Customers book themselves from a link instead of messaging back and forth. They get a confirmation, a reminder the day before, and a link to move or cancel. Cancelled slots get offered to a waitlist.' },
      { type: 'cards', items: [['Sell it to', 'Barbers, salons, PTs, tutors, driving instructors, physios'], ['Tools', 'Cal.com (free plan), Zapier or Make, SMS or WhatsApp, Google Sheets'], ['Running cost', 'Free to a few pounds a month'], ['Build time', '2 to 4 hours']] },
      { type: 'points', title: 'Step by step', items: [
        'Set up Cal.com in the business\'s name: their services, how long each takes, prices, opening hours and breaks',
        'Add booking questions: name, phone, anything they need to know',
        'Connect it to their Google Calendar so nothing double-books',
        'Turn on confirmation emails, then add a Zapier or Make step to also send a text: "you\'re booked in for [service] on [day] at [time]. need to move it? [link]"',
        'Add a reminder 24 hours before by text',
        'Make a simple waitlist form. When a booking is cancelled, text the first person on the waitlist',
        'Put the booking link everywhere: Instagram bio, Google profile, website, WhatsApp auto-reply'
      ] },
      { type: 'points', title: 'Test it', items: ['Book a slot: confirmation and text arrive?', 'Book one for tomorrow: reminder arrives?', 'Cancel it: waitlist person gets a text?', 'Try to book outside opening hours: blocked?'] },
      { type: 'cards', items: [['Price', 'Setup £150–£300, then £50–£150 a month'], ['Upsell', 'Add the review getter after every appointment, and the FAQ reply assistant for DMs']] },
      { type: 'quiz', questions: [
        { q: 'Where should the booking link go?', opts: ['Only in a drawer', 'Instagram bio, Google profile, website and WhatsApp auto-reply', 'Nowhere'], ans: 1, why: 'Everywhere customers already find them.' }
      ] }
    ]
  }

];
