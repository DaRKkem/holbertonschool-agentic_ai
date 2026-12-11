# Agentic AI Landing Page (Svelte)

A responsive landing page about Agentic AI, migrated from React to Svelte 5 with Vite and Tailwind CSS.

Live demo: https://darkkem.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/

React version: https://darkkem.github.io/holbertonschool-agentic_ai/front_end-frameworks/react/

Vue version: https://darkkem.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/

## Description

This project recreates the React landing page using Svelte and `.svelte` components. The goal is to keep the same content, design, responsive behavior and interactions, and to compare how both frameworks solve the same problems. The comparison is documented in [comparison.md](./comparison.md).

Built as part of the Front-end Frameworks curriculum at Holberton School (2026).

## Features

- Fixed header with brand logo, anchor navigation and call-to-action
- Hero section with gradient background and reusable stat cards (`{#each}`)
- About section comparing traditional AI and Agentic AI, with a step timeline
- Features grid generated from data (`{#each}` and dynamic icon components)
- Insights loaded asynchronously from a mock service (`onMount` and `async/await`)
- Contact form with `bind:value`, live validation (`$derived`) and simulated sending (`$state`)
- Footer with social links (Bootstrap Icons), internal and external links and dynamic year
- Fully responsive, from mobile to desktop

## Tech Stack

| Layer       | Technology                                  |
|-------------|---------------------------------------------|
| Framework   | Svelte 5 (runes: `$props`, `$state`, `$derived`) |
| Build tool  | Vite                                        |
| Styling     | Tailwind CSS v4 (`@theme`, `@utility`)      |
| Icons       | @lucide/svelte, Bootstrap Icons             |
| Linting     | ESLint with eslint-plugin-svelte            |
| Deployment  | GitHub Pages (`gh-pages`)                   |

## Project Structure

```bash
svelte/
├── index.html
├── package.json
├── vite.config.js
├── svelte.config.js
├── eslint.config.js
├── comparison.md
├── public/
└── src/
    ├── App.svelte
    ├── main.js
    ├── global.css
    ├── components/
    │   ├── cards/      FeatureCard, InsightCard, StatCard
    │   ├── layout/     Header, Footer
    │   ├── sections/   Hero, About, Features, Insights, Contact
    │   └── ui/         Brand, Button, GradientBackground, SectionBadge, SectionTitle, SocialLink
    ├── data/
    │   ├── features.js
    │   ├── insights.js
    │   └── steps.js
    └── services/
        └── insightsService.js
```

## Getting Started

```bash
cd front_end-frameworks/svelte
npm install
npm run dev      # http://localhost:3000
npm run lint     # ESLint
npm run build    # production build in dist/
npm run deploy   # build + publish to GitHub Pages
```

## Author

Damien Rossi - [GitHub](https://github.com/DaRKkem)
