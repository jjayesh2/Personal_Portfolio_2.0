export interface FeaturedProject {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  badge?: string;
  shortDescription: string;
  problem: string;
  whatIBuilt: string;
  stack: string[];
  role: string;
  githubUrl: string | null;
  liveUrl: string | null;
  screenshots: { src: string; alt: string; width: number; height: number }[];
  screenshotTodo?: string;
}

export interface MoreProject {
  id: string;
  title: string;
  status?: string;
  description: string;
  stack: string[];
  githubUrl: string | null;
  todoNote?: string;
}

export interface AchievementItem {
  id: string;
  event: string;
  date: string;
  category: 'Hackathon' | 'Bootcamp';
  project: string | null;
  result: string;
  role: string;
  notes?: string;
  repoUrl?: string | null;
  todoNote?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  category: 'Hackathons' | 'Certifications' | 'Bootcamps';
  lowEmphasis?: boolean;
  fileSrc: string | null; // WebP image or PDF in /assets/certificates/
  fileType?: 'image' | 'pdf';
  alt: string;
  width?: number;
  height?: number;
  todoNote?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  period: string;
  summary: string;
  liveLinks?: { label: string; url: string }[];
  todoNote?: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export const SITE_META = {
  // TODO: [CONFIRM deployed custom/Vercel domain URL] and update canonicals + sitemap.xml + robots.txt if changed
  baseUrl: 'https://jayeshjadhav.vercel.app',
  ogImage: '/assets/og-card.png',
};

export const IDENTITY = {
  fullName: 'Jayesh Sanjay Jadhav',
  displayName: 'Jayesh Jadhav',
  location: 'Nashik, Maharashtra, India',
  githubUrl: 'https://github.com/jjayesh2',
  githubHandle: 'github.com/jjayesh2',
  linkedinUrl: 'https://www.linkedin.com/in/jayeshjadhav11',
  linkedinHandle: 'linkedin.com/in/jayeshjadhav11',
  email: 'jayeshjadhavv11@gmail.com' as string | null,
  headline: 'Java Full Stack + AI/ML developer, targeting SDE internships and roles in January 2027.',
  tagline: 'Java Full Stack + AI/ML developer from Nashik',
  oneLineSummary:
    'I build full-stack Java and React web platforms, payment risk engines, and applied AI prototypes.',
  bio: [
    'I am Jayesh Sanjay Jadhav, a third-year Computer Engineering student in Nashik, Maharashtra, India, and an aspiring Java AI developer. I build enterprise applications using Java, Spring Boot, and Spring AI, and I enjoy turning real problems into working, scalable software.',
    'I also lead teams in hackathons and work on projects that combine backend engineering with AI.',
  ],
  photo: {
    src: '/assets/photos/jayesh-profile.webp',
    alt: 'Portrait of Jayesh Sanjay Jadhav, Java Full Stack and AI/ML developer in Nashik',
    width: 640,
    height: 640,
  },
  resumePdfUrl: '/assets/resume.pdf' as string | null,
};

export const HERO_STATS = [
  { label: 'International hackathon finalist', code: 'STAT-01' },
  { label: '3x national finalist', code: 'STAT-02' },
  { label: 'Apicurio Registry open-source', code: 'STAT-03' },
   { label: 'Internshala Student Partner Program', code: 'STAT-04' },
] as const;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: 'kumbh-setu',
    code: 'PRJ // 01',
    title: 'Kumbh Setu',
    subtitle: 'Smart Pilgrim Platform for Kumbh Mela 2026',
    shortDescription:
      'Three-role web platform (Pilgrim, Vendor, Admin) with interactive facility maps, crowd-avoiding OSRM walking routes, SOS alerts, and multilingual support.',
    problem:
      'Pilgrims at large events like Kumbh Mela struggle to locate essential facilities, avoid dense crowd bottlenecks while walking, file missing-person reports, and reach emergency help quickly.',
    whatIBuilt:
      'I built a three-role web platform (Pilgrim, Vendor, Admin) using React, TypeScript, Leaflet, and OpenStreetMap. It maps 20+ facilities and crowd-density zones, computes crowd-avoiding walking routes with the OSRM API comparing direct versus safer paths, and provides SOS alerts via the Geolocation API with a cancellable countdown pushed live to the admin dashboard. It also supports lost-person reports with map pins, vendor stall registration with admin approve/reject, English, Hindi, and Marathi languages, and a keyword-based help chatbot.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Leaflet', 'OpenStreetMap'],
    role: 'Full-stack frontend architecture & map integration',
    githubUrl: 'https://github.com/jjayesh2/Kumbh-Setu',
    // TODO: [CONFIRM Live URL for Kumbh Setu]
    liveUrl: null,
    screenshots: [],
    screenshotTodo: 'TODO: Add WebP screenshots in public/assets/projects/kumbh-setu/',
  },
  {
    slug: 'payguard',
    code: 'PRJ // 02',
    title: 'PayGuard',
    subtitle: 'Real-Time Payment Fraud Detection',
    shortDescription:
      'Spring Boot and React payment risk system with Razorpay test-mode integration, HMAC-SHA256 webhook checks, and a 30-second reconciliation scheduler.',
    problem:
      'Online payment flows face velocity abuse, payload amount tampering, IP anomalies, and state mismatches between local databases and payment gateways.',
    whatIBuilt:
      'I built a Spring Boot and React fraud detection system integrated with Razorpay in test mode. Its risk scoring engine detects velocity attacks (3+ orders in 60 seconds), amount tampering, and IP anomalies, flagging transactions above a 70-point threshold. Webhooks are verified with HMAC-SHA256 signatures, and a 30-second reconciliation scheduler compares local and gateway records. An admin dashboard built with React and Recharts displays flagged events, packaged with Docker for Render and Vercel.',
    stack: ['Java', 'Spring Boot', 'React', 'Tailwind CSS', 'H2', 'Docker'],
    role: 'Backend & frontend developer',
    // TODO: [CONFIRM PayGuard GitHub repo URL]
    githubUrl: 'https://github.com/jjayesh2/PAY-GUARD-',
    // TODO: [CONFIRM PayGuard live URL]
    liveUrl: null,
    screenshots: [],
    screenshotTodo: 'TODO: Add WebP screenshots in public/assets/projects/payguard/',
  },
  {
    slug: 'autonomix',
    code: 'PRJ // 03',
    title: 'Autonomix',
    subtitle: 'Pay-Per-Call AI Agent Marketplace',
    shortDescription:
      'Agent marketplace using HTTP 402 / x402 micropayments on Base Sepolia testnet with atomic budget caps, replay protection, and 40 passing automated tests.',
    problem:
      'AI agents need a programmatic way to discover external agents, validate structured responses, and pay per call without manual billing or replay vulnerabilities.',
    whatIBuilt:
      'I built a pay-per-call AI agent marketplace where agents discover and pay other agents using HTTP 402 / x402 micropayments on the Base Sepolia testnet. The platform enforces atomic budget caps, replay protection, JSON-schema output validation, and task planning via Google Gemini. It ships with separate Customer, Developer, and Admin portals and has 40 passing automated tests.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'Ethers.js', 'Gemini'],
    role: 'Full-stack & protocol integration',
    githubUrl: 'https://github.com/jjayesh2/Autonomix',
    liveUrl: null,
    screenshots: [],
    screenshotTodo: 'TODO: Add WebP screenshots in public/assets/projects/autonomix/',
  },
  {
    slug: 'ocean-embed',
    code: 'PRJ // 04',
    title: 'OCEAN-EMBED',
    subtitle: 'Subsurface Ocean Temperature Reconstruction Prototype',
    badge: 'Prototype',
    shortDescription:
      'Smart India Hackathon 2026 prototype with 3D ocean visualization, Copernicus GLORYS12V1 and 120 INCOIS ARGO float validation, and a pluggable model adapter.',
    problem:
      'Evaluating subsurface ocean temperature reconstructions requires aligning reanalysis grids with sparse float measurements and verifying physical water-column stability.',
    whatIBuilt:
      'I built a prototype interactive 3D ocean visualization and validation dashboard for Smart India Hackathon 2026 using Copernicus GLORYS12V1 reanalysis data and 120 INCOIS ARGO floats in the North Indian Ocean. The Python pipeline includes custom physics modules (seawater density, vertical stability, heat content) and RMSE, MAE, bias, and Pearson metrics, behind an adapter layer designed so a trained model can plug in later.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Three.js', 'Python'],
    role: '3D dashboard & data pipeline developer',
    githubUrl: 'https://github.com/jjayesh2/OCEAN-EMBED',
    // TODO: [CONFIRM OCEAN-EMBED Vercel URL]
    liveUrl: null,
    screenshots: [],
    screenshotTodo: 'TODO: Add WebP screenshots in public/assets/projects/ocean-embed/',
  },
  {
    slug: 'lifeloop',
    code: 'PRJ // 05',
    title: 'LifeLoop',
    subtitle: 'Blood Supply Chain Optimization',
    badge: 'National Finalist',
    shortDescription:
      'Multi-branch blood unit routing built with MILP optimization and WebSocket live telemetry for shortages and disasters. National finalist at PVGCOE.',
    problem:
      'Multi-branch blood networks need a fast way to decide how units should move between branches during acute shortages and disaster events.',
    whatIBuilt:
      'As a team member for the PVGCOE Nashik national hackathon, I helped build a multi-branch blood supply chain system that uses Mixed-Integer Linear Programming (MILP) optimization to plan unit transfers between branches alongside WebSocket live telemetry for shortages and disasters.',
    stack: ['MILP Optimization', 'WebSockets'],
    role: 'Team member',
    githubUrl: 'https://github.com/jjayesh2/Life-Loop',
    liveUrl: null,
    screenshots: [
      {
        src: '/assets/projects/lifeloop-dashboard.webp',
        alt: 'LifeLoop Metropolitan Blood Logistics Dashboard screenshot built for PVGCOE Hack-A-Night 2026',
        width: 1024,
        height: 576,
      },
    ],
  },
];

