const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps = [
  {
    id: "finder",
    name: "Portfolio",
    icon: "finder.avif",
    canOpen: true,
  },
  //  {
  //   id: "message",
  //   name: "Message",
  //   icon: "imsg.avif",
  //   canOpen: true,
  // },
  //  {
  //   id: "mail",
  //   name: "Mail",
  //   icon: "imail.avif",
  //   canOpen: true,
  // },
   {
    id: "notes",
    name: "Bucket List",
    icon: "note.avif",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Articles", // was "Safari"
    icon: "safari.avif",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery", // was "Photos"
    icon: "photos.avif",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact", // or "Get in touch"
    icon: "contact.avif",
    canOpen: true,
  },
  {
    id: "map",
    name: "Map",
    icon: "map.avif",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills", // was "Terminal"
    icon: "terminal.png",
    canOpen: true,
  },
  {
    id: "iStore",
    name: "Feature",
    icon: "iStore.avif",
    canOpen: true,
  },
  {
    id: "setting",
    name: "Feature",
    icon: "setting.avif",
    canOpen: true,
  },
  //   {
  //   id: "line",
  //   name: "",
  //   icon: "lines.png",
  //   canOpen: true,
  // },
  // {
  //   id: "kodu",
  //   name: "",
  //   icon: "lines.png",
  //   canOpen: true,
  // },
  {
    id: "folder",
    name: "Projects", 
    icon: "folder.png",
    canOpen: false,
  },
  {
    id: "trash",
    name: "Bin", // was "Trash"
    icon: "trash.png",
    canOpen: false,
  },
];

const blogPosts = [
  // {
  //   id: 1,
  //   date: "Oct-2025 / Present",
  //   title:"I’m currently learning data structures and algorithms.",
  //   image: "/images/blog4.jpg",
  //   link: "https://leetcode.com/u/Bala Shamgithprogrammer",
  // },
  {
    id: 2,
    date: "Mar 2025 / Sep 2025",
    title: "I have completed Web & Frontend Development with proficiency in React.js, JavaScript, APIs, and Tailwind CSS.",
    image: "/images/blog6.jpg",
    link: "https://www.udemy.com/certificate/UC-3fa55b7d-8840-4886-9611-7c50df3dbd24/",
  },
  {
    id: 3,
    date: "Aug 15, 2025",
    title: "Develop a website hosted on Zoho Catalyst with data storage capabilities and API integration.",
    image: "/images/blog5.jpg",
    link: "https://logesh-gemini-clone-60028867691.development.catalystserverless.in/app/index.html",
  },
  
];

const techStack = [
  {
    category: "Programming",
    items: [ "HTML", "CSS", "JavaScript", "TypeScript",],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "JavaScript", "TypeScript"],
  },
  // {
    //   category: "Mobile",
    //   items: ["React Native", "Flutter"],
    //   // },
  {
    category: "Styling",
    items: ["Tailwind", "CSS"],
  },
  // {
  //   category: "Backend",
  //   items: ["Node.js", "Express", "Spring Boot", "Django"],
  // },
  // {
  //   category: "Database",
  //   items: ["MySQL", "MongoDB"],
  // },
  {
    category: "Dev Tools",
    items: ["GitHub",],
  },
];

const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/balashamgi-lgtm",
  },
  // {
  //   id: 2,
  //   text: "Platform",
  //   icon: "/icons/atom.svg",
  //   bg: "#4bcb63",
  //   link: "https://mrBala Shamgith.web.app/",
  // },
  // {
  //   id: 3,
  //   text: "LinkedIn",
  //   icon: "/icons/linkedin.svg",
  //   bg: "#05b6f6",
  //   link: "https://www.linkedin.com/in/MrBala Shamgith/",
  // },
  // {
  //   id: 4,
  //   text: "Twitter/X",
  //   icon: "/icons/twitter.svg",
  //   bg: "#ff866b",
  //   link: "https://x.com/Bala Shamgith_dev",
  // },

];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
  },
];

