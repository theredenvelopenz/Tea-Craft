const toast=document.getElementById('toast');let toastTimer;function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
const menuToggle=document.getElementById('menuToggle'),navlinks=document.getElementById('navlinks');menuToggle.addEventListener('click',()=>{const open=navlinks.classList.toggle('open');menuToggle.textContent=open?'×':'☰';menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});navlinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navlinks.classList.remove('open');menuToggle.textContent='☰';menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation')}));
(function(){var root=document.getElementById('dz');if(!root)return;var loaded=false;function load(){if(loaded)return;loaded=true;var s=document.createElement('script');s.src='assets/bracelet.js?v=20261222a';s.onerror=function(){var l=document.getElementById('dzLoad');if(l)l.textContent='Sorry, the bead studio could not load. Please refresh the page.'};document.body.appendChild(s)}
if('IntersectionObserver' in window){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();load()}},{rootMargin:'400px'}).observe(root)}else load()})();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

(function(){var links=[].slice.call(document.querySelectorAll('#navlinks a[href^="#"]')),map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
var secs=Object.keys(map).filter(function(id){return id!=='contact'}).map(function(id){return document.getElementById(id)}).filter(Boolean);if(!secs.length)return;
var ft=document.getElementById('contact'),last=null,tick=false;
function mark(id){if(id===last)return;last=id;links.forEach(function(a){if(map[id]===a)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
function update(){tick=false;var line=window.innerHeight*0.4,cur='home';
secs.forEach(function(s){if(s.getBoundingClientRect().top<=line)cur=s.id});
if(ft&&map.contact&&ft.getBoundingClientRect().top<=window.innerHeight*0.65)cur='contact';mark(cur)}
function onScroll(){if(!tick){tick=true;requestAnimationFrame(update)}}
window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);update()})();

(function(){var P=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;if(!P||P.roundRect)return;
P.roundRect=function(x,y,w,h,r){r=Math.min(typeof r==='number'?r:(r&&r[0])||0,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath();return this}})();
