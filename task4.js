// Calculate seconds remaining between two Date objects

let start = new Date();
let end = new Date(start.getTime() + 10000);

let secondsRemaining = Math.floor((end - start) / 1000);

console.log("Seconds remaining:", secondsRemaining);