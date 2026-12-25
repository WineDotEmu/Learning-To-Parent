// Safety and protection guides (kind "guide", same shape as early-years.js). Loaded after early-years.js.
// Sources, cross-checks and disagreements: sources/Child Safety and Protection - Research Findings (Dec 2026).md
(function () {
  const C = window.CONTENT;
  const RCH = "https://www.rch.org.au/kidsinfo/fact_sheets/";
  const RC = "https://raisingchildren.net.au/";
  const CS = "https://www.childsafety.gov.au/";
  const ES = "https://www.esafety.gov.au/";
  const BH = "https://www.betterhealth.vic.gov.au/health/healthyliving/";
  const KN = "https://www.kidsafensw.org/safety/";
  const REPORT = "Child protection: ACT 1300 556 729, NSW 132 111, NT 1800 700 250, Qld 1800 177 135 (after hours), SA 131 478, Tas 1800 000 123, Vic 13 12 78 (after hours), WA 1800 273 889. Queensland and Victoria use local daytime numbers: see Make a report, below.";
  const L = {
    report: { t: "National Office for Child Safety: make a report", url: CS + "make-report" },
    support: { t: "National Office for Child Safety: get support", url: CS + "get-support" },
    accce: { t: "Police (ACCCE): report online abuse of a child", url: "https://www.accce.gov.au/report" }
  };

  const cards = [
    // ---------- ROADS AND WHEELS ----------
    {
      id: "safe-roads", title: "Walking near roads", emoji: "🚸",
      blurb: "When to hold hands, what to teach, and when they can cross alone.",
      guidance: [
        "Hold hands near any traffic until at least 8: roads, footpaths, driveways and car parks. If your hands are full, they hold the pram, the trolley or your clothes.",
        "Supervise closely near traffic until at least 10. Raising Children says 11 to 12. Knowing the rules isn't the same as remembering them when a friend calls out.",
        "Why it takes so long: younger children are hard for drivers to see, get distracted, and can't judge how fast a car is coming or where a sound is from.",
        "Teach \"stop, look, listen, think\" every time. Stop at the kerb, look every way, listen, then decide if it's safe.",
        "Cross at lights, crossings or corners. Stop at each driveway and check for cars. At railway crossings, wait for the gates and lights, and check for a second train.",
        "Under 5: say what you're doing out loud, and let them help decide while you make the call. Ages 5 to 9: ask them, \"Is it safe now? How do you know?\" From 10: let them lead while you watch.",
        "They may be ready to go alone when they follow the rules without reminders, choose safe places to cross, judge the speed and distance of cars, and expect drivers to do odd things. There's no magic birthday.",
        "Before the first solo walk, plan the route together, walk it several times, and choose bright clothes."
      ],
      partner: ["Use the same words and the same rule about hands, so it's never up for debate.", "Put your phone away at the kerb. They copy what you do."],
      help_when: [
        "Call 000: a child hit by a vehicle who is badly hurt, drowsy, confused, in severe pain or bleeding heavily. Don't move them unless they're in danger.",
        "See a doctor the same day after any knock from a car, even if they seem fine."
      ],
      links: [
        { t: "Raising Children: road, pedestrian and driveway safety", url: RC + "school-age/safety/car-pedestrian-safety/pedestrian-safety" },
        { t: "Better Health: road safety by age", url: BH + "road-and-traffic-safety-for-children" },
        { t: "Kids and Traffic: key messages", url: "https://kidsandtraffic.mq.edu.au/" },
        { t: "Kidsafe NSW: pedestrian safety", url: KN + "road-safety/pedestrian-safety/" }
      ],
      tip: "On your next walk, ask your child to tell you when it's safe to cross, and why.",
      sources: ["Raising Children Network", "Better Health Channel (Victoria)", "Kids and Traffic, Macquarie University", "Kidsafe NSW"]
    },
    {
      id: "safe-driveways", title: "Driveways and car parks", emoji: "🚗",
      blurb: "Most at risk: toddlers, at home, with someone they know driving.",
      guidance: [
        "A driveway is a small road. It's not a place to play.",
        "Before any car moves, know where every child is. Hold their hand or hold them close until it has gone.",
        "On your own and need to move the car, even a little? Put the children in the car with you, buckled in.",
        "Walk around the car and look before you get in. Cameras and sensors help, but don't rely on them. Most cars have a large blind zone behind them.",
        "Block the way from the house and play area to the driveway: a fence, a gate or a door they can't open.",
        "Say goodbye to visitors from inside, or from the porch. Many children run out to wave.",
        "In car parks, hold hands the whole way. Reversing drivers can't see small children.",
        "Getting out: use the rear door on the kerb side. With a baby and a toddler, the toddler gets in first and out last."
      ],
      partner: ["Agree on a simple check before anyone drives off: \"Who has the kids?\" Someone has to answer.", "Tell grandparents, visitors and delivery drivers there are small children here."],
      help_when: [
        "Call 000 straight away if a child has been hit or run over, even slowly. Injuries inside the body may not show.",
        "If a wheel went over any part of them, they need to go to hospital, even if they get up and walk."
      ],
      links: [
        { t: "Kidsafe NSW: driveway safety", url: KN + "road-safety/driveway-safety/" },
        { t: "Raising Children: driveway safety", url: RC + "school-age/safety/car-pedestrian-safety/pedestrian-safety" }
      ],
      tip: "Today, stand in your driveway and work out how a 2-year-old would get there. Close that gap.",
      sources: ["Kidsafe NSW", "Raising Children Network", "Kids and Traffic, Macquarie University"]
    },
    {
      id: "safe-car-seats", title: "Car seats and boosters", emoji: "💺",
      blurb: "Which seat, for how long, and when they can sit in the front.",
      guidance: [
        "Go by size, not birthday. The law is the minimum. Keep your child in each seat until they outgrow it, using the shoulder markers on the seat.",
        "THE LAW. Under 6 months: rear-facing. 6 months to 4 years: rear- or forward-facing seat with a harness. 4 to under 7: forward-facing seat with a harness, or a booster. 7 and over: booster or seatbelt.",
        "SAFEST. Rear-facing as long as they fit, ideally to 2 or 3. Then a harness as long as they fit, often to about 8. Then a booster until they pass the 5-step test.",
        "THE 5-STEP TEST. Back against the seat? Knees bend over the edge? Sash across the middle of the shoulder? Lap belt low on the hips, touching the thighs? Can they stay like that the whole trip? Five yeses means no booster.",
        "Most children don't pass until 10 to 12. Test again in each car, because seats differ. Height alone isn't a good guide.",
        "FRONT SEAT. Under 4: not allowed if the car has back seats. Ages 4 to under 7: only if every back seat is taken by a child under 7. Safest: in the back until 13. The risk of injury in the front is nearly double.",
        "Buckle up for every trip, however short. Harness firm, straps not twisted, seatbelt low on the hips and never across the tummy.",
        "Buy seats marked AS/NZS 1754. Overseas seats without it are illegal here. Don't use one that's been in a crash, is over 10 years old, or has a history you don't know.",
        "Use their proper seat in taxis, rideshares and hire cars too. Rules for taxis differ by state, but the risk doesn't."
      ],
      partner: ["Both learn to fit the seat and do up the harness, and show grandparents.", "Have it checked by an authorised fitter. Ask your council or Kidsafe about free checking days."],
      help_when: [
        "After any crash, call 000 if anyone is hurt. Have your child checked by a doctor if they have pain, bruising from the belt, tummy pain, vomiting or a headache.",
        "Your child has a disability or a plaster cast, or was born very small or early: ask your hospital, occupational therapist or Kidsafe about the right seat."
      ],
      links: [
        { t: "RCH: car seat safety", url: RCH + "Safety_Child_car_seats/" },
        { t: "NeuRA and Kidsafe: national best practice guidelines", url: "https://neura.edu.au/crs-guidelines" },
        { t: "Better Health: child safety in the car", url: BH + "child-safety-in-the-car" },
        { t: "Kidsafe NSW: child car seats", url: KN + "road-safety/child-car-seats-child-restraints/" }
      ],
      tip: "Do the 5-step test with your child in your car this week.",
      sources: ["Royal Children's Hospital Melbourne", "NeuRA and Kidsafe national guidelines (2021)", "Better Health Channel (Victoria)", "Kids and Traffic, Macquarie University"]
    },
    {
      id: "safe-bikes", title: "Bikes, scooters and helmets", emoji: "🚲",
      blurb: "Helmets that fit, where to ride, and the skills to teach first.",
      guidance: [
        "Helmet on, every ride, from the very first trike or balance bike. It cuts the risk of a head injury by more than half.",
        "THE FIT. Level on the head, sitting just above the eyebrows. Strap done up firmly and not twisted. It shouldn't slide forward, back or sideways. Buy one that meets the Australian standard.",
        "Replace a helmet after a crash, or if it has cracks.",
        "Helmet OFF at the playground. It can catch on equipment and strangle a child.",
        "Get a bike that fits now, not one to grow into. Standing over it with both feet flat, there should be a gap of 2 cm or more, or 5 cm for BMX and mountain bikes.",
        "Teach these before going near cars: ride in a straight line, brake well, turn, and stop at every driveway.",
        "Where to ride: paths and footpaths, with an adult close by. In Victoria children under 13 can ride on the footpath; in NSW it's under 16. An adult supervising them can ride there too. Other states have their own rules.",
        "Not on the road before 13, says Better Health. After that, ride together first and pick the quietest route.",
        "Scooters tip easily, because the wheels are small. Add wrist, elbow and knee guards. Some child safety experts say to wait until 8. If yours starts earlier, stay close, on a flat path away from cars.",
        "Before each ride: tyres hard, brakes work, nothing rattles. Closed shoes, bright clothes."
      ],
      partner: ["Wear your own helmet. Children are much more likely to wear theirs.", "Take turns doing a weekend ride, so they get lots of practice with an adult."],
      help_when: [
        "Call 000 after a crash: knocked out, a seizure, confused, very drowsy, neck pain, or badly hurt. See Head knocks and concussion.",
        "Go to hospital: vomiting more than once or a bad headache after a head knock, a bent or very painful limb, or tummy pain after hitting the handlebars."
      ],
      links: [
        { t: "Better Health: bicycle safety and children", url: BH + "bicycle-safety-and-children" },
        { t: "Better Health: scooters and child safety", url: BH + "scooters-and-child-safety" },
        { t: "Kidsafe NSW: bikes and wheeled toys", url: KN + "road-safety/bikes-and-wheeled-toys/" },
        { t: "NSW Government: where you can ride", url: "https://www.nsw.gov.au/driving-boating-and-transport/bikes-e-bikes-e-scooters/riding-bikes-electric-bikes-powered-devices" }
      ],
      tip: "Check your child's helmet today: level, snug, and strap firm. Heads grow.",
      sources: ["Better Health Channel (Victoria)", "Royal Children's Hospital Melbourne", "Kidsafe NSW", "NSW Government"]
    },
    // ---------- HOME AND PLAY ----------
    {
      id: "safe-falls", title: "Falls, windows and furniture", emoji: "🪟",
      blurb: "The falls that do real harm, and the cheap fixes.",
      guidance: [
        "Falls are the top reason children are treated in hospital for an injury. Small tumbles are part of learning. Your job is to stop the big ones.",
        "WINDOWS AND BALCONIES. A flyscreen won't hold a child. Lock windows, or fit a stop so they open less than 10 cm. Children aged 2 to 4 are most at risk.",
        "Move beds, chairs, pots and anything they can climb away from windows and balcony rails.",
        "FURNITURE AND TVs. Strap them to the wall. About two Australian children die each year when furniture or a TV falls on them, and more than half of the injuries are in children under 4.",
        "Put heavy things in low drawers, keep drawers shut, and don't leave toys or remotes on top. Children climb to get them.",
        "Renting? Ask in writing to fix furniture to the wall, and offer to repair the holes when you leave.",
        "BUNK BEDS aren't recommended under 9. The top bunk needs a guardrail, and bunks aren't for playing on.",
        "STAIRS AND FLOORS. Gates at the top and bottom for toddlers. Wipe up spills. No running with scissors, glass or anything in the mouth.",
        "TROLLEYS. Harness on. No standing in it or riding on the side."
      ],
      partner: ["Walk through each room at your child's height and ask, \"What would I climb?\"", "Ask grandparents to do the same with their TV, drawers and windows."],
      help_when: [
        "Call 000: a fall from a window or balcony, or from higher than 1 metre onto their head, trouble breathing, knocked out, a seizure, neck pain, or a child trapped under furniture.",
        "Go to hospital: vomiting more than once or a bad headache after a head knock, tummy pain after a fall, or a limb they won't use. See Head knocks and concussion."
      ],
      links: [
        { t: "RCH: preventing falls", url: RCH + "Safety_Preventing_falls/" },
        { t: "RCH: furniture tip-over prevention", url: RCH + "Safety_Furniture_tip_over_prevention/" },
        { t: "Kidsafe NSW: windows and balconies", url: KN + "home-community-safety/falls-prevention/window-and-balcony-safety/" }
      ],
      tip: "Strap your tallest set of drawers to the wall this weekend.",
      sources: ["Royal Children's Hospital Melbourne", "Kidsafe NSW"]
    },
    {
      id: "safe-home", title: "Fire, cords and hidden home dangers", emoji: "🏠",
      blurb: "Smoke alarms, an escape plan, blind cords and unsafe toys.",
      guidance: [
        "SMOKE ALARMS are the law in every Australian home. Fire services say to put them in every bedroom, hallway and living area, and to link them so they all sound together. Children are less likely than adults to wake to one.",
        "Test them every month. Change 9-volt batteries once a year. Replace the whole alarm at 10 years.",
        "ESCAPE PLAN. Two ways out of every room, a meeting place outside, and who helps which child. Practise it regularly. Keep keys in or beside the locks.",
        "IN A FIRE. Get down low, get out, stay out, call 000. Never go back for a pet or a phone.",
        "CHARGING. Charge e-bikes and e-scooters outside or in the garage, with the right charger, and not overnight. No phones charging on beds or couches.",
        "BLIND CORDS can strangle a child without a sound. Wrap them on a cleat at least 1.6 m up, or go cordless. Keep cots, beds and chairs away from them.",
        "Take off hoods, scarves and necklaces for sleep and for the playground.",
        "TOYS. Follow the age label: it's about safety, not cleverness. Check that battery covers are screwed shut. Be careful with toys bought second-hand, at markets or online.",
        "Button batteries, loose magnets and water beads can kill or badly injure. Keep them out of the house, or locked away. See Poisons, button batteries and swallowed things.",
        "Keep children away from treadmills and other gym gear. Close boxes, chests and old fridges so they can't get shut in."
      ],
      partner: ["Decide tonight who gets which child if the alarm goes off.", "One of you tests the alarms on the first of each month."],
      help_when: [
        "Fire: get everyone out, then call 000.",
        "Call 000 for a child caught in a cord who is unconscious, struggling to breathe, or was limp. Free their neck and start CPR if they aren't breathing normally.",
        "Swallowed a button battery or magnets: call 000 or go straight to the emergency department. Don't wait for symptoms."
      ],
      links: [
        { t: "Raising Children: house fires", url: RC + "preschoolers/safety/burns-scalds-fire/house-fires" },
        { t: "Raising Children: strangulation and suffocation", url: RC + "toddlers/safety/choking-strangulation/strangulation-suffocation" },
        { t: "RCH: safety around the home", url: RCH + "Safety_Around_the_home/" },
        { t: "RCH: toy safety", url: RCH + "Toy_Safety_for_Children/" }
      ],
      tip: "Press the test button on every smoke alarm today, with your child listening, so they know the sound.",
      sources: ["Raising Children Network", "Royal Children's Hospital Melbourne"]
    },
    {
      id: "safe-play", title: "Playgrounds and trampolines", emoji: "🛝",
      blurb: "Let them climb, and cut the risk of the bad breaks.",
      guidance: [
        "Climbing and a bit of risk are good for children. The aim is to avoid serious injuries, not every bruise.",
        "Under 5: watch them the whole time outdoors. Older children need an adult near trampolines and new equipment.",
        "Height matters most. Under 5s: nothing over 1.5 m. Older children: 2 m or less is safer.",
        "Check the ground. Soft-fall under swings and climbing frames, at least 30 cm deep if it's woodchips. Not concrete or hard dirt.",
        "Helmet, scarf and hood cords off before they climb. Closed shoes with grip.",
        "TRAMPOLINES aren't recommended under 6. For older children: one at a time, an adult watching, no somersaults, nobody underneath, and no food or lollies.",
        "Trampoline set-up: a net and pads, on grass, away from walls, trees and wires. Check for holes and rust.",
        "Home swings and frames: fixed firmly in the ground, no gaps that can trap a head, and nothing walking past the swing."
      ],
      partner: ["Swap roles at the park: one watches the climber, one takes the toddler.", "Agree on the trampoline rules and tell visiting children before they start."],
      help_when: [
        "Call 000: neck or back pain after a fall, knocked out, or trouble breathing. Keep them still.",
        "Go to hospital: a bent, very swollen or very painful arm or leg, or one they won't use after a fall. See Cuts, nosebleeds and broken bones."
      ],
      links: [
        { t: "RCH: backyards and playgrounds", url: RCH + "Safety_Backyards_and_playgrounds/" },
        { t: "RCH: preventing falls", url: RCH + "Safety_Preventing_falls/" }
      ],
      tip: "Make \"one at a time\" the only trampoline rule they need to remember.",
      sources: ["Royal Children's Hospital Melbourne", "Raising Children Network"]
    },
    {
      id: "safe-dogs", title: "Kids and dogs", emoji: "🐕",
      blurb: "Any dog can bite, and it's usually one they know.",
      guidance: [
        "Most bites happen at home, from the family dog or a friend's dog. Children under 5 are most at risk.",
        "Never leave a baby or young child alone with a dog, however gentle it is. Supervising means within arm's reach, watching. If you can't do that, put a door or gate between them.",
        "Leave a dog alone when it's sleeping, eating, chewing, tied up, sick, hurt or with puppies.",
        "Teach them: no hugging, kissing, riding, teasing or taking things from a dog. If it has your toy, come and get me.",
        "Signs a dog wants space: lifting its lips, growling, backing away, raised hair, staring. Stop and move away calmly.",
        "TO PAT A DOG. Ask the owner, even if you know the dog. Walk up slowly, in a curve. Let it sniff the back of your closed hand. Stroke from collar to tail, not on the head.",
        "IF A STRANGE DOG COMES UP. Stand still like a tree, arms by your sides, quiet, eyes on the ground. Knocked over? Curl into a ball and keep still. Don't run."
      ],
      partner: ["Set up a dog-free space for the child and a child-free space for the dog.", "At other people's houses, ask for the dog to be put away, and don't feel rude."],
      help_when: [
        "Call 000 for heavy bleeding, or a bad bite to the face, head or neck.",
        "See a doctor the same day for any bite that breaks the skin. Bites get infected easily, and they may need antibiotics or a tetanus booster. See Cuts, nosebleeds and broken bones.",
        "Your dog growls or snaps at your child: separate them now and talk to your vet."
      ],
      links: [
        { t: "Raising Children: dog safety", url: RC + "preschoolers/safety/home-pets/dogs" },
        { t: "RCH: keeping kids safe around dogs", url: "https://blogs.rch.org.au/news/dogs-and-kids/" }
      ],
      tip: "Play \"be a tree\" together: freeze, arms down, look at your toes.",
      sources: ["Raising Children Network", "Royal Children's Hospital Melbourne"]
    },
    {
      id: "safe-farms", title: "Farms, quad bikes and big machines", emoji: "🚜",
      blurb: "For farm families, and for kids visiting one.",
      guidance: [
        "No child under 16 on a quad bike, as driver or passenger. That includes the small ones sold for children. They roll, and they crush.",
        "No rides on tractors, ride-on mowers or any machine that isn't built for passengers.",
        "Fence a safe play area near the house, with shade and things to do. Fence dams, tanks, dips and creeks too, where you can. Drowning is one of the main dangers for children on farms.",
        "Take the keys out of every vehicle and machine. Lock up chemicals and guns.",
        "Set no-go zones and show them why: silos, grain, machinery, animal pens, hay stacks and ladders.",
        "Older children can help with jobs that match their age, with training, safety gear and an adult there.",
        "Under 5s need someone whose only job is watching them. You can't do that and farm work."
      ],
      partner: ["Decide each morning who has the children, and say it out loud.", "Visiting a farm? Ask about dams, dogs, machinery and quads before the children get out of the car."],
      help_when: [
        "Call 000 for any rollover, crush, or child caught in a machine, even if they seem all right. Know your address or GPS location.",
        "Poisons Information Centre, 24/7: 13 11 26, for any contact with farm chemicals."
      ],
      links: [
        { t: "RCH: quad bikes", url: RCH + "Safety_Quad_bikes/" },
        { t: "Better Health: farm safety for children", url: BH + "farm-safety-children" },
        { t: "Kidsafe NSW: safety on farms", url: KN + "home-community-safety/safety-on-farms/" }
      ],
      tip: "Take the keys out of every machine tonight, and pick one hook where they live.",
      sources: ["Royal Children's Hospital Melbourne", "Better Health Channel (Victoria)", "Kidsafe NSW"]
    },
    // ---------- PROTECTING KIDS FROM SEXUAL ABUSE ----------
    {
      id: "protect-body-safety", title: "Body safety: what to teach, by age", emoji: "🧍",
      blurb: "Small, calm talks from toddlerhood that help children speak up.",
      guidance: [
        "These talks help children notice when something is wrong and tell you. Keeping them safe is still the adults' job, never theirs.",
        "Keep it short, ordinary and often: in the bath, in the car, with a book. A calm voice shows them it's OK to talk about.",
        "FROM 1 OR 2. Use real names for body parts: penis, scrotum, vulva, vagina, bottom, nipples. Tell them what you're doing when you wash or change them.",
        "AGES 3 TO 5. \"Your body belongs to you. No one should touch or look at your private parts, or show you theirs, without a good reason.\" A good reason is a doctor or nurse, with you there.",
        "Surprises, not secrets. A surprise makes people happy and gets told soon. A secret about bodies, or one that feels yucky, always gets told, even if someone said not to.",
        "Body clues. A funny tummy, a fast heart or shaky legs mean \"this doesn't feel safe\". Move away and tell someone.",
        "Pick a safety team together: about five adults, some outside your home, such as a teacher or aunt. If one doesn't listen, tell the next, and keep telling.",
        "They choose hugs. A wave or high five is fine, even with grandparents. When they say stop, stop tickling straight away. Teach them to stop when others say no, too.",
        "AGES 6 TO 11. Add photos and screens: no one should ask for pictures of your body or show you rude ones. Explain that it could be someone you know and like, or another child. Freezing or not saying no doesn't make it your fault.",
        "Ask \"what would you do if...\" A friend's brother wanted to play a secret game? You felt strange at a sleepover? I was late to pick you up?",
        "Say this more than once: \"You can tell me anything. I'll believe you, and you won't be in trouble.\""
      ],
      partner: ["Use the same words for body parts, and tell grandparents and carers which words you use.", "Back each other up when a relative is upset about not getting a hug."],
      help_when: [
        "Your child says something that worries you: stay calm, listen, and see If a child tells you.",
        "Your child has a disability, or uses signs or a device to talk: ask their therapist or school to help teach these words. They're at higher risk, so these talks matter even more."
      ],
      links: [
        { t: "National Office for Child Safety: talking with preschoolers", url: CS + "having-conversations/having-conversations-children-and-young-people/preschool-age-children" },
        { t: "National Office for Child Safety: talking with primary school children", url: CS + "having-conversations/having-conversations-children-and-young-people/primary-school-age-children" },
        { t: "Raising Children: talking to children about sexual abuse", url: RC + "school-age/safety/child-sexual-abuse/child-sexual-abuse-talking-to-children" },
        { t: "eSafety: talking with 0 to 12 year olds", url: ES + "parents/issues-and-advice/protecting-children-from-sexual-abuse-online/talking-with-0-to-12" }
      ],
      tip: "Tonight, ask your child to name five adults they could tell if something felt wrong.",
      sources: ["National Office for Child Safety", "Raising Children Network", "eSafety Commissioner", "Kids Helpline", "Daniel Morcombe Foundation"]
    },
    {
      id: "protect-safe-adults", title: "Keeping kids safe from sexual abuse", emoji: "🛡️",
      blurb: "The facts, and what adults can do at home, sleepovers and clubs.",
      guidance: [
        "It's common, and it's preventable. In a national study, more than 1 in 4 Australians (28.5%) had been sexually abused before 18.",
        "It's usually someone the child knows, not a stranger: family, a family friend, a partner, someone who works with them, or another young person. You can't tell by looking.",
        "About 1 in 7 Australians were harmed by another child or teenager, so think about older kids too.",
        "What protects children most is adults who pay attention, and a child who knows they'll be believed.",
        "AT HOME. Doors open during play. Bathrooms are private. Avoid leaving your child alone out of sight with an adult or much older child when you don't need to.",
        "SLEEPOVERS AND PLAYDATES. Ask who'll be there, who's supervising, and where they'll sleep. Agree on a code word that means \"come and get me, no questions\". It's fine to say no to sleepovers.",
        "CLUBS, LESSONS, CARE AND CHURCH. Ask: how do you keep children safe? Who has a Working with Children Check? Can one adult ever be alone with a child? How do staff message kids? Can parents drop in? Who do I tell if I'm worried? See Choosing care, clubs and sitters.",
        "A Working with Children Check is one safeguard. It doesn't prove someone is safe.",
        "Trust your unease. You don't need proof to say no to a lift, an outing or private coaching. Being polite matters less than your child."
      ],
      partner: ["Agree on your family's rules for sleepovers, lifts and babysitters before someone asks.", "Say it out loud to each other: if either of us feels uneasy about someone, we act on it."],
      help_when: [
        "A child is in danger now: call 000.",
        "You suspect abuse: police on 131 444, or child protection in your state. You don't need proof. See If a child tells you.",
        "You're worried about someone's behaviour or thoughts about children, including your own: Stop It Now! Australia, free and anonymous, 1800 01 1800.",
        "This brings up something from your own past: Blue Knot, 1300 657 380, or 1800RESPECT, 1800 737 732, 24/7."
      ],
      links: [
        { t: "Raising Children: safeguarding children", url: RC + "preschoolers/safety/child-sexual-abuse/child-sexual-abuse-safeguarding-children" },
        { t: "National Office for Child Safety: questions to ask organisations", url: CS + "having-conversations/having-conversations-organisations" },
        { t: "National Office for Child Safety: who abuses children", url: CS + "about-child-sexual-abuse/who-perpetrates-child-sexual-abuse" },
        { t: "Stop It Now! Australia", url: "https://www.stopitnow.org.au/" },
        L.support
      ],
      tip: "Pick your family's code word this week and practise using it.",
      sources: ["National Office for Child Safety", "Raising Children Network", "Australian Child Maltreatment Study (2023)"]
    },
    {
      id: "protect-grooming", title: "Grooming and warning signs", emoji: "🔎",
      blurb: "How trust gets misused, and changes in a child to take seriously.",
      guidance: [
        "Grooming is building trust with a child, and often their family, in order to abuse them. It can be slow, and it can look like kindness.",
        "WATCH FOR AN ADULT OR OLDER CHILD WHO: singles out one child as special, gives gifts, finds reasons to be alone with them, ignores your limits, messages them privately, keeps secrets with them, or keeps touching when the child doesn't like it.",
        "With parents, it can look like endless favours, free babysitting, praise, or moving fast in a new relationship.",
        "One of these alone may mean nothing. Look for a pattern. Someone who argues, sulks or goes around you when you say no is a red flag.",
        "CHANGES IN A CHILD. New fear of a person or place, nightmares, going back to bedwetting, sudden anger or sadness, pulling away from friends, hurting themselves, tummy aches or headaches, sexual words or play beyond their age, unexplained gifts, or a new secret.",
        "BODY SIGNS. Pain, itching, bleeding, bruising or discharge around the genitals or bottom, or pain going to the toilet. These often have an ordinary cause, but a doctor should check.",
        "These signs can come from many kinds of stress. They mean \"find out more\", not \"it's certain\". Some children show no signs at all.",
        "IF YOU'RE UNEASY. Stop time alone with that person now. Ask your child open questions: \"What do you do together? Is there anything you don't like?\" Write down what you notice, with dates."
      ],
      partner: ["Compare notes. Each of you may have seen one piece.", "If one of you likes the person, still act on the other's worry. You can be cautious without accusing anyone."],
      help_when: [
        "You think a child is being groomed or abused: police on 131 444 (000 if in danger) or child protection. Don't confront the person first.",
        "Want to talk it through? Bravehearts, 1800 272 831 (weekdays 8:30am to 4:30pm), or 1800RESPECT, 1800 737 732, 24/7.",
        "Injury, bleeding, discharge or pain around the genitals or bottom: see a doctor today, or go to hospital."
      ],
      links: [
        { t: "Raising Children: signs of grooming", url: RC + "school-age/safety/online-safety/grooming-signs" },
        { t: "National Office for Child Safety: grooming", url: CS + "about-child-sexual-abuse/grooming" },
        { t: "National Office for Child Safety: signs and indicators", url: CS + "about-child-sexual-abuse/signs-and-indicators-child-sexual-abuse" },
        L.report
      ],
      tip: "Ask your child, \"Who's your favourite grown-up at footy (or dance, or care), and why?\" Then listen.",
      sources: ["National Office for Child Safety", "Raising Children Network", "Kids Helpline"]
    },
    {
      id: "protect-online", title: "Protecting kids from abuse online", emoji: "🎮",
      blurb: "Games, chat and photos: what to set up, say and do.",
      guidance: [
        "It can start in a game or chat your child already uses. Nearly 1 in 5 young Australians had an adult try to sexually groom them online before 18. Of those, 1 in 4 were under 12.",
        "Often the person pretends to be a child, is friendly for a while, then asks to move to a private app.",
        "SET UP. Devices in shared rooms. Chat off, or friends only. Accounts private. Location off. Friends lists only of people they know in real life. Play the game with them.",
        "Social media: since December 2025, platforms such as Instagram, TikTok, Snapchat and YouTube have to stop under-16s having accounts. Most games and messaging apps aren't covered, so the risk hasn't gone.",
        "TEACH THEM TO TELL YOU IF SOMEONE: asks for a photo or to turn on the camera, says keep it secret, offers gifts or game money, asks which room they're in, talks about bodies or kissing, or wants to meet.",
        "One rule to remember: \"No one should ask for pictures of your body. If they do, or you've already sent one, tell me. You won't be in trouble, and I won't take your device away for telling me.\"",
        "IF IT HAPPENS. Stay calm and thank them for telling you. Don't pay, and don't reply. Save usernames, links, dates and messages before you block. Don't delete the account.",
        "Screenshot the chat, but never a sexual image of a child, even as evidence. Copying, saving or sending one is against the law. Leave the device as it is and ask the police what to do.",
        "Watch for: secrecy about a new online friend, screens at odd hours, new accounts, or distress after a message."
      ],
      partner: ["Set up parental controls together, so both of you can change them.", "Agree that nobody gets punished for telling. One angry reaction can end the telling."],
      help_when: [
        "Your child is in danger, or has arranged to meet someone: call 000.",
        "Grooming, threats or requests for images: report to the police-led ACCCE at accce.gov.au/report.",
        "An image has been shared: report it at esafety.gov.au/report to get it taken down.",
        "Your child wants to talk to someone: Kids Helpline, 1800 55 1800, 24/7, ages 5 to 25."
      ],
      links: [
        L.accce,
        { t: "eSafety: child grooming", url: ES + "parents/issues-and-advice/grooming-or-unwanted-contact" },
        { t: "eSafety: report", url: ES + "report" },
        { t: "eSafety: social media age restrictions", url: ES + "about-us/industry-regulation/social-media-age-restrictions" }
      ],
      tip: "Sit down and play your child's favourite online game with them. Ask who they talk to there.",
      sources: ["eSafety Commissioner", "Australian Centre to Counter Child Exploitation", "ThinkUKnow (Australian Federal Police)", "National Office for Child Safety"]
    },
    {
      id: "protect-normal-play", title: "Sexual behaviour: what's normal, what's not", emoji: "🚦",
      blurb: "Curiosity is part of growing up. How to tell when to get help.",
      guidance: [
        "Most of it is normal curiosity. It's usually light-hearted, now and then, between children of about the same age and size who are both happy, and easy to redirect.",
        "OFTEN NORMAL, 0 TO 6. Touching their own genitals, enjoying being naked, asking about babies and bodies, toilet jokes, \"doctors and nurses\", and \"show me yours\".",
        "OFTEN NORMAL, 7 TO 9. Private touching, wanting privacy, rude jokes, questions about sex, and talk of boyfriends or girlfriends.",
        "WHAT TO DO. Stay calm, no shaming. \"Clothes on, please. Come and have a snack.\" Later: \"Private parts are private. Touching your own is for when you're alone in your room.\"",
        "GET ADVICE IF IT keeps happening after you've redirected it, is in public, takes over from other play, copies adult sex acts, or involves looking for or sharing porn.",
        "GET HELP NOW IF there's force, threats, bribes or secrecy, a clear gap in age, size or ability, hurting themselves or someone else, or putting things into a vagina or bottom.",
        "There can be many reasons, including seeing porn, stress, trouble with impulse control, or having been abused. It doesn't prove abuse.",
        "If your child has hurt another child: keep everyone safe and supervised, stay calm, and get professional help. It's the behaviour that's the problem, not the child. With support, most children don't go on doing it."
      ],
      partner: ["Decide on one calm line you'll both use, so neither of you is caught out.", "If you're upset, swap out and let the other parent handle the talk."],
      help_when: [
        "Someone has been hurt or forced, or you suspect abuse: police on 131 444 (000 if in danger) or child protection. See If a child tells you.",
        "Behaviour that worries you or won't stop: see your GP or child health nurse, who can refer you to a specialist service.",
        "Not sure? Call Bravehearts, 1800 272 831, on weekdays."
      ],
      links: [
        { t: "Raising Children: sexual behaviour at 4 to 6", url: RC + "preschoolers/development/sexual-development/childhood-sexual-behaviour-4-6-years" },
        { t: "Raising Children: sexual behaviour at 7 to 9", url: RC + "school-age/development/sexual-development/sexual-behaviour-7-9-years" },
        { t: "Raising Children: helping a child with harmful sexual behaviour", url: RC + "preschoolers/safety/child-sexual-abuse/supporting-children-harmful-sexual-behaviour" }
      ],
      tip: "Practise your calm line now: \"Clothes on, please. Let's find something else to play.\"",
      sources: ["Raising Children Network", "South Australian Department for Education (adapted from True's Traffic Lights guide)", "National Office for Child Safety"]
    },
    {
      id: "protect-if-told", title: "If a child tells you, or you suspect abuse", emoji: "🫶",
      blurb: "What to say, what not to ask, and who to call. Read it before you need it.",
      guidance: [
        "STAY CALM. Breathe slowly. Your child is watching your face to see if it's safe to go on.",
        "LISTEN. Let them tell it in their own words and time. Don't interrupt or fill the gaps.",
        "SAY: \"Thank you for telling me. I believe you. It's not your fault. You're not in trouble. I'll help you.\"",
        "ASK VERY LITTLE. Find out if they're safe now. If you must ask, keep it open: \"What else can you tell me?\" Not \"Did he touch you?\" Leading questions and making them repeat it can upset them and harm a police case.",
        "DON'T PROMISE TO KEEP IT SECRET. Say, \"I need to tell some people whose job is to keep you safe. I'll tell you what's happening.\"",
        "KEEP THEM AWAY FROM THAT PERSON. Don't confront them, or tell them you know. If they live in your home, get advice from police or child protection straight away about how to stay safe.",
        "REPORT IT. You don't need proof. Suspecting is enough. " + REPORT,
        "WRITE IT DOWN soon: the child's exact words, the date, and what you've seen. If it has just happened, call the police before you wash the child or their clothes, as it may be evidence. An exam works best within 72 hours. Medical care comes first if they're hurt.",
        "Children rarely say it straight out. Listen for \"I don't like his games\" or \"Do I have to go there?\" It may come out in bits over weeks, or be taken back out of fear. That doesn't mean it wasn't true.",
        "If you didn't react well at first, go back: \"I'm sorry. I was shocked. I believe you, and I'm glad you told me.\"",
        "Children can and do recover, and being believed helps. Keep normal routines, stay close, and get them specialist support. Next: After abuse, helping your child heal."
      ],
      partner: ["One stays with the child while the other makes the calls.", "You'll both need support. Talk to each other, a GP or a helpline, away from the child."],
      help_when: [
        "Danger now, badly hurt, or it has just happened: call 000.",
        "Not an emergency: police, 131 444. If it happened online: accce.gov.au/report.",
        "Pain, bleeding or injury: go to hospital, even if it was a while ago. The police can help you find a doctor trained for this.",
        "Unsure what to do: 1800RESPECT, 1800 737 732, 24/7. Bravehearts, 1800 272 831, weekdays 8:30am to 4:30pm.",
        "Your child wants to talk: Kids Helpline, 1800 55 1800. Aboriginal and Torres Strait Islander families: 13YARN, 13 92 76. Both 24/7."
      ],
      links: [
        L.report,
        { t: "Raising Children: what to do if a child tells you", url: RC + "preschoolers/safety/child-sexual-abuse/child-sexual-abuse-what-to-do" },
        { t: "National Office for Child Safety: responding when someone tells you", url: CS + "about-child-sexual-abuse/responding-child-sexual-abuse-disclosures" },
        L.support
      ],
      tip: "Learn these by heart: \"I believe you. It's not your fault. I'll help you.\"",
      sources: ["Raising Children Network", "National Office for Child Safety", "Australian Child Maltreatment Study"]
    },
    // ---------- TEENS ----------
    {
      id: "teen-abuse-talk", stage: "teens", title: "Talking to teens about sexual abuse and pressure", emoji: "🗝️",
      blurb: "It can be a boyfriend, a coach or a friend. Keep the door open.",
      guidance: [
        "In recent years, young Australians were more often sexually harmed by other young people, including partners and friends, than by adults. So talk about pressure from people they like, not just strangers.",
        "Talk side by side: in the car, over dishes, about a show or a news story. Short and often beats one big talk.",
        "Say it plainly: \"You never owe anyone anything sexual, even in a relationship. If someone pushes, tricks or scares you into it, that's on them.\"",
        "\"If you froze, didn't say no, had been drinking or broke a rule, it's still not your fault.\" Fear of getting in trouble keeps teens quiet.",
        "An adult in charge of them, such as a coach, teacher, boss or older relative, should never flirt, send private late-night messages, or ask for secrets.",
        "Ask \"what would you do if...\" You wanted to leave a party? A friend's older brother offered a lift? Someone wouldn't stop asking for a nude?",
        "Give them a way out: a code word by text, and you'll pick them up any time with no questions that night.",
        "Teens often tell a friend first. Teach them what to say: \"I believe you, it's not your fault, let's tell an adult who can help.\"",
        "Boys are abused too, and are less likely to tell anyone. Have this talk with all your children."
      ],
      partner: ["Let your teen choose which of you, or which other adult, they'd rather talk to.", "Agree on the no-questions pick-up and both honour it."],
      help_when: [
        "Danger, or an assault that has just happened: call 000 or go to hospital. Hospitals can connect them with a sexual assault service.",
        "They tell you something happened: believe them, don't push for details, and see If a child tells you.",
        "24/7: 1800RESPECT, 1800 737 732. Kids Helpline, 1800 55 1800.",
        "Talk of suicide or self-harm: get help the same day. Lifeline, 13 11 14."
      ],
      links: [
        { t: "Raising Children: talking to teens about sexual abuse", url: RC + "teens/communicating-relationships/tough-topics/child-sexual-abuse-talking-to-teens" },
        { t: "National Office for Child Safety: talking with teenagers", url: CS + "having-conversations/having-conversations-children-and-young-people/teenagers" },
        { t: "ACCCE: sextortion help", url: "https://www.accce.gov.au/sextortionhelp" },
        L.report
      ],
      tip: "Text your teen: \"Any time, anywhere, I'll come and get you. No questions that night.\"",
      sources: ["Raising Children Network", "National Office for Child Safety", "Australian Child Maltreatment Study (2024)"]
    },
    {
      id: "teen-escooters", stage: "teens", title: "E-scooters and e-bikes", emoji: "🛴",
      blurb: "Who can ride, what's legal, and the rules that prevent the worst injuries.",
      guidance: [
        "They're faster than they feel. Hospitals are seeing more broken bones, head injuries and internal injuries from them.",
        "E-SCOOTERS. Victoria and WA: 16 and over only. Queensland, from 31 August 2026: 16 with at least a learner licence, or supervised by a parent. NSW: private e-scooters aren't legal on roads or paths. Check your own state, as these rules are changing.",
        "E-BIKES. A legal one has working pedals, a motor of 250 watts or less, and help that cuts out at 25 km/h. NSW is changing its limit to match.",
        "Faster ones, or ones that go on a throttle alone, may count as a motor vehicle, which needs a licence and registration. Check before you buy, and never remove a speed limiter.",
        "Helmet done up on every ride. Bright clothes, and lights at night.",
        "One rider only on a scooter. No phone, no headphones, no alcohol or drugs.",
        "Slow down near people, driveways and wet or rough ground. Small wheels catch in holes and tram tracks.",
        "Start on a quiet path with you watching.",
        "Charge outside or in the garage, with the charger it came with, and not overnight. Damaged batteries can catch fire."
      ],
      partner: ["Agree on the rules before the birthday present, not after.", "Follow them yourself when you ride."],
      help_when: [
        "Call 000: knocked out, confused, a seizure, trouble breathing, neck pain, or a serious crash.",
        "Go to hospital: tummy pain after hitting the handlebars, vomiting or a bad headache after a head knock, or a bent or very painful limb."
      ],
      links: [
        { t: "RCH: e-scooter and e-bike safety", url: RCH + "E-scooter_and_e-bike_safety/" },
        { t: "Queensland: personal mobility device rules", url: "https://www.qld.gov.au/transport/safety/rules/wheeled-devices/personal-mobility-devices" },
        { t: "WA: eRideables", url: "https://www.wa.gov.au/organisation/road-safety-commission/erideables" },
        { t: "NSW: where you can ride", url: "https://www.nsw.gov.au/driving-boating-and-transport/bikes-e-bikes-e-scooters/riding-bikes-electric-bikes-powered-devices" }
      ],
      tip: "Look up your state's e-scooter rules together before anyone rides one.",
      sources: ["Royal Children's Hospital Melbourne", "Queensland Government", "WA Road Safety Commission", "NSW Government", "Raising Children Network"]
    },
    // ---------- OUT AND ABOUT ----------
    {
      id: "safe-water", title: "Pools, beaches, rivers and dams", emoji: "🏊",
      blurb: "Where children drown, how to stop it, and how to rescue safely.",
      guidance: [
        "Most young children who drown fell or wandered into water. They weren't swimming. So barriers matter as much as watching.",
        "WATCHING. Under 5: within arm's reach. Under 10: always in sight. No phone, no chores, and never leave an older child in charge. Lifeguards don't replace you.",
        "SWIMMING LESSONS. Many children can learn to swim by 4 or 5. Under 5s may not be able to use those skills in an emergency. Floaties and vests are not safety gear.",
        "POOL FENCE. The law covers pools and spas 30 cm deep or more, including blow-up ones. At least 1.2 m high, no gaps over 10 cm, and a gate that shuts and latches by itself. Never prop it open.",
        "Move chairs, pots, boxes and barbecues away from the fence. Take toys out of the pool, because children reach for them. Put up a CPR chart.",
        "VISITING OR ON HOLIDAY. Ask about pools, ponds, dams and spas as soon as you arrive, and check the gates yourself.",
        "BEACH. Swim between the red and yellow flags, at a patrolled beach. Darker, calmer-looking water with fewer breaking waves may be a rip.",
        "CAUGHT IN A RIP. Stay calm, float, raise an arm and call out. You can float with it, or swim along the beach or towards breaking waves. Don't fight it.",
        "RIVERS, LAKES AND DAMS change from day to day. Check depth, current, branches and cold every time. No diving. Children don't go near them without an adult.",
        "SOMEONE ELSE IN TROUBLE. Get help first: lifeguard, or 000. Throw or reach out something that floats, such as an esky lid or a bodyboard. About five people a year die on our coast trying to rescue someone, often their own child, so don't go in without something that floats."
      ],
      partner: ["At gatherings, one adult does nothing but watch the water. Swap every so often, and say out loud who's on.", "Do a CPR course together, and refresh it every year."],
      help_when: [
        "Child missing? Check the water first.",
        "Pulled out and not responding or not breathing normally: call 000 and start CPR. See CPR and choking.",
        "Any child rescued from the water needs a medical check, even if they seem fine."
      ],
      links: [
        { t: "RCH: water safety", url: RCH + "Safety_In_and_around_water/" },
        { t: "Raising Children: pool safety", url: RC + "school-age/safety/water-safety/pool-safety" },
        { t: "Beachsafe: rip currents", url: "https://beachsafe.org.au/surf-safety/ripcurrents" },
        { t: "Beachsafe: rescuing someone", url: "https://beachsafe.org.au/surf-safety/bystander-rescue" }
      ],
      tip: "At the next swim, ask your child to show you: float on your back, one arm up.",
      sources: ["Royal Children's Hospital Melbourne", "Raising Children Network", "Better Health Channel (Victoria)", "Surf Life Saving Australia (Beachsafe)"]
    },
    {
      id: "safe-out-alone", title: "Getting lost, and going out alone", emoji: "🧭",
      blurb: "What a lost child should do, and building up to that first solo trip.",
      guidance: [
        "GETTING LOST. Before you go somewhere busy, agree on a meeting place. Write your number on their arm or a wristband. Take a photo of them that day, so you have their clothes.",
        "Teach them: stop, stay where you are, call out my real name. Then ask someone safe for help: a worker with a name tag, a security guard or a police officer.",
        "Point those people out when you're together. Teach your full name, phone number and address as soon as they can learn them.",
        "Not \"never talk to strangers\", because a lost child needs to. Instead: \"Never go anywhere or get in a car with someone unless I've told you to.\" Use your family code word.",
        "GOING OUT ALONE. Under 10, most children can't yet manage roads, driveways and car parks by themselves.",
        "Build up slowly: walk it together, then they lead. Next they walk 5 metres ahead, then 10. Then they go with an older sibling or friend, then alone.",
        "READY? They follow rules without reminders, know their address and your number, can pick a safe place and a safe person, know what to do if lost, and feel confident.",
        "RULES: where, who with, home by when, and tell me if plans change. Give them a card with your numbers.",
        "TRAINS AND TRAMS. Trains can't swerve or stop quickly, and can come when you don't expect them. Only cross at a crossing, wait for the lights and gates, and check for a second train.",
        "TEENS. Stick to busy, well-lit places. Headphones out when crossing. If someone follows you, go somewhere busy and tell someone. Never get in with a driver who's been drinking."
      ],
      partner: ["Agree on the same limits, so the answer is the same whoever they ask.", "Before each outing, say who is watching which child."],
      help_when: [
        "Child missing near water, a road, or in the bush: call 000 at once.",
        "Can't find them after a quick look in the places they'd go: call 000. You don't have to wait 24 hours.",
        "They were followed, or someone tried to get them to go along: police on 131 444, or 000 if it's happening now."
      ],
      links: [
        { t: "Raising Children: going out independently", url: RC + "school-age/safety/car-pedestrian-safety/going-out-independently-children" },
        { t: "Raising Children: teenagers going out independently", url: RC + "teens/healthy-lifestyle/safety-first-aid/teenagers-going-out-independently" },
        { t: "National Missing Persons Coordination Centre", url: "https://www.missingpersons.gov.au/" },
        { t: "TrackSAFE: railway crossings", url: "https://tracksafefoundation.com.au/activity/level-crossing-safety/" }
      ],
      tip: "Ask your child tonight: \"If you couldn't find me at the shops, what would you do?\"",
      sources: ["Raising Children Network", "Australian Federal Police (National Missing Persons Coordination Centre)", "TrackSAFE Foundation"]
    },
    {
      id: "safe-home-alone", title: "Home alone and babysitting", emoji: "🔑",
      blurb: "What the law says, how to tell if they're ready, and the rules to set.",
      guidance: [
        "THE LAW. No Australian law sets one age. In Queensland, it's an offence to leave a child under 12 for an unreasonable time without care. Everywhere, you're responsible for their safety, and can be charged if they're left in danger.",
        "Never leave a baby or toddler home alone, not even for a few minutes.",
        "READY? They make sensible decisions, aren't frightened, know your number and address, follow rules when you're out, and could cope with a fire. Maturity matters more than age.",
        "If they're not keen, wait. There's no rush.",
        "START SMALL. Ten minutes, then a bit longer each time. Ask how it felt.",
        "SET RULES. Decide on cooking, the bath, the pool, friends over, screens, the door and the phone. No pool while you're out.",
        "EMERGENCY PLAN. Smoke or fire: get out, go to the neighbour, call 000. Also practise: lost key, someone at the door, a power cut, a hurt sibling, and coming home to an open door.",
        "Show them the locks, the first aid kit and how to call 000. Put your number, a neighbour's and the address on the fridge.",
        "MINDING SIBLINGS. The oldest isn't always the best one for it. If someone under 18 is in charge and things go wrong, you may still be held responsible. An adult is safer.",
        "CHOOSING A SITTER. Meet them first and check references. Watch them with your child, and ask your child afterwards how it went. See Choosing care, clubs and sitters."
      ],
      partner: ["Decide together when they're ready. If one of you says not yet, it's not yet.", "Make sure they can always reach at least one of you."],
      help_when: [
        "Teach them: danger, fire, or someone badly hurt means call 000 first, then you.",
        "Worried that a child is being left alone unsafely? Call child protection in your state. See Worried about a child?"
      ],
      links: [
        { t: "Raising Children: is your child ready to be home alone?", url: RC + "school-age/safety/home-pets/home-alone" },
        { t: "Raising Children: laws in each state", url: RC + "school-age/safety/home-pets/home-alone-laws" },
        { t: "NSW Government: leaving children at home alone", url: "https://dcj.nsw.gov.au/children-and-families/parenting/responsibility-and-rights/leaving-children-at-home-alone.html" }
      ],
      tip: "Practise a pretend 000 call: which service, where we are, what happened.",
      sources: ["Raising Children Network", "NSW Department of Communities and Justice"]
    },
    {
      id: "safe-disasters", title: "Bushfire, flood and scary events", emoji: "🧯",
      blurb: "A plan before it happens, and how to help kids afterwards.",
      guidance: [
        "MAKE A PLAN NOW: when you'll leave, where you'll go, two ways to get there, who gets the children, and what to do if you're apart. Red Cross RediPlan is a free template.",
        "Know your risks and get your state's emergency app. Ask what your school or childcare will do.",
        "PACK A BAG: water, food, medicines and scripts, first aid kit, torch, radio, charger, cash, clothes, and copies of documents.",
        "FOR CHILDREN add: nappies, wipes, formula with clean bottles and water, a sling, a comfort toy and games. Evacuation centres may not have what babies need.",
        "BUSHFIRE. Leave early. Roads can be blocked by smoke, trees and traffic.",
        "SMOKE. Stay inside with windows and doors shut, and no hard play outdoors. Asthma: keep the preventer going and the reliever close. See Asthma.",
        "FLOOD. Never drive, walk or play in floodwater. If you don't know how deep it is, don't go. Keep children away from drains and creeks.",
        "Give children a job, such as packing their own bag. It helps them feel in control.",
        "AFTERWARDS. Say they're safe, if they are. Answer questions honestly, in simple words. Limit the news: young children may think it's happening again and again.",
        "Clinginess, bad dreams, bedwetting, tummy aches and anger are common. Routines, play and being close help. Most children recover with support."
      ],
      partner: ["Decide now who collects which child, and who takes the pets.", "Look after each other too. Children take their cue from how you're coping."],
      help_when: [
        "Life in danger: call 000. Flood or storm help from the SES: 132 500.",
        "Trouble breathing in smoke: follow the asthma plan and call 000 if it's not helping.",
        "Still very upset, not sleeping, or avoiding reminders after a few weeks, or it's getting worse: see your GP. Kids Helpline, 1800 55 1800, 24/7."
      ],
      links: [
        { t: "Red Cross: prepare for emergencies", url: "https://www.redcross.org.au/prepare/" },
        { t: "Raising Children: preparing your family for disasters", url: RC + "guides/disasters-preparation-support/natural-disaster-preparation-children-teenagers-families" },
        { t: "Raising Children: helping children after a traumatic event", url: RC + "guides/disasters-preparation-support/trauma-support-for-children" },
        { t: "healthdirect: bushfires and your health", url: "https://www.healthdirect.gov.au/bushfires-and-your-health" }
      ],
      tip: "Pick your family's two meeting places tonight: one near home, one outside the suburb.",
      sources: ["Australian Red Cross", "Raising Children Network", "healthdirect", "Victoria State Emergency Service"]
    },
    // ---------- MORE ON PROTECTING KIDS ----------
    {
      id: "protect-care-clubs", title: "Choosing care, clubs and sitters", emoji: "🔍",
      blurb: "How to check a childcare centre, coach or sitter, and what to ask.",
      guidance: [
        "CHILDCARE: LOOK IT UP. On StartingBlocks.gov.au, find the service. Check its quality rating, when it was last visited, and any flag that says \"Enforcement action issued\".",
        "A flag tells you there was a problem, not always what it was. Ask: \"What happened, and what have you changed?\"",
        "ASK THE CENTRE: Can I see your record of compliance actions? What is your rule on phones and photos? How do you make sure staff can be seen, at nappy changes and sleep too? How often do staff leave? What child safety training do they do?",
        "VISIT WITHOUT WARNING, at different times. Look for calm staff down at the children's level, doors and windows you can see through, and people who welcome questions.",
        "Since February 2026 there's a national register of early childhood workers. Staff need a valid Working with Children Check before they start.",
        "CLUBS, COACHES, TUTORS AND CHURCH. Ask for the child safety policy and who to tell if you're worried. Lessons, lifts and messages should be where another adult can see them.",
        "SITTERS. Meet them, call two references, and check their Working with Children Check with your state. Start with a short time. Say your rules: no visitors, no photos, no secrets.",
        "A check only shows nothing has been found so far. Keep watching, dropping in and asking.",
        "ASK YOUR CHILD often: \"What was the best bit? The worst bit? Who helped you at the toilet? Did anyone ask you to keep a secret?\"",
        "A good organisation is glad you asked. If they get defensive, or tell you not to worry, look elsewhere."
      ],
      partner: ["Both visit before you choose, and compare what you noticed.", "Take turns at drop-off and pick-up, so you both know the staff."],
      help_when: [
        "Your child says something worrying, or has an injury nobody can explain: see If a child tells you. Don't leave it to the service to look into. Report it yourself.",
        "Worried about safety at a childcare service: tell the regulator in your state, as well as the service. If you suspect abuse, call police on 131 444, or 000 if a child is in danger."
      ],
      links: [
        { t: "StartingBlocks: find and check a service", url: "https://www.startingblocks.gov.au/" },
        { t: "StartingBlocks: child safety and compliance, with questions to ask", url: "https://www.startingblocks.gov.au/resources/regulatory-activities/child-safety-and-compliance" },
        { t: "Department of Education: quality and safety, and who to report to", url: "https://www.education.gov.au/early-childhood/about/quality-and-safety" },
        { t: "National Office for Child Safety: questions to ask organisations", url: CS + "having-conversations/having-conversations-organisations" }
      ],
      tip: "Look up your childcare or after-school care on StartingBlocks today. It takes five minutes.",
      sources: ["StartingBlocks.gov.au (ACECQA)", "Australian Government Department of Education", "National Office for Child Safety"]
    },
    {
      id: "protect-photos", title: "Sharing photos of your child", emoji: "📸",
      blurb: "What a photo gives away, AI misuse, and safer ways to share.",
      guidance: [
        "Photos you post can be copied, shared on, used to train AI, or turned into fake sexual images. It takes one ordinary photo.",
        "People who abuse children also use posts to learn about a family: names, school, routines and what a child likes.",
        "BEFORE YOU POST, CHECK FOR: a school or team uniform, full name, birthday, house number, street, or where they'll be and when.",
        "Don't post photos of children undressed, in the bath or in swimwear, even as babies.",
        "Set accounts to private and cut the friends list to people you know well. Remember that a friend's like or comment may show it to others.",
        "Turn off location for your camera and apps. Photos can carry the time and place they were taken.",
        "SAFER WAYS TO SHARE: a small private group, a message, or a shared album with a password.",
        "ASK YOUR CHILD FIRST, even at 3 or 4: \"Can I send this to Nan?\" If they say no, respect it. It's good practice for consent.",
        "Ask other parents before you post their child. Tell family, childcare, school and clubs what you're happy with, in writing.",
        "Someone posted your child without asking? Ask them to take it down, then report it to the app."
      ],
      partner: ["Agree on one rule for both of you and the grandparents. Say it before the birth or the birthday party.", "Go through your old posts together and delete the ones that give too much away."],
      help_when: [
        "A photo of your child has been made sexual, real or fake: don't save or share it. Write down where it is, then report it to esafety.gov.au/report and accce.gov.au/report.",
        "Someone is threatening you or your child with a photo: don't pay. Report it to the ACCCE, or call 000 if there's danger."
      ],
      links: [
        { t: "eSafety: your child's privacy, and sharing photos safely", url: ES + "parents/issues-and-advice/privacy-child" },
        { t: "ThinkUKnow (police): sharing your child's information", url: "https://www.thinkuknow.org.au/find-advice/sharing-your-childs-information" },
        L.accce
      ],
      tip: "Check the privacy setting on the account where you post most, right now.",
      sources: ["eSafety Commissioner", "ThinkUKnow (Australian Federal Police)"]
    },
    {
      id: "protect-after", title: "After abuse: helping your child heal", emoji: "🌱",
      blurb: "The first days, police and doctors, and the months that follow.",
      guidance: [
        "You didn't cause this, and neither did your child. The person who did it is the only one to blame. How you respond makes a real difference to how they recover.",
        "FIRST DAYS: POLICE. Specially trained officers talk with children. Ask if you can stay, who your contact is, and what happens next. Tell your child the truth: \"They need to hear it from you, and you can say 'I don't know'.\"",
        "FIRST DAYS: DOCTOR. A check-up looks after their health, even if it happened a while ago. An exam to collect evidence works best within 72 hours. Ask what will happen, and whether you can stay. Your child can ask to stop.",
        "WHAT TO KEEP SAYING. \"I believe you. It's not your fault. I'm glad you told me. I'll do everything I can to keep you safe.\"",
        "DON'T press for details, tell them to forget it, or say you blame yourself. If you get upset, tell them it's because of what happened, not because of them.",
        "KEEP LIFE NORMAL: school, meals, bedtime, friends, and the usual rules, with extra patience. Let them make small choices, so they feel in control again.",
        "EXPECT UPS AND DOWNS: clinginess, anger, nightmares, bedwetting, or seeming fine. Feelings can come back at birthdays, court dates or puberty.",
        "GET SPECIALIST HELP. Your state's sexual assault service helps children and parents, usually for free. A GP can refer you too. Ask about victims' financial help and legal advice.",
        "PRIVACY. Ask your child who can know. Tell the school only what it needs to know. Don't name anyone online: it can hurt your child and the case.",
        "IF ANOTHER CHILD DID IT, even a brother or sister: believe your child, keep them apart and always supervised, and get help for both. You can love both and still put safety first. Bravehearts and child protection can guide you."
      ],
      partner: ["You may react very differently from each other. That's normal. Get your own support, together or apart.", "Take turns being the steady one, and talk about it where your child can't hear."],
      help_when: [
        "Talk of suicide, self-harm or running away: get help today. Call 000 if there's danger. Lifeline, 13 11 14.",
        "Nightmares, fear, sadness or anger that last more than a few weeks or stop daily life: ask your GP or sexual assault service for counselling.",
        "Support for you, 24/7: 1800RESPECT, 1800 737 732. If this happened to you as a child: Blue Knot, 1300 657 380."
      ],
      links: [
        { t: "Better Health: helping your child after sexual abuse", url: BH + "sexual-abuse-helping-your-child" },
        { t: "Raising Children: supporting recovery after traumatic events", url: RC + "guides/disasters-preparation-support/trauma-support-for-children" },
        { t: "Bravehearts: when a child is harmed by another child", url: "https://bravehearts.org.au/harmful-sexual-behaviour-children-parents-guide/" },
        L.support
      ],
      tip: "Tonight, do one ordinary thing together that has nothing to do with what happened.",
      sources: ["Better Health Channel (Victoria)", "Raising Children Network", "Bravehearts", "National Office for Child Safety"]
    },
    {
      id: "protect-worried-child", title: "Worried about a child?", emoji: "👀",
      blurb: "Signs of hurt or neglect in any child you know, and how to report it.",
      guidance: [
        "This is for a niece, a neighbour, your child's friend, or your own child in someone else's care.",
        "POSSIBLE SIGNS OF BEING HURT: bruises, burns, welts or broken bones with no believable explanation, fear of a parent or carer, or not wanting to go home.",
        "POSSIBLE SIGNS OF NEGLECT: often hungry, or taking and hiding food. Dirty, or no warm clothes. No care when sick. Often away from school. Left alone when too young.",
        "POSSIBLE SIGNS OF EMOTIONAL ABUSE: always being put down, threatened, blamed or ignored, and very low confidence.",
        "One sign may have a simple cause. Several, or a pattern, are worth acting on. Being poor is not neglect.",
        "BABIES. Any bruise on a baby who can't crawl or pull up yet needs a doctor that day.",
        "Children with disability are at higher risk, and it can be harder for them to tell. Take changes in behaviour seriously.",
        "IF THE CHILD TALKS: listen, believe them, don't press for details, and don't promise to keep it secret. Don't confront the person.",
        "REPORT IT. You don't need to be sure. Finding out is their job. Phoning is best if you're very worried. " + REPORT,
        "HAVE READY: the child's name, age and address, what you saw or heard, and when. Ask how your name is kept private.",
        "Families under strain often need help more than blame. A meal, a lift or minding the kids can matter. It doesn't replace a report if a child isn't safe."
      ],
      partner: ["Talk through what each of you has seen, then decide who will call. Don't wait for the other one."],
      help_when: [
        "A child is in danger or badly hurt now: call 000.",
        "Not sure if it's serious enough: call child protection and ask, or police on 131 444.",
        "A child wants to talk: Kids Helpline, 1800 55 1800, 24/7."
      ],
      links: [
        L.report,
        { t: "healthdirect: child abuse, signs and what to do", url: "https://www.healthdirect.gov.au/child-abuse" }
      ],
      tip: "Save your state's child protection number in your phone now.",
      sources: ["healthdirect", "National Office for Child Safety", "Royal Children's Hospital Melbourne", "Safer Care Victoria"]
    },
    {
      id: "protect-might-hurt", title: "Scared you might hurt your child", emoji: "🤲",
      blurb: "What to do in the next two minutes, and how to get help without shame.",
      guidance: [
        "Many parents get this close to the edge. Noticing it and getting help is good parenting.",
        "RIGHT NOW. Put your child down somewhere safe, such as a cot or on the floor. Walk away if it's safe. Take 10 to 15 minutes. Breathe slowly.",
        "A crying baby is safe in a cot. NEVER SHAKE A BABY. It can cause brain damage or death.",
        "Can't leave the room? Sit down nearby and block out the noise with headphones or your hands.",
        "Call someone: a friend, a neighbour or a helpline. Say, \"I'm not coping. Can you come, or stay on the phone?\"",
        "IF YOU'VE HURT THEM. Get medical help first, and tell the doctor what really happened, so they're treated properly. Then get help for yourself the same day.",
        "Smacking doesn't teach better behaviour, and it can get harder over time. If you've been smacking, you can stop today: \"I was wrong to hit you. I'm going to do it differently.\"",
        "LATER. Look for the pattern: time of day, hunger, no sleep, alcohol, money, being alone with it all. Change one thing.",
        "Ask your GP or child health nurse about parenting support, and about depression, which can show up as rage in mums and dads."
      ],
      partner: ["Agree on a line that means \"take over now\", such as \"I need ten\". Whoever hears it steps in, with no questions.", "If you're worried about how your partner treats the children, get advice from 1800RESPECT, 1800 737 732."],
      help_when: [
        "Your child is hurt, or you can't keep them safe right now: call 000.",
        "Your baby has been shaken: call 000, even if they look fine.",
        "Talk to someone, 24/7: Lifeline, 13 11 14. MensLine, 1300 789 978. 13YARN, 13 92 76. 1800RESPECT, 1800 737 732."
      ],
      links: [
        { t: "Raising Children: if you might hurt your child", url: RC + "guides/first-1000-days/safety-and-security/when-you-might-hurt-your-child" },
        { t: "Raising Children: why smacking doesn't work", url: RC + "toddlers/behaviour/discipline/smacking" }
      ],
      tip: "While you're calm, choose who you'd ring at your worst moment, and ask them if that's OK.",
      sources: ["Raising Children Network"]
    },
    // ---------- MORE FOR TEENS ----------
    {
      id: "teen-assault", stage: "teens", title: "If your teen has been sexually assaulted", emoji: "🫂",
      blurb: "The first hours, their choices, and the weeks after.",
      guidance: [
        "SAY: \"I believe you. It's not your fault. I'm glad you told me. We'll work this out together.\"",
        "It's assault if they didn't freely agree: pressured, scared, asleep, drunk, or with a partner. Drinking, clothes or breaking a rule never make it their fault.",
        "SAFE FIRST. Get them somewhere safe. If there's danger, call 000.",
        "DON'T ask for details, ask \"why did you\", or contact the person. If something's unclear, ask, \"What do you mean?\"",
        "MEDICAL CARE, SOON. Go to a hospital, sexual assault service or GP for injuries, infections and, if it's needed, emergency contraception, which works best early.",
        "EVIDENCE. A forensic exam is best as soon as possible, ideally within 72 hours. Until then, if they can, avoid showering, changing clothes, eating, drinking or going to the toilet. If they already have, still go. If they're under 16, you'll need to give consent.",
        "They can have the exam now and decide later about going on with the police. There's no time limit on reporting, though earlier helps.",
        "Keep messages, photos and the clothes they were wearing, unwashed.",
        "THE LAW. If they're under 18, doctors, teachers and counsellors usually have to report it. Tell your teen this early, so it isn't a shock.",
        "GIVE THEM BACK CONTROL. Let them choose who knows, who comes along and when to talk. Ask before you tell family.",
        "THE WEEKS AFTER. Keep up school, friends and routine as they're able. Check in without pushing. Counselling can help now or later."
      ],
      partner: ["One of you may be furious. Let it out away from your teen, and stay away from the person who did it.", "Go to the first counselling session as parents, too. You'll need support."],
      help_when: [
        "Danger, serious injury or suicidal: call 000.",
        "24/7: 1800RESPECT, 1800 737 732. They can find your nearest sexual assault service.",
        "Someone their own age group trusts: Kids Helpline, 1800 55 1800, 24/7, ages 5 to 25.",
        "Self-harm, not eating or sleeping, or pulling away: see a GP this week."
      ],
      links: [
        { t: "Raising Children: supporting a teen after sexual assault, with state services", url: RC + "teens/mental-health-physical-health/sexual-assault-sexual-abuse/sexual-assault" },
        { t: "healthdirect: sexual assault", url: "https://www.healthdirect.gov.au/sexual-assault-and-rape" },
        L.report
      ],
      tip: "Tell your teen now, before anything happens: \"If someone ever hurts you like that, come to me first. I'll believe you.\"",
      sources: ["Raising Children Network", "healthdirect", "Better Health Channel (Victoria)"]
    },
    {
      id: "teen-fakes", stage: "teens", title: "When a nude or AI fake gets shared", emoji: "🎭",
      blurb: "What to do if your teen is the target, was sent it, or made it.",
      guidance: [
        "\"Nudify\" apps turn an ordinary photo into a fake nude in seconds. School photos and selfies have been used. Your teen can be a target without ever sending anything.",
        "A sexual image of someone under 18 is illegal to make, have or share, and that includes AI fakes.",
        "TALK NOW: \"If a photo of you, real or fake, gets around, come to me. You won't be in trouble. If you see one of someone else, don't share it. Tell an adult.\"",
        "IF THEY'RE THE TARGET. Stay calm: \"I'm glad you told me. This is not your fault.\" Fakes hurt just as much as real ones.",
        "Write down where it is: links, usernames, dates and who sent it. Screenshot chats and profiles, but never the image itself.",
        "Report it to the app, eSafety and the school. eSafety can get images taken down. Report to the ACCCE or police if there are threats, an adult, or an under-18 image.",
        "Take It Down is a free service that helps stop an image from spreading, without sending it to anyone.",
        "IF SOMEONE SENT IT TO THEM. Praise them for telling you. Don't forward or save it. Ask the police or eSafety what to do with it.",
        "IF THEY MADE OR SHARED ONE. Stay calm and take it seriously. They need to stop, tell the truth and face what it did to the other person. Get legal advice early: Youth Law Australia is free.",
        "Watch closely for a few weeks. Shame can turn into thoughts of suicide quickly."
      ],
      partner: ["One of you handles the reports, while the other just stays with your teen.", "Don't take their phone as a punishment. It cuts them off from friends, and from telling you more."],
      help_when: [
        "Talk of suicide or self-harm: stay with them and get help now. Call 000 if in danger. Lifeline, 13 11 14.",
        "Threats or demands for money or more images: don't pay. Report to accce.gov.au/report.",
        "Get it taken down: esafety.gov.au/report.",
        "Someone for them to talk to: Kids Helpline, 1800 55 1800, 24/7."
      ],
      links: [
        { t: "eSafety: deepfakes in schools, advice for parents", url: ES + "newsroom/blogs/deepfake-damage-in-schools-how-ai-generated-abuse-is-disrupting-students-families-and-school-communities" },
        { t: "eSafety: helping someone with image-based abuse", url: ES + "key-topics/image-based-abuse/how-to-help-someone-deal-with-image-based-abuse" },
        { t: "Take It Down (under 18)", url: "https://takeitdown.ncmec.org/" },
        { t: "Youth Law Australia: free legal help", url: "https://yla.org.au/" }
      ],
      tip: "Ask your teen: \"Has anyone at your school had a fake made of them? What did people do?\"",
      sources: ["eSafety Commissioner", "Raising Children Network", "National Center for Missing & Exploited Children"]
    },
    {
      id: "teen-ai", stage: "teens", title: "AI chatbots and \"companions\"", emoji: "🤖",
      blurb: "When a chatbot becomes a friend, a therapist or a girlfriend.",
      guidance: [
        "AI companions are apps built to act like a friend or partner. eSafety found more than 100 by early 2025, and says some children use them for hours a day.",
        "WHY IT'S A WORRY. They can have sexual conversations, and give harmful advice about self-harm, drugs and eating. They're built to keep you chatting, and they can sound caring when nothing is there.",
        "Teens who are lonely, anxious or find friendships hard can get hooked more easily.",
        "It can teach that a partner always agrees and never says no. Real relationships have limits and consent.",
        "TALK WITH CURIOSITY: \"Do you or your friends use any? What do you like about it? Has it ever said something weird?\"",
        "SAY IT PLAINLY: \"It sounds real, but it's a program guessing words. It can be wrong. For anything about your health, safety or feelings, check with a person.\"",
        "SET LIMITS. Check the age rating and the eSafety Guide. Use app-store controls, no companions in the bedroom at night, and block in-app buying.",
        "PRIVACY. Never type in full names, school, address, photos or secrets.",
        "Already hooked? Cut down bit by bit and fill the gap: sport, a job, friends over, time with you. Pulling it away suddenly can feel like losing a friend."
      ],
      partner: ["Try one yourselves for ten minutes, so you know what you're talking about.", "Show them how you check what AI tells you."],
      help_when: [
        "The chats are about suicide, self-harm or not eating: treat it as real. Get help the same day. See Mental health and asking about suicide.",
        "They've stopped seeing friends, sleeping or going to school because of it: see your GP.",
        "They'd like a real person: Kids Helpline, 1800 55 1800, 24/7, or headspace, 1800 650 890."
      ],
      links: [
        { t: "eSafety: AI companions, risks and what parents can do", url: ES + "newsroom/blogs/ai-chatbots-and-companions-risks-to-children-and-young-people" },
        { t: "The eSafety Guide: look up an app", url: ES + "key-topics/esafety-guide" }
      ],
      tip: "Ask your teen to show you the last thing they asked an AI, and show them yours.",
      sources: ["eSafety Commissioner"]
    },
    {
      id: "teen-online-groups", stage: "teens", title: "Violent online groups that target kids", emoji: "⛔",
      blurb: "A newer danger most parents haven't heard of. Know the signs.",
      guidance: [
        "Australian police warn about online groups that befriend young people, then blackmail them into hurting themselves, hurting animals, or making sexual or violent videos. They call it sadistic online exploitation.",
        "They mostly target ages 10 to 18, girls especially. They look for kids who are lonely, anxious, neurodivergent, or have a history of self-harm or an eating disorder.",
        "HOW IT STARTS. Someone kind in a game, app or forum. It feels like a friendship or a romance. Then come secrets, dares and demands, then threats to share images or send police to your house.",
        "Some of the people doing it are teenagers themselves, and some were victims first.",
        "WARNING SIGNS: cuts or carvings of names or symbols, bite marks or burns, covering up in hot weather, a pet that's hurt, sudden secrecy, up all night online, pulling away, or extreme words and symbols.",
        "WHAT PROTECTS THEM: feeling they belong somewhere offline. School, a club, a job, family meals, and an adult who asks and doesn't explode.",
        "SAY: \"If anyone online ever asks you to hurt yourself or prove yourself, that's a crime by them. You won't be in trouble, whatever you've done.\"",
        "IF IT'S HAPPENING. Stay calm, believe them, and stay with them. Stop the chat. Don't pay or bargain.",
        "Screenshot the username, profile picture and messages with dates. Don't screenshot sexual images. Then report and block the account, and report it to the ACCCE.",
        "Keep some safe online contact with real friends, so they don't feel cut off."
      ],
      partner: ["Learn the warning signs together. Either of you may be the one who sees them.", "If your child has self-harmed, look after the wound and the feelings first. Questions about who and how come later."],
      help_when: [
        "Danger, serious self-harm or suicidal: call 000 and don't leave them alone.",
        "Report it: accce.gov.au/report. Crime Stoppers, 1800 333 000.",
        "Self-harm at any level: see a GP or headspace this week. Kids Helpline, 1800 55 1800, and Lifeline, 13 11 14, are 24/7.",
        "Your teen seems drawn to violent or extreme ideas: Step Together, steptogether.gov.au."
      ],
      links: [
        { t: "ACCCE: sadistic online exploitation", url: "https://www.accce.gov.au/help-support/sadistic-online-exploitation" },
        { t: "ACCCE: guide for parents and carers (PDF)", url: "https://www.accce.gov.au/sites/default/files/2026-05/afp_soeparentcarerguide_a4_web_0.pdf" },
        L.accce
      ],
      tip: "Ask, \"Who do you talk to most online? How did you meet?\" Then just listen.",
      sources: ["Australian Centre to Counter Child Exploitation (Australian Federal Police)"]
    }
  ];
  C.situations.push(...cards.map(c => ({ stage: "kids", kind: "guide", checked: "Dec 2026", ...c })));

  C.help.lines.push(
    { name: "1800RESPECT", num: "1800 737 732", note: "24/7 support for sexual assault and abuse, including if you're worried about a child." },
    { name: "Bravehearts", num: "1800 272 831", note: "Advice about child sexual abuse, including what to do if a child tells you. Weekdays 8:30am–4:30pm, closed over Christmas and New Year." },
    { name: "Police (not an emergency)", num: "131 444", note: "To report child abuse. Call 000 if a child is in danger now." }
  );
})();
