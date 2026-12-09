// 242. Valid Anagram
// Given two strings s and t, return true if t is an anagram of s, and false otherwise.

// look of a variable is modified to make b
// we can solve it using frequency counting.
var isAnagram = function (s, t) {
  
  // Anagrams must have the same number of letters.
  if (s.length !== t.length) {
    return false;
  }
  const counts = {};
  // Count each letter in s.
  for (const letter of s) {
    const currentCount = counts[letter] ?? 0;
    counts[letter] = currentCount + 1;
  }

  // Use one matching letter for each letter in t.
  for (const letter of t) {
    const remaining = counts[letter] ?? 0;
    if (remaining === 0) {
      return false;
    }
    counts[letter] = remaining - 1;
  }

  return true;
};

console.log(isAnagram("anagram", "nagaram"))
