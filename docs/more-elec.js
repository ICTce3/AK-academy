/* =====================================================================
   MORE ELECTRONICS LESSONS (5 extra per level)
   These are added AFTER the lessons in level0.js … level5.js.
   Same lesson parts as the level files (see level0.js for the list).
   Tip: write ’ (curly apostrophe) inside text so you never need \'.
   ===================================================================== */

/* ===================== VERY BASIC ===================== */
AK.addTopic('elec', 0, function (K) {
const {order, sort, match, flip, lab} = K;
return [

{id:'x0-e1', title:'What is electricity?', goal:'Tiny particles pushed around a loop. That’s all electricity is.',
 learn:[
  {pic:'wire', h:'Tiny particles on the move', p:'Inside every metal wire are tiny particles called <b>electrons</b>. When they all shuffle along the wire together, that flow is <b>electricity</b>.'},
  {pic:'battery', h:'The battery is the push', p:'A battery pushes the electrons around. The bigger the push (the <b>volts</b>), the harder they are pushed.'},
  {pic:'drop', h:'Like water in pipes', p:'Think of a water pipe: the pump is the battery, the water is the electricity, and a tap is the switch. No loop, no flow.'}],
 run(el){flip(el,[
  ['Electron','A tiny particle that moves through wires and carries electricity.','wire'],
  ['Voltage (V)','The push. A 9 V battery pushes harder than a 1.5 V one.','battery'],
  ['Current (A)','How much electricity flows. Like how much water comes out of a pipe.','drop'],
  ['Circuit','A complete loop from the battery, through the parts, and back.','loop'],
  ['Switch','A gap you can open or close. Closed = flowing. Open = stopped.','switch'],
  ['Conductor','A material electricity flows through easily, like copper.','plug']],'x0-e1')},
 life:[['house','Every socket in your home has electricity waiting to be used.'],['phone','Your phone charger pushes electricity into the battery.'],['car','Cars use a 12 V battery to start the engine.']],
 check:[['What is electricity?',['Tiny particles flowing through a wire','A kind of fire','Air inside the wire'],0,'Electrons flowing together.'],
        ['In the water-pipe picture, what is the battery?',['The pump','The water','The tap'],0,'It pushes everything round.']],
 chips:[['Can I see electrons?','No, they are far too small. We only see what they do: a bulb lighting, a motor spinning.']]},

{id:'x0-e2', title:'Safe or not safe?', goal:'Know which electricity is fine to play with and which is never OK.',
 safety:'<b>Never</b> touch wall sockets, mains cables or anything plugged into the wall for these projects. We only use small batteries and USB power.',
 learn:[
  {pic:'battery', h:'Small batteries: safe to learn with', p:'AA batteries, coin cells and USB power banks are low voltage. They are what we use in every project here.'},
  {pic:'warning', h:'The wall socket: never', p:'Mains power is around 120 V or 230 V, strong enough to hurt or kill. Only qualified electricians work on it.'},
  {pic:'drop', h:'Water and electricity don’t mix', p:'Water helps electricity flow where it shouldn’t, including through you. Keep drinks away and hands dry.'}],
 run(el){sort(el,{ask:'Is this OK for your projects?',bins:['Safe ✅','Never ⛔'],items:[
  ['Two AA batteries and an LED',0,'Low voltage: perfect for learning.','battery'],
  ['Poking a wire into a wall socket',1,'Mains power can kill. Never.','plug'],
  ['A USB power bank powering a Pico',0,'5 V from USB is safe.','phone'],
  ['Fixing a lamp while it’s plugged in',1,'Always unplug. Mains work is for adults and electricians.','bulb'],
  ['Using electronics with wet hands',1,'Dry hands, dry desk, always.','drop'],
  ['A coin cell in a small LED torch',0,'Safe, but keep coin cells away from little kids: they are dangerous if swallowed.','battery'],
  ['A battery that is hot, swollen or leaking',1,'Stop using it and tell an adult. Damaged batteries can catch fire.','fire']]},'x0-e2')},
 life:[['house','Electricians switch off the power before they work.'],['shield','Plugs have earth pins and fuses to keep you safe.'],['people','Grown-ups check kids’ projects before switching on.']],
 check:[['Which is safe for your projects?',['AA batteries','The wall socket','A plugged-in lamp'],0,'Low voltage only.'],
        ['A battery feels hot and looks puffy. What do you do?',['Stop using it and tell an adult','Keep using it','Press it flat'],0,'Swollen batteries can catch fire.']],
 chips:[['Why do small batteries not hurt?','Your skin resists electricity. A 1.5 V or 9 V push is too weak to get through, but mains power is strong enough.']]},

{id:'x0-e3', title:'Switches everywhere', goal:'A switch is just a gap you control. Spot the different kinds.',
 learn:[
  {pic:'switch', h:'Open or closed', p:'A switch has two metal parts. Pressed together, the loop is closed and power flows. Apart, it stops.'},
  {pic:'bulb', h:'Many shapes, one idea', p:'Light switches, buttons, slide switches on toys and even the door switch in a fridge all do the same job.'},
  {pic:'motion', h:'Some switch themselves', p:'A fridge light switches on when the door opens. A tilt switch turns on when something is tipped over. They are switches without fingers.'}],
 run(el){match(el,[
  ['Push button','A game controller','You press it, it springs back.'],
  ['Toggle (rocker) switch','A room light','Flick it and it stays.'],
  ['Slide switch','The on/off on a toy','Slide it from side to side.'],
  ['Door switch','The light in a fridge','The door presses it.'],
  ['Tilt switch','An alarm on a bike','It switches when tipped.'],
  ['Key switch','A car’s ignition','Only the right key works it.']],'x0-e3',{ask:'Tap a type of switch, then where you’d find it.'})},
 life:[['game','Every button on a game controller is a tiny switch.'],['car','Car doors switch the inside light on.'],['bell','A doorbell is a push button.']],
 check:[['When a switch is closed…',['Electricity flows','Electricity stops','The battery charges'],0,'Closed = complete loop.'],
        ['A fridge light comes on when the door opens. Why?',['A door switch closes the circuit','The light is magic','The fridge senses heat'],0,'A switch without fingers.']],
 chips:[['What does “closed” mean? It sounds like off!','It’s confusing! A closed switch means the metal touches and the loop is complete, so things are ON.']]},

{id:'x0-e4', title:'Where does power come from?', goal:'Batteries, the wall, the sun, USB. Know your power sources.',
 learn:[
  {pic:'battery', h:'Batteries store it', p:'A battery is a little chemical box. The chemicals slowly push electrons out until they run out.'},
  {pic:'sun', h:'Solar panels make it', p:'A solar panel turns sunlight straight into electricity. No sun, no power, unless you store it in a battery.'},
  {pic:'plug', h:'USB is the friendly one', p:'USB gives a steady 5 V. That’s why phones, Picos and little gadgets love it.'}],
 run(el){match(el,[
  ['AA battery','1.5 V','The standard small battery.'],
  ['USB port','5 V','Phones, Picos, power banks.'],
  ['Car battery','12 V','Starts the engine.'],
  ['Phone battery','About 3.7 V','A rechargeable lithium battery.'],
  ['Wall socket','120 V or 230 V (danger!)','Mains: adults and electricians only.']],'x0-e4',{ask:'Match the power source to its voltage (push).'})},
 life:[['sun','Garden lights charge from the sun all day.'],['phone','Power banks are batteries in a box with a USB socket.'],['car','Electric cars carry a giant battery pack.']],
 check:[['Which gives a steady 5 V?',['USB','A wall socket','The sun'],0,'USB is 5 V.'],
        ['Why do solar garden lights have a battery?',['To store power for the night','To make them heavier','The sun needs it'],0,'They store daytime sun for night time.']],
 chips:[['Are rechargeable batteries better?','For things you use a lot, yes: they save money and waste. Just use the right charger.']]},

{id:'x0-e5', title:'Project: buzzer doorbell', proj:true, goal:'Build a doorbell from a battery, a button and a buzzer.',
 learn:[
  {pic:'bell', h:'What we’re building', p:'Press the button and the buzzer sounds. Let go and it stops. It’s a complete doorbell!'},
  {pic:'list', h:'Parts', p:'A 2×AA battery holder (3 V), a push button, a small active buzzer (3–5 V) and 3 wires. Kits often have all of these.'},
  {pic:'loop', h:'One loop', p:'Battery + → button → buzzer + (the longer leg) → buzzer − → back to battery −. The button is the gap you control.'}],
 run(el){order(el,['Check the battery holder is switched off (or batteries out)','Wire battery + to one side of the button','Wire the other side of the button to the buzzer’s + leg','Wire the buzzer’s − leg back to battery −','Put the batteries in and press the button','Ding! Let go and it stops'],'x0-e5',{ask:'Tap the build steps in the right order.',ok:'That’s how real doorbells work: a button in the loop.'})},
 life:[['house','Wired doorbells are exactly this circuit, plus a transformer.'],['bell','Shop doors use a switch to beep when you walk in.'],['game','Quiz buzzers use one button per player.']],
 check:[['Which part is the gap you control?',['The button','The buzzer','The battery'],0,'Press = loop closed.'],
        ['The buzzer stays silent. What do you check first?',['Is every wire in a complete loop, and is the buzzer’s + leg towards battery +?','Buy a new house','Add more buttons'],0,'Follow the loop with your finger.']],
 chips:[['What is an “active” buzzer?','It has its own little beeper inside, so it beeps when you give it power. A “passive” buzzer needs a signal from a computer to make sound.']]}
];});

