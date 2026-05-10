/* LOADER */
(function(){
  let p=0;
  const b=document.getElementById('ld-fill'),l=document.getElementById('ld-pct'),s=document.getElementById('loader');
  const id=setInterval(()=>{
    p+=Math.random()*16+4;
    if(p>=100){p=100;clearInterval(id);b.style.width='100%';l.textContent='TAYYOR';setTimeout(()=>{s.classList.add('hide');boot();},350);}
    else{b.style.width=p+'%';l.textContent=Math.floor(p)+'%';}
  },100);
})();

/* TYPEWRITER */
function initTW(){
  const roles=['Full Stack Developer','ML / Data Science','UI/UX Designer','Telegram Bot Dev'];
  let ri=0,ci=0,del=false;const el=document.getElementById('tw');
  function tick(){
    const cur=roles[ri];
    if(!del){el.textContent=cur.slice(0,ci+1);ci++;if(ci===cur.length){del=true;setTimeout(tick,2000);return;}}
    else{el.textContent=cur.slice(0,ci-1);ci--;if(ci===0){del=false;ri=(ri+1)%roles.length;}}
    setTimeout(tick,del?40:80);
  }
  tick();
}

/* SKILLS */
const SKILLS=[
  {n:'HTML5',i:'fab fa-html5',c:'#E34F26'},{n:'CSS3',i:'fab fa-css3-alt',c:'#1572B6'},{n:'JavaScript',i:'fab fa-js-square',c:'#F7DF1E'},{n:'React',i:'fab fa-react',c:'#61DAFB'},
  {n:'Node.js',i:'fab fa-node-js',c:'#339933'},{n:'Python',i:'fab fa-python',c:'#3776AB'},{n:'Three.js',i:'fas fa-cube',c:'#a78bfa'},{n:'GSAP',i:'fas fa-magic',c:'#88CE02'},
  {n:'Tailwind',i:'fas fa-wind',c:'#06B6D4'},{n:'MongoDB',i:'fas fa-database',c:'#47A248'},{n:'Git',i:'fab fa-git-alt',c:'#F05032'},{n:'Figma',i:'fab fa-figma',c:'#F24E1E'},
  {n:'TensorFlow',i:'fas fa-brain',c:'#FF6F00'},{n:'Pandas',i:'fas fa-table',c:'#6366f1'},{n:'NumPy',i:'fas fa-calculator',c:'#4f46e5'},{n:'Scikit-learn',i:'fas fa-cogs',c:'#F89939'},
];
function buildSkills(){
  const g=document.getElementById('sk-grid');
  SKILLS.forEach((s,i)=>{
    const d=document.createElement('div');d.className='skill-card rv';d.style.transitionDelay=(i*.03)+'s';
    d.innerHTML=`<i class="${s.i}" style="color:${s.c};"></i><div class="sk-name">${s.n}</div>`;
    g.appendChild(d);
  });
}

