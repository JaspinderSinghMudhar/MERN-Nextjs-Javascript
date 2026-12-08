// Routing

// GET retrieves data from the server.
// POST sends data to the server.
// PUT updates existing data on the server.
// DELETE removes data from the server.


// GET route
app.get('/', (req, res)=>{
    res.send('home page');
})


// POST route
app.use(express.json()) // Required to parse JSON data sent by the client.
app.post('/api/data', (req, res)=>{
    // Read the client's data and send a response.
    res.send(`Received: ${JSON.stringify(req.body)}`);
})

// PUT route
app.put('/user/:id', (req, res)=>{
    // Use the user ID from the URL to update the user's data in the database.
    res.send(`Updated data of ID${req.para.id}`);
})

// DELETE route
app.put('/user/:id', (req, res)=>{
    // Use the user ID from the URL to delete the user from the database.
    res.send(`Deleted data of ID${req.para.id}`);
})