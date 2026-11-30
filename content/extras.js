// Shared features: header tagline, learning paths, and the "same page" check-in for both parents.
// Loaded last, after all the card files. Paths list card ids in order; check.js makes sure every id exists.
(function () {
  const C = window.CONTENT;
  C.tagline = "from trying for a baby to grown-up kids";

  // Learning paths: a short, ordered set of cards for a moment in family life, in life order (the Paths page draws them as a roadmap).
  C.paths = [
    { id: "trying", stage: "trying", when: "Before pregnancy", emoji: "🌱", title: "Trying for a baby", intro: "Getting healthy first, knowing when to get help, and looking after each other.",
      steps: ["trying-health", "trying-timing", "trying-stress", "fertility-treatment"] },
    { id: "just-found-out", stage: "expecting", when: "Weeks 4–12", emoji: "📅", title: "We've just found out", intro: "The first few weeks: appointments, health basics, warning signs, and starting as a team.",
      steps: ["just-found-out", "pregnancy-health", "pregnancy-warning-signs", "appointments-tests", "becoming-a-team", "parent-feelings"] },
    { id: "before-birth", stage: "expecting", when: "Weeks 20–40", emoji: "🏥", title: "Getting ready for the birth", intro: "For the second half of pregnancy: leave, birth choices, feeding, gear and the big day.",
      steps: ["money-leave", "relationship-before-baby", "birth-choices", "feeding-plan", "gear-home", "siblings-ready", "birth-ready", "labour-stages"] },
    { id: "first-week", stage: "newborn", when: "Days 1–7", emoji: "🍼", title: "First week home", intro: "Just the essentials for the first days: safe sleep, feeds and nappies, crying, nights, when to worry, and looking after each other.",
      steps: ["safe-sleep", "first-days", "breastfeeding-early", "formula-feeding", "crying-settling", "nights", "unwell-newborn", "birth-recovery", "postnatal-mental-health", "first-weeks-team", "help"] },
    { id: "first-months", stage: "newborn", when: "Weeks 1–12", emoji: "🌙", title: "The first three months", intro: "Once you're home: everyday care, getting through the nights, visitors, paperwork, and both parents finding their feet.",
      steps: ["newborn-care", "feeding-care", "nights", "visitors", "partner-bonding", "paperwork", "postnatal-mental-health", "try-turn-taking"] },
    { id: "first-year", stage: "baby", when: "3–12 months", emoji: "🧸", title: "The first year", intro: "Talking and play, sleep changes, starting solids and separation.",
      steps: ["serve-return", "baby-sleep", "baby-vaccines", "baby-illness", "teething", "solids-allergy", "baby-choking", "baby-safety", "separation", "new-parent-lonely", "try-hide-toy"] },
    { id: "back-to-work", stage: "baby", when: "Often 6–12 months", emoji: "💼", title: "Going back to work", intro: "Planning the return, choosing care, settling in, and sharing the load.",
      steps: ["work-childcare", "separation", "baby-illness", "first-weeks-team"] },
    { id: "big-feelings", stage: "toddler", when: "1–8 years", emoji: "🌋", title: "Big feelings", intro: "Tantrums, limits and frustration, from toddlers to primary school, and how to repair after a blow-up.",
      steps: ["toddler-tantrums", "toddler-limits", "tantrum", "frustration", "anxiety", "repair"] },
    { id: "school-years", stage: "kids", when: "5–12 years", emoji: "🎒", title: "The school years", intro: "Friends, homework, screens and bullying, and the praise that helps.",
      steps: ["friends", "homework", "screens", "bullying", "chores", "praise"] },
    { id: "teen-years", stage: "teens", when: "12–19 years", emoji: "🎧", title: "Staying close in the teen years", intro: "Connection first, then rules, trust, phones, mental health and handing over independence.",
      steps: ["teen-connected", "teen-rules", "teen-trust", "teen-phones", "teen-mental-health", "teen-independence"] }
  ];

  // Same page: a 5-minute weekly check-in for both parents. General questions plus one or two for the current stage.
  C.together = {
    intro: "Five minutes, once a week (Sunday night works for lots of couples). Take turns answering, listen more than you fix, and pick one thing to try this week. It works for co-parents living apart too.",
    general: [
      "What went well this week, for us as parents?",
      "What was the hardest moment?",
      "Does the load feel fair right now? Is there anything we could swap?",
      "What's coming up that we need to plan (appointments, events, money)?",
      "Is there a rule or problem where we need to agree what we'll both say and do?",
      "How are you really going: sleep, mood, stress?",
      "What's one thing each of us needs from the other this week?",
      "When's our next bit of time together, just us?"
    ],
    byStage: {
      trying: ["How are we each coping with trying? Do we need a night off from talking about it?"],
      expecting: ["What's left on the to-do list before the birth (leave notice, classes, car seat, hospital bag)?", "Is anything about the birth worrying either of us?"],
      newborn: ["Who's doing which night shifts? Is each of us getting at least one good stretch of sleep?", "Has either of us felt low or anxious for more than 2 weeks?"],
      baby: ["Are we handling sleep and settling the same way?", "Has either of us felt low or anxious for more than 2 weeks?"],
      toddler: ["Which behaviour are we both going to handle the same way this week?"],
      kids: ["What's one thing each child needs from us right now?"],
      teens: ["Are our rules still right for their age? What can we hand over next?"],
      adults: ["Are we agreed on how much we help (money, housing, babysitting)?"]
    }
  };
})();
