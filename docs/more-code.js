/* =====================================================================
   MORE AI CODING LESSONS (5 extra per level)
   These are added AFTER the lessons in level0.js … level5.js.
   py(el, code, {id, check:r=>true or 'hint', ok:'message'})
     K.text(r) = everything the program printed; r.g = its variables.
   Tip: write ’ (curly apostrophe) inside text so you never need \'.
   ===================================================================== */

/* ===================== VERY BASIC ===================== */
AK.addTopic('code', 0, function (K) {
const {sort, spot, promptLab, py, order} = K;
return [

{id:'x0-c1', title:'What can code do?', goal:'Code is behind almost everything with a screen, a button or a battery.',
 learn:[
  {pic:'phone', h:'Code is everywhere', p:'Games, apps, traffic lights, washing machines and cars all run code: lists of instructions written by people (and now with AI’s help).'},
  {pic:'list', h:'Computers follow exactly', p:'A computer does exactly what the code says: no more, no less. It can’t guess what you meant.'},
  {pic:'robot', h:'AI writes code too', p:'Today you can describe what you want in plain words, and AI writes the code. You still need to understand it enough to check it.'}],
 run(el){sort(el,{ask:'Is there code inside?',bins:['Runs code 💻','No code'],items:[
  ['A washing machine',0,'Its programs are… code!','gear'],['A wooden spoon',1,'No electricity, no code.','box'],['A traffic light',0,'A controller runs the pattern.','car'],
  ['A microwave',0,'The timer and buttons are run by code.','clock'],['A pencil',1,'Just wood and graphite.','book'],['A smartwatch',0,'Lots of code!','phone']]},'x0-c1')},
 life:[['car','A modern car has more than 100 million lines of code.'],['game','Every game is code plus pictures and sounds.'],['house','Smart speakers run code to understand your voice.']],
 check:[['What does a computer do with code?',['Follows it exactly','Guesses what you meant','Ignores it'],0,'Exactly what it says.'],
        ['Can AI write code?',['Yes, but you should check it','No, never','Only for games'],0,'AI is a helper, not a replacement for thinking.']],
 chips:[['Which coding language should I learn first?','Python. It reads almost like English and is used for everything from websites to robots. That’s what we use here.']]},

{id:'x0-c2', title:'Make the computer talk', goal:'Use print() to make the computer say anything you like.',
 learn:[
  {pic:'chat', h:'print() shows words', p:'<code>print("Hi!")</code> makes the computer show <b>Hi!</b>. The words go inside quotes.'},
  {pic:'list', h:'One line at a time', p:'The computer runs your lines from top to bottom, one after another.'},
  {pic:'star', h:'Numbers too', p:'<code>print(2 + 3)</code> shows 5. No quotes for maths.'}],
 run(el){py(el,`print("Hello! I am a computer.")
print("2 + 3 =", 2 + 3)
print("Bye!")

# Challenge: add a line that prints your name,
# and a line that prints the answer to 7 * 6`,{id:'x0-c2',
  check:r=>/\b42\b/.test(K.text(r))&&K.text(r).split('\n').length>=5?true:'Now add two lines: one prints your name, one prints 7 * 6.',
  ok:'Your computer can talk and do maths. Every program starts here.'})},
 life:[['tv','Messages on screens all start with a “print” of some kind.'],['phone','App notifications are text sent by code.'],['game','Game scores are numbers printed on the screen.']],
 check:[['What does print("Cat") show?',['Cat','print','"Cat" with the quotes'],0,'The quotes just mark where the words start and end.'],
        ['What does print(10 - 4) show?',['6','10 - 4','Nothing'],0,'No quotes, so it does the maths.']],
 chips:[['Why do words need quotes?','So Python knows it’s text, not an instruction. Without quotes it thinks Cat is the name of something.']]},

{id:'x0-c3', title:'Bugs are normal', goal:'Every coder makes mistakes. Learn to spot a small one.',
 learn:[
  {pic:'bug', h:'A bug is a mistake', p:'When code doesn’t work, it has a bug. Even experts write bugs every day. It’s part of coding.'},
  {pic:'magnifier', h:'Tiny things matter', p:'A missing quote or bracket is enough to stop the whole program. Computers are very fussy.'},
  {pic:'chat', h:'Read the message', p:'Python tells you which line has the problem. Read it, look closely, fix it.'}],
 run(el){spot(el,{ask:'One line has a bug. Tap it.',code:`print("Good morning!")
print("Today is sunny")
print("Let's go outside)
print("Have fun!")`,line:3,why:'The closing quote is missing after <b>outside</b>. It should be <code>print("Let\'s go outside")</code>.',hint:'Check that every line opens AND closes its quotes.'},'x0-c3')},
 life:[['bug','The word “bug” became popular after a real moth was found inside an early computer in 1947.'],['factory','Testers spend their days finding bugs before customers do.'],['robot','AI is great at spotting small bugs. Paste the error in and ask.']],
 check:[['Your program has a bug. That means…',['There is a mistake to find and fix','You are bad at coding','The computer is broken'],0,'Everyone gets bugs.'],
        ['What helps find the bug?',['Reading the error message','Turning the computer off','Typing faster'],0,'It points to the line.']],
 chips:[['What is debugging?','Finding and fixing bugs. It’s a skill, and it gets faster with practice.']]},

{id:'x0-c4', title:'Ask AI for a fun program', goal:'Build a clear prompt so AI writes a small program for you.',
 learn:[
  {pic:'chat', h:'Say what it should do', p:'“Make a program” is too vague. “A Python program that prints 3 jokes about cats” is clear.'},
  {pic:'people', h:'Say who you are', p:'“I’m a beginner” makes the AI use simple code and explain it.'},
  {pic:'check', h:'Ask for something you can check', p:'Ask for a short program, so you can read it and test it.'}],
 run(el){promptLab(el,{ask:'Build a prompt that asks AI for a fun fact program.',kind:'teacher',slots:[
  ['What',[['Write a short Python program that prints 3 fun facts about space.',35],['Make a program.',5]]],
  ['Your level',[['I am a complete beginner.',25],['(say nothing)',0]]],
  ['Explain',[['Add a short comment above each line saying what it does.',25],['(no explanation)',0]]],
  ['Keep it small',[['Use only print() and keep it under 10 lines.',15],['(no limit)',0]]]],
  demo:'# Prints 3 fun facts about space\nprint("Space fact 1: A day on Venus is longer than its year!")\n# print() shows the text on the screen\nprint("Space fact 2: Neptune has winds faster than a jet plane.")\nprint("Space fact 3: You could fit about 1.3 million Earths inside the Sun.")\n\nTry it: copy it into the code box in “Make the computer talk” and press Run.'},'x0-c4')},
 life:[['star','People use AI to make quick little programs for school and work.'],['game','Game makers ask AI for small pieces of code.'],['book','Teachers ask AI to make practice programs.']],
 check:[['Which prompt is clearer?',['A Python program that prints 3 cat jokes','Make a program','Code please'],0,'Say exactly what you want.'],
        ['Why say “I’m a beginner”?',['So the AI keeps it simple and explains','So it writes more code','It changes nothing'],0,'The AI adjusts to you.']],
 chips:[['Will the AI code always work?','Usually for small programs, but not always. Always run it and check. That’s why you learn the basics.']]},

{id:'x0-c5', title:'Project: my emoji story', proj:true, goal:'Write a short story program, then make it yours.',
 learn:[
  {pic:'book', h:'A program that tells a story', p:'Each print() line is one sentence. Emojis work too!'},
  {pic:'box', h:'Boxes for words', p:'<code>hero = "Mia"</code> puts the word Mia in a box called <b>hero</b>. Change the box once and the whole story changes.'},
  {pic:'star', h:'Make it yours', p:'Change the names, the place and the ending. Then add one more line.'}],
 run(el){py(el,`hero = "Mia"
pet = "a robot dog"
place = "the moon"

print("🚀 Once upon a time,", hero, "flew to", place + ".")
print("🐶 With her was", pet + ".")
print("🌕 They found a glowing rock.")
print("🎉 And they lived happily ever after!")

# Challenge: change hero, pet and place to your own ideas,
# and add one more line to the story.`,{id:'x0-c5',
  check:r=>r.g&&r.g.hero&&r.g.hero!=='Mia'&&K.text(r).split('\n').length>=5?true:'Change hero to a new name (keep the quotes) and add one more print() line, then Run.',
  ok:'Your own story program! You used variables: change one box and the whole story changes.'})},
 life:[['game','Games put your name into the story in exactly this way.'],['mail','Emails that say “Hi Sam” use a variable for the name.'],['phone','Apps fill in your details using variables.']],
 check:[['What is hero = "Mia"?',['A box called hero holding the word Mia','A print command','A bug'],0,'A variable.'],
        ['Why use variables in the story?',['Change one place and the whole story updates','They look nice','They are faster to type'],0,'Write once, change easily.']],
 chips:[['Can I ask AI to write my story?','Yes! Try: “Write a 6-line Python story program for a beginner using variables for the hero and the place.” Then make it yours.']]}
];});

