// EXAMPLE 1: Basic pages and links
//
// Copy this file into your React app's src folder.
// In src/main.jsx, import this file and render <BasicRoutes />.
// Install React Router 7 with: npm install react-router
// For React Router 6, use "react-router-dom" instead of "react-router".

import { BrowserRouter, Link, Route, Routes } from "react-router";

function HomePage() {
  return <h2>Home page</h2>;
}

function AboutPage() {
  return <h2>About page</h2>;
}

function NotFoundPage() {
  return <h2>Page not found</h2>;
}

export default function BasicRoutes() {
  return (
    // BrowserRouter enables URL navigation in the browser.
    <BrowserRouter>
      <nav>
        {/* Link changes pages without reloading the whole website. */}
        <Link to="/">Home</Link>{" | "}
        <Link to="/about">About</Link>
      </nav>

      {/* Routes picks a page based on the current URL. */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        {/* * matches a URL that has no page above. */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
