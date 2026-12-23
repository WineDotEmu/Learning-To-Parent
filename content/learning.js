// "Learning: what and when": maths, reading, books, shows and apps from birth to the end of primary school.
// kind "learn". Fields: age, sections [[heading, [items]]], tip, links, checked, sources. No quiz.
// Ages are ranges, not deadlines. The Australian Curriculum is the floor (what a whole class is taught), not a ceiling.
// Research and cross-checks: sources/Learning 0-12 - What to Learn and When (Dec 2026).md and Parenting Advice/Learning Sources/
(function () {
  const C = window.CONTENT;
  C.learnIntro = "What children typically learn at each age, how to help at home, and what to read, watch and play. Ages are ranges, not deadlines: follow your child's interest, and stop if it stops being fun.";
  const L = (id, stage, age, emoji, title, blurb, sections, tip, links, sources) =>
    ({ id, stage, kind: "learn", age, emoji, title, blurb, sections, tip, links, sources, checked: "Dec 2026" });
  const link = {
    dm: { t: "Development Matters (ages 0–5)", url: "https://www.gov.uk/government/publications/development-matters--2" },
    acara: { t: "Australian Curriculum: what students learn", url: "https://www.australiancurriculum.edu.au/help/parent-information/what-students-learn-during-the-first-11-years-of-school" },
    move: { t: "24-hour movement guidelines (screens)", url: "https://www.health.gov.au/topics/physical-activity/24-hour-movement-guidelines-for-all-australians" },
    aeroNum: { t: "AERO: early numeracy", url: "https://www.edresearch.edu.au/guides-resources/practice-guides/early-numeracy-practice-guide-full-publication" },
    aeroLit: { t: "AERO: early literacy", url: "https://www.edresearch.edu.au/guides-resources/practice-guides/early-literacy-practice-guide" },
    rcBaby: { t: "Raising Children: reading with babies", url: "https://raisingchildren.net.au/babies/play-learning/literacy-reading-stories/reading-storytelling" },
    rcPre: { t: "Raising Children: reading with preschoolers", url: "https://raisingchildren.net.au/preschoolers/play-learning/literacy-reading-stories/reading-storytelling" },
    litHub: { t: "Literacy Hub (F–2, for families)", url: "https://www.esa.edu.au/solutions/our-solutions/literacy-hub" },
    mathHub: { t: "Mathematics Hub", url: "https://esa.edu.au/solutions/our-solutions/mathematics-hub" },
    prc: { t: "NSW Premier's Reading Challenge book lists", url: "https://online.education.nsw.gov.au/prc/booklist/home.html" },
    ra: { t: "Reading Australia (books by year level)", url: "https://readingaustralia.com.au/resources" },
    esafety: { t: "eSafety: choosing good content for under-5s", url: "https://www.esafety.gov.au/parents/children-under-5/how-choose-good-online-content" },
    actf: { t: "ACTF: Australian kids' shows by year level", url: "https://education.actf.com.au/resources/year_level/f-2" },
    gcompris: { t: "GCompris (free learning games, 2–10)", url: "https://apps.kde.org/gcompris/" },
    scratchjr: { t: "ScratchJr (coding, 5–7)", url: "https://www.media.mit.edu/projects/scratchjr/overview/" },
    ncetm: { t: "NCETM early maths (incl. Numberblocks)", url: "https://ncetm.org.uk/in-the-classroom/early-years/" },
    ukNc: { t: "England's national curriculum (to compare)", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-primary-curriculum" }
  };
  const SRC = {
    dm: "Development Matters (DfE England, 2023, Open Government Licence)",
    acara: "Australian Curriculum v9 (ACARA, CC BY 4.0)",
    move: "Australian 24-Hour Movement Guidelines",
    aero: "AERO early numeracy and literacy practice guides",
    ukNc: "National curriculum in England (DfE)",
    jp: "Japan Course of Study, elementary maths (MEXT)",
    rf: "The reading framework (DfE England, 2024)",
    games: "Siegler & Ramani 2009; Ramani et al. 2012 (number board games)",
    bb: "Clements & Sarama 2008 (Building Blocks preschool maths)",
    duncan: "Duncan et al. 2007, School readiness and later achievement",
    prc: "NSW Premier's Reading Challenge lists (2026)",
    ra: "Reading Australia",
    actf: "Australian Children's Television Foundation education resources"
  };

  C.situations.push(
    // ---------- Newborn (0–3 months) ----------
    L("learn-newborn", "newborn", "0–3 months", "🎓", "Learning from day one",
      "Your newborn is already learning language, faces and turn-taking. Here's what helps, and what doesn't.",
      [
        ["What's going on", [
          "Newborns recognise your voice from the womb and prefer faces to anything else (see the try-at-home cards for this stage).",
          "Around 6–8 weeks, most babies start smiling back, the first 'conversations'.",
          "There's nothing to teach yet in the school sense. Learning happens through talk, touch, faces and routines."
        ]],
        ["What helps at home", [
          "Talk to your baby all day: describe what you're doing (\"Now we're changing your nappy, here's the clean one\").",
          "Copy their sounds and faces, then pause and wait. That pause is their turn.",
          "Sing and say rhymes during feeds and changes. Repetition is good: babies like the same songs over and over.",
          "Share a book from the start: high-contrast pictures, or just the sound of you reading aloud."
        ]],
        ["Screens", [
          "No screen time is recommended under 2 (Australian 24-hour movement guidelines). Background TV cuts down how much you talk to each other."
        ]],
        ["Why it matters", [
          "England's reading guidance cites a 2019 study: by age 5, a child read to every day has heard about 296,000 words from books, compared with about 4,600 for a child never read to."
        ]]
      ],
      "Pick one routine (bath, or the last feed) and sing the same song every time this week.",
      [link.dm, link.rcBaby, link.move],
      [SRC.dm, SRC.rf, SRC.move]),

    // ---------- Baby (3–12 months) ----------
    L("learn-baby", "baby", "3–12 months", "🎓", "Learning in the first year: talk, books and early maths",
      "Babbling, pointing, 'more' and 'all gone': what typically happens month by month, and how to grow it.",
      [
        ["Talking: what's typical", [
          "Around 6 months: responds to familiar voices, turns to their own name, and 'takes turns' with babble.",
          "Around 7 months: responds to their name and to the emotion in your voice.",
          "Around 12 months: babbles and uses single words (mumum, dada); points and gestures to show you things; can choose between two things (\"ball or car?\").",
          "Babies vary a lot. If you're worried, see your child health nurse or GP (see the Milestones card)."
        ]],
        ["Early maths (yes, already)", [
          "Babies notice when a small group of 1–3 things changes. Make it a game: add a block to a tower (\"more!\"), or eat the last piece (\"all gone!\").",
          "Stacking and nesting cups, putting things in a box and taking them out, and finger rhymes with numbers are all early maths.",
          "Use comparing words: lots, more, same, big, little."
        ]],
        ["Books and stories", [
          "Read every day, even for two minutes. Board books with faces, animals and everyday things work well.",
          "Let them hold, chew and turn the pages. Point and name things, and wait for their reaction.",
          "Same book again? That's how they learn. Repetition builds understanding."
        ]],
        ["Screens", [
          "None recommended under 2 (24-hour movement guidelines). Video calls with family are interactive, but the guidelines don't name an exception."
        ]],
        ["Ready for more?", [
          "Name everything, add a word to theirs (they say \"ba\"; you say \"Ball! A red ball\"), and play peekaboo and hiding games (see this stage's try-at-home cards)."
        ]]
      ],
      "Count three things out loud with your baby every day this week: toes, stairs or spoons.",
      [link.dm, link.rcBaby, link.move],
      [SRC.dm, SRC.aero, SRC.move]),

    // ---------- Toddler (1–3 years) ----------
    L("learn-toddler-1", "toddler", "12–24 months", "🎓", "Learning at 1: words, counting and books",
      "The word explosion year. What's typical, and everyday ways to build talking, counting and a love of books.",
      [
        ["Talking: what's typical", [
          "Around 15 months: about 10 words (not all clear).",
          "Around 18 months: about 20 clear words plus lots of 'jargon' that sounds like sentences; understands many words and simple two-word phrases (\"shoes on\").",
          "Towards 2: up to 50 words; starting to put 2–3 words together (\"more milk\"); asking the names of things. Understands far more than they can say (200–500 words around age 2)."
        ]],
        ["Maths in everyday life", [
          "Count stairs, toes, peas and sounds together. Skipped numbers (\"1, 2, 3, 5!\") are normal: you don't need to correct every one.",
          "Move each thing as you count it (\"one apple, two apples\"). This teaches one number for each thing.",
          "Shape sorters, inset puzzles, building blocks and climbing into boxes all build shape and space skills.",
          "Use size words: big, little, tall, heavy, full, empty."
        ]],
        ["Books and stories", [
          "Toddlers have favourites and want them again and again. Let them choose, and let them 'read' to you.",
          "Pause before the last word of a rhyme and let them fill it in.",
          "Talk about the pictures (\"Where's the dog? What's he doing?\"), not just the words. This is called dialogic reading, and it builds vocabulary."
        ]],
        ["Screens", [
          "None recommended under 2. Watching with you and talking about it is better than watching alone, once they're older."
        ]]
      ],
      "When your toddler says one word, say it back with one more word added (\"Car!\" → \"Big car!\").",
      [link.dm, link.aeroLit, link.move],
      [SRC.dm, SRC.aero, SRC.move]),

    L("learn-toddler-2", "toddler", "2–3 years", "🎓", "Learning at 2: sentences, counting to 5 and first games",
      "From two-word phrases to little stories. Number, shape and sound games for two-year-olds.",
      [
        ["Talking: what's typical", [
          "Towards 3: around 300 words, including time words (now, later), place words (over there) and what things are for (\"a sponge is for washing\").",
          "Links up to 5 words together and points to the right picture for action words (\"Who's jumping?\").",
          "Watch for speech that unfamiliar adults can't understand at all. Ask your GP or child health nurse about a hearing check."
        ]],
        ["Maths: what many 2-year-olds enjoy", [
          "Counting along, sometimes past 5; finger numbers.",
          "Seeing 1, 2 or 3 things at a glance without counting (\"Two ducks!\").",
          "Matching and sorting: socks into pairs, toys into boxes, cutlery away.",
          "Spotting and making simple patterns: stripes, red-blue-red-blue blocks.",
          "Position words: on, under, in, behind."
        ]],
        ["Sounds and books", [
          "Nursery rhymes and songs every day: rhyme is the first step to reading later.",
          "Re-reading favourites, acting stories out with toys, and noticing print they know (the first letter of their name, the M on a sign).",
          "Drawing and scribbling: when they say \"That says Mummy\", they're learning that marks carry meaning."
        ]],
        ["Screens and apps", [
          "Age 2: no more than 1 hour a day of sitting screen time, and less is better. Watch together and talk about it.",
          "GCompris (free) has easy click-and-drag games for 2–3-year-olds, but real objects teach more at this age."
        ]],
        ["Ready for more?", [
          "If counting objects to 5 is easy, try a simple 1–10 board game (a straight track, roll a die, count the squares)."
        ]]
      ],
      "At tidy-up time, count the toys back into the box together, and say the total at the end (\"5 blocks!\").",
      [link.dm, link.aeroNum, link.move, link.gcompris],
      [SRC.dm, SRC.aero, SRC.move]),

    // ---------- Kids (3–12): before school ----------
    L("learn-preschool", "kids", "3–4 years", "🎓", "Learning at 3–4: counting, sounds and getting ready for school",
      "The big preschool skills: knowing 'how many', rhyme and syllables, early writing, and the games that build them.",
      [
        ["Maths: what's typical", [
          "Seeing up to 3 things at a glance; reciting numbers past 5; one number for each thing when counting.",
          "Knowing that the last number you say is how many there are (\"1, 2, 3, 4: four cars\"). This is the big preschool milestone.",
          "Matching numerals to amounts up to 5; finger numbers to 5; more than and fewer than.",
          "Solving real problems with small numbers (\"There are four of us but only three chairs\").",
          "Shapes (sides, corners), position words without pointing, and ABAB patterns (stick, leaf, stick, leaf).",
          "England's guide warns: there's no value in rushing to 10. Go deep with numbers to 5 first."
        ]],
        ["Maths games that are proven to work", [
          "Number board games with a straight track from 1 to 10, like a simple snakes and ladders. In studies, four 15-minute sessions improved preschoolers' counting and number sense. (Circular boards didn't work.)",
          "\"Give me 3 grapes\": asking them to make a number is harder, and more useful, than asking them to count.",
          "Fair sharing: share snacks between toys. Preschoolers can solve sharing problems long before they're taught division.",
          "Australian early-learning research suggests short focused maths play about twice a week, plus maths talk all day."
        ]],
        ["Talking, sounds and books", [
          "Typical at 3–4: understands two-part instructions and 'why' questions; tells long stories; around 4, sentences of 4–6 words with 'because' and 'and'.",
          "Sound games: spot and make rhymes, clap the syllables in names (\"Ol-i-ver\"), and find things that start with the same sound (money, mother).",
          "Print: show that we read left to right and top to bottom, and point to words sometimes as you read.",
          "Early writing: pretend shopping lists, writing some letters of their name."
        ]],
        ["Ready for more?", [
          "If they love it: number bonds to 5 (\"How many ways can you make 5 with your fingers?\"), letter sounds (s, a, t, p, i, n are the usual first ones), and blending sounds out loud (\"c-a-t… cat!\").",
          "Ease off if there are tears or avoidance. The research favours play-based learning at this age."
        ]],
        ["Screens and apps", [
          "Ages 2–5: no more than 1 hour a day of sitting screen time; less is better.",
          "Good choices: ABC Kids (made for 6 and under), and Numberblocks for number sense. GCompris has free counting, letter and memory games."
        ]]
      ],
      "Play a number board game (any straight track from 1 to 10 or more) for 15 minutes, twice this week.",
      [link.dm, link.aeroNum, link.aeroLit, link.rcPre, link.ncetm, link.esafety],
      [SRC.dm, SRC.aero, SRC.games, SRC.bb, SRC.move]),

    // ---------- Kids: school years ----------
    L("learn-foundation", "kids", "About 4½–6 (Foundation)", "🎓", "Learning in Foundation: letter sounds, reading and numbers to 20",
      "What's taught in the first year of school, how it compares with the strongest countries, and how to help at home.",
      [
        ["What's taught (Australian Curriculum)", [
          "Maths: numbers to at least 20; seeing up to 5 at a glance; combining and splitting numbers to 10 with objects; sharing and grouping; patterns, shapes and days of the week.",
          "Reading: all letters and their most common sound; blending simple words (c-a-t); reading decodable books (books that only use sounds already taught) plus real picture books; some common words.",
          "Writing: forming most letters; writing simple words and sentences with a capital letter and full stop."
        ]],
        ["How it compares", [
          "England expects more, younger. By 5 (the end of its Reception year) children know number bonds to 5 by heart and some to 10. At 5–6 (its Year 1) they count to 100, use number bonds within 20, and solve simple multiplication problems with arrays.",
          "So if your child is racing ahead, they're not unusual by world standards. The Australian Curriculum is the minimum for a whole class."
        ]],
        ["How to help at home", [
          "Ask the teacher which phonics programme they use, and match home reading to it. Let them read decodable books to you, and re-read the same book: that builds fluency.",
          "Keep reading aloud to them every day, with books above their level, for vocabulary and love of stories.",
          "Number bonds: \"How many more to make 10?\" with fingers, egg cartons (ten frames) or Lego.",
          "Board games with dice: snakes and ladders, and card games like Go Fish and Snap."
        ]],
        ["Ready for more?", [
          "Adding and subtracting within 20; counting by 2s, 5s and 10s; equal groups (\"3 plates with 2 grapes each, how many grapes?\"), which is early multiplication.",
          "First chapter books read together; the NSW Premier's Reading Challenge K–2 list has 56 approved series."
        ]],
        ["Screens and apps", [
          "From 5: no more than 2 hours a day of recreational screens.",
          "ScratchJr (free, ages 5–7) for picture-block coding; GCompris for maths and reading games.",
          "Australian shows with school resources: Kangaroo Beach, Eddie's Lil' Homies, Hoopla Doopla, Bushwhacked!"
        ]]
      ],
      "Ask your child to read you their school reader twice this week. Praise the effort of sounding out, not just getting it right.",
      [link.acara, link.litHub, link.mathHub, link.prc, link.scratchjr, link.actf],
      [SRC.acara, SRC.ukNc, SRC.rf, SRC.prc, SRC.actf]),

    L("learn-years-1-2", "kids", "About 6–8 (Years 1–2)", "🎓", "Learning in Years 1–2: fluent reading, adding and first times tables",
      "From sounding out to reading fluently, and from counting to adding, plus where multiplication starts.",
      [
        ["What's taught (Australian Curriculum)", [
          "Year 1: numbers to 120 and tens and ones; adding and subtracting within 20; counting by 2s, 5s and 10s; simple money. Reading: blends (st, fl), digraphs (sh, ch), long vowels; reading with phrasing.",
          "Year 2: numbers to 1,000; adding and subtracting two-digit numbers; addition facts to 20 by heart; multiplication as equal groups and arrays; the 2 times table; halves, quarters and eighths; the clock to the quarter hour. Reading fluently and self-correcting."
        ]],
        ["How it compares", [
          "At the same age (6–8), England teaches the 2, 5 and 10 times tables, then 3, 4 and 8. Japan teaches all the tables up to 9 × 9 by about 7–8.",
          "All three teach multiplication first as equal groups and arrays, then tables by heart."
        ]],
        ["How to help at home", [
          "Addition facts to 20: dice games, dominoes, and quick 'how many more to make 10' questions in the car.",
          "Multiplication: look for groups everywhere (egg cartons are 2 rows of 6; wheels on 3 cars). Skip count while bouncing a ball.",
          "Reading: 10–15 minutes of them reading to you most days, plus you reading aloud to them. Talk about the story: what might happen next, and why did she do that?",
          "Let them see you read, write lists, and use numbers when shopping or cooking."
        ]],
        ["Books", [
          "The move to first chapter books. The NSW Premier's Reading Challenge K–2 list includes series like Bluey, Clifford, Kipper and many non-fiction series.",
          "Reading Australia picks for Years 1–2 include Wilfrid Gordon McDonald Partridge, The Bunyip of Berkeley's Creek, Where the Forest Meets the Sea and Mulga Bill's Bicycle."
        ]],
        ["Ready for more?", [
          "The 5 and 10 times tables (patterns make them easy), then 3s and 4s; money and change; reading the clock to 5 minutes."
        ]]
      ],
      "Play one dice or card game this week where your child has to add the numbers to keep score.",
      [link.acara, link.litHub, link.mathHub, link.prc, link.ra, link.gcompris],
      [SRC.acara, SRC.ukNc, SRC.jp, SRC.prc, SRC.ra]),

    L("learn-years-3-4", "kids", "About 8–10 (Years 3–4)", "🎓", "Learning in Years 3–4: times tables, fractions and series fiction",
      "Times tables by heart, fractions and decimals, joined handwriting, and the age of the book series.",
      [
        ["What's taught (Australian Curriculum)", [
          "Year 3: numbers beyond 10,000; adding and subtracting 3-digit numbers without a calculator; the 3, 4, 5 and 10 times tables by heart; unit fractions (½, ⅓, ¼); time to the minute; money; chance.",
          "Year 4: all times tables up to 10 × 10 by heart; decimals (tenths and hundredths); equivalent fractions; odd and even; area and perimeter; am and pm.",
          "English: joined handwriting (Year 3), paragraphs, apostrophes, punctuating speech, and using prefixes, suffixes and word origins for spelling."
        ]],
        ["How it compares", [
          "England expects all tables up to 12 × 12 by the end of its Year 4 (age 8–9), with a national check. Australia expects 10 × 10 a year older.",
          "Fractions and decimals arrive at about the same age (8–10) in Australia, England and Japan."
        ]],
        ["How to help at home", [
          "Times tables: a few minutes most days beats one long session. Start with the patterns (2s, 5s, 10s), then the 'tricky' ones (6, 7, 8). Use the ones they know to work out the rest (7 × 6 is 7 × 5 plus 7).",
          "Fractions in real life: cutting pizza and cake, measuring cups when cooking.",
          "Reading: let them choose series they love, even 'easy' ones. Volume builds fluency. Keep reading aloud harder books to them."
        ]],
        ["Books and shows", [
          "The NSW Premier's Reading Challenge 3–4 list has 217 approved series (e.g. Alice-Miranda, Astrosaurs, Andy Roid). Reading Australia picks include Are We There Yet?, My Place, The Little Refugee and The Peasant Prince.",
          "Australian shows with school resources for Years 3–4: Little Lunch, My Place, Space Nova, The Deep, Hardball, The Inbestigators, Bushwhacked!",
          "Screens: no more than 2 hours a day of recreational screens."
        ]],
        ["Ready for more?", [
          "The 11 and 12 times tables; written multiplication (2-digit × 1-digit); Scratch for coding (free, 8+); PhET's free fraction simulations."
        ]]
      ],
      "Pick one times table your child half-knows and practise it for 3 minutes a day this week (in the car or at breakfast).",
      [link.acara, link.mathHub, link.prc, link.ra, { t: "ACTF: shows for Years 3–4", url: "https://education.actf.com.au/resources/year_level/3-4" }, link.ukNc],
      [SRC.acara, SRC.ukNc, SRC.jp, SRC.prc, SRC.ra, SRC.actf]),

    L("learn-years-5-6", "kids", "About 10–12 (Years 5–6)", "🎓", "Learning in Years 5–6: fractions, percentages and big books",
      "The last years of primary school: fractions and percentages, early algebra, and reading to learn.",
      [
        ["What's taught (Australian Curriculum)", [
          "Year 5: factors and multiples; percentages; adding and subtracting fractions with the same or related denominators; multiplying larger numbers; division with remainders; 24-hour time; measuring angles; coordinates.",
          "Year 6: negative numbers; primes and square numbers; adding and subtracting decimals and fractions; percentages of amounts (discounts); the area of a rectangle formula; probability from 0 to 1.",
          "English: skimming and scanning; point of view; simile and metaphor; Greek and Latin roots; well-structured paragraphs."
        ]],
        ["How it compares", [
          "By 12, Japan has taught multiplying and dividing fractions, and England has started them, along with simple algebra. In Australia these come in high school.",
          "So a confident Year 6 child could explore fraction × and ÷ and simple formulas at home."
        ]],
        ["How to help at home", [
          "Real-world maths: sale discounts, unit prices at the supermarket, recipe scaling, budgeting pocket money, sport statistics.",
          "Talk about what they're reading: characters' choices, what the author wanted you to feel, and whether a news story is fair.",
          "Encourage longer books and series, non-fiction on their interests, and audiobooks for books above their reading level."
        ]],
        ["Books and shows", [
          "The NSW Premier's Reading Challenge 5–6 list has 266 series (e.g. Amulet, Animorphs, Anne of Green Gables). Reading Australia picks include Storm Boy, Once, The Silver Donkey, Dragonkeeper and Young Dark Emu.",
          "Australian shows with school resources for Years 5–6: Mustangs FC, First Day, Lockie Leonard, Dance Academy, Round the Twist.",
          "Screens: no more than 2 hours a day of recreational screens; keep screens out of the bedroom."
        ]],
        ["Ready for more?", [
          "Fraction × and ÷; simple algebra (\"if 3x + 2 = 14, what's x?\"); Scratch projects; maths puzzles and logic games."
        ]]
      ],
      "Next time you shop, ask your child to work out the price after a discount (like 25% off).",
      [link.acara, link.mathHub, link.prc, link.ra, { t: "ACTF: shows for Years 5–6", url: "https://education.actf.com.au/resources/year_level/5-6" }, link.ukNc],
      [SRC.acara, SRC.ukNc, SRC.jp, SRC.prc, SRC.ra, SRC.actf]),

    // ---------- Kids: topic cards ----------
    L("learn-maths-timeline", "kids", "3–12 years", "🔢", "Maths: when kids learn adding and times tables",
      "Adding, subtracting, times tables, fractions: when Australia teaches them, when the top countries do, and how to help.",
      [
        ["Adding and subtracting", [
          "Before school: 'one more', 'one less' and sharing with objects. Many 4-year-olds can do small sums with fingers.",
          "Foundation (5–6): combining and splitting numbers to 10 with objects. (England expects number bonds to 5 by heart at 5.)",
          "Year 1 (6–7): adding and subtracting within 20. Year 2 (7–8): facts to 20 by heart; two-digit numbers.",
          "Year 3 (8–9): three-digit numbers without a calculator."
        ]],
        ["Multiplication and times tables", [
          "Australia: equal groups and arrays in Year 2 (7–8) with the 2 times table; 3, 4, 5 and 10 in Year 3; all up to 10 × 10 by the end of Year 4 (9–10).",
          "England: simple multiplication with arrays at 5–6; 2, 5 and 10 at 6–7; all up to 12 × 12 by 8–9.",
          "Japan: all tables up to 9 × 9 at about 7–8.",
          "So learning tables earlier than the Australian Curriculum is normal by world standards."
        ]],
        ["Fractions, decimals and percentages", [
          "Halves and quarters at 7–8; unit fractions (⅓, ⅕) at 8–9; tenths and hundredths at 9–10; percentages at 10–11; fraction × and ÷ in high school in Australia (by 12 in Japan)."
        ]],
        ["How to help at home", [
          "Understanding first, then speed: show it with objects (Lego, coins, egg cartons), then pictures, then numbers. Singapore calls this Concrete–Pictorial–Abstract.",
          "Little and often: 5 minutes a day of games beats a weekly drill.",
          "Talk about maths positively. Avoid \"I was never good at maths\"."
        ]]
      ],
      "Find three 'equal groups' around the house this week and work out the total together (egg cartons, chair legs, car wheels).",
      [link.acara, link.mathHub, link.ukNc, link.aeroNum],
      [SRC.acara, SRC.ukNc, SRC.jp, SRC.duncan]),

    L("learn-reading-steps", "kids", "0–8 years", "📖", "Learning to read: the steps, and when",
      "From talking and rhymes to fluent reading: the order every strong system follows, and how to help at each step.",
      [
        ["The steps", [
          "1. Talk and stories (birth onwards): vocabulary and understanding are the foundation.",
          "2. Sound awareness (about 3–4): rhymes, syllables, first sounds. No letters needed yet.",
          "3. Letter sounds (about 4–5): learning which sound each letter makes (s, a, t, p, i, n first in most programmes), then pairs like sh, ch, ee.",
          "4. Blending (about 4½–6): saying the sounds and pushing them together to read a word (c-a-t → cat). Decodable books use only the sounds taught so far.",
          "5. Fluency (about 6–8): reading accurately, then quickly, then with expression. Re-reading the same book helps.",
          "6. Reading to learn (8+): longer books, non-fiction, reading between the lines."
        ]],
        ["What the evidence says", [
          "Systematic phonics with decodable books is how Australia, England and other strong systems teach reading.",
          "Children taught to read at 5 or at 7 tend to end up similar by 11 (a New Zealand study). Talk, vocabulary and enjoyment matter most early, so it's not a race.",
          "Daily read-alouds keep mattering long after children can read. England's guidance wants story time every day throughout primary school."
        ]],
        ["How to help", [
          "Read aloud every day, at every age.",
          "Play sound games: \"I spy something starting with /m/\".",
          "When they're learning to decode, match home books to the school's phonics programme, and let them sound out without rushing in.",
          "If reading isn't clicking by the middle of Year 1, ask the teacher about extra phonics support early."
        ]]
      ],
      "Play 'I spy' with first sounds (/b/, not 'bee') on your next trip.",
      [link.aeroLit, link.litHub, link.rcPre, link.acara],
      [SRC.acara, SRC.rf, SRC.dm, SRC.aero]),

    L("learn-books-by-age", "kids", "0–12 years", "📚", "Books and book series by age",
      "What kinds of books suit each age, and the official lists to find book series your child will love.",
      [
        ["By age", [
          "0–2: board books, faces, animals, rhymes. Same book over and over is good.",
          "2–4: picture books with repetition and rhyme; simple non-fiction about their interests.",
          "4–6: picture books read aloud, plus decodable books for practice once school starts.",
          "6–8: first chapter books (short chapters, big print, pictures), early non-fiction series.",
          "8–10: series fiction, joke and fact books, longer chapter books. Series build reading volume and stamina.",
          "10–12: longer novels and series, graphic novels, non-fiction, Australian classics."
        ]],
        ["Where to find books by level", [
          "NSW Premier's Reading Challenge lists: over 8,000 books and hundreds of series, each tagged K–2, 3–4 or 5–6, with a short blurb. Any family can download them.",
          "Reading Australia: Australian books chosen for each year from Foundation to Year 6.",
          "Speech Pathology Australia Book of the Year: shortlists by age (Birth–3, 3–5, 5–8, 8–10).",
          "Free open-licensed picture books online: Book Dash, StoryWeaver and African Storybook."
        ]],
        ["Tips", [
          "A level is a guide. Interest matters more, and books slightly below their level are fine for reading on their own.",
          "Keep reading aloud books *above* their level: this is how vocabulary grows.",
          "Your local library has most of these lists and can order in series."
        ]]
      ],
      "Download your child's Premier's Reading Challenge list and let them pick three series to try from the library.",
      [link.prc, link.ra, { t: "Speech Pathology Australia Book of the Year", url: "https://www.speechpathologyaustralia.org.au/Public/Public/About-Us/News-media-campaigns/Campaigns/BOTY.aspx" }, { t: "Book Dash (free picture books)", url: "https://bookdash.org/books/" }],
      [SRC.prc, SRC.ra, "Speech Pathology Australia Book of the Year", "Book Dash (CC BY 4.0)"]),

    L("learn-shows-by-age", "kids", "0–12 years", "📺", "Shows and screens by age",
      "How much screen time, and which shows are worth it, from toddlers to Year 6.",
      [
        ["How much (Australian guidelines)", [
          "Under 2: no sedentary screen time recommended.",
          "2–5: no more than 1 hour a day; less is better.",
          "5–12: no more than 2 hours a day of recreational screens (school work is separate).",
          "All ages: no screens in the hour before sleep, and keep screens out of the bedroom."
        ]],
        ["What to watch", [
          "2–6: ABC Kids is made for this age and linked to the early-learning framework. Numberblocks and Alphablocks teach number and letter sounds.",
          "5–8: Australian shows with free school resources from the ACTF include Kangaroo Beach (water safety), Eddie's Lil' Homies, Hoopla Doopla (English and Chinese) and Bushwhacked! (animals).",
          "8–10: Little Lunch, My Place, Space Nova, The Deep, Hardball, The Inbestigators.",
          "10–12: Mustangs FC, First Day, Lockie Leonard, Dance Academy, Round the Twist.",
          "Movies: check the Australian classification (G, PG, M) and a parent review before watching."
        ]],
        ["Making screens count", [
          "Watch together when you can and talk about it: what happened, what would you do?",
          "Choose shows with a slower pace and a story over fast, noisy clips and autoplay.",
          "Apps: GCompris (free, 2–10), ScratchJr (5–7) and Scratch (8+) are open source with no ads."
        ]]
      ],
      "Watch one episode together this week and ask one question about it afterwards.",
      [link.move, link.esafety, link.actf, link.gcompris, link.scratchjr],
      [SRC.move, SRC.actf, "eSafety Commissioner", "ABC Kids"])
  );
})();
