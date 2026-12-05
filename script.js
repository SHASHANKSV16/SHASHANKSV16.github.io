const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelector('#year').textContent=new Date().getFullYear();
const theme=document.querySelector('#theme');try{document.body.classList.toggle('light',localStorage.getItem('portfolio-theme')==='light')}catch(e){} theme.setAttribute('aria-pressed',String(document.body.classList.contains('light')));theme.addEventListener('click',()=>{const light=document.body.classList.toggle('light');theme.setAttribute('aria-pressed',String(light));try{localStorage.setItem('portfolio-theme',light?'light':'dark')}catch(e){}});
const roles=['Software Developer','Java Backend Developer','Cloud & AI Enthusiast','IoT Explorer'];let r=0,c=0,back=false;const role=document.querySelector('#role');function type(){const word=roles[r];role.textContent=word.slice(0,c);if(!back&&c===word.length){back=true;setTimeout(type,1500);return}if(back&&c===0){back=false;r=(r+1)%roles.length}c+=back?-1:1;setTimeout(type,back?45:85)}if(!reduced)type();
if(!reduced&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('main section:not(.hero)').forEach(e=>{e.classList.add('reveal');observer.observe(e)})}
// Perspective-projected particle field, with pointer parallax.
const canvas=document.querySelector('#network'),ctx=canvas.getContext('2d');
let dots=[],w=0,h=0,px=0,py=0;
function resize(){w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);dots=Array.from({length:85},()=>({x:(Math.random()-.5)*w*2,y:(Math.random()-.5)*h*2,z:Math.random()*900+100}));}
addEventListener('pointermove',e=>{px=(e.clientX/w-.5)*65;py=(e.clientY/h-.5)*65;});
function draw(){ctx.clearRect(0,0,w,h);const points=dots.map(p=>{if(!reduced){p.z-=.65;if(p.z<100)p.z=1000;}const k=450/p.z;return {x:w/2+(p.x-px)*k,y:h/2+(p.y-py)*k,k};});points.forEach((p,i)=>{ctx.fillStyle='rgba(45,185,240,.55)';ctx.beginPath();ctx.arc(p.x,p.y,Math.min(2.5,p.k),0,Math.PI*2);ctx.fill();for(let j=i+1;j<points.length;j++){const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<110){ctx.strokeStyle=`rgba(45,170,230,${(1-d/110)*.17})`;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}});if(!reduced)requestAnimationFrame(draw);}
resize();addEventListener('resize',()=>{resize();if(reduced)draw();});draw();

const holo=document.querySelector('#holo');
if(!reduced && matchMedia('(pointer:fine)').matches){
  for(const el of document.querySelectorAll('article')){
    el.addEventListener('pointermove',e=>{const b=el.getBoundingClientRect();const x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;el.style.setProperty('--rx',`${-y*5}deg`);el.style.setProperty('--ry',`${x*5}deg`);el.style.setProperty('--mx',`${(x+.5)*100}%`);el.style.setProperty('--my',`${(y+.5)*100}%`);});
    el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg');});
  }
}
function progress(){const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('#progress').style.width=`${max>0?scrollY/max*100:0}%`;}
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();
// Cinematic scene parallax, with the portrait itself free of scanning effects.
if(!reduced && matchMedia('(pointer:fine)').matches){const hero=document.querySelector('.hero');hero.addEventListener('pointermove',e=>{const b=hero.getBoundingClientRect();holo.style.setProperty('--scene-x',`${((e.clientX-b.left)/b.width-.5)*18}px`);holo.style.setProperty('--scene-y',`${((e.clientY-b.top)/b.height-.5)*12}px`)});hero.addEventListener('pointerleave',()=>{holo.style.setProperty('--scene-x','0px');holo.style.setProperty('--scene-y','0px')});}
