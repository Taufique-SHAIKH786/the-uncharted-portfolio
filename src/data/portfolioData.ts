import {
  ConstellationNode,
  InterestArtefact,
  ProcessStage,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const BRAND = {
  firstName: 'TAUFIQUE',
  lastName: 'SHAIKH',
  fullName: 'Taufique Shaikh',
  monogram: 'TS',
  identity: 'THE UNCHARTED',
  tagline: 'A WORLD BEYOND CODE',
  heroIntro:
    'Building practical software, exploring modern AI workflows, and turning ideas into thoughtful digital experiences.',
  positioningTitle: 'Third-Year B.Sc. Information Technology',
  positioningTags: [
    'Application Development',
    'Frontend Engineering',
    'AI-Assisted Workflows',
    'Creative Problem Solving',
  ],
  location: 'Mumbai, Maharashtra, India',
  github: 'https://github.com/Taufique-SHAIKH786',
  linkedin: 'https://www.linkedin.com/in/taufique-shaikh-476b1b445',
  verifiedEmail: '' as string,
};

export const NAV_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'worlds', label: 'Worlds' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'interests', label: 'Beyond' },
  { id: 'expression', label: 'Shayari' },
  { id: 'education', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const;

export const CONSTELLATION_NODES: ConstellationNode[] = [
  {
    id: 'precision',
    code: '01',
    title: 'PRECISION',
    subtitle: 'Archery • Focus & Direction',
    description:
      'A metallic bow-and-arrow form with concentric target rings—representing focus, patience, and measured aim.',
    actionLabel: 'Enter World 02: The Aim',
    targetSection: '#worlds',
    orbitRadius: 4.9,
    orbitSpeed: 0.24,
    orbitTilt: 0.28,
    initialAngle: 0.2,
    yOffset: 0.9,
  },
  {
    id: 'innovation',
    code: '02',
    title: 'INNOVATION',
    subtitle: 'Technology • Development & AI Workflows',
    description:
      'A rotating metallic core with wireframe circuit geometry—representing practical software building and AI-assisted experimentation.',
    actionLabel: 'Inspect Capabilities',
    targetSection: '#skills',
    orbitRadius: 5.5,
    orbitSpeed: -0.19,
    orbitTilt: -0.22,
    initialAngle: 1.35,
    yOffset: -0.5,
  },
  {
    id: 'freedom',
    code: '03',
    title: 'FREEDOM',
    subtitle: 'Horse Riding • Scale & Movement',
    description:
      'A sculpted metallic horse crest suspended along an elevated arc—reflecting balance, trust in motion, and open horizons.',
    actionLabel: 'Enter World 01: The Freedom',
    targetSection: '#worlds',
    orbitRadius: 6.1,
    orbitSpeed: 0.16,
    orbitTilt: 0.36,
    initialAngle: 2.5,
    yOffset: 1.2,
  },
  {
    id: 'discipline',
    code: '04',
    title: 'DISCIPLINE',
    subtitle: 'Swordsmanship • Stillness & Control',
    description:
      'A forged silver blade rotating with deliberate control—reflecting composure, timing, and inner steadiness.',
    actionLabel: 'Enter World 03: The Discipline',
    targetSection: '#worlds',
    orbitRadius: 5.2,
    orbitSpeed: -0.27,
    orbitTilt: -0.32,
    initialAngle: 3.65,
    yOffset: -1.1,
  },
  {
    id: 'expression',
    code: '05',
    title: 'EXPRESSION',
    subtitle: 'Shayari & Poetry • Language & Ink',
    description:
      'Flowing metallic ink ribbons suspended in space—honoring Hindi, Urdu, and English verse.',
    actionLabel: 'Enter The Expression',
    targetSection: '#expression',
    orbitRadius: 5.8,
    orbitSpeed: 0.21,
    orbitTilt: 0.18,
    initialAngle: 4.8,
    yOffset: 0.35,
  },
  {
    id: 'creation',
    code: '06',
    title: 'CREATION',
    subtitle: 'The Works • Real Technical Builds',
    description:
      'Interlocking architectural monoliths representing VisionGuard, Smart Construction Site Safety, and CIVO.',
    actionLabel: 'Explore Projects',
    targetSection: '#projects',
    orbitRadius: 4.6,
    orbitSpeed: -0.15,
    orbitTilt: -0.16,
    initialAngle: 5.85,
    yOffset: -0.7,
  },
];

export const ABOUT_CONTENT = {
  openingLine: 'Some people wait for the right moment to begin; I prefer building something small until it teaches me what comes next.',
  paragraphs: [
    'I am Taufique Shaikh, a Third-Year B.Sc. Information Technology student at Vidyalankar School of Information Technology, Wadala, Mumbai.',
    'Most of what I know comes from actually building—Android applications, web dashboards, hardware-backed academic projects, and interactive interfaces. I like understanding how a problem behaves in real use before deciding which tools fit best.',
    'A major part of my workflow is combining foundational development skills with AI-assisted tools and prompt engineering to test concepts faster, iterate cleanly, and bridge the gap between an idea and a working prototype.',
  ],
  principles: [
    {
      label: 'Practical Building',
      detail: 'Turning academic and personal ideas into functional software and prototypes.',
    },
    {
      label: 'AI-Assisted Iteration',
      detail: 'Using modern AI tools and structured prompting to accelerate research, design, and code.',
    },
    {
      label: 'Clear Collaboration',
      detail: 'Coordinating teammates as a project lead and contributing reliably inside larger teams.',
    },
    {
      label: 'Continuous Learning',
      detail: 'Staying honest about what I know today while actively sharpening what comes next.',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'development',
    code: '01',
    title: 'Development',
    summary:
      'Foundational languages and web technologies used to build structured interfaces, scripts, and student projects.',
    items: [
      { name: 'HTML', note: 'Semantic markup and accessible page structure' },
      { name: 'CSS', note: 'Responsive layouts, visual styling, and motion transitions' },
      { name: 'Python', note: 'Scripting, hardware module logic, and prototyping' },
      { name: 'Basic React', note: 'Component composition, props, and interactive UI state' },
    ],
  },
  {
    id: 'ai-workflows',
    code: '02',
    title: 'AI-Assisted Workflows',
    summary:
      'Using modern AI platforms thoughtfully to explore ideas, refine outputs, and speed up creative and technical execution.',
    items: [
      { name: 'ChatGPT & AI Tools', note: 'Research, debugging assistance, and structured ideation' },
      { name: 'Prompt Engineering', note: 'Writing clear, constrained instructions for reliable results' },
      { name: 'Creative Automation', note: 'Connecting AI tools to streamline content and prototype workflows' },
    ],
  },
  {
    id: 'design-content',
    code: '03',
    title: 'Design & Content',
    summary:
      'Visual layout, interface wireframing, and video editing tools used to communicate work cleanly.',
    items: [
      { name: 'Canva', note: 'Presentation decks, visual layouts, and brand graphics' },
      { name: 'Figma', note: 'Interface wireframes and screen structure planning' },
      { name: 'CapCut', note: 'Short-form editing, pacing, and visual sequencing' },
      { name: 'Video Editing', note: 'Framing, rhythm, and cohesive visual presentation' },
    ],
  },
  {
    id: 'productivity',
    code: '04',
    title: 'Productivity',
    summary:
      'Everyday documentation, spreadsheet, and presentation tools for academic and project reporting.',
    items: [
      { name: 'MS Word', note: 'Project reports, documentation, and structured writing' },
      { name: 'Excel', note: 'Organized tracking sheets and tabular data' },
      { name: 'PowerPoint', note: 'Clear academic and project review presentations' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'visionguard',
    code: '01',
    title: 'VISIONGUARD',
    fullTitle: 'VisionGuard: Intelligent Screen-Break and Eye-Wellness Reminder System',
    category: 'Android Wellness Application',
    roleType: 'Team Lead',
    status: 'TY B.Sc. IT Semester V CEP Project (2026–2027)',
    problemStatement:
      'Long, uninterrupted phone sessions easily lead to visual fatigue when users lose track of screen time—yet rigid blockers interrupt genuinely urgent apps.',
    description:
      'An Android wellness and reminder application built to encourage healthier screen-break habits through continuous local session tracking, structured 20-20-20 break reminders, and flexible grace-period controls.',
    technologies: [
      'Kotlin',
      'Jetpack Compose Material 3',
      'MVVM & StateFlow',
      'Room Database',
      'UsageStatsManager',
      'Foreground Service',
      'Local Architecture',
    ],
    contribution:
      'Served as Team Lead. Responsible for the Core Tracking Engine, Foreground Service Lifecycle, Grace Period Logic, Application Whitelist, and Deployment.',
    keyComponents: [
      'Foreground monitoring service paired with Android UsageStatsManager',
      'Structured break reminders with configurable grace-period postponement logic',
      'Application whitelist so critical apps are never interrupted mid-task',
      'Local-first MVVM + StateFlow architecture backed by Room Database',
    ],
    contextNote:
      'Developed under the guidance of Prof. Shajil Kumar P A, in clinical collaboration with Aditya Jyot Eye Hospital, Wadala.',
    disclaimer:
      'Designed strictly as a screen-break and eye-wellness reminder system, not a diagnostic or medical treatment product.',
    imageSrc: '/projects/visionguard.png',
    imageAlt: 'VisionGuard Android application interface showing active screen session timer and eye-break controls',
    imageFrame: 'phone',
    githubUrl:
      'https://github.com/Taufique-SHAIKH786/VisionGuard-Intelligent-Screen-Break-and-Eye-Wellness-Reminder-System',
  },
  {
    id: 'smart-construction-safety',
    code: '02',
    title: 'SMARTSITE',
    fullTitle: 'IoT-Based Construction Site Safety & Monitoring System',
    category: 'IoT Hardware & Sensor Integration',
    roleType: 'Team Lead',
    status: 'Collaborative Academic Prototype (~20 Students)',
    problemStatement:
      'Construction sites face simultaneous hazards—gas leaks, flames, structural vibrations, rain, and unauthorized zone entry—that require coordinated real-time monitoring.',
    description:
      'An integrated physical demonstration model and laptop dashboard powered by Raspberry Pi 4, bringing multiple environmental and safety sensors together into one live site-monitoring system.',
    technologies: [
      'Raspberry Pi 4',
      'SW-420 Vibration Sensor',
      'GPIO17 / GPIO23 / GPIO24',
      'RFID Attendance',
      'MQ-2 Gas & Flame Sensors',
      'Laptop Dashboard',
    ],
    contribution:
      'Team leadership alongside engineering the vibration-detection module (SW-420 on GPIO17, buzzer on GPIO23, LED alert on GPIO24), integrated with modules built by the broader ~20-student team.',
    keyComponents: [
      'SW-420 vibration detection module (GPIO17) with buzzer (GPIO23) and LED (GPIO24) alerts',
      'RFID worker attendance tracking and restricted-zone monitoring',
      'MQ-2 gas sensing, flame detection, rain detection, and temperature/humidity monitoring',
      'Integrated physical site model connected to a live laptop monitoring dashboard',
    ],
    contextNote:
      'A collaborative effort across approximately 20 students, where each sub-team built and tested individual sensor modules for the unified physical demonstration.',
    imageSrc: '/projects/construction-safety.jpg',
    imageAlt: 'Physical IoT construction site safety demonstration model built in the lab',
    imageFrame: 'landscape',
  },
  {
    id: 'civo',
    code: '03',
    title: 'CIVICSIGHT',
    fullTitle: 'CIVO — Civic Intelligence & Information Dashboard',
    category: 'Civic Web Dashboard',
    roleType: 'Project Member',
    status: 'Academic Web Dashboard Project',
    problemStatement:
      'Local urban hazards such as waterlogging, road damage, open manholes, and broken streetlights are difficult to track clearly without a centralized visual operations view.',
    description:
      'A civic-oriented operations dashboard focused on the Wadala F-North Zone, organizing reported urban hazards by type and severity profile with a clean reporting workflow.',
    technologies: ['Frontend Web', 'Dashboard UI', 'Data Visualization', 'GitHub'],
    contribution:
      'Designed and built the dashboard interface structure, hazard distribution overview, severity profile charts, and hazard-reporting entry flow.',
    keyComponents: [
      'Hazard Type Distribution breakdown (waterlogging, road damage, open manholes, streetlights)',
      'Severity Profile Class visualization across Low, Medium, High, and Critical tiers',
      'Operational status header with quick hazard reporting workflow',
    ],
    imageSrc: '/projects/civo.jpg',
    imageAlt: 'CIVO CivicSight dashboard showing Wadala F-North Zone hazard distribution and severity charts',
    imageFrame: 'dashboard',
    githubUrl: 'https://github.com/Taufique-SHAIKH786/civicsight-dashboard-41',
  },
];

export const INTEREST_ARTEFACTS: InterestArtefact[] = [
  {
    id: 'horse-riding',
    code: '01',
    title: 'Horse Riding',
    subtitle: 'The Freedom',
    worldId: 'freedom',
    constellationId: 'freedom',
    videoSrc: '/videos/freedom-horse.mp4',
    description:
      'Riding teaches calm authority. You cannot force rhythm with a horse—you earn it through balance, posture, and trust in motion.',
  },
  {
    id: 'archery',
    code: '02',
    title: 'Archery',
    subtitle: 'The Aim',
    worldId: 'aim',
    constellationId: 'precision',
    videoSrc: '/videos/aim-archery.mp4',
    description:
      'A bow rewards stillness. Between drawing the string and releasing the arrow, everything unnecessary has to go quiet.',
  },
  {
    id: 'swordsmanship',
    code: '03',
    title: 'Swordsmanship',
    subtitle: 'The Discipline',
    worldId: 'discipline',
    constellationId: 'discipline',
    videoSrc: '/videos/discipline-sword.mp4',
    description:
      'Footwork, timing, and restraint. Control matters far more than speed—knowing when to hold still is part of the craft.',
  },
  {
    id: 'shayari-poetry',
    code: '04',
    title: 'Shayari & Poetry',
    subtitle: 'The Expression',
    worldId: 'expression',
    constellationId: 'expression',
    videoSrc: '/videos/expression-poetry.mp4',
    description:
      'Writing across Hindi, Urdu, and English gives shape to quiet observations, emotion, and perspective that code alone cannot carry.',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    code: '01',
    title: 'Discover',
    tagline: 'Understand before building.',
    description:
      'Clarifying the real problem, breaking down requirements, and checking what tools or hardware actually fit the constraints.',
    deliverables: ['Problem Framing', 'Requirement Notes', 'Tool Selection'],
  },
  {
    code: '02',
    title: 'Build',
    tagline: 'Turn concepts into working systems.',
    description:
      'Prototyping interfaces, writing core logic, integrating modules with teammates, and using AI-assisted workflows to iterate without stalling.',
    deliverables: ['UI Structure', 'Core Implementation', 'Team Integration'],
  },
  {
    code: '03',
    title: 'Refine',
    tagline: 'Test, simplify, and finish cleanly.',
    description:
      'Fixing edge cases, improving readability and visual clarity, and making sure the final build holds up under real use.',
    deliverables: ['Testing & Fixes', 'Usability Polish', 'Final Delivery'],
  },
];

export const LEADERSHIP_RECORDS = [
  {
    code: '01',
    badge: 'Team Lead',
    title: 'VisionGuard — Android Wellness System',
    context: 'TY B.Sc. IT Semester V CEP Project (2026–2027)',
    summary:
      'Led project architecture and coordination while owning the Core Tracking Engine, Foreground Service Lifecycle, Grace Period Logic, Whitelist, and Deployment.',
  },
  {
    code: '02',
    badge: 'Team Lead & Module Owner',
    title: 'SmartSite — IoT Construction Site Safety',
    context: 'Collaborative Academic Team (~20 Students)',
    summary:
      'Provided team leadership and implemented the SW-420 vibration detection module (GPIO17) with buzzer (GPIO23) and LED (GPIO24) alerts alongside teammates building the remaining Raspberry Pi 4 sensor modules.',
  },
  {
    code: '03',
    badge: 'Project Member',
    title: 'CivicSight — Civic Information Dashboard',
    context: 'Academic Web Project',
    summary:
      'Contributed as a project member to a structured civic dashboard interface surfacing hazard categories, severity profiles, and incident reporting.',
  },
];
