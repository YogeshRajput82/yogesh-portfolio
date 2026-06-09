import { Project, Skill, Achievement, Certification } from './types';

export const personalDetails = {
  name: 'Yogesh Kumar',
  title: 'Full Stack Developer & Problem Solver',
  roles: ['Full Stack Developer', 'Java Specialist', 'Problem Solver', 'B.Tech CS Student'],
  location: 'Greater Noida, India',
  phone: '+91-8273607141',
  email: 'yogeshrajput08273@gmail.com',
  github: 'https://github.com/YogeshRajput82',
  linkedin: 'https://www.linkedin.com/in/yogesh-kumar-11415a27a',
  education: {
    degree: 'B.Tech in Computer Science & Information Technology',
    institute: 'G.L. Bajaj Institute of Technology and Management',
    duration: '2023 – 2027',
    location: 'Greater Noida, India'
  },
  bio: 'A passionate final-year Computer Science student specializing in building high-performance, robust full-stack applications. With a solid foundation in algorithms, system design, and database management, I thrive on solving complex computational challenges and creating scalable digital experiences that matter.',
  careerGoal: 'Seeking an entry-level Software Engineering or Full Stack Developer role where I can utilize my development expertise, rigorous problem-solving skills, and deep analytical capabilities to contribute to cutting-edge products.'
};

export const skillsData: Skill[] = [
  // Languages
  { name: 'Java', category: 'Languages', level: 85 },
  { name: 'Python', category: 'Languages', level: 75 },
  { name: 'C Language', category: 'Languages', level: 80 },
  { name: 'JavaScript (ES6+)', category: 'Languages', level: 85 },
  { name: 'SQL', category: 'Languages', level: 80 },
  
  // Frontend
  { name: 'React.js', category: 'Frontend', level: 88 },
  { name: 'HTML5 & CSS3', category: 'Frontend', level: 90 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 85 },
  { name: 'Responsive Web Design', category: 'Frontend', level: 92 },
  
  // Backend
  { name: 'Node.js', category: 'Backend', level: 82 },
  { name: 'Express.js', category: 'Backend', level: 85 },
  { name: 'REST APIs', category: 'Backend', level: 88 },
  { name: 'JWT Authentication', category: 'Backend', level: 80 },
  
  // Databases
  { name: 'MongoDB', category: 'Databases', level: 80 },
  { name: 'MySQL', category: 'Databases', level: 83 },
  
  // Tools
  { name: 'Git & GitHub', category: 'Tools', level: 88 },
  { name: 'Linux Commands', category: 'Tools', level: 70 },
  { name: 'VS Code', category: 'Tools', level: 90 }
];

export const projectsData: Project[] = [
  {
    id: 'interview-ai',
    title: 'Interview-AI',
    description: 'A cutting-edge full-stack platform featuring Gemini AI integration to streamline resume preparation, skill gap analysis, and realistic interview simulations.',
    highlights: [
      'Developed real-time resume analysis tools using Gemini Pro models, mapping applicant profiles against target job descriptions.',
      'Designed a dynamic interview simulator generating customized behavioral and technical questions.',
      'Implemented robust JWT authentication and context-aware sessions for secure user profiles and tracking.',
      'Engineered state management and interactive feedback dashboards to highlight specific skill gaps.'
    ],
    tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Gemini AI SDK', 'JWT Authentication', 'Tailwind CSS'],
    github: 'https://github.com/YogeshRajput82/Interview-AI',
    live: 'https://github.com/YogeshRajput82', // Since there is no custom live link, let's point to github or a simulation
    category: 'Full Stack'
  },
  {
    id: 'quiz-app',
    title: 'CodeForge Hackathon Sandbox',
    description: 'An interactive coding sandbox and technical mock quiz application developed during G.L. Bajaj Hackathons to assess real-time coding knowledge.',
    highlights: [
      'Built a rich, responsive interface with a timed testing suite and performance tracking statistics.',
      'Enriched with standard Java arrays and data structures to host interactive technical questions.',
      'Styled with dark glassmorphism layout components and immediate evaluation dashboards.'
    ],
    tech: ['React.js', 'CSS/HTML', 'JavaScript', 'Node.js', 'Express'],
    github: 'https://github.com/YogeshRajput82',
    live: 'https://github.com/YogeshRajput82',
    category: 'Frontend'
  },
  {
    id: 'leetcode-analytics',
    title: 'LeetCode Progress Visualizer',
    description: 'A personal analytics application to track DSA growth, fetch questions solved, and categorize algorithmic solutions.',
    highlights: [
      'Aggregated solved DSA questions across multiple complexity levels (Easy, Medium, Hard).',
      'Created graphical progress bars and custom category cards displaying algorithmic mastery areas.',
      'Integrated Git commits tracking to automatically sync local Java/Python solutions to GitHub repositories.'
    ],
    tech: ['JavaScript', 'HTML5', 'Tailwind CSS', 'GitHub API', 'Node.js'],
    github: 'https://github.com/YogeshRajput82',
    live: 'https://github.com/YogeshRajput82',
    category: 'Frontend'
  }
];

export const achievementsData: Achievement[] = [
  {
    id: 'leetcode-300',
    title: '300+ LeetCode Milestones',
    metric: '300+ Solved',
    description: 'Solved over 300 data structures and algorithms problems in Java & Python. Focused on Array, Dynamic Programming, Trees, Graphs, and HashMaps.',
    type: 'leetcode',
    link: 'https://leetcode.com/u/YogeshRajput82/' // Standard placeholder for links
  },
  {
    id: 'hackindia-24',
    title: 'HackIndia Hackathon Participant',
    metric: 'National Scale',
    description: 'Built prototype web services alongside cross-functional team mates under aggressive deadlines, dealing with tech-stacks like React and Node.',
    type: 'hackathon'
  },
  {
    id: 'codeforge-25',
    title: 'CodeForge 25\' Competitor',
    metric: 'G.L. Bajaj Institute',
    description: 'Collaborated on developing algorithmic tools. Solved real-world coding problems with team members under intense timed competition.',
    type: 'hackathon'
  },
  {
    id: 'glb-hack-24',
    title: 'GLB Institute Hackathon Team',
    metric: 'Technical Finalist',
    description: 'Engineered responsive frontend interfaces and unified state endpoints for a decentralized college asset tracker.',
    type: 'hackathon'
  },
  {
    id: 'daksh-sparkfest',
    title: 'Daksh Sparkfest Hackathon',
    metric: 'Innovation Track',
    description: 'Participated in the university tech festival, developing a prototype application to highlight eco-system awareness and carbon footprint counters.',
    type: 'hackathon'
  },
  {
    id: 'nature-first',
    title: 'Nature First Hackathon',
    metric: 'Green Initiative',
    description: 'Created a collaborative energy dashboard tracking climate trends and raising campus awareness around clean energy alternatives.',
    type: 'hackathon'
  }
];

export const certificationsData: Certification[] = [
  {
    id: 'ccna',
    title: 'CCNA (Cisco Certified Network Associate)',
    issuer: 'CISCO',
    date: 'July 2024',
    link: 'https://www.credly.com/'
  },
  {
    id: 'python-essentials',
    title: 'Python Essentials',
    issuer: 'CISCO',
    date: 'February 2024',
    link: 'https://www.credly.com/'
  },
  {
    id: 'cybersecurity-foundation',
    title: 'Cybersecurity Foundation',
    issuer: 'CISCO',
    date: 'December 2023',
    link: 'https://www.credly.com/'
  }
];