/* ===================== BASIC ===================== */
AK.addTopic('elec', 1, function (K) {
const {match, sort, lab, py} = K;
const RGB=v=>`rgb(${Math.round(v.r*2.55)},${Math.round(v.g*2.55)},${Math.round(v.b*2.55)})`;
return [

{id:'x1-e1', title:'Volts, amps and ohms', goal:'Three numbers that explain every circuit, using a water tank.',
 learn:[
  {pic:'battery', h:'Volts = push', p:'How hard the battery pushes. A taller water tank pushes water out harder.'},
  {pic:'drop', h:'Amps = flow', p:'How much electricity flows each second. Like litres of water per second.'},
  {pic:'resistor', h:'Ohms = squeeze', p:'Resistance slows the flow, like a narrow pipe. The rule is <b>amps = volts ÷ ohms</b> (Ohm’s law).'}],
 run(el){lab(el,{ask:'Change the push and the squeeze. Get about <b>20 mA</b> (0.020 A) flowing: perfect for an LED.',
  inputs:[{k:'v',label:'Push (volts)',min:1,max:9,step:1,val:9,unit:'V'},{k:'r',label:'Squeeze (ohms)',min:100,max:1000,step:50,val:100,unit:'Ω'}],
  calc:v=>{const a=v.v/v.r,ma=Math.round(a*1000);return {big:ma+' mA',sub:`${v.v} V ÷ ${v.r} Ω = ${a.toFixed(3)} A`,ok:ma>=15&&ma<=25,
   msg:ma>40?'<span class="no">Too much!</span> An LED would burn out. Add squeeze (more ohms) or less push.':ma>=15&&ma<=25?'<span class="ok">Just right!</span> About 20 mA: a happy, bright LED.':'A bit low. The LED would be dim.'}},
  pic:v=>{const ma=v.v/v.r*1000;return `<svg viewBox="0 0 300 200"><rect x="20" y="${170-v.v*15}" width="60" height="${v.v*15}" fill="#3a8fd9" opacity=".7"/><rect x="20" y="30" width="60" height="140" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M80 150H140" stroke="var(--ink)" stroke-width="${Math.max(3,24-v.r/50)}"/><path d="M140 150H260" stroke="#3a8fd9" stroke-width="${Math.min(22,2+ma/3)}" stroke-linecap="round"/><text x="150" y="120" font-size="14" font-weight="800" fill="var(--mute)">flow</text><text x="20" y="20" font-size="14" font-weight="800" fill="var(--mute)">push</text></svg>`}},'x1-e1')},
 life:[['phone','Chargers are designed to give exactly the right volts and amps.'],['bulb','LED lights have a resistor or driver to limit the flow.'],['meter','A multimeter measures all three numbers.']],
 check:[['What do volts measure?',['The push','The flow','The colour'],0,'Volts = push.'],
        ['More ohms (more squeeze) means…',['Less current flows','More current flows','Nothing changes'],0,'A narrower pipe lets less through.']],
 chips:[['Who was Ohm?','Georg Ohm, a German teacher who discovered the rule in 1827. The unit of resistance is named after him.']]},

{id:'x1-e2', title:'Resistor colour codes', goal:'Read the coloured stripes to know a resistor’s value.',
 learn:[
  {pic:'resistor', h:'Stripes are numbers', p:'Each colour means a digit: black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9.'},
  {pic:'list', h:'Read from the side away from gold', p:'First stripe = first digit, second = second digit, third = how many zeros to add. Gold at the end means ±5% accuracy.'},
  {pic:'magnifier', h:'Example', p:'Red, red, brown = 2, 2, one zero = <b>220 Ω</b>. The classic LED resistor.'}],
 run(el){match(el,[
  ['Brown, black, red','1,000 Ω (1 kΩ)','1, 0, two zeros.'],
  ['Red, red, brown','220 Ω','2, 2, one zero.'],
  ['Yellow, violet, orange','47,000 Ω (47 kΩ)','4, 7, three zeros.'],
  ['Brown, black, orange','10,000 Ω (10 kΩ)','1, 0, three zeros.'],
  ['Orange, orange, brown','330 Ω','3, 3, one zero.']],'x1-e2',{ask:'Match the stripes to the value.'})},
 life:[['factory','Factory machines and testers check every resistor value.'],['meter','When stripes are hard to see, measure it with a multimeter.'],['book','A popular memory trick: “Black Bears Rarely Offer Your Granny Big Violet Gloves Wisely”. Nice to keep handy.']],
 check:[['Brown, black, red is…',['1,000 Ω','10 Ω','102 Ω'],0,'1, 0, then two zeros.'],
        ['What does a gold stripe at the end mean?',['Accurate to ±5%','It’s expensive','It’s broken'],0,'The tolerance band.']],
 chips:[['Can’t I just measure it?','Yes! A multimeter on Ω gives the answer straight away. Reading stripes is quicker when you’re sorting a pile.']]},

{id:'x1-e3', title:'RGB LED: mix any colour', goal:'One LED with red, green and blue inside makes millions of colours.',
 learn:[
  {pic:'led', h:'Three LEDs in one', p:'An RGB LED has a tiny red, green and blue light inside, and 4 legs: one shared leg plus one for each colour.'},
  {pic:'sun', h:'Light mixes differently to paint', p:'Red + green light = yellow! All three at full = white. This is how every screen works.'},
  {pic:'clock', h:'Brightness with PWM', p:'Code dims each colour by flickering it fast, so you can mix any shade.'}],
 run(el){lab(el,{ask:'Mix the light. Make <b>yellow</b> (hint: no blue).',
  inputs:[{k:'r',label:'Red',min:0,max:100,step:10,val:0,unit:'%'},{k:'g',label:'Green',min:0,max:100,step:10,val:0,unit:'%'},{k:'b',label:'Blue',min:0,max:100,step:10,val:100,unit:'%'}],
  calc:v=>{const y=v.r>=80&&v.g>=70&&v.b<=20;return {big:y?'Yellow!':v.r+v.g+v.b===0?'Off':v.r>=80&&v.g>=80&&v.b>=80?'White':'Mixing…',ok:y,
   msg:y?'<span class="ok">Yellow!</span> Red and green light together look yellow. Try white next: all three up.':'Keep sliding.'}},
  pic:v=>`<svg viewBox="0 0 300 200"><circle cx="150" cy="95" r="${30+(v.r+v.g+v.b)/7}" fill="${RGB(v)}" opacity=".45"/><circle cx="150" cy="95" r="34" fill="${RGB(v)}" stroke="var(--ink)" stroke-width="3"/><path d="M135 130v50M145 130v60M155 130v55M165 130v50" stroke="var(--ink)" stroke-width="4"/></svg>`},'x1-e3')},
 life:[['tv','Every pixel on your TV is a tiny red, green and blue light.'],['house','Colour-changing smart bulbs use RGB LEDs.'],['game','Gaming keyboards glow in rainbow colours this way.']],
 check:[['Red light + green light looks…',['Yellow','Brown','Blue'],0,'Light adds up differently to paint.'],
        ['How many legs does a common RGB LED have?',['4','2','10'],0,'One shared plus one per colour.']],
 chips:[['Why not just mix paint colours?','Paint absorbs light, so mixing makes it darker. Light adds together, so mixing makes it brighter.']]},

{id:'x1-e4', title:'Inputs and outputs', goal:'Every gadget senses something (input) and does something (output).',
 learn:[
  {pic:'sensor', h:'Inputs: the gadget notices', p:'Buttons, sensors and microphones bring information IN.'},
  {pic:'bulb', h:'Outputs: the gadget acts', p:'Lights, buzzers, motors and screens send something OUT into the world.'},
  {pic:'chip', h:'The brain in the middle', p:'A microcontroller like the Pico reads the inputs and decides what the outputs do.'}],
 run(el){sort(el,{ask:'Input or output?',bins:['Input (senses)','Output (acts)'],items:[
  ['Push button',0,'You press it, the gadget notices.','switch'],['LED',1,'It gives out light.','led'],['Light sensor',0,'It measures brightness.','sun'],
  ['Buzzer',1,'It makes sound.','speaker'],['Thermometer',0,'It measures temperature.','thermo'],['Motor',1,'It moves things.','fan'],
  ['Microphone',0,'It listens.','speaker'],['Screen',1,'It shows information.','tv']]},'x1-e4')},
 life:[['house','A thermostat: temperature in, heating on/off out.'],['car','Parking sensors: distance in, beeps out.'],['phone','Touchscreen in, picture out.']],
 check:[['Which is an input?',['A button','A motor','A buzzer'],0,'It brings information in.'],
        ['A night light senses darkness and turns on. The light sensor is the…',['Input','Output','Battery'],0,'It notices the dark.']],
 chips:[['Can something be both?','Yes. A touchscreen is an input (touch) and an output (picture) at the same time.']]},

{id:'x1-e5', title:'Project: traffic light', proj:true, goal:'Program red, yellow and green LEDs to work like a real traffic light.',
 learn:[
  {pic:'car', h:'The pattern', p:'Green for go, yellow for “get ready to stop”, red for stop. Then back to green.'},
  {pic:'pico', h:'Three pins, three lights', p:'Red on <b>GP15</b>, yellow on <b>GP14</b>, green on <b>GP13</b>. Each LED has its own 220 Ω resistor.'},
  {pic:'clock', h:'Timing', p:'Each light stays on for a while using <code>time.sleep()</code>. Change the numbers to change the timing.'}],
 run(el){py(el,`from machine import Pin
import time

red = Pin(15, Pin.OUT)
yellow = Pin(14, Pin.OUT)
green = Pin(13, Pin.OUT)

for cycle in range(2):      # run the pattern 2 times
    green.on()
    time.sleep(2)           # go!
    green.off()

    yellow.on()
    time.sleep(1)           # get ready to stop
    yellow.off()

    red.on()
    time.sleep(2)           # stop
    red.off()

print("Traffic light done")`,{id:'x1-e5',board:[{pin:'15',type:'led',color:'#ff3b30',label:'Red'},{pin:'14',type:'led',color:'#ffcc00',label:'Yellow'},{pin:'13',type:'led',color:'#34c759',label:'Green'}],
  check:r=>K.ons(r,'13')>=3&&K.ons(r,'15')>=3?true:'Press Run and watch. Challenge: make it run 3 cycles instead of 2.',
  ok:'Three full cycles. Real traffic lights are just this, plus sensors and a lot of safety checks.'})},
 life:[['car','Real traffic lights follow a fixed pattern or react to sensors under the road.'],['people','Pedestrian crossings add a button: an input!'],['factory','Machines use tower lights: green running, yellow warning, red stopped.']],
 check:[['How do you make the green light last longer?',['Make the number in its time.sleep() bigger','Use a bigger resistor','Add more batteries'],0,'More seconds of sleep = longer on.'],
        ['Why does each LED have its own resistor?',['Each LED needs its own current limit','To make it look nice','They don’t need one'],0,'One resistor per LED keeps them all safe.']],
 chips:[['Can I add a crossing button?','Yes! Add a button on another pin and use <code>if button.value():</code> to start the red light early. Ask Ask AK to help.']]}
];});

