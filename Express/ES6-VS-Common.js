// ES6 and CommonJS are two different module systems used in JavaScript for organizing and managing code.
// This is defined in the file called `package.json` and JavaScript development.
// --------------------------------------------------------------------


// ES6 Modules (ECMAScript 2015 Modules)
// ES6 modules use the `import` and `export` syntax to define and use modules.
// "type": "module" 
// Async/Await is supported in ES6 modules.

// Default Export
export default fn;
// Default Import
import fn from './module.js';
// Named Import
import { abc } from './xyz.js';
// Rename Import
import { abc as xyz } from './xyz.js';
// Dynamic Import
const mod = await import('./xyz.js'); // Need to use `await` in an async function or top-level await in ES modules


// CommonJS (Node.js Default Module System)
// CommonJS is the module system used in Node.js, which uses `require` and `module.exports` to define and use modules.
// "type": "commonjs" 
// Async/Await is supported in CommonJS modules. 
// Not required for the require statement, but can be used in the code that uses the imported module.

// Default Export
module.exports = fn;
// Default Import
const fn = require('./module.js');
// Named Import
const { abc } = require('./xyz.js');
// Rename Import
const { abc: xyz } = require('./xyz.js');
// Dynamic Import
const mod = require('./xyz.js');
