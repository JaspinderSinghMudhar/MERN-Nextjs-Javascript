// Create a component that receives name and role as separate props.
function NamedPropsExample({ name, role }) {
  // Return the content that this component will display.
  return (
    <section>
      {/* Use a section to group the example's content. */}
      {/* Display the name received through the name prop. */}
      <h2>{name}</h2>
      {/* Display the role received through the role prop. */}
      <p>Role: {role}</p>
    </section>
  );
}

// Create an object variable containing profile information.
const profile = {
  // Store the person's name in the object.
  name: "Alex",
  // Store the person's role in the object.
  role: "React learner",
};

// Create a component that receives one prop named user.
function ObjectPropExample({ user }) {
  // Return the content using values from the user object.
  return (
    <section>
      {/* Use a section to group the example's content. */}
      {/* Read the name property from the user object. */}
      <h2>{user.name}</h2>
      {/* Read the role property from the user object. */}
      <p>Role: {user.role}</p>
    </section>
  );
}

// Create an App component to show both props examples.
function App() {
  // Return both examples so they appear on the page.
  return (
    <main>
      {/* Use a main element to group the page's content. */}
      {/* Pass name and role as two separate named props. */}
      <NamedPropsExample name="Sam" role="Developer" />
      {/* Pass the profile object as one prop named user. */}
      <ObjectPropExample user={profile} />
    </main>
  );
}

// Export App so the React app can render these examples.
export default App;