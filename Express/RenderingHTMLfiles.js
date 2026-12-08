// Send an HTML file to the browser from an Express route.


// Step 1: Load Node.js's path module to build file paths safely.

const path = require("path")

// Step 2: Create a route that sends the HTML file to the client.

app.get('/', (req, res)=>{
    // In CommonJS, __dirname is the path to the folder containing this file.
    res.sendFile(path.join(__dirname, "/dist/index.html"))
    // sendFile() sends the file as the response.
})