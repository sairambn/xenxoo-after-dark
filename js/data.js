/**
 * Xenzo 2.O — Central Fest Configuration & Official Master Data
 *
 * Updated from official proposal PDFs (NEURONEX 2027, Lester's Logic,
 * Website Duplication, PROMPT HEIST, Vice Trace), non-technical allocations,
 * designing team list, and handwritten Editing / Photography / Emcee sheet.
 */

export const FEST_CONFIG = {
  name: 'XENZO 2.O',
  tagline: 'Bring your game.',
  department: 'Department of AI and ML, Jeppiaar Engineering College',
  departmentShort: 'AI and ML, Jeppiaar Engineering College',
  timing: '9:00 AM to 12:30 PM',
  instagramUrl: 'https://www.instagram.com/aiml_jeppiaar/',
  instagramHandle: '@aiml_jeppiaar',
  developerUrl: 'https://bnsairam.vercel.app',
  developerLabel: 'bnsairam.vercel.app',
  date: '19 February 2027',
  venue: 'Jeppiaar Engineering College',
  registerBy: '',    // e.g. '15 February 2027'
  fee: '',           // To be announced
  prizePool: '',     // To be announced
  registrationEndpoint: '', // Optional fallback POST endpoint
};

/**
 * Firebase Firestore + Google Drive Auto-Save Configuration
 */
export const CLOUD_CONFIG = {
  firebase: {
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: '',
  },
  driveFolderId: '1G8RtOdj61oMaeLSF4fe9zaubhOAzLL9w',
  driveFolderUrl: 'https://drive.google.com/drive/folders/1G8RtOdj61oMaeLSF4fe9zaubhOAzLL9w',
  driveEndpoint: '', // Paste deployed Apps Script Web App /exec URL here
};

/** Verified 10-digit coordinator contact numbers from official proposal PDFs */
export const COORDINATOR_PHONES = {
  'Shunjay Kassi P R': '+91 70101 29092',
  'Gopika V': '+91 80151 09488',
  'Sayuri K': '+91 63793 38021',
  'Taufeeq M S': '+91 81228 44807',
  'Vinodhini S': '+91 75500 37027',
  'Agilan MU': '+91 72000 86072',
  'Sharat G': '+91 63749 83710',
  'Yukesh T': '+91 81480 39309',
  'Juanita Gloriosa J': '+91 73059 12788',
  'Balachandar S V': '+91 81222 90422',
  'Kevinidhaya K': '+91 93632 09119',
  'Dharshini S': '+91 70199 96190',
  'Harini M': '+91 93611 70840',
  'Dhinesh V': '+91 93601 22005',
  'Jeevesh K': '+91 77083 58118',
  'Kamalesh R': '+91 70104 86764',
  'Rohit Asva G': '+91 73586 44028',
};