/* ===================== BASIC ===================== */
AK.addTopic('code', 1, function (K) {
const {match, py, spot, aiProject, flip} = K;
return [

{id:'x1-c1', title:'Text vs numbers', goal:'"5" and 5 look the same to us, but not to Python.',
 learn:[
  {pic:'chat', h:'Text (strings)', p:'<code>"5"</code> in quotes is text. <code>"5" + "5"</code> gives <b>55</b>: it glues them together.'},
  {pic:'chart', h:'Numbers', p:'<code>5</code> without quotes is a number. <code>5 + 5</code> gives <b>10</b>.'},
  {pic:'gear', h:'Changing between them', p:'<code>int("5")</code> turns text into a number. <code>str(5)</code> turns a number into text.'}],
 run(el){py(el,`apples = "3"
pears = "4"
print("Total fruit:", apples + pears)

# That says 34. Wrong!
# Challenge: use int() so it prints the correct total, 7.`,{id:'x1-c1',
  check:r=>/total fruit:\s*7\b/i.test(K.text(r))?true:'Hint: <code>int(apples) + int(pears)</code>.',
  ok:'7! Turning text into numbers is one of the most common fixes in real code.'})},
 life:[['phone','A phone number is stored as text: you never add phone numbers together.'],['cart','Online shops turn price text into numbers to add up your basket.'],['chart','Spreadsheets sometimes treat numbers as text, giving the same bug.']],
 check:[['What does "2" + "2" give in Python?',['22','4','An error'],0,'Text glues together.'],
        ['How do you turn "8" into the number 8?',['int("8")','str("8")','print("8")'],0,'int() makes a whole number.']],
 chips:[['What is a string?','Programmer-speak for text: a “string” of letters.']]},

{id:'x1-c2', title:'Python as a calculator', goal:'Python does maths faster than any calculator. Learn the signs.',
 learn:[
  {pic:'chart', h:'The signs', p:'<code>+</code> add, <code>-</code> take away, <code>*</code> times, <code>/</code> divide, <code>**</code> power.'},
  {pic:'list', h:'Brackets first', p:'Like in school maths: <code>(2 + 3) * 4</code> is 20, but <code>2 + 3 * 4</code> is 14.'},
  {pic:'clock', h:'Remainder', p:'<code>%</code> gives what’s left over: <code>10 % 3</code> is 1. Great for “is it even?”'}],
 run(el){py(el,`price = 4.50        # one cinema ticket
people = 3
snacks = 6.25

total = price * people + snacks
print("Total cost:", total)

# Challenge: you have a 10% off voucher.
# Print the total after the discount (it should be 17.775).`,{id:'x1-c2',
  check:r=>/17\.77/.test(K.text(r))?true:'Hint: <code>print("With voucher:", total * 0.9)</code>.',
  ok:'Python worked out the discount for you. Shops, banks and spreadsheets do this all day.'})},
 life:[['cart','Online baskets calculate totals and discounts like this.'],['house','Budget apps add up your spending.'],['chart','Scientists use Python for huge calculations.']],
 check:[['What is (2 + 3) * 4?',['20','14','9'],0,'Brackets first.'],
        ['What does 9 % 2 give?',['1','4.5','0'],0,'9 ÷ 2 = 4, remainder 1.']],
 chips:[['Why does 0.1 + 0.2 show 0.30000000000000004?','Computers store decimals in binary, which can’t hold some numbers exactly. Use round() to tidy it up.']]},

{id:'x1-c3', title:'Random: dice and games', goal:'Let the computer pick random numbers to make games.',
 learn:[
  {pic:'game', h:'import random', p:'<code>import random</code> gives you a box of random tools that come with Python.'},
  {pic:'star', h:'Roll a dice', p:'<code>random.randint(1, 6)</code> picks a whole number from 1 to 6, like a dice.'},
  {pic:'list', h:'Pick from a list', p:'<code>random.choice(["rock", "paper", "scissors"])</code> picks one for you.'}],
 run(el){py(el,`import random

roll = random.randint(1, 6)
print("You rolled a", roll)

if roll == 6:
    print("SIX! You win!")
else:
    print("Roll again...")

# Challenge: roll TWO dice and print their total.`,{id:'x1-c3',
  check:r=>(K.text(r).match(/\d/g)||[]).length>=3&&/total/i.test(K.text(r))?true:'Hint: <code>roll2 = random.randint(1, 6)</code>, then <code>print("Total:", roll + roll2)</code>.',
  ok:'Run it a few times: different every time. That’s how board games and video games stay surprising.'})},
 life:[['game','Every video game uses random numbers: loot, enemies, weather.'],['lock','Passwords and security codes are made from random numbers.'],['people','Raffle and prize-draw apps pick winners at random.']],
 check:[['random.randint(1, 6) can give…',['Any whole number from 1 to 6','Only 1 or 6','A decimal like 3.5'],0,'Like a real dice.'],
        ['Why does the program give different answers each time?',['It uses random numbers','It’s broken','Python is tired'],0,'Random on purpose.']],
 chips:[['Is it really random?','Not truly: it’s “pseudo-random” maths that looks random. Fine for games; special tools are used for security.']]},

{id:'x1-c4', title:'Comments: notes for humans', goal:'Write notes in code that the computer ignores but people love.',
 learn:[
  {pic:'chat', h:'# starts a comment', p:'Anything after <code>#</code> is ignored by Python. It’s a note for people reading the code.'},
  {pic:'people', h:'Future you will thank you', p:'In a month you’ll forget why you wrote something. A short comment explains the <i>why</i>.'},
  {pic:'robot', h:'Ask AI to comment code', p:'“Add simple comments to this code” is a great way to understand code someone else (or an AI) wrote.'}],
 run(el){flip(el,[
  ['# Wait so the LED is visible','Good: explains WHY.','check'],
  ['# add 1 to x (on x = x + 1)','Not useful: the code already says that.','warning'],
  ['# TODO: add a crossing button','Good: a reminder of what to do next.','list'],
  ['# DRY = 20000 (tested in my plant pot)','Good: where the number came from.','plant'],
  ['# asdfgh','Useless: just noise.','bug'],
  ['# Author: Mia, March','Handy: who to ask.','people']],'x1-c4')},
 life:[['factory','Companies have rules about commenting code.'],['book','Open-source projects use comments to teach.'],['robot','AI uses your comments to understand what you want.']],
 check:[['What does Python do with # comments?',['Ignores them','Runs them','Prints them'],0,'They’re for people.'],
        ['The best comments explain…',['Why the code does something','Every single letter','Nothing'],0,'The code shows what; comments show why.']],
 chips:[['Can I turn code off with #?','Yes! Putting # in front of a line “comments it out”. Handy for testing.']]},

{id:'x1-c5', title:'Project: magic 8-ball with AI', proj:true, goal:'Ask AI to write a fortune-telling program, then run and change it.',
 learn:[
  {pic:'star', h:'The idea', p:'A magic 8-ball gives a random answer to any yes/no question: “Yes!”, “Ask again later”, “No way”.'},
  {pic:'chat', h:'Your prompt', p:'Tell the AI: Python, a list of answers, pick one at random, answer 3 questions, beginner-friendly.'},
  {pic:'check', h:'Test it', p:'Run it a few times. Do you get different answers? Add your own answers to the list.'}],
 run(el){aiProject(el,{kind:'py',id:'x1-c5',ask:'Example: “Write a beginner Python program for a magic 8-ball. Put 6 answers in a list, then answer these 3 questions with a random answer each: Will it be sunny? Will I win? Is pizza for dinner? Add short comments.”',
  placeholder:'Describe your magic 8-ball program…',
  fallback:`import random

# the possible answers
answers = ["Yes!", "No way.", "Ask again later.", "Definitely!", "I doubt it.", "The stars say yes."]

questions = ["Will it be sunny?", "Will I win?", "Is pizza for dinner?"]

for q in questions:
    print("🎱", q)
    print("   ", random.choice(answers))   # pick a random answer`,
  check:r=>(K.text(r).match(/🎱|\?/g)||[]).length>=3?true:'Run the code. It should answer 3 questions.',
  ok:'Your 8-ball works. Run it again: different answers! Now add your own answers to the list.'})},
 life:[['game','Games use random.choice for surprises.'],['chat','Chatbots pick from lists of replies in the same way (simple ones, at least).'],['people','Teachers use random pickers to choose who answers.']],
 check:[['Which line picks the answer?',['random.choice(answers)','import random','for q in questions:'],0,'choice picks one from the list.'],
        ['How do you add a new answer?',['Add it to the answers list, in quotes','Write a new program','Change random to choice'],0,'Lists are easy to grow.']],
 chips:[['Why does the AI code look a bit different from the example?','There are many right ways to write the same program. If it runs and does the job, it’s fine.']]}
];});

