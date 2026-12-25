/**
 * Core profile configuration.
 * - The resume PDF is bundled at `public/resume.pdf` for direct downloads.
 * - Paste your LinkedIn profile URL in `linkedin` (or set `VITE_LINKEDIN_URL`).
 * - Optionally set `VITE_CONTACT_ENDPOINT` (e.g., Formspree/Web3Forms URL) for live form POSTs.
 */
export const PROFILE = {
  name: 'Sudarshan Shelke',
  firstName: 'Sudarshan',
  greeting: "Hi, I'm Sudarshan Shelke.",
  headlineLine1: 'Building Intelligent Systems.',
  headlineLine2: 'Engineering the Future.',
  roles: 'AI/ML Engineer | Generative AI Developer | Software Engineer',
  heroIntro:
    'An Artificial Intelligence and Data Science graduate passionate about building intelligent applications using Generative AI, Large Language Models, Multi-Agent Systems, and modern software technologies.',
  availability: 'Open to Opportunities',
  email: 'sudarshanshelke2011@gmail.com',
  location: 'Pune, Maharashtra, India',
  github: 'https://github.com/SudarshanChakra11',
  // Override in .env with VITE_LINKEDIN_URL if needed.
  linkedin:
    import.meta.env.VITE_LINKEDIN_URL?.trim() ||
    'https://www.linkedin.com/in/sudarshan-shelke-41493b248/',
  // Resume PDF bundled in public/resume.pdf.
  resumeUrl: '/resume.pdf',
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || 'https://formspree.io/f/maejaebq',
  copyrightYear: 2026,
};