export const TECHNICAL_EVENTS = [
  {
    id: 'paper',
    type: 'Technical',
    title: 'Paper Presentation',
    codename: 'NEURONEX 2027',
    subtitle: 'Where Innovation Meets Intelligence',
    description:
      'Present technical papers based on innovative ideas, research, AI, ML, Deep Learning, Data Science, or emerging technologies before a panel of judges.',
    date: '19 February 2027',
    time: '9:00 AM – 12:30 PM',
    venue: 'To be confirmed',
    teamSize: '2–3 members',
    duration: '8–10 min presentation + Q&A',
    jury: 'Yes',
    fee: 'To be decided',
    leads: ['Shunjay Kassi P R', 'Gopika V', 'Sayuri K', 'Taufeeq M S'],
    leadGroups: {
      'III Year': ['Shunjay Kassi P R', 'Gopika V'],
      'II Year': ['Sayuri K', 'Taufeeq M S'],
    },
    highlightsTitle: 'Topics & Domains',
    highlights: [
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'Data Science',
      'Emerging Technologies',
      'Any Engineering Domain',
    ],
    agenda: [
      ['9:00 AM – 9:15 AM', 'Registration and Participant Check-in'],
      ['9:15 AM – 9:30 AM', 'Welcome Address and Event Introduction'],
      ['9:30 AM – 11:45 AM', 'Technical Paper Presentations and Judges’ Interaction'],
      ['11:45 AM – 12:05 PM', 'Final Evaluation and Result Preparation'],
      ['12:05 PM – 12:20 PM', 'Winner and Runner-up Announcement'],
      ['12:20 PM – 12:30 PM', 'Prize Distribution and Vote of Thanks'],
    ],
    criteria: [
      ['Innovation and Originality', 'Uniqueness and creativity of the proposed idea'],
      ['Technical Knowledge', 'Understanding of the selected domain'],
      ['Research Quality', 'Depth and relevance of the research'],
      ['Methodology', 'Clarity of the proposed approach'],
      ['Presentation Skills', 'Communication, confidence, and clarity'],
      ['Q&A Performance', 'Ability to answer technical questions'],
    ],
    rules: [
      'Registration is mandatory for all participants.',
      'Each team must consist of 2–3 members.',
      'Submit your technical paper or presentation details before the specified deadline.',
      'All registered teams are eligible to participate; there is no competitive shortlisting.',
      'Participants must present using PowerPoint presentations.',
      'Each team is allotted 8–10 minutes for presentation, followed by a Q&A session.',
      'Plagiarism and misrepresentation of research work are strictly prohibited.',
      'Maintain professional conduct and follow coordinator instructions.',
      'The judges’ decision regarding results will be final.',
    ],
  },
  {
    id: 'chatbot',
    type: 'Technical',
    title: 'AI Chatbot',
    codename: "Lester's Logic",
    subtitle: 'AI Chatbot Challenge',
    description:
      'Build and demonstrate an AI-powered chatbot that handles live, unscripted queries accurately through a desk-to-desk demo and Q&A.',
    date: '19 February 2027',
    time: '9:00 AM – 12:30 PM',
    venue: 'To be confirmed',
    teamSize: 'Individual or up to 2 members',
    duration: 'Build slot + 5–7 min live demo & Q&A',
    jury: 'Yes',
    fee: 'To be decided',
    leads: ['Vinodhini S', 'Agilan MU', 'Sharat G', 'Yukesh T'],
    leadGroups: {
      'III Year': ['Vinodhini S', 'Agilan MU'],
      'II Year': ['Sharat G', 'Yukesh T'],
    },
    highlightsTitle: 'Format & Requirements',
    highlights: [
      'BYOD — bring your own laptops and chargers.',
      'Two phases: building/prep slot followed by desk-to-desk live demo.',
      'Any programming language, framework, API, or low-code/no-code platform allowed.',
      'Wi-Fi provided; keep a personal mobile hotspot as backup.',
      'Live unscripted testing including edge cases and unexpected prompts.',
    ],
    criteria: [
      ['Response relevance & accuracy', '30 marks'],
      ['Technical implementation', '25 marks'],
      ['User experience & interface', '20 marks'],
      ['Creativity & use case', '15 marks'],
      ['Live demo & Q&A', '10 marks'],
    ],
    rules: [
      'Participants may compete individually or in teams of up to 2 members.',
      'Bring your own laptop and charger ready to build and demo.',
      'Teams must be able to explain their architecture, prompts, and logic clearly.',
      'Pre-built templates or direct plagiarism without meaningful customization lead to disqualification.',
      'Respectful behavior and time limits must be maintained.',
      'The judges’ decision is final and binding.',
    ],
  },
  {
    id: 'website',
    type: 'Technical',
    title: 'Website Duplication',
    codename: 'Rebuild the City',
    subtitle: 'Mission: Rebuild the City',
    description:
      'Recreate a reference website’s design, layout, colour, spacing, and typography using HTML and CSS across three progressive rounds.',
    date: '19 February 2027',
    time: '9:00 AM – 12:30 PM',
    venue: 'To be confirmed',
    teamSize: 'Individual',
    duration: '3 rounds (3.5 hours window)',
    jury: 'Yes',
    fee: 'To be decided',
    leads: ['Juanita Gloriosa J', 'Balachandar S V', 'Kevinidhaya K'],
    leadGroups: {
      'III Year': ['Juanita Gloriosa J', 'Balachandar S V'],
      'II Year': ['Kevinidhaya K'],
    },
    agenda: [
      ['9:00 AM – 9:15 AM', 'Registration and Participant Check-in'],
      ['9:15 AM – 9:30 AM', 'Welcome Address and Event Introduction'],
      ['9:30 AM – 10:15 AM', 'Round 1 — HTML and CSS Quiz'],
      ['10:15 AM – 10:25 AM', 'Evaluation and Shortlisting'],
      ['10:25 AM – 11:15 AM', 'Round 2 — Fix the Layout'],
      ['11:15 AM – 11:25 AM', 'Evaluation and Shortlisting'],
      ['11:25 AM – 12:10 PM', 'Round 3 — Website Duplication'],
      ['12:10 PM – 12:20 PM', 'Final Evaluation and Result Announcement'],
      ['12:20 PM – 12:30 PM', 'Prize Distribution and Vote of Thanks'],
    ],
    criteria: [
      ['Design accuracy (colours, fonts & images)', '30 marks'],
      ['Layout and alignment', '30 marks'],
      ['Responsiveness', '20 marks'],
      ['Code quality', '10 marks'],
      ['Completion within time', '10 marks'],
    ],
    rules: [
      'Participation is individual.',
      'HTML and CSS are required; JavaScript is optional.',
      'AI tools, website copiers, and copying source code from the reference are not allowed.',
      'Ready-made templates are not allowed.',
      'Each participant submits one project folder before time ends.',
      'The work is strictly for this competition and must not be published as the original site.',
      'The judges’ decision is final.',
    ],
  },
  {
    id: 'prompt',
    type: 'Technical',
    title: 'Prompt Engineering',
    codename: 'PROMPT HEIST',
    subtitle: 'Think it, prompt it, crack it',
    description:
      'Test prompt crafting, debugging, and teamwork across three rounds — culminating in a blind verbal recreation challenge with AI image generation.',
    date: '19 February 2027',
    time: '9:00 AM – 12:30 PM',
    venue: 'AIML Coding Lab, MBA Block, First Floor, JEC',
    teamSize: '2 members',
    duration: '3 rounds (9:00 AM – 12:30 PM)',
    jury: 'No',
    fee: 'To be announced',
    leads: ['Dhinesh V', 'Harini M', 'Dharshini S'],
    leadGroups: {
      'III Year': ['Dhinesh V', 'Harini M'],
      'II Year': ['Dharshini S'],
    },
    highlightsTitle: 'Rounds',
    highlights: [
      'Round 1 — Prompt Quiz: 15–30 questions on Prompt Engineering, AI, and tools.',
      'Round 2 — Fix the Error: Diagnose faulty prompts and rewrite them cleanly.',
      'Round 3 — Prompt Detective: One member describes the reference image verbally; both build the prompt to recreate it.',
    ],
    agenda: [
      ['9:00 AM – 9:15 AM', 'Registration and Participant Check-in'],
      ['9:15 AM – 9:30 AM', 'Welcome Address and Event Introduction'],
      ['9:30 AM – 10:15 AM', 'Round 1 — Prompt Quiz'],
      ['10:15 AM – 10:25 AM', 'Evaluation and Shortlisting'],
      ['10:25 AM – 11:15 AM', 'Round 2 — Fix the Error'],
      ['11:15 AM – 11:25 AM', 'Evaluation and Shortlisting'],
      ['11:25 AM – 12:10 PM', 'Round 3 — Prompt Detective'],
      ['12:10 PM – 12:20 PM', 'Final Evaluation and Result Announcement'],
      ['12:20 PM – 12:30 PM', 'Prize Distribution and Vote of Thanks'],
    ],
    rules: [
      'Registration is mandatory for all participants.',
      'Each team consists of 2 members.',
      'Report to the venue on time and strictly follow round time limits.',
      'In Round 3, only one member may view the reference image — showing, photographing, or displaying it is prohibited.',
      'Use only the designated AI tools provided for the event.',
      'Do not share answers or assist other teams.',
      'The organisers’ decision regarding results will be final.',
    ],
  },
  {
    id: 'reverse',
    type: 'Technical',
    title: 'Reverse Engineering',
    codename: 'Vice Trace',
    subtitle: 'Reverse Engineering Session',
    description:
      'Investigate a live web application using Inspect Element, Console, and Network tabs to uncover hidden messages, client-side logic, and secret flags.',
    date: '19 February 2027',
    time: '10:00 AM – 11:00 AM',
    venue: 'AIML Coding Lab, MBA Block, First Floor, JEC',
    teamSize: '1–3 members per team',
    duration: '60 minutes',
    jury: 'No',
    fee: 'Yet to be decided',
    leads: ['Jeevesh K', 'Rohit Asva G', 'Kamalesh R'],
    leadGroups: {
      'III Year': ['Jeevesh K', 'Rohit Asva G'],
      'II Year': ['Kamalesh R'],
    },
    highlightsTitle: 'Objectives',
    highlights: [
      'Develop practical web application investigation skills.',
      'Use browser Developer Tools (Elements, Console, Network) to inspect hidden logic.',
      'Sharpen analytical thinking and problem-solving speed.',
    ],
    agenda: [
      ['00 – 10 min', 'Introduction'],
      ['10 – 55 min', 'Challenge Session (45 minutes)'],
      ['55 – 60 min', 'Result Announcement'],
    ],
    rules: [
      'Complete registration before attending the event.',
      'Each team consists of 1–3 members.',
      'Participants may use any IDE or AI tools of their choice.',
      'Pre-built websites, ready-made projects, and templates are not permitted.',
      'Evaluation is based on criteria and completion time.',
      'All submissions must be completed within the allotted 60 minutes.',
      'Sharing solutions or files between teams is strictly prohibited.',
      'Any malpractice or misconduct may lead to disqualification.',
      'The organisers’ decision regarding evaluation and results is binding.',
    ],
  },
];

