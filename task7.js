let seconds = 5;

const timer = setInterval(() => {
    console.log(`${seconds} seconds remaining`);

    seconds--;

    if (seconds < 0) {
        clearInterval(timer);
        console.log("Time's up!");
    }
}, 1000);

// Debugging:
// The countdown was not stopping correctly because the
// comparison operator was wrong.
// I checked the value of seconds using the debugger
// and changed the condition to seconds < 0.