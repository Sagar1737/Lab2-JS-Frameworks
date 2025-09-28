// utilities.js
// ********************************************
// This file contains utility functions that
// will be imported and used in index.js
// ********************************************

// 1. Print function (no return, just console.log)
export function greetUser(firstName, lastName) {
    console.log(`Welcome to the Matrix ${firstName} ${lastName} `);
}

// 2. Conversion function (minutes → hours)
export function minutesToHours(minutes) {
    console.log('Minutes turned into hours Cooool!')
    return (minutes / 60).toFixed(2);
}

// 3. Math function (factorial)
export function factorial(n) {
    
    if (n < 0) return "Not defined";
    if (n === 0) return 1;
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

// 4. Advanced function (random password generator)
export function generatePassword(length = 8) {
    console.log('How do I remember this passoword?')
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let password = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }
    return password;
}