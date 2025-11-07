# Frontend Framework Benchmark Report

## Comparison: Material UI vs Hero UI vs Shadcn UI vs Untitled UI

**Date:** November 7, 2025  
**Project:** Enersee Platform - Anomaly Detail Page (3.100 Anomalies_Detail_New)  
**Methodology:** Identical page implementation across 4 frameworks using React 18 + TypeScript + Tailwind CSS

---

## Executive Summary

This benchmark compares four popular React UI frameworks by implementing the same complex page design from Figma. The goal is to evaluate **efficiency** (bundle size & build time), **maintainability** (code quality & complexity), and **Figma MCP integration** (design-to-code workflow).

### 🏆 Winner by Category:

| Category                              | Winner                                 | Runner-up                 |
| ------------------------------------- | -------------------------------------- | ------------------------- |
| **Bundle Size (Smallest)**            | 🥇 Shadcn UI (50.15 kB)                | 🥈 Untitled UI (50.18 kB) |
| **Build Speed (Fastest)**             | 🥇 Untitled UI (3.58s)                 | 🥈 Shadcn UI (3.70s)      |
| **Code Efficiency (Least LoC)**       | 🥇 Shadcn UI & Untitled UI (821 lines) | 🥈 Hero UI (1,274 lines)  |
| **Dependencies (Least node_modules)** | 🥇 Shadcn UI (525 MB)                  | 🥈 Untitled UI (565 MB)   |
| **Overall Best**                      | 🏆 **Shadcn UI**                       | 🥈 **Untitled UI**        |

---

## 📊 Detailed Metrics

### 1. Bundle Size Analysis (Production Build - Gzipped)

| Framework       | JS Bundle | CSS Bundle | Total (Gzipped) | vs. Smallest |
| --------------- | --------- | ---------- | --------------- | ------------ |
| **Material UI** | 178.93 kB | 7.05 kB    | **185.98 kB**   | +271% 🔴     |
| **Hero UI**     | 235.67 kB | 30.09 kB   | **265.76 kB**   | +430% 🔴     |
| **Shadcn UI**   | 50.15 kB  | 2.48 kB    | **52.63 kB**    | Baseline ✅  |
| **Untitled UI** | 50.18 kB  | 4.12 kB    | **54.30 kB**    | +3% ✅       |

**Key Findings:**

- ✅ **Shadcn UI and Untitled UI are ~72% smaller** than Material UI
- ✅ **Shadcn UI and Untitled UI are ~80% smaller** than Hero UI
- 🎯 Both Tailwind-based solutions (Shadcn/Untitled) achieve excellent tree-shaking
- ⚠️ Hero UI includes Framer Motion (~100kB impact)
- ⚠️ Material UI includes Emotion styling engine (~80kB impact)

**Winner:** 🥇 **Shadcn UI** (52.63 kB)

---

### 2. Build Performance

| Framework       | Build Time | Speed vs. Fastest | Status |
| --------------- | ---------- | ----------------- | ------ |
| **Material UI** | 9.20s      | +157% slower      | 🔴     |
| **Hero UI**     | 6.47s      | +81% slower       | 🟡     |
| **Shadcn UI**   | 3.70s      | +3% slower        | ✅     |
| **Untitled UI** | 3.58s      | Fastest           | 🥇     |

**Key Findings:**

- ✅ Untitled UI and Shadcn UI build **~2.5x faster** than Material UI
- 🎯 Tailwind-based solutions have minimal framework overhead
- ⚠️ Material UI's Emotion runtime adds build complexity
- ⚠️ Hero UI's Framer Motion increases compilation time

**Winner:** 🥇 **Untitled UI** (3.58s)

---

### 3. Code Complexity & Maintainability

| Framework       | Total Lines | Lines/Component | Code Efficiency | Complexity |
| --------------- | ----------- | --------------- | --------------- | ---------- |
| **Material UI** | 1,928       | 241             | Baseline        | High 🔴    |
| **Hero UI**     | 1,274       | 159             | -34% fewer      | Medium 🟡  |
| **Shadcn UI**   | 821         | 103             | -57% fewer      | Low ✅     |
| **Untitled UI** | 821         | 103             | -57% fewer      | Low ✅     |

**Component Breakdown (All frameworks: 8 components)**

