// // Variables - named container thet store data values

// //1. var - used to declear variable that can be re-assigned
// // keyword var = value;
// var name = "Instructor Dan-Ice";
// console.log(name); // Output: Instructor Dan-Ice

// //2. let - used to declare variable that can be re-assigned (modern way)
// // keyword let = value;
// let age = 30;
// console.log(age); // Output: 30

// age = 50; // re-assigning the value of age
// name = "Instructor Eddy"  // re-assigning the value of name
// console.log(age);  // Output: 50
// console.log(name);  // Output: Instructor Eddy

// //3. const  - used to declare variables that cannot be re-assigned (constant value)
// // keyword const = value;
// const pi = 3.1427 // pi is constant value
// console.log(pi); // Outputs 3.1427
// // pi = 1;
// // Error: Assigment to constant variable. (Uncommenting this line will cause an error)

// // Data Types - diffrent6 types of data that can be stored in variables
// //1. String - a sequence of characters enclosed in quotes
// let nameString = "Instructor Eddy"; // String
// //1. Number - a numerical value (integer of float)
// let ageNumber = 30; // Number (integer)
// const piNumber = 3.1427 // Number (float)
// //3. Boolean - a true or false value
// let instructor = true; // Boolean (true or false)
// //4. Null - a special value that represents "no value"
// let emptyValue = null; // Null (no value assigned)
// let age = 0;
// let name = '';
// //5. Undefined - a variable that has been declared but not assigned a value
// let undefinedValue; // undefined (no value assigned)

// // Non Primitive Data Types - compex data types that can hold multiple values
// //1. Object - a collection of key-value pairs
// let person = {  // Object
//     name: "Instructor Dan-Ice",
//     age: 26,
//     isInstructor: true
// };
// console.log(person);   // Output: { name: 'Instructor Dan-Ice', age: 26, isInstructor: true }

// let car = {
//     model: "BMW",
//     color: "Black",
//     year: 2024
// };
// console.log(car.color) // prints a specific property

// let fruits = {
//     Type: "Apple",
//     Ripe: true,
//     taste: "Sweet"
// };
// console.log(fruits)

// //2. Array - an ordered list of values (can be of diffrent data types)
// let colors = ["red", "green", "blue"]; // Array of Strings
// console.log(colors); // Outputs: [ 'red', 'green', 'blue' ]
// console.log(colors[0]); // Outputs: red

// let cars = ["Ford", "Toyota", "Volvo", "BMW", "Mercedes", "Honda"];  // Array of strings
// console.log(cars[4]); 
// console.log(cars[0]); 

//3. Function - a block of code that performs a specific tasks amd can be reused
/* functionName(parameter1,parameter2): {
    // code to be executed
}
*/
function greet(name) {
    return "Hello, " + name + "!"; // Concatination of strings 
}
console.log(greet("Instructor Dan"))

function info(name, email) {
    return "My name is " + name + " and my email address is " + email;
}
console.log(info("Dan", "mbekimutua7@gmail.com"))

//OPERATORS - symbols that perform operations on variable and values
// 1. Artimetic Operations - used to perform mathematical operations
let x = 10;
let y = 5;
// console.log(a % b);

// 2. Assigment Operators - used to assign values to variable
// let x = 1;
 x += y; // x = x + y (addition assigment)
// x -= y; // x = x - y (subtraction assigment)
// x *= y; // x = x * y (multiplication assigment)
// x /= y; // x = x / y (division assigment)

console.log(x * y);

// 3. Comparison Operators - compare two values and return boolean (true or false)
// == - equal to
// === - equal value and equal type
// != - not equal to
// !== - not equal value not equal type
// > - greater than
// < - less than
// >= - greater than or equal to
// <= - less than or equal to

let d = 100;
let e = "200";
console.log(d == e);
console.log(d === e);
console.log(d != e);
console.log(d !== e);
console.log(d > e);
console.log(d < e); // js change the string to a number when making comparison
console.log(d >= e);
console.log(d <= e);

// 4. Longical Operators - to combine multiple expressins
// && - longical AND (true if both expressions are true)
// || - longical OR (true if at least one expression is true)
// !  - longical NOT (inverts the boolean value)

console.log((d < e) && (d <= e)); // true
console.log((d < e) || (d <= e)); // true
console.log(!(d < e)); // false

let myAge = 25;
let isStudent = true;

// 1. age is less than 25 && is learner
if (myAge < 25 && isStudent); {
    console.log("You are a student under 25 years old.");
else
    console.log("You are a student and above 25 year.");
}