/* ===================== INTERMEDIATE ===================== */
AK.addTopic('code', 2, function (K) {
const {py, order} = K;
return [

{id:'x2-c1', title:'Loop through a list', goal:'Do something with every item in a list, with just two lines.',
 learn:[
  {pic:'list', h:'for item in list', p:'<code>for item in shopping:</code> runs the indented lines once for every item.'},
  {pic:'loop', h:'Add as you go', p:'Start a total at 0, then add each price inside the loop. At the end you have the sum.'},
  {pic:'star', h:'Works for any size', p:'3 items or 3 million: the same two lines do the job.'}],
 run(el){py(el,`prices = [2.50, 1.20, 4.00, 0.80]

total = 0
for p in prices:
    total = total + p

print("Basket total:", total)

# Challenge: also count how many items cost more than 2,
# and print "Expensive items: 2"`,{id:'x2-c1',
  check:r=>/expensive items:\s*2\b/i.test(K.text(r))?true:'Hint: start <code>count = 0</code>, then inside the loop <code>if p > 2: count = count + 1</code>.',
  ok:'Summing and counting in a loop: you’ll use these two patterns forever.'})},
 life:[['cart','Shopping baskets loop over items to make the total.'],['mail','Email programs loop over messages to sort them.'],['chart','Spreadsheet SUM is a loop in disguise.']],
 check:[['How many times does a for loop run over a list of 4 items?',['4','1','Forever'],0,'Once per item.'],
        ['Why start total = 0?',['So there’s something to add to','It’s a rule','To make it faster'],0,'You need a starting box.']],
 chips:[['What if the list is empty?','The loop just doesn’t run, so the total stays 0. No error.']]},

{id:'x2-c2', title:'While loops: rocket countdown', goal:'Repeat while something is true, then stop.',
 learn:[
  {pic:'loop', h:'while condition:', p:'<code>while count > 0:</code> keeps going as long as the condition is true.'},
  {pic:'warning', h:'Make sure it ends', p:'If nothing changes, it loops forever. Always change the number inside the loop.'},
  {pic:'clock', h:'For vs while', p:'Use <code>for</code> when you know how many times. Use <code>while</code> when you wait for something to happen.'}],
 run(el){py(el,`count = 5

while count > 0:
    print(count, "...")
    count = count - 1

print("Lift off! 🚀")

# Challenge: count down from 10 instead, and only print
# the even numbers (hint: count % 2 == 0).`,{id:'x2-c2',
  check:r=>{const t=K.text(r);return /^10\b/m.test(t)&&!/^(9|7|5|3|1)\b/m.test(t)&&/lift off/i.test(t)?true:'Start at 10, and inside the loop only print when <code>count % 2 == 0</code>.'},
  ok:'10, 8, 6, 4, 2, lift off! You controlled exactly when the loop prints.'})},
 life:[['clock','Microwaves count down with a loop.'],['game','Games run a while loop until you lose.'],['factory','Machines run “while running: check sensors”.']],
 check:[['A while loop stops when…',['Its condition becomes false','It feels like it','After 10 times'],0,'Condition false = stop.'],
        ['What’s missing in an endless loop?',['Something that changes the condition','A print','A comment'],0,'Nothing changes, so it never ends.']],
 chips:[['What if I make an endless loop here?','The page stops it after a few seconds and tells you. No harm done.']]},

{id:'x2-c3', title:'Text tricks', goal:'Change, clean and build text with a few handy tools.',
 learn:[
  {pic:'chat', h:'Upper and lower', p:'<code>"hi".upper()</code> gives HI. <code>.lower()</code> does the opposite. Great for comparing answers.'},
  {pic:'gear', h:'Replace and strip', p:'<code>.replace("cat", "dog")</code> swaps words. <code>.strip()</code> removes extra spaces at the ends.'},
  {pic:'star', h:'f-strings', p:'<code>f"Hi {name}!"</code> puts a variable right inside the text. The neatest way to build messages.'}],
 run(el){py(el,`name = "   sam SMITH  "
city = "halifax"

clean = name.strip().title()
print(f"Welcome, {clean}!")

# Challenge: print "City: HALIFAX" using city.upper()
# inside an f-string.`,{id:'x2-c3',
  check:r=>/City:\s*HALIFAX/.test(K.text(r))?true:'Hint: <code>print(f"City: {city.upper()}")</code>.',
  ok:'Clean names and neat messages. Real data is messy; these tools tidy it.'})},
 life:[['mail','Mail merges build “Dear Sam” with f-strings.'],['chart','Cleaning messy spreadsheet names uses strip and title.'],['lock','Logins lower-case your email address before comparing.']],
 check:[['"  hello ".strip() gives…',['"hello"','"  hello "','"HELLO"'],0,'Spaces at the ends are gone.'],
        ['What does f"Hi {name}" do?',['Puts the value of name into the text','Prints the word name','Nothing'],0,'f-strings fill in variables.']],
 chips:[['What does .title() do?','Capital letter at the start of each word: “sam smith” becomes “Sam Smith”.']]},

{id:'x2-c4', title:'Big job? Small prompts', goal:'AI writes better code when you split a big job into steps.',
 learn:[
  {pic:'list', h:'One giant prompt = messy code', p:'“Build me a full game” often gives long, buggy code you can’t check.'},
  {pic:'loop', h:'Step by step', p:'Ask for one small piece, run it, check it, then ask for the next piece.'},
  {pic:'check', h:'You stay in control', p:'Small steps mean you understand each part, and bugs are easy to find.'}],
 run(el){order(el,['Plan the steps on paper: read data, calculate, show result','Ask AI for step 1 only: put the scores in a list','Run it and check it works','Ask AI for step 2: work out the average','Run it again and check the number is right','Ask AI for step 3: print a friendly report'],'x2-c4',{ask:'Put the steps for building a “class scores report” in order.',ok:'Plan, small piece, test, repeat. That’s how professionals build with AI.'})},
 life:[['factory','Engineers break big projects into small tasks.'],['robot','AI coding tools work best with clear, small requests.'],['house','Like building with LEGO: one section at a time.']],
 check:[['Why ask AI for small pieces?',['Easier to check and fix','AI charges by size','It’s faster to type'],0,'Small = understandable.'],
        ['What do you do after each piece?',['Run and check it','Delete it','Ask for everything else'],0,'Test as you go.']],
 chips:[['What if the pieces don’t fit together?','Paste your whole code and say “Add step 3 to this code”. The AI then builds on what you have.']]},

{id:'x2-c5', title:'Project: pocket money tracker', proj:true, goal:'Track spending, see what’s left, and get a warning when money runs low.',
 learn:[
  {pic:'box', h:'The data', p:'A starting amount and a list of spends: what and how much.'},
  {pic:'loop', h:'Loop and subtract', p:'Go through each spend, take it away from the money left, and print a line.'},
  {pic:'warning', h:'Warn early', p:'If money left drops below a limit, print a warning. Budget apps do exactly this.'}],
 run(el){py(el,`money = 20.00
spends = [("comic", 4.50), ("snacks", 3.20), ("game credit", 8.00), ("stickers", 2.00)]

for item, cost in spends:
    money = money - cost
    print(f"{item:12} -{cost:5.2f}   left: {money:5.2f}")

print("Money left:", round(money, 2))

# Challenge: inside the loop, if money is below 5,
# print "⚠️ Running low!"`,{id:'x2-c5',
  check:r=>/running low/i.test(K.text(r))?true:'Hint: inside the loop, add <code>if money < 5:</code> and on the next line (indented) <code>print("⚠️ Running low!")</code>.',
  ok:'Your tracker warns you before the money runs out. That’s a real budgeting app, in miniature.'})},
 life:[['phone','Banking apps warn you when your balance is low.'],['house','Families track spending in apps or spreadsheets.'],['chart','Businesses track budgets in the same way.']],
 check:[['What does money = money - cost do?',['Takes the cost away from the money left','Prints the cost','Adds them'],0,'Updates the box.'],
        ['Why is the warning inside the loop?',['To check after every spend','It looks nicer','It has to be'],0,'Check as you go.']],
 chips:[['Can I save this to a spreadsheet?','Yes! In the Very advanced level you’ll learn to write CSV files that open in Excel or Google Sheets.']]}
];});

