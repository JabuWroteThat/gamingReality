// Check localStorage for existing countdown target
let targetDate = localStorage.getItem('countdownTarget');

if (!targetDate) {
    let now = new Date();
    targetDate = new Date(now.getFullYear(), now.getMonth() + 2, now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds()).getTime();
    localStorage.setItem('countdownTarget', targetDate);
} else {
    targetDate = parseInt(targetDate);
}

function updateCountdown() {
    let now = new Date().getTime();
    let distance = targetDate - now;

    if (distance <= 0) {
        clearInterval(countdownInterval);
        document.getElementById("countdown").innerHTML = "WE'RE LIVE!";
        localStorage.removeItem('countdownTarget'); // reset for future use
        return;
    }

    // Calculate months (calendar months difference)
    let nowDate = new Date();
    let target = new Date(targetDate);

    let months = (target.getFullYear() - nowDate.getFullYear()) * 12 + (target.getMonth() - nowDate.getMonth());
    if (months < 0) months = 0;

    let days = Math.floor(distance / (1000 * 60 * 60 * 24)) % 30; // approximate remaining days
    let hours = Math.floor(distance / (1000 * 60 * 60)) % 24;
    let minutes = Math.floor(distance / (1000 * 60)) % 60;
    let seconds = Math.floor(distance / 1000) % 60;

    document.getElementById("months").innerHTML = months;
    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;
}

// Update every second
let countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown(); // initial call
