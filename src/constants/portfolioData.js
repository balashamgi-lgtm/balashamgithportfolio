export const OWNER = {
  name: "Bala Shamgith",
  role: "Frontend Developer",
  tagline: "Frontend Web Developer crafting responsive, user-friendly web interfaces.",
  email: "balashamgi@gmail.com",
  resumeUrl: "/files/resume.pdf",
  portraitMain: "/images/about4.png",
  portraitCasual: "/images/about1.png",
  portraitConference: "/images/about3.png",
  portraitContact: "/images/about4.png",
  portraitSecondary: "/images/about5.png",
  socials: [
    {
      label: "GitHub",
      handle: "@balashamgi-lgtm",
      href: "https://github.com/balashamgi-lgtm",
    },
    {
      label: "LinkedIn",
      handle: "in/bala-shamgith-480b0b232",
      href: "https://www.linkedin.com/in/bala-shamgith-480b0b232/",
    },
    {
      label: "X / Twitter",
      handle: "@balashamgi",
      href: "https://x.com/balashamgi",
    },
    {
      label: "Instagram",
      handle: "@shamgith_",
      href: "https://www.instagram.com/shamgith_?hvrq=MTRwemw4Mzcwd2w2dQ%3D%3D",
    },
  ],
};

export const ABOUT_CONTENT = {
  pullQuote:
    "Clean code, strong algorithmic fundamentals, and interfaces built with classic craft.",
  paragraphs: [
    "I’m Bala Shamgith, a Frontend Web Developer with strong fundamentals in Data Structures and Algorithms and hands-on experience building responsive, user-friendly web applications.",
    "I specialize in JavaScript, React.js, Next.js, TypeScript, HTML, CSS, and Tailwind CSS, with a focus on clean code, performance, and responsive design. I enjoy solving real-world problems through efficient algorithms and continuously improving my problem-solving craft.",
    "Currently, I’m actively applying DSA concepts and building React.js & Frontend projects — combining structured engineering with expressive, memorable interfaces.",
  ],
  highlights: [
    { code: "UI", label: "Interfaces Built", value: "5+" },
    { code: "WEB", label: "Development Focus", value: "Frontend" },
    { code: "STACK", label: "Core Technologies", value: "React · Next.js" },
  ],
}

export const SKILL_GROUPS = [
  {
    index: "01",
    title: "Frontend Core",
    code: "MOD.FE",
    accent: "#D96C36",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "Responsive Design"],
  },
  {
    index: "02",
    title: "Frameworks & UI",
    code: "MOD.FW",
    accent: "#68734B",
    items: ["React.js", "Next.js", "Tailwind CSS", "GSAP"],
  },
  {
    index: "03",
    title: "State & Integration",
    code: "MOD.AR",
    accent: "#D6AA45",
    items: ["Component Architecture", "State Management", "REST API Integration", "Client Routing"],
  },
  {
    index: "04",
    title: "Tools & Platforms",
    code: "MOD.TL",
    accent: "#A84436",
    items: ["GitHub", "Vite", "VS Code", "Browser DevTools"],
  },
  {
    index: "05",
    title: "UI/UX & Motion",
    code: "MOD.UX",
    accent: "#242424",
    items: ["Interactive Motion", "Editorial Typography", "Accessibility", "Cross-Browser QA"],
  },
  {
    index: "06",
    title: "Core CS & DSA",
    code: "MOD.CS",
    accent: "#D96C36",
    items: [
      "Data Structures & Algorithms",
      "Two Pointers & Sliding Window",
      "Hashing & Recursion",
      "Problem Solving",
    ],
  },
];

