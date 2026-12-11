/* =====================================================================
   MORE "USING AI FOR TECHNICAL PROJECTS" LESSONS (5 extra per level)
   These are added AFTER the lessons in ai-lessons.js.
   No code for learners here: tap, sort, build rules and write prompts.
   Extra tool:  K.ruleBuilder(el, {items, rules, folders, goal, aiAsk, aiDemo}, 'id')
   AI tools change often: keep tool names as examples and avoid exact prices.
   Tip: write ’ (curly apostrophe) inside text so you never need \'.
   ===================================================================== */

/* ===================== VERY BASIC ===================== */
AK.addTopic('ai', 0, function (K) {
const {sort, order, flip, tryPrompt} = K;
return [

{id:'ai0-6', title:'AI can be wrong', goal:'AI sounds sure even when it’s wrong. Learn when to double-check.',
 learn:[
  {pic:'robot', h:'Confident ≠ correct', p:'AI writes smoothly and sounds certain, even when it’s making things up. This is called a <b>hallucination</b>.'},
  {pic:'magnifier', h:'Check what matters', p:'Facts, numbers, names, dates, medicine, money and safety: always check with a trusted source.'},
  {pic:'check', h:'Ask it to show its sources', p:'“Where did you get that?” or “Give me links” helps, but check the links really say it.'}],
 run(el){sort(el,{ask:'Can you trust the AI answer as it is, or should you check it?',bins:['Fine as it is 👍','Check it first 🔍'],items:[
  ['Ideas for a birthday party theme',0,'Just ideas: no harm if one is silly.','star'],['How much medicine to give a child',1,'Always the label, a pharmacist or a doctor.','heart'],
  ['A list of rhymes for a poem',0,'Easy to judge yourself.','book'],['The date of a history event for homework',1,'Check in a textbook or trusted website.','clock'],
  ['A friendly way to say thank you',0,'You can read it and decide.','chat'],['Whether a wire can carry 20 A',1,'Safety! Check a proper table or ask an expert.','warning']]},'ai0-6')},
 life:[['book','Students check AI facts in books and trusted sites.'],['heart','Doctors don’t take AI’s word for medicine.'],['factory','Engineers check AI numbers against datasheets.']],
 check:[['What is an AI hallucination?',['When AI confidently makes something up','When AI is sleepy','A picture made by AI'],0,'Sounds right, isn’t.'],
        ['Which needs checking most?',['A safety or money fact','Party ideas','A poem rhyme'],0,'The bigger the risk, the more you check.']],
 chips:[['Why does AI make things up?','It predicts likely words. Usually that gives good answers, but sometimes the most likely-sounding answer is wrong.']]},

{id:'ai0-7', title:'Keep the conversation going', goal:'The first answer is a draft. Follow-up questions make it great.',
 learn:[
  {pic:'chat', h:'It remembers the chat', p:'In the same chat, AI remembers what you said. You don’t have to start again.'},
  {pic:'loop', h:'Ask for changes', p:'“Shorter please.” “Make it funnier.” “Explain step 2 again, slower.” Small nudges, big improvements.'},
  {pic:'star', h:'New topic? New chat', p:'Starting a totally different topic? Open a new chat so old details don’t confuse it.'}],
 run(el){order(el,['Ask: “Give me 5 ideas for a science fair project.”','Pick one: “I like number 3, the solar oven. Tell me more.”','Narrow it: “I’m 12 and have one weekend. Is it doable?”','Plan it: “Give me a shopping list and steps.”','Improve it: “Make the steps simpler, with pictures I could draw.”'],'ai0-7',{ask:'Put this AI conversation in a sensible order.',ok:'Ideas → choose → fit to you → plan → polish. That’s how good AI chats go.'})},
 life:[['people','Like talking to a helpful friend: you ask follow-up questions.'],['book','Students go back and forth with AI to understand a topic.'],['house','Plan a trip step by step in one chat.']],
 check:[['The answer is too long. Best move?',['Ask: “Make it shorter, 3 bullet points”','Start a new chat','Give up'],0,'Nudge it.'],
        ['When should you open a new chat?',['When you change to a completely different topic','After every question','Never'],0,'A fresh start avoids mix-ups.']],
 chips:[['Does AI remember me next week?','Only if the app has a memory feature switched on. Otherwise each chat starts fresh.']]},

{id:'ai0-8', title:'Homework help, not homework cheating', goal:'Use AI to learn faster, not to skip the learning.',
 learn:[
  {pic:'book', h:'AI as a tutor', p:'Ask it to explain, give examples, quiz you or check your answer. That’s learning.'},
  {pic:'warning', h:'Copy-paste = no learning', p:'If AI does the work, you don’t learn it, and teachers can often tell. Many schools have rules about it.'},
  {pic:'star', h:'Show your thinking', p:'Write your answer first, then ask AI “What did I miss?”. That’s the best of both.'}],
 run(el){sort(el,{ask:'Learning helper or cheating?',bins:['Learning 👍','Cheating 👎'],items:[
  ['“Explain fractions with a pizza example”',0,'You learn the idea.','book'],['“Write my essay about volcanoes”',1,'AI learned it, not you.','warning'],
  ['“Quiz me with 5 questions on the water cycle”',0,'Great practice.','check'],['Copying AI answers into a test',1,'Not OK, and against school rules.','lock'],
  ['“Here’s my answer. What did I get wrong?”',0,'A personal tutor.','magnifier'],['“Give me tips to make my own story better”',0,'You still write it.','star']]},'ai0-8')},
 life:[['book','Many schools now teach how to use AI well.'],['people','Tutors use AI to make practice questions.'],['star','Adults learn new skills with AI explanations.']],
 check:[['Best way to use AI for homework?',['Ask it to explain and quiz you','Ask it to do it all','Never use it'],0,'Learn, don’t copy.'],
        ['You wrote an answer. Good next step?',['Ask AI what you missed','Delete it','Ask AI to rewrite it all'],0,'Feedback helps you improve.']],
 chips:[['Is using AI allowed at my school?','It depends on the school and the task. Ask your teacher. When in doubt, say how you used it.']]},

{id:'ai0-9', title:'Snap a photo, get help', goal:'Many AI apps can look at photos. Point your camera and ask.',
 learn:[
  {pic:'phone', h:'AI can see pictures', p:'In apps like ChatGPT, Gemini or Claude, tap the camera or image button, add a photo, then ask a question.'},
  {pic:'magnifier', h:'Great for “what is this?”', p:'A plant, an error message on screen, a strange part, a recipe card in another language.'},
  {pic:'lock', h:'Careful what you share', p:'Don’t share photos of faces of other people, ID cards, bank cards or private documents.'}],
 run(el){flip(el,[
  ['📸 A plant in the garden','“What plant is this, and is it safe for pets?”','plant'],
  ['📸 An error on your screen','“What does this error mean and how do I fix it?”','warning'],
  ['📸 A circuit on a breadboard','“Is anything wired wrong here?”','breadboard'],
  ['📸 A menu in another language','“Translate this and tell me which dishes are vegetarian.”','chat'],
  ['📸 What’s in your fridge','“What can I cook with these in 20 minutes?”','heart'],
  ['📸 A maths problem','“Explain how to solve this step by step. Don’t just give the answer.”','book']],'ai0-9')},
 life:[['plant','Gardeners identify plants and pests from photos.'],['factory','Technicians snap a fault and ask what it might be.'],['house','Snap an appliance label to find the right part.']],
 check:[['Which photo should you NOT share with AI?',['Your bank card','A houseplant','A broken toy'],0,'Never share card numbers or ID.'],
        ['AI says the mushroom you photographed is safe to eat. Do you eat it?',['No, check with a real expert first','Yes','Only half'],0,'Never risk safety on an AI guess.']],
 chips:[['Can AI read handwriting?','Often, yes, if it’s reasonably clear. Great for turning notes into typed text.']]},

{id:'ai0-10', title:'Project: plan a party with AI', proj:true, goal:'Write one good prompt and get a full party plan you can actually use.',
 learn:[
  {pic:'star', h:'The job', p:'Plan a party: theme, food, games, a shopping list and a timeline.'},
  {pic:'list', h:'The recipe for a good prompt', p:'Say what you want, who it’s for, how many people, your budget, and how you want the answer laid out.'},
  {pic:'check', h:'Then make it yours', p:'Ask follow-ups: cheaper food, an indoor game in case it rains, a shorter list.'}],
 run(el){tryPrompt(el,{ask:'Write a prompt for a party plan. Get at least 3 ticks, then send it.',
  placeholder:'e.g. Plan a birthday party for…',
  example:'Plan a birthday party for my 10-year-old who loves space. 12 kids, at home, budget under $100. Give me: a theme idea, 3 games, a simple food list, a shopping list, and a timeline for the 3 hours, as short bullet points.',
  demo:'🚀 Space Party Plan (12 kids, 3 hours, under $100)\n\nGames:\n• Alien egg hunt (hide painted rocks)\n• Pin the flag on the moon\n• Rocket balloon races (string + straw)\n\nFood: mini pizzas “planets”, fruit “rockets”, star cookies, juice\n\nShopping: balloons, string, straws, paint, pizza bases, fruit, cookie mix, plates (~$85)\n\nTimeline:\n2:00 arrive + decorate rocket balloons\n2:30 games\n3:30 food\n4:15 cake\n4:45 goodie bags + goodbye'},'ai0-10')},
 life:[['star','Parents plan parties, trips and events like this.'],['people','Teachers plan class events with AI.'],['house','Families plan meals for the week.']],
 check:[['What made the prompt work?',['Who, how many, budget and the layout you want','It was very short','Using fancy words'],0,'Details in, useful plan out.'],
        ['The plan is too expensive. Next step?',['Ask a follow-up: “Make it under $60”','Start again from zero','Accept it'],0,'Keep the chat going.']],
 chips:[['Can AI make the invitations too?','Yes! Ask: “Write a fun invitation text for this space party.” Some apps can make a picture for it too.']]}
];});

