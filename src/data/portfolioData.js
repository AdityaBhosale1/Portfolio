import vehicleDefectImg from '../assets/projects/vehicle-defect-detection.jpg';
import salesDashboardImg from '../assets/projects/ecommerce-sales-dashboard.jpg';
import abrisSystemImg from '../assets/projects/abris-ev-system.jpg';
// Replaceable Achievement Images (swap files in src/assets/achievements/ anytime)
import hackathonPhoto1 from '../assets/achievements/hackathon-1.jpg';
import hackathonPhoto2 from '../assets/achievements/hackathon-2.jpg';
import hackathonPhoto3 from '../assets/achievements/hackathon-3.jpg';
import hackathonPhoto4 from '../assets/achievements/hackathon-4.jpg';
import hackathonPhoto5 from '../assets/achievements/hackathon-5.jpg';
import sapCertificateImg from '../assets/achievements/sap-certificate.jpg';

export const PERSONAL_INFO = {
  fullName: 'Aditya Bhosale',
  title: 'AI & ML Engineer | Software Developer | Data Analyst',
  email: 'bhosaleaditya537@gmail.com',
  location: 'Kopargaon, Maharashtra, India',
  linkedin: 'https://linkedin.com/in/adityabhosale299568297',
  github: 'https://github.com/AdityaBhosale1',
  resumeUrl: `${import.meta.env.BASE_URL}assets/resume/Aditya_Bhosale_Resume.pdf`,
  resumeFilename: 'Aditya_Bhosale_Resume.pdf',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am a final-year B.Tech Computer Engineering student specializing in Artificial Intelligence and Machine Learning at Sanjivani University.',
    'I have hands-on experience in software development, data analytics, computer vision, IoT, databases and API integration.',
    'I enjoy building full-stack applications, analytical dashboards, AI-powered systems and embedded solutions.',
    'My technical strengths include problem-solving, debugging, software development and version control.',
  ],
  pillars: [
    {
      tag: 'AI & ML',
      title: 'Computer Vision & Models',
      detail: 'YOLOv8 inspection systems, OpenCV pipelines, LLM evaluation, and deep learning workflows.',
    },
    {
      tag: 'FULL STACK',
      title: 'Web & API Engineering',
      detail: 'Responsive React interfaces backed by FastAPI, Flask, SQL databases, and REST APIs.',
    },
    {
      tag: 'ANALYTICS',
      title: 'BI & KPI Dashboards',
      detail: 'Interactive Power BI & Excel reporting focused on clear operational metrics and trends.',
    },
    {
      tag: 'EMBEDDED',
      title: 'IoT Hardware Systems',
      detail: 'ESP32, Arduino, GPS, GSM, MQ Gas Sensors, and EV battery-protection hardware logic.',
    },
  ],
};

export const SKILLS_LIST = [
  { id: 'react', name: 'React' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'html', name: 'HTML' },
  { id: 'css', name: 'CSS' },
  { id: 'python', name: 'Python' },
  { id: 'java', name: 'Java' },
  { id: 'c', name: 'C' },
  { id: 'sql', name: 'SQL' },
  { id: 'git', name: 'Git' },
  { id: 'github', name: 'GitHub' },
  { id: 'nodejs', name: 'Node.js' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    accent: 'silver',
    items: ['Python', 'Java', 'SQL', 'JavaScript'],
  },
  {
    id: 'web',
    title: 'Web & Software Development',
    accent: 'silver',
    items: ['React', 'HTML', 'CSS', 'FastAPI', 'Flask', 'REST APIs'],
  },
  {
    id: 'analytics',
    title: 'Data Analytics',
    accent: 'silver',
    items: ['Power BI', 'Excel', 'Data Visualization', 'KPI Reporting'],
  },
  {
    id: 'ai',
    title: 'AI / Machine Learning',
    accent: 'silver',
    items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'YOLOv8', 'OpenCV'],
  },
  {
    id: 'iot',
    title: 'IoT & Embedded Systems',
    accent: 'silver',
    items: ['ESP32', 'Arduino', 'GPS', 'GSM', 'MQ Gas Sensors'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    accent: 'silver',
    items: ['Git', 'GitHub', 'Docker', 'Jenkins', 'Maven', 'CI/CD'],
  },
  {
    id: 'enterprise',
    title: 'Enterprise Technologies',
    accent: 'silver',
    items: ['SAP ABAP', 'SAP ABAP Cloud'],
  },
];