export const MORE_PROJECTS: MoreProject[] = [
  {
    id: 'jobconnect',
    title: 'JobConnect',
    status: 'In progress',
    description:
      'Job portal built in Java 17, Jakarta Servlets, JSP, and MySQL with JDBC, HikariCP connection pooling, BCrypt password hashing, email OTP via Jakarta Mail, and Maven WAR packaging for Apache Tomcat.',
    stack: ['Java 17', 'Servlets/JSP', 'JDBC', 'HikariCP', 'MySQL', 'Maven', 'Tomcat'],
    githubUrl: 'https://github.com/jjayesh2/jobSeeker',
  },
  {
    id: 'jcache',
    title: 'JCache',
    description: 'Core Java LRU cache library.',
    stack: ['Java'],
    // TODO: [CONFIRM JCache GitHub repo URL]
    githubUrl: null,
    todoNote: 'TODO: Add JCache repo URL in src/data/content.ts',
  },
  {
    id: 'surakshachain',
    title: 'SuRakshaChain',
    description:
      'Personal 3-layer UPI fraud prevention concept combining Isolation Forest / XGBoost scoring, federated intelligence, and a Solidity audit layer on Polygon Amoy.',
    stack: ['Python', 'Isolation Forest', 'XGBoost', 'Solidity', 'Polygon Amoy'],
    // TODO: [CONFIRM SuRakshaChain GitHub repo URL]
    githubUrl: null,
    todoNote: 'TODO: Add SuRakshaChain repo URL in src/data/content.ts',
  },
  {
    id: 'the-4-am-code',
    title: 'The 4 AM Code',
    description: 'Personal habit tracker with streaks.',
    stack: ['Next.js', 'TypeScript', 'Supabase'],
    githubUrl: 'https://github.com/jjayesh2/The_4-AM_Code',
  },
  {
    id: 'catalyst-ai',
    title: 'Catalyst AI',
    description:
      'React, Node.js, and Python application using the OpenAI API for catalyst design predictions.',
    stack: ['React', 'Node.js', 'Python', 'OpenAI API'],
    githubUrl: null,
    // TODO: [CONFIRM details; per brief do NOT show accuracy or time-saved numbers]
    todoNote: 'TODO: Add Catalyst AI repo URL in src/data/content.ts',
  },
];

