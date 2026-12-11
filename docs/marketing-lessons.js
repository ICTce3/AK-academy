/* =====================================================================
   DIGITAL MARKETING (topic key: mkt) — all 6 levels, 5 lessons each
   For complete beginners who want a way in: the ideas, the free tools,
   the tech behind it (SEO, analytics, links, automation) and AI help.
   Same lesson parts as the other files (see level0.js for the list).
   Tools and prices change often: keep tool names as examples.
   Tip: write ’ (curly apostrophe) inside text so you never need \'.
   ===================================================================== */

/* ===================== VERY BASIC ===================== */
AK.addTopic('mkt', 0, function (K) {
const {flip, sort, match, promptLab, tryPrompt} = K;
return [

{id:'m0-1', title:'What is digital marketing?', goal:'Helping the right people find, like and choose you, online.',
 learn:[
  {pic:'people', h:'Marketing = helping people find you', p:'You might have a great product, club or skill. Marketing is how the right people hear about it, trust it and choose it.'},
  {pic:'phone', h:'“Digital” = online', p:'Websites, Google, social media, email, videos and online ads. Most people now find things on their phone first.'},
  {pic:'chart', h:'You can measure it', p:'Online, you can see how many people looked, clicked and bought. That makes it easy to learn what works.'}],
 run(el){flip(el,[
  ['🌐 Website','Your online home. Where people learn about you and take action.','house'],
  ['🔍 Search (SEO)','Showing up on Google when people search for what you offer.','magnifier'],
  ['📱 Social media','Posts, photos and videos on Instagram, TikTok, Facebook, LinkedIn…','phone'],
  ['📧 Email','Messages to people who asked to hear from you. Still one of the best channels.','mail'],
  ['💰 Online ads','Paying to show your message to chosen people on Google or social media.','cart'],
  ['✍️ Content','Helpful posts, videos and guides that make people trust you.','book']],'m0-1')},
 life:[['cart','Small shops sell all over the world from Instagram and a website.'],['people','Clubs and charities find members and donors online.'],['star','Freelancers get clients through LinkedIn and a simple site.']],
 check:[['What is digital marketing?',['Helping the right people find and choose you online','Only paying for ads','Sending as many emails as possible'],0,'Right people, online.'],
        ['Why is digital marketing easy to learn from?',['You can measure clicks, visits and sales','It is always free','Nobody can see it'],0,'Numbers show what works.']],
 chips:[['Do I need to be good at tech?','No. You’ll learn the tech bits step by step: websites, Google, links and simple tools. AI helps a lot too.']]},

{id:'m0-2', title:'Who is your customer?', goal:'You can’t talk to everyone. Picture one real person you want to help.',
 learn:[
  {pic:'people', h:'Everyone = no one', p:'“My product is for everyone” sounds good but makes your message vague. Pick who it’s <b>mostly</b> for.'},
  {pic:'heart', h:'What do they need?', p:'What problem do they have? What do they want? Where do they spend time online?'},
  {pic:'book', h:'Make a persona', p:'A short description of one typical customer: “Maria, 38, busy mum, wants quick healthy dinners, scrolls Instagram at night.”'}],
 run(el){match(el,[
  ['Busy parents','Quick, healthy dinner recipes','Save them time.'],
  ['Teenagers who love gaming','Learn to make your own game','Turn the hobby into a skill.'],
  ['Small shop owners','Get more local customers from Google','More sales nearby.'],
  ['Retired people new to tech','Video calls with family, made simple','Stay close to family.'],
  ['Office workers','Automate boring weekly reports','Get time back.']],'m0-2',{ask:'Match each group of people to the offer that fits them best.'})},
 life:[['cart','Shops make different ads for students and for parents.'],['phone','Apps show different screens to new and old users.'],['people','Charities write different letters to young and older donors.']],
 check:[['What is a persona?',['A short description of one typical customer','A logo','A type of ad'],0,'A real-feeling person to write for.'],
        ['Why not market to “everyone”?',['The message becomes too vague to matter to anyone','It is illegal','It costs nothing'],0,'Specific beats general.']],
 chips:[['How do I find out what customers want?','Ask them! Talk to 5 people who might buy, read reviews of similar products, and look at the questions people ask online.']]},

{id:'m0-3', title:'Say it in one sentence', goal:'Explain what you offer, for whom, and why it’s good, in one clear sentence.',
 learn:[
  {pic:'chat', h:'The one-sentence pitch', p:'“I help <b>[who]</b> <b>[do what]</b> so they can <b>[get what result]</b>.” Simple and clear wins.'},
  {pic:'heart', h:'Talk about them, not you', p:'“Award-winning bakery since 1998” is about you. “Fresh bread at your door by 8 am” is about them.'},
  {pic:'robot', h:'AI can help you polish it', p:'Ask AI for 10 versions, then pick and mix the best words.'}],
 run(el){promptLab(el,{ask:'Build a prompt that gets AI to write your one-sentence pitch.',kind:'helper',slots:[
  ['What you offer',[['I teach beginner guitar lessons online.',30],['I do music.',5]]],
  ['Who it’s for',[['My customers are adults over 40 who always wanted to play.',30],['(say nothing)',0]]],
  ['The result they want',[['They want to play songs for their family within a month.',20],['(nothing)',0]]],
  ['What you want back',[['Give me 5 one-sentence pitches, simple and friendly, under 20 words each.',20],['Write something.',5]]]],
  demo:'1. Play your first songs for the family in 30 days, even if you’ve never held a guitar.\n2. Guitar lessons for grown-ups who always wanted to play: start today, play songs this month.\n3. It’s not too late: friendly online guitar lessons for beginners over 40.\n4. From zero to your favourite songs in a month, at your own pace, from home.\n5. I help adults over 40 finally learn guitar and play for the people they love.'},'m0-3')},
 life:[['star','Every good website has a one-line pitch at the top.'],['people','You’ll use it to introduce yourself at events.'],['phone','Your social media bio is basically your pitch.']],
 check:[['Which is the better pitch?',['“Fresh bread at your door by 8 am”','“Award-winning bakery since 1998”','“We sell bread products”'],0,'About the customer and the result.'],
        ['What goes in the pitch formula?',['Who, what you do, and the result','Your address and phone','Your prices'],0,'I help [who] [do what] so they can [result].']],
 chips:[['What is a value proposition?','The marketing name for the main reason someone should choose you. Your one-sentence pitch is it, in plain words.']]},

{id:'m0-4', title:'Honest marketing only', goal:'Know what’s fair, what’s spam and what’s against the law.',
 safety:'Fake reviews, buying followers and misleading claims can get you banned from platforms and fined. Trust is your biggest asset.',
 learn:[
  {pic:'heart', h:'Trust takes years, breaks in a day', p:'People forgive small mistakes, not tricks. Honest marketing works better over time.'},
  {pic:'mail', h:'Ask before you email', p:'Only email people who agreed to it. In Canada (CASL), the UK and the EU this is the law.'},
  {pic:'warning', h:'No fakes', p:'No fake reviews, fake “only 2 left!” timers, or claims you can’t prove.'}],
 run(el){sort(el,{ask:'Fair or not OK?',bins:['Fair ✅','Not OK ⛔'],items:[
  ['Asking happy customers to leave a review',0,'Real reviews from real customers.','star'],['Writing 20 five-star reviews yourself',1,'Fake reviews are banned and often illegal.','warning'],
  ['Emailing people who signed up for your newsletter',0,'They said yes.','mail'],['Buying a list of 10,000 emails and sending offers',1,'Spam, and against the law in many countries.','lock'],
  ['“Sale ends Sunday” when it really does',0,'True deadlines are fine.','clock'],['A countdown timer that resets every time you visit',1,'A fake deadline tricks people.','clock'],
  ['Showing a real before/after photo with permission',0,'Honest proof.','check']]},'m0-4')},
 life:[['cart','Online shops get removed for fake reviews.'],['mail','Companies are fined for spam emails.'],['star','Honest brands get recommended by word of mouth.']],
 check:[['Is it OK to buy email lists?',['No: people didn’t agree, so it’s spam','Yes, if they are cheap','Only on weekends'],0,'Consent first.'],
        ['What builds trust fastest?',['Honest claims and real reviews','Fake urgency','More pop-ups'],0,'Trust is your asset.']],
 chips:[['What is CASL?','Canada’s Anti-Spam Legislation. You need permission before sending marketing emails, and every email needs an easy unsubscribe link.']]},

{id:'m0-5', title:'Project: a one-page marketing plan', proj:true, goal:'Use AI to make a simple plan for something real: a stall, a club, a skill or a small business.',
 learn:[
  {pic:'clipboard', h:'One page is enough', p:'Who it’s for, your one-sentence pitch, where those people are online, and 3 things to try first.'},
  {pic:'robot', h:'AI as your planning buddy', p:'Give AI the details, ask for a one-page plan, then change anything that doesn’t fit you.'},
  {pic:'check', h:'Small and doable', p:'A plan you’ll actually do this month beats a big plan you never start.'}],
 run(el){tryPrompt(el,{ask:'Write a prompt for your own mini marketing plan (or use the example). Get 3+ ticks.',
  placeholder:'e.g. I make handmade candles and want to sell…',
  example:'I make handmade candles at home and want to sell 20 a month to people in my town. My budget is under $50. Make a simple one-page marketing plan for a beginner: who my customers are, a one-sentence pitch, the 2 best places to reach them, and 3 small things to do this month, as short bullet points.',
  demo:'🕯️ One-page plan: handmade candles\n\nCustomers: local women 25–55 who buy gifts and love cosy homes\n\nPitch: “Hand-poured candles from [town], made in small batches for cosy nights and thoughtful gifts.”\n\nWhere to reach them:\n• Instagram + Facebook local groups\n• A stall at the weekend market\n\nThis month:\n1. Post 3 photos a week: candles lit at home, behind-the-scenes pouring\n2. Offer a “gift bundle” in your town’s Facebook group\n3. Ask every buyer for a review and a photo\n\nBudget: $30 for a market stall, $20 for nice gift tags.'},'m0-5')},
 life:[['cart','Small businesses start with a plan like this.'],['people','School clubs plan how to get new members.'],['star','Freelancers plan how to find their first clients.']],
 check:[['What goes in a one-page plan?',['Customer, pitch, channels and first actions','Only a logo','Your life story'],0,'Short and useful.'],
        ['The AI plan suggests TikTok but your customers are on Facebook. What do you do?',['Change it: you know your customers best','Follow AI exactly','Use every platform'],0,'AI suggests, you decide.']],
 chips:[['How often should I update the plan?','Look at it every month: keep what worked, drop what didn’t, try one new thing.']]}
];});

