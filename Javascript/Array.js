const xyz =['apple', 'banana', 'cherry'];

// Iterating over the array using forEach
xyz.forEach((item, index) => {
    console.log(`Item at index ${index}: ${item}`);
});

// Adding new elements to the array
xyz.push('date');

// Removing the last element from the array
xyz.pop();

// Finding the index of an element
console.log(`Index of 'banana': ${xyz.indexOf('banana')}`);

// Removes the first element ('apple')
xyz.shift(); 

// Adds 'apricot' to the beginning of the array
xyz.unshift('apricot'); 

// ----------------------------------------------------------------
// Array Mapping
const xyzMapped = xyz.map((item) => {
    return item.toUpperCase();
});
console.log(xyzMapped); // Output: ['APRICOT', 'BANANA', 'CHERRY']


// ----------------------------------------------------------------
// Array Filtering
const xyzFiltered = xyz.filter((item) => {
    return item.startsWith('b');
});
console.log(xyzFiltered); // Output: ['banana']
