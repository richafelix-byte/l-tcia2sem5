function checkTimeLeftCallback(seconds, callback) {
    setTimeout(() => {
        callback(seconds);
    }, 1000);
}

checkTimeLeftCallback(5, (remainingTime) => {
    console.log(`Time remaining: ${remainingTime} seconds`);
});