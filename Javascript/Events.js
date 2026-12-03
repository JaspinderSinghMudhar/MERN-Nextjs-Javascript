// Events in JavaScript are actions or occurrences that happen in the system you are programming, which the system tells you about so your code can respond to them.

// Click Event
const clickButton = document.getElementById('clickButton');
clickButton.addEventListener('click', () => {
    console.log('Button was clicked!');
});

// Mouseover Event
const hoverElement = document.getElementById('hoverElement');
hoverElement.addEventListener('mouseover', () => {
    console.log('Mouse is over the element!');
});

// Keydown Event
document.addEventListener('keydown', (event) => {
    console.log(`Key pressed: ${event.key}`);
});

// Form Submit Event
const form = document.getElementById('myForm'); 
form.addEventListener('submit', (event) => {
    event.preventDefault();
    console.log('Form submitted!');
});

// Input Event
const inputField = document.getElementById('inputField');
inputField.addEventListener('input', (event) => {
    console.log(`Input value: ${event.target.value}`);
});

// Change Event
const selectElement = document.getElementById('mySelect');
selectElement.addEventListener('change', (event) => {
    console.log(`Selected value: ${event.target.value}`);
});

// ---------------------------------------------------------------
// Event Delegation
const parentDiv = document.getElementById('parentDiv');
parentDiv.addEventListener('click', (event) => {
    if (event.target && event.target.matches('button.childButton')) {
        console.log(`Child button clicked: ${event.target.textContent}`);
    }
});

// ---------------------------------------------------------------
// Event propagation
const outerDiv = document.getElementById('outerDiv');
const innerDiv = document.getElementById('innerDiv');

outerDiv.addEventListener('click', () => {
    console.log('Outer div clicked!');
});

innerDiv.addEventListener('click', (event) => {
    console.log('Inner div clicked!');
    event.stopPropagation(); // Stops the event from bubbling up to the outer div
});