export const ABOUT = {
  heading: 'Beyond the Code.',
  paragraphs: [
    'I am a 2026 B.E. graduate in Artificial Intelligence and Data Science with hands-on experience in developing AI-powered applications, machine learning models, multi-agent systems, and full-stack solutions.',
    'My interests include Generative AI, LLM applications, Retrieval-Augmented Generation, Agentic AI, and building scalable software products.',
    'I enjoy transforming complex technical concepts into practical applications that solve real-world problems.',
  ],
  highlights: [
    {
      id: 'projects',
      value: '3+',
      numericTarget: 3,
      suffix: '+',
      label: 'AI & Software Projects',
      detail: 'End-to-end systems from research agents to transformers',
    },
    {
      id: 'agents',
      value: 'Multi-Agent',
      label: 'AI Systems',
      detail: 'Autonomous orchestration with LangGraph & LangChain',
    },
    {
      id: 'rag',
      value: 'RAG & LLM',
      label: 'Development',
      detail: 'Semantic retrieval, FAISS indexing & RAGAS evaluation',
    },
    {
      id: 'ml',
      value: 'ML & Full-Stack',
      label: 'Development',
      detail: 'PyTorch, Scikit-learn, FastAPI, Node.js & React.js',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'all',
    label: 'All Skills',
    shortLabel: 'All',
    accent: 'from-cyan-400 via-blue-500 to-violet-500',
    description: 'Complete technical stack across AI, ML, and software engineering',
  },
  {
    id: 'languages',
    label: 'Programming Languages',
    shortLabel: 'Languages',
    accent: 'from-sky-400 to-blue-500',
    description: 'Core languages for modeling, backend APIs, data querying, and web UIs',
  },
  {
    id: 'genai',
    label: 'Generative AI & LLMs',
    shortLabel: 'GenAI & LLMs',
    accent: 'from-cyan-400 to-violet-500',
    description: 'Orchestration, prompting, context design, and agentic workflows',
  },
  {
    id: 'rag',
    label: 'RAG & AI Evaluation',
    shortLabel: 'RAG & Eval',
    accent: 'from-violet-400 to-fuchsia-500',
    description: 'Embeddings, vector indexing, semantic retrieval, and evaluation',
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    shortLabel: 'ML',
    accent: 'from-blue-400 to-cyan-400',
    description: 'Deep learning frameworks, classical algorithms, and data modeling',
  },
  {
    id: 'fullstack',
    label: 'Backend & Frontend',
    shortLabel: 'Full-Stack',
    accent: 'from-cyan-400 to-emerald-400',
    description: 'Production APIs, interactive dashboards, and modern web applications',
  },
  {
    id: 'tools',
    label: 'Databases & Tools',
    shortLabel: 'Data & Tools',
    accent: 'from-indigo-400 to-blue-500',
    description: 'Data storage, version control, web extraction, BI, and cloud foundations',
  },
];

export const SKILLS = [
  // Programming Languages
  { name: 'Python', category: 'languages', iconKey: 'python', tag: 'Core' },
  { name: 'JavaScript', category: 'languages', iconKey: 'code', tag: 'Web' },
  { name: 'SQL', category: 'languages', iconKey: 'database', tag: 'Data' },

  // Generative AI & LLMs
  { name: 'Large Language Models', category: 'genai', iconKey: 'brain', tag: 'AI' },
  { name: 'LangChain', category: 'genai', iconKey: 'link', tag: 'Framework' },
  { name: 'LangGraph', category: 'genai', iconKey: 'workflow', tag: 'Agents' },
  { name: 'LCEL', category: 'genai', iconKey: 'git-branch', tag: 'Chains' },
  { name: 'Groq LLMs', category: 'genai', iconKey: 'zap', tag: 'Inference' },
  { name: 'Multi-Agent Workflows', category: 'genai', iconKey: 'network', tag: 'Agentic' },
  { name: 'Prompt Engineering', category: 'genai', iconKey: 'terminal', tag: 'Design' },
  { name: 'Context Engineering', category: 'genai', iconKey: 'layers', tag: 'Systems' },

  // RAG & AI Evaluation
  { name: 'FAISS', category: 'rag', iconKey: 'search', tag: 'Vector DB' },
  { name: 'Sentence Transformers', category: 'rag', iconKey: 'cpu', tag: 'Models' },
  { name: 'Embeddings', category: 'rag', iconKey: 'sparkles', tag: 'Vectors' },
  { name: 'Vector Search', category: 'rag', iconKey: 'radar', tag: 'Indexing' },
  { name: 'Semantic Retrieval', category: 'rag', iconKey: 'compass', tag: 'RAG' },
  { name: 'RAGAS', category: 'rag', iconKey: 'gauge', tag: 'Eval' },

  // Machine Learning
  { name: 'PyTorch', category: 'ml', iconKey: 'flame', tag: 'Deep Learning' },
  { name: 'Scikit-learn', category: 'ml', iconKey: 'sliders', tag: 'ML' },
  { name: 'Pandas', category: 'ml', iconKey: 'table', tag: 'Data' },
  { name: 'NumPy', category: 'ml', iconKey: 'grid', tag: 'Compute' },
  { name: 'XGBoost', category: 'ml', iconKey: 'trending', tag: 'Boosting' },
  { name: 'Random Forest', category: 'ml', iconKey: 'trees', tag: 'Ensemble' },
  { name: 'Logistic Regression', category: 'ml', iconKey: 'activity', tag: 'Linear' },
  { name: 'Decision Trees', category: 'ml', iconKey: 'git-fork', tag: 'Supervised' },
  { name: 'KNN', category: 'ml', iconKey: 'target', tag: 'Instance' },

  // Backend & Frontend
  { name: 'FastAPI', category: 'fullstack', iconKey: 'rocket', tag: 'API' },
  { name: 'Node.js', category: 'fullstack', iconKey: 'server', tag: 'Runtime' },
  { name: 'Express.js', category: 'fullstack', iconKey: 'boxes', tag: 'Backend' },
  { name: 'React.js', category: 'fullstack', iconKey: 'atom', tag: 'UI' },
  { name: 'Vite', category: 'fullstack', iconKey: 'bolt', tag: 'Build' },
  { name: 'Streamlit', category: 'fullstack', iconKey: 'layout', tag: 'AI App' },
  { name: 'HTML5', category: 'fullstack', iconKey: 'file-code', tag: 'Markup' },
  { name: 'CSS3', category: 'fullstack', iconKey: 'palette', tag: 'Styling' },

  // Databases & Tools
  { name: 'MongoDB', category: 'tools', iconKey: 'database', tag: 'NoSQL' },
  { name: 'MySQL', category: 'tools', iconKey: 'hard-drive', tag: 'Relational' },
  { name: 'Git', category: 'tools', iconKey: 'git-commit', tag: 'VCS' },
  { name: 'GitHub', category: 'tools', iconKey: 'github', tag: 'Platform' },
  { name: 'BeautifulSoup', category: 'tools', iconKey: 'globe', tag: 'Scraping' },
  { name: 'Tavily API', category: 'tools', iconKey: 'search', tag: 'Web Search' },
  { name: 'Power BI', category: 'tools', iconKey: 'bar-chart', tag: 'Analytics' },
  { name: 'AWS Cloud Foundations', category: 'tools', iconKey: 'cloud', tag: 'Cloud' },
];

export const PROJECTS = [
  {
    id: 'thesismind',
    visualId: 'thesismind',
    index: '01',
    title: 'ThesisMind',
    subtitle: 'Multi-Agent AI Research System',
    shortDescription:
      'A multi-agent AI research platform that automates web research, content extraction, research synthesis, and evidence-based quality evaluation.',
    fullDescription:
      'ThesisMind is a multi-agent AI research platform engineered to automate end-to-end research workflows. Powered by LangGraph orchestration and Groq LLMs, it conducts autonomous web research via Tavily API, performs concurrent webpage scraping with BeautifulSoup, synthesizes structured research reports, runs evidence-based claim evaluation, streams real-time pipeline updates over SSE, and exports structured PDF reports.',
    category: 'Multi-Agent AI',
    accent: 'cyan',
    techStack: [
      'Python',
      'LangChain',
      'LangGraph',
      'Groq LLMs',
      'Tavily API',
      'BeautifulSoup',
      'FastAPI',
      'React.js',
      'Vite',
      'SSE',
    ],
    features: [
      'Multi-agent AI orchestration',
      'Autonomous web research',
      'Concurrent webpage scraping',
      'LLM-powered research report generation',
      'Evidence-based claim evaluation',
      'Real-time pipeline updates',
      'Structured PDF report export',
    ],
    githubUrl: 'https://github.com/SudarshanChakra11/Multi-Agent-AI-Research-System',
    liveUrl: 'https://multi-agent-ai-research-system-ashen.vercel.app/',
  },
  {
    id: 'minigpt',
    visualId: 'minigpt',
    index: '02',
    title: 'MiniGPT',
    subtitle: 'Decoder-Only Transformer with RAG',
    shortDescription:
      'Developed a decoder-only Transformer language model from scratch using Python and PyTorch, followed by an integration of a Retrieval-Augmented Generation pipeline.',
    fullDescription:
      'MiniGPT explores language modeling from first principles by implementing a GPT-style decoder-only Transformer in Python and PyTorch, covering token and embedding processing, self-attention, and transformer blocks. It is integrated with a Retrieval-Augmented Generation (RAG) pipeline featuring document ingestion, text chunking, vector embeddings, FAISS indexing, semantic retrieval, and context-aware question answering evaluated with RAGAS.',
    category: 'LLMs & RAG',
    accent: 'violet',
    techStack: [
      'Python',
      'PyTorch',
      'FAISS',
      'Sentence Transformers',
      'RAGAS',
      'Streamlit',
      'NumPy',
      'Pandas',
    ],
    features: [
      'GPT-style decoder-only Transformer architecture',
      'Token and embedding processing',
      'Self-attention and transformer blocks',
      'Document ingestion and text chunking',
      'Vector embeddings and FAISS indexing',
      'Semantic retrieval',
      'Context-aware question answering',
    ],
    githubUrl: 'https://github.com/SudarshanChakra11/MiniGPT',
  },
  {
    id: 'careerkraft',
    visualId: 'careerkraft',
    index: '03',
    title: 'CareerKraft',
    subtitle: 'AI Companion From Classroom to Career',
    shortDescription:
      'An AI-powered career guidance platform designed to generate personalised learning roadmaps for students preparing for placements and higher studies.',
    fullDescription:
      'CareerKraft is a full-stack AI-powered career guidance platform helping students transition from classroom to career. Designed for students preparing for placements and higher studies, it provides personalised learning roadmaps, an AI-powered career guidance chatbot, progress tracking, task management, learning streak monitoring, and data-driven personalisation backed by Node.js, Express.js, MongoDB, Passport.js, and OAuth 2.0.',
    category: 'Full-Stack AI',
    accent: 'blue',
    techStack: [
      'React.js',
      'JavaScript',
      'Python',
      'Machine Learning',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Passport.js',
      'OAuth 2.0',
    ],
    features: [
      'Personalised learning roadmaps',
      'AI-powered career guidance chatbot',
      'Progress tracking',
      'Task management',
      'Learning streak monitoring',
      'Data-driven personalisation',
    ],
    githubUrl: 'https://github.com/SudarshanChakra11/CareerKraft-App',
    liveUrl: 'https://careerkraft-app.vercel.app/',
  },
  {
    id: 'telecom-churn',
    visualId: 'telecom',
    index: '04',
    title: 'Telecom Customer Survey Analysis & Churn Prediction',
    subtitle: 'Supervised ML & Exploratory Analytics',
    shortDescription:
      'A machine learning project analysing telecom customer survey and service data to identify customer satisfaction, service usage, revenue patterns, and churn-related trends.',
    fullDescription:
      'Built to analyze telecom customer survey and service datasets, this machine learning project investigates customer satisfaction, service usage, revenue patterns, and churn-related trends. It spans data cleaning, preprocessing, exploratory data analysis, visual insights, and supervised classification across Logistic Regression, Decision Tree, Random Forest, and KNN, achieving a reported model accuracy of 88%.',
    category: 'Machine Learning',
    accent: 'emerald',
    highlightMetric: '88% Accuracy',
    techStack: [
      'Python',
      'Pandas',
      'NumPy',
      'SQL',
      'Scikit-learn',
      'Matplotlib',
      'Seaborn',
    ],
    features: [
      'Data cleaning and preprocessing',
      'Exploratory data analysis',
      'Customer churn prediction',
      'Classification using Logistic Regression, Decision Tree, Random Forest, and KNN',
      'Reported model accuracy of 88%',
      'Data visualisation and analytical insights',
    ],
  },
];

export const EXPERIENCE = [
  {
    id: 'igurus',
    role: 'Data Science Intern',
    company: 'iGurus Consultancy Services LLP',
    period: 'November 2024 – February 2025',
    type: 'Internship',
    responsibilities: [
      'Applied Python-based data preprocessing and exploratory data analysis.',
      'Performed data visualisation for machine learning workflows.',
      'Implemented supervised classification algorithms.',
      'Worked on Telecom Customer Churn Prediction.',
    ],
    tags: ['Python', 'EDA', 'Data Visualisation', 'Classification', 'Churn Prediction'],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Engineering',
  field: 'Artificial Intelligence and Data Science',
  institution: 'Ajeenkya D. Y. Patil School of Engineering',
  university: 'Savitribai Phule Pune University',
  graduation: '2026',
  cgpa: '6.99/10',
};

export const CERTIFICATIONS = [
  {
    title: 'AWS Academy Graduate – AWS Academy Cloud Foundations',
    issuer: 'AWS Academy',
    completed: 'April 2025',
    duration: '20 hours',
  },
];

export const PUBLICATIONS = [
  {
    title: 'CareerKraft: AI Companion From Classroom to Career',
    venue: 'ICNIEE',
    type: 'Published Paper',
  },
  {
    title:
      'Empirical Evaluation of an AI-Driven Adaptive Career Mentorship Platform Using Hybrid Recommendation and Reinforcement Learning',
    venue: 'ICRACE',
    type: 'Published Paper',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
