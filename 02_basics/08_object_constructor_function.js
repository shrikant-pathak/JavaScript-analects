// ===============================
// 💡 Object Constructor Function in JavaScript
// ===============================

// ➤ Person naam ka constructor function banaya
function Person(name, age) {
  // "this" ka matlab - naye object ka property set karna
  this.name = name;
  this.age = age;

  // Agar yahan method banayenge to har object ke liye nayi copy banegi
  this.sayHello = function () {
    console.log(`Hi, my name is ${this.name} and I am ${this.age} years old.`);
  };
}

// ➤ new keyword se 2 object banaye
const person1 = new Person("Meghraj", 25);
const person2 = new Person("Amit", 30);

// ➤ Unke data print kiye
console.log("Person 1 Name:", person1.name); // Meghraj
console.log("Person 2 Age:", person2.age);   // 30

// ➤ Method call kiya
person1.sayHello(); // Output: Hi, my name is Meghraj and I am 25 years old.
person2.sayHello(); // Output: Hi, my name is Amit and I am 30 years old.


// ===============================
// 🔧 Another Example: Car Constructor Function
// ===============================

function Car(brand, model) {
  this.brand = brand;     // brand set kar rahe hain
  this.model = model;     // model set kar rahe hain
}

// ➤ Prototype ke through method define kiya - ye memory efficient hai
Car.prototype.getDetails = function () {
  console.log(`Car Brand: ${this.brand}, Model: ${this.model}`);
};

// ➤ Car objects banaye
const car1 = new Car("Toyota", "Fortuner");
const car2 = new Car("Honda", "City");

// ➤ Output dekhte hain
car1.getDetails();  // Car Brand: Toyota, Model: Fortuner
car2.getDetails();  // Car Brand: Honda, Model: City


// ===============================
// 📦 Summary in Hinglish:
// ===============================
/*
1. Constructor ek normal function hota hai jo "new" keyword ke saath call hota hai.
2. "this" keyword naye object ke andar properties/methods assign karta hai.
3. Har object ke liye naye values set kiye jaate hain.
4. Method bhi constructor ke andar ban sakta hai, but ye har object ke liye naya banega.
5. Prototype ka use karke method ko constructor ke bahar define karte hain.
   Isse ye method sabhi objects ke liye shared hota hai → memory efficient.
6. Constructor ka naam Capital se likhna best practice hai.
*/

// ===============================
// ✅ BONUS: Prototype use karne ka fayda
// ===============================
/*
Jab bhi koi method prototype me hota hai, to wo **shared** hota hai sabhi objects ke beech.
Iska matlab: memory me ek hi method store hota hai, sabhi objects usko refer karte hain.

Agar constructor ke andar method banate ho to har object ke paas uski **alag copy** hoti hai.

🔁 Use prototype for methods unless you want them to be different per object.
*/

