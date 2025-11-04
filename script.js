const correctPass = "Badminton";
const REDIRECT_URL = "index2.html";

const pwdInput = document.getElementById('pwd');
const enterBtn = document.getElementById('enterBtn');
const errDiv = document.getElementById('err');
const balloonContainer = document.getElementById('balloonContainer');
const confCanvas = document.getElementById('confettiCanvas');
const ctx = confCanvas.getContext("2d");

enterBtn.addEventListener('click', checkPass);
pwdInput.addEventListener('keydown', e => { if(e.key === "Enter") checkPass(); });

function checkPass(){
  const val = pwdInput.value.trim();
  if(val === correctPass){
    errDiv.style.display = "none";
    celebrate();
  } else {
    errDiv.style.display = "block";
    shake();
  }
}

function shake(){
  document.querySelector('.card').animate(
    [{transform:"translateX(0)"},{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"translateX(0)"}],
    {duration:260, easing:"ease-out"}
  );
}

function celebrate(){
  shootConfetti();
  spawnBalloons(10);
  startPetals();
  setTimeout(()=>window.location.href=REDIRECT_URL,3000);
}

/* pastel balloons */
function spawnBalloons(n){
  for(let i=0;i<n;i++){
    const b = document.createElement("div");
    b.className="balloon";
    b.style.left = (5 + Math.random()*90) + "%";
    const scale = 0.6 + Math.random()*1.2;
    b.style.width = 50*scale+"px";
    b.style.height = 70*scale+"px";
    b.style.animation=`floatUp ${4 + Math.random()*2}s linear ${Math.random()*0.4}s forwards`;
    balloonContainer.appendChild(b);
    setTimeout(()=>b.remove(),6000);
  }
}

/* confetti */
confCanvas.width = innerWidth;
confCanvas.height = innerHeight;

let confetti = [];
function shootConfetti(){
  confetti = [];
  const colors = ["#ffb5cf","#ffd4e8","#ffe6f2","#ffc7dc"];
  for(let i=0;i<160;i++){
    confetti.push({
      x: Math.random()*confCanvas.width,
      y: Math.random()*confCanvas.height*0.4,
      r: Math.random()*3+2,
      c: colors[Math.floor(Math.random()*colors.length)],
      vx:(Math.random()-0.5)*1.2,
      vy:Math.random()*2+1.2,
      ang:Math.random()*360
    });
  }
  confCanvas.style.display="block";
  animateConfetti();
  setTimeout(()=>{confetti=[];confCanvas.style.display="none"},2700);
}

function animateConfetti(){
  ctx.clearRect(0,0,confCanvas.width,confCanvas.height);
  confetti.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy; p.vy+=0.01;
    ctx.save();
    ctx.translate(p.x,p.y);
    ctx.rotate(p.ang+=0.05);
    ctx.fillStyle=p.c;
    ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*0.6);
    ctx.restore();
  });
  requestAnimationFrame(animateConfetti);
}

/* sakura petals */
function startPetals(){
  for(let i=0;i<25;i++){
    createPetal();
  }
}

function createPetal(){
  const petal = document.createElement("div");
  petal.className = "petal";
  petal.style.left = Math.random()*100 + "%";
  
  const duration = 4 + Math.random()*4;
  const fall = petal.animate([
    { transform:"translateY(0) rotate(0deg)" },
    { transform:`translateY(100vh) rotate(${Math.random()*80 - 40}deg)` }
  ],{
    duration: duration*1000,
    easing:"linear"
  });
  
  fall.onfinish = () => petal.remove();
  document.body.appendChild(petal);
}