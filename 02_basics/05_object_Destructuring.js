// ********** Object Destructuring **********

const course = {
  name: "JavaScript",
  price: 5000,
  courseInstructor: "Meghraj",
  duration: "6 Months",
  topics: ["Variables", "Operators", "Functions", "Objects"],
  nonExistentKey: true,
};

// ✅ Extract single key
const { courseInstructor } = course;
console.log(courseInstructor); // Meghraj

// ✅ Rename variable
const { courseInstructor: teacherName } = course;
console.log(teacherName); // Meghraj

// ✅ Default values
const {
  courseInstructor: instructor = "anyVaLUE",
  nonExistentKey: defaultValue = "Default",
} = course;
console.log(instructor);     // Meghraj
console.log(defaultValue);   // true

// ✅ Extract multiple keys using let
let { name, price, duration } = course;
console.log(name, price, duration); // JavaScript 5000 6 Months

// ✅ Nested object destructuring
let user = {
  name: "Meghraj",
  address: {
    city: "New York",
    country: "USA",
  },
};

let {
  name: userName,
  address: { city, country },
} = user;
console.log(userName, city, country); // Meghraj New York USA

// ✅ Rest operator (bacha hua object)
let { name: courseName, ...rest } = course;
console.log(courseName); // JavaScript
console.log(rest); // Remaining properties of course

// ✅ Rename multiple keys with let
let { name: courseTitle, price: courseFee } = course;
console.log(courseTitle, courseFee); // JavaScript 5000

// ✅ Function parameter destructuring
function printCourseDetails({ name, price, duration }) {
  console.log(`Course Name: ${name}, Price: ${price}, Duration: ${duration}`);
}
printCourseDetails(course);
