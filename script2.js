// Page2 behaviour: countdown -> burst -> cake -> gallery
(function(){
  const introPanel = document.getElementById('introPanel');
  const countdownEl = document.getElementById('countdown');
  const burstCanvas = document.getElementById('burstCanvas');
  const cakeStage = document.getElementById('cakeStage');
  const gallerySection = document.getElementById('gallerySection');
  const confettiCanvas = document.getElementById('confettiCanvas2');

  function fitCanvas(c){
    c.width = window.innerWidth;
    c.height = window.innerHeight;
  }
  [burstCanvas, confettiCanvas].forEach(c=>fitCanvas(c));

  let count = 10;
  countdownEl.textContent = count;
  
  const tick = setInterval(()=>{
    count--;
    countdownEl.textContent = count;
    if(count <= 0){
      clearInterval(tick);
      startBurstSequence();
    }
  }, 1000);

  function startBurstSequence(){
    const ctx = burstCanvas.getContext('2d');
    const particles = [];
    fitCanvas(burstCanvas);

    function burst(x,y){
      for(let i=0;i<30;i++){
        particles.push({
          x, y,
          vx:(Math.random()-0.5)*6,
          vy:(Math.random()-0.5)*6,
          life:80,
          color:`hsl(${Math.random()*360},90%,60%)`
        });
      }
    }

    burst(innerWidth*0.3, innerHeight*0.3);
    burst(innerWidth*0.7, innerHeight*0.4);
    burst(innerWidth*0.5, innerHeight*0.2);

    function animate(){
      ctx.clearRect(0,0,innerWidth,innerHeight);
      particles.forEach(p=>{
        p.x+=p.vx;
        p.y+=p.vy;
        p.life--;
        ctx.fillStyle=p.color;
        ctx.globalAlpha=Math.max(0,p.life/80);
        ctx.beginPath();
        ctx.arc(p.x,p.y,3,0,2*Math.PI);
        ctx.fill();
      });
      if(particles.some(p=>p.life>0)) requestAnimationFrame(animate);
      else showCake();
    }
    animate();
  }

  function showCake(){
    introPanel.style.opacity='0';
    setTimeout(()=>introPanel.style.display='none',600);
    cakeStage.classList.add('active');

    setTimeout(()=>{
      cakeStage.classList.remove('active');
      gallerySection.classList.add('active');
      startConfetti();
    },5000);
  }

  function startConfetti(){
    const ctx = confettiCanvas.getContext('2d');
    fitCanvas(confettiCanvas);
    const pieces=[];
    for(let i=0;i<120;i++){
      pieces.push({
        x:Math.random()*innerWidth,
        y:Math.random()*innerHeight-innerHeight,
        r:4+Math.random()*8,
        c:`hsl(${Math.random()*360},80%,60%)`,
        vy:1+Math.random()*2
      });
    }
    function draw(){
      ctx.clearRect(0,0,innerWidth,innerHeight);
      pieces.forEach(p=>{
        p.y+=p.vy;
        if(p.y>innerHeight) p.y=-20;
        ctx.fillStyle=p.c;
        ctx.fillRect(p.x,p.y,p.r,p.r*1.5);
      });
      requestAnimationFrame(draw);
    }
    draw();
  }
})();

document.getElementById("moreBtn").onclick = ()=>{
  document.getElementById("redirectMsg").textContent="There are more surprises… Redirecting ✨";
  setTimeout(()=>{ window.location.href="index3.html"; },1500);
};