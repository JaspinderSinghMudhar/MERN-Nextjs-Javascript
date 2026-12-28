import { useState } from "react";

function BasicForm() {
  // State stores the current input values; React updates the page when they change.
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // This function runs when the form is submitted.
  function handleSubmit(event) {
    // Stop the browser from reloading the page after submission.
    event.preventDefault();
    // View the submitted values in the browser's developer console.
    console.log("Name:", name);
    console.log("Email:", email);
  }
  return (
    <form onSubmit={handleSubmit}>
      {/* value connects each input to state; onChange updates it as you type. */}\
      <input
        type="text" placeholder="Name" value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <input
        type="email" placeholder="Email" value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      {/* A submit button runs the form's onSubmit handler. */}
      <button type="submit">Submit</button>
    </form>
  );
}

export default BasicForm;