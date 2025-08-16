// Set Ramadan start date for Pakistan (Feb 18, 2026 at midnight)
let ramazanDate = new Date("February 18, 2026 00:00:00 GMT+05:00").getTime();

// Function to update countdown
function updateCountdown() {
    let now = new Date().getTime();
    let distance = ramazanDate - now;

    if (distance <= 0) {
        clearInterval(timer); // Stop timer
        document.getElementById("message").innerText = "Ramazan Mubarak!";
        document.getElementById("countdown").style.display = "none";
        return;
    }

    let days = Math.floor(distance / (1000 * 60 * 60 * 24));
    let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

// Start countdown every second
let timer = setInterval(updateCountdown, 1000);

// Show welcome message after 2 seconds using setTimeout
setTimeout(function(){
    document.getElementById("message").innerText = "Counting down to Ramazan...";
}, 2000);
