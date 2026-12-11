// This is the Express server file where we set up the EJS template engine.


// import ejs from 'ejs';
// const ejs = require('ejs');
// Either option works, depending on the project's module type.

import ejs from 'ejs';

app.set('view engine', 'ejs');

app.get('/', (req, res)=>{
    // Pass a server-side value directly to the HTML.
    const name = "Jassi"
    // "index" is the name of the file in the views folder: /views/index.ejs.
    res.render('index', {
        // Pass the username value to index.ejs as the "username" variable.
        username:name,
        // Add other variables here as needed.
    })
})


// File path: /views/index.ejs
// <p><%= username %> </p>
