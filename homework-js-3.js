//1
function maxNum(m, n) {
    if (m > n) {
        return m;
    } else if (n > m) {
        return n;
    } else {
        return 0;
    }
}

console.log(maxNum(22, 2));
//2
function sum(a, b) {
    return a + b;
}

console.log(sum(22, 2));
//3
function fullName() {
    console.log("Nini Kopadze");
}

fullName();
//4
function getFullName(firstName, lastName) {
    return firstName + " " + lastName;
}

console.log(getFullName("Nini", "Kopadze"));
//5
function multiplyNumbers(n) {
    let result = 1;
    let i = 1;

    while (i <= n) {
        result = result * i;
        i++;
    }

    return result;
}

console.log(multiplyNumbers(3));
//6
let student = {
    firstName: "Nini",
    lastName: "Kopadze",
    age: 28,
    marks: [4, 7, 5, 3, 2],

    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
};

console.log(student.fullName() + " " + student.age);
//7
function sumMarks(marks) {
    let result = 0;
    let i = 0;

    while (i < marks.length) {
        result = result + marks[i];
        i++;
    }

    return result;
}

console.log(sumMarks(student.marks));
//8
console.log(student.firstName);
console.log(student.age);