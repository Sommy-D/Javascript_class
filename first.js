//Section A: Data Types Practice
/** Create variables for your name (string), age (number), and student status (boolean). 
    Log all three, and use typeof on each.
 * Create an array called shoppingList  with at least 4 items. 
    Log the array, then log typeof shoppingList. what do you notice?
 */
    //Variables
    const names = "Anthony Chisom Ogbatu";
    let age = 28;
    let isstudent = true;

    //log the Variables
    console.log(names);
    console.log(age);
    console.log(isstudent);

    //Use typeof (check their data type)
    console.log(typeof names);   //String
    console.log(typeof age);    //Number
    console.log(typeof isstudent);  //Boolean

    //Array
    let shoppingList = ['Beans', 'Rice', 'Egg', 'Yam'];

    //Log the array
    console.log(shoppingList);

    //check data type
    console.log(typeof shoppingList); //Objects

    //what do you notice?
    
    // I noticed that `shoppingList` is an object when I used `typeof`.
    // I did a little research and learned that arrays are actually objects in JavaScript. 




    //Section B: Arithmetic Operators
    /** Create num1 and num2. Log their sum, difference, product, and quotient.
     * Log the remainder of 17 divided by 5 (%).
     * price = 1500, discount = 200. Log the final price after discount (subtraction).
     */

    //create two numbers
    let num1 = 30;
    let num2= 10;

    //log
    console.log("sum:", num1 + num2);           //40
    console.log("difference:", num1 - num2);    //20
    console.log("product:", num1 * num2);       //300
    console.log("quotient:", num1 / num2);      //3

    //reminder
    console.log("reminder:", 17 % 5);           //2

    // Price after discount
    let price = 1500;
    let discount = 200;

    console.log("Final price:", price - discount);  //1300


    //Section C: Comparison operators
    /** a = 10, b = "10". Log the result of a == b and a === b. Add a comment explaining why they differ
     * score = 75. Log whether it's >= 50.
     */

    //
    let a = 10;
    let b = "10";

    //
    console.log(a==b); //true
    console.log(a===b); //false
    // == compares only the values, so JavaScript converts "10" (string) to 10 (number).
    // === compares both the value and the data type, so it returns false because one is a number and the other is a string.

    let score = 75;
    console.log(score >= 50); //true


    //Section D: Logical Operators
    /** hasTicket = true, hasID = false. Use && to check if the person can enter (needs both).
     * Using the same variables, use || to check if they can enter with just one.
     */

    let hasticket = true;
    let hasID = false;

    //if the person has both a ticket and an ID
    console.log(hasticket && hasID);  //false

    //if the person has either a ticket or an ID
    console.log(hasticket || hasID);  //true


    //Section E: Mini Project
    /** password = "1234", correctPassword = "1234". Log password === correctPassword.
     * Challenge: budget = 5000, itemPrice = 1200. Using &&, check: "Is the item affordable AND is the budget greater than 0?"
     */

    //password check
    let password = "1234";
    let correctpassword = "1234";

    console.log(password === correctpassword); //true

    //budget check
    let budget = 5000
    let itemprice = 1200

    // Check if the item is affordable and the budget is greater than 0
    console.log((budget >= itemprice) && (budget > 0));   //true