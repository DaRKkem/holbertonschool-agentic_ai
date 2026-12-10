# React vs Vue.js: Framework Analysis

## Introduction

This document compares the two versions of my Agentic AI landing page. The first version was built with React during the previous project, and the second one was migrated to Vue.js 3 during this project. Both versions use Vite, Tailwind CSS v4, the same `global.css` file, the same data files and the same folder structure. Because the design and the content are identical, the differences described below come only from the frameworks themselves.

## Components

### How React components are created

In React, a component is a JavaScript function that returns JSX. The logic and the markup live in the same function, and the file uses the `.jsx` extension. For example, `StatCard.jsx` is a function that receives its props as an object and returns the markup:

```jsx
function StatCard({ value, label }) {
  return (
    <div className="p-6 rounded-xl border border-line bg-bg shadow-xl shadow-bg/40">
      <strong className="block text-4xl font-black text-accent-soft">{value}</strong>
      <span className="block mt-1 text-xs text-text-dim">{label}</span>
    </div>
  );
}

export default StatCard;
```

### How Vue components are created

In Vue, a component is a Single File Component (SFC) with the `.vue` extension. The file is split into blocks: `<script setup>` for the logic and `<template>` for the markup. A `<style>` block can also be added, but I did not need it because all the styling comes from Tailwind. The same `StatCard.vue` looks like this:

```vue
<script setup>
defineProps({
  value: { type: String, required: true },
  label: { type: String, required: true },
});
</script>

<template>
  <div class="p-6 rounded-xl border border-line bg-bg shadow-xl shadow-bg/40">
    <strong class="block text-4xl font-black text-accent-soft">{{ value }}</strong>
    <span class="block mt-1 text-xs text-text-dim">{{ label }}</span>
  </div>
</template>
```

In this SFC, there is no `export default`. With `<script setup>`, the file itself is the component, and everything declared in the script (imports, variables, functions) is directly available in the template.

### Similarities

Both frameworks are based on reusable components that receive data from their parent. I was able to keep exactly the same component tree in both projects: `App` renders `Header`, the five sections and `Footer`, and the sections use the same small UI components (`Brand`, `Button`, `SectionBadge`, `SectionTitle`, `SocialLink`, `GradientBackground`) and cards (`StatCard`, `FeatureCard`, `InsightCard`). Components are imported the same way and used with the same PascalCase tags, such as `<Header />`.

### Differences

The main difference is the separation of concerns. React mixes JavaScript and markup inside one function, while Vue separates them into blocks inside one file. In React, a component that needs several root elements must use a Fragment (`<>...</>`), as I did in `App.jsx` and `GradientBackground.jsx`. In Vue 3, a template can have several root elements directly, so `GradientBackground.vue` contains four `<div>` elements without any wrapper.

Another difference is the way content is passed between the tags of a component. React uses the `children` prop (`SectionBadge({ children })`), while Vue uses the `<slot />` element. In `SectionBadge.vue`, the `<slot />` is placed between the two star characters, exactly where `{children}` was in the React version.

## Templates

### JSX

JSX is a syntax extension of JavaScript that looks like HTML. Since it is JavaScript, it uses JavaScript names for some attributes, like `className` instead of `class` and `htmlFor` instead of `for`. Dynamic values are written between braces, and any JavaScript expression can be used, for example the ternary inside a template string in `InsightCard.jsx`:

```jsx
<article className={`card group relative min-h-80 overflow-hidden ${isFirst ? "sm:col-span-2" : ""}`}>
```

### Vue templates

Vue templates are based on standard HTML, extended with directives (`v-if`, `v-for`, `v-model`, `v-bind`, `v-on`). Text is inserted with the double curly braces syntax (`{{ title }}`), and attributes become dynamic with a colon (`:href="href"`). Vue also accepts objects and arrays for the `class` attribute, which made the same line shorter and easier to read:

```vue
<article :class="['card group relative min-h-80 overflow-hidden', { 'sm:col-span-2': isFirst }]">
```

### Advantages and disadvantages

The advantage of JSX is that it is only JavaScript, so there is nothing new to learn for loops or conditions: I used `.map()`, `&&` and ternaries. Its disadvantage is that the markup can become hard to read when a lot of logic is mixed inside it, and some attribute names differ from HTML.