const gallery = [
  {
    id: 1,
    img: "/images/gal1.png",
  },
  {
    id: 2,
    img: "/images/gal2.png",
  },
  {
    id: 3,
    img: "/images/gal3.png",
  },
  {
    id: 4,
    img: "/images/gal4.png",
  },
];

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
};

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    {
      id: 5,
      name: "Excel Sheets - Modern Spreadsheet App",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-5", // icon position inside Finder
      windowPosition: "top-[15vh] right-20", // optional: Finder window position
      children: [
        {
          id: 1,
          name: "Excel Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Organizes data efficiently using rows and columns for easy entry, viewing, and management.",
            "Performs calculations automatically with built-in formulas and functions to reduce manual work.",
            "Supports data analysis & visualization through sorting, filtering, and charts.",
            "Improves productivity and accuracy by minimizing errors and saving time on repetitive tasks.",
          ],
        },
        {
          id: 2,
          name: "excelssheets.web.app",
          icon: "/images/safari.avif",
          kind: "file",
          fileType: "url",
          href: "https://excelssheets.web.app",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "excel.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/project-1.png",
        },
        {
          id: 5,
          name: "Github.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/MrBala Shamgith/ExcelSheet",
          position: "top-60 right-20",
        },
      ],
    },

    // ▶ Project 2
    {
      id: 6,
      name: "Problem Solving | A2Z Sheet Lister",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-52 right-80",
      windowPosition: "top-[40vh] left-60",
      children: [
        {
          id: 1,
          name: "Problem Solving Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 right-10",
          description: [
            "Solved 100+ problems across Arrays, Strings, LinkedList, HashMap, Stack, Queue, and basic Tree concepts, strengthening core DSA fundamentals.",
            "Applied optimal approaches like Two Pointers, Sliding Window, Hashing, and Recursion to improve time and space complexity.",
            "Built logical thinking skills by converting real-world problems into efficient algorithms and clean, readable code.",
            "Consistently practiced on problem-solving platforms, improving debugging skills, edge-case handling, and performance optimization.",
          ],
        },
        {
          id: 2,
          name: "streetsidecoders.web.app",
          icon: "/images/safari.avif",
          kind: "file",
          fileType: "url",
          href: "https://streetsidecoders.web.app",
          position: "top-20 left-20",
        },
        {
          id: 4,
          name: "StreetsideCoder.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 left-80",
          imageUrl: "/images/project-2.png",
        },
        {
          id: 5,
          name: "Github.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/MrBala Shamgith/StreetsideCoder",
          position: "top-60 left-5",
        },
      ],
    },

    // ▶ Project 3
    {
      id: 7,
      name: "Cocktail Juice Web",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-80",
      windowPosition: "top-[50vh] right-80",
      children: [
        {
          id: 1,
          name: "Cocktail Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Developed an interactive cocktail showcase web app using React.js, Tailwind CSS, and GSAP animations, boosting user engagement and visual experience by 45%.",
            "Built a responsive and animated UI with React.js & Tailwind CSS, improving page interaction and retention by 40%.",
            "Integrated GSAP-based smooth animations, enhancing UI responsiveness and visual appeal by 50%.",
          ],
        },
        {
          id: 2,
          name: "cocktails.web.app",
          icon: "/images/safari.avif",
          kind: "file",
          fileType: "url",
          href: "https://logesh-cocktails.web.app/",
          position: "top-10 right-20",
        },
        {
          id: 4,
          name: "cocktails.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/project-3.png",
        },
        {
          id: 5,
          name: "Github.fig",
          icon: "/images/plain.png",
          kind: "file",
          fileType: "fig",
          href: "https://github.com/MrBala Shamgith/Juicy-website",
          position: "top-60 right-20",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/images/about4.png",
    },
    {
      id: 2,
      name: "casual-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-28 right-72",
      imageUrl: "/images/about2.png",
    },
    {
      id: 3,
      name: "conference-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-52 left-80",
      imageUrl: "/images/about3.png",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-60 left-5",
      subtitle: "Meet the Frontend Developer Behind the Code",
      image: "/images/about5.png",
      description: [
        "Hey! I’m Bala Shamgith 👋, a Frontend Developer with strong fundamentals in Data Structures and Algorithms and hands-on experience in building responsive, user-friendly web applications.",
        "I specialize in JavaScript, React.js, HTML, CSS, and modern UI frameworks, with a focus on clean code, performance, and responsive design. I enjoy solving real-world problems through efficient algorithms and continuously improving my problem-solving skills.",
        "Currently, I’m actively learning and applying DSA concepts and building React.js projects to strengthen my frontend development capabilities. I’m always eager to learn new technologies and collaborate on impactful software solutions.",
        // "Outside of dev work, you'll find me tweaking layouts at 2AM, sipping overpriced coffee, or impulse-buying gadgets I absolutely convinced myself I needed 😅",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      // you can add `href` if you want to open a hosted resume
      // href: "/your/resume/path.pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/trash-1.png",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80",
      imageUrl: "/images/trash-2.png",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  showcase: { isOpen: true, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
