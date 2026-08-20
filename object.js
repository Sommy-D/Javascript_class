const obj = {
    name : "Ogbatu Chisom Anthony",
    gender : "Male",
    age : 30,
    complextion : "dark",
}
console.log(`${obj.name} is a young ${obj.age} years old ${obj.gender}, who is ${obj.complextion} in complexion.`)

// Creating an object
let student = {
    name: "Ngozi Adeyemi",
    age: 21,
    department: "Computer Science",
    isEnrolled: true
};

// Accessing values
console.log(student.name);       // "Ngozi Adeyemi"
console.log(student["age"]);     

let car = {
    brand: "Toyota",
    model: "Camry",
    year: 2022,
    color: " Black"
}
console.log(car.brand);
console.log(car.year);
car.color = "White";
car.price = 25000000;
console.log(car);

let theStudent = {
    name: "John",
    age: 20,
    course: "JavaScript",
    score: 85,
};
delete theStudent.age;
theStudent.score = 95;
theStudent.passed = true;
console.log(theStudent)

let newStudent = {
    name: "Mary",
    course: "Backend Development",
    scores: [70, 85, 90, 65]
};
console.log(newStudent.name);
console.log(newStudent.scores[3]);
newStudent.scores[0] = 80;
console.log(newStudent.scores);

let oldStudent = {
    name: "David",
    scores: [45, 72, 80, 38, 90]
};
let total = oldStudent.scores.reduce((sum,num) => sum + num, 0)
console.log(total);

let vehincle = {
    brand: "Toyota",
    model: "Camry",
    year: 2022,
    color: "Black"
};

let {brand, model, year, color} = vehincle;
console.log(`${brand}, ${model}, ${year}`);

let stud = {
    name: "John",
    score: 75
};
let updatedStud = {
    ...stud,
    score: 90
}
console.log(updatedStud)

function sitePlan() { console.log("Newly built structure") } sitePlan()

//Spread means: "Take the items out and spread them apart.
//With an array
let numbers = [10, 20, 30];
let newNumber = [...numbers]
console.log(newNumber)

//Spread can combine arrays
let first = [1, 2, 3, 4]
let second = [5, 6, 7, 8]
let combined = [0, ...first, ...second, 9]
console.log(combined)
//You can also add new values

//Spread with Objects
let person ={
    name: "Anthony",
    age: 28
};
let newPerson ={
    ...person
}
console.log(newPerson)

//spread can add or update the existing one
let guy ={
    name: "Chisom",
    age: 26,
    //add
    country: "Nigeria"
} //updated
let updatedGuy ={
    name: "Chisom",
    age: 30,
    country: "Nigeria"
};
console.log(updatedGuy)

//Rest operator ...
//Collect the remaining values

function add(...numbers) {
    return numbers.reduce((sum, num) => sum + num, 0);
}

console.log(add(10, 20, 30));

let scores = [70, 80, 90];
let newscores =[50, ...scores, 100];
console.log(newscores)

//addNumbers(10, 20, 30);
function add(...numbers){
    return numbers.reduce((sum, num)=> sum + num, 0);
}
console.log(add(10, 20, 30));
console.log(add(5, 10, 15, 20, 25));

//spread exercise
let user = {
    name: "John",
    age: 25
};
let updatedUser ={
    ...user
};
console.log(user)

//array
let frontend = ["HTML", "CSS", "JavaScript"];
let backend = ["Node.js", "MongoDB"];
let fullstack =[...frontend, ...backend];
console.log(fullstack);

//multiplyNumbers(2, 3, 4);
function multiple(...numbers){
    return numbers.reduce((multiplication, num)=> multiplication * num, 1);
}
console.log(multiple(2, 3, 4));
console.log(multiple(5, 2, 3));

//destructuring

let tScores = [90, 85, 70, 60, 50];
let[theFirst, theSecond, ...others]= tScores
console.log(tScores)

let mainStudent = {
    name: "David",
    age: 22,
    course: "Backend",
    score: 85,
    country: "Nigeria"
};
let{name, ...andOthers}= mainStudent;
console.log(mainStudent);