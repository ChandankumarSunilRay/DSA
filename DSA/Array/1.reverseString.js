// leetcode: 344 reverse string.
// Write a function that reverses a string. The input string is given as an array of characters s.
// You must do this by modifying the input array in-place with O(1) extra memory.
// ... Input: s = ["h","e","l","l","o"]
// ... Output:    ["o","l","l","e","h"]

let reverseString = function (s) {

// here we have two pointers
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    // Swap elements
    let temp = s[left];
    s[left] = s[right];
    s[right] = temp;

    // Move pointers
    left++;
    right--;
  }
};


let arr = ["h", "e", "l", "l", "o"];
reverseString(arr);
console.log(arr);


// we could also have used .reverse()
