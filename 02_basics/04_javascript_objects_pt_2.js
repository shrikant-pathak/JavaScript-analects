// -------------------------------------------
// 2. Object Constructor in JavaScript (Hinglish Explained)
// -------------------------------------------

// Object constructor ka use karke hum ek object create karte hain new keyword ke saath.
// Is method se Singleton object banta hai.

// -------------------------------------------
// Example 1: Object Constructor and Property Assignment
// -------------------------------------------

const AppUser2 = new Object(); // Singleton object ban gaya (khali hai initially)
const tinderUser = {}; // Non-singleton object (lekin output initially same dikhega: {})

tinderUser.id = "1122a";
tinderUser.name = "Meghraj";
tinderUser.isLoggedIn = false;
tinderUser.age = 30;
tinderUser.city = "New York";
tinderUser.email = "meghraj@hotmail.com";

console.log(tinderUser); // Saari properties ke saath object print karega

// -------------------------------------------
// Useful Object Methods
// -------------------------------------------

console.log(Object.keys(tinderUser)); // Sare keys ko print karega (array format mein)
console.log(Object.values(tinderUser)); // Sare values ko print karega
console.log(Object.entries(tinderUser)); // Key-value pairs ko array of arrays ke form mein print karega
console.log(tinderUser.hasOwnProperty("name")); // Check karega ki 'name' property hai ya nahi (true/false)

// -------------------------------------------
// Check if key exists using 'in' operator
// -------------------------------------------

console.log("name" in tinderUser); // true — kyunki 'name' exist karta hai
console.log("password" in tinderUser); // false — kyunki 'password' property nahi hai
console.log("email" in tinderUser); // true — 'email' bhi object ka part hai

// 'in' operator check karta hai ki object mein woh key directly ya prototype chain mein exist karti hai ya nahi

// -------------------------------------------
// Example 2: Nested Object (Object inside Object)
// -------------------------------------------

const happpnUser = {
  id: "123",
  fullName: {
    userFullName: {
      firstName: "Sonia",
      lastName: "Gupta",
    },
  },
  isLoggedIn: true,
  age: 25,
};

// Nested object ke properties access karna
console.table([
  happpnUser.id,
  happpnUser.fullName,
  happpnUser.fullName.userFullName,
  happpnUser.fullName.userFullName.firstName,
  happpnUser.fullName.userFullName.lastName,
  happpnUser.isLoggedIn,
  happpnUser.age,
]);

// -------------------------------------------
// Merging Objects (Object.assign and Spread Operator)
// -------------------------------------------

const obj1 = { 1: "one", 2: "two", 3: "three" };
const obj2 = { 4: "four", 5: "five", 6: "six" };
const objNew = { 7: "seven", 8: "eight", 9: "nine" };

const mergedObj1 = Object.assign(obj1, obj2); // Old way
const mergedObj = { ...obj1, ...obj2, ...objNew }; // New way using spread operator

console.table([mergedObj1]); // Merged object print hoga
console.table([mergedObj]);

// -------------------------------------------
// Array of Objects (Realistic Example - like from database)
// -------------------------------------------

const dataUsers = [
  { id: 0, name: "Meghraj", age: 30 },
  { id: 1, name: "Rakesh", age: 22 },
  { id: 2, name: "Vijay", age: 17 },
  { id: 3, name: "Payal", age: 19 },
  { id: 4, name: "Viraj", age: 24 },
  { id: 5, name: "Mahendra", age: 26 },
];

// Kisi specific user ki detail access karna
console.log(dataUsers[2].name); // Output: Vijay
console.log(dataUsers[5].age);  // Output: 26

// -------------------------------------------
// Delete Operator - Property hatana object se
// -------------------------------------------

delete tinderUser.age; // 'age' property ab remove ho jayegi
console.log(tinderUser);

// -------------------------------------------
// for...in loop - Iterate karna over object keys
// -------------------------------------------

for (let key in tinderUser) {
  // Har key ke liye value print karo
  console.log(`Key: ${key}, Value: ${tinderUser[key]}`);
}

// -------------------------------------------
// Summary
// -------------------------------------------
// ✅ Object Constructor se singleton object banta hai
// ✅ Keys, Values, Entries fetch karne ke methods
// ✅ Nested objects ko access kaise karein
// ✅ Object merging (assign & spread)
// ✅ Array of objects (real-world structure)
// ✅ Properties ko delete karne ka tarika
// ✅ Object ke andar loop chalane ke liye `for...in`
// ✅ 'in' operator use karke property existence check karna
