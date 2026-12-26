export type ProjectCategory =
  | 'All'
  | 'AI Agents & OS'
  | 'SaaS & Dashboards'
  | 'E-Commerce'
  | 'Voice & Automation';

export type StackGroupId = 'core' | 'ai' | 'automation' | 'hosting';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  featured?: boolean;
  image?: string;
  artworkVariant:
    | 'photo'
    | 'edu-os'
    | 'visionstaff'
    | 'orbitboard'
    | 'scopeguard'
    | 'sarah-voice'
    | 'fine-store'
    | 'consulate-dubai';
  accent: 'cyan' | 'violet';
  summary: string;
  overview: string;
  architecture: string;
  keyFeatures: string[];
  stack: string[];
  outcome: string;
  role: string;
  repoStatus: 'public' | 'private';
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface StackNode {
  name: string;
  note: string;
}

export interface StackGroup {
  id: StackGroupId;
  title: string;
  description: string;
  nodes: StackNode[];
}

export const PROFILE = {
  name: 'Shahzaib Saghir',
  firstName: 'Shahzaib',
  location: 'Karachi, Pakistan',
  timezone: 'GMT+5',
  email: 'shahzaibsaghir675@gmail.com',
  githubUrl: 'https://github.com/shahzaibsaghir',
  githubHandle: 'github.com/shahzaibsaghir',
  availability: 'Available for Remote Roles & Freelance',
  heroImage: '/assets/aistudio/Screenshot_2026-12-26_161452_c1d9b554.png',
  roles: [
    'AI-Native Builder',
    'Multi-Agent Architect',
    'Full-Stack Prototyper',
    'Workflow Automation Architect',
  ],
  bio: 'I build AI prototypes, multi-agent workflows, and full-stack web apps—combining frontend code, low-code automation, and local or hosted models to turn manual processes into working software.',
  highlights: [
    { value: '12', label: 'Built Projects & MVPs' },
    { value: '3', label: 'Live Vercel Demos' },
    { value: '3 Languages', label: 'EN · Urdu · Roman' },
    { value: 'Karachi, PK', label: 'Remote Worldwide' },
  ],
};

export const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI Agents & OS',
  'SaaS & Dashboards',
  'E-Commerce',
  'Voice & Automation',
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'core',
    title: 'Frontend / Core',
    description: 'Programming languages, UI frameworks, and API backend code.',
    nodes: [
      { name: 'React', note: 'UI library & component state' },
      { name: 'TypeScript', note: 'Typed JavaScript for web apps' },
      { name: 'Tailwind CSS', note: 'Utility-first styling' },
      { name: 'FastAPI', note: 'Python REST API framework' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Orchestration',
    description: 'Agent builders, inference APIs, voice platforms, and local model runtimes.',
    nodes: [
      { name: 'Langflow', note: 'Visual LLM & agent flow builder' },
      { name: 'CrewAI', note: 'Multi-agent task framework' },
      { name: 'Groq API', note: 'Hosted fast LLM inference API' },
      { name: 'Ollama', note: 'Local model runner' },
      { name: 'Vapi', note: 'Voice AI telephony platform' },
      { name: 'Voiceflow', note: 'Visual conversation flow builder' },
    ],
  },
  {
    id: 'automation',
    title: 'Automation & Data',
    description: 'Databases, backend-as-a-service platforms, and workflow automation tools.',
    nodes: [
      { name: 'Supabase (PostgreSQL)', note: 'Hosted Postgres database & auth' },
      { name: 'Firebase', note: 'Hosted NoSQL database & sync' },
      { name: 'n8n', note: 'Workflow automation platform' },
      { name: 'Make.com', note: 'Cloud webhook & app integrator' },
    ],
  },
  {
    id: 'hosting',
    title: 'Hosting & Dev Tools',
    description: 'Deployment platforms, containerization, and prototyping environments.',
    nodes: [
      { name: 'Vercel', note: 'Frontend hosting & previews' },
      { name: 'Docker', note: 'Local & server containers' },
      { name: 'Google AI Studio', note: 'Web app & model prototyping tool' },
    ],
  },
];

