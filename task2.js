// V8 executes JavaScript code.
// libuv handles asynchronous operations such as timers,
// allowing Node.js to continue executing other code
// while the timer runs in the background.

console.log("Countdown App Ready");

setTimeout(() => {
    console.log("Timer finished!");
}, 3000);

console.log("This message prints immediately.");