export const EXPERIENCES = [
  {
    company: 'Ethera AI',
    position: 'AI & LLM Post-Training Intern',
    duration: 'March 2026 – June 2026',
    durationLabel: '4 Months',
    responsibilities: [
      'Completed 3 LLM post-training activities: prompt engineering, data preprocessing and model-response evaluation.',
      'Evaluated model responses across accuracy, instruction following and overall response quality.',
      'Identified model issues through structured evaluation.',
    ],
  },
  {
    company: 'IBM & AICTE',
    position: 'Front-End Web Development Intern',
    duration: 'September 2025',
    durationLabel: '6 Weeks',
    responsibilities: [
      'Developed responsive web pages using HTML, CSS and JavaScript.',
      'Used Git/GitHub for development, debugging, collaboration and version control.',
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'vehicle-defect-detection',
    index: '01',
    name: 'AI Vehicle Defect Detection System',
    repo: 'AdityaBhosale/ai-vehicle-defect-detection',
    repoUrl: 'https://github.com/AdityaBhosale/ai-vehicle-defect-detection',
    image: vehicleDefectImg,
    imageAlt: 'AI Vehicle Defect Detection System dashboard and inspection interface',
    description:
      'Developed a YOLOv8-based AI vehicle inspection system for automated defect detection using live cameras and uploaded images.',
    features: [
      'Real-time vehicle defect detection',
      'Confidence scoring',
      'Severity classification',
      'Inspection report generation',
      'Inspection history tracking',
    ],
    technologies: ['React', 'FastAPI', 'Python', 'SQLite', 'YOLOv8', 'OpenCV'],
  },
  {
    id: 'ecommerce-sales-dashboard',
    index: '02',
    name: 'E-Commerce Sales Dashboard',
    repo: 'AdityaBhosale/Sales-Dashboard',
    repoUrl: 'https://github.com/AdityaBhosale/Sales-Dashboard',
    image: salesDashboardImg,
    imageAlt: 'E-Commerce Sales Dashboard Power BI analytics view',
    description:
      'Developed an interactive Power BI dashboard to analyze sales performance, product categories, fulfillment channels, shipment status and state-wise order distribution.',
    features: [
      'Dynamic filters',
      'KPI reporting',
      'Sales analysis',
      'Data visualization',
    ],
    technologies: ['Power BI', 'Data Analytics', 'Data Visualization'],
  },
  {
    id: 'abris-ev-system',
    index: '03',
    name: 'ABRIS – Automatic Battery Rest & Isolation System',
    repo: 'AdityaBhosale/ABRIS-EV-System',
    repoUrl: 'https://github.com/AdityaBhosale/ABRIS-EV-System',
    image: abrisSystemImg,
    imageAlt: 'ABRIS EV Battery Rest and Isolation telemetry dashboard mockup',
    description:
      'Engineered an EV battery-protection system with temperature and battery-health monitoring.',
    features: [
      'Battery temperature monitoring',
      'Battery health monitoring',
      'Automatic battery isolation during overheating conditions',
    ],
    technologies: ['IoT', 'Embedded Systems', 'Battery Management System'],
  },
];

export const EDUCATION_LIST = [
  {
    institution: 'Sanjivani University',
    location: 'Kopargaon, Maharashtra',
    degree: 'Bachelor of Technology – Computer Engineering',
    specialization: 'Specialization: AI & Machine Learning',
    period: '2024 – 2027 (Ongoing)',
    metrics: ['CGPA: 6.55', 'Latest SGPA: 7.68'],
  },
  {
    institution: 'Sanjivani K.B.P. Polytechnic',
    location: 'Kopargaon, Maharashtra',
    degree: 'Diploma in Mechatronics',
    specialization: null,
    period: '2021 – 2024',
    metrics: ['Percentage: 70.07%'],
  },
  {
    institution: 'Atma Malik Gurukul',
    location: 'Kokamthan',
    degree: 'Secondary School Certificate (SSC)',
    specialization: null,
    period: '2020 – 2021',
    metrics: ['Percentage: 77.40%'],
  },
];

export const HACKATHON_POSTERS = [
  {
    id: 'hackathon-showcase',
    index: '01',
    badge: 'HACKATHON FINALIST',
    eventName: 'Tata Technologies InnoVent',
    year: '2026',
    details: 'Top 10 Finalist – National Innovation Hackathon',
    description:
      'Top 10 Finalist team at Tata Technologies InnoVent 2026 National Innovation Hackathon showcase.',
    image: hackathonPhoto1,
    imageAlt: 'Aditya Bhosale and team at Tata Technologies InnoVent 2026 booth',
  },
  {
    id: 'hackathon-teamwork',
    index: '02',
    badge: 'HACKATHON FINALIST',
    eventName: 'Tata Technologies InnoVent',
    year: '2026',
    details: 'Top 10 Finalist – National Innovation Hackathon',
    description:
      'Collaborative engineering & prototype development sprint for Tata Technologies InnoVent 2026.',
    image: hackathonPhoto2,
    imageAlt: 'Team collaborating on laptop during InnoVent 2026 development',
  },
  {
    id: 'hackathon-certificate',
    index: '03',
    badge: 'HACKATHON FINALIST',
    eventName: 'Tata Technologies InnoVent',
    year: '2026',
    details: 'Top 10 Finalist – National Innovation Hackathon',
    description:
      'Certificate of Appreciation awarded to the Top 10 Finalist team at Tata Technologies InnoVent 2026.',
    image: hackathonPhoto3,
    imageAlt: 'Team holding Certificate of Appreciation at InnoVent 2026 Booth 08',
  },
  {
    id: 'hackathon-campus',
    index: '04',
    badge: 'HACKATHON FINALIST',
    eventName: 'Tata Technologies InnoVent',
    year: '2026',
    details: 'Top 10 Finalist – National Innovation Hackathon',
    description:
      'Team portrait at the Tata Technologies campus during the InnoVent 2026 finals.',
    image: hackathonPhoto4,
    imageAlt: 'Team standing behind Engineering a better world lawn wall at InnoVent 2026',
  },
  {
    id: 'hackathon-stage',
    index: '05',
    badge: 'HACKATHON FINALIST',
    eventName: 'Tata Technologies InnoVent',
    year: '2026',
    details: 'Top 10 Finalist – National Innovation Hackathon',
    description:
      'Grand Finale recognition ceremony on stage at Tata Technologies InnoVent 2026.',
    image: hackathonPhoto5,
    imageAlt: 'Finalist teams on stage at Tata Technologies InnoVent 2026 ceremony',
  },
];

export const SAP_CERTIFICATION = {
  id: 'sap',
  badge: 'SAP CERTIFICATION',
  title: 'SAP Certified Associate – Back-End Developer – ABAP Cloud',
  issuer: 'SAP',
  issuedOn: 'Mar 07, 2026',
  expiresOn: 'Mar 08, 2027',
  description:
    'SAP Certified Associate – Back-End Developer (ABAP Cloud) recognized for ABAP Cloud & SAP BTP development.',
  image: sapCertificateImg,
  imageAlt: 'SAP Certified Associate Back-End Developer ABAP Cloud certificate for Aditya Bhosale',
};

export const ACHIEVEMENTS = [
  {
    id: 'patent',
    badge: 'PATENT APPLICATION',
    description: 'Filed a patent application for ABRIS Technology.',
    accent: 'silver',
  },
  {
    id: 'research',
    badge: 'RESEARCH CONTRIBUTION',
    description: 'Contributed to a research paper focused on AI/ML applications.',
    accent: 'silver',
  },
  {
    id: 'vande-bharatam',
    badge: 'NATIONAL INNOVATION MOVEMENT',
    description: 'Selected Participant, Vande Bharatam 2026.',
    accent: 'silver',
  },
];
