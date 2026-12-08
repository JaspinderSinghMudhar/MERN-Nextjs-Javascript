// ============================================================================
// Node.js Modules Overview
// ============================================================================
// Node.js has 3 types of modules:
//   1. Built-in (Core Modules)
//   2. Local Modules (User-Built)
//   3. Third-Party Modules

// ----------------------------------------------------------------------------
// 1. Built-in (Core Modules)
// ----------------------------------------------------------------------------
// Pre-installed modules that come bundled with Node.js.

const fs = require('fs');

// ----------------------------------------------------------------------------
// 2. Local Modules (User-Built)
// ----------------------------------------------------------------------------
// Custom modules created in your own files and exported for reuse.

// --- math.js (Creating & Exporting the Module) ---
function add(a, b) {
  return a + b;
}

module.exports = { add };

// --- App.js (Importing & Using the Module) ---
const math = require('./math');

console.log(math.add(5, 5));// Output: 10

// ----------------------------------------------------------------------------
// 3. Third-Party Modules
// ----------------------------------------------------------------------------
// External packages installed via npm (e.g., `npm install express`).

const express = require('express');