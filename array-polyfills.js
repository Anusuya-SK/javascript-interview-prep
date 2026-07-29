/**
 * TOPIC: Array method polyfills
 * Q: Implement Array.prototype.myMap / myFilter / myReduce from scratch.
 */

Array.prototype.myMap = function (callback, thisArg) {
    let result = [];
    let output = null;
    for (let i = 0; i < this.length; i++) {
        output = callback.call(thisArg, this[i], i, this);
        result.push(output);
    }
    return result;
};

Array.prototype.myFilter = function (callback, thisArg) {
    // your logic here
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
console.log([1, 2, 3, 4].myReduce((acc, x) => acc + x, 0)); // 10
console.log([1, 2, 3, 4].myReduce((acc, x) => acc + x));    // 10 (no initial value)

try {
    [].myReduce((acc, x) => acc + x); // should throw, like native reduce does
} catch (e) {
    console.log('Correctly threw:', e.message);
}