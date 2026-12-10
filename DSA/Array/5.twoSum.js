// You are given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
// -----You may assume that each input would have exactly one solution, and you may not use the same element twice.
// -----You can return the answer in any order.


// Input: nums = [2,7,11,15], target = 9
// Output: [0,1]

function twoSum(nums, target) {
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const current = nums[i];
    const needed = target - current;

    // If we already saw the number we need return both indices.
    if (seen.has(needed)) {
      return [seen.get(needed), i];
    }

    // Remember this number and its index for the next iteration.
    seen.set(current, i);
  }
}

let arr = [2,3,7]
console.log(twoSum(arr,9));