export const NON_TECHNICAL_EVENTS = [
  {
    id: 'movie',
    type: 'Non-Technical',
    title: 'Movie Quiz',
    subtitle: 'GTA-Themed Film & Pop-Culture Quiz',
    description:
      'A fun-filled quiz testing film and GTA knowledge across emoji, dialogue, blurred image, BGM, and character rounds.',
    date: '19 February 2027',
    time: '9:00 AM – 12:30 PM',
    venue: 'To be confirmed',
    leads: ['Manisha L', 'Janani G D', 'Sanjay S', 'Yuvasri R'],
    leadGroups: {
      'III Year': ['Manisha L', 'Janani G D'],
      'II Year': ['Sanjay S', 'Yuvasri R'],
    },
    highlightsTitle: 'Possible Rounds',
    highlights: [
      'Guess the movie from emojis.',
      'Identify the movie through dialogues.',
      'Guess the movie from a blurred image.',
      'Identify the movie from background music.',
      'Guess the actor, character, or GTA universe element.',
    ],
  },
  {
    id: 'talent',
    type: 'Non-Technical',
    title: 'Talent Show',
    subtitle: 'Stage Spotlight',
    description:
      'A platform to showcase your unique talents and creativity — sing, dance, act, or own the stage.',
    date: '19 February 2027',
    time: '9:00 AM – 12:30 PM',
    venue: 'To be confirmed',
    leads: ['Savitha V', 'Malvina A', 'Priya', 'Elakiyaa S', 'Kishore N'],
    leadGroups: {
      'III Year': ['Savitha V', 'Malvina A', 'Priya'],
      'II Year': ['Elakiyaa S', 'Kishore N'],
    },
    highlightsTitle: 'Categories',
    highlights: ['Singing', 'Dancing', 'Acting & Stage Performance'],
  },
  {
    id: 'buzzer',
    type: 'Non-Technical',
    title: 'Buzzer to Buzzer',
    subtitle: 'Rapid-Fire Speed Challenge',
    description:
      'Complete quick-thinking rapid-fire challenges before the timer hits zero — fastest correct completion takes the win.',
    date: '19 February 2027',
    time: '9:00 AM – 12:30 PM',
    venue: 'To be confirmed',
    leads: ['Rakshana Ramya S C', 'Sivadharshani S', 'Berin M'],
    leadGroups: {
      'III Year': ['Rakshana Ramya S C', 'Sivadharshani S'],
      'II Year': ['Berin M'],
    },
    rules: [
      'Every challenge runs against a fixed time limit.',
      'Participants who fail to finish within the timer are eliminated.',
      'When multiple participants finish, the shortest completion time wins.',
      'Includes GTA-inspired rapid-fire rounds (characters, vehicles, locations, missions).',
    ],
  },
  {
    id: 'top10',
    type: 'Non-Technical',
    title: 'Guess the Top 10 Challenge',
    subtitle: 'Rankings & Trivia',
    description:
      'Given a category or clue, predict the correct Top 10 rankings across movies, games, actors, and GTA classics.',
    date: '19 February 2027',
    time: '9:00 AM – 12:30 PM',
    venue: 'To be confirmed',
    leads: ['Barath V', 'Saran V', 'Shiva Sankar Jena'],
    leadGroups: {
      'III Year': ['Barath V', 'Saran V'],
      'II Year': ['Shiva Sankar Jena'],
    },
    highlightsTitle: 'Example Categories',
    highlights: [
      'Top 10 most popular movies & famous actors.',
      'Top 10 video games & fictional characters.',
      'Top 10 GTA characters, vehicles, locations & missions.',
    ],
  },
  {
    id: 'carrom',
    type: 'Non-Technical',
    title: 'Carrom',
    subtitle: 'Indoor Knockout Showdown',
    description:
      'A competitive indoor carrom tournament testing precision, pocket accuracy, and knockout strategy.',
    date: '19 February 2027',
    time: '9:00 AM – 12:30 PM',
    venue: 'To be confirmed',
    leads: ['Ashwin S', 'Ruthra S', 'Sivasam M', 'Dharanidharan R'],
    leadGroups: {
      'III Year': ['Ashwin S', 'Ruthra S', 'Sivasam M'],
      'II Year': ['Dharanidharan R'],
    },
  },
  {
    id: 'chess',
    type: 'Non-Technical',
    title: 'Chess',
    subtitle: 'Strategy Board Battle',
    description:
      'Classic board battle decided by logical thinking, planning, patience, and sharp endgame decisions.',
    date: '19 February 2027',
    time: '9:00 AM – 12:30 PM',
    venue: 'To be confirmed',
    leads: ['Asir Sharon VD', 'Deepika G', 'Karthikeyan Y', 'Hrishikesh M'],
    leadGroups: {
      'III Year': ['Asir Sharon VD', 'Deepika G', 'Karthikeyan Y'],
      'II Year': ['Hrishikesh M'],
    },
  },
  {
    id: 'mehandi',
    type: 'Non-Technical',
    title: 'Mehandi',
    subtitle: 'Creative Design Competition',
    description:
      'Showcase artistry and intricate original mehendi designs — with optional GTA-inspired motifs — within the time limit.',
    date: '19 February 2027',
    time: '9:00 AM – 12:30 PM',
    venue: 'To be confirmed',
    leads: ['Rithika J', 'Dhivyadharshini L'],
    leadGroups: {
      'III Year': ['Rithika J'],
      'II Year': ['Dhivyadharshini L'],
    },
  },
];

