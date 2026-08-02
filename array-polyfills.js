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
    let acc;
    let startIndex;
    if (arguments.length >= 2) {  // false — only 1 arg was passed (just callback)
        acc = initialValue;
        startIndex = 0;
    } else {
        if (this.length === 0) throw new TypeError('Reduce of empty array with no initial value');
        acc = this[0];
        startIndex = 1; // skip index 0 since it's already the starting accumulator
    }
    for (let i = startIndex; i < this.length; i++) {
        acc = callback(acc, this[i], i, this);
    }
    return acc;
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

console.log([1, 2, 3, 4].myReduce((acc, x) => acc + x, 0)); // 10
console.log([1, 2, 3, 4].myReduce((acc, x) => acc + x));    // 10 (no initial value) take first element from array as init

try {
    [].myReduce((acc, x) => acc + x); // should throw, like native reduce does
} catch (e) {
    console.log('Correctly threw:', e.message);
}