/* ===================== BASIC ===================== */
AK.addTopic('ai', 1, function (K) {
const {promptLab, tryPrompt, match, sort, ruleBuilder, checklist} = K;
return [

{id:'ai1-6', title:'Show AI an example', goal:'One good example in your prompt is worth a hundred words of explanation.',
 learn:[
  {pic:'star', h:'Show, don’t just tell', p:'Instead of describing the style you want, paste an example: “Write it like this: …”.'},
  {pic:'list', h:'Same format every time', p:'Give an example of the layout (like a table row) and AI will follow it exactly.'},
  {pic:'check', h:'Two examples are even better', p:'Two different examples show the pattern, so AI doesn’t just copy one.'}],
 run(el){promptLab(el,{ask:'Build a prompt that turns notes into product labels.',kind:'helper',slots:[
  ['The job',[['Turn these notes into short shelf labels.',25],['Do labels.',5]]],
  ['An example',[['Example: "Red LED 5mm — bright, 20 mA — $0.10"',35],['(no example)',0]]],
  ['The notes',[['Notes: green led 3mm 0.08 dollars 20mA; resistor 220 ohm quarter watt 0.02',25],['(no notes)',0]]],
  ['Format',[['One label per line, same style as the example.',15],['(nothing)',0]]]],
  demo:'Green LED 3mm — 20 mA — $0.08\nResistor 220 Ω — ¼ W — $0.02\n\nSame style as your example, ready to print.'},'ai1-6')},
 life:[['cart','Shops make hundreds of product descriptions this way.'],['mail','Show AI one email you liked, and ask for more in that style.'],['factory','Give one example report, get the rest in the same layout.']],
 check:[['Why add an example to a prompt?',['AI copies the style and layout exactly','It makes AI faster','It’s required'],0,'Show, don’t tell.'],
        ['AI keeps copying your one example too closely. Fix?',['Give two different examples','Give none','Shout at it'],0,'Two examples show the pattern.']],
 chips:[['What is “few-shot” prompting?','The tech name for giving a few examples in your prompt. It’s one of the most powerful tricks.']]},

{id:'ai1-7', title:'Summarise anything', goal:'Turn long emails, articles and documents into what you actually need.',
 learn:[
  {pic:'book', h:'Paste it in', p:'Paste the text (or attach the file) and ask for a summary.'},
  {pic:'list', h:'Say what kind', p:'“3 bullet points”, “for a 10-year-old”, “just the action items” or “what do I need to decide?”.'},
  {pic:'magnifier', h:'Check the important bits', p:'Summaries can drop details. For anything important, check the original.'}],
 run(el){tryPrompt(el,{ask:'Write a prompt asking AI to summarise a long school or work email. Get 3+ ticks.',
  placeholder:'e.g. Summarise this email for me…',
  example:'Summarise this long email from my child\'s school for a busy parent. Give me only: the dates, what we need to bring, and anything we must reply to, as a short bullet list. [paste email here]',
  demo:'📅 Dates\n• Fri 18 Dec: winter concert, 6 pm (arrive 5:30)\n• Mon 21 Dec: last day, early finish 1 pm\n\n🎒 Bring\n• White top + black trousers for the concert\n• A wrapped book ($10 max) for the book swap\n\n✉️ Reply needed\n• Concert ticket form by Wed 16 Dec'},'ai1-7')},
 life:[['mail','Busy people summarise long email threads.'],['factory','Managers summarise long reports into action points.'],['book','Students summarise chapters to revise.']],
 check:[['Which summary request is most useful?',['“Just the dates and things I must reply to”','“Summarise”','“Make it shorter maybe”'],0,'Say what you need from it.'],
        ['When should you read the original?',['When the details really matter','Never','Always, so don’t bother summarising'],0,'Summaries can miss things.']],
 chips:[['Can AI summarise a YouTube video?','Some AI apps can, using the video’s transcript. Others need you to paste the transcript.']]},

{id:'ai1-8', title:'Make pictures with AI', goal:'Describe a picture in words and AI draws it. Learn to describe well, and the rules.',
 learn:[
  {pic:'star', h:'Words become pictures', p:'Image tools (built into many AI apps) make a picture from your description in seconds.'},
  {pic:'list', h:'Describe like a director', p:'Subject, setting, style, colours and mood: “a cosy cartoon robot reading in a library, warm colours”.'},
  {pic:'warning', h:'The rules', p:'Don’t make fake photos of real people, don’t copy famous characters or logos, and say when a picture was made by AI.'}],
 run(el){match(el,[
  ['“flat vector icon, simple shapes”','Clean icons for a poster or app','Simple and tidy.'],
  ['“watercolour, soft colours”','A gentle, painted look','Like a picture book.'],
  ['“photo, natural light, close-up”','Realistic photos','Looks like a camera.'],
  ['“isometric 3D, bright colours”','A mini 3D world','Game-style scenes.'],
  ['“line drawing, black and white”','Colouring pages','Great for kids.']],'ai1-8',{ask:'Match the style words to the result you’d get.'})},
 life:[['star','Small businesses make posters and social media pictures.'],['book','Teachers make illustrations for lessons.'],['game','Game makers sketch ideas fast.']],
 check:[['Which request breaks the rules?',['A fake photo of a real famous person','A cartoon robot','A watercolour sunset'],0,'Fake photos of real people can mislead and hurt.'],
        ['What makes a better picture prompt?',['Subject, setting, style and colours','Just one word','A very long story'],0,'Describe like a director.']],
 chips:[['Who owns AI pictures?','Rules differ by country and app. Check the app’s terms before using pictures for business.']]},

{id:'ai1-9', title:'Plan your week with AI', goal:'Turn a messy to-do list into a calm, realistic plan.',
 learn:[
  {pic:'list', h:'Brain-dump first', p:'Type every task you can think of, in any order. Don’t organise it yet.'},
  {pic:'clock', h:'Give the limits', p:'Say how much time you have each day and what’s most important. AI fits the tasks in.'},
  {pic:'check', h:'Keep it real', p:'Ask for breaks and spare time. A plan with no gaps falls apart on Tuesday.'}],
 run(el){checklist(el,['Write all your tasks in one list (homework, chores, work, fun)','Add how long each one takes, roughly','Tell the AI your free time each day and your top 3 priorities','Ask: “Make a day-by-day plan with breaks. Keep evenings free after 8 pm.”','Move anything that doesn’t feel right, and ask AI to re-plan','Put the plan in your calendar or on the fridge'],'ai1-9',{ask:'Try it this week. Tick each step as you do it.',ok:'You have a plan that fits your real life.'})},
 life:[['clock','Busy parents plan the week’s school runs and meals.'],['factory','Team leads plan who does what each day.'],['book','Students make revision timetables.']],
 check:[['What should you give AI to plan your week?',['Tasks, time available and priorities','Only your name','Nothing'],0,'Limits make the plan realistic.'],
        ['Why ask for breaks in the plan?',['Real life always runs over','Breaks are lazy','AI likes breaks'],0,'Spare time keeps the plan working.']],
 chips:[['Can AI put it in my calendar?','With connectors (Intermediate level) some AI apps can add events to your calendar for you.']]},

{id:'ai1-10', title:'Project: tidy your downloads folder', proj:true, goal:'Make simple rules that sort a messy folder of files, no code needed.',
 learn:[
  {pic:'file', h:'The mess', p:'A downloads folder full of photos, PDFs, invoices and random files. Sound familiar?'},
  {pic:'list', h:'Rules by name', p:'File names give clues: “.jpg” is a photo, “invoice” is a bill. Rules turn clues into folders.'},
  {pic:'robot', h:'AI for the odd ones', p:'Some file names (like “scan001”) say nothing. AI can open and read them to decide.'}],
 run(el){ruleBuilder(el,{ask:'Press <b>▶ Sort it!</b>. Then add two rules: <b>.mp3</b> → Music and <b>letter</b> → Documents. Only <b>scan001.pdf</b> should be left in “Not sure”, because its name gives no clue.',
  inboxName:'📂 Downloads',icon:'📄',what:'file name',left:'Not sure',
  items:[['beach-2026.jpg'],['invoice-amazon-433.pdf'],['scan001.pdf'],['song-demo.mp3'],['birthday-party.jpg'],['school-letter.pdf'],['invoice-phone-dec.pdf']],
  rules:[['.jpg','Photos'],['invoice','Bills']],folders:['Photos','Bills','Documents','Music'],
  goal:(f)=>f['Not sure'].length===1&&/scan001/.test(f['Not sure'][0][0])&&f['Bills'].length===2?true:f['Bills'].length<2?'Both invoices should go to Bills. Is a rule above “invoice” grabbing them first? First match wins!':f['Not sure'].length===0?'Careful: a rule also grabbed <b>scan001.pdf</b>, but we don’t know what it is yet! Use <b>letter</b> instead of <b>.pdf</b>.':'Still more than one file in “Not sure”. Add a rule for <b>.mp3</b> → Music, and one for <b>letter</b> → Documents.',
  ok:'Your folder is tidy. File-sorting apps and email rules work exactly like this.',
  aiButton:'Ask AI to look inside scan001.pdf',
  aiAsk:L=>'I have a file called '+L.map(m=>m[0]).join(', ')+' with a vague name. If I show you what is inside, can you suggest a clear file name and a folder (Photos, Bills, Documents or Music)?',
  aiDemo:'I opened scan001.pdf. It’s a scanned car insurance renewal letter from 3 December.\n\nSuggested name: 2026-12-03 Car insurance renewal.pdf\nFolder: Bills\n\nTip: name scans by date first, then what they are, so they sort neatly.'},'ai1-10')},
 life:[['file','Computers can sort downloads automatically with rules.'],['mail','Email rules work exactly the same way.'],['robot','AI file assistants read documents to name and file them.']],
 check:[['Why does order matter for the rules?',['The first matching rule wins','It looks neater','It doesn’t'],0,'“invoice” must come before “.pdf”.'],
        ['Why can’t a rule sort scan001.pdf?',['Its name gives no clue about what’s inside','It’s too big','PDFs can’t be sorted'],0,'That’s where AI reads the content.']],
 chips:[['How do I do this for real?','On Windows try free tools like “File Juggler”-style apps; on Mac, Hazel or Shortcuts. Or ask AI to write a small sorting script for you.']]}
];});

