/**
 * Single source of truth for every piece of copy on the site.
 *
 * Provenance:
 *  1. Resume — "Sushanth_Reddy_Resume.pdf" (authoritative for roles, dates, metrics).
 *  2. GitHub  — github.com/Sushanth18052005 (project repositories).
 *  3. Patent  — Indian Patent Application 202541059395 A.
 *  4. LinkedIn — linkedin.com/in/sushanth-reddy-peddireddy-656816253 (identity + profile links).
 *  5. Credly  — Anthropic badge records for the two Claude certifications.
 *
 * No metric, employer, award or credential here is invented. Where the resume does not
 * state a number, the copy describes scope and stack rather than claiming a result.
 */

export const profile = {
  name: 'Sushanth Reddy',
  legalName: 'Peddireddy Sushanth Reddy',
  monogram: 'PSR',
  discipline: 'Software Engineer · AI/ML & Backend',
  location: 'Hyderabad, India',
  timezone: 'Asia/Kolkata',
  email: 'sushanthreddyp2005@gmail.com',
  phoneDisplay: '+91 63039 51269',
  phoneHref: '+916303951269',
  github: 'https://github.com/Sushanth18052005',
  linkedin: 'https://www.linkedin.com/in/sushanth-reddy-peddireddy-656816253/',
  leetcode: 'https://leetcode.com/u/SushanthReddy2005/',
  resumeUrl: '/Sushanth_Reddy_Resume.pdf',
  status: { label: 'Open to SDE & AI/ML roles', note: 'B.Tech CSE, 2026' },
} as const

export const hero = {
  eyebrow: 'Software engineering · AI/ML · Hyderabad, IN',
  titleLines: ['Sushanth', 'Reddy'],
  statement: 'I build AI systems that turn messy real-world data into dependable products.',
  standfirst:
    'B.Tech CSE (AI & ML) graduate from KMIT, co-inventor of an Indian patent and Anthropic-certified Claude Architect & Developer. I build production backend services and AI systems in Python — FastAPI, RAG, evaluation and cloud delivery — with React, Docker, Azure and AWS.',
  rail: 'Scroll',
} as const

export const heroStats = [
  { value: '1', unit: 'patent', label: 'Indian patent co-invented', detail: '202541059395 A · filed 2025' },
  { value: '8.03', unit: '/10', label: 'CGPA at KMIT', detail: 'B.Tech CSE — AI & ML' },
  { value: '2', unit: 'certs', label: 'Anthropic Claude certified', detail: 'Architect & Developer — Foundations' },
  { value: '1st', unit: 'place', label: 'Centific Premier Hackathon 2.0', detail: 'AI COE stream' },
] as const

export const marqueeStack = [
  'Generative AI',
  'Retrieval-Augmented Generation',
  'Agentic AI',
  'Model Context Protocol',
  'Computer Vision',
  'Transformers',
  'Large Language Models',
  'PyTorch',
  'TensorFlow',
  'EfficientNet',
  'U-Net',
  'ViT-B/16',
  'Flask',
  'React',
  'Node.js',
  'Docker',
  'AWS',
  'Unreal Engine',
  'MongoDB',
  'Python',
  'Java',
  'C++',
] as const

export const profileSection = {
  index: '01',
  label: 'Profile',
  statement: [
    { text: 'I work at the seam between ', accent: false },
    { text: 'research-grade deep learning', accent: true },
    { text: ' and software that actually ships.', accent: false },
  ],
  body: [
    'My route into machine learning started with a question I could not leave alone: if a model can find a tumour in an ultrasound frame, why is the answer still a number on a screen instead of something a radiologist can walk around and inspect? That question became a five-person project, then a filed Indian patent.',
    'Since then I have kept both halves of the craft in view — segmentation and transformer pipelines on one side, and the FastAPI, React, Docker, Azure and AWS plumbing that lets those models survive contact with real users on the other. At Centific’s AI Center of Excellence I built a Business Analyst Agent that converts Teams stand-up transcripts into Azure DevOps work items, cut API peak memory by 60%, hardened ingestion with Entra ID SSO and PII redaction, and built hybrid search that raised retrieval precision from 60% to 90%.',
    'I care about interfaces too. A prediction that nobody understands is not a product, which is why the systems I build tend to end in something concrete: a rendered volume, a cited timestamp, a report written in plain language or a work item a team can act on.',
  ],
} as const

