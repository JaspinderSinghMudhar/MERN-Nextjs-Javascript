// These are default functions which help keep the code safe.
// They are used to wrap the node and provide additional functionality.

// This will only Work with commanjs Module type

function NodeWrapper(export, require, module, __filename, __dirname) {
}

// Export
module.exports = fn;

// Require
const fn = require('./file');

// Module
module.exports = fn;

// __filename
console.log(__filename); 
// Output: /Users/you/project/index.js

// __dirname
console.log(__dirname);  
// Output: /Users/you/project

// Common use case: building a safe path to a nearby file
const dataPath = path.join(__dirname, 'data.json');
// Output: //Users/you/project/data.json



// ------------------------------------------------------

// ES6 Modules (Node 20.11+)
console.log(import.meta.filename); // Equivalent to __filename
console.log(import.meta.dirname);  // Equivalent to __dirname