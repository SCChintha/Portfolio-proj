/**
 * Projects Data File
 * ------------------
 * Edit or append project objects to the `projects` array below to showcase new work.
 * Categories supported by the filter bar: 'Web' | 'Backend' | 'DevOps' | 'AI/ML'
 * Thumbnails live inside `public/images/projects/` and are referenced relative to `public/`.
 */

/** @type {readonly string[]} */
export const PROJECT_CATEGORIES = ['All', 'Web', 'Backend', 'DevOps', 'AI/ML'];

/**
 * Array of portfolio project objects rendered in the Projects section and modal.
 */
export const projects = [
  {
    id: 'cloudpulse-k8s-telemetry',
    title: 'CloudPulse — Kubernetes Telemetry Dashboard',
    category: 'DevOps',
    description:
      'Real-time cluster observability dashboard streaming pod CPU, memory, and restart anomalies with automated Slack alerts.',
    thumbnail: 'images/projects/cloudpulse.svg',
    thumbnailAlt:
      'CloudPulse dashboard displaying Kubernetes pod telemetry metrics, P99 latency, and CPU usage trends',
    tech: ['Go', 'React', 'TypeScript', 'Prometheus', 'Docker', 'Kubernetes'],
    liveUrl: 'https://cloudpulse-demo.vercel.app',
    githubUrl: 'https://github.com/aarav-nair-dev/cloudpulse',
    featured: true,
    details: {
      problem:
        'During university hackathon deployments and microservice labs, developers lacked a lightweight way to correlate pod restarts, memory spikes, and ingress latency without setting up heavyweight Grafana stacks.',
      solution:
        'Built a Go telemetry collector that scrapes Kubernetes Metrics Server and Prometheus endpoints, aggregates time-series windows in memory, and streams updates over Server-Sent Events (SSE) to a responsive React UI.',
      features: [
        'Live pod CPU, memory, and restart counters with sub-2s refresh via SSE',
        'Threshold-based anomaly detection firing structured Slack & Discord webhooks',
        'Namespace and deployment-level drill-down with container log tailing',
        'Single Helm chart & Docker Compose deployment for local KinD/k3s clusters',
      ],
      architecture: [
        'Go Collector Service polls Kubernetes API & cAdvisor metrics every 2s using worker pools',
        'In-memory ring buffer stores 6-hour rolling windows with < 45 MB RAM footprint',
        'SSE gateway pushes delta payloads to React + TypeScript dashboard clients',
        'Alert evaluator dispatches deduplicated incident payloads via webhook queue',
      ],
      outcome:
        'Cut mean time to detect OOMKilled container regressions from 14 minutes to under 20 seconds across a 12-node student cluster running 120+ pods.',
    },
  },
  {
    id: 'codecollab-realtime-ide',
    title: 'CodeCollab — Real-Time Collaborative IDE',
    category: 'Web',
    description:
      'Browser-based pair-programming studio featuring CRDT conflict-free sync, live peer cursors, and sandboxed code execution.',
    thumbnail: 'images/projects/codecollab.svg',
    thumbnailAlt:
      'CodeCollab collaborative browser code editor showing live peer cursor and sandboxed test execution output',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'WebSockets', 'Yjs', 'Node.js'],
    liveUrl: 'https://codecollab-studio.vercel.app',
    githubUrl: 'https://github.com/aarav-nair-dev/codecollab',
    featured: true,
    details: {
      problem:
        'Remote technical interviews and study groups often struggle with screen-share lag, merge conflicts, and unsafe local execution when testing algorithmic solutions together.',
      solution:
        'Engineered a zero-conflict collaborative workspace powered by Yjs CRDTs over WebSockets, paired with an isolated Docker execution runner enforcing strict CPU, memory, and timeout limits.',
      features: [
        'Sub-50ms CRDT document synchronization with multi-user cursor awareness',
        'Sandboxed execution for Python, JavaScript, and C++ with 2-second timeout guards',
        'Shareable room links with read-only observer mode and snapshot export',
        'Keyboard-first command palette and accessible high-contrast syntax theme',
      ],
      architecture: [
        'React frontend binds Monaco/CodeMirror state directly to a Y.Doc CRDT instance',
        'Node.js WebSocket relay persists room state vectors to Redis for instant rejoin',
        'Ephemeral Docker runner containers execute code with --network=none and cgroup caps',
        'Structured stdout/stderr streams back to all room participants in real time',
      ],
      outcome:
        'Adopted by 180+ students during campus DSA mock interviews with zero desync incidents across sessions of up to 8 concurrent editors.',
    },
  },
  {
    id: 'vaultscale-api-gateway',
    title: 'VaultScale — Distributed Rate-Limited Gateway',
    category: 'Backend',
    description:
      'High-throughput API gateway implementing atomic Redis sliding-window rate limiting, JWT verification, and circuit breaking.',
    thumbnail: 'images/projects/vaultscale.svg',
    thumbnailAlt:
      'VaultScale backend API gateway pipeline showing Redis rate limiter, JWT guard, and upstream services',
    tech: ['Node.js', 'TypeScript', 'Redis', 'PostgreSQL', 'Docker', 'Nginx'],
    liveUrl: 'https://vaultscale-docs.vercel.app',
    githubUrl: 'https://github.com/aarav-nair-dev/vaultscale',
    featured: true,
    details: {
      problem:
        'Microservice backends exposed to burst traffic or noisy tenants risk cascading failures when naive fixed-window rate limiters fail under distributed concurrency.',
      solution:
        'Designed a horizontally scalable reverse-proxy gateway utilizing atomic Redis Lua scripts for sliding-window quotas, asymmetric RS256 JWT validation, and per-upstream circuit breakers.',
      features: [
        'Atomic Redis Lua sliding-window rate limiter preventing boundary burst spikes',
        'Automatic half-open circuit breaking when upstream error rate exceeds 5%',
        'Per-API-key tiered quotas stored in PostgreSQL and cached locally with LRU',
        'Prometheus /metrics endpoint exporting p50/p95/p99 latency histograms',
      ],
      architecture: [
        'Nginx edge proxy load-balances requests across stateless Fastify gateway workers',
        'Custom Lua script executes sliding-window check + increment in a single Redis RTT',
        'Circuit breaker state machine isolates degraded downstream services cleanly',
        'Async audit logger batches request metadata into PostgreSQL via worker queue',
      ],
      outcome:
        'Sustained 12,400 req/s on benchmark load tests with 0.8ms median rate-limit overhead and zero dropped health-check probes during simulated upstream outages.',
    },
  },
  {
    id: 'querylens-rag-code-search',
    title: 'QueryLens — Semantic Codebase Q&A Engine',
    category: 'AI/ML',
    description:
      'RAG-powered repository assistant that indexes AST-parsed code chunks and technical docs for cited developer answers.',
    thumbnail: 'images/projects/querylens.svg',
    thumbnailAlt:
      'QueryLens semantic codebase search UI displaying synthesized answer with cited file paths and pgvector latency',
    tech: ['Python', 'FastAPI', 'pgvector', 'React', 'TypeScript', 'Docker'],
    liveUrl: 'https://querylens-rag.vercel.app',
    githubUrl: 'https://github.com/aarav-nair-dev/querylens',
    featured: false,
    details: {
      problem:
        'Onboarding onto unfamiliar open-source repositories wastes hours grepping through scattered files because naive keyword search misses architectural intent and cross-file call chains.',
      solution:
        'Built an indexing and retrieval pipeline using Tree-sitter AST chunking so functions and classes stay intact, indexed with hybrid dense + BM25 search inside PostgreSQL pgvector.',
      features: [
        'Tree-sitter AST parser preserving function signatures, docstrings, and file paths',
        'Hybrid retrieval combining HNSW vector similarity with PostgreSQL full-text rank',
        'Strict line-range citations linking every generated answer back to source symbols',
        'Incremental GitHub webhook re-indexing that updates only modified commits',
      ],
      architecture: [
        'FastAPI ingestion worker clones repositories and extracts semantic AST blocks',
        'Embedding service generates normalized vectors stored in pgvector HNSW indexes',
        'Reciprocal Rank Fusion (RRF) merges dense vector and lexical BM25 candidates',
        'Streaming SSE endpoint returns grounded citations and markdown answers to React UI',
      ],
      outcome:
        'Improved top-5 retrieval precision by 31% over fixed-token chunking on an evaluation set of 120 real codebase architecture questions.',
    },
  },
];
