// Edit titles and tags here: they update on the home page and inside each project.
// Optional per-project text (falls back to the template placeholders in app/projects/[id]/page.js):
//   brief (lead sentence), role, tools, problems: [{ title, text }]
// Side quests on the home page: the name and ( tags ) show in the strip when you hover a tile. Edit them here.
export const SIDE_QUESTS = [
  { title: 'DAVID CARSON INSPIRED SPREADS', tags: ['Editorial', 'Spread design'], image: '/images/side-quests/carson.webp', slug: 'david-carson', pages: [1, 2, 3, 4].map((n) => `/images/side-quests/carson-${n}.webp`) },
];

// publication spread files from number a to b
const spreads = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => `spread-${String(a + i).padStart(2, '0')}.jpg`);

// Dilli Personified as a book you can page through: the contents, then the spreads in order
const bookFile = (n) => `spread-${String(n).padStart(2, '0')}.jpg`;
const bookPages = () => {
  const chapters = [
    ['Chandni Chowk', 'she'],
    ['Connaught Place', 'he'],
    ['Hauz Khas', 'she'],
  ];
  const spreadList = chapters.flatMap(([place, who], c) => [
    'Chapter opener', 'Timeline', 'Navigating', `What would ${who} wear?`, `What would ${who} eat?`, 'Architecture', `What would ${who} look like?`,
  ].map((heading, i) => ({ file: bookFile(4 + c * 7 + i), title: heading, place, first: i === 0 })));
  const all = [{ file: bookFile(3), title: 'Table of contents', place: '', first: true }, ...spreadList];
  return all.map(({ place, ...p }, i) => {
    const pageNo = `Pages ${String(2 + i * 2).padStart(2, '0')}–${String(3 + i * 2).padStart(2, '0')}`;
    return { ...p, where: [place, pageNo, `${i + 1} / ${all.length}`].filter(Boolean).join(' · ') };
  });
};

// Mercy character art, early and current. Files: public/images/mercy-chars/<key>.webp and <key>-<variation>.webp
const TEN = ['angry', 'aside', 'closed', 'laughing', 'neutral', 'sad', 'scared', 'smirk', 'surprised', 'tired'];
const MERCY_CHARACTERS = [
  ['Before', [
    { key: 'young', name: 'Samir', note: 'The earliest character art, from the first bedroom build.', variations: ['angry', 'aside', 'closed', 'neutral', 'surprised'] },
    { key: 'girl', name: 'Witch', note: 'Early art from the Masoodi Files builds.', variations: ['angry', 'laughing', 'neutral', 'sad', 'scared', 'smirk', 'surprised', 'tired'] },
    { key: 'hat', name: 'Samir', note: 'The first hat-and-goatee design, with the detective look.', variations: ['angry', 'aside', 'closed', 'laughing', 'neutral', 'surprised'] },
  ]],
  ['After', [
    { key: 'arman', name: 'Arman', note: 'The bald, moustached detective who questions the narrator.', variations: TEN },
    { key: 'samir', name: 'Samir', note: 'The second detective, in the hat.', variations: TEN },
    { key: 'red', main: 'red-shard', name: 'Witch', note: 'The masked woman from the alley scenes.', variations: ['distant', 'shard', 'bleeding'] },
  ]],
];

