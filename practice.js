//Arithmetic
let price = 15000;
let quantity = 3;
let discount = 2000;
// total cost and discount
console.log(price * quantity);
console.log(price * quantity - discount);

//comaprison
let age = 28
//comparison
console.log(age > 18);
console.log(age === 28);
console.log(age <= 25);

//if/else

let score = 67;
if(score < 50){
    console.log("FAIL")
}else if(score >= 50 && score <= 69){
    console.log("PASS")
}else if(score >= 70){
    console.log("EXCELLENT")
}else{
    console.log("NOT A PARTICIPANT")
}

//LOGICAL OPERATOR
let hisAge = 22;
let hasID = true;
console.log(hisAge >= 18 && hasID)
console.log(hisAge < 18 || !hasID)

//assignment
let balance = 10000;
console.log(balance += 5000);
console.log(balance -= 2000);
console.log(balance *= 2);
console.log(balance /=2);

//modulus
let number = 17;
console.log(number % 5)
if(number % 2 === 0){
    console.log(`${number} is even`)
}else {
    console.log(`${number} is odd`)
}

// challenge
let username = "Anthony";
let himAge = 28;
let hisScore = 75;

//age must be 18
if(himAge >= 18){
    console.log(`Welcome ${username}, you are eligible`)
}else {
    console.log(`sorry ${username}, you are not eligible`)
}if(hisScore >= 70){
    console.log("Your score is excellent")
}else if(hisScore >= 50 && hisScore <= 69){
    console.log("Your score is pass")
}else if(hisScore < 50){
    console.log("Your is score is fail")
}