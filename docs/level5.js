/* =====================================================================
   LEVEL 5: PROFESSIONAL
   Lesson parts and activities: see the notes at the top of level1.js and level2.js.
   ===================================================================== */
AK.add(5, function (K) {
const {$, esc, done, quiz, order, sort, match, lab, flip, spot, promptLab, py, aiProject} = K;

const MEAS_CSV = `board,test,value,low,high
B201,supply,3.30,3.2,3.4
B201,current,11.0,8,15
B202,supply,3.02,3.2,3.4
B202,current,10.5,8,15
B203,supply,3.29,3.2,3.4
B203,current,15.8,8,15
B204,supply,3.31,3.2,3.4
B204,current,12.1,8,15
B205,supply,3.28,3.2,3.4
B205,current,9.9,8,15`;

return {

/* ===================== ELECTRONICS: Professional ===================== */
elec: [

{id:'p-e1', title:'Design for test', goal:'Boards that are easy to test are cheaper to build. Plan the testing while you design.',
 learn:[
  {pic:'magnifier', h:'You can only test what you can reach', p:'A tester needs to touch the important signals. If a signal is hidden under a chip with no pad, nobody can measure it.'},
  {pic:'chip', h:'Test points everywhere that matters', p:'Designers add small round pads (TP1, TP2…) on power rails and key signals, spaced far enough apart for fixture pins.'},
  {pic:'factory', h:'Talk to test early', p:'When designers and test engineers plan together, faults are found in seconds instead of hours of detective work.'}],
 run(el){sort(el,{ask:'Does this make the board easy or hard to test?',bins:['Good for testing','Makes testing hard'],items:[
  ['A test point on every power rail and key signal',0,'Fixture pins can reach and measure them.','check'],
  ['Small parts hidden under a metal shield with no test pads',1,'Nothing can reach them once the shield is on.','lock'],
  ['Clear labels (R1, C3, TP4) printed on the board',0,'Technicians find parts fast when repairing.','list'],
  ['Test points squeezed closer than 1 mm',1,'Fixture pins need space, and they would touch each other.','warning'],
  ['A connector for programming and checking the chip',0,'Load the software and run checks through one plug.','plug'],
  ['Parts on both sides with no test pads anywhere',1,'Both sides crowded and nothing to probe.','chip']]},'p-e1')},
 life:[['phone','Phone boards have hundreds of tiny test pads.'],['car','Car modules are designed to be tested at every stage.'],['factory','Good DFT saves factories huge amounts of time.']],
 check:[['Why add test points?',['So testers can measure important signals','To decorate the board','To make it lighter'],0,'You can only test what you can reach.'],
        ['When should testing be planned?',['While the board is being designed','After customers complain','Never'],0,'Early is cheapest.']],
 chips:[['What is ICT?','In-Circuit Test: a bed-of-nails fixture touches test points and checks each part on the board: resistors, capacitors, shorts and more, in seconds.']]},

{id:'p-e2', title:'Tolerances and limits', goal:'No two parts are exactly the same. Tolerances say how much difference is OK.',
 learn:[
  {pic:'resistor', h:'Nothing is perfect', p:'A "1,000 Ω" resistor might really be 987 Ω or 1,012 Ω. The <b>tolerance</b> (like ±5%) says how far off it is allowed to be.'},
  {pic:'list', h:'Tolerance becomes test limits', p:'1,000 Ω ±5% means anything from 950 to 1,050 Ω passes. Tighter tolerance (±1%) means narrower limits: 990 to 1,010 Ω.'},
  {pic:'chart', h:'Tighter costs more', p:'Precise parts cost more. Engineers pick the loosest tolerance that still makes the product work well.'}],
 run(el){const T=[1,5,10];let sawP=false,sawF=false;lab(el,{ask:'A 1,000 Ω resistor. Change the tolerance and the measured value. Find one reading that passes and one that fails.',
  inputs:[{k:'t',label:'Tolerance',min:0,max:2,step:1,val:1,unit:'%',fmt:i=>'±'+T[i]},{k:'m',label:'Measured',min:850,max:1150,step:5,val:1000,unit:'Ω'}],
  calc:v=>{const t=T[v.t],lo=1000*(1-t/100),hi=1000*(1+t/100),ok=v.m>=lo&&v.m<=hi;if(ok)sawP=true;else sawF=true;
   return {big:ok?'<span class="ok">PASS</span>':'<span class="no">FAIL</span>',sub:`Limits for ±${t}%: ${lo} to ${hi} Ω. Measured ${v.m} Ω.`,ok:sawP&&sawF,msg:sawP&&sawF?'<span class="ok">You have seen both!</span> The same reading can pass at ±5% and fail at ±1%.':'Try to find both a PASS and a FAIL.'}},
  pic:v=>{const t=T[v.t],lo=1000*(1-t/100),hi=1000*(1+t/100),x=n=>20+(n-850)/300*260;return `<svg viewBox="0 0 300 120"><rect x="${x(lo)}" y="40" width="${x(hi)-x(lo)}" height="30" fill="var(--ok)" opacity=".3"/><path d="M20 55h260" stroke="var(--ink)" stroke-width="3"/><path d="M${x(v.m)} 25v60" stroke="var(--cu)" stroke-width="5"/><text x="${x(lo)}" y="105" text-anchor="middle" font-size="12" font-weight="800" fill="var(--mute)">${lo}</text><text x="${x(hi)}" y="105" text-anchor="middle" font-size="12" font-weight="800" fill="var(--mute)">${hi}</text></svg>`}},'p-e2')},
 life:[['car','Car engine parts are made to tight tolerances.'],['factory','Every test limit in a factory comes from tolerances.'],['gear','Even screws have tolerances on their size.']],
 check:[['1,000 Ω ±10%. Which reading fails?',['1,120 Ω','950 Ω','1,080 Ω'],0,'Limits are 900–1,100 Ω.'],
        ['Why not make every part ±0.1%?',['It would cost far more than needed','It is impossible','Tolerance does not matter'],0,'Pick what the design really needs.']]},

{id:'p-e3', title:'Test script: measure, compare, report', goal:'Automate a test: compare each measurement with its limits and print a clear report.',
 learn:[
  {pic:'clipboard', h:'Limits live in one place', p:'Keep every test\'s low and high limit in one dictionary. Change a limit there and the whole script follows.'},
  {pic:'loop', h:'Loop over every test', p:'For each test: get the measurement, check <code>low &lt;= value &lt;= high</code>, print PASS or FAIL.'},
  {pic:'check', h:'One clear verdict', p:'Operators on a busy line need one big answer at the end: <b>OVERALL PASS</b> or <b>OVERALL FAIL</b>.'}],
 run(el){py(el,`limits = {
    "3V3 supply":     (3.2, 3.4),
    "5V supply":      (4.75, 5.25),
    "LED current mA": (8, 15),
    "R1 ohms":        (950, 1050),
}

measured = {
    "3V3 supply": 3.31,
    "5V supply": 5.02,
    "LED current mA": 16.2,
    "R1 ohms": 1012,
}

failures = 0
for test, (low, high) in limits.items():
    value = measured[test]
    if low <= value <= high:
        result = "PASS"
    else:
        result = "FAIL"
        failures = failures + 1
    print(f"{test:16} {value:>8}   limits {low}-{high}   {result}")`,{id:'p-e3',
  check:r=>/OVERALL:\s*FAIL/.test(K.text(r))?true:/OVERALL:\s*PASS/.test(K.text(r))?'Look again: one test is outside its limits, so the overall result must be FAIL.':'Challenge: after the loop, print "OVERALL: PASS" if failures is 0, otherwise "OVERALL: FAIL".',
  ok:'One look tells the operator the board failed, and the line above tells them why.'})},
 life:[['factory','Every production test station prints a report like this.'],['car','Car diagnostic tools compare readings with limits.'],['clipboard','Quality teams store these reports for years.']],
 check:[['Why keep the limits in one dictionary?',['Change them in one place and everything follows','Python requires it','It is faster to type'],0,'Easier to maintain and review.'],
        ['What does low <= value <= high check?',['The value is inside the limits, including the edges','The value is bigger than both','Nothing'],0,'A neat Python shortcut.']]},

{id:'p-e4', title:'Yield: how many pass first time', goal:'First Pass Yield is the number every factory watches.',
 learn:[
  {pic:'chart', h:'First Pass Yield (FPY)', p:'<b>FPY = boards that pass first time ÷ boards tested × 100%.</b> 190 out of 200 passing first time is 95%.'},
  {pic:'clock', h:'Every fail costs', p:'A failed board needs a technician to find the fault, fix it and retest it. That is time and money.'},
  {pic:'list', h:'Fix the biggest cause first', p:'Usually a few causes make most of the failures (the 80/20 rule). Count failures by cause and fix the top one first.'}],
 run(el){lab(el,{ask:'Your line built some boards. Can you reach a First Pass Yield of 95% or better?',
  inputs:[{k:'b',label:'Boards tested',min:100,max:1000,step:50,val:200,unit:''},{k:'f',label:'Failed first time',min:0,max:100,step:1,val:40,unit:''}],
  calc:v=>{const f=Math.min(v.f,v.b),y=(v.b-f)/v.b*100;return {big:y.toFixed(1)+'%',sub:`(${v.b} − ${f}) ÷ ${v.b} × 100`,ok:y>=95,msg:y>=95?'<span class="ok">World-class line!</span> Most good factories aim for 95% or higher.':y>=90?'Good, but each fail still needs rework.':'Low yield: time to find the biggest cause of failures.'}},
  pic:v=>{const f=Math.min(v.f,v.b),y=(v.b-f)/v.b;return `<svg viewBox="0 0 300 140"><rect x="20" y="40" width="260" height="40" rx="8" fill="var(--line)"/><rect x="20" y="40" width="${260*y}" height="40" rx="8" fill="${y>=.95?'var(--ok)':'var(--glow)'}"/><path d="M${20+260*.95} 30v60" stroke="var(--ink)" stroke-width="3" stroke-dasharray="4 4"/><text x="${20+260*.95}" y="110" text-anchor="middle" font-size="13" font-weight="800" fill="var(--mute)">95% target</text></svg>`}},'p-e4')},
 life:[['factory','Factory screens show live yield for each line.'],['car','Car plants track yield at every station.'],['chart','Managers look at yield trends every week.']],
 check:[['500 boards tested, 25 failed first time. FPY?',['95%','25%','5%'],0,'(500 − 25) ÷ 500 = 95%.'],
        ['Most failures come from two causes. What first?',['Fix the biggest cause','Fix the rarest one','Test less'],0,'Biggest win first.']]},

{id:'p-e5', title:'ESD: invisible zaps', goal:'Static electricity can kill chips without you even feeling it.',
 learn:[
  {pic:'fire', h:'Static is everywhere', p:'Walking on carpet can charge you to thousands of volts. You feel a zap at about 3,000 V, but chips can be damaged by just a few hundred.'},
  {pic:'shield', h:'Ground yourself', p:'A wrist strap connected to ground slowly drains your charge, so nothing jumps into the board.'},
  {pic:'box', h:'Pink and silver bags', p:'Anti-static bags stop charge building up around boards and parts while they are stored or moved.'}],
 run(el){sort(el,{ask:'Good ESD habit or bad?',bins:['Do this','Never do this'],items:[
  ['Wear a wrist strap connected to ground',0,'It drains static safely.','shield'],
  ['Carry boards by their edges',0,'Keep fingers off the parts and pins.','chip'],
  ['Rub a board on your jumper to clean it',1,'That creates lots of static!','warning'],
  ['Store boards in anti-static bags',0,'They protect parts during storage.','box'],
  ['Touch chip pins with your fingers',1,'A direct path for static into the chip.','warning'],
  ['Work on carpet in socks',1,'The perfect static generator.','warning']]},'p-e5')},
 life:[['factory','Factories have ESD floors, mats and straps.'],['phone','Repair shops use ESD mats when opening phones.'],['book','Electronics parts arrive in anti-static bags.']],
 check:[['Can ESD damage a chip without you feeling a zap?',['Yes','No','Only in summer'],0,'Chips are far more sensitive than people.'],
        ['What does a wrist strap do?',['Drains your static charge to ground','Measures your pulse','Keeps you warm'],0,'Slow and safe.']]},

{id:'p-e6', title:'Project: mini production tester', proj:true, goal:'Test 10 boards, report each one, then work out yield and the top failure.',
 learn:[
  {pic:'factory', h:'The job', p:'Ten boards came off the line. Each has three measurements: supply voltage, LED current and resistor R1.'},
  {pic:'clipboard', h:'The report', p:'For each board, print PASS, or FAIL with the reasons. Then the summary every manager asks for: yield and the most common failure.'},
  {pic:'chart', h:'Why it matters', p:'If "supply" is the top failure, the team checks the power circuit first. Data tells you where to look.'}],
 run(el){py(el,`LIMITS = {"supply": (3.2, 3.4), "current": (8, 15), "r1": (950, 1050)}

boards = [
    ("B101", 3.30, 11.2, 1003),
    ("B102", 3.28, 12.0, 998),
    ("B103", 3.05, 11.8, 1001),
    ("B104", 3.31, 16.4, 1004),
    ("B105", 3.29, 10.9, 1012),
    ("B106", 3.33, 11.5, 1090),
    ("B107", 3.30, 12.2, 995),
    ("B108", 3.27, 11.1, 1008),
    ("B109", 3.08, 11.9, 1000),
    ("B110", 3.32, 12.4, 1006),
]

def in_limits(name, value):
    low, high = LIMITS[name]
    return low <= value <= high

passed = 0
fail_count = {}                     # test name -> how many boards failed it

for serial, supply, current, r1 in boards:
    problems = []
    if not in_limits("supply", supply):
        problems.append("supply")
    if not in_limits("current", current):
        problems.append("current")
    if not in_limits("r1", r1):
        problems.append("r1")

    if problems:
        print(serial, "FAIL:", ", ".join(problems))
        for p in problems:
            fail_count[p] = fail_count.get(p, 0) + 1
    else:
        print(serial, "PASS")
        passed = passed + 1

# TODO 1: print the yield, e.g. "Yield: 70 %"
# TODO 2: print the most common failure, e.g. "Most common failure: supply"`,{id:'p-e6',
  check:r=>{const t=K.text(r);return /yield\D*60\s*%/i.test(t)&&/most common failure\W*supply/i.test(t)?true:/yield/i.test(t)?'Check the numbers: 6 of 10 boards pass, and "supply" fails most often.':'Finish the two TODOs at the bottom. Tip: <code>max(fail_count, key=fail_count.get)</code> finds the most common failure.'},
  ok:'Yield 60%, and the power supply is the first thing to investigate. That is a real test engineer\'s report.'})},
 life:[['factory','Real lines test thousands of boards a shift with scripts like this.'],['clipboard','Daily yield reports go to engineering and management.'],['chart','Top-failure charts guide where engineers spend their time.']],
 check:[['6 of 10 boards pass. What is the yield?',['60%','6%','40%'],0,'6 ÷ 10 × 100.'],
        ['Why find the most common failure?',['To fix the cause that helps most','To blame someone','It is not useful'],0,'Biggest problem first.']]}
],

/* ===================== AI CODING: Professional ===================== */
code: [

{id:'p-c1', title:'Reading code you didn\'t write', goal:'Most professional work is reading existing code. Learn to translate it into plain words.',
 learn:[
  {pic:'book', h:'Read before you change', p:'Before changing someone\'s code (or the AI\'s), understand what each part does. Changing code you don\'t understand breaks things.'},
  {pic:'chat', h:'Say it in plain words', p:'For each line, say what it does in normal language: "for every board…", "if the value is outside the limits…".'},
  {pic:'robot', h:'AI can help you read', p:'Paste a confusing part and ask: "Explain this line by line for a beginner." Then check the explanation against the code.'}],
 run(el){match(el,[
  ['for board in boards:','Do the next lines once for every board',''],
  ['if value < low or value > high:','Is the value outside the limits?',''],
  ['results.append(line)','Add something to the end of a list',''],
  ['def check(value, low, high):','Create a reusable recipe called check',''],
  ['return "PASS"','Send the answer back to whoever asked',''],
  ['with open("log.txt", "a") as f:','Open the log file to add new lines','']].map(p=>[`<code>${esc(p[0])}</code>`,p[1],p[2]]),'p-c1',{ask:'Tap a line of code, then what it means in plain words.'})},
 life:[['people','New team members spend their first weeks reading code.'],['clipboard','Test engineers read scripts written years ago.'],['book','Open-source projects are read by thousands of people.']],
 check:[['What is the safest first step with unfamiliar code?',['Read and understand it before changing it','Delete what looks odd','Rewrite everything'],0,'Understand first.'],
        ['The AI explains a line. What do you do?',['Check the explanation against the code','Trust it blindly','Ignore it'],0,'AI explanations can be wrong too.']]},

{id:'p-c2', title:'Review AI code like a pro', goal:'Use a checklist every time AI gives you code, before you rely on it.',
 learn:[
  {pic:'clipboard', h:'A checklist beats a feeling', p:'Pilots use checklists even after thousands of flights. A short code-review checklist catches the mistakes your eyes skip.'},
  {pic:'warning', h:'AI-specific traps', p:'AI may use functions that don\'t exist, skip edge cases, or quietly change something you didn\'t ask for.'},
  {pic:'shield', h:'You own the result', p:'If AI code goes into a product or a factory, it is your responsibility. Review it like it is yours, because it is.'}],
 run(el){flip(el,[
  ['Does it run?','Run it. No errors, no warnings. If it does not run, nothing else matters yet.','check'],
  ['Does it do the job?','Compare the output with what you asked for, on real or realistic data.','clipboard'],
  ['Edge cases?','Try the limits: zero, empty, maximum, exactly on the limit. Bugs hide there.','warning'],
  ['Readable?','Clear names and short comments. Could a colleague follow it?','book'],
  ['Any secrets inside?','No passwords, keys or private data written into the code.','lock'],
  ['Would I understand it in 6 months?','If not, ask the AI to simplify it or explain it in comments.','clock']],'p-c2')},
 life:[['people','Companies require a second person to review code changes.'],['factory','Test scripts are reviewed before going on a production line.'],['shield','Reviews catch security problems early.']],
 check:[['AI code passes your test once. Done?',['Also check edge cases and readability','Yes, ship it','Delete the tests'],0,'One test is not a review.'],
        ['Who is responsible for AI code you use?',['You','The AI','Nobody'],0,'You own what you ship.']]},

{id:'p-c3', title:'Safe and private AI use', goal:'Know what is OK to paste into an AI chat, and what never is.',
 learn:[
  {pic:'lock', h:'Chats are not a vault', p:'Depending on the service and settings, what you type may be stored or reviewed. Treat it like an email to an outside company.'},
  {pic:'factory', h:'Follow your workplace rules', p:'Many companies have approved AI tools and clear rules. When unsure, ask before pasting work material.'},
  {pic:'shield', h:'Make examples instead', p:'Replace real names, serial numbers and data with made-up examples. The AI can help just as well.'}],
 run(el){sort(el,{ask:'Is it OK to paste this into a general AI chat?',bins:['OK to paste','Never paste'],items:[
  ['A small example of your own code',0,'Fine, and remove anything private first.','file'],
  ['Passwords or API keys',1,'Never. Anyone who sees them can use them.','key'],
  ['Customer names and addresses',1,'Private data belongs to the customer.','people'],
  ['A made-up sample of test data',0,'Perfect for getting help safely.','clipboard'],
  ['Secret product designs (unless your company allows it)',1,'Check company rules first.','lock'],
  ['An error message from your program',0,'Usually fine, just check it has no private paths or names.','bug']]},'p-c3')},
 life:[['lock','Banks and hospitals have strict AI rules.'],['factory','Factories often use approved, private AI tools.'],['people','Personal data laws apply to AI chats too.']],
 check:[['You need help with code that contains a password. What do you do?',['Replace the password with a fake one before pasting','Paste it, AI is safe','Post it publicly'],0,'Never share real secrets.'],
        ['Unsure whether you can paste work material?',['Ask your company\'s rules or your manager first','Paste and hope','Paste half of it'],0,'When in doubt, ask.']]},

{id:'p-c4', title:'Save points: version control', goal:'Professionals never lose work. Git and GitHub save every version, like save points in a game.',
 learn:[
  {pic:'save', h:'A commit is a save point', p:'Each commit stores a snapshot of your files with a short message like "Fix doorbell counting". You can always go back.'},
  {pic:'cloud', h:'GitHub keeps a copy online', p:'Pushing to GitHub stores your history online. That is exactly how your academy website is stored.'},
  {pic:'people', h:'Teams work together safely', p:'Everyone can see who changed what and why. Mistakes are easy to find and undo.'}],
 run(el){order(el,['Make one small change','Test that it works','Commit it with a clear message ("Add fan rule")','Push it to GitHub','If a later change breaks things, go back to the last good commit'],'p-c4',{ok:'Small, tested, saved steps: the professional habit.'})},
 life:[['cloud','Your Learn with AK site lives on GitHub with full history.'],['game','Game save points let you retry from a safe spot.'],['book','Writers keep drafts so nothing is lost.']],
 check:[['What makes a good commit message?',['A short description of what changed','"stuff"','Your name only'],0,'Future you will thank you.'],
        ['A new change breaks the program. Easiest fix?',['Go back to the last good commit','Start again from nothing','Panic'],0,'That is what save points are for.']],
 chips:[['Can I see my site\'s history?','Yes. On GitHub, open any file and click History to see every version and restore an old one.']]},

{id:'p-c5', title:'Quick check', goal:'Five quick questions. Retry as often as you like.',
 run(el){quiz(el,[
  ['1,000 Ω ±5%. Limits?',['950–1,050 Ω','995–1,005 Ω','900–1,100 Ω'],0,'5% of 1,000 is 50.'],
  ['200 tested, 10 failed first time. FPY?',['95%','10%','90%'],0,'190 ÷ 200.'],
  ['Which is never OK to paste into AI?',['Real passwords','A made-up example','An error message'],0,'Secrets stay secret.'],
  ['Best habit before relying on AI code?',['Review it with a checklist and test edge cases','Trust it','Make it longer'],0,'Review, test, then use.'],
  ['What is a commit?',['A saved snapshot of your files with a message','A type of error','A chip'],0,'A save point.']],'p-c5')}},

{id:'p-c6', title:'Project: AI-built test script', proj:true, goal:'Use AI to write a real test report script from a measurements file, then review it like a pro.',
 learn:[
  {pic:'file', h:'The data', p:'<code>measurements.csv</code> has columns <b>board, test, value, low, high</b>. Two tests per board, five boards.'},
  {pic:'chat', h:'Your prompt', p:'Describe the file and columns. Ask for: PASS/FAIL per test, an overall result per board, and the First Pass Yield. Plain Python, comments, no extra libraries.'},
  {pic:'clipboard', h:'Review it', p:'Use your checklist: does it run, are the results right (check two by hand), are names clear, any edge cases (a value exactly on a limit)?'}],
 run(el){aiProject(el,{kind:'py',ask:'Example: "Write plain Python 3, no extra libraries. Read measurements.csv (header row; columns board,test,value,low,high). For each row print the board, test, value and PASS/FAIL (inside the limits including the edges). Then print each board\'s overall PASS/FAIL and the First Pass Yield as a percentage. Add short comments."',
  files:{'measurements.csv':MEAS_CSV},id:'p-c6',
  fallback:`# read the measurements, skipping the header row
with open("measurements.csv") as f:
    rows = f.read().strip().split("\\n")[1:]

board_ok = {}                       # board -> True while every test passes

for row in rows:
    board, test, value, low, high = row.split(",")
    value, low, high = float(value), float(low), float(high)
    ok = low <= value <= high       # inside the limits, edges included
    print(f"{board} {test:8} {value:>6}  {'PASS' if ok else 'FAIL'}")
    board_ok[board] = board_ok.get(board, True) and ok

print()
for board, ok in board_ok.items():
    print(board, "OVERALL", "PASS" if ok else "FAIL")

passed = sum(1 for ok in board_ok.values() if ok)
print("First Pass Yield:", round(passed / len(board_ok) * 100), "%")`,
  check:r=>/yield/i.test(K.text(r))&&/60\s*%/.test(K.text(r))?true:/yield/i.test(K.text(r))?'The yield looks off. 3 of the 5 boards pass every test, so it should be 60%.':'The report should end with the First Pass Yield.',
  ok:'Correct: 3 of 5 boards pass, so 60%. Now review it with the checklist from earlier.'})},
 life:[['factory','Test engineers use AI to draft scripts, then review and validate them.'],['clipboard','Reports like this feed quality dashboards.'],['star','This is a real, job-ready skill.']],
 check:[['The AI script says yield is 80%, but you count 3 of 5. What now?',['Trust your count, find the bug, and tell the AI','Trust the AI','Average the two'],0,'Always verify with a hand calculation.'],
        ['A value is exactly on the high limit. Should it pass?',['Check the rule: most systems include the edges','Always fail','Ignore it'],0,'Edge cases must match your spec.']]}
]
};
});
