# Tailwind CSS with CSS Files

This guide uses Tailwind utilities only inside CSS files with `@apply`:

1. A regular CSS file, for styles used across the app.
2. A CSS Module, for styles scoped to a component.

## Common Tailwind utilities

These are common utilities you can put after `@apply`. This is a quick
reference, not a complete list.

| Purpose | Tailwind utility | CSS property or effect |
| --- | --- | --- |
| Padding on all sides | `p-4` | `padding` |
| Horizontal padding | `px-4` | `padding-left`, `padding-right` |
| Margin on all sides | `m-4` | `margin` |
| Top margin | `mt-4` | `margin-top` |
| Width | `w-full` | `width: 100%` |
| Height | `h-screen` | `height: 100vh` |
| Font size | `text-xl` | `font-size` |
| Font weight | `font-bold` | `font-weight` |
| Text color | `text-blue-600` | `color` |
| Text alignment | `text-center` | `text-align: center` |
| Background color | `bg-white` | `background-color` |
| Border | `border` | `border-width` |
| Rounded corners | `rounded-lg` | `border-radius` |
| Shadow | `shadow-md` | `box-shadow` |
| Flex layout | `flex` | `display: flex` |
| Center flex items | `items-center` | `align-items: center` |
| Space between flex items | `justify-between` | `justify-content: space-between` |
| Space between children | `gap-4` | `gap` |
| Grid layout | `grid` | `display: grid` |
| Hide an element | `hidden` | `display: none` |

Numbers such as `4` and `xl` are part of Tailwind's spacing and size scales.
For example, `p-4` adds padding and `text-xl` sets a larger font size.

## Number scales

### Spacing scale

Tailwind's default spacing step is `0.25rem` (usually 4px). The same number
works with padding (`p-`), margin (`m-`), and gap (`gap-`).

| Suffix | CSS value | Example in CSS |
| --- | --- | --- |
| `1` | `0.25rem` | `@apply p-1;` means `padding: 0.25rem;` |
| `2` | `0.5rem` | `@apply p-2;` means `padding: 0.5rem;` |
| `3` | `0.75rem` | `@apply p-3;` means `padding: 0.75rem;` |
| `4` | `1rem` | `@apply p-4;` means `padding: 1rem;` |
| `5` | `1.25rem` | `@apply p-5;` means `padding: 1.25rem;` |
| `6` | `1.5rem` | `@apply p-6;` means `padding: 1.5rem;` |
| `8` | `2rem` | `@apply gap-8;` means `gap: 2rem;` |
| `12` | `3rem` | `@apply m-12;` means `margin: 3rem;` |

Other useful spacing suffixes include `0`, `0.5`, `1.5`, `2.5`, `3.5`, `7`,
`10`, `16`, and `24`. The scale continues beyond these examples.

### Text size scale

The `text-` scale sets font size (and its default line height).

| Tailwind utility | Font size |
| --- | --- |
| `text-xs` | `0.75rem` |
| `text-sm` | `0.875rem` |
| `text-base` | `1rem` |
| `text-lg` | `1.125rem` |
| `text-xl` | `1.25rem` |
| `text-2xl` | `1.5rem` |
| `text-3xl` | `1.875rem` |
| `text-4xl` | `2.25rem` |

`sm` in `text-sm` means a text size. `sm:` at the start of a utility means a
screen breakpoint, explained below.

### Color shade scale

Color numbers go from lighter to darker. For example, `blue-50` is very light
blue and `blue-950` is very dark blue.

| Shade suffix | General shade |
| --- | --- |
| `50`, `100` | Very light |
| `200`, `300` | Light |
| `400`, `500` | Middle shades |
| `600`, `700` | Dark |
| `800`, `900`, `950` | Very dark |

Use the color and shade together, such as `bg-blue-100` or `text-blue-700`.
Exact colors depend on the color name.

## Responsive breakpoints and ranges

