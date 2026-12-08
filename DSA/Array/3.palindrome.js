// 125. Valid Palindrome

var isPalindrome = function (s) {
  s = s.toLowerCase();

  // Store reversed string
  let reversed = s.split("").reverse().join("");
  console.log(s === reversed);
};

let s = "Madam"
isPalindrome(s)

