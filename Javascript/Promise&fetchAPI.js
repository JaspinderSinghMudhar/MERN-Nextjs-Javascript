// A Promise in JavaScript lets code wait for an asynchronous task to finish before running the next step.

fetch('https://example.com')
    .then((response) => {
        if (!response.ok) {
            // Check if response is not 200 then show the error inside the  IF.
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json(); // Returns the second Promise
    })
    .then((data) => {
        console.log(data); // Receives the parsed JSON
    })
    .catch((error) => {
        console.error('Fetch failed:', error); // Catches any error in the chain
    });
