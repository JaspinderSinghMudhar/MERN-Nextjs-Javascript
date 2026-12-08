// `async`/`await` = Promises with cleaner, step-by-step syntax.

// Returns a Promise that finishes after a timer.
const xyz = () => {
    // `resolve` signals: "this task is done!"
    return new Promise(function (resolve) {
        // Nap for 2000ms (2s).
        setTimeout(() => {
            console.log('Waited for 2 Sec')
            // Wake up whoever is `await`ing this!
            resolve()
        }, 2000)
    })
}

// `async` unlocks `await` inside this function.
async function Docheck() {
    // Step 1: instant.
    console.log('Start')
    // Step 2: chill here until `xyz()` resolves (no app freeze).
    await xyz()
    // Step 3: runs right after the 2s nap ends.
    console.log('End')
}

// Fire it up: Start -> (2s) -> Waited for 2 Sec -> End.
Docheck()



// -----------------------------------------------------------------------


// `async` lets us use `await` inside this fetch function.
async function getUsers() {
    try {
        // 1. Send the network request and wait for the response headers.
        const response = await fetch('https://jsonplaceholder.typicode.com/users')

        // `fetch` only rejects on network failure, not HTTP errors like 404 or 500.
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`)
        }

        // 2. Read and parse the JSON body (also asynchronous, so `await` it).
        const users = await response.json()

        // 3. Use the data.
        console.log('Users:', users)
        return users
    } catch (error) {
        // Catches network issues, bad JSON, or errors thrown above.
        console.error('Failed to fetch users:', error.message)
    }
}

// Run the function.
getUsers()