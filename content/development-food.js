// Development, extra needs and food guides (kind "guide"). Loaded after kids-safety.js.
// Sources, cross-checks and disagreements: sources/Development, Food, School and Family Life - Research Findings (Dec 2026).md
(function () {
  const C = window.CONTENT;
  const RC = "https://raisingchildren.net.au/";
  const AZ = RC + "guides/a-z-health-reference/";
  const RCH = "https://www.rch.org.au/kidsinfo/fact_sheets/";
  const NHS = "https://www.nhs.uk/conditions/";
  const EFH = "https://www.eatforhealth.gov.au/food-essentials/how-much-do-we-need-each-day/";
  const LINE = "Free advice for children aged 8 and under: call Thriving Kids, 1800 882 436. Child and family health nurses, 7 days, 7am to midnight (Sydney time). You don't need a diagnosis.";
  const LOST = "Any age: your child loses skills they had, such as words, eye contact or walking. See a GP or child health nurse promptly.";

  const cards = [
    // ---------- DEVELOPMENT BY AGE ----------
    {
      id: "dev-baby", stage: "baby", title: "What babies learn, 3 to 12 months", emoji: "🧸",
      blurb: "Rolling, babbling, crawling and first words, and when to ask.",
      guidance: [
        "Babies do things in different orders and at different speeds. Look at the overall direction, not one skill.",
        "AROUND 5 TO 6 MONTHS. Many roll, reach for things, babble, and sit with some support.",
        "AROUND 8 TO 9 MONTHS. Many babble strings like \"mama\" and \"dada\", start to crawl or pull up, look for hidden toys, and get upset when you leave. That last one is a good sign: they know who you are.",
        "AROUND 11 TO 12 MONTHS. Many point, wave, say 1 or 2 words, follow simple instructions, and stand or take first steps.",
        "Standing and walking alone can come any time from about 8 to 18 months. Late in the range is still in the range.",
        "WHAT HELPS. Talk through your day, copy their sounds, read together, and give them lots of floor time to move.",
        "BORN EARLY? Count from the due date, not the birthday, until at least 2."
      ],
      help_when: [
        LOST,
        "By 6 months: no eye contact, or doesn't look at you when you say their name.",
        "By 12 months: no sounds, gestures or back-and-forth games to communicate.",
        "By 18 months: not walking.",
        "Sudden jerks, nods or arm lifts that come in clusters, often around sleep. They can be infantile spasms, a kind of seizure that needs treatment fast. Film it and go to emergency the same day.",
        "Any age: you're worried. You know your baby best, and it's fine to ask for a second opinion.",
        LINE
      ],
      links: [
        { t: "Sydney Children's Hospitals: infantile spasms", url: "https://www.schn.health.nsw.gov.au/factsheets/infantile-spasms" },
        { t: "Raising Children: development tracker, 3 to 12 months", url: RC + "babies/development/development-tracker-3-12-months" },
        { t: "Raising Children: developmental delay", url: AZ + "developmental-delay" },
        { t: "Raising Children: losing skills", url: AZ + "developmental-regression" }
      ],
      tip: "Put a favourite toy just out of reach at floor time, and see how they solve it.",
      sources: ["Sydney Children's Hospitals Network", "Raising Children Network"]
    },
    {
      id: "dev-preschool", title: "What children learn, 3 to 5", emoji: "🎨",
      blurb: "Talking, moving, counting and doing things for themselves.",
      guidance: [
        "These are what many children do by each age. Yours may be ahead in one area and behind in another.",
        "BY 3. Runs and jumps. Speaks in sentences of about 3 to 5 words.",
        "BY 4. Sentences of about 5 or 6 words. Follows instructions with 2 or 3 steps, counts up to 4 objects, and most adults can understand them.",
        "BY 5. Longer sentences, of up to about 9 words. Counts to 10, dresses themselves, manages buttons, and may write their first name.",
        "PRETEND PLAY takes off from 3: dress-ups, puppets, tall stories, and sometimes an imaginary friend. All healthy.",
        "Even at 5 they can't always tell real from made-up, so scary stories can feel real.",
        "WHAT HELPS. Read every day, let them do things slowly for themselves, play with other children, and answer the endless \"why?\""
      ],
      help_when: [
        LOST,
        "At 3: no short sentences or questions, or little interest in books.",
        "Strangers can't understand most of what they say by 4.",
        "They don't play with or notice other children, can't follow simple instructions, or everyday tasks are much harder than for others their age.",
        LINE
      ],
      links: [
        { t: "Raising Children: 3 to 4 years", url: RC + "preschoolers/development/development-tracker/3-4-years" },
        { t: "Raising Children: 4 to 5 years", url: RC + "preschoolers/development/development-tracker/4-5-years" },
        { t: "Raising Children: imagination in preschoolers", url: RC + "preschoolers/play-learning/play-preschooler-development/imagining-play-preschoolers" }
      ],
      tip: "Give one instruction with two steps, like \"find your shoes and bring them here\", and watch how they go.",
      sources: ["Raising Children Network"]
    },
    {
      id: "dev-school-age", title: "What children learn, 5 to 8", emoji: "🚲",
      blurb: "Reading, friendships and growing independence in the early school years.",
      guidance: [
        "AGES 5 TO 6. Full sentences, skipping, learning to tie shoelaces, and knowing their address.",
        "AGES 6 TO 8. Simple adding, then reading alone. They get better at waiting and at seeing how others feel.",
        "Mixing up b and d is still common at this age. On its own it isn't a sign of dyslexia.",
        "They still need your help to brush their teeth until about 8.",
        "Friends start to matter a lot, and so does fairness. Fallings-out are normal and good practice.",
        "WHAT HELPS. One real job at home, time to play without a plan, reading together even after they can read alone, and plenty of sleep."
      ],
      help_when: [
        LOST,
        "Reading, writing or number work is much harder than for classmates, even with extra help.",
        "They can't make or keep any friends, or are often left out.",
        "They're very worried, sad or angry for more than a couple of weeks.",
        "Their teacher raises a concern. Ask what they've seen, and get hearing and eyesight checked first."
      ],
      links: [
        { t: "Raising Children: 5 to 6 years", url: RC + "school-age/development/development-tracker/5-6-years" },
        { t: "Raising Children: 6 to 8 years", url: RC + "school-age/development/development-tracker/6-8-years" }
      ],
      tip: "Teach your child your address and one phone number, as a song if it helps.",
      sources: ["Raising Children Network"]
    },
    // ---------- TALKING ----------
    {
      id: "dev-language", stage: "toddler", title: "Is my child late to talk?", emoji: "🗣️",
      blurb: "What to expect by each age, and why it's worth asking early.",
      guidance: [
        "About 1 in 3 two-year-olds are \"late talkers\". Most catch up by about 4. Nobody can tell early on which ones will, so don't wait and see.",
        "AROUND 12 MONTHS: first words. AROUND 18 MONTHS: often 20 or more words. AROUND 2: joins 2 or 3 words, like \"mummy car\".",
        "GET A HEARING CHECK FIRST. Even mild or on-and-off hearing loss can slow talking, and a normal newborn test doesn't rule it out.",
        "You can see a speech pathologist without a GP referral.",
        "Two languages don't cause a language delay. Keep speaking yours.",
        "WHAT HELPS. Get face to face, follow what they're looking at, name it, then wait. If they say \"car\", say \"yes, red car\". Read and sing every day.",
        "SIGNS, PICTURES OR A TALKING APP can help a child share what they want while words are coming. Studies haven't found that they stop children talking. A speech pathologist can help you choose.",
        "Don't make them say it properly before they get what they want. It turns talking into a test.",
        "LASTING DIFFICULTY. About 1 in 14 children have developmental language disorder (DLD): real, lasting trouble with understanding or using words. It often runs in families, is usually diagnosed from 4 or 5, and isn't caused by parenting."
      ],
      help_when: [
        LOST,
        "By 12 months: no sounds, gestures or back-and-forth games.",
        "By 18 months: no single words, or doesn't respond to everyday instructions.",
        "By 2: fewer than about 50 words, not joining two words, or only copying what others say.",
        "At 3: no short sentences, or doesn't ask questions.",
        "You were told not to worry, but still do. Ask for a second opinion.",
        LINE
      ],
      links: [
        { t: "Raising Children: language delay", url: RC + "babies/development/language-development/language-delay" },
        { t: "Raising Children: language at 1 to 2 years", url: RC + "toddlers/development/language-development/language-1-2-years" },
        { t: "Raising Children: developmental language disorder", url: AZ + "developmental-language-disorder-dld" },
        { t: "Raising Children: Key Word Sign", url: RC + "autism/therapies-guide/key-word-sign" },
        { t: "Speech Pathology Australia", url: "https://www.speechpathologyaustralia.org.au/" }
      ],
      tip: "Add one word to whatever they say. \"Dog!\" \"Big dog!\"",
      sources: ["Raising Children Network", "Speech Pathology Australia", "American Speech-Language-Hearing Association"]
    },
    {
      id: "dev-speech-clear", title: "Unclear speech and stuttering", emoji: "💬",
      blurb: "Which sounds come when, and why a stutter is worth an early call.",
      guidance: [
        "HOW MUCH STRANGERS UNDERSTAND. About half at 2½, about three-quarters at 4 to 5, and nearly everything by 6 to 7.",
        "SOUNDS COME IN ORDER. By about 3: p, b, m, n, h, d, k, g, t, w, f, y. By 4 to 5: sh, ch, j, s. By about 6: l, r, v. By 7 to 8: th and z. So \"wabbit\" at 4 is normal.",
        "Don't correct them. Say it back the right way: \"I saw a wabbit!\" \"You saw a rabbit! Where?\"",
        "STUTTERING usually starts between 2 and 4, sometimes overnight. Repeated sounds or words, long stretched sounds, or getting stuck. It can come and go.",
        "You didn't cause it, and nor did a fright or a new baby.",
        "Some children grow out of it, but nobody can predict which. See a speech pathologist early. The Lidcombe Program, which parents do at home with a therapist's guidance, works best before 6.",
        "When they stutter, keep eye contact, talk calmly yourself, and let them finish. Don't say \"slow down\" or finish the word."
      ],
      help_when: [
        "Your child stutters, at any age. Book a speech pathologist. No referral needed.",
        "Strangers can't understand most of what they say by 4, or their speech frustrates or embarrasses them.",
        "They avoid talking, or are teased about it.",
        "Speech suddenly becomes slurred, or they suddenly can't speak: call 000."
      ],
      links: [
        { t: "Raising Children: stuttering", url: AZ + "stuttering" },
        { t: "NHS: stammering, and how to talk with someone who does", url: NHS + "stammering/treatment/" },
        { t: "Raising Children: speech disorders", url: RC + "babies/development/language-development/speech-disorders" },
        { t: "Speech Pathology Australia", url: "https://www.speechpathologyaustralia.org.au/" }
      ],
      tip: "Pick one word they say differently, and use it correctly yourself five times today without mentioning it.",
      sources: ["Raising Children Network", "Speech Pathology Australia"]
    },
    // ---------- EXTRA NEEDS ----------
    {
      id: "dev-autism", title: "Autism: signs and what to do", emoji: "♾️",
      blurb: "Signs by age, why some children are missed, and how assessment works.",
      guidance: [
        "Autism is a different way of experiencing the world. People are born autistic. Vaccines don't cause it, and nor does your parenting.",
        "No single sign means autism. It's a pattern in how a child communicates, connects, plays and handles their senses.",
        "UNDER 3. Often doesn't respond to their name, rarely points or shows you things, little eye contact, few gestures, or repeats movements or play over and over.",
        "PRIMARY SCHOOL. Finds back-and-forth talk hard, takes words very literally, has strong interests, needs sameness, or is very sensitive to noise, clothes or food.",
        "TEENS. Friendships get complicated and exhausting. Some come home from a \"good\" school day and fall apart.",
        "OFTEN MISSED. Some children, many of them girls, copy others to fit in. This is called masking. Their signs are quieter and they may be diagnosed late.",
        "ASSESSMENT. There's no blood test or scan. One or more trained professionals talk with you, watch your child, and ask about home and school. Start with your GP or child health nurse.",
        "WANDERING. Many autistic children wander or run off, and often head for water. Drowning causes most of the deaths. Fit door alarms, high latches and pool fencing, have them wear ID, teach swimming, and keep a plan with a recent photo. If they go missing, check water first and call 000 straight away.",
        "THEY CAN LISTEN WITHOUT LOOKING AT YOU. Eye contact can be uncomfortable, and looking away may help them take in what you say. Don't make them look. Use short, clear sentences and give them time to answer.",
        "DON'T WAIT for a diagnosis to get help. Support can start with what your child finds hard today.",
        "GOOD SUPPORT works with your child's strengths and doesn't try to make them look less autistic. Be wary of anything that promises a cure."
      ],
      ideas: [
        "If a child you know is autistic, invite them. Ask their parents what would help, such as coming early, a quiet room, or leaving when they've had enough.",
        "Let them join in their own way. Watching, or playing beside the others, counts."
      ],
      help_when: [
        LOST,
        "By 12 months: doesn't respond to their name, or doesn't use gestures like pointing or waving.",
        "Any age: you see a pattern of these signs, or their teacher does. Ask your GP about an assessment.",
        "They're hurting themselves, can't go to school, or talk about not wanting to live. Get help today: your GP, Kids Helpline on 1800 55 1800, or Lifeline on 13 11 14. Danger: call 000.",
        "Thriving Kids Autism Helpline: 1300 654 789, weekdays 8am to 7pm. " + LINE
      ],
      links: [
        { t: "Raising Children: autism and wandering", url: "https://raisingchildren.net.au/autism/behaviour/common-concerns/wandering-asd" },
        { t: "AAP: wandering tips", url: "https://www.healthychildren.org/English/health-issues/conditions/Autism/Pages/Autism-Wandering-Tips-AAP.aspx" },
        { t: "Raising Children: early signs of autism", url: RC + "guides/thriving-kids/developmental-concerns/early-signs-of-asd" },
        { t: "Raising Children: signs at 6 to 11", url: RC + "autism/learning-about-autism/assessment-diagnosis/signs-of-autism-children-6-11-years" },
        { t: "Raising Children: signs in teens", url: RC + "autism/learning-about-autism/assessment-diagnosis/signs-of-autism-in-teens" },
        { t: "Raising Children: autism diagnosis", url: RC + "autism/learning-about-autism/assessment-diagnosis/autism-diagnosis" },
        { t: "Royal Children's Hospital: autism", url: RCH + "Autism_spectrum_disorder/" },
        { t: "NHS: signs of autism in children", url: NHS + "autism/signs-in-children/" },
        { t: "Newcastle Hospitals (NHS): social interaction and autistic children", url: "https://www.newcastle-hospitals.nhs.uk/resources/understanding-and-supporting-the-social-interaction-of-autistic-children-and-young-people/" }
      ],
      tip: "Keep a note on your phone for two weeks: what happened, what came before it, and what helped. It makes any appointment more useful.",
      sources: ["American Academy of Pediatrics", "Raising Children Network", "Royal Children's Hospital Melbourne", "NHS", "World Health Organization"]
    },
    {
      id: "dev-adhd", title: "ADHD: signs, help and medicine", emoji: "⚡",
      blurb: "More than being busy: what it looks like, and what helps.",
      guidance: [
        "ADHD is a difference in how the brain manages attention and impulses. It isn't naughtiness, laziness or bad parenting.",
        "THREE PATTERNS. Mostly inattentive (dreamy, loses things, doesn't finish). Mostly hyperactive and impulsive (always moving, interrupts, acts first). Or both. The dreamy kind is easy to miss.",
        "Every child does these things sometimes. With ADHD it starts before 12, lasts, shows up in more than one place, and gets in the way of daily life.",
        "ASSESSMENT. There's no single test. A paediatrician, psychiatrist or psychologist gathers information from home and school. Some GPs can now diagnose it too, depending on your state.",
        "They should also check sleep, hearing, eyesight, learning and anxiety. These can look like ADHD, or come with it.",
        "UNDER 5. UK guidance says parent training comes first. It isn't a verdict on your parenting. It teaches skills for a child who needs more than usual.",
        "MEDICINE. Stimulants are the most effective treatment for the symptoms. Not every child needs them. Less hunger is the most common side effect. Height, weight, heart rate and blood pressure should be checked at least every 6 months.",
        "MEDICINE SAFETY. Keep it locked away. Give it yourself, agree who gives each dose so it's never doubled, and never share it. Talk to the prescriber before stopping.",
        "WHAT ISN'T RECOMMENDED. UK guidance says not to use fish oil supplements to treat ADHD, and not to cut out food colourings as a general treatment.",
        "AT HOME. One short instruction at a time, picture checklists, a timer, movement breaks, and quick praise for what goes right."
      ],
      help_when: [
        "It's hurting their learning, friendships or confidence, at home and at school. See your GP, and bring notes from the teacher.",
        "Too much medicine, or someone else took it: call Poisons Information, 13 11 26, straight away, even with no symptoms. Collapsed, having a seizure or can't be woken: 000.",
        "On medicine: chest pain, fainting or a racing heart. Call 000 for chest pain or collapse. For a big mood change, poor sleep or weight loss, call the prescriber.",
        "They say they're bad or stupid, or that they don't want to be here. Take it seriously and get help the same day. Kids Helpline, 1800 55 1800, any time. In danger now: 000."
      ],
      links: [
        { t: "healthdirect: ADHD medicines", url: "https://www.healthdirect.gov.au/medicines/adhd-medicine" },
        { t: "Raising Children: ADHD", url: AZ + "adhd" },
        { t: "Royal Children's Hospital: ADHD", url: RCH + "ADHD_attention_deficit_hyperactivity_disorder/" },
        { t: "Australian ADHD guideline (AADPA)", url: "https://adhdguideline.aadpa.com.au/" },
        { t: "NHS: ADHD in children and teenagers", url: NHS + "adhd-children-teenagers/" },
        { t: "UK guideline (NICE NG87)", url: "https://www.nice.org.uk/guidance/ng87/chapter/Recommendations" }
      ],
      tip: "Swap one long instruction for a short one. Get close, say their name, say one thing, then wait.",
      sources: ["healthdirect", "Raising Children Network", "Royal Children's Hospital Melbourne", "Australasian ADHD Professionals Association", "NHS", "NICE (UK)"]
    },
    {
      id: "dev-learning", title: "Dyslexia and trouble with numbers", emoji: "🔤",
      blurb: "Bright but stuck on reading, spelling or maths: signs and real help.",
      guidance: [
        "Dyslexia is lasting trouble with reading and spelling words. It has nothing to do with how clever a child is, and it often runs in families.",
        "BEFORE SCHOOL. Trouble with rhymes, learning nursery rhymes, or remembering things in order, such as days of the week.",
        "AT SCHOOL. Guesses words from the first letter or the picture, can't sound out or blend, reads slowly, and spells the same word several ways.",
        "TEENS. Avoid reading aloud, run out of time in tests, and write far less than they can say.",
        "TROUBLE WITH NUMBERS (dyscalculia). Still counts on fingers long after classmates, can't tell which number is bigger, and can't hold on to number facts.",
        "WHAT WORKS FOR READING. Clear, step-by-step teaching of letter sounds and blending, often and for long enough. Not guessing from pictures, or memorising the shape of words.",
        "Coloured glasses and overlays aren't a treatment. A review of 51 papers found any benefit was small, or no better than a placebo. Do get their eyes tested, though.",
        "TAKE THE LOAD OFF. Audiobooks, text-to-speech and extra time let them keep learning while reading catches up.",
        "GETTING HELP. Talk to the teacher first. Schools usually give extra teaching and see how it goes. A psychologist can do a full assessment. Help shouldn't wait for one."
      ],
      help_when: [
        "Extra help at school for 6 months hasn't moved their reading or maths. Ask about an assessment.",
        "They dread school, get tummy aches before it, or call themselves dumb.",
        "Hearing or eyesight hasn't been checked. Do this first."
      ],
      links: [
        { t: "Raising Children: dyslexia", url: AZ + "dyslexia" },
        { t: "Raising Children: dyscalculia", url: AZ + "dyscalculia" },
        { t: "AUSPELD: help in your state", url: "https://auspeld.org.au/" },
        { t: "NHS: dyslexia in children", url: NHS + "dyslexia-in-children/" },
        { t: "Review: coloured lenses and reading (2016)", url: "https://pubmed.ncbi.nlm.nih.gov/27580753/" }
      ],
      tip: "Read their schoolbook aloud to them tonight, and just talk about the story.",
      sources: ["Raising Children Network", "AUSPELD", "NHS"]
    },
    {
      id: "dev-coordination", title: "Very clumsy? Coordination difficulties", emoji: "🤸",
      blurb: "When buttons, balls and handwriting stay hard.",
      guidance: [
        "Some children have lasting trouble with coordination. It's called developmental coordination disorder (DCD), and sometimes dyspraxia. It affects about 5 to 6 in 100 children.",
        "SIGNS. Falls and bumps into things a lot. Buttons, cutlery, scissors, handwriting, catching or riding a bike are much harder than for friends.",
        "It isn't laziness or low intelligence. It just takes them far more effort.",
        "It's hard to diagnose before 5, because children vary so much.",
        "It's more common in children born early, and in boys.",
        "WHO HELPS. An occupational therapist or physiotherapist. They work on the actual tasks your child wants to do.",
        "AT HOME. Break a skill into steps and practise a little, often. Try elastic laces, chunky pencils and Velcro. Choose activities where they compete with themselves, like swimming."
      ],
      help_when: [
        LOST,
        "They were coordinated and have become clumsy or weak, or one side works less well. See a doctor the same day. With headaches, vomiting, drowsiness or a change in eyesight, go to emergency. If it's sudden, call 000.",
        "Everyday tasks are a daily struggle at 5 or older. Ask your GP about an occupational therapist.",
        "They've stopped joining in sport or play because of it."
      ],
      links: [
        { t: "Sydney Children's Hospitals: brain and spinal cord cancers", url: "https://www.schn.health.nsw.gov.au/factsheets/brain-and-spinal-cord-cancers" },
        { t: "Raising Children: DCD", url: AZ + "developmental-coordination-disorder-dcd" },
        { t: "NHS: developmental coordination disorder", url: NHS + "developmental-coordination-disorder-dyspraxia/" }
      ],
      tip: "Pick one task they want to master. Practise it for 5 minutes a day, at a calm time.",
      sources: ["Sydney Children's Hospitals Network", "Raising Children Network", "NHS"]
    },
    {
      id: "dev-assessment", title: "Getting an assessment and choosing help", emoji: "🧭",
      blurb: "Who to see, what to bring, and how to spot a therapy that won't work.",
      guidance: [
        "START WITH. Your GP or child health nurse, plus your child's teacher or educator. Ask for hearing and eyesight checks.",
        "ASK EARLY. Waits for paediatricians and public clinics can be long. Ask to go on a cancellation list, and what you can do in the meantime.",
        "BRING. A short list of worries with real examples, your child's health record, school reports, and any earlier assessments. Take someone with you to write notes.",
        "ASK AT THE END. \"What do you think is going on? What are the next steps? What can we do at home this week? Who do we call if it gets harder?\"",
        "Tell your child simply: \"We're seeing someone who helps kids with things that are tricky. You're not in trouble.\"",
        "CHOOSING A THERAPY. Ask what it claims to do, how they'll measure it, whether it was tested against a group that didn't get it, and whether other researchers found the same.",
        "WALK AWAY IF. It promises a cure, works for everything, relies on success stories, must be paid for up front, or tells you to stop prescribed treatment.",
        "More hours isn't always better. Children need time to play and rest, and you need a life you can keep up."
      ],
      help_when: [
        "You feel brushed off. Ask, \"What would you want to see before we act?\" and get a second opinion.",
        LOST,
        LINE
      ],
      links: [
        { t: "Raising Children: first meetings with professionals", url: RC + "disability/services-support/working-with-professionals/meeting-with-professionals" },
        { t: "Raising Children: choosing therapies", url: RC + "adhd/therapies-services-support/adhd-therapies/choosing-early-interventions" },
        { t: "Raising Children: Thriving Kids questions answered", url: RC + "guides/thriving-kids/thriving-kids-program-your-questions-answered" },
        { t: "Department of Health: Thriving Kids", url: "https://www.health.gov.au/our-work/thriving-kids" }
      ],
      tip: "Write down your top three questions before any appointment, and hand them over at the start.",
      sources: ["Raising Children Network", "Australian Government Department of Health, Disability and Ageing"]
    },
    {
      id: "dev-after-diagnosis", title: "After a diagnosis", emoji: "💚",
      blurb: "Your feelings, telling your child, and looking after brothers and sisters.",
      guidance: [
        "Relief, grief, guilt, anger, or nothing at all: every reaction is normal, and they can come back at birthdays or new schools.",
        "Your child is the same child they were yesterday. The diagnosis is a map, not a verdict.",
        "You and your partner may feel different things at different times. Neither of you is doing it wrong.",
        "TELL YOUR CHILD in simple, true, positive words. \"Your brain works in its own way. That's why noise is hard, and why you're great at noticing things.\" Children often already know they're different, and a name can be a relief.",
        "Let them have a say in who else is told.",
        "BROTHERS AND SISTERS. Explain it at their level. Make regular one-on-one time. Let them be cross or embarrassed without guilt. Don't turn them into a second parent.",
        "GO ONE STEP AT A TIME. Pick the one or two things that would make the biggest difference now. You don't have to start everything.",
        "FIND OTHER PARENTS. People who live it often have the most useful advice."
      ],
      help_when: [
        "You feel flat, hopeless or anxious most days for two weeks. See your GP.",
        "A sibling withdraws, acts out or takes on too much.",
        "You're at breaking point. Lifeline, 13 11 14, any time. Carer Gateway, 1800 422 737, offers counselling and breaks for carers. Weekdays, 8am to 5pm."
      ],
      links: [
        { t: "Raising Children: parents' feelings about additional needs", url: RC + "adhd/adhd-family-life/family-relationships/parent-feelings-additional-needs" },
        { t: "Raising Children: siblings of children with disability", url: RC + "teens/family-life/siblings/roles-siblings-of-children-with-disability" },
        { t: "Siblings Australia", url: "https://siblingsaustralia.org.au/" },
        { t: "Carer Gateway", url: "https://www.carergateway.gov.au/" }
      ],
      tip: "Give each sibling ten minutes alone with you this week, doing something they choose.",
      sources: ["Raising Children Network", "Siblings Australia", "Carer Gateway"]
    },
    {
      id: "dev-school-support", title: "Getting support at school", emoji: "🏫",
      blurb: "Your child's rights, learning plans, and adjustments that help.",
      guidance: [
        "Under the Disability Standards for Education, schools must make reasonable adjustments so a child with disability can take part like others. They must talk with you about them. Public, Catholic or independent, it's the law. A school can only refuse a change if it can show it would be unjustifiably hard.",
        "Disability is defined broadly here. It includes autism, ADHD and dyslexia.",
        "ASK FOR A MEETING. \"Can we meet to make a learning plan?\" Plans have different names in different states. You can ask even without a diagnosis.",
        "A GOOD PLAN has a few clear goals, who does what, and a date to check it. Keep a copy.",
        "ADJUSTMENTS THAT OFTEN HELP. A seat away from doors and noise, one instruction at a time, a picture timetable, movement breaks, a quiet place to go, extra time, typing instead of writing, and warning before changes.",
        "TELL THEM WHAT WORKS AT HOME, and what your child is good at. Bring one page, not a folder.",
        "Follow up each meeting with a short, friendly email: what you agreed, and by when.",
        "NOT WORKING? Go to the teacher, then the learning support staff or principal, then the education department or school's governing body."
      ],
      help_when: [
        "Your child is often sent home, left out, or told they can't join a camp or class because of their disability. Ask for the reason in writing.",
        "Talks have stalled. The Australian Human Rights Commission takes disability discrimination complaints for free: 1300 656 419.",
        "Your child won't go to school. See School refusal."
      ],
      links: [
        { t: "Raising Children: education rights", url: RC + "disability/disability-rights-the-law/rights/education-rights-disability" },
        { t: "Raising Children: individual learning plans", url: RC + "autism/school-play-work/school/individual-learning-plans-ilps-children-teenagers" },
        { t: "Raising Children: classroom adjustments for ADHD", url: RC + "adhd/learning-school-work/adhd-school/educational-adjustments-kids-teens-adhd" }
      ],
      tip: "Write a half-page \"about me\" with your child for their teacher: what I love, what's hard, what helps.",
      sources: ["Raising Children Network", "Disability Standards for Education 2005"]
    },
    {
      id: "dev-gifted", title: "Very advanced for their age?", emoji: "🌟",
      blurb: "Gifted children need stretching, friends and a normal childhood.",
      guidance: [
        "Signs can include learning fast with little repetition, deep curiosity, strong memory, early reading or number skills, and preferring older company.",
        "They can be years ahead in one thing and right on their age in others. A 5-year-old who multiplies still has 5-year-old feelings.",
        "FOLLOW THEIR INTEREST. Give them deeper questions, library books and projects, not just the next year's worksheets.",
        "KEEP NOTES of what they do and when. It helps when you talk to a teacher.",
        "TESTING. IQ tests are more reliable from about 6. You only need one if a school or program asks, or if it'd change what you do.",
        "AT SCHOOL. Ask about harder work in class, joining an older group for one subject, or moving up a year. Check social readiness as well as ability.",
        "PRAISE EFFORT, and let them find things hard. Children who are always right can become scared of being wrong.",
        "A gifted child can also be autistic, or have ADHD or dyslexia. One can hide the other.",
        "Age limits on toys are about safety, such as small parts. They apply however clever your child is."
      ],
      help_when: [
        "They're bored to the point of misbehaving, or hiding what they can do to fit in.",
        "They're very anxious, a perfectionist, or lonely.",
        "There's a big gap between how they talk and how they read or write. Ask about an assessment."
      ],
      links: [
        { t: "Raising Children: identifying gifted children", url: RC + "toddlers/play-learning/gifted-talented-children/identification-of-gifted-children" },
        { t: "Raising Children: supporting their learning", url: RC + "toddlers/play-learning/gifted-talented-children/supporting-learning" },
        { t: "Australian Association for the Education of the Gifted and Talented", url: "https://www.aaegt.net.au/" }
      ],
      tip: "Ask, \"What would you like to find out about?\" and spend 20 minutes on it together.",
      sources: ["Raising Children Network"]
    },
    // ---------- FOOD ----------
    {
      id: "food-toddler", stage: "toddler", title: "Feeding a 1 to 3 year old", emoji: "🥣",
      blurb: "Family food, how much, milk, and what to do when they eat nothing.",
      guidance: [
        "From 12 months they can eat what the family eats, cut to a safe size and with no added salt or sugar.",
        "A DAY'S FOOD, AGE 2 TO 3. About 2½ serves of vegetables, 1 of fruit, 4 of grains, 1 of meat, fish, eggs, beans or tofu, and 1½ of dairy. At 1 to 2, a little less fruit and dairy.",
        "A SERVE. ½ cup cooked vegetables, 1 medium apple, 1 slice of bread, 2 eggs, or 1 cup of milk. Spread it over the day in tiny portions.",
        "THEY SEEM TO LIVE ON AIR. Growth slows after the first birthday, so hunger does too. Look at the whole week, not one dinner.",
        "SPLIT THE JOB. You choose what's served and when. They choose whether to eat, and how much. No forcing, bribing or \"one more bite\".",
        "Keep offering. It can take 10 to 15 tries or more before they accept a new food. End the meal calmly after about 20 minutes.",
        "MILK. Full-fat cow's milk from 12 months, and reduced-fat is fine from 2. At 1 to 2, more than about 2 cups a day can crowd out food and lead to low iron.",
        "Move from bottles to cups by about 12 months. It protects teeth. Toddler formula isn't needed.",
        "PLANT MILKS. Only calcium-fortified soy comes close to cow's milk. Ask your GP or dietitian before using others as the main drink. UK advice is no rice drinks under 5.",
        "CHOKING. Always sit down to eat, with you nearby. No whole nuts under 5, and no raw carrot, apple or other hard chunks, popcorn or hard lollies. Cook, grate or slice thinly. Cut grapes in quarters lengthways."
      ],
      help_when: [
        "Choking and can't breathe, cough or cry: call 000 and start back blows. See CPR and choking: age 1 and over.",
        "Losing weight, not growing, very pale or tired, or drinking mostly milk. See a GP about iron.",
        "Gags on or refuses whole textures, or eats fewer and fewer foods.",
        "Swelling, hives or vomiting after a food. If there's trouble breathing or they go floppy, use an adrenaline device if you have one, and call 000."
      ],
      links: [
        { t: "Eat for Health: serves for toddlers and children", url: EFH + "recommended-number-serves-children-adolescents-and-toddlers" },
        { t: "Raising Children: toddler not eating", url: RC + "toddlers/nutrition-fitness/common-concerns/toddler-not-eating" },
        { t: "Raising Children: learning to feed themselves", url: RC + "toddlers/nutrition-fitness/family-meals/learning-to-feed-themselves" },
        { t: "Raising Children: moving off bottles", url: RC + "toddlers/nutrition-fitness/common-concerns/weaning-off-bottle-feeding" }
      ],
      tip: "Put one new food next to two they like. Say nothing about it.",
      sources: ["Australian Dietary Guidelines", "Raising Children Network", "NHS", "American Academy of Pediatrics"]
    },
    {
      id: "food-serves", title: "How much should they eat? Ages 2 to 18", emoji: "🍽️",
      blurb: "The Australian daily serves by age, and what a serve looks like.",
      guidance: [
        "These are guides for a typical day, not targets to push. Hunger changes with growth and activity. Trust it.",
        "AGES 2 TO 3. Vegetables 2½, fruit 1, grains 4, meat and alternatives 1, dairy 1½.",
        "AGES 4 TO 8. Vegetables 4½, fruit 1½, grains 4, meat and alternatives 1½, dairy 1½ for girls and 2 for boys.",
        "AGES 9 TO 11. Vegetables 5, fruit 2, grains 4 for girls and 5 for boys, meat and alternatives 2½, dairy 3 for girls and 2½ for boys.",
        "AGES 12 TO 13. Vegetables 5 for girls and 5½ for boys, fruit 2, grains 5 for girls and 6 for boys, meat and alternatives 2½, dairy 3½.",
        "AGES 14 TO 18. Vegetables 5 for girls and 5½ for boys, fruit 2, grains 7, meat and alternatives 2½, dairy 3½.",
        "ONE SERVE OF VEGETABLES: ½ cup cooked, 1 cup of salad, or ½ a potato. FRUIT: 1 medium or 2 small pieces.",
        "ONE SERVE OF GRAINS: 1 slice of bread, or ½ cup cooked rice or pasta.",
        "ONE SERVE OF MEAT AND ALTERNATIVES: 65 g cooked red meat, 80 g chicken, 100 g fish, 2 eggs, 1 cup of beans, 170 g tofu, or 30 g nuts.",
        "ONE SERVE OF DAIRY: 1 cup of milk, 2 slices of cheese, ¾ cup of yoghurt, or 1 cup of plant milk with at least 100 mg of calcium per 100 ml.",
        "Chips, lollies, cakes and soft drink aren't in any group. Now and then is fine. They don't need to be banned, or used as a prize."
      ],
      help_when: [
        "Losing weight, or their growth has changed a lot. See a GP rather than starting a diet. Children shouldn't diet without a doctor or dietitian.",
        "Always tired, pale or short of breath. Ask about iron.",
        "Cutting out food groups, hiding food, or upset about eating. See Eating disorders and body image."
      ],
      links: [
        { t: "Eat for Health: serves by age", url: EFH + "recommended-number-serves-children-adolescents-and-toddlers" },
        { t: "Eat for Health: serve sizes", url: "https://www.eatforhealth.gov.au/food-essentials/how-much-do-we-need-each-day/serve-sizes" }
      ],
      tip: "Vegetables are the group most children miss. Add one at a time that isn't dinner, like carrot sticks after school.",
      sources: ["Australian Dietary Guidelines, National Health and Medical Research Council"]
    },
    {
      id: "food-lunchbox", title: "Lunchboxes that come home empty", emoji: "🥪",
      blurb: "Six things to pack, and how to keep it safe and cool.",
      guidance: [
        "PACK SIX THINGS. A fruit, some vegetables, a dairy food, a protein, a grain, and water.",
        "EASY COMBINATIONS. Cheese and salad wrap, cucumber, a mandarin and yoghurt. Or leftover pasta with chicken, corn, strawberries and cheese.",
        "Can they open it alone? Practise with the box, the wrapper and the drink bottle before the first day.",
        "UNDER 5. No whole nuts, popcorn or hard raw chunks. Cut grapes in quarters lengthways.",
        "They often get only a few minutes to eat. Small pieces beat big ones.",
        "KEEP IT COOL. Use an insulated bag with a frozen drink or ice brick next to meat, eggs, dairy and leftovers. Keep the bag out of the sun.",
        "Cool cooked food in the fridge overnight before you pack it. Throw out leftovers that come home.",
        "SKIP MOST DAYS. Juice, soft drink, fruit straps, chips, and salami or ham. Many \"healthy\" snack bars are mostly sugar.",
        "Ask about the school's allergy rules. Some ask you to leave out nuts. Teach your child not to share food.",
        "BUSY MORNINGS. Pack it the night before, with your child choosing one thing from each group.",
        "Came home full? Don't make a fuss. Ask, \"Was there time? Was it hard to open? Did you go off it?\""
      ],
      help_when: [
        "Your child has a food allergy. The school needs a plan from your doctor, and any medicine, before the first day.",
        "They never eat at school, and are losing weight or falling apart by 3 pm. Talk to the teacher, then your GP."
      ],
      links: [
        { t: "Better Health: school lunches", url: "https://www.betterhealth.vic.gov.au/health/healthyliving/healthy-eating-school-lunches" },
        { t: "Raising Children: healthy lunches", url: RC + "toddlers/nutrition-fitness/breakfast-lunches/healthy-lunches" },
        { t: "Allergy society (ASCIA): schools and childcare", url: "https://allergy.org.au/schools-and-childcare/" }
      ],
      tip: "Have a lunchbox picnic at home. You'll quickly see what they can't open.",
      sources: ["Better Health Channel (Victoria)", "Raising Children Network", "Australasian Society of Clinical Immunology and Allergy"]
    },
    {
      id: "food-drinks", title: "Drinks, juice, caffeine and energy drinks", emoji: "🥤",
      blurb: "Water and milk are enough. What to know about the rest.",
      guidance: [
        "WATER AND PLAIN MILK are all children need. Tap water in most of Australia has fluoride, which protects teeth.",
        "JUICE isn't needed. Whole fruit is better. If you do give it, keep it small and with a meal.",
        "SOFT DRINK, CORDIAL AND SPORTS DRINKS. Sugar and acid damage teeth. Diet versions are still acidic. Children playing normal sport need water, not sports drinks.",
        "ENERGY DRINKS aren't for children. Australian cans have to say so. They can hold up to 320 mg of caffeine per litre, or 160 mg in a 500 ml can.",
        "CAFFEINE also hides in cola, iced coffee, tea, chocolate and some gums and pre-workout powders. It can cause poor sleep, a racing heart, shakes and worry.",
        "HOW MUCH IS TOO MUCH? Australia has no single official limit. Sydney Children's Hospitals says none under 14, and no more than 100 mg a day at 14 to 17. SA Health says no more than 3 mg per kilo of body weight a day.",
        "SLUSHIES. Some sugar-free ones contain glycerol, which can cause low blood sugar in small children. UK food safety advice, tightened in 2025, is none under 7, and no more than one small one (350 ml) a day at 7 to 10. Some UK pages still show the older age of 4."
      ],
      help_when: [
        "After an energy drink or caffeine product: chest pain, fainting, a seizure, or a very fast or uneven heartbeat. Call 000.",
        "Shaking, vomiting or very agitated: call the Poisons Information Centre, 13 11 26, any time.",
        "Drowsy, confused or passing out after a slushie: call 000.",
        "Suddenly very thirsty and weeing a lot, tired or losing weight. See a doctor today, or go to emergency if you can't. It can be type 1 diabetes. Vomiting, drowsy or breathing fast as well: call 000."
      ],
      links: [
        { t: "UK Government: glycerol in slushies", url: "https://www.gov.uk/government/publications/glycerol/glycerol" },
        { t: "Food Standards: caffeine", url: "https://www.foodstandards.gov.au/consumer/prevention-of-foodborne-illness/caffeine" },
        { t: "Better Health: caffeine and energy drinks", url: "https://www.betterhealth.vic.gov.au/health/healthyliving/caffeine" },
        { t: "Sydney Children's Hospitals: energy drinks", url: "https://www.schn.health.nsw.gov.au/kids-health-hub/alcohol-and-substances/safety/energy-drinks-and-caffeine-levels" },
        { t: "NHS: drinks and cups for young children", url: "https://www.nhs.uk/baby/weaning-and-feeding/drinks-and-cups-for-babies-and-young-children/" }
      ],
      tip: "Put a jug of cold water on the table at dinner, and nothing else.",
      sources: ["Food Standards Agency (UK)", "Food Standards Australia New Zealand", "Sydney Children's Hospitals Network", "SA Health", "Better Health Channel (Victoria)", "NHS"]
    },
    {
      id: "food-vegetarian", title: "Vegetarian and vegan children", emoji: "🥦",
      blurb: "It can work well with some planning. Here's what to watch.",
      guidance: [
        "Children can grow well without meat. The more foods you leave out, the more planning it takes.",
        "IRON. Beans, lentils, tofu, eggs, iron-fortified cereal and green vegetables. Add vitamin C, such as tomato, capsicum or orange, to help the body take it in.",
        "PROTEIN. Eggs, dairy, beans, lentils, tofu, and nut pastes. Mix them through the day.",
        "CALCIUM. Dairy, or plant milk with at least 100 mg of calcium per 100 ml.",
        "VITAMIN B12 is only found naturally in animal foods. It keeps the blood, brain and nerves healthy. Vegan children need fortified foods or a supplement, and so do breastfeeding mothers who are vegan. Mushrooms, miso and seaweed don't count.",
        "OMEGA-3 AND ZINC. Walnuts and seeds, ground or as a paste for under-5s, plus legumes and wholegrains.",
        "Vegan babies and toddlers need a doctor or dietitian involved from the start.",
        "TEEN GONE VEGETARIAN? Respect it, and cook it together. Ask them to swap the meat for something, not just leave it off."
      ],
      help_when: [
        "Your child is vegan, or leaves out several food groups. See a GP or dietitian, and ask about B12 and iron.",
        "Tired, pale, not growing, or tingling in hands or feet. See a GP.",
        "Giving up meat came with skipping meals, or worry about weight or shape. It can be an early sign of an eating disorder. See your GP."
      ],
      links: [
        { t: "Better Health: vegetarian and vegan eating", url: "https://www.betterhealth.vic.gov.au/health/healthyliving/vegetarian-and-vegan-eating" },
        { t: "Raising Children: vegetarian teens", url: RC + "teens/healthy-lifestyle/healthy-eating-habits/vegetarian-diets-teenagers" },
        { t: "Eat for Health: serve sizes, including meat alternatives", url: EFH + "serve-sizes" }
      ],
      tip: "Make one family meal a week meat-free, so nobody eats something different.",
      sources: ["Better Health Channel (Victoria)", "Raising Children Network", "Australian Dietary Guidelines"]
    },
    {
      id: "food-body-talk", title: "Talking about food and bodies", emoji: "🪞",
      blurb: "Small everyday words that protect how children feel about eating.",
      guidance: [
        "Children learn how to feel about their body by listening to how you talk about yours.",
        "SKIP \"I'm so fat\", \"I was bad today\", and comments about other people's size, even kind ones.",
        "PRAISE WHAT BODIES DO. \"Your legs got you all the way up that hill.\"",
        "DROP \"GOOD\" AND \"BAD\" FOOD. Try \"everyday\" and \"sometimes\", or just use the food's name.",
        "Don't use food as a reward, comfort or punishment. Dessert as a prize makes dessert more special and dinner a chore.",
        "Let them stop when they're full. No clean plate rule.",
        "NO WEIGHT TALK OR TEASING, from anyone. Ask grandparents and siblings to stop too: \"We don't comment on bodies in our family.\"",
        "WORRIED ABOUT THEIR WEIGHT? Don't put them on a diet or single them out. See your GP without making it a big event, and change what the whole family does.",
        "ONLINE. Talk about filters and edited photos. \"Why do you think they posted that one?\""
      ],
      help_when: [
        "They call themselves fat or ugly often, skip meals, hide food, or exercise in secret. See a GP soon. Early help works best.",
        "Butterfly National Helpline, 1800 33 4673, 8am to midnight, 7 days.",
        "They've fainted, or are eating or drinking almost nothing. Go to emergency."
      ],
      links: [
        { t: "Better Health: body image tips for parents", url: "https://www.betterhealth.vic.gov.au/health/healthyliving/body-image-tips-for-parents" },
        { t: "Raising Children: healthy eating habits in teens", url: RC + "teens/healthy-lifestyle/healthy-eating-habits/healthy-eating-habits-teens" },
        { t: "Butterfly Foundation", url: "https://butterfly.org.au/" }
      ],
      tip: "Go one whole week without a single comment about anybody's body, including yours.",
      sources: ["Better Health Channel (Victoria)", "Raising Children Network", "Butterfly Foundation"]
    },
    {
      id: "food-teens", stage: "teens", title: "Feeding a hungry teenager", emoji: "🍝",
      blurb: "Growth spurts, iron, calcium, and teaching them to cook.",
      guidance: [
        "Bottomless hunger in a growth spurt is normal. Fill the house with easy real food: eggs, bread, yoghurt, fruit, leftovers.",
        "EACH DAY, AT 14 TO 18. 5 to 5½ serves of vegetables, 2 of fruit, 7 of grains, 2½ of meat or alternatives, and 3½ of dairy.",
        "CALCIUM. The teen years build the bones they'll have for life.",
        "IRON. Needs go up, especially once periods start. Red meat, chicken, fish, beans, eggs and fortified cereal all help.",
        "BREAKFAST. If they can't face it early, send something for the bus. Even toast or a banana counts.",
        "EAT TOGETHER when you can, phones away. It's as much about the talk as the food.",
        "GET THEM COOKING. One dinner a week is a good goal. By the time they leave home, aim for five meals they can make.",
        "PROTEIN POWDERS AND SUPPLEMENTS. Most teens get enough protein from food. Check with a GP first. Some products contain caffeine or things not on the label."
      ],
      help_when: [
        "Tired, pale, dizzy, or very heavy periods. Ask a GP for an iron check.",
        "Skipping meals, cutting out food groups, or eating in secret. See Eating disorders and body image.",
        "Using pre-workout, steroids or weight-loss products. Stay calm, and see a GP."
      ],
      links: [
        { t: "Raising Children: nutrition for teens", url: RC + "teens/healthy-lifestyle/daily-food-guides/nutrition-healthy-food-teens" },
        { t: "Raising Children: cooking with kids and teens", url: RC + "teens/family-life/family-meals-cooking/cooking-with-kids-teens" },
        { t: "Eat for Health: serves by age", url: EFH + "recommended-number-serves-children-adolescents-and-toddlers" }
      ],
      tip: "Ask your teen to pick and cook one dinner this week. You're the kitchen hand.",
      sources: ["Raising Children Network", "Australian Dietary Guidelines"]
    }
  ];
  C.situations.push(...cards.map(c => ({ stage: "kids", kind: "guide", checked: "Dec 2026", ...c })));
})();
