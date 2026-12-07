// SetInterval use to run a function repeatedly after a specified interval of time. It will continue to run until it is stopped using clearInterval().

// Example:
function sayHello() {
    console.log('Hello, World!');
}

// Start the interval to call sayHello every 2 seconds (2000 milliseconds)
const intervalId = setInterval(sayHello, 2000);

// Stop the interval after 10 seconds (10000 milliseconds)
setTimeout(() => {
    clearInterval(intervalId);
    console.log('Stopped saying Hello.');
}, 10000);