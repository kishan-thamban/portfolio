export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export interface ArchitectureStage {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  tier: 'flagship' | 'standard';
  categoryLabel: string;
  name: string;
  repositoryUrl: string;
  description: string[];
  features: string[];
  technologies: string[];
  status: string;
  architectureStages?: ArchitectureStage[];
}

export interface SkillGroup {
  id: string;
  domain: string;
  skills: string[];
}

export interface EducationDetails {
  institution: string;
  degree: string;
  cgpa: string;
  expectedGraduation: string;
  location: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Kishan Thamban',
  headline:
    'Computer Science Student & Developer, passionate about AI/ML and building things that solve problems.',
  location: 'Hyderabad, Telangana, India',
  email: 'kishanthamban@gmail.com',
  githubUrl: 'https://github.com/kishan-thamban',
  linkedinUrl: 'https://www.linkedin.com/in/kishan-thamban-13392b2b6',
  aboutParagraphs: [
    "I'm Kishan Thamban, a Computer Science undergraduate at Vardhaman College of Engineering, passionate about Artificial Intelligence and Machine Learning.",
    "I enjoy solving problems, turning ideas into practical applications, and exploring new technologies. I'm particularly interested in understanding how emerging technologies can be used to build useful solutions.",
    'I believe in learning by building, experimenting with new concepts, and continuously improving my technical skills.',
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'projects', label: 'Projects', index: '02' },
  { id: 'skills', label: 'Skills', index: '03' },
  { id: 'education', label: 'Education', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'baseline-ai',
    index: '01',
    tier: 'flagship',
    categoryLabel: 'Flagship Research Prototype',
    name: 'Baseline AI',
    repositoryUrl: 'https://github.com/kishan-thamban/baseline-ai',
    description: [
      'Baseline AI is an experimental AI-powered exam proctoring system designed to explore personalized behavioral calibration for anomaly detection.',
      'It combines facial identity verification, head-pose and gaze tracking, and threshold-based anomaly detection to monitor exam sessions. The system uses personalized calibration to establish individual behavioral baselines, with ongoing research evaluating its effectiveness against fixed-threshold approaches.',
      'Built with an Electron desktop application and a Python FastAPI backend, it supports session monitoring, event logging, and CSV/JSON report exports.',
    ],
    features: [
      'Face detection and recognition / identity verification.',
      'Head-pose and gaze-direction tracking.',
      'Personalized calibration.',
      'Threshold-based anomaly detection.',
      'Exam-session monitoring and event logging.',
      'CSV and JSON report exports.',
      'Electron desktop interface connected to FastAPI backend.',
    ],
    technologies: [
      'Electron',
      'HTML',
      'CSS',
      'JavaScript',
      'Python',
      'FastAPI',
      'DeepFace',
      'FaceNet',
      'MediaPipe',
      'OpenCV',
      'Pandas',
      'NumPy',
      'CSV',
      'JSON',
    ],
    status:
      'Research / experimental prototype. Core features are implemented, while some aspects remain experimental or incomplete.',
    architectureStages: [
      {
        step: '01',
        title: 'Electron Desktop Interface',
        detail: 'HTML, CSS, and JavaScript desktop interface for exam-session monitoring and control.',
      },
      {
        step: '02',
        title: 'Python FastAPI Backend',
        detail: 'Local service layer connecting desktop session events with computer vision pipelines.',
      },
      {
        step: '03',
        title: 'Identity, Pose & Gaze Tracking',
        detail: 'DeepFace, FaceNet, MediaPipe, and OpenCV for verification, head-pose, and gaze analysis.',
      },
      {
        step: '04',
        title: 'Personalized Calibration & Thresholding',
        detail: 'Establishes individual behavioral baselines for threshold-based anomaly detection.',
      },
      {
        step: '05',
        title: 'Event Logging & Report Export',
        detail: 'Processes session logs with Pandas and NumPy for structured CSV and JSON exports.',
      },
    ],
  },
  {
    id: 'smartmarket-ai',
    index: '02',
    tier: 'standard',
    categoryLabel: 'Full-Stack & Forecasting',
    name: 'SmartMarketAI',
    repositoryUrl: 'https://github.com/kishan-thamban/smartmarket-ai',
    description: [
      'A full-stack, multi-vendor e-commerce platform supporting customer, vendor, and admin workflows. Integrates AI-powered demand forecasting using LSTM and exponential smoothing to help vendors anticipate product demand and make informed inventory replenishment decisions.',
    ],
    features: [
      'Customer registration and login.',
      'Vendor registration and login.',
      'Admin dashboard and management.',
      'Product listing, search and filtering.',
      'Cart and checkout.',
      'Order management.',
      'Vendor-specific product and inventory management.',
      'AI-powered demand forecasting.',
      'Stock reorder recommendations.',
      'Analytics dashboard with charts.',
    ],
    technologies: [
      'React',
      'Tailwind CSS',
      'Vite',
      'Node.js',
      'Express.js',
      'LSTM',
      'Exponential Smoothing',
      'Recharts',
      'JWT',
      'bcryptjs',
      'JSON-based storage',
    ],
    status: 'Local development only. Not publicly deployed.',
  },
  {
    id: 'lan-file-share',
    index: '03',
    tier: 'standard',
    categoryLabel: 'Desktop Systems & Networking',
    name: 'LAN File Sharing Application',
    repositoryUrl: 'https://github.com/kishan-thamban/LAN_File_Share',
    description: [
      'A Java-based desktop application that enables file transfers between devices on the same local network using TCP socket programming. Features an intuitive GUI for sending and receiving files, automatic file categorization, and CSV-based transfer logging.',
    ],
    features: [
      'TCP file transfer over LAN.',
      'GUI for sending and receiving files.',
      'Automatic categorization into Images, Documents, Music, Videos and Others.',
      'CSV transfer logs containing timestamp, transfer direction, peer IP, filename, file size and transfer status.',
      'Local network and packaged executable distribution.',
    ],
    technologies: ['Java', 'TCP Socket Programming', 'Java Swing', 'File I/O', 'CSV'],
    status: 'Completed and functional.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    domain: 'Programming Languages',
    skills: ['Java', 'Python', 'JavaScript', 'C', 'C++'],
  },
  {
    id: 'frontend',
    domain: 'Frontend',
    skills: ['HTML5', 'CSS3', 'React.js'],
  },
  {
    id: 'backend',
    domain: 'Backend',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
  },
  {
    id: 'ai-ml',
    domain: 'AI / Machine Learning',
    skills: ['Machine Learning', 'Scikit-learn', 'Pandas', 'NumPy'],
  },
  {
    id: 'databases',
    domain: 'Databases & Storage',
    skills: ['MySQL', 'JSON-based storage'],
  },
  {
    id: 'tools',
    domain: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
];

export const EDUCATION: EducationDetails = {
  institution: 'Vardhaman College of Engineering',
  degree: 'B.Tech — Computer Science and Engineering',
  cgpa: '9.14',
  expectedGraduation: '2028',
  location: 'Hyderabad, Telangana, India',
};