export const focusAreas = [
  {
    index: '01',
    title: 'Medical imaging',
    body: 'Classification and boundary segmentation across ultrasound, CT and MRI — EfficientNet backbones, U-Net and U-NetR decoders, and ViT-B/16 attention in PyTorch.',
    tags: ['Segmentation', 'Classification', 'PyTorch'],
  },
  {
    index: '02',
    title: 'Generative & agentic AI',
    body: 'Retrieval-augmented pipelines, tool-using agents, MCP servers and LLM evaluation with DeepEval — plus LLM-written radiology reports grounded in model output.',
    tags: ['RAG', 'MCP', 'DeepEval'],
  },
  {
    index: '03',
    title: 'Backend & platform',
    body: 'Production Python services in FastAPI and Flask: REST APIs, OAuth2 and Entra ID SSO, project-scoped RBAC, background workers, ONNX inference, PII redaction and Langfuse observability.',
    tags: ['FastAPI', 'Auth', 'Reliability'],
  },
  {
    index: '04',
    title: 'Full-stack & delivery',
    body: 'React front ends, Node.js and Express APIs, PostgreSQL, MongoDB and FAISS, containerised with Docker and shipped on AWS and Azure — on top of solid DSA and OOP fundamentals.',
    tags: ['React', 'Docker · Cloud', 'Vector search'],
  },
] as const

export const experience = [
  {
    company: 'Centific Global Technologies',
    role: 'AI Model Engineering Intern',
    period: 'Jun 2026 — Dec 2026',
    location: 'Hyderabad, India',
    current: false,
    org: 'AI Center of Excellence',
    focus: 'AI Center of Excellence · Backend & model engineering',
    summary:
      'Production backend and model engineering in Centific’s AI Center of Excellence: turning Microsoft Teams stand-up transcripts into Azure DevOps work items, hardening ingestion, and improving retrieval precision.',
    points: [
      'Architected an end-to-end Business Analyst Agent (FastAPI, React) that turns Microsoft Teams stand-up transcripts into Azure DevOps user stories, tasks and blockers through the Azure DevOps REST API with human approval; it surfaced 161 work items in two weeks versus 48 logged manually.',
      'Reduced API peak memory by 60% (1.25 GB to 0.5 GB) by batching embedding inference and moving the model into an idle-existing ONNX worker process.',
      'Secured the platform with Entra ID SSO (OAuth2), project-scoped RBAC, CSP headers, and a PII-redaction layer (Microsoft Presidio NER and regex credential masking) on every ingestion path.',
      'Led a reliability sweep of about 60 fixes across speech-to-text jobs, the Azure DevOps write path, and React state races; added Langfuse tracing for per-request latency, token and cost tracking with spike detection.',
      'Built hybrid search (FAISS HNSW and keyword retrieval fused with RRF, plus reranking), raising retrieval precision from 60% to 90%, verified by a 40-case DeepEval test suite.',
    ],
    highlight: {
      title: 'Business Analyst Agent',
      body: 'An end-to-end FastAPI and React agent that turns Microsoft Teams stand-up transcripts into Azure DevOps user stories, tasks and blockers through the Azure DevOps REST API with human approval — surfacing 161 work items in two weeks versus 48 logged manually.',
    },
  },
] as const

export const education = {
  school: 'Keshav Memorial Institute of Technology',
  short: 'KMIT',
  degree: 'B.Tech — Computer Science & Engineering',
  specialisation: 'Artificial Intelligence & Machine Learning',
  period: 'Oct 2022 — Jul 2026',
  location: 'Hyderabad, India',
  scoreLabel: 'CGPA',
  score: '8.03 / 10.0',
  coursework: [
    'Machine Learning',
    'Deep Learning',
    'Computer Vision',
    'Natural Language Processing',
    'Data Structures & Algorithms',
    'Databases',
    'Operating Systems',
    'Cloud Computing',
  ],
} as const