/* PROJECTS */
const PROJS=[
  {name:"ZominE'lonlar",desc:"Zomin tumani #1 e'lonlar platformasi. Mashina, uy, telefon — hammasi bir joyda. Bepul e'lon berish!",tags:['frontend','backend'],techs:['Python','Django','HTML/CSS','JavaScript'],icon:'',img:'image.png',link:'https://aziztoraqulov.pythonanywhere.com/'},
  {name:'AzizAI v3.0',desc:"Sun'iy intellekt chatbot. Istalgan masalada yordam beradi — kod yozish, rejalashtirish, tushuntirish.",tags:['ml','frontend'],techs:['Next.js','AI/ML','Vercel','JavaScript'],icon:'',img:'image copy.png',link:'https://aziz-ai.vercel.app'},
  {name:'Kinolar 4K Bot',desc:"Telegram bot orqali eng so'nggi kinolarni yuqori 4K sifatda topish va yuklab olish. Tez, qulay va bepul!",tags:['backend'],techs:['Python','Aiogram','Telegram API','Bot'],icon:'🎬',link:'https://t.me/Kinolar_yuqori4k_bot'},
];
let curF='all';
function buildProjects(){
  const g=document.getElementById('proj-grid');g.innerHTML='';
  const list=curF==='all'?PROJS:PROJS.filter(p=>p.tags.includes(curF));
  list.forEach((p,i)=>{
    const d=document.createElement('div');d.className='proj-card rv';d.style.transitionDelay=(i*.08)+'s';
    const thumb=p.img?`<img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;">`:`<div class="proj-emoji">${p.icon}</div>`;
    const demo=p.link||'#';
    d.innerHTML=`<div class="proj-thumb">${thumb}</div>
    <div class="proj-body"><div class="proj-name">${p.name}</div><div class="proj-desc">${p.desc}</div>
    <div class="proj-tags">${p.techs.map(t=>`<span class="proj-tag">${t}</span>`).join('')}</div>
    <div class="proj-actions"><a href="${demo}" target="_blank" class="btn btn-fill btn-sm"><i class="fas fa-external-link-alt"></i> Ko'rish</a></div></div>`;
    g.appendChild(d);
  });
  refreshRv();
}
document.getElementById('filter-bar').addEventListener('click',e=>{
  const b=e.target.closest('[data-f]');if(!b)return;
  document.querySelectorAll('[data-f]').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');curF=b.dataset.f;buildProjects();
});

/* NAV */
addEventListener('scroll',()=>{
  document.getElementById('nav').classList.toggle('scrolled',scrollY>50);
  const secs=['hero','about','skills','projects','services','contact'];let cur='';
  secs.forEach(id=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=120)cur=id;});
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
});
document.getElementById('burger').addEventListener('click',()=>document.getElementById('mob').classList.add('open'));
document.getElementById('mob-x').addEventListener('click',closeMob);
function closeMob(){document.getElementById('mob').classList.remove('open');}

/* REVEAL & COUNTERS */
let mIO;
function refreshRv(){document.querySelectorAll('.rv:not(.in),.rv-l:not(.in),.rv-r:not(.in)').forEach(el=>mIO&&mIO.observe(el));}
function initRv(){
  mIO=new IntersectionObserver(ents=>{ents.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');mIO.unobserve(e.target);});},{threshold:.15});
  document.querySelectorAll('.rv,.rv-l,.rv-r').forEach(el=>mIO.observe(el));
  document.querySelectorAll('[data-to]').forEach(el=>{
    new IntersectionObserver(ents=>{ents.forEach(e=>{
      if(!e.isIntersecting||e.target._done)return;e.target._done=true;
      const to=+e.target.dataset.to,sf=e.target.dataset.suffix||'';let c=0;const st=to/50;
      const tm=setInterval(()=>{c+=st;if(c>=to){c=to;clearInterval(tm);}e.target.textContent=Math.floor(c)+sf;},30);
    });},{threshold:.6}).observe(el);
  });
  const bIO=new IntersectionObserver(ents=>{ents.forEach(e=>{if(!e.isIntersecting)return;e.target.style.width=e.target.dataset.w+'%';bIO.unobserve(e.target);});},{threshold:.5});
  document.querySelectorAll('.sk-bar-fill').forEach(el=>bIO.observe(el));
}

/* FORM */
const fc=document.getElementById('form-card');
function handleSubmit(e){
  e.preventDefault();const b=document.getElementById('sub-btn');
  b.innerHTML='<span>Yuborilmoqda...</span><i class="fas fa-spinner fa-spin"></i>';b.disabled=true;
  setTimeout(()=>{document.getElementById('form-ok').style.display='block';b.innerHTML='<span>Yuborildi!</span><i class="fas fa-check"></i>';e.target.reset();},1200);
}

/* BOOT */
function boot(){
  buildSkills();buildProjects();initTW();initRv();
  requestAnimationFrame(()=>{document.querySelectorAll('#hero .rv').forEach((el,i)=>setTimeout(()=>el.classList.add('in'),80+i*120));});
}