/* ===================== INTERMEDIATE ===================== */
AK.addTopic('elec', 2, function (K) {
const {match, sort, lab, flip, py} = K;
return [

{id:'x2-e1', title:'Measuring temperature', goal:'A thermistor changes with heat. Code turns that into degrees.',
 learn:[
  {pic:'thermo', h:'A resistor that feels heat', p:'A <b>thermistor</b> changes its resistance when it warms up. The common kind (NTC) lets <i>more</i> through when hot.'},
  {pic:'chip', h:'The Pico reads a number', p:'The Pico measures the voltage and gets a number. A formula (or a table) turns that number into °C.'},
  {pic:'chart', h:'Ready-made sensors', p:'Sensors like the DS18B20 or DHT22 do the maths for you and send degrees directly.'}],
 run(el){lab(el,{ask:'Slide the temperature. When should the fan switch on? Set the room to <b>above 26 °C</b>.',
  inputs:[{k:'t',label:'Room temperature',min:10,max:40,step:1,val:20,unit:'°C'}],
  calc:v=>{const raw=Math.round(65535*(0.2+v.t/60));const fan=v.t>26;return {big:v.t+' °C',sub:`The Pico reads about <b>${raw}</b>. The code turns that into °C.`,ok:fan,
   msg:fan?'<span class="ok">Fan on!</span> Code: <code>if temp > 26: fan.on()</code>':'Fan off. Warm the room up.'}},
  pic:v=>`<svg viewBox="0 0 300 200"><rect x="40" y="20" width="24" height="140" rx="12" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/><rect x="46" y="${150-v.t*3.2}" width="12" height="${v.t*3.2}" fill="#e4572e"/><circle cx="52" cy="168" r="18" fill="#e4572e" stroke="var(--ink)" stroke-width="3"/><g transform="translate(200 100)"><g style="transform-origin:0 0;animation:${v.t>26?'spin .6s linear infinite':'none'}"><path d="M0 0C10-30 30-30 30-20 30-10 10-5 0 0M0 0C30 10 30 30 20 30 10 30 5 10 0 0M0 0C-10 30-30 30-30 20-30 10-10 5 0 0M0 0C-30-10-30-30-20-30-10-30-5-10 0 0" fill="${v.t>26?'#0f8b8d':'var(--mute)'}"/></g><circle r="6" fill="var(--ink)"/></g><style>@keyframes spin{to{transform:rotate(360deg)}}</style></svg>`},'x2-e1')},
 life:[['thermo','Thermostats switch heating and cooling on temperature.'],['phone','Phones slow down when their thermistor says they are too hot.'],['car','Car engines have temperature sensors to protect them.']],
 check:[['An NTC thermistor gets hot. Its resistance goes…',['Down','Up','Stays the same'],0,'NTC = Negative Temperature Coefficient: hotter, lower.'],
        ['What does the code do with the sensor number?',['Turns it into °C and decides what to do','Throws it away','Prints it in red'],0,'Number → degrees → decision.']],
 chips:[['Which temperature sensor should I buy?','For beginners the DS18B20 (waterproof versions exist) or a DHT22 (also measures humidity). Both have lots of free examples.']]},

{id:'x2-e2', title:'Servo motors: move to an angle', goal:'A servo turns to an exact angle and holds it. Great for robot arms.',
 learn:[
  {pic:'gear', h:'Motor + gears + brain', p:'A servo has a small motor, gears and a tiny circuit inside that checks its position.'},
  {pic:'clock', h:'Pulses set the angle', p:'Every 20 ms the Pico sends a pulse. About <b>1 ms</b> = 0°, <b>1.5 ms</b> = 90°, <b>2 ms</b> = 180°.'},
  {pic:'battery', h:'Give it its own power', p:'Servos can pull a lot of current. Power them from a separate 5 V supply and join the grounds (−).'}],
 run(el){lab(el,{ask:'Change the pulse length. Point the arm straight up (<b>90°</b>).',
  inputs:[{k:'p',label:'Pulse length',min:1,max:2,step:0.1,val:1,unit:'ms',fmt:x=>x.toFixed(1)}],
  calc:v=>{const a=Math.round((v.p-1)*180);return {big:a+'°',sub:`A ${v.p.toFixed(1)} ms pulse, sent 50 times a second.`,ok:a===90,msg:a===90?'<span class="ok">Straight up!</span> 1.5 ms = 90°.':'Keep sliding.'}},
  pic:v=>{const a=(v.p-1)*180,rad=Math.PI*(1-a/180),x=150+90*Math.cos(rad),y=160-90*Math.sin(rad);return `<svg viewBox="0 0 300 200"><rect x="110" y="160" width="80" height="30" rx="6" fill="#3a5bd9"/><path d="M60 160A90 90 0 0 1 240 160" fill="none" stroke="var(--line)" stroke-width="3" stroke-dasharray="6 6"/><line x1="150" y1="160" x2="${x}" y2="${y}" stroke="var(--ink)" stroke-width="12" stroke-linecap="round"/><circle cx="150" cy="160" r="12" fill="var(--kit)" stroke="var(--ink)" stroke-width="3"/></svg>`}},'x2-e2')},
 life:[['robot','Robot arms use servos in every joint.'],['car','Remote-control cars steer with a servo.'],['house','Smart blinds and pet feeders use servos to open and close.']],
 check:[['A 1.5 ms pulse moves a standard servo to…',['90°','0°','180°'],0,'Middle pulse, middle angle.'],
        ['Why give servos their own power?',['They can pull more current than the Pico can give','They need 230 V','To make them quiet'],0,'And always connect the grounds together.']],
 chips:[['What is the difference between a servo and a normal motor?','A normal motor just spins. A servo goes to an exact angle and holds it there.']]},

{id:'x2-e3', title:'Watts: how hungry is it?', goal:'Watts = volts × amps. Use it to compare gadgets and pick power supplies.',
 learn:[
  {pic:'bulb', h:'Power is volts × amps', p:'A 5 V gadget using 2 A takes <b>10 W</b>. Watts tell you how hungry something is.'},
  {pic:'plug', h:'Pick a big enough supply', p:'Your power supply must give at least as many watts (and amps) as everything connected needs, plus some spare.'},
  {pic:'fire', h:'Watts become heat', p:'Most of the power in a resistor or a busy chip ends up as heat. Hungry parts need cooling.'}],
 run(el){lab(el,{ask:'Your project: a Pico, a fan and some LEDs on <b>5 V</b>. Find the current your power supply must give.',
  inputs:[{k:'f',label:'Fan current',min:0,max:1000,step:50,val:300,unit:'mA'},{k:'l',label:'Number of LEDs (20 mA each)',min:0,max:20,step:1,val:5},{k:'s',label:'Your supply can give',min:0.5,max:3,step:0.5,val:0.5,unit:'A'}],
  calc:v=>{const ma=50+v.f+v.l*20,w=5*ma/1000,ok=v.s*1000>=ma*1.2;return {big:(ma/1000).toFixed(2)+' A · '+w.toFixed(1)+' W',sub:`Pico about 50 mA + fan ${v.f} mA + LEDs ${v.l*20} mA = ${ma} mA. Watts = 5 V × ${(ma/1000).toFixed(2)} A.`,ok,
   msg:ok?'<span class="ok">Good choice.</span> Your supply has some spare (at least 20%).':'<span class="no">Too small.</span> The supply would struggle or switch off. Pick a bigger one.'}}},'x2-e3')},
 life:[['bulb','A 10 W LED bulb gives the same light as an old 60 W bulb.'],['phone','Fast chargers say their watts on the label: 20 W, 65 W…'],['house','Your electricity bill counts watts × hours (kWh).']],
 check:[['5 V × 2 A = ?',['10 W','7 W','2.5 W'],0,'Volts × amps.'],
        ['Your project needs 1.5 A. Which supply?',['2 A','1 A','0.5 A'],0,'Always a bit more than you need.']],
 chips:[['What is a kWh?','A kilowatt-hour: 1,000 watts for 1 hour. It’s how your electricity company counts what you use.']]},

{id:'x2-e4', title:'Screens for your projects', goal:'Show numbers and messages with a little display.',
 learn:[
  {pic:'tv', h:'Your gadget can talk back', p:'A tiny screen can show the temperature, a score or a message. No computer needed.'},
  {pic:'wire', h:'Only 4 wires', p:'Many small screens use <b>I2C</b>: power, ground and two data wires. The Pico sends text, the screen shows it.'},
  {pic:'book', h:'Use a library', p:'Someone has already written the code to drive the screen. You just say <code>show("Hello")</code>.'}],
 run(el){flip(el,[
  ['7-segment display','Shows numbers with 7 little bars. Clocks and microwaves.','clock'],
  ['16×2 LCD','Two lines of 16 letters. Printers and old vending machines.','list'],
  ['OLED (0.96 inch)','Tiny, sharp and bright. Great for small gadgets.','tv'],
  ['E-paper','Keeps its picture with no power. E-readers and shelf price tags.','book'],
  ['LED matrix','A grid of LEDs for scrolling messages and simple pictures.','led'],
  ['TFT colour screen','Full colour pictures, like a mini phone screen.','phone']],'x2-e4')},
 life:[['clock','Alarm clocks use 7-segment displays.'],['cart','Shops use e-paper price labels they can change remotely.'],['thermo','Smart thermostats have small colour screens.']],
 check:[['Which screen keeps its picture with no power?',['E-paper','OLED','LED matrix'],0,'That’s why e-readers last weeks.'],
        ['How many wires does a typical I2C screen need?',['4','12','1'],0,'Power, ground and two data wires.']],
 chips:[['Which screen should I start with?','A 0.96" I2C OLED. It’s cheap, needs 4 wires and has great MicroPython libraries.']]},

{id:'x2-e5', title:'Project: automatic night light', proj:true, goal:'A light sensor switches an LED on when it gets dark, by itself.',
 learn:[
  {pic:'moon', h:'The goal', p:'When the room gets dark, the light comes on. When it’s bright again, it goes off. No switch needed.'},
  {pic:'sensor', h:'The sensor', p:'A light sensor on <b>GP26</b> gives a big number when bright and a small number when dark.'},
  {pic:'branch', h:'The rule', p:'<code>if light < DARK: lamp.on()</code> else <code>lamp.off()</code>. Change <code>DARK</code> to make it more or less sensitive.'}],
 run(el){py(el,`from machine import Pin, ADC
import time

light = ADC(26)            # light sensor on GP26
lamp = Pin(15, Pin.OUT)    # the night light

DARK = 15000               # below this, it is dark

for i in range(10):
    level = light.read_u16()
    if level < DARK:
        lamp.on()
        print(level, "dark -> lamp ON")
    else:
        lamp.off()
        print(level, "bright -> lamp off")
    time.sleep(1)`,{id:'x2-e5',board:[{pin:'26',type:'sensor',label:'Light sensor'},{pin:'15',type:'led',color:'#ffd23f',label:'Night light'}],
  scenarios:[{name:'Sunny afternoon',sensors:{'26':58000}},{name:'Sunset',sensors:{'26':[[0,52000],[2,36000],[4,20000],[6,9000],[8,3000]]}},{name:'Middle of the night',sensors:{'26':2000}}],
  check:r=>K.ons(r,'15')>=1?true:'It’s bright, so the lamp stays off. Pick “Sunset” in the menu and press Run again.',
  ok:'The lamp switched itself on as the sun went down. That’s a real automatic night light.'})},
 life:[['moon','Street lights switch on at dusk with a light sensor.'],['phone','Your phone dims the screen in a dark room.'],['house','Garden lights turn on by themselves at night.']],
 check:[['What makes the lamp turn on?',['The light level drops below DARK','A timer','Someone presses a button'],0,'Sense, then decide.'],
        ['The lamp turns on too early, while it’s still quite bright. What do you change?',['Make DARK a smaller number','Make DARK bigger','Remove the sensor'],0,'A smaller DARK means it has to be darker first.']],
 chips:[['Which light sensor do I need?','A cheap LDR (light dependent resistor) with a 10 kΩ resistor, or a small light sensor module. Both connect to an analog pin like GP26.']]}
];});

