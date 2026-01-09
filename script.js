let hours = 0, minutes = 0, seconds = 0;
let timer = null;

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

function updateDisplay() {
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    display.textContent = `${h}:${m}:${s}`;
}

function tick() {
    seconds++;
    if (seconds >= 60) { seconds = 0; minutes++; }
    if (minutes >= 60) { minutes = 0; hours++; }
    updateDisplay();
}

startBtn.addEventListener("click", () => {
    if (!timer) {
        timer = setInterval(tick, 1000);
        display.classList.add("running");
    }
});

stopBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
    display.classList.remove("running");
});

resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
    hours = 0;
    minutes = 0;
    seconds = 0;
    updateDisplay();
    display.classList.remove("running");
});


updateDisplay();
