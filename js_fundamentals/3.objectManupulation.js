// 1.  Object.keys()
// 2.  Object.values()
// 3.  bject.entries()                                  Get keys and values together
// 4.  bject destructuring
// 5.  pread operator (...)
// 6.  dding, updating and deleting object properties

// 1. Object.keys() — Get all keys
const user = {
  name: "Rahul",
  age: 22,
  city: "Mumbai"
};

const result = Object.keys(user);
console.log(result);
// ["name", "age", "city"]

// 2. Object.values() — Get all values
const aResult = Object.values(user);
console.log(aResult);
// ["Rahul", 22, "Mumbai"]



// 3. Object.entries() — Get keys and values together
const eEntries = Object.entries(user);
console.log(eEntries);
// [
//   ["name", "Rahul"],
//   ["age", 22],
//   ["city", "Mumbai"]
// ]


// 4. Object destructuring — Extract properties
const { name, age, city } = user;
console.log(name); // Rahul
console.log(age);  // 22
console.log(city); // Mumbai


// spread operator :
const newUser = { ...user };
console.log(newUser);
// { name: "Rahul", age: 22, city: "Mumbai" }


