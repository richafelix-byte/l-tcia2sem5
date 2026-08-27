let seconds = 5;

const timer = setInterval(() => {
    console.log(`${seconds} seconds remaining`);

    if (seconds === 0) {
        clearInterval(timer);
        return;
    }

    seconds--;
}, 1000);

setTimeout(() => {
    console.log("Time's up!");
}, 5000);