# Tailwind CSS with CSS Files

This guide uses Tailwind utilities only inside CSS files with `@apply`:

1. A regular CSS file, for styles used across the app.
2. A CSS Module, for styles scoped to a component.

For the React CSS Modules guide, see [React/Module-CSS.md](./React/Module-CSS.md).

## Common Tailwind utilities

These are common utilities you can put after `@apply`. This is a quick
reference, not a complete list.

| Purpose | Tailwind utility | CSS property or effect | Official docs |
| --- | --- | --- | --- |
| Padding on all sides | `p-4` | `padding` | [Padding](https://tailwindcss.com/docs/padding) |
| Horizontal padding | `px-4` | `padding-left`, `padding-right` | [Padding](https://tailwindcss.com/docs/padding) |
| Margin on all sides | `m-4` | `margin` | [Margin](https://tailwindcss.com/docs/margin) |
| Top margin | `mt-4` | `margin-top` | [Margin](https://tailwindcss.com/docs/margin) |
| Width | `w-full` | `width: 100%` | [Width](https://tailwindcss.com/docs/width) |
| Height | `h-screen` | `height: 100vh` | [Height](https://tailwindcss.com/docs/height) |
| Font size | `text-xl` | `font-size` | [Font size](https://tailwindcss.com/docs/font-size) |
| Font weight | `font-bold` | `font-weight` | [Font weight](https://tailwindcss.com/docs/font-weight) |
| Text color | `text-blue-600` | `color` | [Text color](https://tailwindcss.com/docs/color) |
| Text alignment | `text-center` | `text-align: center` | [Text alignment](https://tailwindcss.com/docs/text-align) |
| Background color | `bg-white` | `background-color` | [Background color](https://tailwindcss.com/docs/background-color) |
| Border | `border` | `border-width` | [Border width](https://tailwindcss.com/docs/border-width) |
| Rounded corners | `rounded-lg` | `border-radius` | [Border radius](https://tailwindcss.com/docs/border-radius) |
| Shadow | `shadow-md` | `box-shadow` | [Box shadow](https://tailwindcss.com/docs/box-shadow) |
| Flex layout | `flex` | `display: flex` | [Display](https://tailwindcss.com/docs/display) |
| Center flex items | `items-center` | `align-items: center` | [Align items](https://tailwindcss.com/docs/align-items) |
| Space between flex items | `justify-between` | `justify-content: space-between` | [Justify content](https://tailwindcss.com/docs/justify-content) |
| Space between children | `gap-4` | `gap` | [Gap](https://tailwindcss.com/docs/gap) |
| Grid layout | `grid` | `display: grid` | [Display](https://tailwindcss.com/docs/display) |
| Hide an element | `hidden` | `display: none` | [Display](https://tailwindcss.com/docs/display) |

Numbers such as `4` and `xl` are part of Tailwind's spacing and size scales.
For example, `p-4` adds padding and `text-xl` sets a larger font size.

## Number scales

### Spacing scale

Tailwind's default spacing step is `0.25rem` (usually 4px). The same number
works with [padding](https://tailwindcss.com/docs/padding), [margin](https://tailwindcss.com/docs/margin),
and [gap](https://tailwindcss.com/docs/gap).

| Suffix | CSS value | Example in CSS |
| --- | --- | --- |
| `1` | `0.25rem` | [`@apply p-1`](https://tailwindcss.com/docs/padding) means `padding: 0.25rem;` |
| `2` | `0.5rem` | [`@apply p-2`](https://tailwindcss.com/docs/padding) means `padding: 0.5rem;` |
| `3` | `0.75rem` | [`@apply p-3`](https://tailwindcss.com/docs/padding) means `padding: 0.75rem;` |
| `4` | `1rem` | [`@apply p-4`](https://tailwindcss.com/docs/padding) means `padding: 1rem;` |
| `5` | `1.25rem` | [`@apply p-5`](https://tailwindcss.com/docs/padding) means `padding: 1.25rem;` |
| `6` | `1.5rem` | [`@apply p-6`](https://tailwindcss.com/docs/padding) means `padding: 1.5rem;` |
| `8` | `2rem` | [`@apply gap-8`](https://tailwindcss.com/docs/gap) means `gap: 2rem;` |
| `12` | `3rem` | [`@apply m-12`](https://tailwindcss.com/docs/margin) means `margin: 3rem;` |

Other useful spacing suffixes include `0`, `0.5`, `1.5`, `2.5`, `3.5`, `7`,
`10`, `16`, and `24`. The scale continues beyond these examples.

### [Text size scale](https://tailwindcss.com/docs/font-size)

The `text-` scale sets font size (and its default line height).

| Tailwind utility | Font size |
| --- | --- |
| [`text-xs`](https://tailwindcss.com/docs/font-size) | `0.75rem` |
| [`text-sm`](https://tailwindcss.com/docs/font-size) | `0.875rem` |
| [`text-base`](https://tailwindcss.com/docs/font-size) | `1rem` |
| [`text-lg`](https://tailwindcss.com/docs/font-size) | `1.125rem` |
| [`text-xl`](https://tailwindcss.com/docs/font-size) | `1.25rem` |
| [`text-2xl`](https://tailwindcss.com/docs/font-size) | `1.5rem` |
| [`text-3xl`](https://tailwindcss.com/docs/font-size) | `1.875rem` |
| [`text-4xl`](https://tailwindcss.com/docs/font-size) | `2.25rem` |

`sm` in `text-sm` means a text size. `sm:` at the start of a utility means a
screen breakpoint, explained below.

### [Color shade scale](https://tailwindcss.com/docs/colors)

Color numbers go from lighter to darker. For example, `blue-50` is very light
blue and `blue-950` is very dark blue.

| Shade suffix | General shade |
| --- | --- |
| `50`, `100` | Very light |
| `200`, `300` | Light |
| `400`, `500` | Middle shades |
| `600`, `700` | Dark |
| `800`, `900`, `950` | Very dark |

Use the color and shade together, such as
[`bg-blue-100`](https://tailwindcss.com/docs/background-color) or
[`text-blue-700`](https://tailwindcss.com/docs/color). Exact colors depend on
the color name; see the [color palette reference](https://tailwindcss.com/docs/colors).

## [Responsive breakpoints and ranges](https://tailwindcss.com/docs/responsive-design)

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
| [`sm:`](https://tailwindcss.com/docs/responsive-design) | `40rem` | `640px` | [`@media (min-width: 40rem)`](https://tailwindcss.com/docs/responsive-design) |
| [`md:`](https://tailwindcss.com/docs/responsive-design) | `48rem` | `768px` | [`@media (min-width: 48rem)`](https://tailwindcss.com/docs/responsive-design) |
| [`lg:`](https://tailwindcss.com/docs/responsive-design) | `64rem` | `1024px` | [`@media (min-width: 64rem)`](https://tailwindcss.com/docs/responsive-design) |
| [`xl:`](https://tailwindcss.com/docs/responsive-design) | `80rem` | `1280px` | [`@media (min-width: 80rem)`](https://tailwindcss.com/docs/responsive-design) |
| [`2xl:`](https://tailwindcss.com/docs/responsive-design) | `96rem` | `1536px` | [`@media (min-width: 96rem)`](https://tailwindcss.com/docs/responsive-design) |
| [`md:max-lg:`](https://tailwindcss.com/docs/responsive-design) | `48rem` to below `64rem` | `768px` to below `1024px` | [`@media (min-width: 48rem) and (max-width: 63.999rem)`](https://tailwindcss.com/docs/responsive-design) |

## What these scales look like in CSS

Here is a regular CSS class using the scales above with
[`@apply`](https://tailwindcss.com/docs/functions-and-directives#apply-directive):

```css
.card {
  @apply rounded-lg bg-white p-4 text-sm shadow-md;
}
```

This applies rounded corners, a white background, `1rem` padding, small text,
and a medium shadow to `.card`.

## [Install in Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)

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

In `app/globals.css`, use
[`@import`](https://tailwindcss.com/docs/functions-and-directives#import-directive)
to load Tailwind and create a reusable class:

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

## [Install in a MERN app with Vite](https://tailwindcss.com/docs/installation/using-vite)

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

In `src/index.css`, use
[`@import`](https://tailwindcss.com/docs/functions-and-directives#import-directive)
to load Tailwind and add a reusable class:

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
[`@reference`](https://tailwindcss.com/docs/functions-and-directives#reference-directive)
to let the module access Tailwind utilities without importing all the styles again.
See the [Vite CSS Modules guide](https://vite.dev/guide/features.html#css-modules)
or [Next.js CSS Modules guide](https://nextjs.org/docs/app/getting-started/css#css-modules)
for how CSS Modules work in those frameworks.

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

See the official [Next.js installation guide](https://tailwindcss.com/docs/installation/framework-guides/nextjs),
[Vite installation guide](https://tailwindcss.com/docs/installation/using-vite),
[theme reference](https://tailwindcss.com/docs/theme), and
[CSS directives reference](https://tailwindcss.com/docs/functions-and-directives)
for more details.