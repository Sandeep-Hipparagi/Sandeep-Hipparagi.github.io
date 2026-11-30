export interface MonographMeta {
  num: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  abstract: string;
  readTime: string;
  published: string;
  tags: string[];
  artifacts: {
    label: string;
    url: string;
  }[];
  toc: {
    id: string;
    label: string;
  }[];
}

export const MONOGRAPHS: MonographMeta[] = [
  {
    num: '01',
    slug: 'aegiscore-zero-trust-mcp',
    title: 'Zero-Trust Policy Enclaves for MCP Tool Execution',
    shortTitle: 'aegiscore-ai: Zero-Trust MCP Enclaves',
    subtitle:
      'Fail-closed schema enforcement, capability-scoped tokens, DPDP/HIPAA PII tokenization, and SHA-256 hash-chained WORM audit ledgers for autonomous tool calls.',
    abstract:
      'Prompt-level guardrails fail when indirect prompt injection hijacks Model Context Protocol (MCP) tool arguments. This monograph details AegisCore: a deterministic reverse-proxy policy enclave that intercepts MCP intents pre-execution, enforces strict schema invariants, tokenizes PII before context leaves VPC boundaries, and commits every decision to an append-only SHA-256 WORM ledger.',
    readTime: '11 min read',
    published: 'Nov 2026',
    tags: ['MCP Security', 'Zero-Trust', 'WORM Ledger', 'DPDP / HIPAA', 'TypeScript & Python'],
    artifacts: [
      { label: 'GitHub: aegis-core', url: 'https://github.com/Sandeep-Hipparagi/aegis-core' },
      { label: 'npm: @aegiscore-ai/core', url: 'https://www.npmjs.com/package/@aegiscore-ai/core' },
      { label: 'GitHub: sentinel-mcp', url: 'https://github.com/Sandeep-Hipparagi/sentinel-mcp' },
    ],
    toc: [
      { id: 'abstract', label: '1. Abstract & Problem Statement' },
      { id: 'architecture', label: '2. Enclave System Architecture' },
      { id: 'failure-modes', label: '3. Production Failure Modes & Trade-offs' },
      { id: 'implementation', label: '4. SDK & Policy Artifacts' },
      { id: 'verification', label: '5. Adversarial Verification' },
    ],
  },
  {
    num: '02',
    slug: 'deterministic-agent-harnesses',
    title: 'Self-Healing Deterministic State Graphs vs. Unbounded Agent Loops',
    shortTitle: 'aware.ai & Universal Switchboard',
    subtitle:
      'Decoupling reasoning from execution via Redis-checkpointed DAG state graphs, idempotent SaaS mutation keys, and hot-swappable YAML dual-plane inference routing.',
    abstract:
      'Unbounded ReAct loops collapse under production latency budgets, transient OAuth failures, and non-idempotent SaaS webhooks. We contrast fragile prompt-chained agents against aware.ai and Universal AI Switchboard: an event-driven deterministic state graph with Redis state checkpoints, dual-plane local/frontier routing, and zero-downtime YAML configuration swapping.',
    readTime: '12 min read',
    published: 'Nov 2026',
    tags: ['State Graphs', 'Redis Checkpoints', 'Dual-Plane Routing', 'Idempotency', 'Switchboard YAML'],
    artifacts: [
      { label: 'GitHub: aware-ai', url: 'https://github.com/Sandeep-Hipparagi/aware-ai' },
      { label: 'GitHub: Inference-Pareto-Router', url: 'https://github.com/Sandeep-Hipparagi/Inference-Pareto-Router' },
      { label: 'GitHub: Context-Intuition', url: 'https://github.com/Sandeep-Hipparagi/Context-Intuition' },
    ],
    toc: [
      { id: 'abstract', label: '1. Abstract & Problem Statement' },
      { id: 'architecture', label: '2. Dual-Plane State Architecture' },
      { id: 'failure-modes', label: '3. Production Failure Modes & Trade-offs' },
      { id: 'implementation', label: '4. Switchboard YAML & State Contracts' },
      { id: 'verification', label: '5. Operational Telemetry' },
    ],
  },
  {
    num: '03',
    slug: 'vertical-ai-legal-fintech',
    title: 'Deploying Statutory Legal & Multilingual Voice Fraud Pipelines in Regulated Environments',
    shortTitle: 'NyayaRakshak & CyberGuard 1930',
    subtitle:
      'Field lessons from BNS 2023 statutory defect auditing on Cloud Run and Indic voice-first cybercrime triage on Cloudflare Workers & D1.',
    abstract:
      'Over 40% of citizen cybercrime filings fail triage due to missing 12-digit UTR/RRN hashes and statutory mismatches. This monograph documents the field engineering behind NyayaRakshak (multi-stage OCR + BNS 2023 defect auditing on Cloud Run) and CyberGuard 1930 / cybersaarthi (multilingual Indic voice triage, real-time APK/extortion risk scoring, forged-audio rejection, and cryptographic evidence hashing).',
    readTime: '13 min read',
    published: 'Nov 2026',
    tags: ['BNS 2023', 'Indic Voice AI', 'Cloud Run', 'Cloudflare Workers + D1', 'HITL Escalation'],
    artifacts: [
      { label: 'GitHub: nyaya-rakshak', url: 'https://github.com/Sandeep-Hipparagi/nyaya-rakshak' },
      { label: 'GitHub: cybersaarthi', url: 'https://github.com/Sandeep-Hipparagi/cybersaarthi' },
      { label: 'GitHub: SLNG-AI', url: 'https://github.com/Sandeep-Hipparagi/SLNG-AI' },
    ],
    toc: [
      { id: 'abstract', label: '1. Abstract & Problem Statement' },
      { id: 'architecture', label: '2. Civic Triage Pipeline Architecture' },
      { id: 'failure-modes', label: '3. Latency Budgets, Noisy Inputs & HITL' },
      { id: 'implementation', label: '4. Statutory Schemas & Evidence Hashing' },
      { id: 'verification', label: '5. Field Deployment Invariants' },
    ],
  },
  {
    num: '04',
    slug: 'context-guard-agent-snr',
    title: 'State-Ledger Context Compression & Loop Entropy Telemetry',
    shortTitle: 'context-guard & agent-snr',
    subtitle:
      'Eliminating context poisoning and quadratic token bloat in long-horizon agent harnesses via structured state ledgers and L4/L5 SNR circuit breakers.',
    abstract:
      'Long-horizon coding and enterprise agents fail silently around step 8–15: 40KB tool payloads, stack traces, and echo loops dilute attention and trigger quadratic cost explosions. We present the combined architecture of context-guard (structured state-ledger compression preserving hard facts/IDs) and agent-snr (L4/L5 signal-to-noise telemetry, loop entropy detection, and skip-level DAG routing).',
    readTime: '10 min read',
    published: 'Nov 2026',
    tags: ['Context Compression', 'SNR Telemetry', 'Circuit Breakers', 'OpenAI Proxy', 'Python SDK'],
    artifacts: [
      { label: 'GitHub: context-guard', url: 'https://github.com/Sandeep-Hipparagi/context-guard' },
      { label: 'GitHub: agent-snr', url: 'https://github.com/Sandeep-Hipparagi/agent-snr' },
      { label: 'GitHub: agent-benchmark-suite', url: 'https://github.com/Sandeep-Hipparagi/agent-benchmark-suite' },
    ],
    toc: [
      { id: 'abstract', label: '1. Abstract & Problem Statement' },
      { id: 'architecture', label: '2. Dual-Layer Firewall & Ledger Architecture' },
      { id: 'failure-modes', label: '3. Context Poisoning & Loop Entropy Trade-offs' },
      { id: 'implementation', label: '4. State-Ledger & SNR Profiler Code' },
      { id: 'verification', label: '5. Benchmark & Fuzz Verification' },
    ],
  },
  {
    num: '05',
    slug: 'self-healing-qa-meta-agent',
    title: 'Autonomous Self-Healing QA Meta-Agents: Planner–Generator–Healer State Machines',
    shortTitle: 'FORGE: Self-Healing Playwright Meta-Agent',
    subtitle:
      'Evidence-gated DOM exploration, deterministic Playwright test synthesis, and bounded selector healing without silent assertion weakening.',
    abstract:
      'Autonomous QA bots fail in CI because naive healing either hallucinates non-existent selectors or weakens assertions until broken UIs pass green. We dissect the FORGE Planner → Generator → Healer state machine: exploring authenticated DOM/route graphs, synthesizing Playwright suites, classifying root causes, and healing selectors only under strict evidence-gate transitions.',
    readTime: '11 min read',
    published: 'Nov 2026',
    tags: ['Playwright', 'State Machine', 'AST Healing', 'Failure Classification', 'TypeScript'],
    artifacts: [
      { label: 'GitHub: forge', url: 'https://github.com/Sandeep-Hipparagi/forge' },
      { label: 'GitHub: Failproof-Agent', url: 'https://github.com/Sandeep-Hipparagi/Failproof-Agent' },
      { label: 'GitHub: Sandeep-Hipparagi', url: 'https://github.com/Sandeep-Hipparagi' },
    ],
    toc: [
      { id: 'abstract', label: '1. Abstract & Problem Statement' },
      { id: 'architecture', label: '2. Planner–Generator–Healer State Machine' },
      { id: 'failure-modes', label: '3. Healing Guardrails & Flakiness Trade-offs' },
      { id: 'implementation', label: '4. State Contracts & Healer Patch Protocol' },
      { id: 'verification', label: '5. Replay & Determinism Gates' },
    ],
  },
  {
    num: '06',
    slug: 'edge-quantization-promptcraft',
    title: 'Air-Gapped & Edge Inference: QLoRA Fine-Tuning and GGUF Quantization for Sovereign Workflows',
    shortTitle: 'Qwen3-4B-PromptCraft & llama3-8b-Wisdom',
    subtitle:
      'Suppressing reasoning-token leaks in Qwen3-4B and shipping CPU-viable Q4_K_M / Q5_K_M / Q8_0 GGUF artifacts for disconnected environments.',
    abstract:
      'Air-gapped defense, legal, and healthcare deployments cannot call external cloud APIs or tolerate 30% latency overhead from unprompted <think> blocks. This monograph covers Unsloth QLoRA fine-tuning of Qwen3-4B-PromptCraft (eliminating reasoning leaks for OWASP-hardened system prompt synthesis) and GGUF quantization trade-offs across Q4_K_M, Q5_K_M, and Q8_0 for llama.cpp CPU runtimes.',
    readTime: '10 min read',
    published: 'Nov 2026',
    tags: ['Unsloth QLoRA', 'GGUF Quantization', 'llama.cpp', 'Zero-Reasoning', 'Air-Gapped'],
    artifacts: [
      { label: 'HF: Qwen3-4B-PromptCraft-GGUF', url: 'https://huggingface.co/Sandeep4235/Qwen3-4B-PromptCraft-GGUF' },
      { label: 'HF: llama3-8b-Wisdom-gguf', url: 'https://huggingface.co/Sandeep4235/llama3-8b-Wisdom-gguf' },
      { label: 'GitHub: Qwen3-4B-PromptCraft', url: 'https://github.com/Sandeep-Hipparagi/Qwen3-4B-PromptCraft' },
    ],
    toc: [
      { id: 'abstract', label: '1. Abstract & Problem Statement' },
      { id: 'architecture', label: '2. Fine-Tuning & Quantization Pipeline' },
      { id: 'failure-modes', label: '3. Reasoning Leaks & Quantization Trade-offs' },
      { id: 'implementation', label: '4. Unsloth LoRA & llama.cpp Artifacts' },
      { id: 'verification', label: '5. Quantization Telemetry & HF Releases' },
    ],
  },
];