/* ===================== ADVANCED ===================== */
AK.addTopic('elec', 3, function (K) {
const {match, sort, lab, order, flip} = K;
return [

{id:'x3-e1', title:'Diodes: one-way valves', goal:'Diodes let electricity flow one way only. They protect circuits.',
 learn:[
  {pic:'chip', h:'A one-way door', p:'Current can flow from the <b>anode</b> to the <b>cathode</b> (the end with the stripe), but not back. An LED is a diode that glows.'},
  {pic:'shield', h:'Reverse protection', p:'Put a diode in series with the battery, and if someone connects it backwards, nothing gets damaged.'},
  {pic:'fan', h:'Motor kickback', p:'A diode across a motor or relay coil soaks up the voltage spike when it switches off.'}],
 run(el){match(el,[
  ['Normal diode (1N4007)','Stops damage from a battery put in backwards','The workhorse.'],
  ['LED','Lights up when current flows the right way','A diode that glows.'],
  ['Zener diode','Holds a steady voltage','Used as a simple voltage reference.'],
  ['Schottky diode','Fast, with a small voltage loss','Great in power supplies and solar.'],
  ['Flyback diode','Protects against motor and relay spikes','Placed across the coil.']],'x3-e1',{ask:'Match the diode to its job.'})},
 life:[['phone','Chargers use diodes to turn AC into DC.'],['sun','Solar panels have diodes so batteries don’t drain back at night.'],['car','Cars use diodes all over to protect electronics.']],
 check:[['Which end of a diode is marked with a stripe?',['The cathode (−)','The anode (+)','Neither'],0,'Current flows towards the stripe.'],
        ['Why put a diode across a relay coil?',['To soak up the spike when it switches off','To make it louder','To make it faster'],0,'The flyback diode.']],
 chips:[['Do diodes waste power?','A little. A normal diode drops about 0.7 V. A Schottky drops about 0.3 V, which is why it’s used when every volt counts.']]},

{id:'x3-e2', title:'Voltage regulators', goal:'A regulator turns a messy or high voltage into a steady one.',
 learn:[
  {pic:'battery', h:'Steady power', p:'Batteries drop as they run down. Chips like a steady voltage, such as exactly 3.3 V or 5 V.'},
  {pic:'fire', h:'Linear: simple but hot', p:'A linear regulator (like the 7805) burns off the extra voltage as heat. Heat = (input − output) × current.'},
  {pic:'gear', h:'Switching: efficient', p:'A switching (buck) regulator flicks on and off very fast and wastes much less. Most chargers use them.'}],
 run(el){lab(el,{ask:'A linear regulator gives 5 V at 0.5 A. Find an input voltage where the heat stays <b>under 2 W</b> (no big heatsink needed).',
  inputs:[{k:'v',label:'Input voltage',min:6,max:24,step:1,val:24,unit:'V'}],
  calc:v=>{const h=(v.v-5)*0.5;return {big:h.toFixed(1)+' W of heat',sub:`(${v.v} V − 5 V) × 0.5 A = ${h.toFixed(1)} W`,ok:h<2,
   msg:h<2?'<span class="ok">Cool enough.</span> Keep the input just a bit above the output.':h>5?'<span class="no">Way too hot!</span> It would burn your finger and shut down. Use a switching regulator for big drops.':'Warm. You’d need a heatsink.'}},
  pic:v=>{const h=(v.v-5)*0.5;return `<svg viewBox="0 0 300 200"><rect x="110" y="70" width="80" height="80" rx="6" fill="#333"/><rect x="100" y="40" width="100" height="34" rx="4" fill="#aaa"/><path d="M125 150v40M150 150v40M175 150v40" stroke="#aaa" stroke-width="6"/>${h>2?`<path d="M120 30c-10-10 10-14 0-26M150 30c-10-10 10-14 0-26M180 30c-10-10 10-14 0-26" stroke="#e4572e" stroke-width="${Math.min(6,h)}" fill="none" opacity="${Math.min(1,h/6)}"/>`:''}<text x="150" y="118" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">7805</text></svg>`}},'x3-e2')},
 life:[['pico','The Pico has its own regulator to make 3.3 V from USB.'],['phone','Phone chargers are switching regulators.'],['car','Car USB adapters turn 12 V into 5 V.']],
 check:[['A linear regulator turns 12 V into 5 V at 1 A. How much heat?',['7 W','5 W','12 W'],0,'(12 − 5) × 1 = 7 W. Hot!'],
        ['Why are switching regulators popular?',['They waste much less power','They are bigger','They need no parts'],0,'Efficient = cool and long battery life.']],
 chips:[['Which regulator for a Pico project on batteries?','A small buck (switching) module, or just feed 3 AA batteries into the Pico’s VSYS pin: its own regulator handles it.']]},

{id:'x3-e3', title:'Reading a datasheet', goal:'Every part has a datasheet. Learn where to find the important numbers.',
 learn:[
  {pic:'book', h:'The part’s instruction manual', p:'Search the part number + “datasheet”. It tells you what the part can do, and what will destroy it.'},
  {pic:'warning', h:'Absolute maximum ratings', p:'Go past these and the part may die. Never design right at the limit.'},
  {pic:'chart', h:'Pinout and typical values', p:'The pinout drawing shows which leg is which. “Typical” values show how it behaves normally.'}],
 run(el){match(el,[
  ['Absolute maximum ratings','The limits that destroy the part','Stay well below.'],
  ['Pinout / pin description','Which leg is which','Check before you wire!'],
  ['Recommended operating conditions','Where it works best','Design for these.'],
  ['Typical application circuit','A ready-made example circuit','Copy it to start.'],
  ['Package / mechanical drawing','Its size and shape','For designing the board.']],'x3-e3',{ask:'Match the datasheet section to what it tells you.'})},
 life:[['factory','Engineers read datasheets every day to pick parts.'],['robot','AI can summarise a datasheet, but check the numbers yourself.'],['magnifier','Test engineers set test limits from datasheet values.']],
 check:[['A chip’s absolute max is 6 V. You plan to run it at 5.9 V. Good idea?',['No, stay well below the max','Yes, it’s below 6','Only on Tuesdays'],0,'Design to the recommended conditions.'],
        ['Where do you find which leg is which?',['The pinout','The price list','The package colour'],0,'Always check the pinout.']],
 chips:[['Can AI read datasheets for me?','It can summarise one and find sections fast. But double-check any number you rely on: AI sometimes mixes up parts.']]},

{id:'x3-e4', title:'Wires: thick or thin?', goal:'More current needs thicker wire. Pick the right one so it doesn’t get hot.',
 learn:[
  {pic:'wire', h:'Thin wire = more squeeze', p:'Thin wire has more resistance. Push too much current through and it heats up, like a toaster.'},
  {pic:'list', h:'Wire sizes (AWG)', p:'In AWG, a <b>smaller</b> number means a <b>thicker</b> wire. 22 AWG suits signals; 12 AWG suits big currents.'},
  {pic:'plug', h:'Solid or stranded', p:'Solid wire is stiff, good for breadboards. Stranded wire bends many times without breaking, good for things that move.'}],
 run(el){sort(el,{ask:'Thin hook-up wire or thick power wire?',bins:['Thin wire is fine','Needs thick wire'],items:[
  ['A button to a Pico pin',0,'Tiny signal current.','switch'],['A 20 A car fridge',1,'Big current needs thick wire.','car'],['An LED with resistor',0,'About 20 mA.','led'],
  ['A battery to a 10 A motor controller',1,'Thick, short wires.','fan'],['A sensor’s data wire',0,'Signals need very little.','sensor'],['Solar panel to battery (15 A)',1,'Thin wire wastes power as heat.','sun']]},'x3-e4')},
 life:[['house','Ovens use much thicker cables than lamps.'],['car','Jump leads are thick because starting a car takes hundreds of amps.'],['factory','Factories size every cable to the current it carries.']],
 check:[['Which is thicker: 12 AWG or 22 AWG?',['12 AWG','22 AWG','The same'],0,'Smaller number = thicker.'],
        ['A wire gets hot. What’s the likely reason?',['It’s too thin for the current','It’s the wrong colour','It’s too short'],0,'Use thicker wire.']],
 chips:[['Does wire colour matter?','Electrically no, but colour helps people. Red for +, black for −, and stick to your own colour rules.']]},

{id:'x3-e5', title:'Project: fix the dead torch', proj:true, goal:'A torch won’t light. Find the fault like a technician, step by step.',
 learn:[
  {pic:'magnifier', h:'Don’t guess. Test.', p:'Technicians follow the power from the source to the load, checking each step with a meter.'},
  {pic:'meter', h:'Easy checks first', p:'Check the batteries first (cheap and common), then the switch, then the bulb, then the wires.'},
  {pic:'clipboard', h:'Write it down', p:'Note each measurement. If you get stuck, the notes show exactly where the power disappears.'}],
 run(el){order(el,['Look: batteries in the right way? Any corrosion or broken parts?','Measure the batteries: 2×AA should be about 3 V','Measure across the switch while pressed: about 0 V means it’s closing','Measure at the bulb: is 3 V arriving there?','3 V arrives but no light: the bulb (LED) is faulty, so replace it','Test the torch and write down what was wrong'],'x3-e5',{ask:'Put the fault-finding steps in a sensible order.',ok:'Look → source → switch → load → fix → record. That works on almost any fault.'})},
 life:[['factory','Repair technicians use this method on circuit boards.'],['car','Mechanics trace electrical faults the same way.'],['house','Electricians find faults by following the power.']],
 check:[['Why check the batteries first?',['They are the most common and easiest fault','They are the most expensive part','The manual says so'],0,'Easy and likely first.'],
        ['3 V reaches the bulb but it doesn’t light. Fault?',['The bulb (LED)','The batteries','The switch'],0,'Power arrives, nothing happens: it’s the load.']],
 chips:[['What if I don’t have a meter?','Swap in known-good parts one at a time: new batteries, then a known-good bulb. A cheap multimeter makes it much quicker though.']]}
];});

