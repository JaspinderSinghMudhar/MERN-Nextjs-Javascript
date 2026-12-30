// EXAMPLE 4: Navigate after a button click
//
// Copy this file into your React app's src folder.
// In src/main.jsx, import this file and render <NavigateAfterAction />.
// Click the button to go from /login to /welcome.

import {
  BrowserRouter,
  Route,
  Routes,
  useNavigate,
} from "react-router";

function LoginPage() {
  // useNavigate changes the URL from code after an action.
  const navigate = useNavigate();

  return (
    <section>
      <h2>Login page</h2>
      <button type="button" onClick={() => navigate("/welcome")}>
        Log in
      </button>
    </section>
  );
}

function WelcomePage() {
  return <h2>Welcome!</h2>;
}

export default function NavigateAfterAction() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/welcome" element={<WelcomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
