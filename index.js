import { greetUser, minutesToHours, factorial, generatePassword } from "./utilities.js";


console.log("\nImported Functions from utilities.js:");
console.log({ greetUser, minutesToHours, factorial, generatePassword });

// Using the functions from utilities.js
console.log("\n--- Function Outputs ---");

// 1. Greeting function
greetUser("Jenish", "Sunar");

// 2. Conversion function
console.log(`120 minutes = ${minutesToHours(120)} hours`);

// 3. Math function
console.log('This is Maths!')
console.log(`Factorial of 5 = ${factorial(5)}`);
console.log(`Factorial of 0 = ${factorial(0)}`);

// 4. Advanced function
console.log(`Random Password (10 chars): ${generatePassword(10)}`);
