// Import the useState Hook from React.
import { useState } from "react";

// Create a component that shows a counter.
function Counter() {
  // Create count state with an initial value of 0; setCount updates that value.
  const [count, setCount] = useState(0);

  // Return the JSX that React will show on the page.
  return (
    <main>
      {/* Use main to group the counter's content. */}
      {/* Show a title for this example. */}
      <h1>Counter with useState</h1>
      {/* Display the current value of count. */}
      <p>Current count: {count}</p>
      {/* Increase the previous count by 1 when this button is clicked. */}
      <button onClick={() => setCount((previousCount) => previousCount + 1)}>
        Increase
      </button>
      {/* Decrease the previous count by 1 when this button is clicked. */}
      <button onClick={() => setCount((previousCount) => previousCount - 1)}>
        Decrease
      </button>
      {/* Set count back to 0 when this button is clicked. */}
      <button onClick={() => setCount(0)}>Reset</button>
    </main>
  );
}

// useState details for beginners:
// - useState is a React Hook that lets a function component remember a value.
// - useState(0) sets the starting value to 0; React uses it when the component first renders.
// - The first array item, count, is the current state value.
// - The second array item, setCount, is the function used to update the state value.
// - Updating state with setCount makes React render the component again with the new value.
// - The updater callback receives the previous value, which is useful when the next value depends on it.
// - Do not change state directly; use its setter function instead.
// - Call Hooks at the top level of a component, not inside conditions, loops, or nested functions.

// Export Counter so another file can render this component.
export default Counter;