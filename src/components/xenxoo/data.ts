export type EventType = "Technical" | "Non-Technical";

export type EventItem = {
  id: string;
  type: EventType;
  title: string;
  description: string;
  leads: string[];
};

export const technicalEvents: EventItem[] = [
  {
    id: "paper",
    type: "Technical",
    title: "Paper Presentation",
    description:
      "Present research, ideas and technical papers. Clarity, depth and delivery decide the winner.",
    leads: ["Shunjay Kassi P R", "Gopika V", "Sayuri K", "Taufeeq M S"],
  },
  {
    id: "chatbot",
    type: "Technical",
    title: "AI Chatbot",
    description: "Build and demonstrate intelligent chatbots. Creativity + working prototype wins.",
    leads: ["Vinodhini S", "Agilan MU", "Kamalesh R", "Yukesh T"],
  },
  {
    id: "website",
    type: "Technical",
    title: "Website Duplication",
    description:
      "Recreate a given website with pixel-level accuracy and clean code under time pressure.",
    leads: ["Juanita Gloriosa J", "Balachandar S V", "Kevinidhaya K"],
  },
  {
    id: "prompt",
    type: "Technical",
    title: "Prompt Engineering",
    description:
      "Craft the most effective prompts. Precision and creative control of AI models are key.",
    leads: ["Dhinesh V", "Rohit Asva G", "Dharshini S"],
  },
  {
    id: "debug",
    type: "Technical",
    title: "Error Debugging & Solve the Code",
    description: "Find the bugs, fix the logic and make the code run. Speed + correctness matter.",
    leads: ["Jeevesh K", "Harini M", "Sharat G"],
  },
];

export const nonTechnicalEvents: EventItem[] = [
  {
    id: "movie",
    type: "Non-Technical",
    title: "Movie Quiz",
    description: "Test your film knowledge across languages and eras. Fastest correct answers win.",
    leads: ["Manisha L", "Janani G D", "Sanjay S", "Yuvasri R"],
  },
  {
    id: "talent",
    type: "Non-Technical",
    title: "Talent Show",
    description:
      "Sing, dance, act or perform. Stage is yours — originality and stage presence win.",
    leads: ["Savitha V", "Malvina A", "Priya", "Elakiyaa S", "Jeffrey Gonsalves E"],
  },
  {
    id: "buzzer",
    type: "Non-Technical",
    title: "Buzzer to Buzzer",
    description: "Rapid-fire buzzer round. Knowledge, speed and nerves under pressure.",
    leads: ["Rakshana Ramya S C", "Sivadharshani S", "Bacha"],
  },
  {
    id: "top10",
    type: "Non-Technical",
    title: "Guess the Top 10 Challenge",
    description: "Predict the rankings. Strategy and general awareness decide the top.",
    leads: ["Barath V", "Saran V", "Shiva Sankar Jena"],
  },
  {
    id: "cartoon",
    type: "Non-Technical",
    title: "Cartoon",
    description: "Create and present cartoon concepts or strips. Imagination takes the stage.",
    leads: ["Ashwin S", "Ruthra S", "S. Vasun"],
  },
  {
    id: "chess",
    type: "Non-Technical",
    title: "Chess",
    description: "Classic board battle. Strategy, patience and endgame precision.",
    leads: ["Asir Sharon VD", "Karthikeyan V", "Deepika G", "Hrishikesh M"],
  },
  {
    id: "mehandi",
    type: "Non-Technical",
    title: "Mehandi",
    description: "Intricate designs and creative patterns. Artistry under time limit.",
    leads: ["Rithika J", "Dhivyadharshini L"],
  },
];