The advantage of Vue templates is that they are very close to plain HTML, so the markup of my React components could be copied almost directly after replacing `className` and `htmlFor`. Directives also make the intention clear (`v-for` reads like "repeat this element"). The disadvantage is that directives are a specific syntax that must be learned, and the template is more limited than full JavaScript. For example, rendering a dynamic tag in `SectionTitle` required the special `<component :is="as">` element, while in React I could simply rename the prop to a capitalized variable (`as: Tag`) and write `<Tag>`.

## Props

### React props

In React, props are the argument of the component function. I used destructuring with default values, as in `Button.jsx`:

```jsx
function Button({ href, children, variant = "primary", className = "" }) {
```

React does not check the type of props unless an extra library or TypeScript is used.

### Vue props

In Vue, props are declared with the `defineProps()` macro. Each prop can have a type, a default value and a `required` flag, and Vue shows a warning in the console if a prop is missing or has the wrong type. In `Button.vue`:

```js
defineProps({
  href: { type: String, required: true },
  variant: { type: String, default: "primary" },
});
```

In the template, props are used directly by their name (`:href="href"`). In the script, they must be read from the object returned by `defineProps()`, which is what I did in `InsightCard.vue` with `props.index`.

### Similarities and differences

In both frameworks, props flow from the parent to the child and are read-only in the child. The syntax to pass them is also very similar, the only difference being that Vue needs a colon for a JavaScript value: `index={index}` in React becomes `:index="index"` in Vue. Spreading an object also exists in both: `{...insight}` in `Insights.jsx` became `v-bind="insight"` in `Insights.vue`.

The biggest difference I noticed is the handling of `class`. In React, I had to declare a `className` prop in `Button` and `SectionTitle` and concatenate it manually. In Vue, `class` is a fallthrough attribute: it is automatically added to the root element of the child component and merged with its own classes. So in `Button.vue` and `SectionTitle.vue`, I removed the `className` prop completely, and `<SectionTitle class="text-5xl md:text-7xl">` still works.

## State management

### React state management

In React, local state is created with the `useState` hook, which returns the current value and a setter function. The component function runs again every time a setter is called. In `Contact.jsx`:

```jsx
const [formData, setFormData] = useState({ name: "", email: "", message: "" });
const [isSending, setIsSending] = useState(false);

setFormData({ ...formData, [e.target.name]: e.target.value });
```

The state must be treated as immutable, which is why I used the spread operator to create a new object at every change.

### Vue reactive state

In Vue, state is created with `ref()` or `reactive()`. A `ref` wraps a value, and it is read or modified in the script through `.value`. In the template, the `.value` is not needed because Vue unwraps it automatically. `reactive()` makes an object reactive directly. In `Contact.vue`:

```js
const formData = reactive({ name: "", email: "", message: "" });
const isSending = ref(false);

isSending.value = true;
```

Vue tracks which reactive values are used by the template and only updates the parts of the page that depend on a value that changed. The state is mutated directly, there is no setter. To reset the form, I used `Object.assign(formData, { name: "", email: "", message: "" })` instead of creating a new object.

For the validation, I used `computed()`. In React, `isNameValid` was a simple constant recalculated at every render. In Vue, the `<script setup>` only runs once, so a simple constant would never be updated. `computed()` creates a value that is recalculated automatically when the reactive data it depends on changes.

### Similarities and differences

Both frameworks have local component state, and changing it updates the interface automatically. The difference is the reactivity model. React is based on immutability and re-rendering: I call a setter, React runs the whole function again and compares the result. Vue is based on mutable reactive objects (built with JavaScript Proxies): I change a value directly and Vue knows exactly what to update. This was the most important concept to understand during the migration, because forgetting `.value` in the script, or using a plain constant instead of `computed()`, gives code that runs without errors but does not update the page.

## Lifecycle

### React lifecycle logic

In React, side effects are handled with the `useEffect` hook. The dependency array controls when it runs. In `Insights.jsx`, an empty array means the effect only runs once, after the first render:

```jsx
useEffect(() => {
  async function loadInsights() {
    try {
      const data = await getInsights();
      setInsights(data);
    } catch {
      setError("Unable to load insights.");
    }
  }
  loadInsights();
}, []);
```

### Vue lifecycle logic

In Vue, lifecycle hooks have explicit names. `onMounted` runs once, after the component has been inserted in the page. In `Insights.vue`:

```js
onMounted(async () => {
  try {
    insights.value = await getInsights();
  } catch {
    error.value = "Unable to load insights.";
  }
});
```

### Similarities and differences

