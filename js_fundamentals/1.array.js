// array methods Important :
// 1.map()
// 2.filter()
// 3.find()
// 4.reduce()
// 5.includes()

const fal = ["coconut", "mango", "apple", "banana"]
console.log(fal[1]);

// map()
const fruits = fal.map((items) => {
  console.log(`${items} is a fruit.`)

})

// filter()
const noBanana = fal.filter((e) => {
  if (e === "banana") {
    console.log(`found banana in index of ${fal.indexOf("banana")} `);

  }
})

//find()
const result = fal.find(item => item === "mango")
console.log(result)

// reduce()
const numbers = [10, 20, 30];
const numResult = numbers.reduce((acc, item) => {
  return item + acc


}, 0)
console.log(numResult);

// includes()
const arr = ["coconut", "mango", "apple", "banana"];

console.log(arr.includes("mango"));  // true
console.log(arr.includes("orange")); // false
console.log(arr.includes("Mango"));  // false


