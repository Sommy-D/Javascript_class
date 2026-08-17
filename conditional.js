// create a user profile
const name = "Ogbatu Chisom Anthony";
let age = 28;
let height = 5.4

console.log(name, age, height);

let a = 20;
let b = 25;

console.log("a = " + a);
console.log("b = " + b);

//loops
for(e=0; e>=10; e++){
   console.log(e)
}


let myname = "Anthony"
let myage = 19;
console.log(`${myname} will be ${myage} by April`);



let family = ["Emeka", "Anthony", "Ogochukwu", "Chisom"]
family.reverse()
family.push("Chinedu", "Chinonso")
let fullNames = family.map((names) => `Ogbatu ${names}`)
console.log(fullNames)