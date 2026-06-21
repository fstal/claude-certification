#!/usr/bin/env node
/**
 * Idempotent generator for the exercise scaffold.
 *
 *   node scripts/scaffold-exercises.mjs        (or: npm run scaffold)
 *
 * Creates per-exercise folders with a README (the brief), a NOTES file (your
 * reflections), and — for the coding domains (1, 2, 4, 5) — an index.ts starter
 * stub. Domain 3 (Claude Code configuration) gets a sandbox/ to practise in
 * instead. Existing files are NEVER overwritten, so it's safe to re-run after
 * you've started editing.
 */
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const DOMAINS = [
  {
    n: 1,
    dir: "domain-1-agentic-architecture",
    title: "Agentic Architecture & Orchestration",
    coding: true,
  },
  {
    n: 2,
    dir: "domain-2-tool-design-mcp",
    title: "Tool Design & MCP Integration",
    coding: true,
  },
  {
    n: 3,
    dir: "domain-3-claude-code-config",
    title: "Claude Code Configuration & Workflows",
    coding: false,
  },
  {
    n: 4,
    dir: "domain-4-prompt-engineering",
    title: "Prompt Engineering & Structured Output",
    coding: true,
  },
  {
    n: 5,
    dir: "domain-5-context-management",
    title: "Context Management & Reliability",
    coding: true,
  },
];

