/* =====================================================================
   LEVEL 1: BASIC
   Lesson parts: id, title, goal, safety, learn, run, life, check, chips
   (see level0.js for what each part means).
   Ready-made activities you can use in run(el){ ... }:
     order(el, ['first','second',...], 'id')                 put steps in order
     sort(el, {bins:['A','B'], items:[['thing',0,'why'],...]}, 'id')
     match(el, [['left','right','note'],...], 'id')           tap pairs
     flip(el, [['front','back','icon'],...], 'id')            flip cards
     quiz(el, [['Q?',['A','B'],0,'why'],...], 'id')
     py(el, 'python code', {id:'id', board:[...], check:fn})  real Python
   ===================================================================== */
AK.add(1, function (K) {
const {$, esc, done, quiz, order, sort, match, lab, flip, spot, promptLab, py, aiProject} = K;

/* ---------- pictures used only in this level ---------- */
const BREADBOARD = `<svg viewBox="0 0 220 130" aria-hidden="true"><rect x="2" y="2" width="216" height="126" rx="8" fill="#f4f1ea" stroke="#18181b" stroke-width="3"/>
<rect x="12" y="10" width="196" height="5" rx="2" fill="#d33"/><rect x="12" y="115" width="196" height="5" rx="2" fill="#36c"/>
${Array.from({length:10},(_,i)=>`<rect x="${20+i*19}" y="24" width="8" height="38" rx="3" fill="#e4572e" opacity=".55"/><rect x="${20+i*19}" y="70" width="8" height="38" rx="3" fill="#0f8b8d" opacity=".55"/>`).join('')}
<rect x="12" y="63" width="196" height="6" fill="#ddd"/><text x="110" y="128" font-size="0" fill="none">.</text></svg>`;

return {

/* ===================== ELECTRONICS: Basic ===================== */
elec: [

{id:'b-e1', title:'The breadboard', goal:'A board that lets you build circuits without any glue or solder.',
 learn:[
  {pic:BREADBOARD, h:'Holes with hidden strips', p:'A breadboard is full of little holes. Under each short row of 5 holes is a hidden metal strip, so anything pushed into the same row is connected.'},
  {pic:'breadboard', h:'The middle gap', p:'A groove runs down the middle. The rows on each side of it are <b>not</b> joined. Chips sit across this gap so their legs on each side stay separate.'},
  {pic:'battery', h:'Power rails on the edges', p:'The long lines along the edges (usually red <b>+</b> and blue <b>−</b>) are joined all the way along. Connect your battery there, and every part can reach power.'}],
 run(el){sort(el,{ask:'Are these two holes connected underneath?',bins:['Connected','Not connected'],items:[
  ['Two holes in the same short row (A1 and E1)',0,'Every short row of 5 holes shares one metal strip.'],
  ['A1 and A2 (the next row down)',1,'Different rows have different strips.'],
  ['Two holes along the red + rail',0,'Each rail is one long strip, end to end.'],
  ['E1 and F1 (across the middle gap)',1,'The gap splits the board on purpose.'],
  ['The red + rail and the blue − rail',1,'They are separate. If they touched, the battery would be short-circuited.']]},'b-e1')},
 life:[['factory','Engineers try new ideas on breadboards before making real boards.'],['game','Like building blocks for circuits: push in, pull out, try again.'],['star','School science projects and hobby kits use them.']],
 check:[['Why are breadboards great for beginners?',['No soldering needed, parts push in and out','They make circuits faster','They make batteries last longer'],0,'You can change your mind and rebuild in seconds.'],
        ['Where do you usually connect the battery?',['To the long rails along the edges','Across the middle gap','Anywhere in the middle'],0,'The rails carry power along the whole board.']],
 chips:[['Do I need a big breadboard?','No. A "half size" breadboard is enough for every project in this course.'],['Can a breadboard get hot?','Not with small batteries. If anything gets hot, unplug the power and check for a short circuit.']]},

{id:'b-e2', title:'LEDs: one-way lights', goal:'LEDs are tiny, bright and efficient, but they only work one way round.',
 learn:[
  {pic:'led', h:'LED = Light Emitting Diode', p:'A diode is like a one-way door for electricity. An LED is a one-way door that glows when electricity goes through it the right way.'},
  {pic:'resistor', h:'The long leg is +', p:'An LED has one long leg and one short leg. The <b>long leg goes to +</b> (towards the battery\'s + side). The short leg goes to −.'},
  {pic:'warning', h:'Always use a resistor', p:'An LED on its own lets too much electricity rush through and burns out. A small resistor in the loop keeps it safe. You will see why next lesson.'}],
 run(el){let flip0=false,res=true,sawLit=false,sawBack=false;
  el.innerHTML=`<div class="two"><div class="fig circ"><svg viewBox="0 0 300 210" role="img" aria-label="Battery, LED and resistor circuit">
   <circle class="halo" cx="150" cy="40" r="46"/>
   <path class="wire" d="M40 70V40H124M176 40H260V82M260 128V180H40V140"/>
   <g id="ledg"><path id="tri" d="M132 24L168 40L132 56Z" fill="var(--bg)" stroke="var(--ink)" stroke-width="4"/><path d="M168 22v36" stroke="var(--ink)" stroke-width="4"/></g>
   <text id="legs" x="150" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="var(--mute)"></text>
   <g id="rg"><path d="M260 82l-10 5 20 6-20 6 20 6-20 6 20 6-10 5" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/><text x="276" y="110" font-size="13" font-weight="800" fill="var(--mute)">220Ω</text></g>
   <path id="rw" d="M260 82V128" class="wire" style="display:none"/>
   <rect x="16" y="70" width="48" height="70" rx="8" fill="var(--ink)"/><text x="40" y="92" text-anchor="middle" font-size="20" font-weight="800" fill="var(--glow)">+</text><text x="40" y="132" text-anchor="middle" font-size="22" font-weight="800" fill="var(--bg)">−</text>
   <text x="76" y="112" font-size="13" font-weight="800" fill="var(--mute)">3 V</text></svg></div>
   <div><div class="row" style="max-width:360px"><button class="btn" id="lf">Flip the LED</button><button class="btn alt" id="lr">Remove the resistor</button></div><p class="say" id="lm"></p></div></div>`;
  const up=()=>{const c=el.querySelector('.circ');const lit=!flip0&&res;const burnt=!flip0&&!res;
   $('#tri',el).setAttribute('d',flip0?'M168 24L132 40L168 56Z':'M132 24L168 40L132 56Z');
   $('#ledg path:last-child',el).setAttribute('d',flip0?'M132 22v36':'M168 22v36');
   $('#legs',el).textContent=flip0?'long leg → − (wrong way)':'long leg → + (right way)';
   $('#rg',el).style.display=res?'':'none';$('#rw',el).style.display=res?'none':'';
   c.classList.toggle('lit',lit);$('#tri',el).setAttribute('fill',burnt?'#555':lit?'#ff6b5a':'var(--bg)');
   $('#lr',el).textContent=res?'Remove the resistor':'Put the resistor back';
   if(lit)sawLit=true;if(flip0)sawBack=true;
   $('#lm',el).innerHTML=burnt?'<span class="no">Pop!</span> Without the resistor, too much electricity rushed through and the LED burnt out. Put the resistor back.':flip0?'Dark. The LED is the wrong way round, so its one-way door is shut.':'It glows! Long leg to +, resistor keeping it safe.';
   if(sawLit&&sawBack)done('b-e2')};
  $('#lf',el).onclick=()=>{flip0=!flip0;up()};$('#lr',el).onclick=()=>{res=!res;up()};up()},
 life:[['tv','The little red standby light on your TV.'],['car','Car brake lights and headlights.'],['phone','Your phone\'s torch and screen backlight.']],
 check:[['Which leg of an LED goes towards + ?',['The long leg','The short leg','Either one'],0,'Long leg = + (sometimes called the anode).'],
        ['Why does an LED need a resistor?',['To stop too much electricity burning it out','To make it change colour','To make it one-way'],0,'The resistor limits the flow.']],
 chips:[['Why do LEDs last so long?','They have no thin wire to burn out like old bulbs, and they stay cool. Many last over 20,000 hours.'],['What does diode mean?','A part that lets electricity flow in one direction only, like a one-way door.']]},

{id:'b-e3', title:'Resistors: speed bumps', goal:'A resistor slows the flow of electricity, so delicate parts stay safe.',
 learn:[
  {pic:'drop', h:'Current is how much flows', p:'Current is measured in <b>amps (A)</b>, or milliamps (mA) for small amounts. A small LED is happy with about 10 mA.'},
  {pic:'resistor', h:'Resistance slows it down', p:'Resistance is measured in <b>ohms (Ω)</b>. A bigger number means a bigger speed bump and less current.'},
  {pic:'list', h:'Ohm\'s law in one line', p:'<b>Current = Voltage ÷ Resistance.</b> More push gives more flow; more resistance gives less. An LED uses about 2 V itself, so we work with what is left over.'}],
 run(el){lab(el,{ask:'Pick a battery and a resistor. Can you keep the LED safely between 5 and 20 mA?',
  inputs:[{k:'v',label:'Battery',min:3,max:9,step:1.5,val:9,unit:'V'},{k:'r',label:'Resistor',min:10,max:1000,step:10,val:10,unit:'Ω'}],
  calc:v=>{const i=Math.max(0,(v.v-2)/v.r*1000);const s=i>30?'burn':i>20?'hot':i<3?'dim':'ok';
   return {big:i.toFixed(1)+' mA',sub:`(${v.v} V − 2 V for the LED) ÷ ${v.r} Ω = ${i.toFixed(1)} mA`,ok:s==='ok',state:s,i,
    msg:{burn:'<span class="no">Pop!</span> Way too much current. Use a bigger resistor.',hot:'<span class="no">Too bright.</span> It works for now, but it will wear out fast.',dim:'Very dim. Try a smaller resistor or a bigger battery.',ok:'<span class="ok">Just right!</span> Bright and safe.'}[s]}},
  pic:(v,r)=>`<svg viewBox="0 0 200 150"><circle cx="100" cy="62" r="${20+Math.min(r.i,30)*1.4}" fill="#ff6b5a" opacity="${r.state==='burn'?0:Math.min(.6,r.i/30)}"/><path d="M84 92V60a16 16 0 0 1 32 0v32z" fill="${r.state==='burn'?'#555':'#ff6b5a'}" stroke="var(--ink)" stroke-width="4"/><path d="M78 92h44M92 92v40M108 92v30" stroke="var(--ink)" stroke-width="4"/>${r.state==='burn'?'<text x="100" y="40" text-anchor="middle" font-size="22" font-weight="800" fill="#d64545">POP!</text>':''}</svg>`},'b-e3')},
 life:[['speaker','A volume knob is a resistor you can turn.'],['bulb','Light dimmers work in a similar way.'],['fire','A toaster uses resistance on purpose to make heat.']],
 check:[['What happens if you use a bigger resistor?',['Less current flows','More current flows','Nothing changes'],0,'A bigger speed bump means less flow.'],
        ['A 5 V battery, an LED (2 V) and a 300 Ω resistor. What is the current?',['10 mA','30 mA','1 mA'],0,'(5 − 2) ÷ 300 = 0.01 A = 10 mA.']],
 chips:[['How do I read the coloured stripes?','The colour bands are a code for the ohms. For beginners: 220 Ω is red-red-brown. You can also just check it with a multimeter.'],['Which resistor should I buy?','A pack of 220 Ω and 330 Ω resistors covers almost every LED project here.']]},

{id:'b-e4', title:'Series and parallel', goal:'Two ways to connect things, and why one broken bulb can switch off a whole string.',
 learn:[
  {pic:'wire', h:'Series: one single road', p:'Parts are lined up one after another. Electricity must go through all of them, so if one breaks, the road is cut and everything stops.'},
  {pic:'branch', h:'Parallel: many roads', p:'Each part gets its own road from + to −. If one breaks, the others still have their own road and keep working.'},
  {pic:'house', h:'Your home is parallel', p:'Every lamp and socket in a house has its own path. That is why switching off the kitchen light does not switch off the TV.'}],
 run(el){let mode='s',gone=[0,0,0],seenS=false,seenP=false;
  el.innerHTML=`<div class="row" style="max-width:380px;margin-bottom:10px"><button class="btn" data-m="s">Series</button><button class="btn alt" data-m="p">Parallel</button></div><div class="fig circ" id="sp"></div><p class="say" id="spm"></p>`;
  const bulb=(x,y,i,on)=>`<g data-b="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="30" fill="var(--glow)" opacity="${on?.45:0}"/><circle cx="${x}" cy="${y}" r="18" fill="${gone[i]?'none':on?'#fff3b0':'var(--bg)'}" stroke="var(--ink)" stroke-width="4" stroke-dasharray="${gone[i]?'5 5':'0'}"/><text x="${x}" y="${y+40}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--mute)">${gone[i]?'removed':'tap me'}</text></g>`;
  const draw=()=>{const all=gone.every(g=>!g);let s;
   if(mode==='s')s=`<svg viewBox="0 0 320 200"><path class="wire" d="M40 70V40H92M128 40H162M198 40H232M268 40H290V170H40V130"/>${[110,180,250].map((x,i)=>bulb(x,40,i,all)).join('')}<rect x="16" y="70" width="48" height="60" rx="8" fill="var(--ink)"/></svg>`;
   else s=`<svg viewBox="0 0 320 210"><path class="wire" d="M40 70V30H260M40 130V180H260M110 30V82M110 118V180M180 30V82M180 118V180M260 30V82M260 118V180"/>${[110,180,260].map((x,i)=>bulb(x,100,i,!gone[i])).join('')}<rect x="16" y="70" width="48" height="60" rx="8" fill="var(--ink)"/></svg>`;
   $('#sp',el).innerHTML=s;const n=gone.filter(Boolean).length;
   if(n&&mode==='s')seenS=true;if(n&&mode==='p')seenP=true;
   $('#spm',el).innerHTML=!n?'Tap a bulb to remove it, as if it blew.':mode==='s'?'<b>Series:</b> one bulb gone and the road is broken, so they <b>all</b> go dark.':'<b>Parallel:</b> the other bulbs keep their own road, so they stay on.';
   el.querySelectorAll('[data-m]').forEach(b=>b.classList.toggle('alt',b.dataset.m!==mode));
   if(seenS&&seenP)done('b-e4')};
  el.onclick=e=>{const m=e.target.closest('[data-m]');if(m){mode=m.dataset.m;gone=[0,0,0];draw();return}const b=e.target.closest('[data-b]');if(b){gone[+b.dataset.b]^=1;draw()}};draw()},
 life:[['star','Old fairy lights were in series: one bad bulb and the whole string went dark.'],['house','Home wiring is parallel, so each room works on its own.'],['battery','A torch with 2 batteries end to end: batteries in series add up their volts.']],
 check:[['In series, one bulb breaks. What happens to the others?',['They all go off','They get brighter','Nothing'],0,'There is only one road, and it is now broken.'],
        ['Why is house wiring done in parallel?',['So each thing works on its own','To use less wire','To make lights flicker'],0,'Each lamp and socket gets its own path.']],
 chips:[['Which is better, series or parallel?','Neither. Series is good for adding battery volts; parallel is good when every part needs the full voltage and should work on its own.']]},

{id:'b-e5', title:'Meet the multimeter', goal:'The one tool every electronics person owns: it measures volts, resistance, and beeps for connections.',
 safety:'Only measure batteries and small projects. <b>Never put meter probes into a wall socket.</b> That is a job for an electrician.',
 learn:[
  {pic:'meter', h:'Volts mode (V⎓)', p:'Touch the red probe to + and the black probe to −. The screen shows the push in volts. A healthy AA shows about 1.5 V; a flat one shows much less.'},
  {pic:'bell', h:'Beep mode (continuity)', p:'Touch the probes to both ends of a wire. If it <b>beeps</b>, electricity can get through: the wire is good. No beep means a break somewhere.'},
  {pic:'resistor', h:'Ohms mode (Ω)', p:'Touch both legs of a resistor (out of the circuit) to read its value. Handy when you cannot read the colour stripes.'}],
 run(el){match(el,[['Is this AA battery flat?','Volts mode (V⎓)','A fresh AA reads about 1.5 V.'],['Is this cable broken inside?','Beep mode','A beep means the wire is unbroken.'],['What size is this resistor?','Ohms mode (Ω)','The screen shows the value in ohms.'],['Is the wall socket working?','Don\'t! Call an electrician','Wall sockets are dangerous. Leave them to professionals.']],'b-e5',{ask:'Which setting would you use? Tap a question, then the right setting.'})},
 life:[['car','Mechanics check car batteries with one.'],['house','Electricians test wiring with professional versions.'],['remote','Find out which batteries in the drawer are still good.']],
 check:[['Your meter beeps when you touch both ends of a cable. This means…',['The cable is fine','The cable is broken','The battery is flat'],0,'A beep means there is a complete path.'],
        ['Which wire goes to + when measuring volts?',['The red probe','The black probe','It does not matter'],0,'Red to +, black to −. If you swap them, the reading shows a minus sign.']],
 chips:[['Which multimeter should I buy?','Any basic digital multimeter with volts, ohms and a continuity beep is perfect. No need for an expensive one.']]},

{id:'b-e6', title:'Project: blink a light with a Pico', proj:true, goal:'Write real Python that switches a light on and off by itself.',
 learn:[
  {pic:'pico', h:'Meet the Pico', p:'The Raspberry Pi Pico is a tiny, cheap computer. It has metal pins along its edges that your code can switch on and off.'},
  {pic:'led', h:'Pins are switches your code controls', p:'Connect an LED (with its resistor) to pin <b>GP15</b>. When the code says <code>led.on()</code>, the pin gives out power and the LED lights.'},
  {pic:'clock', h:'time.sleep() means wait', p:'<code>time.sleep(0.5)</code> pauses for half a second. On, wait, off, wait: that is a blink.'},
  {pic:'list', h:'Doing it for real', p:'You need a Pico, a breadboard, an LED, a 220 Ω resistor, 2 wires and a USB cable. Install the free <b>Thonny</b> app, choose MicroPython, paste this code and press Run.'}],
 run(el){py(el,`from machine import Pin
import time

led = Pin(15, Pin.OUT)    # the LED is on pin GP15

for i in range(5):        # repeat 5 times
    led.on()              # light on
    time.sleep(0.5)       # wait half a second
    led.off()             # light off
    time.sleep(0.5)

print("Done blinking!")`,{id:'b-e6',board:[{pin:'15',type:'led',color:'#ff3b30',label:'Red LED'}],
  check:r=>K.ons(r,'15')>=10&&r.t<=6?true:K.ons(r,'15')>=10?'It blinks 10 times. Now make it faster too (smaller sleep numbers).':'Press Run to see it blink 5 times. Challenge: change the code so it blinks 10 times, faster.',
  ok:'10 quick blinks. You just programmed a real microcontroller.'})},
 life:[['car','Car indicators blink using exactly this idea.'],['bell','Smoke alarms blink a small light to show they are working.'],['wifi','Your router\'s blinking lights are pins switched by code.']],
 check:[['What does led.on() do?',['Gives power to the pin, so the LED lights','Turns the Pico off','Makes the LED change colour'],0,'The pin acts like a switch your code controls.'],
        ['How do you make the blink faster?',['Use smaller numbers in time.sleep()','Use a bigger resistor','Use more batteries'],0,'Shorter waits mean faster blinks.']],
 chips:[['Where can I buy a Pico?','Electronics shops and online stores sell the Raspberry Pi Pico for a few dollars. Starter kits include the breadboard, LEDs and resistors too.'],['What is GP15?','The name of one of the Pico\'s pins: General Purpose pin number 15. The names are printed next to the pins on the board.']]}
],

/* ===================== AI CODING: Basic ===================== */
code: [

{id:'b-c1', title:'Variables: labelled boxes', goal:'Store information with a name, so your program can remember and reuse it.',
 learn:[
  {pic:'box', h:'A box with a label', p:'A variable is like a box with a name written on it. <code>name = "Sam"</code> puts the text Sam into a box labelled <b>name</b>.'},
  {pic:'chat', h:'Text or numbers', p:'Text goes inside quotes: <code>"Sam"</code>. Numbers do not: <code>12</code>. You can do maths with numbers, like <code>age + 1</code>.'},
  {pic:'loop', h:'Change it any time', p:'Put something new in the box and the old value is replaced. Every line below that sees the new value.'}],
 run(el){py(el,`name = "Sam"
age = 12

print("Hi", name)
print("Next year you will be", age + 1)`,{id:'b-c1',
  check:r=>r.g.city&&K.text(r).includes(String(r.g.city))?true:'Change the name and age to yours, then make a new box called <code>city</code> and print it.',
  ok:'Your program now remembers three things about you.'})},
 life:[['phone','Your phone remembers your name, battery level and volume: all variables.'],['game','A game keeps your score in a variable.'],['cart','A shopping app keeps your basket total in one.']],
 check:[['What does score = 10 do?',['Puts 10 in a box called score','Prints 10','Adds 10 to everything'],0,'The = sign means "put this value in this box".'],
        ['Which one is text?',['"42"','42','4 + 2'],0,'Anything inside quotes is text, even if it looks like a number.']],
 chips:[['Can a variable name have spaces?','No. Use an underscore instead, like my_score. Names are also case-sensitive: Score and score are different boxes.']]},

{id:'b-c2', title:'Decisions with if', goal:'Let your program choose what to do, just like a thermostat.',
 learn:[
  {pic:'branch', h:'if = a fork in the road', p:'<code>if temperature &lt; 18:</code> asks a yes/no question. If the answer is yes, Python runs the lines under it. If not, it skips them.'},
  {pic:'list', h:'else and elif', p:'<code>else:</code> is "otherwise". <code>elif</code> means "else, if…" and lets you check another question.'},
  {pic:'warning', h:'Colon and spaces matter', p:'Every if line ends with a colon <b>:</b>. The lines that belong to it start with 4 spaces. That is how Python knows what is inside.'}],
 run(el){py(el,`temperature = 17

if temperature < 18:
    print("Brr! Heating ON")
else:
    print("Cosy. Heating OFF")`,{id:'b-c2',
  check:r=>/fan/i.test(K.text(r))?true:'Challenge: add an <code>elif temperature &gt; 25:</code> that prints "Too hot! Fan ON", then set temperature to 30 and run it.',
  ok:'Your thermostat now makes three different choices.'})},
 life:[['thermo','A thermostat: if it is cold, heat on.'],['phone','"If the battery is below 20%, show a warning."'],['car','"If a seatbelt is not clicked, beep."']],
 check:[['What does the colon at the end of an if line do?',['Starts the block of lines that belong to it','Ends the program','Makes a comment'],0,'Then the next lines are indented by 4 spaces.'],
        ['If temperature is 20, what prints? <br><code>if temperature &lt; 18: print("cold")</code><br><code>else: print("ok")</code>',['ok','cold','Both'],0,'20 is not less than 18, so the else part runs.']],
 chips:[['What does == mean?','Two equals signs ask a question: "is this equal to that?". One = puts a value into a box.']]},

{id:'b-c3', title:'Loops: do it again', goal:'Repeat steps without typing them again and again.',
 learn:[
  {pic:'loop', h:'for: repeat a number of times', p:'<code>for lap in range(1, 6):</code> runs the lines under it 5 times, with lap being 1, then 2, up to 5.'},
  {pic:'clock', h:'while: repeat as long as…', p:'<code>while battery &gt; 0:</code> keeps going for as long as the question is yes. Machines often run <code>while True:</code>, which means forever.'},
  {pic:'star', h:'Why loops are powerful', p:'Blinking a light 1,000 times is just one loop. Computers never get bored of repeating.'}],
 run(el){py(el,`for lap in range(1, 6):
    print("Lap", lap)

print("Race finished!")`,{id:'b-c3',
  check:r=>{const t=K.text(r);return /liftoff/i.test(t)&&/^10$/m.test(t)&&/^1$/m.test(t)?true:'Challenge: make a rocket countdown that prints 10, 9, 8… down to 1, then "Liftoff!". Hint: <code>range(10, 0, -1)</code> counts backwards.'},
  ok:'3, 2, 1… Liftoff! You used a loop that counts backwards.'})},
 life:[['gear','A washing machine drum turns again and again in a loop.'],['clock','A clock ticks in a loop forever.'],['bell','A doorbell checks "is the button pressed?" many times a second.']],
 check:[['How many times does this print? for i in range(3): print("hi")',['3','2','4'],0,'range(3) gives 0, 1, 2: three times.'],
        ['Which loop runs forever?',['while True:','for i in range(10):','if True:'],0,'True is always true, so it never stops. Devices use this.']],
 chips:[['How do I stop a forever loop?','On a real Pico, press Stop in Thonny. In this course the simulator stops on its own after a short time.']]},

{id:'b-c4', title:'Ask AI to explain code', goal:'Use AI as a patient tutor that explains any code, line by line.',
 learn:[
  {pic:'robot', h:'AI never gets tired of questions', p:'You can paste code you found and ask the AI to explain it as many times as you like, in simpler and simpler words.'},
  {pic:'list', h:'Give it the code', p:'The AI can only explain what it can see. Paste the exact code between the triple backticks <code>```</code>.'},
  {pic:'chat', h:'Ask for a tiny exercise', p:'End by asking for one small change to try yourself. Doing beats reading.'}],
 run(el){promptLab(el,{ask:'Build a prompt that asks the AI to explain a short piece of code.',kind:'teacher',slots:[
   ['Share the code',[['Here is my Python code: for i in range(3): print("Hello", i)',30],['(no code)',0]]],
   ['Ask clearly',[['Explain what each line does.',30],['What is this?',5]]],
   ['Your level',[['I am a complete beginner, so please use simple words.',20],['(say nothing)',0]]],
   ['Make it practical',[['Then give me one small change to try.',20],['(nothing else)',0]]]],
  demo:'Line 1: for i in range(3) means "repeat the next line 3 times". Each time, i counts: 0, then 1, then 2.\nLine 2: print("Hello", i) shows the word Hello and the current number.\nResult: Hello 0, Hello 1, Hello 2.\n\nTry this: change range(3) to range(5) and see what happens.'},'b-c4')},
 life:[['book','Understand code examples from websites and books.'],['people','Learn from code a friend or colleague wrote.'],['star','Professionals do this every day with unfamiliar code.']],
 check:[['Why paste the actual code into the prompt?',['The AI can only explain what it can see','It makes the AI faster','It is the law'],0,'No code in the prompt means the AI has to guess.'],
        ['What is a good last line for a learning prompt?',['Give me one small change to try','Make it very long','Use expert words'],0,'Practising makes it stick.']]},

{id:'b-c5', title:'Quick check', goal:'Five quick questions about Python basics. Retry as often as you like.',
 run(el){quiz(el,[
  ['What does name = "Ali" do?',['Stores Ali in a box called name','Prints Ali','Deletes name'],0,'= puts a value in a variable.'],
  ['What is missing? if x > 5 print("big")',['A colon after 5','A quote','Nothing'],0,'if lines end with a colon.'],
  ['How many times does range(4) repeat?',['4','3','5'],0,'0, 1, 2, 3.'],
  ['led.on() on a Pico…',['Switches a pin on to light an LED','Turns the computer on','Charges the battery'],0,'Pins are switches your code controls.'],
  ['The AI gave you code. What next?',['Run it and test it','Trust it completely','Delete it'],0,'You are always the tester.']],'b-c5')}},

{id:'b-c6', title:'Project: a lighthouse with AI', proj:true, goal:'Write your own prompt, let AI write the code, then run it on the pretend Pico.',
 learn:[
  {pic:'chat', h:'Describe the hardware', p:'Tell the AI it is a <b>Raspberry Pi Pico with MicroPython</b> and that the LED is on <b>pin GP15</b>. Without that, it has to guess.'},
  {pic:'clock', h:'Describe the pattern', p:'A lighthouse flashes in a pattern: 3 quick flashes, then a long pause. Say how many times it should repeat.'},
  {pic:'check', h:'Then test it', p:'Run the code. Count the flashes. If it is wrong, tell the AI what happened and ask for a fix.'}],
 run(el){aiProject(el,{kind:'pico',ask:'Example: "Write MicroPython for a Raspberry Pi Pico. An LED is on GP15. Flash it 3 times quickly, then pause for 2 seconds, and repeat this 3 times. I\'m a beginner: add short comments."',
  board:[{pin:'15',type:'led',color:'#ffd23f',label:'Lighthouse LED'}],id:'b-c6',
  fallback:`from machine import Pin
import time

led = Pin(15, Pin.OUT)      # lighthouse LED on GP15

for round in range(3):      # repeat the pattern 3 times
    for flash in range(3):  # 3 quick flashes
        led.on()
        time.sleep(0.2)
        led.off()
        time.sleep(0.2)
    time.sleep(2)           # long pause
print("Lighthouse done")`,
  check:r=>K.ons(r,'15')>=9?true:'Count the flashes. The lighthouse should flash 3 times, pause, and repeat 3 rounds (9 flashes).',
  ok:'Your lighthouse works. You and the AI built it together.'})},
 life:[['house','Smart lights that flash when the doorbell rings.'],['car','Hazard lights flash in a pattern.'],['phone','Notification lights blink in patterns.']],
 check:[['Why tell the AI which pin the LED uses?',['So the code switches the right pin','So it writes faster','It does not matter'],0,'Wrong pin means the LED never lights.'],
        ['The AI code blinks 6 times instead of 9. What do you do?',['Tell the AI what happened and ask for a fix','Give up','Buy a new LED'],0,'Describe the problem clearly. That is how you work with AI.']],
 chips:[['What is MicroPython?','A small version of Python made for tiny computers like the Pico. Almost everything you learn here works the same way.']]}
]
};
});
