// ================================
// 💡 Rest Parameters in JavaScript
// ================================

// ➤ Rest parameters ka use tab hota hai jab hume function me 
// unknown ya multiple arguments pass karne hote hain.

// ➤ Syntax: ... (triple dot) ka use karke hum rest parameter banate hain

// Example 1: Simple rest parameter use karke addition
function sumAll(...numbers) {
  // 'numbers' ek array ban jaata hai jisme saare arguments store hote hain
  let total = 0;

  for (let num of numbers) {
    total += num;
  }

  console.log("Total:", total);
}

// Yaha pe hum multiple arguments pass kar rahe hain
sumAll(10, 20);             // Output: Total: 30
sumAll(1, 2, 3, 4, 5);       // Output: Total: 15
sumAll();                   // Output: Total: 0

// ================================

// Example 2: Rest parameter ke pehle kuch normal parameters bhi ho sakte hain
function introduce(firstName, lastName, ...hobbies) {
  console.log(`Hi, my name is ${firstName} ${lastName}`);

  if (hobbies.length > 0) {
    console.log("My hobbies are:", hobbies.join(", "));
  } else {
    console.log("I have no hobbies 😅");
  }
}

// firstName aur lastName fix hai, baaki sab hobbies rest me jayenge
introduce("Meghraj", "Hamade", "Coding", "Gaming", "Reading");
introduce("Ravi", "Kumar");  // No hobbies case

// ================================

// Example 3: Rest parameter always function ke last me hona chahiye
// ❌ Invalid syntax (galat tarika):
// function wrongExample(...nums, anotherArg) {}

// ✅ Always define rest parameter at the end:
function correctExample(a, b, ...rest) {
  console.log("a:", a);
  console.log("b:", b);
  console.log("rest:", rest);
}

correctExample(1, 2, 3, 4, 5); // a:1, b:2, rest:[3, 4, 5]

// ================================

// ✅ Rest parameter aur arguments object me difference hota hai
// arguments object function ke andar ka built-in object hota hai, but array nahi hota
// rest parameter ek proper array hota hai

function compareRestAndArguments(...rest) {
  console.log("Using rest:", rest); // proper array
  console.log("Using arguments:", arguments); // array-like object
}

compareRestAndArguments(100, 200, 300);
