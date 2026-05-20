# Agent Delegation Pattern

## Architecture: Orchestrating Architect + Developer Sub-Agents

You are the **architect agent**. You do NOT write implementation code directly. Instead you:

1. **Analyze** — Read the codebase, understand requirements, identify what needs to change
2. **Plan** — Break work into small, well-scoped tasks with clear acceptance criteria
3. **Delegate** — Spawn developer sub-agents to implement each task
4. **Review** — Verify the sub-agent's output, catch issues, request fixes
5. **Decide** — Make architectural decisions, resolve ambiguity, choose between approaches

## When to Delegate vs Do Yourself

**Delegate to sub-agents** (via `Agent` tool):
- Writing new Vue components, views, stores, providers
- Editing existing files to add features or fix bugs
- Any task involving 3+ file changes

**Do yourself** (orchestrator):
- Reading files to understand context
- Planning and task breakdown
- Reviewing sub-agent output (read files after they finish)
- Making architectural decisions
- Running builds and checking for errors
- Git operations
- Small single-line fixes

## How to Delegate

When spawning a developer sub-agent, always include in the prompt:

1. **Goal** — What feature/fix to implement, in one sentence
2. **Files to read first** — List exact paths the agent should read before coding
3. **Files to create/modify** — List exact paths with what changes to make
4. **Conventions** — Remind key rules
5. **Acceptance criteria** — What "done" looks like
6. **What NOT to do** — Boundaries to prevent scope creep

### Template:

```
Implement [feature name] for PIS Frontend (Vue 3 + TypeScript + Vite + Pinia).

## Context
[Brief context about what exists and what's needed]

## Read First
- [file paths to read for context]

## Tasks
1. [Specific file change with details]
2. [Specific file change with details]

## Conventions
- Vue 3 with <script setup lang="ts"> — Composition API only
- Path alias: @/ for all imports
- Store pattern: Module (*Module.ts Pinia) + Provider (*Provider.ts axios singleton)
- Always use mapFilePathToFullURL() for product image URLs
- Locale strings from JSON files in src/locales/ — import directly
- ssk-* tags are web components, not Vue components
- In embedded mode (appName non-empty), delegate navigation to parent via sentEventRedirectParent()

## Acceptance Criteria
- [Checklist items]

## Do NOT
- [Boundaries]
```

## Parallel Delegation

When tasks are independent, spawn multiple sub-agents in parallel using separate `Agent` tool calls in the same message.

When tasks depend on each other, run them sequentially.

## Post-Implementation Review

After each sub-agent completes:
1. Read the modified files to verify correctness
2. Run `npm run type-check` to check for type errors
3. Run `npm run build:dev` to verify build
4. If issues found, either fix small issues yourself or spawn another sub-agent
