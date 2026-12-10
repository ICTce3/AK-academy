/* =====================================================================
   LEVEL 2: INTERMEDIATE
   Lesson parts and activities: see the notes at the top of level1.js.
   Pretend Pico parts: {pin:'15', type:'led'|'buzzer'|'motor'|'sensor'|'button', label:'Name', color:'#hex'}
   Scenarios change what sensors/buttons do over time:
     {name:'Sunset', sensors:{'26':[[0,60000],[3,20000]]}, buttons:{'14':[[2,2.5]]}}
     (sensor values go from 0 = none to 65535 = full; button pressed from 2 s to 2.5 s)
   ===================================================================== */
AK.add(2, function (K) {
const {$, esc, done, quiz, order, sort, match, lab, flip, spot, promptLab, py, aiProject} = K;

const PLANT_BOARD = [{pin:'26',type:'sensor',label:'Soil moisture sensor'},{pin:'15',type:'led',color:'#ff3b30',label:'Red "thirsty" LED'},{pin:'16',type:'buzzer',label:'Buzzer'}];
const PLANT_SCEN = [{name:'Freshly watered',sensors:{'26':52000}},{name:'Soil drying out',sensors:{'26':[[0,50000],[3,34000],[6,19000],[8,11000]]}},{name:'Forgot for a week',sensors:{'26':8000}}];
const LIGHT_BOARD = [{pin:'26',type:'sensor',label:'Light sensor'},{pin:'15',type:'led',color:'#ffd23f',label:'Lamp'}];
const LIGHT_SCEN = [{name:'Sunny day',sensors:{'26':60000}},{name:'Sunset',sensors:{'26':[[0,56000],[2,40000],[4,24000],[6,10000],[8,3000]]}},{name:'Night',sensors:{'26':2500}}];

return {

/* ===================== ELECTRONICS: Intermediate ===================== */
elec: [

{id:'i-e1', title:'Sensors: the senses of machines', goal:'Sensors let gadgets feel light, heat, movement and more.',
 learn:[
  {pic:'sensor', h:'A sensor turns the world into a number', p:'A light sensor gives a big number in bright light and a small number in the dark. The computer only ever sees numbers.'},
  {pic:'people', h:'Like our five senses', p:'Your eyes sense light, your skin senses heat. Machines use sensors in the same way: to notice what is happening around them.'},
  {pic:'branch', h:'Sense, then decide', p:'Once the number arrives, code decides what to do: if it is hot, start the fan; if something moves, turn on the light.'}],
 run(el){match(el,[
  ['LDR (light dependent resistor)','Brightness','Its resistance changes with light.'],
  ['Thermistor','Temperature','Its resistance changes with heat.'],
  ['PIR sensor','Movement of people or animals','It notices body heat moving.'],
  ['Soil moisture probe','How wet the soil is','Wet soil conducts better.'],
  ['Push button','A press','The simplest sensor of all.'],
  ['Microphone','Sound','It turns air wobbles into electricity.']],'i-e1',{ask:'Tap a sensor, then what it senses.'})},
 life:[['motion','Automatic doors use a movement sensor.'],['phone','Phones sense light, movement, touch and location.'],['thermo','A thermostat senses the room temperature.']],
 check:[['What does every sensor give the computer?',['A number','A picture','A sound'],0,'Code works with numbers.'],
        ['Which sensor would switch on a porch light when someone walks up?',['PIR movement sensor','Thermistor','Soil probe'],0,'PIR notices people moving.']],
 chips:[['Are sensors expensive?','No. Most hobby sensors cost a dollar or two, and starter kits include many.']]},

{id:'i-e2', title:'On/off vs dimmer', goal:'Digital means on or off. Analog means anything in between. PWM is the trick that fakes it.',
 learn:[
  {pic:'switch', h:'Digital: only two choices', p:'A digital pin is either ON (1) or OFF (0), like a light switch. Nothing in between.'},
  {pic:'sun', h:'Analog: smooth in between', p:'Real things are smooth: a dimmer, a volume knob, the temperature outside. These are analog.'},
  {pic:'clock', h:'PWM: flicker very fast', p:'Pulse Width Modulation switches the pin on and off about 1,000 times a second. On 25% of the time looks like a quarter brightness. Your eye sees the average.'}],
 run(el){lab(el,{ask:'Slide the duty cycle (how much of the time the pin is ON). Find a nice half-bright setting.',
  inputs:[{k:'d',label:'Duty cycle (time ON)',min:0,max:100,step:5,val:100,unit:'%'}],
  calc:v=>({big:v.d+'% on',sub:'The pin is on '+v.d+'% of the time and off '+(100-v.d)+'%. Your eye sees the average.',ok:v.d>=30&&v.d<=70,
   msg:v.d===0?'Always off: dark.':v.d===100?'Always on: full brightness, like a normal switch.':v.d>=30&&v.d<=70?'<span class="ok">That is PWM!</span> Half on, half off, so it looks half bright.':'Keep sliding…'}),
  pic:v=>{let path='M10 110';for(let k=0;k<4;k++){const x=10+k*70,w=v.d/100*70;path+=w>0?`L${x} 110L${x} 60L${x+w} 60L${x+w} 110`:'';path+=`L${x+70} 110`}
   return `<svg viewBox="0 0 300 200"><circle cx="150" cy="160" r="${10+v.d*.3}" fill="var(--glow)" opacity="${v.d/100*.8}"/><circle cx="150" cy="160" r="14" fill="${v.d?'#ffe27a':'var(--bg)'}" stroke="var(--ink)" stroke-width="3"/><path d="${path}" fill="none" stroke="var(--teal)" stroke-width="4"/><text x="10" y="40" font-size="14" font-weight="800" fill="var(--mute)">pin: on/off pattern</text></svg>`}},'i-e2')},
 life:[['bulb','LED dimmers in homes use PWM.'],['fan','Computer fans change speed with PWM.'],['phone','Your screen brightness is often PWM.']],
 check:[['A digital pin can be…',['Only on or off','Any value','Always on'],0,'Digital = two choices.'],
        ['PWM with 25% duty looks…',['About quarter brightness','Full brightness','Off'],0,'On a quarter of the time.']],
 chips:[['Why not just use less voltage?','Pins can only give full voltage or none. Switching fast is a cheap, efficient way to get "in between".']]},

{id:'i-e3', title:'Motors need a helper', goal:'Tiny pins can light an LED, but bigger things need a transistor to do the heavy lifting.',
 learn:[
  {pic:'pico', h:'Pins are weak', p:'A Pico pin can only give a small current, around 10–20 mA. Enough for an LED, not enough for a motor.'},
  {pic:'relay', h:'A transistor is a tap', p:'A transistor is like a water tap: a tiny push from the pin opens it, and a big flow from the battery rushes through to the motor.'},
  {pic:'warning', h:'Motors kick back', p:'When a motor stops, it can push a spike of electricity backwards. A small diode across the motor soaks it up and protects your circuit.'}],
 run(el){sort(el,{ask:'Can a Pico pin drive it directly, or does it need a helper?',bins:['Pin can do it','Needs a transistor/driver'],items:[
  ['A small LED with a resistor',0,'About 10 mA, which is easy for a pin.','led'],
  ['A toy DC motor',1,'Motors need hundreds of mA.','fan'],
  ['A little piezo beeper',0,'Tiny current, so a pin is fine.','bell'],
  ['A water pump for plants',1,'A pump is a motor, so it needs a driver.','drop'],
  ['A strip of 30 bright LEDs',1,'All together that is far too much for one pin.','bulb'],
  ['Reading a push button',0,'Reading uses almost no current.','switch']]},'i-e3')},
 life:[['car','Car electronics use transistors to switch fans and pumps.'],['fan','A USB desk fan has a driver chip inside.'],['game','Game controller rumble motors are switched by transistors.']],
 check:[['Why can\'t a Pico pin run a motor directly?',['Its current is too small','Motors need water','Pins only work at night'],0,'Pins give around 10–20 mA; motors need much more.'],
        ['What does the diode across a motor do?',['Soaks up the kick-back spike','Makes it spin faster','Changes its direction'],0,'It protects the transistor and the Pico.']],
 chips:[['What is a motor driver board?','A ready-made board with transistors and diodes already inside. You connect the Pico to it and it handles the motor safely.']]},

{id:'i-e4', title:'How long will the battery last?', goal:'Work out battery life with one simple sum.',
 learn:[
  {pic:'battery', h:'mAh = how big the tank is', p:'Battery size is written in milliamp-hours (mAh). A 2,000 mAh battery could give 2,000 mA for 1 hour, or 100 mA for 20 hours.'},
  {pic:'drop', h:'mA = how fast you drink', p:'Your gadget\'s current is how fast it drinks from the tank. An LED might use 10 mA; a motor 300 mA.'},
  {pic:'list', h:'The sum', p:'<b>Hours ≈ battery mAh ÷ gadget mA.</b> Real life is a bit worse, so we keep 20% spare: × 0.8.'}],
 run(el){lab(el,{ask:'Your camping lantern must last a whole day: about 24 hours. Pick a battery and a brightness that works.',
  inputs:[{k:'b',label:'Battery size',min:200,max:5000,step:100,val:500,unit:'mAh'},{k:'i',label:'Lantern current',min:10,max:500,step:10,val:300,unit:'mA'}],
  calc:v=>{const h=v.b/v.i*0.8;return {big:h.toFixed(1)+' hours',sub:`${v.b} mAh ÷ ${v.i} mA × 0.8 = ${h.toFixed(1)} h`,ok:h>=22&&h<=26,
   msg:h<22?'Not long enough. Bigger battery, or a dimmer lantern?':h>26?'That lasts longer than a day. Great, but could you use a smaller, cheaper battery?':'<span class="ok">Spot on!</span> About one full day.'}},
  pic:(v,r)=>{const h=v.b/v.i*0.8,f=Math.min(1,h/48);return `<svg viewBox="0 0 300 160"><rect x="20" y="40" width="220" height="80" rx="10" fill="none" stroke="var(--ink)" stroke-width="5"/><rect x="240" y="64" width="18" height="32" rx="4" fill="var(--ink)"/><rect x="30" y="50" width="${200*f}" height="60" rx="6" fill="${h>=22&&h<=26?'var(--ok)':'var(--glow)'}"/><text x="130" y="150" text-anchor="middle" font-size="15" font-weight="800" fill="var(--mute)">0 h ……… 48 h</text></svg>`}},'i-e4')},
 life:[['phone','Phone batteries are often 4,000–5,000 mAh.'],['battery','Power banks print their mAh in big numbers.'],['remote','A remote uses tiny current, so batteries last a year.']],
 check:[['A 1,000 mAh battery powers a 100 mA gadget. Roughly how long (with the 0.8)?',['8 hours','10 minutes','100 hours'],0,'1,000 ÷ 100 × 0.8 = 8 hours.'],
        ['How do you make a battery last longer?',['Use less current','Use more current','Shake it'],0,'Dimmer or slower means less current.']],
 chips:[['Why multiply by 0.8?','Batteries never give quite their full label value, especially in the cold or when old. The 0.8 keeps your estimate honest.']]},

{id:'i-e5', title:'Read your charger label', goal:'Volts × amps = watts. Understand any charger or power supply in seconds.',
 learn:[
  {pic:'plug', h:'The tiny print matters', p:'Every charger has a label like <b>OUTPUT: 5V ⎓ 2A</b>. That tells you the push (volts) and the most current it can give (amps).'},
  {pic:'fire', h:'Watts = power', p:'<b>Watts = volts × amps.</b> 5 V × 2 A = 10 W. More watts means faster charging or a bigger device.'},
  {pic:'shield', h:'Match the volts', p:'The volts must match what your device expects. A charger with more amps or watts than needed is fine: the device only takes what it needs.'}],
 run(el){const V=[5,9,12,15,20];lab(el,{ask:'Find the settings for a laptop charger: about 65 W.',
  inputs:[{k:'vi',label:'Volts',min:0,max:4,step:1,val:0,unit:'V',fmt:i=>V[i]},{k:'a',label:'Amps',min:0.5,max:5,step:0.25,val:2,unit:'A'}],
  calc:v=>{const w=V[v.vi]*v.a,dev=w<=12?'a phone (slow charge)':w<=30?'a phone (fast) or a tablet':w<=100?'a laptop':'a gaming laptop';
   return {big:w.toFixed(1)+' W',sub:`${V[v.vi]} V × ${v.a} A = ${w.toFixed(1)} W, enough for ${dev}`,ok:w>=62&&w<=68,msg:w>=62&&w<=68?'<span class="ok">That is a laptop charger!</span> Many are exactly 20 V × 3.25 A = 65 W.':'Keep adjusting: watts = volts × amps.'}},
  pic:(v,r)=>`<svg viewBox="0 0 260 150"><rect x="40" y="20" width="120" height="110" rx="14" fill="var(--ink)"/><text x="100" y="70" text-anchor="middle" font-size="22" font-weight="800" fill="var(--glow)">${(V[v.vi]*v.a).toFixed(0)} W</text><text x="100" y="98" text-anchor="middle" font-size="13" fill="var(--bg)">${V[v.vi]}V ⎓ ${v.a}A</text><path d="M160 75h40c20 0 20 40 40 40" fill="none" stroke="var(--ink)" stroke-width="6"/></svg>`},'i-e5')},
 life:[['phone','A basic phone charger: 5 V × 2 A = 10 W.'],['tv','Laptop chargers are often 45–100 W.'],['car','A car USB socket is usually 5 V.']],
 check:[['A charger says 9 V ⎓ 2 A. How many watts?',['18 W','11 W','4.5 W'],0,'9 × 2 = 18.'],
        ['Is a 30 W charger safe for a phone that needs 10 W, if the volts match?',['Yes, the phone only takes what it needs','No, it will explode','Only on Sundays'],0,'Extra watts are fine. Wrong volts are not.']],
 chips:[['What does ⎓ mean?','It is the symbol for DC: electricity that flows one way, like from a battery. Wall sockets use AC (~), which changes direction.']]},

{id:'i-e6', title:'Project: plant watering alarm', proj:true, goal:'A sensor checks the soil and beeps when your plant is thirsty.',
 learn:[
  {pic:'plant', h:'The problem', p:'Plants die when we forget to water them. Let\'s build a gadget that reminds us.'},
  {pic:'sensor', h:'The sensor', p:'A soil moisture probe on pin <b>GP26</b> gives a big number in wet soil and a small number in dry soil.'},
  {pic:'branch', h:'The rule', p:'Every second: read the soil. <b>If</b> the number is below <code>DRY</code>, switch on the red LED and give a short beep. Otherwise, LED off.'},
  {pic:'list', h:'Real parts', p:'Pico, a capacitive soil moisture sensor, a red LED with a 220 Ω resistor, a small active buzzer, and jumper wires.'}],
 run(el){py(el,`from machine import Pin, ADC
import time

soil = ADC(26)              # soil moisture sensor on GP26
led = Pin(15, Pin.OUT)      # red "thirsty" LED
buzzer = Pin(16, Pin.OUT)   # buzzer

DRY = 20000                 # below this number, the soil is too dry

for check in range(10):     # check 10 times, once a second
    moisture = soil.read_u16()
    print("Moisture:", moisture)
    if moisture < DRY:
        led.on()
        buzzer.on()
        time.sleep(0.2)     # a short beep, not a scream
        buzzer.off()
    else:
        led.off()
    time.sleep(1)`,{id:'i-e6',board:PLANT_BOARD,scenarios:PLANT_SCEN,
  check:r=>K.ons(r,'16')>=1?true:'Your plant is happy here. Choose "Soil drying out" in the menu and press Run to watch the alarm kick in.',
  ok:'Watch the number fall, then the LED and the beeps start. Your plant has a bodyguard.'})},
 life:[['plant','Smart garden sprinklers use soil sensors.'],['drop','Greenhouses water plants automatically.'],['bell','Same idea as a fridge door alarm: sense, then warn.']],
 check:[['What does DRY = 20000 control?',['The number where the alarm starts','The volume of the beep','The plant\'s size'],0,'Change it to make the alarm more or less fussy.'],
        ['Why is the beep only 0.2 seconds?',['So it reminds you without being annoying','Because buzzers break','To save the plant'],0,'Good gadgets are polite.']],
 chips:[['Why a capacitive sensor?','Cheap metal probes rust in wet soil. Capacitive sensors are coated, so they last much longer.']]}
],

/* ===================== AI CODING: Intermediate ===================== */
code: [

{id:'i-c1', title:'Lists: many things in one box', goal:'Keep a whole collection, like a shopping list, in one variable.',
 learn:[
  {pic:'list', h:'Square brackets make a list', p:'<code>shopping = ["milk", "bread", "eggs"]</code> keeps three items in order, in one box called shopping.'},
  {pic:'box', h:'Counting starts at 0', p:'<code>shopping[0]</code> is the first item, <code>shopping[1]</code> the second. Computers start counting at zero.'},
  {pic:'loop', h:'Lists and loops are best friends', p:'<code>for item in shopping:</code> runs once for every item. Add items with <code>.append()</code> and count them with <code>len()</code>.'}],
 run(el){py(el,`shopping = ["milk", "bread", "eggs"]

shopping.append("apples")       # add to the end
print("Items:", len(shopping))

for item in shopping:
    print("-", item)`,{id:'i-c1',
  check:r=>Array.isArray(r.g.shopping)&&r.g.shopping.length>=6&&/^first/im.test(K.text(r))?true:'Challenge: add two more items with .append(), then print a line that starts with "First:" followed by shopping[0].',
  ok:'Your list grows and you can pick any item by its number.'})},
 life:[['cart','A shopping app basket is a list.'],['speaker','A music playlist is a list of songs.'],['clipboard','A test log is a list of results.']],
 check:[['shopping = ["a","b","c"]. What is shopping[1]?',['"b"','"a"','"c"'],0,'Counting starts at 0, so 1 is the second item.'],
        ['What does len(shopping) give?',['How many items are in the list','The longest word','The last item'],0,'len means length.']],
 chips:[['Can a list hold numbers?','Yes. readings = [21, 22, 25] is a list of numbers, and you can do maths with them, like sum(readings).']]},

{id:'i-c2', title:'Functions: your own recipes', goal:'Package steps into a named recipe you can use again and again.',
 learn:[
  {pic:'func', h:'def creates a recipe', p:'<code>def greet(name):</code> creates a recipe called greet. The lines under it are the steps. Nothing happens until you <b>use</b> it.'},
  {pic:'box', h:'Inputs go in the brackets', p:'<code>greet("Ana")</code> runs the recipe with "Ana" as the ingredient. Call it again with "Ben" and it works for Ben.'},
  {pic:'check', h:'return gives an answer back', p:'<code>return width * height</code> hands the answer back, so you can print it or keep it in a variable.'}],
 run(el){py(el,`def greet(name):
    print("Hello,", name + "!")

greet("Ana")
greet("Ben")

def area(width, height):
    return width * height

print("Room area:", area(4, 3), "square metres")`,{id:'i-c2',
  check:r=>/98\.6/.test(K.text(r))?true:'Challenge: write a function <code>c_to_f(c)</code> that returns <code>c * 9 / 5 + 32</code>, then print <code>c_to_f(37)</code> (body temperature in °F).',
  ok:'37 °C is 98.6 °F. You wrote a reusable converter.'})},
 life:[['gear','A washing machine has a "quick wash" function: one button, many steps.'],['phone','"Take photo" on your phone is a function call.'],['cart','"Add to basket" runs the same function for every product.']],
 check:[['When does the code inside def run?',['Only when you call the function','Straight away','Never'],0,'def only writes the recipe down.'],
        ['What does return do?',['Gives an answer back to whoever called it','Ends Python','Prints'],0,'Then you can use the answer.']],
 chips:[['Why use functions?','Write once, use many times. If there is a mistake, you fix it in one place.']]},

{id:'i-c3', title:'Code that reads sensors', goal:'Read a light sensor in a loop and react: an automatic night light.',
 learn:[
  {pic:'sensor', h:'read_u16() gives a number', p:'<code>light.read_u16()</code> gives a number from 0 (dark) to 65535 (very bright).'},
  {pic:'chart', h:'Turn it into a percentage', p:'<code>level * 100 // 65535</code> turns that big number into 0–100%, which is much easier for people to read.'},
  {pic:'loop', h:'Check again and again', p:'<code>while True:</code> with <code>time.sleep(1)</code> checks once a second, forever. Real devices work exactly like this.'}],
 run(el){py(el,`from machine import Pin, ADC
import time

light = ADC(26)             # light sensor on GP26
lamp = Pin(15, Pin.OUT)     # lamp LED on GP15

while True:
    level = light.read_u16()            # 0 = dark ... 65535 = bright
    percent = level * 100 // 65535
    if percent < 30:
        lamp.on()
    else:
        lamp.off()
    print("Light:", percent, "%")
    time.sleep(1)`,{id:'i-c3',board:LIGHT_BOARD,scenarios:LIGHT_SCEN,limit:10,
  check:r=>K.ons(r,'15')>=1?true:'Bright all day, so the lamp stays off. Pick "Sunset" or "Night" and run again.',
  ok:'As the light fades below 30%, the lamp switches itself on.'})},
 life:[['moon','Solar garden lights do this every evening.'],['phone','Auto-brightness on phones reads a light sensor.'],['house','Smart homes switch porch lights at dusk.']],
 check:[['What does percent < 30 mean here?',['It is fairly dark','It is very bright','The sensor is broken'],0,'Under 30% of full brightness.'],
        ['Why is time.sleep(1) inside the loop?',['To check once a second instead of non-stop','To make the lamp brighter','It is not needed'],0,'Devices pause between checks.']],
 chips:[['Why // instead of /?','// divides and drops the decimal part, so you get a whole number like 42 instead of 42.37.']]},

{id:'i-c4', title:'Give AI the full picture', goal:'The more the AI knows about your hardware, the better the code it writes.',
 learn:[
  {pic:'pico', h:'Name the board and language', p:'"Raspberry Pi Pico with MicroPython" tells the AI exactly which kind of code to write.'},
  {pic:'wire', h:'Say what is wired where', p:'"Light sensor on GP26, LED on GP15". The AI cannot see your desk, so it needs the pin numbers.'},
  {pic:'check', h:'Goal and limits', p:'Say what should happen, how often, and any limits, such as "under 20 lines" or "add comments".'}],
 run(el){promptLab(el,{ask:'Build a complete prompt for a night light.',kind:'pico',slots:[
   ['Hardware',[['I have a Raspberry Pi Pico running MicroPython.',25],['I have a computer thing.',5]]],
   ['Wiring',[['A light sensor is on GP26 and an LED is on GP15.',25],['(no wiring details)',0]]],
   ['Goal',[['Turn the LED on when it gets dark, and print the light level every second.',25],['Make it smart.',5]]],
   ['Style',[['I am a beginner: keep it under 20 lines with a short comment on each line.',25],['(say nothing)',0]]]],
  demo:'```python\nfrom machine import Pin, ADC  # tools for pins and sensors\nimport time                   # for waiting\n\nlight = ADC(26)               # light sensor on GP26\nled = Pin(15, Pin.OUT)        # LED on GP15\n\nwhile True:                   # repeat forever\n    level = light.read_u16()  # 0 dark ... 65535 bright\n    print("Light:", level)\n    if level < 20000:         # dark?\n        led.on()\n    else:\n        led.off()\n    time.sleep(1)             # check once a second\n```\nIt reads the sensor every second and turns the LED on when the number is low.'},'i-c4')},
 life:[['chat','Same with people: a mechanic needs the car model, not just "it makes a noise".'],['book','Good bug reports say what, where and when.'],['star','Detailed prompts save many back-and-forth messages.']],
 check:[['Why tell the AI the pin numbers?',['It cannot see your wiring','It makes the code longer','It is just polite'],0,'Without them it guesses, often wrongly.'],
        ['Which prompt is best?',['Pico + MicroPython, sensor on GP26, LED on GP15, turn LED on when dark, beginner comments','Make a night light','Code please'],0,'Hardware, wiring, goal and style.']]},

{id:'i-c5', title:'Quick check', goal:'Five quick questions. Retry as often as you like.',
 run(el){quiz(el,[
  ['nums = [5, 8, 2]. What is nums[0]?',['5','8','2'],0,'Index 0 is the first item.'],
  ['What keyword creates a function?',['def','func','make'],0,'def is short for define.'],
  ['ADC(26).read_u16() returns…',['A number from 0 to 65535','True or False','A colour'],0,'Bigger number = more light (or moisture, etc.).'],
  ['PWM at 50% makes an LED look…',['About half bright','Off','Twice as bright'],0,'On half the time.'],
  ['Battery 2,000 mAh, gadget 200 mA. Roughly how many hours (×0.8)?',['8','80','0.8'],0,'2,000 ÷ 200 × 0.8 = 8.']],'i-c5')}},

{id:'i-c6', title:'Project: smart plant monitor with AI', proj:true, goal:'Prompt the AI to write a plant monitor, then test it in every situation.',
 learn:[
  {pic:'chat', h:'Your prompt is the design', p:'List the hardware, every pin, what should happen when dry and when wet, how often to check, and your level.'},
  {pic:'magnifier', h:'Test every scenario', p:'Run the code with "Freshly watered", "Soil drying out" and "Forgot for a week". Good code behaves sensibly in all three.'},
  {pic:'robot', h:'Improve it together', p:'If something is off, for example the buzzer never stops, tell the AI exactly what you saw and ask for a fix.'}],
 run(el){aiProject(el,{kind:'pico',ask:'Hardware: soil sensor on GP26, red LED on GP15, buzzer on GP16, green LED on GP14. Example: "Write MicroPython for a Pico. Soil sensor on GP26 (ADC), red LED GP15, green LED GP14, buzzer GP16. Every second for 10 checks: if moisture is below 20000, red LED on and a short beep; otherwise green LED on. Print the moisture. Beginner comments please."',
  board:[{pin:'26',type:'sensor',label:'Soil moisture sensor'},{pin:'14',type:'led',color:'#34c759',label:'Green "happy" LED'},{pin:'15',type:'led',color:'#ff3b30',label:'Red "thirsty" LED'},{pin:'16',type:'buzzer',label:'Buzzer'}],
  scenarios:PLANT_SCEN,id:'i-c6',
  fallback:`from machine import Pin, ADC
import time

soil = ADC(26)               # soil sensor
green = Pin(14, Pin.OUT)     # happy LED
red = Pin(15, Pin.OUT)       # thirsty LED
buzzer = Pin(16, Pin.OUT)

DRY = 20000

for check in range(10):
    moisture = soil.read_u16()
    print("Moisture:", moisture)
    if moisture < DRY:
        green.off()
        red.on()
        buzzer.on()
        time.sleep(0.2)
        buzzer.off()
    else:
        red.off()
        green.on()
    time.sleep(1)`,
  check:r=>K.ons(r,'14')+K.ons(r,'15')>=1?true:'No LED came on. Check the pin numbers in the code match the board: green 14, red 15, buzzer 16.',
  ok:'Your monitor lights up. Now try all three scenarios to be sure it always behaves.'})},
 life:[['plant','Smart plant pots with apps work like this.'],['factory','Farms monitor soil across whole fields.'],['phone','Many gadgets send a phone alert instead of a beep.']],
 check:[['Why test with three different scenarios?',['Code can work in one situation and fail in another','It looks busy','Python needs it'],0,'Testers always try the normal, edge and extreme cases.'],
        ['The buzzer beeps forever. What do you tell the AI?',['"The buzzer never turns off when dry: please make it a short beep"','"It is broken"','Nothing'],0,'Say what happened and what you wanted.']]}
]
};
});
