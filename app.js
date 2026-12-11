// 1

for (let i = 2; i <= 8; i++) {
    console.log(i);
}


// 2

for (let i = 5; i <= 35; i += 4) {
    console.log(i);
}


// 3

let result = 1;

for (let i = 3; i <= 8; i++) {
    result = result * i;
}

console.log(result);


// 4

const firstName = "Nini";
const lastName = "Kopadze";
const age = 28;

let person = {
    firstName: firstName,
    lastName: lastName,
    age: age
};

console.log(person.firstName + " " + person.lastName);


// 5

let salary = 1500;
let bonus;

if (salary <= 1000) {
    bonus = salary * 0.20;
} else if (salary <= 2000) {
    bonus = salary * 0.10;
} else if (salary <= 5000) {
    bonus = salary * 0.05;
} else {
    bonus = 0;
}

console.log(bonus);


// 6

let fruits = ["Apple", "Banana", "Orange"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}


// 7

fruits.unshift("Grapes");
fruits.push("Pineapples");

console.log(fruits);


// 8

let sum = 0;

for (let i = 1; i <= 34; i++) {
    sum = sum + i;
}

console.log(sum);