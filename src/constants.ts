import { RoadmapSection, InterviewTip, MockQuestion } from './types';

export const CONTACT_INFO = {
  email: 'uabtechhub@gmail.com',
  phone: '7981422156',
  whatsapp: '917981422156', 
  linkedin: 'https://www.linkedin.com/company/uab-tech-hub/',
  location: 'Bengaluru, India',
};

export const ROADMAP_DATA: RoadmapSection[] = [
  {
    id: 'ai-development',
    title: 'AI Development',
    icon: 'BrainCircuit',
    steps: [
      {
        id: 'ai-1',
        title: 'Mathematics Foundations',
        description: 'Linear algebra, calculus, and statistics for machine learning.',
        skills: ['Linear Algebra', 'Calculus', 'Statistics'],
        resources: ['MIT OpenCourseWare', 'Khan Academy'],
      },
      {
        id: 'ai-2',
        title: 'Python Mastery',
        description: 'Deep dive into Python programming and data structures.',
        skills: ['Python', 'NumPy', 'Pandas'],
        resources: ['Real Python', 'LeetCode'],
      },
      {
        id: 'ai-3',
        title: 'Machine Learning Basics',
        description: 'Supervised and unsupervised learning techniques.',
        skills: ['Scikit-Learn', 'Models', 'Feature Engineering'],
        resources: ['Coursera ML by Andrew Ng'],
      },
      {
        id: 'ai-4',
        title: 'Deep Learning & LLMs',
        description: 'Neural networks and Large Language Models integration.',
        skills: ['PyTorch', 'TensorFlow', 'Gemini API'],
        resources: ['DeepLearning.AI', 'Google AI Studio'],
      },
    ],
  },
  {
    id: 'full-stack-web',
    title: 'Full Stack Web Apps',
    icon: 'Layout',
    steps: [
      {
        id: 'web-1',
        title: 'Frontend Fundamentals',
        description: 'Mastering the art of building beautiful UIs.',
        skills: ['HTML5', 'CSS3', 'TypeScript'],
        resources: ['MDN Web Docs', 'Frontend Mentor'],
      },
      {
        id: 'web-2',
        title: 'React & Modern frameworks',
        description: 'Building reactive and component-based applications.',
        skills: ['React', 'Next.js', 'Tailwind CSS'],
        resources: ['React Dev', 'Vite Documentation'],
      },
      {
        id: 'web-3',
        title: 'Backend & APIs',
        description: 'Designing robust server-side logic and database schemas.',
        skills: ['Node.js', 'Express', 'Firebase', 'PostgreSQL'],
        resources: ['Express.js Docs', 'Firebase Documentation'],
      },
      {
        id: 'web-4',
        title: 'Deployment & DevOps',
        description: 'Scaling applications and managing production environments.',
        skills: ['Docker', 'AWS/Vercel/Cloud Run', 'CI/CD'],
        resources: ['DevOps Roadmap', 'Google Cloud Platform'],
      },
    ],
  },
  {
    id: 'crm-startup',
    title: 'CRM & Startup MVPs',
    icon: 'Rocket',
    steps: [
      {
        id: 'startup-1',
        title: 'Product Discovery',
        description: 'Validating ideas and defining core user value.',
        skills: ['Customer Discovery', 'Prototyping', 'User Interviews'],
        resources: ['The Lean Startup', 'Y Combinator Library'],
      },
      {
        id: 'startup-2',
        title: 'Sales & CRM Strategy',
        description: 'Building systems to manage customer relationships and pipelines.',
        skills: ['CRM Design', 'Salesforce/HubSpot', 'Automations'],
        resources: ['Salesforce Trailhead'],
      },
    ],
  },
];

export const INTERVIEW_TIPS: InterviewTip[] = [
  {
    id: 'tip-1',
    category: 'Behavioral',
    tip: 'Review common behavioral questions and prepare S.T.A.R. (Situation, Task, Action, Result) responses.',
  },
  {
    id: 'tip-2',
    category: 'Technical',
    tip: 'Explain your thought process aloud while coding. Interviewers value logic more than perfect syntax.',
  },
  {
    id: 'tip-3',
    category: 'Soft Skills',
    tip: 'Practice active listening. Clarify the problem requirements before jumping into a solution.',
  },
];

export const MOCK_QUESTIONS: MockQuestion[] = [
  {
    id: 'q-1',
    question: 'How do you handle state management across large-scale React applications?',
    answer: 'Context API for simple global state, Redux Toolkit or Zustands for complex scenarios, and React Query/SWR for server-side state.',
    tags: ['React', 'State Management'],
  },
  {
    id: 'q-2',
    question: 'What is the vanishing gradient problem in Deep Learning?',
    answer: 'It occurs during backpropagation when gradients become extremely small, preventing weights from updating. Solutions include ReLU activation, batch normalization, and skip connections.',
    tags: ['Deep Learning', 'Neural Networks'],
  },
];

export const HUB_STATS = [
  { label: 'Learners', value: '1000+', icon: 'Users' },
  { label: 'Builds', value: '200+', icon: 'Monitor' },
  { label: 'Client Systems', value: '50+', icon: 'Briefcase' },
  { label: 'Satisfaction', value: '95%', icon: 'CheckCircle' },
];