export const patent = {
  index: '03',
  label: 'Patent',
  eyebrow: 'Indian Patent Application · Filed 2025',
  applicationNo: '202541059395 A',
  title: 'Classification & Segmentation of Breast Cancer Mass in Ultrasound Imagery/Video with 3D Visualisation',
  filed: '20 June 2025',
  published: '27 June 2025',
  jurisdiction: 'India',
  role: 'Co-inventor',
  association: 'Filed in association with KMIT',
  intro:
    'A three-stage pipeline that finds a suspicious mass in ultrasound imagery, draws its boundary precisely, and then rebuilds the result as a volume a clinician can move through.',
  stages: [
    {
      no: 'Stage 01',
      key: 'Classify',
      title: 'Detection across frames',
      body: 'EfficientNet backbones screen ultrasound imagery and video frames for suspicious tissue, keeping the inference path light enough for a clinical setting.',
      stack: ['EfficientNet', 'Transfer learning'],
    },
    {
      no: 'Stage 02',
      key: 'Segment',
      title: 'Boundary extraction',
      body: 'U-Net, U-NetR and ViT-B/16 architectures were trained and compared for tumour segmentation and mass boundary delineation.',
      stack: ['U-Net', 'U-NetR', 'ViT-B/16'],
    },
    {
      no: 'Stage 03',
      key: 'Visualise',
      title: 'Spatial interpretation',
      body: 'Segmentation masks are rendered as an interactive 3D volume in Unreal Engine VR, so a radiologist can inspect the mass spatially instead of reading a flat composite.',
      stack: ['Unreal Engine', 'VR rendering'],
    },
  ],
  verifyUrl: 'https://iprsearch.ipindia.gov.in/PublicSearch/',
  verifyLabel: 'Search the IP India register',
} as const

export type Project = {
  readonly id: string
  readonly name: string
  readonly kind: string
  readonly year: string
  readonly summary: string
  readonly points: readonly string[]
  readonly stack: readonly string[]
  readonly repo: string
  readonly repoLabel: string
  readonly spec: readonly { readonly k: string; readonly v: string }[]
  readonly scene: 'video' | 'volume' | 'oncology'
}

export const projects: readonly Project[] = [
  {
    id: 'video-rag',
    name: 'Agentic Video RAG with MCP',
    kind: 'Retrieval & agents',
    year: '2026',
    summary:
      'Video question answering where every answer carries the timestamp it came from. The model decides which tool to call — ingest, semantic search or clip extraction — from the question itself.',
    points: [
      'Engineered a video question-answering service with timestamp-level retrieval (Ragie API), exposing ingestion, semantic search and clip extraction as MCP tools that an LLM selects and invokes from natural-language requests.',
      'Ragie API handles audio-video transcription, vector embedding creation and semantic search over video content.',
      'MCP tools expose ingestion, semantic search and automated clip extraction through MoviePy.',
      'An agentic workflow lets the LLM select and call tools autonomously from natural-language intent.',
    ],
    stack: ['Python', 'MCP', 'RAG', 'LLMs', 'Ragie API', 'MoviePy'],
    repo: 'https://github.com/Sushanth18052005/mcp-video-rag',
    repoLabel: 'mcp-video-rag',
    spec: [
      { k: 'Retrieval', v: 'Timestamp-aware semantic search' },
      { k: 'Transcription', v: 'Ragie API' },
      { k: 'Tools', v: 'Ingest · search · clip extraction' },
      { k: 'Agent', v: 'LLM-driven tool selection' },
    ],
    scene: 'video',
  },
  {
    id: 'med3d',
    name: 'GenAI Med3D',
    kind: 'Medical imaging platform',
    year: '2025',
    summary:
      'A web application that segments lungs and liver from medical scans, classifies nodules, and then asks a language model to write the radiology report the numbers imply.',
    points: [
      'Developed a web application for lung and liver segmentation and pulmonary nodule classification that drafts radiology reports with an LLM.',
      'Wired large language models into the deep learning pipeline to generate natural-language radiology reports from imaging results.',
      'Containerised with Docker and deployed on AWS for scalable, real-time clinical decision support.',
    ],
    stack: ['MERN', 'Flask', 'Docker', 'AWS', 'GenAI', 'Unreal Engine'],
    repo: 'https://github.com/Sushanth18052005/GenAi_Med3D',
    repoLabel: 'GenAi_Med3D',
    spec: [
      { k: 'Segmentation', v: 'Lung & liver' },
      { k: 'Reporting', v: 'LLM-generated radiology text' },
      { k: 'Delivery', v: 'AWS + Docker' },
      { k: 'Interface', v: 'MERN web app' },
    ],
    scene: 'volume',
  },
  {
    id: 'oncology',
    name: 'Breast Cancer Detection — AI & VR',
    kind: 'Patent-backed research',
    year: '2024',
    summary:
      'Led a five-person team building an AI system that detects breast cancer in ultrasound images and renders the segmentation as an immersive VR volume. The work produced a filed Indian patent.',
    points: [
      'Led a five-member team delivering classification and tumour segmentation on ultrasound imagery using EfficientNet, U-Net, U-NetR and ViT-B/16.',
      'Segmentation results rendered in Unreal Engine VR for 3D tumour visualisation, improving radiologist interpretability.',
      'Directly resulted in Indian Patent Application 202541059395 A.',
    ],
    stack: ['MERN', 'Flask', 'Unreal Engine', 'EfficientNet', 'U-Net', 'ViT-B/16'],
    repo: 'https://github.com/Sushanth18052005/Breast_Cancer_Detection_Visualization',
    repoLabel: 'Breast_Cancer_Detection_Visualization',
    spec: [
      { k: 'Team', v: 'Led 5 engineers' },
      { k: 'Models', v: 'EfficientNet · U-Net · U-NetR · ViT-B/16' },
      { k: 'Rendering', v: 'Unreal Engine VR' },
      { k: 'Outcome', v: 'Indian patent 202541059395 A' },
    ],
    scene: 'oncology',
  },
]

