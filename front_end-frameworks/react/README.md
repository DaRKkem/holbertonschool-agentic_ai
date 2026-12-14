# Agentic AI — Landing Page (React)

> A responsive landing page about Agentic AI, built with React, Vite and Tailwind CSS.

🔗 **Live demo:** https://darkkem.github.io/holbertonschool-agentic_ai/front_end-frameworks/react/

🧭 **Other versions:** [Vue.js](../vue/) · [Svelte](../svelte/) · [Overview](../)

## Description

This project is a single-page landing site presenting Agentic AI: what it is, what it can do, real-world use cases, and a contact form to start learning at Holberton School.

The goal was to reproduce a provided live preview as accurately as possible, then refactor the code into a clean, reusable component architecture without changing the visual result.

Built as part of the Front-end Frameworks curriculum at Holberton School (2026).

## Features

- Fixed header with brand logo, anchor navigation and call-to-action
- Hero section with layered gradient background and reusable stat cards
- About section comparing traditional AI and Agentic AI, with a step timeline
- Features grid generated from data (`.map()`)
- Insights loaded asynchronously from a mock service (`useEffect` + `async/await`)
- Contact form with controlled inputs, live validation and simulated sending (`useState`)
- Footer with social links (Bootstrap Icons), internal/external links and dynamic year
- Fully responsive (mobile → desktop)

## Tech Stack

| Layer       | Technology                              |
|-------------|-----------------------------------------|
| Framework   | React 19                                |
| Build tool  | Vite                                    |
| Styling     | Tailwind CSS v4 (`@theme`, `@utility`)  |
| Icons       | lucide-react, Bootstrap Icons           |
| Linting     | ESLint                                  |
| Deployment  | GitHub Pages (`gh-pages`)               |

## Project Structure

```bash
react/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── public/
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── global.css          # theme colors + custom utilities
    │
    ├── components/
    │   ├── cards/
    │   │   ├── FeatureCard.jsx
    │   │   ├── InsightCard.jsx
    │   │   └── StatCard.jsx
    │   ├── layout/
    │   │   ├── Footer.jsx
    │   │   └── Header.jsx
    │   ├── sections/
    │   │   ├── About.jsx
    │   │   ├── Contact.jsx
    │   │   ├── Features.jsx
    │   │   ├── Hero.jsx
    │   │   └── Insights.jsx
    │   └── ui/
    │       ├── Brand.jsx
    │       ├── Button.jsx
    │       ├── GradientBackground.jsx
    │       ├── SectionBadge.jsx
    │       ├── SectionTitle.jsx
    │       └── SocialLink.jsx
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
cd holbertonschool-agentic_ai/front_end-frameworks/react
npm install
```

## Usage

| Command           | Description                              |
|-------------------|------------------------------------------|
| `npm run dev`     | Start the dev server (http://localhost:3000) |
| `npm run build`   | Build the production version in `dist/`  |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Run ESLint                               |
| `npm run fix`     | Run ESLint and fix what can be fixed     |
| `npm run deploy`  | Build and publish to `front_end-frameworks/react` on the `gh-pages` branch |

## Design System

Colors and reusable styles are centralized in `global.css`:

- **Theme tokens** (`@theme`): `bg`, `bg-alt`, `surface`, `line`, `text`, `text-soft`, `text-dim`, `accent`, `accent-dark`, `accent-soft` (mapped to Tailwind's slate and violet palettes).
- **Custom utilities** (`@utility`): `container-page`, `section-dark`, `badge`, `section-title`, `section-intro`, `card`, `icon-box`, `btn`, `btn-primary`, `btn-ghost`, `field`, `field-label`, `field-input`.

Changing one token or utility updates the whole page.

## Reusable Components

| Component       | Props                                  | Used in                    |
|-----------------|----------------------------------------|----------------------------|
| `Brand`         | —                                      | Header, Footer             |
| `Button`        | `href`, `children`, `variant`, `className` | Header, Hero, Contact  |
| `SectionBadge`  | `children`                             | All sections               |
| `SectionTitle`  | `children`, `className`, `as`          | All sections (`as="h1"` in Hero) |
| `SocialLink`    | `href`, `label`, `icon`                | Footer                     |
| `StatCard`      | `value`, `label`                       | Hero                       |
| `FeatureCard`   | `icon`, `title`, `description`         | Features                   |
| `InsightCard`   | `category`, `title`, `description`, `image`, `index` | Insights     |

## Quality

| Check                     | Result                         |
|---------------------------|--------------------------------|
| Lighthouse (desktop)      | 100                            |
| Lighthouse (mobile)       | 98                             |
| W3C HTML Validator        | 0 errors, 0 warnings           |
| ESLint                    | 0 problems                     |

Semantic HTML: `header`, `main`, `section`, `article`, `footer`, one `h1`, ordered heading hierarchy, `alt` on every image, `aria-label` on icon-only links.

## Work Method

I built this project step by step, one task at a time:

1. **Read the brief and inspect the live preview** with DevTools to understand the layout (flex/grid, spacing, colors).
2. **Write the static JSX first**, section by section, then compare it side by side with the preview and fix every difference (spacing, shadows, opacity, widths).
3. **Extract repeated styles** into Tailwind `@utility` classes and theme tokens, to avoid copy-pasting long class lists.
4. **Add the dynamic logic** only once the static version matched: data + `.map()`, `useEffect` for async loading, `useState` for the controlled form and its validation.
5. **Refactor** into `layout / sections / cards / ui` components with props, checking that the page stayed pixel-identical.
6. **Validate**: ESLint, Lighthouse, W3C validator, then deploy to GitHub Pages.

I used an AI assistant (Claude) as a **tutor**: to explain concepts I didn't know yet (controlled inputs, Promises, `async/await`, regex, Tailwind v4 utilities), to debug errors and to review my code. I wrote and integrated the code myself, and I made sure to understand every line before keeping it.

## What I Learned

- Building a React app with Vite and Tailwind CSS v4
- Component architecture and props
- Rendering lists from data with `.map()` and `key`
- `useState`, controlled inputs and form validation
- `useEffect` and asynchronous data loading with `async/await` and Promises
- Accessibility basics (`aria-label`, `alt`, semantic tags, heading order)
- Performance and SEO checks with Lighthouse
- Deploying a Vite project to GitHub Pages

## Status

✅ Complete — Holberton School, Front-end Frameworks curriculum, 2026

## Author

Damien Rossi — [GitHub](https://github.com/DaRKkem)