export const PROJECTS = {
  '01': {
    title: 'Dilli Personified',
    tags: ['Book', 'Publication design', 'Editorial'],
    layout: 'split', // same format as the other two projects
    noRail: true,
    overviewFirst: true,
    overviewLabel: "What's in the book?",
    client: 'College project',
    year: '17th August - 18th September',
    yearLabel: 'Duration',
    tools: 'Adobe InDesign',
    role: 'Publication design, Editorial',
    roleLabel: 'Skill',
    typeNote: "Each font has been used to stay true to the personalities of the places. Like Trajan Pro 3 for Chandni Chowk and its old history. Avant Garde for Connaught Place and its timeless yet modern culture. Azo Sans for Hauz Khas's evolving, youthful and creative spirit.",
    paletteNotes: [ // under the Colour palette heading
      '#913931 for Chandni Chowk, because it is the colour of her history and her energy. It recalls the sandstone of the Red Fort at the head of her street, and the rich shades of the wedding lehengas and spices that fill her bazaars. It is warm and loud, just like her.',
      '#5D4A42 for Connaught Place, because it feels mature and understated. It brings to mind leather shoes, briefcases and a good cup of coffee, all part of his old-money charm. It is confident without trying too hard, and lets his white colonnades stand out.',
      '#757138 for Hauz Khas, because of the greenery of Deer Park, the lake and the trees around the ruins. It is earthy and calm like her quieter side, but also feels current and artsy, like the thrifted clothes and creative crowd in the village.',
      '#FBD506 on the cover ties the three together. It is cheerful and belongs to none of them alone, so it stands for Delhi as a whole.',
    ],
    reflection: [ // the last section
      'The challenge was making three very different characters belong to one book. I gave each chapter the same structure (introduction, timeline, navigation, fashion, food, architecture and a free page) and let the typography and colour change. The structure holds the book together, while Trajan Pro 3, ITC Avant Garde Gothic and Azo Sans give each neighbourhood its own voice. This taught me that consistency doesn\'t mean sameness.',
      'Balancing fact with imagination was harder than I expected. Each neighbourhood carries centuries of history, and it was tempting to include all of it. I had to keep asking whether a detail revealed something about the character or was just information. Some pages still feel text-heavy, and the small body copy asks a lot of the reader. With more time, I would edit harder, give the photographs more room and test printed spreads with readers. I would also proofread much earlier, because small errors pull the reader out of the story.',
      'The free pages are the part I value most. My Chandni Chowk may not be yours, and leaving space for readers to draw or collage their own turns the book from a statement into a conversation.',
    ],
    overviewText: [ // one string per paragraph
      'Each chapter introduces the character and traces their timeline, then explores how to navigate them, what they wear, what they eat and how they are built. It ends with a blank page, inviting readers to draw or collage their own version, because everyone meets a place differently.',
      'Chandni Chowk is a woman in her twenties who never sits still. Loud, generous and a little chaotic, she knows every gali, every bargain and every good thing to eat, and carries centuries of Mughal history with her.',
      'Connaught Place is a middle-aged gentleman with old-money charm. Polished, orderly and sociable, he wears his white colonnades like a well-cut suit, and is as comfortable in a heritage restaurant as at a chaat stall.',
      'Hauz Khas is a young woman who is effortlessly cool. By evening she is all cafés, boutiques and music; in her quieter moments she is the lake, the park and the Tughlaq-era ruins.',
    ],
    noText: true, // nothing below the spreads
    brief: 'Dilli Personified is a book that reimagines three of Delhi\'s most visited places as three distinct characters. Their streets, food, fashion, architecture and history become the traits that make up who they are.',
    imageDir: '/images/publication', // where this project's rows look for their files
    rows: [ // Dilli Personified: the two cover shots, the overview, the showreel, the book, then its type and colours
      ['spread-01.jpg', 'spread-02.jpg'],
      { overview: true },
      { video: '/video/dilli-showreel.mp4' }, // showreel: hard cuts through every spread
      { book: bookPages(), heading: 'Flip to see each spread' }, // turn the pages inside the mockup; after the last one it starts again at the contents
      { style: true },
      { credits: 'Pictures for the timelines, and some for what they wear, what they eat and their architecture, are from the internet. The images used for navigation were mapped by AI to match the style.\nThe others are by me.' },
      { reflection: true },
    ],
  },
  '02': {
    title: 'Film Making',
    hidden: true, // kept, but left off the home page and "Up next"; delete this line to show it again
    tags: ['Film', 'Production'],
    year: '21st September - 23rd October',
    yearLabel: 'Duration',
    client: 'A college assignment',
    brief: 'This is a group project, where we had to make 2 films, a documentary and a fictional film. We made a documentary on a popular Phool Mandi in Chhattarpur and a horror film written by us.',
    role: 'Script writing, direction, shooting',
    team: 'Raju Haldar, Aditi Sethi, Mudeeta Singh, Yana Jaiswal, Mansha Gogia, Rayhan Kumar',
    tools: 'After Effects, Premiere Pro',
    layout: 'split', // same pinned-side-panel format as Mercy in Her Wounds ('wide' = the older Gaston-style trial)
    video: '3EXVh2c_XQ0', // YouTube id (youtu.be/3EXVh2c_XQ0), shown in the first slot under the title
    video2: 'FtXsUB6CJi0', // YouTube id (youtu.be/FtXsUB6CJi0) for the second slot, after Background
    noRail: true, // no side list; the corner "Aaheli" opens the menu and Back sits under it
    noOverview: true, // each film has its own "About the film" under its video instead
    aboutFilm: 'Gudiya is a short horror film that we wrote ourselves. A young man on the run slips into a house with its door left open, and finds himself locked in. Dolls, strange phone calls and whispers from the drain slowly close in on him, until it is clear that the house was never a safe place to hide.',
    aboutFilm2: 'This documentary looks at the flower market in Chhattarpur, Delhi. It moves from stall to stall, through heaps of marigolds, roses and lotus buds, and listens to the people who sell, string and carry the flowers every day.',
    noBeforeAfter: true, // no before/after slider; a block for the final film instead
    emptyProcess: true, // keep the Process section empty for now
    reflectionsTitle: 'Reflection',
    reflections: [ // the last section, one string per paragraph
      'Writing Gudiya was harder than I thought it would be. Some scenes seemed really impactful when we wrote them, but it didn’t feel that way on camera, so we had to keep changing things.',
      'While directing, I learnt that it’s not enough to have an idea in my head. I had to explain it properly to my team since everyone’s understanding and vision was different, and also listen when they had a better one. While shooting, I started noticing small things like lighting and how long to hold a shot and it takes a lot of trial and error.',
      'The documentary at the Phool Mandi was completely different. We couldn’t tell anyone what to do or ask for a retake of real life, so we had to watch, wait and be ready to shoot. Even though we prepared a questionnaire, it didn’t work out since it felt monotonous and we had to go with the flow and talk to people like a conversation.',
    ],
    overviewFirst: true, // Project overview sits above the first video
    videoHeading: 'Gudiya: a fictional film',
    carousel: { // a swipeable row of stills under the first video (images in public/images/film)
      heading: 'Meet the cast',
      label: 'Stills from Gudiya introducing the cast',
      images: [ // stills from the Gudiya video at 4:50, 0:31, 0:30, 8:52, 2:13
        { src: '/images/film/cast-1.jpg', alt: 'Gudiya, still at 4:50', name: 'Rayhan Kumar', role: 'The intruder, main' },
        { src: '/images/film/cast-2.jpg', alt: 'Gudiya, still at 0:31', name: 'Mudeeta Singh', role: 'The witch, main' },
        { src: '/images/film/cast-3.jpg', alt: 'Gudiya, still at 0:30', name: 'Aditi Sethi', role: 'Witch\'s friend, cameo' },
        { src: '/images/film/cast-4.jpg', alt: 'Gudiya, still at 8:52', name: 'Raju Haldar', role: 'The next victim, cameo' },
        { src: '/images/film/cast-5.jpg', alt: 'Gudiya, still at 2:13', name: 'Our beloved dolls', role: 'Cameo' },
      ],
    },
    noStills: true, // no empty image placeholders under the script
    stills: { // endless banner of stills under the Phool Mandi film (public/images/phool); hover only pauses it
      heading: 'Film stills',
      label: 'Stills from Phool Mandi',
      images: [
        { src: '/images/phool/flowers-1.jpg', alt: 'Phool Mandi, flowers 1' },
        { src: '/images/phool/still-3.jpg', alt: 'Phool Mandi, still 3' },
        { src: '/images/phool/flowers-3.jpg', alt: 'Phool Mandi, flowers 3' },
        { src: '/images/phool/still-9.jpg', alt: 'Phool Mandi, a man carrying flowers on a scooter' },
        { src: '/images/phool/flowers-8.jpg', alt: 'Phool Mandi, flowers 8' },
        { src: '/images/phool/flowers-2.jpg', alt: 'Phool Mandi, flowers 2' },
        { src: '/images/phool/still-4.jpg', alt: 'Phool Mandi, still 4' },
        { src: '/images/phool/flowers-9.jpg', alt: 'Phool Mandi, flowers 9' },
        { src: '/images/phool/flowers-4.jpg', alt: 'Phool Mandi, flowers 4' },
        { src: '/images/phool/flowers-10.jpg', alt: 'Phool Mandi, flowers 10' },
        { src: '/images/phool/still-5.jpg', alt: 'Phool Mandi, still 5' },
        { src: '/images/phool/flowers-5.jpg', alt: 'Phool Mandi, flowers 5' },
        { src: '/images/phool/flowers-11.jpg', alt: 'Phool Mandi, flowers 11' },
        { src: '/images/phool/flowers-6.jpg', alt: 'Phool Mandi, flowers 6' },
        { src: '/images/phool/still-6.jpg', alt: 'Phool Mandi, still 6' },
        { src: '/images/phool/flowers-12.jpg', alt: 'Phool Mandi, flowers 12' },
        { src: '/images/phool/flowers-7.jpg', alt: 'Phool Mandi, flowers 7' },
        { src: '/images/phool/flowers-13.jpg', alt: 'Phool Mandi, flowers 13' },
      ],
    },
    video2Heading: "Phool Mandi: a documentary on Chhattarpur's Phool Mandi",
    problemsLabel: 'Script', // this section is called "Script" here
    script: { title: 'Stuck in the House', text: 'stuckInTheHouse', pdf: '/files/stuck-in-the-house-script.pdf', previews: ['/images/film/script-page-1.jpg', '/images/film/script-page-2.jpg'] }, // text: lib/stuckInTheHouse.json
    problemsIntro: '',
    problems: [],
    hideProcess: true,
    hideFinal: true,
  },
  '03': {
    title: 'Mercy in Her Wounds (Demo)',
    hidden: true, // kept, but left off the home page and "Up next"; delete this line to show it again
    overviewLabel: 'About the game',
    reflections: [ // the last section, one string per paragraph
      'Mercy in Her Wounds is a horror visual novel where dread builds slowly and choices carry weight. It follows Rehan, who is questioned about a night of fever, a strange alley and a woman who offered to cure him with her blood. Our goal was to make players feel his uncertainty, not just read about it.',
      'Design decisions were ours. We decided the story\'s direction, the mood and how each moment should feel. We chose a near-black palette with bone-cream text and rust red to suggest night, age and blood, and Courier Prime to make the dialogue feel like a recorded statement. We opened in an interrogation room so the player begins under pressure, then moves back into Rehan\'s memory.',
      'AI was our tool for execution. The character art and backgrounds were made with its help, guided by our direction. This helped us keep a consistent visual style, build the mood and shape one connected world, from the interrogation room to the alley. It also helped us write and edit code, build interactions, prepare builds and document the project.',
      'It did not decide what was right for the game. We reviewed each result, asked for changes and rejected what did not fit. For example, we tried centring the narration on screen, then moved it back to the bottom text box.',
      'What we learned is that AI works best with clear direction. Vague instructions gave results that missed the mood, while specific ones about colour, placement or timing got us much closer. It also could not replace our judgement, as many choices only became clear once we saw and played them.',
    ],
    finalText: 'Download and run the HTML file to experience the demo gameplay.',
    download: '/downloads/mercy-in-her-wounds-demo.zip', // the game and "How to play.txt"
    overviewText: 'Mercy in Her Wounds is a horror visual novel for players who enjoy dark mysteries and choices that matter. It opens in an interrogation room, where Rehan is made to recall a night of fever. Walking down a strange alley, haunted by a voice in his head, he finds a frail, fully covered woman who offers to cure him with her blood. Now she has vanished, and his questioners want to know where he met her. As Rehan leads them back, he is drawn into a secret that a powerful company will pay, or hurt, to keep buried. His choices decide what he uncovers and what becomes of her. It is a story where dread builds slowly and every decision carries weight.',
    client: 'College project',
    tags: ['Visual novel', 'UX design'],
    year: '26th October - 27th November',
    yearLabel: 'Duration',
    brief: 'This was a group project on UX design and we decided to make a visual novel game.',
    overviewFirst: true, // Project overview sits above the first image block
    hideBackgroundLabel: true, // the background text shows without its heading
    testingEmpty: true, // nothing under "Testing" for now
    // under Process > Exploration: only the versions where the game visibly changed, with the screens that changed.
    // [version number, name, [file suffix, what it shows]], files are public/images/mercy-versions/NN-suffix.jpg
    versions: [
      ['01', 'Masoodi Files: bedroom build', [['choices', 'dialogue choices'], ['scene', 'the lane']]],
      ['02', 'Masoodi Files: new detective art', [['choices', 'new detective art']]],
      ['03', 'Masoodi Files: last before rewrite', [['scene', 'new lane art']]],
      ['04', 'Mercy in Her Wounds: first pass', [['choices', 'new names and lines']]],
      ['06', 'Main preview v32', [['choices', 'both detectives'], ['scene', 'new lane art']]],
      ['07', 'Main 2', [['thermometer', 'the thermometer scene']]],
      ['08', 'Revised v7 story', [['opening', 'the black-screen opening'], ['choices', 'new replies']]],
      ['10', 'Dialogue updates', [['choices', 'new replies']]],
      ['11', 'Comic bubbles (current)', [['choices', 'new layout'], ['bubble', 'speech bubble']]],
    ],
    role: 'Visual direction, background and compose',
    team: 'Sharjeel Masoodi, Suhas Reddy',
    tools: 'Figma, Claude (to build and deploy), AI (to generate characters and backgrounds)',
    layout: 'split',
    firstImage: '/video/mercy-main-menu.mp4', // shown in the first image block
    showcase: '/video/mercy-menu-showcase.mp4', // plays in the block after "Project overview"
    noFinalMedia: true, // Final product is just the line and the download button
    problemsLabel: 'Expected results', // this section is called "Expected results" here instead of "Problem"
    problemsIntro: '', // no line under "Expected results"
    problems: [ // the numbered cards under "Expected results"
      { title: 'No generic dialogue boxes of a visual novel', text: 'Something different than the generic way of presenting dialogues.' },
      { title: 'Immersion without switching gameplay', text: 'Small Easter eggs for players to find to make the game more immersive without making a different style of gameplay.' },
      { title: 'An interactive timeline', text: 'To track your progress and choices and even go back to the previous lines to relive or choose a different route.' },
    ],
    hideResearch: true, // the process starts at the user flow
    // under Process > Exploration: the in-game UI screens, public/images/mercy-ui
    characters: MERCY_CHARACTERS,
    noStills: true, // no pair of pictures under the first video
    overviewAfterFirst: true, // Project overview follows the main-menu video
    flows: [ // between Research and Exploration: [heading, file in public/images/mercy-flow, image width, image height]
      ['User flow', 'user-flow', 2272, 5980],
    ],
    shortProcess: true, // the process stops at Exploration
    inspirations: [ // shown before Process: [subheading, [[picture, width, height, caption]]]
      ['What we avoided', [['avoid-1', 666, 485, 'Generic textbox (House of Fata Morgana)'], ['avoid-2', 692, 518, 'Covering screen (Saya no Uta)']]],
      ['What we were inspired by', [['inspired-1', 596, 336, 'Text bubble (House of Fata Morgana)']]],
    ],
    wireframe: '/images/mercy-story/wireframe.webp',
    wireframes: ['Main menu', 'Endings', 'Load case', 'Settings: text', 'Settings: audio', 'Settings: effects', 'Settings: content', 'Gameplay: narration', 'Gameplay: speech bubble', 'Pause menu', 'Save case', 'Memory', 'History log', 'Gameplay: choices', 'Gameplay: interview notes', 'Gameplay: timeline'], // from the FigJam wireframing board
    uiScreens: ['dialogue', 'pause menu', 'settings', 'notebook', 'choices', 'save and load'],
    storyboard: ['the suspect in the interrogation room', 'the officer across the table', 'a hand with a syringe in the bedroom', 'the hooded figure', 'the chalice', 'the choice to drink blood'], // rough frames from Figma
    problemsNoun: 'result', // pinned info panel on the left, the work scrolls on the right (the Bramble Jam / Kiln Studio style)
    noRail: true,
  },
  '04': {
    title: 'HOME 2 HOME',
    client: 'Personal project',
    yearLabel: 'Duration',
    year: '1 week',
    tags: ['UI/UX design', 'App design', 'Case study'],
    layout: 'split',
    noRail: true,
    brief: 'A UI/UX case study of a food app for home chefs, tiffin services and caterers.',
    role: 'UI/UX design',
    tools: 'Figma',
    caseStudy: true, // the body is components/Home2Home.js
    noText: true,
  },
  '05': {
    title: "Dooby's Care",
    reflection: [ // the last section
      'Dooby\'s Care taught me that a brand identity is a system of decisions, not a logo with decoration around it. The brief I worked with was a dog boarding business that should feel like a second home or playground for the dogs in its care.',
      'I anchored the identity in three words: friendly, calm and trustworthy. They became my test for every later choice. An owner leaving their dog behind is anxious, so the brand had to reassure before it entertained.',
      'My biggest challenge was consistency. Colours and typefaces shifted as I explored, and different pieces ended up reflecting different stages. I now understand why a brand should lock its core values before rolling out applications.',
    ],
    accent: '#1d1d1d', // colour of the title and section headings (not "Up next"): the brand green
    tags: ['Brand identity'],
    client: 'Dooby\'s Care',
    year: '4 days',
    yearLabel: 'Duration',
    tools: 'Adobe Illustrator, Figma',
    role: 'Brand visual design',
    brief: 'Dooby\'s Care is a dog boarding brand that feels like a second home and playground: safe, comfortable stays with individual attention, regular updates for owners, and its own range of food and grooming products.',
    layout: 'split',
    noRail: true,
    overviewFirst: true,
    overviewText: "Dooby's Care offers safe, comfortable dog boarding with individual attention for every guest. Owners receive regular updates, and dogs enjoy our own range of food and grooming products.",
    noText: true, // nothing below the pictures until the text is written
    rows: [ // media rows: one image = full width, two = side by side; a gap sits between rows (files in public/images/dooby)
      ['page-01.jpg'],
      { video: '/video/doobys-showreel.mp4' }, // showreel: the collar-tag clip, then the brand-usage images
      ['page-02.jpg'],
      { carousel: ['ear-swing-brown-on-green.gif', 'ear-swing-green-on-brown.gif', 'ear-swing-on-terracotta.gif', 'ear-swing-on-cream.gif'], heading: 'Animated Logo Variations', label: 'Animated logos' }, // a moving banner, no blur
      { label: 'Logo variations', grid: true, files: ['page-03.jpg', 'page-04.jpg', 'page-05.jpg', 'page-06.jpg'] }, // the four still logos, two by two like the round ones
      ['page-07.jpg', 'page-08.jpg'],
      { tone: true }, // tone of voice (components/ToneOfVoice.js)
      { label: 'Typography', text: 'Averia Libre has soft, slightly uneven edges, which gives headings a handmade warmth without losing clarity. Fredoka is round and open, so longer text stays friendly and easy to read on packaging, signs and screens.', files: ['page-09.jpg'] }, // a heading beside the image, one under the other
      { label: 'Brand colours', text: 'Terracotta carries the warmth of home and is the colour the brand is known by. Cream keeps the layouts soft and clean. Sage brings in the outdoors and play, and feels calm to a worried owner. Cocoa echoes a dog’s coat and gives text strong contrast.', swatches: [ // each block is real text on a colour; an inner array stacks blocks in one column
        { name: 'Terracotta', role: 'Primary', hex: '#913b23', fg: '#ffffff' },
        { name: 'Cream', role: 'Primary', hex: '#fffbf0', fg: '#913b23' },
        [{ name: 'Sage', role: 'Secondary', hex: '#b7d29f', fg: '#562e0a' }, { name: 'Cocoa', role: 'Secondary', hex: '#562e0a', fg: '#b7d29f' }],
      ] },
      { rules: true }, // clear space and things to avoid (components/BrandRules.js)
      { label: 'Brand usage', files: ['page-12.jpg'] },
      ['page-13.jpg', 'page-14.jpg'],
      ['packaging.jpg'],
      ['grooming.jpg'],
      { reflection: true },
    ],
    stillLabel: 'Image',
    noBeforeAfter: true,
    finalPlaceholder: 'Final screens',
  },
};

/* the projects that are listed on the site, in the order they appear */
const ORDER = ['04', '05', '01', '02', '03'];
export const SHOWN = Object.entries(PROJECTS)
  .filter(([, project]) => !project.hidden)
  .sort(([a], [b]) => ORDER.indexOf(a) - ORDER.indexOf(b));
