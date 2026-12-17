/* ==========================================================================
   PROFILE DATA — everything personal on the site lives in this one file.
   Edit the values below and the page updates. Lines marked TODO need
   Ovi's real details. Leave a link as "" to hide it.
   ========================================================================== */

export const profile = {
  name: "Ashraful Islam Mollik Ovi",
  nameLines: ["Ashraful Islam", "Mollik Ovi"],
  shortName: "Ovi",
  initials: "AO",
  role: "Software Engineer",

  // The hero cycles through these.
  roles: ["Software Engineer", "Full-Stack Developer", "Backend Enthusiast", "Problem Solver"],

  location: "Dhaka, Bangladesh", // TODO: confirm
  timezone: "Asia/Dhaka",
  status: "Open to internships & junior roles", // TODO: confirm

  photo: {
    portrait: "assets/img/ovi-portrait",
    avatar: "assets/img/ovi-avatar",
  },

  intro:
    "Computer Science & Engineering student at Daffodil International University. I build clean, reliable software, from well-structured APIs to interfaces that feel good to use.",

  about: [
    "I'm Ovi, a software engineer in the making at the Department of CSE, Daffodil International University. I like understanding how things work end to end: the data model, the API, and the last pixel of the interface.",
    "I care about readable code, honest trade-offs and shipping things that people actually use. Right now I'm sharpening my fundamentals in data structures, system design and backend engineering while building full-stack projects.",
  ],

  facts: [
    { label: "Studying", value: "B.Sc. in CSE, DIU" },
    { label: "Focus", value: "Full-stack & backend" },
    { label: "Based in", value: "Dhaka, Bangladesh" }, // TODO: confirm
    { label: "Languages", value: "Bangla, English" },
  ],

  // Typed out line by line in the About terminal.
  terminal: [
    { cmd: "whoami", out: "Ashraful Islam Mollik Ovi — software engineer" },
    { cmd: "cat education.txt", out: "B.Sc. in CSE @ Daffodil International University" },
    { cmd: "ls ./interests", out: "backend/  web/  system-design/  problem-solving/" },
    { cmd: "echo $STATUS", out: "open to internships & junior roles" },
  ],

  email: "ovi@example.com", // TODO: Ovi's real email
  resume: "", // TODO: e.g. "assets/Ovi_Resume.pdf" (empty hides the button)

  socials: [
    { label: "GitHub", url: "" }, // TODO: https://github.com/<handle>
    { label: "LinkedIn", url: "" }, // TODO: https://www.linkedin.com/in/<handle>
    { label: "Facebook", url: "" }, // TODO (optional)
    { label: "Codeforces", url: "" }, // TODO (optional)
  ],

  skills: {
    // Scrolling strip
    marquee: [
      "Java", "Python", "JavaScript", "TypeScript", "C++", "React", "Next.js",
      "Node.js", "Spring Boot", "PostgreSQL", "MySQL", "MongoDB", "Docker",
      "Git", "Linux", "REST APIs", "Tailwind CSS",
    ],
    groups: [
      {
        title: "Languages",
        icon: "code",
        items: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript", "SQL"],
      },
      {
        title: "Frontend",
        icon: "layout",
        items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive UI"],
      },
      {
        title: "Backend",
        icon: "server",
        items: ["Node.js", "Express", "Spring Boot", "REST APIs", "Auth & JWT"],
      },
      {
        title: "Databases",
        icon: "database",
        items: ["PostgreSQL", "MySQL", "MongoDB", "Redis basics"],
      },
      {
        title: "Tools & DevOps",
        icon: "tool",
        items: ["Git & GitHub", "Docker", "Linux", "Postman", "VS Code", "CI basics"],
      },
      {
        title: "CS Fundamentals",
        icon: "cpu",
        items: ["Data Structures", "Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
      },
    ],
  },

  // SAMPLE projects: replace with Ovi's real work, then set sample: false.
  // hue (0-360) tints each card's generated cover.
  projects: [
    {
      title: "Task Flow API",
      summary: "A REST API for team task management with authentication, role-based access and pagination, documented with OpenAPI.",
      tags: ["Spring Boot", "PostgreSQL", "JWT", "Docker"],
      live: "",
      code: "",
      hue: 82,
      sample: true,
    },
    {
      title: "Campus Chat",
      summary: "Real-time chat for study groups with rooms, typing indicators and message history.",
      tags: ["Node.js", "Socket.IO", "React", "MongoDB"],
      live: "",
      code: "",
      hue: 190,
      sample: true,
    },
    {
      title: "Shopfront",
      summary: "A responsive e-commerce storefront with cart, search and filters, built for speed on mobile.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
      live: "",
      code: "",
      hue: 265,
      sample: true,
    },
    {
      title: "Algo Visualizer",
      summary: "Interactive visualizations of sorting and graph algorithms to make DSA easier to learn.",
      tags: ["JavaScript", "Canvas", "Algorithms"],
      live: "",
      code: "",
      hue: 22,
      sample: true,
    },
  ],

  education: [
    {
      degree: "B.Sc. in Computer Science & Engineering",
      school: "Daffodil International University",
      dept: "Department of CSE",
      period: "In progress", // TODO: e.g. "2023 — Present"
      notes: ["Data Structures & Algorithms", "Object-Oriented Programming", "Database Systems", "Operating Systems", "Computer Networks", "Software Engineering"],
    },
  ],

  principles: [
    { title: "Readable over clever", text: "Code is read far more than it is written, so I name things carefully and keep functions small." },
    { title: "Ship, then sharpen", text: "Get a working version in front of people early, then improve it with real feedback." },
    { title: "Understand the whole stack", text: "From the database schema to the button state, I like knowing why each layer works." },
    { title: "Learn in public", text: "I share what I build and learn, and I'm always happy to pair and review." },
  ],
};