Both versions load the data at the same moment, after the first render, and use the same `insightsService.js` with `async/await`. The difference is that React uses one generic hook for many situations, and the behavior depends on the dependency array, which is easy to get wrong. Vue has one function per moment of the lifecycle (`onMounted`, `onUpdated`, `onUnmounted`), so the intention is clearer. Vue also accepts an `async` function directly in `onMounted`, while in React I had to declare an inner `async` function because the `useEffect` callback must not return a Promise. For reactions to data changes, the Vue equivalent of `useEffect` with dependencies would be `watch` or `watchEffect`, but this project did not need them.

## Conditional rendering

### React conditional rendering

In React, conditions are written with JavaScript operators inside JSX. In `Insights.jsx`, the error message is displayed with the logical AND operator:

```jsx
{error && <p className="text-red-400">{error}</p>}
```

### Vue conditional rendering

In Vue, the `v-if` directive is placed directly on the element. `v-else-if` and `v-else` can follow it. In `Insights.vue`:

```vue
<p v-if="error" class="text-red-400">{{ error }}</p>
```

### Similarities and differences

In both cases, the element is not added to the DOM at all when the condition is false. React relies on JavaScript syntax (`&&`, ternary), which is flexible but can produce unexpected output, for example `0 && <p>` displays `0`. Vue uses a directive that reads like HTML and does not have this problem. Vue also has `v-show`, which keeps the element in the DOM and only toggles `display: none`. For conditional classes, both projects use expressions: the ternary in the form inputs (`isNameValid ? "focus:border-accent" : "focus:border-red-500"`) stayed the same, but in Vue it is placed in a `:class` array.

## Dynamic rendering

### React dynamic rendering

In React, lists are rendered with the JavaScript `.map()` method, and each element needs a unique `key`. In `Features.jsx`:

```jsx
{features.map((feature) => (
  <FeatureCard
    key={feature.title}
    icon={feature.icon}
    title={feature.title}
    description={feature.description}
  />
))}
```

### Vue dynamic rendering

In Vue, the `v-for` directive is placed on the element to repeat, and the `key` is bound with `:key`. In `Features.vue`:

```vue
<FeatureCard
  v-for="feature in features"
  :key="feature.title"
  :icon="feature.icon"
  :title="feature.title"
  :description="feature.description"
/>
```

When the index is needed, the syntax is `v-for="(insight, index) in insights"`, which I used in `Insights.vue` to make the first card larger.

### Similarities and differences

Both frameworks need a unique key to track elements efficiently, and the data files (`features.js`, `steps.js`, `insights.js`) are identical in both projects. The only change in the data was the import of the icons: `lucide-react` became `lucide-vue-next`. The way to render a component stored in a variable is different. In React, I renamed the prop (`icon: Icon`) and wrote `<Icon />`. In Vue, I used the built-in `<component :is="icon" />`.

During the migration, I also used `v-for` in places where the React version had repeated code. In `Header.jsx`, `Footer.jsx` and `Hero.jsx`, the navigation links, the social links and the four `StatCard` components were written by hand. In the Vue version, I moved them to small arrays in the script and rendered them with `v-for`. The result in the browser is the same, but the templates are shorter.

## Forms

### React form management

In React, the contact form uses controlled inputs. Each input receives its `value` from the state and an `onChange` handler that updates the state. I wrote one generic `handleChange` function that uses the `name` attribute:

```jsx
function handleChange(e) {
  setFormData({ ...formData, [e.target.name]: e.target.value });
}

<input name="name" value={formData.name} onChange={handleChange} />
```

### Vue form management

In Vue, the `v-model` directive creates a two-way binding between an input and a reactive value. It replaces both `value` and the change handler:

```vue
<input id="name" v-model="formData.name" name="name" type="text" />
```

The `handleChange` function was removed completely in the Vue version.

### Similarities and differences

Both versions have the same behavior: live validation of the three fields, a red or violet focus border, a disabled button while the form is invalid or sending, a simulated sending with a Promise and `setTimeout`, and a feedback message that changes. The validation rules are identical (name of at least 2 characters, email with `@` and `.`, message of at least 10 characters). The difference is the amount of code: React makes the data flow explicit (value in, event out), while `v-model` hides this logic and makes forms shorter. The `disabled` attribute works the same way, with `disabled={...}` in React and `:disabled="..."` in Vue.

## Events

### React event handling

In React, events are props in camelCase that receive a function, such as `onSubmit={handleSubmit}`. The handler receives the event object, and the default behavior must be stopped manually:

```jsx
async function handleSubmit(e) {
  e.preventDefault();
  ...
}
```

### Vue event handling

In Vue, events are listened to with `v-on` or its shortcut `@`, followed by the native event name in lowercase. Vue provides event modifiers, so the `preventDefault()` call is written directly in the template:

```vue
<form @submit.prevent="handleSubmit">
```

The `handleSubmit` function in `Contact.vue` therefore does not need the event parameter.

### Similarities and differences

In both frameworks, the handler is a normal JavaScript function declared in the component, and it can be `async`. The differences are the syntax (`onSubmit` against `@submit`) and the modifiers (`.prevent`, `.stop`, `.once`, key modifiers like `.enter`), which keep the handler focused on the logic instead of DOM details.

## Project organization

### React project structure

The React project contains `index.html`, `src/main.jsx` which mounts `<App />` in `#root` with `createRoot`, `src/App.jsx`, `src/global.css`, and the folders `components/` (`cards`, `layout`, `sections`, `ui`), `data/` and `services/`. ESLint uses the React Hooks and React Refresh plugins, and Vite uses `@vitejs/plugin-react`.

### Vue project structure

The Vue project has exactly the same structure, so it is easy to compare a file with its equivalent. `main.jsx` became `main.js`, which mounts the app in `#app` with `createApp(App).mount('#app')`. All `.jsx` components became `.vue` files in the same folders. The data and service files are plain JavaScript and were copied without change, except for the icon import. Vite uses `@vitejs/plugin-vue`, and ESLint uses `eslint-plugin-vue`. I turned off the `vue/multi-word-component-names` rule, because it requires names like `AppHeader`, and I wanted to keep the same names as in the React version.

### Similarities and differences

Both projects use Vite, the same `vite.config.js` options (`base: "./"`, port 3000, host `0.0.0.0`), the same Tailwind setup with `@tailwindcss/vite`, the same npm scripts and the same deployment with `gh-pages -e` into a separate subfolder. The main difference is the file format: a React component is a JavaScript module, while a Vue component is an SFC that needs a compiler step from the Vite plugin. The global CSS is imported the same way in `main.js` in both cases, with `global.css` and `bootstrap-icons/font/bootstrap-icons.css`.

## AI-assisted migration

### AI tools used

I used Claude as an AI assistant for this migration. I gave it the React source code and asked it to convert each component to a Vue SFC using the Composition API and `<script setup>`, while keeping the same classes, content and folder structure. I then reviewed the generated code file by file against the React version and the live React page.

### What worked well

The conversion of the static markup was very fast and accurate. Replacing `className` with `class`, `htmlFor` with `for`, `{value}` with `{{ value }}` and `.map()` with `v-for` is mechanical, and the AI did it correctly for every file. It also converted the `useEffect` in `Insights` to `onMounted` and the controlled inputs to `v-model` without problems. Because the Tailwind classes and `global.css` were reused as they were, the visual result matched the React version on the first build.

### What required manual corrections

Some points needed attention and verification:

- The form validation constants had to be wrapped in `computed()`. Written as simple constants, as in React, they would be calculated only once and the submit button would never become enabled.
- The `className` props of `Button` and `SectionTitle` were not needed anymore because of fallthrough attributes. I checked in the browser that the classes were correctly merged on the root element.
- The `as` prop of `SectionTitle` and the `icon` prop of `FeatureCard` required `<component :is>`, which does not exist in React.
- The default ESLint rule for multi-word component names failed on `Header`, `Hero` or `Footer`, so I had to decide between renaming the components and disabling the rule. I chose to disable it to keep the same names as the React project.
- Resetting the form needed `Object.assign` on the reactive object. Replacing the whole object, as in React, would break the reactivity of `formData`.

After each change, I ran `npm run lint` and `npm run build`, and I compared both pages side by side on desktop and mobile sizes.

### Lessons learned

The migration showed me that React and Vue share the same core ideas: components, props, local state, lifecycle, list rendering and conditional rendering. Most of the work was translating syntax, not redesigning the application. The real difference is the reactivity model, and this is also where the AI-generated code is the most likely to look correct but not work, because the code runs without any error. I learned that AI is very efficient for repetitive conversion, but the result must be checked with the linter, the build and the browser, and the developer must understand every line to find the subtle bugs. Having a well organized React project with separated data, services and small components made the migration much easier, because each file could be converted and checked independently.