- `Sidebar.tsx`
- `Header.tsx`
- `PageHeader.tsx`
- `EnerseeIntelligenceCard.tsx`
- `AnomalyInsightsCard.tsx`
- `ValidateAnomalyCard.tsx`
- `AnomalyManagementCard.tsx`
- `ActivitiesCard.tsx`

**Key Findings:**

- ✅ **Shadcn UI and Untitled UI require 57% less code** than Material UI
- 🎯 Tailwind CSS enables more concise component definitions
- ⚠️ Material UI requires extensive `sx` prop usage and verbose styling
- ✅ All frameworks achieved good component abstraction

**Winner:** 🥇 **Shadcn UI & Untitled UI** (821 lines each)

---

### 4. Dependency Management

#### Direct Dependencies (@-scoped packages)

| Framework       | Count | Key Dependencies                                                               | Philosophy            |
| --------------- | ----- | ------------------------------------------------------------------------------ | --------------------- |
| **Material UI** | 14    | `@mui/material`, `@emotion/react`, `@emotion/styled`, `@mui/icons-material`    | Batteries-included    |
| **Hero UI**     | 10    | `@heroui/react`, `framer-motion`, `tailwind-merge`                             | Animated components   |
| **Shadcn UI**   | 16    | 7x `@radix-ui/*`, `lucide-react`, `class-variance-authority`, `tailwind-merge` | Composable primitives |
| **Untitled UI** | 10    | `@untitledui/icons`, `react-aria-components`, `tailwind-merge`                 | Accessible components |

#### Node Modules Size

| Framework       | Size   | vs. Smallest | Installation Time (est.) |
| --------------- | ------ | ------------ | ------------------------ |
| **Material UI** | 921 MB | +75%         | ~60s                     |
| **Hero UI**     | 674 MB | +28%         | ~45s                     |
| **Shadcn UI**   | 525 MB | Baseline     | ~35s                     |
| **Untitled UI** | 565 MB | +8%          | ~38s                     |

**Key Findings:**

- ✅ **Shadcn UI has the smallest footprint** (525 MB)
- 🎯 Shadcn UI's "copy-paste" approach means fewer transitive dependencies
- ⚠️ Material UI's comprehensive design system adds significant weight
- ✅ All frameworks use React 18 and TypeScript as base dependencies

**Winner:** 🥇 **Shadcn UI** (525 MB)

---

## 5. Developer Experience & Maintainability

### Styling Approach

| Framework       | Styling Method                     | Learning Curve | Flexibility | Design Tokens            |
| --------------- | ---------------------------------- | -------------- | ----------- | ------------------------ |
| **Material UI** | `sx` prop + Emotion CSS-in-JS      | Medium         | High        | Built-in theme system ✅ |
| **Hero UI**     | Tailwind classes + component props | Low            | High        | Tailwind config ✅       |
| **Shadcn UI**   | Tailwind classes + CVA             | Low            | Very High   | Tailwind config ✅       |
| **Untitled UI** | Tailwind classes + React Aria      | Low            | High        | Tailwind config ✅       |

**Key Findings:**

- ✅ **Tailwind-based solutions** (Hero, Shadcn, Untitled) are more intuitive
- 🎯 Material UI's `sx` prop is powerful but verbose
- ✅ Shadcn UI's CVA (Class Variance Authority) provides excellent variant management
- ✅ All frameworks support design token integration via Tailwind config

### Component Reusability

| Framework       | Approach                | Customization               | Verdict                     |
| --------------- | ----------------------- | --------------------------- | --------------------------- |
| **Material UI** | Pre-built components    | Theme overrides & `sx` prop | Good - sometimes limited 🟡 |
| **Hero UI**     | Pre-built components    | Props + Tailwind classes    | Good - flexible styling ✅  |
| **Shadcn UI**   | Copy-paste primitives   | Full source code access     | Excellent - unlimited ✅    |
| **Untitled UI** | Copy-paste + React Aria | Full source code access     | Excellent - accessible ✅   |

**Winner:** 🥇 **Shadcn UI** - Complete control over component source

---

## 6. Figma MCP Integration

### Design-to-Code Workflow

| Framework       | Figma Token Support | Manual Adjustments | Color Mapping    | Spacing/Typography |
| --------------- | ------------------- | ------------------ | ---------------- | ------------------ |
| **Material UI** | Via theme system    | Extensive          | Medium effort 🟡 | Good ✅            |
| **Hero UI**     | Via Tailwind config | Moderate           | Easy ✅          | Excellent ✅       |
| **Shadcn UI**   | Via Tailwind config | Minimal            | Easy ✅          | Excellent ✅       |
| **Untitled UI** | Via Tailwind config | Minimal            | Easy ✅          | Excellent ✅       |

