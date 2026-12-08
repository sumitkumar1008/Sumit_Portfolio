import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { env } from "../config/env.js";
import User from "../models/User.js";
import Profile from "../models/Profile.js";
import Project from "../models/Project.js";
import Skill from "../models/Skill.js";
import Experience from "../models/Experience.js";

const SEED_PROFILE = {
  name: "Sumit Kumar",
  headline: "Full Stack Developer | MERN & AI-Driven Web Apps",
  pitch:
    "Aspiring Software Development Engineer building scalable, AI-driven web applications with React.js, Node.js, Flask, MongoDB, and MySQL.",
  bio: "Aspiring Software Development Engineer pursuing B.Tech in CSE (AI) at Techno India University, Kolkata. At Bharti Airtel (Network Digitization), I redesigned analytics dashboards covering 1.1M records, integrated an LLM chatbot for natural-language querying, and automated 200K+ record KPI pipelines.",
  avatar: "https://res.cloudinary.com/drxoionjq/image/upload/v1796709688/photo_2026-12-08_11-31-08_uvishm.jpg",
  resumeUrl: "/resume.pdf",
  email: "sumitkr0810@gmail.com",
  location: "Kolkata, India · Remote OK",
  availability: "Open to work | SDE / Full Stack / AI-Web | Kolkata · Remote",
  openToWork: true,
  quickFacts: [
    { label: "Role", value: "SDE / Full Stack Developer (MERN)" },
    { label: "Experience", value: "Intern @ Bharti Airtel (Network Digitization)" },
    { label: "Location", value: "Kolkata, India · Remote OK" },
    { label: "Core stack", value: "React · Node · Express · Mongo · Flask" },
    { label: "Also", value: "Python · C++ · Docker · SQL · LLM" },
    { label: "Highlights", value: "1.1M records · 200K+ KPI automation" },
  ],
  socials: {
    github: "https://github.com/sumitkumar1008",
    linkedin: "https://www.linkedin.com/in/sumitkr1008",
    x: "",
    leetcode: "",
  },
  roles: [
    "Software Development Engineer",
    "Full Stack Developer (MERN)",
    "AI-Driven Web App Builder",
  ],
};

