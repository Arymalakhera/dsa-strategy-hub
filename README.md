# DSA Strategy Hub — Socratic AI DSA Mentor

An AI-powered Data Structures & Algorithms interview preparation platform built around **Socratic pedagogy** instead of passive answer-dumping. The platform combines a **5-stage Socratic LLM tutoring pipeline**, a **fault-tolerant multi-model Circuit Breaker**, and a **3-tier hybrid caching engine** with a structured roadmap, adaptive study planner, spaced repetition, and timed Mock Online Assessments (OAs).

---

## GenAI & LLM Engineering Architecture

Instead of sending every user query straight to an LLM and leaking full code solutions, requests flow through a **cost-aware, fault-tolerant inference pipeline**:

```mermaid
flowchart TD
    UI["Client UI (FloatingMentorBot / SocraticChatModal)"] --> T1["Tier 1: Client Hot Cache (In-Memory + localStorage, max 300 entries)"]
    T1 -->|Hit| Resp["Instant Zero-Latency Response"]
    T1 -->|Miss| T2["Tier 2: Zero-Credit Intent Router (getZeroCreditResponse)"]
    T2 -->|"Matched standard query"| Resp
    T2 -->|Miss| API["POST /api/chat/socratic"]
    API --> RL["Per-IP Sliding-Window Rate Limiter (12 req/min)"]
    RL --> T3["Tier 3: Server LRU Cache (500 entries, 24h TTL)"]
    T3 -->|Hit| Resp
    T3 -->|Miss| CB{"ModelCircuitBreaker (CLOSED / OPEN / HALF-OPEN)"}
    CB -->|"CLOSED or HALF-OPEN probe"| G25["Gemini 2.5 Flash"]
    G25 -->|"Success"| Cache["Update Server LRU + Client Cache"]
    G25 -->|"429 / 503 / Error"| GFB["Gemini 2.0 Flash -> Gemini 1.5 Flash Latest"]
    CB -->|"OPEN (5 failures / 30s, 60s cooldown)"| GFB
    GFB -->|Error| OAI["OpenAI gpt-4o-mini Fallback"]
    OAI -->|Error| OFB["Deterministic Offline Socratic Template"]
```

### Key AI Engineering Highlights

1. **5-Stage Socratic Prompt Pipeline** ([`src/app/api/chat/socratic/route.ts`](src/app/api/chat/socratic/route.ts), [`src/types/index.ts`](src/types/index.ts))
   - Stage-indexed system prompts progressively guide the learner without spoiling the full solution:
     - **Stage 0 — Problem Understanding:** Clarifies constraints, input/output formats, and edge cases.
     - **Stage 1 — Directional Nudge:** Nudges toward structural properties and algorithmic patterns.
     - **Stage 2 — Brute Force Approach:** Guides baseline formulation and Time/Space analysis.
     - **Stage 3 — Optimal Strategy:** Directs toward optimal data structures (e.g., HashMap, Two Pointers, Monotonic Stack) with partial 3–6 line skeletons.
     - **Stage 4 — Code Debug & Review:** Reviews the user's submitted code for boundary bugs, off-by-one errors, and missing conditions.
   - Enforces a strict 3-part response contract (**Core Insight & Intuition**, **3–6 Line Code & Pseudocode Snippet**, **Socratic Next Step**) at low generation temperature (`0.4`–`0.5`).

2. **Resilient Multi-Model Routing & Circuit Breaker** ([`src/lib/circuitBreaker.ts`](src/lib/circuitBreaker.ts))
   - Custom `ModelCircuitBreaker` state machine (`CLOSED` → `OPEN` → `HALF-OPEN`) with configurable failure threshold (default `5` failures within a `30s` window) and `60s` cooldown before probing recovery.
   - Cascading failover across Google Gemini models (`gemini-2.5-flash` → `gemini-2.0-flash` → `gemini-1.5-flash-latest`), secondary fallback to OpenAI (`gpt-4o-mini`), and a deterministic offline Socratic template fallback.

