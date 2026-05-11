export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  skills: string[];
  resources: string[];
}

export interface RoadmapSection {
  id: string;
  title: string;
  icon: string;
  steps: RoadmapStep[];
}

export interface InterviewTip {
  id: string;
  category: 'Behavioral' | 'Technical' | 'Soft Skills';
  tip: string;
}

export interface MockQuestion {
  id: string;
  question: string;
  answer: string;
  tags: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string;
}
