export const profile = {
  name: 'Krishna Sharma',
  initials: 'KS',
  role: 'Software Engineer · Android & Applied AI',
  location: 'Vadodara, Gujarat, India',
  coordinates: "22°18' N · 73°11' E",
  email: 'krishna.jin.07@gmail.com',
  phone: '+91 96875 96162',
  phoneHref: 'tel:+919687596162',
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  summary:
    'Computer Science undergraduate with hands-on experience in Java DSA, Mobile Application development, MERN stack, AI/ML, and full-stack web applications. Skilled in building scalable mobile and web solutions using Kotlin, Python, Firebase, WebRTC, and modern UI/UX practices, with a strong problem-solving mindset and interest in intelligent, performance-driven systems.',
  socials: [
    {
      label: 'GitHub',
      handle: '@chrisoberoy',
      url: 'https://github.com/chrisoberoy',
    },
    {
      label: 'LinkedIn',
      handle: 'krishnasharma',
      url: 'https://www.linkedin.com/in/krishnasharma-5459a1372/',
    },
    {
      label: 'Codolio',
      handle: 'chrisoberoy',
      url: 'https://codolio.com/profile/chrisoberoy',
    },
  ],
};

export const heroHighlights = [
  { label: 'B.Tech CSE', value: '8.1 CGPA' },
  { label: 'LeetCode', value: '200+ Solved' },
  { label: 'Certifications', value: '5 Verified' },
  { label: 'Core Focus', value: 'Android · AI · Web' },
];

export const tickerItems = [
  'KOTLIN & JETPACK COMPOSE',
  'HARDWARE H.265 / HEVC & AV1',
  'WEBRTC LIVE STREAMING',
  'APPLIED AI & RAG AGENTS',
  'MERN FULL-STACK ARCHITECTURE',
  'ETHEREUM SMART CONTRACTS',
  'MEMORY-OPTIMIZED MVVM',
  'JAVA DSA · 200+ LEETCODE',
];

