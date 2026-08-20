try {
    // Code that might fail goes here
    let result = 10 / 0;
    console.log(result);
    undefinedFunction(); // This will cause an error!
    console.log("This line will NOT run.");
} catch (error) {
    // This runs ONLY if something goes wrong
    console.log("An error occurred: " + error.message + " " + error.name);
}

console.log("The program continues here.");


try {
    let user = null;
    console.log(user.name); // Cannot read property of null
} catch (error) {
    console.log(error.name);    // "TypeError"
    console.log(error.message); // Cannot read properties of null
    console.log(error.stack);   // Full details and line number
}

function loadUserData(userId) {
    console.log("Starting to load data...");
    try {
        if (userId <= 0) {
            throw new Error("User ID must be greater than 0");
        }
        console.log("Data loaded for user: " + userId);
    } catch (error) {
        console.log("Failed: " + error.message);
    } finally {
        console.log("Loading complete. Closing connection."); // ALWAYS runs
    }
}

loadUserData(5);   // Data loaded for user: 5  -->  Loading complete.
loadUserData(-1);  // Failed: User ID must be...  -->  Loading complete.

