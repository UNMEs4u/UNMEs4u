export interface EducationItem {
  id: string;
  institution: {
    id: string;
    en: string;
  };
  degree: {
    id: string;
    en: string;
  };
  period: string;
  location: string;
  details: {
    id: string[];
    en: string[];
  };
}

export interface ExperienceItem {
  id: string;
  role: {
    id: string;
    en: string;
  };
  organization: string;
  period: string;
  location: string;
  achievements: {
    id: string[];
    en: string[];
  };
}

export interface SkillItem {
  category: {
    id: string;
    en: string;
  };
  skills: {
    name: string;
    level: number; // 1-100%
    icon: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: {
    id: string;
    en: string;
  };
  tags: string[];
  category: string;
  link?: string;
  role?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