export const OPEN_SOURCE = {
  project: 'Apicurio Registry',
  program: 'LFX Mentorship Fall 2026 Application',
  summary:
    'I contributed to Apicurio Registry through my LFX Mentorship Fall 2026 application. I studied the codebase and the outbox event pattern, targeted issue #8426 (CloudEvents webhook notifications), and submitted PR #9249 (a locale fix in StringUtil). The PR was closed as a duplicate and accepted as a valid application contribution.',
  issueNumber: '#8426',
  prNumber: '#9249',
  // TODO: [CONFIRM Apicurio Registry PR #9249 URL]
  prUrl: null as string | null,
};

export const EDUCATION = {
  degree: 'BE Computer Engineering',
  institution:
    "KVN Naik SPS' Loknete Gopinathji Munde Institute of Engineering Education & Research, Nashik (SPPU)",
  shortInstitution:
    "KVN Naik SPS' Loknete Gopinathji Munde Institute of Engineering Education & Research",
  period: 'Jul 2024 - Jun 2028',
  cgpa: '8.23',
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'freelance-fullstack',
    role: 'Freelance Full-Stack Web Developer',
    organization: 'Self-employed',
    type: 'Remote',
    period: 'Aug 2026 - present',
    summary: 'Delivered 2 client web projects covering development, implementation, and delivery.',
    // TODO: [CONFIRM live links for client sites]
    liveLinks: [],
    todoNote: 'TODO: Add client site links in src/data/content.ts',
  },
  {
    id: 'internshala-partner',
    role: 'Internshala Student Partner',
    organization: 'Internshala',
    type: 'Campus',
    period: 'Nov 2025 - Jan 2026',
    summary: 'Promoted internships and training programs to peers on campus.',
  },
  {
    id: 'hackathon-team-leader',
    role: 'Hackathon Team Leader',
    organization: 'Hackathons',
    type: 'Leadership',
    period: '2024 - present',
    summary:
      'Led student teams as team leader across multiple hackathons, reaching national and international finalist rounds.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ai4sdg-2026',
    event: 'AI4SDG "INNOVATE 4 IMPACT" Global Hackathon 2026',
    date: '12 Sept 2026',
    category: 'Hackathon',
    // TODO: [CONFIRM project name and repo for AI4SDG]
    project: 'Women Safety',
    result: 'Top 60 of 900+ teams, grand finale (Certificate of participation)',
    role: 'Team Lead and Backend Developer (Team Astra Codex)',
    repoUrl: 'https://github.com/jjayesh2/Safe_Route',
    todoNote: 'TODO: Add AI4SDG project name and repo URL in src/data/content.ts',
  },
  {
    id: 'pvgcoe-2026',
    event: 'Hack-A-Night 2026 — PVGCOE Nashik National Hackathon',
    date: '9–10 Oct 2026',
    category: 'Hackathon',
    project: 'LifeLoop',
    result: 'National finalist',
    role: 'Development & Strategy Lead',
    repoUrl: 'https://github.com/jjayesh2/Life-Loop',
  },
  {
    id: 'dyp-kurukshetra-2026',
    event: 'Kurukshetra — National Level Hackathon (D. Y. Patil, Pune)',
    date: '2026',
    category: 'Hackathon',
    // TODO: [CONFIRM project name and repo for Kurukshetra DYP Pune]
    project: 'AutoNomics',
    result: 'Top 20 out of 70 teams in domain (Certificate of Appreciation)',
    role: 'Team & Strategy Lead',
    repoUrl: 'https://github.com/jjayesh2/Autonomix',
    todoNote: 'TODO: Add Kurukshetra project name and repo URL in src/data/content.ts',
  },
  {
    id: 'met-2026',
    event: 'MET Bhujbal Knowledge City, Nashik (24-Hour Hackathon)',
    date: '17–18 Sept 2026',
    category: 'Hackathon',
    project: 'Theme: Kumbh Mela Innovation',
    result: '4th rank, one of 4 finalist teams',
    role: 'Team & Strategy Lead (Team Tejomay)',
    repoUrl: 'https://github.com/jjayesh2/Kumbh-Setu',

  },
  {
    id: 'ide-bootcamp-2026',
    event: 'IDE Bootcamp (Edition 3)',
    date: 'Apr 2026',
    category: 'Bootcamp',
    project: 'Third Eye (Team Crimex AI)',
    result: 'National finalist — selected for the national bootcamp by AICTE and the Ministry of Education',
    role: 'CFO / Strategy (Team Crimex AI)',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'oracle-ai-foundations',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle University',
    date: '30 Oct 2025 - 30 Oct 2027',
    category: 'Certifications',
    fileSrc: '/assets/certificates/oracle-ai-foundations.webp',
    fileType: 'image',
    width: 1400,
    height: 1081,
    alt: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate certificate earned by Jayesh Sanjay Jadhav',
  },
  {
    id: 'ai4sdg-participation',
    title: 'INNOVATE 4 IMPACT: AI4SDG Global Hackathon 2026',
    issuer: 'Bharati Vidyapeeth Pune & IEEE WIE',
    date: '12 Sept 2026',
    category: 'Hackathons',
    fileSrc: '/assets/certificates/ai4sdg-global-hackathon-2026.webp',
    fileType: 'image',
    width: 1400,
    height: 989,
    alt: 'AI4SDG Global Hackathon 2026 participation certificate for Jayesh Sanjay Jadhav',
  },
  {
    id: 'pvgcoe-hack-a-night',
    title: 'Hack-A-Night 2026 (24-Hour Hackathon)',
    issuer: "Pune Vidyarthi Griha's College of Engineering, Nashik",
    date: '2026',
    category: 'Hackathons',
    fileSrc: '/assets/certificates/pvgcoe-hack-a-night-2026.webp',
    fileType: 'image',
    width: 1400,
    height: 787,
    alt: 'Hack-A-Night 2026 24-hour hackathon certificate at PVGCOE Nashik for Jayesh Sanjay Jadhav',
  },
  {
    id: 'dyp-kurukshetra-jayesh',
    title: 'Kurukshetra — National Level Hackathon (Individual Appreciation)',
    issuer: 'D. Y. Patil Institute of Technology (DYP DPU), Pune — CSI & Team DevKraft',
    date: '2026',
    category: 'Hackathons',
    fileSrc: '/assets/certificates/dyp-kurukshetra-jayesh.webp',
    fileType: 'image',
    width: 1400,
    height: 989,
    alt: 'Kurukshetra National Level Hackathon Certificate of Appreciation at DYP Pune for Jayesh Sanjay Jadhav',
  },
  {
    id: 'dyp-kurukshetra-team',
    title: 'Kurukshetra — National Level Hackathon (Team Tejomay)',
    issuer: 'D. Y. Patil Institute of Technology (DYP DPU), Pune — CSI & Team DevKraft',
    date: '2026',
    category: 'Hackathons',
    fileSrc: '/assets/certificates/dyp-kurukshetra-team-tejomay.webp',
    fileType: 'image',
    width: 1400,
    height: 989,
    alt: 'Kurukshetra National Level Hackathon Team Tejomay Certificate of Appreciation at DYP Pune',
  },
  {
    id: 'ide-bootcamp-edition-3',
    title: 'IDE Bootcamp (Edition 3 - Phase I)',
    issuer: 'AICTE, Ministry of Education & Wadhwani Foundation',
    date: '06–10 Apr 2026',
    category: 'Bootcamps',
    fileSrc: '/assets/certificates/ide-bootcamp-edition-3.webp',
    fileType: 'image',
    width: 1024,
    height: 711,
    alt: 'AICTE Ministry of Education IDE Bootcamp Edition 3 certificate for Jayesh Sanjay Jadhav',
  },
  {
    id: 'wadhwani-ignite-bootcamp',
    title: 'Ignite Bootcamp — Idea to Plan (18 hours)',
    issuer: 'Wadhwani Foundation',
    date: '09 Apr 2026',
    category: 'Bootcamps',
    fileSrc: '/assets/certificates/wadhwani-ignite-bootcamp.webp',
    fileType: 'image',
    width: 1400,
    height: 990,
    alt: 'Wadhwani Foundation Ignite Bootcamp Idea to Plan certificate for Jayesh Sanjay Jadhav',
  },
  {
    id: 'linux-foundation-lfc102',
    title: 'Inclusive Open Source Community Orientation (LFC102)',
    issuer: 'The Linux Foundation',
    category: 'Certifications',
    fileSrc: '/assets/certificates/linux-foundation-lfc102.webp',
    fileType: 'image',
    width: 348,
    height: 348,
    alt: 'Linux Foundation LFC102 Inclusive Open Source Community Orientation badge for Jayesh Sanjay Jadhav',
  },
  {
    id: 'google-gemini-educator',
    title: 'Gemini Certified Educator',
    issuer: 'Google for Education',
    date: '18 Oct 2025 - 17 Oct 2028',
    category: 'Certifications',
    fileSrc: '/assets/certificates/google-gemini-educator.webp',
    fileType: 'image',
    width: 1400,
    height: 1081,
    alt: 'Google for Education Gemini Certified Educator qualification for Jayesh Sanjay Jadhav',
  },
  {
    id: 'google-cloud-genai',
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud & Simplilearn SkillUP',
    date: '15 Sept 2025',
    category: 'Certifications',
    fileSrc: '/assets/certificates/google-cloud-genai.webp',
    fileType: 'image',
    width: 1400,
    height: 989,
    alt: 'Google Cloud Simplilearn Introduction to Generative AI certificate for Jayesh Sanjay Jadhav',
  },
  {
    id: 'microsoft-copilot-prompt',
    title: 'Introduction to Prompt Engineering with GitHub Copilot',
    issuer: 'Microsoft & Simplilearn SkillUP',
    date: '18 Oct 2025',
    category: 'Certifications',
    fileSrc: '/assets/certificates/microsoft-copilot-prompt-eng.webp',
    fileType: 'image',
    width: 1400,
    height: 989,
    alt: 'Microsoft Simplilearn Prompt Engineering with GitHub Copilot certificate for Jayesh Sanjay Jadhav',
  },
  {
    id: 'oracle-ai-badge',
    title: 'Oracle Certified Foundations Associate — AI Badge',
    issuer: 'Oracle',
    date: '2025',
    category: 'Certifications',
    fileSrc: '/assets/certificates/oracle-ai-badge.webp',
    fileType: 'image',
    width: 552,
    height: 276,
    alt: 'Oracle Cloud Infrastructure AI Foundations Associate 2025 badge for Jayesh Sanjay Jadhav',
  },
  {
    id: 'infosys-python',
    title: 'Python Fundamentals',
    issuer: 'Infosys Springboard',
    date: '24 Jun 2025',
    category: 'Certifications',
    fileSrc: '/assets/certificates/infosys-python-fundamentals.webp',
    fileType: 'image',
    width: 1400,
    height: 989,
    alt: 'Infosys Springboard Python Fundamentals certificate for Jayesh Sanjay Jadhav',
  },
  {
    id: 'scaler-java',
    title: 'Java Course — Mastering the Fundamentals',
    issuer: 'Scaler Topics',
    date: '23 Jun 2025',
    category: 'Certifications',
    fileSrc: '/assets/certificates/scaler-java-fundamentals.webp',
    fileType: 'image',
    width: 1024,
    height: 756,
    alt: 'Scaler Topics Java Mastering the Fundamentals certificate for Jayesh Sanjay Jadhav',
  },
  {
    id: 'scaler-git',
    title: 'Git Tutorial Module',
    issuer: 'Scaler Topics',
    category: 'Certifications',
    fileSrc: '/assets/certificates/scaler-git-tutorial.webp',
    fileType: 'image',
    width: 1024,
    height: 756,
    alt: 'Scaler Topics Git Tutorial Module certificate for Jayesh Sanjay Jadhav',
  },
  {
    id: 'internshala-isp-doc',
    title: 'Internshala Student Partner — Selection Confirmation',
    issuer: 'Internshala',
    date: 'Nov 2025 - Jan 2026',
    category: 'Certifications',
    fileSrc: '/assets/certificates/internshala-student-partner.webp',
    fileType: 'image',
    width: 1024,
    height: 330,
    alt: 'Internshala Student Partner selection document for Jayesh Sanjay Jadhav',
  },
  {
    id: 'aws-forage',
    title: 'AWS Solutions Architecture Job Simulation',
    issuer: 'Forage',
    category: 'Certifications',
    // TODO: Add certificate image/PDF to public/assets/certificates/
    fileSrc: null,
    alt: 'AWS Solutions Architecture Job Simulation certificate on Forage for Jayesh Sanjay Jadhav',
    todoNote: 'TODO: Add file to public/assets/certificates/',
  },
  {
    id: 'webtech-bootcamp',
    title: 'WebTech Bootcamp (27 hours)',
    issuer: 'NEXT IN SOFT',
    category: 'Bootcamps',
    lowEmphasis: true,
    fileSrc: '/assets/certificates/next-in-soft-webtech.webp',
    fileType: 'image',
    width: 1191,
    height: 1684,
    alt: 'WebTech Bootcamp 27-hour certificate from NEXT IN SOFT for Jayesh Sanjay Jadhav',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    group: 'Languages',
    items: ['Java', 'Python', 'C', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    group: 'Frontend',
    items: ['React', 'Tailwind CSS', 'Vite', 'Bootstrap'],
  },
  {
    group: 'Backend',
    items: ['Spring Boot', 'Node.js/Express', 'Servlets/JSP', 'JDBC'],
  },
  {
    group: 'Data',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'Supabase'],
  },
  {
    group: 'Tools',
    items: ['Git', 'GitHub', 'Docker', 'Vercel', 'IntelliJ IDEA', 'Maven'],
  },
];