/** @type {Record<number, Array<any>>} */
const EXERCISES = {
  1: [
    {
      num: "1.1", slug: "1.1-multi-tool-agent-loop", level: "Intermediate", time: "45 min",
      title: "Build a Multi-Tool Agent Loop",
      goal: "Build an agent loop on the Messages API that calls multiple tools until the task is complete, driven by stop_reason.",
      build: "Implement the loop in index.ts: send the conversation, branch on stop_reason, execute any tool_use blocks, append tool_result blocks to history, and repeat until end_turn.",
      focus: [
        "The agentic loop lifecycle with the Messages API",
        "stop_reason is the authoritative signal for loop control",
        "Handling tool_use and end_turn stop_reason values",
        "Appending tool results back into conversation history",
        "Appropriate vs inappropriate use of safety iteration caps",
      ],
      criteria: [
        "The loop is driven by stop_reason, not by parsing text",
        "tool_use is handled and tool_result is appended to history",
        "end_turn cleanly terminates the loop",
        "A safety iteration cap exists but is not the primary control",
      ],
    },
    {
      num: "1.2", slug: "1.2-hub-and-spoke-research-coordinator", level: "Intermediate", time: "60 min",
      title: "Build a Hub-and-Spoke Research Coordinator",
      goal: "Build a coordinator that decomposes a research task, dispatches isolated subagents, and synthesises their results.",
      build: "Implement a coordinator that fans work out to subagents and merges their findings, with an iterative pass to close coverage gaps.",
      focus: [
        "Hub-and-spoke centralises all communication through a coordinator",
        "Subagent isolation requires explicit context passing",
        "Broad task decomposition vs the narrow-decomposition failure",
        "Iterative refinement loops for coverage gaps",
        "Tracing failures back to coordinator decomposition",
      ],
      criteria: [
        "All communication routes through the coordinator",
        "Subagents receive explicit context (isolation respected)",
        "Decomposition is broad enough to avoid coverage gaps",
        "Detected coverage gaps trigger a refinement pass",
      ],
    },
    {
      num: "1.3", slug: "1.3-context-passing-structured-metadata", level: "Intermediate", time: "50 min",
      title: "Implement Context Passing with Structured Metadata",
      goal: "Pass context to subagents as structured metadata that separates content from source attribution.",
      build: "Spawn subagents in parallel, passing structured metadata, and preserve source attribution end-to-end through synthesis.",
      focus: [
        "The coordinator's allowedTools must include Agent (or Task as a backward-compatible alias)",
        "Metadata separating content from source attribution",
        "How context-passing failures cause attribution errors",
        "Spawning subagents in parallel",
        "The difference between fork_session and parallel Agent tool invocation",
      ],
      criteria: [
        "Metadata separates content from source",
        "Attribution survives to the final synthesised output",
        "Subagents are spawned in parallel",
        "You can articulate fork_session vs parallel Agent invocation",
      ],
    },
    {
      num: "1.4", slug: "1.4-prerequisite-gate-financial-operations", level: "Advanced", time: "60 min",
      title: "Build a Prerequisite Gate for Financial Operations",
      goal: "Enforce preconditions for sensitive operations programmatically rather than via prompt guidance.",
      build: "Implement a gate that physically blocks a financial tool from executing until its prerequisites are satisfied, then hands off via a structured protocol.",
      focus: [
        "Why programmatic enforcement beats prompt-based guidance for financial operations",
        "Gates that physically block tool execution until preconditions are met",
        "The 8% prompt failure rate vs 0% gate failure rate",
        "Structured handoff protocols",
        "Parallel decomposition of multi-concern requests",
      ],
      criteria: [
        "Execution is physically blocked until preconditions pass",
        "The gate cannot be bypassed by prompt phrasing (0% failure)",
        "A structured handoff occurs once the gate passes",
      ],
    },
    {
      num: "1.5", slug: "1.5-agent-sdk-hooks", level: "Advanced", time: "60 min",
      title: "Implement Agent SDK Hooks for Normalisation and Policy Enforcement",
      goal: "Use PostToolUse and PreToolUse hooks to normalise tool output and enforce policy deterministically.",
      build: "Implement a PostToolUse hook that normalises data from multiple MCP tools and a PreToolUse hook that enforces a threshold/prerequisite policy.",
      focus: [
        "PostToolUse hooks (normalisation) vs PreToolUse hooks (policy enforcement)",
        "Hooks give deterministic guarantees that prompts cannot match",
        "Normalising data from multiple MCP tools",
        "Threshold- and prerequisite-based enforcement",
        "Hooks for 100% requirements, prompts for preferences",
      ],
      criteria: [
        "PostToolUse normalises multi-source data into one shape",
        "PreToolUse blocks execution on a policy violation",
        "Enforcement is deterministic (100%), not a prompt preference",
      ],
    },
    {
      num: "1.6", slug: "1.6-multi-pass-code-review-pipeline", level: "Advanced", time: "60 min",
      title: "Build a Multi-Pass Code Review Pipeline",
      goal: "Replace a single-pass review with a multi-pass (per-item + cross-item) pipeline to avoid attention dilution.",
      build: "Implement per-file local passes plus a cross-file integration pass, and detect dilution artefacts.",
      focus: [
        "How attention dilution causes inconsistent analysis depth in single-pass reviews",
        "Multi-pass (per-item + cross-item) architecture",
        "Fixed sequential pipelines vs dynamic adaptive decomposition",
        "Why batching without a cross-file pass misses cross-cutting issues",
        "Spotting dilution artefacts (same pattern flagged in one file, approved in another)",
      ],
      criteria: [
        "Both per-item and cross-item passes exist",
        "Cross-cutting issues are caught by the integration pass",
        "No dilution artefacts (consistent treatment across files)",
      ],
    },
    {
      num: "1.7", slug: "1.7-session-management-strategies", level: "Intermediate", time: "45 min",
      title: "Implement Session Management Strategies",
      goal: "Choose between resume, fork_session, and fresh-start-with-summary when continuing work.",
      build: "Implement all three strategies and a rule for when to use each; inject a structured summary on fresh start.",
      focus: [
        "The three options: resume, fork_session, and fresh start with summary injection",
        "The stale-context problem from resuming after file changes",
        "Structured summary injection",
        "Targeted re-analysis vs full re-exploration",
        "fork_session (divergent exploration) vs resume (continuation)",
      ],
      criteria: [
        "Stale-context risk after file changes is handled",
        "Structured summary injection is implemented",
        "You can justify resume vs fork vs fresh per scenario",
      ],
    },
  ],
  2: [
    {
      num: "2.1", slug: "2.1-tool-descriptions-eliminate-misrouting", level: "Beginner", time: "30 min",
      title: "Design Tool Descriptions That Eliminate Misrouting",
      goal: "Write tool descriptions that make the model select the right tool every time.",
      build: "Author production-grade descriptions (purpose, inputs, examples, edge cases, boundaries) and diagnose a misrouting case caused by overlap.",
      focus: [
        "Tool descriptions are the primary mechanism LLMs use for tool selection",
        "Write production-grade descriptions with purpose, inputs, examples, edge cases, and boundaries",
        "Diagnose misrouting caused by ambiguous or overlapping descriptions",
        "Identify system prompt conflicts that override well-written tool descriptions",
      ],
      criteria: [
        "Each description covers purpose, inputs, examples, edge cases, boundaries",
        "Overlapping/ambiguous descriptions are disambiguated",
        "You can spot a system-prompt conflict overriding a description",
      ],
    },
    {
      num: "2.2", slug: "2.2-structured-error-responses", level: "Intermediate", time: "45 min",
      title: "Build Structured Error Responses for All Four Categories",
      goal: "Return structured tool errors with recovery metadata across all four failure categories.",
      build: "Implement error responses carrying errorCategory, isRetryable, and description; classify failures as transient, validation, business, or permission; branch agent recovery on the metadata.",
      focus: [
        "Implement structured error responses with errorCategory, isRetryable, and description metadata",
        "Distinguish access failures (isError: true) from valid empty results (isError: false)",
        "Categorise tool failures into transient, validation, business, and permission types",
        "Build agent recovery logic that takes different actions based on error metadata",
      ],
      criteria: [
        "Access failures use isError:true; valid empty results use isError:false",
        "All four error categories are represented",
        "Agent recovery branches differently on the metadata",
      ],
    },
    {
      num: "2.3", slug: "2.3-tool-distribution-multi-agent", level: "Intermediate", time: "45 min",
      title: "Configure Tool Distribution Across a Multi-Agent System",
      goal: "Scope tools to agent roles and configure tool_choice per workflow with least-privilege.",
      build: "Assign 4-5 tools per role, add scoped cross-role tools to avoid coordinator round-trips, set tool_choice modes, and replace generic tools with constrained ones.",
      focus: [
        "Scope tools to agent roles using the 4-5 tools per agent guideline",
        "Implement scoped cross-role tools to avoid coordinator round-trip latency",
        "Configure tool_choice modes (auto, any, forced) for different workflow requirements",
        "Apply least-privilege tool design by replacing generic tools with constrained alternatives",
        "Verify that tool distribution prevents cross-role misuse",
      ],
      criteria: [
        "Each role has a bounded (≈4-5) tool set",
        "tool_choice modes are chosen deliberately per workflow",
        "Generic tools are replaced with constrained alternatives",
        "Cross-role misuse is prevented",
      ],
    },
    {
      num: "2.4", slug: "2.4-mcp-server-scoping-env-vars", level: "Beginner", time: "30 min",
      title: "Configure MCP Servers with Scoping and Environment Variables",
      goal: "Configure MCP servers via .mcp.json with env-var expansion and the correct scope.",
      build: "Write a project-level .mcp.json that uses environment-variable expansion for credentials, expose resources, and write tool descriptions that compete with built-ins. (Create a sample .mcp.json in this folder.)",
      focus: [
        "Configure project-level MCP servers in .mcp.json for team-wide sharing",
        "Use environment variable expansion to keep credentials out of version control",
        "Distinguish project-level from user-level MCP configuration scoping",
        "Expose MCP resources to reduce unnecessary exploratory tool calls",
        "Write enhanced MCP tool descriptions that compete with built-in tool descriptions",
      ],
      criteria: [
        "Credentials are referenced via env vars, never committed",
        "Project vs user scope is chosen correctly and justified",
        "Resources are exposed to cut exploratory tool calls",
      ],
    },
    {
      num: "2.5", slug: "2.5-trace-refactor-builtin-tools", level: "Intermediate", time: "30 min",
      title: "Trace and Refactor a Deprecated Function Using Built-in Tools",
      goal: "Use Grep, Glob, and Edit in the correct sequence to trace and refactor a deprecated function.",
      build: "Find callers (Grep then Glob), refactor with Edit (widen the anchor or use replace_all on a non-unique match), and trace usage through wrapper modules and barrel files.",
      focus: [
        "Apply Grep for content search and Glob for path matching in the correct sequence",
        "Use incremental codebase discovery instead of reading all files upfront",
        "Select Edit as the primary modification tool; widen the anchor or use replace_all on non-unique matches",
        "Trace function usage across wrapper modules and barrel files",
        "Follow the Grep-then-Glob pattern for finding callers and their test files",
      ],
      criteria: [
        "Discovery is incremental, not read-everything-upfront",
        "Grep-then-Glob is used to find callers and their tests",
        "Edit handles non-unique matches correctly (wider anchor / replace_all)",
      ],
    },
  ],
  3: [
    {
      num: "3.1", slug: "3.1-multi-level-claude-md", level: "Beginner", time: "30 min",
      title: "Build a Multi-Level CLAUDE.md Configuration",
      goal: "Configure the three-level CLAUDE.md hierarchy with modular imports and topic rule files.",
      build: "In sandbox/, create user/project/directory CLAUDE.md files, wire up @ path imports and .claude/rules/ topic files, then diagnose a scoping issue with /memory.",
      focus: [
        "The three-level CLAUDE.md hierarchy (user, project, directory) and when to use each",
        "Configure modular project standards using @ path imports",
        "Use .claude/rules/ for topic-specific rule files",
        "Diagnose configuration scoping issues with the /memory command",
        "Identify root cause when a new team member does not receive instructions",
      ],
      criteria: [
        "The right level is used for each kind of instruction",
        "@ imports resolve and /memory shows the expected loading",
        "Root cause for a missing-instruction scenario is identified",
      ],
    },
    {
      num: "3.2", slug: "3.2-custom-commands-and-skills", level: "Intermediate", time: "30 min",
      title: "Create Custom Commands and Skills",
      goal: "Create custom slash commands and skills with correct scoping and frontmatter.",
      build: "In sandbox/, add a project-scoped and a user-scoped command, and author a SKILL.md using context: fork, allowed-tools, and argument-hint.",
      focus: [
        "Distinguish project-scoped from user-scoped command locations",
        "Configure SKILL.md frontmatter with context: fork, allowed-tools, and argument-hint",
        "When to use skills vs CLAUDE.md for conventions vs workflows",
        "Verify scoping boundaries between shared and personal configuration",
        "Apply context: fork to isolate verbose output from the main conversation",
      ],
      criteria: [
        "Scoping boundaries (shared vs personal) are correct",
        "context: fork isolates verbose output",
        "You can articulate skills vs CLAUDE.md",
      ],
    },
    {
      num: "3.3", slug: "3.3-path-specific-rules-glob", level: "Intermediate", time: "30 min",
      title: "Configure Path-Specific Rules with Glob Patterns",
      goal: "Use glob-frontmatter rules for conditional, token-efficient convention loading.",
      build: "In sandbox/, write rule files with glob frontmatter targeting files spread across directories, then verify conditional loading with /memory.",
      focus: [
        "Write YAML frontmatter with glob patterns for conditional rule loading",
        "Apply path-specific rules to files spread across many directories",
        "Why path-specific rules are more token-efficient than root CLAUDE.md",
        "When to use path-specific rules vs directory-level CLAUDE.md",
        "Verify conditional loading behaviour using the /memory command",
      ],
      criteria: [
        "Rules load only for matching paths",
        "The approach is more token-efficient than a bloated root CLAUDE.md",
        "You can choose path-rules vs directory CLAUDE.md appropriately",
      ],
    },
    {
      num: "3.4", slug: "3.4-plan-mode-vs-direct-execution", level: "Intermediate", time: "45 min",
      title: "Practice Plan Mode vs Direct Execution Decision-Making",
      goal: "Apply a framework for choosing plan mode vs direct execution based on ambiguity.",
      build: "Run a multi-file change using the hybrid plan-then-execute pattern and use the Explore subagent to isolate verbose discovery output.",
      focus: [
        "Apply the decision framework for plan mode vs direct execution based on task ambiguity",
        "Execute the hybrid plan-then-execute pattern for multi-file migrations",
        "Use the Explore subagent to isolate verbose discovery output",
        "Recognise complexity upfront rather than waiting for it to emerge",
        "Distinguish task difficulty from task ambiguity when selecting execution mode",
      ],
      criteria: [
        "Mode choice is driven by ambiguity, not just difficulty",
        "Explore isolates verbose discovery from the main thread",
        "Complexity is recognised upfront",
      ],
    },
    {
      num: "3.5", slug: "3.5-iterative-refinement-techniques", level: "Beginner", time: "30 min",
      title: "Practice Iterative Refinement Techniques",
      goal: "Apply the refinement technique hierarchy: examples over prose, TDD iteration, and the interview pattern.",
      build: "Practise concrete-example feedback, test-driven iteration, and the interview pattern; decide when to batch feedback vs iterate sequentially.",
      focus: [
        "The technique hierarchy: concrete examples over prose for inconsistent interpretation",
        "Test-driven iteration provides unambiguous feedback via test failures",
        "The interview pattern surfaces hidden requirements in unfamiliar domains",
        "When to batch feedback vs iterate sequentially based on issue interdependence",
        "2-3 well-chosen examples are sufficient for pattern generalisation",
      ],
      criteria: [
        "Concrete examples are used over prose descriptions",
        "Tests drive unambiguous feedback",
        "Batch-vs-iterate is chosen by issue interdependence",
      ],
    },
    {
      num: "3.6", slug: "3.6-cicd-pipeline-claude-code", level: "Advanced", time: "45 min",
      title: "Set Up a CI/CD Pipeline with Claude Code",
      goal: "Run Claude Code non-interactively in CI with structured, schema-validated output.",
      build: "Draft a CI workflow that uses the -p flag, --output-format json with --json-schema, isolated generation/review sessions, incremental review, and CLAUDE.md context. (Author the workflow file in sandbox/.)",
      focus: [
        "Use the -p flag for non-interactive Claude Code execution in CI pipelines",
        "Configure structured JSON output with --output-format json and --json-schema",
        "Implement session context isolation between code generation and review",
        "Set up incremental review to eliminate duplicate findings across runs",
        "Provide project context via CLAUDE.md for CI-invoked Claude Code",
      ],
      criteria: [
        "Non-interactive (-p) run is configured",
        "JSON output validates against a schema",
        "Generation and review sessions are isolated; review is incremental",
      ],
    },
  ],
  4: [
    {
      num: "4.1", slug: "4.1-explicit-criteria-review-prompt", level: "Intermediate", time: "45 min",
      title: "Build an Explicit Criteria Code Review Prompt",
      goal: "Replace vague review instructions with explicit categorical criteria and calibrated severity.",
      build: "Write a review prompt with explicit flag/skip categories, severity calibrated using concrete code examples, then measure false positives and disable problematic categories.",
      focus: [
        "Why vague instructions like 'be conservative, high-confidence only' break down in production",
        "Designing explicit categorical criteria for what to flag versus skip",
        "Calibrate severity levels using concrete code examples rather than prose",
        "Measuring false positive rates and disabling problematic categories to recover trust",
        "The hierarchy: explicit criteria first, confidence-based routing second",
      ],
      criteria: [
        "Explicit flag/skip categories are defined",
        "Severity is calibrated with concrete code examples",
        "False-positive rate is measured; noisy categories are disabled",
      ],
    },
    {
      num: "4.2", slug: "4.2-structured-extraction-json-schema", level: "Intermediate", time: "45 min",
      title: "Build a Structured Extraction Tool with JSON Schema",
      goal: "Extract structured data via tool use with a schema that resists fabrication.",
      build: "Design a JSON schema with optional/nullable fields, choose the right tool_choice mode, and handle enums, an other+detail pattern, and format normalisation.",
      focus: [
        "Design JSON schemas with optional/nullable fields to prevent fabrication of missing data",
        "The three tool_choice modes (auto, any, forced) and when each applies",
        "tool_use eliminates syntax errors but not semantic errors",
        "Schema design patterns: unclear enum values, other + detail string, format normalisation",
      ],
      criteria: [
        "Missing data yields null rather than fabricated values",
        "tool_choice mode is chosen deliberately",
        "You account for semantic errors (tool_use is not correctness)",
      ],
    },
    {
      num: "4.3", slug: "4.3-validation-retry-loop", level: "Advanced", time: "60 min",
      title: "Build a Validation-Retry Loop for Document Extraction",
      goal: "Build a retry-with-error-feedback loop that self-corrects fixable extraction errors.",
      build: "On validation failure, re-prompt with the original document, the failed extraction, and the validation error; add self-correction fields (calculated_total vs stated_total, conflict_detected).",
      focus: [
        "The retry-with-error-feedback pattern (original document + failed extraction + validation error)",
        "Distinguishing fixable errors (format, structural, mathematical) from unfixable (absent information)",
        "Self-correction schemas with calculated_total vs stated_total and conflict_detected booleans",
        "Improvement loops with detected_pattern fields and dismissal tracking",
        "The boundary between schema syntax errors and semantic validation errors",
      ],
      criteria: [
        "Fixable vs unfixable errors are distinguished",
        "Retries feed the validation error back into the prompt",
        "The loop terminates and does not retry absent-information cases",
      ],
    },
    {
      num: "4.4", slug: "4.4-few-shot-extraction-prompt", level: "Intermediate", time: "45 min",
      title: "Build a Few-Shot Enhanced Extraction Prompt",
      goal: "Add targeted few-shot examples to fix specific extraction failure modes.",
      build: "Add 2-4 examples (with reasoning, not just input/output) covering inconsistent formatting, ambiguous judgement calls, and empty fields; measure the impact.",
      focus: [
        "The three triggers for few-shot examples: inconsistent formatting, ambiguous judgement calls, empty fields for existing data",
        "Construct effective few-shot examples with reasoning, not just input-output pairs",
        "Use 2-4 targeted examples covering the specific failing scenarios",
        "When few-shot is right vs schema changes or validation loops",
        "Measuring impact on empty field rates and format consistency",
      ],
      criteria: [
        "Examples include reasoning, not just input/output",
        "Examples target the actual failing scenarios (2-4 of them)",
        "Impact on empty-field/format rates is measured",
      ],
    },
    {
      num: "4.5", slug: "4.5-batch-processing-strategy", level: "Intermediate", time: "45 min",
      title: "Design a Batch Processing Strategy",
      goal: "Design a batch strategy with the Message Batches API that respects SLAs.",
      build: "Classify workflows as blocking vs batch-eligible, use custom_id for correlation, resubmit only failures, size batches against the 24-hour window, and sample-test before full submission.",
      focus: [
        "Classifying workflows as blocking (synchronous) or latency-tolerant (batch-eligible)",
        "Use the Message Batches API with custom_id fields for request-response correlation",
        "Failure handling that resubmits only failed documents with targeted modifications",
        "Calculating batch frequency against SLA constraints within the 24-hour processing window",
        "The prompt refinement workflow: sample-set testing before full batch submission",
      ],
      criteria: [
        "Batch-eligibility is justified by latency tolerance",
        "custom_id is used for request-response correlation",
        "Only failures are resubmitted; sizing fits the 24-hour window",
      ],
    },
    {
      num: "4.6", slug: "4.6-multi-pass-code-review-system", level: "Advanced", time: "60 min",
      title: "Build a Multi-Pass Code Review System",
      goal: "Build independent multi-pass review with calibrated confidence-based routing.",
      build: "Implement per-file local analysis and cross-file integration passes with independent (not same-session) review, and route by confidence using thresholds calibrated on a labelled set.",
      focus: [
        "Why same-session self-review retains reasoning context and is less effective than independent review",
        "Multi-pass architectures with per-file local analysis and cross-file integration passes",
        "Identifying and mitigating attention dilution in large multi-file reviews",
        "Confidence-based routing with calibrated thresholds from labelled validation sets",
        "Uncalibrated raw confidence vs calibrated thresholds fit for automated routing",
      ],
      criteria: [
        "Review is independent (no retained reasoning context)",
        "Per-file and cross-file passes mitigate attention dilution",
        "Routing thresholds are calibrated on a labelled set, not raw confidence",
      ],
    },
  ],
  5: [
    {
      num: "5.1", slug: "5.1-persistent-case-facts-context", level: "Intermediate", time: "45 min",
      title: "Build a Persistent Case Facts Context Manager",
      goal: "Protect transactional data from summarisation with a persistent case-facts block.",
      build: "Maintain a persistent case-facts block, trim verbose tool results before they accumulate, place key findings first, and resend complete history each request.",
      focus: [
        "The persistent case facts block pattern protects transactional data from summarisation",
        "Trim verbose tool results to relevant fields before they accumulate in context",
        "The progressive summarisation trap for numerical values, dates, and identifiers",
        "Lost-in-the-middle mitigation by placing key findings at the beginning of aggregated inputs",
        "The Claude API is stateless; each request must include complete conversation history",
      ],
      criteria: [
        "Numbers, dates, and identifiers survive summarisation",
        "Tool results are trimmed before they accumulate",
        "Key findings are placed first; statelessness is respected",
      ],
    },
    {
      num: "5.2", slug: "5.2-escalation-decision-engine", level: "Intermediate", time: "40 min",
      title: "Build an Escalation Decision Engine",
      goal: "Decide escalation from reliable triggers only, avoiding sentiment and self-reported confidence.",
      build: "Implement the three valid triggers (explicit request, policy gap, inability to progress), avoid the two unreliable ones, and handle ambiguous customer matching by requesting identifiers.",
      focus: [
        "The three valid escalation triggers: explicit human request, policy exceptions/gaps, inability to progress",
        "The two unreliable triggers to avoid: sentiment-based escalation and self-reported confidence scores",
        "The frustration nuance: frustrated-but-resolvable vs explicit human request",
        "Ambiguous customer matching that requests identifiers rather than guessing",
        "Adding explicit escalation criteria with few-shot examples to system prompts",
      ],
      criteria: [
        "The three valid triggers are implemented; the two unreliable ones are not",
        "The frustration nuance is handled correctly",
        "Ambiguous matches request additional identifiers",
      ],
    },
    {
      num: "5.3", slug: "5.3-structured-error-propagation", level: "Advanced", time: "50 min",
      title: "Build a Structured Error Propagation System",
      goal: "Propagate subagent errors with structured context, never silently suppressing them.",
      build: "Emit failure type, attempted action, partial results, and alternatives; retry transient failures locally first; add coverage annotations to synthesis output.",
      focus: [
        "Structured error context: failure type, attempted action, partial results, alternative approaches",
        "Distinguish access failures (timeout, connection error) from valid empty results (successful query, no matches)",
        "Avoid the two anti-patterns: silent suppression and workflow termination",
        "Local retry logic for transient failures before propagating to the coordinator",
        "Coverage annotations on synthesis output for transparency about information gaps",
      ],
      criteria: [
        "All four error elements are present in propagated errors",
        "Access failures and empty results are distinguished",
        "No silent suppression or workflow termination; transient failures retry locally first",
      ],
    },
    {
      num: "5.4", slug: "5.4-context-resilient-codebase-explorer", level: "Advanced", time: "60 min",
      title: "Build a Context-Resilient Codebase Explorer",
      goal: "Keep codebase exploration resilient to context degradation.",
      build: "Persist findings to scratchpad files, delegate to subagents for context isolation, use a structured state manifest for crash recovery, and inject summaries between phases.",
      focus: [
        "Context degradation is an attention quality problem, not a token limit problem",
        "Scratchpad files persist key findings outside the conversation context",
        "Subagent delegation for context isolation, not just parallelisation",
        "Crash recovery via structured state manifests for session resilience",
        "Summary injection between exploration phases to prevent cold-start duplication",
      ],
      criteria: [
        "Findings are persisted outside the conversation context",
        "Subagents are used for isolation, not only parallelism",
        "A state manifest enables crash recovery; cold-start duplication is avoided",
      ],
    },
    {
      num: "5.5", slug: "5.5-confidence-calibrated-review-router", level: "Advanced", time: "50 min",
      title: "Build a Confidence-Calibrated Review Router",
      goal: "Route reviews using calibrated confidence and segment-level accuracy.",
      build: "Track accuracy by document type AND field segment, calibrate thresholds on a labelled set, sample stratified (including high-confidence items), and order the queue by uncertainty.",
      focus: [
        "The aggregate metrics trap: 97% overall accuracy can hide 40% error rates on specific document types",
        "Accuracy tracking broken down by document type AND field segment",
        "Calibrate raw confidence scores using labelled validation sets to produce reliable thresholds",
        "Stratified random sampling that includes high-confidence extractions for ongoing verification",
        "Prioritise limited reviewer capacity on the highest-uncertainty items with dynamic queue ordering",
      ],
      criteria: [
        "Accuracy is tracked by document type and field segment (no aggregate trap)",
        "Thresholds are calibrated on a labelled set",
        "Sampling includes high-confidence items; the queue is ordered by uncertainty",
      ],
    },
    {
      num: "5.6", slug: "5.6-provenance-preserving-synthesis", level: "Advanced", time: "60 min",
      title: "Build a Provenance-Preserving Synthesis Pipeline",
      goal: "Preserve claim-to-source attribution through a multi-step synthesis pipeline.",
      build: "Build structured claim-source mappings (claim, source URL, document name, excerpt, date), preserve them through summarisation, annotate conflicts, use dates to tell trends from contradictions, and render by content type.",
      focus: [
        "Structured claim-source mappings with claim, source URL, document name, excerpt, and publication date",
        "Preserve attribution through multi-step synthesis without loss during summarisation",
        "Handle conflicting sources by annotating both values rather than arbitrarily selecting one",
        "Temporal awareness (publication dates) to distinguish trends from contradictions",
        "Content-appropriate rendering: tables for financial data, prose for news, lists for technical findings",
      ],
      criteria: [
        "Every claim maps to a source; attribution survives summarisation",
        "Conflicts are annotated with both values",
        "Publication dates distinguish trends from contradictions; rendering matches content type",
      ],
    },
  ],
};