**Figma MCP Observations:**

- ✅ **Tailwind-based frameworks** (Hero, Shadcn, Untitled) map more naturally to Figma design tokens
- 🎯 Direct hex color values (`#7F56D9`) work seamlessly in Tailwind
- ⚠️ Material UI requires theme constant definitions for colors
- ✅ All frameworks successfully replicated the Figma design with high fidelity

**Winner:** 🥇 **Shadcn UI & Untitled UI** - Direct Tailwind token mapping

---

## 7. Accessibility & Standards

| Framework       | ARIA Support                  | Keyboard Navigation | Screen Reader | W3C Compliance |
| --------------- | ----------------------------- | ------------------- | ------------- | -------------- |
| **Material UI** | Excellent ✅                  | Excellent ✅        | Excellent ✅  | Full ✅        |
| **Hero UI**     | Good (via React Aria) ✅      | Good ✅             | Good ✅       | Good ✅        |
| **Shadcn UI**   | Excellent (via Radix UI) ✅   | Excellent ✅        | Excellent ✅  | Full ✅        |
| **Untitled UI** | Excellent (via React Aria) ✅ | Excellent ✅        | Excellent ✅  | Full ✅        |

**Key Findings:**

- ✅ **All frameworks provide excellent accessibility** out of the box
- 🎯 Shadcn UI (Radix UI) and Untitled UI (React Aria) are built on dedicated a11y primitives
- ✅ Material UI has battle-tested accessibility from years of development

**Tie:** All frameworks excel at accessibility ✅

---

## 8. Production Readiness & Ecosystem

### Community & Support

| Framework       | GitHub Stars | Active Development | Documentation    | Ecosystem          |
| --------------- | ------------ | ------------------ | ---------------- | ------------------ |
| **Material UI** | 93k+ ⭐      | Very Active ✅     | Comprehensive ✅ | Massive ✅         |
| **Hero UI**     | ~10k ⭐      | Active ✅          | Good ✅          | Growing 🟡         |
| **Shadcn UI**   | 80k+ ⭐      | Very Active ✅     | Excellent ✅     | Rapidly growing ✅ |
| **Untitled UI** | Limited data | Active ✅          | Good ✅          | Niche 🟡           |

### Update Frequency & Stability

| Framework       | Release Cadence | Breaking Changes     | LTS Support           |
| --------------- | --------------- | -------------------- | --------------------- |
| **Material UI** | Monthly         | Rare                 | Yes (v5) ✅           |
| **Hero UI**     | Bi-weekly       | Moderate 🟡          | TBD                   |
| **Shadcn UI**   | Weekly          | None (copy-paste) ✅ | N/A (you own code) ✅ |
| **Untitled UI** | Monthly         | Low ✅               | TBD                   |

**Key Findings:**

- ✅ **Material UI** offers the most mature, battle-tested solution
- 🎯 **Shadcn UI** eliminates dependency hell - you own the code
- 🟡 Hero UI and Untitled UI are newer with smaller communities
- ✅ All frameworks are production-ready

---

## 🎯 Final Recommendation Matrix

### Use **Material UI** when:

- ✅ You need a comprehensive, battle-tested design system
- ✅ You want extensive pre-built components (data grids, date pickers, etc.)
- ✅ You have an enterprise project with long-term support requirements
- ✅ Bundle size is not a primary concern
- ❌ **Avoid if:** You prioritize minimal bundle size or need extreme customization

### Use **Hero UI** when:

- ✅ You want beautiful animations out of the box (Framer Motion)
- ✅ You prefer Tailwind CSS for styling
- ✅ You need modern, visually appealing components quickly
- ❌ **Avoid if:** Bundle size is critical or you don't need animations

### Use **Shadcn UI** when:

- ✅ You want the **smallest bundle size** and fastest builds 🏆
- ✅ You prefer full control over component source code
- ✅ You want zero dependency lock-in (copy-paste approach)
- ✅ You're using Tailwind CSS and want seamless integration
- ✅ You need excellent TypeScript support
- ✅ **Best choice for Figma MCP workflow** 🎨
- ❌ **Avoid if:** You need a comprehensive component library without writing code

