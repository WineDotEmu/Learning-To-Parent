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
    { id: "newborn", title: "Newborn", emoji: "👶", ages: "0–3 months", intro: "The first 3 months: safe sleep, feeds and nappies, crying and nights, when to worry, recovering from the birth, and looking after each other." },
    { id: "baby", title: "Baby", emoji: "🧸", ages: "3–12 months", intro: "Talking and play, sleep, starting solids, illnesses and teething, safety as they start to move, and going back to work." },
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
      { name: "healthdirect", num: "1800 022 222", note: "24/7 nurse advice for any health worry." },
      { name: "Poisons Information Centre", num: "13 11 26", note: "24/7, if a child may have swallowed medicine, chemicals or a button battery." },
      { name: "ABA Breastfeeding Helpline", num: "1800 686 268", note: "Australian Breastfeeding Association volunteer counsellors." },
      { name: "Gidget Foundation", num: "1300 851 758", note: "Support for expecting and new parents' emotional wellbeing." }
    ],
    crying: [
      "Check the basics: hungry, nappy, too hot or cold, unwell (fever or not feeding: call your GP or healthdirect).",
      "If you feel you're losing it, put the baby down on their back in a safe cot and walk out of the room.",
      "Breathe, have a glass of water, call someone. It's okay to let them cry for a few minutes while you calm down.",
      "Never shake a baby. Shaking for even a few seconds can cause brain damage or death.",
      "Go back when you're calmer. Crying peaks around 6–8 weeks and usually eases by 3–5 months."
    ],
    baby: [
      "Call 000 if your baby is struggling to breathe, has blue or very pale lips, can't be woken, has a seizure, or has a purple or red rash that doesn't fade when you press it.",
      "Any fever (38°C or more) in a baby under 3 months: go to the emergency department straight away.",
      "Fewer wet nappies, not feeding, green vomit, or a baby who is floppy or getting sicker quickly: see a doctor or go to hospital now.",
      "Choking and can't cough or breathe: call 000, then give up to 5 back blows and 5 chest thrusts (see Choking and first aid).",
      "Not sure? healthdirect (1800 022 222, 24/7) or Pregnancy, Birth and Baby (1800 882 436). Poisons: 13 11 26."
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
        "A known midwife: in midwifery group practice (continuity of care), the same midwife or small team sees you through pregnancy, birth and the early weeks. Research reviews find women in these models tend to have fewer interventions (such as epidurals and assisted births) and fewer premature births, and rate their care highly. Places are limited, and if you have a health condition or complications your care will also include doctors. You can ask to change your care provider at any time.",
        "Birth centres and midwifery group practices fill up fast, so ask about them early if you want one.",
        "Private health: most policies have a 12-month waiting period for pregnancy and birth, and it has to be finished before you're admitted. Check your cover now. Medicare doesn't cover private accommodation, gap fees or the NIPT blood test.",
        "Telling people: there's no right week. It's your choice. Work: there's no legal deadline, but you need to give at least 10 weeks' notice before parental leave, and you're protected from discrimination."
      ],
      partner: ["Go to the first appointment if you can. It's where the plan starts.", "Do the homework on care options and your health cover together.", "Agree together who to tell, and when."],
      help_when: ["You have bleeding, severe pain or severe vomiting at any point: see the Warning signs in pregnancy card and call straight away.", "You have a health condition or take regular medicines: see your GP early, before the first booking-in visit."],
      links: [
        { t: "Pregnancy, Birth and Baby: your first antenatal visit", url: "https://www.pregnancybirthbaby.org.au/pregnancy/antenatal-care-and-tests/your-first-antenatal-visit" },
        { t: "Pregnancy, Birth and Baby: maternity models of care", url: "https://www.pregnancybirthbaby.org.au/healthcare-and-services/healthcare-professionals-and-services/maternity-models-of-care" },
        { t: "Department of Health: types of pregnancy care (2025)", url: "https://www.health.gov.au/sites/default/files/2025-09/fact-sheet-types-of-pregnancy-care.pdf" },
        { t: "Pregnancy, Birth and Baby: private health insurance and pregnancy", url: "https://www.pregnancybirthbaby.org.au/healthcare-and-services/medicare-insurance-and-digital-services/private-health-insurance-and-pregnancy" },
        { t: "Pregnancy, Birth and Baby: when to tell people", url: "https://www.pregnancybirthbaby.org.au/pregnancy/nutrition-and-lifestyle/when-to-tell-people-you-are-pregnant" }
      ],
      checked: "Dec 2026",
      tip: "Book the GP appointment this week, and look up what your hospital offers.",
      sources: ["Pregnancy, Birth and Baby", "Department of Health", "Midwifery continuity of care research (Cochrane review)"]
    },
    {
      id: "pregnancy-health", stage: "expecting", kind: "guide", title: "Health basics in pregnancy", emoji: "🍎",
      blurb: "Supplements, alcohol, smoking, food safety, caffeine and CMV.",
      guidance: [
        "Folic acid: 0.5 mg a day (a 400 mcg supplement is also fine) from at least 1 month before conception through the first 3 months. Your doctor may advise 5 mg in some situations.",
        "Iodine: a 150 mcg supplement daily when planning, pregnant or breastfeeding. Avoid kelp supplements.",
        "Alcohol: there is no known safe amount in pregnancy. Not drinking is safest when breastfeeding too.",
        "Smoking and second-hand smoke raise the risk of sudden infant death, before and after birth. This applies to partners too.",
        "Food safety: avoid deli meats, pâté, raw or smoked seafood, raw sushi, and soft cheeses unless cooked to 75°C. Limit high-mercury fish (shark, swordfish, marlin).",
        "Caffeine: under 200 mg a day (roughly one coffee).",
        "CMV (cytomegalovirus): a common virus that's usually harmless, but can harm the baby (most often their hearing) if you catch it in pregnancy. Most babies aren't affected, but simple hygiene lowers the risk. Young children are the usual source, through saliva and wee. Wash your hands after nappies, wiping noses and feeding children; don't share food, cups, cutlery or toothbrushes; and kiss toddlers on the cheek or head rather than the lips, and don't put their dummy in your mouth. There's no vaccine, and it isn't part of routine pregnancy testing."
      ],
      partner: ["Go alcohol- and smoke-free together; it's easier as a team.", "Take on the cooking and shopping that keep these rules easy.", "Already have a toddler? Take on more of the nappies, runny noses and leftover food to lower the CMV risk."],
      help_when: ["You have diabetes, take epilepsy medicine or have a family history of neural tube defects: ask about a higher folic acid dose.", "You're finding it hard to stop drinking or smoking: talk to your GP or midwife; there's no judgment.",
        "You get a fever or flu-like illness: call your midwife or doctor straight away (see Warning signs in pregnancy), and ask whether you need a CMV test. Work closely with young children, for example in child care? Ask about testing at your next visit."],
      links: [
        { t: "Pregnancy, Birth and Baby: vitamins", url: "https://www.pregnancybirthbaby.org.au/pregnancy/nutrition-and-lifestyle/vitamins-and-supplements-during-pregnancy" },
        { t: "Pregnancy, Birth and Baby: foods to avoid", url: "https://www.pregnancybirthbaby.org.au/foods-to-avoid-when-pregnant" },
        { t: "Pregnancy, Birth and Baby: CMV during pregnancy", url: "https://www.pregnancybirthbaby.org.au/pregnancy/health-conditions-and-complications/cytomegalovirus-cmv-during-pregnancy" },
        { t: "NHMRC: iodine", url: "https://www.nhmrc.gov.au/about-us/publications/iodine-supplementation-pregnant-and-breastfeeding-women" }
      ],
      checked: "Dec 2026",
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
          ], best: 1 },
        { q: "It's 9pm. Your partner is 36 weeks and asks you to finish packing the hospital bag. You were about to watch the footy.",
          options: [
            { t: "\"There's still four weeks. I'll do it on the weekend.\"", why: "Babies often come early, and it's a small job that takes a worry off her mind." },
            { t: "Pause the game and pack it together, checking the hospital's list.", why: "Doing it now and together shows you're ready, and you'll know where everything is." },
            { t: "Pack it quickly yourself without checking what she wants in it.", why: "Helpful, but she'll want to know it's right. Doing it together is better." }
          ], best: 1 }
      ]
    },
    {
      id: "money-leave", stage: "expecting", kind: "guide", title: "Money, leave and work", emoji: "💰",
      blurb: "Parental Leave Pay, unpaid leave, telling work, and budgeting.",
      guidance: [
        "Parental Leave Pay (government): for babies born from 1 July 2026, a family can get up to 130 days (26 weeks, Monday to Friday). It's paid at the national minimum wage: $200.94 a day before tax in 2026–27. It's taxable.",
        "Partners: 20 of those days are reserved for the other parent, and you can be off on Parental Leave Pay together for up to 20 days. Decide together how to split the rest. Each parent makes their own claim.",
        "To be eligible you need to meet a work test and an income test (individual adjusted taxable income of $186,487 or less in 2025–26, or a family income of $386,525 or less), plus residence rules. Self-employed people can get it too.",
        "Claim through myGov (Centrelink) up to 3 months before the birth. Payment starts after the birth, once you've sent proof of birth. For babies born from 1 July 2025, the ATO also pays a super contribution on it automatically.",
        "Unpaid parental leave (Fair Work): after 12 months with your employer, you can take up to 12 months unpaid leave and request up to 12 more. Casuals qualify if their work has been regular and systematic for 12 months. Leave can be taken in one block, as flexible days, or both.",
        "Notice: tell your employer in writing at least 10 weeks before your leave starts, with your dates, and confirm the dates 4 weeks before. A pregnant employee can start leave up to 6 weeks before the due date. If the baby comes early, give notice as soon as you can; you still get the leave.",
        "While pregnant you're entitled to a safe job, and to protection from discrimination. Employer-paid parental leave is extra: check your award, agreement or workplace policy.",
        "Budget: work out your household income during leave, and what you'll really need. Childcare can have waitlists in some areas, so if you'll need it, look early (Starting Blocks has a fee and subsidy calculator)."
      ],
      partner: ["Look up your own employer's parental leave policy and paid days.", "Sit down together with your numbers and plan who takes which weeks.", "Use your reserved days. Time at home early on matters for bonding and for sharing the load."],
      help_when: ["You're not sure if you're eligible: use the Services Australia payment estimator or call the Centrelink families line.", "You've been treated unfairly at work because of pregnancy or leave: contact the Fair Work Ombudsman (13 13 94)."],
      links: [
        { t: "Services Australia: how much Parental Leave Pay", url: "https://www.servicesaustralia.gov.au/how-much-parental-leave-pay-you-can-get" },
        { t: "Services Australia: who can get it", url: "https://www.servicesaustralia.gov.au/who-can-get-parental-leave-pay" },
        { t: "Services Australia: how to claim", url: "https://www.servicesaustralia.gov.au/how-to-claim-parental-leave-pay" },
        { t: "Fair Work: applying for parental leave", url: "https://www.fairwork.gov.au/leave/parental-leave/before-parental-leave/applying-for-parental-leave" },
        { t: "Starting Blocks: find childcare and estimate costs", url: "https://www.startingblocks.gov.au/" }
      ],
      checked: "Nov 2026",
      tip: "Put a date in the diary 10 weeks before the due date to give work written notice.",
      sources: ["Services Australia", "Fair Work Ombudsman", "Starting Blocks (ACECQA)"]
    },
    {
      id: "relationship-before-baby", stage: "expecting", title: "Your relationship before the baby", emoji: "💞",
      blurb: "Sharing the load, keeping close, and sex and intimacy in pregnancy.",
      going_on: "Most couples find the first year with a baby puts real pressure on the relationship: less sleep, less time together, and arguments about who does what. Couples who talk about it before the baby arrives cope better, because the surprises are smaller.",
      say: ["\"How do you picture a normal weekday once the baby's here? Who does what?\"", "\"What do you need from me when you're exhausted?\"", "\"Let's keep one night a week just for us.\""],
      avoid: ["Assuming the load will 'sort itself out'", "Keeping score instead of talking", "Taking a change in sex drive personally"],
      steps: ["Talk through roles: night feeds and settling, housework, cooking, bills, and who returns to work when.", "Agree how you'll argue: take a break when it gets heated, and come back to it.", "Spend time together now: date nights, walks, a weekend away while you can.", "Expect sex and intimacy to change in pregnancy and after the birth. If the pregnancy is going smoothly, sex is safe unless your midwife or doctor says otherwise. Find other ways to stay close, and talk about it.", "Line up your support network: who can bring meals, help with the washing, or hold the baby while you sleep.", "If you're struggling, see a counsellor early. Relationships Australia and your GP can help."],
      why: "Talking about feelings, roles and expectations in pregnancy helps couples understand each other, prevent problems and avoid disappointment. Strong couple relationships protect children too.",
      tip: "Each write down who you think will do the night feeds, nappies, cooking and washing, then compare lists.",
      sources: ["Raising Children Network", "Shapiro & Gottman (Bringing Baby Home studies)", "Doss et al. 2009 (relationships after a first baby)"],
      scenarios: [
        { q: "You're 30 weeks along. Your partner assumes they'll go straight back to work full-time and you'll do the nights. You'd assumed you'd share them.",
          options: [
            { t: "Say nothing now; you'll sort it out once the baby's here.", why: "Unspoken expectations are one of the biggest sources of conflict after a baby. It's much easier to talk now." },
            { t: "Bring it up calmly: \"I'd pictured us sharing the nights. Can we work out a plan that's fair for both of us?\"", why: "Raising it early and as a shared problem makes a fair plan much more likely." },
            { t: "Tell them that's sexist and you're not doing it.", why: "Your concern is fair, but attacking makes them defensive. Start with what you'd pictured and what you need." }
          ], best: 1 },
        { q: "Your pregnant partner has gone off sex in the first trimester. You feel rejected.",
          options: [
            { t: "Keep trying in case they change their mind.", why: "Pressure usually pushes people further away. Nausea and exhaustion are very common early on." },
            { t: "Tell them you miss being close, ask how they're feeling, and find other ways to be close for now.", why: "Talking openly and keeping other kinds of intimacy (cuddles, massage, time together) protects the relationship." },
            { t: "Say nothing and withdraw a bit.", why: "Withdrawing builds distance. Changes in desire are normal for both partners; talking helps." }
          ], best: 1 },
        { q: "You keep arguing about how much stuff to buy for the baby. Tonight it's turned into a fight about money in general.",
          options: [
            { t: "Keep going until one of you wins.", why: "Heated arguments rarely solve money problems, and they wear the relationship down." },
            { t: "Suggest a break, then sit down later with your numbers and agree a baby budget together.", why: "Taking a break when it gets heated, then problem-solving with real numbers, is a skill you'll use for years." },
            { t: "Just buy what you think is needed without discussing it.", why: "It avoids the fight now but builds resentment. Shared decisions work better." }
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
      id: "bonding-bump", stage: "expecting", title: "Bonding with the bump", emoji: "🫶",
      blurb: "Getting to know your baby before birth, especially for the partner.",
      going_on: "For the pregnant parent the baby is very real: they feel every kick. For the partner it can feel abstract until the birth, and some feel left out or guilty that they don't feel more. Bonding often grows slowly, before and after the birth, and that's normal.",
      say: ["\"Hey bub, it's Dad. I'm making dinner.\"", "\"Can I feel when it kicks?\"", "\"I don't feel it yet, and that's okay.\""],
      avoid: ["Waiting until the birth to get involved", "Feeling like a bad parent because the bond isn't instant", "Leaving the baby prep entirely to the pregnant partner"],
      steps: ["Talk, read and sing to the bump. Babies can hear from around the middle of pregnancy, and newborns recognise voices and stories they heard in the womb.", "Feel the kicks: ask to be told when the baby's active.", "Go to the scans, and keep the pictures somewhere you'll see them.", "Do hands-on prep: build the cot, fit the car seat, pick names together.", "Plan your skin-to-skin time after the birth, and your time at home early on."],
      why: "Newborns prefer voices and stories they heard before birth, so your voice is already familiar. Partners who are involved in pregnancy tend to feel more confident and connected once the baby arrives.",
      tip: "Read the same short picture book to the bump every night this week.",
      sources: ["DeCasper & Fifer 1980; DeCasper & Spence 1986", "Raising Children Network", "Downey, So You're Going to Be a Dad"],
      scenarios: [
        { q: "Your partner is 26 weeks. You admit you don't feel anything for the baby yet, and you feel guilty about it.",
          options: [
            { t: "Fake excitement so no one knows.", why: "Hiding it adds pressure. It's very common for partners to bond more slowly, often after the birth." },
            { t: "Tell your partner honestly, and start doing small things: talking to the bump, feeling kicks, setting up the nursery.", why: "Honesty and small, regular contact build the bond over time. It doesn't need to be instant." },
            { t: "Wait until the baby's born and hope it clicks.", why: "It often does grow after the birth, but getting involved now helps and makes you part of the team." }
          ], best: 1 },
        { q: "Your partner says the baby always kicks when you talk. You feel a bit silly talking to a bump.",
          options: [
            { t: "Skip it; the baby can't understand words anyway.", why: "They can't understand words, but they learn your voice, and newborns recognise familiar voices." },
            { t: "Make it a habit: say goodnight, read a short book, or chat about your day.", why: "It's an easy way to be involved, and the baby will know your voice at birth." },
            { t: "Only do it when other people aren't around.", why: "Fine if that's easier! Any regular talking helps." }
          ], best: 1 },
        { q: "You missed the last scan because of work, and your partner seems disappointed.",
          options: [
            { t: "Say it's just a scan and you've seen the pictures.", why: "It dismisses their disappointment. Scans are part of getting to know the baby together." },
            { t: "Apologise, ask them to tell you everything, and book time off for the next appointment now.", why: "Owning it and making the next one a priority shows you're in it together." },
            { t: "Promise you'll come to all the rest, then not check the dates.", why: "Promises without a plan are easy to break. Put them in the calendar." }
          ], best: 1 }
      ]
    },
    {
      id: "birth-choices", stage: "expecting", kind: "guide", title: "Birth choices to think about early", emoji: "📝",
      blurb: "Birth plans, classes, pain relief, induction, caesarean, and the decisions right after birth.",
      guidance: [
        "Antenatal classes: book for around 28 weeks, as classes fill up. Hospitals, councils and private groups run them, and partners can go. Medicare doesn't cover them, though some hospitals run free ones.",
        "A birth plan is optional. Write down what matters to you (support people, staying active, pain relief, skin-to-skin, feeding), check it with your midwife, and keep it flexible. Changing your mind is normal.",
        "Pain relief options: moving, massage, heat, a warm shower or bath, TENS, gas (works fast and wears off in about a minute), opioid injections (strong, but can cause drowsiness and nausea), and an epidural (very effective, but you won't be able to move around). About 4 in 5 women use some pain relief medicine.",
        "Induction may be offered when staying pregnant is riskier than giving birth: for example at 41–42 weeks, with high blood pressure or diabetes, if the waters break and labour doesn't start, or if the baby isn't growing well. Methods include a gel or balloon to soften the cervix, breaking the waters, and a drip. You can ask how quickly a decision is needed.",
        "Caesarean: about 2 in 5 babies are born this way, planned or unplanned. Usually one support person can be in theatre (not under general anaesthetic). The partner can do skin-to-skin if the mother can't. Hospital stay is usually 3–5 days; driving may take 2–6 weeks; avoid lifting anything heavier than the baby.",
        "Assisted birth: about 1 in 10 babies are helped out with a vacuum cup or forceps.",
        "Decisions soon after birth, which are good to think through calmly beforehand: skin-to-skin contact; a vitamin K injection (recommended and free; protects against rare but serious bleeding); the first hepatitis B vaccine (free, offered at birth); the newborn bloodspot (heel prick) test within the first 72 hours (free and recommended); and a hearing screen, usually before you go home."
      ],
      partner: ["Go to the classes. Knowing the options makes you a much better advocate on the day.", "Know the birth plan well enough to speak up for it, and well enough to let it go if things change.", "In theatre: sit by her head, talk her through it, and be ready for skin-to-skin."],
      help_when: ["You're anxious or had a difficult birth before: tell your midwife early. Many hospitals offer extra support.", "You're offered an intervention and don't understand why: ask about the benefits, risks and alternatives, and whether there's time to think."],
      links: [
        { t: "Pregnancy, Birth and Baby: making a birth plan", url: "https://www.pregnancybirthbaby.org.au/labour-and-birth/preparing-for-birth/making-a-birth-plan" },
        { t: "Pregnancy, Birth and Baby: pain relief during labour", url: "https://www.pregnancybirthbaby.org.au/labour-and-birth/pain-relief/pain-relief-during-labour" },
        { t: "Pregnancy, Birth and Baby: induced labour", url: "https://www.pregnancybirthbaby.org.au/labour-and-birth/labour-complications/induced-labour" },
        { t: "Pregnancy, Birth and Baby: planned caesarean", url: "https://www.pregnancybirthbaby.org.au/labour-and-birth/caesarean/planned-or-elective-caesarean" },
        { t: "Pregnancy, Birth and Baby: vitamin K at birth", url: "https://www.pregnancybirthbaby.org.au/labour-and-birth/after-birth/vitamin-k-at-birth" },
        { t: "Pregnancy, Birth and Baby: newborn bloodspot test", url: "https://www.pregnancybirthbaby.org.au/labour-and-birth/after-birth/neonatal-screening-test" },
        { t: "Pregnancy, Birth and Baby: antenatal classes", url: "https://www.pregnancybirthbaby.org.au/pregnancy/antenatal-care-and-tests/antenatal-classes" }
      ],
      checked: "Nov 2026",
      tip: "Book your antenatal class this week if you're past 20 weeks.",
      sources: ["Pregnancy, Birth and Baby"]
    },
    {
      id: "feeding-plan", stage: "expecting", kind: "guide", title: "Thinking about feeding before the birth", emoji: "🍼",
      blurb: "Classes, support, and the partner's role.",
      guidance: [
        "If you plan to breastfeed, a class before the birth helps. The Australian Breastfeeding Association runs online and in-person preparation classes.",
        "Know where to get help before you need it: your midwife, a lactation consultant, your child health nurse, and the ABA Breastfeeding Helpline (1800 686 268).",
        "Expressing colostrum before the birth is only for when your midwife or doctor advises it.",
        "Skin-to-skin straight after birth helps breastfeeding get started.",
        "However you feed, feeding your baby is what matters. If breastfeeding isn't possible or isn't your choice, your midwife or child health nurse can show you how to prepare formula safely."
      ],
      partner: ["Go to the class too, so you know what a good latch looks like and when to get help.", "During feeds: bring water and snacks, burp and change the baby, and protect sleep.", "Be the one who calls the helpline when things are hard. Asking for help early makes a big difference."],
      help_when: ["Feeding is painful, the baby isn't having enough wet nappies, or you're worried about weight: call your midwife, child health nurse or the ABA helpline straight away."],
      links: [
        { t: "Australian Breastfeeding Association: pregnancy", url: "https://www.breastfeeding.asn.au/resources/pregnancy" },
        { t: "Australian Breastfeeding Association", url: "https://www.breastfeeding.asn.au/" }
      ],
      checked: "Nov 2026",
      tip: "Save the ABA helpline (1800 686 268) in both phones.",
      sources: ["Australian Breastfeeding Association", "Pregnancy, Birth and Baby"]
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
      id: "gear-home", stage: "expecting", kind: "guide", title: "Getting the home and gear ready", emoji: "🧸",
      blurb: "What's safe to sleep in, what to skip, and second-hand checks.",
      guidance: [
        "Safest places for a baby to sleep: a household cot, a folding (portable) cot, or a bassinet or cradle. Always on their back, on a flat, firm, level surface, with head and face uncovered, and nothing else in the cot.",
        "Not safe for sleep: anything inclined or propped (car seats, bouncers, rockers, swings, prams, slings, hammocks, baby bean bags). If the baby falls asleep in one, move them to their cot. In Australia, 151 babies died in inclined or propped products between 2001 and 2021.",
        "Skip these products for sleep: anti-roll pillows, sleep positioners, nests and loungers, sleep comforters, soft toys, and weighted blankets, sleep bags or swaddles.",
        "Cots and portable cots sold in Australia must meet mandatory safety standards. For portable cots, use only the mattress that came with it, add no extra padding, and use them for occasional sleeps, not every night.",
        "Second-hand: check cots and car seats carefully (missing parts, damage, the standards label, the age of a car seat), and check for recalls before buying or accepting anything.",
        "Car seat: rear-facing, fitted before the birth (see Getting ready for the birth). If you are unsure, have it checked by an authorised restraint fitter.",
        "Start baby-proofing early: anchor furniture and TVs to the wall, keep button batteries and laundry capsules locked away, and never leave the baby alone with a pet."
      ],
      partner: ["Own the gear: research it, build the cot, fit the car seat and check the recalls list.", "Resist the 'must-have' lists. Babies need a safe sleep space, a car seat, clothes, nappies and feeding supplies. Most of the rest is optional."],
      help_when: ["You're not sure whether a product is safe for sleep: check Red Nose or the ACCC guide, or call the Red Nose Safe Sleep Advice Line (1300 998 698).", "A child may have swallowed a button battery: go to hospital immediately, or call the Poisons Information Centre on 13 11 26."],
      links: [
        { t: "ACCC Product Safety: products that are safe for baby to sleep in", url: "https://www.productsafety.gov.au/consumers/keep-baby-safe/settle-baby-to-sleep-safely/products-that-are-safe-for-baby-to-sleep-in-guide" },
        { t: "ACCC Product Safety: keep baby safe", url: "https://www.productsafety.gov.au/consumers/keep-baby-safe" },
        { t: "ACCC Product Safety: recalls", url: "https://www.productsafety.gov.au/recalls" },
        { t: "Red Nose: portable and folding cots", url: "https://rednose.org.au/safe-sleep-and-safer-pregnancy/newborn-to-1-year/portable-and-folding-cots/" },
        { t: "Red Nose: bouncers and swings", url: "https://rednose.org.au/safe-sleep-and-safer-pregnancy/newborn-to-1-year/bouncers-and-swings/" },
        { t: "Kidsafe: home safety", url: "https://kidsafe.com.au/home-safety/" }
      ],
      checked: "Nov 2026",
      tip: "Before buying anything second-hand, search the product name on the ACCC recalls site.",
      sources: ["ACCC Product Safety", "Red Nose", "Kidsafe"]
    },
    {
      id: "siblings-ready", stage: "expecting", title: "Getting your other kids ready", emoji: "👧",
      blurb: "Helping older children get ready for a new brother or sister.",
      going_on: "Older children are often excited and anxious at the same time. They'll have to share your love and attention, and a toddler especially can feel pushed out of the spotlight. Some regress (wanting a bottle, toileting accidents) once the baby comes. That's normal and passes.",
      say: ["\"The baby will come after Nana's birthday.\"", "\"You'll always be my special big kid.\"", "\"Babies mostly sleep, cry and feed. They can't play yet.\""],
      avoid: ["Big changes (toilet training, moving to a bed) right before the birth", "Promising a playmate straight away", "Telling them off for mixed feelings"],
      steps: ["Start talking about the baby 3–4 months before the birth. Link the timing to an event they understand.", "Read books about babies, and look at photos of them as a baby.", "Let them feel kicks, and maybe come to an appointment to hear the heartbeat.", "Involve them: getting the room ready, choosing a toy for the baby.", "Make changes like toilet training or a big bed well before the birth, or leave them until well after.", "Plan who will look after them during the birth, and practise sleepovers with that person.", "After the birth, keep one-on-one time with them every day."],
      why: "Preparation, communication and plenty of understanding help children feel the change is about the whole family, not just the baby.",
      tip: "Get out your older child's baby photos and look through them together.",
      sources: ["Raising Children Network"],
      scenarios: [
        { q: "Your 3-year-old says, \"I don't want a baby. Send it back.\"",
          options: [
            { t: "\"That's not a nice thing to say about your brother.\"", why: "It shames a normal feeling, so they learn to hide it rather than work through it." },
            { t: "\"It's a big change, isn't it? It's okay to feel cross. You'll always be my special big kid.\"", why: "Naming and accepting the feeling, and reassuring them, helps them adjust." },
            { t: "\"The baby's coming whether you like it or not.\"", why: "True, but it doesn't help with the worry underneath." }
          ], best: 1 },
        { q: "Your toddler is nearly ready to move from the cot to a bed. The baby's due in 3 weeks and you need the cot.",
          options: [
            { t: "Move them to the bed the week before the birth.", why: "Big changes right before the birth can feel like being pushed out for the baby." },
            { t: "Borrow or buy a second cot or bassinet for the baby, and make the move well after the birth.", why: "Making changes well before or well after the birth avoids linking them to the new baby." },
            { t: "Move them the day the baby comes home, as a 'big kid' treat.", why: "They'll likely connect losing the cot with the baby arriving." }
          ], best: 1 },
        { q: "Your 5-year-old asks how the baby got in your tummy and how it will get out.",
          options: [
            { t: "\"You're too young to know that.\"", why: "It makes the topic feel secret or shameful. Simple, honest answers are better." },
            { t: "Give a simple, honest, age-appropriate answer, and let their questions lead.", why: "Short, accurate answers build trust and make later conversations easier. See the Hard conversations card." },
            { t: "Make up a story about storks.", why: "They'll find out the truth later, and it can affect their trust in what you tell them." }
          ], best: 1 }
      ]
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
          ], best: 1 },
        { q: "Your partner keeps saying they're worried they'll parent like their own dad, who was harsh and distant.",
          options: [
            { t: "\"You're nothing like him. Stop worrying.\"", why: "Reassuring, but it shuts the conversation down. The worry is a sign they care." },
            { t: "\"What would you want to do differently? Let's talk about the kind of parents we want to be.\"", why: "Making sense of your own childhood is one of the best predictors of parenting differently. Talking it through helps." },
            { t: "Change the subject to something more cheerful.", why: "Avoiding it leaves the fear unspoken. These conversations are worth having before the baby comes." }
          ], best: 1 }
      ]
    },

    {
      id: "different-paths", stage: "expecting", kind: "guide", title: "Different ways of becoming a family", emoji: "🌈",
      blurb: "Adoption, surrogacy, donor conception, rainbow families and solo parents.",
      guidance: [
        "Families are made in many ways, and everything in this app applies whichever way you got here. The partner cards work for any couple, and most advice works just as well for solo parents.",
        "Adoption: you can adopt within Australia or from overseas (intercountry). It's often long and can be costly, and each state and territory has its own rules and agencies.",
        "Surrogacy: in Australia it's illegal to pay a surrogate, though intended parents can cover pregnancy-related costs. Each state has its own laws, so get legal advice before starting, and counselling is important for everyone involved.",
        "Donor conception and fertility treatment: see the Trying for a baby stage, especially Fertility treatment: the basics.",
        "Parental Leave Pay can also be paid to adoptive parents and to the intended parents in a surrogacy arrangement (see Money, leave and work)."
      ],
      partner: ["Wherever you started, find others on the same path: parent groups, online communities, your clinic or agency."],
      help_when: ["You're going through adoption or surrogacy: get advice from your state's adoption authority or a family lawyer before you commit."],
      links: [
        { t: "Pregnancy, Birth and Baby: how does adoption work?", url: "https://www.pregnancybirthbaby.org.au/parenting-and-family/adoption-and-surrogacy/how-does-adoption-work" },
        { t: "Pregnancy, Birth and Baby: surrogacy", url: "https://www.pregnancybirthbaby.org.au/parenting-and-family/adoption-and-surrogacy/surrogacy" },
        { t: "Pregnancy, Birth and Baby: same-sex parents", url: "https://www.pregnancybirthbaby.org.au/parenting-and-family/relationships-and-support/same-sex-parents" },
        { t: "Pregnancy, Birth and Baby: single parenting", url: "https://www.pregnancybirthbaby.org.au/parenting-and-family/relationships-and-support/single-parenting" }
      ],
      checked: "Nov 2026",
      tip: "Find one local or online group of parents who became a family the same way you are.",
      sources: ["Pregnancy, Birth and Baby", "Services Australia"]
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
      id: "first-days", stage: "newborn", kind: "guide", title: "The first days: feeds, nappies and jaundice", emoji: "🌅",
      blurb: "What's normal in the first week, and what isn't.",
      guidance: [
        "Feeds: newborns feed often, about 8–12 or more times in 24 hours, sometimes hourly at first and through the night. Their tummies are tiny: colostrum, the thick yellow first milk, comes in small amounts that are just right.",
        "Feed on cues, before crying: early cues are stirring, turning the head, opening the mouth and rooting. Crying is a late cue, and a crying baby is harder to feed.",
        "Milk 'comes in' around day 3–5. Breasts may feel full and heavy; frequent feeds help.",
        "Wet nappies: at least 1 on day 1, 2 on day 2, 3 on day 3, 4 on day 4, then at least 5–6 heavy wet nappies every day from day 5. Pale wee is good; dark, strong-smelling wee can mean not enough milk.",
        "Poo: the first poos (meconium) are black and sticky, then greenish-brown, then mustard yellow by about day 5. In the first 6 weeks, most breastfed babies poo at least 3 times a day.",
        "Losing a little weight after birth is normal. Your midwife or child health nurse will weigh the baby and check they're gaining again.",
        "Jaundice (yellow skin and eyes) is common: more than half of full-term babies get it, usually from day 2–4, fading by 1–2 weeks. Frequent feeds help.",
        "Hospital checks before you go home include the heel prick test, the hearing screen and a full baby check. Your child health nurse will visit or see you in the first couple of weeks."
      ],
      partner: ["Keep a simple log of feeds and wet and dirty nappies for the first week. Midwives will ask.", "Bring the baby to feeds, do the nappies and settling, and keep water and snacks within reach."],
      help_when: [
        "Jaundice in the first 24 hours, or jaundice with a fever, pale poo or dark wee: go to hospital or call 000.",
        "Jaundice that spreads down the body, gets worse after a week or hasn't gone after 2 weeks: see a doctor or child health nurse the same day.",
        "Fewer wet nappies than expected, a rusty orange stain in the nappy after day 4, no poo for a day, or the baby is too sleepy to feed: call your midwife, child health nurse or GP the same day.",
        "Fever of 38°C or more in a baby under 3 months: go to the emergency department straight away."
      ],
      links: [
        { t: "Australian Breastfeeding Association: feeds and nappies in the first week", url: "https://www.breastfeeding.asn.au/resources/feeds-and-nappies-first-week" },
        { t: "Pregnancy, Birth and Baby: your baby's first 24 hours", url: "https://www.pregnancybirthbaby.org.au/labour-and-birth/after-birth/babys-first-24-hours" },
        { t: "Pregnancy, Birth and Baby: poos and wees", url: "https://www.pregnancybirthbaby.org.au/babies/daily-care/poos-and-wees" },
        { t: "Pregnancy, Birth and Baby: jaundice in babies", url: "https://www.pregnancybirthbaby.org.au/babies/health-and-wellbeing/jaundice-in-babies" }
      ],
      checked: "Dec 2026",
      tip: "Stick a feeds and nappies tally on the fridge for the first week.",
      sources: ["Australian Breastfeeding Association", "Pregnancy, Birth and Baby", "Queensland Clinical Guidelines"]
    },
    {
      id: "breastfeeding-early", stage: "newborn", kind: "guide", title: "Breastfeeding: the first weeks", emoji: "🤱",
      blurb: "Attachment, cluster feeding, sore nipples, mastitis, and getting enough.",
      guidance: [
        "Good attachment: baby's head, shoulders and back in a straight line, nose and mouth level with the nipple, mouth wide open with plenty of breast in. Feeding shouldn't keep hurting. Pain that continues usually means the attachment needs adjusting.",
        "Cluster feeding (lots of short feeds close together, often in the evening or during growth spurts) is normal and helps build supply.",
        "Supply builds with frequent feeds and skin-to-skin. Topping up with formula without advice can make supply harder to build.",
        "Signs baby is getting enough: 5–6 or more heavy wet nappies a day, regular poos, steady weight gain, and periods of being alert and content.",
        "Engorgement (hard, full breasts around day 3–5): feed often; cold packs between feeds can help. It usually settles.",
        "Mastitis: a sore, hard, red area on the breast, often with flu-like symptoms. Keep breastfeeding and see a health professional promptly.",
        "Cracked or bleeding nipples are usually an attachment problem: get help early from your midwife, child health nurse or a lactation consultant."
      ],
      partner: ["Learn what good attachment looks like so you can help at 3am.", "Protect her rest: take the baby between feeds, handle visitors, keep the house running.", "Be the one to call for help when feeding is hard. Early help makes a big difference."],
      help_when: ["Ongoing nipple pain, a red painful area with fever, or worries about weight or wet nappies: call your midwife, child health nurse, GP or the ABA Breastfeeding Helpline (1800 686 268).", "You feel unwell with a high fever: see a doctor the same day."],
      links: [
        { t: "Pregnancy, Birth and Baby: breastfeeding your baby", url: "https://www.pregnancybirthbaby.org.au/babies/feeding-and-nutrition/breastfeeding-your-baby" },
        { t: "Pregnancy, Birth and Baby: common breastfeeding problems", url: "https://www.pregnancybirthbaby.org.au/womens-health/postnatal-health/common-breastfeeding-problems" },
        { t: "Australian Breastfeeding Association: the first week", url: "https://www.breastfeeding.asn.au/resources/first-week" }
      ],
      checked: "Nov 2026",
      tip: "Find your nearest Australian Breastfeeding Association group or lactation clinic before you need it.",
      sources: ["Pregnancy, Birth and Baby", "Australian Breastfeeding Association"]
    },
    {
      id: "formula-feeding", stage: "newborn", kind: "guide", title: "Bottle and formula feeding safely", emoji: "🍶",
      blurb: "Choosing, making up, storing and giving formula.",
      guidance: [
        "Use a standard infant formula (usually cow's-milk based) until 12 months. 'Follow-on' formula from 6 months is optional. Use soy or special formulas only on professional advice. Cow's milk isn't suitable as a main drink before 12 months.",
        "Making a bottle: boil fresh tap water and let it cool to lukewarm. Pour the water into a clean, sterilised bottle first, then add powder with the scoop from that tin: loose, level, not packed. Shake well and test a few drops on your wrist.",
        "Always follow the tin exactly: too weak can affect growth; too strong can cause constipation and other problems.",
        "Never microwave a bottle (it heats unevenly). Warm it in a jug of hot water or a bottle warmer.",
        "Throw away any formula left in the bottle after a feed, and anything not used within 1 hour. Boiled, cooled water can be kept sealed in the back of the fridge for up to 24 hours.",
        "Wash and sterilise bottles and teats until your baby is 12 months old.",
        "How much: as a rough guide, about 150 mL per kg of body weight a day from 5 days to 3 months, less per kg as they grow. Babies vary, so follow their hunger cues and your child health nurse's advice.",
        "Paced feeding: hold baby fairly upright, use a slow-flow teat, let them pause, and never prop a bottle."
      ],
      partner: ["Own the bottle station: washing, sterilising and making up feeds.", "Do some night feeds so each of you gets a longer sleep."],
      help_when: ["Your baby isn't gaining weight, has fewer than 6 wet nappies a day, vomits forcefully, or has blood in their poo: see your GP or child health nurse.", "You're thinking of switching formulas because of symptoms: talk to your GP or child health nurse first."],
      links: [
        { t: "Pregnancy, Birth and Baby: feeding your baby with formula", url: "https://www.pregnancybirthbaby.org.au/babies/feeding-and-nutrition/feeding-your-baby-with-formula" },
        { t: "Pregnancy, Birth and Baby: cleaning and sterilising bottles", url: "https://www.pregnancybirthbaby.org.au/babies/feeding-and-nutrition/cleaning-and-sterilising-baby-bottles" }
      ],
      checked: "Nov 2026",
      tip: "Write the scoops-to-water ratio from your tin on a sticky note by the kettle.",
      sources: ["Pregnancy, Birth and Baby", "NHMRC Infant Feeding Guidelines (via PBB)"]
    },
    {
      id: "newborn-care", stage: "newborn", kind: "guide", title: "Baths, cord, nappies and spit-up", emoji: "🛁",
      blurb: "Everyday newborn care, and when spit-up or a rash needs a doctor.",
      guidance: [
        "Baths: 2–3 a week is plenty. Use warm water (around 37°C; test with your wrist or elbow), support the head, and never leave the baby alone in the bath, even briefly. Set hot water to come out at no more than 50°C.",
        "Umbilical cord: the stump usually falls off within 1–2 weeks. Keep it clean and dry with water and cotton pads (no creams or antiseptics), fold the nappy below it, and never pull it off.",
        "Nappy rash comes from damp or dirty skin. Change nappies often, clean gently, let the skin air-dry when you can. See a doctor if it doesn't improve.",
        "Spit-up is common and normal. A 'happy spitter' who is feeding well and gaining weight doesn't need treatment, and most grow out of it by 12–18 months.",
        "Burping is optional: there's no evidence it reduces crying, but it doesn't hurt. Spit-up with burps is normal.",
        "Crying usually peaks around 6–8 weeks and settles by about 4 months (see Crying and settling)."
      ],
      partner: ["Make bath time your job. It's a great way to bond.", "Keep a nappy kit stocked in two places (the change table and a bag)."],
      help_when: [
        "Redness, swelling, a bad smell or discharge around the cord: see your GP or child health nurse.",
        "Green, yellow or bloody vomit, or a swollen, hard tummy: go to the emergency department now.",
        "Forceful (projectile) vomiting, blood in the poo or refusing feeds: see a doctor today. Slow weight gain: see your GP or nurse.",
        "Never shake a baby. If a baby has been shaken, call 000."
      ],
      links: [
        { t: "Pregnancy, Birth and Baby: washing your baby", url: "https://www.pregnancybirthbaby.org.au/babies/daily-care/washing-your-baby" },
        { t: "Pregnancy, Birth and Baby: umbilical cord care", url: "https://www.pregnancybirthbaby.org.au/babies/daily-care/umbilical-care" },
        { t: "Pregnancy, Birth and Baby: nappy rash", url: "https://www.pregnancybirthbaby.org.au/babies/health-and-wellbeing/nappy-rash" },
        { t: "Pregnancy, Birth and Baby: spitting up", url: "https://www.pregnancybirthbaby.org.au/babies/daily-care/spitting-up-in-babies" }
      ],
      checked: "Nov 2026",
      tip: "Check your hot water system's temperature setting this week.",
      sources: ["Pregnancy, Birth and Baby", "Royal Children's Hospital Melbourne"]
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
          ], best: 1 },
        { q: "Your 7-week-old has cried every evening for weeks. A relative says you're spoiling her by picking her up.",
          options: [
            { t: "Stop picking her up so she learns to settle.", why: "Young babies can't be spoiled. Responding builds security." },
            { t: "Keep comforting her, remind yourself the crying peak usually passes by 3–4 months, and share the evenings with your partner.", why: "Responsive comfort is right for young babies, and sharing the load protects you." },
            { t: "Try a new settling method every night until one works.", why: "Constant changes can make it harder. Consistency helps." }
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
          ], best: 1 },
        { q: "Three weeks in, your partner says she feels like she's doing everything and you're 'helping'.",
          options: [
            { t: "Point out everything you've done this week.", why: "Keeping score turns it into a contest. Hear what she's saying first." },
            { t: "Ask which whole jobs you can own completely (nights, baths, meals, shopping), and take them over without being asked.", why: "Owning tasks, not 'helping', shares the mental load as well as the work." },
            { t: "Tell her you're tired too because of work.", why: "Probably true, but it doesn't solve the imbalance she's describing." }
          ], best: 1 }
      ]
    },

    {
      id: "unwell-newborn", stage: "newborn", kind: "guide", title: "When your newborn is unwell", emoji: "🌡️",
      blurb: "Fever under 3 months, signs of serious illness, and medicines.",
      guidance: [
        "A fever is a temperature of 38°C or more. In a baby under 3 months, any fever needs to be checked by a doctor straight away: go to the emergency department.",
        "Take the temperature under the arm with a digital thermometer. Forehead strips and dummy thermometers aren't reliable, and ear thermometers aren't recommended for young babies.",
        "Young babies can get sick quickly, so trust your instincts. If your baby seems unwell, get them checked, even if there's no fever.",
        "Signs a baby needs to see a doctor urgently: floppy or very drowsy, not feeding well, fewer than 4 wet nappies in 24 hours, a high-pitched cry, or repeated vomiting.",
        "Medicines: don't give any medicine to a baby under 1 month without talking to a doctor. Paracetamol can be used from 1 month, dosed by weight, using the syringe that comes with it. Ibuprofen isn't for babies under 3 months. Never give aspirin.",
        "Treat the baby, not the number: if your baby is comfortable and feeding, you don't need to bring a temperature down. Never use a cold bath or shower to cool a baby."
      ],
      partner: ["Save the nearest children's emergency department and healthdirect (1800 022 222) in your phone.", "Whoever takes the baby to hospital: bring the child health record and a list of feeds, nappies and any medicines given."],
      help_when: [
        "Call 000 if your baby: is struggling to breathe or breathing with pauses; has blue or very pale lips or skin; can't be woken or is unresponsive; has a seizure; or has a purple or red rash that doesn't fade when you press on it.",
        "Go to the emergency department now for: a fever of 38°C or more under 3 months, green, yellow or bloody vomit, signs of dehydration, or a baby who is getting sicker quickly.",
        "Not sure? Call healthdirect (1800 022 222, 24/7) or Pregnancy, Birth and Baby (1800 882 436)."
      ],
      links: [
        { t: "Pregnancy, Birth and Baby: fever in babies", url: "https://www.pregnancybirthbaby.org.au/babies/health-and-wellbeing/fever-in-babies" },
        { t: "Pregnancy, Birth and Baby: how to tell if your child is sick", url: "https://www.pregnancybirthbaby.org.au/children/health-and-wellbeing/how-to-tell-if-your-child-is-sick" },
        { t: "RCH Kids Health Info: fever", url: "https://www.rch.org.au/kidsinfo/fact_sheets/Fever_in_children/" },
        { t: "Pregnancy, Birth and Baby: medicines for babies and children", url: "https://www.pregnancybirthbaby.org.au/babies/health-and-wellbeing/medicines-for-babies-and-children" }
      ],
      checked: "Nov 2026",
      tip: "Buy a digital thermometer and write your baby's latest weight inside the medicine cupboard.",
      sources: ["Pregnancy, Birth and Baby", "Royal Children's Hospital Melbourne", "Sydney Children's Hospitals Network"]
    },
    {
      id: "birth-recovery", stage: "newborn", kind: "guide", title: "Recovering from the birth", emoji: "🩹",
      blurb: "Bleeding, stitches, caesarean healing, pelvic floor, the 6-week check and contraception.",
      guidance: [
        "Bleeding (lochia) is heaviest in the first few days, then gets lighter and changes from red to brown to creamy over several weeks. It can last up to 6 weeks.",
        "Stitches and soreness: ice packs, pain relief, lying down to take pressure off, and plain warm water to wash, patting dry. Stitches usually dissolve in 1–2 weeks. Drink plenty of water and eat fibre so you don't strain on the toilet.",
        "Afterpains (period-like cramps as the uterus shrinks) are common, especially while breastfeeding and after second or later babies. A warm pack and pain relief help.",
        "After a caesarean: keep the wound clean and dry, pat it dry after a shower, wear loose clothes, lift nothing heavier than the baby, and expect wound soreness to ease over 3–6 months. Driving may take 2–6 weeks.",
        "Pelvic floor: about 1 in 3 women leak urine after having a baby. Start gentle pelvic floor exercises as soon as you're comfortable. If leaking or a heavy, dragging feeling lasts beyond about 6 months, see your GP or a women's health physiotherapist. It's treatable.",
        "6-week check: your own check-up (often alongside the baby's) covers healing, bleeding, blood pressure, bladder and bowel, mood, sex and contraception.",
        "Contraception: you can get pregnant from about 3 weeks after birth, before your first period and even while breastfeeding. Use contraception from 21 days if you don't want to get pregnant. Breastfeeding alone isn't reliable.",
        "Sex: there's no set time. Many doctors suggest waiting 4–6 weeks, and until you've healed and feel ready. Dryness is common, especially while breastfeeding; lubricant helps."
      ],
      partner: ["Take over lifting, carrying, housework and nights as much as you can, especially after a caesarean.", "Sex can wait. Ask, don't assume, and keep being close in other ways.", "Know the warning signs below, because she may not notice them herself when she's exhausted."],
      help_when: [
        "Call 000 if she gave birth in the last 24 hours and is bleeding heavily, or at any time if she's bleeding heavily and feels faint, dizzy, clammy, breathless or has a racing heart.",
        "Go to emergency or call the hospital straight away for: soaking a pad every hour or two, large clots, a sudden increase in bright red bleeding, or chest pain or trouble breathing.",
        "Contact a doctor or midwife straight away for: a fever (37.5–38°C or more) or chills, bad-smelling blood loss or discharge, worsening tummy pain, pain, swelling or redness in one leg, a severe headache, blurred vision, a red or oozing wound, or a hard, painful lump in the breast with fever."
      ],
      links: [
        { t: "Pregnancy, Birth and Baby: your first few days after birth", url: "https://www.pregnancybirthbaby.org.au/labour-and-birth/after-birth/your-first-few-days-after-giving-birth" },
        { t: "Pregnancy, Birth and Baby: postpartum haemorrhage", url: "https://www.pregnancybirthbaby.org.au/womens-health/postnatal-health/postpartum-haemorrhage" },
        { t: "Pregnancy, Birth and Baby: recovery after a caesarean", url: "https://www.pregnancybirthbaby.org.au/labour-and-birth/caesarean/recovery-after-a-caesarean" },
        { t: "Pregnancy, Birth and Baby: bladder weakness after birth", url: "https://www.pregnancybirthbaby.org.au/womens-health/postnatal-health/bladder-weakness-after-birth" },
        { t: "Pregnancy, Birth and Baby: the 6-week postnatal check", url: "https://www.pregnancybirthbaby.org.au/womens-health/postnatal-health/6-week-postnatal-check" },
        { t: "Pregnancy, Birth and Baby: sex and intimacy after a baby", url: "https://www.pregnancybirthbaby.org.au/womens-health/wellbeing-and-lifestyle/sex-and-intimacy-after-having-a-baby" }
      ],
      checked: "Nov 2026",
      tip: "Book your own 6-week check now, at the same time as the baby's.",
      sources: ["Pregnancy, Birth and Baby", "Continence Foundation of Australia (Pelvic Floor First)"]
    },
    {
      id: "postnatal-mental-health", stage: "newborn", kind: "guide", title: "Baby blues, postnatal depression and anxiety", emoji: "💙",
      blurb: "What's normal, what isn't, and getting help, for mums, dads and partners.",
      guidance: [
        "Baby blues: about 4 in 5 new mothers have mood swings, tears, anxiety or trouble sleeping in the first week, often around day 3–5. They pass on their own, usually within about 10 days.",
        "Postnatal depression: low mood, feeling numb or hopeless, losing interest, changes to sleep and appetite, feeling worthless, or thoughts of harming yourself or the baby, lasting 2 weeks or more. It affects about 1 in 7 mothers in the first year, and up to 1 in 10 fathers and partners.",
        "Postnatal anxiety often comes with depression or on its own: constant worry, racing thoughts, feeling on edge, panic attacks.",
        "Partners and dads can show it differently: irritability, anger, working longer hours, drinking more, or withdrawing.",
        "Postnatal psychosis is rare (about 1–2 in 1,000) and usually starts in the first 4 weeks: sudden changes in mood or energy, confusion, strange beliefs, not sleeping. It's a medical emergency.",
        "Birth trauma: up to 1 in 3 people find their birth traumatic in some way, partners included. You can ask the hospital for a debrief, even weeks later, and talk to your GP.",
        "Screening is routine: your midwife, GP or child health nurse should ask everyone a short set of mood questions (usually the Edinburgh scale) early in pregnancy, again later in pregnancy, and 6–12 weeks after the birth. Partners should be offered it too, in pregnancy and from 3–6 months after the birth. Answer honestly; it's there to catch problems early. Don't wait for a check if you're struggling: see the help below.",
        "It's common, it's not your fault, and treatment works: talking therapy, support, and sometimes medication. Your GP is a good place to start."
      ],
      partner: ["Check in every few days: \"How are you really going?\" Then listen.", "Watch for changes lasting 2 weeks in each other, and offer to book the GP or make the call together.", "Look after your own mental health too. Up to 1 in 10 dads struggle."],
      help_when: [
        "Thoughts of harming yourself or the baby, or signs of psychosis: call 000 or go to the emergency department. Lifeline: 13 11 14 (24/7).",
        "Symptoms lasting 2 weeks or more: see your GP, or call the PANDA National Helpline (1300 726 306) or Gidget Foundation (1300 851 758).",
        "A difficult birth that keeps coming back to you: talk to your GP or midwife, or the Australasian Birth Trauma Association."
      ],
      links: [
        { t: "Pregnancy, Birth and Baby: baby blues", url: "https://www.pregnancybirthbaby.org.au/womens-health/mental-health/baby-blues" },
        { t: "Pregnancy, Birth and Baby: postnatal depression", url: "https://www.pregnancybirthbaby.org.au/womens-health/mental-health/postnatal-depression" },
        { t: "PANDA: postnatal psychosis", url: "https://www.panda.org.au/get-support/support-postnatal-psychosis" },
        { t: "Pregnancy, Birth and Baby: birth trauma", url: "https://www.pregnancybirthbaby.org.au/womens-health/mental-health/birth-trauma-emotional" },
        { t: "PANDA", url: "https://panda.org.au/" }
      ],
      checked: "Dec 2026",
      tip: "Put PANDA (1300 726 306) in both phones, and agree to tell each other if either of you is struggling.",
      sources: ["Pregnancy, Birth and Baby", "healthdirect", "PANDA", "COPE Perinatal Mental Health Guideline (2023)"]
    },
    {
      id: "paperwork", stage: "newborn", kind: "guide", title: "Paperwork after the birth", emoji: "🗂️",
      blurb: "Birth registration, Medicare, payments and the health record.",
      guidance: [
        "Register the birth with your state or territory's Births, Deaths and Marriages registry. Do it soon: there's a time limit (often 60 days; check your state). The hospital gives you the forms in a Parent Pack. You'll need the registration for the birth certificate and Parental Leave Pay.",
        "Medicare: complete the Newborn Child Declaration from the Parent Pack (a midwife or doctor signs the back). It enrols the baby in Medicare and adds them to the Australian Immunisation Register. You can do it until their first birthday, but sooner is better. The card arrives in about 3–4 weeks.",
        "Parental Leave Pay: if you claimed before the birth, send proof of birth through myGov to start payments.",
        "Family Tax Benefit and other family payments: check what you're eligible for in the same myGov claim.",
        "Child health record: you'll get a personal health record book (the 'blue book' in NSW; names vary by state). Bring it to every check-up and vaccination.",
        "Add the baby to your private health insurance if you have it, and update your will and life insurance."
      ],
      partner: ["Take this list on as your job in the first two weeks.", "Make a 'baby documents' folder, paper or digital."],
      help_when: ["You're having trouble with payments or enrolment: call Services Australia's families line, or ask your hospital's social worker."],
      links: [
        { t: "Pregnancy, Birth and Baby: adding your newborn to Medicare", url: "https://www.pregnancybirthbaby.org.au/healthcare-and-services/medicare-insurance-and-digital-services/adding-your-newborn-to-medicare" },
        { t: "Services Australia: how to claim Parental Leave Pay", url: "https://www.servicesaustralia.gov.au/how-to-claim-parental-leave-pay" }
      ],
      checked: "Nov 2026",
      tip: "Send off the birth registration and Medicare forms this week.",
      sources: ["Pregnancy, Birth and Baby", "Services Australia"]
    },
    {
      id: "nights", stage: "newborn", title: "Getting through the nights", emoji: "🌜",
      blurb: "Night feeds, shifts, and staying safe when you're exhausted.",
      going_on: "Newborns wake every 1–3 hours, day and night, and that's normal: their tummies are small and they don't have a body clock yet. The aim for now isn't a baby who sleeps through. It's two parents who each get enough sleep to cope, and a baby who sleeps safely.",
      say: ["\"You take 8 till 1, I'll take 1 till 6.\"", "\"I'm so tired I'm nodding off. Can you take her?\"", "\"Night feeds are quiet and boring. Day is for playing.\""],
      avoid: ["Feeding on the couch or in an armchair when you might fall asleep", "Bright lights, screens and chatting during night feeds", "Both parents being up for every waking"],
      steps: ["Split the night into shifts so each of you gets one block of 4–5 hours' sleep. If breastfeeding, the partner can do the settling, nappy and a bottle of expressed milk if you use one.", "Keep nights dull: dim light, quiet voice, change the nappy only if needed, then straight back to bed.", "Newborns grunt, squeak and wriggle in light sleep. If they aren't crying and no feed is due, wait a moment before you pick them up, as they may settle again. Grunting with every breath, working hard to breathe, or blue lips is different: call 000.", "Make days brighter: daylight, outings and play help the body clock develop over the first few months.", "If you might fall asleep while feeding, feed in bed rather than on a sofa: remove pillows and bedding near the baby and put them back in their own cot afterwards. Falling asleep with a baby on a sofa or armchair is very dangerous.", "Sleep when you can during the day, and say yes to help: someone else holding the baby while you nap.", "If exhaustion is making you feel hopeless or unsafe, tell your partner, GP or child health nurse. Residential and day-stay early parenting services (like Tresillian or Karitane) can help."],
      why: "Shared shifts protect each parent's sleep, which protects mood and patience. Dim, boring nights and bright days help babies develop their body clock.",
      tip: "Tonight, agree who takes which shift, and set an alarm so the handover happens.",
      sources: ["Red Nose", "Pregnancy, Birth and Baby", "Tresillian", "NHS", "HealthyChildren.org (AAP)", "Podcast: Maggie Dent"],
      scenarios: [
        { q: "It's 3am. You're feeding the baby on the couch and can feel yourself drifting off.",
          options: [
            { t: "Prop yourself up with cushions and push on.", why: "Falling asleep with a baby on a sofa is one of the most dangerous sleep situations." },
            { t: "Wake your partner to take over, or move to bed with pillows and bedding away from the baby, then put the baby back in the cot.", why: "It keeps the baby safe if you do nod off, and shares the load." },
            { t: "Put the baby on the couch next to you so you can both rest.", why: "Sofas are unsafe sleep places for babies: they can slip into gaps or be rolled on." }
          ], best: 1 },
        { q: "You're both up for every waking and you're both falling apart.",
          options: [
            { t: "Keep doing it together; it's only fair.", why: "Two exhausted parents is worse than one rested parent and one on duty." },
            { t: "Agree on shifts so each of you gets one long stretch of sleep, and swap nights if needed.", why: "Shifts protect sleep, mood and patience for both of you." },
            { t: "One parent does every night so the other can work.", why: "That parent will burn out fast. Share the nights, even if unevenly." }
          ], best: 1 },
        { q: "Your 3-week-old is wide awake and alert at 2am and you want to play to tire her out.",
          options: [
            { t: "Turn on the lights and play until she's tired.", why: "Stimulation at night makes it harder for babies to learn the difference between day and night." },
            { t: "Keep the lights low and your voice quiet, feed or cuddle her, and put her back down drowsy.", why: "Dull nights and bright days help her body clock develop." },
            { t: "Leave her to cry so she learns it's night time.", why: "Newborns need comfort; they can't learn to settle on their own yet." }
          ], best: 1 }
      ]
    },
    {
      id: "partner-bonding", stage: "newborn", title: "Bonding as the non-birthing parent", emoji: "👨‍🍼",
      blurb: "Finding your own way to connect with your baby.",
      going_on: "Many non-birthing parents feel unsure or left out in the early weeks, especially if the baby is breastfed and seems to want only Mum. Bonding is built through everyday care, and the more hands-on time you get, the more confident you'll feel.",
      say: ["\"I've got her. Go have a shower.\"", "\"Hey little one, it's your dad.\"", "\"Can you show me how you do that, then let me try my way?\""],
      avoid: ["Waiting until the baby is 'more interesting'", "Handing the baby back at the first cry", "Leaving all the care to the parent who's at home"],
      steps: ["Skin-to-skin: shirt off, baby in just a nappy on your chest, a blanket over you both.", "Take whole jobs: bath time, the evening settle, the morning nappy and cuddle.", "Wear the baby in a carrier for walks (following safe carrier rules).", "Talk, sing and narrate what you're doing. Your voice is already familiar from the womb.", "Have regular solo time with the baby, so you find your own way of doing things.", "Use your paid parental leave days, and any flexible work you can get."],
      why: "Hands-on care builds confidence and connection, and babies form strong attachments to more than one caregiver. Involved partners also lower the load on the birth parent.",
      tip: "Do skin-to-skin for 20 minutes today.",
      sources: ["Raising Children Network", "Pregnancy, Birth and Baby", "Downey, So You're Going to Be a Dad", "Podcast: How Other Dads Dad"],
      scenarios: [
        { q: "Your 4-week-old cries when you hold her and stops as soon as Mum takes her.",
          options: [
            { t: "Hand her back every time; she just prefers Mum.", why: "It stops you building your own confidence and connection." },
            { t: "Keep at it: walk, sway, sing, and give it time. Have Mum leave the room for a while so you can find your own way.", why: "Babies settle with you the more practice you both get." },
            { t: "Wait until she's older and less fussy.", why: "The early weeks are when the habits and the bond start." }
          ], best: 1 },
        { q: "You're back at work after two weeks. In the evenings you feel like a visitor.",
          options: [
            { t: "Let your partner keep doing everything because she knows best.", why: "It widens the gap and leaves her doing it all." },
            { t: "Take over the bath and bedtime routine every night it's possible.", why: "A daily routine that's yours builds your bond and gives her a break." },
            { t: "Focus on weekends instead.", why: "Weekends help, but a small daily routine matters more." }
          ], best: 1 },
        { q: "Your partner keeps correcting how you hold and change the baby.",
          options: [
            { t: "Stop trying; it's easier to let her do it.", why: "Backing off means you never build confidence, and she never gets a break." },
            { t: "Say: \"I know it's hard to watch. Can I do it my way unless it's unsafe?\"", why: "It acknowledges her feelings and asks for room to learn." },
            { t: "Argue that your way is better.", why: "There's more than one right way. Making it a contest helps no one." }
          ], best: 1 }
      ]
    },
    {
      id: "visitors", stage: "newborn", title: "Visitors, help and boundaries", emoji: "🚪",
      blurb: "Saying yes to help, no to germs, and protecting your rest.",
      going_on: "Everyone wants to meet the baby. Visitors can be a lovely help, but too many, staying too long, or arriving sick can leave new parents exhausted and the baby at risk. It's okay to set limits.",
      say: ["\"We'd love you to visit. Can you come for an hour on Saturday and bring dinner?\"", "\"Please wash your hands before you hold her.\"", "\"If you're feeling a bit sick, let's catch up once you're better.\""],
      avoid: ["Hosting: making tea and tidying for guests", "Letting people with a cold, cough or cold sore hold the baby", "Feeling you have to say yes to everyone"],
      steps: ["Agree as a couple how many visitors, when, and for how long.", "Make the partner the gatekeeper: they handle the texts, the timing and the polite 'time to go'.", "Ask visitors for something useful: a meal, a load of washing, holding the baby while you nap.", "Ask anyone spending time with the baby before 6 months to have a whooping cough vaccine (at least 2 weeks before), and to stay away if they're unwell.", "Handwashing before holding the baby. No kissing the baby's face, and no visitors with a cold sore.", "Have a phrase ready for leaving: \"She's due a feed, so we'll say goodbye for now.\""],
      why: "Newborns can get very sick from infections like whooping cough, flu and RSV, and new parents need rest. Clear, kind boundaries protect both.",
      tip: "Write a 'how you can help' list on the fridge for visitors.",
      sources: ["Pregnancy, Birth and Baby", "Raising Children Network"],
      scenarios: [
        { q: "Your mother-in-law wants to stay for a week, starting the day you get home from hospital.",
          options: [
            { t: "Say yes to keep the peace, even though you both want time alone first.", why: "You'll likely end up resentful and exhausted." },
            { t: "Thank her, and suggest she comes for the second week, when you'll really need meals and a hand.", why: "It's kind, protects your first days, and still uses her help." },
            { t: "Tell her you don't want any visitors at all.", why: "Help can be valuable; it's about timing and limits." }
          ], best: 1 },
        { q: "A friend arrives for a visit with a runny nose and wants a cuddle.",
          options: [
            { t: "Let them hold the baby; it's just a cold.", why: "Colds and other viruses can make newborns quite sick." },
            { t: "Kindly say, \"We're being careful while she's tiny. Let's do cuddles next time.\"", why: "Polite and clear. It protects the baby without making a big deal of it." },
            { t: "Say nothing, but take the baby away as soon as they arrive.", why: "Being clear is kinder and less awkward than avoiding it." }
          ], best: 1 },
        { q: "Visitors have been there two hours. Your partner is exhausted and needs to feed.",
          options: [
            { t: "Wait for them to notice.", why: "Most visitors won't, and your partner suffers." },
            { t: "As the gatekeeper, step in: \"Thanks so much for coming. She needs a feed and a rest now, so we'll say bye.\"", why: "The partner protecting the birth parent's rest is one of the most useful things you can do." },
            { t: "Suggest your partner feeds in front of everyone so they can stay.", why: "Only if she's comfortable. Rest and privacy come first." }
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
          ], best: 1 },
        { q: "Your 5-month-old is staring at the ceiling fan and cooing.",
          options: [
            { t: "Leave him to it; he's happy.", why: "Fine sometimes, but this is a serve you can return." },
            { t: "Look where he's looking: \"Ooh, the fan! Round and round!\" then pause for his next coo.", why: "Naming what he's focused on and waiting for his turn is serve and return." },
            { t: "Turn on a baby video so he has something better to look at.", why: "Screens aren't recommended under 18 months, and they can't respond to him." }
          ], best: 1 },
        { q: "Your 10-month-old keeps handing you the same book.",
          options: [
            { t: "\"We read that one already. Let's find another.\"", why: "Repetition is how babies learn. They love the predictability." },
            { t: "Read it again, pointing and naming, and let her turn the pages.", why: "Following her lead and making it interactive builds language." },
            { t: "Read it quickly to get it done.", why: "The back-and-forth matters more than finishing the book." }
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
          ], best: 1 },
        { q: "Your 7-month-old only falls asleep while feeding, and wakes every time you put him down.",
          options: [
            { t: "Keep feeding to sleep forever; it's the only thing that works.", why: "It's fine if it works for you. If it's not working, you can gently change it." },
            { t: "Move the feed earlier in the routine, then finish with a song and patting in the cot, going back to more help if needed.", why: "Gradually separating feeding from falling asleep helps babies settle with less help." },
            { t: "Leave him to cry it out tonight.", why: "Sudden change is hard on everyone. Gentle, gradual approaches work and suit most families." }
          ], best: 1 },
        { q: "Your 6-month-old has started rolling onto her tummy in her sleep.",
          options: [
            { t: "Keep wrapping her firmly so she can't roll.", why: "Once babies roll, wrapping increases the risk. Stop wrapping." },
            { t: "Stop wrapping, use a safe sleeping bag with arm holes, keep putting her down on her back, and let her find her own position.", why: "That follows Red Nose advice once babies can roll both ways." },
            { t: "Wedge rolled towels beside her.", why: "Positioners and wedges aren't safe in the cot." }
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
        "Keep breastfeeding if you can while starting solids.",
        "GAGGING is common while they learn. It's usually noisy: they retch or cough, their eyes water and food comes forward, but they can still breathe. Stay calm, stay close and let them work it out.",
        "CHOKING is often quiet. They can't cry, cough or breathe properly, or they gasp, and their lips turn blue. On darker skin, look at the gums and inside the lips. This is an emergency."
      ],
      partner: ["Take turns doing first tastes, and keep a simple list of which allergens are in and how often."],
      help_when: ["Choking, and they can't cough, cry or breathe properly: call 000 and start back blows. Read Choking and first aid before you start solids.", "Hives, swelling of face/lips/eyes or vomiting after a food: stop that food and see your GP.", "Trouble breathing, swelling of the tongue, or floppiness: call 000 immediately.", "Your baby has severe eczema or a known food allergy: ask your GP before introducing allergens."],
      links: [
        { t: "ASCIA guideline update (Jan 2026)", url: "https://www.allergy.org.au/about-ascia/info-updates/updated-ascia-guideline-infant-feeding-for-food-allergy-prevention-published-january-2026" },
        { t: "ASCIA: how to introduce solid foods", url: "https://www.allergy.org.au/patients/allergy-prevention/ascia-how-to-introduce-solid-foods-to-babies" },
        { t: "Royal Children's Hospital: gagging, choking and spitting", url: "https://www.rch.org.au/uploadedFiles/Main/Content/speech/200101%20FandE%20Gagging%20Choking%20A4%20FSheet_FA_WEB.pdf" }
      ],
      related: ["baby-choking"],
      checked: "Nov 2026",
      tip: "Make a simple allergen tracker and stick it on the fridge.",
      sources: ["ASCIA (2026)", "WHO", "Royal Children's Hospital Melbourne", "NHS"]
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
          ], best: 1 },
        { q: "Your 10-month-old cries when you go to the toilet.",
          options: [
            { t: "Sneak away when she's not looking.", why: "Disappearing without warning can make her more anxious." },
            { t: "Tell her, \"I'm going to the toilet, I'll be right back,\" keep talking through the door, and greet her warmly when you come back.", why: "Short, predictable separations teach her you always come back." },
            { t: "Take her with you every time from now on.", why: "Sometimes easiest, but small practice separations help her learn." }
          ], best: 1 },
        { q: "A friend reaches out to take your 11-month-old, who is clinging to you and looking worried.",
          options: [
            { t: "Hand him over; he needs to get used to people.", why: "Pushing him before he's ready can increase stranger wariness." },
            { t: "Keep him on your lap and say, \"He likes to warm up first.\" Let him watch your friend and approach in his own time.", why: "Going at his pace, from the safety of your lap, builds confidence." },
            { t: "Leave the room so he stops clinging.", why: "That's likely to frighten him more." }
          ], best: 1 }
      ]
    },

    {
      id: "baby-illness", stage: "baby", kind: "guide", title: "Fevers, colds and tummy bugs", emoji: "🤒",
      blurb: "Common illnesses from 3–12 months, medicines, and when to get help.",
      guidance: [
        "Fever (38°C or more) is the body fighting infection and isn't harmful in itself. If your baby is comfortable and feeding, you don't need to treat it. Lowering a fever doesn't make the infection go faster or prevent febrile seizures.",
        "Keep fluids up: extra breastfeeds or bottles. Dress them lightly. Don't use cold baths or showers.",
        "Medicines: paracetamol from 1 month; ibuprofen from 3 months (not if dehydrated, or if they have asthma, unless a doctor says it's fine). Dose by weight using the syringe provided, and write down the time and amount. Paracetamol: no more than 4 doses in 24 hours. Ibuprofen: no more than 3. See a doctor if you need them for more than 48 hours. Never give aspirin or cough and cold medicines (not for under 6s).",
        "Colds are common and viral; antibiotics don't help. Saline drops can help a blocked nose before feeds.",
        "Bronchiolitis (usually RSV) is a chest infection in babies under 12 months: cough, fast breathing, trouble feeding. It usually lasts 7–10 days; the cough can last 4 weeks. Offer small, frequent feeds.",
        "Croup (6 months to 6 years): a barking 'seal' cough and a harsh noise when breathing in, often at night. Steam isn't recommended.",
        "Ear infections are common from 6–18 months: pain, fever, irritability, pulling at the ear. See a doctor if it's not better in 1–2 days.",
        "Gastro: keep breastfeeding or bottle-feeding, more often and in smaller amounts. Oral rehydration solution helps. Don't give medicines to stop diarrhoea.",
        "Febrile seizures (a seizure with fever) are frightening but usually harmless. Lie the child on their side, time it, and call 000 for a first seizure or one lasting more than 5 minutes."
      ],
      partner: ["Take turns being the 'sick shift' so one of you sleeps.", "Keep a note on your phone: temperature, feeds, wet nappies, medicine times and doses."],
      help_when: [
        "Call 000: struggling to breathe, pauses in breathing, blue or very pale lips, can't be woken, a seizure (first one, or more than 5 minutes), or a purple or red rash that doesn't fade when pressed.",
        "Go to hospital: severe dehydration (very sleepy, sunken eyes, cold mottled hands, very little wee), green, yellow or bloody vomit, a harsh noise breathing in while resting, or skin sucking in between the ribs.",
        "See a doctor today: fever lasting more than 2 days, not feeding (less than half the usual amount), fewer wet nappies, vomiting and unable to keep fluids down, ear pain not better in 1–2 days, or you're worried.",
        "Any fever in a baby under 3 months: emergency department straight away.",
        "Sudden jerks, nods or arm lifts that come in clusters, often around sleep. They can be infantile spasms, a kind of seizure. Film it and go to emergency the same day."
      ],
      links: [
        { t: "Sydney Children's Hospitals: infantile spasms", url: "https://www.schn.health.nsw.gov.au/factsheets/infantile-spasms" },
        { t: "RCH Kids Health Info: fever", url: "https://www.rch.org.au/kidsinfo/fact_sheets/Fever_in_children/" },
        { t: "RCH Kids Health Info: pain relief for children", url: "https://www.rch.org.au/kidsinfo/fact_sheets/Pain_relief_for_children/" },
        { t: "RCH Kids Health Info: bronchiolitis", url: "https://www.rch.org.au/kidsinfo/fact_sheets/Bronchiolitis/" },
        { t: "RCH Kids Health Info: croup", url: "https://www.rch.org.au/kidsinfo/fact_sheets/Croup/" },
        { t: "RCH Kids Health Info: gastroenteritis", url: "https://www.rch.org.au/kidsinfo/fact_sheets/Gastroenteritis_gastro/" },
        { t: "RCH Kids Health Info: dehydration", url: "https://www.rch.org.au/kidsinfo/fact_sheets/Dehydration_in_babies_and_children/" },
        { t: "Pregnancy, Birth and Baby: ear infections", url: "https://www.pregnancybirthbaby.org.au/children/health-and-wellbeing/ear-infections-in-babies-and-children" }
      ],
      checked: "Nov 2026",
      tip: "Put a digital thermometer, infant paracetamol and oral rehydration solution in one box, with your baby's weight written on the lid.",
      sources: ["Royal Children's Hospital Melbourne", "Pregnancy, Birth and Baby", "Sydney Children's Hospitals Network"]
    },
    {
      id: "baby-choking", stage: "baby", kind: "guide", title: "Choking and first aid", emoji: "🆘",
      blurb: "Choking hazards, what to do, and why a baby first aid course is worth it.",
      guidance: [
        "Anything smaller than a 20-cent coin can choke a child under 3. Keep coins, button batteries, magnets, marbles, jewellery, pen lids and small toy parts out of reach.",
        "Food choking hazards: whole nuts, hard raw vegetables, sausages and hot dogs, lollies, marshmallows, and stringy foods like celery. Grate, cook until soft, or cut food into thin strips or small pieces. Always sit with your baby while they eat.",
        "If your baby (under 1) is choking but can't cough, cry or breathe properly: call 000 (or get someone to). Lay them face down, head lower than their body, along your forearm or across your lap, and give up to 5 sharp back blows with the heel of your hand between the shoulder blades. Check after each blow whether it has cleared.",
        "If that doesn't clear it, turn them onto their back, head down across your thigh, and give up to 5 chest thrusts on the lower half of the breastbone, the same spot and method as infant CPR: hands around the chest pressing with both thumbs, or the heel of one hand. Make them sharper and slower than CPR compressions, and check after each one. Keep alternating 5 back blows and 5 chest thrusts until it clears or help arrives.",
        "Older guides show two fingers for infant compressions. Australia's resuscitation council (ANZCOR) now recommends two thumbs with the hands around the chest, or the heel of one hand if you can't press deep enough (about 4 cm). A first aid course will show you.",
        "If your baby becomes unresponsive and isn't breathing normally, start CPR and follow the 000 operator's instructions. Don't do blind finger sweeps; only remove an object you can clearly see in the mouth.",
        "If your baby is coughing hard, they're clearing it themselves. Stay with them and don't pat their back or put your fingers in their mouth.",
        "Button batteries can burn through tissue in hours. If you think one has been swallowed or put in a nose or ear, call 000 or go straight to the emergency department. Don't wait for symptoms and don't make them vomit. If it was swallowed, on the way give 2 teaspoons of jam every 10 minutes if they're under 12 months (never honey), or honey if they're older. Give nothing if they have trouble breathing or are bleeding."
      ],
      partner: ["Both of you should do a baby first aid and CPR course (St John, Red Cross and Royal Life Saving run them).", "Do a 'crawl-height' sweep of the floor together every week."],
      help_when: ["Your baby can't cough, cry or breathe, makes a harsh noise breathing in, or goes blue: call 000 straight away.", "A button battery, swallowed or in the nose or ear, or swallowed magnets: call 000 or go straight to the emergency department.", "Medicine or a chemical: Poisons Information Centre (13 11 26), or 000 if they've collapsed or can't breathe properly."],
      links: [
        { t: "ANZCOR Guideline 4: Airway (choking)", url: "https://www.anzcor.org/home/basic-life-support/guideline-4-airway" },
        { t: "ANZCOR Guideline 6: Compressions (infant technique)", url: "https://www.anzcor.org/home/basic-life-support/guideline-6-compressions" },
        { t: "Pregnancy, Birth and Baby: choking, suffocation and swallowed objects", url: "https://www.pregnancybirthbaby.org.au/parenting-and-family/family-safety/choking-suffocation-and-swallowed-objects" },
        { t: "ACCC Product Safety: button batteries", url: "https://www.productsafety.gov.au/consumers/be-safe-around-the-home/safely-use-batteries-and-technology/button-batteries-guide" },
        { t: "St John Ambulance Australia: first aid courses", url: "https://www.stjohn.org.au/" }
      ],
      checked: "Nov 2026",
      tip: "Book a baby first aid course for both of you.",
      sources: ["ANZCOR Guidelines 4 and 6", "Pregnancy, Birth and Baby", "ACCC Product Safety", "Kidsafe"]
    },
    {
      id: "baby-safety", stage: "baby", kind: "guide", title: "Keeping a moving baby safe", emoji: "🧯",
      blurb: "Falls, burns, water, poisons, cars and sun, as your baby starts to roll and crawl.",
      guidance: [
        "Falls: babies can roll off a bed or change table well before you expect. Keep one hand on them on a change table, bed or lap. The floor is the safest place to play. Use highchair, pram and trolley harnesses every time.",
        "Water: babies can drown in 5 cm of water, silently. Most infant drownings happen in baths and buckets. Never leave a baby alone in or near water, even for a moment. Empty baths and buckets straight after use, keep the toilet lid down, and make sure pools are fenced.",
        "Burns and scalds: keep hot drinks out of reach and never hold one while holding the baby. Use the back hotplates and turn handles in. Hot water should come out of taps at no more than 50°C. For a burn: cool running water for 20 minutes, and call 000 for a bad burn.",
        "Poisons and medicines: store them up high in a locked cupboard, including laundry capsules, dishwasher tablets and cleaning products. Poisons Information Centre: 13 11 26 (24/7).",
        "Home: anchor furniture and TVs to the wall, put safety gates on stairs, tie up blind cords, and cover power points.",
        "Car: babies ride rear-facing in an approved restraint. Children under 4 can't sit in the front seat. If buying a second-hand car seat, make sure it's undamaged, under 10 years old and meets the Australian standard. Never leave a baby alone in the car, even for a minute.",
        "Sun: keep babies under 12 months out of direct sun when the UV index is 3 or above: shade, clothing and a hat. Sunscreen isn't recommended under 6 months."
      ],
      partner: ["Get down on your hands and knees and look at each room from the baby's height.", "Pick one safety job each weekend: furniture straps, gates, the medicine cupboard."],
      help_when: [
        "Call 000 after a fall if your baby loses consciousness, hit their head after falling a metre or more, vomits more than once, or seems unwell or drowsy. See a doctor soon for any head injury, possible broken bone, or ongoing pain.",
        "A bad burn, or any burn on the face, hands or genitals: call 000 or go to hospital.",
        "A possible poisoning: call the Poisons Information Centre (13 11 26). Call 000 if your baby is drowsy, having trouble breathing or fitting."
      ],
      links: [
        { t: "Pregnancy, Birth and Baby: preventing falls", url: "https://www.pregnancybirthbaby.org.au/parenting-and-family/family-safety/preventing-falls-for-babies-and-children" },
        { t: "Pregnancy, Birth and Baby: water safety for babies", url: "https://www.pregnancybirthbaby.org.au/parenting-and-family/family-safety/water-safety-for-babies" },
        { t: "Pregnancy, Birth and Baby: preventing burns and scalds", url: "https://www.pregnancybirthbaby.org.au/parenting-and-family/family-safety/preventing-burns-and-scalds-in-children" },
        { t: "Pregnancy, Birth and Baby: car safety", url: "https://www.pregnancybirthbaby.org.au/parenting-and-family/family-safety/car-safety-for-babies" },
        { t: "Pregnancy, Birth and Baby: sun protection for babies", url: "https://www.pregnancybirthbaby.org.au/parenting-and-family/family-safety/sun-protection-for-babies-and-kids" },
        { t: "ACCC Product Safety: toppling furniture and TVs", url: "https://www.productsafety.gov.au/consumers/be-safe-around-the-home/use-products-inside-the-home-safely/toppling-furniture-and-televisions-guide" }
      ],
      checked: "Nov 2026",
      tip: "This weekend, strap the heaviest piece of furniture to the wall and move the cleaning products up high.",
      sources: ["Pregnancy, Birth and Baby", "ACCC Product Safety", "Kidsafe", "Cancer Council (via PBB)"]
    },
    {
      id: "teething", stage: "baby", kind: "guide", title: "Teething and first teeth", emoji: "🦷",
      blurb: "What teething does and doesn't cause, what helps, and looking after new teeth.",
      guidance: [
        "First teeth usually come through at about 6 months (but anywhere in the first year is normal). Most children have all their baby teeth by 2–3 years.",
        "Signs: red, swollen gums, dribbling, chewing on things, and being cranky or unsettled for a few days.",
        "Teething does not cause high fever (38°C or more), diarrhoea, vomiting, rashes, coughs or seizures. If your baby has these, look for another cause and see a doctor.",
        "What helps: rub the gums gently with a clean finger, offer a cooled (not frozen) teething ring or a cold face washer, and give infant paracetamol if they're in real pain.",
        "Avoid teething gels and anaesthetic mouth gels, and avoid teething necklaces or bracelets (amber or other beads): they're a choking and strangulation risk. Never dip a dummy in honey or anything sweet.",
        "Clean teeth as soon as they appear, with a soft baby toothbrush or a cloth. From 18 months, use a pea-sized amount of low-fluoride children's toothpaste, twice a day.",
        "First dental visit: when the first teeth appear, or by the first birthday. Some families can get free dental care through the Child Dental Benefits Schedule."
      ],
      partner: ["Take over teeth-cleaning as part of the bedtime routine."],
      help_when: ["Fever of 38°C or more, diarrhoea, vomiting or a rash: it's not teething. See a doctor.", "Your baby is in a lot of pain, or won't feed: see your GP or child health nurse."],
      links: [
        { t: "Pregnancy, Birth and Baby: teething and baby teeth", url: "https://www.pregnancybirthbaby.org.au/babies/health-and-wellbeing/teething" }
      ],
      checked: "Nov 2026",
      tip: "Buy a soft baby toothbrush and start brushing the first tooth twice a day.",
      sources: ["Pregnancy, Birth and Baby", "Royal Children's Hospital Melbourne"]
    },
    {
      id: "baby-vaccines", stage: "baby", kind: "guide", title: "Immunisations in the first year", emoji: "💉",
      blurb: "The free schedule from birth to 12 months, RSV protection, and after-vaccine care.",
      guidance: [
        "Birth: hepatitis B (usually in hospital).",
        "2 months and 4 months: a combined injection (diphtheria, tetanus, whooping cough, hepatitis B, polio and Hib), pneumococcal, and rotavirus (drops by mouth).",
        "6 months: the combined injection again (plus extra pneumococcal or meningococcal B for some children). Flu vaccine every year from 6 months (free to under 5 years). The first time, a child under 2 needs 2 doses, 4 weeks apart.",
        "12 months: meningococcal ACWY, measles-mumps-rubella (MMR), and pneumococcal. (Next round at 18 months.) Schedules vary a little by state, so check yours.",
        "Meningococcal B is recommended for all babies, but it isn't free for everyone. It's free nationally for Aboriginal and Torres Strait Islander children under 2 and people with some medical conditions, and some states (including Queensland, SA, the NT and Tasmania) fund it for all babies. Elsewhere, ask your GP about the cost. It's usually given with the early vaccines and again at 12 months.",
        "RSV: if the mother didn't have the RSV vaccine in pregnancy (or had it less than 2 weeks before birth), babies can get an RSV immunisation (nirsevimab) before or during their first RSV season. It's free through state programs.",
        "Vaccines on the National Immunisation Program are free with Medicare, though some clinics charge a fee. They're recorded on the Australian Immunisation Register and in your child's health record. Staying up to date affects some family payments and childcare subsidies ('No Jab, No Pay').",
        "Afterwards: a sore leg, mild fever and grizzling are common. Give paracetamol if they're uncomfortable. For the meningococcal B vaccine under 2, paracetamol is recommended as a set course: ask your nurse or GP how to give it."
      ],
      partner: ["Go to the vaccination appointments together if you can: one holds and comforts, one handles the paperwork.", "Feed or cuddle straight afterwards; it really helps."],
      help_when: ["Trouble breathing, swelling of the face or a floppy, pale baby soon after a vaccine: call 000 (clinics keep you 15 minutes to watch for this).", "A high fever, crying for more than 3 hours, or you're worried after a vaccine: call your GP or healthdirect (1800 022 222)."],
      links: [
        { t: "Pregnancy, Birth and Baby: immunisation for your child", url: "https://www.pregnancybirthbaby.org.au/children/health-and-wellbeing/immunisation-and-vaccinations-for-your-child" },
        { t: "NCIRS: RSV frequently asked questions", url: "https://ncirs.org.au/ncirs-fact-sheets-faqs-and-other-resources/respiratory-syncytial-virus-rsv-frequently-asked" },
        { t: "NCIRS: state immunisation schedules", url: "https://ncirs.org.au/public/immunisation-schedules" },
        { t: "Australian Immunisation Handbook: meningococcal", url: "https://immunisationhandbook.health.gov.au/contents/vaccine-preventable-diseases/meningococcal-disease" }
      ],
      checked: "Dec 2026",
      tip: "Put the 2, 4, 6 and 12-month vaccination dates in a shared calendar now.",
      sources: ["Pregnancy, Birth and Baby", "NCIRS"]
    },
    {
      id: "work-childcare", stage: "baby", kind: "guide", title: "Going back to work and childcare", emoji: "💼",
      blurb: "Timing, flexible work, choosing care, the subsidy, and breastfeeding at work.",
      guidance: [
        "When to go back is a personal decision that depends on your work, finances, family support and how your child copes with change. There's no right answer.",
        "Talk to your employer early about your return date and any flexible arrangements (part-time, hours, working from home). Many parents use flexible work with young children, and you have a right to request it.",
        "Types of care: long day care centres, family day care (in an educator's home), in-home care, nannies, and family or friends. Look at quality ratings and visit before you choose; Starting Blocks shows vacancies, fees and ratings.",
        "Child Care Subsidy: paid straight to approved services to lower your fees. How much you get depends on family income, your child's age and circumstances. Apply through myGov, and use the Starting Blocks calculator to estimate costs.",
        "Waitlists can be long in some areas, so put your name down early.",
        "Settling in: do a few short visits first, keep goodbyes short and warm, and expect tears and more illnesses in the first months. Both usually settle.",
        "Breastfeeding: you can keep breastfeeding after returning to work. Set up a pumping routine a few weeks before you go back, and talk to your employer about time and a private space to express."
      ],
      partner: ["Share the drop-offs, pick-ups and sick days. Don't leave it to the parent who went back last.", "Plan who covers when the baby is sick. It will happen often in the first year of care."],
      help_when: ["You're being treated unfairly at work because you're a parent or breastfeeding: contact the Fair Work Ombudsman (13 13 94).", "Your child is still very distressed after several weeks in care: talk to the educators and your child health nurse."],
      links: [
        { t: "Pregnancy, Birth and Baby: returning to work", url: "https://www.pregnancybirthbaby.org.au/womens-health/wellbeing-and-lifestyle/returning-to-work" },
        { t: "Pregnancy, Birth and Baby: Child Care Subsidy", url: "https://www.pregnancybirthbaby.org.au/parenting-and-family/support-and-financial-services/child-care-subsidy" },
        { t: "Starting Blocks: find care and estimate costs", url: "https://www.startingblocks.gov.au/" },
        { t: "Australian Breastfeeding Association", url: "https://www.breastfeeding.asn.au/" }
      ],
      checked: "Nov 2026",
      tip: "Visit two childcare options this month, even if you're not going back for a while.",
      sources: ["Pregnancy, Birth and Baby", "Starting Blocks (ACECQA)", "Fair Work Ombudsman"]
    },
    {
      id: "sibling-adjust", stage: "baby", title: "Big brother or sister: after the baby arrives", emoji: "🧒",
      blurb: "Jealousy, regression and making room for the older child.",
      going_on: "After the new baby comes home, older children often feel pushed out. They may become clingy, act up, or go backwards: wanting a bottle, toileting accidents, baby talk. It's a normal way of saying \"Do you still love me?\" and it usually passes in a few weeks to months.",
      say: ["\"You're my big girl, and you're still my baby too.\"", "\"It's hard waiting while I feed him. Come and sit with us.\"", "\"Let's have our special time, just you and me.\""],
      avoid: ["Telling them off for going backwards", "Making them 'share' all their toys with the baby", "\"Be quiet, you'll wake the baby\" all day"],
      steps: ["Give the older child some one-on-one time every day, even 10 minutes, with each parent.", "Let them help if they want (fetching a nappy, choosing clothes), but don't make them.", "Have a 'feeding basket' of books or a special toy for while you feed the baby.", "Accept the regression calmly and give the comfort they're asking for. It passes faster that way.", "Let them have angry or jealous feelings, and stop unsafe actions: \"You can be cross. I won't let you hit the baby.\"", "Ask visitors to say hello to the older child first."],
      why: "Children need to know their place in the family is safe. Attention, acceptance of feelings and calm limits help them adjust.",
      tip: "Book 10 minutes of special time with your older child every day this week.",
      sources: ["Raising Children Network", "Kennedy, Good Inside"],
      scenarios: [
        { q: "Your 3-year-old, toilet trained for months, starts having accidents after the baby comes home.",
          options: [
            { t: "Tell her big girls don't wet themselves.", why: "Shame makes regression worse. It's usually a bid for reassurance." },
            { t: "Clean up calmly, without fuss, and give her extra one-on-one time and cuddles.", why: "Calm acceptance plus more connection helps regression pass." },
            { t: "Put her back in nappies for good.", why: "A short break can be okay, but it usually resolves with time and attention." }
          ], best: 1 },
        { q: "Your 4-year-old pokes the baby hard while you're feeding.",
          options: [
            { t: "Yell at him and send him to his room.", why: "Stopping it is right, but harsh punishment adds to the feeling of being pushed out." },
            { t: "Calmly block it: \"I won't let you hurt the baby. You're feeling left out. Come sit with me and let's read while I feed.\"", why: "A firm limit plus naming the feeling and bringing him close." },
            { t: "Ignore it so he doesn't get attention for it.", why: "The baby needs protecting. Calmly stopping it is essential." }
          ], best: 1 },
        { q: "Your 2-year-old wants a bottle 'like the baby'.",
          options: [
            { t: "\"No, bottles are for babies.\"", why: "It can increase the feeling that the baby is getting something they're not." },
            { t: "Let her try it, without fuss. Most toddlers lose interest quickly.", why: "Low-key acceptance meets the need without making it a battle." },
            { t: "Tell her she's being silly.", why: "Mocking the wish adds to the hurt underneath." }
          ], best: 1 }
      ]
    },
    {
      id: "new-parent-lonely", stage: "baby", title: "Feeling lonely or lost as a new parent", emoji: "☕",
      blurb: "Isolation, identity changes, and finding your people.",
      going_on: "Days at home with a baby can be lonely, even while you're never alone. Many new parents miss work, friends, adult conversation and the person they were before. It's very common, and it's easier to fix early than late.",
      say: ["\"Do you want to come for a walk with the prams on Thursday?\"", "\"I love her, and some days I miss my old life. Both are true.\"", "\"Can you take the baby Saturday morning so I can see my friends?\""],
      avoid: ["Waiting until you 'feel ready' to go out", "Comparing your real life with other people's online highlights", "Letting weeks go by without adult conversation"],
      steps: ["Join a new parents' group. Your child health nurse often runs one for babies born around the same time.", "Try a playgroup, a library rhyme time, or a parent-and-baby exercise class.", "Get out of the house every day, even just for a walk to the shops.", "Keep up one thing that's yours: a hobby, a friend, exercise.", "Partners: plan regular time for each of you to have a break, and time out together.", "If loneliness turns into low mood or anxiety for 2 weeks or more, talk to your GP or call PANDA (1300 726 306)."],
      why: "Social support is one of the strongest protections against postnatal depression and anxiety. Connecting with other parents also normalises the hard days.",
      tip: "Go to one group, class or meet-up this week.",
      sources: ["Pregnancy, Birth and Baby", "PANDA", "Raising Children Network"],
      scenarios: [
        { q: "It's been a week since you spoke to an adult other than your partner. You feel flat and a bit lost.",
          options: [
            { t: "Wait until the baby's older and life's easier.", why: "Isolation tends to snowball. It's easier to reconnect now." },
            { t: "Message someone from your parents' group about a walk, and tell your partner how you're feeling.", why: "Small steps to connect, and sharing how you feel, protect your mood." },
            { t: "Scroll social media in the evenings to feel connected.", why: "It often makes things feel worse. Real contact helps more." }
          ], best: 1 },
        { q: "Your partner, home with the baby, seems quieter and has stopped seeing friends.",
          options: [
            { t: "Give them space; they'll talk when they're ready.", why: "They might not. Gently checking in matters." },
            { t: "Gently say what you've noticed, ask how they're going, and offer to take the baby so they can get out.", why: "Noticing, asking and making time are what partners can do." },
            { t: "Suggest they're just tired and need more sleep.", why: "It may be more than tiredness. Ask and listen." }
          ], best: 1 },
        { q: "You go to a new parents' group, but everyone seems to be coping better than you.",
          options: [
            { t: "Don't go back.", why: "Most people show their best side at first. Connections usually take a few visits." },
            { t: "Go again, and share one honest thing about a hard day. Others will usually open up too.", why: "Honesty invites honesty, and that's where real support starts." },
            { t: "Pretend things are perfect to fit in.", why: "It keeps you isolated, even in a group." }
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
      say: ["\"You told me you needed to go. Well done for listening to your body.\"", "\"Accidents happen. Let's clean up together.\"", "\"Want to sit on the potty before the bath?\"", "\"Toilet first, then blocks.\""],
      avoid: ["Starting during big changes (new sibling, moving house, starting childcare)", "Punishing or shaming accidents", "Comparing with other kids"],
      steps: ["Look for signs: stays dry 1–2 hours, notices a wet or dirty nappy, shows interest, can sit and stand up, follows simple instructions.", "Make it routine: sit on the potty at set times (after waking, after meals, before bath).", "Praise trying, not just success. Keep it light.", "Skip \"do you need to go?\", because the answer is usually no. Use the routine: \"toilet first, then blocks\". But don't send them every few minutes, which can turn it into a fight.", "Going out: use the toilet before you leave and again when you arrive. Pack two full sets of spare clothes and a wet bag. If a loud public toilet scares them, cover the sensor or wait before you flush.", "Tell daycare your plan and your words for wee and poo, so it's the same in both places.", "If it's a battle, stop for a few weeks and try again."],
      why: "Children learn this when their body and brain are ready. Calm, low-pressure routines avoid power struggles.",
      tip: "Watch for three readiness signs this week before deciding to start.",
      sources: ["NHS", "HealthyChildren.org (AAP)", "Parents' everyday tips"],
      related: ["toilet-poo", "need-toilet"],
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
