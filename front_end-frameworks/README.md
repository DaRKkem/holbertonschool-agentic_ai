# Agentic AI — Front-end Frameworks

> One landing page about Agentic AI, built three times: with **React**, **Vue.js** and **Svelte**.

Built as part of the Front-end Frameworks curriculum at Holberton School (2026).

## The Three Versions

| Version | Folder | Live demo | README |
|---------|--------|-----------|--------|
| ![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB) | [`react/`](./react/) | [Open](https://darkkem.github.io/holbertonschool-agentic_ai/front_end-frameworks/react/) | [react/README.md](./react/README.md) |
| ![Vue](https://img.shields.io/badge/Vue.js_3-35495E?logo=vuedotjs&logoColor=4FC08D) | [`vue/`](./vue/) | [Open](https://darkkem.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/) | [vue/README.md](./vue/README.md) |
| ![Svelte](https://img.shields.io/badge/Svelte_5-FF3E00?logo=svelte&logoColor=white) | [`svelte/`](./svelte/) | [Open](https://darkkem.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/) | [svelte/README.md](./svelte/README.md) |

## Description

The project started with React: reproduce a provided live preview of an Agentic AI landing page as accurately as possible, then refactor it into a clean, reusable component architecture.

The same page was then migrated to **Vue.js** and **Svelte**. All three versions share the same content, design, data and folder structure, so the only differences come from the frameworks themselves. Each migration has its own analysis:

- [React vs Vue.js](./vue/comparison.md)
- [React vs Svelte](./svelte/comparison.md)

## Page Content

Every version contains the same sections:

- **Header**: fixed, with brand logo, anchor navigation and call-to-action
- **Hero**: gradient background, title and stat cards
- **About**: traditional AI vs Agentic AI, with a step timeline
- **Features**: grid generated from data
- **Insights**: cards loaded asynchronously from a mock service
- **Contact**: form with live validation and simulated sending
- **Footer**: social links, internal/external links and dynamic year

## Shared Foundations

| Layer       | Shared by all three versions             |
|-------------|------------------------------------------|
| Build tool  | Vite (dev server on port 3000, `base: "./"`) |
| Styling     | Tailwind CSS v4 + the same `global.css` (`@theme` tokens, `@utility` classes) |
| Icons       | Lucide (framework package) + Bootstrap Icons |
| Data        | Same `data/` files (`features.js`, `insights.js`, `steps.js`) |
| Services    | Same mock `services/insightsService.js`   |
| Structure   | `components/` split into `layout / sections / cards / ui` |
| Linting     | ESLint (flat config) + framework plugin   |
| Deployment  | GitHub Pages, one sub-folder per version (`gh-pages -e front_end-frameworks/<name>`) |

## Framework Comparison

| Concept                  | React                       | Vue.js 3                        | Svelte 5                          |
|--------------------------|-----------------------------|---------------------------------|-----------------------------------|
| Component file           | `.jsx` function returning JSX | `.vue` SFC (`<script setup>` + `<template>`) | `.svelte` (script + markup) |
| Props                    | function parameters         | `defineProps()`                 | `$props()`                        |
| Children                 | `children`                  | `<slot />`                      | `{@render children()}`            |
| Local state              | `useState`                  | `ref()` / `reactive()`          | `$state()`                        |
| Derived values           | plain variables             | `computed()`                    | `$derived()`                      |
| Load on mount            | `useEffect(fn, [])`         | `onMounted()`                   | `onMount()`                       |
| Lists                    | `.map()` + `key`            | `v-for` + `:key`                | `{#each ... (key)}`               |
| Conditions               | `&&` / ternary              | `v-if` / `v-else`               | `{#if}` / `{:else}`               |
| Form inputs              | controlled (`value` + `onChange`) | `v-model`                 | `bind:value`                      |
| Dynamic tag              | `<Tag>` variable            | `<component :is>`               | `<svelte:element this>`           |
| Rendering                | Virtual DOM                 | Virtual DOM (compiled templates) | Compiled, no virtual DOM         |
| Icons package            | `lucide-react`              | `lucide-vue-next`               | `@lucide/svelte`                  |
| Production JS (gzip)     | ~76 kB                      | ~35 kB                          | ~30 kB                            |

Production JS sizes are measured on the main bundle from `npm run build` (gzip).

## Repository Structure

```bash
front_end-frameworks/
├── README.md          # this file
├── react/             # original version (React 19)
├── vue/               # migration to Vue.js 3 + comparison.md
└── svelte/            # migration to Svelte 5 + comparison.md
```

## Getting Started

Each version is an independent Vite project:

```bash
git clone https://github.com/DaRKkem/holbertonschool-agentic_ai.git
cd holbertonschool-agentic_ai/front_end-frameworks/<react|vue|svelte>
npm install
npm run dev       # http://localhost:3000
```

The same scripts exist in all three: `dev`, `build`, `preview`, `lint`, `fix`, `deploy`.

## What I Learned

- Building a component-based app with React, then rebuilding it with Vue and Svelte
- How three frameworks express the same ideas: props, state, derived values, lifecycle, lists and forms
- Keeping a design system framework-independent with Tailwind CSS v4 (`@theme`, `@utility`)
- Separating data and services from UI so they can be reused as-is
- Deploying several Vite apps to sub-folders of the same GitHub Pages site

## Author

Damien Rossi — [GitHub](https://github.com/DaRKkem)
