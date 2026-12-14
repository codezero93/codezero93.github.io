// All site content lives here. Edit this file and push — the site rebuilds itself.

export const siteConfig = {
  firstName: "Samran",
  lastName: "Ali",
  role: "Mobile, Cloud & DevOps Engineer",
  location: "Riyadh, Saudi Arabia",
  description:
    "Samran Ali — Mobile, Cloud & DevOps Engineer in Riyadh. Flutter and native apps, AWS and Kubernetes, focused on agentic AI.",

  // Intro paragraph. Text inside **double stars** is shown in bold.
  intro:
    "I'm a **Mobile, Cloud & DevOps Engineer** with 9+ years in software engineering. I build iOS and Android apps in Flutter, Kotlin, and Swift, and run production infrastructure on **AWS** with Kubernetes, Terraform, and CI/CD. I'm currently focused on **agentic AI**, building LLM-powered features into real products.",

  // Optional photo: put it at public/profile.jpg and set "/profile.jpg". "" shows your initials.
  photo: "",

  // Optional CV: put it at public/cv.pdf and set "/cv.pdf". "" hides the CV links.
  cvUrl: "/cv.pdf",

  social: {
    email: "samraan.ali.93@gmail.com",
    linkedin: "https://linkedin.com/in/samraan-ali",
    github: "https://github.com/codezero93",
  },

  work: [
    {
      company: "ZADIP Group",
      role: "Cloud & DevOps Engineer",
      period: "Sep 2023 — Present",
      location: "Riyadh",
      details: [
        "Run 5 production Kubernetes clusters (Amazon EKS and Alibaba Cloud ACK) hosting 36 applications.",
        "Cut AWS infrastructure costs by 27% by right-sizing EC2 and removing unused resources.",
        "Built CI/CD pipelines with Jenkins, GitHub Actions, Docker, and Amazon ECR, and manage infrastructure with Terraform.",
        "Run a 1 TB SQL Server with tested restores that recover the full database in about 35 minutes.",
      ],
    },
    {
      company: "ZADIP Group",
      role: "Senior Mobile Application Developer",
      period: "Jul 2019 — Aug 2023",
      location: "Riyadh",
      details: [
        "Built and released Ektefa, Cadre, Muaref, and Nafeth in Flutter, Kotlin, and Swift, with 100K+ combined downloads.",
        "Released to Google Play, the App Store, Huawei AppGallery, and Microsoft Store through Codemagic CI/CD.",
        "Built an LLM-powered feature with the OpenAI and Claude APIs, letting users ask questions and take actions.",
      ],
    },
    {
      company: "Systems Integration",
      role: "Mobile Application Developer (Native Android)",
      period: "Feb 2017 — Jul 2019",
      location: "Karachi",
      details: [
        "Built and published 7 native Android apps (Kotlin/Java) to Google Play.",
      ],
    },
  ],
  projects: [
    {
      title: "Ektefa",
      category: "HR & Payroll",
      description:
        "HR and payroll app covering salaries, attendance, leave, and employee records.",
      // Phone screenshots (portrait) go in public/projects/. Up to 2 are shown in phone frames.
      screenshots: [] as string[], // e.g. ["/projects/ektefa-1.png", "/projects/ektefa-2.png"]
      image: "", // for wide images instead (desktop/web apps), e.g. "/projects/nafeth.png"
      href: "https://play.google.com/store/apps/details?id=com.zadip.ektefa2&hl=en",
      links: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.zadip.ektefa2&hl=en" },
        { label: "App Store", href: "https://apps.apple.com/sa/app/ektefa-v2/id1479858808" },
      ],
    },
    {
      title: "Cadre",
      category: "Jobs",
      description:
        "Job-hunting platform connecting candidates directly with employers that use Ektefa.",
      screenshots: [] as string[],
      image: "",
      href: "https://play.google.com/store/apps/details?id=com.zadip.cadre&hl=en",
      links: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.zadip.cadre&hl=en" },
        { label: "App Store", href: "https://apps.apple.com/sa/app/%D9%83%D8%A7%D8%AF%D8%B1-%D9%84%D9%84%D8%AA%D9%88%D8%B8%D9%8A%D9%81/id1534710311" },
      ],
    },
    {
      title: "Muaref QR",
      category: "Attendance",
      description:
        "QR and Bluetooth check-in on phones, the web, and wall-mounted kiosk tablets that broadcast as iBeacons, tied into the Ektefa ecosystem.",
      screenshots: [] as string[],
      image: "",
      href: "https://muaref.sa",
      links: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.zadip.muaref_qr3" },
        { label: "App Store", href: "https://apps.apple.com/app/id1506494945" },
      ],
    },
    {
      title: "Nafeth",
      category: "Vehicle rental",
      description:
        "Vehicle management and rental system built as a Flutter desktop app.",
      screenshots: [] as string[],
      image: "",
      href: "https://apps.microsoft.com/detail/9pk20ph53l2v",
      links: [{ label: "Microsoft Store", href: "https://apps.microsoft.com/detail/9pk20ph53l2v" }],
    },
  ],

  expertise: [
    ["Flutter & native mobile", "Flutter and Dart across mobile, web, and desktop, with Kotlin and Swift where the platform needs it."],
    ["Cloud & DevOps", "AWS, Kubernetes (EKS), Terraform, and CI/CD with Jenkins and GitHub Actions."],
    ["Agentic AI", "AI agents that plan steps, call tools and APIs, and act on real data, using LangChain with the Claude and OpenAI APIs and RAG over vector databases."],
    ["Backend & data", "Node.js and FastAPI services, with PostgreSQL, SQL Server, MongoDB, and Redis."],
  ],

  // Add your AWS certification here once you pass, e.g.
  // { name: "AWS Certified Solutions Architect – Associate", note: "Issued December 2026", status: "", href: "https://www.credly.com/badges/..." }
  certifications: [] as { name: string; note: string; status: string; href: string }[],

  education:
    "I hold a BSc in Computer Science from Iqra University, Karachi, and work in English, Arabic, and Urdu.",

  openSource: {
    name: "scrollable_form",
    href: "https://pub.dev/packages/scrollable_form",
    text: "a Flutter package that scrolls a form to its first invalid field.",
  },
};