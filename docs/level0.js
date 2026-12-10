/* =====================================================================
   LEVEL 0: VERY BASIC
   Each lesson can have these parts (all optional except id and title):
     id      unique name, e.g. 'e7'. Never change an id once students use it.
     title   lesson name             goal    one line under the title
     safety  a yellow "Safety first" note
     learn   "The idea" cards: [{pic:'battery', h:'Heading', p:'Explanation'}]
     run     the "Try it" activity (see the other level files for examples)
     life    "In real life": [['icon', 'Example']]
     check   "Check yourself" questions: [['Question?', ['A','B','C'], 0, 'Why A']]
             (0 = first option is right, 1 = second, and so on)
     chips   quick questions for Sparky: [['Question?', 'Answer']]
   Tips: change words only inside quotes, and write don't as don\'t.
   ===================================================================== */
AK.add(0, function (K) {
const {$, esc, done, quiz, runner, api, toast} = K;

const SYM={battery:'<path d="M0 20h26M34 20h26M26 6v28M34 13v14" stroke="currentColor" stroke-width="3"/>',bulb:'<path d="M0 20h20M40 20h20" stroke="currentColor" stroke-width="3"/><circle cx="30" cy="20" r="10" fill="none" stroke="currentColor" stroke-width="3"/><path d="M23 13l14 14M37 13L23 27" stroke="currentColor" stroke-width="2.5"/>',switch:'<path d="M0 20h18M42 20h18M20 20l18-12" stroke="currentColor" stroke-width="3"/><circle cx="20" cy="20" r="2.5" fill="currentColor"/><circle cx="40" cy="20" r="2.5" fill="currentColor"/>',resistor:'<path d="M0 20h12l4-8 6 16 6-16 6 16 6-16 4 8h16" stroke="currentColor" stroke-width="3" fill="none"/>',led:'<path d="M0 20h22M38 20h22M22 10v20l14-10zM38 9v22" stroke="currentColor" stroke-width="3" fill="none"/><path d="M40 6l6-5M44 10l6-5" stroke="currentColor" stroke-width="2"/>',ground:'<path d="M30 0v18M16 18h28M21 25h18M26 32h8" stroke="currentColor" stroke-width="3"/>'};
const sym=k=>`<svg viewBox="0 0 60 40" aria-hidden="true">${SYM[k]}</svg>`;


return {

/* ===================== ELECTRONICS: Very basic ===================== */
elec:[
{id:'e1',
 learn:[
  {pic:'battery',h:'A battery is a pump',p:'A battery pushes electricity out of its <b>+</b> end and pulls it back in through its <b>−</b> end. On its own it does nothing: it needs a path to push along.'},
  {pic:'wire',h:'Wires are roads',p:'Metal wires give electricity an easy road. It travels out of the battery, through the bulb, and back home again.'},
  {pic:'bulb',h:'A circuit is a full circle',p:'The word "circuit" comes from "circle". If the road makes a complete loop, power flows and the bulb glows. One gap anywhere and everything stops.'}],
 life:[['switch','Every light switch on your wall closes or opens a loop.'],['car','A car\'s inside light comes on when the door switch closes the loop.'],['bulb','A keyring torch: battery, switch and light in one little loop.']],
 title:'Light the bulb',goal:'A bulb lights only when power can travel all the way round.',
 ctx:'Activity: a battery, two wire gaps, a switch and a bulb. The learner taps the gaps to add wires, then closes the switch. Key idea: a closed loop (circuit).',
 chips:[['Why does it need a full loop?','Think of water in a ring of pipe. Any gap and nothing flows. Close the ring and it flows round, through the bulb, back to the battery.'],['What does the switch do?','A switch is a little bridge you lift and drop. Down: loop closed, light on. Up: there is a gap, light off.'],['Is a wall socket the same?','Same idea, but a wall socket is hundreds of times stronger and can kill. In this course we only use small batteries like AA or 9V.']],
 run(el){el.innerHTML=`<div class="fig circ" id="c1"><svg viewBox="0 0 400 260" role="img" aria-label="Circuit with battery, switch and bulb">
  <circle class="halo" cx="330" cy="120" r="58"/>
  <path class="wire" d="M60 90V40H120"/><path class="wire" d="M180 40H330V96"/><path class="wire" d="M330 144V220H240"/><path class="wire" d="M180 220H60V170"/>
  <g class="gap" id="g1" tabindex="0" role="button" aria-label="Connect top wire"><path d="M120 40H180" stroke="transparent" stroke-width="40"/><path id="gp" class="dash" d="M120 40H180"/></g>
  <g class="gap" id="sw" tabindex="0" role="button" aria-label="Switch"><rect x="170" y="170" width="80" height="70" fill="transparent"/><circle cx="180" cy="220" r="6" fill="var(--ink)"/><circle cx="240" cy="220" r="6" fill="var(--ink)"/><line id="lever" x1="180" y1="220" x2="232" y2="186" class="wire" style="transition:all .2s"/><text x="210" y="256" text-anchor="middle" font-size="14" font-weight="800" fill="var(--mute)">switch</text></g>
  <g class="gap" id="g2" tabindex="0" role="button" aria-label="Connect left wire"><path d="M60 170V90" stroke="transparent" stroke-width="40"/></g>
  <rect x="36" y="90" width="48" height="80" rx="8" fill="var(--ink)"/><rect x="50" y="82" width="20" height="8" rx="2" fill="var(--ink)"/>
  <text x="60" y="112" text-anchor="middle" font-size="20" font-weight="800" fill="var(--glow)">+</text><text x="60" y="160" text-anchor="middle" font-size="22" font-weight="800" fill="var(--bg)">−</text>
  <text x="96" y="134" font-size="14" font-weight="800" fill="var(--mute)">1.5 V</text>
  <circle class="glass" cx="330" cy="120" r="24"/><path d="M320 126q5-14 10 0t10 0" stroke="var(--ink)" stroke-width="2.5" fill="none"/>
  <path class="flow" d="M60 90V40H330V96M330 144V220H60V170"/>
 </svg></div><p class="say" id="m1"></p>`;
  let a=0,s=0;const g1=$('#g1'),c=$('#c1'),m=$('#m1');
  const up=()=>{$('#gp').setAttribute('class',a?'wire':'dash');const lv=$('#lever');lv.setAttribute('x2',s?240:232);lv.setAttribute('y2',s?220:186);const lit=a&&s;c.classList.toggle('lit',!!lit);
   m.textContent=!a?'Tap the dashed orange gap to add a wire.':!s?'Nearly! Tap the switch to close the loop.':'It glows! Power leaves +, goes through the bulb, and comes back to −.';if(lit)done('e1');if(a&&!s&&K.isDone('e1'))m.textContent='Switch open = gap = dark. Tap it again.'};
  const on=(el,f)=>{el.onclick=f;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}};
  on(g1,()=>{a=1;up()});on($('#sw'),()=>{s=!s;up()});on($('#g2'),()=>{});up()}},

{id:'e2',
 learn:[
  {pic:'wire',h:'Conductors let it flow',p:'Metals like copper, aluminium and steel let electricity move through them easily. That is why wires are made of copper.'},
  {pic:'shield',h:'Insulators block it',p:'Plastic, rubber, glass and dry wood hold on to their electricity. They stop it moving, which keeps us safe.'},
  {pic:'plug',h:'They work as a team',p:'A cable is both: shiny copper inside to carry the power, and a plastic coat outside so you can touch it safely.'}],
 life:[['plug','Phone cables: copper inside, plastic outside.'],['gear','Electricians\' tools have thick rubber handles.'],['drop','Never use electric things with wet hands: water can conduct.']],
 title:'Flow or block?',goal:'Some things let electricity through. Others stop it.',
 ctx:'Activity: guess if everyday items (coin, rubber band, paper clip, wooden pencil, kitchen foil, plastic spoon) conduct electricity. Key words: conductor, insulator.',
 chips:[['Why do metals conduct?','Metals have tiny loose particles (electrons) that can drift along, like marbles passed hand to hand. Rubber and plastic hold theirs tight.'],['Why are wires covered in plastic?','The copper inside carries the power. The plastic coat is an insulator, so it keeps the power in and your fingers safe.'],['Is water a conductor?','Tap water does conduct, which is why water and electricity are a dangerous mix. Keep projects dry.']],
 run(el){const items=[['Coin',1,'Metal lets power flow.'],['Rubber band',0,'Rubber blocks it. That\'s why tools have rubber grips.'],['Paper clip',1,'Steel is a metal, so it flows.'],['Wooden pencil',0,'Dry wood blocks it.'],['Kitchen foil',1,'Foil is thin aluminium: a metal.'],['Plastic spoon',0,'Plastic blocks it. Wires are coated in it.']];let got={};
  el.innerHTML=`<p class="say" style="margin:0 0 12px">Put it in the gap. Will the bulb light? Guess!</p><div class="grid">${items.map((it,i)=>`<div class="tile"><b>${it[0]}</b><div class="row"><button data-i="${i}" data-g="1">Flows</button><button data-i="${i}" data-g="0">Blocks</button></div><div id="r${i}" class="note"></div></div>`).join('')}</div><p class="say" id="sc"></p>`;
  el.onclick=e=>{const b=e.target.closest('button[data-i]');if(!b)return;const i=+b.dataset.i,it=items[i],ok=+b.dataset.g===it[1];got[i]=ok;
   $('#r'+i).innerHTML=`<span class="mini ${it[1]?'on':''}"></span><span class="${ok?'ok':'no'}">${ok?'Right!':'Surprise!'}</span> ${it[2]}`;
   const n=Object.keys(got).length,r=Object.values(got).filter(Boolean).length;$('#sc').textContent=n<items.length?`${n} of ${items.length} tested`:`All tested. You guessed ${r} of ${items.length} first time.`;if(n===items.length)done('e2')}}},

{id:'e3',
 learn:[
  {pic:'battery',h:'Volts are the push',p:'Voltage (V) is how hard a battery pushes. One AA battery pushes 1.5 volts. A car battery pushes 12 volts.'},
  {pic:'list',h:'Batteries in a row add up',p:'Stack batteries + to − and their pushes add together: two AA batteries make 1.5 + 1.5 = 3 volts.'},
  {pic:'warning',h:'Every part has a limit',p:'Bulbs and gadgets are made for a certain voltage. Too little and they are dim. Too much and they overheat and break.'}],
 life:[['remote','A TV remote uses 2 AA batteries: 3 volts.'],['bell','A smoke alarm uses one 9 volt battery.'],['phone','A phone charger gives 5 volts through the USB cable.']],
 title:'Battery power',goal:'Stack batteries to push harder. Too much push breaks things.',
 ctx:'Activity: add 1.5 V AA batteries in a row (series) to a 3 V bulb. 2 cells = 3 V perfect, 3+ cells burns the bulb. Key words: voltage, series, rating.',
 chips:[['What is a volt?','Voltage is the push. Like water pressure: more pressure, more flow. One AA battery pushes 1.5 volts.'],['Why did the bulb pop?','The bulb was made for 3 V. Too much push sends too much current, the thin wire inside gets too hot and melts.'],['What does + and − mean?','+ is where the push comes out, − is where it returns. In a row, + of one battery touches − of the next.']],
 run(el){let n=1,burnt=0;el.innerHTML=`<div class="two"><div><div class="bats" id="bats"></div><div class="volt" id="vv"></div><div class="row" style="max-width:280px;margin-top:10px"><button id="minus">− battery</button><button id="plus">+ battery</button></div></div>
  <div class="fig circ" id="c3"><svg viewBox="0 0 200 200" role="img" aria-label="Bulb rated 3 volts"><circle class="halo" cx="100" cy="80" r="70" id="h3"/><circle class="glass" cx="100" cy="80" r="44"/><path id="fil" d="M80 90q10-30 20 0t20 0" stroke="var(--ink)" stroke-width="4" fill="none"/><rect x="78" y="124" width="44" height="30" rx="4" fill="var(--ink)"/><text x="100" y="186" text-anchor="middle" font-size="15" font-weight="800" fill="var(--mute)">bulb made for 3 V</text></svg></div></div><p class="say" id="m3"></p>`;
  const up=()=>{const v=n*1.5;$('#bats').innerHTML=Array.from({length:n},()=>'<div class="cell"><span>+</span><span>1.5V</span><span>−</span></div>').join('')||'<span class="note">No batteries</span>';$('#vv').textContent=v+' V';
   const c=$('#c3');if(v>3)burnt=1;c.classList.toggle('lit',!burnt&&v>0);$('#h3').style.opacity=burnt?0:(v/3)*.6;$('#fil').setAttribute('d',burnt?'M80 90q10-30 18-6M104 80q6 16 16 10':'M80 90q10-30 20 0t20 0');
   $('#m3').innerHTML=burnt?'Pop! Too much push burnt the bulb. <button class="btn alt" id="nb">New bulb</button>':v===0?'No push, no light.':v<3?'A little glow. Add one more?':'Perfect brightness: 2 × 1.5 V = 3 V.';
   if(!burnt&&v===3)done('e3');const nb=$('#nb');if(nb)nb.onclick=()=>{burnt=0;n=2;up()}};
  $('#plus').onclick=()=>{if(n<4)n++;up()};$('#minus').onclick=()=>{if(n>0)n--;if(burnt)burnt=n*1.5>3;up()};up()}},

{id:'e4',
 learn:[
  {pic:'book',h:'A circuit diagram is a map',p:'Instead of drawing real wires and parts, engineers draw simple symbols joined by lines. It is like a map of the circuit.'},
  {pic:'people',h:'The same everywhere',p:'A battery symbol means the same thing in Canada, India or Japan. Learn them once and you can read any circuit.'},
  {pic:'magnifier',h:'Lines are wires',p:'Every straight line is a wire. Follow the lines from the battery and you can trace where the power goes.'}],
 life:[['book','Repair manuals for cars and appliances use these symbols.'],['tv','The back of a TV or speaker often shows a small diagram.'],['game','Like building-block instructions, but for electricity.']],
 title:'Symbol memory',goal:'Engineers draw parts as simple symbols. Match each symbol to its name.',
 ctx:'Activity: memory card game matching circuit symbols (battery, bulb, switch, resistor, LED, ground) to their names.',
 chips:[['Why use symbols?','A symbol is a quick sketch every engineer in the world reads the same way, like road signs.'],['What is an LED?','A Light Emitting Diode: a tiny light that uses very little power. It only works one way round. You will use them in Basic level.'],['What is a resistor?','A resistor slows the flow, like squeezing a hose. It protects parts like LEDs from too much current.']],
 run(el){const keys=Object.keys(SYM),names={battery:'Battery',bulb:'Bulb',switch:'Switch',resistor:'Resistor',led:'LED',ground:'Ground'};let deck=keys.flatMap(k=>[{k,s:1},{k,s:0}]).sort(()=>Math.random()-.5),open=[],got=0,moves=0,lock=0;
  el.innerHTML=`<div class="cards" id="deck">${deck.map((c,i)=>`<button class="mc" data-i="${i}" aria-label="Card"><span>?</span></button>`).join('')}</div><p class="say" id="m4">Flip two cards. Find the pairs.</p>`;
  $('#deck').onclick=e=>{const b=e.target.closest('.mc');if(!b||lock||b.classList.contains('up'))return;const c=deck[b.dataset.i];b.classList.add('up');b.innerHTML=`<span>${c.s?sym(c.k):names[c.k]}</span>`;open.push(b);
   if(open.length===2){moves++;const[x,y]=open.map(o=>deck[o.dataset.i]);if(x.k===y.k&&x.s!==y.s){open.forEach(o=>o.classList.add('got'));open=[];got++;$('#m4').textContent=got===6?`All 6 pairs in ${moves} moves!`:`Pair! ${names[x.k]}.`;if(got===6)done('e4')}
    else{lock=1;setTimeout(()=>{open.forEach(o=>{o.classList.remove('up');o.innerHTML='<span>?</span>'});open=[];lock=0},900)}}}}},

{id:'e5',title:'Quick check',goal:'Four taps. No stress, you can retry.',ctx:'Quiz on closed circuits, conductors, batteries in series and switches.',
 chips:[['Can I retry?','Yes. Tap another answer any time. The star comes when all four are right.']],
 run(el){quiz(el,[['What does the bulb need to light up?',['A complete loop','Only one wire','A loose end'],0,'Power must travel all the way round.'],['Which one lets electricity flow?',['Plastic spoon','Coin','Rubber band'],1,'Metal conducts.'],['Two 1.5 V batteries in a row give…',['1.5 V','3 V','15 V'],1,'They add up: 1.5 + 1.5.'],['What does a switch do?',['Opens and closes the loop','Makes electricity','Stores power'],0,'It is a bridge you lift and drop.']],'e5')}},

{id:'e6',
 learn:[
  {pic:'bulb',h:'A torch is the simplest gadget',p:'Battery, switch, light and wires in one loop. You already know everything needed to build one.'},
  {pic:'sensor',h:'Sensors make it automatic',p:'A light sensor measures how bright the room is and turns it into a number, like 0 for dark and 100 for bright.'},
  {pic:'branch',h:'"if" is the brain',p:'A tiny program checks the number again and again: <b>if</b> it is dark, turn the lamp on; <b>else</b>, turn it off.'}],
 life:[['moon','Street lights switch on by themselves at night.'],['phone','Your phone screen dims in a dark room.'],['house','Garden lights that glow after sunset.']],
 title:'Project: torch + night light',proj:1,goal:'Build a real torch at home, then see how a Python script could switch it on by itself.',
 ctx:'Project: build a battery torch (2×AA, holder, 3 V bulb, switch, wires, tape). Then a simulated Python night light: if light sensor reading < threshold, lamp on. Real hardware comes in Basic level with a Raspberry Pi Pico.',
 chips:[['Where do I buy the parts?','Any electronics or hobby shop, or online: search "2xAA battery holder with switch" and "3V torch bulb". Kits for kids often have everything.'],['What is a sensor?','A sensor is a part that measures something, like light or heat, and gives the computer a number.'],['How would Python control a real lamp?','A small computer board (like a Raspberry Pi Pico) runs the script and turns a pin on or off, which switches the lamp. That is the Basic level project.']],
 run(el){const parts=['2 AA batteries','Battery holder for 2 AA','3 V torch bulb (or LED with resistor)','Small switch','2 short wires','Tape'];let tested={dark:0,bright:0};
  el.innerHTML=`<h3 style="font-size:22px">1. Build it for real</h3><p class="note">Tick what you have. Safety: batteries only, never wall power.</p><div class="check">${parts.map((p,i)=>`<label><input type="checkbox" data-p="${i}">${p}</label>`).join('')}</div>
  <p><b>Steps:</b> batteries in holder → red wire from + to switch → switch to bulb → bulb back to −. Close the switch. Light!</p>
  <h3 style="font-size:22px;margin-top:20px">2. Let Python decide</h3><p class="note">A light sensor measures the room. The script turns the lamp on when it gets dark. Drag the slider.</p>
  <div class="two"><div><pre class="code" id="py"></pre><label class="note" style="display:block;margin-top:8px">Room light: <b id="lv">70</b><input type="range" id="sl" min="0" max="100" value="70"></label><label class="note">Switch on below: <input class="field" id="th" type="number" min="1" max="99" value="30" style="width:90px;display:inline-block"></label></div>
  <div class="fig circ" id="c6"><svg viewBox="0 0 200 200" role="img" aria-label="Lamp"><rect width="200" height="200" rx="18" id="room" fill="#cfe7ff"/><circle class="halo" cx="100" cy="80" r="70"/><circle class="glass" cx="100" cy="80" r="40"/><rect x="80" y="120" width="40" height="26" rx="4" fill="var(--ink)"/><text x="100" y="180" text-anchor="middle" font-size="16" font-weight="800" id="st" fill="var(--ink)"></text></svg></div></div><p class="say" id="m6"></p>`;
  const up=()=>{const v=+$('#sl').value,t=Math.max(1,Math.min(99,+$('#th').value||30)),on=v<t;$('#lv').textContent=v;
   const ln=['light = read_light_sensor()   # 0 dark … 100 bright',`if light < ${t}:`,'    lamp_on()','else:','    lamp_off()'];$('#py').innerHTML=ln.map((l,i)=>`<span class="${(on&&i===2)||(!on&&i===4)?'hl':''}">${esc(l)}</span>`).join('\n');
   $('#c6').classList.toggle('lit',on);$('#room').setAttribute('fill',`hsl(215 60% ${12+v*.72}%)`);$('#st').textContent=on?'lamp ON':'lamp OFF';$('#st').setAttribute('fill',v<45?'#fff':'#18181b');
   tested[on?'dark':'bright']=1;$('#m6').textContent=tested.dark&&tested.bright?'You tried both. That "if" line is the brain of every automatic light.':'Now try making the room '+(tested.dark?'bright':'dark')+'.';if(tested.dark&&tested.bright)done('e6')};
  $('#sl').oninput=up;$('#th').oninput=up;up()}}
],

/* ===================== AI CODING: Very basic ===================== */
code:[
{id:'c1',
 learn:[
  {pic:'robot',h:'Computers take you literally',p:'A computer does exactly what you say, in exactly the order you say it. It never guesses what you meant.'},
  {pic:'list',h:'Code is a list of steps',p:'A program is just steps written very clearly, one after another, like a recipe.'},
  {pic:'clock',h:'Order matters',p:'Pressing the switch before you walk to the lamp does nothing. Steps in the wrong order give the wrong result.'}],
 life:[['gear','A washing machine follows a programme: fill, wash, rinse, spin.'],['car','Traffic lights repeat their steps all day.'],['clock','A microwave counts down, then beeps.']],
 title:'Code is a recipe',goal:'A computer does exactly what you say, in order. Nothing more.',
 ctx:'Activity: put robot steps in the right order to switch on a lamp. Key idea: code is a list of exact steps run top to bottom.',
 chips:[['Is code hard?','Code is just instructions written very exactly. If you can write a recipe, you can learn to code. AI can help with the exact wording.'],['What is Python?','Python is a popular coding language that reads almost like English. Great for beginners and for automating test equipment.']],
 run(el){const right=['Walk to the lamp','Find the switch','Press the switch','Check the light is on'];let pick=[],sh=right.map((s,i)=>i).sort(()=>Math.random()-.5);
  el.innerHTML=`<p class="say" style="margin:0 0 12px">Robot only does what you say. Tap the steps in order.</p><div class="two"><div class="steps" id="pool">${sh.map(i=>`<button data-i="${i}">${right[i]}</button>`).join('')}</div><div><ol id="ord" style="font-weight:800;min-height:120px;padding-left:22px"></ol><button class="btn alt" id="clr">Start again</button></div></div><p class="say" id="m7"></p>`;
  const draw=()=>{$('#ord').innerHTML=pick.map(i=>`<li>${right[i]}</li>`).join('');document.querySelectorAll('#pool button').forEach(b=>b.classList.toggle('used',pick.includes(+b.dataset.i)))};
  $('#pool').onclick=e=>{const b=e.target.closest('button');if(!b||pick.includes(+b.dataset.i))return;pick.push(+b.dataset.i);draw();
   if(pick.length===4){const ok=pick.every((v,i)=>v===i);$('#m7').innerHTML=ok?'<span class="ok">The lamp is on!</span> That\'s a program: exact steps, in order.':'<span class="no">Oops.</span> The robot pressed thin air. Order matters. Try again.';if(ok)done('c1')}};
  $('#clr').onclick=()=>{pick=[];draw();$('#m7').textContent=''}}},

{id:'c2',
 learn:[
  {pic:'chat',h:'A prompt is your request',p:'Whatever you type to an AI is called a prompt. The AI only knows what you put in it.'},
  {pic:'list',h:'Four parts of a good prompt',p:'1. The job and the language. 2. What it should do. 3. Who you are (beginner!). 4. How to answer (explain each line).'},
  {pic:'check',h:'Clear in, clear out',p:'"Make code" makes the AI guess. A clear prompt gets you short, simple code you can actually understand.'}],
 life:[['mail','Asking AI to help write a polite email.'],['book','Asking it to explain a confusing letter or bill.'],['cart','Asking for a shopping list for a recipe.']],
 title:'Your first prompt',goal:'A prompt is what you ask the AI. Clear asks get clear code.',
 ctx:'Activity: build a prompt from four parts (job + language, what it does, your level, how to explain) and send it to the AI to get a Hello World program.',
 chips:[['What is a prompt?','A prompt is the message you type to an AI. Like ordering at a café: "coffee" works, but "small black coffee, no sugar" gets you exactly what you want.'],['Why say my level?','So the AI uses simple words and short code, instead of expert tricks you can\'t follow.'],['Can AI make mistakes?','Yes. Always run the code and check the result. If something is odd, ask the AI or me to explain.']],
 run(el){const S=[['Job',[['Write a Python program',25],['Make code',5]]],['It should…',[['print Hello, World! on the screen',25],['do stuff',0]]],['About me',[['I am a total beginner.',25],['(say nothing)',0]]],['Answer style',[['Explain each line in one short sentence.',25],['Just code.',10]]]];let sel=[1,1,1,1];
  el.innerHTML=`<div class="slots">${S.map((s,i)=>`<div class="slot"><b>${s[0]}</b><div class="row pick" data-s="${i}">${s[1].map((o,j)=>`<button data-j="${j}">${o[0]}</button>`).join('')}</div></div>`).join('')}</div>
  <p class="note" style="margin-top:14px">Your prompt</p><pre class="code" id="pp"></pre><div style="display:flex;gap:10px;align-items:center;margin-top:10px"><span class="meter" style="flex:1"><i id="mt"></i></span><b id="ms"></b></div>
  <div class="row" style="margin-top:12px"><button class="btn" id="go" style="flex:none">Send to AI</button></div><pre class="code" id="ai" style="display:none;margin-top:12px;background:var(--bg);color:var(--ink);border:2px solid var(--teal)"></pre>`;
  const text=()=>{const p=S.map((s,i)=>s[1][sel[i]][0]).filter(t=>!t.startsWith('('));return p[0]+(sel[1]===0?' that ':' that ')+p.slice(1).join(' ').replace('. ','. ')};
  const score=()=>S.reduce((a,s,i)=>a+s[1][sel[i]][1],0);
  const up=()=>{document.querySelectorAll('.pick').forEach(r=>r.querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.j===sel[r.dataset.s])));$('#pp').textContent=text();const sc=score();$('#mt').style.width=sc+'%';$('#ms').textContent=sc>=100?'Crystal clear':sc>=50?'Getting there':'Too vague'};
  el.querySelector('.slots').onclick=e=>{const b=e.target.closest('button[data-j]');if(!b)return;sel[b.closest('.pick').dataset.s]=+b.dataset.j;up()};
  $('#go').onclick=async()=>{const box=$('#ai');box.style.display='';const sc=score();
   const demo=sc>=100?'# The AI would answer something like:\nprint("Hello, World!")   # print shows text on the screen\n\nThat one line is a whole program!':'A vague prompt gets a vague answer. Pick the clearer options and try again.';
   if(!K.canAI()){box.textContent=demo+(K.live()?'\n\n(Log in free to send your prompt to the real AI.)':'');if(sc>=100)done('c2');return}
   box.textContent='Thinking…';try{const r=await api('/ask',{kind:'code',lesson:K.lessonInfo(),question:text()});K.setLeft(r);box.textContent=r.answer;if(sc>=100)done('c2');else box.textContent+='\n\n— Notice how a vague prompt gives a less useful answer? Try the clearer options.'}catch(e){box.textContent=(e.code==='limit'?'You have used today\'s AI questions. ':'The AI could not answer right now. ')+demo;if(sc>=100)done('c2')}};up()}},

{id:'c3',
 learn:[
  {pic:'tv',h:'print() shows things',p:'<code>print("Hi")</code> tells Python to show the word Hi on the screen. Whatever is inside the brackets gets shown.'},
  {pic:'chat',h:'Text needs quotes',p:'Quote marks tell Python "this is text, not a command". Every piece of text needs one at the start <b>and</b> one at the end.'},
  {pic:'bug',h:'Errors are clues',p:'When Python is confused, it tells you which line and what kind of problem. That is help, not a telling-off.'}],
 life:[['phone','Every app you use is made of lines like these.'],['tv','Messages like "Saved!" on a screen come from print-style code.'],['bug','Even experts get errors every day and fix them the same way.']],
 title:'Run Hello World',goal:'Run code, change it, break it, fix it. That\'s how everyone learns.',
 ctx:'Activity: a simple Python runner with print("Hello, World!"). Challenges: change the message, then fix a bug with a missing quote. Runner supports print, input, variables, + and f-strings.',
 chips:[['What does print do?','print( ) shows whatever is inside the brackets on the screen. Text goes inside quote marks.'],['Why the quote marks?','Quotes tell Python "this is text, not a command". Every text needs one at the start and one at the end.'],['What is a bug?','A bug is a mistake in code. Everyone writes them, every day. The error message is a clue, not a telling-off.']],
 run(el){el.innerHTML=`<p class="say" style="margin:0 0 6px">Challenge 1: press Run. Then change the words to say hello to you.</p><div id="r1"></div>
  <p class="say" style="margin-top:22px">Challenge 2: this one has a bug. Can you fix it?</p><div id="r2"></div><p class="say" id="m9"></p>`;
  let a=0,b=0;const chk=()=>{if(a&&b){$('#m9').textContent='Both fixed. You are officially a coder.';done('c3')}};
  runner($('#r1'),'print("Hello, World!")',{reset:1,ok:r=>{if(r.some(x=>x!=='Hello, World!')){a=1;chk()}}});
  runner($('#r2'),'name = "Ana"\nprint("Hi " + name + "!)',{reset:1,ok:()=>{b=1;chk()}})}},

{id:'c4',
 learn:[
  {pic:'shield',h:'AI is a helper, not a boss',p:'AI is fast and usually helpful, but it can be wrong while sounding very sure. You stay in charge.'},
  {pic:'magnifier',h:'Small steps win',p:'Ask for one small piece, test it, then ask for the next. Big requests give big messes.'},
  {pic:'lock',h:'Keep secrets out',p:'Never type passwords, bank details or private information into an AI chat.'}],
 life:[['clipboard','Checking AI answers is like checking a calculator result.'],['lock','Companies have rules about what can be pasted into AI.'],['star','People who test AI answers get much better results.']],
 title:'Smart prompting',goal:'Six habits for getting good code from AI. Tap each card.',
 ctx:'Activity: flip cards with prompting habits: name the language, say your level, one small job at a time, ask it to explain, run and test it yourself, never share passwords or private data.',
 chips:[['Which habit matters most?','Testing. AI sounds sure even when it is wrong. Run the code and check the result with your own eyes.'],['Can I paste work files into AI?','Only if your company allows it. Never paste passwords, customer data or secret designs.']],
 run(el){const C=[['Name the language','"Write it in Python."'],['Say your level','"I\'m a beginner, keep it simple."'],['One job at a time','Ask for a small piece, test it, then ask for the next piece.'],['Ask it to explain','"Explain each line in plain words."'],['Run and test it','AI can be wrong while sounding sure. Your test is the judge.'],['Keep secrets out','Never paste passwords or private data into a prompt.']];let seen=new Set();
  el.innerHTML=`<div class="grid">${C.map((c,i)=>`<button class="flip" data-i="${i}"><strong>${c[0]}</strong><span class="note">Tap to see an example</span></button>`).join('')}</div><p class="say" id="m10"></p>`;
  el.onclick=e=>{const b=e.target.closest('.flip');if(!b)return;const i=+b.dataset.i;b.classList.toggle('open');b.innerHTML=b.classList.contains('open')?`<strong>${C[i][0]}</strong><span>${C[i][1]}</span>`:`<strong>${C[i][0]}</strong><span class="note">Tap to see an example</span>`;seen.add(i);$('#m10').textContent=seen.size<6?`${seen.size} of 6 opened`:'All six! Now look away and say them out loud.';if(seen.size===6)done('c4')}}},

{id:'c5',title:'Quick check',goal:'Four taps. Retry as much as you like.',ctx:'Quiz on print, quotes, good prompts and testing AI code.',
 chips:[['Can I retry?','Yes. Tap another answer any time.']],
 run(el){quiz(el,[['What does print("Hi") do?',['Prints on paper','Shows Hi on the screen','Deletes Hi'],1,'print shows text on the screen.'],['Which prompt is best?',['Make code','Write a Python program that prints my name. I\'m a beginner, explain each line.','Code pls'],1,'Language + job + level + explain.'],['print("Hello) gives an error. Why?',['Missing closing quote','Too short','Wrong computer'],0,'Text needs quotes at both ends.'],['AI gave you code. What next?',['Trust it 100%','Run it and check the result','Delete it'],1,'You are the tester!']],'c5')}},

{id:'c6',
 learn:[
  {pic:'chat',h:'input() asks a question',p:'<code>input("What is your name? ")</code> shows the question and waits for the person to type an answer.'},
  {pic:'box',h:'Variables are labelled boxes',p:'<code>name = input(...)</code> keeps the answer in a box labelled <b>name</b>, so you can use it later.'},
  {pic:'robot',h:'AI writes, you test',p:'You describe what you want, the AI writes the code, and you run it to check it really works.'}],
 life:[['chat','Chatbots on websites ask your name and then use it.'],['game','Games ask for a player name, then show it on screen.'],['phone','Sign-up forms are just questions and saved answers.']],
 title:'Project: greeting bot',proj:1,goal:'Write the prompt yourself. Let AI write the code. Run it and test it.',
 ctx:'Project: the learner writes their own prompt asking AI for a Python program that asks for a name and greets the person. Then they run it in the simple runner (print, input, variables, f-strings) with a test answer.',
 chips:[['What should my prompt say?','Try: "Write a Python program that asks my name and then says hello to me. I\'m a beginner. Keep it to 3 lines and explain each line."'],['What does input do?','input( ) asks a question and waits for the person to type an answer. The answer can be saved in a variable.'],['What is a variable?','A labelled box that holds a value. name = "Sam" puts Sam in the box called name.']],
 run(el){const fb='# Greeting bot\nname = input("What is your name? ")\nprint("Hello, " + name + "! Nice to meet you.")';
  el.innerHTML=`<p class="say" style="margin:0 0 6px">1. Write your prompt</p><textarea class="field" id="up" rows="3" placeholder="Use your 4 parts: language, job, your level, explain."></textarea><div class="row" style="margin-top:8px"><button class="btn" id="get" style="flex:none">Get code from AI</button></div><p class="note" id="aim"></p>
  <p class="say">2. Run it and test it</p><div id="r3"></div><p class="say" id="m12"></p>`;
  const ta=runner($('#r3'),'# Your AI code will appear here',{input:1,ok:(r,src)=>{if(/input\(/.test(src)&&r.length>1){$('#m12').textContent='Tested and working. Try a different name to test again!';done('c6')}}});
  $('#get').onclick=async()=>{const p=$('#up').value.trim();if(p.length<15){$('#aim').textContent='Write a bit more. Which language? What should it do? Your level?';return}
   if(!K.canAI()){ta.value=fb;$('#aim').textContent=(K.live()?'Log in (free) to let the real AI write it. ':'')+'Here is the code an AI would typically give. Now press Run.';return}
   $('#aim').textContent='The AI is writing…';try{const r=await api('/ask',{kind:'code',lesson:K.lessonInfo(),question:p});K.setLeft(r);const m=r.answer.match(/```(?:python|py)?\s*\n([\s\S]*?)```/);ta.value=m?m[1].trim():fb;$('#aim').textContent=(r.answer.replace(/```[\s\S]*?```/,'').trim()||'Code is in the editor.')+'  Now press Run.'}catch(e){ta.value=fb;$('#aim').textContent=(e.code==='limit'?'You have used today\'s AI questions, ':'The AI was busy, ')+'so here is a typical answer. Press Run.'}}}}
]};
});
