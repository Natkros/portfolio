// All the words on the site live here. Edit this file to update the portfolio.

export const GITHUB = 'https://github.com/Natkros';
export const LINKEDIN = 'https://www.linkedin.com/in/kritarth-saxena-/';
export const EMAIL = 'saxenakritarth0204@gmail.com';
export const RESUME = '/Kritarth_Saxena_Resume.pdf';

export const WORDS = ['measure.', 'trust.', 'test.', 'trace.'];

const RAW = 'https://raw.githubusercontent.com/Natkros';

export const PROJECTS: {
  title: string;
  headline: [string, string];
  says: string;
  tags: string;
  text: string;
  tech: string[];
  repo: string;
  demo?: string;
  image?: string;
  flow?: string[];
}[] = [
  {
    title: 'ForgeAI',
    headline: ['From request to', 'candidate patch.'],
    says: 'I wanted an assistant that plans before it writes any code.',
    tags: 'Multi-agent software engineering platform',
    text: 'A LangGraph pipeline passes schema-validated outputs from requirement analyst to explorer, planner and coder, with sandboxed tools and security checks.',
    tech: ['LangGraph', 'FastAPI', 'Next.js', 'Docker'],
    repo: `${GITHUB}/autonomous-agentic-software-engineer`,
    demo: 'https://forgeai-web.onrender.com',
    image: `${RAW}/autonomous-agentic-software-engineer/main/docs/screenshots/dashboard.png`,
  },
  {
    title: 'Multi-Agent Research & Decision System',
    headline: ['Decisions with a', 'paper trail.'],
    says: 'Twelve agents argue it out, and a verification gate checks the result.',
    tags: '12 LangGraph agents · 225 backend tests',
    text: 'Turns a decision question into a sourced report. The weighted decision matrix and sensitivity analysis are computed in Python, not by the model.',
    tech: ['LangGraph', 'Qdrant', 'PostgreSQL', 'Redis'],
    repo: `${GITHUB}/Multi-Agent-Research-Decision-System`,
    image: `${RAW}/Multi-Agent-Research-Decision-System/main/docs/screenshots/decision-matrix.png`,
  },
  {
    title: 'Multimodal RAG Platform',
    headline: ['Answers that', 'show sources.'],
    says: 'When the evidence is weak, I would rather it says so than guesses.',
    tags: '103-question eval harness · 341 tests',
    text: 'Ingests documents and scanned pages, retrieves with dense and BM25 search, validates citations and abstains when confidence is low.',
    tech: ['FastAPI', 'BM25', 'Claude API', 'Docker'],
    repo: `${GITHUB}/multimodal-rag-platform`,
    flow: ['Ingest and OCR', 'Chunk and embed', 'Hybrid retrieval', 'Cited answer, or abstain'],
  },
  {
    title: 'AI Resume Analyzer',
    headline: ['A score you can', 'question.'],
    says: 'Every number in the score comes with the evidence behind it.',
    tags: 'Explainable resume-job matching',
    text: 'Parses resumes and job descriptions, matches skills by exact, alias and semantic layers, and itemizes a compatibility score.',
    tech: ['FastAPI', 'Next.js', 'Embeddings'],
    repo: `${GITHUB}/AI-Resume-Analyzer`,
    flow: ['Parse resume and job', 'Normalize skills', 'Three-layer matching', 'Score with evidence'],
  },
  {
    title: 'InterviewOS AI',
    headline: ['Practice with', 'your own facts.'],
    says: 'It should coach you on what you really did, not invent it.',
    tags: 'Resume-grounded interview coach',
    text: 'Answers draft from a verified candidate profile, and claim checking removes sentences the profile does not support.',
    tech: ['FastAPI', 'Qdrant', 'WebSockets'],
    repo: `${GITHUB}/Interview-Copilot-AI`,
    flow: ['Read the resume', 'Classify the question', 'Retrieve verified facts', 'Check every claim'],
  },
];

