//  Throw and Catch Example

function riskyFunction() {
    // Simulating a risky operation that may throw an error
    if (Math.random() > 0.5) {
        // Setup a error.message
        throw new Error('Random error occurred!'); 
    }
    // Return a success message if no error occurs
    return 'Success!'; 
}

try {
    // Attempt to execute the risky function
    const result = riskyFunction();
    console.log(result);
} catch (error) {
    // OUTPUT: Caught an error: Random error occurred!
    console.error('Caught an error:', error.message); 
} finally {
    // This block will always execute, regardless of whether an error was thrown or not
    // OUTPUT: Execution finished.
    console.log('Execution finished.');
}