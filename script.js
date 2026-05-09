// ======================
// SYNTAX ERROR FIX
// ======================

// Incorrect:
// console.log("Hello World"

// Fixed:
console.log("Hello World");


// ======================
// RUNTIME ERROR FIX
// ======================

// Incorrect:
// let num = undefined;
// console.log(num.toUpperCase());

// Fixed:
let text = "debugging";
console.log(text.toUpperCase());


// ======================
// LOGICAL ERROR FIX
// ======================

// Incorrect:
// let total = 5 + "5";

// Fixed:
let total = 5 + 5;
console.log("Total:", total);


// ======================
// DEBUGGING WITH CONSOLE
// ======================

function multiply(a, b) {
  console.log("Value of a:", a);
  console.log("Value of b:", b);

  return a * b;
}

let result = multiply(4, 5);

console.log("Multiplication Result:", result);


// ======================
// FINAL TEST
// ======================

console.log("All errors fixed successfully!");