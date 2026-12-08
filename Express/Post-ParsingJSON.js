// Step 1: Import the express module
const express = require('express');
// Step 2: Create an instance of express and define a port number
const app = express()

// Step 3: Parse incoming JSON and URL-encoded request bodies.
app.use(express.json())
app.use(express.urlencoded({extended:true}));


// Step 4: Define a POST route at '/api' to receive data from the client.
app.post('/api', (req, res) => {
    // Log the request body sent by the client.
    console.log(req.body)
    res.send('Hello World!');
})


// Use POSTMAN or github alternative tools to test APIs.