3. **3-Tier Hybrid Caching & Rate Limiting** ([`src/services/socraticService.js`](src/services/socraticService.js), [`src/app/api/chat/socratic/route.ts`](src/app/api/chat/socratic/route.ts))
   - **Client Hot Cache:** In-memory + `localStorage` cache (capped at 300 entries) keyed by problem ID, stage, normalized query, and code prefix.
   - **Zero-Credit Knowledge Router:** Deterministic matcher serving intuition, HashMap feasibility, target complexity, edge cases, pseudocode skeletons, Two Pointers/Sliding Window applicability, and dry-run traces directly from curated metadata at zero token cost.
   - **Server LRU Cache & Rate Limiter:** 500-entry, 24-hour TTL in-memory LRU cache combined with a per-IP sliding-window rate limiter (`12` requests/minute).

4. **Conversation Turn Normalization** ([`src/app/api/chat/socratic/route.ts`](src/app/api/chat/socratic/route.ts))
   - Applies sliding-window context trimming (`slice(-10)` for Gemini, `slice(-8)` for OpenAI) and merges consecutive same-role turns to guarantee strict alternating `user` / `model` message sequences required by the Gemini API.

---

## Core Platform Features

1. **Curated Problem Bank & Sequenced Roadmap**
   - **324 curated DSA problems** across **16 topic categories** (and a 14-stage sequenced roadmap order) with multi-language solutions (**Java, Python, C++, JavaScript**) and company tags (*Amazon, Microsoft, Flipkart, Adobe, TCS, Infosys, Wipro*).
   - Filter by Difficulty (`Easy` / `Medium` / `Hard`), Priority (`Must` / `Good` / `Bonus`), Company, and Status, plus **Must-Only Mode**.
2. **4-Stage Hint Ladder & Interactive Floating Mentor Bot**
   - Sequential hints (Pattern → One-line Idea → Pseudocode → Full Solution + Big-O analysis) with a floating Lottie-animated mentor bot and per-problem code editor persistence.
3. **Adaptive Personalized Study Planner** ([`src/utils/plannerScheduler.js`](src/utils/plannerScheduler.js), [`src/lib/roadmapGenerator.ts`](src/lib/roadmapGenerator.ts))
   - Builds a week-by-week calendar from start date, target deadline, hours/day, and target companies, gracefully compressing lower-priority topics while preserving high-yield topics (*Trees*, *Dynamic Programming*).
4. **Automated Spaced Revision Engine & Mistake Journal** ([`src/services/storageService.js`](src/services/storageService.js))
   - Problems marked **"Struggled"** are scheduled at **+1 day → +7 days → +30 days** intervals (resetting to +1 day on failure), paired with categorized mistake tracking and JSON export/import.
5. **Rule-Based Pattern Matcher & Constraint → Complexity Guide** ([`src/utils/patternMatcher.js`](src/utils/patternMatcher.js))
   - Maps interactive problem clue chips to top-3 candidate algorithmic patterns with justifications and connects input constraint bounds ($N \le 10$ to $N \le 10^9$) to feasible Big-O complexities.
6. **40-Minute Mock OA Simulator & Hint-Weighted Scoring** ([`src/pages/MockOAPage.jsx`](src/pages/MockOAPage.jsx), [`src/lib/scoringEngine.ts`](src/lib/scoringEngine.ts))
   - Timed company-filtered OA simulations with a scratchpad, historical logs, daily streaks, badges, and hint-stage point multipliers (`1.5x` for 0 hints down to `0.4x` at stage 4).
7. **Hybrid Cloud + Offline-First Persistence**
   - Instant `localStorage` hot caching with optional Firebase Authentication and Cloud Firestore synchronization ([`src/lib/firebase.ts`](src/lib/firebase.ts), [`src/lib/problemBankCache.ts`](src/lib/problemBankCache.ts)).

---

## Tech Stack

