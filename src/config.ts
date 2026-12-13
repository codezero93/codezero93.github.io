// All site content lives here. Edit this file and push — the site rebuilds itself.

export const siteConfig = {
  firstName: "Samran",
  lastName: "Ali",
  role: "Mobile Application Developer & Solution Architect",
  location: "Riyadh, Saudi Arabia",
  description:
    "Samran Ali — Mobile Application Developer (Flutter & native Android/iOS) and Solution Architect (AWS) in Riyadh, focused on agentic AI.",

  // Intro paragraph. Text inside **double stars** is shown in bold.
  intro:
    "I'm a **Mobile Application Developer** and **Solution Architect** with 9+ years of shipping production apps across Android, iOS, web, and desktop, and designing the AWS cloud systems behind them. I specialize in Flutter and native Kotlin and Swift, with apps reaching 100K+ downloads across stores and a 27% cut in AWS infrastructure costs. I'm currently focused on **agentic AI**, building LLM-powered features into real products.",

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
      role: "Senior Mobile Application Developer & Solution Architect",
      period: "Jul 2019 — Present",
      location: "Riyadh",
      details: [
        "Built 5+ production Flutter apps, including Ektefa and Cadre (100K+ downloads across stores), on Google Play, the App Store, Huawei AppGallery, and Microsoft Store.",
        "Owned Ektefa (HR and payroll) for 6+ years, growing it into connected products: Muaref, Cadre, and Nafeth.",
        "Turned requirements from HR, payroll, and operations stakeholders into solution designs and technical specs.",
        "Designed the AWS architecture behind the apps for availability, scale, and cost, with role-based access to sensitive payroll and patient data.",
        "Used EC2 with Load Balancing and Auto Scaling, RDS (PostgreSQL), S3, CloudFront, VPC, IAM, and CloudWatch.",
        "Planned backup and disaster recovery with automated RDS snapshots and Multi-AZ deployment for business continuity.",
        "Cut AWS infrastructure costs by 27% through regular cost reviews and right-sizing of instances and storage.",
        "Produced architecture docs (system diagrams, data flows, API contracts) to align mobile, backend, and QA teams.",
        "Built an LLM-powered feature with the OpenAI and Claude APIs, letting users ask questions and take actions.",
      ],
    },
    {
      company: "Systems Integration",
      role: "Mobile Application Developer (Native Android)",
      period: "Feb 2017 — Jul 2019",
      location: "Karachi",
      details: [
        "Built and published 7 native Android apps (Kotlin/Java) to Google Play, owning development and release end to end.",
        "Integrated REST APIs, Bluetooth, GPS, Google Maps, and push notifications into enterprise workflows.",
      ],
    },
  ],
  projects: [
    {
      title: "Ektefa",
      category: "HR & Payroll",
      description:
        "Cloud HR system for payroll, attendance, leave, and employee records, used by companies across Saudi Arabia. 50K+ downloads; I've led the app for over six years.",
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
        "Job-hunting app that connects candidates directly with employers already on Ektefa. 50K+ downloads.",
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
        "Vehicle management and rental software built as a Flutter desktop app.",
      screenshots: [] as string[],
      image: "",
      href: "https://apps.microsoft.com/detail/9pk20ph53l2v",
      links: [{ label: "Microsoft Store", href: "https://apps.microsoft.com/detail/9pk20ph53l2v" }],
    },
  ],

  expertise: [
    ["Flutter & native mobile", "Flutter and Dart across mobile, web, and desktop, with Kotlin and Swift where the platform needs it. MVVM and Clean Architecture, with Bloc and Provider for state management."],
    ["Solution architecture", "Designing systems end to end on AWS for availability, scale, security, and cost: EC2, Load Balancing, Auto Scaling, RDS, S3, CloudFront, VPC, IAM, and CloudWatch."],
    ["Agentic AI", "Building AI agents that break a goal into steps, call tools and APIs, and act on real data, using LangChain with the Claude and OpenAI APIs. I ground their answers with RAG over vector databases and have shipped LLM features inside a production app."],
    ["Backend & data", "Node.js, NestJS, and FastAPI services and REST APIs, with PostgreSQL, MySQL, MongoDB, and vector databases."],
    ["DevOps & delivery", "Docker, Git, and CI/CD with Codemagic and GitHub Actions, taking apps from commit to Google Play, the App Store, and Microsoft Store."],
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
