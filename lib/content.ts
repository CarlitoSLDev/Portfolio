export const site = {
  name: "Carl Anthony Mayorga",
  headline: "IT Support Specialist & AI-Assisted Developer",
  tagline:
    "I keep networks running by day and ship full-stack apps with AI-assisted workflows on the side.",
  location: "Manila, Philippines",
  email: "mayorga.carl.anthony@gmail.com",
  phone: "+63 968-635-2992",
  githubUrl: "https://github.com/CarlitoSLDev",
  resumeUrl: "/resume.pdf",
};

export const summary =
  "Detail-oriented and dependable professional with experience in data entry, IT technical support, and networking. Alongside my day-to-day IT work, I build and ship full-stack web applications using AI-assisted development tools like Claude Code and Cursor.";

export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "IT Technician & Networking",
    company: "Fadz Construction Inc.",
    period: "Jul 2024 - Present",
    bullets: [
      "Provide technical support for hardware, software, and network-related issues.",
      "Install, configure, and maintain computers, peripherals, and network devices.",
      "Troubleshoot LAN, WAN, Wi-Fi, and internet connectivity to minimize downtime.",
      "Use AI tools, including Claude Code, Codex, and Cursor, to build and maintain web applications and automate workflows.",
    ],
  },
  {
    role: "Data Entry Specialist",
    company: "Freight Process Outsourcing Solution Inc.",
    period: "Apr 2023 - May 2024",
    bullets: [
      "Encoded and processed shipment information for clients in the United States and Canada.",
      "Maintained and updated records in company databases and logistics systems.",
      "Verified data accuracy across high-volume, time-sensitive shipping documents.",
    ],
  },
  {
    role: "IT Networking Intern",
    company: "National Teacher College (Cisco Networking Academy)",
    period: "Jul 2021 - Sep 2021",
    bullets: [
      "Assisted instructors during Cisco Networking Academy laboratory sessions.",
      "Configured Cisco routers and switches and supported Packet Tracer exercises.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Information Technology",
  school: "National Teacher College",
  period: "2018 - 2022",
};

export const skills = {
  itNetworking: [
    "IT Support & Troubleshooting",
    "Cisco Networking (Routing & Switching)",
    "Cisco Packet Tracer",
    "Windows OS Administration",
    "LAN/WAN & Wi-Fi",
    "Microsoft Office",
  ],
  aiDev: [
    "Claude Code",
    "Cursor",
    "Codex",
    "OpenAI",
    "Scripting & Debugging",
    "Google Apps Script Automation",
  ],
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  liveUrl: string;
  image: string;
};

export const projects: Project[] = [
  {
    slug: "password-manager",
    name: "Password Manager",
    tagline: "A zero-knowledge vault for every login.",
    description:
      "A password manager built on a zero-knowledge, end-to-end encrypted vault. Users can add, generate, and organize credentials for every account, with data encrypted on-device before it ever reaches the server. Built end-to-end with AI-assisted development.",
    stack: ["React", "Tailwind CSS", "Node.js", "End-to-end encryption", "Vercel"],
    liveUrl: "https://password-manager-eight-nu.vercel.app/",
    image: "/images/password-manager.png",
  },
  {
    slug: "personal-finance",
    name: "Personal Finance",
    tagline: "A calm, focused workspace for everyday money.",
    description:
      "A personal finance app for tracking expenses, categorizing spend, and building savings goals per account, sitting behind an authenticated sign-in flow. Built end-to-end with AI-assisted development.",
    stack: ["React", "Tailwind CSS", "Node.js", "Auth", "Vercel"],
    liveUrl: "https://personalfinancing-frnt.vercel.app/sign-in",
    image: "/images/personal-finance.png",
  },
];
