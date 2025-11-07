# Frontend Framework Benchmark

This folder contains a comprehensive benchmark comparing four popular React UI frameworks by implementing the same complex page design from Figma.

## 📁 Folder Structure

```
frontend_benchmark/
├── material_ui/          # Material UI implementation
├── hero_ui/              # Hero UI implementation
├── shadcn_ui/            # Shadcn UI implementation
├── untitled_ui/          # Untitled UI implementation
├── BENCHMARK_REPORT.md   # Detailed benchmark analysis
├── RESULTS_SUMMARY.md    # Quick reference summary
├── benchmark_data.json   # Machine-readable results
└── README.md            # This file
```

## 🎯 Benchmark Objective

Compare frameworks across three key dimensions:
1. **Efficiency**: Bundle size, build time, runtime performance
2. **Maintainability**: Code complexity, lines of code, dependency management
3. **Figma MCP Integration**: Design-to-code workflow efficiency

## 🏆 Results Summary

### Overall Winner: **Shadcn UI** (97/100)

| Metric | Material UI | Hero UI | Shadcn UI | Untitled UI |
|--------|-------------|---------|-----------|-------------|
| **Bundle (gzipped)** | 185.98 kB | 265.76 kB | **52.63 kB** ✅ | 54.30 kB |
| **Build Time** | 9.20s | 6.47s | 3.70s | **3.58s** ✅ |
| **Lines of Code** | 1,928 | 1,274 | **821** ✅ | **821** ✅ |
| **node_modules** | 921 MB | 674 MB | **525 MB** ✅ | 565 MB |
| **Overall Score** | 63/100 | 66/100 | **97/100** 🏆 | 90/100 |

**Key Finding:** Shadcn UI and Untitled UI are **~72% smaller** and **~2.5x faster** to build than Material UI.

## 🚀 Running Each Implementation

### Prerequisites
- Node.js v22+ (tested on v22.14.0)
- npm or yarn

### Material UI

```bash
cd material_ui
npm install
npm start          # Development server on http://localhost:3000
npm run build      # Production build
```

**Framework:** Material UI v5.14.9  
**Styling:** Emotion CSS-in-JS + `sx` prop  
**Bundle Size:** 185.98 kB gzipped  

### Hero UI

```bash
cd hero_ui
npm install
npm start          # Development server on http://localhost:3000
npm run build      # Production build
```

**Framework:** Hero UI v2.8.5  
**Styling:** Tailwind CSS  
**Special Features:** Framer Motion animations  
**Bundle Size:** 265.76 kB gzipped  

### Shadcn UI

```bash
cd shadcn_ui
npm install
npm start          # Development server on http://localhost:3000
npm run build      # Production build
```

**Framework:** Shadcn UI (Radix UI primitives)  
**Styling:** Tailwind CSS + CVA (Class Variance Authority)  
**Philosophy:** Copy-paste components (you own the code)  
**Bundle Size:** 52.63 kB gzipped ✅  

### Untitled UI

```bash
cd untitled_ui
npm install
npm start          # Development server on http://localhost:3000
npm run build      # Production build
```

**Framework:** Untitled UI (React Aria Components)  
**Styling:** Tailwind CSS  
**Special Features:** WCAG 2.1 AAA accessibility  
**Bundle Size:** 54.30 kB gzipped ✅  

## 📊 Test Page

