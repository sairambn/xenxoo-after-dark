/**
 * Xenzo 2.O — Central Fest Configuration & Data
 *
 * To go live with final fest details, update `FEST_CONFIG` below.
 * Setting `registrationEndpoint` to a POST URL (e.g., Formspree or your API)
 * automatically enables live form submissions on the Register page.
 */

export const FEST_CONFIG = {
  name: 'XENZO 2.O',
  tagline: 'Bring your game.',
  department: 'Department of AI and ML, Jeppiaar Engineering College',
  departmentShort: 'AI and ML, Jeppiaar Engineering College',
  timing: '9:30 AM to 1:30 PM',
  instagramUrl: 'https://www.instagram.com/aiml_jeppiaar/',
  instagramHandle: '@aiml_jeppiaar',
  developerUrl: 'https://bnsairam.vercel.app',
  developerLabel: 'bnsairam.vercel.app',
  date: '',          // e.g. '14 February 2027'
  venue: '',         // e.g. 'Main Auditorium, Jeppiaar Engineering College'
  registerBy: '',    // e.g. '10 February 2027'
  fee: '',           // e.g. '₹150 per team'
  prizePool: '',     // e.g. '₹25,000'
  registrationEndpoint: '', // Optional fallback POST endpoint
};

/**
 * Firebase Firestore + Google Drive Auto-Save Configuration
 *
 * - Paste your Firebase Web App config below to enable Cloud Firestore sync.
 * - Deploy `apps-script/Code.gs` as a Web App and paste its URL into
 *   `driveEndpoint` to auto-upload every 1080×1920 Story PNG pass into the
 *   Google Drive folder below + log it to Google Sheets.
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
  driveEndpoint: '', // e.g. 'https://script.google.com/macros/s/XXXX/exec'
};

export const TECHNICAL_EVENTS = [
  {
    id: 'paper',
    type: 'Technical',
    title: 'Paper Presentation',
    description: 'Present research, ideas and technical papers. Clarity, depth and delivery decide the winner.',
    leads: ['Shunjay Kassi P R', 'Gopika V', 'Sayuri K', 'Taufeeq M S'],
  },
  {
    id: 'chatbot',
    type: 'Technical',
    title: 'AI Chatbot',
    description: 'Build and demonstrate intelligent chatbots. Creativity + working prototype wins.',
    leads: ['Vinodhini S', 'Agilan MU', 'Kamalesh R', 'Yukesh T'],
  },
  {
    id: 'website',
    type: 'Technical',
    title: 'Website Duplication',
    description: 'Recreate a given website with pixel-level accuracy and clean code under time pressure.',
    leads: ['Juanita Gloriosa J', 'Balachandar S V', 'Kevinidhaya K'],
  },
  {
    id: 'prompt',
    type: 'Technical',
    title: 'Prompt Engineering',
    description: 'Craft the most effective prompts. Precision and creative control of AI models are key.',
    leads: ['Dhinesh V', 'Rohit Asva G', 'Dharshini S'],
  },
  {
    id: 'debug',
    type: 'Technical',
    title: 'Error Debugging & Solve the Code',
    description: 'Find the bugs, fix the logic and make the code run. Speed + correctness matter.',
    leads: ['Jeevesh K', 'Harini M', 'Sharat G'],
  },
];

export const NON_TECHNICAL_EVENTS = [
  {
    id: 'movie',
    type: 'Non-Technical',
    title: 'Movie Quiz',
    description: 'Test your film knowledge across languages and eras. Fastest correct answers win.',
    leads: ['Manisha L', 'Janani G D', 'Sanjay S', 'Yuvasri R'],
  },
  {
    id: 'talent',
    type: 'Non-Technical',
    title: 'Talent Show',
    description: 'Sing, dance, act or perform. Stage is yours — originality and stage presence win.',
    leads: ['Savitha V', 'Malvina A', 'Elakiyaa S', 'Jeffrey Gonsalves E'],
  },
  {
    id: 'buzzer',
    type: 'Non-Technical',
    title: 'Buzzer to Buzzer',
    description: 'Rapid-fire buzzer round. Knowledge, speed and nerves under pressure.',
    leads: ['Rakshana Ramya S C', 'Sivadharshani S'],
  },
  {
    id: 'top10',
    type: 'Non-Technical',
    title: 'Guess the Top 10 Challenge',
    description: 'Predict the rankings. Strategy and general awareness decide the top.',
    leads: ['Barath V', 'Saran V', 'Shiva Sankar Jena'],
  },
  {
    id: 'carrom',
    type: 'Non-Technical',
    title: 'Carrom',
    description: 'A classic tabletop game of skill, aim and strategy. Bring your best shots to the board.',
    leads: ['Ruthra S'],
  },
  {
    id: 'chess',
    type: 'Non-Technical',
    title: 'Chess',
    description: 'Classic board battle. Strategy, patience and endgame precision.',
    leads: ['Asir Sharon VD', 'Deepika G', 'Hrishikesh M'],
  },
  {
    id: 'mehandi',
    type: 'Non-Technical',
    title: 'Mehandi',
    description: 'Intricate designs and creative patterns. Artistry under time limit.',
    leads: ['Rithika J', 'Dhivyadharshini L'],
  },
];

export const ALL_EVENTS = [...TECHNICAL_EVENTS, ...NON_TECHNICAL_EVENTS];

export const CREW_TEAMS = [
  {
    name: 'Designing Team',
    members: [
      'Jeevesh K (Poster Design)',
      'Juanita Gloriosa J',
      'Rakshana Ramya S C',
      'Vinodhini S',
      'Saran V',
      'Giridharan M',
      'Kamalesh R (Website)',
      'Vivekanandaa Santhanam',
      'Sharat G',
      'Taufeeq M S',
      'Logith Priyan T',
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
      'Balaji P',
      'Gowtham V',
      'Yukesh T',
    ],
  },
  {
    name: 'Photography',
    members: ['Jones Oswin M', 'Gowtham V', 'Balaji P'],
  },
  {
    name: 'Emcee',
    members: ['Janani G D', 'Harini M', 'Tanu Shri R', 'Siva Bharathi M'],
  },
];

export const SCHEDULE = [
  {
    time: '09:30 AM',
    title: 'Registration & Inauguration',
    note: 'The fest begins — check in, collect your details, and kick off the day.',
  },
  {
    time: 'In between',
    title: 'Technical & Non-Technical Events',
    note: 'All twelve missions running across Code District and Culture Coast.',
  },
  {
    time: '01:30 PM',
    title: 'Event closes',
    note: 'Wrap-up of our 9:30 AM to 1:30 PM fest window.',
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
  debug: { x: 18, y: 84, icon: 'bug', short: 'Debugging' },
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
      `Time: ${FEST_CONFIG.timing}. Date: ${FEST_CONFIG.date || tba}. Venue: ${FEST_CONFIG.venue || tba}.`,
    ],
    ['What does it cost?', `Entry fee: ${FEST_CONFIG.fee || tba}.`],
    ['Where are the rules?', 'Rules, team sizes and durations will be published on each event’s page.'],
    ['Who do I ask about an event?', 'Each event page lists its coordinators.'],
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

// Keep role labels in parentheses (for example, "(Poster Design)" and "(Website)")
// for display, while using cleanName only for matching/deduplication.
const ALL_CREW_NAMES_WITH_LABELS = [
  ...CREW_TEAMS.flatMap((team) => team.members),
  ...ALL_EVENTS.flatMap((ev) => ev.leads),
];

// Keep the first (team) display label when an event lead has the same person.
const UNIQUE_CREW_NAMES_WITH_LABELS = [...ALL_CREW_NAMES_WITH_LABELS.reduce((unique, name) => {
  const key = cleanName(name);
  if (!unique.has(key)) unique.set(key, name);
  return unique;
}, new Map()).values()];

export const ALL_CREW_NAMES_NO_PHOTO = UNIQUE_CREW_NAMES_WITH_LABELS
  .filter((name) => !PHOTO_CREW.some(([existing]) => cleanName(existing) === cleanName(name)))
  .sort((a, b) => a.localeCompare(b));

export const EVERYONE_CREW = [
  ...PHOTO_CREW,
  ...ALL_CREW_NAMES_NO_PHOTO.map((name) => [name, undefined]),
];

export function getCrewRole(rawName) {
  const name = cleanName(rawName);
  // Explicit portfolio roles take priority over event coordinator roles.
  if (name === 'Jeevesh K') return { lead: true, text: 'Poster Design' };
  const leadEvent = ALL_EVENTS.find((ev) => ev.leads.some((lead) => cleanName(lead) === name));
  if (leadEvent) return { lead: true, text: leadEvent.title };
  const team = CREW_TEAMS.find((t) => t.members.some((m) => cleanName(m) === name));
  return { lead: false, text: team ? team.name : 'Crew' };
}

export function getCrewDetails(rawName) {
  const name = cleanName(rawName);
  const leads = ALL_EVENTS.filter((ev) => ev.leads.some((lead) => cleanName(lead) === name));
  const teams = CREW_TEAMS.filter((t) => t.members.some((m) => cleanName(m) === name));
  return { leads, teams };
}

export function getCrewSortRank([name, file]) {
  return (file ? 0 : 2) + (getCrewRole(name).lead ? 0 : 1);
}

export function getEventIndexLabel(eventId) {
  const idx = ALL_EVENTS.findIndex((ev) => ev.id === eventId);
  return String(idx + 1).padStart(2, '0');
}
