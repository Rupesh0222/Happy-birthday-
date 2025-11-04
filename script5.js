const lines = [
    "Some memories never fade...",
    "And some people always stay special 💗"
];

const typeTarget = document.getElementById("typeText");
let lineIndex = 0;
let charIndex = 0;

function typeEffect() {
    if (lineIndex < lines.length) {
        if (charIndex <= lines[lineIndex].length) {
            typeTarget.textContent = lines[lineIndex].slice(0, charIndex);
            charIndex++;
            setTimeout(typeEffect, 75);
        } else {
            lineIndex++;
            charIndex = 0;
            setTimeout(typeEffect, 600);
        }
    }
}

typeEffect();

// Hearts
function heartRain() {
    for (let i = 0; i < 14; i++) {
        const h = document.createElement("div");
        h.className = "heart";
        h.textContent = "💖";
        h.style.left = Math.random()*100 + "vw";
        h.style.bottom = "-20px";
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 5000);
    }
}

// Sparkles
function confettiSparkle() {
    for (let i = 0; i < 10; i++) {
        const s = document.createElement("div");
        s.className = "sparkle";
        s.textContent = "✨";
        s.style.left = (window.innerWidth/2) + (Math.random()*100 - 50) + "px";
        s.style.top = "50vh";
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 1500);
    }
}

setTimeout(heartRain, 800);
setTimeout(confettiSparkle, 600);

// Button
document.getElementById("endBtn").addEventListener("click", () => {
    
    // Funny alert
    alert("Shakal dekhi hai apni 🤡\nChocolate bhi chahiye?? 😭");

    // Little hearts after roast 😂
    for (let i = 0; i < 10; i++) {
        const h = document.createElement("div");
        h.className = "heart";
        h.textContent = "💘";
        h.style.left = Math.random()*100 + "vw";
        h.style.bottom = "-20px";
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 5000);
    }

});