- **AI & LLM Infrastructure:** Google Gemini SDK (`@google/generative-ai`: `gemini-2.5-flash`, `gemini-2.0-flash`, `gemini-1.5-flash-latest`), OpenAI SDK (`openai`: `gpt-4o-mini`), Multi-Stage System Prompting, Custom Circuit Breaker, 3-Tier LRU & Zero-Token Caching
- **Frontend:** React 19, TypeScript & JavaScript, Vite 8, Next.js App Router, React Router v7, Tailwind CSS v4, Framer Motion, Lottie (`lottie-web`), Lucide React
- **Backend & Persistence:** Next.js API Route Handlers (`/api/chat/socratic`), Firebase Auth & Cloud Firestore (`firebase`, `firebase-admin`), LocalStorage Caching Layer
- **Deployment:** Vercel / Netlify

---

## Getting Started

### Prerequisites
- Node.js (v18 or higher; v20 recommended)
- npm

### Setup Steps
```bash
# 1. Install dependencies
npm install

# 2. Configure optional AI & Firebase environment variables in .env.local
# GEMINI_API_KEY=your_gemini_key
# OPENAI_API_KEY=your_openai_key

# 3. Start development server
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

---

## Folder Structure Overview

```text
├── src/
│   ├── app/
│   │   ├── api/chat/socratic/route.ts   # Socratic AI endpoint (rate limiter, LRU cache, Gemini/OpenAI failover)
│   │   ├── layout.tsx & page.tsx        # Next.js App Router entry & gamified dashboard
│   ├── components/
│   │   ├── FloatingMentorBot.jsx        # Floating Lottie AI mentor widget with instant zero-credit Q&A
│   │   ├── SocraticChatModal.tsx        # Stateful 5-stage Socratic chat & per-problem code reviewer
│   │   ├── HintLadderDrawer.jsx         # 4-stage hint ladder with multi-language code & copy
│   │   ├── ProblemCard.jsx              # Problem cards, filters, and status pills
│   │   └── ...                          # Navbar, Sidebar, MockTimer, StruggleModal, Badges, Leaderboard
│   ├── data/
│   │   ├── problems.js / problems.json  # 324 curated DSA problems with hints & company tags
│   │   ├── topics.js / topics.json      # Topic metadata, base weights & core patterns
│   │   ├── multiLanguageSolutions.js    # Java, Python, C++, and JavaScript solutions
│   │   ├── patternHelperRules.js        # Clue-chip inference rules
│   │   └── complexityRules.js           # Input constraint to Big-O matrix
│   ├── lib/
│   │   ├── circuitBreaker.ts            # CLOSED / OPEN / HALF-OPEN AI model circuit breaker
│   │   ├── problemBankCache.ts          # 24h localStorage + Firestore problem bank loader
│   │   ├── roadmapGenerator.ts          # Personalized topic-sequenced roadmap builder
│   │   ├── scoringEngine.ts             # Hint-weighted scoring, rank & streak engine
│   │   └── firebase.ts                  # Firebase Auth & Firestore setup
│   ├── pages/                           # Dashboard, Roadmap, TopicDetail, StudyPlanner, Revision, PatternHelper, ComplexityGuide, Templates, MockOA, Resources
│   ├── services/
│   │   ├── socraticService.js           # 3-tier AI query dispatcher & zero-credit knowledge responder
│   │   └── storageService.js            # Offline-first localStorage + Firestore sync & spaced repetition
│   └── utils/
│       ├── plannerScheduler.js          # Adaptive deadline-aware study scheduler
│       └── patternMatcher.js            # Rule-based pattern inference engine
```

---

## Extending the Content

### Adding a New Problem
Append an entry in `src/data/problems.js` (or `src/data/problems.json`) with `id`, `lcNumber`, `title`, `topicId`, `difficulty`, `pattern`, `tag`, `companyTags`, `link`, and `hints` (`hint1`–`hint4`).

### Adding a New Topic
Add a topic entry in `src/data/topics.js` with `id`, `name`, `order`, `importance`, `baseWeightDays`, `shortSummary`, `patterns`, and `icon`—the roadmap, filters, and adaptive planner integrate it automatically.
