/**
 * All the words, links and lists shown on the portfolio live in this file.
 * Edit here to update the site: add a project, a skill, an internship or an achievement.
 */
import {
  Atom,
  Binary,
  Bot,
  Braces,
  BrainCircuit,
  CodeXml,
  Coffee,
  Github,
  Instagram,
  LayoutTemplate,
  Lightbulb,
  Linkedin,
  Mail,
  MessageSquareCode,
  Network,
  Puzzle,
  Sparkles,
  Terminal,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import profilePhoto from "@/assets/rajeshwari-portrait.jpg.asset.json";

export const profile = {
  name: "Rajeshwari R",
  firstName: "Rajeshwari",
  initials: "RR",
  /** The profile photo. Set to "" to show the "RR" monogram instead. */
  photoUrl: profilePhoto.url as string,
  greeting: "Hello there, nice to meet you — I am",
  headline: "Exploring AI. Building Ideas. Creating the Future.",
  subtitle:
    "I'm a 2nd-year Computer Science student specializing in AI & ML, a passionate beginner programmer, and a curious technology enthusiast who loves learning new things and exploring innovative ideas.",
  intro:
    "Passionate about programming, artificial intelligence, and building meaningful digital experiences. I'm constantly learning, experimenting, and transforming creative ideas into technology-driven solutions.",
  roles: ["AI & ML Student", "Python Programmer", "Curious Tech Explorer", "Aspiring AI Developer"],
  statement:
    "I'm a curious AI & ML student, a passionate beginner programmer, and an aspiring developer who believes in learning continuously, exploring technology, and turning innovative ideas into reality.",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const heroHighlights: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    text: "Exploring how machines learn and how AI can solve real-world problems.",
  },
  {
    icon: CodeXml,
    title: "Programming",
    text: "Building logic and problem-solving skills with Python, Java and C++.",
  },
  {
    icon: Sparkles,
    title: "Prompt Engineering",
    text: "Experimenting with AI tools to turn creative ideas into useful results.",
  },
];

export const about = {
  paragraphs: [
    "I'm Rajeshwari R, currently pursuing my second year of B.E. Computer Science Engineering with a specialization in Artificial Intelligence and Machine Learning at Jerusalem College of Engineering.",
    "I'm passionate about programming, logical thinking, and exploring how technology can solve real-world problems. I enjoy learning new concepts, experimenting with AI tools, and discovering creative ways to build digital solutions.",
    "As a curious learner and aspiring developer, I'm continuously improving my skills and looking forward to turning my ideas into innovative projects.",
  ],
  card: [
    { label: "Name", value: "Rajeshwari R" },
    { label: "Degree", value: "B.E. Computer Science Engineering (AI & ML)" },
    { label: "College", value: "Jerusalem College of Engineering" },
    { label: "Status", value: "2nd Year Student" },
  ],
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Programming",
    "Problem-Solving",
    "AI Tools",
    "Web Experiences",
    "Innovation",
  ],
  stats: [
    { value: 3, suffix: "", label: "Programming languages explored" },
    { value: 4, suffix: "", label: "Technologies currently learning" },
    { value: 2, suffix: "nd", label: "Year of B.E. CSE (AI & ML)" },
    { value: 8, suffix: "", label: "Topics in my learning universe" },
  ],
  /** The learning journey so far. Add a step when something new begins. */
  journey: [
    {
      title: "Starting out in engineering",
      text: "Joined B.E. Computer Science Engineering with a specialization in AI & ML at Jerusalem College of Engineering.",
    },
    {
      title: "Programming foundations",
      text: "Began exploring Python, Java and C++ while building logical and algorithmic thinking.",
    },
    {
      title: "Discovering AI tools",
      text: "Started experimenting with AI tools and prompt engineering to see what they can do.",
    },
    {
      title: "Now — 2nd year",
      text: "Learning AI & ML concepts, exploring web development and preparing to build my first projects.",
    },
  ],
};

export type SkillStage = "current" | "exploring";

export type Skill = { icon: LucideIcon; name: string; description: string };

