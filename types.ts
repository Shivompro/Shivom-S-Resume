export interface Education {
  degree: string;
  institution: string;
  score: string;
  year: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string[];
}

export interface Responsibility {
  organization: string;
  role: string;
  details: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Award {
  title: string;
  description: string;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    title: string;
    phone: string;
    email: string;
    linkedin: string;
    location: string;
  };
  education: Education[];
  experience: Experience[];
  responsibilities: Responsibility[];
  skills: SkillCategory[];
  areasOfInterest: string[];
  awards: Award[];
}