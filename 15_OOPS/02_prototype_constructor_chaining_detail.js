let person1 = {};
console.log(person1);  // Logs: {}

// Creating an object with a property
let person2 = {
    firstName: "John",
};

console.log(person2);  // Logs: { firstName: "John" }
console.log(person2.hasOwnProperty("firstName"));  // true, because 'firstName' is in person2
console.log(person2.hasOwnProperty("lastName"));  // false, because 'lastName' is not defined in person2 object

// Jab bhi hum ek object banate hain, uske saath ek prototype attach hota hai.
// Prototype ek special object hai jo har object ke sath attached hota hai JavaScript mein.
// Iska use properties aur methods define karne ke liye kiya jata hai jo sab objects ke liye shared hoti hain.

// Prototype chaining
// Yahan, person3 object person prototype se connected hai, aur person prototype object prototype se connected hai, jo ki null prototype se attached hai.

// Lekin properties aur methods constructor function se person3 object mein copy hoti hain.
// Isliye hum keh sakte hain ki ye copy ho rahi hain, connected/chained/reference nahi ho rahi.


// Constructor Function
function Person(n) {
    this.name = n;
}

let person3 = new Person("Meghraj");
console.log(person3);

// Jab ek object constructor function se banaya jata hai, toh uske sath do prototypes attached hote hain:
// Ek object literal se aur doosra constructor function se jo new keyword ka use karta hai.
console.log(person3.hasOwnProperty("name"));  // true, because 'name' is in person3
console.log(person3.hasOwnProperty("age"));   // false, because 'age' is not defined in the person3 object


//
function human(first, last, age) {
    this.firstName = first;
    this.lastName = last;
    this.age = age;
    this.fullName = function name() {
        console.log(this.firstName + " " + this.lastName);
    }
}

let person4 = new human("Meghraj", "Hamade", 30);
console.log(person4);
person4.fullName();

let person5 = new human("Rajesh", "Pathak", 30);
console.log(person5);
person5.fullName();

// Dekho, person4 aur person5 objects same constructor function "human" ka use karke banaye gaye hain,
// iska matlab hai dono same prototype "human" share karte hain aur properties aur methods prototype se copy hoti hain.

// Lekin method bhi person4 aur person5 objects ko copy hota hai.
// Isliye hum method ko prototype mein rakhte hain taaki wo connected ho na ki copy ho.


// Hamesha yaad rakho, jab bhi hum methods banate hain, unhe prototype mein rakhte hain taaki wo shared ho aur DRY (Don't Repeat Yourself) violate na ho.
// Hum properties ko bhi prototype mein rakh sakte hain taaki wo shared ho.


// Kaise karte hain
// Syntax:
// objectName.prototype.methodName = function () {
//     code
// }

human.prototype.fullName = function () {
    console.log(this.firstName + " " + this.lastName);
}

person4.fullName();  // Logs: Meghraj Hamade (using shared prototype method)
person5.fullName();  // Logs: Rajesh Pathak (using shared prototype method)