export const skillGroups: { title: string; stage: SkillStage; skills: Skill[] }[] = [
  {
    title: "Programming Languages",
    stage: "current",
    skills: [
      {
        icon: Terminal,
        name: "Python",
        description: "My go-to language for learning programming and AI basics.",
      },
      {
        icon: Coffee,
        name: "Java",
        description: "Practising object-oriented thinking and structured code.",
      },
      {
        icon: Braces,
        name: "C++",
        description: "Strengthening fundamentals and step-by-step logic.",
      },
    ],
  },
  {
    title: "Core Skills",
    stage: "current",
    skills: [
      {
        icon: Puzzle,
        name: "Problem-Solving",
        description: "Breaking a problem into small, solvable steps.",
      },
      {
        icon: Lightbulb,
        name: "Logical Thinking",
        description: "Reasoning clearly before writing any code.",
      },
      {
        icon: Workflow,
        name: "Algorithmic Thinking",
        description: "Planning the steps a program should follow.",
      },
    ],
  },
  {
    title: "Technology Interests",
    stage: "exploring",
    skills: [
      {
        icon: BrainCircuit,
        name: "Artificial Intelligence",
        description: "Curious about how intelligent systems work.",
      },
      {
        icon: Network,
        name: "Machine Learning",
        description: "Learning how models find patterns in data.",
      },
      {
        icon: MessageSquareCode,
        name: "AI Prompt Engineering",
        description: "Writing prompts that get better AI output.",
      },
      {
        icon: Bot,
        name: "AI-Powered Web Development",
        description: "Exploring how AI can help build websites.",
      },
    ],
  },
];

export const services: { icon: LucideIcon; title: string; points: string[] }[] = [
  {
    icon: Sparkles,
    title: "AI Prompt Engineering",
    points: [
      "Creating useful prompts for AI tools.",
      "Exploring AI-assisted workflows.",
      "Improving output quality through prompt experimentation.",
    ],
  },
  {
    icon: CodeXml,
    title: "Beginner-Level Programming Solutions",
    points: [
      "Basic coding solutions using Python, Java, and C++.",
      "Programming logic and beginner-friendly problem-solving.",
      "Learning-oriented code examples.",
    ],
  },
  {
    icon: LayoutTemplate,
    title: "Basic Website Development",
    points: [
      "Simple responsive website creation.",
      "Modern UI layouts and styling.",
      "Exploring interactive web experiences.",
    ],
  },
  {
    icon: Bot,
    title: "AI-Powered Web Application Ideas",
    points: [
      "Exploring AI integration in web applications.",
      "Designing creative technology concepts.",
      "Experimenting with AI-assisted application development.",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  technologies: string[];
  /** Leave any of these empty until it exists. */
  githubUrl?: string;
  liveUrl?: string;
  screenshotUrl?: string;
};

/**
 * Finished projects. It is empty for now, so the site shows "Projects Coming Soon".
 * Add one like this and it appears on the page:
 * { title: "My first ML model", description: "…", technologies: ["Python"], githubUrl: "https://github.com/…" }
 */
export const projects: Project[] = [];

export const currentlyExploring = [
  "Python programming practice",
  "AI & ML fundamentals",
  "Prompt engineering with AI tools",
  "Building simple responsive websites",
];

export const futureProjectSlots: { icon: LucideIcon; area: string; text: string }[] = [
  {
    icon: BrainCircuit,
    area: "AI Project",
    text: "A space reserved for my first artificial intelligence project.",
  },
  {
    icon: Network,
    area: "Machine Learning Project",
    text: "A space reserved for my first machine learning model.",
  },
  {
    icon: Terminal,
    area: "Python Project",
    text: "A space reserved for a Python program that solves a real problem.",
  },
  {
    icon: LayoutTemplate,
    area: "Web Development Project",
    text: "A space reserved for an interactive website or web app.",
  },
];

/** Add internships, courses or achievements here as they happen. */
export const education = [
  {
    degree: "B.E. Computer Science Engineering (Artificial Intelligence & Machine Learning)",
    institution: "Jerusalem College of Engineering",
    status: "2nd Year Student",
    note: "Currently studying",
  },
];

export const learningUniverse: { icon: LucideIcon; label: string }[] = [
  { icon: BrainCircuit, label: "Artificial Intelligence" },
  { icon: Network, label: "Machine Learning" },
  { icon: Terminal, label: "Python Programming" },
  { icon: Coffee, label: "Java Programming" },
  { icon: Braces, label: "C++ Programming" },
  { icon: Sparkles, label: "AI Prompt Engineering" },
  { icon: Atom, label: "Web Development" },
  { icon: Binary, label: "Logical Thinking & Algorithms" },
];

/** Fill in `href` with the real link; while it is empty the card shows as "Coming soon". */
export const contactLinks: { icon: LucideIcon; label: string; value: string; href: string }[] = [
  { icon: Mail, label: "Email", value: "rajeshwari4148@gmail.com", href: "mailto:rajeshwari4148@gmail.com" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/your-profile", href: "" },
  { icon: Github, label: "GitHub", value: "github.com/your-username", href: "" },
  { icon: Instagram, label: "Instagram", value: "instagram.com/your-handle", href: "" },
];

export const contactClosing =
  "Have an idea, a project, or an opportunity to connect? I'd love to hear from you!";
