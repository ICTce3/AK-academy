/* =====================================================================
   LEVEL 3: ADVANCED
   Lesson parts and activities: see the notes at the top of level1.js and level2.js.
   ===================================================================== */
AK.add(3, function (K) {
const {$, esc, done, quiz, order, sort, match, lab, flip, spot, promptLab, py, aiProject} = K;

const BELL_BOARD = [{pin:'14',type:'button',label:'Doorbell button'},{pin:'15',type:'led',color:'#0a84ff',label:'Porch light'},{pin:'16',type:'buzzer',label:'Buzzer'}];
const BELL_SCEN = [{name:'One visitor',buttons:{'14':[[2,2.6]]}},{name:'Impatient visitor (3 presses)',buttons:{'14':[[1,1.4],[2.5,2.9],[4,4.4]]}},{name:'Nobody comes',buttons:{}}];
const dings = r => (K.text(r).match(/ding/gi) || []).length;

return {

/* ===================== ELECTRONICS: Advanced ===================== */
elec: [

{id:'a-e1', title:'Soldering safely', goal:'Join parts permanently with melted metal: the step from breadboard to a real gadget.',
 safety:'A soldering iron is about 350 °C, hot enough to burn instantly. Always put it back in its stand, work in a ventilated room, wear safety glasses, and wash your hands after. <b>Kids: only with an adult next to you.</b>',
 learn:[
  {pic:'solder', h:'Solder is metal glue', p:'Solder is a soft metal wire that melts at around 200 °C. When it cools, it holds parts in place <b>and</b> connects them electrically.'},
  {pic:'fire', h:'Heat the joint, not the solder', p:'Touch the iron to both the metal pad and the part\'s leg for 2 seconds. Then feed solder into the joint. It flows where it is hot.'},
  {pic:'star', h:'A good joint looks like a tiny volcano', p:'Shiny, smooth and cone-shaped. A dull blob or a ball sitting on top means it did not flow properly: reheat it.'}],
 run(el){order(el,['Glasses on, iron hot and resting in its stand','Push the part\'s leg through the hole in the board','Touch the iron to the pad and the leg together for 2 seconds','Feed solder into the joint (not onto the iron)','Take the solder away, then the iron','Let it cool, check for a shiny cone, then trim the extra leg'],'a-e1',{ok:'That is exactly how professionals do it.',bad:'Remember: safety first, and heat the joint before you add solder.'})},
 life:[['phone','Every phone has hundreds of tiny soldered joints.'],['factory','Factories solder whole boards at once in special ovens.'],['gear','Repair cafés fix broken gadgets with a soldering iron.']],
 check:[['Where should you feed the solder?',['Into the heated joint','Onto the tip of the iron','Onto the cold board'],0,'Solder flows towards heat, so heat the joint first.'],
        ['What does a good joint look like?',['Shiny, smooth, cone-shaped','A dull round ball','Black and smoky'],0,'Like a tiny volcano.']],
 chips:[['Lead or lead-free solder?','Lead-free is safer for beginners and kids. It needs a slightly hotter iron but works well.'],['What iron should I buy?','A temperature-controlled iron (around 60 W) with a stand and a damp sponge or brass cleaner.']]},

{id:'a-e2', title:'Reading a circuit board', goal:'Every part on a board has a code. Learn to read it like a map.',
 learn:[
  {pic:'chip', h:'PCB = printed circuit board', p:'Instead of loose wires, a PCB has thin copper tracks printed on it. Parts are soldered on top. It is a breadboard made permanent and tiny.'},
  {pic:'list', h:'Letters tell you the type', p:'Next to each part is a code: <b>R</b> for resistor, <b>C</b> for capacitor, <b>U</b> for chip, <b>D</b> for diode, <b>J</b> for connector. The number just counts them: R1, R2, R3…'},
  {pic:'magnifier', h:'Test points', p:'Small round pads labelled <b>TP</b> are where testers and machines touch the board to check it works.'}],
 run(el){match(el,[['R7','Resistor','R = resistor.'],['C3','Capacitor','C = capacitor.'],['U1','Chip (integrated circuit)','U is used for chips.'],['D2','Diode','D = diode (LEDs are often LED1 or D).'],['J1','Connector','J = jack or connector.'],['TP4','Test point','TP = a pad for test probes.']],'a-e2',{ask:'Tap a board label, then what it is.'})},
 life:[['tv','Open an old remote (with an adult) and read its board labels.'],['factory','Repair technicians find faults using these codes.'],['clipboard','Test engineers write test programs using TP numbers.']],
 check:[['A part labelled U3 is probably…',['A chip','A resistor','A battery'],0,'U is the code for integrated circuits.'],
        ['What are test points (TP) for?',['Places to touch the board with test probes','Decoration','Holding screws'],0,'Testers and fixtures measure there.']],
 chips:[['Why green?','The green is a coating called solder mask. It protects the copper tracks. Boards also come in blue, black, red and more.']]},

{id:'a-e3', title:'Capacitors: tiny buckets', goal:'Capacitors store a little electricity and let it out when needed.',
 learn:[
  {pic:'cap', h:'A bucket for electricity', p:'A capacitor fills up with charge and can let it out again. Its size is measured in farads, usually microfarads (µF).'},
  {pic:'drop', h:'They smooth out bumps', p:'If the power wobbles, a capacitor fills up on the high bits and gives back on the low bits, so the circuit gets steady power.'},
  {pic:'warning', h:'Big ones bite', p:'Large capacitors, like the ones in TVs and camera flashes, can stay charged after unplugging. Never open mains-powered devices.'}],
 run(el){lab(el,{ask:'When the power is cut, how long can a capacitor keep a small LED glowing? Get it to at least 5 seconds.',
  inputs:[{k:'c',label:'Capacitor size',min:100,max:10000,step:100,val:100,unit:'µF'},{k:'i',label:'LED current',min:1,max:20,step:1,val:20,unit:'mA'}],
  calc:v=>{const t=v.c*1e-6*1.5/(v.i/1000);return {big:t.toFixed(2)+' s',sub:'Time ≈ size × usable volts ÷ current',ok:t>=5,
   msg:t>=5?'<span class="ok">Long glow!</span> A big bucket and a small drink last a long time.':'Not long. Try a bigger bucket or a smaller drink.'}},
  pic:v=>{const t=v.c*1e-6*1.5/(v.i/1000),f=Math.min(1,v.c/10000);return `<svg viewBox="0 0 260 170"><path d="M60 30h100l-12 120H72z" fill="none" stroke="var(--ink)" stroke-width="5"/><rect x="${74-12*f}" y="${148-116*f}" width="${72+24*f}" height="${116*f}" fill="var(--teal)" opacity=".7"/><path d="M110 150v10" stroke="var(--teal)" stroke-width="${2+v.i/2}"/><circle cx="210" cy="80" r="${10+Math.min(t,10)*2}" fill="var(--glow)" opacity="${Math.min(.7,t/8)}"/><circle cx="210" cy="80" r="12" fill="#ffe27a" stroke="var(--ink)" stroke-width="3"/></svg>`}},'a-e3')},
 life:[['phone','Camera flashes charge a capacitor, then dump it in a flash.'],['plug','Phone chargers use capacitors to smooth the power.'],['clock','Some clocks keep time for a while after unplugging.']],
 check:[['What does a capacitor do?',['Stores a little charge and releases it','Makes electricity from nothing','Blocks all current'],0,'A small, fast bucket.'],
        ['Why is opening a TV dangerous even when unplugged?',['Big capacitors can still be charged','The screen is hot','It is not dangerous'],0,'They can hold a nasty shock.']],
 chips:[['Do capacitors have + and −?','The big cylinder ones (electrolytic) do: the stripe marks −. Put them in backwards and they can pop. Small ceramic ones can go either way.']]},

{id:'a-e4', title:'Troubleshooting like a pro', goal:'When something does not work, use a calm, step-by-step method instead of guessing.',
 learn:[
  {pic:'magnifier', h:'Look before you touch', p:'Many faults are visible: a wire in the wrong hole, an LED backwards, a burnt smell, a loose battery.'},
  {pic:'meter', h:'Check power first', p:'No power, nothing works. Measure the battery or supply with a multimeter before anything else.'},
  {pic:'list', h:'Change one thing at a time', p:'Swap one part or fix one wire, then test again. Change three things at once and you never learn which one was the problem.'}],
 run(el){order(el,['Look: anything loose, backwards, burnt or in the wrong hole?','Check power: does the battery or supply give the right volts?','Check connections: beep-test the wires and joints','Test parts one at a time (swap the LED, the resistor…)','Change one thing, test again, and write down what you found'],'a-e4',{ok:'This method finds almost every fault, and it is how factory test technicians work.'})},
 life:[['car','Mechanics follow the same steps: look, check power, test parts.'],['factory','Factory repair benches use checklists like this.'],['house','"Is it plugged in?" really is the first question.']],
 check:[['Your circuit does nothing. What do you check first?',['The power','The colour of the wires','The paint'],0,'No power, nothing works.'],
        ['Why change only one thing at a time?',['So you know which change fixed it','It is faster to change everything','Rules say so'],0,'Then you learn the real cause.']],
 chips:[['What if I have tried everything?','Explain to Ask AK exactly what you built, what you expected and what happens instead. Describing it often reveals the problem.']]},

{id:'a-e5', title:'Fuses: the safety guard', goal:'A fuse sacrifices itself to save your gadget, and maybe your home.',
 safety:'Never replace a fuse with a bigger one, a wire or foil. The fuse is there to stop fires.',
 learn:[
  {pic:'fuse', h:'A deliberately weak link', p:'A fuse has a thin wire inside. If too much current flows, the wire melts and breaks the loop before anything worse happens.'},
  {pic:'warning', h:'Short circuits', p:'If + touches − directly with nothing in between, a huge current flows. Wires get very hot. Fuses exist for exactly this.'},
  {pic:'house', h:'Breakers at home', p:'Your home has circuit breakers. They are fuses that can be reset with a switch instead of replaced.'}],
 run(el){sort(el,{ask:'Will the fuse blow?',bins:['Fuse blows','Fuse stays fine'],items:[
  ['A bare + wire touches the − wire (short circuit)',0,'Huge current, so the fuse melts and protects everything.','warning'],
  ['A phone charging normally',1,'Normal current is well below the fuse rating.','phone'],
  ['A motor jams and draws far too much current',0,'Too much current, so the fuse protects the wiring.','fan'],
  ['An LED with the right resistor',1,'Tiny, safe current.','led'],
  ['Water gets inside a device and bridges the wires',0,'Water can create a short circuit.','drop'],
  ['A lamp switched on and off many times',1,'Switching is normal use.','bulb']]},'a-e5')},
 life:[['car','Cars have a fuse box: one fuse for each system.'],['plug','UK plugs have a fuse inside the plug itself.'],['house','Breaker panels at home protect each room.']],
 check:[['A fuse keeps blowing. What should you do?',['Find the fault that causes too much current','Fit a bigger fuse','Wrap it in foil'],0,'The fuse is the messenger, not the problem.'],
        ['What does a fuse protect against?',['Too much current','Too little current','Bad Wi-Fi'],0,'Too much current means heat and fire risk.']]},

{id:'a-e6', title:'Project: smart doorbell', proj:true, goal:'A button, a buzzer and a light that count your visitors.',
 learn:[
  {pic:'bell', h:'The parts', p:'A push button on <b>GP14</b>, a buzzer on <b>GP16</b> and a porch light on <b>GP15</b>.'},
  {pic:'loop', h:'Watch the button fast', p:'The code checks the button 20 times a second, so even a quick press is noticed.'},
  {pic:'branch', h:'Count NEW presses only', p:'If someone holds the button, it is still one visitor. <code>was_pressed</code> remembers the last check, so only a change from "up" to "down" counts.'},
  {pic:'list', h:'Real parts', p:'Pico, a push button, an active buzzer, an LED with a 220 Ω resistor and jumper wires.'}],
 run(el){py(el,`from machine import Pin
import time

button = Pin(14, Pin.IN)      # doorbell button
buzzer = Pin(16, Pin.OUT)
light = Pin(15, Pin.OUT)

visitors = 0
was_pressed = False

for step in range(160):              # watch for 8 seconds (160 x 0.05 s)
    pressed = button.value() == 1
    if pressed and not was_pressed:  # only a NEW press counts
        visitors = visitors + 1
        print("Ding dong! Visitor #" + str(visitors))
        light.on()
        buzzer.on()
        time.sleep(0.3)
        buzzer.off()
        light.off()
    was_pressed = pressed
    time.sleep(0.05)`,{id:'a-e6',board:BELL_BOARD,scenarios:BELL_SCEN,
  check:(r,c,s)=>/visitors today/i.test(K.text(r))&&dings(r)>=1?true:dings(r)?'Challenge: after the loop, print "Visitors today:" and the number.':'Nobody rang. Pick a scenario with a visitor and run again.',
  ok:'Your doorbell rings and keeps count.'})},
 life:[['house','Video doorbells send the count and a photo to your phone.'],['factory','Factories count products on a belt the same way.'],['people','Shop door counters know how many customers came in.']],
 check:[['Why is was_pressed needed?',['So holding the button counts once','To make the buzzer louder','It is not needed'],0,'Only a change from up to down counts.'],
        ['Why check every 0.05 seconds?',['To catch even quick presses','To save batteries','Python requires it'],0,'Checking often means nothing is missed.']],
 chips:[['What is debouncing?','Real buttons wobble for a few milliseconds when pressed, which can look like several presses. Waiting a moment after a press, like the 0.3 s beep here, hides the wobble.']]}
],

/* ===================== AI CODING: Advanced ===================== */
code: [

{id:'a-c1', title:'Read the error message', goal:'Error messages are not scary. They tell you where and what went wrong.',
 learn:[
  {pic:'bug', h:'Line number first', p:'Python tells you which line it got stuck on. Start there, and also look at the line just above it.'},
  {pic:'list', h:'The error name is a clue', p:'<b>SyntaxError</b>: something missing, like : or ). <b>NameError</b>: a misspelled name. <b>TypeError</b>: mixing text and numbers.'},
  {pic:'loop', h:'Fix, run, repeat', p:'Fix one error, run again. Often the next error appears. That is progress, not failure.'}],
 run(el){py(el,`battery = 75

if battery < 20
    print("Charge me!")
else:
    print("Battery is " + battery + "%")`,{id:'a-c1',
  check:r=>/Battery is 75%/.test(K.text(r))?true:'This program has two mistakes. Run it, read the error, fix it, and run again until it prints "Battery is 75%".',
  ok:'Two bugs fixed by reading the clues.'})},
 life:[['car','A car dashboard warning light is an error message for the engine.'],['phone','"No internet connection" is an error message.'],['clipboard','Testers write down exact error messages in their reports.']],
 check:[['"SyntaxError on line 3" means…',['Python could not read line 3, maybe a missing : or )','Your computer is broken','The program is too long'],0,'Look carefully at line 3.'],
        ['"Battery is " + 75 gives a TypeError. Why?',['You cannot add text and a number','75 is too big','print is wrong'],0,'Use str(75) to turn it into text.']],
 chips:[['What should I paste to the AI when I get an error?','Your code, the full error message, and what you expected to happen. All three.']]},

{id:'a-c2', title:'AI makes mistakes too', goal:'AI code often looks right but has a small bug. Learn to spot it.',
 learn:[
  {pic:'robot', h:'Confident is not correct', p:'AI writes fluent, confident-looking code even when it is wrong. You check it like you would check a new colleague\'s work.'},
  {pic:'magnifier', h:'Read it like a story', p:'Go line by line and say out loud what each line does. Bugs hide where the story stops making sense.'},
  {pic:'check', h:'Then run it', p:'The quickest check is to run it and compare what happens with what you asked for.'}],
 run(el){spot(el,{ask:'You asked the AI to blink an LED 3 times. Its code runs without errors, but the LED just stays on. Tap the buggy line.',
  code:`from machine import Pin
import time
led = Pin(15, Pin.OUT)
for i in range(3):
    led.on()
    time.sleep(0.5)
    led.on()
    time.sleep(0.5)`,line:7,why:'It says <code>led.on()</code> twice. The second one should be <code>led.off()</code>. No error message, just the wrong behaviour.',hint:'Read the loop as a story: on, wait, …?'},'a-c2')},
 life:[['mail','AI-written emails can have wrong dates or names: always reread.'],['book','AI summaries can miss key details.'],['shield','Professionals review every AI change before using it.']],
 check:[['The AI code runs with no error message. Is it correct?',['Not necessarily: test what it actually does','Yes, always','Only on Mondays'],0,'No error does not mean right.'],
        ['Best way to check AI code?',['Read it line by line, then run and compare','Trust it','Make it longer'],0,'Read, then test.']]},

{id:'a-c3', title:'Test your code like a tester', goal:'Write small tests so the computer checks your code for you.',
 learn:[
  {pic:'clipboard', h:'Expected vs actual', p:'A test is simple: "I expect grade(80) to be Pass." Run it. If the actual answer matches, PASS. If not, FAIL.'},
  {pic:'warning', h:'Edges hide bugs', p:'Most bugs live at the edges: exactly 50, zero, the biggest number, an empty list. Always test those.'},
  {pic:'loop', h:'Tests run in seconds', p:'Once written, tests can run again after every change. They catch new bugs straight away.'}],
 run(el){py(el,`def grade(score):
    if score > 50:
        return "Pass"
    else:
        return "Fail"

# tests: (score, what we expect)
tests = [(80, "Pass"), (20, "Fail"), (50, "Pass"), (0, "Fail"), (100, "Pass")]

for score, expected in tests:
    result = grade(score)
    if result == expected:
        print("PASS  grade(" + str(score) + ") =", result)
    else:
        print("FAIL  grade(" + str(score) + ") =", result, "but expected", expected)`,{id:'a-c3',
  check:r=>{const t=K.text(r);return /PASS/.test(t)&&!/FAIL/.test(t)?true:'One test fails. Which score? Fix grade() so that exactly 50 counts as a pass.'},
  ok:'All tests pass. That 50 was an "edge case": the classic hiding place for bugs.'})},
 life:[['factory','Factories test every board against expected values.'],['car','Cars are crash-tested at the limits, not just normal driving.'],['phone','App makers run thousands of automatic tests before each update.']],
 check:[['What is an edge case?',['A value right at a limit, like exactly 50','A very long program','A broken keyboard'],0,'Edges are where bugs love to hide.'],
        ['A test prints FAIL. What does that tell you?',['Actual result is different from expected','The test is always wrong','Python crashed'],0,'Then you find out which one is wrong.']],
 chips:[['Should I ask AI to write tests?','Yes. Ask: "Write tests for this function, including edge cases." Then read the tests to check they make sense.']]},

{id:'a-c4', title:'Improve the answer step by step', goal:'Great results with AI come from a conversation, not one perfect prompt.',
 learn:[
  {pic:'chat', h:'Start small', p:'Ask for a simple first version. It is easier to check and easier to fix.'},
  {pic:'bug', h:'Report exactly what happened', p:'Instead of "it doesn\'t work", say: "When I press the button once, it counts 6 visitors. I expected 1." Paste any error.'},
  {pic:'save', h:'Keep what works', p:'Save each working version before asking for the next change. Then you can always go back.'}],
 run(el){order(el,['Ask for a small, simple first version','Run it and note exactly what is wrong','Tell the AI what happened and what you expected (paste the error)','Ask for one change at a time','Test again, and save the working version'],'a-c4',{ok:'This loop (ask, test, report, improve) is how professionals work with AI.'})},
 life:[['people','Working with a new colleague is the same: small tasks, clear feedback.'],['book','Writers draft, review and redraft.'],['star','Every improvement round makes the result better.']],
 check:[['Which feedback helps the AI most?',['"Pressing once counts 6 visitors; I expected 1"','"It\'s broken"','"Try again"'],0,'Exact symptoms lead to exact fixes.'],
        ['Why save each working version?',['So you can go back if a change breaks it','To use more disk space','No reason'],0,'Save points make you brave.']]},

{id:'a-c5', title:'Quick check', goal:'Five quick questions. Retry as often as you like.',
 run(el){quiz(el,[
  ['NameError usually means…',['A name is misspelled or not created yet','The file is too big','Your Wi-Fi is off'],0,'Check spelling and capitals.'],
  ['The AI\'s code runs with no error. Next step?',['Check it does what you asked','Ship it','Delete it'],0,'Correct behaviour matters, not just no errors.'],
  ['Which is the best test value for "pass if 50 or more"?',['Exactly 50','73','12'],0,'Test the edge.'],
  ['A fuse blows. What do you do?',['Find what is drawing too much current','Use foil','Fit a bigger fuse'],0,'Fix the cause.'],
  ['On a board, C5 is…',['A capacitor','A chip','A connector'],0,'C = capacitor.']],'a-c5')}},

{id:'a-c6', title:'Project: fix the broken doorbell', proj:true, goal:'This doorbell code has a bug. Find it and fix it, with AI help if you like.',
 learn:[
  {pic:'bug', h:'The complaint', p:'"When someone presses the button once, it says several visitors came!" Run the code with "One visitor" and see it for yourself.'},
  {pic:'chat', h:'Ask for help the right way', p:'Tell Ask AK or your AI: the code, what happens ("one press counts 6 times") and what you expected ("1"). Ask for the smallest fix.'},
  {pic:'check', h:'Prove it is fixed', p:'Test with all three scenarios. The count must match the number of presses every time.'}],
 run(el){py(el,`from machine import Pin
import time

button = Pin(14, Pin.IN)
buzzer = Pin(16, Pin.OUT)
light = Pin(15, Pin.OUT)

visitors = 0
for step in range(160):
    if button.value() == 1:
        visitors = visitors + 1
        print("Ding dong! Visitor #" + str(visitors))
        buzzer.on()
        time.sleep(0.05)
        buzzer.off()
    time.sleep(0.05)

print("Visitors today:", visitors)`,{id:'a-c6',board:BELL_BOARD,scenarios:BELL_SCEN,
  check:(r,c,s)=>{const want=((s&&s.buttons)||{})['14']?s.buttons['14'].length:0,got=dings(r);if(!want)return 'Choose a scenario where someone rings, then run.';return got===want?true:`It counted ${got} visitor${got===1?'':'s'} but there ${want===1?'was 1 press':'were '+want+' presses'}. Hint: remember whether the button was already pressed last time.`},
  ok:'The count matches the presses. Try the other scenarios to prove it.'})},
 life:[['factory','Product counters on conveyor belts have exactly this bug if done wrong.'],['game','Games must count one jump per button press, not one per frame.'],['clipboard','Bug reports always state what happened and what was expected.']],
 check:[['What was the bug?',['It counted every check while the button was held down','The buzzer was too loud','The pin numbers were wrong'],0,'It needs to count only new presses.'],
        ['How do you prove a fix works?',['Test it in every scenario','Run it once','Ask a friend if it looks nice'],0,'All scenarios must pass.']]}
]
};
});