/* ===================== VERY ADVANCED ===================== */
AK.addTopic('elec', 4, function (K) {
const {match, sort, lab, flip, py} = K;
return [

{id:'x4-e1', title:'How chips talk: I2C, SPI, UART', goal:'Three common ways chips send data to each other.',
 learn:[
  {pic:'wire', h:'UART: two people chatting', p:'Two wires: one to talk (TX), one to listen (RX). GPS modules and the Pico’s USB serial use it.'},
  {pic:'people', h:'I2C: one bus, many friends', p:'Two shared wires (SDA data, SCL clock). Each part has an address, like a house number. Great for many sensors.'},
  {pic:'clock', h:'SPI: the fast lane', p:'Four wires and very fast. Used for screens and SD cards.'}],
 run(el){match(el,[
  ['UART','TX and RX: 2 wires, point to point','Like a phone call.'],
  ['I2C','SDA and SCL: many parts, each with an address','Like houses on one street.'],
  ['SPI','4 wires and very fast','Screens and memory cards.'],
  ['USB','Plug and play, also carries power','Your Pico to your computer.'],
  ['1-Wire','Data on a single wire','DS18B20 temperature sensors.']],'x4-e1',{ask:'Match the connection to its description.'})},
 life:[['phone','Inside a phone, sensors talk over I2C and the screen over a fast bus.'],['car','Cars use CAN bus so dozens of computers can talk.'],['factory','Testers check these buses on every board.']],
 check:[['Which uses addresses so many parts share two wires?',['I2C','UART','A battery'],0,'Like house numbers on one street.'],
        ['You need a fast colour screen. Which bus?',['SPI','1-Wire','UART'],0,'SPI is the fast lane.']],
 chips:[['What is a “clock” wire?','It ticks to tell the other chip when to read each bit, so both sides stay in step.']]},

{id:'x4-e2', title:'Lithium batteries: power with care', goal:'Lithium batteries hold lots of energy. Handle and charge them correctly.',
 safety:'Damaged, swollen or overheating lithium batteries can catch fire. Never puncture, crush or short them, and always use a proper charger.',
 learn:[
  {pic:'battery', h:'Lots of energy in a small space', p:'One lithium cell is about 3.7 V and can power a gadget for hours. That’s why phones and drones use them.'},
  {pic:'shield', h:'Always use protection', p:'Use cells with a protection circuit and a proper charger module (like a TP4056 board). Never charge them like AA batteries.'},
  {pic:'fire', h:'Warning signs', p:'Puffy, hot, smelly or damaged? Stop. Put it somewhere it can’t burn anything and recycle it properly.'}],
 run(el){sort(el,{ask:'Safe or unsafe?',bins:['Safe ✅','Unsafe ⛔'],items:[
  ['Charging with a proper lithium charger module',0,'It stops at the right voltage.','plug'],['Charging a swollen battery',1,'Never. Recycle it.','fire'],
  ['Using a cell with a protection circuit',0,'It cuts off if something goes wrong.','shield'],['Touching both terminals with a metal screwdriver',1,'A short circuit can make it very hot, very fast.','warning'],
  ['Storing spare cells in a case, terminals covered',0,'No chance of shorts.','box'],['Throwing old batteries in the bin',1,'Take them to a battery recycling point.','house']]},'x4-e2')},
 life:[['phone','Phones have a battery management chip watching every cell.'],['car','Electric cars have cooling and protection for thousands of cells.'],['cart','Shops have battery recycling boxes.']],
 check:[['A lithium battery is puffy. What do you do?',['Stop using it and recycle it safely','Charge it more','Press it flat'],0,'Swelling means damage.'],
        ['What does a protection circuit do?',['Cuts power if something goes wrong','Makes it last forever','Makes it lighter'],0,'It stops over-charge, over-discharge and shorts.']],
 chips:[['What is a 18650?','A popular lithium cell size: 18 mm wide, 65 mm long. Used in torches, laptops and some electric cars.']]},

{id:'x4-e3', title:'Solar power: size your system', goal:'Work out how big a panel and battery you need to run a gadget all day and night.',
 learn:[
  {pic:'sun', h:'Energy in = energy out', p:'Over a day, the panel must collect at least as much energy as your gadget uses, plus extra for cloudy days.'},
  {pic:'clock', h:'Sun hours', p:'Most places get around 3–5 “full sun hours” a day. A 10 W panel in 4 sun hours collects about 40 Wh.'},
  {pic:'battery', h:'Battery for the night', p:'The battery stores energy for the dark hours. Wh = watts × hours.'}],
 run(el){lab(el,{ask:'Your weather station uses <b>1 W</b> all day (24 h). Choose a panel so you collect at least <b>30% more</b> than you use.',
  inputs:[{k:'p',label:'Panel size',min:1,max:20,step:1,val:3,unit:'W'},{k:'h',label:'Sun hours per day',min:2,max:6,step:1,val:4,unit:'h'}],
  calc:v=>{const use=24,inn=v.p*v.h*0.8,ok=inn>=use*1.3;return {big:`${inn.toFixed(0)} Wh in · ${use} Wh used`,sub:`Panel ${v.p} W × ${v.h} h × 80% (real-life losses) = ${inn.toFixed(1)} Wh per day.`,ok,
   msg:ok?'<span class="ok">That works!</span> Spare energy for cloudy days.':'<span class="no">Not enough.</span> The battery would slowly run flat. Bigger panel?'}}},'x4-e3')},
 life:[['sun','Remote weather stations and road signs run on solar.'],['house','Home solar systems are sized exactly like this.'],['phone','Solar power banks: small panel, slow charging.']],
 check:[['Your gadget uses 2 W for 24 h. How much energy per day?',['48 Wh','26 Wh','2 Wh'],0,'2 W × 24 h.'],
        ['Why add 30% or more extra?',['Cloudy days and losses','To look good','Panels get bigger'],0,'Real life is never perfect.']],
 chips:[['Do I need a charge controller?','Yes. It sits between panel and battery, charges safely and stops the battery draining back at night.']]},

{id:'x4-e4', title:'Noise and interference', goal:'Why gadgets misbehave near motors, and the simple fixes.',
 learn:[
  {pic:'fan', h:'Motors are noisy', p:'Motors and relays make electrical “noise”: little spikes that can confuse sensors or reset a Pico.'},
  {pic:'cap', h:'Capacitors calm it down', p:'A small capacitor (100 nF) right next to each chip’s power pins soaks up noise. It’s called a decoupling capacitor.'},
  {pic:'wire', h:'Wiring matters', p:'Keep power wires short, twist motor wires together and keep signal wires away from motor wires.'}],
 run(el){sort(el,{ask:'Does this help or make the noise worse?',bins:['Helps 👍','Makes it worse 👎'],items:[
  ['100 nF capacitor next to each chip',0,'The classic decoupling fix.','cap'],['Long, loopy power wires',1,'Long loops pick up noise like an antenna.','wire'],
  ['Separate power supply for the motors',0,'Keeps the noise away from the brain.','battery'],['Sensor wire tied next to motor wires',1,'Keep signals away from motor wires.','sensor'],
  ['Diode across the motor',0,'Soaks up switch-off spikes.','shield'],['Twisting the two motor wires together',0,'Cancels out a lot of noise.','loop']]},'x4-e4')},
 life:[['tv','Old TVs buzzed when the vacuum cleaner was on.'],['car','Cars need strict noise control: so many electronics near a big engine.'],['factory','Products must pass EMC tests before they can be sold.']],
 check:[['Your Pico resets whenever the motor starts. First fix to try?',['Separate motor power and decoupling capacitors','A bigger LED','Slower code'],0,'Keep noise away from the brain.'],
        ['Where does a decoupling capacitor go?',['Right next to the chip’s power pins','At the far end of the board','Inside the battery'],0,'Closer is better.']],
 chips:[['What is EMC?','Electromagnetic compatibility: making sure a product doesn’t send out too much noise and isn’t upset by noise from others.']]},

{id:'x4-e5', title:'Project: overheating alarm', proj:true, goal:'Watch a temperature sensor and sound an alarm if it gets too hot.',
 learn:[
  {pic:'thermo', h:'The job', p:'Machines, server cupboards and 3D printers can overheat. This gadget watches and warns.'},
  {pic:'chip', h:'The parts', p:'Temperature sensor on <b>GP26</b>, a green “OK” LED on <b>GP14</b>, a red LED on <b>GP15</b> and a buzzer on <b>GP16</b>.'},
  {pic:'branch', h:'Two limits', p:'Below <code>WARN</code>: green. Above it: red. Above <code>DANGER</code>: red and beep.'}],
 run(el){py(el,`from machine import Pin, ADC
import time

sensor = ADC(26)
ok_led = Pin(14, Pin.OUT)
warn_led = Pin(15, Pin.OUT)
buzzer = Pin(16, Pin.OUT)

WARN = 35       # degrees C
DANGER = 45

def read_temp():
    # turn the 0-65535 number into 0-60 degrees C
    return sensor.read_u16() * 60 / 65535

for i in range(10):
    t = read_temp()
    print("Temp:", round(t, 1), "C")
    ok_led.off(); warn_led.off(); buzzer.off()
    if t > DANGER:
        warn_led.on()
        buzzer.on()
        print("  DANGER! Too hot!")
    elif t > WARN:
        warn_led.on()
    else:
        ok_led.on()
    time.sleep(1)`,{id:'x4-e5',board:[{pin:'26',type:'sensor',label:'Temperature sensor'},{pin:'14',type:'led',color:'#34c759',label:'OK'},{pin:'15',type:'led',color:'#ff3b30',label:'Warning'},{pin:'16',type:'buzzer',label:'Alarm'}],
  scenarios:[{name:'Normal day',sensors:{'26':30000}},{name:'Fan fails',sensors:{'26':[[0,30000],[3,42000],[6,52000],[8,56000]]}},{name:'Cool night',sensors:{'26':15000}}],
  check:r=>K.ons(r,'16')>=1?true:'All calm here. Pick “Fan fails” in the menu and run again to test the alarm.',
  ok:'Green → red → alarm as it heats up. You tested the alarm like a pro: by making the fault happen.'})},
 life:[['factory','Factories watch machine temperatures to stop fires and breakdowns.'],['house','Server cupboards have overheating alarms.'],['car','Your car warns you if the engine gets too hot.']],
 check:[['What does elif do here?',['Checks the second limit only if the first wasn’t true','Ends the program','Repeats the loop'],0,'“Else if”.'],
        ['How did you test the alarm?',['Ran a scenario where it gets too hot','Waited for summer','Heated the computer'],0,'Testers make faults happen on purpose.']],
 chips:[['How would I get a phone alert?','Use a Pico W and send a message over Wi-Fi to an app like Telegram or ntfy. Ask Ask AK to help with the code.']]}
];});