export const PROJECTS = [
  {
    id: "PRJ-01",
    name: "Company Portfolio",
    year: "2025",
    category: "Company Portfolio",
    image: "/images/project-1.png",
    description:
      "A modern company portfolio website designed to showcase the company's services, expertise, and brand identity through an engaging user interface, responsive layouts, and smooth navigation integrated inot teh Human Resource management System aswell",
    highlights: [
      "Optimized images and frontend performance.",

    ],
    tech: ["Next.js", "TypeScript", "CSS"],
    liveUrl: "https://aryuenterprises.com/",
    featured: true,
  },
  {
    id: "PRJ-02",
    name: "Learnming Managemnt systems Landing Page",
    year: "2025",
    category: "Course Landing page",
    image: "/images/project-2.png",
    description:
      "A modern and engaging landing page for a Learning Management System, designed to showcase courses, highlight learning features, and guide students through a seamless course discovery and enrollment experience.",
    highlights: [
      "Attractive course sections with clear content hierarchy",
      "Responsive layouts for desktop, tablet, and mobile",
      "Interactive UI elements with smooth transitions",
    ],
    tech: ["Next.js", "TypeScript", "Algorithms", "Tailwind CSS"],
    liveUrl: "https://aryuacademy.com/",
    featured: false,
  },
  {
    id: "PRJ-03",
    name: "Corporate Website ",
    year: "2025",
    category: "Staff Sourcing Website",
    image: "/images/project-3.png",
    description:
      "A professional corporate website developed for a manpower supply company to showcase its workforce solutions, business services, and company expertise through a clean, modern, and user-friendly interface.",
    highlights: [
      "Interactive elements with smooth hover effects and transitions",
      "Strategically placed call-to-action buttons for enquiries"
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    liveUrl: "https://pssagencies.com/",
    featured: false,
  },
  {
    id: "PRJ-04",
    name: "Human Resource Managemnt system HRMS",
    year: "Aug 2026",
    category: "HRMS",
    // image: "/images/blog5.jpg",
    description:
      "A web-based Human Resource Management System designed to simplify employee management and streamline HR operations through an intuitive interface. The platform helps organizations manage employee information, track attendance, handle leave requests, and organize essential HR activities efficiently.",
    highlights: [
      "Centralized employee information and profile management",
      "Employee attendance and tracking management",
      "Leave request submission and approval workflow",
    ],
    tech: ["JavaScript", "HTML", "CSS", "REST APIs", "React.js", "Node.js"],
    // liveUrl:
    //   "https://logesh-gemini-clone-60028867691.development.catalystserverless.in/app/index.html",
    featured: false,
  },
  {
    id: "PRJ-05",
    name: "Learing Managemnt System LMS",
    year: "Dec 2026",
    category: "LMS",
    // image: "/images/blog5.jpg",
    description:
      "A web-based Learning Management System designed to simplify online education and course management. The platform provides students with an organized learning experience while helping administrators and trainers manage courses, learning materials, student progress, and educational activities through an intuitive interface.",
    highlights: [
      "Centralized course creation and management",
      "Student registration and profile management",
      "Organized video lessons and learning materials",
      "Student dashboard for accessing enrolled courses",
      "Course progress and learning activity tracking",
      "Trainer and student management interfaces",
    ],
    tech: ["JavaScript", "HTML", "CSS", "REST APIs", "React.js", "Node.js"],
    // liveUrl:
    //   "https://logesh-gemini-clone-60028867691.development.catalystserverless.in/app/index.html",
    featured: false,
  },
];

export const JOURNEY_MILESTONES = [
  {
    index: "01",
    period: "Sep 2025 — Present",
    type: "FrontEnd Developer",
    title: "Web & Frontend Development",
    organization: "Aryu Enterprises ",
    description:
      "A frontend development service focused on building modern, responsive, and user-friendly websites and web applications. Specializing in React.js, Next.js, JavaScript, and UI development to create interactive interfaces, reusable components, smooth navigation, and seamless user experiences across desktop, tablet, and mobile devices.",
    link: "https://www.udemy.com/certificate/UC-3fa55b7d-8840-4886-9611-7c50df3dbd24/",
    linkLabel: "Verify Certificate",
  },
  {
    index: "02",
    period: "2025 May",
    type: "DEPLOYMENT",
    title: "Course selling Site",
    organization: "CREDO Systems",
    description:
      "A modern course-selling website designed to showcase and sell online courses through an engaging and user-friendly interface. The platform allows learners to explore courses, view course details, make purchases, and access learning content while providing a smooth and seamless enrollment experience.",
    link: "https://logesh-gemini-clone-60028867691.development.catalystserverless.in/app/index.html",
    linkLabel: "Open Live App",
  },
  {
    index: "03",
    period: "2022 Jul — 2024 Aug ",
    type: "Fin Tech Service",
    title: "Senior Service Dekivery Analyst",
    organization: "Que Processing Service QPS ",
    description:
      "A professional service delivery role focused on coordinating service operations, monitoring project progress, managing client expectations, and ensuring timely delivery of services. Responsible for maintaining service quality, resolving operational challenges, collaborating with internal teams, and improving overall delivery efficiency to achieve business and customer satisfaction goals.",
    link: "https://streetsidecoders.web.app",
    linkLabel: "View A2Z Sheet Lister",
  },
];

export const SERVICES = [
  {
    code: "SRV-01",
    title: "Website Development",
    description:
      "Custom websites built from the ground up with semantic HTML, clean architecture, and reliable performance.",
  },
  {
    code: "SRV-02",
    title: "Frontend Development",
    description:
      "Interactive, accessible user interfaces crafted with React.js, Next.js, TypeScript, Tailwind CSS, and GSAP.",
  },
  {
    code: "SRV-03",
    title: "React & Next.js Apps",
    description:
      "Modern single-page and component-driven web applications built with React.js, Next.js, and TypeScript.",
  },
  {
    code: "SRV-04",
    title: "UI Animation & Interactions",
    description:
      "Smooth, accessible motion and interactive user experiences crafted with GSAP, Tailwind CSS, and modern CSS.",
  },
  {
    code: "SRV-05",
    title: "Responsive Website Development",
    description:
      "Fluid layouts engineered to adapt cleanly from 320px mobile viewports to 1920px desktop displays.",
  },
  {
    code: "SRV-06",
    title: "Website Maintenance",
    description:
      "Ongoing updates, debugging, performance tuning, and UI refinements to keep existing sites dependable.",
  },
];

export const NAV_ITEMS = [
  { id: "about", num: "01", label: "About" },
  { id: "skills", num: "02", label: "Skills" },
  { id: "projects", num: "03", label: "Projects" },
  { id: "journey", num: "04", label: "Journey" },
  { id: "services", num: "05", label: "Services" },
  { id: "contact", num: "06", label: "Contact" },
];
