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
    accm: { t: "Children and Media Australia: movie reviews by age", url: "https://childrenandmedia.org.au/movie-reviews" },
    csm: { t: "Common Sense Media: reviews by age", url: "https://www.commonsensemedia.org/" },
    classify: { t: "Australian Classification: look up a rating", url: "https://www.classification.gov.au/" },
    iview: { t: "ABC iview: ABC Kids (free)", url: "https://iview.abc.net.au/channel/abc4kids" },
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
    accm: "Children and Media Australia movie reviews",
    csm: "Common Sense Media age reviews",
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
      "What suits each age, and series to try, from Hairy Maclary to Deltora Quest, Harry Potter and Discworld.",
      [
        ["By age", [
          "0–2: board books, faces, animals, rhymes. Same book over and over is good.",
          "2–4: picture books with repetition and rhyme; simple non-fiction about their interests.",
          "4–6: picture books read aloud, plus decodable books for practice once school starts.",
          "6–8: first chapter books (short chapters, big print, pictures), early non-fiction series.",
          "8–10: series fiction, joke and fact books, longer chapter books. Series build reading volume and stamina.",
          "10–12: longer novels and series, graphic novels, non-fiction, Australian classics."
        ]],
        ["Stories to read together", [
          "TEN LITTLE FINGERS AND TEN LITTLE TOES (0–2). Mem Fox. Lovely to say out loud.",
          "BEAR AND CHOOK (2–5). Two very different friends. Australian.",
          "THE DAY THE CRAYONS QUIT (4 and up). The crayons write cross letters.",
          "MY TWO BLANKETS (4 and up). A girl arrives in Australia after a war and finds a friend.",
          "WINNIE THE POOH. Good to read aloud from about 6. It's on the Years 5–6 list for reading alone.",
          "FANTASTIC MR FOX (7+). A clever fox and three mean farmers.",
          "CHARLOTTE'S WEB (7+). Friendship, and a sad death near the end.",
          "THE BFG (9+, though its publisher says 7). Some giants eat children, so it can scare."
        ]],
        ["Bigger stories: 9 to 12", [
          "NUMBER THE STARS (9+). A girl helps her Jewish friend escape the Nazis.",
          "HITLER'S DAUGHTER (about 10). Jackie French. Are you to blame for what your parents do?",
          "WONDER (10+). A boy who looks different starts school. Has strong bullying, so read it with them."
        ]],
        ["Series to try: 4 to 7", [
          "HAIRY MACLARY, ELEPHANT & PIGGIE and the BLUEY books. Short, funny and good to read aloud.",
          "BILLIE B BROWN and HEY JACK. First chapter books about everyday worries, for about 6 to 8.",
          "TASHI. Tall tales about a clever boy, for about 5 to 8. Some have ghosts and giants."
        ]],
        ["Series to try: 8 to 9", [
          "THE TREEHOUSE BOOKS, WEIRDO and THE BAD GUYS. Silly, with lots of pictures. Great for kids who say they don't like reading.",
          "ZAC POWER and THE SECRET SEVEN. Spies and mysteries.",
          "NARNIA (8+). Magic and battles. Good to read aloud first."
        ]],
        ["Series to try: 10 to 12", [
          "PERCY JACKSON, WINGS OF FIRE and THE FAMOUS FIVE. All on the official Years 5–6 list.",
          "NEVERMOOR (9+). A girl with a curse finds a magic city. By an Australian author.",
          "ROWAN OF RIN. Australian fantasy about a shy boy who turns out to be brave.",
          "RANGER'S APPRENTICE (11+). Australian adventure, with battles."
        ]],
        ["Deltora Quest", [
          "Best from about 9, or read aloud from about 8. It's on the official Years 5–6 list.",
          "Australian fantasy with puzzles to solve along the way. The monsters, and the pictures of them, can be creepy.",
          "Read in order: Deltora Quest (8 books), Deltora Shadowlands, then Dragons of Deltora."
        ]],
        ["Harry Potter", [
          "Books 1 to 3: from about 8.",
          "Books 4 to 6: from about 10. They get much longer and darker, and people they love die.",
          "Book 7: from about 12. It's a war story, with many deaths.",
          "Reading one book a year lets them grow up with Harry."
        ]],
        ["Discworld", [
          "Most of the 41 books were written for adults, with rude jokes. They suit teens and up.",
          "Start with THE AMAZING MAURICE, from about 9. It was written for children. Talking rats, some of them in real danger.",
          "Then the Tiffany Aching books, starting with THE WEE FREE MEN (10+). They get darker as she grows up, so keep I SHALL WEAR MIDNIGHT for teens.",
          "Teens who love those can try MORT or GUARDS! GUARDS! next."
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
      [link.prc, link.ra, { t: "Speech Pathology Australia Book of the Year", url: "https://www.speechpathologyaustralia.org.au/Public/Public/About-Us/News-media-campaigns/Campaigns/BOTY.aspx" }, { t: "Book Dash (free picture books)", url: "https://bookdash.org/books/" }, link.csm],
      [SRC.prc, SRC.ra, SRC.csm, "Speech Pathology Australia Book of the Year", "Book Dash (CC BY 4.0)"]),

    { ...L("learn-shows-by-age", "kids", "0–12 years", "📺", "Shows and screens: how to choose",
      "How much, how to tell if a show suits your child, and what to skip. Then pick a list by age.",
      [
        ["How much (Australian guidelines)", [
          "Under 2: no sedentary screen time recommended.",
          "2–5: no more than 1 hour a day; less is better.",
          "5–12: no more than 2 hours a day of recreational screens (school work is separate).",
          "All ages: no screens in the hour before sleep, and keep screens out of the bedroom."
        ]],
        ["How to choose", [
          "G doesn't mean \"fine for a toddler\". The Lion King and Bambi are both G, and both can really upset young children.",
          "PG means a parent should help decide. Shrek, Frozen and Kung Fu Panda are all PG.",
          "Look up the title on Children and Media Australia. It's free, and it tells you what's scary and at what age.",
          "REMAKES ARE OFTEN SCARIER. Reviewers put the live-action Mulan at 10 and up, and The Jungle Book (2016) and Dumbo (2019) at 8 and up.",
          "In the lists, a number like 5+ is where reviewers say to start. Where they disagree, we went with the older age. No number means we didn't find a reviewer's age.",
          "You know your child. If they're scared, turn it off. You can try again next year."
        ]],
        ["Skip these", [
          "Ren & Stimpy. It's gross and violent, with adult jokes.",
          "Meet the Feebles and The Happytime Murders. They look like the Muppets, but they're made for adults.",
          "Winnie-the-Pooh: Blood and Honey. It's a horror film, rated R 18+. Check the title before you press play.",
          "Endless autoplay clips. Choose something with a story and an end."
        ]],
        ["Making screens count", [
          "Watch together when you can, and talk about it: what happened, what would you do?",
          "Link it to their life: \"That's like you and your friend at the park.\" Young children often don't make that link on their own.",
          "If a film scares them, stay calm, sit close and check the facts together, like how rare shark attacks are.",
          "A show covering something isn't the same as a child learning it. Talk about it, then try it for real.",
          "Slower shows suit under-5s best. In one small study, 4-year-olds did worse on thinking tasks straight after nine minutes of SpongeBob than after a slower show or drawing. It didn't test whether that lasts.",
          "WHERE TO LOOK. ABC iview is free and has no ads. Disney and Muppets titles are usually on Disney+, and Nickelodeon on Paramount+. Shows move around, so check JustWatch, and try your library for DVDs.",
          "Apps: GCompris (free, 2–10), ScratchJr (5–7) and Scratch (8+) are open source with no ads."
        ]]
      ],
      "Watch one episode together this week and ask one question about it afterwards.",
      [link.move, link.esafety, link.accm, link.csm, link.classify, { t: "The Conversation: watching a scary movie with your child", url: "https://theconversation.com/how-to-watch-a-scary-movie-with-your-child-105973" }, { t: "University of Virginia: the SpongeBob study", url: "https://news.virginia.edu/node/128526" }, link.iview, link.gcompris, link.scratchjr],
      [SRC.move, "eSafety Commissioner", SRC.accm, SRC.csm, "Lillard & Peterson 2011, Pediatrics"]),
      related: ["shows-2-4", "shows-5-6", "shows-7-9", "shows-10-12"] },

    { ...L("shows-2-4", "kids", "2–4 years", "🧸", "What to watch: ages 2 to 4",
      "Short, gentle shows with no nasty surprises. Up to an hour a day, and less is fine.",
      [
        ["Shows", [
          "BLUEY. Family life, pretend play and big feelings, in seven-minute stories. Researchers found a message about bouncing back in about half the episodes.",
          "PLAY SCHOOL. Songs, stories and making things. Slow and calm, and easy to copy at home.",
          "BANANAS IN PYJAMAS. Simple songs and silly mix-ups.",
          "SESAME STREET. Letters, numbers, kindness and Muppets.",
          "BLUE'S CLUES (3+). Follow the clues and guess. It waits for your child to answer.",
          "NUMBERBLOCKS and ALPHABLOCKS. Counting, and the sounds letters make.",
          "MUPPET BABIES, the new one (4+). Pretend play and problem solving. A few mild scares.",
          "KANGAROO BEACH. Little animals learning to be lifeguards. Good for talking about water safety, but it doesn't replace watching them near water."
        ]],
        ["What they teach, and when kids learn it", [
          "FEELINGS, about 3 to 5. Daniel Tiger (3+) is a good match: naming feelings, waiting and taking turns. In one study children gained social skills from it, but mainly when parents talked about the show with them.",
          "COUNTING, about 2 to 5. Numberblocks is a good match. Knowing how many there are, up to 5, is the big maths step at 3 to 4.",
          "LETTER SOUNDS, about 4½ to 6. Alphablocks is a bit early for most 3-year-olds. Rhymes and clapping out names come first.",
          "ASKING AND GUESSING, about 3 to 6. DINOSAUR TRAIN (3+) compares dinosaurs and makes guesses. Schools teach both in the first year. Don't worry about words like \"hypothesis\".",
          "ANIMALS AND WHERE THEY LIVE, about 5 to 7. OCTONAUTS (4+) has real facts about sea animals, so it's a head start. A few episodes are scary.",
          "HOW THINGS MOVE, about 5 to 7. TUMBLE LEAF (4+) is slow and gentle. Try it for real afterwards with a ball and a ramp.",
          "GOING TO THE DOCTOR. DOC MCSTUFFINS (4+) fixes sick toys. Many preschoolers worry about being hurt or sick, so try it before a check-up or a needle."
        ]],
        ["More gentle picks", [
          "DANIEL TIGER'S NEIGHBORHOOD (3+). Little songs for waiting, sharing and being cross. Daniel does have tantrums, so watch how he calms down.",
          "PUFFIN ROCK (3+). A calm island show about a puffin family.",
          "SARAH & DUCK (3+). Quiet, odd and sweet.",
          "HEY DUGGEE (3+). Funny little adventures at a clubhouse.",
          "POSTMAN PAT (3+) and THOMAS & FRIENDS (3+). Gentle ones from years ago. A few Thomas stories are a bit spooky."
        ]],
        ["Winnie the Pooh and Peter Rabbit", [
          "THE NEW ADVENTURES OF WINNIE THE POOH, 1988 (3+). The cartoon series many parents grew up with.",
          "MY FRIENDS TIGGER & POOH (3+). A newer series, with a girl called Darby.",
          "PETER RABBIT, the 2012 cartoon series (4+). Bright and quick, with a few tense chases.",
          "THE WORLD OF PETER RABBIT AND FRIENDS, 1992. Slow and beautiful, drawn like the books. We didn't find a reviewer's age. A few stories have foxes and near misses."
        ]],
        ["First movie", [
          "WINNIE THE POOH, 2011 (3+). Short and gentle. Some little ones find parts a bit scary.",
          "POOH'S HEFFALUMP MOVIE (4+). About an hour long. Being scared of someone new, then making friends.",
          "PIGLET'S BIG MOVIE (4+). Being small and still mattering.",
          "THE TIGGER MOVIE (3+). Tigger looks for his real family. That may be hard for some adopted children, and there's an avalanche.",
          "Most other family films can wait until 5 or later. They're long, loud, and often have a scary villain."
        ]],
        ["Ask afterwards", [
          "\"How did Bluey feel? How could you tell?\"",
          "\"Shall we play that game?\" Acting it out is the best bit."
        ]]
      ],
      "Pick one Bluey episode and play the game from it straight after.",
      [link.iview, link.csm, link.esafety, link.move, link.dm, link.acara],
      [SRC.csm, "ABC iview", "CQUniversity Bluey study 2025", "Rasmussen et al. 2016 (Daniel Tiger study)", SRC.dm, SRC.acara, SRC.move]),
      related: ["learn-shows-by-age", "shows-5-6", "toddler-active"] },

    { ...L("shows-5-6", "kids", "5–6 years", "🎈", "What to watch: ages 5 to 6",
      "Adventures, first movies, and plenty you may remember. Numbers like 5+ are reviewers' starting ages.",
      [
        ["Shows", [
          "THE WIND IN THE WILLOWS, 1980s (5+). Gentle puppet stories about friendship, and Toad's bad ideas.",
          "THE MAGIC SCHOOL BUS (5+). Real science on wild trips. Fast, so stop and talk about it.",
          "ARTHUR (5+). School, friends and family problems, told kindly.",
          "DUCKTALES, 1987 (5+). Treasure hunts and adventure. Some cartoon guns.",
          "TALESPIN (5+). Baloo the bear flies planes. Some name-calling.",
          "GOOF TROOP (5+). A dad and son who annoy each other and love each other.",
          "CHIP 'N DALE: RESCUE RANGERS (5+). Tiny detectives solving crimes.",
          "RUGRATS (6+). The world as babies see it. Angelica is mean, which is good to talk about.",
          "DOUG (6+). A shy kid working out right and wrong.",
          "FRAGGLE ROCK (6+). Singing Muppets who learn to get along.",
          "DARKWING DUCK (6+). A silly superhero with lots of cartoon bashing.",
          "SHAUN THE SHEEP (5+). Cheeky farm fun with no talking, so anyone can follow it.",
          "WILD KRATTS (6+). Real animal facts inside an adventure.",
          "AUSTRALIAN PICKS. Eddie's Lil' Homies, and Hoopla Doopla (English and Chinese)."
        ]],
        ["What they teach, and when kids learn it", [
          "ASKING QUESTIONS, first year of school. ELINOR WONDERS WHY (5+) is a good match: a curious bunny asks why, looks closely and finds out. Its makers say 3 to 5.",
          "ANIMALS, 5 to 7. Wild Kratts (6+) fits Year 1, when kids learn what animals need and where they live. It also covers how animals' bodies help them survive, which is taught in Year 5.",
          "ALL SORTS OF SCIENCE, 6 to 12. The Magic School Bus (5+) jumps around. School covers the weather in Year 1, the planets and sound in Year 2, and the water cycle in Year 4.",
          "If a show is ahead of school, that's fine. Let them enjoy it, and don't expect them to remember it all."
        ]],
        ["Movies, with you beside them", [
          "TOY STORY (5+). Jealousy and friendship. Sid's broken toys can scare.",
          "THE JUNGLE BOOK, 1967 (5+). Great songs. Shere Khan and Kaa can scare.",
          "THE MUPPETS, 2011 (5+), and THE MUPPET MOVIE (6+). Silly and warm. The older one has a chase with guns.",
          "THE MUPPET CHRISTMAS CAROL (5+). Being kind and changing. The last ghost is creepy.",
          "ENCANTO (6+). Family pressure, and not needing to be perfect.",
          "PADDINGTON. Not under 5, and together until about 7. Kindness and manners, with a scary villain who wants to stuff him."
        ]],
        ["Studio Ghibli: where to start", [
          "MY NEIGHBOR TOTORO (5+). A quiet, lovely story. Mum is in hospital, and dying comes up.",
          "PONYO (5+). A little fish wants to be a girl. Watch together until 7, as there's a big storm.",
          "KIKI'S DELIVERY SERVICE (fine from 6). A young witch leaves home, loses her confidence and finds it again."
        ]],
        ["Ask afterwards", [
          "\"Which part was the scariest? What helped?\"",
          "\"Was Angelica being fair? What could she have said?\""
        ]]
      ],
      "Show them one episode of something you loved at their age, and tell them why.",
      [link.accm, link.csm, link.classify, { t: "ACTF: shows for the first years of school", url: "https://education.actf.com.au/resources/year_level/f-2" }, link.acara],
      [SRC.csm, SRC.accm, SRC.acara, "PBS KIDS (Elinor Wonders Why)"]),
      related: ["learn-shows-by-age", "shows-2-4", "shows-7-9"] },

    { ...L("shows-7-9", "kids", "7–9 years", "🍿", "What to watch: ages 7 to 9",
      "Bigger stories, funnier jokes, and the classic movies with sad or scary parts. Numbers like 7+ are reviewers' starting ages.",
      [
        ["Shows", [
          "HEY ARNOLD! (7+). City kids being decent to each other when it's hard.",
          "THE WILD THORNBERRYS (7+). A girl who talks to animals around the world. Remind them real wild animals aren't pets.",
          "RECESS (7+). Playground rules, fairness and sticking up for friends.",
          "SPONGEBOB (we'd wait until 7). Very silly and very fast. In one episode a character says he wants to end his life.",
          "THE MUPPET SHOW, 1976 (7+). Songs and chaos. Some episodes carry a warning for old stereotypes. The 2026 version is for 8 and up.",
          "LITTLE LUNCH, THE INBESTIGATORS and HARDBALL. Funny Australian shows about friends and school.",
          "HILDA (6+, though many parents say 7). A fearless girl and strange creatures. Later seasons get darker.",
          "MORE AUSTRALIAN SHOWS. Bushwhacked! (animals), My Place (history), Space Nova and The Deep (adventure).",
          "AVATAR: THE LAST AIRBENDER, the cartoon (8+). Courage, friendship and forgiving, in the middle of a war. The live-action one is for 11 and up.",
          "GARGOYLES (8+). Dark and gothic, with a lot of fighting. Better for 9s who like spooky."
        ]],
        ["Disney and Pixar", [
          "FINDING NEMO and FROZEN. Watch together until about 8. Nemo's mum dies at the start, and Frozen has a scary snow monster.",
          "MOANA. Not under 7. Brave and funny, with a frightening lava monster.",
          "ALADDIN (1992) and MULAN (1998). Fine from 7. Mulan has battles.",
          "THE LION KING. Simba's dad is killed. Not under 6, and watch it together.",
          "BAMBI. His mum is shot by hunters. Best from 8, and sensitive children may need longer.",
          "INSIDE OUT. Brilliant for naming feelings. Easiest to follow from about 9."
        ]],
        ["DreamWorks and Muppets", [
          "HOW TO TRAIN YOUR DRAGON. Not under 6, and together until about 9. Being different, and making peace. Big dragon fights.",
          "KUNG FU PANDA. Not under 5, and together until about 10. Believing in yourself. Lots of fighting, and a scary snow leopard.",
          "SHREK. Not under 5, and we'd wait until about 8. Very funny, about not judging by looks. It has rude jokes and some swearing, so watch it with them.",
          "MUPPET TREASURE ISLAND (6+, though many parents say 8). Pirate fun, with cartoon swords and guns."
        ]],
        ["More family movies", [
          "BABE (6+). A kind little pig on an Australian-made farm. Some sad and frightening farm moments.",
          "THE IRON GIANT (6+). Choosing who you want to be. The ending is sad.",
          "WALLACE & GROMIT: THE CURSE OF THE WERE-RABBIT. Not under 6, fine from 8. Clever and very silly.",
          "MATILDA, 1996 (9+). A clever girl stands up to cruel adults. Her parents and Miss Trunchbull are really nasty.",
          "ARRIETTY (Studio Ghibli). Tiny people living under a house. Slow and pretty. Reviewers disagree on age, from 5 to 9.",
          "PETER RABBIT, the 2018 film. Not under 7, and together until about 11. It's much rougher than the cartoons: the rabbits set off a man's food allergy on purpose. Tell children that's never a joke, because it can kill."
        ]],
        ["Older films to talk about", [
          "DUMBO (1941), PETER PAN (1953) and THE ARISTOCATS have racist stereotypes. Disney+ took them off young children's profiles in 2021.",
          "If you watch them, say so out loud: \"That's not how people really are. It was unfair then, too.\"",
          "Dumbo is also taken from his mum, which can really upset younger children."
        ]],
        ["Ask afterwards", [
          "\"Why did they do that? What would you have done?\"",
          "After a sad one: \"What do you think helped him feel better?\""
        ]]
      ],
      "Let them choose from two films tonight. Look them both up first.",
      [link.accm, link.csm, link.classify, { t: "Common Sense Media: classic films with racial stereotypes", url: "https://www.commonsensemedia.org/blog/watch-out-classic-movies-with-racial-stereotypes" }, { t: "ACTF: shows for Years 3–4", url: "https://education.actf.com.au/resources/year_level/3-4" }],
      [SRC.accm, SRC.csm, SRC.actf]),
      related: ["learn-shows-by-age", "shows-5-6", "shows-10-12", "social-racism"] },

    { ...L("shows-10-12", "kids", "10–12 years", "🎬", "What to watch: ages 10 to 12",
      "Darker stories, trickier questions, and good Australian drama. Numbers like 8+ are reviewers' starting ages.",
      [
        ["Shows", [
          "ROUND THE TWIST (PG). A family in a haunted lighthouse. Weird, rude and very Australian.",
          "MUSTANGS FC. Girls start a soccer team.",
          "FIRST DAY. A trans girl starts high school.",
          "LOCKIE LEONARD (PG, 8+). New town, new school and surfing. His mum goes to hospital with depression, which is handled gently.",
          "DANCE ACADEMY. Hard work, friendship and pressure. Suits the older end.",
          "HORRIBLE HISTORIES (9+). Real history with gross jokes. Death and executions come up a lot.",
          "BEHIND THE NEWS (Years 5 and 6). The ABC's news show for kids. Good for talking about the world.",
          "ROCKO'S MODERN LIFE (11+). Lots of jokes aimed over kids' heads. Watch a few first."
        ]],
        ["Movies", [
          "COCO. Family, memory and death, told beautifully. Children and Media Australia says not under 7, and fine from 11.",
          "THE PRINCE OF EGYPT (8+). Slavery and freedom. Has whipping, and babies in danger.",
          "THE HUNCHBACK OF NOTRE DAME (8+). Cruelty and kindness. Dark, with a creepy villain. Many parents say 9 or older.",
          "LABYRINTH (8+). Puppets, mazes and David Bowie. A grown man chases after a teenage girl, so talk about that.",
          "THE DARK CRYSTAL (10+). A strange puppet world. Its creatures are really creepy.",
          "HARRY POTTER. The first two: not under 8, and together until about 12. The third is scarier, so wait until about 11. From the fourth on they're rated M: not under 11 for the fourth, and 12 or 13 for the rest.",
          "THE PRINCESS BRIDE. Not under 9, and watch it together. A very funny adventure, with sword fights and a torture scene.",
          "STORM BOY, the 2019 film. Not under 10, and together until about 12. An Australian story about a boy and his pelican. It's sad."
        ]],
        ["More Studio Ghibli", [
          "SPIRITED AWAY. Not under 8, and together until about 12. Beautiful and strange, with creepy spirits. Her parents turn into pigs.",
          "HOWL'S MOVING CASTLE. Not under 8, and together until about 12. Magic, war and a tricky story.",
          "CASTLE IN THE SKY (9+). Sky pirates and a lost city. Some guns and danger.",
          "WHISPER OF THE HEART (10+). A girl who wants to write, and a first crush.",
          "THE CAT RETURNS (10+). A short, silly trip to a kingdom of cats.",
          "THE BOY AND THE HERON. Not under 11, and watch it together at 11 and 12. A grieving boy in a strange world. His mum dies in a fire, and he hurts himself on purpose, with a lot of blood. Look it up first.",
          "SAVE FOR TEENS: Princess Mononoke (12+). Being a cartoon doesn't make it a little kids' film, and this one is bloody."
        ]],
        ["Ask afterwards", [
          "\"Who had the power in that story? Did they use it well?\"",
          "\"Would that joke be OK now? Why?\"",
          "Watching beside them still matters at this age. It's an easy way to talk about hard things."
        ]]
      ],
      "Take turns choosing. They pick one week, you pick the next, and nobody groans.",
      [link.accm, link.csm, link.classify, { t: "ACTF: shows for Years 5–6", url: "https://education.actf.com.au/resources/year_level/5-6" }],
      [SRC.accm, SRC.csm, SRC.actf]),
      related: ["learn-shows-by-age", "shows-7-9", "screens"] }
  );
})();
