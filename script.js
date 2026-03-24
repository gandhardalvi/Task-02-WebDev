let startTime, updatedTime, difference, tInterval;
let running = false;
let lapCounter = 1;
let storedTimes = 0;

const display = document.getElementById('display');
const startStopBtn = document.getElementById('startStopBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('lapsList');

const circle = document.querySelector('.progress-ring__circle');
const radius = circle.r.baseVal.value;
const circumference = radius * 2 * Math.PI;

circle.style.strokeDasharray = `${circumference} ${circumference}`;
circle.style.strokeDashoffset = circumference;

function setProgress(percent) {
    const offset = circumference - percent / 100 * circumference;
    circle.style.strokeDashoffset = offset;
}

function startStop() {
    if (!running) {
        startTime = new Date().getTime() - storedTimes;
        tInterval = setInterval(getShowTime, 10);
        running = true;
        startStopBtn.innerHTML = "Pause";
        startStopBtn.style.background = "#eab308";
        startStopBtn.style.boxShadow = "0 0 15px rgba(234, 179, 8, 0.4)";
        lapBtn.disabled = false;
    } else {
        clearInterval(tInterval);
        storedTimes = difference;
        running = false;
        startStopBtn.innerHTML = "Resume";
        startStopBtn.style.background = "#4f46e5";
        startStopBtn.style.boxShadow = "0 0 15px rgba(79, 70, 229, 0.4)";
    }
}

function reset() {
    clearInterval(tInterval);
    running = false;
    storedTimes = 0;
    difference = 0;
    display.innerHTML = "00:00:00.00";
    startStopBtn.innerHTML = "Start";
    startStopBtn.style.background = "#4f46e5";
    startStopBtn.style.boxShadow = "0 0 15px rgba(79, 70, 229, 0.4)";
    lapBtn.disabled = true;
    lapsList.innerHTML = '';
    lapCounter = 1;
    setProgress(0);
}

function recordLap() {
    if (running) {
        const li = document.createElement('li');
        const lapTitle = document.createElement('span');
        lapTitle.innerText = `Lap ${lapCounter}`;
        const lapTimeSpan = document.createElement('span');
        lapTimeSpan.innerText = display.innerHTML;
        li.appendChild(lapTitle);
        li.appendChild(lapTimeSpan);
        lapsList.prepend(li);
        lapCounter++;
    }
}

function getShowTime() {
    updatedTime = new Date().getTime();
    difference = updatedTime - startTime;
    
    let hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((difference % (1000 * 60)) / 1000);
    let milliseconds = Math.floor((difference % 1000) / 10);
    
    hours = (hours < 10) ? "0" + hours : hours;
    minutes = (minutes < 10) ? "0" + minutes : minutes;
    seconds = (seconds < 10) ? "0" + seconds : seconds;
    milliseconds = (milliseconds < 10) ? "0" + milliseconds : milliseconds;
    
    display.innerHTML = hours + ':' + minutes + ':' + seconds + '.' + milliseconds;
    
    let totalMsForMinute = difference % 60000;
    let percentage = (totalMsForMinute / 60000) * 100;
    setProgress(percentage);
}

startStopBtn.addEventListener('click', startStop);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', recordLap);
