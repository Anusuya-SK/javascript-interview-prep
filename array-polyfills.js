/**
 * TOPIC: Array method polyfills
 * Q: Implement Array.prototype.myMap / myFilter / myReduce from scratch.
 */

Array.prototype.myMap = function (callback, thisArg) {
    let result = [];
    let output = null; //declaring variable outside also correct version but slightly older
    for (let i = 0; i < this.length; i++) {
        output = callback.call(thisArg, this[i], i, this); // three params as native map. thisArg refers for "this" inside callback fn. also can use apply for array, call for individual
        result.push(output);
    }
    return result;
};

Array.prototype.myFilter = function (callback, thisArg) {
    let result = [];
    for (let i = 0; i < this.length; i++) {
        const output = callback.call(thisArg, this[i], i, this); // loop run from scratch eachtime, so can declare variable "output" inside. No performance issue.
        if (output) result.push(this[i]);
    }
    return result;
};

Array.prototype.myReduce = function (callback, initialValue) {
    // your logic here
};

// ---------- Tests ----------
console.log([1, 2, 3].myMap(x => x * 2));// no thisArg param   //[2, 4, 6]
const settings = { multiplier: 10 };
const result = [1, 2, 3].myMap(function (x) {
    return x * this.multiplier;  // this callback relies on `this`
}, settings); // settings- thisArg param(mean "this" inside callback fn)
console.log(result); //[10, 20, 30]

console.log([1, 2, 3, 4].myFilter(x => x % 2 === 0)); // [2, 4]
console.log([0, 1, '', 'a', null, undefined, 2].myFilter(Boolean)); // [1, 'a', 2] — truthy check
// JavaScript's falsy system works. Below are false in JS
// false
// 0
// -0
// 0n        (BigInt zero)
// ""        (empty string)
// null
// undefined
// NaN

console.log([1, 2, 3, 4].myReduce((acc, x) => acc + x, 0)); // 10
console.log([1, 2, 3, 4].myReduce((acc, x) => acc + x));    // 10 (no initial value)

try {
    [].myReduce((acc, x) => acc + x); // should throw, like native reduce does
} catch (e) {
    console.log('Correctly threw:', e.message);
}