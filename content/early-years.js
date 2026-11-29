// Content for pregnancy to age 3. Loaded after situations.js and added to the same list.
// Two kinds of card:
//  - kind "guide": health & safety guidance. Fields: guidance[], partner[] (optional), help_when[], links[{t,url}], checked.
//    Guides state official guidance plainly and are not turned into quizzes.
//  - normal cards (no kind): same shape as the 3-12 cards (say/avoid/steps/why/tip/scenarios).
// Every card has a `stage`. Research and full source list: sources/Conception to 3 - Research Findings.md
(function () {
  const C = window.CONTENT;
  C.ageRange = "pregnancy–12";
  C.stages = [
    { id: "trying", title: "Trying for a baby", emoji: "🌱", ages: "Before pregnancy", intro: "Getting healthy first, how long it takes, when to get help, and looking after each other." },
    { id: "expecting", title: "Expecting", emoji: "🤰", ages: "Pregnancy", intro: "From finding out through to the birth, for both partners. Cards are in timeline order." },
    { id: "newborn", title: "Newborn", emoji: "👶", ages: "0–3 months", intro: "Survival mode. Safe sleep, crying, feeding and looking after each other." },
    { id: "baby", title: "Baby", emoji: "🧸", ages: "3–12 months", intro: "Talking, sleep changes, starting solids and separation." },
    { id: "toddler", title: "Toddler", emoji: "🚼", ages: "1–3 years", intro: "Big feelings, limits, milestones and toilet training." },
    { id: "kids", title: "Kids", emoji: "🧒", ages: "3–12 years", intro: "Everyday situations and how to handle them." }
  ];
  C.help = {
    intro: "If you or your partner are struggling, you're not failing, and help works. About 1 in 5 mums and 1 in 10 dads have anxiety or depression in pregnancy or the first year.",
    lines: [
      { name: "Emergency", num: "000", note: "If anyone is in immediate danger." },
      { name: "Lifeline", num: "13 11 14", note: "24/7 crisis support." },
      { name: "PANDA National Helpline", num: "1300 726 306", note: "Perinatal anxiety and depression, for mums, dads and partners. 7 days. Not a crisis line." },
      { name: "Pregnancy, Birth and Baby", num: "1800 882 436", note: "Maternal and child health nurses, 7am–midnight AET, pregnancy to age 5." },
      { name: "healthdirect", num: "1800 022 222", note: "24/7 nurse advice for any health worry." }
    ],
    crying: [
      "Check the basics: hungry, nappy, too hot or cold, unwell (fever or not feeding: call your GP or healthdirect).",
      "If you feel you're losing it, put the baby down on their back in a safe cot and walk out of the room.",
      "Breathe, have a glass of water, call someone. It's okay to let them cry for a few minutes while you calm down.",
      "Never shake a baby. Shaking for even a few seconds can cause brain damage or death.",
      "Go back when you're calmer. Crying peaks around 6–8 weeks and usually eases by 3–5 months."
    ],
    pregnancy: [
      "Bleeding, severe pain, fluid leaking, a bad headache or blurred vision, or a fall or blow to the tummy: call your midwife or hospital birth suite straight away.",
      "Baby moving less, differently or not at all: go to hospital the same day. Don't wait until tomorrow.",
      "Heavy bleeding, collapse, a seizure or trouble breathing: call 000.",
      "Not sure? Call your midwife, Pregnancy, Birth and Baby (1800 882 436) or healthdirect (1800 022 222). See the Warning signs in pregnancy card for the full list."
    ],
    checked: "Nov 2026",
    links: [
      { t: "PANDA", url: "https://www.panda.org.au/" },
      { t: "Pregnancy, Birth and Baby helplines", url: "https://www.pregnancybirthbaby.org.au/pregnancy-helpline-numbers" },
      { t: "SMS4dads: free text messages for new and expecting dads", url: "https://www.sms4dads.com/" },
      { t: "healthdirect: need help now", url: "https://about.healthdirect.gov.au/need-help-now" }
    ]
  };

  const cards = [
    // ---------- TRYING FOR A BABY ----------
    {
      id: "trying-health", stage: "trying", kind: "guide", title: "Getting healthy before you try", emoji: "🥗",
      blurb: "The pre-pregnancy check, supplements, vaccines and habits, for both of you.",
      guidance: [
        "See your GP about 3–6 months before you start trying. Both partners can go. The check covers your medical and family history, medicines, vaccines, mental health, weight, a cervical screening test if due, and STI checks.",
        "Folic acid: 400 micrograms a day, ideally from 12 weeks (at least 1 month) before you start trying, until 12 weeks into the pregnancy. Some people need a higher dose; ask your GP.",
        "Iodine: 150 micrograms a day while trying, pregnant and breastfeeding. Check with your doctor first if you have a thyroid condition.",
        "Vaccines: ask for a blood test to check you're immune to rubella and chickenpox. Wait at least 28 days after an MMR vaccine before getting pregnant. Chickenpox vaccine is 2 doses, 4 weeks apart, finished at least a month before stopping contraception.",
        "Genetic carrier screening (cystic fibrosis, SMA, fragile X) is recommended for anyone planning a pregnancy, and is best done before you conceive. Medicare covers the 3-condition test.",
        "Stop smoking, vaping, alcohol and recreational drugs, both of you. Sperm take about 3 months to develop, so changes made now affect the sperm that make the baby.",
        "Men: anabolic steroids and testosterone therapy can stop sperm production. Heat (saunas, hot work environments), heavy drinking and being very overweight also lower sperm quality.",
        "Book a dental check, and check your private health cover: most policies have a 12-month waiting period for pregnancy and birth."
      ],
      partner: ["Make the habit changes together. Giving up alcohol is easier as a team.", "Book your own GP check. Male fertility matters just as much.", "Take on the planning: appointments, health cover, the shopping list."],
      help_when: ["You have a long-term condition (such as diabetes, epilepsy, a thyroid condition or a mental health condition) or take regular medicines: see your GP before you stop contraception. Don't stop medicines on your own.", "There's a family history of a genetic condition: ask about genetic counselling."],
      links: [
        { t: "Pregnancy, Birth and Baby: planning for your pregnancy", url: "https://www.pregnancybirthbaby.org.au/fertility-and-conception/pregnancy-planning/planning-for-your-pregnancy" },
        { t: "Healthy Male: preconception checklist for men", url: "https://healthymale.org.au/health-article/preconception-health-checklist-men/" },
        { t: "Pregnancy, Birth and Baby: genetic carrier screening", url: "https://www.pregnancybirthbaby.org.au/fertility-and-conception/pregnancy-planning/genetic-carrier-screening" },
        { t: "Your Fertility: smoking and fertility", url: "https://www.yourfertility.org.au/everyone/drugs-chemicals/smoking" }
      ],
      checked: "Nov 2026",
      tip: "Book a GP check for each of you, and start the folic acid and iodine now.",
      sources: ["Pregnancy, Birth and Baby", "Healthy Male", "Your Fertility"]
    },
    {
      id: "trying-timing", stage: "trying", kind: "guide", title: "How long it takes, and when to get help", emoji: "⏳",
      blurb: "The fertile window, what's normal, and when to see a GP.",
      guidance: [
        "The fertile window is the day you ovulate and the 5 days before it. The 3 days up to and including ovulation are the most fertile. Sperm can live for about 5 days; the egg lasts about a day.",
        "Having sex every 2–3 days covers the fertile window, even if your cycle is irregular. Ovulation kits and apps can help, but you don't need them.",
        "Most healthy couples get pregnant within 12 months, many within 6. Each month, a woman under 30 has about a 20% chance; by 40 it's about 5%.",
        "Both ages matter. Women's fertility falls from the early 30s and faster after 35. Men's fertility also falls with age, especially over 40.",
        "After the pill, there's no need to wait. After an IUD or implant is removed, fertility usually returns straight away.",
        "Fertility problems are as likely to involve the man as the woman, so both partners get tested. For men it starts with a semen test and blood tests."
      ],
      partner: ["Go to the GP together. Testing is for both of you.", "Keep sex about connection, not just the calendar. Pressure can make it harder for both of you."],
      help_when: [
        "See your GP if you haven't got pregnant after 12 months of trying and you're under 35, or after 6 months if you're 35 or older.",
        "See your GP sooner if periods are irregular or absent, if you have endometriosis or PCOS, have had cancer treatment or pelvic infections, or if either partner knows of a fertility problem."
      ],
      links: [
        { t: "Your Fertility: timing", url: "https://www.yourfertility.org.au/everyone/timing" },
        { t: "Your Fertility: age and fertility", url: "https://www.yourfertility.org.au/everyone/age" },
        { t: "Your Fertility: I've been trying for a while", url: "https://www.yourfertility.org.au/ive-been-trying-have-baby-while" },
        { t: "Healthy Male: male infertility", url: "https://www.healthymale.org.au/mens-health/infertility" }
      ],
      checked: "Nov 2026",
      tip: "Note down the date you started trying, so you'll know when it's time to see the GP.",
      sources: ["Your Fertility", "Pregnancy, Birth and Baby", "Healthy Male"]
    },
    {
      id: "fertility-treatment", stage: "trying", kind: "guide", title: "Fertility treatment: the basics", emoji: "🧪",
      blurb: "Tests, the treatment options, what IVF involves, and costs.",
      guidance: [
        "It starts with your GP: tests for both partners (a semen test, hormone blood tests, an ultrasound, an STI check), then a referral to a fertility specialist if needed.",
        "Treatment options include medicines to bring on ovulation, IUI (sperm placed in the uterus around ovulation, simpler and cheaper), surgery for problems like blocked tubes or endometriosis, IVF, and ICSI (one sperm injected into each egg, often used when sperm is the issue). Donor sperm, eggs or embryos are also options.",
        "An IVF cycle takes about 6–8 weeks: hormone injections to grow eggs, egg collection under anaesthetic, fertilisation in the lab, then usually one embryo transferred 3–5 days later and a pregnancy test about 2 weeks after that.",
        "Success depends most on the age of the person whose eggs are used. Many couples don't succeed on the first cycle. The government's YourIVFSuccess website shows clinics' results.",
        "Costs: each IVF cycle can cost several thousand dollars out of pocket. Medicare covers part of it, and the Medicare Safety Net can help once you've spent a certain amount in a year. Ask clinics for a full written quote.",
        "Clinics offer counselling, and it's worth using: treatment is physically and emotionally demanding, and the hormones can affect mood."
      ],
      partner: ["Go to the appointments, and learn the injection schedule. Offer to give the injections if she wants.", "Use the counselling together, not just when things go wrong."],
      help_when: ["Severe tummy pain, bloating or shortness of breath during treatment: call your clinic straight away.", "You're struggling with low mood or the relationship is under strain: ask your clinic's counsellor, or call PANDA (1300 726 306) or Lifeline (13 11 14)."],
      links: [
        { t: "Pregnancy, Birth and Baby: IVF", url: "https://www.pregnancybirthbaby.org.au/ivf" },
        { t: "Pregnancy, Birth and Baby: fertility tests and treatments", url: "https://www.pregnancybirthbaby.org.au/fertility-and-conception/fertility/fertility-tests-and-treatments" },
        { t: "YourIVFSuccess (Australian Government)", url: "https://www.yourivfsuccess.com.au/" }
      ],
      checked: "Nov 2026",
      tip: "Before choosing a clinic, write down your questions on costs, success rates for your age, and counselling.",
      sources: ["Pregnancy, Birth and Baby", "VARTA", "Your Fertility"]
    },
    {
      id: "trying-stress", stage: "trying", title: "When it's taking a while", emoji: "🫶",
      blurb: "Looking after each other when trying for a baby gets hard.",
      going_on: "Month after month of hoping and then a period can wear you both down. The person whose body it is often carries more of it, while the partner can feel helpless or shut out. Each of you may cope differently: one wants to talk, the other goes quiet. That isn't a sign you're not in it together.",
      say: ["\"This month was hard. How are you going?\"", "\"I'm in this with you, whatever the tests show.\"", "\"Can we have a night off from talking about it?\""],
      avoid: ["Blaming either body or either person", "\"Just relax and it'll happen\"", "Letting the calendar take over your whole relationship", "Keeping your own sadness to yourself so you look strong"],
      steps: ["Agree how much you'll talk about it, and when. Some couples set a time and keep the rest of the week for other things.", "Plan something to look forward to around the time a period is due.", "Get tested together, early. Fertility problems are as likely to involve the man as the woman.", "Decide together what you'll tell family and friends, and how to answer \"so when are you two having kids?\"", "Keep intimacy that isn't about conceiving.", "Use the support available: your GP, the counsellor at a fertility clinic, or PANDA if low mood lasts more than 2 weeks."],
      why: "Treating it as a problem you share, not one person's problem, helps couples stay close and get help sooner. Stress doesn't cause infertility, but it takes a toll on you both, so looking after each other matters.",
      tip: "Plan one thing this month that has nothing to do with trying.",
      sources: ["Pregnancy, Birth and Baby (IVF)", "Your Fertility", "VARTA", "COPE"],
      scenarios: [
        { q: "Her period has arrived again after 8 months of trying. She's crying in the bathroom.",
          options: [
            { t: "\"It'll happen. Next month's our month.\"", why: "Well meant, but it skips over how she feels right now." },
            { t: "Sit with her. \"I'm gutted too. I'm here.\" Then ask what she needs tonight.", why: "Sharing the disappointment tells her she isn't on her own, and asking lets her lead." },
            { t: "Give her some space and make dinner.", why: "Kind, but she may read it as you not caring. Check in first." }
          ], best: 1 },
        { q: "At a family barbecue, an aunt asks loudly, \"So when are you two giving us a grandbaby?\"",
          options: [
            { t: "Tell her you've been trying for a year and it's not working.", why: "That's private, and your partner may not want it shared. Agree together beforehand." },
            { t: "Smile and use the line you agreed together: \"When it happens, you'll be the first to know.\" Then change the subject.", why: "A pre-agreed answer protects you both and keeps the decision about sharing in your hands." },
            { t: "Snap at her that it's none of her business.", why: "Understandable, but it creates drama and more questions." }
          ], best: 1 },
        { q: "You've been trying for 13 months. You're both under 35. Your partner suggests seeing the GP, but you'd rather give it a few more months.",
          options: [
            { t: "Say it'll happen on its own, and she's overthinking it.", why: "After 12 months the advice is to get checked, and male factors are just as likely." },
            { t: "Book GP appointments for both of you, and get your semen test done.", why: "Testing early is what's recommended, and taking your share of it shows you're a team." },
            { t: "Agree she should go and get checked.", why: "Testing is for both partners. Fertility problems are as likely to involve the man as the woman." }
          ], best: 1 }
      ]
    },

    // ---------- EXPECTING ----------
    {
      id: "just-found-out", stage: "expecting", kind: "guide", title: "Just found out: first steps", emoji: "📅",
      blurb: "Seeing the GP, choosing your care, private health and telling people.",
      guidance: [
        "Book your first pregnancy appointment before 10 weeks, ideally at 6–8 weeks. Start with your GP, who can refer you, or go straight to a midwife service.",
        "The first visit usually includes blood tests (blood group, iron, rubella and infection checks), blood pressure, weight, a urine test, and questions about how you're feeling.",
        "Choose your model of care. Main options: public hospital care (free with Medicare), shared care (your GP or a midwife plus the hospital), midwifery group practice (the same midwife throughout, publicly funded), or a private obstetrician. There are also private midwives, birth centres and home birth.",
        "Birth centres and midwifery group practices fill up fast, so ask about them early if you want one.",
        "Private health: most policies have a 12-month waiting period for pregnancy and birth, and it has to be finished before you're admitted. Check your cover now. Medicare doesn't cover private accommodation, gap fees or the NIPT blood test.",
        "Telling people: there's no right week. It's your choice. Work: there's no legal deadline, but you need to give at least 10 weeks' notice before parental leave, and you're protected from discrimination."
      ],
      partner: ["Go to the first appointment if you can. It's where the plan starts.", "Do the homework on care options and your health cover together.", "Agree together who to tell, and when."],
      help_when: ["You have bleeding, severe pain or severe vomiting at any point: see the Warning signs in pregnancy card and call straight away.", "You have a health condition or take regular medicines: see your GP early, before the first booking-in visit."],
      links: [
        { t: "Pregnancy, Birth and Baby: your first antenatal visit", url: "https://www.pregnancybirthbaby.org.au/pregnancy/antenatal-care-and-tests/your-first-antenatal-visit" },
        { t: "Pregnancy, Birth and Baby: maternity models of care", url: "https://www.pregnancybirthbaby.org.au/healthcare-and-services/healthcare-professionals-and-services/maternity-models-of-care" },
        { t: "Pregnancy, Birth and Baby: private health insurance and pregnancy", url: "https://www.pregnancybirthbaby.org.au/healthcare-and-services/medicare-insurance-and-digital-services/private-health-insurance-and-pregnancy" },
        { t: "Pregnancy, Birth and Baby: when to tell people", url: "https://www.pregnancybirthbaby.org.au/pregnancy/nutrition-and-lifestyle/when-to-tell-people-you-are-pregnant" }
      ],
      checked: "Nov 2026",
      tip: "Book the GP appointment this week, and look up what your hospital offers.",
      sources: ["Pregnancy, Birth and Baby"]
    },
    {
      id: "pregnancy-health", stage: "expecting", kind: "guide", title: "Health basics in pregnancy", emoji: "🍎",
      blurb: "Supplements, alcohol, smoking, food safety and caffeine.",
      guidance: [
        "Folic acid: 0.5 mg a day (a 400 mcg supplement is also fine) from at least 1 month before conception through the first 3 months. Your doctor may advise 5 mg in some situations.",
        "Iodine: a 150 mcg supplement daily when planning, pregnant or breastfeeding. Avoid kelp supplements.",
        "Alcohol: there is no known safe amount in pregnancy. Not drinking is safest when breastfeeding too.",
        "Smoking and second-hand smoke raise the risk of sudden infant death, before and after birth. This applies to partners too.",
        "Food safety: avoid deli meats, pâté, raw or smoked seafood, raw sushi, and soft cheeses unless cooked to 75°C. Limit high-mercury fish (shark, swordfish, marlin).",
        "Caffeine: under 200 mg a day (roughly one coffee)."
      ],
      partner: ["Go alcohol- and smoke-free together; it's easier as a team.", "Take on the cooking and shopping that keep these rules easy."],
      help_when: ["You have diabetes, take epilepsy medicine or have a family history of neural tube defects: ask about a higher folic acid dose.", "You're finding it hard to stop drinking or smoking: talk to your GP or midwife; there's no judgment."],
      links: [
        { t: "Pregnancy, Birth and Baby: vitamins", url: "https://www.pregnancybirthbaby.org.au/pregnancy/nutrition-and-lifestyle/vitamins-and-supplements-during-pregnancy" },
        { t: "Pregnancy, Birth and Baby: foods to avoid", url: "https://www.pregnancybirthbaby.org.au/foods-to-avoid-when-pregnant" },
        { t: "NHMRC: iodine", url: "https://www.nhmrc.gov.au/about-us/publications/iodine-supplementation-pregnant-and-breastfeeding-women" }
      ],
      checked: "Nov 2026",
      tip: "Put folic acid and iodine on the shopping list this week.",
      sources: ["Pregnancy, Birth and Baby", "NHMRC", "NHS", "ACOG"]
    },
    {
      id: "pregnancy-warning-signs", stage: "expecting", kind: "guide", title: "Warning signs in pregnancy", emoji: "🚩",
      blurb: "When to call your midwife or hospital straight away.",
      guidance: [
        "Most pregnancy niggles are normal. These signs aren't. If you're unsure, call: midwives would much rather hear from you.",
        "Any time: vaginal bleeding, severe tummy pain, severe nausea or vomiting, clear fluid leaking from the vagina, fever or chills, short of breath or a racing heart, pain or swelling in one leg, or any blow to the tummy (a fall or a car accident).",
        "Before 20 weeks: severe low tummy pain or cramping, or pain in the tip of the shoulder (especially with bleeding), or dizziness or fainting.",
        "After 20 weeks: changes to your vision (flashing lights or blurring), sudden swelling of the face, hands or feet, a headache that doesn't go away with simple pain relief, pain under the ribs, or intense itching, especially of the hands and feet.",
        "Baby moving less, differently, or not at all: go to hospital the same day. Don't wait until tomorrow.",
        "See your doctor or midwife soon (not an emergency) for unusual discharge, stinging when you wee, or low mood or anxiety lasting more than 2 weeks."
      ],
      partner: ["Save the hospital's or midwife's number in both your phones.", "If she's unsure whether to call, make the call with her. Never talk her out of it.", "Be the driver: know the way to the hospital from the start of the pregnancy."],
      help_when: ["Call your midwife, doctor or hospital birth suite straight away for any of the signs above.", "Call 000 for heavy bleeding, collapse, a seizure, or trouble breathing.", "Not sure? Call Pregnancy, Birth and Baby (1800 882 436) or healthdirect (1800 022 222)."],
      links: [
        { t: "Pregnancy, Birth and Baby: warning signs during pregnancy", url: "https://www.pregnancybirthbaby.org.au/pregnancy/health-conditions-and-complications/warning-signs-during-pregnancy" },
        { t: "Pregnancy, Birth and Baby: baby movements", url: "https://www.pregnancybirthbaby.org.au/pregnancy/health-conditions-and-complications/baby-movements-during-pregnancy" }
      ],
      checked: "Nov 2026",
      tip: "Put the birth suite number in both phones today, under a name you'll find fast.",
      sources: ["Pregnancy, Birth and Baby"]
    },
    {
      id: "appointments-tests", stage: "expecting", kind: "guide", title: "Appointments, scans and tests", emoji: "🩺",
      blurb: "What happens when, which tests are optional, and which ones to go to together.",
      guidance: [
        "Expect about 10 visits for a first baby and fewer for later ones, with more if needed. All screening tests are optional; you can ask what each one is for before you decide.",
        "8–14 weeks: dating scan, to confirm how far along you are.",
        "From 10 weeks: NIPT, a blood test that screens for chromosome conditions. It costs about $450–800 and isn't covered by Medicare. Combined first trimester screening (a blood test at 9–13 weeks plus a scan at 11–13 weeks) is the Medicare-covered alternative. A high-risk result on either needs a diagnostic test (CVS or amniocentesis) to confirm.",
        "Genetic carrier screening (for example cystic fibrosis, SMA and fragile X) is best done before or early in pregnancy. Medicare has covered the 3-condition test since November 2023.",
        "Around 18–20 weeks: morphology scan, which checks the baby's growth and body. Medicare covers it, though there may be a gap fee.",
        "24–28 weeks: glucose test for gestational diabetes (earlier if you're at higher risk). Iron levels are checked again around now.",
        "28 and 34 weeks: anti-D injections, only if the mother's blood group is Rh negative.",
        "35–37 weeks: group B strep swab. If it's positive, you'll be offered antibiotics during labour."
      ],
      partner: ["Go to the dating scan, the morphology scan, and any appointment where results or decisions are discussed.", "Talk through what you'd want to know from screening before the tests, not after.", "Keep a shared calendar of appointments."],
      help_when: ["You're given a high-risk screening result: ask for genetic counselling, and take time to decide on next steps.", "You can't afford a test you want: ask your midwife or GP about Medicare-covered options."],
      links: [
        { t: "Pregnancy, Birth and Baby: routine antenatal tests", url: "https://www.pregnancybirthbaby.org.au/pregnancy/antenatal-care-and-tests/routine-antenatal-tests" },
        { t: "Pregnancy, Birth and Baby: NIPT", url: "https://www.pregnancybirthbaby.org.au/pregnancy/antenatal-care-and-tests/non-invasive-prenatal-testing-nipt" },
        { t: "Pregnancy, Birth and Baby: morphology scan", url: "https://www.pregnancybirthbaby.org.au/pregnancy/antenatal-care-and-tests/morphology-scan" },
        { t: "Pregnancy, Birth and Baby: genetic carrier screening", url: "https://www.pregnancybirthbaby.org.au/fertility-and-conception/pregnancy-planning/genetic-carrier-screening" }
      ],
      checked: "Nov 2026",
      tip: "Put the next scan in both your calendars now, and book the time off work.",
      sources: ["Pregnancy, Birth and Baby"]
    },
    {
      id: "becoming-a-team", stage: "expecting", title: "Becoming a team", emoji: "🤝",
      blurb: "The partner's role in pregnancy, and starting as equals.",
      going_on: "Pregnancy can leave the non-pregnant partner feeling like a spectator. But the habits you build now (showing up, sharing the load, talking honestly) are the ones you'll rely on when the baby arrives.",
      say: ["\"What would help you most this week?\"", "\"I'm coming to the appointment.\"", "\"I'm excited, and I'm a bit scared too.\""],
      avoid: ["Treating it as 'her pregnancy'", "Waiting to be asked to help", "Bottling up your own worries"],
      steps: ["Go to appointments and antenatal classes together. The more you know, the better you can support.", "Take on more of the home load so your partner can rest.", "Talk about what each of you hopes for, and fears, about becoming parents.", "Plan practicalities together: route to hospital, car seat, safe sleep space, who helps in the first weeks.", "Know what each trimester tends to bring. First (to about 12 weeks): nausea and exhaustion, so take over cooking and chores. Second (13–26 weeks): often more energy and the first movements, so go to the scans and feel the kicks. Third (27 weeks on): back pain, swelling and poor sleep, so take over errands and protect her rest."],
      why: "Partners who are involved early feel more confident and connected, and couples who share the load cope better after birth.",
      tip: "Book in to the next antenatal appointment or class together.",
      sources: ["Raising Children Network", "Pregnancy, Birth and Baby (partners)", "NHS", "Podcast: Maggie Dent", "Downey, So You're Going to Be a Dad"],
      scenarios: [
        { q: "Your pregnant partner says she's exhausted and the house is a mess. You've had a big week at work too.",
          options: [
            { t: "\"I'm tired too, we'll sort it on the weekend.\"", why: "Understandable, but it misses what she's telling you she needs." },
            { t: "\"You've been carrying a lot. What would help most right now? I'll take dinner and the dishes tonight.\"", why: "Notices her need and takes concrete action. That's the team habit you want." },
            { t: "Quietly clean up without saying anything.", why: "Helpful, but talking about it builds the shared understanding you'll need later." }
          ], best: 1 },
        { q: "The 20-week scan clashes with an important meeting at work.",
          options: [
            { t: "Skip the scan. She'll show you the pictures.", why: "Understandable, but these appointments are where you get to know the baby and what's happening." },
            { t: "Ask to move the meeting or join it late, and go to the scan.", why: "Most meetings can move; this can't. Showing up now sets the pattern for later." },
            { t: "Go to the scan but take the meeting on your phone in the waiting room.", why: "You're there in body only. Better to sort work out beforehand." }
          ], best: 1 }
      ]
    },
    {
      id: "pregnancy-vaccines", stage: "expecting", kind: "guide", title: "Vaccines in pregnancy", emoji: "💉",
      blurb: "Whooping cough, flu and RSV: when to have them, and for the people around the baby.",
      guidance: [
        "Whooping cough: one dose between 20 and 32 weeks, in every pregnancy. It passes protection to the baby before they're old enough for their own vaccines. Free under the National Immunisation Program.",
        "Flu: at any stage of pregnancy, and it's safe while breastfeeding. Free.",
        "RSV: one dose from 28 weeks, ideally before 36 weeks, to protect the baby in their first months. Free under the national RSV program since February 2025. If it isn't given, or is given less than 2 weeks before the birth, the baby can have an RSV immunisation instead.",
        "COVID-19: if you've never been vaccinated, you can have it at any stage. If you have, you don't need a booster in pregnancy.",
        "Live vaccines (such as MMR and chickenpox) aren't given during pregnancy.",
        "People around the baby: anyone who'll spend time with the baby before 6 months and hasn't had a whooping cough vaccine in the last 10 years should have one at least 2 weeks before meeting the baby. See the Grandparent health and safety card."
      ],
      partner: ["Get your own whooping cough and flu vaccines at least 2 weeks before the baby arrives.", "Pass the message on to grandparents and regular carers early, so they have time."],
      help_when: ["You're not sure which vaccines you've had, or you have a medical condition: ask your GP, midwife or pharmacist.", "Partners and family: ask your GP or pharmacist whether the vaccine is free for you. It varies, and there may be a fee to give it."],
      links: [
        { t: "Pregnancy, Birth and Baby: vaccinations and pregnancy", url: "https://www.pregnancybirthbaby.org.au/pregnancy/antenatal-care-and-tests/vaccinations-and-pregnancy" },
        { t: "Pregnancy, Birth and Baby: whooping cough and pregnancy", url: "https://www.pregnancybirthbaby.org.au/pregnancy/health-conditions-and-complications/whooping-cough-and-pregnancy" },
        { t: "NCIRS: RSV frequently asked questions", url: "https://ncirs.org.au/ncirs-fact-sheets-faqs-and-other-resources/respiratory-syncytial-virus-rsv-frequently-asked" }
      ],
      checked: "Nov 2026",
      tip: "Ask about whooping cough and flu vaccines at your next appointment, and text the grandparents about theirs.",
      sources: ["Pregnancy, Birth and Baby", "NCIRS"]
    },
    {
      id: "movements-side-sleep", stage: "expecting", kind: "guide", title: "Baby's movements and sleeping on your side", emoji: "🌙",
      blurb: "The Safer Baby steps: know your baby's movements, and sleep on your side from 28 weeks.",
      guidance: [
        "Most people first feel the baby move somewhere between 16 and 24 weeks, often earlier in a second pregnancy.",
        "There's no set number of kicks, and counting kicks is no longer recommended. Get to know your baby's own pattern. Babies have active and quiet times.",
        "If movements slow down, change or stop, contact your midwife or hospital the same day. Don't wait until tomorrow, and don't try to get the baby moving first.",
        "Don't use a home doppler or phone app to check on the baby. They can give false reassurance.",
        "From 28 weeks, go to sleep on your side, at night and for naps. Either side is fine. If you wake up on your back, just roll over.",
        "Growth: from about 24 weeks your midwife or doctor should measure the bump at each visit. Talk with them about the timing of birth if you have any risk factors.",
        "Not smoking, and staying away from smoke, is one of the most important things you can do for the baby."
      ],
      partner: ["Ask her each day how the baby's moving. It keeps you both tuned in.", "If movements change, drive her in. Don't talk her out of it.", "Help her get comfortable on her side with pillows."],
      help_when: ["Baby's movements have slowed down, changed or stopped: call your midwife or hospital straight away, any time of day or night.", "You've already been checked once and it happens again: call again. Every time counts."],
      links: [
        { t: "Safer Baby: your baby's movements matter", url: "https://www.saferbaby.org.au/preventative-steps/your-babys-movements-matter/" },
        { t: "Safer Baby: sleep on your side", url: "https://www.saferbaby.org.au/preventative-steps/sleep-on-your-side/" },
        { t: "Pregnancy, Birth and Baby: baby movements", url: "https://www.pregnancybirthbaby.org.au/pregnancy/health-conditions-and-complications/baby-movements-during-pregnancy" }
      ],
      checked: "Nov 2026",
      tip: "Each evening, take a moment together to notice the baby's movements.",
      sources: ["Safer Baby Bundle (Stillbirth CRE)", "Pregnancy, Birth and Baby"]
    },
    {
      id: "birth-ready", stage: "expecting", kind: "guide", title: "Getting ready for the birth", emoji: "🏥",
      blurb: "The birth partner's job, car seat and the safe sleep space.",
      guidance: [
        "Birth partner: your main job is continuous support and encouragement: drinks, snacks, massage, help changing positions, and staying calm.",
        "Know the birth plan, but expect it to change. Ask staff for time to discuss unplanned procedures unless it's an emergency.",
        "Advocate when your partner can't: speak to staff on her behalf about what she wants.",
        "Car seat: by law, babies ride rear-facing until at least 6 months. Best practice is rear-facing for as long as they fit the seat. Have it fitted before the birth.",
        "Have a safe sleep space ready: a cot (or bassinet) with a firm flat mattress, nothing else in it, in your room."
      ],
      partner: ["Learn the route to the hospital and how long it takes.", "Practise breathing and relaxation together beforehand.", "Look after yourself during labour too: eat, drink, take short breaks."],
      help_when: ["You're anxious about the birth: tell your midwife; many hospitals offer extra support or tours."],
      links: [
        { t: "Raising Children: birth support", url: "https://raisingchildren.net.au/pregnancy/dads-guide-to-pregnancy/late-pregnancy/men-birth-support" },
        { t: "NHS: tips for birth partners", url: "https://www.nhs.uk/best-start-in-life/pregnancy/preparing-for-labour-and-birth/tips-for-your-birthing-partner-or-partners/" },
        { t: "NSW: child car seats", url: "https://www.nsw.gov.au/driving-boating-and-transport/roads-safety-and-rules/safe-driving/child-seats" }
      ],
      checked: "Nov 2026",
      tip: "Get the car seat fitted at least a month before the due date.",
      sources: ["Raising Children Network", "Pregnancy, Birth and Baby", "NHS", "Kidsafe"]
    },
    {
      id: "labour-stages", stage: "expecting", kind: "guide", title: "Labour: the stages and when to go in", emoji: "⏱️",
      blurb: "Early labour at home, timing contractions, and the warning signs.",
      guidance: [
        "Labour usually starts between 37 and 42 weeks. Early signs: period-like cramps, low backache, a 'show' (pink or bloodstained mucus), or the waters breaking.",
        "First stage, early (latent) phase: contractions start mild and irregular. It can last many hours or even days, especially for a first baby. Usually best spent at home: moving, resting, warm showers.",
        "Time contractions from the start of one to the start of the next.",
        "Call your birth suite when contractions are strong and regular (around every 3–4 minutes), when she can't manage at home any more, or any time you're unsure. Follow what your hospital or midwife told you; it can differ. Home births: call your midwife once contractions start.",
        "Active phase and transition: contractions every few minutes, lasting about a minute. Transition is often the hardest part; she may shake or say she can't do it. Stay close and calm.",
        "Second stage (pushing) can last up to about 3 hours, often shorter if she's given birth before. Third stage is the placenta, usually within 30–60 minutes."
      ],
      partner: ["In early labour: time the contractions, keep the lights low, offer water and snacks, and help her rest.", "In active labour: help with positions, breathing and massage, and stay calm. Your calm is catching.", "Have the hospital's phone number saved and the bags in the car well before the due date."],
      help_when: [
        "Call the hospital or midwife straight away if: the waters are green, brown, bloodstained or smell bad; there's vaginal bleeding; she has a temperature of 37.5°C or more or feels unwell; or the baby's movements change.",
        "Labour signs or waters breaking before 37 weeks: call the midwife or doctor and go to hospital.",
        "Call 000 for heavy bleeding, a severe headache or blurred vision, or if you won't make it to the hospital in time."
      ],
      links: [
        { t: "Pregnancy, Birth and Baby: signs and stages of labour", url: "https://www.pregnancybirthbaby.org.au/labour-and-birth/labour/labour-the-signs-and-stages" },
        { t: "Pregnancy, Birth and Baby: first stage of labour", url: "https://www.pregnancybirthbaby.org.au/labour-and-birth/labour/giving-birth-first-stage-of-labour" },
        { t: "Pregnancy, Birth and Baby: waters breaking", url: "https://www.pregnancybirthbaby.org.au/labour-and-birth/labour/giving-birth-waters-breaking" }
      ],
      checked: "Nov 2026",
      tip: "Save the birth suite's number in both your phones today, and put a contraction timer app on yours.",
      sources: ["Pregnancy, Birth and Baby", "Downey, So You're Going to Be a Dad"]
    },
    {
      id: "parent-feelings", stage: "expecting", title: "Your feelings about becoming a parent", emoji: "💭",
      blurb: "Excitement, fear, \"am I ready?\", and old memories surfacing.",
      going_on: "Almost everyone feels unready. Becoming a parent can also stir up memories of how you were parented. Neither means you'll be a bad parent; noticing them is the first step to doing it your way.",
      say: ["\"I don't feel ready, and I'm still in.\"", "\"What from your childhood do you want to keep, and what do you want to change?\"", "\"I've been feeling flat lately. Can we talk?\""],
      avoid: ["Waiting until you 'feel ready' (nobody does)", "Hiding low mood or anxiety", "Assuming dads and partners don't get perinatal depression (about 1 in 10 do)"],
      steps: ["Name the fear out loud to your partner or a mate. Fear of fatherhood is often fear of vulnerability.", "Talk about your own childhood: the parts to repeat and the parts to change.", "Watch for signs that last more than 2 weeks: low mood, anxiety, irritability, withdrawing. These happen to partners too.", "Build your support network now: mates who are already dads, family, a dads' group or antenatal class.", "Get help early: GP or the PANDA helpline (1300 726 306)."],
      why: "Parents who make sense of their own story raise more securely attached kids, and early support for anxiety or depression helps the whole family.",
      tip: "Ask each other: \"What's one thing from your childhood you want our kid to have?\"",
      sources: ["Siegel & Hartzell, Parenting from the Inside Out", "PANDA", "Podcast: Wayne Hope, Maggie Dent", "Downey, So You're Going to Be a Dad"],
      scenarios: [
        { q: "Late in the pregnancy, you notice you've been snappy, not sleeping and dreading the birth for weeks.",
          options: [
            { t: "Push through. It's her that needs the support right now.", why: "Partners' mental health matters for the whole family, and it's common to struggle." },
            { t: "Tell your partner how you've been feeling and book in with your GP or call PANDA.", why: "Early help works, and it's what you'd want your partner to do." },
            { t: "Wait and see if it passes once the baby's here.", why: "Rates of depression in dads often rise in the months after birth; earlier is better." }
          ], best: 1 },
        { q: "You've just found out you're going to be a dad. You're thrilled one minute and panicking about money and freedom the next.",
          options: [
            { t: "Keep the worries to yourself so you don't spoil it for your partner.", why: "Hiding it builds distance. Mixed feelings are normal and easier to carry together." },
            { t: "Tell your partner it's exciting and scary at the same time, and talk with a mate who's a dad.", why: "Naming both feelings is normal and healthy, and other dads are a great reality check." },
            { t: "Throw yourself into work to get the money sorted first.", why: "Practical, but it can leave your partner on her own and doesn't touch the worry underneath." }
          ], best: 1 }
      ]
    },

    // ---------- NEWBORN ----------
    {
      id: "safe-sleep", stage: "newborn", kind: "guide", title: "Safe sleep", emoji: "🛏️",
      blurb: "Red Nose's six recommendations, wrapping and dummies.",
      guidance: [
        "Always put baby on their BACK to sleep, day and night.",
        "Keep their face and head uncovered.",
        "Keep baby smoke-free, before and after birth.",
        "Safe sleep environment: safe cot, firm flat mattress, no pillows, bumpers, toys or loose bedding.",
        "Sleep baby in their own safe space in your room for at least the first 6 months.",
        "Breastfeed if you can; it lowers the risk of sudden infant death.",
        "Sharing a bed with your baby isn't recommended. Never sleep with a baby on a sofa or armchair.",
        "Wrapping: light cotton, firm not tight, room for hips to bend up and out. Stop wrapping for sleep at the first signs of rolling, or about 3 months, whichever comes first.",
        "Dummies: consistent dummy use is linked to lower SIDS risk. If breastfeeding, wait until it's established (about 4–6 weeks). Don't force it."
      ],
      partner: ["Both parents should know these rules, and so should grandparents and babysitters."],
      help_when: ["Your baby has trouble breathing, goes blue or floppy: call 000.", "You're unsure about a product (sleep positioners, inclined sleepers, wedges): don't use it until you've checked with Red Nose."],
      links: [
        { t: "Red Nose: six safe sleep recommendations", url: "https://rednose.org.au/safe-sleep-and-safer-pregnancy/pregnancy-to-birth/six-safe-sleep-recommendations/" },
        { t: "Red Nose: wrapping", url: "https://rednose.org.au/safe-sleep-and-safer-pregnancy/newborn-to-1-year/wrapping-or-swaddling-babies/" },
        { t: "Red Nose: dummies", url: "https://rednose.org.au/news/using-a-dummy-safely/" }
      ],
      checked: "Nov 2026",
      tip: "Walk your baby's grandparents through the six safe sleep rules.",
      sources: ["Red Nose", "AAP 2022 safe sleep policy"]
    },
    {
      id: "crying-settling", stage: "newborn", title: "Crying and settling", emoji: "😭",
      blurb: "Tired signs, settling techniques, and the crying peak at 6–8 weeks.",
      going_on: "Newborn crying increases from about 2 weeks, peaks around 6–8 weeks, and usually eases by 3–5 months. Some crying can't be soothed, and that's normal. Babies settle best when you catch the early tired signs.",
      say: ["\"You're tired. Let's get you to sleep.\" (quietly, at the first yawn)", "\"Shh, shh, I'm here.\"", "To each other: \"I need ten minutes. Can you take her?\""],
      avoid: ["Waiting until they're screaming (crying is the last tired sign)", "Too much stimulation when they're tired", "Putting a baby to sleep on their side or tummy (only hold them that way while awake)", "Ever shaking a baby"],
      steps: ["Check the basics: hungry? nappy? too hot or cold? unwell?", "Watch for early tired signs: yawning, staring, frowning, jerky movements, clenched fists, rubbing eyes. Newborns are usually ready for sleep after 1–2 hours awake.", "Settle: rock or hold until drowsy, then lay them on their back. Or hands-on settling: hands on baby in the cot, gentle patting, rocking and 'shh' until asleep. Pick up if distressed, then try again.", "Use a dim, quiet room, a light wrap until rolling starts, and rhythm (pram, sling). Any white noise should be low and well away from the cot.", "If you're at breaking point: put baby down safely, leave the room, calm down, call someone. Swap with your partner."],
      why: "Responsive settling (comfort, then gradually less help) is what Australia's early-parenting services recommend. It meets the baby's need for safety while they learn to sleep.",
      tip: "Learn your baby's first tired sign this week, and start settling the moment you see it.",
      sources: ["Tresillian", "Karitane", "Pregnancy, Birth and Baby", "Red Nose", "Period of PURPLE Crying"],
      scenarios: [
        { q: "It's 2am, your 6-week-old has cried for an hour despite a feed and a clean nappy, and you feel yourself getting angry.",
          options: [
            { t: "Keep bouncing her harder; she has to stop eventually.", why: "Frustration can turn into rough handling. That's exactly when to step away." },
            { t: "Lay her on her back in the cot, step out for a few minutes to breathe, wake your partner or call someone, then go back.", why: "Safe, honest and responsible. Crying for a few minutes in a safe cot won't hurt her." },
            { t: "Put her on her tummy; it seems to calm her.", why: "Tummy sleeping raises the risk of SIDS. Tummy positions are only for awake, supervised time." }
          ], best: 1 },
        { q: "Your 5-week-old has been awake and playing for nearly two hours and is now yawning and staring off.",
          options: [
            { t: "Play a bit longer to tire him out so he sleeps longer.", why: "Overtired babies usually find it harder, not easier, to settle." },
            { t: "Take him to a dim room, wrap him lightly, and rock or pat him on his back until he's drowsy.", why: "Catches the early tired signs and uses responsive settling." },
            { t: "Wait until he cries; then you'll know he's tired.", why: "Crying is the last tired sign; by then settling is harder." }
          ], best: 1 }
      ]
    },
    {
      id: "feeding-care", stage: "newborn", kind: "guide", title: "Feeding, movement and check-ups", emoji: "🍼",
      blurb: "Breast or bottle, tummy time, sleep needs and immunisations.",
      guidance: [
        "WHO recommends breastfeeding within an hour of birth, exclusively for about 6 months, then alongside food to 2 years or beyond. Feed on demand.",
        "Formula feeding is a valid choice. A fed, loved baby is what matters. Use formula as directed and ask your child health nurse if unsure.",
        "Tummy time: at least 30 minutes a day spread across the day while awake and supervised.",
        "No screens for babies under 1. Limit time strapped in prams or car seats to 1 hour at a time.",
        "Sleep: 14–17 hours a day at 0–3 months, in short stretches. Frequent night waking is normal.",
        "Immunisations: hepatitis B at birth, then the National Immunisation Program at 2 (from 6 weeks), 4, 6, 12 and 18 months, plus flu yearly from 6 months."
      ],
      partner: ["Bottle-fed or expressed milk: partners can do a night feed. If breastfeeding: bring her water and snacks, do the burping, changing and resettling."],
      help_when: ["Baby isn't feeding well, has few wet nappies or has a fever (especially under 3 months): call your GP or healthdirect (1800 022 222) the same day.", "Breastfeeding hurts or isn't working: ask your midwife, child health nurse or a lactation consultant early."],
      links: [
        { t: "WHO: breastfeeding", url: "https://www.who.int/health-topics/breastfeeding" },
        { t: "WHO: activity, screens and sleep under 5", url: "https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more" },
        { t: "Australian immunisation schedule", url: "https://www.health.gov.au/childhood-immunisation/immunisation-schedule" }
      ],
      checked: "Nov 2026",
      tip: "Put the 6-week check and 2-month immunisations in the calendar now.",
      sources: ["WHO", "health.gov.au"]
    },
    {
      id: "first-weeks-team", stage: "newborn", title: "The first weeks as a team", emoji: "🌙",
      blurb: "Sleep deprivation, sharing the load, and the relationship changing.",
      going_on: "Everything changes at once: sleep, roles, your relationship. Many partners quietly feel left out or useless in the early weeks, and many mothers feel overwhelmed and alone. Both are common and both pass faster when you talk.",
      say: ["\"What do you need from me today?\"", "\"I'll do the first wake-up so you can get four hours.\"", "\"I miss us a bit. I love what we've got, and I miss what we had.\""],
      avoid: ["Keeping score of who's more tired", "Criticising how the other parent does things (there's more than one right way)", "Trying to fix a crying baby or an upset partner instead of just being there"],
      steps: ["Split the nights so each of you gets one longer block of sleep.", "Take over whole jobs (baths, nappies, a night feed, the shopping) rather than 'helping'.", "Be part of feeding even if she's breastfeeding: bring the baby to her, burp and settle afterwards, keep water and snacks within reach.", "When you get home from work, put the phone away and take over for a while. Look after yourself too: sleep, food, a bit of exercise or a mate.", "In a calm moment, ask: \"When you're really upset, what do you want me to do?\"", "Check in on each other's mood. Signs lasting 2+ weeks: call your GP or PANDA (1300 726 306)."],
      why: "Babies do better when parents support each other. Owning tasks builds confidence, and talking about the hard parts keeps you close.",
      tip: "Agree a night-shift plan tonight, before you're both exhausted.",
      sources: ["Podcast: Maggie Dent", "Podcast: Nathan Fa'avae", "PANDA", "Downey, So You're Going to Be a Dad"],
      scenarios: [
        { q: "Your partner, exhausted, snaps at you for putting the nappy on 'wrong'.",
          options: [
            { t: "\"Fine, you do it then.\"", why: "Understandable, but it pushes you out of the job and builds resentment." },
            { t: "Let the moment pass. Later, calmly: \"I want to do this my way and learn. Can you give me room to get it a bit wrong?\"", why: "Takes the heat out, then asks for space to parent your way." },
            { t: "Argue it out on the spot about who's right.", why: "Two sleep-deprived people arguing in the moment rarely ends well." }
          ], best: 1 },
        { q: "Your partner is breastfeeding and you feel like there's not much for you to do with the baby.",
          options: [
            { t: "Leave the baby stuff to her until feeding's done, and focus on work.", why: "It shuts you out of the baby's first months, and leaves her doing it all." },
            { t: "Take over everything around the feeds: bring the baby to her, burp, change, settle and bath, and do skin-to-skin.", why: "There's plenty for you besides feeding, and it builds your own bond and confidence." },
            { t: "Ask her to switch to formula so you can share the feeds.", why: "Feeding is her decision to make with her midwife. There are other ways to be involved." }
          ], best: 1 }
      ]
    },

    // ---------- BABY ----------
    {
      id: "serve-return", stage: "baby", title: "Talking, reading and play", emoji: "🗣️",
      blurb: "Serve and return: how babies' brains are built.",
      going_on: "When a baby babbles, points or cries and you respond, that back-and-forth builds the brain circuits for language and emotion. Conversation turns matter more than how many words they hear.",
      say: ["\"Oh, you see the dog! Woof woof! Big dog.\" (name what they're looking at)", "\"Ba-ba? Ba-ba!\" (copy their sounds and wait for a reply)", "\"What's that? ... A duck!\" (while reading)"],
      avoid: ["Background TV most of the day", "Talking at them without pausing for their turn", "Your phone in your hand during play"],
      steps: ["Notice the serve: what are they looking at, pointing to or babbling about?", "Return it: smile, name it, copy the sound.", "Pause and wait for their turn. Babies need time to respond.", "Read together every day from early on: point, ask, let them turn pages."],
      why: "Back-and-forth exchanges build the brain (Harvard), and more conversational turns are linked to stronger language and brain response (MIT).",
      tip: "During one nappy change today, narrate everything and wait for their coos.",
      sources: ["Harvard Center on the Developing Child", "MIT (Romeo & Gabrieli)", "AAP literacy policy 2024"],
      scenarios: [
        { q: "Your 8-month-old is babbling 'da-da-da' at you while you're scrolling your phone.",
          options: [
            { t: "Say \"yes, darling\" without looking up.", why: "Misses the serve. They need your face and a response they can read." },
            { t: "Put the phone down, look at her: \"Da-da-da! You're talking to me!\" then wait for her next sound.", why: "Serve and return in action: respond, then give her a turn." },
            { t: "Hand her a toy so you can finish.", why: "Sometimes needed, but this was an invitation to connect." }
          ], best: 1 }
      ]
    },
    {
      id: "baby-sleep", stage: "baby", title: "Sleep changes and settling (3–12 months)", emoji: "😴",
      blurb: "Regressions, moving from hands-on settling to less help.",
      going_on: "Sleep often falls apart just before a developmental leap (around 4 months, 8–10 months, 12 months). It's normal and temporary. From about 6 months, babies can learn to settle with less help.",
      say: ["\"It's sleep time. I'm right here.\"", "\"Shh, shh. Night night.\"", "To each other: \"This is a leap, not a failure.\""],
      avoid: ["Changing approach every night", "Giving up on the safe sleep rules when you're exhausted", "Thinking a regression means you've done something wrong"],
      steps: ["Keep a short, calm bedtime routine (bath, feed, book, song) at the same time each night.", "Stop wrapping as soon as rolling starts; move to a safe sleeping bag with armholes.", "Comfort settling (6+ months): put down awake, pat or shush a few minutes, leave; go back to comfort in the cot if crying builds.", "Or 'camping out': sit by the cot, and move your chair a little further away every few nights over 1–4 weeks.", "If it's not working, go back to more help for a while and try again later."],
      why: "Responsive settling gradually builds independent sleep. A large Australian trial found gentle sleep techniques had no lasting harm and no lasting benefit, so choose what suits your family.",
      tip: "Write your bedtime routine down so both parents do it the same way.",
      sources: ["Tresillian", "Pregnancy, Birth and Baby", "Brazelton, Touchpoints", "Price et al. 2012 (Pediatrics)"],
      scenarios: [
        { q: "Your 4-month-old, who had been sleeping well, is suddenly waking every two hours.",
          options: [
            { t: "Something's wrong with our routine; let's try a totally new method tonight.", why: "Regressions are normal before a leap. Big changes mid-regression usually make it harder." },
            { t: "Recognise it's likely a regression, keep the routine steady, settle responsively, and share the nights.", why: "Steady and supportive; it usually passes in a few weeks." },
            { t: "Start bringing him into your bed to sleep so everyone gets rest.", why: "Bed sharing isn't recommended. Use a safe cot in your room." }
          ], best: 1 }
      ]
    },
    {
      id: "solids-allergy", stage: "baby", kind: "guide", title: "Starting solids and allergies", emoji: "🥄",
      blurb: "When to start, and introducing egg, peanut and other allergens.",
      guidance: [
        "Start solids at around 6 months when your baby shows signs of readiness, and not before 4 months.",
        "Introduce well-cooked egg (e.g. hard-boiled and mashed) and smooth peanut (butter or paste, never whole nuts) soon after starting solids.",
        "Introduce other common allergens in the first year: dairy, wheat, soy, sesame, tree nuts (as smooth paste), fish.",
        "Introduce one new common allergen at a time.",
        "Once introduced, keep each allergen in the diet at least once a week.",
        "Keep breastfeeding if you can while starting solids."
      ],
      partner: ["Take turns doing first tastes, and keep a simple list of which allergens are in and how often."],
      help_when: ["Hives, swelling of face/lips/eyes or vomiting after a food: stop that food and see your GP.", "Trouble breathing, swelling of the tongue, or floppiness: call 000 immediately.", "Your baby has severe eczema or a known food allergy: ask your GP before introducing allergens."],
      links: [
        { t: "ASCIA guideline update (Jan 2026)", url: "https://www.allergy.org.au/about-ascia/info-updates/updated-ascia-guideline-infant-feeding-for-food-allergy-prevention-published-january-2026" },
        { t: "ASCIA: how to introduce solid foods", url: "https://www.allergy.org.au/patients/allergy-prevention/ascia-how-to-introduce-solid-foods-to-babies" }
      ],
      checked: "Nov 2026",
      tip: "Make a simple allergen tracker and stick it on the fridge.",
      sources: ["ASCIA (2026)", "WHO"]
    },
    {
      id: "separation", stage: "baby", title: "Separation and stranger anxiety", emoji: "🫂",
      blurb: "Clinginess, crying when you leave, wariness of new people (around 8–12 months).",
      going_on: "Around 8–10 months babies realise you exist when you're gone, and that you can leave. Clinginess and stranger wariness are signs of a healthy attachment, not a problem to fix.",
      say: ["\"Bye-bye, I'll be back after your nap.\" (then go)", "\"Grandma's a bit new today. You can stay on my lap.\"", "\"I came back, just like I said.\""],
      avoid: ["Sneaking out (it makes them more anxious next time)", "Handing them straight to a stranger who wants a cuddle", "Long, drawn-out goodbyes"],
      steps: ["Keep goodbyes short, warm and the same every time.", "Let them warm up to new people from your lap, at their pace.", "Play peekaboo and hide-and-seek: they practise 'gone and back again'.", "Tell the story afterwards: \"Daddy went to work, and now he's home.\""],
      why: "A secure base lets babies explore. Predictable goodbyes and reunions teach them you always come back.",
      tip: "Play peekaboo every day this week.",
      sources: ["Kennedy, Good Inside", "Attachment research (Bowlby, Ainsworth)", "Brazelton, Touchpoints"],
      scenarios: [
        { q: "Your 9-month-old screams when you try to leave him with his grandparents.",
          options: [
            { t: "Wait until he's distracted and slip out quietly.", why: "Sneaking out tends to increase anxiety next time." },
            { t: "Hug him, say \"Bye-bye, I'll be back after lunch,\" hand him over warmly, and go.", why: "Short, honest, predictable. He learns you leave and come back." },
            { t: "Stay until he stops crying, however long it takes.", why: "Long goodbyes usually stretch out the distress." }
          ], best: 1 }
      ]
    },

    // ---------- TODDLER ----------
    {
      id: "toddler-tantrums", stage: "toddler", title: "Toddler tantrums", emoji: "🌋",
      blurb: "Meltdowns from around 18 months, when wants outrun words.",
      going_on: "Toddlers want independence they don't yet have the words or self-control for. Tantrums usually start around 18 months and ease as language grows. They're not trying to manipulate you.",
      say: ["\"You really wanted the blue cup. I know.\"", "\"I'm right here.\"", "\"Do you want to walk or ride in the pram?\""],
      avoid: ["Reasoning mid-tantrum", "Giving in to stop it (it teaches tantrums work)", "Laughing at it", "Yelling back"],
      steps: ["Prevent: watch for hunger and tiredness, warn before transitions, offer simple choices.", "During: keep everyone safe, stay calm and close, name the feeling, don't negotiate.", "If they hit or throw, calmly but firmly stop it.", "After: comfort and reconnect. If tantrums interfere with daily life or relationships, talk to your child health nurse or GP."],
      why: "Calm adults help toddlers calm down. Holding the line while accepting the feeling teaches that feelings are okay and limits are real.",
      tip: "Plan one tricky outing around nap and snack times this week.",
      sources: ["Raising Children Network", "ZERO TO THREE", "Kennedy, Good Inside"],
      scenarios: [
        { q: "Your 2-year-old melts down because you cut her toast into squares instead of triangles.",
          options: [
            { t: "\"It's the same toast! Stop being silly.\"", why: "Logic doesn't help, and it dismisses a real (toddler-sized) disappointment." },
            { t: "Crouch down: \"You wanted triangles. That's so frustrating.\" Stay calm and close until it passes, then offer the toast again.", why: "Names the feeling, stays steady, and doesn't make a new toast on demand." },
            { t: "Quickly make new toast in triangles.", why: "Fine occasionally, but if it's always the fix, tantrums become the way to get things." }
          ], best: 1 }
      ]
    },
    {
      id: "toddler-limits", stage: "toddler", title: "Hitting, biting and limits", emoji: "🛑",
      blurb: "Setting limits without smacking.",
      going_on: "Hitting and biting are common at this age; toddlers act before they can stop themselves. They need you to be the brakes. Smacking increases aggression later and, in babies, risks injury.",
      say: ["\"I won't let you hit.\"", "\"Gentle hands. You can stomp your feet.\"", "\"Biting hurts. You can bite this teether.\""],
      avoid: ["Smacking, threatening, shaming or humiliating", "Long lectures", "Biting back 'so they learn'"],
      steps: ["Stop it straight away: block, move them, or separate them.", "Say the limit in a few calm words, and offer what they CAN do.", "Comfort the hurt child first; it also models kindness.", "Prevent: watch for crowded, tired, hungry moments, and praise gentle play when you see it."],
      why: "The AAP recommends positive discipline (limits, redirection, praise) over physical punishment, which is linked to more aggression.",
      tip: "Practise saying \"I won't let you hit\" in a calm, steady voice.",
      sources: ["AAP: Effective Discipline (2018, reaffirmed 2024)", "ZERO TO THREE", "Kennedy, Good Inside"],
      scenarios: [
        { q: "At playgroup your 20-month-old bites another child who took his toy.",
          options: [
            { t: "Give him a quick smack on the hand so he knows it's wrong.", why: "Hitting to teach not hurting confuses toddlers and is linked to more aggression." },
            { t: "Calmly move him away: \"I won't let you bite. Biting hurts.\" Check on the other child, then help him find another toy.", why: "Stops it, states the limit, and models care for the hurt child." },
            { t: "Explain at length why biting is wrong.", why: "A long lecture is too much for a toddler; a few words work better." }
          ], best: 1 }
      ]
    },
    {
      id: "milestones", stage: "toddler", kind: "guide", title: "Milestones and when to get help", emoji: "📈",
      blurb: "What the checklists mean, and why 'wait and see' isn't the answer.",
      guidance: [
        "CDC's 'Learn the Signs. Act Early.' checklists cover 2, 4, 6, 9, 12, 15, 18, 24 and 30 months, then 3, 4 and 5 years.",
        "Since 2022 they list what at least 75% of children do by that age. So a missed milestone is a reason to talk to your GP or child health nurse now, not to wait and see.",
        "The checklists start a conversation; they're not a diagnosis.",
        "Your child's health checks (and the 'blue book' in NSW, or your state's equivalent record) track development too.",
        "Losing skills they already had, at any age, should always be checked promptly."
      ],
      partner: ["Both parents can fill in the checklist; you each notice different things."],
      help_when: ["A missed milestone, a loss of skills, or a gut feeling something's off: talk to your GP or child health nurse. Early support works best."],
      links: [
        { t: "CDC milestone checklists by age", url: "https://www.cdc.gov/act-early/resources/milestones-checklist-by-age.html" },
        { t: "Pregnancy, Birth and Baby nurse line", url: "https://www.pregnancybirthbaby.org.au/pregnancy-helpline-numbers" }
      ],
      checked: "Nov 2026",
      tip: "Do the checklist for your child's current age together this week.",
      sources: ["CDC", "AAP"]
    },
    {
      id: "toddler-active", stage: "toddler", kind: "guide", title: "Screens, play and sleep for toddlers", emoji: "🧩",
      blurb: "WHO's daily guidelines for 1–2 and 3–4 year olds.",
      guidance: [
        "Screens: none at age 1; no more than 1 hour a day at age 2–4. Less is better.",
        "Activity: at least 180 minutes of varied physical activity a day, spread through the day (from 3, including at least 60 minutes of energetic play).",
        "Sleep: 11–14 hours a day (including naps) at 1–2 years; 10–13 hours at 3–4.",
        "Don't keep them strapped in prams, high chairs or car seats more than 1 hour at a time.",
        "Read and play together every day; when screens are used, watch with them and talk about it."
      ],
      partner: ["Agree the screen rules together, and model them (phones away at meals and play)."],
      help_when: ["Ongoing sleep problems, snoring with pauses in breathing, or a child who seems very tired in the day: see your GP."],
      links: [
        { t: "WHO: activity, screens and sleep under 5", url: "https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more" }
      ],
      checked: "Nov 2026",
      tip: "Pick one daily screen-free routine (meals, or the hour before bed).",
      sources: ["WHO 2019"]
    },
    {
      id: "toilet-training", stage: "toddler", title: "Toilet training", emoji: "🚽",
      blurb: "When they're ready (usually 18 months to 3 years), and how to keep it calm.",
      going_on: "There's no set age. Most children show readiness between 18 months and 3 years. Starting before they're ready usually takes longer, not shorter.",
      say: ["\"You told me you needed to go. Well done for listening to your body.\"", "\"Accidents happen. Let's clean up together.\"", "\"Want to sit on the potty before the bath?\""],
      avoid: ["Starting during big changes (new sibling, moving house, starting childcare)", "Punishing or shaming accidents", "Comparing with other kids"],
      steps: ["Look for signs: stays dry 1–2 hours, notices a wet or dirty nappy, shows interest, can sit and stand up, follows simple instructions.", "Make it routine: sit on the potty at set times (after waking, after meals, before bath).", "Praise trying, not just success. Keep it light.", "If it's a battle, stop for a few weeks and try again."],
      why: "Children learn this when their body and brain are ready. Calm, low-pressure routines avoid power struggles.",
      tip: "Watch for three readiness signs this week before deciding to start.",
      sources: ["NHS", "HealthyChildren.org (AAP)"],
      scenarios: [
        { q: "Three days into toilet training, your 2½-year-old has had several accidents and is now refusing the potty.",
          options: [
            { t: "Insist she sits on it until she goes.", why: "Forcing it usually creates a power struggle and more refusal." },
            { t: "Stay calm about accidents, go back to nappies for a few weeks, and try again when she's showing more signs.", why: "Low pressure and well timed. Most kids get there faster this way." },
            { t: "Tell her big girls don't wear nappies.", why: "Shame tends to backfire and can cause holding on." }
          ], best: 1 }
      ]
    }
  ];

  C.situations.forEach(s => { s.stage = s.stage || "kids"; });
  C.situations.push(...cards);
})();
