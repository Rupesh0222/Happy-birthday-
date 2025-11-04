/* Letter Text Animation */
const letter = `Dear Didi ❤️

Thank you for being the best didii,

Bhaisaab jo maje kiye hai humne ghar valo se chup chup ke I can't foget those maje didii😂

Chalo ab kuch memories dekhlo ✨`;

let i = 0;
const letterBox = document.getElementById("letter-box");
const letterText = document.getElementById("letter-text");
const letterBtn = document.getElementById("letter-btn");
letterBox.classList.remove("hidden");

function typeLetter() {
    if (i < letter.length) {
        letterText.textContent += letter.charAt(i);
        i++;
        setTimeout(typeLetter, 45);
    } else {
        letterBtn.classList.remove("hidden");
    }
}
typeLetter();

/* Show Memories */
const memories = [
    {img: "assets/img11.jpg", text: "Diwali 2024🪔"},
    {img: "assets/img12.jpg", text: "Walks with bitching😂"},
    {img: "assets/img13.jpg", text: "Walks with bitching😂"},
    {img: "assets/img14.jpg", text: "Diwali 2024🪔"},
    {img: "assets/img15.jpg", text: "Secret mission: Fries pe attack😈"},
];

letterBtn.onclick = () => {
    letterBox.style.display = "none";
    document.getElementById("memories-section").classList.remove("hidden");
    const container = document.querySelector(".memory-container");

    memories.forEach((m, idx) => {
        setTimeout(() => {
            const card = document.createElement("div");
            card.className = "memory-card";
            card.innerHTML =
            `<img src="${m.img}">
             <p>${m.text}</p>`;
            container.appendChild(card);

            if (idx === memories.length - 1) {
                document.getElementById("game-start-btn").classList.remove("hidden");
            }
        }, idx * 1200);
    });
};

/* Start Balloon Game */
const gameBtn = document.getElementById("game-start-btn");
const gameSection = document.getElementById("game-section");
const balloonArea = document.getElementById("balloon-area");

let score = 0;
let time = 15;

gameBtn.onclick = () => {
    document.getElementById("memories-section").style.display = "none";
    gameSection.classList.remove("hidden");
    startGame();
};

function startGame() {
    const timerInterval = setInterval(() => {
        time--;
        document.getElementById("timer").textContent = `Time: ${time}s`;
        if (time === 0) {
            clearInterval(timerInterval);
            alert("Time up, try again 😛");
            location.reload();
        }
    }, 1000);

    spawnBalloons();
}

function spawnBalloons() {
    const interval = setInterval(() => {
        if (score >= 8) {
            clearInterval(interval);
            alert("YOU WON 💖");
            window.location.href = "index4.html";
        }
        createBalloon();
    }, 800);
}

function createBalloon() {
    const balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.style.left = Math.random() * 85 + "%";

    balloon.onclick = () => {
        score++;
        document.getElementById("score").textContent = `Score: ${score}/8`;

        balloon.style.transition = "0.15s";
        balloon.style.transform = "scale(0)";
        setTimeout(() => balloon.remove(), 120);
    };

    balloonArea.appendChild(balloon);

    setTimeout(() => {
        if (balloon.parentElement) balloon.remove();
    }, 5000);
}