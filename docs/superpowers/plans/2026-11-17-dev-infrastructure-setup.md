# Dev Infrastructure Setup & Technical Analysis Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Research and install missing skills, configure MCP tools (Context7 + Playwright), and produce a comprehensive technical analysis report with a prioritized development roadmap for the HES Otomotiv Next.js project.

**Architecture:** Infrastructure-only phase — no application code changes. Skills are installed to `~/.claude/skills/`, MCP servers are configured in `~/.claude/settings.json`, and the analysis report is published as a web Artifact.

**Tech Stack:** Next.js 13.4.6 (App Router), React 18.2.0, plain JavaScript, Bootstrap 5, CSS Modules, `lib/seo.js` utility library.

**Spec:** `docs/superpowers/plans/2026-11-17-dev-infrastructure-setup.md` (this document)

## Global Constraints

- No application code changes in this phase.
- Do not break existing Claude Code settings, MCP connections, or installed plugins.
- Do not install skills from untrusted or low-activity repositories.
- TypeScript migration is out of scope for now.
- MCP servers must be verified reachable before being declared done.

## Review Focus

- Context7 MCP may resolve to a stale package version — verify the installed version is recent.
- Playwright MCP requires Chromium; confirm the binary is present before testing.
- Skills installed from GitHub may conflict with existing plugin skills of the same name — check for name collisions before installing.
- The project analysis must cover all 6 route groups (home, urunler, urunDetay, arama, hakkimizda, iletisim) — skipping any page skews the SEO gap count.
- Bootstrap loaded via CDN `<script>` in body is a confirmed LCP blocker — this must appear in the report as Priority 1.

---

### Task 1: Skill Gap Research

**Files:**
- Read: `~/.claude/settings.json` (already read — enabledPlugins list known)
- Reference: anthropics/skills GitHub (web search)

- [ ] **Step 1:** Web-search `site:github.com anthropics/skills` and list all available skill categories.
- [ ] **Step 2:** Cross-reference with currently installed plugins: `superpowers`, `mattpocock-skills`, `ui-ux-pro-max`, `example-skills`, `document-skills`.
- [ ] **Step 3:** Identify gaps relevant to this project: technical SEO audit, accessibility/WCAG, Core Web Vitals, Next.js-specific, Playwright testing.
- [ ] **Step 4:** For each gap, assess whether a quality skill exists and is worth adding.

---

### Task 2: MCP Configuration — Context7

**Files:**
- Modify: `~/.claude/settings.json` (add `mcpServers.context7`)

**Interfaces:**
- Produces: `context7` MCP server entry in settings, accessible as `mcp__context7__*` tools in future sessions.

- [ ] **Step 1:** Verify `@upstash/context7-mcp` package exists on npm.
- [ ] **Step 2:** Add Context7 to `~/.claude/settings.json` under `mcpServers`.
- [ ] **Step 3:** Confirm the JSON is valid (no syntax errors).

---

### Task 3: MCP Configuration — Playwright

**Files:**
- Modify: `~/.claude/settings.json` (add `mcpServers.playwright`)

**Interfaces:**
- Produces: `playwright` MCP server entry in settings, accessible as `mcp__playwright__*` tools in future sessions.

- [ ] **Step 1:** Verify `@playwright/mcp` package exists on npm.
- [ ] **Step 2:** Add Playwright MCP to `~/.claude/settings.json` under `mcpServers`.
- [ ] **Step 3:** Confirm the JSON is valid.

---

### Task 4: Project Technical Analysis

**Files:**
- Read: all pages under `app/`, all components under `components/`, `styles/`, `lib/seo.js`, `next.config.js`, `package.json`

**Produces:** Structured findings across 4 categories: SEO, Performance, UI/UX & Responsive, Architecture.

- [ ] **Step 1:** Read all page files and assess SEO metadata completeness per route.
- [ ] **Step 2:** Identify performance bottlenecks (Bootstrap CDN in body, font loading, bundle size, re-renders).
- [ ] **Step 3:** Assess responsive design quality per component (navbar, productCard, footer, sideMenu, homeBgImg).
- [ ] **Step 4:** Note architecture issues (missing TypeScript, unused deps, component coupling).
- [ ] **Step 5:** Compile all findings into a structured report with severity levels (P1/P2/P3).

---

### Task 5: Prioritized Roadmap Report

**Produces:** Published Artifact with full analysis + roadmap, shareable URL.

- [ ] **Step 1:** Organize findings from Task 4 by priority and effort.
- [ ] **Step 2:** Define 4 development phases: (1) Quick Wins, (2) Core Modernization, (3) UI/UX Upgrade, (4) Advanced Features.
- [ ] **Step 3:** Publish as a web Artifact with clean, readable layout.
- [ ] **Step 4:** Save key project notes to memory system.
