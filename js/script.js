
// Birthday countdown: midnight in India
// Change the date to your friend's birthday.

const birthday = new Date("2026-11-28T00:00:00+05:30").getTime();

function updateCountdown() {

    const now = Date.now();
    const difference = birthday - now;

    if (difference <= 0) {
        document.querySelector(".countdown").innerHTML =
            "<h2>It's your birthday! 🎂</h2>";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// Surprise button
function openSurprise() {
    document.getElementById("surprisePopup").style.display = "flex";
}

function closeSurprise() {
    document.getElementById("surprisePopup").style.display = "none";
}
