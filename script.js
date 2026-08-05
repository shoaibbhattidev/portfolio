// Profile picture: show initials fallback if profile.jpg is missing
const avatarImg = document.getElementById('avatarImg');
const avatarFallback = document.getElementById('avatarFallback');
if(avatarImg){
  avatarImg.addEventListener('error', () => {
    avatarImg.style.display = 'none';
    avatarFallback.style.display = 'flex';
  });
}

// Boot sequence in terminal
const bootLines = [
  { text: "$ ./init.sh", cls: "prompt" },
  { text: "loading profile...", cls: "" },
  { text: "user: shoaib_bhatti", cls: "" },
  { text: "role: developer & programmer", cls: "" },
  { text: "status: [ONLINE]", cls: "ok" },
  { text: "welcome.", cls: "" }
];

const termBody = document.getElementById('termBody');
let lineIndex = 0;

function typeLine(line, container, callback){
  const el = document.createElement('div');
  el.className = 'term-line';
  if(line.cls === 'prompt'){
    el.innerHTML = '<span class="prompt"></span>';
  } else if(line.cls === 'ok'){
    el.innerHTML = '<span class="ok"></span>';
  } else {
    el.innerHTML = '<span class="val"></span>';
  }
  container.appendChild(el);
  const span = el.querySelector('span');
  let i = 0;
  const speed = 18;
  function step(){
    if(i <= line.text.length){
      span.textContent = line.text.slice(0, i);
      i++;
      setTimeout(step, speed);
    } else {
      callback();
    }
  }
  step();
}

function runBoot(){
  if(lineIndex < bootLines.length){
    typeLine(bootLines[lineIndex], termBody, () => {
      lineIndex++;
      setTimeout(runBoot, 120);
    });
  } else {
    const cur = document.createElement('span');
    cur.className = 'cursor';
    termBody.appendChild(cur);
    revealHero();
  }
}

function revealHero(){
  document.getElementById('heroName').classList.add('fade-in');
  setTimeout(()=> document.getElementById('heroRole').classList.add('fade-in'), 150);
  setTimeout(()=> document.getElementById('heroActions').classList.add('fade-in'), 300);
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if(reduceMotion){
  bootLines.forEach(l => {
    const el = document.createElement('div');
    el.className = 'term-line';
    el.textContent = l.text;
    termBody.appendChild(el);
  });
  revealHero();
} else {
  runBoot();
}

// Smooth scroll for nav/buttons without real anchor navigation
document.querySelectorAll('[data-scroll]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.getElementById(el.getAttribute('data-scroll'));
    if(target){
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  });
});

// Skill bar reveal on scroll
const bars = document.querySelectorAll('.bar-fill');
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.width = entry.target.getAttribute('data-width');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
bars.forEach(b => observer.observe(b));