export const toolkit = {
  index: '05',
  label: 'Toolkit',
  groups: [
    {
      title: 'AI & Machine Learning',
      items: ['Machine Learning', 'Deep Learning', 'Transformers', 'LLMs', 'NLP', 'Generative AI', 'RAG', 'Agentic AI', 'MCP', 'LangChain', 'LangGraph', 'DeepEval', 'Langfuse', 'Computer Vision'],
    },
    {
      title: 'Frameworks & Models',
      items: ['PyTorch', 'TensorFlow', 'EfficientNet', 'U-Net', 'U-NetR', 'ViT-B/16', 'FAISS', 'ONNX'],
    },
    {
      title: 'Languages',
      items: ['Python', 'Java', 'C++', 'C', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      title: 'Backend & APIs',
      items: ['FastAPI', 'Flask', 'Node.js', 'Express.js', 'REST APIs', 'SQLAlchemy', 'OAuth2', 'Entra ID SSO', 'RBAC'],
    },
    {
      title: 'Cloud & DevOps',
      items: ['Docker', 'AWS', 'Azure App Service', 'CI/CD', 'Git', 'GitHub'],
    },
    {
      title: 'Data & Frontend',
      items: ['PostgreSQL', 'MongoDB', 'SQL', 'React.js', 'Unreal Engine'],
    },
    {
      title: 'Core CS & working style',
      items: ['Data Structures & Algorithms', 'OOP', 'Operating Systems', 'Databases', 'Leadership', 'Technical communication', 'Rapid prototyping'],
    },
  ],
} as const

export const recognition = {
  index: '06',
  label: 'Recognition',
  awards: [
    {
      title: 'Centific Premier Hackathon 2.0',
      detail: 'Winner — AI COE stream',
      year: '2026',
    },
    {
      title: 'Smart India Hackathon — internal round',
      detail: 'Top performer, KMIT',
      year: '2025',
    },
    {
      title: 'National level badminton',
      detail: 'Competitive athlete',
      year: '—',
    },
    {
      title: 'Mathematics olympiads',
      detail: 'SIMO · SIPHO · SICHO · Ramanujan',
      year: 'Winner',
    },
  ],
  leadership: [
    {
      title: 'Head of Photography Club, KMIT',
      detail: 'Ran a 50+ member club and organised college-wide events.',
    },
    {
      title: 'Student Council Member, KMIT',
      detail: 'Represented the student body across campus initiatives.',
    },
    {
      title: 'Member, Rotaract Club',
      detail: 'Community service and outreach programmes.',
    },
  ],
} as const

export const certifications = [
  {
    title: 'Claude Certified Architect — Foundations',
    issuer: 'Anthropic',
    year: '2026',
    summary:
      'Designing and building production-grade applications and agents with Claude Code, the Claude Agent SDK, the Claude API and MCP.',
    url: 'https://www.credly.com/badges/9aadab29-6f51-4818-8403-1292e1e87c81',
    verifyLabel: 'Verify on Credly',
  },
  {
    title: 'Claude Certified Developer — Foundations',
    issuer: 'Anthropic',
    year: '2026',
    summary:
      'Building, integrating and shipping production applications and agents on Claude using the Claude API, Claude Code, custom tools and MCP servers.',
    url: 'https://www.credly.com/badges/74a8b5ff-a45d-4ce7-9a5f-3f3c20b467be',
    verifyLabel: 'Verify on Credly',
  },
] as const

export const faq = {
  index: '07',
  label: 'Questions',
  heading: ['A few straight', 'answers.'],
  note: 'The short version for recruiters, researchers and anyone who found me through a search.',
  items: [
    {
      question: 'Who is Sushanth Reddy?',
      answer:
        'Sushanth Reddy (Peddireddy Sushanth Reddy) is a software engineer and AI/ML developer based in Hyderabad, India. He holds a B.Tech in Computer Science & Engineering (AI & ML) from Keshav Memorial Institute of Technology (KMIT), graduated in 2026, and worked as an AI Model Engineering Intern at Centific Global Technologies. He is a co-inventor of Indian patent application 202541059395 A and an Anthropic-certified Claude Architect and Developer.',
    },
    {
      question: 'What certifications does Sushanth Reddy hold?',
      answer:
        'Sushanth holds two Anthropic credentials, both verified on Credly: Claude Certified Architect — Foundations, covering production applications and agents built with Claude Code, the Claude Agent SDK, the Claude API and MCP; and Claude Certified Developer — Foundations, covering production applications and agents built with the Claude API, Claude Code, custom tools and MCP servers.',
    },
    {
      question: 'What is Sushanth Reddy’s patent?',
      answer:
        'Indian patent application 202541059395 A, “Classification & Segmentation of Breast Cancer Mass in Ultrasound Imagery/Video with 3D Visualisation”, filed on 20 June 2025 and published on 27 June 2025 in association with KMIT. The pipeline classifies ultrasound frames with EfficientNet, segments masses with U-Net, U-NetR and ViT-B/16, and renders the result as an interactive 3D volume in Unreal Engine VR.',
    },
    {
      question: 'What projects has Sushanth Reddy built?',
      answer:
        'Three flagship projects: Agentic Video RAG with MCP, a timestamped video question-answering system where an LLM selects ingestion, semantic-search and clip-extraction tools; GenAI Med3D, a web application for lung and liver segmentation, nodule classification and LLM-written radiology reports deployed on AWS with Docker; and Breast Cancer Detection — AI & VR, the patent-backed research project that led to application 202541059395 A.',
    },
    {
      question: 'What does Sushanth Reddy work on?',
      answer:
        'Python backend services with FastAPI and Flask — REST APIs, OAuth2 and Entra ID SSO, RBAC, background workers and ONNX inference — alongside applied generative and agentic AI: RAG, hybrid FAISS and keyword search, LLM evaluation with DeepEval, Langfuse tracing, MCP servers and tool-using agents. He also builds with PyTorch for medical imaging, and with React, Docker, Azure and AWS.',
    },
    {
      question: 'Is Sushanth Reddy open to work, and how can I reach him?',
      answer:
        'Yes. Sushanth is seeking entry-level Software Engineer, SDE or Backend Developer roles, and AI/ML engineering roles. Email sushanthreddyp2005@gmail.com, connect on LinkedIn at linkedin.com/in/sushanth-reddy-peddireddy-656816253, or explore his code at github.com/Sushanth18052005. He is based in Hyderabad, India (IST).',
    },
  ],
} as const

export const contact = {
  index: '08',
  label: 'Contact',
  heading: ['Let us build something', 'worth patenting.'],
  body: 'I graduated in 2026 and I am looking for a team that ships — entry-level software engineering, backend development or AI/ML. If you are building products that have to survive the real world, I would like to hear about it.',
} as const

export const navLinks = [
  { id: 'profile', label: 'Profile', index: '01' },
  { id: 'experience', label: 'Experience', index: '02' },
  { id: 'patent', label: 'Patent', index: '03' },
  { id: 'work', label: 'Work', index: '04' },
  { id: 'toolkit', label: 'Toolkit', index: '05' },
  { id: 'recognition', label: 'Recognition', index: '06' },
  { id: 'faq', label: 'Questions', index: '07' },
  { id: 'contact', label: 'Contact', index: '08' },
] as const
