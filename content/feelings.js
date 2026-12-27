// "Feelings: what and when": emotional learning from birth to 19.
// Same shape as learning.js (kind "learn"), plus topic "feelings" (its own section on the stage page) and related [card ids].
// Research, evidence grades and where sources disagree: sources/Emotional Learning 0-19 - What to Learn and When (Dec 2026).md
(function () {
  const C = window.CONTENT;
  C.feelIntro = "How children learn to notice, name and manage feelings, what's typical at each age, and what to do. Every child varies, and temperament matters: some feel everything more strongly.";
  const F = (id, stage, age, emoji, title, blurb, sections, tip, related, links, sources) =>
    ({ id, stage, kind: "learn", topic: "feelings", age, emoji, title, blurb, sections, tip, related, links, sources, checked: "Dec 2026" });
  const rc = "https://raisingchildren.net.au/";
  const link = {
    emotions: { t: "Raising Children: understanding and managing emotions", url: rc + "school-age/development/school-age-social-emotional-development/understanding-managing-emotions-children-teenagers" },
    selfreg: { t: "Raising Children: self-regulation", url: rc + "toddlers/development/toddlers-social-emotional-development/self-regulation" },
    timein: { t: "Raising Children: time-in for toddlers", url: rc + "toddlers/development/toddlers-social-emotional-development/time-in-helping-toddlers-calm-down" },
    tantrums: { t: "Raising Children: tantrums", url: rc + "toddlers/behaviour/crying-tantrums/tantrums" },
    calm: { t: "Raising Children: calming down, 3–8 years", url: rc + "school-age/development/school-age-social-emotional-development/helping-children-calm-down-3-8-years" },
    resilience: { t: "Raising Children: resilience, 3–8 years", url: rc + "school-age/development/school-age-social-emotional-development/resilience-how-to-build-it-in-children-3-8-years" },
    bigdeal: { t: "Raising Children: big deal, little deal activity", url: rc + "school-age/development/school-age-social-emotional-development/big-deal-little-deal-problem-size-activity-for-kids" },
    anxiety: { t: "Raising Children: anxiety and childhood fears", url: rc + "toddlers/health-daily-care/mental-health/anxiety-in-children" },
    dm: { t: "Development Matters (ages 0–5)", url: "https://www.gov.uk/government/publications/development-matters--2" },
    acara: { t: "Australian Curriculum: Personal and Social capability", url: "https://www.australiancurriculum.edu.au/curriculum-information/understand-this-general-capability/personal-and-social-capability" },
    rshe: { t: "England's relationships and health education guidance", url: "https://www.gov.uk/government/publications/relationships-education-relationships-and-sex-education-rse-and-health-education" },
    nhs: { t: "NHS: baby myths and facts", url: "https://www.nhs.uk/best-start-in-life/baby/baby-basics/baby-myths-and-facts/" },
    triplep: { t: "Triple P Online (free courses in Australia)", url: "https://www.triplep-parenting.net.au/au/triple-p/" },
    em: { t: "Emerging Minds: free resources for families", url: "https://emergingminds.com.au/families/" },
    smiling: { t: "Smiling Mind (free app)", url: "https://www.smilingmind.com.au/smiling-mind-app-for-families" },
    prc: { t: "NSW Premier's Reading Challenge book lists", url: "https://online.education.nsw.gov.au/prc/booklist/home.html" },
    reachout: { t: "ReachOut Parents: a great conversation", url: "https://parents.au.reachout.com/parenting-skills/effective-communication/how-to-have-a-great-conversation" },
    khl: { t: "Kids Helpline: for kids 5–12", url: "https://www.kidshelpline.com.au/kids" },
    anger: { t: "Raising Children: anger management for parents", url: rc + "guides/first-1000-days/looking-after-yourself/anger-management-for-parents" },
    conflict: { t: "Raising Children: sorting out conflict", url: rc + "guides/first-1000-days/looking-after-yourself/conflict-management-for-parents" },
    selfkind: { t: "Raising Children: self-compassion for parents", url: rc + "grown-ups/looking-after-yourself/wellbeing/self-compassion-for-parents" },
    selfkindkids: { t: "Raising Children: self-compassion, 3–8 years", url: rc + "school-age/health-daily-care/mental-health/self-compassion-young-children" },
    ladder: { t: "Raising Children: make an emotional ladder", url: rc + "guides/activity-guides/emotions/emotional-ladder-picture-activity" },
    ground: { t: "Raising Children: grounding exercise", url: rc + "guides/activity-guides/wellbeing/grounding-calming-exercise-children-teenagers" },
    playpre: { t: "Raising Children: play and emotions, 3–5 years", url: rc + "preschoolers/play-learning/play-preschooler-development/emotions-play-preschoolers" },
    playschool: { t: "Raising Children: play and emotions, 6–8 years", url: rc + "school-age/play-media-technology/play-school-age-development/emotions-play-school-age" },
    kind: { t: "Raising Children: raising kind kids and teens", url: rc + "teens/behaviour/encouraging-good-behaviour/prosocial-behaviour-kindness-children-teens" },
    friends: { t: "Raising Children: helping your child make friends", url: rc + "school-age/behaviour/friends-siblings/supporting-friendships" },
    meltdown: { t: "Raising Children: autistic meltdowns", url: rc + "autism/behaviour/common-concerns/meltdowns-autistic-children-teenagers" },
    autism: { t: "Raising Children: autism and emotions", url: rc + "autism/behaviour/understanding-behaviour/recognising-understanding-emotions-autistic-children-teens" },
    adhd: { t: "Raising Children: ADHD and emotions", url: rc + "adhd/social-emotional-wellbeing/adhd-emotions/adhd-emotional-regulation-kids-teens" },
    ourway: { t: "Parenting our way (Emerging Minds)", url: "https://emergingminds.com.au/resources/parenting-our-way/" },
    wellmob: { t: "WellMob", url: "https://wellmob.org.au/" },
    yarn: { t: "13YARN", url: "https://www.13yarn.org.au/" },
    teencalm: { t: "Raising Children: helping teens calm down", url: rc + "teens/behaviour/behaviour-management-ideas/helping-pre-teens-and-teenagers-calm-down" },
    teenrel: { t: "Raising Children: teen relationships and break-ups", url: rc + "teens/development/social-emotional-development/teen-relationships" },
    teenchange: { t: "Raising Children: social and emotional changes, 9–15", url: rc + "pre-teens/development/social-emotional-development/social-emotional-changes-9-15-years" }
  };
  const SRC = {
    rc: "Raising Children Network", dm: "Development Matters (DfE England, 2023, OGL)", cdc: "CDC developmental milestones",
    acara: "Australian Curriculum v9, Personal and Social capability (ACARA, CC BY 4.0)", eylf: "Early Years Learning Framework V2.0 (Australia, 2022)",
    rshe: "Relationships and health education guidance (DfE England, from Sept 2026)", nhs: "NHS Best Start in Life",
    tantrum: "Van den Akker et al. 2022 (861 children, 1–5); Wakschlag et al. 2012 (1,490 children, 3–5)",
    know: "Voltmer & von Salisch 2022 (emotion knowledge, 3–9); Riddell et al. 2024 (129 studies)",
    rethink: "Reappraisal in children: systematic review of 118 studies (Frontiers in Psychology, 2022)",
    talk: "Brownell et al. 2013 (toddlers and emotion talk)", device: "Radesky et al. 2023; Konok et al. 2024 (devices for calming)",
    anger: "Kjærvik & Bushman 2024 (154 studies on anger)", coach: "Meta-analysis of emotion-focused parenting programs (33 studies, 2023)",
    space: "Lebowitz et al. 2020 (parent-based anxiety treatment)", vocab: "EVER emotion vocabulary study 2022 (171 children, 5–13)",
    label: "Zhu et al. 2026 (naming feelings, preschoolers)"
  };

  C.situations.push(
    F("feel-newborn", "newborn", "0–3 months", "💛", "Feelings from day one: they borrow your calm",
      "Newborns can't settle big feelings alone. Being comforted, over and over, is how they start to learn.",
      [
        ["What's typical", [
          "By about 2 months, most babies calm when spoken to or picked up, look at your face, and seem happy to see you.",
          "Babies might suck their fingers or look away when they need a break. That's the very start of managing feelings.",
          "They can't really calm themselves yet, so they need you to do it with them."
        ]],
        ["What to do", [
          "Respond to crying. The NHS is clear that you can't spoil a baby with too many cuddles, and that cuddled babies feel more secure.",
          "Learn what calms your baby: rocking, holding, singing or a quiet room.",
          "When they look away, pause. Wait for them to look back before you start again.",
          "Say the feeling out loud, even now: \"You're upset. I've got you.\""
        ]],
        ["When nothing works", [
          "Some crying can't be soothed, and that isn't your fault. If you're close to breaking point, put your baby down safely on their back in the cot, walk away and call someone.",
          "Never shake a baby. The Get help page has the crying plan and phone lines."
        ]],
        ["When to get help", [
          "Crying that sounds different or comes with fever, poor feeding or floppiness: get medical help now.",
          "If you feel flat, anxious or numb most days for two weeks, see your GP or call PANDA. Your feelings matter here too."
        ]]
      ],
      "Notice the one thing that calms your baby fastest this week, and tell your partner or whoever helps you.",
      ["crying-settling", "postnatal-mental-health", "learn-newborn"],
      [link.nhs, link.selfreg, link.dm], [SRC.cdc, SRC.nhs, SRC.rc, SRC.dm]),

    F("feel-baby", "baby", "3–12 months", "💛", "Feelings in the first year: comfort, voices and goodbyes",
      "Babies read your voice and face long before they talk. What's typical, and how to help them feel safe.",
      [
        ["What's typical", [
          "2 to 4 months: laughs out loud. From about 4 months: starts to tell different facial expressions apart.",
          "Around 7 months: responds to the emotion in your voice.",
          "From about 5 or 6 months, some babies get wary of strangers. By 12 months, many are shy with strangers and prefer certain people and toys.",
          "From about 10 months: gives you loving cuddles.",
          "From about 6 to 24 months, separations can be much harder. Your baby now knows you exist when you're out of sight, so they notice you've gone.",
          "They check your face to work out whether something new is safe."
        ]],
        ["What to do", [
          "Use feeling words from the start: happy, sad, cross, tired, hungry.",
          "Match your face and voice to the feeling, then soften: \"Ooh, that was loud! You're okay.\"",
          "Keep goodbyes short, warm and honest. Say you're going and that you'll be back.",
          "Let them have their comfort toy when they're awake and want it. For sleep in the first year, keep the cot clear.",
          "When they crawl off and look back at you, smile. That look is them checking they're safe to explore."
        ]],
        ["What not to worry about", [
          "Clinginess at this age is a sign they know who their people are. It isn't a bad habit.",
          "Needing help to calm down is normal. Self-control hardly exists yet."
        ]],
        ["When to get help", [
          "Talk to your child health nurse or GP if your baby rarely makes eye contact, doesn't respond to voices, rarely shows you when they're happy or sad, or can't be comforted by anyone most of the time."
        ]]
      ],
      "Name one feeling out loud each day as it happens: yours or your baby's.",
      ["separation", "serve-return", "try-your-face", "safe-sleep"],
      [link.dm, link.selfreg, link.nhs], [SRC.dm, SRC.cdc, SRC.rc]),

    F("feel-toddler", "toddler", "1–3 years", "💛", "Feelings at 1–3: tantrums, 'no!' and first feeling words",
      "Huge feelings, few words and almost no brakes. What's normal, with real numbers, and what helps.",
      [
        ["What's typical", [
          "18 months: moves away from you but looks back to check you're close.",
          "Around 2: notices when others are hurt or upset. New feelings arrive, including frustration, embarrassment, guilt and shame.",
          "2 to 3: starts to wait for a turn, sometimes. Can begin to say \"I'm sad because…\".",
          "By 3: usually calms within 10 minutes after you leave, such as at childcare."
        ]],
        ["Tantrums: the numbers", [
          "Most children have them. But in a study of 861 children, only about 1 in 10 one- and two-year-olds had one every day, and 2–5% of three- to five-year-olds.",
          "At 1–3, most last under 5 minutes. As children get older they have fewer, but each one tends to last longer.",
          "Longer than 30 minutes is rare at any age."
        ]],
        ["In the moment: time-in", [
          "Get down low and stay close. Go somewhere quieter if you can.",
          "Name it in one sentence: \"You really wanted cake, and you're angry it's not a cake day.\"",
          "Hug them if they want it. Give space if they don't. Hold a hand gently to stop hitting.",
          "Don't reason with them yet, and don't give in to the demand.",
          "Afterwards, comfort first. Then: \"What else could we do next time?\""
        ]],
        ["Building the skill", [
          "Read picture books and ask, don't just tell: \"How does he feel? Why?\" In one study, toddlers whose parents asked these questions shared and helped more.",
          "Plan around tired and hungry. Offer two choices you can live with.",
          "Try not to make a phone or tablet the usual way to calm them. Two studies that followed children over time linked it to more anger or stronger reactions later. It's fine now and then."
        ]],
        ["When to get help", [
          "See your child health nurse or GP if tantrums happen every day after 3, often last longer than 10 minutes, come out of the blue, or your child hurts themselves or others.",
          "Also ask if your child seems worried, sad or angry much of the time, or gets extremely upset by certain sounds, smells or tastes."
        ]]
      ],
      "At story time, stop once and ask: \"How do you think they feel? Why?\"",
      ["toddler-tantrums", "toddler-limits", "feel-coach", "try-helping"],
      [link.tantrums, link.timein, link.emotions, link.dm], [SRC.rc, SRC.cdc, SRC.dm, SRC.tantrum, SRC.talk, SRC.device]),

    F("feel-coach", "toddler", "All ages", "🤝", "How to coach feelings: five steps",
      "The one skill to learn if you only learn one. It works from toddlers to teens, with small changes.",
      [
        ["The five steps", [
          "1. Notice. Stop and look before you say or do anything.",
          "2. Name it, and link it to what happened: \"You're angry that TV time is over.\"",
          "3. Pause. Say nothing and count slowly to 5 in your head.",
          "4. Stay. Keep everyone safe, stay calm and close, and wait for it to pass.",
          "5. Then sort it out. Fix the problem, set the limit or plan for next time, once they're calm."
        ]],
        ["The rule that holds it together", [
          "All feelings are okay. Not all behaviour is: \"It's okay to be frustrated. It's not okay to kick the wall.\"",
          "You're not agreeing with them, and you're not giving in. You can name the feeling and still say no."
        ]],
        ["Avoid", [
          "\"Calm down\", \"use your words\" or \"take a deep breath\" at the peak. They often can't do it yet.",
          "\"You're fine\", \"don't be silly\" or \"big boys don't cry\".",
          "Teaching a lesson in the middle of it.",
          "Naming feelings all day long. A few real moments beat a running commentary."
        ]],
        ["Change it with age", [
          "1–3: fewer words, more closeness.",
          "3–8: add how the body feels: \"Is your tummy wobbly?\"",
          "8–12: ask more than you tell: \"What's the worst part?\"",
          "Teens: step in early or wait until it's passed. Ask: \"Do you want help, or do you want me to listen?\""
        ]],
        ["Does it work?", [
          "Yes, modestly. Across 33 studies, programs that teach parents this had small to medium benefits for parents, and small ones for children's behaviour and worries.",
          "Your own calm counts too. Parents who manage their feelings better tend to use warmer parenting. The studies can't prove which causes which.",
          "You'll get it wrong sometimes. Go back and repair it."
        ]]
      ],
      "Pick one upset this week and do only steps 1 to 3: notice, name, pause.",
      ["feel-parent", "repair", "tantrum", "feel-calm"],
      [link.calm, link.emotions, link.triplep, link.em], [SRC.rc, SRC.coach, "Zimmer-Gembeck et al. 2022 (53 studies, parents' own emotion regulation)"]),

    F("feel-preschool", "kids", "3–5 years", "💛", "Feelings at 3–5: naming them, waiting and making friends",
      "The years when feeling words take off, and when practice through play pays off most.",
      [
        ["What's typical", [
          "By 3, most children can read happy, sad, scared and angry faces. Happy is easiest. Fear and disgust stay hardest for years.",
          "Around 3: can sometimes share and take turns, with help.",
          "Around 4: comforts a crying friend, joins pretend play, and can often sort out small conflicts while playing.",
          "From about 4: starts to learn that people can hide what they feel, and that there are ways to feel better.",
          "Around 5: follows rules and takes turns in games."
        ]],
        ["What it's good to learn now", [
          "The words happy, sad, angry and worried, then excited, proud, scared and frustrated.",
          "Where feelings show up in the body: hot face, tight tummy, fast heart.",
          "One or two ways to calm down, practised when they're already calm.",
          "Asking for a turn, saying no kindly, and getting a grown-up."
        ]],
        ["How to teach it", [
          "Play. Puppets, dress-ups and drawing let them try out feelings safely.",
          "Act out a feeling and have them guess it. Then swap.",
          "Musical statues, Simon says and duck, duck, goose: all practise stopping.",
          "Say your own feelings and what you're doing about them: \"I'm frustrated, so I'm going to stop for a minute.\"",
          "Naming feelings seems to help. In a two-week diary study, preschoolers recovered faster on days when they put feelings into words."
        ]],
        ["Ready for more?", [
          "Help them look at it another way: \"Maybe she didn't see you.\" With an adult's help, some children manage this from 3 to 5."
        ]],
        ["When to get help", [
          "Ask your child health nurse, GP or educator if tantrums are daily, your child hurts themselves or others, or seems worried, sad or angry much of the time.",
          "Ask too if they always play alone or can't be settled after you leave."
        ]]
      ],
      "Play the feelings guessing game at dinner: one person acts, everyone guesses.",
      ["feel-coach", "sharing", "feel-words", "try-head-toes"],
      [link.emotions, link.calm, link.selfreg, link.dm], [SRC.know, SRC.dm, SRC.cdc, SRC.rc, SRC.label, SRC.rethink]),

    F("feel-early-school", "kids", "5–8 years", "💛", "Feelings at 5–8: calming down, losing and bouncing back",
      "What school expects, when 'thinking about it differently' starts to work, and how to build resilience.",
      [
        ["What school teaches (Australian Curriculum)", [
          "Foundation: notice their own emotional responses, express emotions with consideration for others, and keep going when a first try fails.",
          "Years 1–2: describe their own and others' emotions, describe ways to manage them, and solve simple problems with friends."
        ]],
        ["What's typical", [
          "Better at waiting, following instructions and seeing the other side, but not when tired or very upset.",
          "Between about 6 and 8, most work out that someone can look fine and feel awful.",
          "Around 7 or 8, thinking about something differently starts to lower the feeling when an adult suggests how.",
          "Some children hold it together all day at school, then fall apart at home."
        ]],
        ["What to do", [
          "After school: food, quiet and no questions for a while.",
          "Make a list of calming choices together: slow breaths, counting to 10, a hug, drawing, music, a quiet spot.",
          "Sort problems into little, medium and big deals. Ask: \"Can you fix it yourself, or do you need help?\"",
          "Let small disappointments happen. Losing a game or forgetting homework is safe practice.",
          "Praise the managing, not just the winning: \"You were cross and you still waited.\"",
          "Remind them of a time they coped: \"You were nervous about swimming too, and look now.\""
        ]],
        ["Ready for more?", [
          "Two feelings at once: \"Can you be excited and nervous?\"",
          "Being kind to yourself after a mistake: \"What would you say to a friend?\""
        ]],
        ["When to get help", [
          "See your GP or talk to the school if feelings are far bigger than the problem, last a long time, or stop them from going to school, playing or making friends."
        ]]
      ],
      "Draw three circles (little, medium, big deal) and sort five everyday problems together.",
      ["frustration", "friends", "try-happy-sad", "feel-calm"],
      [link.bigdeal, link.resilience, link.calm, link.acara], [SRC.acara, SRC.rc, SRC.know, SRC.rethink]),

    F("feel-primary", "kids", "8–12 years", "💛", "Feelings at 8–12: worry, friendships and thinking it through",
      "Feelings get more private and more social. How to stay the person they talk to.",
      [
        ["What school teaches", [
          "Australia, Years 3–4: explain how their behaviour affects other people's feelings, and manage emotions using strategies they've been given.",
          "Australia, Years 5–6: work out what sets their emotions off, and use different ways to prevent or solve conflict.",
          "England, by the end of primary: worrying and feeling down are normal and aren't in themselves a sign of a mental health condition; everyone feels lonely sometimes; and how to ask for help."
        ]],
        ["What's typical", [
          "After about 8, worries turn to failing, school, friends, family and the news.",
          "By 10, children can reliably use a new way of looking at something to feel better.",
          "Friends matter more, so being left out can hurt a lot.",
          "Words like guilty, determined and intimidated are usually understood somewhere from 10 to 12. Embarrassed, frustrated and humiliated were hard even for 13-year-olds in one study, so explain them."
        ]],
        ["What to do", [
          "Listen first. Try \"That sounds hard. Tell me more\" before any advice.",
          "Teach the rethink: \"What else could be true? What would you tell a friend? Will it matter next week?\"",
          "Spot the early signs together: clenched jaw, hot face, snapping. It's easier to act early.",
          "Talk side by side: in the car, walking, cooking.",
          "Help them solve it, rather than solving it for them. Step in for bullying or safety.",
          "If talking goes round and round the same problem, listen, then gently move on to a plan or something fun."
        ]],
        ["When to get help", [
          "See your GP if worry, sadness or anger lasts more than a couple of weeks, or gets in the way of school, sleep, eating or friends.",
          "Any talk of wanting to die or hurting themselves: get help the same day. Kids can call Kids Helpline themselves on 1800 55 1800, at any hour."
        ]]
      ],
      "On your next drive, ask: \"What was the best bit and the hardest bit of today?\" Then just listen.",
      ["friends", "bullying", "feel-worry", "try-feel-better"],
      [link.emotions, link.acara, link.rshe, link.khl], [SRC.acara, SRC.rshe, SRC.rc, SRC.rethink, SRC.vocab, "Dong et al. 2025 (co-rumination, 66 studies)"]),

    F("feel-timeline", "kids", "0–12 years", "🗓️", "Feelings timeline: what children can do, and when",
      "One page to check whether you're expecting too much, too soon.",
      [
        ["Noticing and naming", [
          "About 7 months: responds to the emotion in your voice.",
          "About 2: notices when someone else is hurt or upset.",
          "About 3: reads happy, sad, scared and angry faces.",
          "3–5: says why someone feels that way in simple situations.",
          "6–8: knows people can hide their feelings.",
          "From about 5, and more easily by 10: understands having two opposite feelings at once. One small study found some three-year-olds could spot it in a story."
        ]],
        ["Calming down", [
          "0–1: needs you to do it for them.",
          "1–3: needs you close. Can wait only a short time.",
          "3–5: can use a simple strategy with you, when not too upset.",
          "5–8: can choose from a few strategies, with reminders.",
          "8–12: can use a strategy they've been taught, mostly alone, on a good day.",
          "Teens: can design their own, but strong feelings still win sometimes. This keeps developing into adulthood."
        ]],
        ["Thinking about it differently", [
          "3–5: some can, with an adult's help.",
          "About 7–8: works when someone suggests how.",
          "By 10: works reliably when prompted."
        ]],
        ["Caring about others", [
          "About 2: looks sad or stops when someone cries.",
          "About 4: comforts a hurt or sad friend.",
          "5–8: describes how others may feel.",
          "8–12: explains how their own behaviour affects others."
        ]],
        ["How to use this", [
          "These ages come from different studies and countries, so read them as rough.",
          "If your child seems a long way behind in several of these, or loses a skill they had, talk to your GP or child health nurse."
        ]]
      ],
      "Pick one thing you've been getting frustrated about and check it here. Is it too early?",
      ["feel-coach", "milestones", "try-happy-sad"],
      [link.selfreg, link.emotions, link.dm, link.acara], [SRC.cdc, SRC.dm, SRC.know, SRC.rethink, SRC.acara, SRC.rc, "Smith et al. 2015; Harter & Buddin 1987 (mixed emotions)"]),

    F("feel-calm", "kids", "2–12 years", "🧘", "Calming down: what works, by age",
      "Practical tools for each age, plus two popular ones that don't work the way people think.",
      [
        ["2–4 years: do it with them", [
          "Hug, lap, slow rocking, a quiet corner, a favourite toy.",
          "Breathe slowly yourself. They may copy you.",
          "Practise as a game when calm: \"Smell the flower, blow out the candle.\""
        ]],
        ["5–8 years: practise together", [
          "Five slow breaths, or count to 10.",
          "A calm spot they chose and set up. It's somewhere to go, not a punishment.",
          "Drawing, music, a book, a pet, a hug, time outside."
        ]],
        ["8–12 years: build their own list", [
          "Slow breathing, or tensing and relaxing muscles one at a time.",
          "Taking a break before answering.",
          "Rethinking it, writing it down, then talking to someone."
        ]],
        ["Two that don't work the way people think", [
          "Venting anger. Across 154 studies, things that calm the body (breathing, relaxing, taking a break) reduced anger. Things that rev it up (hitting a bag, jogging) overall didn't.",
          "Note: Raising Children still suggests squeezing a pillow for anger, or a run for teens. They're safe, and movement is great for health. Just don't rely on them to bring anger down.",
          "Handing over a screen every time. It stops the noise, but children miss the practice. Keep it for the odd emergency."
        ]],
        ["What about time-out?", [
          "Experts argue about this. Reviews of the research found it safe and effective for ages 2–8 when it's brief (2–3 minutes), calm, rare, explained beforehand and part of a warm relationship.",
          "It's not the same as shutting a distressed child away, or using it in anger.",
          "For toddlers, Raising Children recommends time-in: staying close. For any age, comfort the child when it's over.",
          "Never smack. A review of 69 long-term studies found physical punishment predicts worse behaviour, not better."
        ]],
        ["If your child is autistic or has ADHD", [
          "They may need more support, different tools and less noise and light. A meltdown from overload isn't misbehaviour. See the card on autism and ADHD."
        ]]
      ],
      "Pick one calming tool and practise it together for one minute a day while everyone is happy.",
      ["tantrum", "aggression", "feel-coach"],
      [link.calm, link.timein, link.smiling], [SRC.anger, SRC.device, SRC.rc, "Dadds & Tully 2019; Woodfield et al. 2021 (time-out)", "Heilmann et al. 2021 (physical punishment, The Lancet)"]),

    F("feel-worry", "kids", "0–12 years", "🪜", "Worries and fears: what's normal, and the stepladder",
      "Which fears turn up at which age, and how to help a child face them without pushing.",
      [
        ["Normal fears by age", [
          "Babies and toddlers: being apart from you, loud noises, heights, strangers.",
          "Preschoolers: the dark, being alone, getting sick or hurt.",
          "School age: ghosts, tests, criticism, social situations, getting hurt.",
          "Over 8: failing, war, the environment, family problems."
        ]],
        ["What to do", [
          "Take it seriously: \"That feels scary. Lots of people feel like that.\"",
          "Show you believe they can cope: \"It's hard, and I think you can do it.\"",
          "Encourage small brave steps, and praise the trying.",
          "Wait until they're actually anxious before you step in.",
          "Avoid calling them shy or anxious. It can stick."
        ]],
        ["The stepladder", [
          "List steps from easiest to hardest. Scared of dogs? Look at photos, watch one from across the park, stand near one on a lead, then pat a calm one with the owner's okay.",
          "Do each step until it gets boring. Then go up one.",
          "Go at their pace, but keep going. If a step is too hard, make a smaller one."
        ]],
        ["The trap", [
          "Always answering for them, letting them skip things, or promising again and again that it'll be fine brings quick relief. It can also keep the worry going.",
          "Cutting back on this gently is a treatment in itself. In a trial of 124 children with anxiety disorders, coaching only the parents worked about as well as therapy for the child.",
          "Don't remove all the help at once. For a diagnosed anxiety disorder, do this with a professional."
        ]],
        ["When to get help", [
          "See your GP if anxiety stops them doing things they want to do, gets in the way of school, friends or family life, or is much stronger than in other children their age.",
          "Strong separation anxiety is much less common after 8, so get it checked.",
          "Treatment usually works well. Ask the GP about a mental health treatment plan, and about The BRAVE Program, an online program for anxious children and their parents."
        ]]
      ],
      "Write a five-step ladder for one small fear, and do the first step this week.",
      ["anxiety", "separation", "homework"],
      [link.anxiety, link.triplep, link.khl], [SRC.rc, SRC.space]),

    F("feel-words", "kids", "1–12 years", "📚", "Feeling words and books by age",
      "Which words to use when, and picture books from official lists to start the conversation.",
      [
        ["Words to use", [
          "1–3: happy, sad, cross, scared, tired, hungry.",
          "3–5: angry, worried, excited, proud, surprised, lonely.",
          "5–8: calm, confused, nervous, disappointed, jealous, frustrated.",
          "8–12: embarrassed, guilty, overwhelmed, left out, determined, relieved.",
          "Children understand a word long before they use it, so use it before you expect it back."
        ]],
        ["Books for 2–5", [
          "Raising Children suggests The Way I Feel (Janan Cain), All About Feelings (Usborne) and F Is for Feelings (Goldie Millar and Lisa Berger).",
          "In My Heart: A Book of Feelings (Jo Witek)."
        ]],
        ["Books for 5–8 (NSW reading list, K–2)", [
          "The ABC Book of Feelings; The Crayons' Book of Feelings (Drew Daywalt).",
          "A Blue Kind of Day (Rachel Tomlinson): sadness can't be rushed.",
          "Go Away, Worry Monster! (Brooke Graham) and Jack's Worry (Sam Zuppardi): worry.",
          "Breathe In and Out (Jan Stradling): calming down."
        ]],
        ["Books for 8–12 (NSW reading lists)", [
          "The Worry Tree (Marianne Musgrove) and A Whale of a Mistake (Ioana Hobai): Years 3–4.",
          "Good Different (Meg Eden Kuyatt): a girl who hides her feelings to seem 'normal'. Years 5–6."
        ]],
        ["Books about worry and missing you", [
          "The Kissing Hand (Audrey Penn), 3–7, and The Invisible String (Patrice Karst), 4–8: being apart from you.",
          "Ruby's Worry (Tom Percival), 3–6: a worry shrinks when you share it.",
          "Hey Warrior (Karen Young), 5–12: what worry does in your brain and body. Australian.",
          "What to Do When You Worry Too Much (Dawn Huebner), 6–12: a workbook to do together.",
          "Mr Huff (Anna Walker), NSW list for Years 3–4: a bad day that follows you around.",
          "The Color Monster (Anna Llenas): sorting out mixed-up feelings. We didn't find an official age.",
          "A book can start the talk. If worry stops them doing things, see your GP."
        ]],
        ["How to read them", [
          "Ask, don't quiz: \"How does she feel? How can you tell? Has that happened to you?\"",
          "Any story will do. You don't need a 'feelings book', just a pause.",
          "Shows work too. Researchers found a resilience message in about half of Bluey's 150 episodes. They looked at what's in the show, not whether it changes children, so the chat afterwards matters."
        ]]
      ],
      "Add one new feeling word to family talk this week, and use it about yourself first.",
      ["learn-books-by-age", "feel-preschool", "try-sarcasm"],
      [link.emotions, link.prc], [SRC.rc, SRC.vocab, SRC.talk, "NSW Premier's Reading Challenge lists (2026)", "CQUniversity Bluey study 2025", "Book ages: publishers and BookTrust", "Picks: Maggie Dent's community and Childhood 101"]),

    F("feel-evidence", "kids", "All ages", "🔎", "Feelings advice: what the evidence really says",
      "Popular claims, checked. What's strong, what's shaky, and where experts disagree.",
      [
        ["Strong evidence", [
          "Early self-control goes with better school results, health and relationships later (150 studies). That's a link across many children, not a prediction about yours. It can also improve with practice.",
          "Smacking makes behaviour worse over time (69 long-term studies).",
          "Calming the body reduces anger. Venting overall doesn't (154 studies).",
          "School programs that teach social and emotional skills help on average (424 studies). How well they're run matters."
        ]],
        ["Promising, but modest", [
          "Active play and movement programs: better self-control overall in preschoolers (25 trials), though not clearly for emotions on their own.",
          "Calm, resolved disagreements between parents: linked with better feelings knowledge a year later in one study of 238 children. Hostile, cold or unresolved conflict is linked with more problems (169 studies).",
          "Emotion coaching by parents: small to medium benefits, with parents often doing the reporting.",
          "Naming feelings: linked to faster recovery in preschoolers, but mostly from studies that can't prove cause.",
          "Whole-school anti-bullying programs: the best cut bullying by about 20%."
        ]],
        ["Weaker than you'd think", [
          "Zones of Regulation, the colour zones used in many schools: we found only small early studies. It may help, but it hasn't been properly tested in what we could find.",
          "Over-the-top praise (\"incredibly beautiful!\"): in one experiment it made children with low self-esteem avoid harder tasks. Plain, true praise is safer.",
          "Mindfulness lessons for every student: a trial of 8,376 students aged 11–13 found no overall benefit, and slightly worse results for those already struggling. An app your child likes is still fine to try.",
          "Denmark's weekly class-time chats are often called 'empathy lessons'. We found no study testing whether they work."
        ]],
        ["Experts disagree", [
          "Time-out: researchers find it safe when it's brief and calm. Critics worry about how it's often used. See the Calming down card.",
          "Talking about mental health with every teen: helpful for some, but it may lead others to dwell on normal feelings. England now tells schools not to label normal feelings as conditions."
        ]],
        ["Boys and girls", [
          "Across 166 studies, differences in how boys and girls show emotion were very small, and changed with age and who was watching.",
          "So teach sons the same feeling words as daughters, and let daughters be angry."
        ]]
      ],
      "Pick one thing here that surprised you and talk it over with your partner or a friend.",
      ["feel-calm", "feel-coach", "feel-culture"],
      [link.emotions, link.rshe, link.em], ["Robson et al. 2020", "Heilmann et al. 2021", SRC.anger, "Cipriano et al. 2023", SRC.coach, "MYRIAD trial 2022", "Foulkes & Stringaris 2023", "KiVa trial, Netherlands 2020", "Chaplin & Aldao 2013", "Preschool activity meta-analysis 2026", "Davies et al. 2025", "van Eldik et al. 2020", "Peters et al. 2024 (Zones of Regulation)", "Brummelman et al. 2014 (inflated praise)", SRC.rshe]),

    F("feel-teens", "teens", "12–19 years", "💛", "Feelings in the teen years: bigger, and more private",
      "Why moods swing, how to listen without fixing, and how to tell ups and downs from something more.",
      [
        ["What's typical", [
          "Compared with children, teens feel stronger negative emotions, and their happiness and sadness go up and down more. Moods tend to get steadier towards the late teens.",
          "They may know the words for shame or humiliation and still not recognise them in the moment.",
          "They can plan and see your side when calm, then lose it when upset. Both are real."
        ]],
        ["What school teaches (Australian Curriculum)", [
          "Years 7–8: how emotions affect behaviour, and designing their own ways to manage them.",
          "Years 9–10: checking which strategies work for them and improving them, and preventing and resolving conflict."
        ]],
        ["What to do", [
          "Step in early, or wait until it's passed. Talking at the peak rarely works.",
          "Ask: \"Do you want help, or do you want me to listen?\"",
          "Sum up what you heard: \"So you felt left out. Have I got that right?\"",
          "Share your own: \"My heart was racing in that traffic. I put music on.\"",
          "Help them make a list of what works for them: music, a shower, a walk, breathing, a friend.",
          "Protect sleep. Everything feels worse without it."
        ]],
        ["Watch for the loop", [
          "Going over the same problem again and again with friends is linked with low mood, even though it feels close. Help them get to \"What's one thing you could do?\"",
          "Worry and sadness are part of life, not proof that something is wrong. Trying things that feel hard can shrink the worry."
        ]],
        ["When to get help", [
          "Low mood, anxiety, anger or pulling away that lasts two weeks or more, or big changes in sleep, eating, school or friends: see your GP or headspace.",
          "Any talk of suicide or self-harm: ask directly, stay with them, and get help the same day. See the mental health card and the Get help page. In danger now: 000."
        ]]
      ],
      "Next time they tell you something hard, ask \"Help, or just listen?\" and do exactly what they say.",
      ["feel-teen-calm", "teen-mental-health", "teen-connected", "teen-rudeness"],
      [link.reachout, link.emotions, link.selfreg, link.acara], [SRC.rc, SRC.acara, "Reitsema et al. 2022 (102 studies, daily emotions)", "ReachOut Parents", "Dong et al. 2025 (co-rumination, 66 studies)", SRC.rshe]),

    F("feel-parent", "toddler", "All ages", "🧘", "Your own feelings: staying calm, and saying sorry",
      "Your calm is the tool your child borrows. How to catch your anger early, and repair it when you don't.",
      [
        ["Catch it early", [
          "In your body: tight jaw or shoulders, faster breathing, a louder voice.",
          "In your head: \"No one ever helps me\" or \"They're doing this on purpose\". Thoughts like these feed anger.",
          "Say it, even silently: \"I'm getting angry.\""
        ]],
        ["In the moment", [
          "If your child is safe, step away for a minute. Get a cold drink or look out of a window.",
          "Breathe in for 2 seconds and out for 4. You can do this while holding a crying child.",
          "If it's the noise, cover your ears or put on headphones for a moment.",
          "Tell them what you're doing: \"I'm angry. I'm going to calm down, then we'll talk.\""
        ]],
        ["When you lose it: say sorry well", [
          "Say sorry for what you did, not for having the feeling: \"I'm sorry I yelled. I was angry, and yelling wasn't okay.\"",
          "Leave out the \"but\". \"I'm sorry, but you weren't listening\" is a defence, not an apology.",
          "Say what you'll do next time: \"Next time I'll step away sooner.\"",
          "It won't cost you respect. In a study of 288 teens, apologies that focused on the teen's hurt went with more forgiveness and a better relationship, and had little link with how they saw their parent's authority."
        ]],
        ["Disagreeing with your partner", [
          "Keep heated arguments away from the kids. Silent treatment counts too: across 169 studies, cold or unresolved conflict was linked with many of the same problems for children as hostile conflict was.",
          "Calm disagreements that get worked out are different. In a study that followed 238 preschoolers, those whose parents did this understood feelings better and solved problems better a year later.",
          "If they saw the argument, let them see or hear that you've made up, and that it wasn't their fault.",
          "This is about ordinary disagreements. If you feel afraid of someone at home, call 1800RESPECT (1800 737 732), any time."
        ]],
        ["Be kind to yourself", [
          "Ask: \"Would I talk to a friend like this?\" Then say to yourself what you'd say to them.",
          "Look for the pattern. Is it always 5 pm, when you're hungry, or when you're running late? Change that first."
        ]],
        ["When to get help", [
          "If you might hurt your child or someone else, make sure your child is safe, leave the room and call Lifeline on 13 11 14. In danger now: 000.",
          "If anger or feeling flat keeps coming back, see your GP. That's a normal thing to ask for help with."
        ]]
      ],
      "Work out your earliest sign of anger, and tell your partner or a friend what it is.",
      ["repair", "feel-coach", "relationship-before-baby"],
      [link.anger, link.selfkind, link.conflict], [SRC.rc, "Parent apologies study 2025 (288 teens)", "van Eldik et al. 2020 (parents' conflict, 169 studies)", "Davies et al. 2025 (constructive conflict, 238 children)"]),

    F("feel-each", "kids", "3–12 years", "🎨", "Feeling by feeling: what to say and do",
      "Anger, sadness, jealousy, shame and more: what each one is for, words to say, and what helps.",
      [
        ["😠 Anger", [
          "It often says \"that's not fair\" or \"I want that to stop\". Hurt or fear can sit underneath.",
          "Say: \"You're furious he took it. I won't let you hit.\"",
          "Help the body slow down first. Talk later."
        ]],
        ["😢 Sadness", [
          "It says \"I've lost something that matters\".",
          "Say: \"You really miss her. I'm here.\" Then stop talking and stay.",
          "Don't rush to cheer them up. A treat or a joke can wait."
        ]],
        ["😞 Disappointment", [
          "Say: \"You were so looking forward to it. That's a real let-down.\"",
          "Wait before you offer a plan B. Coping with small let-downs is practice for bigger ones."
        ]],
        ["💚 Jealousy", [
          "It says \"I'm worried there's less for me\".",
          "Say: \"It's hard watching me with the baby. You can tell me that.\"",
          "Give a few minutes alone together, and don't compare: \"why can't you be like your sister?\" makes it worse."
        ]],
        ["😳 Guilt and shame", [
          "Guilt says \"I did a bad thing\", and can lead to fixing it. Shame says \"I'm bad\", and makes people hide.",
          "Talk about the act, not the child: \"That hurt her. How could we put it right?\"",
          "Say: \"You made a mistake. You're still a good kid, and I still love you.\""
        ]],
        ["🙈 Embarrassment", [
          "Don't laugh, and don't retell the story in front of them.",
          "Say: \"That felt awful. It's happened to me too.\""
        ]],
        ["🫥 Loneliness and being left out", [
          "Say: \"That hurts. Do you want to tell me about it?\"",
          "Later, plan one small step together, like asking one person over."
        ]],
        ["🤩 Excitement", [
          "Big happy feelings tip into tears too. Say: \"Your body's fizzing. Let's slow it down together.\"",
          "Enjoy the good ones out loud. Feelings talk isn't only for bad days."
        ]],
        ["When they're hard on themselves", [
          "\"I'm the worst\" or \"I'm hopeless\": don't argue. Say it's okay to find things hard, but not okay to be mean to yourself.",
          "Ask: \"What would you say to a friend who missed that goal?\""
        ]],
        ["When to get help", [
          "See your GP if one feeling takes over most days for more than two weeks, or gets in the way of school, sleep, eating or friends.",
          "If they often say they hate themselves, take it seriously and get it checked. Any talk of wanting to die: get help the same day."
        ]]
      ],
      "Pick the feeling your family finds hardest, and try the sentence for it next time.",
      ["feel-coach", "siblings", "grief", "frustration", "feel-worry"],
      [link.selfkindkids, link.emotions, link.ladder], [SRC.rc + " (self-compassion 3–8, emotions)", "Wording is our own, following the five coaching steps"]),

    F("feel-games", "kids", "0–12 years", "🎲", "Feelings games: five-minute practice by age",
      "Skills are built in calm moments, not in meltdowns. Easy games to play this week.",
      [
        ["Babies", [
          "Peekaboo: a tiny worry, then relief, over and over.",
          "Build a soft tower and knock it down. Name what you see: \"Oh no, it fell! Again?\"",
          "Copy each other's faces."
        ]],
        ["1–3 years", [
          "If You're Happy and You Know It, with new verses: sad and you know it, cross and you know it.",
          "Teddy is sad. What does Teddy need?",
          "Stop and go: dance, then freeze when the music stops."
        ]],
        ["3–5 years", [
          "Guess my face: take turns acting out a feeling.",
          "Body map: draw around your child, then colour where worry, anger and excitement live.",
          "Puppets have an argument. Your child helps them sort it out.",
          "Smell the flower, blow out the candle. Practise it when everyone's happy."
        ]],
        ["5–8 years", [
          "Feelings ladder: draw five rungs, from \"fine\" to \"volcano\". Write what each rung feels like, and what helps at rungs 2 and 3, before it's too late.",
          "Board games, for waiting and losing. Lose sometimes yourself, and show how you do it.",
          "Rose and thorn at dinner: one good thing and one hard thing. Adults go first."
        ]],
        ["8–12 years", [
          "5-5-5: breathe slowly, then name 5 things you see, 5 you hear and 5 you can feel.",
          "Pause the film: \"What's he feeling? What's he showing?\" They're often different.",
          "Same thing, two stories: \"She didn't wave. What are three reasons that aren't about you?\""
        ]],
        ["Does play help?", [
          "It looks promising. A 2025 review of 33 studies in young children found several kinds of play eased difficult feelings, and pretend play looked strongest. It didn't grade how good each study was.",
          "Active play helps too: across 25 trials, movement programs improved preschoolers' self-control overall. The result for handling emotions alone wasn't clear.",
          "Adventurous outdoor play, like climbing and going fast, goes with better wellbeing, but most of those studies can't show cause."
        ]]
      ],
      "Play one of these when everyone's in a good mood. If it's not fun, stop and try another.",
      ["try-turn-taking", "try-happy-sad", "try-feel-better", "try-dont-peek", "feel-calm"],
      [link.playpre, link.playschool, link.ladder, link.ground], [SRC.rc + " (play and emotions, 0–8; emotional ladder; grounding)", "Play and emotions review 2025 (33 studies)", "Physical activity and self-regulation meta-analysis 2026 (25 trials, preschoolers)", "Outdoor risky play review 2026 (74 studies)"]),

    F("feel-friends", "kids", "1–12 years", "🤗", "Kindness, saying sorry and friendships by age",
      "When children start to care, share and make up, and how to help without forcing it.",
      [
        ["1–3 years", [
          "They notice when someone's upset and may try to help. Sharing a toy is still very hard.",
          "Stay close and help with turns. Say how others feel: \"Kipper's upset. Let's give the ball back and see if that helps.\""
        ]],
        ["3–5 years", [
          "Starts to comfort friends and play together.",
          "Ask instead of telling: \"He's got no crayons left. What could we do so you can both draw?\"",
          "Give them real jobs that help someone, and notice it."
        ]],
        ["5–8 years", [
          "Rules and fairness matter a lot. Friendships change quickly, and that's normal.",
          "Keep playdates short, 1–2 hours. Put away the toys they can't bear to share, and have an activity ready.",
          "One or two friends is plenty. So is liking your own company."
        ]],
        ["8–12 years", [
          "Friends get closer, so falling out hurts more.",
          "Teach the middle way: \"I don't like it when you do that. Please stop.\" Being kind doesn't mean saying yes to everything.",
          "How friends treat each other matters more than how many there are. Across 233 studies, unkind, fighting friendships seemed more tied to loneliness and low mood than the number of friends."
        ]],
        ["Teaching sorry", [
          "Calm first. A forced \"sorry\" at the peak is just a word.",
          "Then three parts: what I did, how you felt, how I'll fix it. Fixing can be a drawing, an ice pack or rebuilding the tower.",
          "By about 5, children see that a reason can matter as well: \"I thought it was mine\" helps explain a mix-up.",
          "The other child doesn't have to forgive straight away.",
          "Let them hear you say it to them."
        ]],
        ["When to get help", [
          "See your child health nurse or GP if your child isn't interested in other children by 3, doesn't do pretend play by 3, or doesn't show empathy by 4.",
          "Talk to the teacher if your child is often alone and unhappy about it, or friendships are stopping them going to school. If it's repeated and one-sided, see the Bullying card."
        ]]
      ],
      "Catch one kind thing your child does and say exactly what it did for the other person.",
      ["friends", "sharing", "bullying", "try-stickers", "try-best-friend"],
      [link.kind, link.friends, link.playpre], [SRC.rc, "Friendship and mood meta-analysis 2020 (233 studies)", "Children and apologies study 2023 (4 and 5-year-olds)", SRC.talk]),

    F("feel-neuro", "kids", "All ages", "🧩", "Feelings when your child is autistic or has ADHD",
      "Same feelings, different wiring. How to spot overload, get through a meltdown and build skills that fit.",
      [
        ["What can be different", [
          "ADHD: feelings can come faster, hit harder and last longer. They may also have more to manage, like trouble in class or with friends.",
          "Autism: a feeling might show up as heat, a sore tummy or \"I'm bored\". About half of autistic people in one review had real trouble identifying their own feelings, compared with about 1 in 20 others. That means half don't.",
          "None of this is naughtiness or bad parenting. Every child is different, so ask yours what it's like if they can tell you."
        ]],
        ["A meltdown isn't a tantrum", [
          "A tantrum usually wants something. A meltdown is being completely overwhelmed, often after stress has built up all day.",
          "So rewards, consequences and reasoning won't stop one. Less of everything will."
        ]],
        ["When you see it coming", [
          "Signs: covering ears, pacing, rocking, hiding, a change in voice.",
          "Turn things down: noise, light, people, talking.",
          "Offer two or three choices, with pictures if that's easier: headphones, a quiet room, a walk.",
          "Don't say \"calm down\". It can add stress."
        ]],
        ["During a meltdown", [
          "Get them somewhere safe if you can, and move other people away.",
          "Give space. Don't touch them unless they want it or they're in danger.",
          "One person speaks, and says very little.",
          "Stay calm and wait."
        ]],
        ["Afterwards", [
          "They may be worn out or embarrassed. Offer something quiet and familiar.",
          "Wait at least 30 minutes before you talk about it, and only if they're ready.",
          "Write down what happened in the hours before. Patterns show up after a few."
        ]],
        ["Building skills", [
          "Start with the body: \"Your hands are tight. Are you worried?\"",
          "Use what they love. Trains, games or animals can carry a feelings chat.",
          "Draw a feelings ladder with five rungs, and agree what helps on the lower ones.",
          "Practise headphones, breaks and breathing when they're calm.",
          "Ask school for small changes, like leaving class five minutes early to miss the crowd."
        ]],
        ["What the evidence says", [
          "Across 55 studies, autistic children had more difficulty managing emotions on average, and support programs helped.",
          "Zones of Regulation is popular in schools. We found only small early studies of it. One had 14 autistic children and no comparison group, so \"promising\" is as far as we'd go."
        ]],
        ["When to get help", [
          "Start with your GP or paediatrician if meltdowns are frequent, someone's getting hurt, or your child is missing school. You don't need a diagnosis to ask.",
          "New or sudden changes can mean pain, illness, bullying or poor sleep, so get those checked too."
        ]]
      ],
      "Pick one place that often ends in a meltdown and change one thing: the noise, the timing or the length.",
      ["feel-calm", "feel-coach", "milestones", "feel-culture"],
      [link.meltdown, link.autism, link.adhd, link.ladder], [SRC.rc + " (autistic meltdowns; autism and emotions; ADHD and emotions)", "Autism and emotion regulation meta-analysis 2024 (55 studies)", "Alexithymia in autism meta-analysis 2019 (15 studies)", "Zones of Regulation feasibility study 2024"]),

    F("feel-culture", "kids", "All ages", "🌏", "Feelings, family and culture",
      "Most parenting research comes from a few countries. Resources made with and for more families.",
      [
        ["Good to know", [
          "Families show feelings in different ways. Some talk about them, some show love through food, help, jokes or time together. Most studies behind these cards are from the US and Europe, so use what fits your family.",
          "Use the language you feel in. Feeling words in any language count, and you don't have to switch to English."
        ]],
        ["Aboriginal and Torres Strait Islander families", [
          "Parenting our way was made with Aboriginal and Torres Strait Islander parents, families and workers. It has short videos and guides on children's feelings, growing strong minds, neurodivergence and the ups and downs of being a parent.",
          "It talks about social and emotional wellbeing as connection to all the things that keep us well, like family, community, culture and Country.",
          "WellMob collects online wellbeing resources for Aboriginal and Torres Strait Islander people.",
          "13YARN (13 92 76) is a free crisis line run by Aboriginal and Torres Strait Islander people, 24 hours a day."
        ]],
        ["Why we point you there", [
          "Mainstream research has mostly left these families out. In a 2024 review of Australian parenting program trials, only 93 of 15,559 parents were identified as Aboriginal or Torres Strait Islander.",
          "So we can't say how well the advice in these cards fits, and we'd rather send you to people who can."
        ]],
        ["Other languages", [
          "Raising Children has parenting guides in many languages, including Arabic, Chinese, Dari, Hindi, Korean, Turkish and Vietnamese. Search for your language on its site.",
          "Need an interpreter for a phone line or an appointment? Call TIS National on 131 450."
        ]]
      ],
      "Ask a grandparent or older relative how feelings were handled when they were little. What would you keep?",
      ["feel-coach", "feel-words", "feel-neuro"],
      [link.ourway, link.wellmob, link.yarn], ["Emerging Minds: Parenting our way", "WellMob", "13YARN", "Medical Journal of Australia scoping review 2024 (109 publications)", SRC.rc]),

    F("feel-teen-calm", "teens", "10–19 years", "🌊", "When a teen is overwhelmed: what to do, step by step",
      "Anger, a bad mark or a broken heart. Five steps for the moment, and what helps afterwards.",
      [
        ["In the moment", [
          "1. Stop, and work out the feeling before you react. \"My teacher hates me\" may mean \"I'm disappointed\".",
          "2. Name it as a guess: \"You seem really frustrated with that mark.\" At the peak this works better than \"Are you angry?\"",
          "3. Say nothing. Count slowly to 5. They may solve it themselves.",
          "4. Stay near, and give space if they want it: \"I'll be just outside your door.\" Don't suggest breathing or a walk yet.",
          "5. When they're calm, sort it out. Ask if they want help first."
        ]],
        ["If it's about a rule", [
          "Name the feeling, keep the rule and skip the debate: \"I know you're angry you can't go. We're not okay with a party with no adults there.\"",
          "Come back to the behaviour later: \"It's fine to be furious. It's not okay to kick the wall.\""
        ]],
        ["If they walk out", [
          "Match it to their age and how safe it is. You might follow, call after a few minutes, or wait.",
          "If you think they're in danger, call 000."
        ]],
        ["Break-ups and crushes", [
          "The feelings are real even if it lasted three weeks. Don't joke about it or say there are plenty more.",
          "Offer time, a shoulder and something to do. Listen more than you advise.",
          "If they're still very low after a few weeks, see your GP."
        ]],
        ["What helps the rest of the time", [
          "Sleep. When teens in studies were kept short of sleep, their moods got worse.",
          "Being kinder to themselves. Teens who are tend to have less distress (19 studies). It's a link, not proof.",
          "You. Teens with warmer relationships with parents and friends tend to show more empathy.",
          "Arguments usually peak in the early teens. On their own, they're not a sign you've lost them."
        ]],
        ["When to get help", [
          "See your GP or headspace if low mood, worry or anger lasts two weeks or more, or they're using alcohol, drugs or self-harm to cope.",
          "Any talk of suicide or self-harm: ask directly, stay with them and get help the same day. See the Get help page."
        ]]
      ],
      "Next time, name the feeling, then count to 5 before you say anything else.",
      ["feel-teens", "teen-mental-health", "teen-consent", "teen-health-basics"],
      [link.teencalm, link.teenrel, link.teenchange], [SRC.rc, "Sleep and emotion regulation review 2022", "Self-compassion in teens meta-analysis 2017", "Empathy and relationships meta-analysis 2019"])
  );
})();