/* ===================== ADVANCED ===================== */
AK.addTopic('code', 3, function (K) {
const {match, py, promptLab} = K;
return [

{id:'x3-c1', title:'Error types decoded', goal:'Each error name gives you a clue. Learn the common ones.',
 learn:[
  {pic:'bug', h:'The last line is the clue', p:'Python’s error message ends with the <b>type</b> of error and a short explanation. Start there.'},
  {pic:'magnifier', h:'The line number', p:'It also says which line. The real mistake is often on that line or the one just above.'},
  {pic:'robot', h:'Paste it to AI', p:'Copy the whole error and your code to AI and ask “What does this mean, in simple words?”'}],
 run(el){match(el,[
  ['SyntaxError','Python can’t read it: a typo, a missing bracket or quote','Grammar mistake.'],
  ['NameError','You used a name Python doesn’t know','Usually a spelling mistake.'],
  ['TypeError','Mixing types that don’t go together, like "5" + 5','Text and number.'],
  ['IndexError','Asked for a list item that doesn’t exist','List too short.'],
  ['ZeroDivisionError','Divided by zero','Maths says no.'],
  ['IndentationError','The spaces at the start of a line are wrong','Python cares about indents.']],'x3-c1',{ask:'Match each error to what it means.'})},
 life:[['factory','Test software logs errors so engineers can fix them.'],['phone','App crash reports are error messages like these.'],['robot','AI is excellent at explaining error messages.']],
 check:[['You typed pirnt("hi"). Which error?',['NameError','ZeroDivisionError','IndexError'],0,'Python doesn’t know “pirnt”.'],
        ['scores[10] on a list of 3 items gives…',['IndexError','SyntaxError','No error'],0,'There is no item 10.']],
 chips:[['What is a traceback?','The whole error report, showing which lines led to the error. Read it from the bottom up.']]},

{id:'x3-c2', title:'Debug with print', goal:'When the answer is wrong, print the values to see what’s really happening.',
 learn:[
  {pic:'magnifier', h:'No error, wrong answer', p:'The worst bugs don’t crash: they just give the wrong result.'},
  {pic:'chat', h:'Print the middle', p:'Add <code>print()</code> lines inside the code to show the values as it runs. Then you see where it goes wrong.'},
  {pic:'check', h:'Then remove them', p:'Once fixed, delete the extra prints (or comment them out).'}],
 run(el){py(el,`temps = [18, 21, 24, 19, 23]

total = 0
for t in temps:
    total = t          # bug is somewhere around here!
    # print("t:", t, "total:", total)   # try un-commenting this

average = total / len(temps)
print("Average temperature:", average)

# The answer should be 21.0. Find and fix the bug.`,{id:'x3-c2',
  check:r=>/average temperature:\s*21(\.0)?\b/i.test(K.text(r))?true:'Remove the # in front of the print inside the loop and watch total. Is it adding up?',
  ok:'Fixed: total = total + t. Printing the values showed total wasn’t adding up.'})},
 life:[['factory','Testers add logging to machines to see what happened before a fault.'],['phone','App makers use logs to find bugs users report.'],['car','Cars log data so mechanics can see what went wrong.']],
 check:[['The code runs but the answer is wrong. First step?',['Print the values in the middle to see where it goes wrong','Rewrite everything','Blame the computer'],0,'See inside.'],
        ['What was the bug?',['total = t replaced the total instead of adding to it','The list was wrong','len() was wrong'],0,'It should be total = total + t.']],
 chips:[['Is there something better than print?','Debuggers let you pause the code and look at every value. But print debugging is quick and works everywhere.']]},

{id:'x3-c3', title:'Edge cases: what if…?', goal:'Good code handles the weird cases: empty lists, zero, missing data.',
 learn:[
  {pic:'warning', h:'Edge cases', p:'What if the list is empty? What if the number is 0 or negative? These are edge cases, and they cause crashes.'},
  {pic:'shield', h:'Check first', p:'<code>if len(scores) == 0:</code> handle it nicely, before doing the maths.'},
  {pic:'robot', h:'Ask AI for edge cases', p:'“What edge cases could break this code?” is one of the best questions to ask AI.'}],
 run(el){py(el,`def average(scores):
    return sum(scores) / len(scores)

print(average([7, 8, 9]))
print(average([]))       # an empty list... crash!

# Challenge: fix average() so an empty list returns 0
# instead of crashing.`,{id:'x3-c3',
  check:r=>!r.err&&/\b8(\.0)?\b/.test(K.text(r))&&/^0(\.0)?$/m.test(K.text(r))?true:'Hint: first line inside the function: <code>if len(scores) == 0: return 0</code>.',
  ok:'No crash. Handling edge cases is what makes code reliable.'})},
 life:[['factory','A tester checks the edges: lowest and highest allowed values.'],['cart','Shops must handle an empty basket at checkout.'],['phone','Apps must handle no internet.']],
 check:[['Which is an edge case for an average function?',['An empty list','A list of 3 numbers','A list of 5 numbers'],0,'Divide by zero!'],
        ['Good question to ask AI about your code?',['What edge cases could break this?','Make it longer','Add emojis'],0,'Find problems before users do.']],
 chips:[['What is “defensive programming”?','Writing code that expects bad input and handles it calmly instead of crashing.']]},

{id:'x3-c4', title:'Ask AI to explain an error', goal:'Build the perfect prompt to get an error fixed and understood.',
 learn:[
  {pic:'chat', h:'Give it everything', p:'Paste the code, the full error message, and what you expected to happen.'},
  {pic:'people', h:'Ask to understand, not just fix', p:'“Explain why” teaches you, so next time you fix it yourself.'},
  {pic:'check', h:'Ask for the smallest fix', p:'Otherwise AI may rewrite everything, and you won’t know what changed.'}],
 run(el){promptLab(el,{ask:'Build a prompt to get help with an error.',kind:'code',slots:[
  ['The code',[['Here is my code: total = "5" + 3',30],['(no code)',0]]],
  ['The error',[['It gives: TypeError: can only concatenate str (not "int") to str',30],['It doesn’t work.',5]]],
  ['What you expected',[['I expected it to print 8.',15],['(nothing)',0]]],
  ['How to help',[['Explain the error in simple words and show the smallest fix.',25],['Fix it.',8]]]],
  demo:'The error means you tried to join text ("5") and a number (3). Python can’t mix them.\n\nSmallest fix: turn the text into a number first:\n  total = int("5") + 3\n  print(total)   # 8\n\nTip: values that come from typing or files are text, so use int() or float() before doing maths.'},'x3-c4')},
 life:[['robot','Developers paste errors into AI dozens of times a day.'],['people','Help forums ask for the same three things: code, error, expectation.'],['factory','Bug reports at work need the same information.']],
 check:[['What should you always include?',['The code and the full error','Only “it doesn’t work”','Your password'],0,'Give the AI the full picture.'],
        ['Why ask for the smallest fix?',['So you can see exactly what changed','It is cheaper','AI prefers it'],0,'Understand the change.']],
 chips:[['Should I paste secret keys or passwords?','Never. Replace them with “XXXX” before pasting code into any AI.']]},

{id:'x3-c5', title:'Project: fix the grade calculator', proj:true, goal:'A teacher’s grade program has three bugs. Find and fix them all.',
 learn:[
  {pic:'clipboard', h:'The job', p:'Each student gets a grade: 90+ is A, 75+ is B, 50+ is C, below 50 is “Needs help”.'},
  {pic:'bug', h:'Three bugs', p:'One crash, one wrong grade, and one wrong count. Run it, read, fix one at a time.'},
  {pic:'check', h:'Expected result', p:'Ana A, Ben C, Cleo B, Dev Needs help, Eli A, and “A grades: 2”.'}],
 run(el){py(el,`scores = {"Ana": 95, "Ben": 62, "Cleo": 75, "Dev": 41, "Eli": 90}

def grade(s):
    if s > 90:
        return "A"
    elif s >= 75:
        return "B"
    elif s >= 50:
        return "C"
    else:
        return "Needs help"

a_count = 0
for name, s in scores.items():
    g = grade(s)
    print(name, g)
    if g == "a":
        a_count = a_count + 1

print("A grades: " + a_count)`,{id:'x3-c5',
  check:r=>{const t=K.text(r);return !r.err&&/Eli A/.test(t)&&/Cleo B/.test(t)&&/A grades:\s*2/.test(t)?true:r.err?'There’s a crash: read the last line of the error. (Hint: text + number.)':!/Eli A/.test(t)?'Eli has 90 and should get an A. Look at the first if.':'The count is wrong. Compare "a" with what grade() really returns.'},
  ok:'All three bugs fixed: >= 90, "A" (capital), and str(a_count). That’s exactly what testers do every day.'})},
 life:[['book','Schools use programs like this, so bugs matter.'],['factory','Testers write down expected results before they test.'],['robot','AI code often has small bugs like these. Check it.']],
 check:[['Why did Eli get the wrong grade?',['> 90 skips exactly 90; it should be >= 90','Eli was absent','The list was wrong'],0,'An edge case!'],
        ['Why compare with "A" and not "a"?',['Python sees capital and small letters as different','It looks nicer','No reason'],0,'Case matters.']],
 chips:[['How do testers find bugs like these?','They pick test values right on the edges (like exactly 90) and write down the expected answer before running.']]}
];});