/* ===================== INTERMEDIATE ===================== */
AK.addTopic('ai', 2, function (K) {
const {order, sort, match, tryPrompt, ruleBuilder} = K;
return [

{id:'ai2-6', title:'Meetings from emails, automatically', goal:'Let AI pull dates, times and tasks out of messages and into your calendar.',
 learn:[
  {pic:'mail', h:'Dates hide in emails', p:'“Can we meet Thursday at 3?” AI can spot that and suggest a calendar event.'},
  {pic:'clock', h:'Connected AI can add it', p:'If your AI app is connected to your calendar, say “Add this to my calendar”. Otherwise ask for the details and add them yourself.'},
  {pic:'check', h:'Always confirm', p:'Check the date, time zone and who is invited before saving. AI can get “next Friday” wrong.'}],
 run(el){order(el,['An email arrives: “Can we review the test results Thursday 3 pm?”','Ask AI: “Find the meeting details in this email”','AI pulls out: Thursday 3 pm, review test results, with Sam','Check the date and time zone yourself','Say “Add it to my calendar and invite Sam” (or add it yourself)','Reply to confirm the meeting'],'ai2-6',{ask:'Put the steps in order.',ok:'AI does the boring copying; you do the checking.'})},
 life:[['clock','Calendar apps suggest events from emails.'],['people','Assistants turn emails into meetings all day.'],['factory','Team leads schedule reviews straight from messages.']],
 check:[['What must you always check?',['Date, time and time zone','The font','The email signature'],0,'“Next Friday” can be misread.'],
        ['Your AI isn’t connected to your calendar. What can it still do?',['Pull out the details for you to add','Nothing','Send the meeting itself'],0,'It still saves typing.']],
 chips:[['Which apps can do this?','Gmail with Gemini, Outlook with Copilot, and Claude or ChatGPT with calendar connectors. Features change often, so check what your app offers.']]},

{id:'ai2-7', title:'Forms that collect answers', goal:'Make a form in minutes. Answers land in a spreadsheet by themselves.',
 learn:[
  {pic:'list', h:'Free form builders', p:'Google Forms and Microsoft Forms are free. Make a sign-up, survey or order form and share a link.'},
  {pic:'chart', h:'Answers go into a sheet', p:'Every answer appears as a new row in a spreadsheet. No copying needed.'},
  {pic:'robot', h:'AI writes the questions', p:'Ask AI: “Write 6 clear questions for a customer feedback form, multiple choice where possible.”'}],
 run(el){match(el,[
  ['Multiple choice','“How did you hear about us?”','Easy to count later.'],
  ['Short answer','“Your name”','One line of text.'],
  ['Scale 1 to 5','“How happy were you?”','Easy to average.'],
  ['Checkboxes','“Which days can you come?”','Pick several.'],
  ['Date','“Preferred delivery date”','Can’t be typed wrongly.'],
  ['Paragraph','“Any other comments?”','Longer feedback.']],'ai2-7',{ask:'Match the question type to the best question.'})},
 life:[['people','Clubs collect sign-ups with forms.'],['factory','Teams log faults or requests with a form.'],['cart','Small shops take orders with a form.']],
 check:[['Why use multiple choice where you can?',['Answers are easy to count','It looks nicer','It’s longer'],0,'Neat data.'],
        ['Where do Google Form answers go?',['Into a spreadsheet, a row per answer','Your email only','Nowhere'],0,'Ready to sort and chart.']],
 chips:[['Can the form send me an alert?','Yes. Forms can email you, and automation tools can send an alert to chat (see the Very advanced project).']]},

{id:'ai2-8', title:'Make a quiz with AI', goal:'Turn any topic or notes into a quiz to test yourself or others.',
 learn:[
  {pic:'book', h:'Notes in, quiz out', p:'Paste your notes or name a topic. Ask for questions with answers.'},
  {pic:'list', h:'Set the level', p:'Say the age or level, how many questions, and the type (multiple choice, true/false).'},
  {pic:'check', h:'Check the answers', p:'AI sometimes marks the wrong answer as correct. Read through before sharing.'}],
 run(el){tryPrompt(el,{ask:'Write a prompt for a quiz on any topic you like. Get 3+ ticks.',
  placeholder:'e.g. Make a quiz about…',
  example:'Make a 5-question multiple-choice quiz about electricity safety for 10-year-olds. Each question has 3 options. Put the answers and a one-line explanation at the end, in a simple list.',
  demo:'1. Which is safe to use for projects?\n   a) AA batteries  b) A wall socket  c) A car battery with bare wires\n2. What should you do with a swollen battery?\n   a) Charge it  b) Stop using it and tell an adult  c) Squash it\n3. Water and electricity…\n   a) Mix well  b) Don’t mix  c) Make light\n4. A wire gets hot. Why?\n   a) Too much current  b) It’s new  c) It’s red\n5. Who works on the mains power in a house?\n   a) A qualified electrician  b) Anyone  c) Kids\n\nAnswers: 1a (low voltage), 2b (it may catch fire), 3b (water conducts), 4a (it’s overloaded), 5a (mains is dangerous)'},'ai2-8')},
 life:[['book','Teachers make quizzes from their lessons.'],['factory','Trainers make safety quizzes for new staff.'],['people','Quiz nights get their questions this way.']],
 check:[['Before sharing an AI quiz you should…',['Check every answer is right','Add more emojis','Make it longer'],0,'AI can mark wrong answers as right.'],
        ['What helps AI make the right difficulty?',['Say the age or level','Use capital letters','Nothing'],0,'Level matters.']],
 chips:[['Can I turn it into Google Forms?','Yes. Copy the questions into a Google Form and switch on “Make this a quiz” to auto-grade.']]},

{id:'ai2-9', title:'An FAQ helper for your club or shop', goal:'Give AI your own information so it answers questions correctly.',
 learn:[
  {pic:'book', h:'Your info is the key', p:'AI doesn’t know your opening hours or prices. Give it a document with your facts first.'},
  {pic:'chat', h:'Tell it to stick to the facts', p:'“Only answer from this information. If it’s not there, say you don’t know and give our email.”'},
  {pic:'shield', h:'Test it with tricky questions', p:'Ask things that aren’t in the document. A good helper says “I don’t know” instead of guessing.'}],
 run(el){sort(el,{ask:'The club’s FAQ says: Saturdays 10–12, $5 a session, ages 8–14, bring a laptop. Is the AI answer good or bad?',bins:['Good answer 👍','Bad answer 👎'],items:[
  ['Q: When is it? A: “Saturdays, 10 am to 12 pm.”',0,'Straight from the facts.','clock'],['Q: Is there parking? A: “Yes, a large free car park.”',1,'Not in the FAQ: it made it up!','car'],
  ['Q: Can my 6-year-old join? A: “It’s for ages 8–14, so not yet.”',0,'Correct and polite.','people'],['Q: Do you do refunds? A: “I don’t know. Please email the club.”',0,'Perfect: it didn’t guess.','mail'],
  ['Q: How much? A: “It’s free!”',1,'Wrong. It’s $5.','cart']]},'ai2-9')},
 life:[['cart','Shops put FAQ helpers on their websites.'],['people','Clubs answer parent questions with them.'],['factory','Companies make helpers from their manuals.']],
 check:[['What stops an FAQ helper from making things up?',['Telling it to only use your info and say “I don’t know”','A longer name','Nothing can'],0,'Clear rules plus testing.'],
        ['How should you test it?',['Ask questions that aren’t in your info','Only easy questions','Don’t test'],0,'Find the guessing.']],
 chips:[['Which tools let me make one?','Custom GPTs, Claude Projects, Gemini Gems, or website chat widgets. You upload your document and write the rules.']]},

{id:'ai2-10', title:'Project: support ticket sorter', proj:true, goal:'Sort customer messages by rules, then let AI handle the ones that need understanding.',
 learn:[
  {pic:'mail', h:'Lots of messages', p:'A small online shop gets dozens of messages a day: orders, returns, broken items, questions.'},
  {pic:'list', h:'Rules for the obvious', p:'“refund” → Returns. “track” → Orders. Quick and free.'},
  {pic:'robot', h:'AI for the rest', p:'“It arrived but doesn’t switch on” has no keyword, but AI understands it’s a fault and how upset the customer is.'}],
 run(el){ruleBuilder(el,{ask:'Sort the shop’s messages. Then add a rule so messages with <b>broken</b> go to <b>Faults</b>.',
  inboxName:'📨 Support inbox',icon:'💬',left:'Needs a person',what:'message',
  items:[['Where is my order? Can I track it?','jo@mail.com'],['I want a refund for the blue lamp','kim@mail.com'],['The charger arrived broken','ali@mail.com'],['Do you ship to Canada?','pat@mail.com'],['It arrived but doesn’t switch on at all. Really disappointed.','lou@mail.com'],['Please refund order 5512','sam@mail.com']],
  rules:[['track','Orders'],['refund','Returns'],['ship','Questions']],folders:['Orders','Returns','Questions','Faults'],
  goal:(f)=>f['Faults'].some(m=>/broken/.test(m[0]))?true:'The broken charger is in the wrong place. Add a rule: <b>broken</b> → <b>Faults</b>.',
  ok:'Rules sorted 5 of 6 in a blink.',
  aiAsk:L=>'These customer messages could not be sorted by keywords:\n'+L.map(m=>`- "${m[0]}"`).join('\n')+'\nFor each: which folder (Orders, Returns, Questions or Faults), how upset is the customer (calm, annoyed, very upset), and a short, kind reply draft.',
  aiDemo:'💬 “It arrived but doesn’t switch on at all. Really disappointed.”\nFolder: Faults\nMood: very upset 😟 (reply today!)\nDraft reply: “I’m so sorry it doesn’t work. That’s not the experience we want for you. We’ll send a replacement today, free of charge. Could you reply with your order number?”\n\nA person should check and send it.'},'ai2-10')},
 life:[['cart','Help desks sort tickets with rules plus AI.'],['factory','Internal IT and test requests are sorted the same way.'],['people','Councils sort citizen messages to the right team.']],
 check:[['Why use rules before AI?',['Rules are free, instant and predictable for the obvious ones','AI can’t sort','Rules are smarter'],0,'Right tool for each job.'],
        ['What can AI tell you that a keyword rule can’t?',['What the message means and how upset the person is','The sender’s email','How long it is'],0,'Understanding, not just matching.']],
 chips:[['Which tools do this for real?','Help desk apps like Zendesk, Freshdesk or HubSpot have rules and built-in AI. Small teams can do it with Gmail filters plus an AI assistant.']]}
];});

