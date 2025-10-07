// -------------------------------------- //
// "this" Keyword in JavaScript (Hinglish)
// -------------------------------------- //

// 🔸 "this" keyword ka matlab hota hai "current context".
// 🔸 Jab "this" kisi object ke method ke andar use hota hai, to ye us object ko refer karta hai.
// 🔸 Global scope me "this" global object ko refer karta hai (browser me 'window', Node.js me 'global').
// 🔸 Arrow functions me "this" lexical context se aata hai (matlab parent scope ka "this").

// 🧠 NOTE: "this" ka behaviour depend karta hai ki function ka call kaise ho raha hai.

// ------------------------------------------- //
// Example: Using "this" inside Object Method
// ------------------------------------------- //

const user = {
  username: "Rajesh",
  price: 999,

  welcomeMessage: function () {
    // Yaha "this.username" ka matlab hai current object ka "username"
    console.log(`Welcome ${this.username}, Your price is ₹${this.price}`);

    // Ye pura current object print karega
    console.log("Current Object Context (this):", this);
  },
};

user.welcomeMessage(); // 🔹 Output: Rajesh

// 🧪 Changing value of username
user.username = "Sam";
user.welcomeMessage(); // 🔹 Output: Sam

// --------------------------------------------------------- //
// Example: Global Scope me "this" ka use (Node.js vs Browser)
// --------------------------------------------------------- //

console.log("Global this:", this);
// In browser: refers to 'window'
// In Node.js: refers to '{}', an empty object (outside of function)

// --------------------------------------------------------- //
// ❌ Mistake Example: Accessing another object inside method
// --------------------------------------------------------- //

// Agar aap object ke bahar wale variable ko access karte ho directly inside another object,
// to wo error de sakta hai agar wo variable accessible nahi hai

const car = {
  brand: "Toyota",
  price: 99999,
};

// Galat Example (car.brand is not inside user object):
// console.log(`Welcome ${this.username} Your car is ${car.brand}`); ❌

// ✅ Correct way: Use car object separately outside or pass as parameter

user.showCarInfo = function () {
  console.log(`Hello ${this.username}, your car is ${car.brand} and its price is ₹${car.price}`);
};

user.showCarInfo(); // Works fine

// ------------------------------------------------------ //
// Example: Arrow Function vs Regular Function for "this"
// ------------------------------------------------------ //

const demoObj = {
  name: "ArrowExample",

  regularFunc: function () {
    console.log("Inside regular function:");
    console.log(this); // 👉 Points to demoObj
  },

  arrowFunc: () => {
    console.log("Inside arrow function:");
    console.log(this); // 👉 Lexical 'this' - will NOT point to demoObj, but global object
  },
};

demoObj.regularFunc(); // this → demoObj
demoObj.arrowFunc();   // this → global object or undefined (in strict mode)

// ------------------------------------------------------ //
// Summary: "this" Keyword Behaviors
// ------------------------------------------------------ //
/*
1. Object Method (regular function):
   "this" → points to the object itself

2. Global Scope (in browser):
   "this" → window

3. Global Scope (in Node.js):
   "this" → {}

4. Arrow Function:
   "this" → from surrounding lexical context (parent scope)
*/

// ✅ BEST PRACTICE:
// Use regular functions for object methods if you need access to "this".
// Use arrow functions when you want to inherit "this" from outer scope.

