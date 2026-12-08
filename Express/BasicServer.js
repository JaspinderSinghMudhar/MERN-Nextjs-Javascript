// Step 1: Need to install Express usaing node package manager (npm) or yarn
// CMD: npm install express or npm i express


// Step 2: Import the express module
const express = require('express');
// Step 3: Create an instance of express and define a port number
const app = express()
// Step 4: Settting Port for the server to listen on
const port = 3000
// Step 5: Define a route for the root URL ('/') and send a response: Hello World!
app.get('/', (req, res) => {
  res.send('Hello World!');
})
// Step 6: Start the server and listen on the defined port
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


// Step 7: To run the server, use the command: 
// CMD: node BasicServer.js

// Step 7 Dev: To run the server in development mode with automatic restarts on file changes, you can use --watch directive with node (available in Node.js 18+):
// CMD: node --watch BasicServer.js