/* ===================== ADVANCED ===================== */
AK.addTopic('ai', 3, function (K) {
const {match, order, sort, checklist, ruleBuilder} = K;
return [

{id:'ai3-6', title:'Triggers and actions', goal:'Every automation is “when THIS happens, do THAT”. Spot them.',
 learn:[
  {pic:'bell', h:'Trigger: the starting gun', p:'Something happens: a new email, a form answer, a time of day, a new file.'},
  {pic:'gear', h:'Action: the job', p:'Then something is done: send a message, add a row, create a task, save a file.'},
  {pic:'loop', h:'Chains', p:'One trigger can start several actions, one after another.'}],
 run(el){match(el,[
  ['A new form answer arrives','Add a row to a spreadsheet','Collect sign-ups.'],
  ['Every Monday at 8 am','Send the weekly report email','A schedule trigger.'],
  ['An email with an invoice arrives','Save the PDF to a “Bills” folder','File it for you.'],
  ['A new file lands in a shared folder','Post a message in the team chat','Keep everyone informed.'],
  ['A calendar event is about to start','Send a reminder to your phone','Never miss it.']],'ai3-6',{ask:'Match each trigger to a sensible action.'})},
 life:[['house','Smart homes: “When I leave, switch off the lights.”'],['factory','“When a test fails, alert the team lead.”'],['phone','Phone shortcuts: “When I get home, turn on Wi-Fi.”']],
 check:[['In “When a form is filled, email me”, what is the trigger?',['A form is filled','Email me','The form itself'],0,'The thing that starts it.'],
        ['Which is a schedule trigger?',['Every Friday at 5 pm','A new email','A button press'],0,'Based on time.']],
 chips:[['Which tools do triggers and actions?','Zapier, Make, Power Automate, IFTTT and n8n. Many have free plans with limits.']]},

{id:'ai3-7', title:'Filters: only the right ones', goal:'Add conditions so an automation only runs when it should.',
 learn:[
  {pic:'branch', h:'Not every email', p:'“When an email arrives” would fire hundreds of times. A filter narrows it: “only if the subject has <i>invoice</i>”.'},
  {pic:'list', h:'And / or', p:'“From the supplier AND has an attachment”. Combine conditions to be precise.'},
  {pic:'check', h:'Test with real examples', p:'Run it on a few real messages and check the right ones (and only those) went through.'}],
 run(el){ruleBuilder(el,{ask:'This automation forwards messages to the <b>test team</b>. Right now it forwards too much! Change the rules so only <b>test failure</b> alerts go to “Forward to test team”. (Tip: change “test” to a more exact word.)',
  inboxName:'🔔 Alerts',icon:'🔔',left:'Ignore',what:'alert',
  items:[['Line 2: test FAILED on board 1043'],['Reminder: team photo test shot at 2pm'],['Line 4: test FAILED, retest needed'],['Canteen menu test: new soups'],['ICT fixture 3: test FAILED, 5 boards']],
  rules:[['test','Forward to test team']],folders:['Forward to test team'],
  goal:(f)=>f['Forward to test team'].length===3&&f['Forward to test team'].every(m=>/failed/i.test(m[0]))?true:f['Forward to test team'].length>3?'Too many! The team photo and the canteen menu also have the word “test”. Use a more exact word, like <b>failed</b>.':'Some real failures are missing. Make sure the rule catches all 3 “FAILED” alerts.',
  ok:'Only real failures get forwarded. A precise filter stops alert overload, so people keep paying attention.'},'ai3-7')},
 life:[['factory','Alarm systems that cry wolf get ignored. Good filters matter.'],['mail','Email rules with exact words avoid mistakes.'],['phone','Notification settings filter what buzzes your phone.']],
 check:[['Why was “test” a bad filter word?',['It matches lots of unrelated messages','It’s too short to type','Filters can’t use words'],0,'Be precise.'],
        ['What happens if alerts are too frequent?',['People start ignoring them','Nothing','Things get fixed faster'],0,'Alert fatigue.']],
 chips:[['What is “alert fatigue”?','When people get so many alerts they stop reading them, and miss the important one. Good filters prevent it.']]},

{id:'ai3-8', title:'AI as a step in an automation', goal:'Put AI in the middle of an automation to summarise, sort or draft.',
 learn:[
  {pic:'gear', h:'AI is just another step', p:'Trigger → <b>AI step</b> → action. Zapier, Make and Power Automate all have AI steps.'},
  {pic:'chat', h:'Give it a fixed prompt', p:'Write the instructions once: “Summarise this email in 2 lines and say if it’s urgent (YES/NO).”'},
  {pic:'shield', h:'A human checks the risky stuff', p:'Let AI draft and sort. A person approves anything sent to customers or that costs money.'}],
 run(el){order(el,['Trigger: a long customer email arrives','AI step: summarise it in 2 lines and label it URGENT or NOT URGENT','Filter: continue only if URGENT','Action: post the summary to the team chat','A person reads it and replies to the customer'],'ai3-8',{ask:'Build the automation in order.',ok:'AI reads and labels, rules route it, and a person decides.'})},
 life:[['mail','Sales teams get AI summaries of new leads.'],['factory','Long fault reports get AI summaries for the shift lead.'],['people','Councils summarise public comments with AI.']],
 check:[['Why make AI answer exactly YES or NO?',['So the next step can check it reliably','It’s polite','To save words'],0,'Fixed outputs make automations reliable.'],
        ['Who should approve messages to customers?',['A person','The AI','Nobody'],0,'Human in the loop.']],
 chips:[['Does the AI step cost money?','Often a little per use, or it uses your plan’s credits. Check the tool’s pricing page.']]},

{id:'ai3-9', title:'When automations break', goal:'Automations fail quietly. Learn the usual causes and how to notice.',
 learn:[
  {pic:'bug', h:'Silent failures', p:'An automation can stop working and nobody notices for weeks. That’s the real danger.'},
  {pic:'bell', h:'Get told when it fails', p:'Turn on error emails, and check the tool’s run history now and then.'},
  {pic:'list', h:'Keep notes', p:'Write down what each automation does and who owns it. Future you will need it.'}],
 run(el){match(el,[
  ['A password was changed','The connection to the account stopped working','Reconnect the account.'],
  ['Someone renamed a spreadsheet column','The automation can’t find where to put data','Fix the mapping.'],
  ['The free plan’s monthly limit was reached','Runs stopped until next month','Upgrade or reduce runs.'],
  ['The supplier changed their email subject','The filter no longer matches','Update the filter.'],
  ['The AI step got an unusual message','It gave an answer the next step didn’t expect','Tighten the prompt.']],'ai3-9',{ask:'Match each cause to what went wrong.'})},
 life:[['factory','Production systems have monitoring for exactly this.'],['house','A smart home routine stops after a router change.'],['cloud','Cloud tools email you when a run fails, if you let them.']],
 check:[['Biggest danger with automations?',['They fail quietly and nobody notices','They are too fast','They are free'],0,'Turn on failure alerts.'],
        ['A spreadsheet column was renamed. What breaks?',['Automations that write to that column','The computer','Nothing'],0,'Names are how tools find things.']],
 chips:[['How often should I check my automations?','Turn on failure emails, and do a quick monthly check of the run history.']]},

{id:'ai3-10', title:'Project: new order → happy customer', proj:true, goal:'Design a complete no-code automation for a small online shop.',
 learn:[
  {pic:'cart', h:'The goal', p:'When someone orders: thank them, tell the packer, log the sale and remind you to restock.'},
  {pic:'gear', h:'The tools', p:'A shop (Shopify, Etsy, Square…), an automation tool (Zapier, Make, Power Automate) and a spreadsheet.'},
  {pic:'check', h:'Test with a fake order', p:'Place a test order and check every step happened before going live.'}],
 run(el){checklist(el,['Trigger: “New order” in your shop app','Action: add a row to the Sales spreadsheet (date, item, price, customer)','AI step: write a short, personal thank-you message using the item name','Action: email the thank-you to the customer','Action: post “New order to pack: [item]” in the team chat','Filter + action: if stock is below 5, email you a restock reminder','Test it with a fake order and check every step','Turn on failure emails, then go live'],'ai3-10',{ask:'Plan your automation. Tick each step when you’ve designed it (or built it in a free tool).',ok:'A shop that thanks, logs, tells the team and watches stock, all by itself.'})},
 life:[['cart','Small shops run like this with one or two people.'],['people','Clubs use the same idea for new members.'],['factory','Factories do it for new work orders.']],
 check:[['What do you do before going live?',['Test with a fake order','Nothing','Tell the customers'],0,'Test first.'],
        ['Which step uses AI?',['Writing the personal thank-you','Adding the spreadsheet row','The trigger'],0,'AI is good with words.']],
 chips:[['Which tool should I start with?','Zapier is the easiest to learn; Make is more visual and generous on free runs; Power Automate fits if your work uses Microsoft 365.']]}
];});

