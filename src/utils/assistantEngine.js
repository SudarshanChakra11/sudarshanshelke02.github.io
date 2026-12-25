import {
  ABOUT,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  SKILLS,
} from '../data/portfolio.js';

export const INITIAL_SUGGESTED_PROMPTS = [
  'What are your top projects?',
  'Tell me about your AI & LLM skills',
  'Where did you intern?',
  'Education & publications',
  'How can I contact Sudarshan?',
];

export function queryLocalKnowledgeBase(rawInput) {
  const query = String(rawInput || '').trim().toLowerCase();

  if (!query) {
    return {
      text: "Ask me anything about Sudarshan's skills, projects, internship experience, education, certifications, publications, GitHub repositories, or contact details.",
      suggestedPrompts: INITIAL_SUGGESTED_PROMPTS,
    };
  }

  // Specific project lookups
  if (query.includes('thesismind') || query.includes('multi-agent') || query.includes('research system')) {
    const p = PROJECTS[0];
    return {
      text: `${p.title} (${p.subtitle})\n\n${p.fullDescription}\n\nKey features:\n${p.features.map((f) => `• ${f}`).join('\n')}\n\nTech stack: ${p.techStack.join(', ')}.`,
      links: [
        ...(p.liveUrl ? [{ label: 'Live Demo', href: p.liveUrl, external: true }] : []),
        ...(p.githubUrl ? [{ label: 'GitHub Repo', href: p.githubUrl, external: true }] : []),
      ],
      suggestedPrompts: ['Tell me about MiniGPT', 'Tell me about CareerKraft', 'What are your AI & LLM skills?'],
    };
  }

  if (query.includes('minigpt') || query.includes('transformer') || query.includes('rag')) {
    const p = PROJECTS[1];
    return {
      text: `${p.title} (${p.subtitle})\n\n${p.fullDescription}\n\nKey features:\n${p.features.map((f) => `• ${f}`).join('\n')}\n\nTech stack: ${p.techStack.join(', ')}.`,
      links: p.githubUrl ? [{ label: 'MiniGPT on GitHub', href: p.githubUrl, external: true }] : [],
      suggestedPrompts: ['Tell me about ThesisMind', 'What RAG tools do you use?', 'Show all GitHub repos'],
    };
  }

  if (query.includes('careerkraft') || query.includes('career kraft') || query.includes('roadmap')) {
    const p = PROJECTS[2];
    return {
      text: `${p.title} (${p.subtitle})\n\n${p.fullDescription}\n\nKey features:\n${p.features.map((f) => `• ${f}`).join('\n')}\n\nTech stack: ${p.techStack.join(', ')}.`,
      links: [
        ...(p.liveUrl ? [{ label: 'Live Demo', href: p.liveUrl, external: true }] : []),
        ...(p.githubUrl ? [{ label: 'GitHub Repo', href: p.githubUrl, external: true }] : []),
      ],
      suggestedPrompts: ['Publications', 'Tell me about ThesisMind', 'How can I contact Sudarshan?'],
    };
  }

  if (query.includes('telecom') || query.includes('churn') || query.includes('survey')) {
    const p = PROJECTS[3];
    return {
      text: `${p.title}\n\n${p.fullDescription}\n\nKey features:\n${p.features.map((f) => `• ${f}`).join('\n')}\n\nTech stack: ${p.techStack.join(', ')}.`,
      suggestedPrompts: ['Where did you intern?', 'What ML skills do you have?', 'Show all projects'],
    };
  }

  // Projects overview
  if (query.includes('project') || query.includes('build') || query.includes('portfolio') || query.includes('work')) {
    return {
      text: `Sudarshan has built ${PROJECTS.length} featured projects:\n\n${PROJECTS.map(
        (p) => `${p.index}. ${p.title} — ${p.subtitle}\n   ${p.shortDescription}`
      ).join('\n\n')}`,
      links: [
        { label: 'Explore Projects Section', href: '#projects' },
        { label: 'GitHub Profile', href: PROFILE.github, external: true },
      ],
      suggestedPrompts: ['Tell me about ThesisMind', 'Tell me about MiniGPT', 'Tell me about CareerKraft'],
    };
  }

  // GitHub repositories
  if (query.includes('github') || query.includes('repo') || query.includes('source code') || query.includes('code')) {
    const repoProjects = PROJECTS.filter((p) => p.githubUrl);
    return {
      text: `You can explore Sudarshan's open-source repositories on GitHub:\n\n${repoProjects
        .map((p) => `• ${p.title}: ${p.subtitle}`)
        .join('\n')}`,
      links: [
        { label: 'GitHub Profile', href: PROFILE.github, external: true },
        ...repoProjects.map((p) => ({
          label: `${p.title} Repo`,
          href: p.githubUrl,
          external: true,
        })),
      ],
      suggestedPrompts: ['What are your AI & LLM skills?', 'How can I contact Sudarshan?'],
    };
  }

  // Technical skills
  if (
    query.includes('skill') ||
    query.includes('tech') ||
    query.includes('stack') ||
    query.includes('python') ||
    query.includes('llm') ||
    query.includes('langchain') ||
    query.includes('langgraph') ||
    query.includes('pytorch') ||
    query.includes('fastapi') ||
    query.includes('react') ||
    query.includes('ml') ||
    query.includes('machine learning')
  ) {
    const grouped = {
      'Programming Languages': SKILLS.filter((s) => s.category === 'languages').map((s) => s.name),
      'Generative AI & LLMs': SKILLS.filter((s) => s.category === 'genai').map((s) => s.name),
      'RAG & AI Evaluation': SKILLS.filter((s) => s.category === 'rag').map((s) => s.name),
      'Machine Learning': SKILLS.filter((s) => s.category === 'ml').map((s) => s.name),
      'Backend & Frontend': SKILLS.filter((s) => s.category === 'fullstack').map((s) => s.name),
      'Databases & Tools': SKILLS.filter((s) => s.category === 'tools').map((s) => s.name),
    };

    return {
      text: Object.entries(grouped)
        .map(([cat, items]) => `• ${cat}: ${items.join(', ')}`)
        .join('\n\n'),
      links: [{ label: 'View Skills Dashboard', href: '#skills' }],
      suggestedPrompts: ['What are your top projects?', 'Where did you intern?', 'Certifications'],
    };
  }

  // Experience / internship
  if (query.includes('experience') || query.includes('intern') || query.includes('igurus') || query.includes('job') || query.includes('role')) {
    const exp = EXPERIENCE[0];
    return {
      text: `${exp.role} — ${exp.company}\n${exp.period}\n\nResponsibilities:\n${exp.responsibilities.map((r) => `• ${r}`).join('\n')}`,
      links: [{ label: 'View Experience Timeline', href: '#experience' }],
      suggestedPrompts: ['Tell me about Telecom Churn Prediction', 'Education & publications', 'How can I contact Sudarshan?'],
    };
  }

  // Certifications & publications
  if (query.includes('cert') || query.includes('aws') || query.includes('pub') || query.includes('paper') || query.includes('icniee') || query.includes('icrace')) {
    return {
      text: `Certifications:\n${CERTIFICATIONS.map(
        (c) => `• ${c.title} (Completed: ${c.completed}, Duration: ${c.duration})`
      ).join('\n')}\n\nPublications:\n${PUBLICATIONS.map((p) => `• ${p.title} — Published at ${p.venue}`).join('\n')}`,
      links: [{ label: 'View Credentials', href: '#credentials' }],
      suggestedPrompts: ['Education details', 'What are your top projects?', 'How can I contact Sudarshan?'],
    };
  }

  // Education
  if (
    query.includes('education') ||
    query.includes('college') ||
    query.includes('university') ||
    query.includes('degree') ||
    query.includes('cgpa') ||
    query.includes('graduate') ||
    query.includes('pune')
  ) {
    return {
      text: `${EDUCATION.degree} – ${EDUCATION.field}\n${EDUCATION.institution}\n${EDUCATION.university}\nGraduation: ${EDUCATION.graduation}\nCGPA: ${EDUCATION.cgpa}`,
      links: [{ label: 'View Education Card', href: '#education' }],
      suggestedPrompts: ['Certifications & publications', 'Where did you intern?', 'What are your top projects?'],
    };
  }

  // Contact / resume / hire / email
  if (
    query.includes('contact') ||
    query.includes('email') ||
    query.includes('hire') ||
    query.includes('reach') ||
    query.includes('location') ||
    query.includes('resume') ||
    query.includes('cv') ||
    query.includes('linkedin')
  ) {
    const links = [
      { label: 'Email Sudarshan', href: `mailto:${PROFILE.email}` },
      { label: 'GitHub', href: PROFILE.github, external: true },
      ...(PROFILE.linkedin ? [{ label: 'LinkedIn', href: PROFILE.linkedin, external: true }] : []),
      { label: 'Go to Contact Form', href: '#contact' },
    ];
    return {
      text: `You can reach ${PROFILE.name} at:\n• Email: ${PROFILE.email}\n• Location: ${PROFILE.location}\n• Status: ${PROFILE.availability}\n• GitHub: ${PROFILE.github}${
        PROFILE.linkedin ? `\n• LinkedIn: ${PROFILE.linkedin}` : '\n• LinkedIn: Not configured yet in portfolio data.'
      }`,
      links,
      suggestedPrompts: ['What are your top projects?', 'Tell me about your AI & LLM skills'],
    };
  }

  // About / greeting
  if (query.includes('hi') || query.includes('hello') || query.includes('hey') || query.includes('who') || query.includes('about')) {
    return {
      text: `Hi! I'm Sudarshan's local knowledge-base portfolio assistant.\n\n${ABOUT.paragraphs[0]}\n\n${ABOUT.paragraphs[1]}`,
      links: [{ label: 'Go to About Section', href: '#about' }],
      suggestedPrompts: INITIAL_SUGGESTED_PROMPTS,
    };
  }

  // Fallback
  return {
    text: "I'm a local knowledge-base assistant (no external LLM is connected), so I can answer questions specifically about Sudarshan's skills, projects (ThesisMind, MiniGPT, CareerKraft, Telecom Churn Prediction), experience at iGurus Consultancy Services LLP, education, AWS certification, publications, GitHub repos, and contact info.",
    suggestedPrompts: INITIAL_SUGGESTED_PROMPTS,
  };
}
