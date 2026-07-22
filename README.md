# javascript-interview-prep

Practice solutions for JavaScript coding-round interview questions, written from scratch without libraries. Solved as part of my prep for frontend developer interviews (4+ years experience).

## How to run

Each file is self-contained and runnable with Node:

```bash
node debounce.js
```

## Progress

| #   | Question                                    | Topic             | File                           | Status |
| --- | ------------------------------------------- | ----------------- | ------------------------------ | ------ |
| 1   | Implement `debounce(fn, delay)`             | Utility functions | [`debounce.js`](./debounce.js) | ✅     |
| 2   | Implement `throttle(fn, limit)`             | Utility functions | [`throttle.js`](./throttle.js) | ✅     |
| 3   | Custom `map`/`filter`/`reduce`              | Array methods     |                                | 🔲     |
| 4   | Flatten nested array                        | Array methods     |                                | 🔲     |
| 5   | Implement `Function.prototype.myBind`       | Polyfills         |                                | 🔲     |
| 6   | Implement `curry(fn)`                       | Utility functions |                                | 🔲     |
| 7   | Implement `deepClone(obj)`                  | Utility functions |                                | 🔲     |
| 8   | Implement `memoize(fn)`                     | Utility functions |                                | 🔲     |
| 9   | Closures + var/let in loop — predict output | Core JS           |                                | 🔲     |
| 10  | Event loop — predict output                 | Core JS           |                                | 🔲     |
| 11  | Custom `Promise` class                      | Async/Promises    |                                | 🔲     |
| 12  | Implement `Promise.all`                     | Async/Promises    |                                | 🔲     |
| 13  | `EventEmitter` class                        | Machine coding    |                                | 🔲     |
| 14  | `LRUCache` class                            | DSA               |                                | 🔲     |
| 15  | Debounced autocomplete (race conditions)    | Machine coding    |                                | 🔲     |

## Bonus / Follow-up variations

| Question                                                       | Based on | File                                             | Status |
| -------------------------------------------------------------- | -------- | ------------------------------------------------ | ------ |
| Trailing-edge throttle (last call during cooldown still fires) | Q2       | [`throttle-trailing.js`](./throttle-trailing.js) | ✅     |

## Notes

Each solution file includes the problem statement as a comment and test cases showing expected output.
