# Agentic AI — Landing Page (Svelte)

> The Agentic AI landing page, migrated from React to Svelte 5 with Vite and Tailwind CSS.

🔗 **Live demo:** https://darkkem.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/

🧭 **Other versions:** [React](../react/) · [Vue.js](../vue/) · [Overview](../)

## Description

This project recreates the React landing page with Svelte 5 and `.svelte` components, using the new **runes** API (`$props`, `$state`, `$derived`).

The goal was to keep exactly the same content, design, responsive behavior and interactions, then compare how React and Svelte solve the same problems. The comparison is written in [comparison.md](./comparison.md).

Built as part of the Front-end Frameworks curriculum at Holberton School (2026).

## Features

- Fixed header with brand logo, anchor navigation and call-to-action
- Hero section with layered gradient background and reusable stat cards (`{#each}`)
- About section comparing traditional AI and Agentic AI, with a step timeline
- Features grid generated from data (`{#each}` + dynamic icon components)
- Insights loaded asynchronously from a mock service (`onMount` + `async/await`)
- Contact form with `bind:value`, live validation (`$derived`) and simulated sending (`$state`)
- Footer with social links (Bootstrap Icons), internal/external links and dynamic year
- Fully responsive (mobile → desktop)

## Tech Stack

| Layer       | Technology                                        |
|-------------|---------------------------------------------------|
| Framework   | Svelte 5 (runes: `$props`, `$state`, `$derived`)  |
| Build tool  | Vite (`@sveltejs/vite-plugin-svelte`)             |
| Styling     | Tailwind CSS v4 (`@theme`, `@utility`)            |
| Icons       | @lucide/svelte, Bootstrap Icons                   |
| Linting     | ESLint + eslint-plugin-svelte                     |
| Deployment  | GitHub Pages (`gh-pages`)                         |

## Project Structure

```bash
svelte/
├── index.html
├── package.json
├── vite.config.js
├── svelte.config.js
├── eslint.config.js
├── comparison.md       # React vs Svelte analysis
├── public/
└── src/
    ├── App.svelte
    ├── main.js
    ├── global.css          # theme colors + custom utilities (same as React)
    │
    ├── components/
    │   ├── cards/
    │   │   ├── FeatureCard.svelte
    │   │   ├── InsightCard.svelte
    │   │   └── StatCard.svelte
    │   ├── layout/
    │   │   ├── Footer.svelte
    │   │   └── Header.svelte
    │   ├── sections/
    │   │   ├── About.svelte
    │   │   ├── Contact.svelte
    │   │   ├── Features.svelte
    │   │   ├── Hero.svelte
    │   │   └── Insights.svelte
    │   └── ui/
    │       ├── Brand.svelte
    │       ├── Button.svelte
    │       ├── GradientBackground.svelte
    │       ├── SectionBadge.svelte
    │       ├── SectionTitle.svelte
    │       └── SocialLink.svelte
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
cd holbertonschool-agentic_ai/front_end-frameworks/svelte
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
| `npm run deploy`  | Build and publish to `front_end-frameworks/svelte` on the `gh-pages` branch |

`vite.config.js` uses `base: "./"` and the deploy script uses `gh-pages -e front_end-frameworks/svelte`, so this deployment sits next to the React and Vue ones without overwriting them.

## Design System

`global.css` is the same file as in the React version:

- **Theme tokens** (`@theme`): `bg`, `bg-alt`, `surface`, `line`, `text`, `text-soft`, `text-dim`, `accent`, `accent-dark`, `accent-soft`.
- **Custom utilities** (`@utility`): `flex-center`, `container-page`, `section-dark`, `badge`, `section-title`, `section-intro`, `card`, `icon-box`, `btn`, `btn-primary`, `btn-ghost`, `field`, `field-label`, `field-input`.

Because styling lives in Tailwind, no component needs a `<style>` block.

## Reusable Components

| Component       | Props                                                | Used in                    |
|-----------------|------------------------------------------------------|----------------------------|
| `Brand`         | —                                                    | Header, Footer             |
| `Button`        | `href`, `variant`, `class`, `children`               | Header, Hero, Contact      |
| `SectionBadge`  | `children`                                           | All sections               |
| `SectionTitle`  | `as`, `class`, `children` (`<svelte:element this={as}>`) | All sections (`as="h1"` in Hero) |
| `SocialLink`    | `href`, `label`, `icon`                              | Footer                     |
| `StatCard`      | `value`, `label`                                     | Hero                       |
| `FeatureCard`   | `icon`, `title`, `description`                       | Features                   |
| `InsightCard`   | `category`, `title`, `description`, `image`, `index` | Insights                   |

Props are read with `let { ... } = $props()`. Children are passed as a snippet and displayed with `{@render children()}`.

## React → Svelte Cheat Sheet

| React                          | Svelte 5                                 |
|--------------------------------|------------------------------------------|
| `className`                    | `class`                                  |
| `{value}`                      | `{value}`                                |
| `array.map()` + `key`          | `{#each items as item (item.id)}`        |
| `cond && <X />`                | `{#if cond}`                             |
| props object                   | `let { a, b } = $props()`                |
| `useState`                     | `$state()`                               |
| derived variable               | `$derived()`                             |
| `useEffect(() => {}, [])`      | `onMount()`                              |
| `value` + `onChange`           | `bind:value`                             |
| `{children}`                   | `{@render children()}`                   |
| `<Tag>` (dynamic tag)          | `<svelte:element this={tag}>`            |

## Quality

| Check                     | Result                         |
|---------------------------|--------------------------------|
| Lighthouse (desktop)      | TODO                           |
| Lighthouse (mobile)       | TODO                           |
| W3C HTML Validator        | TODO                           |
| ESLint                    | 0 problems                     |

Semantic HTML is the same as the React version: `header`, `main`, `section`, `article`, `footer`, one `h1`, ordered headings, `alt` on every image, `aria-label` on icon-only links.

## Work Method

1. **Set up** a new Vite + Svelte project next to the React one, with the same Tailwind config and the same `global.css`, `data/` and `services/` files.
2. **Migrate component by component**, keeping the same `layout / sections / cards / ui` structure: JSX → Svelte markup, props → `$props()`, `children` → snippets.
3. **Translate the logic**: `.map()` → `{#each}`, `useState` → `$state`, derived values → `$derived`, `useEffect` → `onMount`, controlled inputs → `bind:value`.
4. **Compare side by side** with the React version to check the page stayed identical.
5. **Validate and deploy**: ESLint, build, then GitHub Pages in its own sub-folder.
6. **Write [comparison.md](./comparison.md)** to analyse the differences between both frameworks.

I used an AI assistant (Claude) during this migration to speed up the conversion and explain the Svelte equivalents of React concepts.

## What I Learned

- Svelte components: script + markup in one `.svelte` file, compiled at build time (no virtual DOM)
- Svelte 5 runes: `$props`, `$state`, `$derived`
- Template blocks: `{#each}`, `{#if}`, `{@render}`
- Two-way binding with `bind:value`
- Lifecycle with `onMount` for asynchronous loading
- Dynamic tags with `<svelte:element>` and dynamic components
- Deploying several Vite apps to sub-folders of the same GitHub Pages site

## Status

✅ Complete — Holberton School, Front-end Frameworks curriculum, 2026

## Author

Damien Rossi — [GitHub](https://github.com/DaRKkem)
