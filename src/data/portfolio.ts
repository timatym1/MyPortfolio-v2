export type ProjectCategory = 'ai-civic' | 'async-systems' | 'data-engineering';

export interface ArchitectureStep {
  stage: string;
  title: string;
  detail: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  repoUrl: string;
  repoName: string;
  primaryLanguage: string;
  summary: string;
  problem: string;
  built: string;
  technologies: string[];
  challenges: string[];
  architecture: ArchitectureStep[];
}

export interface TechItem {
  name: string;
  layer: 'ai-data' | 'backend-async' | 'frontend-ui' | 'databases-infra';
  layerLabel: string;
  usage: string;
  projects: string[];
}

export const PROFILE = {
  name: 'Temirulan',
  handle: 'timatym1',
  role: 'Aspiring AI Engineer',
  location: 'Almaty, Kazakhstan',
  coordinates: '43.2220° N / 76.8512° E',
  email: 'temirulanx@gmail.com',
  githubUrl: 'https://github.com/timatym1',
  bioHeadline: 'Engineering intelligent systems with craft.',
  bioLead:
    'Building hybrid AI pipelines, asynchronous backend services, and end-to-end data workflows—turning unstructured real-world inputs into dependable software.',
  aboutParagraphs: [
    'I am an aspiring AI Engineer and backend-focused developer based in Almaty, Kazakhstan. My work sits at the intersection of practical LLM integration, asynchronous systems, and structured data pipelines.',
    'Rather than wrapping prompts in thin interfaces, I focus on the engineering around intelligence: deterministic heuristics that reduce unnecessary model latency, spatial and trigram deduplication, clean relational schemas, and resilient fallback paths when external APIs time out.',
    'Across my open-source repositories, I build full-stack TypeScript applications, Python/AIogram automation platforms backed by PostgreSQL and Redis, and reproducible data cleaning and exploratory analysis pipelines.',
  ],
  pillars: [
    {
      index: '01',
      title: 'Hybrid AI Pipelines',
      description:
        'Combining fast deterministic rules, trigram matching, and spatial filters with Gemini structured outputs only when confidence is borderline.',
    },
    {
      index: '02',
      title: 'Asynchronous Backends',
      description:
        'Designing non-blocking event-driven services in Python (AIogram, SQLAlchemy asyncpg, Redis FSM) and Node.js/Express with strict validation.',
    },
    {
      index: '03',
      title: 'Data Cleaning & EDA',
      description:
        'Transforming raw scraped datasets into clean analytical tables using type coercion, IQR outlier fencing, and feature engineering.',
    },
  ],
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'qamqor-ai',
    index: '01',
    title: 'Qamqor AI',
    subtitle: 'Smart Campus & Civic Issue Intelligence Platform',
    category: 'ai-civic',
    categoryLabel: 'AI & Civic Tech',
    year: '2026',
    repoUrl: 'https://github.com/timatym1/Qamqor-ai',
    repoName: 'timatym1/Qamqor-ai',
    primaryLanguage: 'TypeScript',
    summary:
      'Full-stack civic reporting platform pairing an interactive Leaflet cluster map with a multi-stage hybrid AI triage and spatial deduplication engine.',
    problem:
      'Campus and public-environment hazards—such as broken lighting, overflowing bins, or damaged walkways—are often reported across fragmented channels without geographic clustering, duplicate detection, or structured moderation queues.',
    built:
      'A unified TypeScript web platform running React 19 + Leaflet on the client and Express + node:sqlite (WAL mode) on the server. Citizens submit geotagged reports with magic-byte-verified image uploads, while moderators inspect clusters, merge duplicates, and track status transitions.',
    technologies: [
      'TypeScript',
      'React 19',
      'Tailwind CSS v4',
      'Express',
      'node:sqlite (WAL)',
      '@google/genai',
      'Leaflet',
      'Multer',
      'HMAC-SHA256 & scrypt',
    ],
    challenges: [
      'Avoiding LLM latency on obvious reports by running a Stage 1 multilingual keyword classifier (Russian/English) before invoking Gemini.',
      'Detecting duplicate reports within a 120-meter Haversine geofence using character trigrams and synonym normalization, escalating only borderline similarity scores (0.32–0.58) to the model.',
      'Enforcing a strict 4,500ms AI timeout with deterministic fallback classification and protecting image uploads via binary magic-byte inspection and UUID isolation.',
    ],
    architecture: [
      {
        stage: '01',
        title: 'Citizen Report & Media Intake',
        detail: 'Geotagged form + Multer upload validated by JPG/PNG/WebP magic bytes.',
      },
      {
        stage: '02',
        title: 'Stage 1 Heuristic & 120m Geofence',
        detail: 'Keyword classifier + Haversine filter + trigram similarity check.',
      },
      {
        stage: '03',
        title: 'Gemini Borderline Escalation',
        detail: 'Invokes @google/genai only for ambiguous cases with 4.5s timeout fallback.',
      },
      {
        stage: '04',
        title: 'SQLite WAL & Moderator Console',
        detail: 'Transactional persistence with merge/unmerge tools and HMAC admin auth.',
      },
    ],
  },
  {
    id: 'hr-specialist-bot',
    index: '02',
    title: 'HR Specialist Bot',
    subtitle: 'Asynchronous Telegram Recruitment Automation',
    category: 'async-systems',
    categoryLabel: 'Async Systems',
    year: '2026',
    repoUrl: 'https://github.com/timatym1/hr-specialist-bot',
    repoName: 'timatym1/hr-specialist-bot',
    primaryLanguage: 'Python',
    summary:
      'Event-driven Telegram recruitment platform orchestrating structured resume onboarding, vacancy matching, interview scheduling, and Google Sheets reporting.',
    problem:
      'Early-stage hiring teams frequently lose candidates between messy spreadsheets, manual chat screening, and uncoordinated interview follow-ups inside messaging apps.',
    built:
      'An asynchronous AIogram 3.x bot backed by PostgreSQL 15 (SQLAlchemy 2.x asyncpg), Redis 7 for Finite State Machine session storage, APScheduler background jobs, and real-time Google Sheets synchronization inside a Docker Compose stack.',
    technologies: [
      'Python 3.11+',
      'AIogram 3.x',
      'SQLAlchemy 2.x',
      'PostgreSQL 15',
      'Redis 7',
      'APScheduler',
      'Google Sheets API',
      'Pydantic Settings',
      'Docker Compose',
    ],
    challenges: [
      'Designing non-blocking async PostgreSQL queries (case-insensitive city, role, and experience matching) that stay responsive under concurrent Telegram updates.',
      'Separating multi-step candidate and employer conversation flows cleanly using Redis-backed FSM states and admin middleware.',
      'Implementing tiered preview masking (hiding exact company names and street addresses for non-subscribed candidates) and employer view limits directly in the matching service.',
    ],
    architecture: [
      {
        stage: '01',
        title: 'Telegram FSM Onboarding',
        detail: 'AIogram 3.x handlers collect structured candidate resumes & vacancies via Redis FSM.',
      },
      {
        stage: '02',
        title: 'Async Matching Engine',
        detail: 'SQLAlchemy asyncpg queries filter by city, role, and experience threshold.',
      },
      {
        stage: '03',
        title: 'Access & View-Limit Guard',
        detail: 'Applies subscription preview masking and tracks employer reveal quotas.',
      },
      {
        stage: '04',
        title: 'Sheets Sync & Scheduler',
        detail: 'APScheduler jobs and Google Sheets API keep admin reporting synchronized.',
      },
    ],
  },
  {
    id: 'mal-data-analysis',
    index: '03',
    title: 'MyAnimeList Data Pipeline',
    subtitle: 'End-to-End Scraping, Cleaning & Exploratory Analysis',
    category: 'data-engineering',
    categoryLabel: 'Data Engineering',
    year: '2025',
    repoUrl: 'https://github.com/timatym1/Data-Analysis-MyAnimeList-',
    repoName: 'timatym1/Data-Analysis-MyAnimeList-',
    primaryLanguage: 'Python / Jupyter',
    summary:
      'Reproducible Python data pipeline scraping 10,000 MyAnimeList entries, resolving schema anomalies with IQR outlier filtering, and generating statistical EDA.',
    problem:
      'Raw scraped catalog data contains malformed HTML fragments, string-encoded episode counts, ongoing release dates, and extreme popularity skew that corrupt downstream statistical analysis.',
    built:
      'A three-stage Python pipeline: a rate-limited BeautifulSoup4 scraper building a 10,000-row raw dataset, a cleaning and feature-engineering layer producing Duration_months and Score_group, and an exploratory visualization suite in Seaborn and Matplotlib.',
    technologies: [
      'Python',
      'Jupyter Notebook',
      'Pandas',
      'NumPy',
      'BeautifulSoup4',
      'Requests & lxml',
      'Seaborn',
      'Matplotlib',
    ],
    challenges: [
      'Maintaining stable pagination across 10,000 records with polite crawl delays and resilient HTML tag stripping.',
      'Coercing inconsistent numeric and date columns (handling missing episode counts with median imputation and mapping ongoing airings to current timestamps).',
      'Removing extreme popularity skew in the Members feature using Interquartile Range (IQR) fencing prior to correlation and score-tier analysis.',
    ],
    architecture: [
      {
        stage: '01',
        title: 'Paginated Web Scraper',
        detail: 'Requests + BeautifulSoup4 harvests 10,000 catalog rows into raw CSV.',
      },
      {
        stage: '02',
        title: 'Schema & Date Normalization',
        detail: 'Strips HTML artifacts, imputes Score/Episodes, parses Start_Date & End_Date.',
      },
      {
        stage: '03',
        title: 'IQR Fencing & Feature Engineering',
        detail: 'Filters popularity outliers and derives Duration_months & Score_group.',
      },
      {
        stage: '04',
        title: 'Statistical EDA',
        detail: 'Seaborn & Matplotlib visualize distributions and feature correlations.',
      },
    ],
  },
];

