// Child health guides, ages 1-12 (kind "guide", same shape as early-years.js). Loaded after early-years.js.
// Emergency cards put the first-aid steps first. Where official sources differ, the card takes the more cautious one.
// Sources, cross-checks and disagreements: sources/Child Health 1-12 - Research Findings (Dec 2026).md
(function () {
  const RCH = "https://www.rch.org.au/kidsinfo/fact_sheets/";
  const ANZ = "https://www.anzcor.org/home/first-aid/";
  const cards = [
    {
      id: "kids-sick-signs", title: "Is this serious? Warning signs in a sick child", emoji: "🚨",
      blurb: "Ages 1–12: when to call 000, when to go to hospital, and when it can wait.",
      guidance: [
        "Look at the child, not only the thermometer. A child with a fever who drinks, breathes easily and has bursts of energy is usually coping. A child who is getting sicker, floppy or very drowsy needs help, whatever the number says.",
        "Sepsis is the body's extreme reaction to an infection. It's rare but can get worse within hours. Warning signs with an infection: fast or hard breathing, cold or clammy skin, pale, blue or grey lips or fingers, extreme pain, confusion, being very hard to wake, or drowsiness that keeps getting worse.",
        "Meningitis signs: fever with a bad headache, stiff neck, dislike of bright light, vomiting, drowsiness or confusion. A child may not have all of them.",
        "The rash check: press the side of a clear glass on the rash. If the spots don't fade, treat it as urgent. On brown or black skin, check paler areas such as the palms, soles and inside the eyelids.",
        "Don't wait for a rash. With meningococcal disease it can come late or never. If your child looks very unwell, go, even if the glass test seems fine.",
        "It's OK to ask staff directly: \"Could this be sepsis?\" If you've been sent home and your child gets worse, go straight back.",
        "Being vaccinated lowers the risk, but doesn't cover every germ, so still act on these signs.",
        "Very thirsty, weeing a lot, tired and losing weight? That can be type 1 diabetes, which needs a doctor the same day. See Signs that build slowly.",
        "A high fever past 2 days, with red eyes, red cracked lips, a rash or swollen hands and feet, needs a doctor: it could be Kawasaki disease."
      ],
      partner: ["Agree now which hospital you'd go to and who stays with the other kids.", "If one of you feels something is really wrong, go. You don't need to agree on it first."],
      help_when: [
        "Call 000: struggling to breathe; blue, grey or very pale skin or lips; can't be woken; a first seizure, one lasting 5 minutes or more, or not waking up afterwards; a fever with a rash that doesn't fade when pressed; or your child looks critically unwell.",
        "Go to the emergency department now: you think it could be sepsis or meningitis, a stiff neck, light hurting their eyes, a constant headache with fever, a rash that doesn't fade, very drowsy with no bursts of energy, getting worse quickly, a limp or sore joint with a fever, or a child who suddenly can't walk.",
        "Go to hospital with any fever of 38°C or more if your child's immune system is weak (for example, from cancer treatment).",
        "See a doctor: fever for more than 2 days, drinking or weeing much less than usual, not walking as they normally do, or you're worried.",
        "Not sure? healthdirect has nurses on the phone 24/7: 1800 022 222."
      ],
      links: [
        { t: "RCH: sepsis", url: RCH + "Sepsis/" },
        { t: "RCH: fever in children", url: RCH + "Fever_in_children/" },
        { t: "RCH: meningococcal infection", url: RCH + "Meningococcal_infection/" },
        { t: "healthdirect: meningitis", url: "https://www.healthdirect.gov.au/conditions/brain-diseases/meningitis" },
        { t: "NSW Health: meningococcal disease", url: "https://www.health.nsw.gov.au/Infectious/factsheets/Pages/meningococcal_disease.aspx" }
      ],
      tip: "Save healthdirect (1800 022 222) and Poisons Information (13 11 26) in both parents' phones today.",
      sources: ["Royal Children's Hospital Melbourne", "healthdirect", "NSW Health", "NHS (UK)"]
    },
    {
      id: "kids-anaphylaxis", title: "Allergic reactions and anaphylaxis", emoji: "🐝",
      blurb: "What to do in a severe allergic reaction, and living with a known allergy.",
      guidance: [
        "ANAPHYLAXIS is any ONE of these: difficult or noisy breathing; swelling of the tongue; swelling or tightness in the throat; wheeze or a cough that won't stop; trouble talking or a hoarse voice; dizziness that won't pass, or collapse; a young child who is pale and floppy. After an insect sting or tick bite, tummy pain or vomiting counts too.",
        "STEP 1: Lay your child flat. Don't let them stand or walk, even if they seem better. If breathing is hard, let them sit with legs out in front. Hold a young child flat, not upright. If unconscious, put them in the recovery position.",
        "STEP 2: Give the adrenaline device straight away if there is one (EpiPen, Anapen, Jext or the neffy nasal spray). If in doubt, give it. Giving it when it wasn't needed is much safer than waiting.",
        "STEP 3: Call 000. No device? Call 000 immediately.",
        "STEP 4: No better after 5 minutes? Give another adrenaline device if you have one. If they become unresponsive and aren't breathing normally, start CPR. They need at least 4 hours of watching in hospital afterwards.",
        "Allergy plus sudden trouble breathing? Give adrenaline FIRST, then the asthma puffer, even with no rash. Antihistamines don't treat anaphylaxis.",
        "Mild to moderate reaction (hives, swollen lips, face or eyes, tingling mouth, or tummy pain or vomiting after a food): stay with them, have the adrenaline device ready if they have one, and watch closely, because it can turn into anaphylaxis. Flick out a bee sting if you can see it. Leave a tick in place: get medical help, or have it frozen and let it drop off.",
        "After a first reaction: avoid the likely trigger, take photos, and see your GP soon. They can refer you to an allergy specialist. Don't test the food again at home.",
        "Known allergy: keep the device and the ASCIA Action Plan with your child everywhere. Store it at room temperature, not in the fridge or a hot car. Replace it before it expires. School, grandparents and babysitters all need a copy of the plan and to know how to use the device."
      ],
      partner: ["Both of you, and any regular carers, should practise with a trainer device.", "Decide who checks the expiry date, and put it in a shared calendar."],
      help_when: [
        "Call 000 for any sign of anaphylaxis, after giving adrenaline if you have it.",
        "Your child used an adrenaline device, even if they now look fine: they still need an ambulance and hospital.",
        "Any first allergic reaction, or a mild one that keeps happening: see your GP.",
        "An adrenaline device went off by accident into someone: call Poisons Information on 13 11 26."
      ],
      links: [
        { t: "ASCIA: first aid for anaphylaxis (Dec 2026)", url: "https://allergy.org.au/hp/anaphylaxis/first-aid-for-anaphylaxis/" },
        { t: "ASCIA: anaphylaxis fast facts", url: "https://allergy.org.au/patients/fast-facts/anaphylaxis-2/" },
        { t: "RCH: allergic and anaphylactic reactions", url: RCH + "Allergic_and_anaphylactic_reactions/" },
        { t: "Allergy & Anaphylaxis Australia", url: "https://allergyfacts.org.au/" }
      ],
      tip: "If your child has an adrenaline device, check its expiry date and take a photo of the action plan on both phones.",
      sources: ["ASCIA (Dec 2026)", "Royal Children's Hospital Melbourne", "healthdirect", "Raising Children Network"]
    },
    {
      id: "kids-asthma", title: "Asthma: attacks and everyday control", emoji: "🫁",
      blurb: "The 4 x 4 x 4 first aid steps, and how to tell if asthma is under control.",
      guidance: [
        "Is it severe, getting worse fast, their first ever attack, or are you unsure? Call 000 NOW, say \"a child is having an asthma attack\", and start these steps while you wait. If your child has their own Asthma Action Plan, follow it.",
        "STEP 1: Sit your child upright. Stay calm. Don't leave them alone.",
        "STEP 2: Give 4 separate puffs of a blue/grey reliever puffer (such as Ventolin, Asmol or Zempreon). Shake it, put 1 puff into a spacer, and have them take 4 breaths in and out. Repeat until they've had 4 puffs. Use a mask on the spacer for little ones.",
        "STEP 3: Wait 4 minutes and watch them.",
        "STEP 4: Still can't breathe normally? Give 4 more puffs the same way. If they still can't breathe normally within a few minutes, call 000 and keep giving 4 puffs every 4 minutes until the ambulance arrives.",
        "Known allergy to a food, insect or medicine, and sudden trouble breathing? Give their adrenaline device first, then the puffer.",
        "Borrowing someone's blue/grey puffer, or using one from a first aid kit, is fine in an emergency. It's unlikely to do harm even if it turns out not to be asthma. No spacer? See the National Asthma Council page below for how to make one from a plastic drink bottle.",
        "These puff numbers are for a blue/grey puffer only. Other inhalers have different steps, and from age 12 many children use a combined inhaler, so check their plan.",
        "Asthma signs: wheezing, breathlessness, a tight chest, and coughing at night, in the early morning or with exercise. Colds are the most common trigger. A cough on its own is often not asthma.",
        "Good control means symptoms less than twice a week and no limits on play or sport. Needing the reliever more often means it's time for a review. Preventers only work if taken every day, even when your child is well.",
        "Always use a spacer with a puffer, and keep your home and car free of smoke and vapes. Review the Asthma Action Plan with the doctor every 6 to 12 months, and give school a copy."
      ],
      partner: ["Both of you should be able to do the 4 x 4 x 4 steps without looking them up.", "Do a bag check together: reliever, spacer, action plan."],
      help_when: [
        "Call 000: struggling to breathe, can't speak in full sentences, blue lips, drowsy or limp, little or no relief from the puffer, or a first ever attack.",
        "Go to hospital: skin sucking in at the throat or ribs, fast or noisy breathing with distress or tiredness, or needing the reliever more than every 3 hours.",
        "See the doctor within a few days of any attack, even if they've recovered. Also see them if your child wheezes, coughs at night, or avoids running around."
      ],
      links: [
        { t: "National Asthma Council: first aid, children under 12", url: "https://www.nationalasthma.org.au/resources/first-aid-for-asthma-children-under-12" },
        { t: "National Asthma Council: first aid, other inhalers, no spacer", url: "https://www.nationalasthma.org.au/asthma-first-aid" },
        { t: "RCH: asthma", url: RCH + "Asthma/" },
        { t: "Asthma Australia (1800 278 462)", url: "https://asthma.org.au/medicines-treatment/asthma-first-aid/" }
      ],
      tip: "Print the under-12s first aid chart and put it on the fridge.",
      sources: ["National Asthma Council Australia", "Royal Children's Hospital Melbourne", "Asthma Australia"]
    },
    {
      id: "kids-head-injury", title: "Head knocks and concussion", emoji: "🤕",
      blurb: "What to do after a bump, what to watch for, and when it's safe to play sport again.",
      guidance: [
        "First: keep them still and calm. If they're unconscious, or might have hurt their neck, don't move them unless they're in danger. Call 000, and start CPR if they aren't breathing normally (see CPR and choking).",
        "Playing sport? Take them off straight away and don't let them back on that day, even if they say they're fine. If in doubt, sit them out.",
        "Concussion can happen without being knocked out. Signs: headache, feeling sick, dizziness, blurry vision, bothered by light or noise, confused or slow, irritable, teary, or just \"not right\". They can show up hours or even days later.",
        "Any sign of concussion means seeing a doctor. No signs and a small bump? Watch them closely for 24 to 48 hours.",
        "They can sleep. You don't need to wake them through the night unless a doctor told you to. But if they're hard to wake, call 000.",
        "For pain, paracetamol or ibuprofen are suitable. Never aspirin.",
        "First 24 to 48 hours: relative rest. Gentle walks, drawing and easy chores are fine. Limit screens, and no hard exercise.",
        "Then back to school bit by bit, even with mild symptoms. School comes before sport.",
        "Contact sport is last. Australian guidelines for under-19s: no contact training until they've had no symptoms at rest for 14 days in a row, no contact games until at least 21 days after the injury, and clearance from a health professional first. That 14 days starts when symptoms stop, not on the day of the knock.",
        "A helmet is essential for bikes, scooters and skating. It helps prevent serious head injuries, but no helmet fully prevents concussion."
      ],
      partner: ["Tell each other, and school, about any head knock, so whoever has them next knows to watch.", "Back each other up when they beg to play on the weekend."],
      help_when: [
        "Call 000: they fell from more than 1 metre or were hit at high speed (car, e-scooter), were knocked out, had a seizure, are very sleepy or hard to wake, keep vomiting, or have bad neck or back pain.",
        "Go to hospital: vomited more than once, a bad headache or one getting worse, getting more confused, drowsy or irritable, blurred or double vision, slurred speech, weakness or numbness, clear fluid or blood from the ears or nose, or bruising behind the ears.",
        "See a doctor: any sign of concussion, a cut that needs care, symptoms that aren't gone after 4 weeks, or you want them checked."
      ],
      links: [
        { t: "RCH: head injuries", url: RCH + "Head_injury/" },
        { t: "RCH: return to school and sport", url: "https://www.rch.org.au/kidsinfo/fact_sheets/Head_injuries_and_concussion_%E2%80%93_return_to_school_and_sport/" },
        { t: "Australian Institute of Sport: concussion", url: "https://www.ausport.gov.au/concussion" },
        { t: "Raising Children Network: concussion", url: "https://raisingchildren.net.au/guides/a-z-health-reference/concussion" }
      ],
      tip: "Ask your child's sports club what they do after a head knock, and who makes the call.",
      sources: ["Royal Children's Hospital Melbourne", "Australian Institute of Sport (2024, updated Nov 2026)", "Raising Children Network", "NHS (UK)"]
    },
    {
      id: "kids-medicines", title: "Fever, pain relief and medicines", emoji: "💊",
      blurb: "Paracetamol and ibuprofen done safely, and what not to give.",
      guidance: [
        "Fever is 38°C or more. It's a sign the body is fighting an infection. If your child is comfortable and drinking, you don't need to treat it. Bringing it down doesn't cure the infection or prevent febrile seizures.",
        "If they're miserable or sore, either paracetamol or ibuprofen works well. Start with one.",
        "Dose by WEIGHT, from the label of the exact product you're holding. Strengths differ between bottles. Use the syringe or cup made for medicine, never a kitchen spoon.",
        "Paracetamol: at least 4 to 6 hours between doses, and no more than 4 doses in 24 hours.",
        "Ibuprofen: at least 6 hours between doses, and no more than 3 doses in 24 hours. Avoid it if your child has chickenpox or is dehydrated. Ask a doctor or pharmacist first if they have asthma or a kidney problem.",
        "Check other medicines for hidden paracetamol or ibuprofen. Accidental double-dosing is a common way children get too much.",
        "It's safe to use both if one isn't enough, but write down every dose and time.",
        "Never give aspirin unless a doctor prescribes it: it's linked to a rare, dangerous illness called Reye syndrome.",
        "No cough, cold or flu medicines under 6. From 6 to 11, only on the advice of a doctor, pharmacist or nurse practitioner. Never give sedating antihistamines (such as promethazine) to a child under 2.",
        "Giving pain relief before you see a doctor is fine. It won't hide a serious illness.",
        "Febrile seizure (most common from 6 months to 6 years): lay them on their side somewhere safe, time it, put nothing in their mouth and don't hold them down. They're frightening but rarely cause lasting harm.",
        "Skip cold baths. Light clothes and drinks are enough."
      ],
      partner: ["Keep one shared note on the fridge or phone for doses. It stops you both giving the same dose.", "Lock medicines up high. A child-resistant cap only slows a child down."],
      help_when: [
        "Too much medicine, or the wrong one? Call Poisons Information on 13 11 26 (24/7) straight away, even if your child seems fine. Don't wait for symptoms.",
        "Call 000: collapse, trouble breathing, a first seizure, one lasting 5 minutes or more, or not waking up afterwards.",
        "See a doctor: you've needed pain or fever medicine for more than 48 hours, or your child is getting sicker."
      ],
      links: [
        { t: "RCH: pain relief for children", url: RCH + "Pain_relief_for_children/" },
        { t: "RCH: fever in children", url: RCH + "Fever_in_children/" },
        { t: "RCH: febrile seizures", url: RCH + "Febrile_convulsions/" },
        { t: "healthdirect: ibuprofen", url: "https://www.healthdirect.gov.au/medicines/ibuprofen" },
        { t: "TGA: antihistamines and cough medicines", url: "https://www.tga.gov.au/safety/safety-monitoring-and-information/safety-alerts/first-generation-antihistamines-winter-warning" }
      ],
      tip: "Weigh your child this week and write the weight and date inside the medicine cupboard.",
      sources: ["Royal Children's Hospital Melbourne", "healthdirect", "TGA", "NHS (UK)"]
    },
    {
      id: "kids-chest-ears", title: "Coughs, croup and ear infections", emoji: "😷",
      blurb: "What usually gets better by itself, and what doesn't.",
      guidance: [
        "Most coughs are from a virus. Antibiotics don't help a virus, and a dry cough can last for weeks after a cold.",
        "For a night cough in a child over 12 months, try 1 to 2 teaspoons of honey 30 minutes before bed. Never give honey to a baby under 12 months.",
        "Croup is a barking, seal-like cough, often starting at night, mostly from 6 months to 6 years. It's usually worst on the second or third night. Keep them calm, because crying makes breathing harder. Steam doesn't help.",
        "Stridor is a harsh, high-pitched noise when breathing IN. If you hear it when they're calm and resting, it's an emergency.",
        "Ear infections often follow a cold. Most get better in a few days without antibiotics. Give pain relief, rest and drinks.",
        "Yellow fluid leaking from the ear can mean a small hole in the eardrum. It often eases the pain and usually heals, but have it checked.",
        "Hearing can be muffled for a few weeks after an ear infection. If it goes on longer, fluid may be stuck behind the eardrum (glue ear).",
        "Whooping cough can cause long bouts of coughing, sometimes with a whoop or vomiting. It's very dangerous for young babies, so keep a coughing child away from newborns and see a doctor.",
        "Pneumonia often follows a cold: a high fever, fast or hard breathing, a cough, and chest or even tummy pain. See a doctor the same day. Struggling to breathe: call 000.",
        "Vaccines and a smoke-free home lower the risk of ear and chest infections."
      ],
      partner: ["Croup likes 2am. Agree who drives and who stays if you need to go in.", "Take a phone video of a strange cough or noisy breathing to show the doctor."],
      help_when: [
        "Call 000: struggling to breathe, noisy breathing even when calm, blue or very pale, drowsy, drooling or can't swallow, or choking.",
        "Go to hospital: skin sucking in between the ribs or under the neck, a cough that began after choking on food or an object, swelling, redness or tenderness behind the ear, or fever with drowsiness.",
        "See a doctor: noisy breathing when upset, ear pain or fever after 48 hours, a wet cough every day for 4 weeks, any cough past 4 weeks, or hearing not back to normal 2 weeks after an ear infection."
      ],
      links: [
        { t: "RCH: cough", url: RCH + "Cough/" },
        { t: "RCH: croup", url: RCH + "Croup/" },
        { t: "RCH: middle ear infection", url: RCH + "Ear_infections_and_Otitis_media/" },
        { t: "RCH: whooping cough", url: RCH + "Whooping_cough/" }
      ],
      tip: "Listen to your child's normal, healthy breathing while they sleep, so you'll notice when it changes.",
      sources: ["Royal Children's Hospital Melbourne", "Raising Children Network"]
    },
    {
      id: "kids-tummy", title: "Tummy bugs, tummy aches and constipation", emoji: "🤢",
      blurb: "Keeping fluids up, spotting appendicitis, and helping a child who can't poo.",
      guidance: [
        "Gastro: fluids matter most. Give small sips often, a few mouthfuls every 5 to 15 minutes, even if they're still vomiting. Oral rehydration solution, half-strength apple juice (mixed with water) or an icy pole all work.",
        "Avoid soft drinks, sports drinks and full-strength juice: the sugar can make dehydration worse. Food can wait, then let them eat what they feel like.",
        "Don't give medicine to stop vomiting or diarrhoea unless a doctor prescribes it. Vomiting often settles in a day or two. Diarrhoea can last up to 10 days.",
        "Signs of dehydration: weeing much less, dark wee, dry lips and mouth, dizziness. Severe: very sleepy, cold hands, sunken eyes, blotchy skin.",
        "Tummy aches are very common and most pass. Rest, drinks, a sit on the toilet and pain relief often help. Worry or stress can cause real pain too.",
        "Appendicitis in school-age kids often starts as cramps around the belly button. Over 6 to 24 hours it becomes sharp, constant pain low on the right side, and they don't want to move. Under 5s may just vomit, have a sore tummy and seem unwell, and can get sicker faster.",
        "Boys: sudden, bad pain in the testicles or scrotum is an emergency at any age, even if they only mention a sore tummy or feel sick. A twisted testicle needs surgery within about 6 hours. Ask, and tell them it's always OK to tell you.",
        "Constipation: have them sit on the toilet for 3 to 5 minutes after breakfast, lunch and dinner, feet on a stool, with praise for trying. Offer fruit, vegetables and wholegrains. From 18 months, keep cow's milk to 500 ml a day.",
        "Poo leaking into undies is often a sign of constipation, not laziness or naughtiness. The GP can suggest a laxative, and many children need one for months.",
        "Burning or frequent wee, or fever with tummy pain, could be a urine infection. It needs a test and usually antibiotics."
      ],
      partner: ["With gastro, one of you does the cleaning and one does the cuddles. Wash hands with soap every time.", "Never punish poo accidents. Agree on that together."],
      help_when: [
        "Call 000: very hard to wake, severe pain you can't control, fainting from pain, or vomiting blood.",
        "Go to hospital: green vomit, signs of appendicitis, sudden testicle pain, signs of severe dehydration, can't keep any fluids down, gastro with blood in the poo, or tummy pain after a hard knock (such as bike handlebars).",
        "See a doctor: streaks of blood on hard poo, tummy pain for more than 24 hours or that keeps coming back, a lump in the groin, diarrhoea 8 to 10 times a day or lasting more than 10 days, possible urine infection, or constipation that isn't getting better."
      ],
      links: [
        { t: "RCH: gastro", url: RCH + "Gastroenteritis_gastro/" },
        { t: "RCH: dehydration", url: RCH + "Dehydration_in_babies_and_children/" },
        { t: "RCH: appendicitis", url: RCH + "Appendicitis/" },
        { t: "RCH: constipation", url: RCH + "Constipation/" },
        { t: "RCH: urinary tract infection", url: RCH + "Urinary_tract_infection_UTI/" },
        { t: "healthdirect: testicular torsion", url: "https://www.healthdirect.gov.au/conditions/male-health/testicular-torsion" }
      ],
      tip: "Put oral rehydration sachets or icy poles in the house before you need them.",
      sources: ["Royal Children's Hospital Melbourne", "healthdirect"]
    },
    {
      id: "kids-vaccines", title: "Vaccines from 18 months to 12 years", emoji: "💉",
      blurb: "What's free at 18 months and 4 years, yearly flu, and how to catch up.",
      guidance: [
        "18 months, free for all: diphtheria, tetanus and whooping cough; Hib; and one vaccine for measles, mumps, rubella and chickenpox (MMRV).",
        "4 years, free for all: one booster for diphtheria, tetanus, whooping cough and polio. Protection from the baby doses fades, so this one matters.",
        "Flu vaccine every year. It's free from 6 months to under 5 years. The first time, children under 2 need 2 doses, 4 weeks apart. So do children under 9 with some medical conditions. From age 5 it's still recommended, and free for Aboriginal and Torres Strait Islander children and children with some medical conditions. Some states also fund a nasal spray flu vaccine from age 2.",
        "Aboriginal and Torres Strait Islander children in WA, NT, SA and Queensland also get free hepatitis A vaccines at 18 months and 4 years.",
        "Worth asking about: a second chickenpox dose is recommended for better protection, but isn't on the free national schedule. Meningococcal B is free for babies in some states only (see your state's schedule).",
        "Next: Year 7 (HPV, and a diphtheria, tetanus and whooping cough booster), usually at school.",
        "Missed some? It's not too late. Free catch-up doses are available, and your GP or council clinic can work out a plan.",
        "Afterwards, a sore arm or leg, mild fever and grumpiness are common for a day or two. Serious reactions are very rare. You'll be asked to wait 15 minutes to be safe.",
        "Large, high-quality studies have found no link between vaccines and autism.",
        "Going overseas? See a GP well before you leave, to check measles cover and travel vaccines.",
        "For needle nerves: be honest that it may sting, bring a distraction, hold them close, and praise them afterwards."
      ],
      partner: ["Check the immunisation history statement in myGov together. It shows what's done and what's due.", "Book the 4-year vaccines around their birthday, well before school enrolment."],
      help_when: [
        "Call 000: trouble breathing, swelling of the throat or tongue, collapse, or a pale, floppy child after a vaccine.",
        "See a doctor: high fever, a reaction that's getting worse or not going away, or you're worried.",
        "A serious reaction to a vaccine before? Talk to your GP before the next one."
      ],
      links: [
        { t: "National Immunisation Program schedule", url: "https://www.health.gov.au/topics/immunisation/national-immunisation-program/how-the-national-immunisation-program-works/about-the-national-immunisation-program-schedule" },
        { t: "Vaccination for babies and children", url: "https://www.health.gov.au/topics/immunisation/national-immunisation-program/vaccination-for-babies-and-children" },
        { t: "Flu vaccine", url: "https://www.health.gov.au/topics/immunisation/vaccines/flu-vaccine" },
        { t: "Australian Immunisation Handbook: chickenpox", url: "https://immunisationhandbook.health.gov.au/contents/vaccine-preventable-diseases/varicella-chickenpox" }
      ],
      tip: "Look up your child's immunisation history in myGov or the Medicare app and see if anything is due.",
      sources: ["National Immunisation Program schedule (9 Oct 2026)", "NCIRS (nasal flu funding, 2026)", "Australian Immunisation Handbook"]
    },
    {
      id: "kids-teeth", title: "Teeth: brushing, dentists and knocked-out teeth", emoji: "🪥",
      blurb: "Daily care from 1 to 12, free dental care, and saving an adult tooth.",
      guidance: [
        "KNOCKED-OUT ADULT TOOTH: every minute counts. Hold it by the white part, never the root. If it's dirty, rinse it for a few seconds in milk or saline. Use water only if you have nothing else, and very briefly.",
        "If your child is fully awake, push it gently back into the gap the right way round. Have them bite softly on a clean cloth to hold it. Can't get it in? Keep it in milk, or in their own saliva. Never let it dry out or store it in water. Get to a dentist or hospital straight away, ideally within 30 minutes.",
        "KNOCKED-OUT BABY TOOTH: don't put it back. It can damage the adult tooth underneath. Still see a dentist. Not sure which it is? Put it in milk and go.",
        "Brush twice a day. Under 18 months: water only, unless a dentist says otherwise. From 18 months to 5 years: a pea-sized amount of low-fluoride children's toothpaste. From 6: a pea-sized amount of standard fluoride toothpaste.",
        "Teach them to spit, not rinse. The little bit left behind keeps protecting their teeth.",
        "They need your help to brush until about 8. Start flossing once teeth touch.",
        "See a dentist by the first birthday, then every 6 to 12 months, even if nothing hurts. Early decay often has no symptoms.",
        "Water is the best drink. Keep juice, soft drink and lollies for now and then, and no bottles of milk or juice in bed.",
        "Baby teeth usually start to fall out around 6, and adult teeth come through until about 12. If an adult tooth appears behind a baby tooth that hasn't fallen out after 2 to 3 months, see the dentist.",
        "Mouthguard for contact sports and training, ideally one fitted by a dentist.",
        "Child Dental Benefits Schedule: help with the cost of basic dental care for ages 0 to 17 if your child has Medicare and your family gets an eligible payment. You don't need to apply. States also run public dental clinics for children."
      ],
      partner: ["One of you does mornings, one does nights. Do the back teeth yourself.", "Brush your own teeth beside them. Copying works."],
      help_when: [
        "Call 000: trouble breathing, a lot of blood going down the throat, a badly swollen tongue, or they blacked out.",
        "Dentist or hospital immediately: an adult tooth knocked out, or any tooth pushed out of place or broken.",
        "See a dentist soon: a small chip, a baby tooth knocked out, brown or white spots, holes, toothache, or a swollen gum."
      ],
      links: [
        { t: "RCH: mouth injuries and dislodged teeth", url: RCH + "Mouth_injuries_and_dislodged_teeth/" },
        { t: "Better Health: knocked-out teeth", url: "https://www.betterhealth.vic.gov.au/health/conditionsandtreatments/Dental-injuries" },
        { t: "RCH: dental care", url: RCH + "Dental_care/" },
        { t: "Better Health: tooth decay in young children", url: "https://www.betterhealth.vic.gov.au/health/conditionsandtreatments/tooth-decay-young-children" },
        { t: "Child Dental Benefits Schedule", url: "https://www.servicesaustralia.gov.au/child-dental-benefits-schedule" }
      ],
      tip: "Not been to a dentist in the last year? Book a check-up this week.",
      sources: ["Royal Children's Hospital Melbourne", "Better Health Channel (Victoria)", "healthdirect", "Services Australia"]
    },
    {
      id: "kids-eyes-ears", title: "Eyesight, hearing and snoring checks", emoji: "👓",
      blurb: "Problems kids rarely mention, and the checks to get before school.",
      guidance: [
        "Children think the way they see and hear is normal, so they often don't complain. That's why checks matter.",
        "Eyes: get a check before starting school, then every 2 to 3 years. You don't need a referral to see an optometrist, and Medicare usually covers the test (not the glasses).",
        "Some states check eyes for free. In NSW, StEPS visits preschools and long day care for 4-year-olds. Return the consent form, or ask your child health nurse what your state offers.",
        "A lazy eye can only be fixed well when it's found early, and one eye can be weak while the other covers for it. Each eye needs testing on its own.",
        "Signs of eye trouble: sitting very close to the TV, holding books close, squinting, rubbing eyes, headaches, tripping a lot, an eye that turns in or out, or trouble seeing the board.",
        "Hearing: passing the newborn test doesn't rule out trouble later. Glue ear after ear infections is common, and usually clears by itself.",
        "Signs of hearing trouble: often saying \"what?\", TV up loud, talking loudly, unclear speech, not answering when they can't see your face, or being called dreamy or disruptive at school.",
        "Any doubt about speech, learning or behaviour? Ask for a hearing test. It's simple and rules out a common cause.",
        "Aboriginal and Torres Strait Islander children who haven't started full-time school can get free hearing checks through Hearing Australia (134 432).",
        "Snoring: many children snore, but loud snoring with pauses, gasps or restless, sweaty sleep can be sleep apnoea. It can look like tiredness, poor attention or bad behaviour, and it's treatable."
      ],
      partner: ["Compare notes. One of you may see things the other misses, like the TV volume or tripping at the park.", "Film the snoring for the doctor."],
      help_when: [
        "Emergency department: a serious eye injury, a chemical in the eye (rinse gently with water straight away), something stuck in the eye (don't pull it out), or sudden loss of vision or hearing.",
        "See a doctor promptly: a pupil that looks white or cloudy, or an eye turn.",
        "See your GP: any of the signs above, hearing that's not back to normal 2 weeks after an ear infection, or snoring with pauses in breathing."
      ],
      links: [
        { t: "Pregnancy, Birth and Baby: eyesight in children", url: "https://www.pregnancybirthbaby.org.au/children/health-and-wellbeing/eyesight-in-children" },
        { t: "NSW Health: StEPS free eye checks", url: "https://www.health.nsw.gov.au/kidsfamilies/MCFhealth/Pages/about-steps.aspx" },
        { t: "Sydney Children's Hospitals: hearing loss", url: "https://www.schn.health.nsw.gov.au/factsheets/hearing-loss-children" },
        { t: "healthdirect: objects or chemicals in the eye", url: "https://www.healthdirect.gov.au/accidents-and-injuries/objects-or-chemicals-in-eye" },
        { t: "RCH: glue ear", url: RCH + "Glue_ear/" },
        { t: "RCH: sleep apnoea", url: RCH + "Obstructive_sleep_apnoea_OSA/" }
      ],
      tip: "Is your child 4 or older with no eye check yet? Book an optometrist.",
      sources: ["Pregnancy, Birth and Baby", "NSW Health", "Sydney Children's Hospitals Network", "Royal Children's Hospital Melbourne", "healthdirect"]
    },
    {
      id: "kids-lice-worms", title: "Head lice, worms and other itches", emoji: "🐛",
      blurb: "Common, annoying and nobody's fault. How to clear them properly.",
      guidance: [
        "Head lice have nothing to do with dirty hair. They crawl from head to head; they can't jump or fly. Many kids with lice don't itch, so check the hair.",
        "To check: comb plenty of conditioner through dry, brushed hair, then comb it out in sections with a fine lice comb, wiping onto a white tissue. Go over every part of the head 4 or 5 times.",
        "Treat by combing: repeat every second day until you've found no live lice for 10 days. This is the best choice for under-2s.",
        "Or treat with a pharmacy product: check for an AUST R or AUST L number, follow the pack, and treat again after 7 days, because the eggs survive. Live lice still moving after 20 minutes? The product hasn't worked, so try one with a different active ingredient. Ask a pharmacist first for under-2s, asthma, allergies or broken skin.",
        "Check the whole family and treat only those with lice. Hot wash (60°C) or hot tumble dry the pillowcases. You don't need to clean the whole house. Tell school.",
        "Threadworms: a very itchy bottom, worse at night. You may see tiny white threads. Treat everyone in the house on the same day with a pharmacy medicine, and repeat it 1 to 2 weeks later as the pack says. Ask a pharmacist or doctor first for under-2s, or if anyone is pregnant or breastfeeding.",
        "To stop worms coming back: short nails, hands washed before eating and after the toilet, underpants to bed, a morning shower, and hot-washed bedding for several days.",
        "Scabies: intense itch, worse at night, often between fingers, on wrists or in the groin. Everyone in the house needs treatment at the same time, repeated a week later. See a doctor or pharmacist to be sure what it is.",
        "Ringworm is a fungus, not a worm: a scaly, spreading ring. Antifungal cream usually works on skin. On the scalp, see a doctor, as cream may not be enough."
      ],
      partner: ["Make lice combing a movie night, and swap halfway.", "Watch your words. No \"dirty\" or \"gross\". It's a bug, not a character flaw."],
      help_when: [
        "See a pharmacist or GP: lice or worms still there after proper treatment, sores or crusts from scratching, or an itch in the whole family.",
        "See a doctor: a large worm in the poo, tummy pain, vomiting or tiredness with worms, a scaly or bald patch on the scalp, or scratched skin that's hot, swollen or weeping."
      ],
      links: [
        { t: "Better Health: head lice", url: "https://www.betterhealth.vic.gov.au/health/conditionsandtreatments/head-lice-nits" },
        { t: "RCH: head lice and nits", url: RCH + "Head_lice_and_nits/" },
        { t: "RCH: worms", url: RCH + "Worms/" },
        { t: "healthdirect: scabies", url: "https://www.healthdirect.gov.au/conditions/skin-conditions/scabies" },
        { t: "healthdirect: ringworm (tinea)", url: "https://www.healthdirect.gov.au/conditions/parasite-and-fungal-infections/tinea" }
      ],
      tip: "Buy a metal lice comb and a cheap bottle of white conditioner now, before the note comes home.",
      sources: ["Better Health Channel (Victoria)", "Royal Children's Hospital Melbourne", "healthdirect", "Raising Children Network"]
    },
    {
      id: "kids-rashes-home", title: "Spots, rashes and when to stay home", emoji: "🏠",
      blurb: "Common catching illnesses, and how long to keep them away from school or childcare.",
      guidance: [
        "First, the glass test. A rash with a fever that doesn't fade when pressed: call 000.",
        "Stay-home times vary a little by state, so check with your school or service. The times below are the minimum, and your child should also feel well enough to go.",
        "Gastro: home until 24 hours after the last vomit or runny poo, or 48 hours if there's an outbreak.",
        "Hand, foot and mouth: blisters on hands, feet and around the mouth. Home until all blisters are dry. Offer cold drinks and pain relief for the sore mouth.",
        "Chickenpox: itchy spots that turn into blisters. Home until every blister has dried, usually at least 5 days. Use paracetamol, NOT ibuprofen or aspirin.",
        "School sores (impetigo): weeping sores with a honey-coloured crust. See a doctor. Home until 24 hours after starting treatment, with sores covered.",
        "Sticky, infectious eye (conjunctivitis): home until the discharge stops.",
        "Scarlet fever: sore throat, fever and a rash like sandpaper. See a doctor. Home until 24 hours after starting antibiotics and feeling well.",
        "Slapped cheek: bright red cheeks, usually mild. Once the rash is out and any fever has been gone for 24 hours, it's no longer catching.",
        "Measles: fever, cough, sore red eyes, then a rash. It spreads very easily, so phone ahead before you go to a clinic. Home for at least 4 days after the rash starts.",
        "Whooping cough: home until 5 days of antibiotics, or 21 days from the start of the cough without them.",
        "Head lice, scabies and ringworm: back the day after treatment starts. Threadworms: many schools allow it, but the Royal Children's Hospital suggests treating first.",
        "Colds and flu: home until they're well. A leftover cough can last weeks and is fine.",
        "Tell the school, and tell anyone pregnant or with a weak immune system. Chickenpox, slapped cheek and measles can be risky for them, and they should call their doctor if they've been in contact."
      ],
      partner: ["Work out now who can take sick days, and who's the backup. It will happen.", "Don't send them in \"just in case it passes\". You'll get the call at 10am."],
      help_when: [
        "Call 000: a fever with a rash that doesn't fade when pressed, trouble breathing, or very hard to wake.",
        "Go to hospital: a child with a rash who looks very unwell, isn't drinking, or has school sores and a fever.",
        "See a doctor: you think it's measles, whooping cough, scarlet fever or school sores, spots that become large, sore or full of pus, or chickenpox in a child with a weak immune system."
      ],
      links: [
        { t: "Victoria: school exclusion table", url: "https://www.health.vic.gov.au/infectious-diseases/school-exclusion-table" },
        { t: "SA Health: exclusion periods", url: "https://www.sahealth.sa.gov.au/wps/wcm/connect/public+content/sa+health+internet/conditions/infectious+diseases/exclusion+from+childcare+preschool+school+and+work" },
        { t: "RCH: hand, foot and mouth disease", url: RCH + "Hand_foot_and_mouth_disease/" },
        { t: "RCH: chickenpox", url: RCH + "Chickenpox_varicella/" },
        { t: "RCH: impetigo (school sores)", url: RCH + "Impetigo_school_sores/" },
        { t: "healthdirect: scarlet fever", url: "https://www.healthdirect.gov.au/conditions/bacterial-infections/scarlet-fever" },
        { t: "RCH: measles", url: RCH + "Measles/" }
      ],
      tip: "Find your school or childcare's sick-day policy and save it on your phone.",
      sources: ["Victorian Department of Health (Oct 2026)", "SA Health", "Royal Children's Hospital Melbourne", "healthdirect"]
    },
    {
      id: "kids-cpr-choking", title: "CPR and choking: age 1 and over", emoji: "❤️",
      blurb: "What to do in the first minutes if your child isn't breathing or is choking.",
      guidance: [
        "NOT RESPONDING? Check it's safe to go near them. Talk loudly and squeeze their shoulders. No response: call 000 on speaker, or have someone else call. The operator will talk you through it.",
        "AIRWAY: open the mouth and look. If you can see something, roll them on their side and take it out. Don't sweep blindly with a finger. Then tilt the head back and lift the chin.",
        "BREATHING: look, listen and feel for up to 10 seconds. Occasional gasps are NOT normal breathing. Breathing normally? Roll them onto their side and keep watching. Not breathing normally? Start CPR.",
        "CPR, 30 PUSHES: lay them on their back on something firm. Put the heel of one or two hands on the lower half of the breastbone, in the centre of the chest. Push down about one third of the chest's depth (about 5 cm), at 100 to 120 pushes a minute (nearly 2 a second), letting the chest come right back up.",
        "Then 2 BREATHS: head tilted, chin lifted, nose pinched, your mouth sealed over theirs. Blow for about 1 second, just until the chest rises. Go back to 30 pushes and keep repeating.",
        "Can't or don't want to give breaths? Push without stopping. That can still save a life. Swap with someone every 2 minutes if you can.",
        "Send someone for a defibrillator (AED). Turn it on and do what it says. Don't stop CPR until your child responds or breathes normally, a professional takes over, or you can't go on. Doing something is far better than doing nothing.",
        "PULLED FROM WATER: get them out only if you can do it safely, or throw something that floats. Not breathing normally? CPR with breaths matters even more here. Everyone pulled from the water after a near-drowning needs a medical check, even if they seem fine.",
        "CHOKING BUT COUGHING HARD: let them cough. Stay with them and don't hit their back.",
        "CHOKING AND CAN'T COUGH, SPEAK OR BREATHE: call 000. Lean them well forward. Give up to 5 sharp blows between the shoulder blades with the heel of your hand, checking after each one.",
        "Still blocked? Give up to 5 chest thrusts: one hand behind their back, the heel of the other on the CPR spot, pushing in sharply. Check after each one. Keep swapping 5 blows and 5 thrusts. If they go limp, blue or stop responding, start CPR.",
        "Don't do the Heimlich (tummy thrusts) and don't hang a child upside down. Australian guidelines advise against them because they can injure. Overseas videos may show something different.",
        "Prevent choking: no whole nuts under 5. Cut grapes in quarters lengthways. Cook or grate hard fruit and vegetables. Avoid popcorn, corn chips and hard lollies for little ones. Sit down to eat.",
        "BREATH-HOLDING SPELLS look terrifying but aren't harmful. An upset child (6 months to 6 years) cries, turns blue or very pale and may go floppy for a few seconds. Lay them on their side; they start breathing again by themselves. See a GP after a first one. If they don't start breathing, call 000 and follow the steps above."
      ],
      partner: ["Do a first aid course that covers children, both of you. Refresh CPR every year and first aid every 3 years.", "Make sure grandparents and babysitters know these steps too."],
      help_when: [
        "Call 000: not responding, not breathing normally, or choking and can't clear it by coughing.",
        "After choking, see a doctor if there's a cough or wheeze that won't go away, a fever, or they cough up blood. Trouble breathing: call 000.",
        "Under 1? The steps are different. See Choking and first aid in the baby section."
      ],
      links: [
        { t: "healthdirect: how to perform CPR", url: "https://www.healthdirect.gov.au/treatments-and-self-care/first-aid/how-to-perform-cpr" },
        { t: "healthdirect: choking", url: "https://www.healthdirect.gov.au/symptoms/choking" },
        { t: "ANZCOR Guideline 8: CPR", url: "https://www.anzcor.org/home/basic-life-support/guideline-8-cardiopulmonary-resuscitation-cpr" },
        { t: "ANZCOR Guideline 4: airway and choking", url: "https://www.anzcor.org/home/basic-life-support/guideline-4-airway" },
        { t: "ANZCOR: resuscitation in drowning", url: ANZ + "guideline-9-3-2-resuscitation-in-drowning" }
      ],
      tip: "Book a first aid course this week. Reading this is not the same as practising it.",
      sources: ["ANZCOR Guidelines 4, 6, 8 and 9.3.2", "healthdirect", "Royal Children's Hospital Melbourne"]
    },
    {
      id: "kids-poison-swallowed", title: "Poisons, button batteries and swallowed things", emoji: "☠️",
      blurb: "Who to call, what to give, and what never to give.",
      guidance: [
        "POISON OR WRONG MEDICINE: if your child has collapsed, can't be woken, is having a seizure or trouble breathing, call 000. Otherwise call Poisons Information on 13 11 26 (24/7) straight away, even if they seem fine. Don't wait for symptoms.",
        "Keep the packet or bottle beside you. They'll ask what it was, how much and when.",
        "Never make them vomit. Don't give anything to \"cancel out\" the poison. Have them rinse their mouth with water.",
        "In the eye: hold it open and flush with cool water for 15 minutes. On the skin: take off the clothes it touched, without getting any on you, and rinse with lots of running water. Breathed in: get to fresh air, if that's safe for you.",
        "If they need CPR and there's poison on or around their mouth, do the pushes only, with no breaths.",
        "BUTTON BATTERY, swallowed or maybe swallowed: call 000 or go straight to the emergency department. It can cause serious burns inside within 2 hours, and your child may look fine at first.",
        "On the way, if they're over 12 months, give 2 teaspoons of honey every 10 minutes (jam if you have no honey). Under 12 months, use jam, NEVER honey. Give nothing by mouth if they have trouble breathing or are bleeding. Don't let this slow you down, don't give other food or drink, and don't make them vomit.",
        "Suspect a battery if one is missing or a device is open, and your child is drooling, gagging, vomiting, has noisy breathing or chest pain, or won't eat. A battery in the nose or ear is an emergency too.",
        "MAGNETS: more than one, or a magnet plus something metal, can clamp together and tear the bowel. Call 000 or go to hospital straight away.",
        "Water beads, anything sharp, or anything with lead (such as a fishing sinker): go to hospital. Things longer than 6 cm or wider than 2 cm, including bigger coins, are more likely to get stuck, so have those checked too.",
        "Other small smooth things, like a plastic bead, often pass by themselves in a few days if your child has no symptoms. Not sure what it was? Go to hospital.",
        "Prevent it: lock medicines and cleaning products up high (at least 1.5 m), in their original bottles. Never call medicine a lolly. Child-resistant caps are not child-proof. Tape or screw battery covers shut, and throw used batteries out safely at once. Take extra care on holidays and at visitors' homes, when routines change."
      ],
      partner: ["Do a sweep together: handbags, bedside drawers, the shed, grandparents' house.", "Check remotes, key fobs, musical cards and kitchen scales for button batteries."],
      help_when: [
        "Call 000: collapse, seizure, trouble breathing, can't be woken, or trouble breathing after swallowing an object.",
        "Emergency department now: button battery, magnets, water beads, something sharp, or drooling, chest or tummy pain, vomiting, blood, or trouble swallowing after swallowing anything.",
        "Everything else: Poisons Information, 13 11 26, any hour."
      ],
      links: [
        { t: "RCH: button battery safety", url: RCH + "Safety_Button_batteries/" },
        { t: "RCH: swallowed objects", url: RCH + "Swallowed_ingested_foreign_bodies/" },
        { t: "RCH: poisoning prevention", url: RCH + "Safety_Poisoning_prevention/" },
        { t: "ANZCOR: first aid for poisoning", url: ANZ + "guideline-9-5-1-first-aid-management-of-poisoning" }
      ],
      tip: "Save 13 11 26 in your phone, then walk through the house looking for button batteries.",
      sources: ["ANZCOR Guideline 9.5.1", "Royal Children's Hospital Melbourne", "healthdirect"]
    },
    {
      id: "kids-burns", title: "Burns and scalds", emoji: "🔥",
      blurb: "20 minutes of cool running water, and when a burn needs hospital.",
      guidance: [
        "STEP 1: Get them away from the heat. On fire? Stop, drop, cover their face and roll. Electric shock? Turn the power off at the switch before you touch them, then call 000.",
        "STEP 2: Hold the burn under cool running water for 20 minutes. Start as soon as you can. It still helps up to 3 hours later.",
        "STEP 3: While it's cooling, gently take off wet clothes, nappies and jewellery near the burn. Leave anything that's stuck. Keep the rest of your child warm.",
        "STEP 4: Lay cling film or a clean non-stick dressing loosely over the burn. Don't wrap it tight, and don't put cling film on a face. Give pain relief.",
        "Never use ice, butter, creams, egg white or toothpaste. Don't pop blisters.",
        "CHEMICAL BURN: call 000. Protect yourself, brush off any powder, take off clothes it touched, and rinse with lots of running water for at least 20 minutes, up to an hour if it still stings. No cling film on these. Poisons Information (13 11 26) can advise while you rinse.",
        "A deep burn can look white, brown or black and may NOT hurt. No pain doesn't mean it's minor.",
        "Prevent it: hot drinks scald long after they're poured, so keep them out of reach. Pot handles in, kettle cord back. Hot tap water no more than 50°C: a plumber can set this. Cold water into the bath first. Guard heaters and fires. Put out campfires with water, not sand. Keep kids away from treadmills."
      ],
      partner: ["One runs the water and holds your child, the other calls and packs. Swap the timer job so you really reach 20 minutes.", "Test the smoke alarms together."],
      help_when: [
        "Call 000: a severe or large burn, a chemical burn, any burn with trouble breathing, a hoarse voice or smoke breathed in, or an electric shock. Keep cooling while you wait.",
        "Go to hospital: a deep burn, a burn on the face, hands, feet or genitals, one that goes right around a limb, or a child too upset to keep the burn under water.",
        "See a doctor the same day: any burn bigger than 3 cm, with blisters, or on a joint. Australia's resuscitation council says to have every burned child checked, so if in doubt, go. Also see one if it isn't healed after 2 days, or there's more pain, pus or a fever."
      ],
      links: [
        { t: "RCH: burns prevention and first aid", url: RCH + "Burns_prevention_and_first_aid/" },
        { t: "ANZCOR: first aid for burns", url: ANZ + "guideline-9-1-3-first-aid-for-burns" }
      ],
      tip: "Run your hottest tap onto a thermometer. Over 50°C? Call a plumber.",
      sources: ["ANZCOR Guideline 9.1.3", "Royal Children's Hospital Melbourne"]
    },
    {
      id: "kids-bleeding-breaks", title: "Cuts, nosebleeds and broken bones", emoji: "🩹",
      blurb: "Stopping bleeding, spotting a break, and which wounds need a doctor.",
      guidance: [
        "HEAVY BLEEDING: call 000. Press hard on the wound with a clean cloth and don't let go. Lay them down. If it soaks through, put more padding on top and press harder.",
        "Something stuck in the wound? Don't pull it out. Press around it, not on it, and call 000.",
        "A tourniquet is only for life-threatening bleeding from an arm or leg that hard pressure can't stop, and ideally used by someone trained. Put it about 5 cm above the wound, not on a joint, and note the time.",
        "Small cut or graze: press for 5 minutes, rinse with running water, and cover. You don't need antiseptic cream.",
        "Bites that break the skin, from an animal or a person, need medical care the same day. They get infected easily.",
        "Any bat bite or scratch in Australia, however small, or any animal bite overseas: wash it with soap and water for 15 minutes, then go to hospital straight away. It could be rabies or a virus like it. Never touch a bat.",
        "Tetanus: check their vaccines are up to date after a dirty or deep wound. See a doctor if it's been more than 5 years since the last tetanus dose, or you're not sure.",
        "NOSEBLEED: sit them up, leaning slightly forward. Pinch the soft part of the nose, below the bone, for 10 minutes without peeking. Still bleeding? Pinch for another 20. Don't tilt the head back or lie them down.",
        "BROKEN BONE? Signs are pain, swelling, an odd shape, or not using it. Little ones may just stop walking or using an arm. Keep it still with a splint or sling, use a wrapped ice pack, give pain relief, and get it checked.",
        "Toddlers can crack a shin bone from a small trip or a slide, with little to see. A toddler who limps or goes back to crawling needs a doctor.",
        "Neck or back might be hurt? Keep them still, don't move them unless they're in danger, and call 000."
      ],
      partner: ["Keep one first aid kit at home and one in the car. Both know where.", "Stay calm out loud. Your child takes their cue from your face."],
      help_when: [
        "Call 000: spurting blood or bleeding you can't control, something stuck in a wound, very drowsy after losing blood, or a possible neck or back injury.",
        "Go to hospital: still bleeding after 15 minutes of pressure, a deep or gaping wound, a wound near the eye or on the genitals, a bone showing or a cut over a break, a bent or blue limb, or severe pain.",
        "Nosebleed that hasn't stopped after 30 minutes: hospital.",
        "See a doctor: any possible break, dirt you can't get out, nosebleeds that keep coming back or in a child under 2, or a wound that gets redder, more swollen, more painful or has pus."
      ],
      links: [
        { t: "healthdirect: rabies and bat bites", url: "https://www.healthdirect.gov.au/conditions/viral-infections/rabies" },
        { t: "RCH: cuts, grazes and lacerations", url: RCH + "Cuts,_grazes,_and_lacerations/" },
        { t: "RCH: nosebleeds", url: RCH + "Nosebleeds/" },
        { t: "RCH: broken bones", url: RCH + "Fractures_broken_bones/" },
        { t: "RCH: toddler's fracture", url: RCH + "Toddlers_fracture/" },
        { t: "ANZCOR: management of bleeding", url: ANZ + "guideline-9-1-1-first-aid-for-management-of-bleeding" }
      ],
      tip: "Check your first aid kit has non-stick dressings, a sling and at least two wide elastic bandages.",
      sources: ["healthdirect", "ANZCOR Guidelines 9.1.1 and 9.1.6", "Royal Children's Hospital Melbourne"]
    },
    {
      id: "kids-bites-stings", title: "Snakes, spiders, jellyfish and stings", emoji: "🐍",
      blurb: "Which bites need a pressure bandage, vinegar, heat or ice.",
      guidance: [
        "SNAKE, even if you're only suspicious: call 000. A bite may not hurt or leave a clear mark. Keep your child lying completely still.",
        "PRESSURE BANDAGE for snakes and funnel-webs: put a wide, stretchy bandage firmly over the bite. Then bandage the whole limb, from fingers or toes up, over clothes. It should be too tight to slide a finger under easily. Splint the limb so it can't move, and leave it all on until hospital.",
        "Don't wash, cut or suck the bite. Don't use a tourniquet. Don't try to catch or kill the snake.",
        "BIG BLACK SPIDER, especially around Sydney, the NSW coast and highlands or south-east Queensland: treat it as a funnel-web (do the same for a mouse spider). Call 000 and do the same pressure bandage. It can become life-threatening within 10 minutes.",
        "REDBACK: ice pack in a cloth for up to 20 minutes. NO pressure bandage. Take any child to be checked: a redback bite can be serious for a young child.",
        "Other spiders: ice pack, and get help if they become unwell.",
        "BEE: scrape the sting out sideways as fast as you can, then a cold pack. TICK: don't pull or squeeze it. Freeze it in place with a tick freezing spray from the chemist, or see a doctor, especially near the eyes, ears or genitals.",
        "JELLYFISH IN THE TROPICS (roughly Bundaberg in Queensland, around the north, to Geraldton in WA): get out of the water and call 000. Pour vinegar on for 30 seconds, then pick off the tentacles. Be ready to do CPR. No vinegar? Pick them off and rinse with seawater, not fresh water. A cold pack helps the pain.",
        "BLUEBOTTLE: NO vinegar. Don't rub. Pick off the tentacles, rinse with seawater, then put the sting in hot water (43 to 45°C) for up to 30 minutes. Test it on yourself first so you don't burn them. A cold pack is the backup.",
        "STINGRAY, STONEFISH OR OTHER FISH SPINE: call 000. Put the foot or hand in hot water you can comfortably bear. Don't pull out a barb.",
        "BLUE-RINGED OCTOPUS OR CONE SHELL: call 000 and use a pressure bandage. The bite may not hurt, but breathing can stop within 30 minutes. Be ready to do CPR.",
        "Any bite or sting can trigger anaphylaxis, even the first time. Tummy pain or vomiting after a sting counts as a sign."
      ],
      partner: ["Practise the pressure bandage on each other. It's harder than it looks.", "Teach the kids: freeze, back away and tell a grown-up. Never pick up shells or octopuses in rock pools."],
      help_when: [
        "Call 000: any snake bite or possible funnel-web bite, a tropical jellyfish sting, a blue-ringed octopus or cone shell, trouble breathing, collapse, or signs of anaphylaxis.",
        "Go to hospital: a redback bite in a young child, or any bite with severe pain, sweating, vomiting or feeling unwell. A jellyfish sting that's large, near the eye, or makes them sick in the next 30 minutes needs 000.",
        "Not sure what bit them? Poisons Information, 13 11 26.",
        "See a doctor: skin around a bite getting hotter, redder and more painful."
      ],
      links: [
        { t: "healthdirect: snake bites", url: "https://www.healthdirect.gov.au/snake-bites" },
        { t: "ANZCOR: snake bite", url: ANZ + "guideline-9-4-1-first-aid-management-of-australian-snake-bite" },
        { t: "ANZCOR: spider bite", url: ANZ + "guideline-9-4-2-first-aid-management-of-spider-bite" },
        { t: "ANZCOR: jellyfish and marine stings", url: ANZ + "guideline-9-4-5-first-aid-management-of-marine-envenomation" },
        { t: "ANZCOR: pressure bandage steps", url: ANZ + "guideline-9-4-8-envenomation-pressure-immobilisation-technique" },
        { t: "RCH: insect bites and stings", url: RCH + "Insect_bites_and_stings/" }
      ],
      tip: "Put two wide elastic bandages (10 to 15 cm) in the car and beach bag.",
      sources: ["ANZCOR Guidelines 9.4.1 to 9.4.8", "Royal Children's Hospital Melbourne", "healthdirect"]
    },
    {
      id: "kids-water-heat", title: "Water, heat and sun", emoji: "🏖️",
      blurb: "Preventing drowning, heatstroke and sunburn.",
      guidance: [
        "Drowning is quick and silent. It can take 20 seconds and a few centimetres of water. Toddlers are most at risk.",
        "Under 5: always within arm's reach. Under 10: always in sight. Swimming lessons help, but never replace watching.",
        "Watching means only watching: no phone, no answering the door, and no leaving an older child in charge.",
        "Pools and spas need a childproof fence by law. Never prop the gate open. Tip out baths, buckets and paddling pools straight after use.",
        "At the beach, swim between the red and yellow flags. Teach them: if you're in trouble, stay calm, float on your back and raise an arm. Lifejacket on in a boat.",
        "CARS: never leave a child in a parked car, not even for a minute.",
        "HEATSTROKE is an emergency: a very hot child who is confused, acting strangely, unsteady, vomiting, having a seizure or collapsing. Call 000.",
        "While you wait: move to shade, strip off extra clothes. Over 5: cold water up to the neck for 15 minutes if you can keep them safe, or a hose, wet cloths, a fan, and ice packs at the armpits and groin. 5 and under: a lukewarm bath with sponging, or wet cloths and a fan. Give sips of water only if fully awake. Paracetamol and ibuprofen don't work for heatstroke.",
        "SUN: protect skin whenever the UV index is 3 or more, even on cool or cloudy days. Clothes, sunscreen, hat, shade and sunglasses. Children can burn in 10 minutes."
      ],
      partner: ["At a pool party, name one adult as the watcher and take turns. \"Everyone's watching\" often means no one is.", "Put your bag or phone on the back seat, so you always look there before you lock the car."],
      help_when: [
        "Call 000: a child pulled from the water who isn't breathing normally or isn't fully alert, or any sign of heatstroke.",
        "Any child rescued from the water needs a medical check, even if they seem fine.",
        "See a doctor: sunburn with blisters, or a child who is unwell after being in the sun."
      ],
      links: [
        { t: "RCH: water safety", url: RCH + "Safety_In_and_around_water/" },
        { t: "ANZCOR: heat illness", url: ANZ + "guideline-9-3-4-heat-induced-illness-hyperthermia" },
        { t: "healthdirect: heatstroke", url: "https://www.healthdirect.gov.au/heatstroke" },
        { t: "RCH: sun safety", url: RCH + "Sun_safety/" }
      ],
      tip: "Check your pool gate closes and latches by itself from any position.",
      sources: ["Royal Children's Hospital Melbourne", "ANZCOR Guidelines 9.3.2 and 9.3.4", "healthdirect"]
    },
    {
      id: "kids-slow-signs", title: "Signs that build slowly: diabetes and other serious illness", emoji: "🔎",
      blurb: "Changes over days or weeks that are easy to explain away.",
      guidance: [
        "TYPE 1 DIABETES, the 4 Ts: Toilet (weeing a lot, or wetting the bed again), Thirsty (can't get enough to drink), Tired, and Thinner. Signs appear over days or weeks. Your child may not have all four.",
        "See a doctor THE SAME DAY and ask for a finger-prick blood sugar test. It takes a minute. If you can't get in, go to the emergency department.",
        "Those signs PLUS vomiting, tummy pain, fast or deep breathing, fruity or nail-polish-remover breath, sleepiness or confusion is an emergency called DKA. It can be mistaken for gastro. Call 000.",
        "KAWASAKI DISEASE is rare and mostly affects under-5s. Signs: a high fever that goes on for 5 days or more, with some of these: red eyes with no goo, red cracked lips or a strawberry-red tongue, a rash, swollen red hands or feet, a lump in the neck, being extremely irritable. Early treatment in hospital protects the heart. Don't wait for day 5: any fever past 2 days needs a doctor.",
        "LIMPING: most limps are minor. But a limp or a sore joint WITH a fever, or a child who suddenly won't walk or can't put weight on a leg, needs hospital the same day. It could be an infected joint.",
        "HEADACHES are common and mostly harmless. See a doctor if they're getting worse, come more than once a week, wake your child or are worst in the morning, or come with vomiting, changes in vision, unsteadiness or a change in behaviour.",
        "CHILDHOOD CANCER is rare, and these signs usually turn out to be something else. See a GP about: unusual paleness or tiredness; bruises or bleeding you can't explain; a lump or a swollen tummy; pain in a bone or the back that won't go away or wakes them; fevers or weight loss with no clear reason; or a white glow in one eye in photos.",
        "Trust the pattern. If the same problem brings you back a third time, or your gut says something is wrong, say so plainly: \"This isn't normal for my child. What else could it be?\" Ask when to come back if it isn't better."
      ],
      partner: ["Compare notes. The one who does bath time or the night shift may see a different piece.", "Go to the appointment together if you can, or send the other a list of dates and symptoms."],
      help_when: [
        "Call 000: very sleepy, confused, breathing fast or deeply, or vomiting in a child who has been very thirsty and weeing a lot.",
        "Hospital today: suspected diabetes and no GP available, a limp or hot sore joint with fever, a child who suddenly can't walk, or a severe headache with vomiting, confusion or weakness.",
        "See a doctor the same day: signs of diabetes, or paleness together with new bruises, bleeding or tiny red-purple spots. Unwell with a fever and spots that don't fade: call 000.",
        "See a GP soon: a lump, ongoing bone pain, weight loss, repeated fevers, or a headache pattern like the one above."
      ],
      links: [
        { t: "healthdirect: type 1 diabetes", url: "https://www.healthdirect.gov.au/type-1-diabetes" },
        { t: "RCH: diabetes", url: RCH + "Diabetes_/" },
        { t: "RCH: Kawasaki disease", url: RCH + "Kawasaki_disease/" },
        { t: "RCH: headaches", url: RCH + "Headaches/" },
        { t: "Cancer Council: diagnosing children's cancer", url: "https://www.cancer.org.au/types-of-cancer/childhood-cancers/diagnosing-childrens-cancers" }
      ],
      tip: "Learn the 4 Ts by heart: toilet, thirsty, tired, thinner. Tell the grandparents too.",
      sources: ["healthdirect", "Royal Children's Hospital Melbourne", "NHS (UK)", "Cancer Council Australia", "Cancer Research UK"]
    },
    {
      id: "kids-throat", title: "Sore throats, tonsillitis and rheumatic fever", emoji: "👅",
      blurb: "Most clear up alone. Some children need a doctor every time.",
      guidance: [
        "Most sore throats are caused by a virus and get better by themselves, usually within a week or so. Antibiotics don't help a virus.",
        "Look after them with pain relief, rest, cold drinks and soft food. Drinking matters more than eating.",
        "Tonsillitis means red, swollen tonsils, sometimes with white spots, fever and sore glands in the neck. See a GP the first time, because some cases are strep (a bacteria) and may need antibiotics. If your child is given antibiotics, finish the course.",
        "Sore throat with a sandpaper-like rash can be scarlet fever. See a doctor.",
        "RHEUMATIC FEVER can follow a strep throat or skin sores, and can damage the heart for life. It mostly affects children aged 5 to 14.",
        "Aboriginal, Torres Strait Islander, Māori and Pacific Islander children, and any child who has had rheumatic fever before, are at higher risk. They should see a doctor or health worker for EVERY sore throat and skin sore.",
        "Signs of rheumatic fever, days to months later: fever, sore swollen joints, chest pain, or jerky movements they can't control. See a doctor the same day.",
        "Loud snoring with pauses in breathing can be caused by big tonsils. Tell your GP."
      ],
      partner: ["Stock icy poles. They count as drinks.", "Hand washing, no shared cups, and covering coughs help stop it spreading."],
      help_when: [
        "Call 000: trouble breathing, or drooling and can't swallow.",
        "Go to hospital: can't open their mouth properly, a stiff neck, a swelling on one side of the throat or neck, or not drinking and hardly weeing.",
        "See a doctor: a first bout of tonsillitis, a sore throat with a fever, one lasting more than a few days or getting worse, or any sore throat in a child at higher risk of rheumatic fever."
      ],
      links: [
        { t: "RCH: tonsillitis", url: RCH + "Tonsillitis/" },
        { t: "healthdirect: sore throat", url: "https://www.healthdirect.gov.au/sore-throat" },
        { t: "healthdirect: rheumatic fever", url: "https://www.healthdirect.gov.au/rheumatic-fever" }
      ],
      tip: "Look at your child's throat with a torch while they're well, so you know what normal looks like.",
      sources: ["Royal Children's Hospital Melbourne", "healthdirect"]
    },
    {
      id: "kids-eczema-hayfever", title: "Eczema and hay fever", emoji: "🌼",
      blurb: "Calming itchy skin, itchy eyes and runny noses.",
      guidance: [
        "Eczema is dry, itchy, red or scaly skin, often in the creases of elbows and knees. It can't be cured, but it can be well controlled. It isn't catching.",
        "Moisturise once or twice a day, even when the skin looks good. Use a thick, plain cream with no perfume and no food ingredients such as nut, milk or coconut.",
        "Use the steroid cream your doctor or pharmacist recommends as soon as a flare starts, on all the affected skin, then moisturiser on top. Used as directed, these creams are safe for children.",
        "Keep them cool. Heat is the most common trigger. Short, cool baths, no soap or bubble bath, light cotton clothes, short nails. A cool wet cloth for 5 to 10 minutes helps the itch.",
        "Don't cut out foods to treat eczema unless a doctor or dietitian tells you to. It rarely helps and can affect growth.",
        "Keep people with a cold sore from kissing your child. The virus can spread through eczema and make them very sick.",
        "Hay fever: sneezing, a runny or blocked nose, and itchy eyes, for days or weeks. Itching is the clue that it isn't a cold.",
        "It can wreck sleep and concentration, so it's worth treating. Ask a pharmacist or doctor about a non-drowsy antihistamine or a steroid nose spray suited to your child's age.",
        "THUNDERSTORM ASTHMA: in grass pollen season, a storm can set off sudden, severe asthma, and children with hay fever are at risk. On high-pollen days, stay inside with the windows shut during and after storms. Know the asthma first aid steps."
      ],
      partner: ["Make the cream part of the bedtime routine and take turns.", "Give childcare or school the eczema plan, so the skin gets looked after there too."],
      help_when: [
        "Call 000: struggling to breathe or talk, in a storm or at any time.",
        "Go to hospital: eczema that quickly gets worse with blisters or a fever, or a child with eczema who looks unwell.",
        "See a doctor: weeping, crusted or painful eczema, itch that ruins sleep, eczema you can't control, hives or vomiting straight after a food, or hay fever that affects sleep, school or asthma."
      ],
      links: [
        { t: "RCH: eczema", url: RCH + "Eczema_(atopic_dermatitis)/" },
        { t: "RCH: hay fever", url: RCH + "Hay_fever/" },
        { t: "healthdirect: eczema", url: "https://www.healthdirect.gov.au/eczema" }
      ],
      tip: "Ask your GP for a written Eczema Action Plan and stick it inside the bathroom cupboard.",
      sources: ["Royal Children's Hospital Melbourne", "healthdirect"]
    },
    {
      id: "kids-private-parts", title: "Private parts: care and common problems", emoji: "🩲",
      blurb: "Foreskins, sore vulvas, testicles and lumps in the groin.",
      guidance: [
        "Use the real names: penis, testicles, vulva, vagina. A child who has the words can tell you when something hurts or is wrong.",
        "FORESKIN: never force it back. In most young children it's still attached, and that's normal. It loosens in its own time, sometimes not until the end of puberty. Just wash the outside.",
        "Once it slides back easily, teach them to pull it back gently, rinse, and always slide it forward again.",
        "Foreskin stuck back behind the head of the penis and swelling? That's an emergency. Go to hospital.",
        "SORE VULVA: itching, redness and mild stinging are very common before puberty. Use loose cotton undies, no bubble bath, and little or no soap. A barrier cream can soothe it. Itchy at night? Think threadworms.",
        "TESTICLES: sudden bad pain is an emergency, even at night and even if they're embarrassed. Go straight to hospital. A testicle that can't be felt in the scrotum, or that was there and has gone, needs a GP.",
        "LUMP IN THE GROIN that comes and goes, often with crying or coughing, may be a hernia. See a GP soon: this kind always needs surgery. If the lump is hard, sore or won't go back, and they're vomiting or unwell, call 000."
      ],
      partner: ["Both of you should be comfortable saying the words. It makes it easier for your child to tell either of you.", "Teach them to wash themselves, and talk about private parts and who can help with them."],
      help_when: [
        "Call 000: a groin lump that's sore, red or stuck, with vomiting, fever or a swollen tummy.",
        "Hospital now: sudden testicle pain, a foreskin stuck back, an erection that hurts or lasts more than 4 hours, or can't wee.",
        "See a doctor: pain or fever with weeing, pus, blood, an injury, a missing testicle, a groin lump, or soreness that doesn't settle with simple care."
      ],
      links: [
        { t: "RCH: penis and foreskin care", url: RCH + "Penis_and_foreskin_care/" },
        { t: "RCH: vulvovaginitis", url: RCH + "Vulvovaginitis/" },
        { t: "RCH: undescended testes", url: RCH + "Undescended_testes/" },
        { t: "RCH: inguinal hernia", url: RCH + "Inguinal_hernia/" },
        { t: "healthdirect: testicular torsion", url: "https://www.healthdirect.gov.au/conditions/male-health/testicular-torsion" }
      ],
      tip: "Tell your child once, plainly: \"If your private parts ever hurt, tell me straight away. You won't be in trouble.\"",
      sources: ["Royal Children's Hospital Melbourne", "healthdirect"]
    },
    {
      id: "kids-daily-health", title: "Sleep, movement and growing", emoji: "🌙",
      blurb: "How much sleep and activity kids need, and when puberty is early.",
      guidance: [
        "Sleep in 24 hours, naps included: ages 1 to 2, 11 to 14 hours. Ages 3 to 5, 10 to 13 hours. Ages 5 to 13, 9 to 11 hours a night.",
        "What helps: the same bedtime every night, a calm routine, a dark quiet room, screens off an hour before bed, and no caffeine (cola, energy drinks, tea).",
        "Don't buy melatonin online. In Australia children need a prescription for it, and products bought online may not be safe.",
        "Movement: ages 1 to 5, at least 3 hours spread over the day, including an hour of energetic play from age 3. Ages 5 to 17, at least an hour a day of puffing exercise, with running, climbing or jumping on 3 of those days.",
        "Screens for fun, sitting down: none for ages 1 to 2, up to 1 hour a day from 3 to 5, and up to 2 hours from 5 to 17. Less is better.",
        "Puberty can start any time from about 8 to 14. Breasts, pubic hair or growing testicles before 8 in girls or 9 in boys, or no signs by 14, should be checked by a GP."
      ],
      partner: ["Agree on one bedtime and both keep it, weekends too.", "Move together. A walk or a kick at the park counts for all of you."],
      help_when: [
        "Snoring with pauses, gasping, or always tired in the day: see your GP.",
        "See a GP if your child is losing weight, isn't growing out of clothes and shoes as you'd expect, or shows signs of puberty before 8 in girls or 9 in boys."
      ],
      links: [
        { t: "healthdirect: sleep tips for children", url: "https://www.healthdirect.gov.au/healthy-living/physical-wellbeing/sleep-tips-for-children" },
        { t: "Health Department: activity and sleep, birth to 5", url: "https://www.health.gov.au/topics/physical-activity-and-exercise/physical-activity-and-exercise-guidelines-for-all-australians/recommendations-for-infants-toddlers-and-preschoolers-birth-to-5-years" },
        { t: "Health Department: activity and sleep, 5 to 17", url: "https://www.health.gov.au/topics/physical-activity-and-exercise/physical-activity-and-exercise-guidelines-for-all-australians/recommendations-for-children-and-young-people-5-to-17-years" },
        { t: "NHS: early or delayed puberty", url: "https://www.nhs.uk/conditions/early-or-delayed-puberty/" },
        { t: "Better Health Channel: parenting children through puberty", url: "https://www.betterhealth.vic.gov.au/health/healthyliving/Parenting-children-through-puberty" }
      ],
      tip: "Count back from wake-up time to find the right bedtime, then try it for a week.",
      sources: ["Australian Department of Health", "healthdirect", "NHS (UK)"]
    }
  ];
  window.CONTENT.situations.push(...cards.map(c => ({ stage: "kids", kind: "guide", checked: "Dec 2026", ...c })));
})();
