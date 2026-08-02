// ---------- helpers ----------
function showStage(id){
  document.querySelectorAll('.stage').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ---------- ambient background petals (always gently running) ----------
const ambient = document.getElementById('ambient');
const ambientSymbols = ['❀','✿','♡'];
for(let i=0;i<14;i++){
  const span = document.createElement('span');
  span.textContent = ambientSymbols[Math.floor(Math.random()*ambientSymbols.length)];
  span.style.left = Math.random()*100 + 'vw';
  span.style.animationDuration = (14 + Math.random()*10) + 's';
  span.style.animationDelay = (Math.random()*10) + 's';
  span.style.fontSize = (10 + Math.random()*10) + 'px';
  ambient.appendChild(span);
}

// ---------- stage 1: login ----------
let userName = '';
const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', function(e){
  e.preventDefault();
  const raw = document.getElementById('nameInput').value.trim();
  userName = raw.length ? raw : 'love';
  document.getElementById('greeting').textContent = `Hi, ${userName}`;
  document.getElementById('letterName').textContent = userName;
  showStage('stage-burst');
});

// ---------- stage 2: hearts & flowers burst ----------
const heartBtn = document.getElementById('heartBtn');
const burstField = document.getElementById('burstField');
const symbols = ['💗','💐','🌸','💕','🌷','✨'];

function launchBurst(count){
  for(let i=0;i<count;i++){
    const el = document.createElement('div');
    el.className = 'burst-item';
    el.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    const startX = Math.random()*100;
    const drift = (Math.random()*200 - 100) + 'px';
    const spin = (Math.random()*360 - 180) + 'deg';
    const duration = 3 + Math.random()*2.5;
    el.style.left = startX + 'vw';
    el.style.setProperty('--drift', drift);
    el.style.setProperty('--spin', spin);
    el.style.animationDuration = duration + 's';
    el.style.animationDelay = (Math.random()*0.6) + 's';
    burstField.appendChild(el);
    setTimeout(() => el.remove(), (duration+1)*1000);
  }
}

let heartPressed = false;
heartBtn.addEventListener('click', function(){
  launchBurst(28);
  if(!heartPressed){
    heartPressed = true;
    setTimeout(() => showStage('stage-envelope'), 1400);
  }
});

// ---------- stage 3: envelope ----------
const envelope = document.getElementById('envelope');
const seal = document.getElementById('seal');

function openEnvelope(){
  envelope.classList.add('open');
  setTimeout(() => showStage('stage-letter'), 900);
}
seal.addEventListener('click', openEnvelope);
envelope.addEventListener('click', openEnvelope);
seal.setAttribute('tabindex', '0');
seal.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' ') openEnvelope(); });

// ---------- stage 4: music ----------
const musicBtn = document.getElementById('musicBtn');
const musicLabel = document.getElementById('musicLabel');
const bgMusic = document.getElementById('bgMusic');
let playing = false;

musicBtn.addEventListener('click', function(){
  if(!playing){
    bgMusic.play().catch(() => {
      musicLabel.textContent = 'Add music/song.mp3 first';
    });
    playing = true;
    musicBtn.classList.add('playing');
    musicLabel.textContent = 'Playing our song';
  } else {
    bgMusic.pause();
    playing = false;
    musicBtn.classList.remove('playing');
    musicLabel.textContent = 'Play our song';
  }
});
