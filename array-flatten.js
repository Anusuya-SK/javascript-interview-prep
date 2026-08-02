/**
 * TOPIC: Flatten nested array
 * Q: Flatten an arbitrarily nested array into a single flat array,
 * without using Array.prototype.flat().
 */

function flattenArray(arr) {
    // your logic here
}

// ---------- Tests ----------
console.log(flattenArray([1, [2, 3, [4, [5, 6]]], 7]));
// expected: [1, 2, 3, 4, 5, 6, 7]

console.log(flattenArray([1, [2], [3, [4, [5]]]]));
// expected: [1, 2, 3, 4, 5]

console.log(flattenArray([])); // expected: []