/* ===================== BASIC ===================== */
AK.addTopic('mkt', 1, function (K) {
const {sort, match, promptLab, tryPrompt, flip} = K;
return [

{id:'m1-1', title:'Landing pages that work', goal:'A good page makes it obvious what you offer and what to do next.',
 learn:[
  {pic:'house', h:'One page, one goal', p:'A landing page has one job: sign up, buy, book or call. Everything on it helps that one action.'},
  {pic:'star', h:'The top of the page', p:'A clear headline (your pitch), one sentence more, and one big button. Most people never scroll.'},
  {pic:'check', h:'Show proof', p:'Reviews, photos of real results, numbers. People trust other people more than you.'}],
 run(el){sort(el,{ask:'Does this help the landing page, or hurt it?',bins:['Helps 👍','Hurts 👎'],items:[
  ['A big headline that says what you offer',0,'Clear in 3 seconds.','star'],['Five different buttons going to different places',1,'Too many choices = no choice.','list'],
  ['Real customer reviews with names',0,'Proof builds trust.','heart'],['A slow page full of huge photos',1,'People leave if it takes over 3 seconds.','clock'],
  ['A button that says exactly what happens: “Book a free call”',0,'Specific is better than “Submit”.','check'],['Tiny grey text on a grey background',1,'Hard to read on phones.','phone'],
  ['Works perfectly on a phone',0,'Most visitors are on phones.','phone']]},'m1-1')},
 life:[['house','learnwith-ak.com has one headline, one button and proof.'],['cart','Product pages are landing pages for one product.'],['people','Event pages: one goal, “Get your ticket”.']],
 check:[['How many main goals should a landing page have?',['One','Five','As many as possible'],0,'One page, one action.'],
        ['Most visitors are on…',['Phones','Fax machines','TVs'],0,'Always check the phone view.']],
 chips:[['Can AI build a landing page?','Yes: see “Build a website without code” in Using AI. Describe your offer, customer and goal, and AI builds the page.']]},

{id:'m1-2', title:'Which social media, for whom?', goal:'Each platform has its own crowd and style. Pick the one your customers use.',
 learn:[
  {pic:'people', h:'Go where your customers are', p:'You don’t need every platform. One or two, done well, beats six done badly.'},
  {pic:'phone', h:'Each one has a style', p:'Short videos on TikTok, pretty photos on Instagram, professional posts on LinkedIn, local groups on Facebook.'},
  {pic:'clock', h:'Consistency wins', p:'Posting 3 times a week for 3 months beats posting 20 times in one week and then stopping.'}],
 run(el){match(el,[
  ['LinkedIn','Professionals, B2B services, career content','Work and business.'],
  ['Instagram','Visual products: food, fashion, crafts, places','Photos and reels.'],
  ['TikTok','Short, fun videos; younger audiences','Entertain and teach fast.'],
  ['Facebook','Local communities and groups, older audiences','Local businesses love it.'],
  ['YouTube','Longer how-to videos people search for','The second biggest search engine.'],
  ['Pinterest','Ideas and plans: recipes, home, weddings','People planning to buy.']],'m1-2',{ask:'Match the platform to what it’s best for.'})},
 life:[['star','A tech trainer posts on LinkedIn and YouTube.'],['cart','A bakery uses Instagram and Facebook local groups.'],['game','A game shop uses TikTok and YouTube.']],
 check:[['A local plumber should start with…',['Facebook local groups and Google','TikTok dances','Pinterest'],0,'Where local customers look.'],
        ['Best posting plan?',['Regular and steady for months','20 posts in one week, then stop','Only when bored'],0,'Consistency wins.']],
 chips:[['Should I make separate accounts for business?','Yes: a business page or profile gives you statistics and keeps personal life separate.']]},

{id:'m1-3', title:'Posts that stop the scroll', goal:'Write posts people actually read: a hook, value and a next step.',
 learn:[
  {pic:'star', h:'The hook', p:'The first line decides everything. Ask a question, share a surprising fact, or name a problem.'},
  {pic:'book', h:'Give value', p:'Teach a tip, show a result, tell a short story. Posts that help get shared.'},
  {pic:'check', h:'Call to action', p:'End with one next step: “Comment PLAN and I’ll send it”, “Link in bio”, “Book a free call”.'}],
 run(el){promptLab(el,{ask:'Build a prompt for a LinkedIn post about your new course or product.',kind:'helper',slots:[
  ['Topic',[['Write a LinkedIn post announcing my free beginner electronics lessons for kids and adults.',25],['Write a post.',5]]],
  ['Hook',[['Start with a short, surprising first line that makes people stop scrolling.',25],['(no hook)',0]]],
  ['Value',[['Include 3 short bullet points on what people will learn.',20],['(nothing)',0]]],
  ['Call to action',[['End with one clear next step and the link learnwith-ak.com.',20],['(no ending)',0]]],
  ['Tone',[['Friendly, simple words, under 120 words, no hype.',10],['(nothing)',0]]]],
  demo:'Most people think electronics is “too hard”. Then they light their first LED. 💡\n\nI’ve built free, hands-on lessons for kids, teens and adults:\n• Light a bulb, then build a doorbell\n• Program a pretend Raspberry Pi Pico\n• Use AI to help, not to replace thinking\n\nNo experience needed. Try the first lesson in 2 minutes 👉 learnwith-ak.com'},'m1-3')},
 life:[['phone','Creators test different hooks on the same idea.'],['people','Companies post tips to build trust.'],['star','Short, useful posts are shared the most.']],
 check:[['What is a hook?',['The first line that makes people stop and read','A link','A hashtag'],0,'First line = most important line.'],
        ['How many calls to action should a post have?',['One','Five','None'],0,'One clear next step.']],
 chips:[['Do hashtags matter?','A few relevant ones help (3–5). Hashtags matter much less than a good hook and useful content.']]},

{id:'m1-4', title:'Simple design that looks pro', goal:'A few rules make posts and pages look clean, even without a designer.',
 learn:[
  {pic:'star', h:'One message per picture', p:'A big, short headline and one image. If you need to squint, it’s too busy.'},
  {pic:'sun', h:'Contrast', p:'Dark text on light, or light on dark. People read posts on small phones in sunlight.'},
  {pic:'list', h:'Your brand kit', p:'Pick 2–3 colours and 1–2 fonts and stick to them. Free tools like Canva help you keep it consistent.'}],
 run(el){flip(el,[
  ['🎨 2–3 colours','Pick a main colour, a dark colour and a light one. Use them everywhere.','star'],
  ['🔤 1–2 fonts','One bold font for headings, one easy font for text.','book'],
  ['📏 White space','Empty space is not wasted. It makes things easy to read.','box'],
  ['📱 Phone first','Design for a small screen. Check before posting.','phone'],
  ['🖼️ Real photos','Your real product and real people beat stock photos.','heart'],
  ['🔁 Templates','Make 3 post templates and reuse them. Fast and consistent.','list']],'m1-4')},
 life:[['cart','Big brands use the same colours everywhere so you recognise them instantly.'],['phone','Phone screens are small: big text wins.'],['star','Canva templates make good design quick.']],
 check:[['How many colours for a simple brand kit?',['2–3','12','As many as possible'],0,'Simple and recognisable.'],
        ['Text on a busy photo is hard to read. Fix?',['Add a solid background or more contrast','Make the text smaller','Use more colours'],0,'Contrast!']],
 chips:[['Can AI make my logo?','AI image tools can give ideas. For a real logo, keep it simple and check you’re not copying someone else’s.']]},

{id:'m1-5', title:'Project: a week of posts with AI', proj:true, goal:'Plan and write 5 posts for one week, in your voice, with AI’s help.',
 learn:[
  {pic:'clock', h:'Plan a theme per day', p:'Monday tip, Wednesday behind-the-scenes, Friday customer story… A plan stops the “what do I post?” panic.'},
  {pic:'robot', h:'AI drafts, you edit', p:'Give AI your topic, customers and voice. Then edit every post so it sounds like you.'},
  {pic:'check', h:'Schedule them', p:'Free schedulers (Meta Business Suite, LinkedIn scheduling, Buffer) post for you at set times.'}],
 run(el){tryPrompt(el,{ask:'Write a prompt for a week of posts. Get 3+ ticks.',
  placeholder:'e.g. Plan 5 posts for my…',
  example:'I run a small dog-walking business in my town. Plan 5 Instagram posts for next week for busy dog owners: one tip, one behind-the-scenes, one customer story, one fun fact and one offer. For each give: the day, a hook, 3 short lines of text and a photo idea. Friendly, simple words.',
  demo:'Mon · Tip\nHook: “Your dog isn’t naughty. They’re bored.”\nText: 3 signs your dog needs more exercise…\nPhoto: dog with a chewed slipper 😅\n\nWed · Behind the scenes\nHook: “6:30 am. Rain. Six happy dogs.”\nPhoto: muddy paws in a row\n\nThu · Customer story\nHook: “Bella used to pull. Now look at her.”\nPhoto: calm Bella on a loose lead\n\nFri · Fun fact\nHook: “Dogs can smell your feelings. Really.”\n\nSat · Offer\nHook: “New here? First walk free this month.”\nCall to action: “Message us to book.”'},'m1-5')},
 life:[['phone','Social media managers plan a month at a time.'],['star','Creators batch-write posts on one day.'],['cart','Shops plan posts around sales and holidays.']],
 check:[['Why plan a theme per day?',['It makes it easy to know what to post','Platforms require it','It’s more expensive'],0,'No more blank page.'],
        ['AI writes a post that doesn’t sound like you. Do you…',['Edit it into your own voice','Post it anyway','Delete your account'],0,'AI drafts, you finish.']],
 chips:[['How often should I post?','Start with 2–3 times a week on one platform. Steady beats lots.']]}
];});

