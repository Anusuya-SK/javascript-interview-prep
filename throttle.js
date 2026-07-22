/**
 * TOPIC: Throttle
 * Q: Implement throttle(fn, limit) — ensures fn runs at most once every
 * `limit` ms, no matter how many times the throttled function is called
 * during that window. First call executes immediately.
 */

function throttle(fn, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            fn.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    }
}

// ---------- Tests ----------
function logTick(count) {
    console.log(`Tick ${count} executed at ${new Date().toISOString()}`);
}

const throttledLog = throttle(logTick, 200);

let count = 0;
const interval = setInterval(() => {
    throttledLog(count);
    count++;
    if (count > 30) clearInterval(interval);
}, 50);