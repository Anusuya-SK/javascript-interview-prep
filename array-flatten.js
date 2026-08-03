/**
 * TOPIC: Flatten nested array
 * Q: Flatten an arbitrarily nested array into a single flat array,
 * without using Array.prototype.flat().
 */


function flattenArray(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            let output = flattenArray(arr[i]);
            result.push(...output); // spread each element individually
            //result = result.concat(output); // concat merges array contents, doesn't nest
        } else {
            result.push(arr[i]);
        }
    }
    return result;
}

// ---------- Tests ----------
console.log(flattenArray([1, [2, 3, [4, [5, 6]]], 7]));
// expected: [1, 2, 3, 4, 5, 6, 7]

console.log(flattenArray([1, [2], [3, [4, [5]]]]));
// expected: [1, 2, 3, 4, 5]

console.log(flattenArray([])); // expected: []