# React vs Svelte

This document compares how the same landing page is built with React and with Svelte 5.

## 1. Components

| | React | Svelte |
|---|---|---|
| File | `Hero.jsx` (a function returning JSX) | `Hero.svelte` (`<script>` + HTML markup + optional `<style>`) |
| Template | JSX: HTML inside JavaScript | HTML with blocks: `{#if}`, `{#each}`, `{expression}` |
| CSS classes | `className="..."` | `class="..."` (plain HTML) |

React components are JavaScript functions that run again on every render. A Svelte component is compiled once into small JavaScript that updates only the exact DOM nodes that depend on a changed value. There is no virtual DOM.

## 2. Props

```jsx
// React
function StatCard({ value, label }) { ... }
```

```svelte
<!-- Svelte -->
<script>
  let { value, label } = $props();
</script>
```

Passing `class` from a parent: in React we read `className`; in Svelte `class` is a reserved word in JS, so we rename it: `let { class: className = "" } = $props();`.

## 3. Children / slots

| React | Svelte |
|---|---|
| `{children}` | `{@render children()}` |

## 4. State and derived values

| | React | Svelte |
|---|---|---|
| State | `const [feedback, setFeedback] = useState("")` | `let feedback = $state("")` |
| Update | `setFeedback("Sent!")` | `feedback = "Sent!"` (simple assignment) |
| Derived value | computed in the render body | `const isFormValid = $derived(...)` |

## 5. Forms

React uses controlled inputs: `value={formData.name}` + `onChange={handleChange}`.
Svelte uses two-way binding: `bind:value={formData.name}`. No change handler is needed.

Submit: both use `onsubmit` / `onSubmit` and `event.preventDefault()`.

## 6. Lists and conditions

```jsx
// React
{features.map((f) => <FeatureCard key={f.title} {...f} />)}
{error && <p>{error}</p>}
```

```svelte
<!-- Svelte -->
{#each features as feature (feature.title)}
  <FeatureCard {...feature} />
{/each}
{#if error}<p>{error}</p>{/if}
```

The `(feature.title)` part is the key, same role as `key` in React.

## 7. Side effects / data loading

| React | Svelte |
|---|---|
| `useEffect(() => { load() }, [])` | `onMount(async () => { ... })` |

## 8. Dynamic tags and components

- Section title with an `as` prop: React uses `const Tag = as; <Tag />`, Svelte uses `<svelte:element this={as}>`.
- Icons: in both, the icon component is stored in data and rendered with a capitalized variable (`<Icon />`).

## 9. Styling

Tailwind CSS v4 and `global.css` (`@theme`, `@utility`) are reused unchanged. Svelte also supports scoped `<style>` blocks per component, but they were not needed here.

## 10. Summary

| Criteria | React | Svelte |
|---|---|---|
| Learning curve | JSX + hooks rules | Closer to plain HTML/JS |
| Boilerplate | `useState`, setters, `onChange` | Less code (`$state`, `bind:value`) |
| Runtime | Virtual DOM library shipped | Compiled, very small runtime |
| Ecosystem | Huge, many libraries and jobs | Smaller but growing |

**Conclusion:** React is more widespread and flexible, which makes it the safer choice for large teams. Svelte needs less code for the same result and feels closer to plain HTML, CSS and JavaScript, which made this migration fast.