> **MOBILE-FIRST: START SMALL, THEN SCALE UP**
>
> - **No breakpoint prefix**: the style applies at every screen size.
> - **With a prefix**: the style starts at that breakpoint and stays on at
>   larger sizes. It does **not** mean “only at this size.”
> - First set the mobile style, then add breakpoint changes for wider screens.
>
> **Remember:** `sm:` starts at `640px`; it does not mean “small phones only.”

Breakpoints build upward in this order: **base → sm → md → lg → xl → 2xl**.

| Prefix | Starts at | Approx. pixels | CSS `@media` query |
| --- | --- | --- | --- |
| `sm:` | `40rem` | `640px` | `@media (min-width: 40rem)` |
| `md:` | `48rem` | `768px` | `@media (min-width: 48rem)` |
| `lg:` | `64rem` | `1024px` | `@media (min-width: 64rem)` |
| `xl:` | `80rem` | `1280px` | `@media (min-width: 80rem)` |
| `2xl:` | `96rem` | `1536px` | `@media (min-width: 96rem)` |
| `md:max-lg:` | `48rem` to below `64rem` | `768px` to below `1024px` | `@media (min-width: 48rem) and (max-width: 63.999rem)` |

## What these scales look like in CSS

Here is a regular CSS class using the scales above:

```css
.card {
  @apply rounded-lg bg-white p-4 text-sm shadow-md;
}
```

This applies rounded corners, a white background, `1rem` padding, small text,
and a medium shadow to `.card`.

## Install in Next.js

If you do not have a Next.js project yet:

```bash
npx create-next-app@latest my-next-app
cd my-next-app
```

In the Next.js project folder, install Tailwind:

```bash
npm install tailwindcss @tailwindcss/postcss postcss
```

Create `postcss.config.mjs` in the project root:

```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {}, // Connects Tailwind to Next.js's CSS build.
  },
};

export default config;
```

In `app/globals.css`, load Tailwind and create a reusable class:

```css
@import "tailwindcss";

.button {
  @apply rounded-lg bg-blue-600 px-4 py-2 text-white;
}
```

The Next.js starter app imports `app/globals.css` from `app/layout.js`. Use the
class in a component with `className="button"`.

Start Next.js:

```bash
npm run dev
```

## Install in a MERN app

Tailwind is for the React frontend. You do not install it in the Express or
MongoDB backend. If your MERN project already has a React frontend, run the
commands inside that frontend's folder.

For a new React frontend made with Vite:

```bash
npm create vite@latest client -- --template react
cd client
npm install
npm install tailwindcss @tailwindcss/vite
```

In `vite.config.js`, add the Tailwind plugin:

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Connects Tailwind to Vite.
  ],
});
```

In `src/index.css`, load Tailwind and add a reusable class:

```css
@import "tailwindcss";

.button {
  @apply rounded-lg bg-blue-600 px-4 py-2 text-white;
}
```

Make sure `src/main.jsx` imports the CSS file:

```js
import "./index.css";
```

Use the class in JSX with `className="button"`, then start the frontend:

```bash
npm run dev
```

## Use `@apply` in a CSS Module

A CSS Module keeps styles local to its component. In Tailwind v4, use
`@reference` to let the module access Tailwind utilities without importing all
the styles again.

For a module at `src/components/Button.module.css` and global CSS at
`src/index.css`:

```css
@reference "../index.css";

.button {
  @apply rounded-lg bg-blue-600 px-4 py-2 text-white;
}
```

Import the module and use its class:

```jsx
import styles from "./Button.module.css";

<button className={styles.button}>Save</button>
```

For a Next.js module in `app/components/Button.module.css`, use
`@reference "../globals.css";` instead.

## Remember

- `@apply` puts Tailwind utilities inside a CSS class.
- Use a regular `.css` file for shared classes or `.module.css` for local ones.
- Use `@reference` in a CSS Module so Tailwind v4 can find its utilities.
- This guide uses Tailwind v4; older tutorials may have different setup steps.

See the [Next.js installation guide](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
and [Vite installation guide](https://tailwindcss.com/docs/installation/using-vite)
for the latest details.