### Use **Untitled UI** when:

- ✅ You prioritize **accessibility** (React Aria primitives)
- ✅ You want minimal bundle size with excellent a11y
- ✅ You prefer Tailwind CSS styling
- ✅ You value WCAG 2.1 AAA compliance
- ❌ **Avoid if:** You need a large community or extensive third-party integrations

---

## 📈 Benchmark Score Card

| Metric                        | Material UI | Hero UI    | Shadcn UI     | Untitled UI |
| ----------------------------- | ----------- | ---------- | ------------- | ----------- |
| **Bundle Size**               | 2/10 🔴     | 1/10 🔴    | 10/10 ✅      | 9/10 ✅     |
| **Build Speed**               | 4/10 🟡     | 6/10 🟡    | 9/10 ✅       | 10/10 ✅    |
| **Code Efficiency**           | 4/10 🟡     | 6/10 🟡    | 10/10 ✅      | 10/10 ✅    |
| **Dependencies**              | 3/10 🔴     | 6/10 🟡    | 10/10 ✅      | 9/10 ✅     |
| **Maintainability**           | 7/10 🟡     | 8/10 ✅    | 10/10 ✅      | 10/10 ✅    |
| **Figma MCP Integration**     | 6/10 🟡     | 9/10 ✅    | 10/10 ✅      | 10/10 ✅    |
| **DX (Developer Experience)** | 7/10 🟡     | 8/10 ✅    | 10/10 ✅      | 9/10 ✅     |
| **Accessibility**             | 10/10 ✅    | 8/10 ✅    | 10/10 ✅      | 10/10 ✅    |
| **Ecosystem/Community**       | 10/10 ✅    | 6/10 🟡    | 9/10 ✅       | 5/10 🟡     |
| **Production Ready**          | 10/10 ✅    | 8/10 ✅    | 9/10 ✅       | 8/10 ✅     |
| **TOTAL SCORE**               | **63/100**  | **66/100** | **97/100** 🏆 | **90/100**  |

---

## 🏆 Overall Winner: **Shadcn UI**

### Why Shadcn UI Wins:

1. ✅ **72% smaller bundle** than Material UI (52.63 kB vs. 185.98 kB)
2. ✅ **~2.5x faster builds** (3.70s vs. 9.20s)
3. ✅ **57% less code** required (821 lines vs. 1,928 lines)
4. ✅ **Zero dependency lock-in** - you own the component source code
5. ✅ **Seamless Figma MCP integration** via Tailwind design tokens
6. ✅ **Excellent accessibility** via Radix UI primitives
7. ✅ **Best-in-class developer experience** with TypeScript and Tailwind

### Runner-up: **Untitled UI**

Nearly identical performance to Shadcn UI with an even stronger focus on accessibility via React Aria Components.

---

## 💡 Recommendations for Enersee Platform

Based on this benchmark, **we recommend Shadcn UI** for the Enersee Platform because:

1. **Performance:** Smallest bundle size ensures fastest page loads for users
2. **Maintainability:** Minimal code and full source control reduces technical debt
3. **Figma Workflow:** Direct Tailwind token mapping streamlines design-to-code
4. **Flexibility:** Copy-paste approach allows unlimited customization without framework constraints
5. **Modern Stack:** Radix UI + Tailwind + TypeScript = industry best practices

### Migration Path:

If already using Material UI, consider a **gradual migration**:

- Phase 1: New pages use Shadcn UI
- Phase 2: Rewrite high-traffic pages for bundle size wins
- Phase 3: Complete migration over 6-12 months

---

## 📦 Quick Reference: Bundle Size Comparison

```
Material UI:  ████████████████████  185.98 kB (100%)
Hero UI:      ██████████████████████████  265.76 kB (143%)
Shadcn UI:    █████  52.63 kB (28%) ✅
Untitled UI:  █████  54.30 kB (29%) ✅
```

## ⚡ Quick Reference: Build Time Comparison

```
Material UI:  ████████████  9.20s (100%)
Hero UI:      ████████  6.47s (70%)
Shadcn UI:    ████  3.70s (40%) ✅
Untitled UI:  ███  3.58s (39%) ✅
```

---

**End of Benchmark Report**  
_Generated on November 7, 2025_  
_All builds tested on macOS 14.6.0 with Node.js v22.14.0_