const REF_SECTION = {
  1: "Domain 1 — Agentic Architecture & Orchestration",
  2: "Domain 2 — Tool Design & MCP Integration",
  3: "Domain 3 — Claude Code Configuration & Workflows",
  4: "Domain 4 — Prompt Engineering & Structured Output",
  5: "Domain 5 — Context Management & Reliability",
};

let created = 0;
let skipped = 0;

function write(path, content) {
  if (existsSync(path)) {
    skipped++;
    return;
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  created++;
  console.log("  + " + path.replace(ROOT + "/", ""));
}

function bullets(items) {
  return items.map((b) => "- " + b).join("\n");
}

function exerciseReadme(domain, ex) {
  const runPath = `exercises/${domain.dir}/${ex.slug}/index.ts`;
  const runBlock = domain.coding
    ? `## How to run\n\n\`\`\`bash\nnpm run ex -- ${runPath}\n\`\`\`\n`
    : `## How to work this one\n\nThis is a **configuration** exercise — there's no \`index.ts\`. Build your\nconfiguration inside the \`sandbox/\` folder in here (e.g. \`sandbox/.claude/\`,\n\`sandbox/CLAUDE.md\`, \`sandbox/.mcp.json\`) so you don't disturb this repo's own\nconfig. Inspect loading with the \`/memory\` command in Claude Code.\n`;

  return `# ${ex.num} — ${ex.title}

**Domain ${domain.n}: ${domain.title}** · ${ex.level} · ~${ex.time}

## Goal

${ex.goal}

## Focus areas

${bullets(ex.focus)}

## What to build

${ex.build}

## Success criteria

${ex.criteria.map((c) => "- [ ] " + c).join("\n")}

${runBlock}
## References

See [docs/references.md](../../../docs/references.md) → **${REF_SECTION[domain.n]}**.
The exercise source: <https://claudecertificationguide.com/learn/exercises/${domain.dir.replace(/^domain-\d+-/, domain.n + "-")}>

---

> Working with an AI agent? Per [CLAUDE.md](../../../CLAUDE.md) it should **coach
> and scaffold, not hand you the finished solution** unless you explicitly ask.
> When you're done, fill in [NOTES.md](NOTES.md) and tick the box in
> [PROGRESS.md](../../../PROGRESS.md).
`;
}

function notes(ex) {
  return `# Notes — ${ex.num} ${ex.title}

_Your reflection space. Keep it short and honest._

## Plan / approach

-

## What I tried

-

## What I learned

-

## Gotchas & open questions

-

## Status

todo  <!-- todo | in progress | done | revisit -->
`;
}

function indexStub(domain, ex) {
  const runPath = `exercises/${domain.dir}/${ex.slug}/index.ts`;
  return `/**
 * Exercise ${ex.num} — ${ex.title}
 * ${domain.title} · ${ex.level} · ~${ex.time}
 *
 * Goal: ${ex.goal}
 *
 * See ./README.md for focus areas, success criteria, and doc links.
 * Run:  npm run ex -- ${runPath}
 *
 * This is a starter stub — build your own solution. Your AI agent should coach
 * and scaffold, not hand you the answer (see /CLAUDE.md).
 */
import "dotenv/config";
import { getClient, DEFAULT_MODEL, textOf } from "../../../src/lib/client";

async function main(): Promise<void> {
  const client = getClient();
  void client; // TODO: use the client to build your solution

  // Example call — uncomment to sanity-check your setup, then build the real thing:
  // const res = await client.messages.create({
  //   model: DEFAULT_MODEL,
  //   max_tokens: 256,
  //   messages: [{ role: "user", content: "Hello, Claude" }],
  // });
  // console.log(textOf(res));

  console.log("TODO: implement Exercise ${ex.num} — ${ex.title}. See ./README.md");
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
`;
}

function domainReadme(domain) {
  const list = EXERCISES[domain.n]
    .map((ex) => `- [\`${ex.num}\`](${ex.slug}/) — ${ex.title} _(${ex.level}, ~${ex.time})_`)
    .join("\n");
  return `# Domain ${domain.n} — ${domain.title}

${EXERCISES[domain.n].length} build exercises.${
    domain.coding
      ? " These are **TypeScript coding** exercises — build in each folder's `index.ts`."
      : " These are **Claude Code configuration** exercises — practise in each folder's `sandbox/`."
  }

${list}

See the top-level [README](../../README.md) for setup and [PROGRESS.md](../../PROGRESS.md) to track completion.
`;
}

console.log("Scaffolding exercises (existing files are left untouched)...\n");

for (const domain of DOMAINS) {
  write(join(ROOT, "exercises", domain.dir, "README.md"), domainReadme(domain));
  for (const ex of EXERCISES[domain.n]) {
    const base = join(ROOT, "exercises", domain.dir, ex.slug);
    write(join(base, "README.md"), exerciseReadme(domain, ex));
    write(join(base, "NOTES.md"), notes(ex));
    if (domain.coding) {
      write(join(base, "index.ts"), indexStub(domain, ex));
    } else {
      write(
        join(base, "sandbox", ".gitkeep"),
        "# Build your configuration for this exercise in here.\n",
      );
    }
  }
}

console.log(`\nDone. ${created} file(s) created, ${skipped} left untouched.`);
