# Agentic AI — Landing Page (Vue.js)

> The Agentic AI landing page, migrated from React to Vue.js 3 with Vite and Tailwind CSS.

🔗 **Live demo:** https://darkkem.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/

🧭 **Other versions:** [React](../react/) · [Svelte](../svelte/) · [Overview](../)

## Description

This project recreates the React landing page from the previous project with Vue.js 3 and Single File Components (`.vue`).

The goal was to keep exactly the same content, design, responsive behavior and interactions, then compare how React and Vue solve the same problems. The comparison is written in [comparison.md](./comparison.md).

Built as part of the Front-end Frameworks curriculum at Holberton School (2026).

## Features

- Fixed header with brand logo, anchor navigation and call-to-action
- Hero section with layered gradient background and reusable stat cards (`v-for`)
- About section comparing traditional AI and Agentic AI, with a step timeline
- Features grid generated from data (`v-for` + `<component :is>` for icons)
- Insights loaded asynchronously from a mock service (`onMounted` + `async/await`)
- Contact form with `v-model`, live validation (`computed`) and simulated sending (`ref`, `reactive`)
- Footer with social links (Bootstrap Icons), internal/external links and dynamic year
- Fully responsive (mobile → desktop)

## Tech Stack

| Layer       | Technology                                     |
|-------------|------------------------------------------------|
| Framework   | Vue.js 3 (Composition API, `<script setup>`)   |
| Build tool  | Vite                                           |
| Styling     | Tailwind CSS v4 (`@theme`, `@utility`)         |
| Icons       | lucide-vue-next, Bootstrap Icons               |
| Linting     | ESLint + eslint-plugin-vue (`flat/essential`)  |
| Deployment  | GitHub Pages (`gh-pages`)                      |

## Project Structure

```bash
vue/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── comparison.md       # React vs Vue analysis
├── public/
└── src/
    ├── App.vue
    ├── main.js
    ├── global.css          # theme colors + custom utilities (same as React)
    │
    ├── components/
    │   ├── cards/
    │   │   ├── FeatureCard.vue
    │   │   ├── InsightCard.vue
    │   │   └── StatCard.vue
    │   ├── layout/
    │   │   ├── Footer.vue
    │   │   └── Header.vue
    │   ├── sections/
    │   │   ├── About.vue
    │   │   ├── Contact.vue
    │   │   ├── Features.vue
    │   │   ├── Hero.vue
    │   │   └── Insights.vue
    │   └── ui/
    │       ├── Brand.vue
    │       ├── Button.vue
    │       ├── GradientBackground.vue
    │       ├── SectionBadge.vue
    │       ├── SectionTitle.vue
    │       └── SocialLink.vue
    │
    ├── data/
    │   ├── features.js
    │   ├── insights.js
    │   └── steps.js
    │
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

| Command           | Description                                  |
|-------------------|----------------------------------------------|
| `npm run dev`     | Start the dev server (http://localhost:3000) |
| `npm run build`   | Build the production version in `dist/`      |
| `npm run preview` | Preview the production build locally         |
| `npm run lint`    | Run ESLint                                   |
| `npm run fix`     | Run ESLint and fix what can be fixed         |
| `npm run deploy`  | Build and publish to `front_end-frameworks/vue` on the `gh-pages` branch |

`vite.config.js` uses `base: "./"` and the deploy script uses `gh-pages -e front_end-frameworks/vue`, so this deployment sits next to the React one without overwriting it.

## Design System

`global.css` is the same file as in the React version:

- **Theme tokens** (`@theme`): `bg`, `bg-alt`, `surface`, `line`, `text`, `text-soft`, `text-dim`, `accent`, `accent-dark`, `accent-soft`.
- **Custom utilities** (`@utility`): `flex-center`, `container-page`, `section-dark`, `badge`, `section-title`, `section-intro`, `card`, `icon-box`, `btn`, `btn-primary`, `btn-ghost`, `field`, `field-label`, `field-input`.

Because styling lives in Tailwind, no component needs a `<style>` block.

## Reusable Components

| Component       | Props / slots                                        | Used in                    |
|-----------------|------------------------------------------------------|----------------------------|
| `Brand`         | —                                                    | Header, Footer             |
| `Button`        | `href`, `variant` + default slot (`class` falls through) | Header, Hero, Contact  |
| `SectionBadge`  | default slot                                         | All sections               |
| `SectionTitle`  | `as` + default slot (`<component :is="as">`)         | All sections (`as="h1"` in Hero) |
| `SocialLink`    | `href`, `label`, `icon`                              | Footer                     |
| `StatCard`      | `value`, `label`                                     | Hero                       |
| `FeatureCard`   | `icon`, `title`, `description`                       | Features                   |
| `InsightCard`   | `category`, `title`, `description`, `image`, `index` | Insights                   |

Props are declared with `defineProps()` (type + `required` / `default`). React's `children` becomes a `<slot />`.

## React → Vue Cheat Sheet

| React                          | Vue                                      |
|--------------------------------|------------------------------------------|
| `className`                    | `class` / `:class`                       |
| `{value}`                      | `{{ value }}`                            |
| `array.map()` + `key`          | `v-for` + `:key`                         |
| `cond && <X />`                | `v-if`                                   |
| `useState`                     | `ref()` / `reactive()`                   |
| derived variable               | `computed()`                             |
| `useEffect(() => {}, [])`      | `onMounted()`                            |
| `value` + `onChange`           | `v-model`                                |
| `children`                     | `<slot />`                               |
| `<Tag>` (dynamic tag)          | `<component :is="tag">`                  |

## Quality

| Check                     | Result                         |
|---------------------------|--------------------------------|
| Lighthouse (desktop)      | TODO                           |
| Lighthouse (mobile)       | TODO                           |
| W3C HTML Validator        | TODO                           |
| ESLint                    | 0 problems                     |

Semantic HTML is the same as the React version: `header`, `main`, `section`, `article`, `footer`, one `h1`, ordered headings, `alt` on every image, `aria-label` on icon-only links.

## Work Method

1. **Set up** a new Vite + Vue project next to the React one, with the same Tailwind config and the same `global.css`, `data/` and `services/` files.
2. **Migrate component by component**, keeping the same `layout / sections / cards / ui` structure: JSX → `<template>`, props → `defineProps()`, `children` → `<slot />`.
3. **Translate the logic**: `.map()` → `v-for`, `useState` → `ref` / `reactive`, `useEffect` → `onMounted`, controlled inputs → `v-model`, derived values → `computed`.
4. **Compare side by side** with the React version to check the page stayed identical.
5. **Validate and deploy**: ESLint, build, then GitHub Pages in its own sub-folder.
6. **Write [comparison.md](./comparison.md)** to analyse the differences between both frameworks.

I used an AI assistant (Claude) during this migration to speed up the conversion and explain the Vue equivalents of React concepts.

## What I Learned

- Single File Components (`<script setup>` + `<template>`)
- Declaring props with `defineProps()` and passing content with slots
- Vue directives: `v-for`, `v-if`, `v-model`, `:bind`, `@event`
- Reactivity with `ref()`, `reactive()` and `computed()`
- Lifecycle hooks (`onMounted`) for asynchronous loading
- Dynamic components and tags with `<component :is>`
- Deploying several Vite apps to sub-folders of the same GitHub Pages site

## Status

✅ Complete — Holberton School, Front-end Frameworks curriculum, 2026

## Author

Damien Rossi — [GitHub](https://github.com/DaRKkem)
