// OPEN INVITATION
function openInvitation() {

    const cover = document.getElementById("cover");
    const invitation = document.getElementById("invitation");

    cover.style.display = "none";
    invitation.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// COUNTDOWN
const birthdayDate = new Date("June 3, 2027 00:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const distance = birthdayDate - now;

    if (distance <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.querySelector(".countdown-section h2").textContent =
            "Happy Birthday, Reyhan! 🎂";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}


// UPDATE EVERY SECOND
updateCountdown();
setInterval(updateCountdown, 1000);
// CLOSE INVITATION
function closeInvitation() {

    const cover = document.getElementById("cover");
    const invitation = document.getElementById("invitation");

    invitation.hidden = true;
    cover.style.display = "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}