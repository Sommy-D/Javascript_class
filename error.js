//try and catch error
/**An error is what happens when JavaScript cannot run your code
   because something went wrong. 
 * When an error occurs, JavaScript STOPS running and 
   shows an error message.
 */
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

//error inside catch
// When an error is caught, JavaScript gives you an error object with useful information about what went wrong.
try {
    let user = null;
    console.log(user.name); // Cannot read property of null
} catch (error) {
    console.log(error.name);    // "TypeError"
    console.log(error.message); // Cannot read properties of null
    console.log(error.stack);   // Full details and line number
}

/** The finally block ALWAYS runs, whether or not an error occurred. 
    Use it for cleanup tasks like closing a connection or 
    showing a "loading done" message.
*/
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

/** You can create and throw your own errors using the throw keyword. 
    This lets you set your own rules for what counts as invalid in your program.
 */
function registerStudent(name, age) {
    try {
        if (!name || name.trim() === "") {
            throw new Error("Name cannot be empty!");
        }
        if (age < 16 || age > 60) {
            throw new Error("Age must be between 16 and 60. Got: " + age);
        }
        console.log("Student registered: " + name + ", Age: " + age);
    } catch (error) {
        console.log("Registration failed: " + error.message);
    }
}

registerStudent("Bola Okafor", 22); // Student registered: Bola Okafor, Age: 22
registerStudent("", 22);            // Registration failed: Name cannot be empty!
registerStudent("Kemi", 12);        // Registration failed: Age must be between 16 and 60.


let students = [];

function addStudent(name, age, course) {
    try {
        if (!name) throw new Error("Name is required");
        if (age < 16)  throw new Error("Student must be at least 16 years old");

        let newStudent = { name, age, course, id: students.length + 1 };
        students.push(newStudent);
        console.log("Added: " + name);
    } catch (error) {
        console.log("Error: " + error.message);
    } finally {
        console.log("Total students: " + students.length);
    }
}

addStudent("Amaka Obi", 20, "Backend Engineering");
// Added: Amaka Obi | Total students: 1

addStudent("", 18, "Frontend");
// Error: Name is required | Total students: 1

// Get all students over 19 using filter
let seniors = students.filter(s => s.age > 19);
console.log(seniors.map(s => s.name)); // ["Amaka Obi"]
