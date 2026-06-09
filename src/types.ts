export interface Project {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  github: string;
  live?: string;
  category: 'Full Stack' | 'Frontend' | 'Backend' | 'Other';
}

export interface Skill {
  name: string;
  category: 'Languages' | 'Frontend' | 'Backend' | 'Databases' | 'Tools';
  level: number; // For progress bar animation
}

export interface Achievement {
  id: string;
  title: string;
  metric?: string;
  description: string;
  type: 'leetcode' | 'hackathon' | 'general';
  link?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: 'CISCO' | 'Other';
  date: string;
  link?: string;
}