/* ===================== INTERMEDIATE ===================== */
AK.addTopic('mkt', 2, function (K) {
const {order, match, sort, lab, checklist} = K;
return [

{id:'m2-1', title:'SEO: how Google finds you', goal:'Understand how Google discovers, stores and ranks pages, so yours can show up.',
 learn:[
  {pic:'magnifier', h:'Crawl', p:'Google’s robot (Googlebot) follows links around the web and reads pages.'},
  {pic:'book', h:'Index', p:'Pages it understands are stored in Google’s giant library, the index. Not in the index = can’t show up.'},
  {pic:'chart', h:'Rank', p:'When someone searches, Google picks the most helpful, trusted pages, fast and phone-friendly ones first.'}],
 run(el){order(el,['Publish your page and make sure it works on phones','Add your site to Google Search Console','Submit your sitemap (a list of your pages)','Googlebot crawls the pages and reads them','Google adds them to the index (“URL is on Google”)','Your page starts showing for searches; improve it over time'],'m2-1',{ask:'Put the steps for getting into Google in order.',ok:'That’s exactly what you did for learnwith-ak.com.'})},
 life:[['magnifier','Most website visits start with a search.'],['house','Local shops show on Google Maps with a Business Profile.'],['star','Helpful pages keep bringing visitors for years, for free.']],
 check:[['A page that is not in Google’s index…',['Can’t show up in search results','Ranks first','Gets more visitors'],0,'Index first, rank second.'],
        ['What does a sitemap do?',['Lists your pages so Google can find them','Draws a map of your town','Makes the site faster'],0,'A list for Googlebot.']],
 chips:[['How long does SEO take?','New sites often take weeks or months to rank well. Keep adding helpful pages and be patient.']]},

{id:'m2-2', title:'Keywords people really type', goal:'Use the words your customers search for, not the words you’d use.',
 learn:[
  {pic:'chat', h:'Their words, not yours', p:'You say “domestic plumbing services”. They type “leaking tap fix near me”.'},
  {pic:'magnifier', h:'Long and specific is easier', p:'“Shoes” is impossible to rank for. “Wide-fit running shoes for flat feet” is easier, and those searchers are ready to buy.'},
  {pic:'robot', h:'Find them free', p:'Google’s autocomplete, “People also ask”, Search Console and AI brainstorming all help.'}],
 run(el){sort(el,{ask:'You sell beginner guitar lessons online. Good keyword to target, or too broad?',bins:['Good target 🎯','Too broad 🌫️'],items:[
  ['guitar',1,'Millions of results; nobody can tell what they want.','magnifier'],['online guitar lessons for adult beginners',0,'Specific and ready to buy.','star'],
  ['how to play first guitar chords',0,'A great topic for a helpful how-to page.','book'],['music',1,'Far too general.','speaker'],
  ['learn guitar at 50',0,'Exactly your customers.','people'],['best guitar',1,'They want to buy a guitar, not lessons.','cart']]},'m2-2')},
 life:[['magnifier','Blogs are written around what people search for.'],['cart','Shops name products using customer words.'],['chart','Search Console shows the exact words people used to find you.']],
 check:[['Which keyword is easier to rank for?',['“wide-fit running shoes for flat feet”','“shoes”','“sport”'],0,'Long and specific.'],
        ['Where do you see the words people used to find your site?',['Google Search Console','Your email','Your phone bill'],0,'The Performance report.']],
 chips:[['What is a “long-tail keyword”?','A longer, more specific search phrase. Fewer people type it, but they know exactly what they want.']]},

{id:'m2-3', title:'Email newsletters', goal:'Build a list of people who want to hear from you, and send emails they look forward to.',
 learn:[
  {pic:'mail', h:'Your list is yours', p:'Social media can change the rules overnight. Your email list stays yours.'},
  {pic:'star', h:'Give a reason to sign up', p:'A free checklist, a discount or a useful tip every week. People sign up for value.'},
  {pic:'shield', h:'Permission and unsubscribe', p:'Only add people who agree, and include an easy unsubscribe link. Free tools (Mailchimp, MailerLite, Brevo) do this for you.'}],
 run(el){sort(el,{ask:'Good email practice or bad?',bins:['Good 👍','Bad 👎'],items:[
  ['A sign-up box offering a free beginner checklist',0,'Value in exchange for an email.','check'],['Adding everyone from your phone contacts',1,'They didn’t agree.','lock'],
  ['A clear subject line: “3 quick tips for your first LED”',0,'Tells them why to open it.','mail'],['No unsubscribe link',1,'Required by law in many countries.','warning'],
  ['Sending the same time each week',0,'People learn to expect it.','clock'],['Every email is only “BUY NOW!!!”',1,'Mostly value, sometimes an offer.','cart']]},'m2-3')},
 life:[['cart','Shops send discounts to subscribers.'],['book','Teachers send weekly tips to their list.'],['star','Many creators say email is their best sales channel.']],
 check:[['Why build an email list?',['You own it: platform changes can’t take it away','It’s required','It’s the only channel'],0,'Your audience, your channel.'],
        ['What must every marketing email have?',['An easy unsubscribe link','Ten pictures','Capital letters'],0,'And permission to send it.']],
 chips:[['What is a lead magnet?','The free thing you give in exchange for an email: a checklist, a mini course, a template or a discount.']]},

{id:'m2-4', title:'The numbers: clicks and conversions', goal:'Read the few numbers that tell you if marketing is working.',
 learn:[
  {pic:'chart', h:'Impressions and clicks', p:'Impressions = how many times people saw it. Clicks = how many clicked. <b>CTR</b> = clicks ÷ impressions.'},
  {pic:'check', h:'Conversions', p:'A conversion is the action you want: a sign-up, a sale, a booking. Conversion rate = conversions ÷ visitors.'},
  {pic:'magnifier', h:'Find the leak', p:'Lots of views but few clicks? Fix the headline or picture. Lots of clicks but no sign-ups? Fix the page.'}],
 run(el){lab(el,{ask:'Your post was seen 5,000 times. Change the clicks and sign-ups. Get a CTR of at least <b>2%</b> and a conversion rate of at least <b>10%</b>.',
  inputs:[{k:'c',label:'Clicks',min:10,max:300,step:10,val:40},{k:'s',label:'Sign-ups',min:0,max:60,step:1,val:2}],
  calc:v=>{const ctr=v.c/5000*100,cr=v.s/v.c*100,ok=ctr>=2&&cr>=10;return {big:`CTR ${ctr.toFixed(1)}% · Conversion ${cr.toFixed(1)}%`,sub:`${v.c} clicks ÷ 5,000 views · ${v.s} sign-ups ÷ ${v.c} clicks`,ok,
   msg:ok?'<span class="ok">Healthy!</span> People like the post and the page.':ctr<2?'Few people click. <b>Fix the post</b>: a better hook or picture.':'People click but don’t sign up. <b>Fix the landing page</b>.'}}},'m2-4')},
 life:[['chart','Every ad tool shows impressions, clicks and CTR.'],['house','Website tools show conversion rates.'],['factory','Like yield in a factory: find where things drop out.']],
 check:[['1,000 views and 30 clicks. CTR?',['3%','30%','0.3%'],0,'30 ÷ 1,000 = 3%.'],
        ['Lots of clicks, almost no sign-ups. What do you fix?',['The landing page','The hook','Nothing'],0,'The leak is after the click.']],
 chips:[['What’s a good CTR?','It depends a lot on the platform. Compare against your own past posts and aim to improve.']]},

{id:'m2-5', title:'Project: launch something small', proj:true, goal:'Launch a real (or practice) offer online, step by step, in one week.',
 learn:[
  {pic:'star', h:'Pick a small offer', p:'A free guide, a workshop, a product or a service. Small and real beats big and imaginary.'},
  {pic:'list', h:'Use everything so far', p:'Customer, pitch, landing page, posts, email sign-up and numbers.'},
  {pic:'chart', h:'Measure and learn', p:'After a week, look at the numbers and write down 3 lessons.'}],
 run(el){checklist(el,['Choose your offer and write your one-sentence pitch','Write down your customer (persona) in 2 lines','Make a simple landing page with one button (sign-up or buy)','Connect a free email tool so sign-ups are saved','Write and schedule 3 posts that link to the page','Tell 10 real people who might be interested, personally','After 7 days: write down views, clicks and sign-ups','Write 3 things you learned and 1 thing to change'],'m2-5',{ask:'Your launch checklist. Tick each step as you do it.',ok:'You launched! Most people never get this far.'})},
 life:[['cart','Every product launch follows these steps.'],['people','Clubs launch events the same way.'],['star','Learn with AK launched with a page, a post and Google.']],
 check:[['Why message 10 people personally?',['Real conversations get the first sign-ups and honest feedback','It’s the law','Posts don’t work'],0,'Personal beats broadcast at the start.'],
        ['What do you do after 7 days?',['Look at the numbers and write down what you learned','Give up','Start a new business'],0,'Measure, learn, improve.']],
 chips:[['What if nobody signs up?','That’s useful data! Check the numbers: did people see it, click, but not sign up? Fix the weakest step and try again.']]}
];});

