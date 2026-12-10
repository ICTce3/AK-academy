/* =====================================================================
   LEVEL 4: VERY ADVANCED
   Lesson parts and activities: see the notes at the top of level1.js and level2.js.
   Files for Python lessons: py(el, code, {files:{'name.csv':'text...'}})
   ===================================================================== */
AK.add(4, function (K) {
const {$, esc, done, quiz, order, sort, match, lab, flip, spot, promptLab, py, aiProject} = K;

const TEMPS_CSV = `time,temp
06:00,14.5
07:00,15.2
08:00,17.8
09:00,20.1
10:00,22.6
11:00,24.9
12:00,26.3
13:00,27.8
14:00,28.4
15:00,27.1
16:00,25.6
17:00,23.0`;
const RESULTS_CSV = `board,result,reason
B001,PASS,
B002,PASS,
B003,FAIL,LED dim
B004,PASS,
B005,PASS,
B006,FAIL,No power
B007,PASS,
B008,PASS,
B009,PASS,
B010,FAIL,LED dim
B011,PASS,
B012,PASS,`;

return {

/* ===================== ELECTRONICS: Very advanced ===================== */
elec: [

{id:'v-e1', title:'Wireless: invisible wires', goal:'Radio waves carry information through the air. Different jobs use different kinds.',
 learn:[
  {pic:'wifi', h:'Radio waves', p:'Wireless gadgets send information as invisible radio waves, a bit like ripples on a pond that other gadgets can feel.'},
  {pic:'clock', h:'Range vs power', p:'Long range and lots of data (Wi-Fi) uses more battery. Short range (Bluetooth, NFC) uses very little.'},
  {pic:'remote', h:'Infrared is light', p:'A TV remote uses infrared: light your eyes cannot see. That is why you have to point it at the TV.'}],
 run(el){match(el,[
  ['Wi-Fi','Internet around the house: long range, lots of data','Great for cameras and streaming.'],
  ['Bluetooth','Headphones and watches: short range, low power','Usually under 10 metres.'],
  ['Infrared (IR)','TV remote: must point at it','It is invisible light, so walls block it.'],
  ['NFC','Tap to pay: just a few centimetres','Very short range keeps it secure.'],
  ['GPS','Finding your location from satellites','It only receives; it does not send.'],
  ['433 MHz radio','Garage door and wireless doorbell remotes','Simple, cheap and long range for tiny messages.']],'v-e1',{ask:'Tap a wireless type, then its everyday job.'})},
 life:[['phone','Your phone has Wi-Fi, Bluetooth, NFC and GPS all inside.'],['car','Car key fobs use short radio signals.'],['tv','TV remotes use infrared light.']],
 check:[['Why must you point a TV remote at the TV?',['Infrared is light, and it needs a clear path','It needs Wi-Fi','The batteries are weak'],0,'Light does not go through walls.'],
        ['Best choice for wireless headphones?',['Bluetooth','GPS','Infrared'],0,'Short range, low power, continuous sound.']],
 chips:[['Can a Pico do Wi-Fi?','The "Pico W" version has Wi-Fi and Bluetooth built in. Same code style, plus networking.']]},

{id:'v-e2', title:'Smart home: sense → think → act', goal:'Every smart gadget follows the same three steps.',
 learn:[
  {pic:'sensor', h:'Sense', p:'Sensors notice something: movement, temperature, a door opening, light level.'},
  {pic:'chip', h:'Think', p:'A brain (a hub, an app or a small computer) follows rules: "IF motion AND dark, THEN light on".'},
  {pic:'bulb', h:'Act', p:'Actuators make something happen: a bulb lights, a plug switches, a siren sounds, a lock turns.'}],
 run(el){sort(el,{ask:'Sense, think or act?',bins:['Sense','Think','Act'],items:[
  ['Motion sensor in the hallway',0,'It notices movement.','motion'],
  ['The app rule "after sunset, lights on"',1,'A rule that makes decisions.','phone'],
  ['Smart bulb',2,'It does the action: light.','bulb'],
  ['Door contact sensor',0,'It notices the door opening.','house'],
  ['Smart plug switching a heater',2,'It switches power: an action.','plug'],
  ['Thermostat schedule',1,'It decides when to heat.','clock'],
  ['Alarm siren',2,'It makes noise: an action.','speaker'],
  ['Temperature sensor',0,'It measures warmth.','thermo']]},'v-e2')},
 life:[['house','"Lights on when I get home" is sense, think, act.'],['car','Rain-sensing wipers: sense rain, decide speed, wipe.'],['factory','Factory machines follow the same pattern all day.']],
 check:[['In "IF motion AND dark THEN light on", the motion sensor is the…',['Sense part','Think part','Act part'],0,'It notices.'],
        ['A smart plug is mostly…',['An actuator (act)','A sensor (sense)','A rule (think)'],0,'It switches things on and off.']]},

{id:'v-e3', title:'Relays: small switch, big job', goal:'A relay lets a tiny Pico safely switch a much bigger device.',
 safety:'Learn with low-voltage things only (pumps, fans and LED strips running on 5–12 V). <b>Never wire relays to wall/mains power yourself.</b> That must be done by a qualified electrician.',
 learn:[
  {pic:'relay', h:'A switch flipped by a magnet', p:'Inside a relay, a small coil becomes a magnet when the Pico switches it on. The magnet pulls a metal switch closed: click!'},
  {pic:'shield', h:'Two separate circuits', p:'The Pico side and the pump side never touch. The relay keeps the big power away from your little computer.'},
  {pic:'drop', h:'Perfect for pumps and lights', p:'Garden pumps, fans and lights that need more power than a pin can give are switched through a relay.'}],
 run(el){py(el,`from machine import Pin
import time

pump = Pin(17, Pin.OUT)      # relay that switches the garden pump
light = Pin(15, Pin.OUT)     # little "pump on" light

for cycle in range(2):       # watering cycles
    print("Cycle", cycle + 1, ": pump ON")
    pump.on()
    light.on()
    time.sleep(2)            # water for 2 seconds
    pump.off()
    light.off()
    print("   pump OFF, letting it soak in")
    time.sleep(3)            # rest`,{id:'v-e3',board:[{pin:'17',type:'motor',label:'Garden pump (via relay)'},{pin:'15',type:'led',color:'#34c759',label:'"Pump on" light'}],
  check:r=>K.ons(r,'17')>=3&&/done/i.test(K.text(r))?true:'Challenge: water in 3 cycles instead of 2, and print "Watering done" at the end.',
  ok:'Your Pico just ran a garden pump safely through a relay.'})},
 life:[['plant','Garden irrigation timers.'],['car','Cars use relays for headlights and the horn.'],['house','Smart switches have relays inside.']],
 check:[['Why use a relay instead of connecting a pump to a pin?',['The pump needs far more power than a pin can give','Relays are prettier','Pins only work with relays'],0,'The relay does the heavy switching.'],
        ['Who should wire anything to wall power?',['A qualified electrician','Anyone with a screwdriver','A beginner, carefully'],0,'Mains power can kill.']]},

{id:'v-e4', title:'Data logging', goal:'Record sensor readings over time, then find the average, highest and lowest.',
 learn:[
  {pic:'chart', h:'One reading is a guess, many is a story', p:'A single temperature reading tells you little. Readings every minute for a day show patterns: warm afternoons, cold nights.'},
  {pic:'list', h:'Store readings in a list', p:'Each reading is appended to a list. Then Python can do maths: <code>sum()</code>, <code>max()</code>, <code>min()</code>.'},
  {pic:'thermo', h:'Convert to real units', p:'The sensor gives 0–65535. Our sensor is set up so that <code>temp = reading / 65535 * 50</code> gives degrees Celsius (0–50 °C).'}],
 run(el){py(el,`from machine import ADC
import time

sensor = ADC(26)        # temperature sensor on GP26
readings = []

for i in range(10):     # one reading per second
    temp = sensor.read_u16() / 65535 * 50
    readings.append(round(temp, 1))
    print("Reading", i + 1, ":", round(temp, 1), "C")
    time.sleep(1)

print("Average:", round(sum(readings) / len(readings), 1), "C")
print("Highest:", max(readings), "C")
print("Lowest:", min(readings), "C")`,{id:'v-e4',board:[{pin:'26',type:'sensor',label:'Temperature sensor'}],
  scenarios:[{name:'Warm afternoon',sensors:{'26':[[0,30000],[2,33000],[4,36000],[6,38000],[8,34000]]}},{name:'Cool morning',sensors:{'26':22000}}],
  check:r=>/hot readings/i.test(K.text(r))?true:'Challenge: count how many readings are above 25 °C and print "Hot readings:" with the count.',
  ok:'Your logger finds patterns, not just numbers.'})},
 life:[['thermo','Weather stations log temperature all day.'],['factory','Factories log machine temperatures to spot problems early.'],['heart','Fitness watches log your heart rate.']],
 check:[['Which gives the highest value in a list?',['max(readings)','min(readings)','len(readings)'],0,'max = biggest.'],
        ['Why log many readings instead of one?',['Patterns appear over time','It is faster','One is always wrong'],0,'Logs tell a story.']]},

{id:'v-e5', title:'How factories test boards', goal:'Thousands of boards a day are tested by machines. Each test compares a measurement with limits.',
 learn:[
  {pic:'factory', h:'Bed of nails', p:'A test fixture presses many spring-loaded pins onto the board\'s test points at once, like a bed of nails, and measures everything in seconds.'},
  {pic:'clipboard', h:'Limits decide pass or fail', p:'Every measurement has a low and a high limit. A 1,000 Ω resistor might be allowed between 950 and 1,050 Ω. Inside: PASS. Outside: FAIL.'},
  {pic:'shield', h:'Catch faults early', p:'Finding a bad board in the factory costs a little. Finding it after a customer buys it costs a lot, and trust too.'}],
 run(el){sort(el,{ask:'Is each measurement inside its limits?',bins:['PASS','FAIL'],items:[
  ['R1 measures 1,020 Ω (limits 950–1,050 Ω)',0,'Inside the limits.'],
  ['3.3 V supply measures 3.05 V (limits 3.2–3.4 V)',1,'Too low: something is loading the supply or the regulator is faulty.'],
  ['LED current 12 mA (limits 8–15 mA)',0,'Inside the limits.'],
  ['Short circuit found between two pins that should be separate',1,'Probably a solder bridge: a blob joining two pins.'],
  ['C5 measures 9.7 µF (limits 8–12 µF)',0,'Inside the limits.'],
  ['5 V supply measures 5.6 V (limits 4.75–5.25 V)',1,'Too high: could damage parts.']]},'v-e5')},
 life:[['phone','Every phone board is tested like this before assembly.'],['car','Car electronics are tested at many stages.'],['factory','Test engineers design the fixtures and limits.']],
 check:[['A reading is exactly on the high limit. Usually…',['It passes (limits include their edges)','It fails','The test is skipped'],0,'Most test systems treat "between 950 and 1,050" as including both ends. Check your system\'s rules.'],
        ['What is a "solder bridge"?',['A blob of solder joining two pins that should be separate','A strong joint','A tool'],0,'A very common factory fault.']]},

{id:'v-e6', title:'Project: room monitor', proj:true, goal:'Combine three sensors and two outputs into one small smart-home controller.',
 learn:[
  {pic:'house', h:'The plan', p:'Sense temperature (GP26), light (GP27) and movement (GP14). Decide every second. Act with a lamp (GP15) and a fan (GP16).'},
  {pic:'branch', h:'The rules', p:'<b>Lamp:</b> on if someone moves AND it is dark. <b>Fan:</b> on if warmer than 26 °C. Each rule is one if.'},
  {pic:'chart', h:'A status line', p:'Each second, print one line with all the readings. That is your log, and it makes testing easy.'}],
 run(el){py(el,`from machine import Pin, ADC
import time

temp_sensor = ADC(26)
light_sensor = ADC(27)
motion = Pin(14, Pin.IN)
lamp = Pin(15, Pin.OUT)
fan = Pin(16, Pin.OUT)

for second in range(10):
    temp = round(temp_sensor.read_u16() / 65535 * 50, 1)
    light = light_sensor.read_u16() * 100 // 65535
    moving = motion.value() == 1

    if moving and light < 30:
        lamp.on()
    else:
        lamp.off()

    if temp > 26:
        fan.on()
    else:
        fan.off()

    print(second, "s  temp", temp, "C  light", light, "%  motion", moving)
    time.sleep(1)`,{id:'v-e6',
  board:[{pin:'26',type:'sensor',label:'Temperature'},{pin:'27',type:'sensor',label:'Light'},{pin:'14',type:'button',label:'Motion sensor (PIR)'},{pin:'15',type:'led',color:'#ffd23f',label:'Lamp'},{pin:'16',type:'motor',label:'Fan'}],
  scenarios:[{name:'Hot sunny afternoon',sensors:{'26':40000,'27':60000}},{name:'Evening, someone walks in',sensors:{'26':30000,'27':[[0,20000],[3,6000]]},buttons:{'14':[[4,7]]}},{name:'Empty cold night',sensors:{'26':18000,'27':2000}}],
  check:r=>K.ons(r,'15')+K.ons(r,'16')>=1?true:'Nothing switched on here, which might be correct! Try the other scenarios.',
  ok:'Your controller reacts to the room. Test all three scenarios to be sure every rule works.'})},
 life:[['house','Smart thermostats and motion lights do exactly this.'],['factory','Server rooms switch fans on by temperature.'],['car','Car climate control reads sensors and runs fans.']],
 check:[['The lamp should only come on when…',['Someone moves AND it is dark','It is hot','Always'],0,'Two conditions joined with "and".'],
        ['Why print a status line every second?',['It is a log that makes testing and fixing easy','To slow it down','It is required'],0,'Seeing the numbers explains the behaviour.']]}
],

/* ===================== AI CODING: Very advanced ===================== */
code: [

{id:'v-c1', title:'Saving to files', goal:'Make your program remember things even after it stops, by writing to a file.',
 learn:[
  {pic:'file', h:'Variables forget, files remember', p:'When a program ends, its variables vanish. A file stays on the device, ready for next time.'},
  {pic:'save', h:'"w" writes, "a" adds', p:'<code>open("log.txt", "w")</code> starts a fresh file. <code>"a"</code> (append) adds to the end of an existing one. Without a letter, it just reads.'},
  {pic:'list', h:'with … as f', p:'<code>with open(...) as f:</code> opens the file and closes it safely when the indented block finishes.'}],
 run(el){py(el,`# write a log file
with open("log.txt", "w") as f:
    f.write("08:00 Pump on\\n")
    f.write("08:05 Pump off\\n")

# read it back
with open("log.txt") as f:
    lines = f.readlines()

print("The log has", len(lines), "lines:")
for line in lines:
    print("  ", line.strip())`,{id:'v-c1',
  check:r=>/has 3 lines/.test(K.text(r))?true:'Challenge: before reading, open the file again with "a" and add a third line, like "08:30 Light on". The log should then have 3 lines.',
  ok:'Your program can now keep a diary.'})},
 life:[['phone','Your photos, notes and settings are all files.'],['clipboard','Test machines save a log file for every board.'],['game','Game save files remember your progress.']],
 check:[['Which mode adds to the end of a file?',['"a"','"w"','"r"'],0,'a = append.'],
        ['What happens when you open an existing file with "w"?',['It is wiped and started fresh','It is added to','Nothing'],0,'Careful with "w"!']],
 chips:[['What does \\n mean?','It means "new line". Without it, everything would be squashed onto one line.']]},

{id:'v-c2', title:'Dictionaries: look-up tables', goal:'Store pairs, like product → price, and look things up instantly by name.',
 learn:[
  {pic:'book', h:'Like a real dictionary', p:'You look up a word and get its meaning. A Python dictionary looks up a <b>key</b> and gives its <b>value</b>.'},
  {pic:'cart', h:'Curly brackets', p:'<code>prices = {"apple": 0.5, "milk": 1.75}</code>. Then <code>prices["milk"]</code> gives 1.75.'},
  {pic:'box', h:'Add or change any time', p:'<code>prices["eggs"] = 3.0</code> adds eggs. Use the same line again with a new number to change the price.'}],
 run(el){py(el,`prices = {"apple": 0.5, "bread": 2.25, "milk": 1.75}

print("Bread costs", prices["bread"])
prices["eggs"] = 3.0              # add a new item

basket = ["apple", "apple", "milk"]
total = 0
for item in basket:
    total = total + prices[item]
print("Total:", total)`,{id:'v-c2',
  check:r=>/Total:\s*5\.75/.test(K.text(r))?true:'Challenge: put "eggs" in the basket too. The total should become 5.75.',
  ok:'Price look-ups in one line. Shops and apps do this millions of times a day.'})},
 life:[['cart','Online shops look up prices by product code.'],['phone','Your contacts: name → phone number.'],['clipboard','Test limits: test name → low and high values.']],
 check:[['prices = {"tea": 2}. What is prices["tea"]?',['2','"tea"','An error'],0,'Look up the key, get the value.'],
        ['What happens with prices["coffee"] if coffee is not in the dictionary?',['A KeyError','It returns 0','It adds coffee'],0,'Check the key exists first.']]},

{id:'v-c3', title:'Automate a boring job', goal:'Let Python read a spreadsheet file and write the summary for you.',
 learn:[
  {pic:'file', h:'CSV = a simple spreadsheet', p:'A CSV file is a table saved as text, with commas between the columns. Excel and Google Sheets can save as CSV.'},
  {pic:'loop', h:'Read, split, count', p:'Read each line, split it at the commas into columns, then count or collect what you need.'},
  {pic:'clock', h:'Minutes saved every day', p:'A job that takes 20 minutes by hand runs in under a second. Do it daily and that is hours saved every month.'}],
 run(el){py(el,`with open("results.csv") as f:
    rows = f.read().strip().split("\\n")[1:]    # skip the header line

passed = 0
failed = []
for row in rows:
    board, result, reason = row.split(",")
    if result == "PASS":
        passed = passed + 1
    else:
        failed.append(board + " (" + reason + ")")

print("Boards tested:", len(rows))
print("Passed:", passed)
print("Failed:", ", ".join(failed))`,{id:'v-c3',files:{'results.csv':RESULTS_CSV},
  check:r=>/%/.test(K.text(r))?true:'Challenge: print the pass rate as a percentage, e.g. <code>print("Pass rate:", passed * 100 // len(rows), "%")</code>.',
  ok:'A daily report in under a second.'})},
 life:[['clipboard','Daily test reports in factories.'],['mail','Summaries of sales or orders.'],['house','Tidying a list of bills or meter readings.']],
 check:[['What is a CSV file?',['A table saved as text with commas between columns','A picture','A program'],0,'Any spreadsheet app can open it.'],
        ['row.split(",") does what?',['Cuts the line into pieces at every comma','Joins lines','Deletes commas'],0,'One piece per column.']],
 chips:[['Can Python make Excel files?','Yes, with extra libraries like openpyxl on a normal computer. CSV is the simplest start and works everywhere.']]},

{id:'v-c4', title:'Plan before you prompt', goal:'For bigger programs, a plan in plain words beats one giant prompt.',
 learn:[
  {pic:'list', h:'Write the plan in plain words', p:'"Read the sensor every minute, save to a file, and email me if it gets too hot." That is the plan, with no code yet.'},
  {pic:'box', h:'Break it into pieces', p:'Read → decide → act → log. Each piece is small enough for the AI to get right, and for you to test.'},
  {pic:'check', h:'Join only tested pieces', p:'Put pieces together only after each one works on its own. If something breaks, you know which piece.'}],
 run(el){order(el,['Write in plain words what the program must do','Split it into small pieces (read, decide, act, log)','Ask the AI for one piece at a time','Test each piece before joining them','Ask the AI to review the whole program for mistakes'],'v-c4',{ok:'This is how big programs get built, by people and AI together.'})},
 life:[['house','Builders follow plans, room by room.'],['book','A recipe book is a plan split into steps.'],['factory','Production lines are pieces tested separately.']],
 check:[['Why ask for one piece at a time?',['Small pieces are easier to get right and test','It uses more AI','It is slower'],0,'Smaller is safer.'],
        ['When should pieces be joined?',['After each one works on its own','Straight away','Never'],0,'Test, then join.']]},

{id:'v-c5', title:'Quick check', goal:'Five quick questions. Retry as often as you like.',
 run(el){quiz(el,[
  ['open("log.txt", "a") will…',['Add to the end of the file','Delete the file','Only read'],0,'a = append.'],
  ['prices["milk"] looks up…',['The value stored under the key "milk"','The first item','Every item'],0,'Key → value.'],
  ['A relay is used to…',['Let a small signal switch a bigger device','Measure temperature','Store charge'],0,'A switch flipped by a magnet.'],
  ['The 5 V supply reads 5.6 V, limits 4.75–5.25 V. Result?',['FAIL','PASS','Retest forever'],0,'Above the high limit.'],
  ['Best way to build a big program with AI?',['Plan, split into pieces, test each one','One giant prompt','Guess'],0,'Small, tested pieces.']],'v-c5')}},

{id:'v-c6', title:'Project: daily report generator with AI', proj:true, goal:'Ask AI for a script that turns a day of temperature readings into a short report.',
 learn:[
  {pic:'file', h:'The data', p:'A file <code>temps.csv</code> has two columns: <b>time</b> and <b>temp</b>, one row per hour from 06:00 to 17:00.'},
  {pic:'chat', h:'Your prompt', p:'Describe the file (name and columns), what to calculate (lowest, highest, average, hours above 25 °C), and ask for plain Python with comments.'},
  {pic:'check', h:'Check the numbers', p:'Look at the file yourself. Does the highest temperature in the report match? Always check a couple of numbers by hand.'}],
 run(el){aiProject(el,{kind:'py',ask:'Example: "Write plain Python 3 (no extra libraries). Read temps.csv which has a header row and columns time,temp. Print the lowest, highest and average temperature (1 decimal) and how many hours were above 25 C. I\'m a beginner: add short comments."',
  files:{'temps.csv':TEMPS_CSV},id:'v-c6',
  fallback:`# read the file and skip the header row
with open("temps.csv") as f:
    lines = f.read().strip().split("\\n")[1:]

temps = []
for line in lines:
    time, temp = line.split(",")    # split into the two columns
    temps.append(float(temp))       # keep the temperature as a number

hot_hours = 0
for t in temps:
    if t > 25:
        hot_hours = hot_hours + 1

print("Lowest:", min(temps), "C")
print("Highest:", max(temps), "C")
print("Average:", round(sum(temps) / len(temps), 1), "C")
print("Hours above 25 C:", hot_hours)`,
  check:r=>/average/i.test(K.text(r))?true:'The report should include the average temperature.',
  ok:'Now check one number by hand: is the highest really 28.4 °C?'})},
 life:[['thermo','Weather apps summarise the day like this.'],['factory','Daily production summaries.'],['heart','Health apps summarise your steps and sleep.']],
 check:[['Why check a few numbers by hand?',['AI code can calculate the wrong thing','It is fun','Python is often wrong'],0,'Trust, but verify.'],
        ['What should a data prompt always include?',['The file name and its columns','Your favourite colour','Nothing'],0,'The AI cannot see your file.']]}
]
};
});
