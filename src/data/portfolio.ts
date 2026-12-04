export interface ProjectItem {
  id: string;
  title: string;
  /** Honest project stage label (e.g. "Concept · In Exploration", "Python Project") */
  statusLabel: string;
  /** Honest description without invented metrics or claims */
  description: string;
  /**
   * Confirmed technologies only. Leave empty when specific tools/libraries
   * are not yet finalized; update this array whenever your stack is confirmed.
   */
  technologies: string[];
  /** Shown when `technologies` is empty so nothing is invented */
  unconfirmedStackNote: string;
  /** Placeholder repository URL — replace with the actual repo URL when published */
  githubUrl: string;
  /** Whether the GitHub link is a placeholder awaiting repository creation */
  isPlaceholderRepo: boolean;
  imageSrc: string;
  imageAlt: string;
  focusArea: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: string[];
}

export const PROFILE = {
  brandMark: 'AW.',
  name: 'Abhudaya Wathar',
  badge: 'AI & ML Student | Aspiring Developer',
  role: 'B.Tech AI & ML Student | Aspiring Web Developer',
  university: 'REVA University, Bengaluru',
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  graduationYear: '2029',
  email: 'abhudayawathar115@gmail.com',
  phone: '8310219591',
  githubUrl: 'https://github.com/abhudayawathar115-netizen',
  githubHandle: 'abhudayawathar115-netizen',
  resumePath: '/resume.pdf',
  heroIntro:
    'B.Tech Artificial Intelligence & Machine Learning student at REVA University, Bengaluru (Class of 2029). Exploring web technologies, software fundamentals, and practical projects.',
  aboutParagraph:
    'I am an Artificial Intelligence and Machine Learning student interested in software development, web technologies and building practical projects. I enjoy learning new technologies, solving problems and improving my development skills. I am currently exploring opportunities to grow as a web developer.',
  aboutHighlights: [
    {
      id: 'aiml',
      title: 'AI & ML Student',
      description:
        'Pursuing a B.Tech in Artificial Intelligence and Machine Learning at REVA University, Bengaluru.',
    },
    {
      id: 'web',
      title: 'Web Development Enthusiast',
      description:
        'Developing responsive user interfaces and practical web applications using HTML, CSS, JavaScript, and React.',
    },
    {
      id: 'learning',
      title: 'Always Learning',
      description:
        'Continuously sharpening problem-solving fundamentals, version control habits, and modern software workflows.',
    },
  ],
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
] as const;

export const HERO_VISUAL = {
  src: '/src/assets/images/hero_neural_sculpture_1796402951938.jpg',
  alt: 'Abstract 3D geometric obsidian glass and titanium sculpture representing neural networks and software architecture',
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    summary: 'Core languages and foundational AI/ML coursework.',
    skills: ['C', 'Python', 'Basic AI and Machine Learning concepts'],
  },
  {
    id: 'web',
    title: 'Web Development',
    summary: 'Frontend structure, styling, interactivity, and components.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 'database',
    title: 'Database',
    summary: 'Relational schemas and modern backend data platforms.',
    skills: ['MySQL', 'Supabase'],
  },
  {
    id: 'tools',
    title: 'Tools',
    summary: 'Source control and collaborative project workflows.',
    skills: ['Git and GitHub'],
  },
];

/**
 * Editable project catalog.
 * Update `technologies`, `githubUrl`, and `isPlaceholderRepo` as projects evolve.
 */
export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'ai-campus-assistant',
    title: 'AI Campus Assistant',
    statusLabel: 'Concept · In Exploration',
    description:
      'A campus-focused assistant concept designed to help students access class schedules, assignment information, announcements and campus issue reporting.',
    technologies: [],
    unconfirmedStackNote: 'Stack editable — awaiting final implementation choices',
    githubUrl: 'https://github.com/abhudayawathar115-netizen/ai-campus-assistant',
    isPlaceholderRepo: true,
    imageSrc: '/src/assets/images/project_campus_assistant_1796402949582.jpg',
    imageAlt:
      'Minimalist dark glass architectural concept visualization for the AI Campus Assistant',
    focusArea: 'Student Workflow & Campus Utility Concept',
  },
  {
    id: 'weather-report-app',
    title: 'Weather Report App',
    statusLabel: 'Python Project',
    description:
      'A Python project for retrieving, processing and displaying weather information for selected cities.',
    technologies: ['Python'],
    unconfirmedStackNote: '',
    githubUrl: 'https://github.com/abhudayawathar115-netizen/weather-report-app',
    isPlaceholderRepo: true,
    imageSrc: '/src/assets/images/project_weather_report_1796402954388.jpg',
    imageAlt:
      'Dark sapphire atmospheric contour visualization for the Weather Report App',
    focusArea: 'Data Retrieval & Processing',
  },
  {
    id: 'iot-smart-security-gate',
    title: 'IoT-Based Smart Security Gate System',
    statusLabel: 'Academic Project Concept',
    description:
      'An academic project concept focused on access control and allowing authorized entry.',
    technologies: [],
    unconfirmedStackNote: 'Hardware & software stack editable as build progresses',
    githubUrl: 'https://github.com/abhudayawathar115-netizen/iot-smart-security-gate',
    isPlaceholderRepo: true,
    imageSrc: '/src/assets/images/project_security_gate_1796402951482.jpg',
    imageAlt:
      'Isometric matte-black smart access control module visualization for the IoT-Based Smart Security Gate System',
    focusArea: 'Access Control Concept',
  },
];

/**
 * Optional contact endpoint (e.g. Formspree URL) if you configure an email relay later.
 * When empty, the contact form validates your message honestly and prepares an email draft
 * or clipboard copy without pretending a server email was delivered.
 */
export const CONTACT_FORM_ENDPOINT = '';
