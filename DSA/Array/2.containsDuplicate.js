// 217. Contains Duplicate
// Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.

// Example 1:
// Input: nums = [1,2,3,1]
// Output: true
// The element 1 occurs at the indices 0 and 3.

let containsDuplicate = function (nums) {

    let seen = new Set();

    for (let i = 0; i < nums.length; i++) {

        // Store current element
        let temp = nums[i];

        // Check if  element already exists in Set
        if (seen.has(temp)) {
            return true;
        }

        // If not present add the element to Set
        seen.add(temp);
    }

    // If no duplicate is found
    return false;
};

let arr = [1, 2, 3, 4, 5, 1];

console.log(containsDuplicate(arr));




