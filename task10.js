function checkTimeLeftPromise(seconds) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (seconds < 0) {
                reject("Invalid time.");
            } else {
                resolve(seconds);
            }
        }, 1000);
    });
}

checkTimeLeftPromise(5)
    .then((remainingTime) => {
        console.log(`Time remaining: ${remainingTime} seconds`);
    })
    .catch((error) => {
        console.log("Error:", error);
    });