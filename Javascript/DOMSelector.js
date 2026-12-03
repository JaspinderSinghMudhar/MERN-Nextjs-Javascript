// ----------------------------------------------------------------
// DOM Selection

// getElementById
const elementById = document.getElementById('myElement');
console.log(elementById);

// getElementsByClassName
const elementsByClassName = document.getElementsByClassName('myClass');
console.log(elementsByClassName);

// getElementsByTagName
const elementsByTagName = document.getElementsByTagName('div');
console.log(elementsByTagName);

// querySelector
const firstElement = document.querySelector('.myClass');
console.log(firstElement);

// querySelectorAll
const allElements = document.querySelectorAll('.myClass');
console.log(allElements);

// ----------------------------------------------------------------
// Create and Append Elements
const newElement = document.createElement('p');
newElement.textContent = 'This is a new paragraph.';
document.body.appendChild(newElement);

// ----------------------------------------------------------------
// DOM Event Handling
const button = document.getElementById('myButton'); 
button.addEventListener('click', () => {
    alert('Button was clicked!');
})

// ---------------------------------------------------------------
// DOM Traversal
const parentElement = document.getElementById('parent');
const childElements = parentElement.children;
console.log(childElements);

// ---------------------------------------------------------------
// DOM Attribute Manipulation
const link = document.getElementById('myLink');
link.setAttribute('href', 'https://www.example.com');
console.log(link.getAttribute('href'));

// ---------------------------------------------------------------
// DOM Style Manipulation
const styledElement = document.getElementById('styledElement');
styledElement.style.color = 'blue';
styledElement.style.fontSize = '20px';

// class toggling
const toggleButton = document.getElementById('toggleButton');
toggleButton.addEventListener('click', () => {
    const element = document.getElementById('elementToToggle');
    element.classList.toggle('active');
});

// ---------------------------------------------------------------
// Text Content Manipulation
const textElement = document.getElementById('textElement');
textElement.textContent = 'Updated text content.';  

// ---------------------------------------------------------------
// Inner HTML Manipulation
const htmlElement = document.getElementById('htmlElement');
htmlElement.innerHTML = '<strong>Bold text</strong> and <em>italic text</em>.';

// ---------------------------------------------------------------
// DOM Removal
const elementToRemove = document.getElementById('elementToRemove');
elementToRemove.remove();