export const TECH_STACK: TechItem[] = [
  {
    name: 'Gemini SDK (@google/genai)',
    layer: 'ai-data',
    layerLabel: 'AI & Data',
    usage: 'Structured JSON classification and borderline duplicate escalation with strict request timeouts and heuristic fallbacks.',
    projects: ['Qamqor-ai'],
  },
  {
    name: 'Pandas & NumPy',
    layer: 'ai-data',
    layerLabel: 'AI & Data',
    usage: 'Vectorized data cleaning, missing-value imputation, IQR outlier filtering, and feature engineering across 10k-row datasets.',
    projects: ['Data-Analysis-MyAnimeList-'],
  },
  {
    name: 'BeautifulSoup4 & lxml',
    layer: 'ai-data',
    layerLabel: 'AI & Data',
    usage: 'Structured HTML parsing and paginated web scraping pipelines for building clean datasets from scratch.',
    projects: ['Data-Analysis-MyAnimeList-'],
  },
  {
    name: 'Seaborn & Matplotlib',
    layer: 'ai-data',
    layerLabel: 'AI & Data',
    usage: 'Exploratory Data Analysis, correlation heatmaps, and score-tier distribution visualization.',
    projects: ['Data-Analysis-MyAnimeList-'],
  },
  {
    name: 'Python 3.11+ & AIogram 3.x',
    layer: 'backend-async',
    layerLabel: 'Backend & Async',
    usage: 'Fully asynchronous Telegram bot architectures, inline keyboards, admin middlewares, and multi-step onboarding.',
    projects: ['hr-specialist-bot', 'Auto-Feedback', 'My-Bid-Bot'],
  },
  {
    name: 'TypeScript & Express',
    layer: 'backend-async',
    layerLabel: 'Backend & Async',
    usage: 'Full-stack type-safe APIs, scrypt password hashing, HMAC-SHA256 Bearer auth, sliding-window rate limiting, and Vite SSR/middleware.',
    projects: ['Qamqor-ai'],
  },
  {
    name: 'SQLAlchemy 2.x (asyncpg)',
    layer: 'backend-async',
    layerLabel: 'Backend & Async',
    usage: 'Asynchronous ORM modeling and case-insensitive matching queries against PostgreSQL.',
    projects: ['hr-specialist-bot'],
  },
  {
    name: 'APScheduler & Google Sheets API',
    layer: 'backend-async',
    layerLabel: 'Backend & Async',
    usage: 'Scheduled background tasks and real-time operational spreadsheet synchronization.',
    projects: ['hr-specialist-bot'],
  },
  {
    name: 'React 19 & Vite',
    layer: 'frontend-ui',
    layerLabel: 'Frontend & UI',
    usage: 'Modular single-page applications with clean state management, drawers, and responsive interfaces.',
    projects: ['Qamqor-ai', 'MyPortfolio'],
  },
  {
    name: 'Tailwind CSS v4 & Lucide',
    layer: 'frontend-ui',
    layerLabel: 'Frontend & UI',
    usage: 'Design-token-driven styling, crisp hairline grid layouts, and accessible iconography.',
    projects: ['Qamqor-ai', 'MyPortfolio'],
  },
  {
    name: 'Leaflet & react-leaflet',
    layer: 'frontend-ui',
    layerLabel: 'Frontend & UI',
    usage: 'Interactive OpenStreetMap geospatial clustering and pin-drop issue reporting.',
    projects: ['Qamqor-ai'],
  },
  {
    name: 'PostgreSQL 15 & Redis 7',
    layer: 'databases-infra',
    layerLabel: 'Databases & Infra',
    usage: 'Relational persistence paired with Redis Finite State Machine (FSM) session storage.',
    projects: ['hr-specialist-bot'],
  },
  {
    name: 'node:sqlite (WAL Mode)',
    layer: 'databases-infra',
    layerLabel: 'Databases & Infra',
    usage: 'Zero-dependency embedded SQLite storage with CHECK constraints, foreign keys, and transactional integrity.',
    projects: ['Qamqor-ai'],
  },
  {
    name: 'Docker Compose & GitHub Actions',
    layer: 'databases-infra',
    layerLabel: 'Databases & Infra',
    usage: 'Reproducible multi-container orchestration and automated CI workflows.',
    projects: ['hr-specialist-bot', 'CI-Pipeline'],
  },
];

export interface LabScenario {
  id: string;
  label: string;
  title: string;
  description: string;
  lat: number;
  lng: number;
}

export const LAB_SCENARIOS: LabScenario[] = [
  {
    id: 'lamp',
    label: 'Broken Streetlight',
    title: 'Dark pathway near main library entrance',
    description: 'Two street lamps are completely off along the north stairs, making steps hard to see at night.',
    lat: 43.2224,
    lng: 76.8515,
  },
  {
    id: 'trash',
    label: 'Overflowing Bin',
    title: 'Overflowing waste container behind Building B',
    description: 'Garbage bin has been full since yesterday morning with bottles and litter around the bench.',
    lat: 43.2251,
    lng: 76.8548,
  },
  {
    id: 'borderline',
    label: 'Ambiguous Case',
    title: 'Strange humming near east courtyard',
    description: 'Noticeable buzzing noise and slight warmth near the outdoor panel box after rain.',
    lat: 43.2222,
    lng: 76.8514,
  },
];