export const teams = [
  {
    name: "Designing Team",
    members: [
      "Jeevesh K (Website)",
      "Juanita Gloriosa J",
      "Rakshana Ramya S C",
      "Vinodhini S",
      "Saran V",
      "Shaurin",
      "Giridharan M",
      "Kamalesh R (Website)",
      "Vivekanandaa Santhanam",
      "Sharat G",
      "Taufeeq M S",
      "Logith Priyan T",
    ],
  },
  {
    name: "Registration Team",
    members: ["Saneesha", "Merlin Devi C", "Karthikeyan C", "Sujitha R"],
  },
  {
    name: "Decoration Team",
    members: [
      "Ashmita E",
      "Deepika G",
      "Mohanapriya Srinivasan",
      "Merlin Devi C",
      "Manisha L",
      "Sivadharshani S",
      "Shunjay Kassi P R",
      "Bala",
      "Saran V",
      "Siva Bharathi M",
      "Muthu Bharathi M",
      "Nissi Varshitha S",
      "Tanu Shri R",
      "Elakiyaa S",
    ],
  },
  {
    name: "Sponsor Team",
    members: ["Ruthra S", "Malvina A", "Ashwin S", "Barath V", "Hrishikesh M", "Muthu"],
  },
  {
    name: "Editing & IG Posting",
    members: [
      "Jijin Vince S A",
      "Juanita Gloriosa J",
      "Rithika J",
      "Ashwin S",
      "Balaji P",
      "Gowtham V",
      "Yukesh T",
    ],
  },
  {
    name: "Photography",
    members: ["Jones Oswin M", "Ashwin S", "Gowtham V", "Balaji P"],
  },
  {
    name: "Emcee",
    members: ["Janani G D", "Harini M", "Tanu Shri R", "Siva Bharathi M"],
  },
];

export const schedule = [
  { time: "09:30 AM", title: "Registration & Inauguration", note: "The fest begins" },
  {
    time: "In between",
    title: "Technical & Non-Technical Events",
    note: "All twelve missions",
  },
  { time: "01:30 PM", title: "Event closes", note: "9:30 AM to 1:30 PM" },
];

// ---- Fill these in as they are confirmed. Empty values show "To be announced". ----
export const EVENT_DATE = ""; // e.g. "2027-02-19T09:00:00+05:30" (also switches on the countdown)
export const VENUE = "";
export const FEE = "";
export const PRIZE_POOL = "";
export const DEADLINE = "";
// Web app URL from apps-script/Code.gs. The registration form stays closed while this is empty.
export const REGISTER_ENDPOINT = "";

export const allEvents: EventItem[] = [...technicalEvents, ...nonTechnicalEvents];

// Coordinator and crew name -> portrait file in public/crew.
export const photos: Record<string, string> = {
  "Asir Sharon VD": "asr-sharan",
  "Agilan MU": "agilan",
  "Dharshini S": "dharshini",
  "Dhinesh V": "dhinesh",
  "Dhivyadharshini L": "divya",
  "Gopika V": "gopika",
  "Harini M": "harini",
  "Janani G D": "janani",
  "Logith Priyan T": "logith",
  "Manisha L": "manisha",
  "Kevinidhaya K": "kevin",
  "Mohanapriya Srinivasan": "mohana-priya",
  "Sanjay S": "sanjay",
  "Savitha V": "savitha",
  "Sayuri K": "sayuri",
  "Sujitha R": "sujitha",
  "Taufeeq M S": "taufeeq",
  "Vinodhini S": "vinodhini",
  "Vivekanandaa Santhanam": "vivek",
  "Yukesh T": "yukesh",
  "Yuvasri R": "yuvesri",
};

// Photos supplied without a matching name in the lists above.
export const morePeople: [name: string, file: string][] = [
  ["Berin M", "berin"],
  ["Hareez Ahamed Z", "hareez"],
  ["Karthikeyan Y", "karthikeyan-y"],
  ["Kishore N", "kishore"],
  ["Shamrin S", "shamrin"],
];

export const INSTAGRAM = "https://www.instagram.com/aiml_jeppiaar/";
export const ORGANISER = "Department of AI and ML, Jeppiaar Engineering College";

// Optional licensed photo for the front page, e.g. "bg/palace.jpg" inside public/.
// While empty, the site draws its own palace backdrop.
export const BACKDROP_PHOTO = "";
