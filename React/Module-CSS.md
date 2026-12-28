# Tailwind CSS in React

Tailwind provides ready-made utility classes. This guide shows how to use them
with `@apply` in two places: a regular CSS file or a CSS Module.

## The two CSS file types

- **Regular CSS:** use a `.css` file for classes available across your app.
- **CSS Module:** use a `.module.css` file for classes scoped to a component.

## [Install Tailwind in a React + Vite project](https://tailwindcss.com/docs/installation/using-vite)

If you do not have a project yet, create one:

```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
```

In the project folder, install Tailwind:

```bash
npm install tailwindcss @tailwindcss/vite
```

### Set up Vite

Add the Tailwind plugin to `vite.config.js`. Keep `react()` for a React app:

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Enables Tailwind in Vite.
  ],
});
```

### Load Tailwind's CSS

Use Tailwind's [`@import` directive](https://tailwindcss.com/docs/functions-and-directives#import-directive)
in your main CSS file, usually `src/index.css`:

```css
@import "tailwindcss"; /* Loads Tailwind and its utility classes. */
```

Make sure your entry file, usually `src/main.jsx`, imports that CSS file:

```js
import "./index.css"; // Loads the CSS into the app.
```

Start the app:

```bash
npm run dev
```

## Use [`@apply`](https://tailwindcss.com/docs/functions-and-directives#apply-directive) in a regular CSS file

`@apply` puts Tailwind utility styles inside your own CSS class:

```css
/* src/index.css */
@import "tailwindcss";

.button {
  @apply rounded bg-blue-600 px-4 py-2 text-white;
}
```

Then use that class in JSX:

```jsx
<button className="button">Save</button>
```

React uses `className` to apply the CSS class.

## Use `@apply` in a CSS Module

For a CSS Module, add Tailwind's
[`@reference` directive](https://tailwindcss.com/docs/functions-and-directives#reference-directive)
so Tailwind knows which utilities are available. Here the module is in
`src/components/`, and `index.css` is in `src/`. See the
[Vite CSS Modules guide](https://vite.dev/guide/features.html#css-modules)
for more about CSS Modules.

```css
/* src/components/Button.module.css */
@reference "../index.css";

.button {
  @apply rounded bg-blue-600 px-4 py-2 text-white;
}
```

Import and use the module class in your component:

```jsx
import styles from "./Button.module.css";

<button className={styles.button}>Save</button>
```

## How Tailwind works

1. You write Tailwind utilities after `@apply` in a CSS rule.
2. Tailwind turns those utilities into regular CSS.
3. React uses the CSS class, and the browser displays its styles.

**Remember:** use `@apply` in both CSS file types. A CSS Module also needs
`@reference` so Tailwind can find its utilities. This guide uses Tailwind v4;
older tutorials may show different setup steps.

See the official [Tailwind Vite installation guide](https://tailwindcss.com/docs/installation/using-vite)
and [Tailwind CSS directives reference](https://tailwindcss.com/docs/functions-and-directives)
for the latest details.