/* ===================== VERY ADVANCED ===================== */
AK.addTopic('ai', 4, function (K) {
const {match, sort, order, tryPrompt, lab} = K;
return [

{id:'ai4-6', title:'Databases without fear', goal:'A database is just well-organised tables. Understand the words before you build.',
 learn:[
  {pic:'chart', h:'Tables, rows, columns', p:'Like a spreadsheet: a <b>table</b> of customers, each <b>row</b> is one customer, each <b>column</b> is one detail.'},
  {pic:'key', h:'IDs link tables', p:'Each row has a unique ID. An orders table stores the customer ID instead of copying their name, so tables link up.'},
  {pic:'cloud', h:'No-code databases', p:'Airtable, Notion and Supabase let you make databases without code. AI can design the tables with you.'}],
 run(el){match(el,[
  ['Table','A list of one kind of thing (e.g. Customers)','Like one spreadsheet tab.'],
  ['Row (record)','One customer','One line.'],
  ['Column (field)','One detail, like email','The same for every row.'],
  ['ID (primary key)','A unique number for each row','No two the same.'],
  ['Relationship','Orders point to a customer’s ID','Tables linked together.']],'ai4-6',{ask:'Match the database word to its meaning.'})},
 life:[['cart','Every online shop runs on a database.'],['phone','Your contacts app is a little database.'],['factory','Test results are stored in databases by serial number.']],
 check:[['Why use an ID instead of copying the customer’s name into every order?',['If the name changes, you only change it once','IDs are prettier','Names are not allowed'],0,'One source of truth.'],
        ['A row in a Customers table is…',['One customer','One detail','The whole table'],0,'One record.']],
 chips:[['Can AI design my database?','Yes: “I run a dog-walking business. Design simple tables for dogs, owners and walks.” Then check it makes sense to you.']]},

{id:'ai4-7', title:'Logins and privacy for your app', goal:'If your app has users, protect their data. Know the basics.',
 learn:[
  {pic:'lock', h:'Never build your own password system', p:'Use a trusted login service (Supabase, Firebase, Clerk, “Sign in with Google”). They handle the hard security.'},
  {pic:'shield', h:'Each user sees only their own data', p:'Set rules so users can only read and change their own rows. In Supabase this is called Row Level Security.'},
  {pic:'clipboard', h:'Tell people what you collect', p:'A simple privacy page: what you collect, why, who it’s shared with, and how to delete it.'}],
 run(el){sort(el,{ask:'Good practice or risky?',bins:['Good practice ✅','Risky ⛔'],items:[
  ['Using a trusted login service with email links',0,'No passwords for you to lose.','lock'],['Storing passwords in a spreadsheet',1,'Never.','chart'],
  ['Turning on rules so users only see their own data',0,'Essential.','shield'],['Putting the admin secret key in the website code',1,'Anyone can read website code. Secrets go on the server.','key'],
  ['Collecting only the data you really need',0,'Less to lose, less to protect.','box'],['Having a privacy page that explains what you collect',0,'Honest and often required by law.','clipboard']]},'ai4-7')},
 life:[['phone','Apps ask “Sign in with Google” so they don’t store your password.'],['lock','Data leaks often come from secret keys left in public code.'],['house','Privacy laws (like GDPR) protect people’s data.']],
 check:[['Where should a secret admin key live?',['On the server, as a secret','In the website code','In the page title'],0,'Website code is public.'],
        ['What does Row Level Security do?',['Each user only sees their own rows','Makes the database faster','Deletes old rows'],0,'Your data, your eyes only.']],
 chips:[['Does AI-built code handle security?','Not always! Ask AI specifically: “Check this app for security problems: secrets, user data access, input checks.” And test it.']]},

{id:'ai4-8', title:'Publish your website for free', goal:'Get your AI-built site online with a real web address.',
 learn:[
  {pic:'cloud', h:'Free hosting', p:'GitHub Pages, Netlify, Vercel and Cloudflare Pages host simple websites for free.'},
  {pic:'house', h:'A domain name', p:'Buy a name like <b>yourname.com</b> (around $10–15 a year) and point it at your host. HTTPS (the padlock) is usually free.'},
  {pic:'magnifier', h:'Get found on Google', p:'Add your site to Google Search Console and submit a sitemap so Google knows it exists.'}],
 run(el){order(el,['Build the site (with AI) and test it on your computer','Create a free GitHub account and a new repository','Upload your files (index.html first)','Turn on GitHub Pages in the repository settings','Buy a domain and add the DNS records your host gives you','Turn on HTTPS, then add the site to Google Search Console'],'ai4-8',{ask:'Put the publishing steps in order.',ok:'That’s exactly how learnwith-ak.com went live.'})},
 life:[['house','Portfolios, small businesses and clubs host free like this.'],['factory','Teams host internal tools and docs on free hosting.'],['star','Students show off projects with a real link.']],
 check:[['What does HTTPS (the padlock) do?',['Encrypts the connection so it can’t be read on the way','Makes the site faster','Adds pictures'],0,'Safety for visitors.'],
        ['How does Google learn about your new site?',['Search Console and a sitemap','It reads your mind','You email Google'],0,'Tell it directly.']],
 chips:[['Why doesn’t my site show on Google yet?','New sites can take days or weeks to appear. Check Search Console’s “URL inspection” to see if it’s indexed.']]},

{id:'ai4-9', title:'Free tiers and limits', goal:'Build cheaply. Know what “free” really includes before your project grows.',
 learn:[
  {pic:'cart', h:'Free tiers have limits', p:'Free plans cap things: number of runs, AI questions, storage, users. Fine to start, but know the limits.'},
  {pic:'chart', h:'Do the maths', p:'100 users × 5 AI questions a day = 500 a day. Does the free plan allow that?'},
  {pic:'shield', h:'Protect against surprise bills', p:'Set spending limits and alerts on anything with a credit card attached.'}],
 run(el){lab(el,{ask:'Your free AI service allows <b>1,000 questions a day</b>. Set users and questions per user to stay within it.',
  inputs:[{k:'u',label:'Users per day',min:10,max:500,step:10,val:300},{k:'q',label:'Questions each',min:1,max:20,step:1,val:5}],
  calc:v=>{const n=v.u*v.q,ok=n<=1000;return {big:n.toLocaleString()+' a day',sub:`${v.u} users × ${v.q} questions`,ok,
   msg:ok?'<span class="ok">Within the free limit.</span> Set a daily cap per user so one person can’t use it all.':'<span class="no">Over the limit.</span> Lower the questions per user, add a paid plan, or rotate between free services.'}}},'ai4-9')},
 life:[['cloud','Most cloud services have free tiers for small projects.'],['cart','Surprise cloud bills happen when limits aren’t set.'],['people','Learn with AK itself runs on free tiers with daily limits.']],
 check:[['First thing to set up with a paid account?',['A spending limit or alert','A logo','A second account'],0,'No surprises.'],
        ['Why cap questions per user?',['So one person can’t use up everyone’s free limit','To be mean','It’s faster'],0,'Fair sharing.']],
 chips:[['What happens when a free limit is reached?','Usually the service stops until the next day or month, or asks you to upgrade. Plan for it with a friendly message.']]},

{id:'ai4-10', title:'Project: plan your own AI-powered app', proj:true, goal:'Write a one-page plan that an AI coding tool can build from.',
 learn:[
  {pic:'clipboard', h:'Plan before you build', p:'AI builds faster and better from a clear plan: who it’s for, what it does, what data it keeps.'},
  {pic:'list', h:'Keep version 1 tiny', p:'Pick the 3 most important features. Everything else is “version 2”.'},
  {pic:'shield', h:'Include safety', p:'Logins? Personal data? Payments? Say so, and ask how to keep it safe.'}],
 run(el){tryPrompt(el,{ask:'Write the start of your app plan as a prompt. Get 3+ ticks.',
  placeholder:'e.g. I want to build an app that…',
  example:'I want to build a simple web app for my 15-person test team to log equipment faults. Version 1 only needs: a form to report a fault (station, what happened, photo), a list of open faults, and a "fixed" button. Use a free database with logins so only my team can see it. Give me a short plan with the pages, the data table and the steps to build it, in plain words for a beginner.',
  demo:'📋 Plan: Equipment Fault Log (version 1)\n\nPages\n1. Report a fault: station (dropdown), description, photo, your name\n2. Open faults: newest first, with photo\n3. Each fault has a “Mark fixed” button\n\nData table “faults”: id, station, description, photo_url, reported_by, created_at, fixed (yes/no)\n\nTools: a free hosted database with email logins (e.g. Supabase) + a simple web page\n\nSteps\n1. Make the database table and switch on logins\n2. Allow only your team’s emails\n3. Ask AI to build page 1, test it\n4. Then page 2, then the fixed button\n\nVersion 2 ideas: email alerts, charts of faults per station.'},'ai4-10')},
 life:[['factory','Teams build small internal tools like this.'],['people','Clubs build sign-up and booking apps.'],['star','Many startups began as a one-page plan.']],
 check:[['Why keep version 1 tiny?',['You finish it, test it and learn faster','Small apps are cheaper to host','AI can’t build big apps'],0,'Ship, learn, improve.'],
        ['Which belongs in the plan?',['Who it’s for, features and what data it keeps','Your favourite colour only','Nothing, just start'],0,'Clear plan, better app.']],
 chips:[['Which AI tool should build it?','For simple sites: Claude or ChatGPT. For full apps: AI app builders like Lovable, Bolt or Replit, or Claude Code if you’re comfortable with a bit of tech.']]}
];});