export const EXPERIENCE = [
  {
    company: 'Sapphire IQ',
    role: 'AI/ML Intern · Hybrid',
    when: 'Oct 2026 – Present',
    points: [
      'Building a management dashboard over 10,000 Amazon India orders: sales, profit, margin, returns, payment, fulfilment and state-level views.',
      'Cleaned the raw data in Python and wrote queries for top products and monthly trends.',
    ],
  },
  {
    company: 'Wellbridge Technologies',
    role: 'AI Intern',
    when: 'Sep 2026 – Oct 2026',
    points: ['Worked with the team on AI/ML development tasks, writing and testing Python code.'],
  },
  {
    company: 'Oasis Infobyte',
    role: 'Web Development & Design Intern · Remote',
    when: 'Sep 2025 – Oct 2025',
    points: ['Built a calculator, a temperature converter and a personal portfolio website.'],
  },
];

export const LEADERSHIP = [
  { title: 'Autonomous Car Simulator', when: 'Team lead · Sep 2025 – May 2026', text: 'Final-year project built with CARLA, Python and OpenCV.' },
  { title: 'Compiler for C', when: 'Team lead · Feb 2025 – May 2025', text: 'Led the team building a compiler for the C language.' },
];

export const MORE: { title: string; text: string; repo: string; demo?: string }[] = [
  { title: 'Amazon India Dashboard', text: 'Sales, profit, orders and geography on one page, with live filters.', repo: 'Amazon-India-Repository', demo: 'https://natkros.github.io/Amazon-India-Repository/' },
  { title: 'PetVision', text: 'Cat vs dog classifier: MobileNetV2 reaches 90.0% on 2,000 held-out photos, with Grad-CAM.', repo: 'Image-Classification' },
  { title: 'Multimodal RAG Assistant', text: 'Search across PDFs, images, audio, video and code with enforced citations.', repo: 'Multimodal-RAG-Assistant' },
  { title: 'AI Bug Analyzer', text: 'Predicts bug-prone code modules from code metrics, served by a Flask API.', repo: 'ai-bug-analyzer' },
  { title: 'Property Post Maker', text: 'Single-file tools that turn property details into a branded listing post.', repo: 'property-post-maker' },
];

export const SKILLS: [string, string[]][] = [
  ['Languages', ['Python', 'SQL', 'C++', 'TypeScript']],
  ['Generative AI', ['RAG', 'LangGraph', 'LangChain', 'LLM evaluation', 'Prompt engineering', 'Hugging Face', 'Claude API']],
  ['ML & Data', ['PyTorch', 'spaCy', 'OpenCV', 'pandas']],
  ['Backend & Infra', ['FastAPI', 'Flask', 'Docker', 'PostgreSQL', 'Redis', 'Pinecone', 'Qdrant', 'GitHub Actions', 'Azure']],
  ['Certifications', ['Machine Learning (Andrew Ng, Coursera)', 'Azure Data Fundamentals DP-900', 'Hugging Face LLM Course']],
];

export const FAQ: [string, string][] = [
  ['What role are you looking for?', 'A full-time GenAI, LLM or Python AI engineering role.'],
  ['When can you join?', 'Within 30 days.'],
  ['Are you open to relocating?', 'Yes, anywhere. I am currently in Uttar Pradesh, India.'],
  ['How do you know your AI systems work?', 'I measure them: automated tests and hand-written evaluation questions, and I keep a feature off when the benchmark says it makes results worse.'],
];

// The small cards floating around the photo on the first screen.
export const FLOATING: [string, string][] = [
  ['LangGraph', 'agents'],
  ['RAG', 'cited answers'],
  ['FastAPI', 'backends'],
  ['PyTorch', 'models'],
  ['Claude API', 'LLM apps'],
  ['Docker', 'shipping'],
];

export const MANIFESTO: [string, string][] = [
  ['A demo shows it', 'can work.'],
  ['Tests show', 'when it doesn’t.'],
  ['I keep only what', 'the numbers support.'],
];

// Work, team and study history, newest first.
export const TIMELINE: { name: string; role: string; when: string; text: string }[] = [
  ...EXPERIENCE.map((e) => ({ name: e.company, role: e.role, when: e.when, text: e.points.join(' ') })),
  ...LEADERSHIP.map((l) => ({ name: l.title, role: 'Team lead', when: l.when.replace('Team lead · ', ''), text: l.text })),
  { name: 'Graphic Era (Deemed to be University)', role: 'B.Tech, Computer Science & Engineering', when: '2022 – 2026', text: 'Studied in Dehradun and graduated with a CGPA of 7.0.' },
];
