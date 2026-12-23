// Create a React component named FirstComponent.
function FirstComponent() {
  // Return the HTML-like JSX that React will display.
  return (
    <>
      {/* Use a React fragment to group elements without adding an extra HTML element. */}
      {/* Show a heading at the top of the page. */}
      <h1>My First React Component</h1>
      {/* Show a short message underneath the heading. */}
      <p>Hello! I am learning how React components work.</p>
    </>
  );
}

// Make this component available to other files.
export default FirstComponent;



// ===== Example: Using FirstComponent in App.jsx =====

// Import FirstComponent so App can render it.
import FirstComponent from '/components/FirstComponent';

// Define the App component that uses FirstComponent.
function App() {
  // Return the JSX that App will display.
  return (
    <>
      {/* Use a fragment to group elements without adding an extra HTML element. */}
      {/* Display the FirstComponent inside App. */}
      <FirstComponent />
    </>
  );
}
