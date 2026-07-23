/**
 * TOPIC: Throttle (trailing edge)
 * Q: Extend throttle(fn, limit) so that if a call arrives during the
 * cooldown window, it isn't dropped — instead, the LAST such call
 * automatically fires once cooldown ends, using its most recent args.
 */

function throttleTrailing(fn, limit) {
    let inThrottle = false;
    let lastArgs = null; // stores args from calls made during cooldown

    return function (...args) {
        if (!inThrottle) {
            fn.apply(this, args);
            inThrottle = true; // set to cooldown
            setTimeout(() => {
                if (lastArgs) {
                    fn.apply(this, lastArgs);
                    lastArgs = null;
                    inThrottle = false; // reset here too — ready for next call
                } else {
                    inThrottle = false; // no trailing call — just end cooldown
                }
            }, limit);
        } else {
            lastArgs = args;
        }
    };
}

// ---------- Tests ----------
function logTick(count) {
    console.log(`Tick ${count} executed at ${new Date().toISOString()}`);
}

const throttledLog = throttleTrailing(logTick, 200);

let count = 0;
const interval = setInterval(() => {
    throttledLog(count);
    count++;
    if (count > 10) clearInterval(interval);
}, 50);