# Shadcn UI Benchmark

This project is part of a component framework benchmark comparison for the Enersee frontend project.

## Framework

**Shadcn UI** - A collection of re-usable components built using Radix UI and Tailwind CSS.

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build

```bash
npm run build
```

Builds the app for production to the `build` folder.

## Benchmark Criteria

This implementation will be evaluated on:

1. **Efficiency** - Performance, bundle size, render speed
2. **Maintainability** - Code quality, readability, structure
3. **Figma MCP Integration** - How well it integrates with Figma design tokens and components

## Structure

```
shadcn_ui/
├── public/          # Static files
├── src/
│   ├── components/  # React components (shadcn/ui components)
│   ├── lib/         # Utility functions
│   ├── App.tsx      # Main app component
│   ├── index.tsx    # Entry point
│   └── index.css    # Global styles with CSS variables
├── package.json     # Dependencies
└── tsconfig.json    # TypeScript config
```

## Notes

Shadcn UI uses a copy-paste approach where components are added directly to your codebase, giving you full control and ownership.

