// ----------------------------------------
// Anonymous Functions in JavaScript
// ----------------------------------------

// Anonymous function wo hoti hai jiska koi naam nahi hota
// Ye usually kisi variable, array method, ya callback ke roop mein diya jata hai

// ----------------------------------------
// 1. Anonymous Function as Function Expression
// ----------------------------------------

let greet = function () {
  // Yeh function anonymous hai kyunki iska koi naam nahi hai
  console.log("Hello from anonymous function!");
};

greet(); // Function call

// ----------------------------------------
// 2. Anonymous Function in setTimeout
// ----------------------------------------

setTimeout(function () {
  // Ye ek anonymous function hai jo 2 second baad chalega
  console.log("2 seconds baad chala anonymous function (setTimeout)");
}, 2000);

// ----------------------------------------
// 3. Anonymous Function inside Array Methods (like forEach, map, filter)
// ----------------------------------------

let numbers = [1, 2, 3, 4, 5];

// Example with forEach
numbers.forEach(function (num) {
  // Har element ke liye ye anonymous function chalega
  console.log("Number is:", num);
});

// Example with map (har element ko double karega)
let doubled = numbers.map(function (num) {
  return num * 2;
});
console.log("Doubled Numbers:", doubled);

// ----------------------------------------
// 4. Anonymous Function as Event Handler (Browser DOM)
// ----------------------------------------
// Note: Ye sirf browser environment mein chalega, Node.js mein nahi

// document.getElementById("myBtn").addEventListener("click", function() {
//     console.log("Button clicked! (Anonymous function in event handler)");
// });

// ----------------------------------------
// 5. Immediately Invoked Function Expression (IIFE) - Anonymous Form
// ----------------------------------------

(function () {
  // Yeh ek IIFE hai (Immediately Invoked Function Expression)
  // Ye turant run ho jata hai jahan likha jata hai
  console.log("IIFE (anonymous) turant execute hua");
})();

// ----------------------------------------
// 6. Anonymous Function with setInterval
// ----------------------------------------

let count = 0;
let interval = setInterval(function () {
  console.log("Interval count:", ++count);
  if (count >= 3) {
    clearInterval(interval); // 3 baar baad stop karo
  }
}, 1000);

// ----------------------------------------
// 7. Anonymous Function inside filter
// ----------------------------------------

let evens = numbers.filter(function (num) {
  return num % 2 === 0; // sirf even numbers return karega
});
console.log("Even Numbers:", evens);

// ----------------------------------------
// Conclusion:
// ----------------------------------------
// Anonymous functions kaafi useful hote hain jab hume ek short, temporary function chahiye hota hai
// Yeh mostly callbacks, array methods, event handling, and IIFE mein use hote hain