export const ALL_EVENTS = [...TECHNICAL_EVENTS, ...NON_TECHNICAL_EVENTS];

export const CREW_TEAMS = [
  {
    name: 'Designing Team',
    members: [
      'Jeevesh K (Website)',
      'Juanita Gloriosa J (Brochure, AI Chatbot & Mehendi posters)',
      'Rakshana Ramya S C (Buzzer to Buzzer poster)',
      'Vinodhini S (Souvenir / Magazine)',
      'Saran V (Movie Quiz poster)',
      'Shamrin S (Talent Show poster)',
      'Giridharan M (Guess the Top 10 poster)',
      'Shiva Sankar Jena (Reveal & Website Duplication posters)',
      'Vivekanandaa Santhanam (Carrom poster)',
      'Sharat G (Chess & Reverse Engineering posters)',
      'Taufeeq M S (Winner, Runner & Participation certificates)',
      'Logith Priyan T (Organizers certificates)',
      'Siva Bharathi M (Common event poster)',
      'Dharshini S (Prompt Engineering poster)',
      'Sayuri K (Paper Presentation poster)',
    ],
  },
  {
    name: 'Registration Team',
    members: ['Sameeha A', 'Merlin Devi C', 'Karthikeyan C', 'Sujitha R'],
  },
  {
    name: 'Decoration Team',
    members: [
      'Ashmita E',
      'Deepika G',
      'Mohanapriya Srinivasan',
      'Merlin Devi C',
      'Manisha L',
      'Sivadharshani S',
      'Shunjay Kassi P R',
      'Saran V',
      'Siva Bharathi M',
      'Muthu Bharathi M',
      'Nissi Varshitha S',
      'Tanu Shri R',
      'Elakiyaa S',
    ],
  },
  {
    name: 'Sponsor Team',
    members: ['Ruthra S', 'Malvina A', 'Barath V', 'Hrishikesh M'],
  },
  {
    name: 'Editing & IG Posting',
    members: [
      'Jijin Vince S A',
      'Juanita Gloriosa J',
      'Rithika J',
      'Ashwin S',
      'Balaji P',
      'Gowtham V',
      'Yukesh T',
    ],
  },
  {
    name: 'Photography',
    members: ['Jones Oswin M', 'Ashwin S', 'Gowtham V', 'Balaji P'],
  },
  {
    name: 'Emcee',
    members: ['Janani G D', 'Harini M', 'Tanu Shri R', 'Siva Bharathi M'],
  },
];

