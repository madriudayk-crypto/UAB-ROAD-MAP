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