const SEED_PROJECTS = [
  {
    title: "Cygnet: Productivity & Performance Analytics Dashboard",
    slug: "cygnet-analytics-dashboard",
    summary:
      "Role-based, real-time MERN analytics dashboard over 600K plan records and 500K pendency records across 13+ network domains.",
    description:
      "Built during my internship at Bharti Airtel (Network Digitization) to turn manual plan-execution analysis into fast visual insights, unified sidebar navigation, and an integrated LLM chatbot.",
    role: "Software Development Intern @ Bharti Airtel",
    duration: "Jul 2026 – Oct 2026",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "React Charts"],
    features: [
      "Real-time analytics across 600,000 plan records and 13+ network domains",
      "Constraint (Point & B2B) and NOC-AT pendency dashboards covering 500,000 records",
      "Lifecycle, aging, and region/circle/zone analytics with global filters, drill-down, and Excel export",
      "Integrated AI chatbot for instant natural-language answers inside unified sidebar navigation",
    ],
    metrics: [
      { label: "Records", value: "1.1M" },
      { label: "Network domains", value: "13+" },
      { label: "KPI batch", value: "45–60s" },
    ],
    images: [
      {
        url: "https://res.cloudinary.com/drxoionjq/image/upload/v1796720838/portfolio/cygnet/1.png",
        publicId: "portfolio/cygnet/1",
        caption: "Cygnet — Screen 1",
      },
      {
        url: "https://res.cloudinary.com/drxoionjq/image/upload/v1796720839/portfolio/cygnet/2.png",
        publicId: "portfolio/cygnet/2",
        caption: "Cygnet — Screen 2",
      },
      {
        url: "https://res.cloudinary.com/drxoionjq/image/upload/v1796720839/portfolio/cygnet/3.png",
        publicId: "portfolio/cygnet/3",
        caption: "Cygnet — Screen 3",
      },
      {
        url: "https://res.cloudinary.com/drxoionjq/image/upload/v1796720841/portfolio/cygnet/4.png",
        publicId: "portfolio/cygnet/4",
        caption: "Cygnet — Screen 4",
      },
      {
        url: "https://res.cloudinary.com/drxoionjq/image/upload/v1796720842/portfolio/cygnet/5.png",
        publicId: "portfolio/cygnet/5",
        caption: "Cygnet — Screen 5",
      },
      {
        url: "https://res.cloudinary.com/drxoionjq/image/upload/v1796720843/portfolio/cygnet/6.png",
        publicId: "portfolio/cygnet/6",
        caption: "Cygnet — Screen 6",
      },
      {
        url: "https://res.cloudinary.com/drxoionjq/image/upload/v1796720844/portfolio/cygnet/7.png",
        publicId: "portfolio/cygnet/7",
        caption: "Cygnet — Screen 7",
      },
    ],
    liveUrl: "",
    githubUrl: "",
    caseStudy: {
      problem:
        "Teams relied on fragmented multi-page dashboards and manual spreadsheet checks across 1.1M network plan and pendency records.",
      solution:
        "Redesigned the interface from scratch into a unified MERN dashboard with sidebar navigation, global region/circle/zone filters, drill-down tables, Excel export, and an LLM chatbot.",
      decisions: [
        "Unified separate workflow pages into one sidebar-driven React dashboard to cut context switching.",
        "Built REST API endpoints and MongoDB queries supporting global multi-domain filters across 13+ network domains.",
        "Added an AI chatbot to answer operational queries in natural language instead of manual searching.",
      ],
      challenges: [
        "Keeping lifecycle, aging, and pendency aggregations responsive across 600K plan and 500K constraint/NOC-AT records.",
      ],
      result:
        "Delivered real-time visual analytics across 1.1M records and cut manual spreadsheet effort across business users.",
    },
    category: "fullstack",
    featured: true,
    order: 1,
  },
  {
    title: "KPI Calculator: Automation Tool",
    slug: "kpi-calculator-automation",
    summary:
      "Flask automation tool replacing manual data processing with MTTI/MTTA/MTTAck/MTTR/MTTr calculations, NSTT linking, and charts.",
    description:
      "Automated multi-format data processing and KPI calculation engine featuring rule-based failure classification, Postman-tested REST APIs, and interactive tables, line, and bar charts.",
    role: "Full Stack Developer",
    duration: "Deployed on Render",
    techStack: ["Python", "Flask", "HTML5", "CSS3", "JavaScript", "Postman", "Render"],
    features: [
      "Automated MTTI, MTTA, MTTAck, MTTR, and MTTr KPI calculations",
      "NSTT module linking NAMO and Remedy reports for multi-level summary and failure analysis",
      "Multi-format data processing of 200K+ records in 45–60 seconds",
      "Interactive filterable tables, line charts, and bar charts with Postman-verified APIs",
    ],
    metrics: [
      { label: "Records batch", value: "200K+" },
      { label: "Processing time", value: "45–60s" },
      { label: "Hosting", value: "Render" },
    ],
    images: [
      {
        url: "https://res.cloudinary.com/drxoionjq/image/upload/v1796720845/portfolio/kpi/1.png",
        publicId: "portfolio/kpi/1",
        caption: "KPI Calculator — Screen 1",
      },
      {
        url: "https://res.cloudinary.com/drxoionjq/image/upload/v1796720846/portfolio/kpi/2.png",
        publicId: "portfolio/kpi/2",
        caption: "KPI Calculator — Screen 2",
      },
      {
        url: "https://res.cloudinary.com/drxoionjq/image/upload/v1796720848/portfolio/kpi/3.png",
        publicId: "portfolio/kpi/3",
        caption: "KPI Calculator — Screen 3",
      },
      {
        url: "https://res.cloudinary.com/drxoionjq/image/upload/v1796720849/portfolio/kpi/4.png",
        publicId: "portfolio/kpi/4",
        caption: "KPI Calculator — Screen 4",
      },
      {
        url: "https://res.cloudinary.com/drxoionjq/image/upload/v1796720851/portfolio/kpi/5.png",
        publicId: "portfolio/kpi/5",
        caption: "KPI Calculator — Screen 5",
      },
    ],
    liveUrl: "",
    githubUrl: "",
    caseStudy: {
      problem:
        "Manual spreadsheet calculations for MTTI/MTTA/MTTAck/MTTR/MTTr and cross-linking NAMO and Remedy reports took hours and introduced human error.",
      solution:
        "Built a Python/Flask backend with rule-based classification and an HTML/CSS/JavaScript frontend rendering filterable tables, line, and bar charts.",
      decisions: [
        "Developed a dedicated NSTT module to correlate NAMO and Remedy reports for multi-level failure analysis.",
        "Verified all API endpoints with Postman before deploying to Render.",
      ],
      challenges: [
        "Processing 200K+ multi-format records within 45–60 seconds while keeping filtering responsive.",
      ],
      result:
        "Replaced manual KPI spreadsheet workflows with an automated 45–60 second pipeline deployed on Render.",
    },
    category: "backend",
    featured: true,
    order: 2,
  },
  {
    title: "JobGenie",
    slug: "jobgenie",
    summary:
      "Full-stack web application built to streamline job search workflows and application tracking.",
    description:
      "Full-stack JavaScript project hosted on GitHub (github.com/sumitkumar1008/jobgenie).",
    role: "Full Stack Developer",
    duration: "Personal Project",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Centralized job application and status workflow",
      "REST API backend with structured MongoDB persistence",
    ],
    metrics: [
      { label: "Stack", value: "MERN" },
      { label: "Source", value: "GitHub" },
      { label: "Status", value: "Active" },
    ],
    images: [
      {
        url: "/projects/jobgenie-board.svg",
        publicId: "",
        caption: "JobGenie — Application & Interview Workflow Board",
      },
    ],
    liveUrl: "",
    githubUrl: "https://github.com/sumitkumar1008/jobgenie",
    caseStudy: {
      problem: "Keeping track of applications, target roles, and follow-ups across spreadsheets becomes messy.",
      solution: "Built a clean full-stack MERN workflow in JobGenie.",
      decisions: ["Kept the repository modular for straightforward API and UI iteration."],
      challenges: ["Structuring clean status transitions across the application pipeline."],
      result: "Published source code on GitHub.",
    },
    category: "fullstack",
    featured: true,
    order: 3,
  },
];