/* ===================== ADVANCED ===================== */
AK.addTopic('mkt', 3, function (K) {
const {match, lab, sort, order, checklist} = K;
return [

{id:'m3-1', title:'Analytics: see what visitors do', goal:'Free tools show where visitors come from and what they do.',
 learn:[
  {pic:'chart', h:'Website analytics', p:'Google Analytics, Cloudflare Web Analytics or Plausible show visits, pages and where people came from.'},
  {pic:'magnifier', h:'Search Console', p:'Shows which Google searches showed your site, how often, and how many clicked.'},
  {pic:'lock', h:'Respect privacy', p:'Some tools need a cookie banner. Privacy-friendly tools (like Cloudflare Web Analytics) don’t track individuals.'}],
 run(el){match(el,[
  ['Google Search Console','Which searches showed your site and the clicks','Search only.'],
  ['Google Analytics','Detailed visits, pages, sources and conversions','The full picture.'],
  ['Cloudflare Web Analytics','Simple, privacy-friendly visit counts','No cookies.'],
  ['Social media insights','Reach, likes and clicks on your posts','Built into each platform.'],
  ['Email tool reports','Opens, clicks and unsubscribes','Per email you send.']],'m3-1',{ask:'Match the tool to what it tells you.'})},
 life:[['house','Every serious website has analytics.'],['chart','Marketers check reports weekly.'],['factory','Like test data: measure, then improve.']],
 check:[['Which tool shows the Google searches that found you?',['Search Console','Email reports','Instagram insights'],0,'Search data comes from Google.'],
        ['Why choose a privacy-friendly analytics tool?',['Less personal tracking, often no cookie banner needed','It’s more colourful','It shows names'],0,'Respect visitors.']],
 chips:[['Which should I start with?','Search Console (free, you already have it) plus Cloudflare Web Analytics (free, privacy-friendly). Add Google Analytics later if you need detail.']]},

{id:'m3-2', title:'Tracking links (UTM tags)', goal:'Add tags to links so you know exactly which post, email or ad brought each visitor.',
 learn:[
  {pic:'chart', h:'A link with a label', p:'<code>learnwith-ak.com/?utm_source=linkedin&utm_medium=post&utm_campaign=launch</code>. The extra bit is a label your analytics reads.'},
  {pic:'chart', h:'Then compare', p:'Analytics shows visits per source and campaign: LinkedIn vs email vs a flyer QR code.'},
  {pic:'robot', h:'Free builders', p:'Google’s Campaign URL Builder makes them for you. Keep the names lowercase and consistent.'}],
 run(el){match(el,[
  ['utm_source','Where the visitor came from (linkedin, newsletter)','The site or sender.'],
  ['utm_medium','The type of link (post, email, qr, ad)','The kind of channel.'],
  ['utm_campaign','Which campaign (launch, christmas-sale)','Your project name.'],
  ['utm_content','Which version (blue-button, video-post)','For A/B tests.'],
  ['QR code on a flyer','Points to a link with utm_medium=qr','Offline to online.']],'m3-2',{ask:'Match each tag to what it records.'})},
 life:[['mail','Newsletters tag every link to see what gets clicked.'],['cart','Shops tag ads to see which ones sell.'],['star','Flyers with QR codes become measurable.']],
 check:[['Why add UTM tags?',['To see which post, email or ad brought each visitor','To make links shorter','To hide the link'],0,'Know what works.'],
        ['Your LinkedIn launch post link should have utm_source=…',['linkedin','email','qr'],0,'Where it came from.']],
 chips:[['Do UTM tags change my page?','No. The page looks the same; the tags are just read by analytics.']]},

{id:'m3-3', title:'Online ads without wasting money', goal:'Understand ad costs so a small budget goes a long way.',
 learn:[
  {pic:'cart', h:'You pay to be seen', p:'Google and social ads let you choose who sees your ad. You usually pay per click (CPC) or per 1,000 views.'},
  {pic:'chart', h:'Cost per result', p:'What matters is the cost per sign-up or sale (CPA): ad spend ÷ results.'},
  {pic:'shield', h:'Start small', p:'Test with a small daily budget, check after a few days, keep what works, stop what doesn’t.'}],
 run(el){lab(el,{ask:'You spend <b>$100</b>. Each click costs the CPC. Find settings where each sale costs under <b>$20</b>.',
  inputs:[{k:'cpc',label:'Cost per click',min:0.2,max:3,step:0.1,val:2,unit:'$',fmt:x=>x.toFixed(2)},{k:'cr',label:'Landing page conversion',min:1,max:15,step:1,val:2,unit:'%'}],
  calc:v=>{const clicks=Math.floor(100/v.cpc),sales=clicks*v.cr/100,cpa=sales?100/sales:Infinity,ok=cpa<20;return {big:`${clicks} clicks → ${sales.toFixed(1)} sales`,sub:`Cost per sale: ${isFinite(cpa)?'$'+cpa.toFixed(2):'no sales'}`,ok,
   msg:ok?'<span class="ok">Profitable territory!</span> Cheaper clicks and a better page both help.':'<span class="no">Too expensive.</span> Improve the landing page (conversion) or target cheaper, more specific keywords.'}}},'m3-3')},
 life:[['cart','Small shops run $5-a-day ads to test products.'],['magnifier','Google ads appear above search results.'],['phone','Instagram ads appear between posts.']],
 check:[['$100 spent, 4 sales. Cost per sale?',['$25','$4','$100'],0,'100 ÷ 4.'],
        ['Fastest way to make ads cheaper per sale?',['Improve the landing page conversion','Spend more','Make the ad longer'],0,'More sales from the same clicks.']],
 chips:[['Should a beginner run ads?','Only once the page converts with free visitors. Ads multiply what you have; they don’t fix a weak offer.']]},

{id:'m3-4', title:'A/B testing', goal:'Test two versions with real people and let the numbers decide.',
 learn:[
  {pic:'branch', h:'Two versions, one difference', p:'Version A and version B, identical except one thing: the headline, the button or the picture.'},
  {pic:'people', h:'Split the visitors', p:'Half see A, half see B. Tools like email apps and ad platforms do this automatically.'},
  {pic:'chart', h:'Wait for enough data', p:'10 visitors isn’t enough. Wait for hundreds before deciding, or the result could be luck.'}],
 run(el){sort(el,{ask:'Is this a fair A/B test?',bins:['Fair test ✅','Not fair ⛔'],items:[
  ['Two email subject lines, same email, sent to random halves of the list',0,'Only one thing changes.','mail'],
  ['New headline AND new picture AND new price, all at once',1,'You won’t know which change worked.','warning'],
  ['Deciding after 12 visitors',1,'Too few: could be luck.','people'],
  ['Button “Start free” vs “Sign up”, 1,000 visitors each',0,'Enough data, one change.','check'],
  ['Version A on Monday, version B on Saturday',1,'Different days have different visitors.','clock']]},'m3-4')},
 life:[['cart','Big shops test thousands of small changes a year.'],['mail','Email tools test subject lines automatically.'],['factory','Like changing one test parameter at a time.']],
 check:[['How many things should change in an A/B test?',['One','Everything','None'],0,'Then you know what made the difference.'],
        ['Version B got 3 sign-ups from 10 visitors, A got 2. Winner?',['Too early to tell','B, definitely','A'],0,'Far too little data.']],
 chips:[['What if both versions perform the same?','That’s an answer too: the change didn’t matter. Test something bigger next.']]},

{id:'m3-5', title:'Project: plan a $100 ad test', proj:true, goal:'Plan a small, safe ad experiment with clear goals and limits.',
 learn:[
  {pic:'clipboard', h:'Goal first', p:'What result do you want, and what’s the most you’ll pay for it? “Sign-ups under $5 each.”'},
  {pic:'shield', h:'Limits', p:'Set a daily budget and an end date so you can never overspend.'},
  {pic:'chart', h:'Measure and decide', p:'Tag the link, watch results, then keep, change or stop.'}],
 run(el){order(el,['Write the goal: “Newsletter sign-ups for under $5 each”','Check the landing page converts free visitors first','Make 2 ad versions (different headline only)','Tag each ad’s link with UTM tags','Set a $10-a-day budget for 10 days and an end date','Check results on day 3 and day 10: cost per sign-up','Keep the winner, stop the loser, write down what you learned'],'m3-5',{ask:'Put the ad test plan in order.',ok:'Goal, limits, two versions, tags, measure, decide.'})},
 life:[['cart','Businesses test ads like this before spending big.'],['chart','Marketers report cost per result to managers.'],['star','Small tests protect small budgets.']],
 check:[['Why set an end date and daily budget?',['So you can’t overspend by accident','Platforms require it','To get more clicks'],0,'Safety limits.'],
        ['Why test only the headline?',['So you know what caused the difference','Headlines are cheaper','No reason'],0,'One change.']],
 chips:[['Can AI write the ads?','Yes: give it your customer, pitch and limits (characters). Ask for 5 versions, pick 2 to test.']]}
];});

