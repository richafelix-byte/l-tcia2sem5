// Node.js Timers methods used:
// setInterval()
// clearInterval()

let seconds = 5;

console.log("Countdown started!");

const timer = setInterval(() => {
    console.log(seconds);

    seconds--;

    if (seconds < 0) {
        clearInterval(timer);
        console.log("Countdown finished!");
    }
}, 1000);