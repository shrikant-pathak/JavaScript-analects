// Creature Constructor
function Creature(ls) {
    this.lifeSpan = ls;
}

Creature.prototype.breath = function () {
    console.log("Breathing...");
}

let creature1 = new Creature(100);
console.log(creature1);  // Logs the creature with the lifeSpan property

// ---------------------------------

// Person Constructor
function Person(first, last, a) {
    this.firstName = first;
    this.lastName = last;
    this.age = a;
}

Person.prototype.fullName = function () {
    console.log(this.firstName + " " + this.lastName);
}
//Wrong way
// Wrong Way: Replacing Person.prototype with Creature.prototype
// Therefore, Person objects would lose the fullName method.
// Commenting below line out to show the issue, as it overwrites the Person prototype entirely.
// Person.prototype = Object.create(Creature.prototype); // WRONG: Replaces the Person prototype, losing fullName method


// ---------------------------------
// Correct Way to Connect Creature's Prototype to Person's Prototype
Person.prototype.__proto__ = Creature.prototype;  // Correct way of linking Person to Creature prototype

let person1 = new Person("John", "Doe", 30);
let person2 = new Person("Ajeet", "Kumar", 26);

console.log(person1);  // Logs person1 with firstName, lastName, and age
console.log(person2);  // Logs person2 with firstName, lastName, and age

// Accessing methods from Creature prototype (breath)
person2.breath();  // Works because of prototype chaining

// Accessing methods from Person prototype (fullName)
person2.fullName();  // Works because fullName is defined in Person's prototype




