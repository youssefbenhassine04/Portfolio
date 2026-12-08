/**
 * All portfolio copy lives here.
 *
 * Items still open on the CV reference are left empty on purpose — nothing is
 * invented. Fill them in and the UI updates on its own:
 *   - email / linkedin      -> Contact section
 *   - degree / year         -> About + Education
 *   - language levels       -> About (currently listed without levels)
 */

export type SkillGroup = {
  title: string;
  caption: string;
  items: { name: string; note?: string }[];
};

export type Project = {
  id: string;
  name: string;
  kind: string;
  status: "Active" | "In progress" | "Completed";
  statusNote: string;
  summary: string;
  highlights: string[];
  stack: string[];
  href?: string;
  hrefLabel?: string;
};

export const profile = {
  name: "Youssef Ben Hassine",
  shortName: "Youssef",
  role: "IoT & Software Engineering Student",
  location: "Tunisia",
  institution:
    "ISITCom — Institut Supérieur d'Informatique et des Technologies de Communication",
  field: "Internet of Things (IoT) / Information Technology",

  // TODO: exact official degree title as written by ISITCom.
  degree: "",
  // TODO: current academic year, e.g. "2nd year".
  year: "",
  // TODO: expected graduation date, e.g. "2028".
  graduation: "",

  // TODO: add these, then they appear in the contact section.
  email: "",
  linkedin: "",
  // Confirmed by Youssef (github.com/youssefbenhassine04).
  github: "https://github.com/youssefbenhassine04",

  summaryShort:
    "IoT student at ISITCom interested in software engineering, AI, robotics, and connected systems. Developing practical skills through projects in Python, web development, predictive maintenance, and network security.",

  summaryLong:
    "IoT student at ISITCom with a strong interest in software development, connected systems, artificial intelligence, and robotics. Building practical experience through academic and personal projects involving Python, web technologies, industrial sensor data, machine-learning fundamentals, and network security — with an interest in applying software and IoT technologies to real-world problems while going deeper into embedded systems, TinyML, and intelligent connected solutions.",

  availability:
    "Looking for an internship / PFE in IoT and emerging technologies for 2026/2027 — embedded systems, sensor integration, edge AI, and connected-device security.",

  focus: [
    "IoT development",
    "AI & machine learning",
    "TinyML & edge AI",
    "Robotics",
    "Connected-device security",
    "Full-stack development",
  ],

  languages: ["Arabic", "French", "English"],
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    caption: "Coursework and practical projects",
    items: [
      { name: "Python", note: "data processing, ML experiments, sockets" },
      { name: "JavaScript", note: "web development" },
      { name: "C", note: "technical foundations" },
    ],
  },
  {
    title: "Web & databases",
    caption: "Applications built or explored",
    items: [
      { name: "React", note: "attendance / pointage app" },
      { name: "Next.js", note: "DocAgent" },
      { name: "Node.js", note: "development environment" },
      { name: "Express.js", note: "backend exploration" },
      { name: "PostgreSQL", note: "database-backed apps" },
      { name: "MySQL", note: "learning" },
      { name: "HTML / CSS", note: "" },
    ],
  },
  {
    title: "IoT & embedded",
    caption: "Learning and project work",
    items: [
      { name: "Arduino", note: "" },
      { name: "ESP32", note: "" },
      { name: "Sensors", note: "acquisition & monitoring" },
      { name: "IoT systems", note: "device ↔ data ↔ application" },
      { name: "TinyML", note: "exploring" },
    ],
  },
  {
    title: "AI & data",
    caption: "Predictive-maintenance project",
    items: [
      { name: "ML fundamentals", note: "" },
      { name: "Artificial neural networks", note: "" },
      { name: "Data preprocessing", note: "encoding, scaling, splits" },
      { name: "pandas · NumPy · Matplotlib", note: "" },
      { name: "scikit-learn", note: "" },
      { name: "Google Colab", note: "" },
    ],
  },
  {
    title: "Security & networking",
    caption: "Network-security coursework",
    items: [
      { name: "Wi-Fi security", note: "WEP → WPA3" },
      { name: "Authentication protocols", note: "PAP, CHAP, NTLM" },
      { name: "802.1X / EAP / RADIUS", note: "" },
      { name: "Wireshark", note: "traffic analysis" },
      { name: "Python sockets", note: "client–server auth simulation" },
      { name: "Linux / Ubuntu", note: "daily driver" },
      { name: "Burp Suite", note: "exploring" },
    ],
  },
  {
    title: "Tools & environments",
    caption: "Everyday setup",
    items: [
      { name: "Git & GitHub", note: "" },
      { name: "VS Code", note: "" },
      { name: "Docker", note: "explored" },
      { name: "Google Colab", note: "" },
      { name: "Virtual machines", note: "QEMU / KVM" },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "01",
    name: "DocAgent",
    kind: "Web application · hackathon",
    status: "Active",
    statusNote: "In active development",
    summary:
      "A document-assistant web app built with Next.js, focused on document workflows, usability, and multilingual support.",
    highlights: [
      "Frontend developed with Next.js in a modern App Router setup.",
      "Explored document version history and export as part of the workflow.",
      "Multilingual direction: English and French first, Arabic considered.",
      "Privacy-aware positioning informed by GDPR and the EU AI Act.",
    ],
    stack: ["Next.js", "React", "TypeScript", "GitHub"],
    href: "https://github.com/youssefbenhassine04/DocAgent",
    hrefLabel: "Repository",
  },
  {
    id: "02",
    name: "Predictive maintenance with an ANN",
    kind: "Academic AI project",
    status: "In progress",
    statusNote: "Model and evaluation in progress",
    summary:
      "An artificial neural network trained on industrial machine-sensor data to flag likely machine failures before they happen.",
    highlights: [
      "Worked with ~10,000 sensor records: air and process temperature, rotational speed, torque, and tool wear.",
      "Preprocessing: one-hot encoding for machine type and MinMax scaling fitted on the training data only, to avoid leakage.",
      "Studied train / validation / test splitting and classification metrics — recall in particular.",
      "Why recall matters here: a missed failure (false negative) lets a real machine problem go undetected.",
    ],
    stack: ["Python", "scikit-learn", "pandas", "NumPy", "Google Colab"],
  },
  {
    id: "03",
    name: "Network security & authentication lab",
    kind: "Academic project & presentation",
    status: "Completed",
    statusNote: "Simulation and research",
    summary:
      "A Python client–server authentication simulation, alongside a study of Wi-Fi security standards and authentication protocols.",
    highlights: [
      "Implemented client–server authentication over Python sockets.",
      "Traced the evolution from WEP to WPA, WPA2, and WPA3, including the WPA2 four-way handshake.",
      "Covered PAP, CHAP, and NTLM, plus 802.1X, EAP, and RADIUS.",
      "Observed network traffic with Wireshark.",
    ],
    stack: ["Python", "Sockets", "Wireshark", "802.1X / RADIUS"],
  },
  {
    id: "04",
    name: "Nuit de l'Info",
    kind: "Hackathon · EPI University",
    status: "Completed",
    statusNote: "December 2026",
    summary:
      "A collaborative software-development hackathon, contributing to a team project under a hard time constraint.",
    highlights: [
      "Built as part of a team against the clock.",
      "Hands-on practice in collaborative delivery and working with an unfamiliar brief.",
    ],
    stack: ["Teamwork", "Web development"],
  },
  {
    id: "05",
    name: "React attendance app",
    kind: "Pointage / time-tracking",
    status: "Completed",
    statusNote: "Previous practical experience",
    summary:
      "Practical React experience through an attendance and time-tracking application.",
    highlights: [
      "Interface work in React around attendance records.",
      "Where most of my component-based UI experience comes from.",
    ],
    stack: ["React", "JavaScript"],
  },
];

export const exploring = [
  "TinyML on constrained devices",
  "EdgeShield — IoT security",
  "Hope — a supportive AI agent",
  "Connected public laundromats in Tunisia",
  "B2C software for local problems",
  "AI and robotics",
];
