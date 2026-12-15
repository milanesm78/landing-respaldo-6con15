---
phase: "01"
slug: "landing-publicada-con-whatsapp"
# status lifecycle: draft (seeded by plan-phase) → validated (set by validate-phase §6)
# audit-milestone §5.5 distinguishes NOT-VALIDATED (draft) from PARTIAL (validated + nyquist_compliant: false) (#2117)
status: draft
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-15"
---

# Phase 01 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.
> Source: `01-RESEARCH.md` § Validation Architecture.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | `node:test` (Node 22 built-in) + `playwright-core@1.63.0` + `@axe-core/playwright@4.14.1` |
| **Config file** | none — scripts in `package.json`; Wave 0 installs |
| **Quick run command** | `npm run build && npm run test:unit` |
| **Full suite command** | `npm run verify` (build + unit + e2e); deployed: `BASE_URL=<url> npm run verify:url` |
| **Estimated runtime** | ~60 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run build && npm run test:unit`
- **After every plan wave:** Run `npm run verify`
- **Before `/gsd-verify-work`:** `npm run verify` green locally, then `BASE_URL=<deployed> npm run verify:url` green
- **Max feedback latency:** 60 seconds

---

## Per-Task Verification Map

Filled in by the planner/executor per task. Requirement-level map from research:

| Requirement | Behavior | Test Type | Automated Command | File Exists | Status |
|-------------|----------|-----------|-------------------|-------------|--------|
| CONV-01 | Hero CTA inside first viewport (360x640, 390x844), href wa.me/5355054254 | e2e | `node --test --test-name-pattern="CONV-01" tests/landing.test.mjs` | ❌ W0 (copy prototype) | ⬜ pending |
| CONV-02 | Prefilled text + `Ref: web-…`, <= 140 chars, distinct refs | unit + e2e | `node --test tests/whatsapp.test.mjs` | ❌ W0 (copy prototype) | ⬜ pending |
| CONV-03 | Sticky bar hidden at scroll 0, pinned after hero, never covers number/footer | e2e | `--test-name-pattern="CONV-03"` | ❌ W0 (copy prototype) | ⬜ pending |
| CONV-04 | One `+53 5505 4254` as text next to official-number notice, no `tel:` | e2e + grep | `--test-name-pattern="CONV-04"` | ❌ W0 (new) | ⬜ pending |
| CONV-05 | JS disabled: links work, 0 `<script>` | e2e | `--test-name-pattern="CONV-05"` | ❌ W0 (copy prototype) | ⬜ pending |
| DEPL-01 | Deployed URL serves page with noindex + CSP; suite green | e2e on URL | `BASE_URL=<url> npm run verify:url` | ❌ W0 (needs URL from human) | ⬜ pending |
| PERF-01 | First mobile load <= 300 KB | build gate + e2e | `npm run build`; `--test-name-pattern="PERF-01"` | ❌ W0 (copy prototype) | ⬜ pending |
| PERF-02 | One origin, no external hosts, CSP present | build gate + e2e | `npm run build`; `--test-name-pattern="PERF-02"` | ❌ W0 (copy prototype) | ⬜ pending |
| PERF-03 | 0 axe violations; pixel contrast at fully-lit state; token-pair registry | e2e | `--test-name-pattern="PERF-03"` | ❌ W0 (partly new) | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `tests/landing.test.mjs` — copy from `research-prototype/tests/`; add CONV-04 adjacency, token-pair contrast (1.4.11), 13 animation-range vs UI-SPEC table, D-24 inert-button test, focus-ring visibility, bar icon present
- [ ] `tests/whatsapp.test.mjs` — copy as-is
- [ ] `scripts/serve.mjs`, `scripts/check-dist.mjs`, `scripts/charset.mjs` — copy as-is
- [ ] Framework install: `npm install -D playwright-core@1.63.0 @axe-core/playwright@4.14.1 subset-font@2.10.0 opentype.js@2.0.2` (after human-verify checkpoint on packages)

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Vercel deploy and preview URL | DEPL-01 | Sandbox cannot reach vercel.com; needs owner's account login | Owner runs `vercel login`, `vercel link`, `vercel deploy`, pastes URL back; then automated `verify:url` re-runs |
| Wordmark lockup and header/hero seam approval | CONV-01 (branding) | Visual brand judgement by owner | Owner reviews screenshot at visual checkpoint |
| WhatsApp opens on a real phone | CONV-02 | wa.me hand-off to app cannot be automated | Tap each CTA on a phone; confirm chat with +53 5505 4254 and prefilled text |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 60s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