export const projects = [
  {
    id: 'bellesia',
    index: '01',
    name: 'Bellesia',
    subtitle: 'AI-Powered Android Gallery',
    category: 'Android & Media',
    categories: ['Android & Media', 'AI & Blockchain'],
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    tagline: 'On-device intelligence meets private, fluid media curation.',
    description:
      'Intelligent, privacy-focused photo management with timeline browsing, album organization, and planned on-device AI features built with native Android architecture.',
    architecture: [
      'MediaStore API indexing paired with Room Database caching for instant timeline scrubbing.',
      'Clean MVVM separation with Kotlin coroutines and Jetpack Compose lazy media grids.',
      'TensorFlow Lite pipeline designed for offline face recognition and private smart clustering.',
    ],
    stack: [
      'Kotlin',
      'Jetpack Compose',
      'MVVM',
      'Room Database',
      'MediaStore API',
      'TensorFlow Lite',
      'Face Recognition',
      'AI/ML',
    ],
    visualType: 'gallery',
  },
  {
    id: 'icea',
    index: '02',
    name: 'Icea',
    subtitle: 'AI-Enabled High Fidelity Video Recorder',
    category: 'Android & Media',
    categories: ['Android & Media'],
    accent: '#818cf8',
    accentSoft: 'rgba(129, 140, 248, 0.14)',
    tagline: 'Hardware-accelerated H.265 capture even while locked.',
    description:
      'Native Android background video recording with hardware-accelerated H.265 (HEVC) encoding and uninterrupted recording while the device is locked.',
    architecture: [
      'Direct Camera2 API surface pipeline feeding hardware MediaCodec H.265 (HEVC) encoders.',
      'Custom MediaMuxer & MediaExtractor stream synchronization for resilient background capture.',
      'ExoPlayer playback integration inside an MVVM Jetpack Compose shell.',
    ],
    stack: [
      'Kotlin',
      'Jetpack Compose',
      'Camera2 API',
      'MediaCodec',
      'MediaMuxer',
      'MediaExtractor',
      'ExoPlayer',
      'MVVM',
    ],
    visualType: 'recorder',
  },
  {
    id: 'archix',
    index: '03',
    name: 'Archix',
    subtitle: 'High Fidelity Video Frame Extraction',
    category: 'Android & Media',
    categories: ['Android & Media'],
    accent: '#2dd4bf',
    accentSoft: 'rgba(45, 212, 191, 0.14)',
    tagline: 'Precision frame isolation with strict memory discipline.',
    description:
      'Frame extraction from any high-fidelity video featuring optimized bitmap decoding, controlled memory usage, and responsive Compose state orchestration.',
    architecture: [
      'ExoPlayer seek-accurate timeline scrubbing paired with optimized bitmap decoding pools.',
      'Controlled heap allocation to prevent OOM spikes during 4K / high-bitrate frame sampling.',
      'Reactive UI/UX powered by Jetpack Compose MutableState management and MVVM.',
    ],
    stack: [
      'Kotlin',
      'Jetpack Compose',
      'ExoPlayer',
      'MVVM',
      'MutableState',
      'UI/UX',
      'Memory Optimization',
    ],
    visualType: 'frames',
  },
  {
    id: 'unidex',
    index: '04',
    name: 'Unidex',
    subtitle: 'Blockchain-Backed Academic Credential Vault',
    category: 'AI & Blockchain',
    categories: ['AI & Blockchain', 'Android & Media'],
    accent: '#a78bfa',
    accentSoft: 'rgba(167, 139, 250, 0.14)',
    tagline: 'Tamper-evident academic verification powered by Ethereum.',
    description:
      'Secure Android application for storing and verifying academic credentials using Ethereum blockchain technology, smart contracts, and Material 3.',
    architecture: [
      'Ethereum smart contracts anchor cryptographic hashes of academic records for instant verification.',
      'Firebase and REST API bridge manages wallet metadata and credential retrieval.',
      'Material 3 Jetpack Compose UI built atop structured MVVM state flows.',
    ],
    stack: [
      'Kotlin',
      'Jetpack Compose',
      'Firebase',
      'Ethereum Blockchain',
      'Smart Contracts',
      'REST APIs',
      'Material 3',
      'MVVM',
    ],
    visualType: 'blockchain',
  },
  {
    id: 'duocam',
    index: '05',
    name: 'DuoCam',
    subtitle: 'Dual Mode CCTV Camera',
    category: 'Android & Media',
    categories: ['Android & Media'],
    accent: '#34d399',
    accentSoft: 'rgba(52, 211, 153, 0.14)',
    tagline: 'Low-latency peer-to-peer surveillance over WebRTC.',
    description:
      'Real-time Android CCTV application enabling secure live video streaming and seamless dual-device connectivity using WebRTC and CameraX.',
    architecture: [
      'WebRTC peer-to-peer media channels for ultra-low-latency live video monitoring.',
      'Firebase Authentication & REST signaling for secure pairing between camera and viewer nodes.',
      'CameraX capture pipeline wrapped in a clean Material 3 Jetpack Compose interface.',
    ],
    stack: [
      'Kotlin',
      'Jetpack Compose',
      'WebRTC',
      'Firebase Auth',
      'REST APIs',
      'CameraX',
      'Material 3',
      'MVVM',
    ],
    visualType: 'cctv',
  },
  {
    id: 'travel-tourism',
    index: '06',
    name: 'Travel & Tourism System',
    subtitle: 'Full-Stack Web Platform',
    category: 'Full-Stack Web',
    categories: ['Full-Stack Web'],
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.14)',
    tagline: 'Multilingual discovery, smart filtering, and guide booking.',
    description:
      'Full-stack travel and tourism platform featuring smart price filtering, multilingual support, destination browsing, and tourist guide booking options.',
    architecture: [
      'React.js single-page frontend with dynamic smart price filtering and multilingual switching.',
      'Node.js + Express.js REST API layer handling destination catalogs and guide reservations.',
      'MongoDB document schemas optimized for location search and booking state.',
    ],
    stack: [
      'MERN Stack',
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JavaScript',
      'REST APIs',
      'HTML & CSS',
      'UI/UX',
    ],
    visualType: 'web',
  },
];

