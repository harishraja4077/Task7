// JavaScript Practice Tasks

// SECTION 1 – Date Object Tasks

// TASK 1 – Custom Digital Clock
// Create a live digital clock using:
// - new Date()
// - getHours()
// - getMinutes()
// - getSeconds()
// - setInterval()
// Format:
// Current Time: 14 : 05 : 09
// (Add leading zero if value < 10)


function digitalClock() {
    let now = new Date();

    let hours = String(now.getHours()).padStart(2, "0");
    let minutes = String(now.getMinutes()).padStart(2, "0");
    let seconds = String(now.getSeconds()).padStart(2, "0");

    document.getElementById("clock").innerHTML =
        `Current Time: ${hours} : ${minutes} : ${seconds}`;
}

setInterval(digitalClock, 1000);



// TASK 2 – Find Current Day 

// Use getDay()
// Array:
// ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
// Print:
// Today is Friday


let today = new Date();
let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
let dayIndex = today.getDay();
let dayName = days[dayIndex];

console.log("Today is " + dayName);



// TASK 3 – Age Calculator (Basic)
// let birthYear = 2003
// Use getFullYear()
// Print:
// Your age is 23

let birthYear = 2003;
let currentYear = new Date().getFullYear();
let age = currentYear - birthYear;
console.log("Your age is " + age);



// TASK 4 – Create Specific Date
// Create:
// 15 August 2020
// 10:30:45 AM
// Using:
// - new Date()
// - setFullYear()
// - setMonth()
// - setDate()
// - setHours()
// - setMinutes()
// - setSeconds()
// Print using:
// toLocaleString()
   
let specificDate = new Date();
specificDate.setFullYear(2020);
specificDate.setMonth(7); // August is month 7 (0-indexed)
specificDate.setDate(15);
specificDate.setHours(10);
specificDate.setMinutes(30);
specificDate.setSeconds(45);

console.log(specificDate.toLocaleString()); 


// SECTION 2 – setTimeout & setInterval


// TASK 5 – Delayed Message
// Use setTimeout()
// After 3 seconds print:
// Welcome Naveen n

setTimeout(function() {
    console.log("Welcome Naveen");
}
, 3000);



// TASK 6 – Stop Interval After 5 Seconds
// Output:
// 1
// 2
// 3
// 4
// 5
// Stopped
// Use:
// - setInterval()
// - clearInterval()

let count = 1;
let interval = setInterval(() => {
    console.log(count);
    if (count === 5) {
        clearInterval(interval);
        console.log("Stopped");
    }
    count++;
}, 1000);


// SECTION 3 – Promise Practice


// TASK 7 – Simple Promise
// If number > 10 ® resolve("Valid number")
// Else ® reject("Invalid number")
// Handle using:
// .then()
// .catch()
// .finally()

function checkNumber(num) {
    return new Promise((resolve, reject) => {
        if (num > 10) {
            resolve("Valid number");
        } else {
            reject("Invalid number");
        }
    }); 
}
checkNumber(15)
    .then(result => console.log(result))
    .catch(error => console.log(error))
    .finally(() => console.log("Check complete"));


// SECTION 4 – Fetch API Task


// TASK 8 – Fetch Product Prices
// API:
// https://fakestoreapi.com/products
// Print only:
// Product: <title>
// Price: <price>

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => { 
        data.forEach(product => {
            console.log(`Product: ${product.title}`);
            console.log(`Price: ${product.price}`);
        });
    })
    .catch(error => console.log("Error fetching products:", error));



// SECTION 5 – Execution Order Task


function one(){
console.log("one");
}
function two(){
console.log("two");
}
function three(){
console.log("three");
}
one()
setTimeout(two,0)
three()
// Predict Output and Explain Why.

// Output:
// one
// three
// two      
// Explanation:
// The output is "one", "three", "two" because of how JavaScript handles the event loop and task queue. 
// When one() is called, it executes immediately and logs "one". 
// Then, setTimeout(two, 0) schedules two() to run after the current call stack is clear, but it does not execute immediately. 
// Next, three() is called and executes immediately, logging "three".
//  After the call stack is empty, the event loop picks up the scheduled two() function and executes it, logging "two".