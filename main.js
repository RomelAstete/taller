
// Simple progress and gamification system using localStorage
const MODULE_POINTS = {partes:20, mouse:15, teclado:15, carpetas:10, internet:15, seguridad:25};
function getPoints(){return Number(localStorage.getItem('alf_points')||0);}
function setPoints(v){localStorage.setItem('alf_points',v); renderProgress();}
function addPoints(module){ let p = getPoints(); p += MODULE_POINTS[module]||0; setPoints(p); localStorage.setItem('module_'+module+'_done','1'); renderBadges(); }
function renderProgress(){
  const total = Object.values(MODULE_POINTS).reduce((a,b)=>a+b,0);
  const pts = getPoints();
  const pct = Math.round((pts/total)*100);
  const bar = document.getElementById('progressBar');
  if(bar){ bar.style.width = pct+'%'; bar.innerText = pct+'%'; }
  const ptsEl = document.getElementById('points');
  if(ptsEl) ptsEl.innerText = pts;
}
function renderBadges(){
  const badges = document.getElementById('badges');
  if(!badges) return;
  badges.innerHTML = '';
  for(const m in MODULE_POINTS){
    if(localStorage.getItem('module_'+m+'_done')){
      const b = document.createElement('span');
      b.className = 'badge bg-success text-dark';
      b.innerText = m.toUpperCase();
      badges.appendChild(b);
    }
  }
  // special badge
  if(getPoints() >= 80){
    const b = document.createElement('span');
    b.className = 'badge bg-primary ms-2';
    b.innerText = 'EXPERTO';
    badges.appendChild(b);
  }
}
// theme toggle
const body = document.body;
const themeToggle = document.getElementById('themeToggle');
if(themeToggle){
  themeToggle.addEventListener('click', ()=>{
    body.classList.toggle('light-mode');
    themeToggle.innerText = body.classList.contains('light-mode') ? 'Modo Oscuro' : 'Modo Claro';
  });
}
// initialize
renderProgress(); renderBadges();

// helper for chart on exam page
function renderResultChart(canvasId,correct,total){
  const ctx = document.getElementById(canvasId);
  if(!ctx) return;
  new Chart(ctx, {
    type:'doughnut',
    data:{
      labels:['Correctas','Incorrectas'],
      datasets:[{data:[correct,total-correct], backgroundColor:['#22c55e','#ef4444']}]
    },
    options:{responsive:true, maintainAspectRatio:false}
  });
}

// expose addPoints to modules
window.addPoints = addPoints;
window.renderResultChart = renderResultChart;