/* ===================== PROFESSIONAL ===================== */
AK.addTopic('ai', 5, function (K) {
const {lab, checklist, sort, flip, order} = K;
return [

{id:'ai5-6', title:'Measure the time saved', goal:'Prove an automation is worth it with simple numbers.',
 learn:[
  {pic:'clock', h:'Time per task × how often', p:'A 10-minute task done 20 times a week = 200 minutes a week. That’s over 3 hours.'},
  {pic:'gear', h:'Minus the cost', p:'Subtract the time to build and look after it, plus any tool cost.'},
  {pic:'chart', h:'Payback time', p:'How many weeks until the time saved beats the time spent building? Under a few months is usually a clear yes.'}],
 run(el){lab(el,{ask:'Is this automation worth building? Find a setup that pays back in <b>8 weeks or less</b>.',
  inputs:[{k:'m',label:'Minutes per task',min:1,max:30,step:1,val:5},{k:'n',label:'Times per week',min:1,max:50,step:1,val:5},{k:'b',label:'Hours to build it',min:1,max:40,step:1,val:20}],
  calc:v=>{const saved=v.m*v.n/60,pay=v.b/saved;return {big:`${saved.toFixed(1)} h saved / week`,sub:`Payback: ${pay.toFixed(1)} weeks (${v.b} h to build ÷ ${saved.toFixed(1)} h a week)`,ok:pay<=8,
   msg:pay<=8?'<span class="ok">Worth it!</span> Pays back fast, then it’s free time every week.':pay>52?'<span class="no">Not worth it.</span> It takes over a year to pay back. Simplify it or skip it.':'Maybe. Can you build it faster, or is the task done more often?'}}},'ai5-6')},
 life:[['factory','Managers approve automation projects with payback numbers.'],['chart','Your test efficiency reports use the same kind of maths.'],['people','Small businesses decide what to automate this way.']],
 check:[['10 minutes, 12 times a week saves…',['2 hours a week','12 hours a week','10 minutes'],0,'120 minutes = 2 hours.'],
        ['What else counts besides time?',['Fewer mistakes and happier people','Nothing','The colour of the tool'],0,'Quality matters too.']],
 chips:[['What if the task is rare but critical?','Then the value is in avoiding mistakes, not saving time. A checklist might be better than an automation.']]},

{id:'ai5-7', title:'Teach your team to use AI', goal:'Roll out AI at work so people actually use it, safely.',
 learn:[
  {pic:'people', h:'Start with real tasks', p:'Show AI on a boring job your team actually does, not a generic demo.'},
  {pic:'clipboard', h:'Clear rules', p:'Which tools are approved, what data is never shared, and that people check AI output.'},
  {pic:'star', h:'Champions', p:'One or two keen people help others and share prompts that work.'}],
 run(el){checklist(el,['Pick 3 boring, real tasks the team does every week','Check which AI tools your company allows','Write a one-page “AI rules” sheet (approved tools, no customer or secret data, always check)','Run a 30-minute hands-on session on ONE real task','Share a team prompt library (see the next lesson)','Ask for feedback after 2 weeks and measure the time saved'],'ai5-7',{ask:'Your team rollout plan. Tick each step as you do it.',ok:'Real tasks, clear rules, and quick wins are how AI sticks.'})},
 life:[['factory','Factories roll out new tools with training and champions.'],['book','Schools train staff on AI policies.'],['people','Small teams share prompt tips in a group chat.']],
 check:[['Best first AI demo for a team?',['A real, boring task they do every week','A generic poem','A long talk about AI history'],0,'Relevant = adopted.'],
        ['What belongs in the AI rules sheet?',['Approved tools, data never to share, always check output','Everyone’s passwords','Nothing'],0,'Simple and clear.']],
 chips:[['What if people are worried AI will replace them?','Be honest: the aim is removing boring work so they can do more valuable work. Involve them in choosing the tasks.']]},

{id:'ai5-8', title:'Human in the loop', goal:'Decide which steps AI can do alone and which need a person.',
 learn:[
  {pic:'robot', h:'Let AI do the heavy lifting', p:'Drafting, sorting, summarising and first checks are great AI jobs.'},
  {pic:'people', h:'People make the calls', p:'Anything that affects safety, money, customers or people’s jobs needs a human decision.'},
  {pic:'clipboard', h:'Write it down', p:'In your process, mark each step: AI does it, AI drafts + person approves, or person only.'}],
 run(el){sort(el,{ask:'Can AI do it alone, or does a person need to approve?',bins:['AI alone is fine','Person approves'],items:[
  ['Summarising today’s test log for the team',0,'Low risk, easy to check.','clipboard'],['Releasing a batch of boards to a customer',1,'Quality decision: a person signs off.','factory'],
  ['Sorting incoming emails into folders',0,'Easy to fix if wrong.','mail'],['Replying to an angry customer',1,'AI drafts; a person checks and sends.','chat'],
  ['Changing test limits on the production line',1,'Safety and quality: always a person.','warning'],['Making a first draft of a work instruction',0,'It’s a draft, then reviewed.','book']]},'ai5-8')},
 life:[['factory','Quality releases always need a signature.'],['heart','Hospitals use AI to flag scans; doctors decide.'],['car','Self-driving features still need a driver watching.']],
 check:[['Which needs a person?',['Changing production test limits','Sorting emails','Summarising a log'],0,'Quality and safety decisions.'],
        ['What is “human in the loop”?',['A person checks or approves AI’s work at key steps','AI checks people','No people at all'],0,'AI assists; people decide.']],
 chips:[['Does this slow things down?','A bit, at the risky steps only. Everything else gets faster, so the total is still much quicker.']]},

{id:'ai5-9', title:'Build a prompt library', goal:'Save your best prompts so you and your team never start from zero.',
 learn:[
  {pic:'book', h:'Good prompts are reusable', p:'A prompt that works well for a weekly report will work every week. Save it.'},
  {pic:'list', h:'Use [blanks]', p:'Write templates like “Summarise [paste log] for [audience] in [number] bullet points.”'},
  {pic:'people', h:'Share it', p:'A shared doc or team space, organised by task. Note what each prompt is for and who improved it.'}],
 run(el){flip(el,[
  ['📊 Weekly report','“Here is this week’s data: [paste]. Write a 5-bullet summary for [manager] with the top 2 problems and one recommendation.”','chart'],
  ['📧 Polite chase-up','“Write a short, friendly reminder to [name] about [task], due [date]. Keep it under 80 words.”','mail'],
  ['🔍 Explain a fault','“Here is the error/log: [paste]. Explain the likely cause in plain words and list 3 checks to do first.”','magnifier'],
  ['📋 Work instruction','“Turn these notes into numbered steps for a new operator, with safety warnings in bold: [paste].”','clipboard'],
  ['🧠 Learn something','“Explain [topic] to me as a beginner, with one everyday example, then quiz me with 3 questions.”','book'],
  ['✅ Check AI’s work','“Review this answer for mistakes, missing steps and risky advice: [paste].”','check']],'ai5-9')},
 life:[['factory','Teams keep standard prompts next to standard work instructions.'],['people','Shared prompt libraries help new starters fast.'],['robot','Many AI tools let you save prompts as “templates” or “projects”.']],
 check:[['Why use [blanks] in saved prompts?',['So the same prompt works for different data and people','They look cool','AI needs brackets'],0,'Reusable templates.'],
        ['Where should a team keep prompts?',['A shared, organised place','In one person’s head','Nowhere'],0,'Share what works.']],
 chips:[['Can AI improve my prompts?','Yes: “Here is my prompt and the answer I got. How could the prompt be clearer?”']]},

{id:'ai5-10', title:'Project: automation business case', proj:true, goal:'Pick a real task, design the automation and make the case to your boss.',
 learn:[
  {pic:'clipboard', h:'One real, boring task', p:'Pick something done often, by hand, that follows clear steps: a report, a data copy, a chase-up email.'},
  {pic:'chart', h:'Numbers, risks, plan', p:'Time saved, cost, risks (data, errors) and who checks what.'},
  {pic:'people', h:'Make it easy to say yes', p:'One page, a small pilot, a clear way to measure success.'}],
 run(el){order(el,['Pick one real, repetitive task and time it for a week','Map the steps: which can AI or automation do, which need a person?','Choose tools your company already allows','Work out time saved, cost and payback','List risks and how you’ll handle them (data, mistakes, failures)','Propose a 4-week pilot with one clear success measure','Write it on one page and present it'],'ai5-10',{ask:'Put the business-case steps in order.',ok:'Measured, safe and small to start: the kind of proposal managers approve.'})},
 life:[['factory','Continuous improvement projects follow this exact path.'],['chart','Your efficiency reviews are perfect evidence for a case like this.'],['people','Pilots let teams try before they commit.']],
 check:[['Why start with a small pilot?',['Low risk, quick proof, easy to approve','It’s cheaper to fail big','Bosses like small things'],0,'Prove it, then grow it.'],
        ['What makes the case convincing?',['Real measured numbers and a plan for risks','Lots of AI buzzwords','A long document'],0,'Evidence beats hype.']],
 chips:[['Can AI write the business case?','It can draft it from your numbers and notes. You supply the real data and check every claim.']]}
];});
