// Constructor function definition
// Constructor functions were used in JavaScript before ES6 to create objects with properties and methods.

// Person constructor function
function Person(first, last, a) {
// Properties assigned to the object
this.firstName = first;
this.lastName = last;
this.age = a;

// Method attached to the object to say hi
this.sayHi = function() {
alert("Hi");
};

// Method to change age dynamically
this.changeAge = function(newAge) {
this.age = newAge;
};
}

// Creating objects using the constructor function
let person1 = new Person("Vishwajeet", "Kumar", 28);
let person2 = new Person("Ajit", "Kumar", 25);

// Testing the methods
person1.sayHi(); // Displays an alert with "Hi"
person2.changeAge(30); // Changes the age of person2 to 30
console.log(person1.age); // Output: 28
console.log(person2.age); // Output: 30