/* ===================== VERY ADVANCED ===================== */
AK.addTopic('mkt', 4, function (K) {
const {order, match, sort, ruleBuilder, tryPrompt} = K;
return [

{id:'m4-1', title:'The marketing funnel', goal:'People go from “never heard of you” to “happy customer” in steps. Help each step.',
 learn:[
  {pic:'people', h:'Awareness → Interest', p:'First they discover you (a post, a search). Then they get interested (your page, a video).'},
  {pic:'heart', h:'Decision → Action', p:'They compare and decide (reviews, a free trial), then act (buy, book, sign up).'},
  {pic:'star', h:'Loyalty', p:'Happy customers buy again and tell friends. The cheapest marketing there is.'}],
 run(el){order(el,['Awareness: they see your LinkedIn post','Interest: they visit your page and try a free lesson','Consideration: they read reviews and join the newsletter','Decision: they join the Premium waiting list','Action: they buy Premium when it opens','Loyalty: they tell a friend and leave a review'],'m4-1',{ask:'Put the customer’s journey in order.',ok:'Each step needs different content.'})},
 life:[['cart','Shops track how many people drop out at each step.'],['star','Free trials help the decision step.'],['people','Referral rewards help the loyalty step.']],
 check:[['Reviews mostly help which step?',['Consideration / decision','Awareness','None'],0,'Proof helps people decide.'],
        ['Why care about loyalty?',['Returning customers and referrals cost much less','They don’t matter','It’s the law'],0,'Cheapest growth.']],
 chips:[['Is the funnel always in a straight line?','No: real people jump around. It’s a simple model to check each stage has the right content.']]},

{id:'m4-2', title:'CRM: remember every customer', goal:'A CRM keeps track of people, conversations and deals so nothing is forgotten.',
 learn:[
  {pic:'people', h:'Customer Relationship Management', p:'A CRM is a smart contact list: who they are, what they bought, when you last talked, what’s next.'},
  {pic:'list', h:'Stages', p:'Leads move through stages: New → Contacted → Interested → Customer. Like a board of cards.'},
  {pic:'cloud', h:'Free to start', p:'HubSpot, Zoho and others have free plans. A well-organised spreadsheet works for very small businesses.'}],
 run(el){match(el,[
  ['Lead','Someone who might buy','Shown interest.'],
  ['Pipeline','The stages a lead moves through','New → Customer.'],
  ['Follow-up task','A reminder to contact someone','Never forget.'],
  ['Tag','A label like “workshop-2026” or “VIP”','For grouping.'],
  ['Deal value','How much a sale is worth','For forecasting.']],'m4-2',{ask:'Match the CRM word to its meaning.'})},
 life:[['factory','Sales teams in factories track every quote in a CRM.'],['people','Clubs track members and renewals.'],['star','Freelancers track leads and proposals.']],
 check:[['What is a lead?',['Someone who might buy','A paid customer','A metal'],0,'Interested, not yet bought.'],
        ['Why use a CRM instead of memory?',['Nobody is forgotten, and follow-ups happen on time','It’s more fun','It writes products'],0,'Reliable follow-ups.']],
 chips:[['Can my email connect to a CRM?','Yes: most CRMs log emails automatically, and automation tools can add new sign-ups as leads.']]},

{id:'m4-3', title:'Automated welcome emails', goal:'A short series of emails that welcomes new subscribers by itself.',
 learn:[
  {pic:'mail', h:'Write once, send forever', p:'When someone signs up, a sequence starts: email 1 now, email 2 in two days, email 3 in a week.'},
  {pic:'heart', h:'Welcome, help, then offer', p:'Say hello and deliver the freebie, then help, then (gently) offer something.'},
  {pic:'chart', h:'Watch the numbers', p:'Open and click rates show which emails work. Improve the weak one.'}],
 run(el){tryPrompt(el,{ask:'Write a prompt for a 3-email welcome sequence. Get 3+ ticks.',
  placeholder:'e.g. Write a welcome sequence for…',
  example:'Write a 3-email welcome sequence for new subscribers to my beginner electronics newsletter (kids, teens and adults). Email 1 (right away): welcome + link to the first free lesson. Email 2 (day 2): one easy tip. Email 3 (day 7): a friendly invite to the Premium waiting list. Each email under 120 words, friendly and simple, with a subject line.',
  demo:'Email 1 · now\nSubject: Welcome! Your first light is waiting 💡\nHi! Thanks for joining Learn with AK. Your first lesson takes 2 minutes: tap the switch, light the bulb. 👉 [link]\n\nEmail 2 · day 2\nSubject: The one rule every circuit follows\nElectricity only flows in a complete loop. No loop, no light. Try spotting the loop in a torch tonight!\n\nEmail 3 · day 7\nSubject: Ready for the next level?\nYou’ve seen the basics. Premium (soldering, real factory testing, pro AI coding) is coming soon. Join the waiting list and be first in: [link]'},'m4-3')},
 life:[['mail','Almost every online shop sends welcome sequences.'],['book','Online courses drip lessons by email.'],['cart','“You left something in your basket” emails are automated too.']],
 check:[['Good order for a welcome sequence?',['Welcome, help, then a gentle offer','Offer, offer, offer','Nothing for a month'],0,'Give before you ask.'],
        ['Email 2 has a low open rate. What do you change first?',['Its subject line','Your logo','The day of the week'],0,'The subject decides if it’s opened.']],
 chips:[['Which tools send sequences free?','MailerLite, Brevo and Mailchimp have free plans with automations (limits apply).']]},

{id:'m4-4', title:'AI content without the spam', goal:'Use AI to create more, without becoming boring, wrong or fake.',
 learn:[
  {pic:'robot', h:'AI is a fast first draft', p:'Ideas, outlines, first drafts, variations and translations: huge time-savers.'},
  {pic:'heart', h:'You add the real part', p:'Your stories, photos, opinions and expertise. That’s what readers (and Google) value.'},
  {pic:'check', h:'Check facts and be open', p:'Check every claim. Many platforms ask you to label AI-generated images and videos.'}],
 run(el){sort(el,{ask:'Smart use of AI, or spammy?',bins:['Smart 👍','Spammy 👎'],items:[
  ['AI brainstorms 20 blog ideas, you pick 3 and write from experience',0,'AI helps, you add value.','star'],
  ['Publishing 100 AI articles a day without reading them',1,'Low quality hurts your reputation and your Google ranking.','warning'],
  ['AI drafts a post, you add a real story and photo',0,'The perfect mix.','heart'],
  ['AI-written fake customer testimonials',1,'Fake reviews: dishonest and often illegal.','lock'],
  ['Translating your best post into Spanish, checked by a speaker',0,'Reach more people, properly.','chat'],
  ['AI images of “real customers” who don’t exist',1,'Misleading.','people']]},'m4-4')},
 life:[['star','Creators use AI for drafts and keep their own voice.'],['magnifier','Google says it rewards helpful content, however it’s made.'],['cart','Shops use AI for product descriptions, then check them.']],
 check:[['What makes AI-assisted content good?',['Your real experience, checked facts and a human edit','More words','Posting more often'],0,'Value beats volume.'],
        ['AI writes “Rated #1 by experts”. You have no proof. Do you…',['Remove it','Keep it','Make it bigger'],0,'Only claims you can prove.']],
 chips:[['Will Google punish AI content?','Google says it looks at quality, not how content was made. Mass-produced, unhelpful pages do badly either way.']]},

{id:'m4-5', title:'Project: lead sorter', proj:true, goal:'Sort new enquiries into hot, warm and cold leads with rules, and let AI handle the unclear ones.',
 learn:[
  {pic:'people', h:'Not all leads are equal', p:'“Can I book for Monday?” is hot. “Just looking” is cold. Answer hot leads first.'},
  {pic:'list', h:'Rules for clear signals', p:'Words like “price”, “book” or “quote” usually mean someone is ready.'},
  {pic:'robot', h:'AI reads the rest', p:'AI can judge how ready someone is from the whole message, and draft a reply.'}],
 run(el){ruleBuilder(el,{ask:'Sort the enquiries. Then add a rule so messages asking for a <b>quote</b> become <b>🔥 Hot</b>.',
  inboxName:'📥 New enquiries',icon:'💬',left:'Unclear',what:'message',
  items:[['Can I book a workshop for 10 people next Monday?'],['What is the price for the Premium plan?'],['Just looking, nice website!'],['Could you send me a quote for a team of 15?'],['My company might need training next year, not sure yet'],['Subscribe me to the newsletter please']],
  rules:[['book','🔥 Hot'],['price','🔥 Hot'],['newsletter','❄️ Cold'],['just looking','❄️ Cold']],folders:['🔥 Hot','🌤️ Warm','❄️ Cold'],
  goal:(f)=>f['🔥 Hot'].some(m=>/quote/.test(m[0]))?true:'The quote request isn’t Hot yet. Add a rule: <b>quote</b> → <b>🔥 Hot</b>.',
  ok:'Hot leads first, every time.',
  aiAsk:L=>'Sort these enquiries into Hot, Warm or Cold, say why in a few words, and draft a short, friendly reply for each:\n'+L.map(m=>`- "${m[0]}"`).join('\n'),
  aiDemo:'💬 “My company might need training next year, not sure yet”\nLead: 🌤️ Warm (real interest, no rush)\nWhy: a company need, but the timing is unclear.\nDraft reply: “Thanks for getting in touch! Happy to help whenever you’re ready. Shall I send a one-page overview of our team training, so you have it for planning?”\n\nNext step: add to the CRM with a follow-up in 3 months.'},'m4-5')},
 life:[['cart','Sales teams score leads to know who to call first.'],['people','Training companies sort enquiries like this.'],['factory','Quote requests get priority in many companies.']],
 check:[['Which lead is hottest?',['“Can I book for Monday?”','“Just looking”','“Maybe next year”'],0,'Ready to act now.'],
        ['What can AI judge that a keyword rule can’t?',['How ready someone is from the whole message','The sender’s email','How many words'],0,'Meaning, not just words.']],
 chips:[['What is lead scoring?','Giving each lead points for signals (asked for a price +10, opened 3 emails +5) so the best ones rise to the top.']]}
];});

