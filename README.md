# javascript-interview-prep

Practice solutions for JavaScript coding-round interview questions, written from scratch without libraries. Solved as part of my prep for frontend developer interviews (4+ years experience).

## How to run

Each file is self-contained and runnable with Node:

```bash
node debounce.js
```

## Progress

| #   | Question                                     | Topic             | File                                         | Status |
| --- | -------------------------------------------- | ----------------- | -------------------------------------------- | ------ |
| 1   | Implement `debounce(fn, delay)`              | Utility functions | [`debounce.js`](./debounce.js)               | ✅     |
| 2   | Implement `throttle(fn, limit)`              | Utility functions | [`throttle.js`](./throttle.js)               | ✅     |
| 3   | Custom `map`/`filter`/`reduce`               | Array methods     | [`array-polyfills.js`](./array-polyfills.js) | ✅     |
| 4   | Flatten a deeply nested array (no `.flat()`) | Array methods     | [`array-flatten.js`](./array-flatten.js)     | ✅     |
| 5   | Implement `Function.prototype.myBind`        | Polyfills         |                                              | 🔲     |
| 6   | Implement `curry(fn)`                        | Utility functions |                                              | 🔲     |
| 7   | Implement `deepClone(obj)`                   | Utility functions |                                              | 🔲     |
| 8   | Implement `memoize(fn)`                      | Utility functions |                                              | 🔲     |
| 9   | Closures + var/let in loop — predict output  | Core JS           |                                              | 🔲     |
| 10  | Event loop — predict output                  | Core JS           |                                              | 🔲     |
| 11  | Custom `Promise` class                       | Async/Promises    |                                              | 🔲     |
| 12  | Implement `Promise.all`                      | Async/Promises    |                                              | 🔲     |
| 13  | `EventEmitter` class                         | Machine coding    |                                              | 🔲     |
| 14  | `LRUCache` class                             | DSA               |                                              | 🔲     |
| 15  | Debounced autocomplete (race conditions)     | Machine coding    |                                              | 🔲     |

## Bonus / Follow-up variations

| Question                                                       | Based on | File                                             | Status |
| -------------------------------------------------------------- | -------- | ------------------------------------------------ | ------ |
| Trailing-edge throttle (last call during cooldown still fires) | Q2       | [`throttle-trailing.js`](./throttle-trailing.js) | ✅     |

## Key learnings

**Q1/Q2 — debounce vs throttle**

- Debounce: waits for a pause in calls (fires once, after silence).
- Throttle: fires at a fixed rate regardless of call frequency (leading-edge fires immediately, cooldown blocks/queues further calls).
- Arrow functions inside `setTimeout` inherit `this` from the enclosing scope; regular functions get their own `this` based on how they're invoked — this matters when the debounced/throttled function is used as an object method.
- The returned function inside `debounce`/`throttle` must be a **regular function** (not arrow), so it correctly picks up `this` based on how the _caller_ invokes it (plain call → `undefined`/global; method call like `obj.log()` → `obj`; DOM event listener → the element itself). `debounce` itself never sets `this` — it just forwards whatever `this` the returned function receives at call time, through to `fn` via `fn.apply(this, args)`.
- `.call(thisArg, ...)` / `.apply(thisArg, [...])` / `.bind(thisArg)` are the explicit tools for controlling `this` when a plain function call wouldn't set it correctly on its own.

**Q3 — array polyfills**

- `.call(thisArg, ...)` vs `.apply(thisArg, [...])` — identical behavior, only difference is how arguments are passed (individually vs as an array).
- `thisArg` is a caller-supplied second parameter (matching native `map`/`filter`/`forEach` signatures) — must be explicitly applied with `.call()`/`.apply()`, it isn't automatic.
- Callbacks receive 3 args — `(element, index, array)` — matching the native contract, even if the caller's callback only uses the first one.
- Declaring a loop-local variable (e.g. `const output = ...`) inside vs. outside the loop makes no real performance difference — the loop body re-executes fully each iteration either way. Declaring it inside (with `const`) is just slightly cleaner scoping style, not a memory/performance concern.
- JS falsy values: `false, 0, -0, 0n, "", null, undefined, NaN` — everything else is truthy (including `'0'` as a string, `[]`, `{}`).

**Q3 (bonus) — throwing errors correctly**

- `throw` can technically throw anything (`throw "string"`), but always throw an `Error` object (or subtype) — it auto-includes `.message`, `.name`, and `.stack` (a trace of where/how it was thrown), which plain strings don't have.
- Use the right Error subtype for the situation:
  - `TypeError` — wrong type/kind of value used (e.g. `reduce` on empty array with no initial value — matches native JS behavior exactly)
  - `RangeError` — value outside a valid range
  - `SyntaxError` — malformed code (usually thrown by the engine itself)
  - `Error` — generic fallback
- Throwing the correct subtype lets calling code do `if (e instanceof TypeError) {...}` to handle specific error kinds differently — throwing a plain string breaks this check.

**Q4 — flatten nested array**

- Recursive approach: loop through the array, if an element is itself an array (`Array.isArray(el)`), recursively flatten it first; otherwise push it directly into the result.
- Common bug: `result.push(output)` pushes the recursive result as a single nested array element (doesn't actually flatten). Fix: `result.push(...output)` (spread) or `result = result.concat(output)` — both merge the inner array's elements individually instead of nesting them.

## Notes

Each solution file includes the problem statement as a comment and test cases showing expected output.