/* ===================== VERY ADVANCED ===================== */
AK.addTopic('code', 4, function (K) {
const {py, sort, match} = K;
return [

{id:'x4-c1', title:'CSV: data from spreadsheets', goal:'Read spreadsheet data in Python and work with it.',
 learn:[
  {pic:'chart', h:'CSV = Comma Separated Values', p:'A simple text version of a spreadsheet. Each line is a row, commas split the columns. Excel and Google Sheets can save as CSV.'},
  {pic:'book', h:'The csv module', p:'<code>import csv</code> reads each row into a list or a dictionary for you.'},
  {pic:'gear', h:'Then do anything', p:'Total it, filter it, find the biggest, make a report. Things that take ages by hand take seconds.'}],
 run(el){py(el,`import csv, io

data = """name,team,hours
Sam,Test,7.5
Lee,ICT,8
Ana,Test,6
Raj,ICT,9
Mo,Test,8"""

rows = list(csv.DictReader(io.StringIO(data)))
total = 0
for r in rows:
    total = total + float(r["hours"])
print("Total hours:", total)

# Challenge: print the total hours for the Test team only.
# (It should be 21.5)`,{id:'x4-c1',
  check:r=>/21\.5/.test(K.text(r))?true:'Hint: inside the loop, add up only when <code>r["team"] == "Test"</code>.',
  ok:'Filtering spreadsheet data with code. Imagine 50,000 rows: same code, same speed.'})},
 life:[['factory','Testers export results as CSV for reports.'],['chart','Banks let you download statements as CSV.'],['house','Smart meters export your power use as CSV.']],
 check:[['What separates columns in a CSV?',['Commas','Spaces','New lines'],0,'Comma Separated Values.'],
        ['Why use float(r["hours"])?',['CSV values are text, so we turn them into numbers','To round them','To print them'],0,'Text → number before maths.']],
 chips:[['Can Python read real Excel files?','Yes, with a library called openpyxl or pandas. CSV is the simplest place to start.']]},

{id:'x4-c2', title:'Dates and times', goal:'Work out days between dates, deadlines and timestamps.',
 learn:[
  {pic:'clock', h:'datetime', p:'<code>from datetime import date</code> gives you real dates you can do maths with.'},
  {pic:'chart', h:'Date maths', p:'Subtract two dates to get the number of days between them. Add <code>timedelta(days=7)</code> for “a week later”.'},
  {pic:'list', h:'Formatting', p:'<code>d.strftime("%d %b %Y")</code> turns a date into text like 25 Dec 2026.'}],
 run(el){py(el,`from datetime import date, timedelta

start = date(2026, 12, 1)
deadline = date(2026, 12, 24)

days_left = (deadline - start).days
print("Days between:", days_left)

reminder = deadline - timedelta(days=3)
print("Send a reminder on:", reminder.strftime("%d %b %Y"))

# Challenge: a warranty lasts 365 days from start.
# Print "Warranty ends: 01 Dec 2027"`,{id:'x4-c2',
  check:r=>/warranty ends:\s*01 Dec 2027/i.test(K.text(r))?true:'Hint: <code>end = start + timedelta(days=365)</code>, then print it with strftime("%d %b %Y").',
  ok:'Date maths without counting on your fingers. Calendars, reminders and reports all use this.'})},
 life:[['clock','Reminder apps calculate dates like this.'],['cart','Shops calculate delivery dates.'],['factory','Calibration due dates are tracked this way.']],
 check:[['How do you get the days between two dates?',['Subtract them and use .days','Add them','Print them'],0,'(b - a).days'],
        ['What does timedelta(days=7) mean?',['A gap of 7 days','The 7th day of the month','7 o’clock'],0,'A length of time.']],
 chips:[['What about time zones?','They are tricky! For serious work, store times in UTC and convert to local time only when you show them.']]},

{id:'x4-c3', title:'Libraries: borrow superpowers', goal:'Use code other people wrote, so you don’t start from zero.',
 learn:[
  {pic:'book', h:'A library is shared code', p:'Thousands of free libraries do the hard work: charts, emails, web pages, AI, Excel files.'},
  {pic:'gear', h:'pip install', p:'On your own computer, <code>pip install requests</code> downloads a library. Then <code>import requests</code> uses it.'},
  {pic:'shield', h:'Choose carefully', p:'Use popular, well-known libraries. AI sometimes invents library names that don’t exist, so check before installing.'}],
 run(el){match(el,[
  ['requests','Fetch data from websites and APIs','The web made easy.'],
  ['pandas','Spreadsheet-style data in Python','Tables, filters, totals.'],
  ['matplotlib','Draw charts and graphs','Pictures from numbers.'],
  ['openpyxl','Read and write Excel files','.xlsx files.'],
  ['pyserial','Talk to devices over a serial port','Instruments and boards.'],
  ['flask','Build a small website or web app','Web apps.']],'x4-c3',{ask:'Match the library to what it does.'})},
 life:[['factory','Test scripts use pyserial and pyvisa to control instruments.'],['chart','Data scientists live in pandas.'],['robot','AI tools themselves are Python libraries.']],
 check:[['AI suggests “pip install super-excel-magic”. You’ve never heard of it. What do you do?',['Check it exists and is trusted first','Install it straight away','Install it twice'],0,'AI can invent names, and fake packages can be harmful.'],
        ['How do you use a library after installing?',['import it','print it','delete it'],0,'import name'],],
 chips:[['Where do libraries come from?','PyPI (pypi.org), Python’s public library store. Check a library’s downloads and last update before trusting it.']]},

{id:'x4-c4', title:'JSON: how apps share data', goal:'Read and write JSON, the language apps use to talk.',
 learn:[
  {pic:'chat', h:'JSON looks like Python dictionaries', p:'<code>{"name": "Sam", "age": 12}</code>. Almost every app and website sends data like this.'},
  {pic:'gear', h:'json.loads and json.dumps', p:'<code>json.loads(text)</code> turns JSON text into Python. <code>json.dumps(data)</code> turns Python into JSON text.'},
  {pic:'cloud', h:'APIs speak JSON', p:'Weather, maps and AI services all reply with JSON.'}],
 run(el){py(el,`import json

reply = '{"city": "Halifax", "temp_c": 4, "forecast": ["rain", "cloud", "sun"]}'

weather = json.loads(reply)
print("City:", weather["city"])
print("Now:", weather["temp_c"], "C")

# Challenge: print "Tomorrow: cloud" using the forecast list,
# and print the temperature in Fahrenheit (temp * 9 / 5 + 32).`,{id:'x4-c4',
  check:r=>/tomorrow:\s*cloud/i.test(K.text(r))&&/39\.2/.test(K.text(r))?true:'Hint: <code>weather["forecast"][1]</code> is tomorrow. 4 °C should be 39.2 °F.',
  ok:'You just read an API reply. That’s how weather apps get their data.'})},
 life:[['sun','Weather apps get JSON from a weather service.'],['robot','AI services send their answers as JSON.'],['house','Smart home devices report their state in JSON.']],
 check:[['json.loads(text) gives you…',['Python data you can use','A website','A picture'],0,'Text in, data out.'],
        ['weather["forecast"][0] is…',['"rain"','"cloud"','"Halifax"'],0,'Lists start at 0.']],
 chips:[['Is JSON only for Python?','No. It’s used by every language. That’s why apps written in different languages can talk.']]},

{id:'x4-c5', title:'Project: clean the messy list', proj:true, goal:'Real data is messy. Clean a list of names and emails automatically.',
 learn:[
  {pic:'list', h:'The mess', p:'Extra spaces, CAPITALS, duplicates and missing emails: typical of sign-up forms.'},
  {pic:'gear', h:'The clean-up', p:'Strip spaces, fix capitals, lower-case emails, skip blanks and remove duplicates.'},
  {pic:'clock', h:'Hours saved', p:'Cleaning 1,000 rows by hand takes hours. This code does it in a blink.'}],
 run(el){py(el,`raw = [
    "  sam smith , SAM@MAIL.COM",
    "Lee WONG,lee@mail.com",
    "ana silva,  ",
    "Sam Smith, sam@mail.com ",
    "RAJ patel , raj@Mail.com",
]

clean = []
for line in raw:
    name, email = line.split(",")
    name = name.strip().title()
    email = email.strip().lower()
    clean.append((name, email))

for c in clean:
    print(c)

# Challenge 1: skip people with no email.
# Challenge 2: skip duplicates (same email twice).
# The clean list should have 3 people.`,{id:'x4-c5',
  check:r=>r.g&&Array.isArray(r.g.clean)&&r.g.clean.length===3?true:'Hint: <code>if email == "": continue</code> skips blanks. Keep a list of emails already seen and <code>continue</code> if the email is in it.',
  ok:'3 clean, unique contacts. Data cleaning is one of the most useful skills in any office.'})},
 life:[['mail','Mailing lists must be cleaned before sending.'],['chart','Analysts spend lots of time cleaning data.'],['robot','AI can write a cleaning script from a few example rows.']],
 check:[['What does continue do in a loop?',['Skips to the next item','Stops the program','Repeats the item'],0,'Skip this one.'],
        ['Why lower-case the emails?',['So SAM@MAIL.COM and sam@mail.com count as the same','To look tidy','Emails must be small'],0,'Then duplicates can be found.']],
 chips:[['Could AI write this?','Yes: paste 5 messy example lines and say what clean should look like. Then test it on the real data.']]}
];});