/* ===================== PROFESSIONAL ===================== */
AK.addTopic('elec', 5, function (K) {
const {match, sort, lab, order, flip, py} = K;
return [

{id:'x5-e1', title:'ICT vs functional test', goal:'Two big ways factories test boards, and what each one catches.',
 learn:[
  {pic:'factory', h:'ICT: test the parts', p:'In-circuit test uses a “bed of nails” fixture. Hundreds of pins touch test points and check each part: is it there, the right value, soldered properly?'},
  {pic:'chip', h:'Functional test: test the job', p:'Power the board up and check it does its job: does it boot, talk, measure correctly, drive outputs?'},
  {pic:'check', h:'Better together', p:'ICT finds manufacturing faults fast and points to the exact part. Functional test proves the product works. Many factories use both.'}],
 run(el){sort(el,{ask:'Which test is best at catching this fault?',bins:['ICT','Functional test'],items:[
  ['A resistor with the wrong value',0,'ICT measures each part.','resistor'],['A short circuit between two pins',0,'ICT checks for shorts before power-up.','warning'],
  ['A missing capacitor',0,'ICT checks every part is there.','cap'],['Firmware that doesn’t boot',1,'Only powering it up shows this.','chip'],
  ['Wi-Fi that can’t connect',1,'A system-level function.','wifi'],['A diode soldered backwards',0,'ICT checks diode direction.','shield']]},'x5-e1')},
 life:[['factory','Electronics factories run ICT on high-volume boards.'],['car','Car electronics often get both ICT and functional test.'],['clipboard','Test results are saved for every serial number.']],
 check:[['Which test uses a bed-of-nails fixture?',['ICT','Functional test','Visual check'],0,'Pins touch test points on the board.'],
        ['Why test for shorts before power-up?',['A short could damage the board once powered','It is faster after','It isn’t needed'],0,'Find it safely, before power.']],
 chips:[['What are “flying probe” testers?','ICT without a custom fixture: a few moving probes visit test points one by one. Slower, but no fixture cost, so great for small batches.']]},

{id:'x5-e2', title:'Boundary scan (JTAG)', goal:'Test connections on boards where you can’t reach the pins.',
 learn:[
  {pic:'chip', h:'Hidden pins', p:'Modern chips (BGAs) have their pins underneath. No probe can touch them.'},
  {pic:'loop', h:'A test chain inside the chips', p:'Boundary-scan chips have little test cells on every pin, linked in a chain. A tester can set and read every pin through 4–5 JTAG wires.'},
  {pic:'magnifier', h:'What it finds', p:'Opens, shorts and stuck pins between chips. It’s also used to program flash memory on the line.'}],
 run(el){order(el,['Connect the tester to the JTAG connector','Check the chain: can the tester see every chip?','Drive a pattern onto the pins of chip A','Read the matching pins on chip B','Compare: a missing bit = open, extra bit = short','Report the exact net and pins that failed'],'x5-e2',{ask:'Put the boundary-scan test in order.',ok:'Chain check, drive, read, compare, report.'})},
 life:[['factory','Used on dense boards like servers, telecoms and automotive.'],['chip','The same port lets engineers debug and program chips.'],['clipboard','The results show exactly which net is open or shorted.']],
 check:[['Why use boundary scan?',['To test pins nobody can touch with a probe','It is cheaper than a multimeter','To cool the chip'],0,'BGA pins are hidden.'],
        ['What is the first test step?',['Check the chain','Program the flash','Ship the board'],0,'No chain, no test.']],
 chips:[['Is JTAG the same as boundary scan?','JTAG is the port and standard (IEEE 1149.1). Boundary scan is the testing it was made for. Today JTAG is also used for debugging and programming.']]},

{id:'x5-e3', title:'Guard bands and measurement error', goal:'Every measurement has error. Set limits so bad boards don’t sneak through.',
 learn:[
  {pic:'meter', h:'No measurement is perfect', p:'The meter, cables and fixture all add a little error. A 5.00 V reading might really be 4.97 V or 5.03 V.'},
  {pic:'shield', h:'Guard bands', p:'Make the test limits a bit tighter than the spec, by about the measurement error. Then a passing board really is good.'},
  {pic:'chart', h:'The trade-off', p:'Too tight and good boards fail (wasted time). Too loose and bad boards pass (unhappy customers).'}],
 run(el){lab(el,{ask:'Spec: 5.00 V ±0.25 V. Your setup’s error is ±0.05 V. Set a guard band so no bad board can pass.',
  inputs:[{k:'g',label:'Guard band',min:0,max:0.15,step:0.01,val:0,unit:'V',fmt:x=>x.toFixed(2)}],
  calc:v=>{const lo=(4.75+v.g).toFixed(2),hi=(5.25-v.g).toFixed(2);const ok=v.g>=0.05&&v.g<=0.07;return {big:`Test limits: ${lo} – ${hi} V`,sub:`Spec 4.75–5.25 V, made tighter by ${v.g.toFixed(2)} V on each side.`,ok,
   msg:v.g<0.05?'<span class="no">Risky.</span> A board really at 4.72 V could read 4.77 V and pass.':ok?'<span class="ok">Right!</span> The guard band covers the measurement error.':'Safe, but you’ll fail good boards. Loosen it a little.'}}},'x5-e3')},
 life:[['factory','Test engineers set guard bands from gauge R&R studies.'],['meter','Calibration labs check instruments are still accurate.'],['car','Safety-critical parts get extra-tight guard bands.']],
 check:[['Why make test limits tighter than the spec?',['To cover measurement error','To fail more boards','Because it looks better'],0,'Good boards pass, bad boards can’t sneak through.'],
        ['Guard bands far too tight cause…',['Good boards failing (false failures)','Bad boards passing','Nothing'],0,'Wasted retests and scrap.']],
 chips:[['What is gauge R&R?','Repeatability and reproducibility: measure the same parts several times, with different people, to find out how much of the variation comes from the measurement itself.']]},

{id:'x5-e4', title:'Root cause: 5 Whys and Pareto', goal:'Fix the real cause, not the symptom, and fix the biggest problems first.',
 learn:[
  {pic:'magnifier', h:'Ask “why?” five times', p:'Board fails → why? Short circuit → why? Solder bridge → why? Too much paste → why? Worn stencil. Fix the stencil, not just the board.'},
  {pic:'chart', h:'Pareto: the 80/20 rule', p:'Count failures by type and sort biggest first. Usually a few causes make most of the failures.'},
  {pic:'clipboard', h:'Prove the fix', p:'After the fix, watch the numbers. If that failure type drops, you found the real cause.'}],
 run(el){order(el,['Board fails test: 3.3 V rail shorted','Why? Solder bridge between two pins of the regulator','Why? Too much solder paste on those pads','Why? The stencil aperture is worn and too big','Why? The stencil wasn’t on a maintenance plan','Fix: replace the stencil and add it to the maintenance plan'],'x5-e4',{ask:'Order the 5 Whys from symptom to root cause.',ok:'Fixing the plan stops it happening again, not just this once.'})},
 life:[['factory','Factories hold daily meetings around a Pareto chart of failures.'],['car','Car makers use 8D reports built on this.'],['chart','Your test data is the input for every Pareto.']],
 check:[['A Pareto chart sorts failure types…',['Biggest first','Alphabetically','By date'],0,'Attack the biggest bar first.'],
        ['Reworking the failed board is…',['Fixing a symptom','Fixing the root cause','The fifth why'],0,'The cause is still there.']],
 chips:[['Can AI help with root cause?','Yes: give it your failure data and ask for a Pareto and possible causes. But you still need to prove the cause on the line.']]},

{id:'x5-e5', title:'Project: test results report', proj:true, goal:'Turn a day of raw test measurements into pass/fail, yield and a top-failures list.',
 learn:[
  {pic:'clipboard', h:'Raw data', p:'Each board gets a serial number and measured values. Raw data alone doesn’t tell the manager much.'},
  {pic:'check', h:'Pass/fail against limits', p:'Compare each value to its limits. Any value out of limits = fail.'},
  {pic:'chart', h:'Yield and Pareto', p:'Yield = passed ÷ tested. Then count which test failed most. That’s your daily report.'}],
 run(el){py(el,`# serial, 3.3V rail, 5V rail, current (mA)
results = [
    ("SN001", 3.31, 5.02, 120),
    ("SN002", 3.29, 4.98, 118),
    ("SN003", 3.05, 5.01, 122),
    ("SN004", 3.30, 5.00, 260),
    ("SN005", 3.32, 5.03, 119),
    ("SN006", 3.28, 4.70, 121),
    ("SN007", 3.30, 5.01, 117),
    ("SN008", 3.12, 4.99, 125),
]

LIMITS = {"3V3": (3.20, 3.40), "5V": (4.85, 5.15), "mA": (100, 150)}
fails = {}
passed = 0

for sn, v33, v5, ma in results:
    bad = []
    if not LIMITS["3V3"][0] <= v33 <= LIMITS["3V3"][1]: bad.append("3V3")
    if not LIMITS["5V"][0] <= v5 <= LIMITS["5V"][1]: bad.append("5V")
    if not LIMITS["mA"][0] <= ma <= LIMITS["mA"][1]: bad.append("mA")
    if bad:
        print(sn, "FAIL", bad)
        for b in bad:
            fails[b] = fails.get(b, 0) + 1
    else:
        print(sn, "PASS")
        passed += 1

print("Tested:", len(results), " Passed:", passed)
# Challenge: print the yield as a percentage, e.g. "Yield: 75.0 %"
# Challenge 2: print the failures, biggest first (a mini Pareto)
`,{id:'x5-e5',
  check:r=>/yield[^\n]*\b50(\.0+)?\b/i.test(K.text(r))?true:'Challenge: add <code>print("Yield:", passed / len(results) * 100, "%")</code>. Check that the answer makes sense.',
  ok:'4 of 8 passed: 50% yield. Two failed on 3V3 and one on current, so 3V3 is the top of your Pareto. Look at the regulator first.'})},
 life:[['factory','Test stations make this report automatically every shift.'],['chart','Yield trends show when a process starts drifting.'],['robot','AI can write and improve report scripts like this in seconds.']],
 check:[['8 tested, 5 passed. Yield?',['62.5%','5%','80%'],0,'5 ÷ 8 = 0.625.'],
        ['Which test failed most here?',['3V3 rail','5V rail','Current'],0,'SN003 and SN008. Start the investigation there.']],
 chips:[['Can this read real tester files?','Yes. Most testers save CSV or XML logs. Ask AI: “Here are 5 lines of my test log. Write Python that calculates yield and a Pareto.”']]}
];});
