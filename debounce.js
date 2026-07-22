/**
 * TOPIC: Debounce
 * Q: Implement debounce(fn, delay) — delays invoking fn until `delay` ms
 * have passed since the last call. Resets the timer on every new call.
 */

function debounce(fn, delay) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn.apply(this, args), delay);
    }
}

// ---------- Test ----------
function logMessage(msg) {
    console.log(`Executed with: ${msg} at ${new Date().toLocaleTimeString()}`);
}

const debouncedLog = debounce(logMessage, 3000);

debouncedLog('call 1');
debouncedLog('call 2');
debouncedLog('call 3'); // only this one should log, ~3000ms after this line runs