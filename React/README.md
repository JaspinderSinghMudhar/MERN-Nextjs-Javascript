# React Project File Structure

React does not require a specific folder structure. This is a common setup for a JavaScript app created with Vite:

## Create a React App with Vite

Make sure Node.js and npm are installed, then run:

```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev
```

The Vite React template installs React and React DOM and includes the Vite configuration. Open the local URL printed in the terminal to view the app.

To add React to an existing project, install its packages with:

```bash
npm install react react-dom
```

## Project Structure

```text
my-react-app/
├── public/                 # Static files served as-is
├── src/
│   ├── assets/             # Images, fonts, and other imported assets
│   ├── components/         # Reusable UI components
│   ├── pages/              # Page-level components (often used with a router)
│   ├── hooks/              # Custom React hooks
│   ├── context/            # Shared state using React Context
│   ├── services/           # API calls and other service functions
│   ├── App.jsx             # Root app component
│   ├── main.jsx            # Entry point that renders the React app
│   └── index.css           # Global styles
├── index.html              # HTML document Vite uses
├── .env                    # Environment variables
├── package.json            # Dependencies and scripts
└── vite.config.js          # Vite configuration
```

`src/` is where most application code lives. 
Keep components and folders organized around the needs of your app;
folders such as `pages/`, `hooks/`, and `services/` are optional conventions, not React requirements.

## React Notes

- Use `className` instead of `class` when adding CSS classes to JSX elements.
- Use the VS Code extension **ES7+ React/Redux/React-Native snippets** for React code snippets.

