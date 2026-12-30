# React Router: Beginner Quick Guide

React Router lets a React app show different pages based on the URL, without
reloading the whole page. For example, `/` can show Home and `/about` can show
About.

## Install

In an existing React app, run this from the folder containing `package.json`:

```bash
npm install react-router
```

To try it in a new app made with Vite:

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm install react-router
npm run dev
```

This example uses React Router 7's declarative setup. In React Router 6,
install `react-router-dom` and change the imports below from `react-router` to
`react-router-dom`.

## Small working example

### `src/main.jsx`

Put the router around the app here. Vite's React template already has this
file; update its render code to:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
```

### `src/App.jsx`

Define the pages, navigation links, and URL-to-page mappings here:

```jsx
import { Link, Route, Routes } from "react-router";

function Home() {
  return <h1>Home page</h1>;
}

function About() {
  return <h1>About page</h1>;
}

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>{" | "}
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<h1>Page not found</h1>} />
      </Routes>
    </>
  );
}

export default App;
```

Open the local address shown by Vite. Click the links or visit `/about`
directly. `BrowserRouter` enables URL-based routing, `Routes` selects a
matching route, and `Route` connects a path to the React element to display.

## The essentials

- **`BrowserRouter`**: Set up once near the top of the app, usually in
  `src/main.jsx`.
- **`Routes` and `Route`**: Declare which page to render for each URL.
- **`Link`**: Navigate inside the app without a full-page reload. Prefer it to
  a regular `<a href="...">` for internal links.
- **Route parameters**: A path like `/users/:userId` has a variable segment.
  Read it in that page with `useParams()` from `react-router`.
- **`useNavigate()`**: Navigate from code, such as after a form is submitted.
  Use `Link` for ordinary clickable navigation.
- **Nested routes**: Put child routes inside a parent route and render them
  where the parent places `<Outlet />` (also imported from `react-router`).
- **Not found page**: A route with `path="*"` can display a 404-style page.

Keep page components and route definitions in `src/App.jsx` for a small app.
As it grows, move pages into files such as `src/pages/About.jsx` and import
them into the file where the routes are declared.

## Separate small examples

Each file below is a separate, small app example. Copy **one** file into your
React app's `src` folder, then import and render its default component in
`src/main.jsx`. Do not render multiple examples at once because each one has
its own `BrowserRouter`.

| File | What it shows |
| --- | --- |
| [01-BasicRoutes.jsx](./01-BasicRoutes.jsx) | Two pages, links, and a not-found page |
| [02-DynamicRoute.jsx](./02-DynamicRoute.jsx) | Reading a changing value from the URL |
| [03-NestedRoutes.jsx](./03-NestedRoutes.jsx) | Child pages rendered inside a parent page |
| [04-NavigateAfterAction.jsx](./04-NavigateAfterAction.jsx) | Going to another page after a button click |

For example, after copying `01-BasicRoutes.jsx` into `src`, use this in
`src/main.jsx`:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import BasicRoutes from "./01-BasicRoutes.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BasicRoutes />
  </StrictMode>,
);
```

For another example, replace the import and rendered component with that
file's default component. The component name is shown in its `export default
function` line.