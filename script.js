// Arithmetic Operator

let a = 10;
let b = 3;

console.log("Addition (a + b): " + (a + b));        // 10 + 3 = 13
console.log("Subtraction (a - b): " + (a - b));     // 10 - 3 = 7
console.log("Multiplication (a * b): " + (a * b));  // 10 * 3 = 30
console.log("Division (a / b): " + (a / b));        // 10 / 3 = 3.33
console.log("Modulus (a % b): " + (a % b));         // Remainder = 1

// Assignment Operators

let number = 5;
console.log("Initial value: " + number);

number += 5;   // number = number + 5
console.log("After += 5: " + number);

number -= 2;   // number = number - 2
console.log("After -= 2: " + number);

number *= 3;   // number = number * 3
console.log("After *= 3: " + number);

number /= 2;   // number = number / 2
console.log("After /= 2: " + number);

// Comparison Operators

let x = 10;
let y = "10";

console.log("x == y : " + (x == y));     // Value compare, type ignore
console.log("x === y : " + (x === y));   // Value + type compare
console.log("x != y : " + (x != y));     
console.log("x > 5 : " + (x > 5));
console.log("x < 20 : " + (x < 20));
console.log("x >= 10 : " + (x >= 10));
console.log("x <= 8 : " + (x <= 8));

// Expressions

let price = 500;
let quantity = 3;

let totalPrice = price * quantity; // Expression
console.log("Total Price: " + totalPrice);

let marks1 = 70;
let marks2 = 80;
let marks3 = 75;

let finalScore = marks1 + marks2 + marks3; // Expression
console.log("Final Score: " + finalScore);

// Step 6: Practice Task

console.log("'10' == 10 : " + ("10" == 10));   
console.log("'10' === 10 : " + ("10" === 10));

// Explanation:
// == sirf value compare karta hai (type convert ho jata hai)
// === value ke sath sath data type bhi compare karta hai
