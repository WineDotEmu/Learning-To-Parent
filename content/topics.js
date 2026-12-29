// Where every card lives: one topic, one group, and the ages it's for. Checked by hand; check.js makes sure no card is missing.
// Each entry is card-id@from,to in years (-1 to 0 is pregnancy, 99 is "any age"). When unsure, go wider: a hidden safety card is worse than an extra one.
// +card-id also shows a card here that lives somewhere else.
(function () {
  const C = window.CONTENT;
  // The age buttons. `stage` picks the story chapter and check-in questions.
  C.ages = [
    { t: "Pregnant or trying", from: -1, to: 0, stage: "expecting" }, { t: "0–1", from: 0, to: 1, stage: "baby" }, { t: "1–3", from: 1, to: 3, stage: "toddler" },
    { t: "3–5", from: 3, to: 5, stage: "kids" }, { t: "5–8", from: 5, to: 8, stage: "kids" }, { t: "8–12", from: 8, to: 12, stage: "kids" },
    { t: "Teens", from: 12, to: 20, stage: "teens" }, { t: "Grown up", from: 20, to: 99, stage: "adults" }
  ];
  C.topics = [
    { id: "health", emoji: "🩺", title: "Health and first aid", blurb: "Fevers, injuries", tone: "peach", groups: [
      ["🚨", "Is it serious?", "kids-sick-signs@1,18 unwell-newborn@0,1 baby-illness@0,1 baby-breathing@0,1 baby-vomiting-serious@0,1 az-long-fever@0,18 kids-slow-signs@1,18"],
      ["⛑️", "First aid", "baby-choking@0,1 kids-cpr-choking@1,99 kids-anaphylaxis@0,99 kids-poison-swallowed@0,18 kids-head-injury@0,18 kids-burns@0,18 kids-bleeding-breaks@0,18 kids-bites-stings@0,18 az-animal-bites@0,18 az-ticks@0,18 az-sprains@1,18 az-epilepsy@0,18"],
      ["⚡", "Frightening moments", "toddler-febrile-fits@0.5,6 toddler-breath-holding@0.5,6 toddler-stuck-objects@0.5,12 toddler-squashed-fingers@0.5,12"],
      ["🤒", "Fevers, coughs and throats", "kids-medicines@0.5,18 az-medicine-giving@0,18 kids-chest-ears@0.5,18 kids-throat@1,18 kids-asthma@1,18 az-rsv@0,18 az-whooping-cough@0,18 teen-glandular@8,18"],
      ["🤧", "Rashes and catching illnesses", "kids-rashes-home@0.5,18 az-hand-foot-mouth@0,18 az-chickenpox@0,18 az-measles@0,18 az-scarlet-fever@0,18 az-conjunctivitis@0,18 az-hsp@1,18"],
      ["🩹", "Skin and hair", "baby-spots@0,1 baby-cradle-cap@0,1 baby-thrush@0,1 baby-nails@0,1 baby-sticky-eyes@0,1 baby-birthmarks@0,5 kids-eczema-hayfever@0.5,18 kids-lice-worms@1,18 az-hives@0,18 az-molluscum@1,18 az-warts@1,18 az-ringworm@0,18 az-boils@0,18 teen-acne@8,18"],
      ["🚽", "Tummies, wee and private parts", "baby-reflux@0,2 kids-tummy@0.5,18 az-appendicitis@1,18 az-food-poisoning@0,18 az-uti@0,18 az-coeliac@0.5,18 az-ibs@3,18 az-hernias@0,18 baby-testicles@0,3 kids-private-parts@0.5,18 az-daytime-wetting@3,18 teen-wetting@8,18"],
      ["🦴", "Bones, legs and joints", "baby-flat-head@0,1 baby-hips@0,3 baby-clubfoot@0,5 legs-shape@0.5,12 flat-feet@1,12 az-limping@1,18 az-growing-pains@2,12 az-knee-heel@8,18 az-bendy-joints@1,18 az-arthritis@1,18 teen-back-pain@5,18 teen-scoliosis@8,18"],
      ["🦷", "Heads, eyes, ears and teeth", "teething@0,3 kids-teeth@1,18 kids-eyes-ears@1,18 eyes-turn@0,12 az-glue-ear@0.5,12 az-swimmers-ear@1,18 az-headaches@1,18 az-tics@2,18 az-teeth-grinding@0.5,18"],
      ["💉", "Check-ups and vaccines", "baby-vaccines@0,1 kids-vaccines@1,12 kids-daily-health@1,12 teen-health-basics@12,18 az-needles@1,18"],
      ["🏥", "Hospital and long illnesses", "az-hospital@1,18 az-fasting@0,18 az-tonsils-out@1,18 ill-long-term@0,18 ill-chronic-pain@3,18 ill-siblings@1,18 ill-weight@2,18 low-iron@0,18"],
      ["🌱", "Puberty, periods and sex", "teen-puberty@8,18 teen-periods@8,18 teen-period-pain@8,18 teen-boys-puberty@8,18 teen-consent@12,18 teen-contraception@12,18"]] },
    { id: "safe", emoji: "🛟", title: "Staying safe", blurb: "Water, roads, online", tone: "butter", groups: [
      ["🏠", "Safe at home and at play", "baby-safety@0,1.5 safe-home@0,18 safe-falls@0,12 safe-toys@0,5 safe-play@1,12 safe-dogs@0,12 poisonous-plants@0,12 safe-farms@0,18"],
      ["🌊", "Water, heat and disasters", "safe-water@0,18 kids-water-heat@0,18 safe-disasters@0,18 baby-evacuate@0,3"],
      ["🚗", "Roads, cars and bikes", "safe-car-seats@0,12 safe-driveways@0,12 safe-roads@1,12 safe-bikes@1,18 teen-escooters@8,18 teen-driving@15,20"],
      ["🔑", "On their own", "safe-out-alone@1,14 safe-home-alone@5,18 protect-care-clubs@0,18"],
      ["🛡️", "Protecting kids from abuse", "protect-body-safety@1,12 private-tell@3,12 protect-safe-adults@0,18 protect-grooming@0,18 protect-normal-play@1,18 protect-if-told@0,18 protect-worried-child@0,18 protect-after@0,18 protect-might-hurt@-1,99 teen-abuse-talk@12,18 teen-assault@12,18"],
      ["📱", "Screens and online", "screens@3,12 teen-phones@8,18 protect-photos@-1,18 protect-online@1,18 life-ai@3,12 teen-ai@8,18 teen-online-safety@8,18 teen-fakes@8,18 teen-online-groups@8,18 social-game-bullying@5,18 social-cyberbully@8,18 teen-gaming@8,18"],
      ["🥤", "Alcohol, drugs and parties", "social-alcohol-talk@5,12 teen-substances@8,18 teen-cannabis@12,18 teen-parties@12,18 teen-schoolies@15,20"]] },
    { id: "feel", emoji: "💛", title: "Feelings and behaviour", blurb: "Tantrums, worry", tone: "lilac", groups: [
      ["🌋", "Tantrums, hitting and not listening", "toddler-tantrums@1,3 toddler-limits@1,3 tantrum@3,8 aggression@3,12 cooperation@3,12 whining@3,8 rudeness@3,12 swearing@3,12 lying@3,12 frustration@3,12"],
      ["📅", "Feelings by age", "feel-newborn@0,0.5 feel-baby@0,1 feel-toddler@1,3 feel-preschool@3,5 feel-early-school@5,8 feel-primary@8,12 feel-teens@12,19 feel-timeline@0,12"],
      ["🌬️", "Naming feelings and calming down", "feel-coach@1,18 repair@1,18 feel-calm@2,12 feel-each@3,12 feel-words@1,12 feel-games@0,12 feel-teen-calm@10,19 feel-culture@0,18 feel-evidence@0,18 praise@3,12"],
      ["🌧️", "Worry and low mood", "separation@0,3 anxiety@3,12 feel-worry@0,12 mind-anxiety@3,18 mind-depression@5,18 mind-scary-event@1,18 mind-ocd@5,18 mind-hair-pulling@1,18"],
      ["🆘", "Self-harm, suicide and eating disorders", "teen-mental-health@8,18 teen-self-harm@8,18 teen-eating@8,18"],
      ["🤝", "Friends, brothers and sisters", "siblings@2,12 sharing@2,8 friends@3,12 feel-friends@1,12 social-conflict@3,18 bullying@3,18 social-friend-change@5,18 social-racism@3,18 social-consent@1,18 teen-friends@12,18"],
      ["🎧", "Life with a teenager", "teen-connected@12,18 teen-brain@10,18 teen-rudeness@12,18 teen-rules@12,18 teen-trust@12,18 teen-messes-up@12,18"],
      ["🌈", "Who they are", "teen-coming-out@8,18 teen-gender@3,18"]] },
    { id: "learn", emoji: "🎓", title: "Learning and school", blurb: "What, and when", tone: "sky", groups: [
      ["📅", "By age", "learn-newborn@0,0.5 learn-baby@0,1 dev-baby@0,1 learn-toddler-1@1,2 learn-toddler-2@2,3 milestones@0.5,3 learn-preschool@3,5 dev-preschool@3,5 learn-foundation@4.5,6 learn-years-1-2@6,8 dev-school-age@5,8 learn-years-3-4@8,10 learn-years-5-6@10,12"],
      ["🔢", "Maths", "learn-maths-timeline@3,12 +learn-baby +learn-toddler-1 +learn-toddler-2 +learn-preschool +learn-foundation +learn-years-1-2 +learn-years-3-4 +learn-years-5-6 +dev-learning"],
      ["🗣️", "Reading and talking", "learn-reading-steps@0,8 serve-return@0,1 dev-language@1,5 dev-speech-clear@2,12 fam-bilingual@0,12 +learn-foundation +learn-years-1-2 +learn-years-3-4 +dev-learning"],
      ["🍿", "What to watch", "shows-2-4@2,5 shows-5-6@5,7 shows-7-9@7,10 shows-10-12@10,13 shows-13-18@13,19 learn-shows-by-age@0,19"],
      ["📚", "What to read", "books-0-4@0,5 books-5-6@5,7 books-7-9@7,10 books-10-12@10,13 books-13-15@13,16 books-16-18@16,19 learn-books-by-age@0,19"],
      ["🏫", "School", "school-preschool@2,5 school-ready@3,6 school-first-weeks@4,6 school-teachers@3,18 homework@5,12 school-changing@4,18 school-refusal@4,18 dev-gifted@2,18 home-schooling@4,18 school-high@10,14 teen-school@12,18 teen-exams@12,18"]] },
    { id: "play", emoji: "🧪", title: "Play and test", blurb: "5-minute checks", tone: "mint", groups: [
      ["🔢", "Number ideas", "try-red-balls@0.6,1 try-give-three@2.5,4 try-coins@4,7 try-sticks@5,8 try-number-line@5,10 try-which-bag@6,12 try-fractions@8,12 try-bat-ball@13,99"],
      ["💬", "Words", "try-womb-story@-1,0.25 try-voice@0,0.5 try-turn-taking@0,1 try-sounds@0.5,1 try-word-count@1,2 try-new-word@3,4 try-rhymes@4,5 try-sarcasm@6,10 try-riddles@6,10 try-twenty-q@6,12"],
      ["🎯", "Focus and memory", "try-bored@0.1,1 try-hide-toy@0.5,1 try-a-not-b@0.6,1 try-dont-peek@3,4 try-card-sort@3,5 try-day-night@3.5,5 try-head-toes@4,5 try-hat@4,12 try-what-goes@5,10 try-remember-list@5,10 try-predict-memory@5,10 try-tower@6,12 try-stroop@7,12 try-gorilla@8,99 try-test-yourself@10,99 try-spacing@10,99 try-now-later@10,20 try-sleep-shift@12,18"],
      ["😊", "People and feelings", "try-faces@0,0.5 try-peekaboo@0.3,0.9 try-gaze@0.7,1 try-pointing@0.7,1.2 try-your-face@0.8,1.2 try-broccoli@1.1,1.5 try-helping@1.1,1.5 try-mirror@1.2,2 try-failed@1.4,1.7 try-two-sides@2,5 try-hide-eyes@3,4 try-trust@3,4 try-smarties@3,5 try-sally-anne@3,5 try-copy-all@3,5 try-gender@3,6 try-broken-cups@4,7 try-stickers@4,8 try-bad-present@4,11 try-what-she-thinks@5,8 try-ads@5,10 try-happy-sad@5,11 try-about-me@5,15 try-feel-better@6,12 try-best-friend@6,14 try-faux-pas@7,11 try-director@10,17 try-moral-dilemma@10,99 try-spotlight@12,99 try-peers@13,18"],
      ["💡", "Thinking and science", "try-reflexes@0,0.4 try-reach@0.25,0.5 try-cloth-pull@0.6,1 try-head-light@1.1,1.3 try-cups@1,3 try-pretend@1.5,2 try-tiny-chair@1.5,2.5 try-blicket@2,4 try-drawing@2,6 try-model-room@2.5,3 try-sponge-rock@3,5 try-how-know@3,5 try-alive@3,6 try-two-glasses@4,7 try-playdough@4,7 try-dogs-animals@4,8 try-taller-than@5,9 try-balance@5,14 try-ramps@7,10 try-third-eye@8,14 try-sinking-clay@9,12 try-pendulum@11,16 try-wason@13,99 try-anchor@13,99"]] },
    { id: "daily", emoji: "🍽️", title: "Food, sleep and routines", blurb: "Meals, bedtime", tone: "butter", groups: [
      ["🍎", "Food", "solids-allergy@0,1 baby-pouches@0,2 baby-milk-allergy@0,3 baby-vitamin-d@0,3 food-toddler@1,3 eating@2,12 mind-arfid@1,18 food-lunchbox@3,18 food-serves@2,18 food-drinks@1,18 food-vegetarian@1,18 food-body-talk@2,18 food-teens@10,18 home-food-labels@0,99 +formula-feeding"],
      ["🌙", "Sleep", "baby-sleep@0,1 cot-to-bed@1,4 sleep@3,12 sleep-late@2,12 sleep-pass@3,12 sleep-camping-out@1,12 sleep-habits@1,12 sleep-daylight-saving@0.5,18 +safe-sleep +nights"],
      ["😴", "Sleep problems", "sleep-worries@2,12 sleep-nightmares@1,12 sleep-walking@2,18 sleep-snoring@1,18 sleep-restless-legs@1,18 sleep-lying-awake@5,18 sleep-adhd@3,18 sleep-melatonin@1,18"],
      ["🧦", "Toilet, dummies and jobs", "baby-dummies@0,8 toilet-training@1.5,5 toilet-poo@2,8 bedwetting@3,12 chores@3,12 life-skills@2,18 life-money@3,18 teen-independence@12,18 teen-launching@15,20"],
      ["⚽", "Play, sport and music", "toddler-active@1,3 play-by-age@1,12 family-games@3,18 play-risky@1,12 play-sport@2,18 play-music@0,12"],
      ["🧳", "Home, pets and trips", "travel-kids@0,18 camping-walks@0,18 baby-flying@0,3 home-allergy-travel@0,18 move-house@0,18 pets-new-baby@-1,1 home-pets@1,18 home-warm-dry@-1,99 home-christmas@0,18"]] },
    { id: "extra", emoji: "🌈", title: "Extra needs", blurb: "Autism, ADHD", tone: "sky", groups: [
      ["🧭", "Getting answers and help", "need-delay@0,18 dev-assessment@0,18 dev-after-diagnosis@0,18 dev-school-support@3,18 need-family-life@0,18"],
      ["🧩", "Autism, ADHD and learning", "dev-autism@0.5,18 dev-adhd@3,18 dev-learning@4,18 dev-coordination@3,18 feel-neuro@1,18 +sleep-adhd"],
      ["💙", "Conditions", "need-deaf@0,18 need-down-syndrome@-1,18 need-cerebral-palsy@0,18 need-intellectual@0,18 need-apraxia@1,18"],
      ["🪜", "Body and safety skills", "need-toilet@1.5,18 need-sex-ed@3,18"]] },
    { id: "family", emoji: "🏡", title: "Family and you", blurb: "Your health, work", tone: "peach", groups: [
      ["🫂", "Looking after yourself", "postnatal-mental-health@-1,2 birth-trauma@0,3 parents-tired@0,3 new-parent-lonely@0,3 dad-becoming@-1,2 dad-struggling@-1,3 feel-parent@0,18 fam-burnout@0,18"],
      ["💞", "Becoming parents together", "becoming-a-team@-1,0 relationship-before-baby@-1,0 bonding-bump@-1,0 parent-feelings@-1,0 different-paths@-1,0 first-weeks-team@0,1"],
      ["💼", "Work and a new baby in the family", "work-childcare@0,5 sibling-adjust@0,5 +siblings-ready"],
      ["👨‍👩‍👧", "Every kind of family", "fam-step@0,18 fam-single@-1,18 fam-rainbow@-1,18 fam-kinship@0,18"],
      ["🌥️", "Hard times and hard talks", "separation-divorce@0,18 home-difficult-ex@0,18 grief@1,18 hard-talks@3,18"],
      ["🏠", "Your grown-up kids", "adult-relationship@20,99 adult-at-home@20,99 adult-money@20,99 adult-choices@20,99 adult-distance@20,99 adult-struggling@20,99"],
      ["🌅", "Your next chapter", "adult-grandparent@20,99 grandparent-safety@20,99 adult-your-life@20,99 adult-sandwich@20,99"]] },
    { id: "bump", emoji: "🤰", title: "Pregnancy, birth and feeding", blurb: "Up to the first weeks", tone: "lilac", groups: [
      ["🌱", "Trying for a baby", "trying-health@-1,0 trying-timing@-1,0 fertility-treatment@-1,0 trying-stress@-1,0"],
      ["🤰", "Your health in pregnancy", "pregnancy-warning-signs@-1,0 just-found-out@-1,0 pregnancy-health@-1,0 appointments-tests@-1,0 pregnancy-vaccines@-1,0 movements-side-sleep@-1,0 preg-piles@-1,0"],
      ["🗓️", "Planning ahead", "money-leave@-1,0 birth-choices@-1,0 feeding-plan@-1,0 gear-home@-1,0 siblings-ready@-1,0"],
      ["👶", "The birth", "birth-ready@-1,0 labour-stages@-1,0 birth-recovery@-1,1"],
      ["🌙", "The first weeks", "safe-sleep@-1,1 first-days@-1,1 newborn-care@-1,1 crying-settling@-1,1 nights@0,1 feeding-care@0,1 partner-bonding@0,1 visitors@-1,1 paperwork@0,1"],
      ["🍼", "Breast and bottle feeding", "breastfeeding-early@-1,1 formula-feeding@-1,1 bf-refusal@0,2 bf-low-supply@0,2 bf-oversupply@0,2 bf-mastitis@0,3 bf-expressing@0,2 bf-tongue-tie@0,1 bf-weaning@0,3"],
      ["👣", "Twins, early babies and special care", "fam-twins@-1,3 fam-prem-hospital@-1,1 fam-prem-home@0,3 friends-nicu@0,1"]] }
  ];
  // Card id -> { topic, group, from, to }. Topic groups become [emoji, title, own ids, also ids].
  C.place = {};
  C.placedTwice = [];
  for (const t of C.topics) t.groups = t.groups.map(([emoji, title, list]) => {
    const own = [], also = [];
    for (const x of list.split(" ")) {
      if (x[0] === "+") { also.push(x.slice(1)); continue; }
      const [id, ages] = x.split("@"), [from, to] = ages.split(",").map(Number);
      if (C.place[id]) C.placedTwice.push(id);
      C.place[id] = { topic: t.id, group: title, from, to }; own.push(id);
    }
    return { emoji, title, own, also };
  });
})();
