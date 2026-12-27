// School, family, parent burnout, play, life skills, moving and travel guides (kind "guide"). Loaded after development-food.js.
// Sources, cross-checks and disagreements: sources/Development, Food, School and Family Life - Research Findings (Dec 2026).md
(function () {
  const C = window.CONTENT;
  const RC = "https://raisingchildren.net.au/";
  const AAP = "https://www.healthychildren.org/English/";
  const VIC = { t: "Victorian Government: tips for starting school", url: "https://www.vic.gov.au/tips-starting-school" };
  const KHL = "Kids Helpline, 1800 55 1800, free, any time, for ages 5 to 25 and for parents.";

  const cards = [
    // ---------- SCHOOL ----------
    {
      id: "school-preschool", title: "Starting preschool or kinder", emoji: "🖍️",
      blurb: "Visits, goodbyes and the first tired weeks.",
      guidance: [
        "BEFORE. Visit together and let them play while you're there. Talk about it now and then, in a low-key way.",
        "Practise with small goodbyes: an hour with grandparents or a friend.",
        "TELL THE EDUCATORS what comforts your child, their words for the toilet, any allergies, and who can pick them up.",
        "ON THE DAY. Say how long you'll stay, then stick to it. Have one goodbye, warm and short, and go. Sneaking out makes the next day harder.",
        "Say when you'll be back in their terms: \"after afternoon tea\", not \"at three\".",
        "Tears at the door are normal, even weeks in. Most children settle soon after you leave. Ring and ask.",
        "They may be clingy, wild or worn out at home for a while. Keep evenings quiet and bedtime early."
      ],
      help_when: [
        "Still very upset through the day, not just at drop-off, after several weeks. Make a plan with the educators.",
        "They seem scared of a particular person or place. Ask gently, listen, and talk to the director.",
        "They've gone backwards for more than a few weeks in sleep, toilet or talking. See your GP or child health nurse."
      ],
      links: [
        { t: "Raising Children: starting preschool", url: RC + "preschoolers/play-learning/preschool/starting-preschool" }
      ],
      tip: "Make up a goodbye ritual: two kisses and a high five, the same every time.",
      sources: ["Raising Children Network"]
    },
    {
      id: "school-ready", title: "Getting ready for school", emoji: "🎒",
      blurb: "What matters most isn't reading. What to practise the year before.",
      guidance: [
        "They don't need to read or write before they start. Schools teach that. Being able to manage small jobs, ask for help and cope with a goodbye makes the days easier.",
        "PRACTISE DOING IT THEMSELVES. Going to the toilet and washing hands, putting on shoes and a jumper, opening the lunchbox, wrappers and drink bottle, packing and carrying the bag.",
        "PRACTISE WITH PEOPLE. Taking turns, listening to a story in a group, asking an adult for help, and saying \"stop, I don't like that\".",
        "GO TO THE ORIENTATION VISITS. Walk or drive the route. Play in the playground if it's open on weekends.",
        "FIND ONE FRIEND. A play date with a future classmate over summer really helps.",
        "HEALTH. Get eyes, ears and teeth checked, and vaccines up to date.",
        "NAME EVERYTHING. Wear the shoes in at home before the first day.",
        "NOT SURE THEY'RE READY? Ask their preschool teacher, who sees them among others their age. Rules on starting age differ by state.",
        "Try not to say \"you'll be in trouble if you do that at school\". Talk about what they'll enjoy."
      ],
      help_when: [
        "They're far behind others their age in talking, playing or looking after themselves. See your GP or child health nurse now, not after they start.",
        "Your child has a disability, health condition or allergy. Meet the school early, ideally the year before, to plan.",
        "Still having regular daytime accidents. See your GP, and tell the school. It's common and they can help."
      ],
      links: [
        VIC,
        { t: "Raising Children: starting school", url: RC + "school-age/school-learning/school-choosing-starting-moving/starting-school" }
      ],
      tip: "Have a practice school morning: dressed, bag packed, out the door, then a picnic from the lunchbox.",
      sources: ["Victorian Government", "Raising Children Network"]
    },
    {
      id: "school-first-weeks", title: "The first weeks of school", emoji: "🍎",
      blurb: "Goodbyes, meltdowns at 3 pm, and hearing about their day.",
      guidance: [
        "THE GOODBYE. One hug, a cheerful \"see you at pick-up\", and go. If you look worried, they'll think there's something to worry about.",
        "Tell them exactly who's picking them up and where you'll stand. Then be on time.",
        "AFTER SCHOOL they're often starving and spent. Food first, questions later. Falling apart at home often means they held it together all day.",
        "ASK SMALL QUESTIONS. \"What's one good thing?\" \"Who did you sit next to?\" \"How was school?\" gets you \"good\".",
        "KEEP LIFE SMALL. Leave weeknights free of new activities for the first term. Early bedtimes.",
        "Pack a spare pair of undies and shorts in the bag, and tell them they're there.",
        "MORNINGS. Do the packing the night before. Dressed before screens or toys. A picture list on the fridge beats nagging.",
        "Friends take time. Playing alone sometimes is fine."
      ],
      help_when: [
        "Still very upset at drop-off after a few weeks, or upset for most of the day. Talk to the teacher early.",
        "Tummy aches or headaches on school mornings that fade at home. See School refusal.",
        "They say someone is hurting them, or they have no one to play with, week after week.",
        "Your child needs medicine at school. The school needs written permission and instructions."
      ],
      links: [
        { t: "Raising Children: starting school", url: RC + "school-age/school-learning/school-choosing-starting-moving/starting-school" },
        { t: "Raising Children: school mornings", url: RC + "school-age/school-learning/school-homework-tips/morning-routine-for-school" },
        VIC
      ],
      tip: "Bring a snack to pick-up, and don't ask anything until it's gone.",
      sources: ["Raising Children Network", "Victorian Government"]
    },
    {
      id: "school-teachers", title: "Working with teachers", emoji: "🤝",
      blurb: "How to raise a problem and stay on the same side.",
      guidance: [
        "Introduce yourself early, before there's a problem. Share one thing your child loves and one thing that helps them.",
        "WHEN SOMETHING GOES WRONG. Calm down first. Don't send the angry email tonight.",
        "Your child's story is true to them, and it may not be the whole story. \"I'd like to hear what you saw.\"",
        "ASK FOR A TIME. The classroom door at 8:50 is the worst place for it.",
        "SAY WHAT YOU'VE SEEN, not what you think of them. \"She's cried before school four times this month. Have you noticed anything?\"",
        "ASK, \"What can we both try for two weeks?\" Set a date to talk again. Send a short thank-you email with what you agreed.",
        "Don't run the teacher down in front of your child. They have to go back tomorrow.",
        "OLDER CHILDREN. Coach them to speak to the teacher themselves first."
      ],
      help_when: [
        "Nothing's changed after two tries. Go to the year or learning coordinator, then the principal, then the education department or school's governing body.",
        "Your child isn't safe: bullying, threats, or an adult who worries you. Go straight to the principal today.",
        "You suspect abuse, or a crime. Call the police on 131 444, or 000 if a child is in danger."
      ],
      links: [
        { t: "Raising Children: solving school problems with teachers", url: RC + "school-age/school-learning/working-with-schools-teachers/problem-solving-for-parents-teachers" }
      ],
      tip: "Send your child's teacher one specific thank-you this week.",
      sources: ["Raising Children Network"]
    },
    {
      id: "school-refusal", title: "School refusal", emoji: "🚪",
      blurb: "When they can't go, not won't go. What to do this week.",
      guidance: [
        "This isn't wagging. A child who refuses school is usually very distressed, and you know they're at home.",
        "SIGNS. Tears, begging, tummy aches or headaches on school mornings that fade once they're allowed to stay home, often worse on Mondays and after holidays.",
        "FIND THE CAUSE. Bullying, a friendship break-up, work that's too hard, noise, a teacher, worry about someone at home. Ask at a calm time: \"What's the hardest bit of the day?\"",
        "ACT EARLY. The longer they're away, the harder it is to go back.",
        "TELL THE SCHOOL THE TRUTH, and make a plan together: a shorter day, a person to meet at the gate, a quiet place, starting with a favourite class.",
        "USE CALM, SURE WORDS. \"I can see you're worried, and I know you can do this.\" Say \"when you're at school\", not \"if\".",
        "AT HOME in school hours, keep it dull: no TV or games, and schoolwork if it's sent.",
        "Goodbyes stuck at your side? Ask someone else to do drop-off for a while.",
        "NOTICE THE BRAVE BITS. Getting dressed counts. Getting to the gate counts.",
        "If your child is autistic, has ADHD or struggles to learn, ask what about the school day needs to change. See Getting support at school."
      ],
      help_when: [
        "They've missed several days, or every morning is a battle. Contact the school this week, and see your GP. A psychologist can help.",
        "Aches with fever, weight loss, or that wake them at night. See a doctor, and don't assume it's worry.",
        "They talk about hurting themselves or not wanting to live. Call 000 if there's danger now. " + KHL
      ],
      links: [
        { t: "Raising Children: school refusal", url: RC + "school-age/school-learning/school-refusal/school-refusal" }
      ],
      tip: "Draw the school day as a line and ask them to colour the hard bits red. Start there.",
      sources: ["Raising Children Network"]
    },
    {
      id: "school-changing", title: "Changing schools", emoji: "🔁",
      blurb: "Leaving well, arriving well, and helping them make friends again.",
      guidance: [
        "Tell them early, and tell them why. Expect mixed feelings, even about a move they wanted.",
        "LET THEM HAVE A SAY where you can: which bag, which activity, what to tell people.",
        "SAY A PROPER GOODBYE. A small party, photos, and contact details for two or three real friends.",
        "TAKE THEIR STORY WITH YOU. Reports, samples of work, and any learning or health plan.",
        "VISIT FIRST. Ask to meet the teacher, see the toilets and canteen, and get a buddy for the first week.",
        "MAKE THE FIRST MOVE for younger ones: ask a classmate over. For older ones, a club or team is an easy way in.",
        "They may be ahead in some things and behind in others. Tell the teacher what they've covered.",
        "Give it a term. Most children need that long to feel at home."
      ],
      help_when: [
        "After a term they still have no one to sit with, or don't want to go. Talk to the teacher.",
        "Weeks of low mood, poor sleep, or pulling away from everyone. See your GP.",
        "You're moving because of bullying. Tell the new school, so they can watch how it goes."
      ],
      links: [
        { t: "Raising Children: moving schools", url: RC + "school-age/school-learning/school-choosing-starting-moving/moving-schools" }
      ],
      tip: "Practise one line for the first day: \"Hi, I'm new. Can I sit here?\"",
      sources: ["Raising Children Network", "American Academy of Child and Adolescent Psychiatry"]
    },
    {
      id: "school-high", stage: "teens", title: "Starting high school", emoji: "🗓️",
      blurb: "More teachers, more books, more freedom. How to make it smoother.",
      guidance: [
        "Everything changes at once: many teachers, moving between rooms, more homework, and being the youngest again. Feeling nervous is normal.",
        "BEFORE. Go to orientation. Practise the trip together, then have them do it alone, with a plan for a missed bus.",
        "GET ORGANISED TOGETHER. A colour for each subject, copies of the timetable (bag, fridge, phone photo), and the bag packed the night before.",
        "HOMEWORK. Set a time and a place away from the bed and the phone. Use one planner or calendar, and check it together on Sundays for the first term.",
        "BE AROUND in the first weeks if you can, before or after school. They may not talk. Have food ready anyway.",
        "WHO TO ASK. Make sure they know their year coordinator, and where to go if they're lost, sick or upset.",
        "FRIENDS often shuffle in Year 7. Help them keep old ones, and say yes to new ones coming over.",
        "Marks can dip while they settle. Look at effort and mood first.",
        "Step back slowly. By the end of the year, the planner should be theirs."
      ],
      help_when: [
        "Not settled after term 1. Talk to the year coordinator.",
        "Won't go, or is sick most mornings. See School refusal.",
        "Bullying, in person or online. Save the evidence and contact the school.",
        "Low, irritable or withdrawn for two weeks or more. See a GP or headspace. " + KHL
      ],
      links: [
        { t: "Raising Children: starting secondary school", url: RC + "pre-teens/school-education/school-choosing-starting-moving/starting-secondary-school" },
        { t: "Victorian Government: tips for starting secondary school", url: VIC.url }
      ],
      tip: "Do the whole school trip together once, at the real time of day.",
      sources: ["Raising Children Network", "Victorian Government"]
    },
    // ---------- FAMILIES ----------
    {
      id: "fam-step", title: "Step-families", emoji: "🧩",
      blurb: "It takes years, not months. Friendship first, rules later.",
      guidance: [
        "EXPECT IT TO TAKE TIME. Often 2 to 5 years to feel like a family. Slow is normal, and isn't a sign it's failing.",
        "Children may feel hopeful, jealous, sad or disloyal to their other parent, all in one day. All of it's allowed.",
        "THE CHILD'S OWN PARENT stays the main source of love and rules at first. The step-parent backs them up.",
        "THE STEP-PARENT'S JOB in the first year or two is to be kind, reliable and interested. Aim for respect. Love may come, but nobody can order it.",
        "Find one regular thing that belongs to the two of you: Tuesday swimming, or making pancakes.",
        "KEEP TIME ALONE between each parent and their own children. This is what they fear losing most.",
        "START WITH A FEW HOUSE RULES about safety, privacy and respect, like knocking before going in. Agree on them as a couple, then tell the children together.",
        "KEEP OLD TRADITIONS and add a new one. Let children choose what to call the step-parent.",
        "Never criticise their other parent in front of them. Make it plain: \"You don't have to choose.\"",
        "Look after the couple too. Talk about money, discipline and exes in private."
      ],
      help_when: [
        "A child stays angry, withdrawn or left out for months, or is in trouble at school.",
        "The two of you argue about the children most weeks. Family Relationship Advice Line: 1800 050 321.",
        "A child says they feel unsafe or uncomfortable with someone in the home. Believe them, keep them apart from that person, and see If a child tells you, or you suspect abuse."
      ],
      links: [
        { t: "Raising Children: first years in a blended family", url: RC + "grown-ups/family-diversity/blended-families-stepfamilies/first-years-in-a-blended-family" },
        { t: "Raising Children: being a step-parent", url: RC + "grown-ups/family-diversity/blended-families-stepfamilies/being-a-step-parent" },
        { t: "Raising Children: rules in blended families", url: RC + "grown-ups/family-diversity/blended-families-stepfamilies/rules-in-blended-families" },
        { t: "Raising Children: how children feel", url: RC + "grown-ups/family-diversity/blended-families-stepfamilies/feelings-about-blended-families" }
      ],
      tip: "Give each child an hour alone with their own parent this week, and protect it.",
      sources: ["Raising Children Network", "American Academy of Child and Adolescent Psychiatry"]
    },
    {
      id: "fam-single", title: "Parenting on your own", emoji: "💪",
      blurb: "Children do well with one warm, steady parent. Look after that parent.",
      guidance: [
        "What children need is warmth, steadiness and someone who tunes in to them. The number of parents isn't what decides it.",
        "SMALL MOMENTS COUNT. Talking while you cook, singing in the car, five minutes at bedtime. You don't need whole days.",
        "ROUTINES ARE YOUR SECOND PAIR OF HANDS. Same order each night, clothes out, bag by the door.",
        "LET THINGS GO. Toast for dinner in a hard week is good parenting.",
        "SAY YES TO HELP, and ask for something exact: \"Could you do Thursday pick-up?\"",
        "BUILD YOUR LIST. One person for emergencies, one for a laugh, one who can have the kids for an hour. Swap favours with another parent.",
        "Children can help at home. They shouldn't have to be your partner, your counsellor or the go-between.",
        "AFTER A BREAK-UP, tell them often: \"It isn't your fault. We both love you.\"",
        "NEW PARTNER? Take it slowly. Wait until it's serious before they become part of your children's lives."
      ],
      help_when: [
        "You feel flat, panicky or hopeless most days for two weeks. See your GP.",
        "You're scared you might lose control. Put your child somewhere safe, step away, and call Lifeline, 13 11 14.",
        "You need advice about separation or parenting plans. Family Relationship Advice Line: 1800 050 321."
      ],
      links: [
        { t: "Raising Children: single parenting", url: RC + "grown-ups/family-diversity/parenting-after-separation-divorce/single-parenting" },
        { t: "Raising Children: support for single parents", url: RC + "grown-ups/family-diversity/single-parents/support-for-single-parents" }
      ],
      tip: "Ask one person for one specific thing this week.",
      sources: ["Raising Children Network"]
    },
    {
      id: "fam-twins", stage: "newborn", title: "Twins and more", emoji: "👯",
      blurb: "Sleeping, feeding and surviving with two at once.",
      guidance: [
        "SAFEST SLEEP. Each baby on their back in their own cot, in your room, for at least the first 6 months.",
        "ONLY ONE COT FOR NOW? Put them head to head, with their feet at opposite ends. Use safe sleeping bags, not blankets. Move them to separate cots as soon as either can move around.",
        "BREASTFEEDING TWO is possible, because supply follows demand. Swap sides between feeds, and don't give each baby their own breast.",
        "Learn to feed one at a time first. Feeding both together saves time later. Never prop a bottle, and never leave a baby alone with one. A lactation consultant can help with positions.",
        "Newborn twins feed at least 8 times in 24 hours. From day 5, each baby should have at least 5 to 6 heavy wet nappies a day, and gain weight steadily.",
        "Formula or mixed feeding is fine too. You need sleep to do this.",
        "WHEN ONE WAKES, many parents wake and feed the other, so there's a gap to rest.",
        "Write it down: who fed, when, and any medicine. At 4 am you won't remember.",
        "TWO PEOPLE, NOT A SET. Use their names, take photos of each alone, and give each a few minutes of just you.",
        "Twins are often born early. Judge what they can do from the due date until at least 2."
      ],
      partner: ["Take one baby fully, not \"help with\" both.", "Say yes to every offer of food, laundry or holding a baby."],
      help_when: [
        "Either baby is under 3 months with a temperature of 38°C or more, is hard to wake, feeds poorly, or is breathing hard. Go to emergency. Call 000 if they can't be woken, turn blue or struggle to breathe.",
        "Fewer wet nappies, or not gaining weight. Call your midwife, child health nurse or GP the same day.",
        "You feel low, frightened or numb for two weeks or more. PANDA, 1300 726 306, or your GP."
      ],
      links: [
        { t: "Red Nose: safe sleep for twins", url: "https://rednose.org.au/safe-sleep-and-safer-pregnancy/newborn-to-1-year/safe-sleep-for-twins-multiple-births-week/" },
        { t: "Pregnancy, Birth and Baby: raising and feeding twins", url: "https://www.pregnancybirthbaby.org.au/babies/multiple-babies/raising-and-feeding-twins" },
        { t: "Australian Multiple Birth Association", url: "https://www.amba.org.au/" }
      ],
      tip: "Find your local multiple birth club. Other twin parents know the tricks.",
      sources: ["Red Nose Australia", "Pregnancy, Birth and Baby (Healthdirect)", "Australian Multiple Birth Association"]
    },
    {
      id: "fam-prem-hospital", stage: "newborn", title: "Your baby is in special care", emoji: "🏥",
      blurb: "Born early or unwell: how to be their parent in the nursery.",
      guidance: [
        "About 8 in 100 babies in Australia arrive before 37 weeks. Often nobody can say why.",
        "Shock, grief, guilt, love and numbness are all normal. So is not feeling bonded yet.",
        "YOU'RE THEIR PARENT, NOT A VISITOR. Your voice, smell and hands are things only you can give.",
        "TOUCH. Hold their hand or cup their feet in your palm. Ask the nurse what your baby likes, and learn their signs for \"enough\".",
        "SKIN TO SKIN. Ask when you can hold them against your chest. It steadies them, helps bonding and helps milk supply. Partners too.",
        "MILK. Any amount helps. Ask for help to start expressing early, within an hour of birth if you can, then every 2 to 4 hours.",
        "ASK ANYTHING, as often as you like. Write questions down. \"What does that alarm mean?\" \"What are you hoping to see today?\"",
        "JOIN IN. Nappies, mouth care, baths, and being there for the doctors' round.",
        "GO HOME TO SLEEP AND EAT without guilt. You can ring the nursery at any hour.",
        "Keep something ordinary going for brothers and sisters, and show them photos."
      ],
      partner: ["You may be running between two patients and home. Let someone else handle the messages and meals.", "Partners can feel this just as hard, and often later. Tell somebody."],
      help_when: [
        "You can't stop crying, feel nothing, have flashbacks, or have thoughts of harm. Tell the nursery staff or social worker today. PANDA, 1300 726 306.",
        "You're in danger of hurting yourself: call 000.",
        "You don't understand the plan, or disagree with it. Ask for a family meeting with the doctors."
      ],
      links: [
        { t: "Pregnancy, Birth and Baby: premature baby", url: "https://www.pregnancybirthbaby.org.au/babies/premature-baby/premature-baby" },
        { t: "Raising Children: coping with the NICU", url: RC + "newborns/premature-babies-sick-babies/neonatal-intensive-care/coping-with-nicu" },
        { t: "Raising Children: bonding in the NICU", url: RC + "newborns/premature-babies-sick-babies/connecting-communicating/bonding-in-the-nicu" },
        { t: "Raising Children: breastfeeding premature babies", url: RC + "newborns/premature-babies-sick-babies/breastfeeding/breastfeeding-premature-babies" },
        { t: "Miracle Babies Foundation", url: "https://www.miraclebabies.org.au/" }
      ],
      tip: "Read one short book aloud beside the cot each day. Your voice is familiar to them.",
      sources: ["Pregnancy, Birth and Baby (Healthdirect)", "Raising Children Network", "Miracle Babies Foundation"]
    },
    {
      id: "fam-prem-home", stage: "newborn", title: "Bringing a premature baby home", emoji: "🐣",
      blurb: "Corrected age, vaccines, car seats and follow-up.",
      guidance: [
        "READY USUALLY MEANS they take all their feeds, gain weight, stay warm in a cot and breathe steadily on their own. Some go home with oxygen or tube feeds, and you'll be taught how.",
        "Happy and terrified at once is normal. Many hospitals have a room where you can look after your baby yourself before you leave. Ask.",
        "CORRECTED AGE. Their age minus the weeks they were early. A 6-month-old born 2 months early may do what a 4-month-old does. Use it for development until at least 2.",
        "VACCINES go by their real birthday, not corrected age. They need the protection. Ask if they qualify for extra doses, and about RSV protection.",
        "SLEEP. On their back, in their own cot, in your room, smoke-free. Some babies sleep on their tummy in intensive care because they're being monitored. At home it's always on the back.",
        "CAR SEAT. Have it fitted and checked before they come home. Never add your own padding or inserts. If their head tips forward, the hospital can advise. It's only for travel. Take them out to sleep flat as soon as you arrive, and take breaks on long trips. A slumped baby can stop breathing.",
        "GERMS. Wash hands, keep sick people away, and keep smoke away from them.",
        "FOLLOW-UP. Go to every check, even when they look well. The earlier a baby was born, the more likely they'll need some extra help, and early help works best.",
        "WHEN TO START SOLIDS isn't simple for premature babies. Ask your own team."
      ],
      help_when: [
        "Call 000: blue or grey, pauses in breathing, floppy, or won't wake.",
        "Go to hospital: a temperature of 38°C or more under 3 months, hard or fast breathing, poor feeding, or far fewer wet nappies.",
        "Worried about how they're developing at any follow-up. Say so.",
        "You feel anxious or low, even months later. This is common after special care. PANDA, 1300 726 306."
      ],
      links: [
        { t: "Red Nose: take sleeping babies out of the car seat", url: "https://rednose.org.au/safe-sleep-and-safer-pregnancy/newborn-to-1-year/take-your-sleeping-baby-out-of-their-car-seat-when-you-get-home/" },
        { t: "Raising Children: going home", url: RC + "newborns/premature-babies-sick-babies/going-home/going-home-premature-baby" },
        { t: "Raising Children: corrected age", url: RC + "newborns/premature-babies-sick-babies/development/corrected-age" },
        { t: "Raising Children: development after early birth", url: RC + "newborns/premature-babies-sick-babies/development/premature-development-concerns" },
        { t: "Miracle Babies Foundation", url: "https://www.miraclebabies.org.au/" }
      ],
      tip: "Write their due date on the fridge, so everyone remembers which age to go by.",
      sources: ["Raising Children Network", "Pregnancy, Birth and Baby (Healthdirect)", "Red Nose Australia"]
    },
    {
      id: "fam-rainbow", title: "Rainbow families", emoji: "🌈",
      blurb: "Two mums, two dads, trans parents: what helps children thrive.",
      guidance: [
        "Children do well when they're loved, listened to and cared for steadily. That's true whoever their parents are.",
        "Feeling you belong matters, for you and for them. Find other rainbow families, so your children see families like theirs.",
        "TELL THEIR STORY EARLY, in simple words, and keep adding to it. \"We wanted a baby, and a kind man gave us some seeds to help.\"",
        "PRACTISE ANSWERS. \"I've got two mums.\" \"Everyone's family is different.\" Let your child decide how much to say, and to whom.",
        "SCHOOL. Tell the teacher the names your child uses for each of you. Ask how they handle forms, family trees, and Mother's and Father's Day.",
        "Choose services that welcome you. You don't have to explain your family to every professional.",
        "IF SOMEONE'S UNKIND, stay calm in front of your child. \"That was rude. There's nothing wrong with our family.\"",
        "FRIEND OR RELATIVE? Invite them, use the right names, and speak up when others don't."
      ],
      help_when: [
        "Your child is teased about their family. Tell the school, and expect a plan.",
        "A service or school treats you unfairly. You can complain to the Australian Human Rights Commission: 1300 656 419.",
        "You want to talk to someone who gets it. QLife, 1800 184 527, 3pm to 9pm every day."
      ],
      links: [
        { t: "Raising Children: supporting LGBTIQ+ families", url: RC + "grown-ups/family-diversity/LGBTIQ-families/supporting-LGBTIQ-families" },
        { t: "QLife", url: "https://www.qlife.org.au/" }
      ],
      tip: "Borrow a picture book with a family like yours, and one with a family that isn't.",
      sources: ["Raising Children Network", "QLife"]
    },
    {
      id: "fam-kinship", title: "Raising a grandchild or relative's child", emoji: "👵",
      blurb: "When a child comes to live with you, sometimes overnight.",
      guidance: [
        "You may feel love, anger, grief and exhaustion together. So may the child.",
        "FIRST WEEK. Food, a bed of their own, clothes, school, and a steady routine. Everything else can wait.",
        "BOOK CHECK-UPS with a GP, a dentist and an optometrist. No Medicare card? The GP can ring Medicare to find the number.",
        "CALL A CARER SERVICE EARLY. Kinship and grandparent carer services can tell you about help, training and support groups in your state.",
        "KNOW WHAT YOU CAN DECIDE. Ask the caseworker, if there is one, who can agree to school trips and medical care.",
        "TELL THE SCHOOL, so they know who picks up and what's going on.",
        "BE HONEST, IN SMALL PIECES. \"Mum isn't well enough to look after you right now. It isn't your fault. You're safe here.\"",
        "THEY MAY TEST YOU, cling, hoard food or act younger. It's often how fear looks. Stay calm and keep turning up.",
        "Don't run down their parents. They still love them.",
        "Raising children has changed. Check today's advice on sleep, car seats and food. See Grandparent health and safety, in the Young adults stage."
      ],
      help_when: [
        "Nightmares, aggression, wetting or withdrawal that go on for weeks. Ask your GP about help for trauma.",
        "You're worn out. Carer Gateway, 1800 422 737, weekdays 8am to 5pm. Emergency respite is available at any time.",
        "A child is in danger, or a visit isn't safe. Call 000 now, or your state's child protection line."
      ],
      links: [
        { t: "Raising Children: getting started as a carer", url: RC + "grown-ups/grandparents/grandparent-kinship-carers/getting-started-tips" },
        { t: "Carer Gateway", url: "https://www.carergateway.gov.au/" }
      ],
      tip: "Let them choose one thing in their room, even just the pillowcase.",
      sources: ["Raising Children Network", "Carer Gateway"]
    },
    {
      id: "fam-bilingual", stage: "baby", title: "Raising children in two languages", emoji: "🌏",
      blurb: "It doesn't confuse them or slow them down. How to keep it going.",
      guidance: [
        "Children can learn two or more languages from birth. It doesn't cause a language delay.",
        "SPEAK THE LANGUAGE YOU LOVE THEM IN. Rich talk in your own language helps more than halting English.",
        "TWO COMMON WAYS. One parent, one language. Or your language at home and English everywhere else. Choose what you can keep up.",
        "Mixing languages in one sentence is normal. It isn't confusion.",
        "COUNT WORDS IN BOTH LANGUAGES when you check how their talking is going.",
        "THEY ANSWER IN ENGLISH? Very common once school starts. Keep speaking yours. They still gain from hearing it.",
        "GIVE IT A REASON. Video calls with grandparents, songs, stories, food, playgroups and community language schools.",
        "Don't turn it into a test, or make them perform for visitors."
      ],
      help_when: [
        "Few words in either language, or any sign on the Is my child late to talk? guide. Have hearing checked, and see a speech pathologist.",
        "Anyone tells you to drop your home language. Ask a speech pathologist first.",
        "Need an interpreter for any call in this app? Translating and Interpreting Service: 131 450."
      ],
      links: [
        { t: "Raising Children: raising bilingual children", url: RC + "babies/connecting-communicating/bilingualism-multilingualism/raising-bilingual-children-tips" },
        { t: "Raising Children: language delay", url: RC + "babies/development/language-development/language-delay" }
      ],
      tip: "Pick one daily moment, like bath time, that's always in your language.",
      sources: ["Raising Children Network"]
    },
    {
      id: "teen-coming-out", stage: "teens", title: "When your teen comes out", emoji: "🏳️‍🌈",
      blurb: "The first five minutes, what to say, and whose news it is.",
      guidance: [
        "They've probably thought about this for a long time, and worked up to telling you. What they need first is to know you still love them.",
        "SAY: \"Thank you for telling me. I love you. I'm here.\" Then listen more than you talk.",
        "ASK: \"How are you feeling now you've told me?\" \"Is there anything you'd like me to do?\"",
        "DON'T SAY: \"It's just a phase\", \"Are you sure?\", or \"What will people think?\"",
        "Got it wrong the first time? Go back. \"I didn't react how I wanted to. I love you, and I'd like to try again.\"",
        "IT'S THEIR NEWS. Ask who knows, and who they want to know. Don't tell anyone, even grandparents, without their OK.",
        "Use the words they use for themselves. They may change over time, and that's fine.",
        "IT MATTERS. LGBTQ+ young people with even one supportive adult have better mental health. Rejection raises the risk of self-harm and suicidal thoughts.",
        "SAME RULES AS ANY TEEN about dating, sleepovers, consent and safe sex. Make their partner welcome.",
        "HAVE YOUR FEELINGS, but take them to a friend, a GP or QLife, not to your child."
      ],
      help_when: [
        "Self-harm, or talk of suicide. Call 000 if there's danger now. Don't leave them alone.",
        "Bullied or unsafe at school or online. Contact the school, and expect action.",
        "Down, anxious or withdrawn for two weeks. See a GP or headspace. " + KHL,
        "QLife, 1800 184 527, for them or for you. 3pm to 9pm every day."
      ],
      links: [
        { t: "Raising Children: when your child comes out", url: RC + "teens/development/puberty-sexual-development/supporting-your-child-when-they-come-out-as-gay-lesbian-or-bisexual-parent-guide" },
        { t: "QLife", url: "https://www.qlife.org.au/" },
        { t: "Minus18: for LGBTQIA+ young people", url: "https://www.minus18.org.au/" },
        { t: "Beyond Blue: LGBTIQ+ people", url: "https://www.beyondblue.org.au/mental-health/lgbtiq" }
      ],
      tip: "Say something kind about an LGBTQ+ person on TV this week. Teens listen for clues before they tell you.",
      sources: ["Raising Children Network", "American Academy of Pediatrics", "QLife", "Minus18"]
    },
    {
      id: "teen-gender", stage: "teens", title: "If your child is questioning their gender", emoji: "💜",
      blurb: "Listening first, with no rush in any direction.",
      guidance: [
        "Playing with \"boys'\" or \"girls'\" things is just play. It tells you nothing certain about gender. Let children wear and play with what they like.",
        "Some children and teens feel their gender is different from what was presumed at birth. They may be trans, non-binary, or still working it out.",
        "SAY: \"Thank you for telling me. I love you, whoever you are. Tell me more.\"",
        "You don't need to have the answers, and you don't need to decide the future today.",
        "USE THE NAME AND PRONOUNS they ask for. If you slip, correct yourself and move on.",
        "ASK WHAT THEY WANT. It might be a haircut, different clothes, a new name at home, or just for you to know.",
        "Trying to change or talk them out of it can do harm. One supportive adult makes a big difference.",
        "PRIVACY. Ask who they're happy for you to tell, including family and school.",
        "SCHOOL. If they want it, meet with the school about name, uniform, toilets and sport.",
        "HEALTH CARE. Not every trans young person wants medical care. If yours is distressed or has questions, start with a GP you trust, who can refer to a specialist service. Rules and services differ by state and are changing, so ask for current advice."
      ],
      help_when: [
        "Self-harm, or talk of suicide. Call 000 if there's danger now, and don't leave them alone.",
        "Strong distress about their body, puberty or periods. See a GP soon.",
        "Not eating, not going to school, or pulling away from everyone.",
        "Support for you and them: QLife, 1800 184 527, 3pm to 9pm every day. " + KHL
      ],
      links: [
        { t: "Raising Children: supporting a trans or non-binary child", url: RC + "teens/development/teens-gender-diversity-and-gender-dysphoria/supporting-your-trans-or-non-binary-child" },
        { t: "Transcend Australia: support for families", url: "https://transcend.org.au/" },
        { t: "QLife", url: "https://www.qlife.org.au/" }
      ],
      tip: "Ask one open question, then stay quiet: \"What's it been like for you?\"",
      sources: ["Raising Children Network", "Transcend Australia", "QLife"]
    },
    // ---------- BURNOUT ----------
    {
      id: "fam-burnout", title: "Parent burnout", emoji: "🪫",
      blurb: "Beyond tired: when you've got nothing left to give, at any age or stage.",
      guidance: [
        "Burnout comes from long-term parenting stress without enough support or rest. It isn't a lack of love.",
        "THREE SIGNS. You're exhausted by being a parent. You go through the motions and feel far away from your children. You feel you're no good at it.",
        "OFTEN ALSO. Snapping more, dreaming of running away, poor sleep, and fighting with your partner.",
        "A study of 17,409 parents in 42 countries found it was more common in cultures that prize independence. That mattered more than how many children people had, or the hours spent with them.",
        "IT ISN'T THE SAME AS DEPRESSION, though you can have both. Your GP can help sort out which.",
        "TAKE SOMETHING OFF first. Cancel one activity, drop one standard, say no to one person. Rest doesn't work if the load stays the same.",
        "PUT SOMETHING BACK. Sleep, food, a walk, a friend. Short and often beats a big break someday.",
        "SHARE THE THINKING, not just the jobs. Hand over whole tasks, like everything to do with school lunches.",
        "TALK TO YOURSELF as you would to a tired friend. In a trial, an 8-week stress course cut parent burnout a little, and self-kindness was part of why.",
        "SNAPPED? Repair it. \"I yelled. That wasn't your fault. I'm working on it.\""
      ],
      partner: ["Don't say \"just tell me what to do\". Pick a job, and own all of it.", "Ask, \"What can I take off you this week for good?\""],
      help_when: [
        "You think about disappearing, dying, or that they'd be better off without you. Call Lifeline, 13 11 14, now. In danger: 000.",
        "You've hurt your child, or are scared you will. If they're hurt, get medical help first. Otherwise put them somewhere safe, step away, and call Lifeline, 13 11 14. See Scared you might hurt your child.",
        "It's lasted two weeks or more. See your GP and ask about a mental health plan. Beyond Blue, 1300 22 4636, any time."
      ],
      links: [
        { t: "Raising Children: looking after yourself", url: RC + "grown-ups/looking-after-yourself/parenting/looking-after-yourself" },
        { t: "Raising Children: self-compassion for parents", url: RC + "grown-ups/looking-after-yourself/wellbeing/self-compassion-for-parents" },
        { t: "Study: parental burnout in 42 countries (2021)", url: "https://pubmed.ncbi.nlm.nih.gov/33758826/" },
        { t: "Study: a course that reduced parental burnout (2023)", url: "https://pubmed.ncbi.nlm.nih.gov/36908695/" }
      ],
      tip: "Write down everything you do for the family in a week. Cross out one thing, and hand over one.",
      sources: ["Raising Children Network", "Roskam et al. (2021), Affective Science", "Mikolajczak et al. (2018), Child Abuse & Neglect", "Urbanowicz et al. (2023)"]
    },
    // ---------- PLAY, SPORT, MUSIC ----------
    {
      id: "play-by-age", title: "Play by age", emoji: "🪁",
      blurb: "Why play is real learning, and what suits each age.",
      guidance: [
        "Play helps children plan, get along, handle feelings and cope with stress. It isn't a break from learning.",
        "BABIES. Faces, songs, peekaboo, tummy time, things to grab.",
        "1 TO 2. Filling and tipping, pushing and pulling, simple pretending from about 15 to 18 months, such as feeding a teddy.",
        "3 TO 5. Dress-ups, building, drawing, puppets, mud and water. Playing with others, not just beside them.",
        "6 TO 8. Games with rules, bikes, making things, clubs and secret codes. Losing takes practice.",
        "9 TO 12. Strategy games, sport, coding, cooking, long projects, and time outside with friends.",
        "TEENS PLAY TOO. Music, games, sport, art and mucking about with friends.",
        "FOLLOW THEIR LEAD. Let them choose, copy what they do, and don't fix their tower. Ten minutes of your full attention goes a long way.",
        "STRONG HANDS COME BEFORE NEAT WRITING. From about 3, squash playdough, clip pegs, pick things up with tongs, thread big beads, and draw on an easel or paper on the wall. Keep small beads away from under-3s.",
        "BOREDOM IS FINE. Give it a while before you rescue them.",
        "You don't need special toys. Boxes, blocks, balls, paper and old clothes do most of it. Always watch young children near water, even in the bath."
      ],
      help_when: [
        "By about 3, no pretend play, or little interest in other children. Talk to your child health nurse or GP.",
        "Their play is always about frightening or sexual things. See Sexual behaviour: what's normal, what's not.",
        "Any age: they lose skills they had, such as words or pretend play. See a GP or child health nurse promptly."
      ],
      links: [
        { t: "American Academy of Pediatrics: the power of play", url: AAP + "family-life/power-of-play/Pages/the-power-of-play-how-fun-and-games-help-children-thrive.aspx" },
        { t: "Just One Norfolk (NHS): fine motor skills", url: "https://www.justonenorfolk.nhs.uk/occupational-therapy-for-parents-carers/learning-playing-exploring/skills-building/fine-motor-skills/" },
        { t: "Raising Children: imagination in toddlers", url: RC + "toddlers/play-learning/play-toddler-development/imagining-play-toddlers" },
        { t: "Raising Children: imagination in preschoolers", url: RC + "preschoolers/play-learning/play-preschooler-development/imagining-play-preschoolers" }
      ],
      tip: "Put your phone in another room and play whatever they choose for ten minutes.",
      sources: ["American Academy of Pediatrics", "Raising Children Network"]
    },
    {
      id: "play-risky", title: "Climbing, wrestling and risky play", emoji: "🧗",
      blurb: "Keep them as safe as necessary, not as safe as possible.",
      guidance: [
        "Children need some thrills: height, speed, tools, rough play, and playing out of sight. The Canadian Paediatric Society says it builds confidence, strength and judgement.",
        "RISK OR HAZARD? A risk is something they can see and choose, like a higher branch. A hazard is something they can't see or manage, like a rotten branch, a road, or deep water. Remove hazards. Let them handle risks.",
        "INSTEAD OF \"BE CAREFUL\", say something useful. \"Is that branch strong?\" \"Where will your foot go next?\" \"What's your plan to get down?\"",
        "WAIT A FEW SECONDS before you step in. They often work it out.",
        "Don't lift them onto things they can't climb. If they got up alone, they can usually get down.",
        "ROUGH AND TUMBLE. Smiles and laughing mean play. Frowns, tears or fear mean stop. Agree on a stop word, and honour it at once.",
        "Never shake a baby or young child, even in play. It can cause brain injury.",
        "NOT NEGOTIABLE. Helmet on for wheels, but off for climbing and playgrounds, along with scarves and cords, because they can catch and strangle. An adult within reach near water, seatbelts, and well away from roads.",
        "Every child is different. A cautious child needs time, not a push."
      ],
      help_when: [
        "Call 000 after a head injury if they fell from more than 1 metre, were knocked out, had a seizure, are hard to wake or keep vomiting. Go to hospital for a bad headache or acting strangely. See Head knocks and concussion.",
        "A limb looks bent, or they won't use it. Keep it still and go to emergency.",
        "They keep taking big risks with no sense of danger, well past what friends do. Talk to your GP."
      ],
      links: [
        { t: "Canadian Paediatric Society: outdoor risky play (2024)", url: "https://cps.ca/en/documents/position/outdoor-risky-play" },
        { t: "Raising Children: rough play", url: RC + "babies/play-learning/active-play/rough-play-guide" }
      ],
      tip: "At the playground, swap \"be careful\" for one question about their plan.",
      sources: ["Canadian Paediatric Society (2024)", "Raising Children Network"]
    },
    {
      id: "play-sport", title: "Sport: when to start and how to keep it fun", emoji: "⚽",
      blurb: "Fun before 6, skills before 10, and more than one sport.",
      guidance: [
        "AGES 2 TO 5. Running, swimming, tumbling, throwing and catching. Most aren't ready for organised sport, and don't need competition.",
        "AGES 6 TO 9. Simple, modified sport: small teams, short games, everyone plays. Skills and fun matter more than the score.",
        "AGES 10 TO 12. Most are ready for more complex sport with teamwork and strategy. Keep the focus on getting better and having fun.",
        "HOW MUCH. From 5 to 17, at least an hour a day of activity that makes them puff, with muscle and bone strengthening on 3 days a week. It all counts, including walking to school.",
        "TRY LOTS. Playing more than one sport over the year helps avoid overuse injuries and boredom.",
        "ON THE SIDELINE. Cheer effort, for both teams. Leave the coaching to the coach. In the car: \"I love watching you play.\"",
        "WANTS TO QUIT? Find out why. Finishing the season is a fair ask. Being miserable all year isn't.",
        "NOT SPORTY? Dance, bushwalks, skating, martial arts, or a dog to walk. Children with disability can join in, and many sports have modified versions.",
        "BEFORE YOU SIGN UP, ask about Working with Children Checks and who's alone with the children. See Choosing care, clubs and sitters."
      ],
      help_when: [
        "A head knock at sport: take them off, and don't let them play again that day. With any sign of concussion, see a doctor. Under-19s need 14 days with no symptoms before contact training, and at least 21 days before contact games. See Head knocks and concussion.",
        "Chest pain, or collapsing during exercise. Call 000. Fainting or breathlessness out of proportion: see a doctor before they play again.",
        "Pain that lasts more than a week or two, or makes them limp.",
        "They hate it, or a coach humiliates or scares them. Take them out."
      ],
      links: [
        { t: "Australian Institute of Sport: concussion", url: "https://www.ausport.gov.au/concussion" },
        { t: "American Academy of Pediatrics: is your child ready for sports?", url: AAP + "healthy-living/sports/Pages/Is-Your-Child-Ready-for-Sports.aspx" },
        { t: "Raising Children: a positive attitude to sport", url: RC + "teens/healthy-lifestyle/physical-activity/sport-positive-attitude" },
        { t: "Department of Health: activity guidelines, 5 to 17", url: "https://www.health.gov.au/topics/physical-activity-and-exercise/physical-activity-and-exercise-guidelines-for-all-australians/recommendations-for-children-and-young-people-5-to-17-years" }
      ],
      tip: "After the next game, say only, \"I love watching you play\".",
      sources: ["Australian Institute of Sport", "American Academy of Pediatrics", "Raising Children Network", "Australian Government Department of Health, Disability and Ageing"]
    },
    {
      id: "play-music", title: "Music, from lullabies to lessons", emoji: "🎵",
      blurb: "Singing from birth, lessons when they're keen. There's no deadline.",
      guidance: [
        "FROM BIRTH. Sing, hum and dance with them. It doesn't matter if you're in tune.",
        "TODDLERS. Action songs, shakers, pots and spoons, dancing.",
        "3 TO 5. Singing games, copying rhythms, and group music classes if they enjoy them.",
        "LESSONS. There's no official right age. Look for a child who's keen, can sit and follow a teacher for a short time, and has hands big enough for the instrument.",
        "IS EARLIER BETTER? A little, for some skills. In one study, children who started younger were better at simple melodies. For harder rhythms and tunes, starting age made no difference, but memory and practice did.",
        "Music is worth doing for its own sake. A review of 54 studies found lessons don't raise school marks or general brainpower.",
        "PRACTICE. Short and most days. Five to ten minutes is plenty at the start. Sit with younger ones.",
        "LET THEM CHOOSE the instrument and some of the songs. Hire before you buy.",
        "WANTS TO STOP? Agree on a time to decide, such as the end of term."
      ],
      help_when: [
        "They don't startle at loud sounds, or turn to voices or music. Get a hearing check.",
        "Lessons end in tears most weeks. Change the teacher, the instrument or the plan.",
        "Loud headphones, or ringing in the ears. Turn it down, and see a GP if the ringing stays."
      ],
      links: [
        { t: "Raising Children: imagination and music play in toddlers", url: RC + "toddlers/play-learning/play-toddler-development/imagining-play-toddlers" },
        { t: "Review: music lessons and school results (2020)", url: "https://pubmed.ncbi.nlm.nih.gov/32728850/" },
        { t: "Study: does starting music early matter? (2019)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6483258/" }
      ],
      tip: "Make a three-song tidy-up playlist, and let them pick the last one.",
      sources: ["Raising Children Network", "Sala & Gobet (2020), Memory & Cognition", "Child musicians study (2019)"]
    },
    // ---------- LIFE SKILLS ----------
    {
      id: "life-skills", title: "Life skills by age", emoji: "🧺",
      blurb: "What they can do for themselves, from 2 to moving out.",
      guidance: [
        "Children can usually do more than we let them. Show them, do it together, watch them do it, then leave them to it.",
        "2 TO 3. Put toys in a box, put clothes in the washing basket, wipe a spill, wash vegetables.",
        "4 TO 5. Set the table, dress themselves, help put shopping away, stir and tear in the kitchen.",
        "6 TO 8. Feed a pet, make a bed and a sandwich, pack a school bag, know their address and how to call 000.",
        "9 TO 11. Vacuum, empty the dishwasher, fold washing, follow a simple recipe with you nearby.",
        "12 TO 14. Do their own washing, clean a bathroom (teach them never to mix cleaning products), catch public transport, book a haircut.",
        "15 TO 18. Cook a dinner each week, manage a budget, make their own GP appointment, fill in a form, use a basic tool.",
        "EXPECT IT DONE BADLY at first. Don't redo it in front of them.",
        "Give everyone jobs, whatever their gender. Thank them, and tell them why it helped.",
        "FIRST JOB. Around the middle of high school many teens start casual work. Rules on age and hours differ by state, so check them first. Protect sleep and study."
      ],
      help_when: [
        "Everyday tasks are far harder for them than for friends. See Very clumsy? or ask your GP about an occupational therapist.",
        "They used to manage, and have stopped looking after themselves. It can be a sign of low mood."
      ],
      links: [
        { t: "Raising Children: chores by age", url: RC + "toddlers/family-life/routines-rituals/chores-for-children" },
        { t: "American Academy of Pediatrics: chores and responsibility", url: AAP + "family-life/family-dynamics/communication-discipline/Pages/Chores-and-Responsibility.aspx" },
        { t: "Raising Children: part-time jobs for teens", url: RC + "teens/school-education-work/work-careers-further-study/casual-work-part-time-jobs-teenagers" }
      ],
      tip: "Pick one thing you do for your child every day. Teach them to do it this week.",
      sources: ["Raising Children Network", "American Academy of Pediatrics"]
    },
    {
      id: "life-money", title: "Teaching kids about money", emoji: "🐷",
      blurb: "Pocket money, tapping the card, saving, and online spending.",
      guidance: [
        "TAPPING IS INVISIBLE. Say it out loud: \"When I tap, money leaves our account.\" Use real coins with little ones.",
        "3 TO 5. Coins, shops and waiting. \"Is that something we need, or want?\"",
        "6 TO 9. Three jars: spend, save, share. Let them save for one thing they really want.",
        "10 TO 12. Compare prices per 100 g, plan a small budget, open a savings account.",
        "TEENS. A budget for phone and going out, how interest works, and why \"buy now, pay later\" is a debt.",
        "POCKET MONEY. No right answer. Some families tie it to jobs, some don't. Raising Children gives the example of $5 a week at 5 and $7 at 7. Pay on the same day each week.",
        "LET THEM MAKE SMALL MISTAKES. Don't top it up when they've blown it on day one. It's a cheap lesson.",
        "GAMES AND APPS. Turn on purchase passwords. Explain that loot boxes and coins are designed to make you spend.",
        "SCAMS. Never share a password or code. If someone online offers easy money, or asks to use their bank account, it's a trap. Tell a parent.",
        "Let them see you compare, save and say, \"That's not in our budget this week\"."
      ],
      help_when: [
        "Big or secret spending online. Contact the app store, ask for a refund, and lock purchases.",
        "Money or belongings going missing, or suddenly having more than they should. Ask calmly. It can be bullying, gambling or someone using them.",
        "Your family's under money stress. National Debt Helpline: 1800 007 007, free."
      ],
      links: [
        { t: "Moneysmart: teaching kids about money", url: "https://moneysmart.gov.au/family-and-relationships/teaching-kids-about-money" },
        { t: "Raising Children: money management for children", url: RC + "school-age/family-life/pocket-money/money-management-for-children" },
        { t: "Raising Children: pocket money for teens", url: RC + "teens/family-life/pocket-money/pocket-money" }
      ],
      tip: "At the shops, give them $5 to buy the fruit. Let them choose, and keep the change.",
      sources: ["Moneysmart (ASIC)", "Raising Children Network"]
    },
    {
      id: "life-ai", title: "AI and talking toys, ages 3 to 12", emoji: "🤖",
      blurb: "Chatbots, voice assistants and AI toys, for younger kids.",
      guidance: [
        "Young children can't reliably tell a talking machine from a person. Say it plainly and often: \"It's a computer. It doesn't know you or love you.\"",
        "AI TOYS. Common Sense Media tested three in early 2026 and rated them an unacceptable risk. 27% of answers weren't suitable for children. Its advice: none at 5 and under, and caution from 6 to 12.",
        "They often record voices and send them to a company. If you own one, turn it off when not in use, and keep it out of bedrooms.",
        "CHATBOTS. Many set a minimum age of 13 or older. Check the rules for each one, and don't let a young child use one alone.",
        "TOGETHER IS DIFFERENT. Ask it something with your child, then check the answer in a book. \"It got that wrong. How could we tell?\"",
        "THREE RULES. Never tell it your name, school, address or send photos. Never keep a secret with it. Ask a grown-up about bodies, feelings or safety.",
        "SCHOOLWORK. It can explain, quiz and give ideas. If it writes the work, your child misses the learning.",
        "FAKE PICTURES AND VIDEOS are easy to make. \"Seeing it isn't proof any more. Let's check.\"",
        "There's no official Australian advice on AI toys yet that we could find, so this will change. For older children, see AI chatbots and \"companions\", in the Tweens and teens stage."
      ],
      help_when: [
        "An AI said something sexual, scary, or about self-harm. Stay calm, screenshot it, and stop using it. Report it at esafety.gov.au/report. Don't screenshot sexual images of a child.",
        "Someone made a fake sexual image of your child. Report it to eSafety and to police (ACCCE).",
        "They'd rather talk to it than to people, or are upset without it. Talk to your GP. " + KHL
      ],
      links: [
        { t: "Common Sense Media: AI toys risk assessment", url: "https://institute.commonsensemedia.org/risk-assessments/ai-toys" },
        { t: "eSafety: AI chatbots and companions", url: "https://www.esafety.gov.au/newsroom/blogs/ai-chatbots-and-companions-risks-to-children-and-young-people" }
      ],
      tip: "Ask a chatbot a question you know the answer to, with your child watching. Mark it together.",
      sources: ["Common Sense Media (Jan 2026)", "eSafety Commissioner"]
    },
    // ---------- MOVING AND TRAVEL ----------
    {
      id: "move-house", title: "Moving house", emoji: "📦",
      blurb: "Keep the routine, say goodbye, and set up their room first.",
      guidance: [
        "Tell them as soon as it's certain, in plain words: why, when, and what stays the same.",
        "SHOW THEM. Visit, or look at photos and maps. Find the park, the school and the pool.",
        "LITTLE ONES may think you'll leave them or their toys behind. Say, \"Your bed and Teddy are coming too\".",
        "TEENS often find it hardest, because friends matter most to them. Listen before you list the good points. Ask if they can finish the term.",
        "SAY GOODBYE to people and places. Take photos. Let them be sad.",
        "PACK THEIR THINGS LAST and unpack them first. Keep a bag with pyjamas, a favourite toy and snacks. Let them choose something for the new room.",
        "KEEP BEDTIMES AND MEALS THE SAME, even among boxes. Leave other big changes, like toilet training, for later.",
        "MAKE THE NEW HOME SAFE on day one: windows, stairs, pool gate, cleaning products, medicines, and blind cords. Check the smoke alarms, and fix heavy furniture to the wall.",
        "AFTER. Get out and meet people early. Help them keep in touch with two or three old friends.",
        "Expect some clinginess, bad sleep or going backwards for a few weeks."
      ],
      help_when: [
        "Sad, angry, not sleeping or not eating well for more than a few weeks. See a GP.",
        "Refusing school after the move. See School refusal.",
        "Update your address with your GP, the school, Medicare and the Immunisation Register, so you don't miss reminders."
      ],
      links: [
        { t: "Child and adolescent psychiatrists (AACAP): moving", url: "https://www.aacap.org/AACAP/Families_and_Youth/Facts_for_Families/FFF-Guide/Children-and-Family-Moves-014.aspx" }
      ],
      tip: "Make a small book of photos: our old house, our friends, our new street.",
      sources: ["American Academy of Child and Adolescent Psychiatry"]
    },
    {
      id: "travel-kids", title: "Travelling with children", emoji: "✈️",
      blurb: "Before you book, on the plane, and sleep away from home.",
      guidance: [
        "HEALTH. Going overseas? See a doctor or travel clinic at least 8 weeks before. Ask about vaccines, malaria, and what to do for diarrhoea.",
        "MEDICINES. Check each one is legal where you're going. Some countries restrict ADHD medicine. Carry it in the original packet with a doctor's letter, in your hand luggage.",
        "PAPERS. Each child needs a passport. If only one parent is travelling, carry a signed consent letter. Everyone with parental responsibility must agree to the trip. Get insurance that covers the children.",
        "FLYING WITH A BABY. American paediatricians say it's best to wait until 2 to 3 months, though it's generally safe from about a week. Airlines have their own rules. Ask your doctor first if your baby was premature or unwell.",
        "ON THE PLANE. In Australia, a child under 2 can sit on your lap with the extra belt the crew give you. Their own seat with an approved car seat is safer. Ask the airline first. Boosters can't be used.",
        "SORE EARS. Offer a feed, a drink or a dummy on the way up and down.",
        "LONG DRIVES. Stop at least every 2 hours. Never leave children in the car, even for a minute.",
        "ARRIVING. Check the pool, balcony, windows, cords and power points before anyone runs in. Take or ask for a safe cot. Babies sleep on their back in their own space, on holiday too.",
        "SLEEP. Keep the bedtime routine, and bring a familiar sheet or toy. For jet lag, get out in daylight and move meals to local time. It usually takes at least 2 to 3 days.",
        "FOOD AND WATER. If the tap water isn't safe, use sealed bottled water for drinking and teeth, and skip ice. For formula, ready-made is easiest. Bottled water isn't sterile and can be high in salt, so boil it first, and only use it if there's nothing better."
      ],
      help_when: [
        "Overseas emergency: call the local emergency number, then the Australian Consular Emergency Centre, +61 2 6261 3305.",
        "A fever during or after a trip to a country with malaria. It can be life-threatening. Go to emergency or see a doctor the same day, even if you took the tablets, and say where you've been.",
        "Any animal bite or scratch overseas, or from a bat anywhere, even a tiny one. It could be rabies or a virus like it, which is nearly always fatal once symptoms start. Wash it with soap and water for 15 minutes and go to hospital straight away, even if they're vaccinated.",
        "Bad diarrhoea, few wet nappies, or a drowsy child. Get medical help straight away.",
        "You're worried a child may be taken overseas without your agreement. Get legal advice urgently."
      ],
      links: [
        { t: "healthdirect: rabies", url: "https://www.healthdirect.gov.au/conditions/viral-infections/rabies" },
        { t: "healthdirect: malaria", url: "https://www.healthdirect.gov.au/conditions/parasite-and-fungal-infections/malaria" },
        { t: "NHS: making up baby formula", url: "https://www.nhs.uk/baby/breastfeeding-and-bottle-feeding/bottle-feeding/making-up-baby-formula/" },
        { t: "Smartraveller: travelling with children", url: "https://www.smartraveller.gov.au/planning-trip/advice-different-types-traveller/travelling-children" },
        { t: "CASA: children on planes", url: "https://www.casa.gov.au/operations-safety-and-travel/consumer-and-passenger-advice/onboard-passenger-safety-and-behaviour/travelling-children" },
        { t: "Department of Health: vaccines for travel", url: "https://www.health.gov.au/topics/immunisation/about-immunisation/immunisation-for-travel" },
        { t: "American Academy of Pediatrics: flying with a baby", url: AAP + "safety-prevention/on-the-go/Pages/Flying-with-Baby.aspx" },
        { t: "Raising Children: sleep when travelling", url: RC + "babies/sleep/settling-routines/sleep-travelling" }
      ],
      tip: "Give each child a small backpack they pack themselves: one toy, one book, one snack.",
      sources: ["NHS (UK)", "Smartraveller", "Civil Aviation Safety Authority", "American Academy of Pediatrics", "Raising Children Network", "Healthdirect"]
    },
    // ---------- GAPS FOUND IN PARENTS' QUESTIONS ----------
    {
      id: "toilet-poo", stage: "toddler", title: "Won't poo in the toilet", emoji: "💩",
      blurb: "Wees in the toilet, but asks for a nappy to poo. Small steps, no battles.",
      guidance: [
        "This is very common from about 2 to 4, and there's usually nothing wrong. Some children like what they know, or don't like the feeling of poo dropping away.",
        "CHECK FOR CONSTIPATION FIRST. If poos are hard, sore or not coming often, see your GP before you change anything. A child who has had a sore poo often holds on, which makes the next one worse.",
        "KEEP THE NAPPY FOR NOW. If you just take it away, many children hold on and get constipated.",
        "STEP 1. They can have a nappy when they ask, but it goes on in the bathroom, standing up, and they stay there to poo. Tip the poo into the toilet together, flush, and wash hands.",
        "STEP 2. Once that's easy, they sit on the potty or toilet with the nappy on. Go for a bit longer each time.",
        "STEP 3. Fade the nappy out. Leave it undone, cut a small hole and make it bigger over time, or lay it in the potty under them. Then swap it for a piece of toilet paper, then nothing.",
        "SIT COMFORTABLY. Feet flat on a stool, and a smaller seat on top so they don't feel they'll fall in.",
        "Praise or a sticker for sitting and trying, not only for a poo.",
        "Only move on when the last step feels easy. It can take weeks or months. Children who are autistic or find change hard may need smaller steps."
      ],
      ideas: [
        "Notice when they usually poo, and be near the bathroom with a book then.",
        "If the flush scares them, flush after they've left the room.",
        "Don't beg, bargain or get cross. Say \"your poo will come when it's ready\" and move on.",
        "Ask daycare or preschool to use the same steps and the same words."
      ],
      help_when: [
        "Hard or painful poos, blood on the paper, or poo leaking into undies. See your GP. Leaking is often constipation, not naughtiness.",
        "They're holding on for days, or have a sore tummy and aren't eating well. See your GP soon.",
        "A swollen tummy with vomiting, or bad tummy pain. Go to emergency.",
        "You've tried small steps for a couple of months, or they're about to start school. Ask your GP or child health nurse for help."
      ],
      related: ["toilet-training", "kids-tummy", "need-toilet"],
      links: [
        { t: "Bladder & Bowel UK: the child who will only poo in a nappy", url: "https://www.bbuk.org.uk/wp-content/uploads/2020/12/Understanding-Toilet-Refusal-The-Child-That-Will-Only-Poo-in-a-Nappy-1.pdf" },
        { t: "ERIC: children who will only poo in a nappy", url: "https://eric.org.uk/children-who-will-only-poo-in-a-nappy-and-other-toilet-avoiders/" }
      ],
      tip: "Today, just move where the nappy goes on: into the bathroom.",
      sources: ["Bladder & Bowel UK", "ERIC (UK children's bowel and bladder charity)"]
    },
    {
      id: "cot-to-bed", stage: "toddler", title: "Moving from cot to bed", emoji: "🛌",
      blurb: "When to move, what to do about climbing out, and making the room safe.",
      guidance: [
        "Most children move between 18 months and 3½ years. There's no rush. It's safer to wait until at least 2 if they're happy in the cot.",
        "CLIMBING OUT? Move them now, even if they're under 2. Falling over the side can hurt them badly.",
        "START LOW. A toddler bed, or a mattress on the floor with clear space around it, means a shorter fall.",
        "USING A FULL-SIZE BED? Leave no gap between the bed and the wall, or the mattress and the rail, where a child could get stuck. Children under 9 shouldn't sleep on a top bunk.",
        "NOW THE WHOLE ROOM IS THE COT. Fix drawers and shelves to the wall, lock windows, tie blind cords up high, and move medicines, batteries, coins and small things out of reach.",
        "Put a gate at the stairs, and move chairs or boxes they could climb on.",
        "Keep the bed clear of soft toys and clutter. No pillow until at least 2.",
        "NEW BABY COMING? Move them at least 6 to 8 weeks before the birth, or put the baby in a bassinet and wait a few months.",
        "KEEP THE REST THE SAME. Same spot in the room, same blanket, same bedtime routine.",
        "GETTING UP AGAIN? Walk them back, say goodnight, and leave. You may do it many times for the first few nights."
      ],
      ideas: [
        "Let them choose the sheets, and put a favourite book by the bed.",
        "Try it for naps first.",
        "A dim night light helps them see where they are."
      ],
      help_when: [
        "They fell from more than 1 metre, were knocked out, keep vomiting, or are very sleepy or hard to wake. Call 000. See Head knocks and concussion.",
        "Bedtime is wearing everyone out. Ask your child health nurse, or call Tresillian on 1300 272 736 or Karitane on 1300 227 464."
      ],
      related: ["safe-falls", "safe-home", "kids-head-injury", "sleep-camping-out"],
      links: [
        { t: "Pregnancy, Birth and Baby: moving from cot to bed", url: "https://www.pregnancybirthbaby.org.au/moving-from-cot-to-bed" },
        { t: "Red Nose: moving your child from a cot to a bed", url: "https://rednose.org.au/safe-sleep-and-safer-pregnancy/12-months-and-beyond/moving-your-child-from-a-cot-to-a-bed/" },
        { t: "Raising Children: cot to bed", url: RC + "toddlers/sleep/where-your-child-sleeps/cot-to-bed" }
      ],
      tip: "Get down at your child's height in their room and look for what they could pull, climb or swallow.",
      sources: ["Pregnancy, Birth and Baby", "Red Nose", "Raising Children Network"]
    },
    {
      id: "camping-walks", title: "Camping and bushwalks with kids", emoji: "⛺",
      blurb: "Sleeping safely in a tent, campfires, and walks they'll enjoy.",
      guidance: [
        "BEFORE YOU GO. Check the weather, park alerts and fire bans. Save the Emergency Plus app, which shows your location for a 000 call. Many campsites have no phone signal or drinking water.",
        "Tell someone at home where you're going and when you'll be back. They can call the police if you're not.",
        "NEVER COOK OR USE A FUEL HEATER IN A TENT, caravan or closed annexe. That means gas, wood and coals too, even with a flap open. The gas they give off has no smell and can kill.",
        "BABIES SLEEP THE SAME WAY AS AT HOME: on their back, face clear, in a portable cot with only the mattress it came with. No air beds, prams, hats or loose bedding. Keep air moving through the tent, and check often that they aren't too hot.",
        "PICK YOUR SPOT. Look up for dead or hanging branches. Stay out of dry creek beds, and set up away from the water if you can. Decide who is watching the children near water, every time.",
        "CAMPFIRES. Keep children well back. Put it out with water, not sand or dirt. Coals under sand can burn bare feet many hours later.",
        "WALKS. Pick an easy one and go at the pace of the slowest person. Take at least 2 litres of water each, more in heat, and snacks, layers, a hat and closed shoes.",
        "BITES. Long loose clothes and insect repellent help. Follow the age limits on the label. Check everyone for ticks afterwards.",
        "IF LOST. Teach them to stop, stay where they are, and make noise."
      ],
      ideas: [
        "Do a practice night in the backyard or lounge room.",
        "For a first trip, book one or two nights close to home, with toilets.",
        "Bring their bedtime book and usual sleep things. Babies still get no loose blankets. Pack more dry clothes than you think you need.",
        "Set up beds before dark. Give each child a job and a torch.",
        "On walks, turn back while they're still happy. Let them stop and look at things: the walk is the point, not the end.",
        "Plan for rain: cards, drawing things, and a tarp to sit under."
      ],
      help_when: [
        "A headache, dizziness, feeling sick or being very sleepy near a heater or stove: get everyone into fresh air and call 000.",
        "A child is missing: check water first, and call 000 straight away.",
        "Snake bite: keep them still, call 000 and use a pressure bandage. See Snakes, spiders, jellyfish and stings.",
        "A burn: cool running water for 20 minutes, then get medical help. See Burns and scalds."
      ],
      related: ["safe-water", "kids-bites-stings", "az-ticks", "kids-burns"],
      links: [
        { t: "NSW National Parks: camping safety", url: "https://www.nationalparks.nsw.gov.au/safety/camping-safety" },
        { t: "NSW National Parks: bushwalking safety", url: "https://www.nationalparks.nsw.gov.au/safety/bushwalking-safety" },
        { t: "Red Nose: safe sleep while camping", url: "https://rednose.org.au/safe-sleep-and-safer-pregnancy/12-months-and-beyond/safe-sleep-while-camping/" },
        { t: "Children's Health Queensland: campfire burns", url: "https://www.childrens.health.qld.gov.au/about-us/news/media-releases/families-urged-to-be-campfire-safe-this-easter-break" },
        { t: "Sydney Children's Hospitals Network: carbon monoxide poisoning", url: "https://www.schn.health.nsw.gov.au/factsheets/carbon-monoxide-poisoning" }
      ],
      tip: "Put the tent up at home once before you go, with the kids helping.",
      sources: ["NSW National Parks", "Red Nose", "Children's Health Queensland", "Sydney Children's Hospitals Network"]
    },
    {
      id: "family-games", title: "Board games and card games by age", emoji: "♟️",
      blurb: "What suits each age, and what to do when someone hates losing.",
      guidance: [
        "Simple board and card games give children practice at taking turns, following rules, planning and playing fair.",
        "Help them with the feelings of winning as well as losing. That's part of the game.",
        "UNDER 3S AT HOME? Keep dice, marbles and small pieces away from them. They're a choking risk. Check that battery compartments are screwed shut."
      ],
      ideas: [
        "AGES 3 TO 4. Picture matching, colour dice, stacking games and simple bingo. Five to ten minutes is plenty.",
        "AGES 5 TO 7. Snap, go fish, memory, dominoes, and snakes and ladders.",
        "AGES 8 TO 12. Draughts, chess, word games, crazy eights, and games where you plan ahead or bluff.",
        "TEENS. Quick party games, quizzes and longer strategy games. Let them choose, and teach you.",
        "SORE LOSER? Start with games where everyone plays as a team against the board. Keep rounds short so there's always another go.",
        "Say it before you start: \"Someone will lose. What can we do if it's us?\" Then show them how when you lose.",
        "MIXED AGES. Pair a little one with a grown-up, or give them an easier rule that everyone agrees to.",
        "Stop while it's still fun. Try before you buy: many libraries and toy libraries lend games."
      ],
      help_when: [
        "Losing leads to big meltdowns, hurting people or breaking things most times, well past the age their friends manage it. Talk to your GP or their teacher.",
        "A child swallowed a button battery or magnet. Don't wait for signs. Call 000 or go straight to emergency. See Poisons, button batteries and swallowed things."
      ],
      related: ["sharing", "frustration", "feel-games", "kids-poison-swallowed"],
      links: [
        { t: "KidsHealth: smart toys for every age", url: "https://kidshealth.org/en/parents/smart-toys.html" },
        { t: "American Academy of Pediatrics: the power of play", url: AAP + "family-life/power-of-play/Pages/the-power-of-play-how-fun-and-games-help-children-thrive.aspx" }
      ],
      tip: "Play one ten-minute game after dinner tonight, with phones away.",
      sources: ["KidsHealth (Nemours)", "American Academy of Pediatrics"]
    },
    {
      id: "private-tell", title: "What's private, and what to always tell", emoji: "🤫",
      blurb: "Family news, personal details, and never keeping a worry secret.",
      guidance: [
        "Children can learn that some things are private. They also need to know that nothing is too private to tell a safe adult if it hurts, scares or worries them.",
        "SURPRISES END. A birthday present is a surprise: it's quiet for a short time, then everyone knows and is happy.",
        "WORRYING SECRETS GET TOLD. If a secret makes them feel scared, sad or yucky, or someone says never to tell, they tell a safe adult. That's true even if it's someone they know and like.",
        "KNOW WHO TO TELL. Help them name about five safe adults, some outside your home. If one doesn't listen, tell the next.",
        "ONLINE, keep full name, address, phone number, school and passwords private. Photos in a school uniform give away the school."
      ],
      ideas: [
        "PRIVATE is not the same as SECRET. Private means \"we don't tell everyone\". It never means \"you can't tell anyone\".",
        "Private things might be how much money you have, someone's health, or a friend's news. Say which ones, because children can't guess.",
        "Give them a line to use: \"That's private. You can ask my mum or dad.\"",
        "If they blurt something out, stay light. Tell them later, on your own: \"That one's just for our family.\"",
        "Don't ask a child to hide things from their other parent. It puts them in the middle.",
        "If they often repeat adult talk, have those talks when they can't hear."
      ],
      help_when: [
        "Someone has asked your child to keep a secret that worries them. Stay calm, thank them for telling you, and see If a child tells you.",
        "Your child wants to talk to someone else: Kids Helpline, 1800 55 1800, any time, from age 5.",
        "Anyone is in danger now: call 000."
      ],
      related: ["protect-body-safety", "protect-if-told", "protect-online", "home-difficult-ex"],
      links: [
        { t: "National Office for Child Safety: talking with preschoolers", url: "https://www.childsafety.gov.au/having-conversations/having-conversations-children-and-young-people/preschool-age-children" },
        { t: "National Office for Child Safety: talking with primary school children", url: "https://www.childsafety.gov.au/having-conversations/having-conversations-children-and-young-people/primary-school-age-children" },
        { t: "Bravehearts: personal safety for children", url: "https://bravehearts.org.au/about-child-sexual-abuse/personal-safety-for-children-young-people/" }
      ],
      tip: "Ask at dinner: \"Who are five grown-ups you could tell if something worried you?\"",
      sources: ["National Office for Child Safety", "eSafety Commissioner", "Bravehearts"]
    }
  ];
  C.situations.push(...cards.map(c => ({ stage: "kids", kind: "guide", checked: "Dec 2026", ...c })));

  C.help.lines.push(
    { name: "Thriving Kids", num: "1800 882 436", note: "Free advice from child and family health nurses about the development of children aged 8 and under. 7 days, 7am–midnight (Sydney time)." },
    { name: "QLife", num: "1800 184 527", note: "LGBTIQ+ people and their families. 3pm–9pm every day." }
  );
})();
