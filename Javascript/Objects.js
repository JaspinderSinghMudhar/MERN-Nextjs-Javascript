xyz = {
    name: "xyz",
    age: 30,
    greet: function() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

// Accessing object properties and methods
console.log(xyz.name); // Output: xyz
console.log(xyz['age']); // Output: 30
xyz.greet(); // Output: Hello, my name is xyz and I am 30 years old.

// Updating object properties
xyz.age = 31;
console.log(xyz.age); // Output: 31

// Adding new properties
xyz.city = "New York";
console.log(xyz.city); // Output: New York

// Deleting properties
delete xyz.city;
console.log(xyz.city); // Output: undefined

// Iterating over object properties
for (let key in xyz) {
    if (xyz.hasOwnProperty(key)) {
        console.log(`${key}: ${xyz[key]}`);
    }
}

// Checking if a property exists
if ('name' in xyz) {
    console.log("Property 'name' exists in xyz.");
}