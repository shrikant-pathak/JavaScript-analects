// ========================================
// 🔄 Spread Operator Examples in JavaScript
// ========================================

// =============================
// 📌 Example 1: Copy an Array
// =============================
const fruits = ['apple', 'banana', 'mango'];
const newFruits = [...fruits];  // purane array ko copy kiya using spread
console.log("Copied Fruits:", newFruits);

// =============================
// 📌 Example 2: Combine Two Arrays
// =============================
const veg1 = ['carrot', 'peas'];
const veg2 = ['potato', 'tomato'];
const allVeggies = [...veg1, ...veg2];  // dono arrays ko combine kiya
console.log("Combined Veggies:", allVeggies);

// =============================
// 📌 Example 3: Add New Item While Copying Array
// =============================
const nums = [1, 2, 3];
const newNums = [0, ...nums, 4];  // array ke aage/peeche naye item add kiye
console.log("Modified Array:", newNums);

// =============================
// 📌 Example 4: Spread in Function Arguments
// =============================
function sum(a, b, c) {
  return a + b + c;
}
const numbers = [10, 20, 30];
console.log("Sum using Spread:", sum(...numbers));  // array ko function args mein spread kiya

// =============================
// 📌 Example 5: Copy an Object
// =============================
const person = { name: 'John', age: 25 };
const copiedPerson = { ...person };  // object ko spread karke copy kiya
console.log("Copied Object:", copiedPerson);

// =============================
// 📌 Example 6: Merge Two Objects
// =============================
const a = { x: 1, y: 2 };
const b = { z: 3 };
const merged = { ...a, ...b };  // dono objects ko merge kiya
console.log("Merged Object:", merged);

// =============================
// 📌 Example 7: Overwrite Property While Spreading
// =============================
const user = { name: 'Alice', age: 20 };
const updatedUser = { ...user, age: 30 };  // same key hone par last value overwrite hoti hai
console.log("Updated User:", updatedUser);

// =============================
// 📌 Example 8: Nested Spread with Arrays
// =============================
const arr1 = [1, 2];
const arr2 = [[...arr1], 3];  // nested array ke andar spread kiya
console.log("Nested Spread Array:", arr2);

// =============================
// 📌 Bonus: Spread + Math
// =============================
const values = [3, 8, 1, 5];
const max = Math.max(...values);  // array values ko max() function mein diya
console.log("Maximum Value:", max);

// =============================
// 🧠 Summary Recap (No code, just reminder):
// [...array] → Array ko expand karta hai
// {...object} → Object ke properties ko copy/merge karta hai
// func(...array) → Function mein multiple arguments pass karta hai