export const SCHEDULE = [
  {
    time: '09:00 AM',
    title: 'Registration & Check-in',
    note: 'Doors open, team verification, and welcome briefing.',
  },
  {
    time: '09:30 AM',
    title: 'Round 1 & Main Events Begin',
    note: 'NEURONEX, PROMPT HEIST, Website Duplication, Lester’s Logic & Culture events.',
  },
  {
    time: '10:00 AM',
    title: 'Vice Trace (Reverse Engineering)',
    note: '60-minute DevTools investigation session in AIML Coding Lab, MBA Block.',
  },
  {
    time: '12:05 PM',
    title: 'Results & Prize Distribution',
    note: 'Winner & runner-up announcements and vote of thanks.',
  },
];

export const PHOTO_MAP = {
  'Ashmita E': 'ashmita',
  'Giridharan M': 'giridharan',
  'Gowtham V': 'gowtham',
  'Jijin Vince S A': 'jijin',
  'Karthikeyan C': 'karthikeyan-c',
  'Merlin Devi C': 'merlin',
  'Rithika J': 'rithika',
  'Sameeha A': 'sameeha',
  'Saran V': 'saran',
  'Sharat G': 'sharat',
  'Shunjay Kassi P R': 'shunjay',
  'Shiva Sankar Jena': 'shiva',
  'Asir Sharon VD': 'asr-sharan',
  'Agilan MU': 'agilan',
  'Dharshini S': 'dharshini',
  'Dhinesh V': 'dhinesh',
  'Dhivyadharshini L': 'divya',
  'Gopika V': 'gopika',
  'Harini M': 'harini',
  'Janani G D': 'janani',
  'Logith Priyan T': 'logith',
  'Manisha L': 'manisha',
  'Kevinidhaya K': 'kevin',
  'Mohanapriya Srinivasan': 'mohana-priya',
  'Sanjay S': 'sanjay',
  'Savitha V': 'savitha',
  'Sayuri K': 'sayuri',
  'Sujitha R': 'sujitha',
  'Taufeeq M S': 'taufeeq',
  'Vinodhini S': 'vinodhini',
  'Vivekanandaa Santhanam': 'vivek',
  'Yukesh T': 'yukesh',
  'Yuvasri R': 'yuvesri',
};

