const timer = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

let interval;

function showTime() {

    const date = new Date();

    let hrs = date.getHours();
    let mins = date.getMinutes();
    let secs = date.getSeconds();

   
    let period = hrs >= 12 ? "PM" : "AM";

    hrs = hrs % 12;

    // If hour becomes 0, show 12
    hrs = hrs ? hrs : 12;

    // Add leading zeros
    hrs = hrs < 10 ? "0" + hrs : hrs;
    mins = mins < 10 ? "0" + mins : mins;
    secs = secs < 10 ? "0" + secs : secs;

    timer.textContent = `${hrs} : ${mins} : ${secs} ${period}`;
}

// Start Clock
startBtn.addEventListener("click", function () {

    clearInterval(interval);

    showTime();

    interval = setInterval(showTime, 1000);

});

// Stop Clock
stopBtn.addEventListener("click", function () {

    clearInterval(interval);

});

// Reset Clock
resetBtn.addEventListener("click", function () {

    clearInterval(interval);

    timer.textContent = "00 : 00 : 00 AM";

});