/* ===================== PROFESSIONAL ===================== */
AK.addTopic('mkt', 5, function (K) {
const {lab, sort, flip, order, tryPrompt} = K;
return [

{id:'m5-1', title:'Customer value vs cost to win', goal:'Know how much a customer is worth, and how much you can spend to win one.',
 learn:[
  {pic:'heart', h:'Lifetime value (LTV)', p:'How much a customer spends with you over time: price × purchases per year × years they stay.'},
  {pic:'cart', h:'Cost to acquire (CAC)', p:'All marketing spend ÷ new customers. What it costs to win one customer.'},
  {pic:'chart', h:'The healthy ratio', p:'A common rule of thumb: LTV should be about 3× CAC or more. Otherwise growth costs you money.'}],
 run(el){lab(el,{ask:'A $10/month subscription. Find a setup where LTV is at least <b>3× CAC</b>.',
  inputs:[{k:'m',label:'Months a customer stays',min:1,max:36,step:1,val:4},{k:'cac',label:'Cost to win a customer',min:5,max:150,step:5,val:60,unit:'$'}],
  calc:v=>{const ltv=10*v.m,r=ltv/v.cac,ok=r>=3;return {big:`LTV $${ltv} · CAC $${v.cac} · ratio ${r.toFixed(1)}×`,sub:`$10 × ${v.m} months = $${ltv}`,ok,
   msg:ok?'<span class="ok">Healthy business!</span> Keeping customers longer is often cheaper than finding new ones.':'<span class="no">Growth costs too much.</span> Keep customers longer, or win them more cheaply.'}}},'m5-1')},
 life:[['phone','Apps work hard to keep you subscribed: it raises LTV.'],['cart','Shops know what they can spend on ads per customer.'],['chart','Investors look at LTV:CAC first.']],
 check:[['$20/month, customers stay 6 months. LTV?',['$120','$26','$20'],0,'20 × 6.'],
        ['LTV $90, CAC $60. Healthy?',['Not quite: below 3×','Yes, very','It doesn’t matter'],0,'1.5× is thin.']],
 chips:[['Should I count profit or price in LTV?','Profit is more accurate (price minus costs). Price is a fine start for beginners.']]},

{id:'m5-2', title:'Privacy, cookies and the law', goal:'Know the basic rules for data and consent in marketing.',
 learn:[
  {pic:'lock', h:'Consent', p:'In Canada (CASL, PIPEDA), the EU/UK (GDPR) and many US states, you need clear permission for marketing emails and many tracking cookies.'},
  {pic:'clipboard', h:'Be transparent', p:'A privacy page saying what you collect, why, who you share it with, and how people can get it deleted.'},
  {pic:'shield', h:'Collect less', p:'Only collect what you need, keep it safe, and delete what you don’t need anymore.'}],
 run(el){sort(el,{ask:'Compliant or a problem?',bins:['Compliant ✅','Problem ⛔'],items:[
  ['A tick box (not pre-ticked) to join the newsletter',0,'Clear, active consent.','check'],['A pre-ticked “send me offers” box',1,'Not valid consent under many laws.','warning'],
  ['A privacy page listing the tools you use',0,'Transparent.','clipboard'],['Tracking cookies before the visitor agrees (EU visitors)',1,'GDPR needs consent first for non-essential cookies.','lock'],
  ['Deleting someone’s data when they ask',0,'Their right in many places.','shield'],['Sharing your customer list with a partner without telling anyone',1,'People must know and agree.','people']]},'m5-2')},
 life:[['house','Websites show cookie banners because of these laws.'],['mail','Every newsletter has an unsubscribe link by law.'],['factory','Companies have privacy officers for this.']],
 check:[['Is a pre-ticked marketing box valid consent?',['No, in many places','Yes, always','Only on Fridays'],0,'Consent must be active.'],
        ['A customer asks you to delete their data. You…',['Delete it (and confirm)','Ignore it','Charge them'],0,'A right under many laws.']],
 chips:[['Am I a lawyer now?','No! This is the basics. For a business, check the rules for your country or ask a professional.']]},

{id:'m5-3', title:'Brand voice and style guide', goal:'Write down how your brand looks and sounds, so everything (and every AI) stays consistent.',
 learn:[
  {pic:'book', h:'A style guide', p:'One document: colours, fonts, logo use, tone of voice, words to use and avoid.'},
  {pic:'chat', h:'Voice', p:'Friendly or formal? Funny or calm? “Less talk. More doing.” is a voice.'},
  {pic:'robot', h:'Feed it to AI', p:'Paste your style guide into AI prompts (or a custom assistant) so drafts already sound like you.'}],
 run(el){flip(el,[
  ['🎨 Colours','Main yellow, ink black, white. Exact codes, e.g. #ffd23f.','star'],
  ['🔤 Fonts','Fredoka for headings, Nunito for text.','book'],
  ['🗣️ Voice','Short sentences. Friendly. No jargon. “Less talk. More doing.”','chat'],
  ['✅ Words we use','Try it, build it, hands-on, simple, practical.','check'],
  ['🚫 Words we avoid','Revolutionary, synergy, game-changing, “just”.','warning'],
  ['🖼️ Images','Real hands, real projects, bright and clean.','heart']],'m5-3')},
 life:[['cart','Big brands share style guides with every agency.'],['people','Teams stay consistent even when many people post.'],['robot','AI assistants can follow your guide automatically.']],
 check:[['Why give AI your style guide?',['So drafts already match your voice and words','To make it faster','It’s required'],0,'Consistency.'],
        ['What belongs in a style guide?',['Colours, fonts, voice, words and images','Your passwords','Customer data'],0,'How the brand looks and sounds.']],
 chips:[['How long should it be?','One or two pages is perfect for a small brand. Make it easy to use.']]},

{id:'m5-4', title:'Report results like a pro', goal:'Turn marketing numbers into a short report a boss or client actually reads.',
 learn:[
  {pic:'chart', h:'Start with the result', p:'“Sign-ups up 40% this month.” Lead with what matters, not with every number.'},
  {pic:'list', h:'Then why, then next', p:'What worked, what didn’t, and what you’ll do next month.'},
  {pic:'robot', h:'AI can draft it', p:'Paste the numbers and ask for a one-page summary. Check every figure.'}],
 run(el){order(el,['Headline: the main result vs last month (e.g. sign-ups +40%)','The 3 key numbers: visitors, sign-ups, cost per sign-up','What worked: the LinkedIn post with a video brought half the sign-ups','What didn’t: the paid ad cost $12 per sign-up, too much','Next month: 2 more video posts, pause the ad, test a new headline','The full data, attached for anyone who wants detail'],'m5-4',{ask:'Put the report sections in the best order.',ok:'Result, key numbers, what worked, what didn’t, next steps, detail.'})},
 life:[['factory','Same shape as a good test efficiency report to management.'],['chart','Agencies send clients monthly reports like this.'],['people','Boards read the first paragraph, so it must count.']],
 check:[['What goes first in a report?',['The main result','All the raw data','Your methods'],0,'Busy readers read the top.'],
        ['AI drafted your report. Before sending you…',['Check every number against the source','Send it straight away','Add more charts'],0,'AI can mix up numbers.']],
 chips:[['Should reports have charts?','One or two simple ones help. A trend line for the main number is usually enough.']]},

{id:'m5-5', title:'Project: a full marketing plan', proj:true, goal:'Create a complete 90-day digital marketing plan for a real or practice business.',
 learn:[
  {pic:'clipboard', h:'Everything together', p:'Customer, pitch, funnel, channels, content plan, email, budget, numbers and legal basics.'},
  {pic:'clock', h:'90 days', p:'Long enough to see results, short enough to plan in detail.'},
  {pic:'robot', h:'AI as your strategist', p:'Give AI the full picture and ask for a plan. Then challenge it: what’s risky, what’s missing, what would you cut?'}],
 run(el){tryPrompt(el,{ask:'Write a prompt for a 90-day plan. Get 3+ ticks, then send it.',
  placeholder:'e.g. Create a 90-day marketing plan for…',
  example:'Create a 90-day digital marketing plan for my online beginner tech academy for kids, teens and adults. Budget: $300 total. Goal: 500 newsletter sign-ups and 100 people on the Premium waiting list. I can spend 4 hours a week. Include: customer personas, channels, a weekly content plan, email sequence, budget split, the numbers to track, and privacy basics (Canada). Use a simple table per month.',
  demo:'📅 90-day plan: Learn with AK\n\nGoal: 500 sign-ups, 100 Premium waitlist · $300 · 4 h/week\n\nPersonas: curious parent (35–50), teen maker (13–17), career adult (25–45)\n\nMonth 1: foundations\n• LinkedIn 2×/week + YouTube Shorts 1×/week (lesson clips)\n• Welcome email sequence (3 emails) + lead magnet: “10-minute electronics starter checklist”\n• UTM tags on every link · Search Console + Cloudflare Analytics\n\nMonth 2: grow\n• 2 how-to pages for long-tail searches (e.g. “first Raspberry Pi Pico project for kids”)\n• $150 test: 2 ad versions to parents, stop if cost per sign-up > $3\n• Partner with 2 local schools or makerspaces\n\nMonth 3: convert\n• Waitlist email series: what Premium includes, Q&A\n• Testimonials (with permission) on the homepage\n• $150 on the best ad\n\nTrack weekly: visitors, sign-ups, cost per sign-up, waitlist joins\nPrivacy: CASL consent, unsubscribe links, a privacy page listing tools'},'m5-5')},
 life:[['cart','Every serious business has a plan like this.'],['people','Agencies sell exactly this to clients.'],['star','Your plan for Learn with AK could start here.']],
 check:[['After AI gives you a plan, you should…',['Challenge it: risks, gaps and what to cut','Follow it blindly','Throw it away'],0,'AI drafts, you decide.'],
        ['Why include the numbers to track?',['So you know if the plan is working','To make it longer','For fun'],0,'Measure to improve.']],
 chips:[['What’s the most common marketing mistake?','Trying everything at once. Pick 2 channels, do them well for 90 days, then decide with numbers.']]}
];});
