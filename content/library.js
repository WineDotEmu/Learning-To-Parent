// What to watch and what to read. Every title is one entry in the lists below; the age pages and the collection pages are built from them.
// To add a title: add one line. Its age decides which page it lands on.
//   [type, age, "Title", "What it is", { until, teaches, note, set, about }]
//   age      where we'd start: never younger than the reviewers we found, and the older age where they disagree
//   about    1 when no reviewer's age was found, so the age is our own judgement (shown as "about 5+")
//   until    watch it together until this age      teaches  what it teaches, and when kids usually learn that
//   note     what to know first                    set      a name from SETS (a studio, author or series)
(function () {
  const C = window.CONTENT;
  const TYPES = {
    watch: { show: "Shows for fun", learn: "Shows that teach", movie: "Movies" },
    read: { picture: "Picture books", story: "Stories", series: "Series" }
  };
  const SETS = {
    "Disney and Pixar": ["🏰", "The cartoons and films many parents grew up with. Many have a sad or scary part, so check the note first."],
    "DreamWorks": ["🐉", "Funny and fast, with bigger fights than most Disney films."],
    "Nickelodeon": ["🧡", "The 1990s cartoons, plus Avatar."],
    "The Muppets": ["🐸", "Silly and warm, from Sesame Street up."],
    "Studio Ghibli": ["🌿", "Beautiful Japanese films. Start with Totoro. Some of the others are for much older children."],
    "Winnie the Pooh": ["🍯", "Gentle at every age. Watch the cartoons first, then read the book aloud."],
    "Peter Rabbit": ["🐰", "The cartoons are for little ones. The 2018 film is much rougher."],
    "Australian": ["🦘", "Shows and books made here."],
    "Roald Dahl": ["🍫", "Funny, rude and a bit cruel, which is why kids love them. Most have nasty adults who get what they deserve. They can be read in any order. In 2023 the publisher changed some words, such as \"fat\" and \"ugly\". It said the original versions would stay on sale too, as the Classic Collection."],
    "Harry Potter": ["⚡", "The books and films grow up with Harry, so the later ones are much darker. Reading one book a year works well."],
    "Deltora Quest": ["💎", "Read in order: Deltora Quest (8 books), Deltora Shadowlands, then Dragons of Deltora."],
    "Discworld": ["🐢", "Start with these ones, written for younger readers. The main Discworld books suit teens and up: try Mort or Guards! Guards! first."]
  };
  const WATCH = [
    // 2 to 4
    ["show", 2, "Bluey", "Family life, pretend play and big feelings, in seven-minute stories.", { about: 1, set: "Australian" }],
    ["show", 2, "Play School", "Songs, stories and making things. Slow, calm and easy to copy at home.", { about: 1, set: "Australian" }],
    ["show", 2, "Bananas in Pyjamas", "Simple songs and silly mix-ups.", { about: 1, set: "Australian" }],
    ["show", 3, "Puffin Rock", "A calm island show about a puffin family."],
    ["show", 3, "Sarah & Duck", "Quiet, odd and sweet."],
    ["show", 3, "Hey Duggee", "Funny little adventures at a clubhouse."],
    ["show", 3, "Postman Pat", "Gentle village stories from years ago."],
    ["show", 3, "Thomas & Friends", "Gentle train stories.", { note: "A few are a bit spooky." }],
    ["show", 3, "The New Adventures of Winnie the Pooh (1988)", "The cartoon series many parents grew up with.", { set: "Winnie the Pooh" }],
    ["show", 3, "My Friends Tigger & Pooh", "A newer series, with a girl called Darby.", { set: "Winnie the Pooh" }],
    ["show", 4, "Peter Rabbit (2012)", "A bright, quick cartoon series.", { note: "A few tense chases.", set: "Peter Rabbit" }],
    ["show", 4, "The World of Peter Rabbit and Friends (1992)", "Slow and beautiful, drawn like the books.", { about: 1, note: "A few stories have foxes and near misses.", set: "Peter Rabbit" }],
    ["show", 4, "Muppet Babies (the new one)", "Pretend play and problem solving.", { note: "A few mild scares.", set: "The Muppets" }],
    ["learn", 2, "Sesame Street", "Songs, sketches and Muppets.", { about: 1, teaches: "Letters, numbers and kindness.", set: "The Muppets" }],
    ["learn", 3, "Daniel Tiger's Neighborhood", "Little songs for waiting, sharing and being cross.", { teaches: "Naming feelings and taking turns, which kids learn from about 3 to 5. It works best when you talk about it with them.", note: "Daniel has tantrums, so watch how he calms down." }],
    ["learn", 3, "Numberblocks", "Blocks that add up, with songs.", { about: 1, teaches: "Counting, from about 2 to 5. Knowing how many there are, up to 5, is the big step at 3 to 4." }],
    ["learn", 3, "Blue's Clues", "Follow the clues and guess. It waits for your child to answer.", { teaches: "Looking closely and working things out." }],
    ["learn", 3, "Dinosaur Train", "Dinosaur friends on a train.", { teaches: "Comparing and guessing, from about 3 to 6. Schools teach both in the first year." }],
    ["learn", 3, "Kangaroo Beach", "Little animals learning to be lifeguards.", { about: 1, teaches: "Water safety.", note: "It doesn't replace watching them near water.", set: "Australian" }],
    ["learn", 4, "Alphablocks", "Letters that join up to make words.", { about: 1, teaches: "Letter sounds, from about 4½ to 6. Rhymes and clapping out names come first." }],
    ["learn", 4, "Octonauts", "Undersea rescues with real animal facts.", { teaches: "Animals and where they live, from about 5 to 7, so it's a head start.", note: "A few episodes are scary." }],
    ["learn", 4, "Tumble Leaf", "Slow and gentle. A blue fox finds things out by playing.", { teaches: "How things move, from about 5 to 7. Try it for real afterwards with a ball and a ramp." }],
    ["learn", 4, "Doc McStuffins", "A girl who fixes sick toys.", { teaches: "What happens at the doctor. Try it before a check-up or a needle.", set: "Disney and Pixar" }],
    ["movie", 3, "Winnie the Pooh (2011)", "Short and gentle. A good first movie.", { note: "Some little ones find parts a bit scary.", set: "Winnie the Pooh" }],
    ["movie", 3, "The Tigger Movie", "Tigger looks for his real family.", { note: "There's an avalanche, and the story may be hard for some adopted children.", set: "Winnie the Pooh" }],
    ["movie", 4, "Pooh's Heffalump Movie", "Being scared of someone new, then making friends. About an hour long.", { set: "Winnie the Pooh" }],
    ["movie", 4, "Piglet's Big Movie", "Being small and still mattering.", { set: "Winnie the Pooh" }],
    // 5 to 6
    ["show", 5, "The Wind in the Willows (1980s)", "Gentle puppet stories about friendship, and Toad's bad ideas."],
    ["show", 5, "Arthur", "School, friends and family problems, told kindly."],
    ["show", 5, "Shaun the Sheep", "Cheeky farm fun with no talking, so anyone can follow it."],
    ["show", 5, "Eddie's Lil' Homies", "Friends sorting out everyday problems.", { about: 1, set: "Australian" }],
    ["show", 5, "Hoopla Doopla", "Circus fun in English and Chinese.", { about: 1, set: "Australian" }],
    ["show", 5, "DuckTales (1987)", "Treasure hunts and adventure.", { note: "Some cartoon guns.", set: "Disney and Pixar" }],
    ["show", 5, "TaleSpin", "Baloo the bear flies planes.", { note: "Some name-calling.", set: "Disney and Pixar" }],
    ["show", 5, "Goof Troop", "A dad and son who annoy each other and love each other.", { set: "Disney and Pixar" }],
    ["show", 5, "Chip 'n Dale: Rescue Rangers", "Tiny detectives solving crimes.", { set: "Disney and Pixar" }],
    ["show", 6, "Darkwing Duck", "A silly superhero.", { note: "Lots of cartoon bashing.", set: "Disney and Pixar" }],
    ["show", 6, "Rugrats", "The world as babies see it.", { note: "Angelica is mean, which is good to talk about.", set: "Nickelodeon" }],
    ["show", 6, "Doug", "A shy kid working out right and wrong.", { set: "Nickelodeon" }],
    ["show", 6, "Fraggle Rock", "Singing Muppets who learn to get along.", { set: "The Muppets" }],
    ["learn", 5, "Elinor Wonders Why", "A curious bunny asks why, looks closely and finds out.", { teaches: "Asking questions, which schools teach in the first year." }],
    ["learn", 5, "The Magic School Bus", "Real science on wild trips.", { teaches: "All sorts of science. School covers it from about 6 to 12, so don't expect them to remember it all.", note: "It's fast, so stop and talk about it." }],
    ["learn", 6, "Wild Kratts", "Real animal facts inside an adventure.", { teaches: "What animals need and where they live, which is taught in Year 1." }],
    ["movie", 5, "Toy Story", "Jealousy and friendship.", { note: "Sid's broken toys can scare.", set: "Disney and Pixar" }],
    ["movie", 5, "The Jungle Book (1967)", "Great songs and a big friendly bear.", { note: "Shere Khan and Kaa can scare. The 2016 remake is for 8 and up.", set: "Disney and Pixar" }],
    ["movie", 5, "The Muppets (2011)", "Silly and warm. The gang gets back together.", { set: "The Muppets" }],
    ["movie", 5, "The Muppet Christmas Carol", "Being kind, and changing.", { note: "The last ghost is creepy.", set: "The Muppets" }],
    ["movie", 5, "Paddington", "Kindness and manners.", { until: 7, note: "A scary villain wants to stuff him." }],
    ["movie", 5, "My Neighbor Totoro", "A quiet, lovely story about two sisters.", { note: "Mum is in hospital, and dying comes up.", set: "Studio Ghibli" }],
    ["movie", 5, "Ponyo", "A little fish wants to be a girl.", { until: 7, note: "There's a big storm.", set: "Studio Ghibli" }],
    ["movie", 6, "Kiki's Delivery Service", "A young witch leaves home, loses her confidence and finds it again.", { set: "Studio Ghibli" }],
    ["movie", 6, "Encanto", "Family pressure, and not needing to be perfect.", { set: "Disney and Pixar" }],
    ["movie", 6, "The Muppet Movie", "Kermit's road trip to Hollywood.", { note: "A chase with guns.", set: "The Muppets" }],
    // 7 to 9
    ["show", 7, "Little Lunch", "Funny stories about friends, set at school break time.", { about: 1, set: "Australian" }],
    ["show", 7, "The InBESTigators", "Kids solving school mysteries.", { about: 1, set: "Australian" }],
    ["show", 7, "Hardball", "Friends, school and handball.", { about: 1, set: "Australian" }],
    ["show", 7, "Space Nova", "A family's adventures in space.", { about: 1, set: "Australian" }],
    ["show", 7, "The Deep", "A family of undersea explorers.", { about: 1, set: "Australian" }],
    ["show", 7, "Hilda", "A fearless girl and strange creatures.", { note: "Later seasons get darker." }],
    ["show", 7, "Hey Arnold!", "City kids being decent to each other when it's hard.", { set: "Nickelodeon" }],
    ["show", 7, "The Wild Thornberrys", "A girl who talks to animals around the world.", { note: "Remind them real wild animals aren't pets.", set: "Nickelodeon" }],
    ["show", 7, "SpongeBob SquarePants", "Very silly and very fast.", { note: "In one episode a character says he wants to end his life.", set: "Nickelodeon" }],
    ["show", 7, "Recess", "Playground rules, fairness and sticking up for friends.", { set: "Disney and Pixar" }],
    ["show", 7, "The Muppet Show (1976)", "Songs and chaos.", { note: "Some episodes carry a warning for old stereotypes. The 2026 version is for 8 and up.", set: "The Muppets" }],
    ["show", 8, "Avatar: The Last Airbender (cartoon)", "Courage, friendship and forgiving, in the middle of a war.", { note: "The live-action one is for 11 and up.", set: "Nickelodeon" }],
    ["show", 9, "Gargoyles", "Dark and gothic, for kids who like spooky.", { note: "A lot of fighting.", set: "Disney and Pixar" }],
    ["learn", 7, "Bushwhacked!", "Two mates go looking for wild animals.", { about: 1, teaches: "Australian animals and places.", set: "Australian" }],
    ["learn", 7, "My Place", "Children living in one spot, back through the years.", { about: 1, teaches: "Australian history.", set: "Australian" }],
    ["movie", 7, "Finding Nemo", "A dad crosses the ocean to find his son.", { until: 8, note: "Nemo's mum dies at the start.", set: "Disney and Pixar" }],
    ["movie", 7, "Frozen", "Two sisters, and a song you'll hear forever.", { until: 8, note: "A scary snow monster.", set: "Disney and Pixar" }],
    ["movie", 7, "Moana", "Brave and funny, out on the ocean.", { note: "A frightening lava monster.", set: "Disney and Pixar" }],
    ["movie", 7, "Aladdin (1992)", "A genie, a carpet and learning to be yourself.", { set: "Disney and Pixar" }],
    ["movie", 7, "Mulan (1998)", "A girl goes to war in her dad's place.", { note: "Has battles. The live-action one is for 10 and up.", set: "Disney and Pixar" }],
    ["movie", 7, "The Lion King", "Growing up, and facing what happened.", { note: "Simba's dad is killed, so watch it together.", set: "Disney and Pixar" }],
    ["movie", 7, "Dumbo (1941)", "A little elephant with big ears.", { about: 1, note: "He's taken from his mum. It also has racist stereotypes, so say out loud that it was unfair then too.", set: "Disney and Pixar" }],
    ["movie", 7, "Peter Pan (1953)", "Flying, pirates and never growing up.", { about: 1, note: "It has racist stereotypes. Say out loud that people aren't really like that.", set: "Disney and Pixar" }],
    ["movie", 7, "The Aristocats", "Fancy cats and great jazz.", { about: 1, note: "One cat is a racist stereotype. Say out loud that people aren't really like that.", set: "Disney and Pixar" }],
    ["movie", 7, "How to Train Your Dragon", "Being different, and making peace.", { until: 9, note: "Big dragon fights.", set: "DreamWorks" }],
    ["movie", 7, "Kung Fu Panda", "Believing in yourself.", { until: 10, note: "Lots of fighting, and a scary snow leopard.", set: "DreamWorks" }],
    ["movie", 7, "Babe", "A kind little pig on an Australian-made farm.", { note: "Some sad and frightening farm moments.", set: "Australian" }],
    ["movie", 7, "The Iron Giant", "Choosing who you want to be.", { note: "The ending is sad." }],
    ["movie", 7, "Peter Rabbit (2018)", "Rabbits at war with a gardener. Much rougher than the cartoons.", { until: 11, note: "The rabbits set off a man's food allergy on purpose. Tell children that's never a joke, because it can kill.", set: "Peter Rabbit" }],
    ["movie", 8, "Bambi", "A young deer grows up in the forest.", { note: "His mum is shot by hunters. Sensitive children may need longer.", set: "Disney and Pixar" }],
    ["movie", 8, "Shrek", "Very funny, about not judging by looks.", { note: "Rude jokes and some swearing, so watch it with them.", set: "DreamWorks" }],
    ["movie", 8, "Muppet Treasure Island", "Pirate fun.", { note: "Cartoon swords and guns.", set: "The Muppets" }],
    ["movie", 8, "Wallace & Gromit: The Curse of the Were-Rabbit", "Clever and very silly."],
    ["movie", 8, "Harry Potter, films 1 and 2", "A boy finds out he's a wizard.", { until: 12, note: "Giant spiders, a huge snake and other scares.", set: "Harry Potter" }],
    ["movie", 9, "Inside Out", "Brilliant for naming feelings.", { set: "Disney and Pixar" }],
    ["movie", 9, "Matilda (1996)", "A clever girl stands up to cruel adults.", { note: "Her parents and Miss Trunchbull are really nasty.", set: "Roald Dahl" }],
    ["movie", 9, "Arrietty", "Tiny people living under a house. Slow and pretty.", { set: "Studio Ghibli" }],
    // 10 to 12
    ["show", 10, "Round the Twist", "A family in a haunted lighthouse. Weird, rude and very Australian.", { about: 1, set: "Australian" }],
    ["show", 10, "Mustangs FC", "Girls start a soccer team.", { about: 1, set: "Australian" }],
    ["show", 10, "First Day", "A trans girl starts high school.", { about: 1, set: "Australian" }],
    ["show", 10, "Lockie Leonard", "New town, new school and surfing.", { note: "His mum goes to hospital with depression, which is handled gently.", set: "Australian" }],
    ["show", 11, "Dance Academy", "Hard work, friendship and pressure.", { about: 1, set: "Australian" }],
    ["show", 11, "Rocko's Modern Life", "A wallaby far from home.", { note: "Lots of jokes aimed over kids' heads. Watch a few first.", set: "Nickelodeon" }],
    ["learn", 10, "Behind the News", "The ABC's news show for kids.", { about: 1, teaches: "What's happening in the world. Made for Years 5 and 6.", set: "Australian" }],
    ["learn", 10, "Horrible Histories", "Real history with gross jokes.", { teaches: "Kings, wars and how people lived.", note: "Death and executions come up a lot." }],
    ["movie", 10, "Coco", "Family, memory and death, told beautifully.", { until: 11, set: "Disney and Pixar" }],
    ["movie", 10, "The Hunchback of Notre Dame", "Cruelty and kindness.", { note: "Dark, with a creepy villain.", set: "Disney and Pixar" }],
    ["movie", 10, "The Prince of Egypt", "Slavery and freedom.", { note: "Has whipping, and babies in danger.", set: "DreamWorks" }],
    ["movie", 10, "Labyrinth", "Puppets, mazes and David Bowie.", { note: "A grown man chases after a teenage girl, so talk about that." }],
    ["movie", 10, "The Dark Crystal", "A strange puppet world.", { note: "Its creatures are really creepy." }],
    ["movie", 10, "The Princess Bride", "A very funny adventure.", { note: "Sword fights and a torture scene, so watch it together." }],
    ["movie", 10, "Storm Boy (2019)", "A boy and his pelican.", { until: 12, note: "It's sad.", set: "Australian" }],
    ["movie", 10, "Spirited Away", "Beautiful and strange. A girl works in a bathhouse for spirits.", { until: 12, note: "Creepy spirits, and her parents turn into pigs.", set: "Studio Ghibli" }],
    ["movie", 10, "Howl's Moving Castle", "Magic, war and a tricky story.", { until: 12, set: "Studio Ghibli" }],
    ["movie", 10, "Castle in the Sky", "Sky pirates and a lost city.", { note: "Some guns and danger.", set: "Studio Ghibli" }],
    ["movie", 10, "Whisper of the Heart", "A girl who wants to write, and a first crush.", { set: "Studio Ghibli" }],
    ["movie", 10, "The Cat Returns", "A short, silly trip to a kingdom of cats.", { set: "Studio Ghibli" }],
    ["movie", 11, "Harry Potter, films 3 and 4", "The story turns darker.", { note: "The fourth is rated M, and so are the ones after it. Save those for about 13.", set: "Harry Potter" }],
    ["movie", 11, "The Boy and the Heron", "A grieving boy in a strange world.", { until: 13, note: "His mum dies in a fire, and he hurts himself on purpose, with a lot of blood. Look it up first.", set: "Studio Ghibli" }],
    ["movie", 12, "Princess Mononoke", "People at war with the forest.", { note: "It's bloody.", set: "Studio Ghibli" }]
  ];
  const READ = [
    // 0 to 4
    ["picture", 0, "Ten Little Fingers and Ten Little Toes", "Mem Fox. Lovely to say out loud.", { about: 1, set: "Australian" }],
    ["picture", 0, "Where Is the Green Sheep?", "Mem Fox. Rhymes, and a sheep to find.", { about: 1, set: "Australian" }],
    ["picture", 1, "The Very Hungry Caterpillar", "Eric Carle. Days, counting and holes to poke.", { about: 1 }],
    ["picture", 2, "Bear and Chook", "Two very different friends.", { about: 1, set: "Australian" }],
    ["picture", 3, "Possum Magic", "Mem Fox. Hush turns invisible and eats her way around Australia.", { about: 1, set: "Australian" }],
    ["picture", 4, "The Day the Crayons Quit", "The crayons write cross letters."],
    ["picture", 4, "My Two Blankets", "A girl arrives in Australia after a war and finds a friend.", { set: "Australian" }],
    ["series", 3, "Hairy Maclary", "A scruffy dog and his friends. Great rhymes.", { about: 1 }],
    ["series", 3, "The Bluey books", "Stories from the show. Short and funny.", { about: 1, set: "Australian" }],
    ["series", 4, "Elephant & Piggie", "Two worried, silly friends. Good for acting out the voices.", { about: 1 }],
    // 5 to 6
    ["story", 5, "The Enormous Crocodile", "A greedy crocodile and the animals who stop him. A good first Dahl to read aloud.", { about: 1, note: "He wants to eat children.", set: "Roald Dahl" }],
    ["story", 5, "The Giraffe and the Pelly and Me", "A giraffe, a pelican and a monkey clean windows. One of his gentlest.", { about: 1, set: "Roald Dahl" }],
    ["story", 6, "Winnie-the-Pooh", "The original stories. Read them aloud.", { about: 1, set: "Winnie the Pooh" }],
    ["series", 5, "Tashi", "Tall tales about a clever boy.", { about: 1, note: "Some have ghosts and giants.", set: "Australian" }],
    ["series", 6, "Billie B Brown", "First chapter books about everyday worries.", { about: 1, set: "Australian" }],
    ["series", 6, "Hey Jack!", "Billie's best friend. Short, with big print.", { about: 1, set: "Australian" }],
    // 7 to 9
    ["story", 7, "Fantastic Mr Fox", "A clever fox and three mean farmers.", { set: "Roald Dahl" }],
    ["story", 7, "Charlie and the Chocolate Factory", "A poor, kind boy wins a day in Willy Wonka's factory.", { note: "Greedy children come to strange ends.", set: "Roald Dahl" }],
    ["story", 7, "George's Marvellous Medicine", "George mixes a potion for his awful grandma.", { note: "Tell them never to mix or taste medicines or cleaners at home.", set: "Roald Dahl" }],
    ["story", 7, "The Magic Finger", "A cross girl zaps a family who hunt ducks.", { about: 1, set: "Roald Dahl" }],
    ["story", 7, "Esio Trot", "A shy man, a lady and a lot of tortoises.", { about: 1, note: "He wins her with a trick. Was that fair?", set: "Roald Dahl" }],
    ["story", 7, "Billy and the Minpins", "A boy sneaks into the forest and meets tiny people.", { about: 1, note: "There's a monster.", set: "Roald Dahl" }],
    ["story", 7, "Charlotte's Web", "Friendship between a pig and a spider.", { note: "A sad death near the end." }],
    ["story", 8, "James and the Giant Peach", "James escapes his cruel aunts with some giant insects.", { note: "His parents die at the start, and his aunts beat him.", set: "Roald Dahl" }],
    ["story", 8, "Matilda", "A very clever girl, a kind teacher and a terrible headmistress.", { note: "Her parents are cruel to her.", set: "Roald Dahl" }],
    ["story", 9, "The Twits", "A horrible couple play tricks on each other, and the monkeys get even.", { note: "Mean to people and animals.", set: "Roald Dahl" }],
    ["story", 9, "The BFG", "A girl and a kind giant with funny words.", { note: "Other giants eat children, so it can scare.", set: "Roald Dahl" }],
    ["story", 9, "The Witches", "A boy and his grandmother take on real witches.", { note: "His scariest book. The witches want to get rid of all children.", set: "Roald Dahl" }],
    ["story", 9, "Number the Stars", "A girl helps her Jewish friend escape the Nazis."],
    ["story", 9, "The Amazing Maurice and His Educated Rodents", "A clever cat and his talking rats.", { about: 1, note: "Some of the rats are in real danger.", set: "Discworld" }],
    ["series", 8, "The Treehouse books", "Silly, with lots of pictures. Great for kids who say they don't like reading.", { about: 1, set: "Australian" }],
    ["series", 8, "WeirDo", "A boy with a very odd name and lots of jokes.", { about: 1, set: "Australian" }],
    ["series", 8, "The Bad Guys", "Scary animals try to be good. Part book, part comic.", { about: 1, set: "Australian" }],
    ["series", 8, "Zac Power", "A boy spy and his gadgets.", { about: 1, set: "Australian" }],
    ["series", 8, "The Secret Seven", "Children solving mysteries.", { about: 1 }],
    ["series", 8, "The Chronicles of Narnia", "Magic and battles. Good to read aloud first."],
    ["series", 8, "Harry Potter, books 1 to 3", "A boy finds out he's a wizard and goes to wizard school.", { about: 1, set: "Harry Potter" }],
    ["series", 9, "Deltora Quest", "Fantasy with puzzles to solve along the way. You can read it aloud from about 8.", { about: 1, note: "The monsters, and the pictures of them, can be creepy.", set: "Deltora Quest" }],
    ["series", 9, "Nevermoor", "A girl with a curse finds a magic city.", { set: "Australian" }],
    // 10 to 12
    ["story", 10, "Danny the Champion of the World", "A boy and the dad he adores. One of his warmest.", { note: "They steal pheasants from a rich man, and a teacher canes Danny.", set: "Roald Dahl" }],
    ["story", 10, "Charlie and the Great Glass Elevator", "What happened after the chocolate factory.", { about: 1, set: "Roald Dahl" }],
    ["story", 10, "Revolting Rhymes", "Fairy tales with a twist, in funny poems.", { about: 1, note: "Quite gory.", set: "Roald Dahl" }],
    ["story", 10, "Boy", "True stories from when Dahl was a child.", { about: 1, note: "Boys are caned at school.", set: "Roald Dahl" }],
    ["story", 10, "Wonder", "A boy who looks different starts school.", { note: "Strong bullying, so read it with them." }],
    ["story", 10, "Hitler's Daughter", "Jackie French. Are you to blame for what your parents do?", { set: "Australian" }],
    ["series", 10, "Percy Jackson", "A boy finds out his dad is a Greek god.", { about: 1 }],
    ["series", 10, "Wings of Fire", "Young dragons try to stop a war.", { about: 1 }],
    ["series", 10, "The Famous Five", "Four children and a dog solve mysteries.", { about: 1 }],
    ["series", 10, "Rowan of Rin", "A shy boy turns out to be brave. By the author of Deltora Quest.", { about: 1, set: "Australian" }],
    ["series", 10, "Harry Potter, books 4 to 6", "Longer and darker.", { about: 1, note: "People they love die.", set: "Harry Potter" }],
    ["series", 10, "Tiffany Aching", "A young witch and some very rude little blue men. Start with The Wee Free Men.", { note: "They get darker as she grows up, so keep I Shall Wear Midnight for teens.", set: "Discworld" }],
    ["series", 11, "Ranger's Apprentice", "Adventure and archery.", { note: "Has battles.", set: "Australian" }],
    ["series", 12, "Harry Potter, book 7", "The end of the story.", { about: 1, note: "It's a war story, with many deaths.", set: "Harry Potter" }]
  ];
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const load = (list, kind) => list.map(([type, age, title, text, more]) => ({ kind, type, age, title, text, ...more }));
  const picks = [...load(WATCH, "watch"), ...load(READ, "read")];
  C.library = { types: TYPES, picks, sets: Object.entries(SETS).map(([title, [emoji, intro]]) => ({ id: slug(title), title, emoji, intro, picks: picks.filter(p => p.set === title) })) };
  C.pickAge = p => p.age ? `${p.about ? "about " : ""}${p.age}+` : "from birth";

  const link = {
    accm: { t: "Children and Media Australia: movie reviews by age", url: "https://childrenandmedia.org.au/movie-reviews" },
    csm: { t: "Common Sense Media: reviews by age", url: "https://www.commonsensemedia.org/" },
    classify: { t: "Australian Classification: look up a rating", url: "https://www.classification.gov.au/" },
    move: { t: "24-hour movement guidelines (screens)", url: "https://www.health.gov.au/topics/physical-activity/24-hour-movement-guidelines-for-all-australians" },
    esafety: { t: "eSafety: choosing good content for under-5s", url: "https://www.esafety.gov.au/parents/children-under-5/how-choose-good-online-content" },
    iview: { t: "ABC iview: ABC Kids (free)", url: "https://iview.abc.net.au/channel/abc4kids" },
    actf: y => ({ t: "ACTF: Australian kids' shows by school year", url: "https://education.actf.com.au/resources/year_level/" + y }),
    prc: { t: "NSW Premier's Reading Challenge book lists", url: "https://online.education.nsw.gov.au/prc/booklist/home.html" },
    ra: { t: "Reading Australia (books by year level)", url: "https://readingaustralia.com.au/resources" }
  };
  const ACCM = "Children and Media Australia", CSM = "Common Sense Media", PRC = "NSW Premier's Reading Challenge booklists 2026";
  const say = p => `${p.title} (${C.pickAge(p)}). ${p.text}${p.teaches ? " Teaches: " + p.teaches : ""}${p.until ? ` Watch together until ${p.until}.` : ""}${p.note ? " " + p.note : ""}${p.set ? ` (${p.set})` : ""}`;
  const card = (id, age, emoji, title, blurb, sections, tip, links, sources, more) => ({ id, stage: "kids", kind: "learn", age, emoji, title, blurb, sections, tip, links, sources, checked: "Dec 2026", ...more });

  // An age page: the titles whose age is inside its band, in the same three sections every time. `sections` is the plain-text copy search and the paths use.
  const page = (kind, id, from, to, emoji, blurb, talk, tip, links, sources) => {
    const mine = picks.filter(p => p.kind === kind && p.age >= from && p.age <= to);
    const groups = Object.entries(TYPES[kind]).map(([type, name]) => [name, mine.filter(p => p.type === type)]).filter(g => g[1].length);
    return card(id, `${from}–${to} years`, emoji, `What to ${kind}: ages ${from} to ${to}`, blurb, [...groups.map(([name, l]) => [name, l.map(say)]), ["Talk about it", talk]], tip, links, sources,
      { shelf: { kind, from, to, groups }, related: [kind === "watch" ? "learn-shows-by-age" : "learn-books-by-age"] });
  };

  C.situations.push(
    card("learn-shows-by-age", "0–12 years", "📺", "Shows and movies: how to choose", "How much screen time, and how to tell if something suits your child.", [
      ["How to use the lists", [
        "Pick your child's age. Every page has shows for fun, shows that teach, and movies.",
        "A number like 5+ is where we'd start. It's never younger than the reviewers we found, and where they disagree we went with the older age.",
        "\"About 5+\" means we didn't find a reviewer's age, so it's our own judgement.",
        "You know your child. If they're scared, turn it off. You can try again next year."
      ]],
      ["How much (Australian guidelines)", [
        "Under 2: no sedentary screen time recommended.",
        "2–5: no more than 1 hour a day; less is better.",
        "5–12: no more than 2 hours a day of recreational screens (school work is separate).",
        "All ages: no screens in the hour before sleep, and keep screens out of the bedroom."
      ]],
      ["Checking a title yourself", [
        "G doesn't mean \"fine for a toddler\". The Lion King and Bambi are both G, and both can really upset young children.",
        "PG means a parent should help decide. Shrek, Frozen and Kung Fu Panda are all PG.",
        "Look it up on Children and Media Australia. It's free, and it tells you what's scary and at what age.",
        "Remakes are often scarier than the cartoon, so check which version you're putting on."
      ]],
      ["Making screens count", [
        "Watch together when you can, and talk about it: what happened, what would you do?",
        "Link it to their life: \"That's like you and your friend at the park.\" Young children often don't make that link on their own.",
        "If a film scares them, stay calm, sit close and check the facts together, like how rare shark attacks are.",
        "A show covering something isn't the same as a child learning it. Talk about it, then try it for real.",
        "Slower shows suit under-5s best. In one small study, 4-year-olds did worse on thinking tasks straight after nine minutes of SpongeBob than after a slower show or drawing. It didn't test whether that lasts."
      ]],
      ["Where to find them", [
        "ABC iview is free and has no ads. Disney and Muppets titles are usually on Disney+, and Nickelodeon on Paramount+.",
        "Shows move around, so check JustWatch, and try your library for DVDs.",
        "Apps: GCompris (free, 2–10), ScratchJr (5–7) and Scratch (8+) are open source with no ads."
      ]]
    ], "Watch one episode together this week and ask one question about it afterwards.",
      [link.move, link.esafety, link.accm, link.csm, link.classify, { t: "The Conversation: watching a scary movie with your child", url: "https://theconversation.com/how-to-watch-a-scary-movie-with-your-child-105973" }, { t: "University of Virginia: the SpongeBob study", url: "https://news.virginia.edu/node/128526" }, link.iview, { t: "GCompris (free learning games, 2–10)", url: "https://apps.kde.org/gcompris/" }, { t: "ScratchJr (coding, 5–7)", url: "https://www.media.mit.edu/projects/scratchjr/overview/" }],
      ["Australian 24-Hour Movement Guidelines", "eSafety Commissioner", ACCM, CSM, "Lillard & Peterson 2011, Pediatrics"],
      { related: ["shows-2-4", "shows-5-6", "shows-7-9", "shows-10-12"], sets: "watch" }),

    page("watch", "shows-2-4", 2, 4, "🧸", "Short, gentle shows. Up to an hour a day, and less is fine.",
      ["\"How did Bluey feel? How could you tell?\"", "\"Shall we play that game?\" Acting it out is the best bit."],
      "Pick one Bluey episode and play the game from it straight after.",
      [link.iview, link.csm, link.esafety, link.move, { t: "Development Matters (ages 0–5)", url: "https://www.gov.uk/government/publications/development-matters--2" }],
      [CSM, "ABC iview", "Rasmussen et al. 2016 (Daniel Tiger study)", "Development Matters (DfE England, 2023)", "Australian Curriculum v9"]),
    page("watch", "shows-5-6", 5, 6, "🎈", "Adventures, first big movies, and plenty you may remember.",
      ["\"Which part was the scariest? What helped?\"", "\"Was Angelica being fair? What could she have said?\""],
      "Show them one episode of something you loved at their age, and tell them why.",
      [link.accm, link.csm, link.classify, link.actf("f-2")], [CSM, ACCM, "Australian Curriculum v9", "PBS KIDS (Elinor Wonders Why)"]),
    page("watch", "shows-7-9", 7, 9, "🍿", "Bigger stories, funnier jokes, and the classics with sad or scary parts.",
      ["\"Why did they do that? What would you have done?\"", "After a sad one: \"What do you think helped him feel better?\"", "If something old is unfair to people, say so out loud: \"That was wrong then, too.\""],
      "Let them choose from two films tonight. Look them both up first.",
      [link.accm, link.csm, link.classify, { t: "Common Sense Media: classic films with racial stereotypes", url: "https://www.commonsensemedia.org/blog/watch-out-classic-movies-with-racial-stereotypes" }, link.actf("3-4")], [ACCM, CSM, "Australian Children's Television Foundation"]),
    page("watch", "shows-10-12", 10, 12, "🎬", "Darker stories, trickier questions, and good Australian drama.",
      ["\"Who had the power in that story? Did they use it well?\"", "\"Would that joke be OK now? Why?\"", "Watching beside them still matters at this age. It's an easy way to talk about hard things."],
      "Take turns choosing. They pick one week, you pick the next, and nobody groans.",
      [link.accm, link.csm, link.classify, link.actf("5-6")], [ACCM, CSM, "Australian Children's Television Foundation"]),

    card("learn-books-by-age", "0–12 years", "📚", "Books: how to choose", "What kind of book suits each age, and where to find more.", [
      ["What suits each age", [
        "0–2: board books, faces, animals, rhymes. Same book over and over is good.",
        "2–4: picture books with repetition and rhyme; simple non-fiction about their interests.",
        "4–6: picture books read aloud, plus decodable books for practice once school starts.",
        "6–8: first chapter books (short chapters, big print, pictures), early non-fiction series.",
        "8–10: series fiction, joke and fact books, longer chapter books. Series build reading volume and stamina.",
        "10–12: longer novels and series, graphic novels, non-fiction, Australian classics."
      ]],
      ["How to use the lists", [
        "Pick your child's age. Every page has picture books, stories or series, whichever suit that age.",
        "The age is about the story, not how hard the words are. Read it aloud if they can't manage it alone yet.",
        "A number like 8+ is where we'd start. \"About 8+\" means we didn't find a reviewer's age, so it's our own judgement."
      ]],
      ["Tips", [
        "Interest matters more than level. Books slightly below their level are fine for reading on their own.",
        "Keep reading aloud books above their level: this is how vocabulary grows.",
        "Your local library can order in a whole series."
      ]],
      ["Where to find more", [
        "NSW Premier's Reading Challenge lists: over 8,000 books and hundreds of series, each tagged K–2, 3–4 or 5–6, with a short blurb. Any family can download them.",
        "Reading Australia: Australian books chosen for each year from Foundation to Year 6.",
        "Speech Pathology Australia Book of the Year: shortlists by age (Birth–3, 3–5, 5–8, 8–10).",
        "Free open-licensed picture books online: Book Dash, StoryWeaver and African Storybook."
      ]]
    ], "Download your child's Premier's Reading Challenge list and let them pick three series to try from the library.",
      [link.prc, link.ra, { t: "Speech Pathology Australia Book of the Year", url: "https://www.speechpathologyaustralia.org.au/Public/Public/About-Us/News-media-campaigns/Campaigns/BOTY.aspx" }, { t: "Book Dash (free picture books)", url: "https://bookdash.org/books/" }, link.csm],
      [PRC, "Reading Australia", CSM, "Speech Pathology Australia Book of the Year", "Book Dash (CC BY 4.0)"],
      { related: ["books-0-4", "books-5-6", "books-7-9", "books-10-12"], sets: "read" }),

    page("read", "books-0-4", 0, 4, "🐛", "Rhymes, repetition and pictures to talk about. The same one again is fine.",
      ["\"Where's the sheep? What do you think happens next?\"", "Leave off the last word of a rhyme and let them fill it in."],
      "Read the same book three nights in a row, and let them turn the pages.", [link.prc, { t: "Raising Children: reading with babies", url: "https://raisingchildren.net.au/babies/play-learning/literacy-reading-stories/reading-storytelling" }, link.csm], [CSM, PRC]),
    page("read", "books-5-6", 5, 6, "🐊", "Stories to read aloud, and first chapter books to try alone.",
      ["\"Who was the kindest? Who was the sneakiest?\"", "\"Has that ever happened to you?\""],
      "Read one chapter a night and stop at an exciting bit.", [link.prc, link.ra, link.csm], [CSM, PRC, "Reading Australia"]),
    page("read", "books-7-9", 7, 9, "🍫", "Roald Dahl, first long series, and stories with sad or scary parts.",
      ["\"Did they deserve what they got?\" It's a good question for any Roald Dahl.", "\"What would you have done?\""],
      "Read the first chapter aloud together, then leave the book on their bed.", [link.prc, link.ra, link.csm], [CSM, PRC, "Reading Australia"]),
    page("read", "books-10-12", 10, 12, "🗺️", "Longer adventures, and books about hard things.",
      ["\"Was there a character you didn't trust? Why?\"", "Read the same book as them, and swap thoughts at dinner."],
      "Let them pick the next series, even if you'd have picked another.", [link.prc, link.ra, link.csm], [CSM, PRC, "Reading Australia"])
  );
})();
