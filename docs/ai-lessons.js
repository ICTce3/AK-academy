/* =====================================================================
   TOPIC: USING AI FOR TECHNICAL PROJECTS (all levels in this one file)
   Each block below is one level: AK.addTopic('ai', LEVEL_NUMBER, ...).
   Lesson parts: id, title, goal, safety, learn, run, life, check, chips
   (see the top of level0.js and level1.js for what each part means).
   Extra activities for this topic:
     tryPrompt(el, {ask, example, demo}, 'id')     write a prompt, see ticks, send it to AI
     webBuilder(el, {ask, placeholder, fallback}, 'id')  AI builds a website, shown live
     copyBox(el, code, 'Label')                     code with a Copy button
     checklist(el, ['step 1','step 2'], 'id')       real-life steps to tick off
   AI tools change often: keep tool names as examples and avoid exact prices.
   ===================================================================== */

/* ---------- a sample website used when the AI is not available ---------- */
const AK_SAMPLE_SITE = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Maya's Bakes</title>
<style>
  body{margin:0;font-family:Georgia,serif;background:#fff8f0;color:#3b2a1a}
  header{background:#f4a259;color:#fff;text-align:center;padding:48px 20px}
  header h1{margin:0;font-size:44px}header p{margin:8px 0 0;font-size:18px}
  main{max-width:900px;margin:0 auto;padding:24px}
  .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}
  .card{background:#fff;border-radius:16px;padding:20px;box-shadow:0 4px 14px rgba(0,0,0,.08)}
  .card .e{font-size:48px}.price{color:#c0392b;font-weight:bold}
  .hours{background:#fde8d4;border-radius:16px;padding:20px;margin-top:24px}
  footer{text-align:center;padding:24px;color:#8a6a4a}
</style></head>
<body>
<header><h1>Maya's Bakes</h1><p>Fresh bread and cakes, baked every morning in Halifax</p></header>
<main>
  <h2>Today's favourites</h2>
  <div class="cards">
    <div class="card"><div class="e">🥖</div><h3>Sourdough loaf</h3><p>Crunchy outside, soft inside.</p><p class="price">$7</p></div>
    <div class="card"><div class="e">🧁</div><h3>Blueberry muffins</h3><p>Made with local berries.</p><p class="price">$3 each</p></div>
    <div class="card"><div class="e">🎂</div><h3>Birthday cakes</h3><p>Order 3 days ahead.</p><p class="price">from $35</p></div>
  </div>
  <div class="hours"><h2>Opening hours</h2><p>Tuesday to Saturday, 7 am – 3 pm<br>Sunday and Monday: closed</p></div>
</main>
<footer>Made with help from AI · Learn with AK</footer>
</body></html>`;

/* ===================== VERY BASIC ===================== */
AK.addTopic('ai', 0, function (K) {
const {quiz, order, sort, match, flip, promptLab, tryPrompt} = K;
return [

{id:'ai0-1', title:'What is AI?', goal:'AI is a very clever pattern-finder. It is helpful, fast, and sometimes wrong.',
 learn:[
  {pic:'robot', h:'It learned from a mountain of text', p:'A chat AI has read a huge amount of writing: books, websites, instructions. From that, it learned how words and ideas usually fit together.'},
  {pic:'chat', h:'It predicts a good answer', p:'When you ask something, it builds an answer word by word, choosing what most likely makes sense. That is why it sounds so natural.'},
  {pic:'warning', h:'It is not a person, and not always right', p:'AI does not "know" things the way you do. It can mix up facts and still sound sure. You are always the one who checks.'}],
 run(el){sort(el,{ask:'Is this a good job for AI, or does it need a real human?',bins:['Good job for AI','Needs a human'],items:[
  ['Writing a first draft of an email',0,'AI drafts fast; you check and send.','mail'],
  ['Explaining a hard word in simple language',0,'A great use: it can explain again and again.','book'],
  ['Deciding whether to take a medicine',1,'Ask a doctor or pharmacist.','heart'],
  ['Brainstorming birthday party ideas',0,'AI is brilliant at ideas.','star'],
  ['Making sure an important fact is true',1,'Check trusted sources yourself.','magnifier'],
  ['Signing a contract for you',1,'Important decisions stay with people.','file']]},'ai0-1')},
 life:[['phone','Phone keyboards guess your next word: a tiny AI.'],['tv','Streaming apps suggest shows using AI.'],['mail','Email spam filters use AI to spot junk.']],
 check:[['Why can AI be wrong while sounding sure?',['It predicts likely words, it does not truly know','It is lazy','It is always right'],0,'So always check important answers.'],
        ['Who is responsible for checking an AI answer?',['You','The AI','Nobody'],0,'You are the boss of the result.']],
 chips:[['Is AI alive or thinking?','No. It is a computer program that finds patterns. It can be very useful, but it has no feelings or wishes.']]},

{id:'ai0-2', title:'Meet the AI helpers', goal:'The main AI assistants, who makes them, and where else AI hides.',
 learn:[
  {pic:'chat', h:'Chat assistants', p:'You type (or speak), they answer. The best known are <b>ChatGPT</b>, <b>Claude</b>, <b>Gemini</b> and <b>Microsoft Copilot</b>. Most have a free version with daily limits.'},
  {pic:'phone', h:'AI inside apps you already use', p:'Email apps suggest replies, Word and Google Docs help you write, and phones can summarise notifications. Often you are already using AI.'},
  {pic:'star', h:'Try more than one', p:'Each assistant has strengths. If one answer is not great, asking another is a quick second opinion.'}],
 run(el){match(el,[['ChatGPT','OpenAI'],['Claude','Anthropic'],['Gemini','Google'],['Copilot','Microsoft'],['Meta AI','Meta (in WhatsApp and Instagram)'],['Perplexity','An AI search engine that shows its sources']],'ai0-2',{ask:'Tap an AI assistant, then who makes it or what it is.'})},
 life:[['phone','Voice assistants on phones and speakers.'],['mail','"Help me write" buttons in email apps.'],['book','Summaries at the top of web search results.']],
 check:[['Do you need to pay to start using AI assistants?',['No, most have a free version with limits','Yes, always','Only on phones'],0,'Free plans are great for learning.'],
        ['One AI gives a poor answer. A quick idea?',['Ask another AI for a second opinion','Give up on AI','Type in capital letters'],0,'Different tools, different strengths.']],
 chips:[['Which one is best?','There is no single best. For learning, pick one you like, and try a second for comparison. Plans and features change often, so check their websites.']]},

{id:'ai0-3', title:'Talk to AI like a helpful assistant', goal:'Good prompts get great answers. Start with everyday tasks.',
 learn:[
  {pic:'list', h:'Say the job', p:'Start with what you want done: "Make a 5-day dinner plan." A clear job gives a clear answer.'},
  {pic:'people', h:'Add your situation', p:'"For a family of 4, two kids who don\'t like spicy food." The AI cannot see your life, so tell it what matters.'},
  {pic:'clipboard', h:'Ask for a format', p:'"As a table, with a shopping list at the end." Now the answer is ready to use, not just to read.'}],
 run(el){promptLab(el,{ask:'Build a prompt for a week of family dinners.',kind:'helper',slots:[
   ['The job',[['Make a 5-day dinner plan',25],['Food ideas',5]]],
   ['Your situation',[['for a family of 4 with two kids who don\'t like spicy food.',25],['(say nothing)',0]]],
   ['Limits',[['Each meal under 30 minutes and budget-friendly.',25],['(no limits)',0]]],
   ['Format',[['Show it as a table, then a shopping list grouped by aisle.',25],['(any format)',0]]]],
  demo:'Mon: Chicken wraps with veg sticks (20 min)\nTue: Pasta with tomato and hidden-veg sauce (25 min)\nWed: Egg fried rice with peas (20 min)\nThu: Baked fish fingers, potato wedges, corn (30 min)\nFri: Homemade pizza on flatbreads (20 min)\n\nShopping list\nFresh: chicken, carrots, cucumber, onions, tomatoes, peas, corn, potatoes\nDry: wraps, pasta, rice, flatbreads\nFridge: eggs, cheese, fish fingers'},'ai0-3')},
 life:[['cart','Meal plans and shopping lists.'],['house','Cleaning or chore rotas for the family.'],['clock','A study timetable before exams.']],
 check:[['Which prompt gets a better answer?',['"Plan 5 dinners for 4 people, no spice, under 30 min, as a table"','"food"','"help"'],0,'Job, situation, limits, format.'],
        ['Why tell the AI about your situation?',['It cannot see your life','It likes stories','It is required by law'],0,'Context makes it personal.']]},

{id:'ai0-4', title:'Stay safe and smart with AI', goal:'Simple habits that keep you, your family and your information safe.',
 learn:[
  {pic:'lock', h:'Keep private things private', p:'Never type passwords, bank or card numbers, or ID numbers. Be careful with addresses and other people\'s personal details.'},
  {pic:'magnifier', h:'Check important answers', p:'Health, money, legal or safety answers must be checked with a trusted source or a professional.'},
  {pic:'people', h:'Kids: AI with a grown-up', p:'Children should use AI together with a parent or teacher who knows what is happening, and tell an adult if something feels wrong.'}],
 run(el){sort(el,{ask:'Is this fine, or should you be careful?',bins:['Fine','Be careful / don\'t'],items:[
  ['Ask it to explain a recipe step',0,'Perfect everyday use.','book'],
  ['Type your password so it can "fix" your account',1,'Never share passwords with anyone or any AI.','key'],
  ['Follow its medical advice instead of seeing a doctor',1,'Use AI to prepare questions, not to replace a doctor.','heart'],
  ['Ask it to check your spelling',0,'A great, safe use.','check'],
  ['Believe a surprising "fact" without checking',1,'Surprising claims need a trusted source.','warning'],
  ['A child using AI for homework help with a parent nearby',0,'Learning together is the best way.','people']]},'ai0-4')},
 life:[['shield','Banks never ask for your password, and neither should you type it into AI.'],['book','Teachers may have rules about AI for homework.'],['magnifier','Fact-check viral posts before sharing.']],
 check:[['What should you never type into an AI chat?',['Your passwords','A recipe question','A spelling check'],0,'Passwords stay with you.'],
        ['AI gives a surprising health tip. What now?',['Check with a doctor or trusted source','Do it straight away','Share it with everyone'],0,'Health answers need checking.']]},

{id:'ai0-5', title:'Project: plan something real with AI', proj:true, goal:'Write your own prompt for a real plan in your life, and get a ready-to-use answer.',
 learn:[
  {pic:'star', h:'Pick something real', p:'A birthday party, a weekend trip, a garden, a study plan, a budget for a hobby. Real tasks make the best practice.'},
  {pic:'list', h:'Use the ticks', p:'As you type, the ticks show what your prompt includes: goal, context, format, limits and audience. Aim for at least 3.'},
  {pic:'chat', h:'Then improve it', p:'Not quite right? Reply with what to change: "Make it cheaper", "Add an indoor plan if it rains".'}],
 run(el){tryPrompt(el,{ask:'Write a prompt for something you really want to plan.',placeholder:'Example: Plan a birthday party for my 8-year-old…',
  example:'Plan a birthday party for my 8-year-old who loves dinosaurs. 10 kids, at home, budget under $100. Give me a simple timeline for 2 hours, 3 games, food ideas and a shopping list, as a short checklist.',
  demo:'Dino party (2 hours, 10 kids, under $100)\n\nTimeline\n2:00 Arrive + dino colouring table\n2:20 Game 1: Dino egg hunt (plastic eggs in the garden)\n2:45 Game 2: Freeze dino (music + statues)\n3:10 Food\n3:35 Game 3: Pin the tail on the T-rex\n3:50 Cake + goodbye bags\n\nFood: mini sandwiches, fruit "volcano", popcorn, juice, dino cake\nShopping: plastic eggs, small toy dinos, paper plates, colouring sheets, cake ingredients, balloons'},'ai0-5')},
 life:[['house','Holiday plans and packing lists.'],['plant','A plan for your first vegetable garden.'],['clock','A weekly routine that actually fits your day.']],
 check:[['Your plan is too expensive. Best next step?',['Reply: "Make it cheaper, under $50"','Start a new chat','Give up'],0,'Improve by replying.'],
        ['How many ticks should a good prompt have?',['At least 3','Exactly 1','None'],0,'More detail, better answers.']]}
];
});

/* ===================== BASIC ===================== */
AK.addTopic('ai', 1, function (K) {
const {quiz, order, sort, match, flip, promptLab, tryPrompt, webBuilder} = K;
return [

{id:'ai1-1', title:'The prompt recipe', goal:'Six ingredients that turn an OK answer into a great one.',
 learn:[
  {pic:'people', h:'Role and task', p:'"You are a friendly science teacher. Explain how solar panels work." The role sets the style; the task says the job.'},
  {pic:'list', h:'Context, format, limits', p:'Who is it for, how should it look (list, table, email), and what are the limits (length, budget, time)?'},
  {pic:'star', h:'Show an example', p:'If you want a certain style, paste a short example: "Write it like this: …". AI copies patterns brilliantly.'}],
 run(el){flip(el,[
  ['Role','"You are a patient electronics teacher…"','people'],
  ['Task','"…explain what a resistor does…"','list'],
  ['Context','"…to my 12-year-old who loves cars…"','heart'],
  ['Format','"…in 5 short bullet points…"','clipboard'],
  ['Limits','"…under 100 words, no maths."','clock'],
  ['Example','"Start like this: Imagine a traffic jam…"','star']],'ai1-1')},
 life:[['mail','Role "polite office manager" for a work email.'],['book','Role "patient tutor" for homework help.'],['cart','Format "table" for comparing products.']],
 check:[['"In 5 bullet points" is which ingredient?',['Format','Role','Context'],0,'It sets the shape of the answer.'],
        ['Why give an example?',['AI copies the style you show it','It makes the prompt look longer','It is required'],0,'Show, don\'t just tell.']]},

{id:'ai1-2', title:'Write emails and messages with AI', goal:'Get polite, clear emails in seconds, then make them sound like you.',
 learn:[
  {pic:'list', h:'Give the facts as bullets', p:'List what must be said: what happened, dates, what you want. The AI turns the bullets into a smooth message.'},
  {pic:'chat', h:'Choose the tone', p:'Friendly, firm, formal, apologetic… Say it. The same facts can be written in very different ways.'},
  {pic:'check', h:'Always reread', p:'Check names, dates and promises, and change words to sound like you. You are sending it, not the AI.'}],
 run(el){tryPrompt(el,{ask:'Write a prompt asking AI to draft an email for a real situation.',
  example:'Write a polite but firm email to my landlord. Facts: the heater in my bedroom has been broken since Monday 1 December, I reported it by phone on 2 December, nobody came. Ask for a repair date this week. Under 120 words, friendly tone.',
  demo:'Subject: Bedroom heater still not working\n\nHi Sam,\n\nI hope you\'re well. The heater in my bedroom has not worked since Monday 1 December. I called on 2 December to report it, but no one has been able to visit yet.\n\nWith the cold weather, could you please confirm a repair date this week?\n\nThank you very much for your help.\n\nBest regards,\nAlex'},'ai1-2')},
 life:[['mail','Complaint and thank-you emails.'],['people','A kind message to a friend going through a hard time.'],['factory','Work updates to your team or manager.']],
 check:[['What is the best way to give AI the details?',['Short bullet facts','A long story with no dates','Nothing, it will guess'],0,'Facts in, clear email out.'],
        ['Before sending an AI email, you should…',['Reread it and check names, dates and promises','Send it immediately','Add more emojis'],0,'Your name is on it.']]},

{id:'ai1-3', title:'Learn anything faster', goal:'Use AI as a patient tutor for any subject, from car engines to cooking.',
 learn:[
  {pic:'book', h:'Ask for simple first', p:'"Explain like I\'m 10" gives a gentle start. Then ask "Now explain it like I\'m 16" to go deeper.'},
  {pic:'check', h:'Let it test you', p:'"Quiz me with 5 questions, one at a time." Being tested helps memory far more than reading.'},
  {pic:'phone', h:'Show it what you see', p:'Many AI apps accept photos: a strange dashboard light, a plant leaf, a confusing form. Ask "what is this?"'}],
 run(el){match(el,[
  ['"Explain like I\'m 10"','A simple first explanation'],
  ['"Quiz me with 5 questions, one at a time"','Test yourself'],
  ['"Give me a 2-week learning plan, 20 minutes a day"','A step-by-step path'],
  ['"Show me a real-life example"','Make it concrete'],
  ['"What mistakes do beginners make?"','Avoid common traps'],
  ['"What does this warning light mean?" + a photo','Understand what you see']],'ai1-3',{ask:'Tap a learning prompt, then what it is for.'})},
 life:[['car','Understand a car warning light before calling the garage.'],['plant','Learn why plant leaves turn yellow.'],['speaker','Learn guitar chords with a daily practice plan.']],
 check:[['Which prompt best helps you remember?',['"Quiz me, one question at a time"','"Write an essay"','"Say hi"'],0,'Testing beats re-reading.'],
        ['The explanation is too hard. Next step?',['Ask: "Explain it more simply, like I\'m 10"','Give up','Copy it out'],0,'AI never gets tired of re-explaining.']]},

{id:'ai1-4', title:'Photos, voice and files', goal:'AI can read pictures, listen to you and summarise documents. Use it wisely.',
 learn:[
  {pic:'phone', h:'Photos and screenshots', p:'Take a photo of an error message, a broken part or a confusing letter and ask what it means and what to do.'},
  {pic:'speaker', h:'Voice mode', p:'Talk instead of typing: great while cooking, driving (hands-free and safely) or when you are tired.'},
  {pic:'file', h:'Files and PDFs', p:'Upload a long manual and ask for "the 5 steps I actually need". Check important details against the original.'}],
 run(el){sort(el,{ask:'Great use, or think twice?',bins:['Great use','Think twice'],items:[
  ['A photo of an error message on your screen: "what does this mean?"',0,'Perfect: AI reads it and explains.','tv'],
  ['A 60-page manual: "give me the 5 key setup steps"',0,'Huge time saver. Check against the manual.','book'],
  ['Voice chat for recipe steps while your hands are messy',0,'Hands-free help.','speaker'],
  ['A photo of your passport or bank card',1,'Never upload ID or card details.','lock'],
  ['A photo of a plant\'s leaves: "what is wrong?"',0,'Good start, then confirm with a garden centre if serious.','plant'],
  ['A work file full of customer details',1,'Check your company rules first.','people']]},'ai1-4')},
 life:[['tv','Screenshot an error, ask what it means.'],['car','Photo of a tyre label: which tyres fit?'],['mail','Upload a confusing bill and ask for a summary.']],
 check:[['Which upload should you avoid?',['A photo of your bank card','A screenshot of an error','A plant photo'],0,'Never share card or ID details.'],
        ['AI summarised a manual. Before relying on it…',['Check key details against the original','Throw away the manual','Nothing'],0,'Summaries can miss things.']]},

{id:'ai1-5', title:'Project: build a website without code', proj:true, goal:'Describe a website in plain words. AI builds it. You see it live, then publish it for free.',
 learn:[
  {pic:'chat', h:'Describe it like a brief', p:'What is the site for? What sections (welcome, products, hours, contact)? Colours and feeling? Who will visit it?'},
  {pic:'tv', h:'Look, then improve', p:'See your site live below. Want changes? Edit your description ("make it blue", "add a photo gallery section") and build again.'},
  {pic:'cloud', h:'Publish it free', p:'Download <b>index.html</b>, create a GitHub repository, upload the file and turn on <b>Settings → Pages</b>, exactly like your Learn with AK site.'}],
 run(el){webBuilder(el,{ask:'Example: "A one-page website for my bakery called Maya\'s Bakes in Halifax. Warm orange colours. Sections: welcome banner, 3 favourite products with prices, opening hours, and a footer. Friendly and simple, works on phones."',
  placeholder:'Describe your website: what it is for, the sections, colours and feeling…',fallback:AK_SAMPLE_SITE},'ai1-5')},
 life:[['cart','A page for a small business or side hustle.'],['people','A club, team or family event page.'],['star','A personal portfolio to show your projects.']],
 check:[['How do you publish your page for free?',['Upload index.html to GitHub and turn on Pages','Email it to Google','Print it'],0,'Just like your academy site.'],
        ['The colours are wrong. What do you do?',['Change the description and build again','Start a new career','Nothing can be done'],0,'Describe, look, improve.']],
 chips:[['Do I own the website the AI made?','Yes, the file is yours to use, change and publish. Just make sure any text, names or pictures you add are yours or allowed to be used.']]}
];
});

/* ===================== INTERMEDIATE ===================== */
AK.addTopic('ai', 2, function (K) {
const {quiz, order, sort, match, flip, promptLab, tryPrompt, py} = K;
return [

{id:'ai2-1', title:'Ways to build websites and apps with AI', goal:'Three routes, from a free single page to a full app, and how to pick one.',
 learn:[
  {pic:'chat', h:'Route 1: AI chat + free hosting', p:'Ask a chat AI for a one-page site, then host it free on GitHub Pages. Simple, free and you own every file.'},
  {pic:'house', h:'Route 2: website builders with AI', p:'Wix, Squarespace and similar builders now have AI that drafts your site, then you edit by dragging things around. Good for shops and bookings. Many charge monthly for your own domain.'},
  {pic:'gear', h:'Route 3: AI app builders', p:'Tools like Lovable, Bolt, Replit and v0 build whole apps (logins, databases, payments) from a description. They have small free plans with limits; check their pricing pages.'}],
 run(el){sort(el,{ask:'Which route fits best?',bins:['AI chat + GitHub Pages','Website builder','AI app builder'],items:[
  ['A one-page site for a local bakery',0,'Simple and free: one file is enough.','cart'],
  ['An online shop with products and payments, no coding',1,'Builders have shops and payments ready-made.','cart'],
  ['An app with user logins and a database',2,'App builders set up logins and data for you.','lock'],
  ['A portfolio you want to edit by drag-and-drop',1,'Visual editing is their strength.','star'],
  ['A quick working prototype to show your boss tomorrow',2,'Describe it, get a working demo fast.','factory'],
  ['A school project page',0,'Free, simple and yours.','book']]},'ai2-1')},
 life:[['cart','Small businesses launch their first site in a weekend.'],['people','Clubs build sign-up pages without a developer.'],['factory','Teams prototype internal tools before IT builds them properly.']],
 check:[['Cheapest way to publish a simple one-page site?',['AI chat + GitHub Pages','A paid app builder','Printing it'],0,'Free hosting, files you own.'],
        ['You need logins and a database quickly, without code. Best route?',['An AI app builder','A single HTML file','A spreadsheet'],0,'That is what they are built for.']],
 chips:[['Are AI app builders free?','Most have a free plan with daily or monthly limits, and paid plans for more. Prices and limits change often, so check each tool\'s pricing page before you start.']]},

{id:'ai2-2', title:'Connectors: let AI see your email and calendar', goal:'Connect AI to your own apps safely, so it can find, summarise and draft for you.',
 learn:[
  {pic:'plug', h:'What a connector is', p:'A connector is a secure link between an AI assistant and one of your apps: Gmail, Outlook, Google Calendar, OneDrive, Drive and more. Assistants like Claude and ChatGPT offer them; which ones you get depends on your plan.'},
  {pic:'shield', h:'You choose what it can do', p:'When you connect, a screen shows the permissions: read only, or also draft and send. Give only what you need, and you can disconnect at any time.'},
  {pic:'mail', h:'What you can ask', p:'"Summarise my unread emails from today." "What did Sam say about the budget?" "Draft a reply to the supplier, but don\'t send it."'}],
 run(el){order(el,['Decide what you want help with (e.g. summarise my inbox)','Connect only the app you need (e.g. Gmail or Outlook)','Read the permissions screen: read only, or draft/send too?','Start with read-only questions like "summarise my unread email"','Review every draft yourself before anything is sent','Disconnect apps you no longer use'],'ai2-2',{ok:'Safe and useful: you stay in control.'})},
 life:[['mail','Morning summary of what needs a reply.'],['clock','"When am I free next week for 1 hour?"'],['file','Find that one document without searching folders.']],
 check:[['What should you do before AI sends an email for you?',['Review the draft yourself','Nothing, it is automatic','Ask a friend'],0,'Always review before sending.'],
        ['Best first question after connecting your email?',['A read-only one, like "summarise my unread email"','"Delete everything old"','"Email all my contacts"'],0,'Start safe.']],
 chips:[['Is it safe to connect my email?','Connectors use the app\'s own secure sign-in, and you control permissions. Use them with your own accounts, follow your workplace rules, and review anything before it is sent.']]},

{id:'ai2-3', title:'Email on autopilot (free tools first)', goal:'Many email chores need no AI at all. Use the right tool for each job.',
 learn:[
  {pic:'mail', h:'Rules and filters: free and instant', p:'Gmail filters and Outlook rules move, label or forward emails automatically. Perfect for newsletters, alerts and receipts.'},
  {pic:'file', h:'Templates for repeat answers', p:'Save replies you send often as templates (Gmail) or Quick Parts / My Templates (Outlook). One click, done.'},
  {pic:'robot', h:'AI for the tricky ones', p:'Use AI (with a connector, or by pasting the email) to draft careful replies and summaries. Automation platforms like Zapier, Make and Power Automate can glue it all together.'}],
 run(el){match(el,[
  ['Move all newsletters into a folder','A Gmail filter / Outlook rule'],
  ['Send the same answer to many people','A saved template'],
  ['Reply carefully to an upset customer','An AI draft that you edit'],
  ['Summarise 30 unread emails each morning','AI with an email connector'],
  ['Save every invoice attachment to a cloud folder','An automation platform (Zapier, Make, Power Automate)']],'ai2-3',{ask:'Tap an email chore, then the best tool for it.'})},
 life:[['mail','Receipts filed automatically into a "Receipts" folder.'],['factory','Supplier alerts forwarded to the right person.'],['clock','10 minutes saved every morning adds up to over 40 hours a year.']],
 check:[['Free way to move newsletters automatically?',['A filter or rule','A paid AI plan','Deleting your account'],0,'Built into Gmail and Outlook.'],
        ['When is AI the right tool for email?',['Tricky replies and summaries','Moving newsletters','Never'],0,'Use simple tools first, AI for judgement jobs.']]},

{id:'ai2-4', title:'Spreadsheets: formulas in plain English', goal:'Describe what you want; AI writes the Excel or Google Sheets formula.',
 learn:[
  {pic:'chart', h:'Say what you want, not how', p:'"Count how many rows in column D say FAIL" is enough. The AI replies with a formula, like <code>=COUNTIF(D:D,"FAIL")</code>.'},
  {pic:'list', h:'Tell it your columns', p:'Say what is in each column: "A = date, B = station, C = boards tested". Then the formula points at the right cells.'},
  {pic:'check', h:'Test on a few rows', p:'Try the formula where you know the answer. If it is wrong, tell the AI what you got and what you expected.'}],
 run(el){match(el,[
  ['=SUM(B2:B10)','Add up all the numbers in B2 to B10'],
  ['=AVERAGE(C2:C31)','The average of the month\'s values'],
  ['=IF(C2>25,"Hot","OK")','Label each row Hot or OK'],
  ['=COUNTIF(D:D,"FAIL")','Count how many say FAIL'],
  ['=XLOOKUP(A2,Prices!A:A,Prices!B:B)','Look up a price from another sheet']].map(p=>[`<code>${p[0]}</code>`,p[1]]),'ai2-4',{ask:'Tap a formula, then what it does.'})},
 life:[['cart','Family budget: totals per month.'],['clipboard','Test results: count passes and fails.'],['chart','Sales: average per day.']],
 check:[['What should you tell the AI along with your request?',['What is in each column','Your favourite colour','Nothing'],0,'Then the formula uses the right cells.'],
        ['How do you check an AI formula?',['Try it where you already know the answer','Trust it','Delete the data'],0,'Test before relying on it.']]},

{id:'ai2-5', title:'Project: email triage robot', proj:true, goal:'Tell the computer which emails go where, then watch your messy inbox sort itself. Then see how AI handles the tricky ones.',
 learn:[
  {pic:'mail', h:'Rules = word → folder', p:'A rule says: "if the subject has the word <i>newsletter</i>, put it in the <b>Reading</b> folder." Outlook rules and Gmail filters work exactly like this.'},
  {pic:'list', h:'Order matters', p:'Rules are checked from the top. The first one that matches wins, so put the most important rule (like "urgent") at the top.'},
  {pic:'robot', h:'AI for the tricky ones', p:'Emails your rules can\'t sort land in <b>Needs me</b>. Those need a human to think, and that\'s where AI helps: it reads them and writes a reply for you to check.'}],
 run(el){K.ruleBuilder(el,{ask:'Press <b>▶ Sort it!</b> and watch. Then the challenge: one email ends up in "Needs me" but shouldn\'t. Add a rule so <b>invoices</b> go to <b>Finance</b>.',
  items:[["Weekly newsletter: 10 gadget deals","shop@deals.com"],["URGENT: line 3 test station down","ops@factory.com"],["Your receipt for order 4471","orders@store.com"],["Invoice 2231 for November","billing@supplier.com"],["Lunch on Friday?","sam@friends.com"],["Newsletter: AI tips of the week","news@ai-tips.com"]],
  rules:[['urgent','Do now'],['newsletter','Reading'],['receipt','Receipts']],
  folders:['Do now','Reading','Receipts','Finance'],
  goal:(f)=>f['Finance'].some(m=>/invoice/i.test(m[0]))&&f['Needs me'].length===1?true:f['Finance'].length?'Close! Check that only the invoice went to Finance.':'The invoice is still in "Needs me". Tap <b>+ Add a rule</b>, type <b>invoice</b>, pick <b>Finance</b>, then press ▶ Sort it! again.',
  ok:'Your robot files invoices automatically. The same rule in Outlook or Gmail takes 1 minute to set up.',
  aiAsk:L=>'Here are emails my rules could not sort:\n'+L.map(m=>`- "${m[0]}" from ${m[1]}`).join('\n')+'\nFor each one: say in a few words what it is about, pick a folder (Do now, Reply later or Reading), and write a short, friendly one-line reply I could send.',
  aiDemo:'📧 "Lunch on Friday?" from sam@friends.com\nWhat it is: a friend asking if you\'re free for lunch on Friday.\nFolder: Reply later\nSuggested reply: "Hi Sam! Friday works for me. How about 12:30?"\n\nCheck it before you send: AI doesn\'t know your calendar unless you connect it.'},'ai2-5')},
 life:[['mail','Outlook rules and Gmail filters work exactly like this.'],['factory','Support teams auto-sort tickets by keywords.'],['clock','A tidy inbox means only "Needs me" needs your time.']],
 check:[['Why put the "urgent" rule first?',['The first matching rule wins','It looks nicer','Rules are random'],0,'Important rules go at the top.'],
        ['Where are AI drafts most useful?',['The "Needs me" emails no rule catches','Newsletters','Receipts'],0,'Rules do the easy sorting; AI helps with judgement.']]}
];
});

/* ===================== ADVANCED ===================== */
AK.addTopic('ai', 3, function (K) {
const {quiz, order, sort, match, flip, spot, promptLab, tryPrompt, copyBox, checklist} = K;
const LABEL_SCRIPT = `// Learn with AK: label invoices and receipts automatically
function labelInvoices() {
  // find (or create) a label called Finance
  var label = GmailApp.getUserLabelByName('Finance') || GmailApp.createLabel('Finance');
  // search like you would in the Gmail search box
  var threads = GmailApp.search('in:inbox (invoice OR receipt) newer_than:7d');
  for (var i = 0; i < threads.length; i++) {
    threads[i].addLabel(label);        // only adds a label: nothing is deleted
  }
  Logger.log('Labelled ' + threads.length + ' email threads');
}`;
return [

{id:'ai3-1', title:'Automation platforms: when this, do that', goal:'Connect your apps so jobs happen by themselves, with no code.',
 learn:[
  {pic:'bell', h:'Trigger: when this happens…', p:'Something starts the automation: a new email, a form submitted, a file added, or a time like "every Monday at 8:00".'},
  {pic:'gear', h:'Action: …do that', p:'Then the platform does the work: save a file, add a spreadsheet row, send a message, create a calendar event, or ask an AI to summarise.'},
  {pic:'cloud', h:'The platforms', p:'Zapier and Make are easy, web-based and have small free plans. Power Automate comes with many Microsoft 365 plans. IFTTT suits home gadgets. n8n is free if you host it yourself.'}],
 run(el){sort(el,{ask:'Is this a trigger (when) or an action (do)?',bins:['Trigger (when…)','Action (do…)'],items:[
  ['A new email arrives with an attachment',0,'Something happened.','mail'],
  ['Save the attachment to OneDrive',1,'The work that gets done.','cloud'],
  ['A form is submitted',0,'Something happened.','clipboard'],
  ['Send me a Teams or Slack message',1,'The work that gets done.','chat'],
  ['Every Monday at 8:00',0,'A time can be a trigger.','clock'],
  ['Add a row to a spreadsheet',1,'The work that gets done.','chart'],
  ['A new file appears in a folder',0,'Something happened.','file'],
  ['Create a calendar event',1,'The work that gets done.','clock']]},'ai3-1')},
 life:[['mail','Invoices saved to a folder automatically.'],['clipboard','Form answers go straight into a spreadsheet.'],['house','Lights turn on when your phone arrives home (IFTTT).']],
 check:[['"Every Friday at 5 pm" is a…',['Trigger','Action','Mistake'],0,'Time can start an automation.'],
        ['Free option if you can run your own server?',['n8n (self-hosted)','Only paid tools','None exist'],0,'Free software, you run it.']],
 chips:[['Which platform should I try first?','If you use Microsoft 365 at work, try Power Automate. Otherwise Zapier or Make are friendly starts. Check each one\'s free plan limits on their website.']]},

{id:'ai3-2', title:'Your own custom assistant', goal:'Save your instructions once, so the AI always knows your style, rules and background.',
 learn:[
  {pic:'save', h:'Write the instructions once', p:'Most assistants let you save instructions and files: Projects (Claude, ChatGPT), Gems (Gemini), or skills and plugins. Names vary; the idea is the same.'},
  {pic:'file', h:'Give it reference files', p:'Add your price list, product manual or writing examples. Now answers use your real information.'},
  {pic:'people', h:'Share it with your team', p:'One good set of instructions can help a whole team give consistent answers.'}],
 run(el){tryPrompt(el,{ask:'Write the instructions for a custom assistant that helps you with something you do often.',
  example:'You are my email helper for work. I am a test team lead in an electronics factory. Write short, polite, professional replies under 120 words. Use bullet points for actions and dates. Always end with: Best regards, AK. Never promise delivery dates; say I will confirm.',
  demo:'Saved! From now on, a typical reply would look like:\n\nHi Priya,\n\nThanks for the update. Next steps:\n• Retest the 12 failed boards on Station 2 today\n• Share the results by 3 pm\n\nI will confirm the shipping date once testing is complete.\n\nBest regards,\nAK'},'ai3-2')},
 life:[['mail','An email helper with your sign-off and tone.'],['book','A study buddy loaded with your course notes.'],['cart','A product helper with your shop\'s price list.']],
 check:[['Why save instructions instead of repeating them?',['Consistent answers without retyping','It costs less ink','No reason'],0,'Set once, use every day.'],
        ['What makes a custom assistant really useful?',['Your own reference files and clear rules','A funny name','A long title'],0,'Real information in, real answers out.']]},

{id:'ai3-3', title:'Scripts that AI writes for you', goal:'Small scripts automate Gmail, Sheets and Excel. AI writes them; you read them before running.',
 learn:[
  {pic:'file', h:'Free scripting tools', p:'<b>Google Apps Script</b> is free with any Google account and controls Gmail, Sheets and Calendar. Microsoft has <b>Office Scripts</b> and Power Automate. Python runs on your own computer.'},
  {pic:'magnifier', h:'Read before you run', p:'A script can change or delete things in your account. Ask the AI to explain each line, and look for words like delete, trash or send.'},
  {pic:'shield', h:'Test on something small', p:'Try it on a test label, a copy of the sheet, or a few emails first.'}],
 run(el){spot(el,{ask:'You asked the AI: "Write an Apps Script that ARCHIVES newsletters in my inbox." Tap the dangerous line before you run it!',
  code:`function archiveNewsletters() {
  var threads = GmailApp.search('in:inbox newsletter');
  for (var i = 0; i < threads.length; i++) {
    threads[i].moveToTrash();
  }
}`,line:4,why:'<code>moveToTrash()</code> deletes the emails! You asked to archive, so it should be <code>moveToArchive()</code>. Always read before running.',hint:'Which line actually does something to the emails?'},'ai3-3')},
 life:[['mail','Auto-label invoices in Gmail.'],['chart','Clean up a messy spreadsheet in one click.'],['clock','Send yourself a daily summary email.']],
 check:[['Which word in a script should make you look twice?',['delete / trash','label','log'],0,'Those change or remove things.'],
        ['Is Google Apps Script free?',['Yes, with a Google account','Only for companies','No'],0,'It runs in Google\'s cloud.']]},

{id:'ai3-4', title:'Ask AI to fix tech problems', goal:'Describe a tech problem the right way and get step-by-step help, safest steps first.',
 learn:[
  {pic:'tv', h:'Device and software', p:'"Windows 11 laptop, new Outlook app" or "iPhone 15, iOS". Fixes are different for every system.'},
  {pic:'bug', h:'The exact error', p:'Copy the exact error message or take a screenshot. "It doesn\'t work" is impossible to fix; "Error 0x800CCC0E" is searchable.'},
  {pic:'list', h:'What you already tried', p:'This saves time and avoids repeating steps. Ask for steps one at a time, safest first, and say if you are a beginner.'}],
 run(el){promptLab(el,{ask:'Build a tech-support prompt.',kind:'helper',slots:[
   ['Device and software',[['My laptop runs Windows 11 and the new Outlook app.',20],['My computer.',5]]],
   ['What happened',[['Since this morning, my emails get stuck in the Outbox.',20],['Email broke.',5]]],
   ['Exact error',[['The error says: "Sending failed. Check your connection."',20],['(no error given)',0]]],
   ['What you tried',[['I restarted Outlook and the internet works in my browser.',20],['(nothing said)',0]]],
   ['How to answer',[['Give me steps one at a time, safest first. I am not technical.',20],['Fix it.',5]]]],
  demo:'Let\'s go one step at a time.\n\nStep 1: Check if Outlook is set to offline. Look at the bottom bar or the View menu for "Work offline" and turn it off.\n\nDid that help? If not, reply "next" and we will try Step 2: sign out of your account in Outlook settings and sign in again.'},'ai3-4')},
 life:[['wifi','Wi-Fi keeps dropping? Same method.'],['phone','A phone app that won\'t open.'],['factory','A test station software error at work.']],
 check:[['What helps the AI most?',['The exact error message','"It is broken"','Your password'],0,'Exact errors lead to exact fixes.'],
        ['Why ask for "safest steps first"?',['To avoid risky changes before simple fixes','It sounds polite','No reason'],0,'Restart before reinstall!']]},

{id:'ai3-5', title:'Project: Gmail auto-labeller', proj:true, goal:'Set up a real script in your own Gmail that labels invoices automatically, every hour.',
 safety:'This script only adds labels. It never deletes or sends anything. Use your own personal account, and for work accounts follow your company\'s rules.',
 learn:[
  {pic:'mail', h:'What it does', p:'It searches your inbox for "invoice" or "receipt" from the last 7 days and adds a <b>Finance</b> label. Nothing is deleted.'},
  {pic:'clock', h:'Make it automatic', p:'A time trigger runs it every hour, so new invoices get labelled while you sleep.'},
  {pic:'shield', h:'The permission screen', p:'Google will ask you to allow the script to manage your Gmail, and may warn that the app isn\'t verified. That is normal for your own script; read it, then allow.'},
  {pic:'plug', h:'Using Outlook?', p:'You don\'t need a script: create a rule (Settings → Mail → Rules) that moves emails containing "invoice" into a Finance folder.'}],
 run(el){el.innerHTML='<div class="cb"></div><div class="cl"></div>';copyBox(el.querySelector('.cb'),LABEL_SCRIPT,'Apps Script: labelInvoices');
  checklist(el.querySelector('.cl'),[
   'Go to <b>script.google.com</b> (signed in to your Gmail) and click <b>New project</b>',
   'Delete the sample code, paste the script above, and click <b>Save</b> (💾)',
   'Choose <b>labelInvoices</b> at the top and click <b>Run</b>',
   'Read the permission screen, then <b>Allow</b> (for unverified-app warnings: Advanced → Go to project)',
   'Open Gmail: check emails with "invoice" or "receipt" now have the <b>Finance</b> label',
   'Back in Apps Script: <b>Triggers</b> (⏰) → <b>Add Trigger</b> → labelInvoices, time-driven, every hour → Save'],'ai3-5',{ask:'Do it for real, and tick each step:',ok:'Your Gmail now organises itself. Ask an AI to change the search words to fit your needs.'})},
 life:[['mail','Receipts for taxes, all in one label.'],['factory','Supplier invoices labelled for the accounts team.'],['clock','Runs every hour, for free.']],
 check:[['What does this script do to your emails?',['Only adds a Finance label','Deletes them','Forwards them'],0,'Safe by design.'],
        ['How do you make it run by itself?',['Add a time-driven trigger','Keep the page open forever','Run it by hand'],0,'Triggers run it on schedule.']],
 chips:[['Can I change what it looks for?','Yes. Change the search text, e.g. \'in:inbox (invoice OR bill OR statement)\'. It works exactly like the Gmail search box.']]}
];
});

/* ===================== VERY ADVANCED ===================== */
AK.addTopic('ai', 4, function (K) {
const {quiz, order, sort, match, lab, flip, copyBox, checklist} = K;
const FORM_SCRIPT = `// Learn with AK: email me every new Google Form response
function onFormSubmit(e) {
  var answers = e.namedValues;              // the answers, by question
  var body = 'New form response:\\n\\n';
  for (var question in answers) {
    body += question + ': ' + answers[question].join(', ') + '\\n';
  }
  var me = Session.getEffectiveUser().getEmail();
  MailApp.sendEmail(me, 'New form response', body);
}`;
return [

{id:'ai4-1', title:'Build a real web app with AI', goal:'See how the pieces of a real app fit together, using Learn with AK itself as the example.',
 learn:[
  {pic:'tv', h:'The front: what people see', p:'HTML pages (like this academy) hosted for free on <b>GitHub Pages</b>.'},
  {pic:'lock', h:'The back: data and logins', p:'<b>Supabase</b> stores students, plans and progress, and handles logins. A database is a set of organised tables.'},
  {pic:'shield', h:'The helper: secrets stay secret', p:'A <b>Cloudflare Worker</b> keeps secret keys safe, talks to the AI and to <b>Stripe</b> for payments. AI wrote all of it, and you put it together step by step.'}],
 run(el){match(el,[['GitHub Pages','Hosts the website pages (free)'],['Supabase','Database and logins'],['Cloudflare Worker','Private helper that keeps secret keys safe'],['Stripe','Takes payments'],['Groq (AI API)','Gives Ask AK\'s answers'],['config.js','Public settings the page reads']],'ai4-1',{ask:'You built all of these! Tap each piece, then its job.'})},
 life:[['phone','Almost every app has a front, a back and helpers.'],['cart','Online shops: pages + database + payments.'],['star','You already run one: Learn with AK.']],
 check:[['Why not put secret keys in the website?',['Anyone can read the website\'s code','It is slower','Websites cannot hold text'],0,'Secrets go in the private helper.'],
        ['What does the database store?',['Students, plans and progress','The page colours','Nothing'],0,'Organised tables of data.']]},

{id:'ai4-2', title:'APIs and webhooks in plain words', goal:'How apps talk to each other: the waiter and the doorbell.',
 learn:[
  {pic:'chat', h:'API = a restaurant waiter', p:'Your app does not cook; it asks the waiter (the API) for a dish from the kitchen (another service). It is a menu of requests you are allowed to make.'},
  {pic:'key', h:'API key = membership card', p:'A secret key proves who is asking, and lets the service count usage. That is why keys must stay secret.'},
  {pic:'bell', h:'Webhook = a doorbell', p:'Instead of you asking "anything new?" every minute, the other service rings your doorbell when something happens, like Stripe saying "payment done".'}],
 run(el){order(el,['A student pays on Stripe\'s page','Stripe "rings the doorbell": it sends a webhook to your helper','The helper checks the signature to prove it really came from Stripe','The helper updates that student\'s plan to Premium in the database','The student\'s page reads the plan and unlocks Premium'],'ai4-2',{ok:'That is exactly what happens in your academy.'})},
 life:[['phone','Weather apps call a weather API.'],['cart','Shops get a webhook when a parcel is delivered.'],['mail','Automation platforms are built on APIs and webhooks.']],
 check:[['What is a webhook most like?',['A doorbell','A waiter','A key'],0,'The service rings you.'],
        ['Why check the webhook signature?',['So nobody can fake a payment message','To make it faster','It is decoration'],0,'Proof it came from Stripe.']]},

{id:'ai4-3', title:'AI agents: AI that does things', goal:'Agents can browse, click, fill in forms and run tasks. Decide what they may do on their own.',
 learn:[
  {pic:'robot', h:'From answering to doing', p:'An agent is an AI that uses tools: it can search the web, open apps, fill forms, run code or work through a task list step by step.'},
  {pic:'shield', h:'Permissions and approvals', p:'Good agents ask before important actions: sending, buying, deleting. Keep those approvals switched on.'},
  {pic:'magnifier', h:'Watch the first runs', p:'Watch what the agent does the first few times, like training a new helper, before trusting it alone.'}],
 run(el){sort(el,{ask:'Let the agent do it alone, or should it ask you first?',bins:['Agent can do it','Ask me first'],items:[
  ['Search the web and compare prices of 3 multimeters',0,'Read-only research is low risk.','magnifier'],
  ['Draft a reply to a customer (not send)',0,'A draft changes nothing until you send it.','mail'],
  ['Send an email to your boss',1,'Anything sent in your name needs your OK.','mail'],
  ['Buy something online',1,'Money always needs approval.','cart'],
  ['Delete old files from your drive',1,'Deleting can\'t always be undone.','warning'],
  ['Make a weekly summary of your calendar',0,'Read-only and useful.','clock']]},'ai4-3')},
 life:[['cart','Agents that research products and fill your basket, then you approve.'],['factory','Agents that collect test data and draft reports.'],['clock','Assistants that book meetings after you confirm.']],
 check:[['Which action should always need your approval?',['Paying for something','Summarising a web page','Drafting a note'],0,'Money and sending need you.'],
        ['Best way to start with a new agent?',['Watch its first runs closely','Give it full access right away','Never use one'],0,'Trust is earned.']]},

{id:'ai4-4', title:'Scheduled helpers: AI that works while you sleep', goal:'Let tasks run on a schedule, and work out when automation is worth it.',
 learn:[
  {pic:'clock', h:'Scheduled tasks', p:'Many tools can run on a timetable: a morning briefing of emails and meetings, a weekly report, a reminder to check a sensor log. Look for "scheduled tasks", triggers or recurrences.'},
  {pic:'chart', h:'Is it worth it?', p:'Minutes saved per day × days per month = time saved. If setting it up takes 2 hours and it saves 15 minutes a day, it pays back in about 8 working days.'},
  {pic:'magnifier', h:'Check in on it', p:'Look at the results now and then. Things change (new email formats, new staff) and automations can quietly stop working.'}],
 run(el){lab(el,{ask:'Is this automation worth it? Find a setup that saves at least 10 hours a month.',
  inputs:[{k:'m',label:'Minutes saved per day',min:5,max:90,step:5,val:5,unit:'min'},{k:'d',label:'Days used per month',min:4,max:30,step:1,val:5,unit:'days'}],
  calc:v=>{const h=v.m*v.d/60;return {big:h.toFixed(1)+' hours / month',sub:`${v.m} min × ${v.d} days ÷ 60 = ${h.toFixed(1)} h. That is ${Math.round(h*12)} hours a year.`,ok:h>=10,
   msg:h>=10?'<span class="ok">Worth automating!</span> That is more than a full working day every month.':'Small saving. Fine for fun, but maybe automate something bigger first.'}},
  pic:v=>{const h=v.m*v.d/60,f=Math.min(1,h/40);return `<svg viewBox="0 0 260 160"><circle cx="130" cy="80" r="60" fill="none" stroke="var(--line)" stroke-width="18"/><circle cx="130" cy="80" r="60" fill="none" stroke="${h>=10?'var(--ok)':'var(--glow)'}" stroke-width="18" stroke-dasharray="${377*f} 377" transform="rotate(-90 130 80)"/><text x="130" y="88" text-anchor="middle" font-size="22" font-weight="800" fill="var(--ink)">${h.toFixed(0)} h</text></svg>`}},'ai4-4')},
 life:[['mail','A 7 am summary of what needs attention today.'],['clipboard','A Friday report built automatically.'],['thermo','A daily check that a fridge or freezer log stayed safe.']],
 check:[['15 minutes saved a day, 20 days a month. Hours saved?',['5','15','300'],0,'15 × 20 = 300 minutes = 5 hours.'],
        ['Why check scheduled automations now and then?',['They can quietly break when things change','They get tired','No need'],0,'Keep an eye on them.']]},

{id:'ai4-5', title:'Project: form → spreadsheet → email alert', proj:true, goal:'Build a free system: someone fills in a form, the answer lands in a sheet, and you get an email.',
 learn:[
  {pic:'clipboard', h:'The form', p:'A Google Form collects requests: a repair request, a club sign-up, an order. It\'s free with a Google account.'},
  {pic:'chart', h:'The sheet', p:'Link the form to a Google Sheet. Every answer becomes a new row automatically.'},
  {pic:'mail', h:'The alert', p:'A short Apps Script runs on each new answer and emails you the details. No paid tools needed.'}],
 run(el){el.innerHTML='<div class="cb"></div><div class="cl"></div>';copyBox(el.querySelector('.cb'),FORM_SCRIPT,'Apps Script: onFormSubmit');
  checklist(el.querySelector('.cl'),[
   'Create a Google Form (forms.google.com) with 2–3 questions, e.g. Name, What needs fixing?, How urgent?',
   'In the form: <b>Responses</b> → <b>Link to Sheets</b> → create a new spreadsheet',
   'In the spreadsheet: <b>Extensions</b> → <b>Apps Script</b>; delete the sample, paste the script above and <b>Save</b>',
   '<b>Triggers</b> (⏰) → <b>Add Trigger</b> → onFormSubmit · From spreadsheet · On form submit → Save → Allow permissions',
   'Submit a test answer in your form',
   'Check your email: a "New form response" message has arrived 🎉'],'ai4-5',{ask:'Build it for real, and tick each step:',ok:'You built a small business system for free: forms, data and alerts.'})},
 life:[['house','Home repair requests for a landlord.'],['people','Club or event sign-ups with instant alerts.'],['factory','Equipment fault reports sent to the right person.']],
 check:[['Where does each form answer go?',['A new row in the linked sheet','Nowhere','Into the trash'],0,'Forms + Sheets work together.'],
        ['What makes the script run on every answer?',['The "On form submit" trigger','Pressing Run every time','Magic'],0,'Triggers run scripts automatically.']],
 chips:[['Can it send the alert to someone else?','Yes. Replace "me" in MailApp.sendEmail(me, …) with their email address in quotes, like \'repairs@example.com\'.']]}
];
});

/* ===================== PROFESSIONAL ===================== */
AK.addTopic('ai', 5, function (K) {
const {quiz, order, sort, match, lab, spot, py} = K;
const WEEK_CSV = `day,station,tested,failed,top_issue
Mon,ICT-1,120,3,solder bridge
Tue,ICT-1,135,2,missing part
Wed,ICT-1,128,6,solder bridge
Thu,ICT-1,140,1,wrong part
Fri,ICT-1,110,4,solder bridge`;
return [

{id:'ai5-1', title:'Is it worth it? Choosing AI tools', goal:'Compare cost, time saved and risk before paying for an AI tool.',
 learn:[
  {pic:'chart', h:'Value = time saved × what your time is worth', p:'If a tool saves 8 hours a month and your time is worth $30 an hour, that is $240 of value.'},
  {pic:'clock', h:'Count the hidden costs', p:'Learning time, checking AI output, and fixing mistakes all take time. Be honest about them.'},
  {pic:'lock', h:'Privacy and support', p:'Where does your data go? Is the tool approved at work? Will it still exist next year? Cheap isn\'t good if it\'s risky.'}],
 run(el){lab(el,{ask:'Is this paid AI tool worth it? Find a setup where it clearly pays for itself.',
  inputs:[{k:'h',label:'Hours saved per month',min:0,max:40,step:1,val:1,unit:'h'},{k:'r',label:'Value of your time',min:15,max:100,step:5,val:20,unit:'$/h'},{k:'c',label:'Tool cost per month',min:0,max:100,step:5,val:30,unit:'$'}],
  calc:v=>{const val=v.h*v.r,net=val-v.c;return {big:(net>=0?'+':'−')+'$'+Math.abs(net)+' / month',sub:`Value $${val} (${v.h} h × $${v.r}) − cost $${v.c}`,ok:net>=v.c&&v.c>0,
   msg:net>=v.c&&v.c>0?'<span class="ok">Clearly worth it!</span> It returns at least double what it costs.':net>=0?'Barely pays off. Fine, but check the hidden costs.':'<span class="no">Costs more than it saves.</span> Try the free version first.'}},
  pic:v=>{const val=v.h*v.r,mx=Math.max(val,v.c,1);return `<svg viewBox="0 0 260 160"><rect x="40" y="${140-110*val/mx}" width="70" height="${110*val/mx}" fill="var(--ok)"/><rect x="150" y="${140-110*v.c/mx}" width="70" height="${110*v.c/mx}" fill="var(--cu)"/><text x="75" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="var(--mute)">value</text><text x="185" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="var(--mute)">cost</text></svg>`}},'ai5-1')},
 life:[['factory','Managers approve tools with a simple business case like this.'],['cart','Personal: is a paid AI plan worth it for your side business?'],['clock','Try free plans first, then decide.']],
 check:[['A tool saves 2 hours a month, your time is worth $25/h, it costs $60. Worth it?',['No, value $50 is less than the cost','Yes, always','Only on weekends'],0,'Value must beat cost.'],
        ['Which is a hidden cost?',['Time spent checking AI output','The tool\'s logo','The colour of the app'],0,'Checking takes real time.']]},

{id:'ai5-2', title:'AI at work: rules and privacy', goal:'Use AI at work in a way your company, customers and the law are happy with.',
 learn:[
  {pic:'factory', h:'Know your company\'s rules', p:'Many workplaces have an AI policy and approved tools, sometimes with special business versions that keep data private. Ask if you don\'t know.'},
  {pic:'lock', h:'Customer and personal data', p:'Names, addresses and health or financial details are protected by privacy laws. Don\'t paste them into tools that aren\'t approved.'},
  {pic:'clipboard', h:'Be open about AI help', p:'Say when a document or code was drafted with AI. Reviewers then know to check it carefully.'}],
 run(el){sort(el,{ask:'Do this, or avoid it?',bins:['Do this','Avoid'],items:[
  ['Use the AI tool your company approved',0,'Approved tools have the right privacy settings.','shield'],
  ['Paste a customer list into a free personal AI account',1,'Personal data needs approved, secure tools.','people'],
  ['Replace real names with "Customer A" before asking for help',0,'Anonymising keeps the help and drops the risk.','lock'],
  ['Upload secret product designs to an unknown website',1,'Confidential files stay inside approved systems.','warning'],
  ['Tell your reviewer which parts were drafted by AI',0,'Transparency builds trust.','chat'],
  ['Let AI approve a quality decision on its own',1,'Quality decisions need a responsible person.','clipboard']]},'ai5-2')},
 life:[['factory','Engineering teams with approved AI tools.'],['heart','Hospitals: very strict rules on patient data.'],['shield','Banks: AI with strong security controls.']],
 check:[['You are unsure if a work file can go into AI. What do you do?',['Ask your manager or check the policy','Upload half of it','Upload it and hope'],0,'When in doubt, ask.'],
        ['A safe way to get help with real data?',['Replace names with made-up labels','Paste it all','Email it to friends'],0,'Anonymise first.']]},

{id:'ai5-3', title:'Catch AI mistakes (hallucinations)', goal:'AI sometimes invents details. Compare its answer with the source before you share it.',
 learn:[
  {pic:'warning', h:'What a hallucination is', p:'When AI states something that isn\'t true, like a wrong number, a made-up reference or a mixed-up name, it\'s called a hallucination. It sounds just as confident as the truth.'},
  {pic:'magnifier', h:'Check against the source', p:'For summaries, put the original next to the AI\'s version. Check every number, name and part number.'},
  {pic:'book', h:'Ask for sources', p:'For facts from the web, ask the AI for its sources, and open them. If a source does not exist or doesn\'t say that, don\'t use the claim.'}],
 run(el){spot(el,{ask:'The real test report says: "480 boards tested, 12 failed. Main cause: solder bridges on U3. Action: check the stencil for U3." Tap the line where the AI summary got it wrong.',
  code:`Weekly test summary
480 boards were tested this week.
12 boards failed (97.5% passed).
Most failures were solder bridges on U4.
Action: check the solder stencil for U3.`,line:4,why:'The report says <b>U3</b>, not U4. One wrong character could send a technician to the wrong part. Always compare part numbers.',hint:'Compare every number and part name with the real report.'},'ai5-3')},
 life:[['clipboard','Meeting notes: check names and dates.'],['book','School or work reports: check every source exists.'],['factory','Test summaries: check part numbers and counts.']],
 check:[['What is a hallucination?',['AI stating something false as if it were true','A screen glitch','A slow answer'],0,'Confident but wrong.'],
        ['Best way to check an AI summary?',['Compare it line by line with the original','Read it faster','Ask the same AI if it is sure'],0,'The source is the judge.']]},

{id:'ai5-4', title:'Document a workflow, then automate it', goal:'The professional way to find what is worth automating, and prove it worked.',
 learn:[
  {pic:'list', h:'Write down today\'s steps', p:'List exactly what you do by hand, in order. You will spot steps that are boring and repeatable.'},
  {pic:'clock', h:'Measure before and after', p:'Time it today. After automating, time it again. Real numbers make your case to managers.'},
  {pic:'star', h:'Start with one step', p:'Automate the most boring step first, run it for a week, then the next. Small wins add up.'}],
 run(el){order(el,['Write down the steps you do by hand today','Time how long the whole job takes','Mark the boring, repeatable steps','Ask AI which steps can be automated, and with which tool','Automate one step and test it for a week','Measure the time saved and share the result'],'ai5-4',{ok:'This is how improvement projects work in professional teams.'})},
 life:[['factory','Lean and continuous improvement teams work this way.'],['clipboard','Weekly reports that used to take an hour now take 5 minutes.'],['chart','Real numbers win budget for the next improvement.']],
 check:[['Why time the job before automating?',['To prove how much time was saved','To make it slower','No reason'],0,'Before and after numbers.'],
        ['What should you automate first?',['The most boring, repeatable step','The rarest task','Everything at once'],0,'Biggest easy win first.']]},

{id:'ai5-5', title:'Project: automate your weekly report', proj:true, goal:'Turn a week of test data into a summary and a ready-to-send email, in one click.',
 learn:[
  {pic:'file', h:'The data', p:'<code>week.csv</code> has one row per day: station, boards tested, boards failed and the top issue.'},
  {pic:'chart', h:'The numbers', p:'Python adds up the week, works out the pass rate and finds the most common issue.'},
  {pic:'mail', h:'The email', p:'It prints a draft email. Paste it into AI to polish the tone, or schedule the whole thing with a trigger.'}],
 run(el){py(el,`with open("week.csv") as f:
    rows = [line.split(",") for line in f.read().strip().split("\\n")[1:]]

tested = sum(int(r[2]) for r in rows)
failed = sum(int(r[3]) for r in rows)
issues = {}
for r in rows:
    issues[r[4]] = issues.get(r[4], 0) + 1
top = max(issues, key=issues.get)

print("Subject: Weekly test summary - ICT-1")
print()
print("Hi team,")
print()
print(f"This week we tested {tested} boards and {failed} failed.")
print(f"Pass rate: {round((tested - failed) / tested * 100, 1)}%")
print(f"Most common issue: {top} ({issues[top]} days)")
print()
print("Best regards,")
print("AK")`,{id:'ai5-5',files:{'week.csv':WEEK_CSV},
  check:r=>/best day/i.test(K.text(r))?true:'Challenge: add a line "Best day:" showing the day with the fewest failures (hint: <code>min(rows, key=lambda r: int(r[3]))[0]</code>).',
  ok:'Your weekly report writes itself. Next step: schedule it, or ask AI to make the email friendlier.'})},
 life:[['clipboard','Weekly test or quality reports.'],['chart','Sales or stock summaries.'],['mail','Status updates that used to take an hour.']],
 check:[['What is the pass rate if 633 tested and 16 failed?',['About 97.5%','16%','63%'],0,'(633 − 16) ÷ 633 × 100.'],
        ['Before sending the automated email, you should…',['Glance at the numbers to check they look right','Never read it','Delete the data'],0,'Automation still needs a quick human check.']]}
];
});
