// Use this to host files on the server.

// Step 1: Create a folder named "public" in the project root.

// Step 2: Add the following code to the main server.js or index.js file to serve the folder's contents as static files.
app.use(express.static('public'))

