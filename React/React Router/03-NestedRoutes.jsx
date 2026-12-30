// EXAMPLE 3: A page inside another page
//
// Copy this file into your React app's src folder.
// In src/main.jsx, import this file and render <NestedRoutes />.
// Try /help and /help/faq.

import {
  BrowserRouter,
  Link,
  Outlet,
  Route,
  Routes,
} from "react-router";

function HelpLayout() {
  return (
    <section>
      <h2>Help</h2>
      <nav>
        <Link to="/help">Help home</Link>{" | "}
        <Link to="/help/faq">FAQ</Link>
      </nav>

      {/* The selected child page appears here. */}
      <Outlet />
    </section>
  );
}

function HelpHomePage() {
  return <p>This is the help home page.</p>;
}

function FaqPage() {
  return <p>FAQ: routes connect URLs to pages.</p>;
}

export default function NestedRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Both child pages use HelpLayout. */}
        <Route path="/help" element={<HelpLayout />}>
          {/* index is the default page for /help. */}
          <Route index element={<HelpHomePage />} />
          <Route path="faq" element={<FaqPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
