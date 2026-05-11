import { RoadmapSection, InterviewTip, Service, Project, TeamMember, MockQuestion } from './types';

export const CONTACT_INFO = {
  email: 'uabtechhub@gmail.com',
  phone: '7981422156',
  whatsapp: '917981422156', 
  linkedin: 'https://www.linkedin.com/company/uab-tech-hub/',
  github: 'https://github.com/kingcodersai-sys',
  youtube: 'https://www.youtube.com/@UABTechInnovations',
  location: 'Bengaluru, India',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Bengaluru+India',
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

export const SERVICES: Service[] = [
  { id: '1', title: 'AI Development Solutions', description: 'Custom LLM integrations, predictive analytics, and automated decision-making systems.', icon: 'Brain' },
  { id: '2', title: 'Full Stack Web Applications', description: 'Scalable, high-performance web platforms built with modern stacks (React, Node, Go).', icon: 'Layout' },
  { id: '3', title: 'LMS & Learning Ecosystems', description: 'Comprehensive enterprise learning platforms with automated tracking and assessment.', icon: 'BookOpen' },
  { id: '4', title: 'Virtual Internship Platforms', description: 'Seamless environments for managing and scaling remote internship programs.', icon: 'Monitor' },
  { id: '5', title: 'Startup MVP Development', description: 'Rapid prototyping and deployment to validate your product in the market.', icon: 'Rocket' },
  { id: '6', title: 'CRM & Workflow Automation', description: 'Internal tools and systems designed to eliminate manual bottlenecks.', icon: 'Settings' },
  { id: '7', title: 'Social Growth Strategy', description: 'Data-driven approaches to LinkedIn and YouTube personal/brand growth.', icon: 'TrendingUp' },
  { id: '8', title: 'Career Acceleration', description: 'Elite coaching and skill building for high-growth tech opportunities.', icon: 'Target' },
];

export const PROJECTS: Project[] = [
  { id: 'p1', title: 'Enterprise Learning Management', category: 'LMS Architecture', description: 'A robust system serving 10k+ active learners with real-time analytics.', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop' },
  { id: 'p2', title: 'AI-Powered Business Intelligence', category: 'Data Science', description: 'Custom dashboards that turn raw data into actionable growth insights.', image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=800&auto=format&fit=crop' },
  { id: 'p3', title: 'FinTech Startup MVP', category: 'Web Application', description: 'High-security payment gateway integration and user management portal.', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop' },
  { id: 'p4', title: 'Sales Automation Engine', category: 'CRM Suite', description: 'Automating the sales pipeline for lead generation and follow-up.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop' },
  { id: 'p5', title: 'Virtual Internship Management', category: 'Platform Design', description: 'Scalable system for tracking student progress and project deliverables.', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop' },
  { id: 'p6', title: 'Developer Portfolio Generator', category: 'Automation Tool', description: 'Automated deployment system for creating professional developer presence.', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  { id: 't1', name: 'M Uday Kumar', role: 'Full Stack Java Developer', specialization: 'Frontend And Aptitude Trainer' },
  { id: 't2', name: 'B Ashok', role: 'Full Stack Java Developer', specialization: 'Data Base Trainer' },
  { id: 't3', name: 'K.C Balaji', role: 'Full Stack Java Developer', specialization: 'Backend Trainer' },
];

export const HUB_STATS = [
  { label: 'Learners', value: '1000+', icon: 'Users' },
  { label: 'Builds', value: '200+', icon: 'Monitor' },
  { label: 'Client Systems', value: '50+', icon: 'Briefcase' },
  { label: 'Success Rate', value: '98%', icon: 'CheckCircle' },
];
