const giftBox = document.getElementById("giftBox");
const lid = document.getElementById("lid");
const messageCard = document.getElementById("messageCard");
const nextBtn = document.getElementById("nextBtn");
let opened = false;

giftBox.addEventListener("click", () => {
    if (opened) return;
    opened = true;

    giftBox.style.animation = "wiggle 0.4s ease";

    setTimeout(() => {
        lid.classList.add("open");
        showMessage();
        heartRain();
        miniConfetti();
    }, 400);
});

function showMessage() {
    setTimeout(() => {
        messageCard.style.display = "block";
    }, 500);
}

function heartRain() {
    for (let i = 0; i < 16; i++) {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.textContent = "💖";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "100vh";
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 5500);
    }
}

function miniConfetti() {
    for (let i = 0; i < 12; i++) {
        const dot = document.createElement("div");
        dot.textContent = "✨";
        dot.style.position = "fixed";
        dot.style.left = (window.innerWidth/2) + (Math.random()*80-40) + "px";
        dot.style.top = "50vh";
        dot.style.animation = "confettiUp 1.6s ease-out forwards";
        dot.style.fontSize = "18px";
        document.body.appendChild(dot);
        setTimeout(()=>dot.remove(),1600);
    }
}

const style = document.createElement("style");
style.innerHTML = `
@keyframes wiggle {
    0% {transform: rotate(0);}
    20% {transform: rotate(4deg);}
    40% {transform: rotate(-4deg);}
    60% {transform: rotate(3deg);}
    80% {transform: rotate(-2deg);}
    100% {transform: rotate(0);}
}`;
document.head.appendChild(style);

nextBtn.addEventListener("click", () => {
    alert("Ab treat dena mat bhoolna 😎🍫");
    setTimeout(() => {
        window.location.href = "index5.html";
    }, 800);
});