export function groupProjectStack(stack: string[]): Array<{
  id: StackGroupId;
  title: string;
  items: string[];
}> {
  return STACK_GROUPS.map((group) => ({
    id: group.id,
    title: group.title,
    items: group.nodes
      .map((node) => node.name)
      .filter((name) => stack.includes(name)),
  })).filter((group) => group.items.length > 0);
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'relay-os',
    index: '01',
    title: 'RelayOS',
    subtitle: '9-agent B2B revenue & agency workflow prototype',
    category: 'AI Agents & OS',
    year: '2026',
    featured: true,
    image: '/assets/aistudio/Screenshot_2026-12-26_161452_c1d9b554.png',
    artworkVariant: 'photo',
    accent: 'cyan',
    summary:
      '9-agent B2B revenue and agency workflow prototype using Langflow orchestration, Ollama, and human-in-the-loop review gates.',
    overview:
      'RelayOS is a working prototype that groups nine focused AI tasks—lead research, qualification, proposal drafting, pipeline tracking, and onboarding—inside one interface with manual review steps before outputs are approved.',
    architecture:
      'Agent workflows are wired visually in Langflow and tested against local Ollama models to avoid API costs during drafting. The frontend is built with React, TypeScript, and Tailwind CSS, hosted on Vercel, with Supabase (PostgreSQL) handling records.',
    keyFeatures: [
      'Nine role-specific workflow agents for research, outreach drafting, and onboarding',
      'Human-in-the-loop approval steps before sending drafts or updating pipeline stages',
      'Local Ollama model support for low-cost testing and private document drafting',
      'Structured run logs and records stored in Supabase (PostgreSQL)',
    ],
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Langflow',
      'Ollama',
      'Supabase (PostgreSQL)',
      'Vercel',
    ],
    outcome: 'Live prototype demonstrating coordinated multi-step agency workflows with manual review.',
    role: 'Builder & Prototyper',
    repoStatus: 'private',
    liveUrl: 'https://relay-os-five.vercel.app',
    liveLabel: 'Live Demo',
  },
  {
    id: 'bazaar-ai',
    index: '02',
    title: 'BazaarAI',
    subtitle: 'Multilingual AI chat agent prototype for Pakistani SMEs',
    category: 'AI Agents & OS',
    year: '2026',
    featured: true,
    image: '/assets/aistudio/Screenshot_2026-12-26_164451_756dd59b.png',
    artworkVariant: 'photo',
    accent: 'violet',
    summary:
      'Multilingual business chat agent MVP supporting English, Urdu, and Roman Urdu with automated order capture and catalog lookup.',
    overview:
      'Built for small local merchants who take orders over chat, BazaarAI parses messages written in English, Urdu, or Roman Urdu so shoppers can ask about products, check prices, and submit basic order details.',
    architecture:
      'Uses the Groq API for fast text classification and catalog matching. n8n handles webhook workflows that save structured orders and update merchant records in Supabase (PostgreSQL), with a React and TypeScript interface.',
    keyFeatures: [
      'Handles mixed-language inputs across English, Urdu script, and Roman Urdu',
      'Catalog-grounded product lookup for pricing and stock details',
      'Structured order-capture flow including delivery details and payment method',
      'Merchant view for editing catalog items and reviewing chat orders',
    ],
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Groq API',
      'n8n',
      'Supabase (PostgreSQL)',
    ],
    outcome: 'Working MVP showing how unstructured multilingual chat messages can become clean order records.',
    role: 'Builder & Prototyper',
    repoStatus: 'private',
  },
  {
    id: 'foundry-studio',
    index: '03',
    title: 'Foundry Studio',
    subtitle: 'Workspace prototype for prompt versions & agent teams',
    category: 'AI Agents & OS',
    year: '2026',
    featured: true,
    image: '/assets/aistudio/Screenshot_2026-12-26_164335_f3a75b8a.png',
    artworkVariant: 'photo',
    accent: 'violet',
    summary:
      'Workspace prototype for testing multiple models, configuring agent teams, and tracking prompt revisions.',
    overview:
      'Foundry Studio is an internal-style tool prototype for organizing AI experiments in one place—allowing builders to tweak prompts, save revisions, and compare responses across configured models and agent roles.',
    architecture:
      'React and TypeScript frontend paired with a Python FastAPI service layer. Orchestration flows use CrewAI and Langflow, with Docker used to run local Ollama services consistently during development.',
    keyFeatures: [
      'Model comparison view for running the same prompt across different configurations',
      'Prompt revision snapshots so earlier instructions can be reviewed or restored',
      'Role-based agent team definitions built with CrewAI and Langflow',
      'Containerized local setup using Docker and Ollama',
    ],
    stack: [
      'React',
      'TypeScript',
      'FastAPI',
      'CrewAI',
      'Langflow',
      'Ollama',
      'Docker',
    ],
    outcome: 'Practical sandbox prototype for organizing prompts and experimenting with multi-agent setups.',
    role: 'Builder & Prototyper',
    repoStatus: 'private',
  },
  {
    id: 'twinos',
    index: '04',
    title: 'TWINOS',
    subtitle: 'Personal AI assistant MVP with notes, tasks & goals',
    category: 'AI Agents & OS',
    year: '2026',
    image: '/assets/aistudio/Screenshot_2026-12-26_165257_77aad66f.png',
    artworkVariant: 'photo',
    accent: 'cyan',
    summary:
      'Personal AI assistant prototype combining chat, saved notes, tasks, and goals backed by Supabase.',
    overview:
      'TWINOS keeps personal chat threads next to saved context, to-do items, and goals so conversations can reference ongoing plans instead of starting from scratch each session.',
    architecture:
      'Prototyped using Google AI Studio with a React and TypeScript frontend styled in Tailwind CSS. Supabase (PostgreSQL) stores notes, tasks, goals, and conversation records; deployed via Vercel.',
    keyFeatures: [
      'Chat interface connected to saved personal notes and goal context',
      'Simple task and milestone tracker organized by active priorities',
      'Persistent records saved to Supabase (PostgreSQL) between sessions',
      'Keyboard-friendly layout built for quick daily check-ins',
    ],
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase (PostgreSQL)',
      'Google AI Studio',
      'Vercel',
    ],
    outcome: 'Functional personal-assistant MVP linking notes, goals, and chat in one view.',
    role: 'Creator & Prototyper',
    repoStatus: 'private',
  },
  {
    id: 'auravault',
    index: '05',
    title: 'AuraVault',
    subtitle: 'Product showcase storefront with cart & checkout flow',
    category: 'E-Commerce',
    year: '2025',
    image: '/assets/aistudio/Screenshot_2026-12-26_164810_9e385a5a.png',
    artworkVariant: 'photo',
    accent: 'cyan',
    summary:
      'Minimalist watch and precision-goods storefront featuring an interactive exploded-view product showcase, persistent cart, and checkout UI.',
    overview:
      'Built as a CodeAlpha frontend project, AuraVault focuses on clean product presentation for precision accessories—pairing an interactive layered showcase with a working client-side shopping cart and checkout form.',
    architecture:
      'Static React and TypeScript single-page app styled with Tailwind CSS, using browser state persistence for cart contents and deployed on Vercel.',
    keyFeatures: [
      'Interactive exploded-view product presentation with smooth transitions',
      'Slide-over shopping bag with quantity adjustments and live subtotal',
      'Client-side checkout form with field validation',
      'Responsive grid layout across desktop, tablet, and mobile screens',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    outcome: 'Public frontend portfolio build demonstrating interactive UI, cart state, and clean layout.',
    role: 'Frontend Developer',
    repoStatus: 'public',
    githubUrl: 'https://github.com/shahzaibsaghir/CodeAlpha_AuraVault',
  },
  {
    id: 'sarah-voice',
    index: '06',
    title: 'Sarah — AI Voice Receptionist',
    subtitle: 'Bilingual voice & chat receptionist prototype for Zia Dental Clinic',
    category: 'Voice & Automation',
    year: '2026',
    featured: true,
    artworkVariant: 'sarah-voice',
    accent: 'cyan',
    summary:
      'Bilingual (English, Urdu, Roman Urdu) voice and chat receptionist prototype built for Zia Dental Clinic using Vapi, Voiceflow, Groq API, and Make.com.',
    overview:
      'Sarah is a dental-clinic receptionist prototype that answers common questions about hours and treatments and walks patients through appointment booking over voice calls or web chat in English, Urdu, and Roman Urdu.',
    architecture:
      'Voice calls are handled through Vapi while dialog logic is designed visually in Voiceflow. The Groq API powers fast responses, and Make.com connects booking webhooks to notification and scheduling actions.',
    keyFeatures: [
      'Bilingual voice and chat flows covering English, Urdu, and Roman Urdu',
      'Guided appointment booking and rescheduling intake prompts',
      'Clear handoff prompts for urgent questions requiring clinic staff',
      'Make.com webhook automations to record inquiries and trigger alerts',
    ],
    stack: ['React', 'Vapi', 'Voiceflow', 'Groq API', 'Make.com'],
    outcome: 'End-to-end voice and chat automation prototype tailored to local clinic intake workflows.',
    role: 'Voice Flow & Automation Builder',
    repoStatus: 'private',
  },
  {
    id: 'edu-os',
    index: '07',
    title: 'EDU-OS System',
    subtitle: 'Institute management & smart attendance MVP',
    category: 'SaaS & Dashboards',
    year: '2025',
    image: '/assets/aistudio/Screenshot_2026-12-26_164245_9d07b38c.png',
    artworkVariant: 'photo',
    accent: 'violet',
    summary:
      'Institute management and smart attendance web app covering daily attendance tracking, student records, and basic admin workflows.',
    overview:
      'EDU-OS helps small training institutes replace paper registers with a straightforward browser dashboard for marking attendance, managing student profiles, and reviewing administrative records.',
    architecture:
      'Frontend built in React, TypeScript, and Tailwind CSS with Firebase handling real-time record storage. Deployed and accessible online via Vercel.',
    keyFeatures: [
      'Quick daily attendance marking organized by cohort and date',
      'Student directory with enrollment details and attendance history',
      'Simple administrative overview for records and summaries',
      'Mobile- and tablet-friendly layouts for classroom use',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Vercel'],
    outcome: 'Live smart-attendance MVP built to simplify day-to-day classroom record keeping.',
    role: 'Full-Stack Prototyper',
    repoStatus: 'private',
    liveUrl: 'https://remix-copy-of-orasoft-attendance-an.vercel.app/',
    liveLabel: 'Live Demo',
  },
  {
    id: 'visionstaff',
    index: '08',
    title: 'VisionStaff Admin Portal',
    subtitle: 'Employee directory prototype with face-lookup search',
    category: 'SaaS & Dashboards',
    year: '2025',
    artworkVariant: 'visionstaff',
    accent: 'cyan',
    summary:
      'Employee directory dashboard prototype combining AI-assisted face lookup with multi-criteria search filters.',
    overview:
      'VisionStaff explores faster staff lookup by pairing standard filters—department, role, branch, and status—with an image-matching workflow inside a clean admin dashboard.',
    architecture:
      'React and TypeScript dashboard connected to a Python FastAPI backend (packaged with Docker) and Supabase (PostgreSQL) for employee metadata and lookup records.',
    keyFeatures: [
      'Face-matching lookup flow to surface matching employee profiles',
      'Multi-criteria filtering by department, role, branch, and status',
      'Structured employee profile cards with key directory details',
      'Dockerized FastAPI backend for repeatable local runs',
    ],
    stack: [
      'React',
      'TypeScript',
      'FastAPI',
      'Supabase (PostgreSQL)',
      'Docker',
    ],
    outcome: 'Functional prototype demonstrating image-assisted search paired with relational filtering.',
    role: 'Full-Stack Prototyper',
    repoStatus: 'private',
  },
  {
    id: 'orbitboard',
    index: '09',
    title: 'OrbitBoard',
    subtitle: 'Dark Kanban project board with real-time sync',
    category: 'SaaS & Dashboards',
    year: '2025',
    image: '/assets/aistudio/Screenshot_2026-12-26_165019_8df8e40f.png',
    artworkVariant: 'photo',
    accent: 'violet',
    summary:
      'Dark-themed Kanban project management board with depth-layered columns and Firebase real-time sync.',
    overview:
      'Built as a CodeAlpha project, OrbitBoard gives small teams a focused task board with clear column separation, card triage, and instant state syncing without manual refreshes.',
    architecture:
      'React and TypeScript interface styled with Tailwind CSS, using Firebase for real-time task synchronization and Vercel for static hosting.',
    keyFeatures: [
      'Spatial dark-mode Kanban lanes with smooth hover and card transitions',
      'Real-time board updates powered by Firebase',
      'Task priority, status, and quick filtering controls',
      'Keyboard-friendly workflow for fast card updates',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Vercel'],
    outcome: 'Public repository showcasing collaborative task state and clean dark-mode UI.',
    role: 'Frontend Developer',
    repoStatus: 'public',
    githubUrl: 'https://github.com/shahzaibsaghir/CodeAlpha_OrbitBoard',
  },
  {
    id: 'scopeguard',
    index: '10',
    title: 'ScopeGuard',
    subtitle: 'AI scope-check tool prototype for client requests',
    category: 'SaaS & Dashboards',
    year: '2026',
    artworkVariant: 'scopeguard',
    accent: 'cyan',
    summary:
      'AI-assisted scope-review prototype that compares incoming client requests against saved project terms.',
    overview:
      'ScopeGuard helps freelancers and small studios review new client messages against an original project agreement, flagging items that fall outside agreed deliverables and drafting polite follow-up notes.',
    architecture:
      'Prototyped with Google AI Studio and built using React, TypeScript, and FastAPI. The Groq API handles structured clause checks while n8n routes optional follow-up webhook alerts.',
    keyFeatures: [
      'Side-by-side comparison of new requests against original SOW items',
      'Clear list of matched deliverables vs. potential out-of-scope additions',
      'Draft change-order message helper for client communication',
      'Optional n8n webhook trigger for team notifications',
    ],
    stack: [
      'React',
      'TypeScript',
      'FastAPI',
      'Groq API',
      'n8n',
      'Google AI Studio',
    ],
    outcome: 'Focused MVP helping teams spot scope additions clearly before committing extra hours.',
    role: 'Builder & Prototyper',
    repoStatus: 'private',
  },
  {
    id: 'fine-super-store',
    index: '11',
    title: 'Fine Super Store',
    subtitle: 'Bilingual voice-to-cart grocery app with receipt print view',
    category: 'E-Commerce',
    year: '2025',
    image: '/assets/aistudio/Screenshot_2026-12-26_170107_3aa4d2ca.png',
    artworkVariant: 'photo',
    accent: 'cyan',
    summary:
      'Bilingual grocery ordering web app supporting voice-to-cart item entry and print-ready thermal receipt formatting.',
    overview:
      'Built for quick neighborhood grocery ordering, Fine Super Store lets users speak or type a shopping list in English or Urdu, converts items into a cart, and generates a clean print view sized for thermal receipt printers.',
    architecture:
      'React, TypeScript, and Tailwind CSS storefront using browser voice input paired with the Groq API to parse item names and quantities, with Firebase storing product and order records.',
    keyFeatures: [
      'English and Urdu voice-to-cart input for fast shopping list entry',
      'Automatic quantity parsing and live cart total calculations',
      'Print-ready 58mm/80mm thermal receipt stylesheet',
      'Simple mobile-first layout built for repeat grocery orders',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Groq API', 'Firebase'],
    outcome: 'Practical local-retail prototype combining voice parsing with thermal receipt printing.',
    role: 'Full-Stack Prototyper',
    repoStatus: 'private',
  },
  {
    id: 'consulate-dubai',
    index: '12',
    title: 'Consulate General of Pakistan, Dubai Portal',
    subtitle: 'Live citizen services & information access portal MVP',
    category: 'SaaS & Dashboards',
    year: '2025',
    image: '/assets/aistudio/Screenshot_2026-12-26_165703_0e75237b.png',
    artworkVariant: 'photo',
    accent: 'violet',
    summary:
      'Live web portal MVP organizing consular services, document checklists, and visitor guidance into a readable interface.',
    overview:
      'An independent MVP redesign exploring how Pakistani citizens in Dubai could browse passport, visa, attestation, and general consular requirements more clearly on desktop and mobile.',
    architecture:
      'Lightweight React and TypeScript web app styled with Tailwind CSS for strong readability and mobile accessibility, hosted on Vercel.',
    keyFeatures: [
      'Structured directory of consular services and required documents',
      'Readable fee, timing, and office-guidance sections',
      'Mobile-first typography with accessible high-contrast layout',
      'Fast static delivery hosted on Vercel',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    outcome: 'Live civic-portal MVP making essential consular information simpler to navigate.',
    role: 'Frontend Prototyper',
    repoStatus: 'private',
    liveUrl: 'https://consulate-general-of-pakistan-dubai.vercel.app/',
    liveLabel: 'Live Demo',
  },
];

export function getProjectsByTech(techName: string): ProjectItem[] {
  return PROJECTS.filter((project) => project.stack.includes(techName));
}

export interface TwinReply {
  text: string;
  projectIds?: string[];
  followUps?: string[];
}

export const TWIN_QUICK_PROMPTS = [
  'Which projects have live demos or public repos?',
  'What tools does he use?',
  'Tell me about Sarah & BazaarAI',
  'How can I hire him?',
];

export function generateTwinReply(rawQuery: string): TwinReply {
  const q = rawQuery.trim().toLowerCase();

  if (
    q.includes('live') ||
    q.includes('demo') ||
    q.includes('repo') ||
    q.includes('github') ||
    q.includes('public')
  ) {
    return {
      text: 'Three builds have live Vercel demos right now (RelayOS, Consulate General of Pakistan Dubai Portal, and EDU-OS Smart Attendance), and two have public GitHub repositories (OrbitBoard and AuraVault). The remaining builds are private repositories documented as case studies.',
      projectIds: ['relay-os', 'consulate-dubai', 'edu-os', 'orbitboard', 'auravault'],
      followUps: ['What tools does he use?', 'How can I hire him?'],
    };
  }

  if (
    q.includes('hire') ||
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('work with') ||
    q.includes('freelance') ||
    q.includes('role') ||
    q.includes('available')
  ) {
    return {
      text: `Shahzaib is available for remote product roles, MVP prototyping sprints, and workflow automation projects. He works from Karachi, Pakistan (GMT+5). Email him at ${PROFILE.email}, visit his GitHub profile (${PROFILE.githubHandle}), or run "email" in the terminal below.`,
      followUps: ['Which projects have live demos or public repos?', 'What tools does he use?'],
    };
  }

  if (
    q.includes('sarah') ||
    q.includes('voice') ||
    q.includes('dental') ||
    q.includes('bazaar') ||
    q.includes('urdu') ||
    q.includes('multilingual') ||
    q.includes('roman')
  ) {
    return {
      text: 'Shahzaib has built several bilingual and multilingual prototypes: Sarah (voice & chat receptionist prototype for Zia Dental Clinic using Vapi, Voiceflow, Groq API, and Make.com), BazaarAI (SME chat agent for English, Urdu, and Roman Urdu), and Fine Super Store (voice-to-cart grocery app with thermal receipt printing).',
      projectIds: ['sarah-voice', 'bazaar-ai', 'fine-super-store'],
      followUps: ['Which projects have live demos or public repos?', 'How can I hire him?'],
    };
  }

  if (
    q.includes('tool') ||
    q.includes('stack') ||
    q.includes('tech') ||
    q.includes('framework') ||
    q.includes('use')
  ) {
    return {
      text: 'His tools are organized across four layers: Frontend / Core (React, TypeScript, Tailwind CSS, FastAPI), AI & Orchestration (Langflow, CrewAI, Groq API, Ollama, Vapi, Voiceflow), Automation & Data (Supabase PostgreSQL, Firebase, n8n, Make.com), and Hosting & Dev Tools (Vercel, Docker, Google AI Studio).',
      projectIds: ['relay-os', 'foundry-studio'],
      followUps: ['Which projects have live demos or public repos?', 'Tell me about Sarah & BazaarAI'],
    };
  }

  if (
    q.includes('saas') ||
    q.includes('dashboard') ||
    q.includes('portal') ||
    q.includes('kanban') ||
    q.includes('edu') ||
    q.includes('vision') ||
    q.includes('scope') ||
    q.includes('consulate')
  ) {
    return {
      text: 'His SaaS and dashboard builds include OrbitBoard (public repo Kanban board), EDU-OS Smart Attendance (live demo), Consulate Dubai Portal (live demo), ScopeGuard (AI scope-check prototype), and VisionStaff (employee directory prototype).',
      projectIds: ['orbitboard', 'edu-os', 'consulate-dubai', 'scopeguard'],
      followUps: ['What tools does he use?', 'How can I hire him?'],
    };
  }

  if (
    q.includes('commerce') ||
    q.includes('store') ||
    q.includes('aura') ||
    q.includes('shop') ||
    q.includes('watch')
  ) {
    return {
      text: 'In E-Commerce, AuraVault (public repo) focuses on product presentation with an interactive exploded view and cart UI, while Fine Super Store tests bilingual voice-to-cart grocery ordering with thermal receipt printing.',
      projectIds: ['auravault', 'fine-super-store'],
      followUps: ['Which projects have live demos or public repos?', 'How can I hire him?'],
    };
  }

  if (
    q.includes('best') ||
    q.includes('ai') ||
    q.includes('agent') ||
    q.includes('os') ||
    q.includes('relay') ||
    q.includes('foundry') ||
    q.includes('twin') ||
    q.includes('project')
  ) {
    return {
      text: 'Key AI prototypes include RelayOS (live demo — 9-agent workflow prototype with Langflow & Ollama), BazaarAI (multilingual SME chat agent), Foundry Studio (prompt & agent team workspace), and TWINOS (personal assistant MVP with Supabase).',
      projectIds: ['relay-os', 'bazaar-ai', 'foundry-studio', 'twinos'],
      followUps: ['Which projects have live demos or public repos?', 'What tools does he use?'],
    };
  }

  if (q.includes('who') || q.includes('about') || q.includes('where') || q.includes('karachi')) {
    return {
      text: 'Shahzaib Saghir is an AI-Native Product Builder, Full-Stack Prototyper, and Workflow Automation Architect based in Karachi, Pakistan (GMT+5). He builds working MVPs, automation flows, and web apps across AI agents, voice workflows, dashboards, and e-commerce.',
      projectIds: ['relay-os', 'orbitboard'],
      followUps: ['Which projects have live demos or public repos?', 'How can I hire him?'],
    };
  }

  const matched = PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
  ).slice(0, 3);

  if (matched.length > 0) {
    return {
      text: `Here ${matched.length === 1 ? 'is the project' : 'are the projects'} matching "${rawQuery.trim()}":`,
      projectIds: matched.map((m) => m.id),
      followUps: ['What tools does he use?', 'How can I hire him?'],
    };
  }

  return {
    text: `I can help you explore Shahzaib's 12 projects and MVPs, live Vercel demos, public GitHub repos, or exact tools. Try one of the prompts below.`,
    projectIds: ['relay-os', 'orbitboard', 'auravault'],
    followUps: TWIN_QUICK_PROMPTS,
  };
}