export const EXTRA_CREW = [
  ['Berin M', 'berin'],
  ['Hareez Ahamed Z', 'hareez'],
  ['Karthikeyan Y', 'karthikeyan-y'],
  ['Kishore N', 'kishore'],
  ['Shamrin S', 'shamrin'],
];

export const MAP_PINS = {
  paper: { x: 18, y: 22, icon: 'fileText', short: 'Paper Presentation' },
  chatbot: { x: 32, y: 36, icon: 'bot', short: 'AI Chatbot' },
  website: { x: 16, y: 55, icon: 'copy', short: 'Website Duplication' },
  prompt: { x: 34, y: 71, icon: 'sparkles', short: 'Prompt Engineering' },
  reverse: { x: 18, y: 84, icon: 'bug', short: 'Vice Trace' },
  movie: { x: 54, y: 18, icon: 'clapperboard', short: 'Movie Quiz' },
  talent: { x: 72, y: 29, icon: 'micVocal', short: 'Talent Show' },
  buzzer: { x: 55, y: 46, icon: 'bellRing', short: 'Buzzer to Buzzer' },
  top10: { x: 73, y: 58, icon: 'listOrdered', short: 'Guess the Top 10' },
  carrom: { x: 57, y: 72, icon: 'circle-dot', short: 'Carrom' },
  chess: { x: 43, y: 86, icon: 'crown', short: 'Chess' },
  mehandi: { x: 72, y: 82, icon: 'flower2', short: 'Mehandi' },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'events', label: 'Missions' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'crew', label: 'Crew' },
];

