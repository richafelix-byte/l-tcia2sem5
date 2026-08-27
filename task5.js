// Get countdown duration from command line
const duration = Number(process.argv[2]);

if (isNaN(duration) || duration <= 0) {
    console.log("Please enter a positive number of seconds.");
    process.exit();
}

let seconds = duration;

console.log(`Countdown started for ${duration} seconds.`);
console.log('Type "cancel" and press Enter to stop.');

const timer = setInterval(() => {
    console.log(`${seconds} seconds remaining`);

    seconds--;

    if (seconds < 0) {
        clearInterval(timer);
        console.log("Time's up!");
        process.exit();
    }
});

// Accept user input from terminal
process.stdin.setEncoding("utf8");

process.stdin.on("data", (input) => {
    const command = input.trim().toLowerCase();

    if (command === "cancel") {
        clearInterval(timer);
        console.log("Countdown cancelled.");
        process.exit();
    }
});