const SEED_SKILLS = [
  { name: "C++", category: "Languages", proficiency: "daily", icon: "code", order: 1 },
  { name: "Python", category: "Languages", proficiency: "daily", icon: "code", order: 2 },
  { name: "JavaScript", category: "Languages", proficiency: "daily", icon: "code", order: 3 },
  { name: "SQL", category: "Languages", proficiency: "daily", icon: "database", order: 4 },
  { name: "C", category: "Languages", proficiency: "comfortable", icon: "code", order: 5 },
  { name: "React.js", category: "Frontend", proficiency: "daily", icon: "layout", order: 1 },
  { name: "Tailwind CSS", category: "Frontend", proficiency: "daily", icon: "palette", order: 2 },
  { name: "HTML5 & CSS3", category: "Frontend", proficiency: "daily", icon: "layout", order: 3 },
  { name: "Node.js", category: "Backend", proficiency: "daily", icon: "server", order: 1 },
  { name: "Express.js", category: "Backend", proficiency: "daily", icon: "server", order: 2 },
  { name: "Flask", category: "Backend", proficiency: "comfortable", icon: "server", order: 3 },
  { name: "REST APIs & JWT Auth", category: "Backend", proficiency: "daily", icon: "file-code", order: 4 },
  { name: "MongoDB", category: "Database", proficiency: "daily", icon: "database", order: 1 },
  { name: "MySQL", category: "Database", proficiency: "comfortable", icon: "database", order: 2 },
  { name: "Git & GitHub", category: "DevOps/Tools", proficiency: "daily", icon: "git-branch", order: 1 },
  { name: "Postman", category: "DevOps/Tools", proficiency: "daily", icon: "check-circle", order: 2 },
  { name: "Docker", category: "DevOps/Tools", proficiency: "comfortable", icon: "box", order: 3 },
  { name: "CI/CD & Render", category: "DevOps/Tools", proficiency: "comfortable", icon: "cloud", order: 4 },
  { name: "LLM Integration", category: "AI / LLM", proficiency: "comfortable", icon: "sparkles", order: 1 },
  { name: "Prompt Engineering", category: "AI / LLM", proficiency: "comfortable", icon: "sparkles", order: 2 },
  { name: "Natural-Language Querying", category: "AI / LLM", proficiency: "comfortable", icon: "sparkles", order: 3 },
  { name: "DSA & OOPs", category: "Core CS", proficiency: "daily", icon: "code", order: 1 },
  { name: "DBMS, OS & Computer Networks", category: "Core CS", proficiency: "comfortable", icon: "server", order: 2 },
];

