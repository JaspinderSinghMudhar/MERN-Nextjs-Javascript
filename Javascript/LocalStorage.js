// Local Storage in JavaScript is a web storage API that allows developers to store data in the browser.

// Set Item
localStorage.setItem('username', 'JohnDoe');

// Get Item
const username = localStorage.getItem('username');

// Remove Item
localStorage.removeItem('username');

// Clear All Items
localStorage.clear();


// JSON Object parsing and stringifying is often used when storing complex data structures in local storage, as local storage can only store strings. By converting objects to JSON strings, you can store them and later retrieve and parse them back into objects. 

// Store Json Object
const user = {
    name: 'John Doe',
    age: 30,
    email: "john.doe@example.com"
}

localStorage.setItem('user', JSON.stringify(user));

// Retrieve Json Object
const storedUser = JSON.parse(localStorage.getItem('user'));