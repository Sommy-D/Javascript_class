// loops
for (let i = 0; i <= 10; i++){
    console.log(i * 2);
}

function gradingsystem (score){
    if (score >= 70 && score <= 100) {
        return " A "
    } else if (score >= 50 && score <= 69){
        return "B"
    } else if (score >= 0 && score <= 49){
        return "F"
    }
}
console.log(gradingsystem(85))

let val = parseFloat('2.3') + parseFloat('2.4');
console.log("2.3 + 2.4 = " + val );

function parse() {
    console.log("2.3 + 2.4 = "
        +(parseFloat ('2.3') +
    parseFloat('2.4')). toFixed(2));
}
parse()

// name declaration
const name = "Anthony";
console.log(" my name is " + name); // My name is Anthony

// age and county declaration
let age = 27;
const country = "Nigeria."
console.log(' I am ' + age + ' years old and I live in ' + country );

// comparison operators
let score = 85;
console.log(score > 80);    // True
console.log(score < 90);    //True
console.log(score === 85);  //True
console.log(score !== 70);  //True

// temeperature
let temperature = 32;
console.log(temperature >= 30); //true
console.log(temperature <= 20); //false

//logical operators
let ifage = 20;
let hasID = true;
if(ifage >= 18 && hasID){
    console.log(ifage + ' is allowed')
}else
    console.log(ifage + ' not allowed')

let username = "Anthony";
let password = "12345";

if(username === password && username == password){
     console.log(password + " is successful")
}else{
    console.log("unsuccessful")
}

let isRaining = false;
let hasUmbrella = false;
console.log(isRaining || hasUmbrella);

//loop
for(let i = 1; i <= 20; i++){
    console.log(i)
}

for(let e = 20; e >= 1; e--){
    console.log(e)
}

//even numbers
for(let x = 1; x <= 10; x++){
    console.log(x * 2)
}

for(let x = 1; x <= 12; x++){
    console.log(x * 3)
}

//loops
for(let p = 10; p >= 0; p--){
    console.log(p * 10)
}

let loginAttempts = 1
while(loginAttempts <= 3){
    console.log("attempts number " + loginAttempts)
    loginAttempts++
}

for(let m = 1; m <= 10; m++){
    console.log(m * 2)
}

for(let w = 10; w >= 1; w--){
    console.log(w)
}

for(i = 0; i <= 10; i++){
    console.log(`7 x ${i} = ${7 * i}`);
}


function sayhello() {
    console.log("Hello, Anthony!");
}

sayhello();
sayhello();

function sayhello() {
    console.log("Hello, Anthony!");
}

sayhello();

let firstName = "Anthony";
let lastName = "Ogbatu";
console.log(firstName + ' ' + lastName);

let greeting = "Hello ";
greeting += "Ogbatu Anthony"
console.log(greeting)

//multiplication
for(p=1; p <= 12; p++){
    console.log('3 x ' + p + " = " + (3 * p));
}

let loginintoAttempts = 0;
while(loginintoAttempts <= 3){
    console.log("attempt" + loginintoAttempts)
    loginintoAttempts ++
}

let scores = [20, 12, 25, 15]
for(let newScore = 0; newScore < scores.length; newScore++){
    console.log(scores[newScore] + 20)
}