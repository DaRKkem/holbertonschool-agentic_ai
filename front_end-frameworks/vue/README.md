# Agentic AI Landing Page (Vue.js)

A responsive landing page about Agentic AI, migrated from React to Vue.js 3 with Vite and Tailwind CSS.

Live demo: https://darkkem.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/

React version: https://darkkem.github.io/holbertonschool-agentic_ai/front_end-frameworks/react/

## Description

This project recreates the React landing page built during the previous project, using Vue.js and Single File Components. The goal is to keep the same content, design, responsive behavior and interactions, and to compare how both frameworks solve the same problems. The comparison is documented in [comparison.md](./comparison.md).

Built as part of the Front-end Frameworks curriculum at Holberton School (2026).

## Features

- Fixed header with brand logo, anchor navigation and call-to-action
- Hero section with gradient background and reusable stat cards (`v-for`)
- About section comparing traditional AI and Agentic AI, with a step timeline
- Features grid generated from data (`v-for` and `<component :is>`)
- Insights loaded asynchronously from a mock service (`onMounted` and `async/await`)
- Contact form with `v-model`, live validation (`computed`) and simulated sending
- Footer with social links (Bootstrap Icons), internal and external links and dynamic year
- Fully responsive, from mobile to desktop

## Tech Stack

| Layer       | Technology                                 |
|-------------|--------------------------------------------|
| Framework   | Vue.js 3 (Composition API, `<script setup>`) |
| Build tool  | Vite                                       |
| Styling     | Tailwind CSS v4 (`@theme`, `@utility`)     |
| Icons       | lucide-vue-next, Bootstrap Icons           |
| Linting     | ESLint with eslint-plugin-vue              |
| Deployment  | GitHub Pages (`gh-pages`)                  |

## Project Structure

```bash
vue/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── comparison.md
├── public/
└── src/
    ├── App.vue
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

## Installation

```bash
git clone https://github.com/DaRKkem/holbertonschool-agentic_ai.git
cd holbertonschool-agentic_ai/front_end-frameworks/vue
npm install
```

## Usage

| Command           | Description                                   |
|-------------------|-----------------------------------------------|
| `npm run dev`     | Start the dev server on http://localhost:3000 |
| `npm run lint`    | Run ESLint                                    |
| `npm run fix`     | Run ESLint and fix what can be fixed          |
| `npm run build`   | Build the production version in `dist/`       |
| `npm run preview` | Preview the production build locally          |
| `npm run deploy`  | Build and publish to `front_end-frameworks/vue` on the gh-pages branch |

The Vite config uses `base: "./"` and the deploy script uses `gh-pages -e front_end-frameworks/vue`, so the Vue deployment does not overwrite the React one.

## Author

Damien Rossi, [GitHub](https://github.com/DaRKkem)
