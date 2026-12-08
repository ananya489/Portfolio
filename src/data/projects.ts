import type { Project } from "@/types";

/**
 * Every statement here was checked against the source repositories
 * (README, code, dependencies). Features not yet in the code are marked "planned".
 */
export const projects: Project[] = [
  {
    slug: "evalguard",
    title: "EvalGuard",
    headline: "LLM evaluation and regression-testing platform",
    summary:
      "A model-agnostic platform for benchmarking LLMs on versioned datasets, comparing prompt and model versions, and catching quality regressions before a change ships.",
    categories: ["Generative AI", "Full-Stack", "Backend"],
    tier: "featured",
    visual: "evalguard",
    statusLine: "Active development (Nov 2026 – present). Backend, worker and dashboard run locally with Docker Compose.",
    problem:
      "Changing a model or a prompt can improve one task and quietly break another. Reading outputs by hand does not scale, cannot be reproduced, and does not fit into a release workflow.",
    solution:
      "EvalGuard stores versioned evaluation datasets, runs every test case against one or more model configurations as background jobs, scores the answers with deterministic metrics and an LLM judge, and compares each run with a project baseline. Configurable quality gates turn that comparison into a pass or fail decision.",
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "React", "TypeScript", "Docker", "Pytest", "Vitest"],
    features: [
      {
        title: "Layered FastAPI backend",
        detail:
          "Versioned REST API split into endpoint, service and repository layers, with Pydantic validation, centralised exception handling, structured logging and health/readiness checks.",
        status: "implemented",
      },
      {
        title: "Relational schema with migrations",
        detail: "PostgreSQL through SQLAlchemy, with Alembic migrations for projects, datasets, experiments, jobs, results, scores and quality gates. CI checks that models and migrations agree.",
        status: "implemented",
      },
      {
        title: "Versioned datasets",
        detail: "CSV and JSON import with validation and checksums, so every experiment points at an exact dataset version.",
        status: "implemented",
      },
      {
        title: "Model-agnostic LLM adapters",
        detail: "One adapter interface with Ollama, Groq and Gemini implementations, created through a factory, plus token and cost accounting.",
        status: "implemented",
      },
      {
        title: "Background job worker",
        detail: "A database-backed job queue with leases, heartbeat renewal and retries. Model calls happen outside any open transaction.",
        status: "implemented",
      },
      {
        title: "Scoring engine",
        detail: "Exact match, token F1 and embedding cosine similarity, plus an LLM-as-judge that returns a 1–5 score with a reason and treats the candidate answer strictly as data.",
        status: "implemented",
      },
      {
        title: "Baselines, regressions and quality gates",
        detail: "Compare a candidate run with the project baseline, classify drops as minor, major or critical, and check configurable acceptance thresholds.",
        status: "implemented",
      },
      {
        title: "React + TypeScript dashboard",
        detail: "Projects, datasets, experiment wizard, model comparison, regressions and quality-gate screens, with light and dark themes. Can run on simulated data or the live API.",
        status: "partial",
      },
    ],
    pipelineTitle: "Dataset to release decision",
    pipeline: [
      { label: "Dataset", detail: "Upload CSV/JSON test cases; validated, checksummed and versioned.", status: "implemented" },
      { label: "Experiment", detail: "Choose models, prompt and metrics; the experiment is queued as jobs.", status: "implemented" },
      { label: "Worker", detail: "Claims jobs with a lease, calls the model adapter, retries on failure.", status: "implemented" },
      { label: "Scoring", detail: "Deterministic metrics and an optional LLM judge per response.", status: "implemented" },
      { label: "Regression check", detail: "Per-metric and per-category deltas against the project baseline.", status: "implemented" },
      { label: "Quality gate", detail: "Pass or fail against configured thresholds, ready for a release workflow.", status: "implemented" },
    ],
    contribution: {
      kind: "solo",
      text: "Individual project. I designed the architecture and wrote the backend, database schema and migrations, worker, scoring engine, React dashboard, tests and CI pipeline.",
    },
    decisions: [
      "Inference runs outside database transactions, so a slow model never holds a row lock.",
      "Job leases with a heartbeat let a crashed worker's job be picked up again instead of being lost.",
      "The judge prompt fences the candidate answer and tells the judge to treat it as data, which guards against prompt injection from the model being graded.",
      "Datasets are immutable once versioned, so any two runs on the same version are directly comparable.",
    ],
    limits: [
      "Still in active development; access control and the live dashboard integration are being completed.",
      "No public deployment yet. It runs locally with Docker Compose.",
    ],
    facts: [
      { label: "Backend test functions", value: "370+ (pytest)" },
      { label: "Database migrations", value: "11 (Alembic)" },
      { label: "LLM providers", value: "Ollama · Groq · Gemini" },
      { label: "CI", value: "GitHub Actions" },
    ],
    repo: "https://github.com/ananya489/EvalGuard",
  },
  {
    slug: "faithfulmed",
    title: "FaithfulMed",
    headline: "Explainable hallucination detection for medical LLMs",
    summary:
      "A medical RAG pipeline that answers only from retrieved evidence and breaks each answer into atomic claims, as groundwork for checking those claims against the evidence.",
    categories: ["AI/ML", "Generative AI"],
    tier: "featured",
    visual: "faithfulmed",
    statusLine: "Retrieval, generation and claim extraction work end to end. Evidence alignment is the next module.",
    problem:
      "Language models can state medical claims that sound right but are not supported by any source. Before you can detect that, you need answers that are tied to retrievable evidence and split into claims small enough to check one by one.",
    solution:
      "FaithfulMed retrieves passages with dense and sparse search, fuses the rankings, and hands only that evidence to a local Qwen2.5 model with a strict 'use only the provided evidence, otherwise say INSUFFICIENT EVIDENCE' prompt. The explanation is then decomposed into atomic claims, which are the unit a verifier will later score against the retrieved passages.",
    stack: ["Python", "ChromaDB", "BM25", "Sentence Transformers", "PubMedBERT", "Ollama", "Qwen2.5 7B"],
    features: [
      {
        title: "Hybrid biomedical retrieval",
        detail:
          "Dense search with the S-PubMedBERT-MS-MARCO embedding model over ChromaDB, plus BM25 keyword search. Each returns its top 20.",
        status: "implemented",
      },
      {
        title: "Reciprocal Rank Fusion",
        detail: "The two ranked lists are merged with RRF (k = 60) and the top 10 passages become the evidence.",
        status: "implemented",
      },
      {
        title: "Evidence-grounded generation",
        detail:
          "Qwen2.5 7B runs locally through Ollama. The prompt forbids outside knowledge and returns a short answer plus an explanation.",
        status: "implemented",
      },
      {
        title: "Atomic claim extraction",
        detail: "The explanation is decomposed into short, verifiable, one-per-line claims by a second LLM pass.",
        status: "implemented",
      },
      {
        title: "Retrieval evaluation scripts",
        detail: "Scripts compare dense, BM25 and hybrid retrieval with Recall@k and MRR on PubMedQA questions.",
        status: "implemented",
      },
      {
        title: "Claim-to-evidence alignment",
        detail:
          "Scoring each extracted claim against the retrieved passages and flagging the unsupported ones. In progress.",
        status: "planned",
      },
      {
        title: "Hallucination evaluation",
        detail: "Aggregating alignment results into a faithfulness verdict per answer. Depends on the alignment module.",
        status: "planned",
      },
    ],
    pipelineTitle: "Query to claims",
    pipeline: [
      { label: "User Query", detail: "A medical question entered on the command line.", status: "implemented" },
      {
        label: "Hybrid Retrieval",
        detail: "S-PubMedBERT dense search and BM25, top 20 each, fused with Reciprocal Rank Fusion.",
        status: "implemented",
      },
      {
        label: "Context Assembly",
        detail: "The top 10 fused passages are numbered and concatenated as the only evidence the model may use.",
        status: "implemented",
      },
      {
        label: "Qwen2.5 Generation",
        detail: "Local Qwen2.5 7B via Ollama returns ANSWER and EXPLANATION, or INSUFFICIENT EVIDENCE.",
        status: "implemented",
      },
      {
        label: "Atomic Claim Extraction",
        detail: "The explanation is split into one-line factual claims, dropping opinion and speculation.",
        status: "implemented",
      },
      {
        label: "Evidence Alignment",
        detail: "Planned: check every claim against the retrieved passages and flag unsupported ones.",
        status: "planned",
      },
    ],
    contribution: {
      kind: "solo",
      text: "I am the author of the repository. I built the corpus pipeline, both indexes, the hybrid retriever, the generation and claim-extraction modules, and the retrieval evaluation scripts.",
    },
    decisions: [
      "Fusing by rank (RRF) means dense similarity scores and BM25 scores never need to be put on the same scale.",
      "The generation prompt has an explicit INSUFFICIENT EVIDENCE exit, so the model is allowed to refuse rather than fill gaps.",
      "Claims are extracted as a separate step, so verification can later work on small units instead of whole paragraphs.",
      "Everything runs locally: embeddings on the machine, the LLM through Ollama.",
    ],
    limits: [
      "Evidence alignment and hallucination scoring are the next modules, so faithfulness metrics are not reported yet.",
      "The full 391,612-passage index is built from scripts and is not committed to the repository. Only the 3,358-passage PubMedQA corpus is.",
    ],
    facts: [
      { label: "Corpus", value: "391,612 passages", source: "README: PubMedQA, MedRAG textbooks, StatPearls" },
      { label: "Retrieval", value: "Dense + BM25 → RRF" },
      { label: "Generator", value: "Qwen2.5 7B (local)" },
      { label: "Evidence per answer", value: "Top 10 passages" },
    ],
    repo: "https://github.com/ananya489/FaithfulMed",
  },
  {
    slug: "bhoomi-setu",
    title: "Bhoomi Setu",
    headline: "Land record digitization and validation portal",
    summary:
      "A full-stack platform that turns scanned land records into structured data with OCR, sends low-confidence results to human reviewers, and keeps a tamper-evident history of changes.",
    categories: ["Full-Stack", "AI/ML"],
    tier: "featured",
    visual: "bhoomi",
    statusLine: "Team project, 2026. Runs locally.",
    problem:
      "Land records in many Indian jurisdictions are scanned paper documents spread across state, district and tehsil offices. Reading and cross-checking them by hand is slow and error-prone.",
    solution:
      "Authorised users upload a document, a standalone OCR pipeline built on the Mistral OCR API extracts structured fields and confidence scores, and anything below a configured threshold goes to a verification queue. Uncertain OCR output is never treated as reliable data.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "FastAPI", "Python", "MongoDB", "Mistral OCR", "JWT"],
    features: [
      {
        title: "OCR document pipeline",
        detail:
          "File validation, Mistral OCR, normalisation, Hindi and English label matching, and extraction of owner, relative, village, tehsil, district, state, Tauzi, Khata and Khasra.",
        status: "implemented",
      },
      {
        title: "Confidence scoring and manual review",
        detail:
          "Field-level and overall confidence, with configurable thresholds that route uncertain records to a verification queue.",
        status: "implemented",
      },
      {
        title: "Role-based access control",
        detail:
          "Seven roles with explicit permissions, JWT access tokens with revocable refresh tokens, and bcrypt password hashing.",
        status: "implemented",
      },
      {
        title: "Jurisdiction scoping",
        detail:
          "State, district and tehsil officials only see their own jurisdiction. Single-record checks are enforced on the backend to guard against IDOR.",
        status: "implemented",
      },
      {
        title: "Transactions",
        detail:
          "Ownership transfer, parcel subdivision into child Khasra numbers, and area-consistency validation before a transaction commits.",
        status: "implemented",
      },
      {
        title: "Hash-chained record history",
        detail:
          "Each master-record change links to the previous entry with SHA-256, so modifications can be detected. This is an application-level chain, not a distributed blockchain.",
        status: "implemented",
      },
      {
        title: "Multilingual interface",
        detail: "Eleven languages through i18next.",
        status: "implemented",
      },
      {
        title: "GIS cadastral maps",
        detail: "The map screens use sample data. There is no backend GIS service yet.",
        status: "partial",
      },
    ],
    pipelineTitle: "Document processing pipeline",
    pipeline: [
      { label: "Upload", detail: "An authorised user uploads a scanned record.", status: "implemented" },
      { label: "Validate and store", detail: "File type, size and content checks, then S3-compatible or local storage.", status: "implemented" },
      { label: "Mistral OCR", detail: "The standalone land_ocr package sends the document to the Mistral OCR API.", status: "implemented" },
      { label: "Normalise and extract", detail: "OCR blocks and tables are normalised; Hindi and English labels map to canonical land-record fields.", status: "implemented" },
      { label: "Confidence check", detail: "Per-field and overall confidence compared with the configured threshold.", status: "implemented" },
      { label: "Manual review", detail: "Below-threshold records go to a verification officer who corrects or rejects them.", status: "implemented" },
      { label: "Master record + hash chain", detail: "Approved changes update the record and append a SHA-256 linked history entry.", status: "implemented" },
    ],
    contribution: {
      kind: "team",
      text: "Team project. I worked on the full-stack platform: React and FastAPI REST APIs for documents, records, validation and transactions; the modular Mistral OCR pipeline (normalisation, structured field extraction, confidence evaluation and manual review); and authentication, role-based access control, jurisdiction scoping and transaction workflows, with Pytest coverage for critical backend operations.",
    },
    decisions: [
      "OCR output is scored and gated. Low-confidence extractions go to a human instead of flowing straight into the record.",
      "Authorisation is enforced on the backend, including for single-record lookups, not only hidden in the UI.",
      "Record integrity uses a simple hash chain that is honest about its limits, rather than claiming a blockchain.",
      "OCR lives in its own Python package, so it can be run from the command line and tested separately.",
    ],
    limits: [
      "No labelled OCR evaluation set yet, so no accuracy figures are claimed.",
      "GIS maps and some dashboard analytics run on sample data.",
      "No public deployment yet.",
    ],
    facts: [
      { label: "User roles", value: "7" },
      { label: "API route modules", value: "14" },
      { label: "Interface languages", value: "11" },
      { label: "Backend test cases", value: "24 (pytest)" },
    ],
    repo: "https://github.com/ananya489/Bhoomi_Setu",
  },
  {
    slug: "rag-chatbot",
    title: "RAG Chatbot System",
    headline: "Privacy-first hybrid retrieval AI assistant",
    summary:
      "A fully local document assistant: upload files, ask questions, and get streamed answers with citations. Hybrid BM25 and vector search, persistent memory, and Docker Compose deployment.",
    categories: ["Generative AI", "Backend"],
    tier: "featured",
    visual: "rag",
    statusLine: "Working locally with Docker Compose. No hosted demo, since everything runs on your own machine.",
    problem:
      "Hosted chat models answer from their training data and can invent answers about private documents. Sending those documents to a third-party API is not always acceptable.",
    solution:
      "Documents are chunked, embedded and stored in ChromaDB, and a keyword index is built alongside. Each question is expanded, searched both ways, fused, and sent with a strict grounding prompt to a local Ollama model. Answers stream back with the source file, page and retrieval method.",
    stack: ["Python", "Streamlit", "Ollama", "ChromaDB", "Sentence Transformers", "rank-bm25", "SQLite", "Docker"],
    features: [
      { title: "Multi-format ingestion", detail: "PDF, DOCX, TXT, MD, PY, CSV and HTML. Page numbers are kept for PDFs, and a fingerprint cache skips unchanged files on restart.", status: "implemented" },
      { title: "Hybrid retrieval", detail: "ChromaDB cosine search and BM25 are merged with weighted Reciprocal Rank Fusion (k = 60).", status: "implemented" },
      { title: "Query expansion", detail: "Vague follow-ups such as 'what about the second one?' are rewritten using recent history before retrieval.", status: "implemented" },
      { title: "Two-layer memory", detail: "After 6 turns, older turns are summarised by the LLM and cached in SQLite, while the last 3 turns stay verbatim. The context stays bounded.", status: "implemented" },
      { title: "Cited, streamed answers", detail: "Token-by-token streaming with filename, page, relevance score and retrieval method per source.", status: "implemented" },
      { title: "Domain knowledge bases", detail: "A separate ChromaDB collection per domain (General, HR, Finance, Legal, Education, Customer Support), searchable one at a time or all together.", status: "implemented" },
      { title: "Analytics and logging", detail: "Query counts, response times, top cited sources and a per-chunk debug panel.", status: "implemented" },
      { title: "Cross-encoder re-ranking, OCR, auth", detail: "Listed as future improvements in the README.", status: "planned" },
    ],
    pipelineTitle: "Upload to cited answer",
    pipeline: [
      { label: "Document Upload", detail: "Drag-and-drop in Streamlit, into a chosen domain.", status: "implemented" },
      { label: "Parsing", detail: "pypdf, python-docx and plain-text loaders.", status: "implemented" },
      { label: "Chunking", detail: "Recursive splitting at 500 characters with 50 overlap.", status: "implemented" },
      { label: "Embeddings", detail: "all-MiniLM-L6-v2 (384 dimensions) via Sentence Transformers.", status: "implemented" },
      { label: "ChromaDB + BM25", detail: "Vectors in ChromaDB, an in-memory BM25 index for keywords.", status: "implemented" },
      { label: "Hybrid Retrieval", detail: "Query expansion, both searches, RRF merge, similarity threshold.", status: "implemented" },
      { label: "LLM", detail: "Local qwen2.5:7b through Ollama with a strict grounding prompt.", status: "implemented" },
      { label: "Cited Response", detail: "Streamed answer with sources, saved to SQLite.", status: "implemented" },
    ],
    contribution: {
      kind: "solo",
      text: "I am the author of the repository. I designed and built the ingestion, retrieval, memory, LLM layer, Streamlit UI and Docker setup.",
    },
    decisions: [
      "RRF merges by rank, so keyword and semantic scores don't need a shared scale.",
      "The LLM sits behind a small abstract interface, so swapping providers means implementing one class.",
      "Summaries are cached and only regenerated when stale, which keeps long chats cheap.",
      "Fingerprinting the document folder avoids re-embedding everything on every restart.",
    ],
    limits: [
      "Retrieval quality and latency have not been benchmarked yet, so no numbers are claimed.",
      "Scanned PDFs are not supported (no OCR yet).",
    ],
    facts: [
      { label: "Embedding model", value: "all-MiniLM-L6-v2" },
      { label: "Chunking", value: "500 chars / 50 overlap" },
      { label: "Retrieved chunks", value: "8 per query" },
      { label: "Knowledge-base domains", value: "6" },
    ],
    repo: "https://github.com/ananya489/Rag_Chatbot_System",
  },
  {
    slug: "euron",
    title: "Euron",
    headline: "AI-powered mental health support chatbot",
    summary:
      "A supportive chatbot prototype that reads the emotion and stress in a message with transformer models and answers with a gentle, pre-written response.",
    categories: ["AI/ML", "NLP"],
    tier: "featured",
    visual: "euron",
    statusLine: "Prototype. Not a clinical, diagnostic or treatment tool.",
    problem:
      "People often type how they feel long before they talk to anyone. A first, low-pressure response that recognises the emotion can be a gentle starting point.",
    solution:
      "A Flask backend runs each message through a Hugging Face emotion classifier and a sentiment model, derives a stress level, and returns a supportive reply chosen from the detected emotion. A small web chat interface sits on top.",
    stack: ["Python", "Flask", "Hugging Face Transformers", "PyTorch", "HTML", "CSS", "JavaScript"],
    features: [
      { title: "Emotion classification", detail: "j-hartmann/emotion-english-distilroberta-base scores every emotion label, and the top one is returned.", status: "implemented" },
      { title: "Stress estimation", detail: "A sentiment model's negative or positive label is mapped to a High or Low stress level.", status: "implemented" },
      { title: "Supportive replies", detail: "Replies are written in advance for each emotion. They are not generated by an LLM.", status: "implemented" },
      { title: "Flask chat API and UI", detail: "A /chat endpoint and a browser-based chat interface.", status: "implemented" },
    ],
    pipelineTitle: "Message to supportive reply",
    pipeline: [
      { label: "Chat message", detail: "The user types in the browser UI.", status: "implemented" },
      { label: "Flask /chat", detail: "JSON POST handled by the Flask backend.", status: "implemented" },
      { label: "Emotion model", detail: "DistilRoBERTa emotion classifier; highest-scoring label.", status: "implemented" },
      { label: "Sentiment model", detail: "Default Hugging Face sentiment pipeline; negative maps to high stress.", status: "implemented" },
      { label: "Supportive reply", detail: "A pre-written message chosen by detected emotion.", status: "implemented" },
    ],
    contribution: {
      kind: "solo",
      text: "I am the author of the repository: the NLP pipeline, the Flask API and the chat interface.",
    },
    decisions: [
      "Chose existing pre-trained models over training a new one, to keep the prototype small and reproducible.",
      "Replies are template-based on purpose, so the system never improvises advice on a sensitive topic.",
    ],
    limits: [
      "It is a supportive prototype, not a clinical, diagnostic or treatment system, and it does not replace professional help.",
      "Stress is a coarse mapping from sentiment, and the reply set only covers a few emotions.",
      "English only. No accuracy evaluation.",
    ],
    facts: [
      { label: "Emotion model", value: "DistilRoBERTa" },
      { label: "Backend", value: "Flask" },
      { label: "Replies", value: "Pre-written" },
    ],
    repo: "https://github.com/ananya489/euron-mental-health-chatbot",
  },
  {
    slug: "kestrel",
    title: "Kestrel Claim Review",
    headline: "Warranty-fraud risk scoring with time-based validation",
    summary:
      "A policy-aware model that ranks warranty claims by fraud risk so a 40-claim-per-month investigation desk reviews the riskiest first, with a FastAPI endpoint and a Streamlit review screen.",
    categories: ["AI/ML", "Backend"],
    tier: "compact",
    visual: "kestrel",
    statusLine: "Case-study project. Decision support, not an automatic fraud verdict.",
    problem:
      "An investigation team can only inspect 40 claims a month, fraud is rare, and a policy change in May 2026 altered which claims were inspected at all.",
    solution:
      "Engineered claim, customer, partner and product features, trained a class-balanced logistic regression on the post-policy regime, and validated on the following month instead of a random split. Each claim gets a score, a risk band and human-readable reasons.",
    stack: ["Python", "scikit-learn", "pandas", "FastAPI", "Streamlit", "Pytest"],
    features: [
      { title: "Time-based validation", detail: "Train on earlier claims, validate on the most recent month, mirroring how the model would really be used.", status: "implemented" },
      { title: "Top-40 prioritisation", detail: "Claims ranked by score to match the desk's monthly capacity.", status: "implemented" },
      { title: "Explanations", detail: "Human-readable risk reasons and HIGH / MEDIUM / LOW bands with a suggested action.", status: "implemented" },
      { title: "API and review UI", detail: "FastAPI single-claim scoring endpoint and a Streamlit dashboard.", status: "implemented" },
    ],
    pipelineTitle: "Claim to investigation queue",
    pipeline: [
      { label: "Claim data", detail: "Claims joined with partner and product reference data.", status: "implemented" },
      { label: "Features", detail: "Amount, price ratio, days since purchase, history, partner tenure, policy regime.", status: "implemented" },
      { label: "Model", detail: "Scaled, class-balanced logistic regression.", status: "implemented" },
      { label: "Rank + explain", detail: "Score, risk band, reasons; top 40 go to investigators.", status: "implemented" },
    ],
    contribution: { kind: "solo", text: "My own project: feature engineering, modelling, validation, API, dashboard and tests." },
    decisions: [
      "Reported ROC-AUC and top-40 precision alongside accuracy, because accuracy alone is misleading on imbalanced fraud data.",
      "Modelled the May 2026 policy change explicitly instead of treating all history as one population.",
    ],
    limits: ["Validation is historical; a score means 'investigate first', not 'confirmed fraud'."],
    facts: [
      { label: "Validation ROC-AUC", value: "0.892" },
      { label: "Test claims scored", value: "2,252" },
    ],
    repo: "https://github.com/ananya489/Kestrel-Warranty-Claim-Review",
  },
  {
    slug: "fastapi-practice",
    title: "FastAPI Practice",
    headline: "Backend engineering practice",
    summary:
      "A patient-records REST API where I worked through Pydantic validation, computed fields, path and query parameters, and HTTP error handling.",
    categories: ["Backend"],
    tier: "compact",
    visual: "fastapi",
    statusLine: "Learning project.",
    problem: "I wanted to understand how a real API validates input and reports errors, not just return JSON.",
    solution:
      "A FastAPI app backed by a JSON file. A Pydantic Patient model validates every field and computes BMI and a verdict, and the endpoints use path and query validation with proper HTTP errors.",
    stack: ["Python", "FastAPI", "Pydantic", "Uvicorn"],
    features: [
      { title: "Request validation", detail: "Field constraints such as age greater than 0 and below 120, positive height and weight, and an enumerated gender field.", status: "implemented" },
      { title: "Computed fields", detail: "BMI and a derived verdict are computed from height and weight.", status: "implemented" },
      { title: "Endpoints", detail: "GET /view, GET /patient/{id}, GET /sort and POST /create (returns 201).", status: "implemented" },
      { title: "Swagger docs", detail: "Interactive documentation at /docs.", status: "implemented" },
    ],
    pipelineTitle: "Request flow",
    pipeline: [
      { label: "HTTP request", detail: "Client calls an endpoint.", status: "implemented" },
      { label: "Pydantic validation", detail: "Types and constraints are checked.", status: "implemented" },
      { label: "Handler", detail: "Reads or writes patients.json.", status: "implemented" },
      { label: "JSON response", detail: "Result or an HTTPException with the right status code.", status: "implemented" },
    ],
    contribution: { kind: "solo", text: "My own practice project, written while learning FastAPI." },
    decisions: ["Kept storage to a JSON file so the focus stays on validation and routing."],
    limits: ["Not production code. There is no database and no authentication."],
    facts: [
      { label: "Routes", value: "6" },
      { label: "Storage", value: "JSON file" },
    ],
    repo: "https://github.com/ananya489/FAST_API",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const filters = ["All", "AI/ML", "Generative AI", "Full-Stack", "Backend"] as const;
