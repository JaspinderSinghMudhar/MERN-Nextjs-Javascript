import { useState } from "react";

// Shows click and double-click events.
function ClickEvents() {
  const [clickCount, setClickCount] = useState(0);

  function handleClick() {
    setClickCount(clickCount + 1);
  }

  function handleDoubleClick() {
    setClickCount(0);
  }

  return (
    <section>
      <h2>Click events</h2>
      <button onClick={handleClick}>Click me</button>
      <p>Clicks: {clickCount}</p>
      <button onDoubleClick={handleDoubleClick}>Double-click to reset</button>
    </section>
  );
}

// Shows input, form, keyboard, focus, and blur events.
function FormEvents() {
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState("");
  const [message, setMessage] = useState("Type in the input.");

  function handleChange(event) {
    setName(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmittedName(name);
  }

  function handleKeyDown(event) {
    setMessage(`Key pressed: ${event.key}`);
  }

  function handleFocus() {
    setMessage("The input is focused.");
  }

  function handleBlur() {
    setMessage("The input lost focus.");
  }

  return (
    <section>
      <h2>Input and form events</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="event-name">Name: </label>
        <input
          id="event-name"
          value={name}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        <button type="submit">Submit</button>
      </form>
      <p>{message}</p>
      {submittedName && <p>Submitted name: {submittedName}</p>}
    </section>
  );
}

// Shows mouse enter and leave events.
function PointerEvents() {
  const [message, setMessage] = useState("Move your mouse over this text.");

  return (
    <section>
      <h2>Mouse events</h2>
      <p
        onMouseEnter={() => setMessage("Mouse entered.")}
        onMouseLeave={() => setMessage("Mouse left.")}
      >
        {message}
      </p>
    </section>
  );
}

// Lists useful event names and simple event-handler rules.
function EventReference() {
  return (
    <section>
      <h2>Quick reference</h2>
      <ul>
        <li>
          <code>onClick</code>: when an element is clicked.
        </li>
        <li>
          <code>onChange</code>: when an input value changes.
        </li>
        <li>
          <code>onSubmit</code>: when a form is submitted.
        </li>
        <li>
          <code>onKeyDown</code> and <code>onKeyUp</code>: when a key is
          pressed or released.
        </li>
        <li>
          <code>onFocus</code> and <code>onBlur</code>: when an element gains
          or loses focus.
        </li>
        <li>
          <code>onMouseEnter</code> and <code>onMouseLeave</code>: when the
          mouse enters or leaves an element.
        </li>
      </ul>

      <h3>Remember</h3>
      <ul>
        <li>React event names use camelCase, like onClick.</li>
        <li>
          Pass a function: <code>{"onClick={handleClick}"}</code>.
        </li>
        <li>
          Use <code>event.preventDefault()</code> to stop a form from reloading
          the page.
        </li>
      </ul>
    </section>
  );
}

// Keeps the page layout simple by rendering each example separately.
function EventsGuide() {
  return (
    <main>
      <h1>Common React Events</h1>
      <ClickEvents />
      <FormEvents />
      <PointerEvents />
      <EventReference />
    </main>
  );
}

export default EventsGuide;
