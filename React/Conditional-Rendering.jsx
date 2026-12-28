/*
+----------------+------------------------+---------------------------+----------------------------------+
| Method         | Syntax                 | When to use               | Example                          |
+----------------+------------------------+---------------------------+----------------------------------+
| if/else        | if (condition) { ... }  | Choose before returning   | if (ready) text = "Ready";       |
|                | else { ... }            | JSX                       | else text = "Please wait";       |
| Ternary        | condition ? A : B       | Choose one of two results | isOn ? "On" : "Off"              |
| Logical AND    | condition && content    | Show only when true       | hasMail && <p>New mail</p>       |
+----------------+------------------------+---------------------------+----------------------------------+
*/


// --------------------------------------------------------------------
// Import useState so the examples can update when a button is clicked.
import { useState } from "react";

// Show different text with if/else before returning JSX.
function LoginStatusExample() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  let message;

  // Use if/else when you want to prepare a value before the return.
  if (isLoggedIn) {
    message = "Welcome back! You are logged in.";
  } else {
    message = "Please log in to continue.";
  }

  return (
    <section>
      <p>{message}</p>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Log out" : "Log in"}
      </button>
    </section>
  );
}


// -------------------------------------------------------------
// Use the ternary operator to choose between two pieces of JSX.
function WeatherExample() {
  const [isSunny, setIsSunny] = useState(true);

  return (
    <>
      <p>
        {isSunny
          ? "It is sunny. Wear sunglasses!"
          : "It is cloudy. Take a jacket!"}
      </p>
      <button onClick={() => setIsSunny(!isSunny)}>Change the weather</button>
    </>
  );
}


// ------------------------------------------------------------------
// Use && when you only want to show something if a condition is true.
function MessagesExample() {
  const [unreadMessages, setUnreadMessages] = useState(2);

  return (
    <>
      <h2>3. Using &&</h2>
      <p>You have {unreadMessages} unread messages.</p>
      {unreadMessages > 0 && <p>Check your inbox for new messages.</p>}
      <button onClick={() => setUnreadMessages(unreadMessages + 1)}>
        Add a message
      </button>
      <button onClick={() => setUnreadMessages(0)}>Read all messages</button>
    </>
  );
}