const SEED_EXPERIENCES = [
  {
    role: "Software Development Intern",
    company: "Bharti Airtel (Network Digitization)",
    type: "internship",
    startDate: "Jul 2026",
    endDate: "Oct 2026",
    current: false,
    location: "Kolkata / Hybrid",
    bullets: [
      "Redesigned a cluttered dashboard from scratch into a real-time, AI-driven analytics interface, turning manual plan-execution analysis into fast visual insights",
      "Integrated an AI chatbot for instant answers, eliminating manual searching, and unified multiple pages into a single sidebar-navigated dashboard",
      "Automated multi-format data processing and KPI calculations (200K+ records in 45–60 seconds) with filterable tables and graphs, cutting manual spreadsheet effort",
    ],
    techUsed: ["React.js", "Node.js", "Express.js", "MongoDB", "Flask", "LLM Integration"],
    certificateUrl:
      "https://drive.google.com/file/d/10Ykcz3tI87nj5qP9ySWmkjeZjp_MtRxQ/view?usp=sharing",
    order: 1,
  },
  {
    role: "Web Development Intern",
    company: "Pinnacle Lab",
    type: "internship",
    startDate: "June 2025",
    endDate: "July 2025",
    current: false,
    location: "Virtual",
    bullets: [
      "Developed responsive web pages using HTML, CSS, and JavaScript",
      "Implemented UI components and improved usability across devices",
      "Used Git for version control and collaborated in a development workflow",
    ],
    techUsed: ["HTML", "CSS", "JavaScript", "Git"],
    certificateUrl:
      "https://drive.google.com/file/d/1WtSie4KeuanOmIo49XLVFJoMdsIqvlv0/view?usp=sharing",
    order: 2,
  },
  {
    role: "B.Tech in CSE (Artificial Intelligence)",
    company: "Techno India University, Kolkata",
    type: "education",
    startDate: "2023",
    endDate: "2027",
    current: true,
    location: "Kolkata, India",
    bullets: [
      "CGPA: 8.06 — Coursework in DSA, OOPs, DBMS, Operating Systems, Computer Networks, and Software Engineering",
      "Completed IBM AI & ML Virtual Internship (Python, TensorFlow), Accenture Developer & Technology Job Simulation, and TCS Collaborative Research Initiative",
    ],
    techUsed: ["C++", "Python", "JavaScript", "SQL", "TensorFlow"],
    order: 3,
  },
  {
    role: "Higher Secondary (12th, CBSE) & Secondary (10th, ICSE)",
    company: "School Education",
    type: "education",
    startDate: "2021",
    endDate: "2023",
    current: false,
    location: "India",
    bullets: [
      "Higher Secondary (12th, CBSE, 2023): 72.8%",
      "Secondary (10th, ICSE, 2021): 91%",
    ],
    techUsed: ["Mathematics", "Computer Science"],
    order: 4,
  },
];

export const seedDatabase = async () => {
  const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 12);
  await User.findOneAndUpdate(
    { email: env.ADMIN_EMAIL.toLowerCase().trim() },
    { email: env.ADMIN_EMAIL.toLowerCase().trim(), passwordHash, role: "admin" },
    { upsert: true, new: true }
  );

  await Profile.findOneAndUpdate({}, SEED_PROFILE, { upsert: true, new: true });

  // Clean up old sample placeholder docs if re-seeding
  await Project.deleteMany({
    slug: {
      $in: ["pulsedesk-issue-tracker", "relaychat-realtime-messaging", "gatekeeper-api-gateway"],
    },
  });
  for (const proj of SEED_PROJECTS) {
    await Project.findOneAndUpdate({ slug: proj.slug }, proj, { upsert: true, new: true });
  }

  await Skill.deleteMany({});
  await Skill.insertMany(SEED_SKILLS);

  await Experience.deleteMany({});
  await Experience.insertMany(SEED_EXPERIENCES);
};

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  (async () => {
    await mongoose.connect(env.MONGO_URI);
    await seedDatabase();
    console.log("Seed complete for Sumit Kumar. Admin:", env.ADMIN_EMAIL);
    await mongoose.disconnect();
  })().catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
}
