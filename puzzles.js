// Handcrafted puzzles. Add new entries to the end: saved progress is keyed by position.
// One is featured each day, starting over from the first when the list runs out.
// lang: BCP 47 tag for the puzzle's language, so screen readers pronounce it properly.
// type "decipher": study the examples, then pick the correct phrase.
//   Every word and pattern the answer needs must appear in the examples or question.
// type "interpret": read a conversation, then pick the correct meaning.
//   translation: one line per conversation line, revealed once solved.
// Run "node --test" after editing.
window.PUZZLES = [
  {
    title: "At the Café",
    language: "French",
    lang: "fr",
    level: "Beginner",
    type: "decipher",
    intro: "Observe the patterns, then work out how to say something new.",
    examples: [
      ["Je voudrais un café.", "I would like a coffee."],
      ["Je voudrais un croissant.", "I would like a croissant."],
      ["Je voudrais un thé et un croissant.", "I would like a tea and a croissant."]
    ],
    question: "How would you say \"I would like a coffee and a croissant\"?",
    choices: [
      { text: "Je suis un café et un croissant.", why: "\"Je suis\" means \"I am\". You would be announcing that you are a coffee." },
      { text: "Je voudrais un café et un croissant.", correct: true, why: "\"Je voudrais\" stays the same and \"et\" joins the two items." },
      { text: "Je voudrais un café avec croissant.", why: "\"avec\" means \"with\", and the article \"un\" is missing before croissant." }
    ],
    takeaway: "\"Je voudrais …\" is a polite way to ask for anything, and \"et\" lets you keep going."
  },
  {
    title: "Plans for Tonight",
    language: "Spanish",
    lang: "es",
    level: "Beginner",
    type: "interpret",
    intro: "Read the conversation and figure out what happens next.",
    conversation: [
      "¿Quieres venir conmigo?",
      "Claro, ¿a qué hora?",
      "A las ocho. ¿Te parece bien?"
    ],
    translation: [
      "Do you want to come with me?",
      "Sure, what time?",
      "At eight. Does that work for you?"
    ],
    question: "What is the last person asking?",
    choices: [
      { text: "Whether eight o'clock works for you", correct: true, why: "\"¿Te parece bien?\" literally asks \"does it seem good to you?\" It is how you check a plan with someone." },
      { text: "Where you want to meet", why: "Place would be \"¿dónde?\". Nothing in the last line mentions a location." },
      { text: "Whether you want to bring someone else", why: "Nothing here refers to another person. \"A las ocho\" is the time being proposed." }
    ],
    takeaway: "\"A las ocho\" gives the time. \"¿Te parece bien?\" asks if it suits you."
  },
  {
    title: "Where Is It?",
    language: "German",
    lang: "de",
    level: "Beginner",
    type: "decipher",
    intro: "Same pattern, different words.",
    examples: [
      ["Wo ist der Bahnhof?", "Where is the train station?"],
      ["Wo ist die Toilette?", "Where is the toilet?"],
      ["Wo ist das Hotel?", "Where is the hotel?"]
    ],
    question: "How would you ask \"Where is the pharmacy?\" (die Apotheke)",
    choices: [
      { text: "Wo ist die Apotheke?", correct: true, why: "\"Wo ist …?\" opens the question, followed by the thing you are looking for." },
      { text: "Ist wo die Apotheke?", why: "The question word \"wo\" comes first, then the verb." },
      { text: "Die Apotheke wo ist?", why: "The question word comes first, then the verb, then the thing." }
    ],
    takeaway: "\"Wo ist …?\" is your key for finding anything."
  },
  {
    title: "A Text from Berlin",
    language: "German",
    lang: "de",
    level: "Beginner",
    type: "interpret",
    intro: "Informal messages shorten things. Work out what's being said.",
    conversation: [
      "Hast du Lust auf Kino heute?",
      "Ja, gerne! Wann denn?",
      "Um 19 Uhr? Passt das?"
    ],
    translation: [
      "Do you feel like going to the cinema today?",
      "Yes, I'd love to! When?",
      "At 7 pm? Does that work?"
    ],
    question: "What does the last message ask?",
    choices: [
      { text: "Whether 7 pm suits you", correct: true, why: "\"Um 19 Uhr\" is 7 pm on the 24-hour clock, and \"Passt das?\" asks if it fits." },
      { text: "Which film you want to watch", why: "No film is mentioned. \"Kino\" is the place, not a title." },
      { text: "Whether you are free tomorrow", why: "The first message said \"heute\", which means today." }
    ],
    takeaway: "\"Passt das?\" is the everyday way to check a plan."
  },
  {
    title: "More Than One",
    language: "Indonesian",
    lang: "id",
    level: "Beginner",
    type: "decipher",
    intro: "Find out how this language counts past one.",
    examples: [
      ["buku", "book"],
      ["buku-buku", "books"],
      ["anak", "child"],
      ["anak-anak", "children"],
      ["rumah", "house"]
    ],
    question: "How would you say \"houses\"?",
    choices: [
      { text: "rumah-buku", why: "\"buku\" means \"book\". Look at what gets added to \"anak\" to make \"children\"." },
      { text: "rumahs", why: "That's the English ending. None of the examples add an \"s\"." },
      { text: "rumah-rumah", correct: true, why: "Say it twice and you have more than one." }
    ],
    takeaway: "Indonesian can make a plural by doubling the word. When the number is already clear, it stays single."
  },
  {
    title: "Who's Doing It?",
    language: "Swahili",
    lang: "sw",
    level: "Beginner",
    type: "decipher",
    intro: "One word can hold a whole sentence. Find its parts.",
    examples: [
      ["Ninasoma.", "I am reading."],
      ["Unasoma.", "You are reading."],
      ["Anasoma.", "She is reading."],
      ["Ninapika.", "I am cooking."]
    ],
    question: "How would you say \"She is cooking\"?",
    choices: [
      { text: "Unapika.", why: "\"u-\" marks \"you\", as in \"unasoma\". This says \"You are cooking\"." },
      { text: "Anapika.", correct: true, why: "\"a-\" is she, \"-na-\" puts it in the present, and \"-pika\" is cook." },
      { text: "Anasoma.", why: "The person is right, but \"-soma\" is reading. Compare the two sentences that start with \"nina-\"." }
    ],
    takeaway: "Who, when, what: a-na-pika. The same \"a-\" also covers \"he\"."
  },
  {
    title: "Vowels in Harmony",
    language: "Turkish",
    lang: "tr",
    level: "Intermediate",
    type: "decipher",
    intro: "There are two plural endings. Something in the word decides which one.",
    examples: [
      ["ev → evler", "house → houses"],
      ["kedi → kediler", "cat → cats"],
      ["okul → okullar", "school → schools"],
      ["araba → arabalar", "car → cars"]
    ],
    question: "What is the plural of \"kitap\" (book)?",
    choices: [
      { text: "kitaplar", correct: true, why: "The last vowel is \"a\", as in \"araba\", so the ending is \"-lar\"." },
      { text: "kitapler", why: "\"-ler\" follows words whose last vowel is \"e\" or \"i\". Here the last vowel is \"a\"." },
      { text: "larkitap", why: "In every example the plural goes on the end of the word." }
    ],
    takeaway: "The ending echoes the last vowel: -ler after e, i, ö, ü and -lar after a, ı, o, u. It's called vowel harmony."
  },
  {
    title: "Party Tonight",
    language: "Italian",
    lang: "it",
    level: "Beginner",
    type: "interpret",
    intro: "Read the conversation and work out who will be there.",
    conversation: [
      "Vieni alla festa stasera?",
      "Mi piacerebbe, ma devo lavorare.",
      "Peccato! Sarà per la prossima volta."
    ],
    translation: [
      "Are you coming to the party tonight?",
      "I'd like to, but I have to work.",
      "What a shame! Next time, then."
    ],
    question: "Is the second person going to the party?",
    choices: [
      { text: "Yes, after work", why: "Nothing suggests going later. The reply is \"Peccato!\", and then talk of a next time." },
      { text: "Yes, and they're looking forward to it", why: "\"Mi piacerebbe\" sounds keen, but the \"ma\" (but) turns it around." },
      { text: "No, they have to work", correct: true, why: "\"Devo lavorare\" means \"I have to work\". The \"ma\" before it is the polite no." }
    ],
    takeaway: "\"Mi piacerebbe, ma …\" is a kind way to turn something down."
  },
  {
    title: "Small Words, Big Jobs",
    language: "Japanese",
    lang: "ja-Latn",
    level: "Intermediate",
    type: "decipher",
    intro: "The little words after each noun tell you what it's doing.",
    examples: [
      ["Mizu o kudasai.", "Water, please."],
      ["Ocha o kudasai.", "Tea, please."],
      ["Mizu to ocha o kudasai.", "Water and tea, please."],
      ["Pan wa oishii desu.", "The bread is delicious."]
    ],
    question: "How would you ask for \"Bread and tea, please\"?",
    choices: [
      { text: "Pan o ocha to kudasai.", why: "The small words are swapped. \"to\" sits between the two items, and \"o\" comes just before \"kudasai\"." },
      { text: "Pan to ocha o kudasai.", correct: true, why: "\"to\" joins the two nouns, and \"o\" marks what you're asking for." },
      { text: "Pan to ocha wa kudasai.", why: "\"wa\" appears when describing the bread. Every request uses \"o\" before \"kudasai\"." }
    ],
    takeaway: "Particles follow the noun they belong to: \"to\" joins, \"o\" marks the thing wanted, \"wa\" sets the topic."
  },
  {
    title: "The Missing I",
    language: "Spanish",
    lang: "es",
    level: "Beginner",
    type: "decipher",
    intro: "There's no separate word for \"I\" or \"you\" here. So where did it go?",
    examples: [
      ["Hablo español.", "I speak Spanish."],
      ["Hablas español.", "You speak Spanish."],
      ["Canto bien.", "I sing well."]
    ],
    question: "How would you tell a friend \"You sing well\"?",
    choices: [
      { text: "Cantas bien.", correct: true, why: "\"-o\" is I and \"-as\" is you. The ending carries the person." },
      { text: "Canto bien.", why: "\"-o\" is the \"I\" ending, so this praises yourself." },
      { text: "Hablas bien.", why: "The ending is right, but \"habl-\" is about speaking." }
    ],
    takeaway: "Spanish verbs carry the person in their ending, so \"I\" and \"you\" are often left out."
  },
  {
    title: "One More Slice?",
    language: "French",
    lang: "fr",
    level: "Intermediate",
    type: "interpret",
    intro: "An offer, an answer, and an opportunity.",
    conversation: [
      "Tu veux encore du gâteau ?",
      "Non merci, je n'en peux plus.",
      "Tant pis, je mange ta part !"
    ],
    translation: [
      "Do you want more cake?",
      "No thanks, I can't manage any more.",
      "Too bad, I'm eating your share!"
    ],
    question: "Why does the second person say no?",
    choices: [
      { text: "They don't like cake", why: "\"encore\" means \"more\", so they've already had some. No one mentions disliking it." },
      { text: "They've had enough", correct: true, why: "\"Je n'en peux plus\" is literally \"I can't any more\". After cake, that means full." },
      { text: "There's no cake left", why: "The last person is about to eat \"ta part\", your share, so there is some left." }
    ],
    takeaway: "\"Je n'en peux plus\" means you've reached your limit, whether with cake or with a long day."
  },
  {
    title: "Who Loves Whom?",
    language: "Latin",
    lang: "la",
    level: "Intermediate",
    type: "decipher",
    intro: "Word order won't help you here. Watch the endings.",
    examples: [
      ["Puella agricolam amat.", "The girl loves the farmer."],
      ["Agricola puellam amat.", "The farmer loves the girl."],
      ["Puellam agricola amat.", "The farmer loves the girl."]
    ],
    question: "Which one means \"The queen loves the girl\"? (regina = queen)",
    choices: [
      { text: "Puella reginam amat.", why: "The \"-m\" is on the queen, so she is the one being loved." },
      { text: "Regina puella amat.", why: "Neither noun has \"-m\", so nothing marks who is being loved." },
      { text: "Puellam regina amat.", correct: true, why: "\"-m\" marks the one who is loved. That's the girl, even though she comes first." }
    ],
    takeaway: "Latin marks roles with endings, which leaves word order free for emphasis."
  },
  {
    title: "The Opposite Machine",
    language: "Esperanto",
    lang: "eo",
    level: "Beginner",
    type: "decipher",
    intro: "Learn one word, get another for free.",
    examples: [
      ["bona", "good"],
      ["malbona", "bad"],
      ["granda", "big"],
      ["malgranda", "small"],
      ["varma", "warm"]
    ],
    question: "How would you say \"cold\"?",
    choices: [
      { text: "malvarma", correct: true, why: "\"mal-\" flips a word into its opposite: warm becomes cold." },
      { text: "varmamal", why: "The piece is right, but it goes on the front, as in \"malbona\"." },
      { text: "malgranda", why: "That's \"small\", the opposite of big. You need the opposite of warm." }
    ],
    takeaway: "In Esperanto \"mal-\" only means \"opposite\". It doesn't mean \"bad\" as it does in Spanish or French."
  },
  {
    title: "Stuck",
    language: "Portuguese",
    lang: "pt-BR",
    level: "Intermediate",
    type: "interpret",
    intro: "Two people are meeting up. Work out who is where.",
    conversation: [
      "Oi! Cadê você?",
      "Estou preso no trânsito. Chego em dez minutos.",
      "Sem pressa, acabei de chegar."
    ],
    translation: [
      "Hi! Where are you?",
      "I'm stuck in traffic. I'll be there in ten minutes.",
      "No rush, I just got here."
    ],
    question: "What does the last message tell you?",
    choices: [
      { text: "They've finished and are leaving", why: "\"Acabei\" can mean \"I finished\", but \"acabei de\" plus a verb means you just did it." },
      { text: "They only just arrived", correct: true, why: "\"Chego\" was \"I arrive\", so \"chegar\" is arriving. \"Acabei de chegar\" is \"I just arrived\"." },
      { text: "They're stuck in traffic too", why: "\"Preso no trânsito\" is the other person's situation." }
    ],
    takeaway: "\"Acabei de …\" is how you say you've just done something."
  },
  {
    title: "In and Out",
    language: "Finnish",
    lang: "fi",
    level: "Beginner",
    type: "decipher",
    intro: "English uses separate words for this. Finnish doesn't.",
    examples: [
      ["talo", "house"],
      ["talossa", "in the house"],
      ["auto", "car"],
      ["autossa", "in the car"],
      ["autosta", "out of the car"]
    ],
    question: "How would you say \"out of the house\"?",
    choices: [
      { text: "talossa", why: "\"-ssa\" keeps you inside, as in \"autossa\"." },
      { text: "autosta", why: "The ending is right, but you're climbing out of a car." },
      { text: "talosta", correct: true, why: "\"-ssa\" is in, \"-sta\" is out of. The ending does the work of a preposition." }
    ],
    takeaway: "Finnish puts \"in\" and \"out of\" on the end of the noun."
  },
  {
    title: "Just Add Ma",
    language: "Mandarin",
    lang: "zh-Latn-pinyin",
    level: "Beginner",
    type: "decipher",
    intro: "Turn a statement into a question without moving a thing.",
    examples: [
      ["Nǐ shì lǎoshī.", "You are a teacher."],
      ["Nǐ shì lǎoshī ma?", "Are you a teacher?"],
      ["Tā hē chá.", "She drinks tea."]
    ],
    question: "How would you ask \"Does she drink tea?\"",
    choices: [
      { text: "Hē tā chá?", why: "English shuffles words to ask a question. In the examples, the order never changes." },
      { text: "Tā hē chá ma?", correct: true, why: "Keep the statement as it is and put \"ma\" at the end." },
      { text: "Ma tā hē chá?", why: "\"ma\" is the right word, but it goes at the end." }
    ],
    takeaway: "Statement + \"ma\" = yes-or-no question. The spoken \"tā\" can mean she or he."
  },
  {
    title: "Rain Check",
    language: "Dutch",
    lang: "nl",
    level: "Beginner",
    type: "interpret",
    intro: "Say the words out loud. Some may sound familiar.",
    conversation: [
      "Zullen we morgen fietsen?",
      "Het gaat regenen, zeggen ze.",
      "Dan gaan we naar het museum."
    ],
    translation: [
      "Shall we go cycling tomorrow?",
      "It's going to rain, they say.",
      "Then we'll go to the museum."
    ],
    question: "What's the new plan?",
    choices: [
      { text: "Go to the museum because of the rain", correct: true, why: "\"regenen\" is to rain, and \"Dan gaan we\" is \"Then we go\"." },
      { text: "Cycle to the museum in the rain", why: "\"Dan\" (then) changes the plan because of the rain, and the last line doesn't mention cycling." },
      { text: "Stay at home and wait", why: "\"gaan we naar\" means \"we go to\", so they're heading out." }
    ],
    takeaway: "Dutch and English are close relatives. Trust a familiar sound, then check it against the context."
  },
  {
    title: "The Verb That Splits",
    language: "German",
    lang: "de",
    level: "Advanced",
    type: "decipher",
    intro: "Some verbs come apart. Work out when they come back together.",
    examples: [
      ["Ich stehe um sieben auf.", "I get up at seven."],
      ["Ich muss um sieben aufstehen.", "I have to get up at seven."],
      ["Ich rufe dich an.", "I'll call you."]
    ],
    question: "How would you say \"I have to call you\"?",
    choices: [
      { text: "Ich muss rufe dich an.", why: "After \"muss\" the verb moves to the end, as \"aufstehen\" does." },
      { text: "Ich muss dich rufen an.", why: "Nearly. At the end, the small piece reattaches to the front: auf + stehen." },
      { text: "Ich muss dich anrufen.", correct: true, why: "After \"muss\", the pieces rejoin at the end: an + rufen." }
    ],
    takeaway: "Separable verbs split when they are the main verb and rejoin after words like \"muss\"."
  },
  {
    title: "Matching Pairs",
    language: "Swahili",
    lang: "sw",
    level: "Advanced",
    type: "decipher",
    intro: "When one word changes, look at what its neighbor does.",
    examples: [
      ["kitabu kikubwa", "big book"],
      ["vitabu vikubwa", "big books"],
      ["kiti kikubwa", "big chair"]
    ],
    question: "How would you say \"big chairs\"?",
    choices: [
      { text: "viti kikubwa", why: "The chairs became plural, but \"big\" didn't follow. In \"vitabu vikubwa\" both change." },
      { text: "viti vikubwa", correct: true, why: "\"ki-\" becomes \"vi-\" on the noun and on the word describing it." },
      { text: "kiti vikubwa", why: "\"big\" is plural but the chair is still single. Both need to change." }
    ],
    takeaway: "Swahili nouns belong to classes, and the words describing them take a matching prefix."
  },
  {
    title: "No Wine for Me",
    language: "Spanish",
    lang: "es",
    level: "Intermediate",
    type: "interpret",
    intro: "One word here looks like English. Be suspicious.",
    conversation: [
      "¿No quieres vino?",
      "No puedo, estoy embarazada.",
      "¡Enhorabuena! ¿Para cuándo?"
    ],
    translation: [
      "Don't you want any wine?",
      "I can't, I'm pregnant.",
      "Congratulations! When are you due?"
    ],
    question: "Why isn't the second person drinking?",
    choices: [
      { text: "She's pregnant", correct: true, why: "\"Embarazada\" means pregnant, which explains the \"Enhorabuena!\" (congratulations)." },
      { text: "She's embarrassed", why: "That's the trap. Would you congratulate someone for being embarrassed and ask when?" },
      { text: "She has to drive", why: "Nothing mentions driving, and \"¿Para cuándo?\" (for when?) wouldn't follow." }
    ],
    takeaway: "A word that looks familiar can mislead you. The replies around it will tell you the truth."
  }
];