export function getFaqs() {
  const tba = 'To be announced';
  return [
    ['Who can take part?', 'The fest is open to all departments.'],
    [
      'When and where is it?',
      `Date: ${FEST_CONFIG.date || tba}. Time: ${FEST_CONFIG.timing}. Venue: ${FEST_CONFIG.venue || tba}.`,
    ],
    ['What does it cost?', `Entry fee: ${FEST_CONFIG.fee || tba}.`],
    ['Where are the rules?', 'Full rules, agendas, team sizes, and marking criteria are on each event’s page.'],
    ['Who do I ask about an event?', 'Each event page lists its III Year and II Year coordinators with contact numbers where confirmed.'],
  ];
}

export function getFactRows() {
  const entries = [
    ['Date', FEST_CONFIG.date],
    ['Venue', FEST_CONFIG.venue],
    ['Register by', FEST_CONFIG.registerBy],
    ['Fee', FEST_CONFIG.fee],
    ['Prize pool', FEST_CONFIG.prizePool],
  ];
  return {
    announced: entries.filter(([, val]) => Boolean(val)),
    pending: entries.filter(([, val]) => !val).map(([label]) => label.toLowerCase()),
  };
}

export const assetUrl = (path) => `./${path}`;
export const thumbUrl = (file) => assetUrl(`thumb/${file}.webp`);
export const crewUrl = (file) => assetUrl(`crew/${file}.webp`);
export const artUrl = (name) => assetUrl(`art/${name}.webp`);

export const cleanName = (raw) => raw.replace(/\s*\(.*\)\s*$/, '').trim();

export const PHOTO_CREW = [...Object.entries(PHOTO_MAP), ...EXTRA_CREW].sort((a, b) =>
  a[0].localeCompare(b[0])
);

export const ALL_CREW_NAMES_NO_PHOTO = [
  ...new Set(
    [
      ...CREW_TEAMS.flatMap((team) => team.members),
      ...ALL_EVENTS.flatMap((ev) => ev.leads),
    ].map(cleanName)
  ),
]
  .filter((name) => !PHOTO_CREW.some(([existing]) => cleanName(existing) === name))
  .sort((a, b) => a.localeCompare(b));

export const EVERYONE_CREW = [
  ...PHOTO_CREW,
  ...ALL_CREW_NAMES_NO_PHOTO.map((name) => [name, undefined]),
];

export function getCrewRole(rawName) {
  const name = cleanName(rawName);
  const leadEvent = ALL_EVENTS.find((ev) => ev.leads.some((lead) => cleanName(lead) === name));
  if (leadEvent) return { lead: true, text: leadEvent.title };
  const team = CREW_TEAMS.find((t) => t.members.some((m) => cleanName(m) === name));
  return { lead: false, text: team ? team.name : 'Crew' };
}

export function getCrewDetails(rawName) {
  const name = cleanName(rawName);
  const leads = ALL_EVENTS.filter((ev) => ev.leads.some((lead) => cleanName(lead) === name));
  const teams = CREW_TEAMS.filter((t) => t.members.some((m) => cleanName(m) === name));
  const designEntry = CREW_TEAMS.find((t) => t.name === 'Designing Team')?.members.find(
    (m) => cleanName(m) === name
  );
  const designTask = designEntry?.match(/\((.*)\)/)?.[1] || '';
  return { leads, teams, designTask };
}

export function getCrewSortRank([name, file]) {
  return (file ? 0 : 2) + (getCrewRole(name).lead ? 0 : 1);
}

export function getEventIndexLabel(eventId) {
  const idx = ALL_EVENTS.findIndex((ev) => ev.id === eventId);
  return String(idx + 1).padStart(2, '0');
}