/* ===================== PROFESSIONAL ===================== */
AK.addTopic('code', 5, function (K) {
const {py, sort, tryPrompt, aiProject} = K;
return [

{id:'x5-c1', title:'Classes: build your own things', goal:'Bundle data and actions together into objects.',
 learn:[
  {pic:'box', h:'A class is a blueprint', p:'A <code>class Robot</code> describes what every robot has (name, battery) and can do (move, charge).'},
  {pic:'robot', h:'Objects are the real things', p:'<code>r = Robot("Zip")</code> builds one robot from the blueprint. Build as many as you like.'},
  {pic:'gear', h:'Methods are actions', p:'Functions inside a class are methods: <code>r.move()</code>.'}],
 run(el){py(el,`class Robot:
    def __init__(self, name):
        self.name = name
        self.battery = 100

    def move(self, steps):
        self.battery = self.battery - steps * 5
        print(f"{self.name} moved {steps} steps. Battery: {self.battery}%")

zip = Robot("Zip")
zip.move(3)
zip.move(4)

# Challenge: add a method charge() that sets battery back to 100
# and prints "Zip is fully charged". Call it at the end.`,{id:'x5-c1',
  check:r=>/fully charged/i.test(K.text(r))?true:'Hint: add <code>def charge(self):</code> inside the class, set <code>self.battery = 100</code>, print the message, then call <code>zip.charge()</code>.',
  ok:'Your own blueprint with data and actions. Most big programs are built from classes like this.'})},
 life:[['game','Every enemy in a game is an object made from a class.'],['factory','Test software has a class for each instrument.'],['phone','Each contact in your phone is an object.']],
 check:[['A class is…',['A blueprint for making objects','A single robot','An error'],0,'The plan, not the thing.'],
        ['What does self mean inside a class?',['This particular object','The program','Python itself'],0,'Its own data.']],
 chips:[['When should I use classes?','When you have many “things” with the same kind of data and actions, like instruments, players or orders.']]},

{id:'x5-c2', title:'Automatic tests with assert', goal:'Write code that checks your code, so bugs can’t sneak back in.',
 learn:[
  {pic:'check', h:'assert = “this must be true”', p:'<code>assert add(2, 2) == 4</code> does nothing if true, and stops with an error if false.'},
  {pic:'clipboard', h:'Expected results first', p:'Like a tester: write down what the answer should be, then let the code check it.'},
  {pic:'shield', h:'Safety net', p:'Change the code later? Run the tests. If they still pass, you didn’t break anything.'}],
 run(el){py(el,`def in_limits(value, low, high):
    return low < value < high     # is the value inside the limits?

# tests
assert in_limits(5.0, 4.75, 5.25) == True
assert in_limits(6.0, 4.75, 5.25) == False
assert in_limits(4.75, 4.75, 5.25) == True   # exactly on the limit passes!
print("All tests passed ✅")

# One test fails. Is the TEST wrong or the CODE wrong?
# (Spec: a value exactly on the limit is a PASS.) Fix the code.`,{id:'x5-c2',
  check:r=>!r.err&&/all tests passed/i.test(K.text(r))?true:'Read the error: which assert failed? Values on the limit should pass, so use <= instead of <.',
  ok:'Fixed with low <= value <= high. The test caught a real limit bug, the kind that fails good boards on a production line.'})},
 life:[['factory','Test programs are themselves tested before going live on the line.'],['robot','Ask AI: “Write assert tests for this function, including edge cases.”'],['phone','Big apps run thousands of automatic tests on every change.']],
 check:[['assert x == 5 when x is 5 does…',['Nothing, it passes quietly','Prints 5','Crashes'],0,'Silence is success.'],
        ['A test fails. First question?',['Is the test or the code wrong? Check the spec.','Delete the test','Ignore it'],0,'The spec decides.']],
 chips:[['What is pytest?','A popular tool that finds and runs all your tests and gives a neat report. It uses plain assert statements.']]},

{id:'x5-c3', title:'Secrets and settings', goal:'Keep passwords and keys out of your code.',
 learn:[
  {pic:'key', h:'Never hard-code secrets', p:'A password written in code ends up on GitHub, in emails and in AI chats. Then it’s not secret any more.'},
  {pic:'lock', h:'Use environment variables', p:'Store secrets outside the code: <code>os.environ["API_KEY"]</code>, a .env file (never shared) or the platform’s secrets settings.'},
  {pic:'gear', h:'Settings files', p:'Things that change (limits, file paths, COM ports) go in a settings file, not buried in the code.'}],
 run(el){sort(el,{ask:'OK to put directly in the code?',bins:['Fine in code','Keep it secret / outside'],items:[
  ['The number of test retries (3)',0,'A setting, not a secret, though a settings file is even better.','gear'],['A database password',1,'Never in code.','lock'],
  ['An AI service API key',1,'Keys get stolen and run up bills.','key'],['The text of a help message',0,'Nothing secret.','chat'],
  ['Your email account password',1,'Use an app password stored as a secret.','mail'],['Payment (Stripe) secret key',1,'Only on the server, as a secret.','cart']]},'x5-c3')},
 life:[['cloud','Cloud services all have a “secrets” or “environment variables” page.'],['lock','Companies scan GitHub for leaked keys every day.'],['robot','Remove keys before pasting code into AI.']],
 check:[['You accidentally pushed a key to GitHub. What now?',['Make a new key and delete the old one straight away','Just delete the file','Hope nobody saw'],0,'The old key is compromised; history keeps it.'],
        ['Where should an API key live?',['In an environment variable or secrets setting','In the code','In a comment'],0,'Outside the code.']],
 chips:[['What is a .env file?','A small text file with SECRET=value lines that your program reads. Add it to .gitignore so it never gets uploaded.']]},

{id:'x5-c4', title:'Write a spec before AI writes code', goal:'A clear spec gets clean, correct code on the first try.',
 learn:[
  {pic:'clipboard', h:'What is a spec?', p:'A short description of inputs, outputs, rules and edge cases. Like a test plan for code that doesn’t exist yet.'},
  {pic:'list', h:'Include examples', p:'“Input: 5.3 V → output: FAIL HIGH”. Examples remove almost all guesswork.'},
  {pic:'check', h:'Ask for tests too', p:'End with “also write assert tests for the examples”. Now the AI proves its own code.'}],
 run(el){tryPrompt(el,{ask:'Write a spec-style prompt asking AI for a function. Aim for at least 3 ticks.',
  placeholder:'e.g. Write a Python function check_voltage(v)…',
  example:'I\'m a test engineer. Write a Python function check_voltage(v) for a 5 V rail. Rules: 4.75 to 5.25 V is "PASS" (limits included), below is "FAIL LOW", above is "FAIL HIGH". Examples: 5.0 → PASS, 4.75 → PASS, 4.7 → FAIL LOW, 5.3 → FAIL HIGH. Keep it short with simple comments, and add assert tests for each example.',
  demo:'def check_voltage(v):\n    """Check a 5 V rail against 4.75-5.25 V (limits included)."""\n    if v < 4.75:\n        return "FAIL LOW"\n    if v > 5.25:\n        return "FAIL HIGH"\n    return "PASS"\n\n# tests from the spec examples\nassert check_voltage(5.0) == "PASS"\nassert check_voltage(4.75) == "PASS"\nassert check_voltage(4.7) == "FAIL LOW"\nassert check_voltage(5.3) == "FAIL HIGH"\nprint("All tests passed")'},'x5-c4')},
 life:[['factory','Test specs define limits before anyone writes test code.'],['robot','AI coding agents work best from a clear spec.'],['people','Specs let a team agree before building.']],
 check:[['What makes a spec clear?',['Rules plus worked examples','Long paragraphs','Asking for “good code”'],0,'Examples remove guesswork.'],
        ['Why ask for tests in the prompt?',['The AI then checks its own code against your examples','It makes code longer','It’s required'],0,'Proof, not trust.']],
 chips:[['How long should a spec be?','For one function, a short paragraph plus examples. For an app, a page or two.']]},

{id:'x5-c5', title:'Project: AI-built stock checker', proj:true, goal:'Use a spec to get AI to write a tool that flags parts running low.',
 learn:[
  {pic:'box', h:'The problem', p:'A workshop keeps parts in bins. When a bin drops below its minimum, someone must reorder.'},
  {pic:'clipboard', h:'Your spec', p:'Data: part, quantity, minimum. Output: a REORDER line for each low part, then a count. Edge case: quantity exactly at minimum is OK.'},
  {pic:'check', h:'Test it', p:'Expected: resistors and fuses flagged, “Parts to reorder: 2”.'}],
 run(el){aiProject(el,{kind:'py',id:'x5-c5',ask:'Example: “Write Python for a stock checker. Data: a list of (part, quantity, minimum): (resistor 220R, 40, 100), (LED red, 250, 100), (fuse 1A, 3, 10), (Pico, 12, 12). Print REORDER: part (have X, need Y) for each part below minimum. Exactly at minimum is OK. Then print Parts to reorder: N. Beginner comments.”',
  placeholder:'Write your spec for the stock checker…',
  fallback:`# part, quantity, minimum
stock = [
    ("resistor 220R", 40, 100),
    ("LED red", 250, 100),
    ("fuse 1A", 3, 10),
    ("Pico", 12, 12),
]

to_order = 0
for part, qty, minimum in stock:
    if qty < minimum:            # exactly at minimum is OK
        print(f"REORDER: {part} (have {qty}, need {minimum})")
        to_order += 1

print("Parts to reorder:", to_order)`,
  check:r=>/reorder:\s*2\b/i.test(K.text(r))&&!/REORDER:\s*Pico/i.test(K.text(r))?true:'Expected 2 parts to reorder (resistors and fuses). The Pico is exactly at minimum, so it should NOT be flagged.',
  ok:'Spec → AI code → test against expected results. That’s the professional AI coding workflow.'})},
 life:[['factory','Stores systems flag low stock automatically.'],['cart','Online shops show “only 3 left” from this logic.'],['chart','Add a CSV export and it’s a real tool.']],
 check:[['The Pico has 12 and the minimum is 12. Reorder?',['No, exactly at minimum is OK (per the spec)','Yes','Only on Mondays'],0,'The spec decides edge cases.'],
        ['How do you know the AI code is right?',['Compare its output to your expected results','It looks professional','It is long'],0,'Test against expectations.']],
 chips:[['How would I make this real?','Read the stock from a CSV or spreadsheet export, and email the REORDER list. Ask Ask AK to help add each step.']]}
];});
