// EXAMPLE 2: Read a value from the URL
//
// Copy this file into your React app's src folder.
// In src/main.jsx, import this file and render <DynamicRoute />.
// Try the URL /users/42. The page will display the user ID: 42.

import { BrowserRouter, Link, Route, Routes, useParams } from "react-router";

function UserPage() {
  // :userId in the route is a variable. useParams reads its value.
  const { userId } = useParams();

  return <h2>User ID: {userId}</h2>;
}

export default function DynamicRoute() {
  return (
    <BrowserRouter>
      <p>
        {/* This link opens the route with userId set to 42. */}
        <Link to="/users/42">View user 42</Link>
      </p>

      <Routes>
        {/* The part after /users/ can be any user ID. */}
        <Route path="/users/:userId" element={<UserPage />} />
      </Routes>
    </BrowserRouter>
  );
}
