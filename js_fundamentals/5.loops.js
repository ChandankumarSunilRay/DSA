// for	When you need an index, like s[i].
// while	When you want to repeat as long as a condition is true.
// do...while	When the code must run at least once before checking the condition.
// for...of	When you want each value directly, like each letter in a string.
// for...in	When you want property keys, like the letters stored as keys in your counts object.


// 1.for loop
const word = "cat";

for (let i = 0; i < word.length; i++) {
  console.log(i, word[i]);
}

//2.while...loop
let count = 1;

while (count <= 3) {
  console.log(count);
  count++;
}

// 3. do...while loop
let countt = 5;

do {
  console.log(countt);
  countt++;
} while (countt <= 3);


// 4. for...off
for (const letter of "cat") {
  console.log(letter);
}

// 5. for ... in
const counts = { a: 2, b: 1 };

for (const letter in counts) {
  console.log(letter, counts[letter]);
}