export const education = [
  {
    period: '2023 — 2027',
    degree: 'Bachelor of Technology (CSE)',
    institution: 'Parul University, Vadodara',
    score: '8.1 CGPA',
    detail:
      'Focusing on Data Structures & Algorithms, Software Engineering, Artificial Intelligence, Computer Networks, and native Android architecture.',
    current: true,
  },
  {
    period: '2021 — 2023',
    degree: 'Higher Secondary Certificate',
    institution: 'Green Valley High School (GVHS)',
    score: '67%',
    detail: 'Completed senior secondary education with core focus in Science and Mathematics.',
    current: false,
  },
  {
    period: '2017 — 2021',
    degree: 'Secondary School Certificate',
    institution: 'Navrachana International School Vadodara (NISV)',
    score: '84%',
    detail: 'Built strong analytical foundations across mathematics, computing, and sciences.',
    current: false,
  },
];

export const achievements = [
  {
    metric: '200+',
    title: 'LeetCode Problems Solved',
    subtitle: 'Consistent DSA practice in Java & problem-solving patterns',
  },
  {
    metric: '76%',
    title: 'NPTEL Internet of Things',
    subtitle: 'Certified Examination · IIT Kharagpur',
  },
  {
    metric: '68%',
    title: 'NPTEL Computer Networks & IP',
    subtitle: 'Certified Examination · IIT Kharagpur',
  },
  {
    metric: '8.1',
    title: 'Undergraduate CGPA',
    subtitle: 'B.Tech Computer Science & Engineering · Parul University',
  },
];

export const skillCategories = [
  {
    index: '01',
    title: 'Programming Languages',
    items: ['Java', 'C', 'C++', 'Python', 'SQL'],
  },
  {
    index: '02',
    title: 'Android & Mobile',
    items: [
      'Kotlin',
      'Jetpack Compose',
      'MVVM Architecture',
      'Memory Optimization',
      'Camera2 / CameraX',
      'MediaCodec & ExoPlayer',
    ],
  },
  {
    index: '03',
    title: 'Frontend Development',
    items: [
      'React JS',
      'JavaScript',
      'HTML',
      'CSS',
      'Responsive UI',
      'UI/UX Design Principles',
    ],
  },
  {
    index: '04',
    title: 'Backend & Databases',
    items: [
      'Node JS',
      'Express JS',
      'Flask',
      'REST APIs',
      'Firebase Auth',
      'MongoDB',
      'MySQL',
    ],
  },
  {
    index: '05',
    title: 'Machine Learning & Data',
    items: [
      'NLP',
      'TF-IDF',
      'Cosine Similarity',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    index: '06',
    title: 'Core Concepts, Media & Tools',
    items: [
      'Data Structures & Algorithms',
      'OOPS',
      'Critical Problem Solving',
      'Artificial Intelligence',
      'VFX & CGI',
      'HEVC & AV1',
      'Agile Methodology',
      'GitHub',
      'Android Studio',
      'VS Code',
      'Vercel',
    ],
  },
];

export const certifications = [
  {
    issuer: 'NVIDIA',
    title: 'Building Agentic AI Applications with Large Language Models',
    tag: 'Agentic AI',
  },
  {
    issuer: 'NVIDIA',
    title: 'Building RAG Agents with LLMs',
    tag: 'RAG · LLMs',
  },
  {
    issuer: 'NPTEL · IIT Kharagpur',
    title: 'Internet of Things',
    tag: '76% Score',
  },
  {
    issuer: 'NPTEL · IIT Kharagpur',
    title: 'Computer Networking',
    tag: '68% Score',
  },
  {
    issuer: 'Infosys',
    title: 'Advanced Java Programming',
    tag: 'Java Core',
  },
];

export const additionalInfo = {
  languages: ['English', 'Hindi', 'Marwadi', 'Marathi', 'Gujarati'],
  mediaAndProcess: ['VFX', 'CGI', 'HEVC', 'AV1', 'Agile Methodology'],
  interests: [
    'Football',
    'Cricket',
    'Badminton',
    'Lawn Tennis',
    'Skating',
    'Table Tennis',
    'Carrom',
    'Chess',
    'Swimming',
  ],
};