**Figma Design:** 3.100 Anomalies_Detail_New  
**Figma Link:** [Enersee Platform 2.0](https://www.figma.com/design/9wVr8C2PLBR9HkD2zySLku/Enersee-Platform-2.0?node-id=521-17038&m=dev)

All implementations replicate the same complex dashboard page with:
- Sidebar navigation
- Header with breadcrumbs
- Page header with navigation controls
- AI intelligence card
- Charts and data visualization
- Form controls and validation
- Activity feed
- Responsive layout

## 🏗️ Implementation Details

### Components Created (8 per framework)

1. `Sidebar.tsx` - Left navigation with active states
2. `Header.tsx` - Top navigation with breadcrumbs
3. `PageHeader.tsx` - Page title with date navigation
4. `EnerseeIntelligenceCard.tsx` - AI insights section
5. `AnomalyInsightsCard.tsx` - Chart and data section
6. `ValidateAnomalyCard.tsx` - Validation form
7. `AnomalyManagementCard.tsx` - Status management
8. `ActivitiesCard.tsx` - Activity feed

### Common Stack

All implementations share:
- React 18.2.0
- TypeScript 4.1.6
- Create React App + CRACO
- Tailwind CSS 3.3.3 (except Material UI uses Emotion)
- Mock data (no API calls)

## 📈 Detailed Metrics

### Bundle Size Breakdown

```
Material UI:  ████████████████████  185.98 kB (100%)
Hero UI:      ██████████████████████████  265.76 kB (143%)
Shadcn UI:    █████  52.63 kB (28%) ✅
Untitled UI:  █████  54.30 kB (29%) ✅
```

### Build Time Comparison

```
Material UI:  ████████████  9.20s (100%)
Hero UI:      ████████  6.47s (70%)
Shadcn UI:    ████  3.70s (40%) ✅
Untitled UI:  ███  3.58s (39%) ✅
```

### Code Complexity

| Framework | Total Lines | Lines/Component | Complexity |
|-----------|-------------|-----------------|------------|
| Material UI | 1,928 | 241 | High |
| Hero UI | 1,274 | 159 | Medium |
| Shadcn UI | 821 | 103 | Low ✅ |
| Untitled UI | 821 | 103 | Low ✅ |

## 🎨 Figma MCP Integration

### Workflow Efficiency

**Tailwind-based (Shadcn, Untitled, Hero):**
- ✅ Direct hex color mapping (`#7F56D9`)
- ✅ Spacing utilities match Figma tokens
- ✅ Typography easily mapped
- ✅ Minimal manual adjustments

**Material UI:**
- 🟡 Requires theme constant definitions
- 🟡 `sx` prop for custom styling
- 🟡 More manual token conversion

**Winner:** Shadcn UI & Untitled UI (seamless Tailwind integration)

## 🔍 Key Findings

### 1. Bundle Size Impact
- **Shadcn UI and Untitled UI** achieve 72% smaller bundles than Material UI
- Material UI's Emotion runtime adds ~80 kB
- Hero UI's Framer Motion adds ~100 kB
- Tailwind's excellent tree-shaking keeps bundles minimal

### 2. Build Performance
- **Untitled UI** builds 2.5x faster than Material UI (3.58s vs 9.20s)
- Minimal framework overhead = faster compilation
- CSS-in-JS adds build complexity

### 3. Code Maintainability
- **Shadcn UI** requires 57% less code than Material UI
- Tailwind utility classes = more concise components
- Material UI `sx` prop = verbose styling

### 4. Developer Experience
- **Shadcn UI's copy-paste approach** eliminates dependency hell
- All frameworks provide excellent TypeScript support
- Tailwind-based solutions have shallower learning curve

### 5. Accessibility
- **All frameworks provide excellent accessibility**
- Shadcn UI (Radix UI) and Untitled UI (React Aria) are built on a11y primitives
- Material UI has battle-tested accessibility

## 💡 Recommendations

### Choose Shadcn UI when:
✅ Bundle size is critical  
✅ You want full source code control  
✅ Using Figma-to-code workflow  
✅ Need zero vendor lock-in  

### Choose Untitled UI when:
✅ Accessibility is top priority  
✅ Need WCAG 2.1 AAA compliance  
✅ Want React Aria primitives  

### Choose Hero UI when:
✅ Need beautiful animations  
✅ Framer Motion integration required  
✅ Bundle size not critical  

### Choose Material UI when:
✅ Enterprise project with LTS needs  
✅ Need comprehensive component library  
✅ Want large community support  

## 📚 Additional Resources

- [Full Benchmark Report](./BENCHMARK_REPORT.md) - In-depth analysis
- [Results Summary](./RESULTS_SUMMARY.md) - Quick reference
- [Raw Data JSON](./benchmark_data.json) - Machine-readable results

## 🔄 Reproducing the Benchmark

To re-run the benchmark:

```bash
# Build all frameworks
cd material_ui && npm run build && cd ..
cd hero_ui && npm run build && cd ..
cd shadcn_ui && npm run build && cd ..
cd untitled_ui && npm run build && cd ..

# Measure bundle sizes
ls -lh */build/static/js/main.*.js

# Measure build times
time (cd material_ui && npm run build)
time (cd hero_ui && npm run build)
time (cd shadcn_ui && npm run build)
time (cd untitled_ui && npm run build)

# Count lines of code
find material_ui/src -name "*.tsx" -exec wc -l {} \; | awk '{sum+=$1} END {print sum}'
find hero_ui/src -name "*.tsx" -exec wc -l {} \; | awk '{sum+=$1} END {print sum}'
find shadcn_ui/src -name "*.tsx" -exec wc -l {} \; | awk '{sum+=$1} END {print sum}'
find untitled_ui/src -name "*.tsx" -exec wc -l {} \; | awk '{sum+=$1} END {print sum}'
```

## 🤝 Contributing

This benchmark is part of the Enersee Platform evaluation process. If you have suggestions or find issues:

1. Test the implementation in each framework folder
2. Review the methodology in `BENCHMARK_REPORT.md`
3. Propose improvements with data-backed evidence

## 📝 License

All implementations are private and proprietary to Enersee.

---

**Generated:** November 7, 2025  
**Environment:** macOS 14.6.0, Node.js v22.14.0  
**Maintainer:** Enersee Development Team
