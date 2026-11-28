// ============================================================
// portfolioData.js — Centralized configuration for Dibyagyani Mohanta's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Dibyagyani Mohanta",
  firstName: "Dibyagyani",
  brandName: "Dibyagyani",
  title: "Web Developer",
  location: "Bhubaneswar, India",
  phone: "+91 63726-63968",
  emails: {
    primary: "faredlukadeo15@gmail.com",
  },
  summary:
    "Passionate  Web Developer who loves building clean, user-friendly websites using HTML, CSS, and JavaScript. Focused on creating responsive designs that look great on any device while ensuring code is optimized for speed and performance.",
  resumeUrl: "/Dibyagyani_Mohanta_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/faredhub",
  linkedin: "https://linkedin.com/in/dibyagyani-mohanta",
};

export const heroContent = {
  greeting: "Hi, I'm Dibyagyani",
  titleHighlight: "Web Developer",
  subtitle:
    "I build clean, responsive web experiences using React, Next.js, NestJS, and modern JavaScript.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:faredlukadeo15@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Dibyagyani,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Dibyagyani_Mohanta_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Dibyagyani Mohanta</span>, a passionate Web Developer based in Bhubaneswar, India, dedicated to building clean, responsive, and high-performance web applications.`,
  techStack: ["React.js", "Next.js", "NestJS"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, creative, and highly technical approach to turn ideas into robust web applications.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by understanding goals, user requirements, and technical constraints to lay a rock-solid foundation for the project.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting clean architecture, intuitive interfaces, and pixel-perfect wireframes that guarantee an engaging and accessible user experience.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building scalable backends and responsive frontends using modern tech stacks and best practices.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Rigorous testing, performance optimization, and seamless deployment, followed by ongoing support.",
    },
  ],
  endText: "Ready to ship!",
};

// Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "JavaScript (ES6+)", level: 90 },
        { name: "Solidity", level: 65 },
      ]
    },
    {
      title: "Web Technologies",
      skills: [
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 92 },
        { name: "React.js", level: 88 },
        { name: "Next.js", level: 82 },
        { name: "React Native", level: 75 },
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "NestJS", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "REST APIs", level: 90 },
      ]
    },
    {
      title: "Databases",
      skills: [
        { name: "PostgreSQL", level: 85 },
      ]
    },
    {
      title: "Tools & Workflow",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "AI Assistants", level: 80 },
      ]
    },
  ]
};

// Professional Experience (replaces internships)
export const internshipsList = [
  {
    organization: "Logisaar Tech, Bhubaneswar",
    role: "Developer",
    duration: "April 2025 – March 2026",
    skills: ["Full-Stack Development", "REST APIs", "Authentication", "UI/UX"],
    tech: ["React.js", "Express.js", "NestJS", "PostgreSQL"]
  },
  {
    organization: "TechXera, Bhubaneswar",
    role: "Tech Trainer",
    duration: "January 2024 – March 2025",
    skills: ["Workshop Facilitation", "Mentorship", "Curriculum Development", "Event Coordination"],
    tech: ["Data Structures", "Web Development", "JavaScript", "HTML/CSS"]
  },
];

// Soft Skills Data
export const softSkillsList = [
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex engineering tasks into clean, logical, and modular pieces." },
  { name: "Team Collaboration", icon: "🤝", desc: "Collaborating across teams on full-stack projects, mentoring juniors, and building products together." },
  { name: "Communication", icon: "💬", desc: "Clear, concise, and structured interactions in both technical and business contexts." },
  { name: "Mentorship", icon: "🎓", desc: "Upskilled 200+ students through hands-on workshops and personalized coding mentorship." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks like NestJS, React Native, Next.js, and Solidity." },
  { name: "Creativity", icon: "🎨", desc: "Focus on modern UI/UX, responsive design, and premium web experiences." },
  { name: "Time Management", icon: "⏰", desc: "Balancing B.Tech studies, professional work, and personal development projects." },
  { name: "Leadership", icon: "👑", desc: "Coordinated hackathons, coding contests, and technical training events on campus." },
];

export const projects = [
  {
    id: "swosti-consultancy",
    number: "01",
    badge: "🏢 Client Project",
    title: "Swosti Consultancy",
    description:
      "A professional business website for a leading Chartered Accountant firm in Bhubaneswar with 27+ years of experience. Features service showcases for Income Tax, GST Registration, TDS Returns, and Digital Signatures. Built with a modern, responsive design optimized for client acquisition and trust-building.",
    techTags: ["React.js", "Next.js", "CSS3", "Responsive Design"],
    links: {
      github: "https://github.com/faredhub",
      demo: "https://www.swosticonsultancy.com/",
    },
    isFlagship: true,
  },
  {
    id: "pass-flow",
    number: "02",
    badge: "🔐 Full Stack System",
    title: "PassFlow — Digital Gate Pass",
    description:
      "A full-stack Digital Gate Pass System built for Nalanda Institute of Technology, streamlining campus access management. Features role-based authentication for students and administrators, real-time pass tracking, QR code verification, and a clean dashboard interface for managing entry/exit records.",
    techTags: ["React.js", "NestJS", "PostgreSQL", "REST API"],
    links: {
      github: "https://github.com/faredhub",
      demo: "https://pass-flow.vercel.app/",
    },
    isFlagship: false,
  },
  {
    id: "nalanda-website",
    number: "03",
    badge: "🎓 Institutional Platform",
    title: "Nalanda Institute of Technology",
    description:
      "The official institutional website for Nalanda Institute of Technology, showcasing academic excellence with innovative programs, world-class faculty, and cutting-edge research. Features department pages, faculty profiles, event management, and a modern responsive design with smooth animations.",
    techTags: ["React.js", "JavaScript", "CSS3", "Google Fonts"],
    links: {
      github: "https://github.com/faredhub",
      demo: "https://www.thenalanda.com/",
    },
    isFlagship: false,
  },
  {
    id: "nalanda-exam",
    number: "04",
    badge: "📝 Feedback System",
    title: "Nalanda Exam Feedback Portal",
    description:
      "A comprehensive faculty feedback and examination portal for Nalanda Institute of Technology. Enables students to submit structured feedback on faculty performance, with an admin dashboard featuring analytics, rating filters, PDF/Excel exports, and detailed reporting for academic quality assurance.",
    techTags: ["React.js", "NestJS", "PostgreSQL", "Express.js"],
    links: {
      github: "https://github.com/faredhub",
      demo: "https://www.thenalandaexam.in/",
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [],
  viewAllUrl: "#",
};

export const education = {
  degree: "B.Tech – Computer Science & Technology",
  institution: "Nalanda Institute of Technology, Bhubaneswar, Odisha",
  cgpa: "",
  graduation: "2026",
  twelfth: "",
  tenth: "",
};

export const footerContent = {
  taglines: [
    "Web Development & Full Stack",
    "React · Next.js · NestJS",
    "Responsive Web Applications",
  ],
  credential: "B.Tech CS&T · NIT Bhubaneswar",
  copyright: `© ${new Date().getFullYear()} Dibyagyani Mohanta | Built with React`,
};

// EmailJS Configuration
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
