
(function(){
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const r=(a,b)=>a+Math.random()*(b-a);

// Gökyüzü
const sahne=document.createElement('div');sahne.className='sahne';sahne.setAttribute('aria-hidden','true');
let h='';
for(let i=0;i<70;i++){const s=r(1,2.6);h+=`<i class="yildiz" style="left:${r(0,100)}%;top:${r(0,70)}%;width:${s}px;height:${s}px;animation-delay:-${r(0,4)}s"></i>`}
h+='<div class="ay-tam"></div>';
for(let i=0;i<14;i++)h+=`<i class="bocek" style="left:${r(3,97)}%;top:${r(45,92)}%;--s:${r(3,6)}s;--x:${r(-40,40)}px;--y:${r(-50,30)}px;animation-delay:-${r(0,5)}s"></i>`;
for(let i=0;i<9;i++)h+=`<i class="yaprak" style="left:${r(0,100)}%;--d:${r(14,24)}s;--g:-${r(0,20)}s;--k:${r(-120,120)}px"></i>`;
sahne.innerHTML=h;document.body.prepend(sahne);

// Çiçekler
function halka(n,rx,ry,d,fill,op,off=0){let s='';for(let k=0;k<n;k++)s+=`<ellipse cx="50" cy="${40-d}" rx="${rx}" ry="${ry}" fill="${fill}" opacity="${op}" transform="rotate(${off+k*360/n} 50 40)"/>`;return s}
const TURLER={
 gul:{renk:'#d83a52',bas:()=>halka(7,14,18,14,'#7d0f26',1)+halka(6,12,15,10,'#b3182f',1,20)+halka(5,9,11,5,'#d83a52',1,10)+'<circle cx="50" cy="40" r="5" fill="#8e1228"/>'},
 sakayik:{renk:'#f2adc0',bas:()=>halka(9,13,17,16,'#e58fa8',.95)+halka(7,11,14,11,'#f2adc0',.95,15)+halka(5,9,11,6,'#f9cdd8',1,5)+'<circle cx="50" cy="40" r="4" fill="#f0b94a"/>'},
 papatya:{renk:'#fff7f2',bas:()=>halka(14,4,15,17,'#fff7f2',1)+'<circle cx="50" cy="40" r="8" fill="#f4b73a"/>'},
 orkide:{renk:'#b883e6',bas:()=>halka(5,12,17,15,'#9b5fd0',.95)+halka(5,7,10,9,'#c79af0',1,36)+'<circle cx="50" cy="40" r="4" fill="#f6e3ff"/>'},
 zambak:{renk:'#fdf0dc',bas:()=>halka(6,8,22,16,'#fdf0dc',1)+halka(6,4,14,10,'#f6d9b8',1,30)+'<circle cx="50" cy="40" r="3.5" fill="#d99a3b"/>'}
};
function svg(t){return `<svg viewBox="0 0 100 220" aria-hidden="true"><path d="M50 48C46 100 54 150 50 220" stroke="#2f5a3a" stroke-width="3" fill="none"/><ellipse cx="38" cy="125" rx="5" ry="14" fill="#2a5a37" transform="rotate(-50 38 125)"/><ellipse cx="62" cy="165" rx="5" ry="14" fill="#3c7a4a" transform="rotate(50 62 165)"/><g class="bas">${TURLER[t].bas()}</g></svg>`}

const bahce=document.createElement('div');bahce.className='bahce';
const adlar=Object.keys(TURLER),sayi=Math.max(6,Math.round(innerWidth/80));
for(let i=0;i<sayi;i++){
 const t=adlar[Math.floor(Math.random()*adlar.length)],w=r(70,120),hh=w*2.2,H=r(60,190);
 const b=document.createElement('button');b.type='button';b.className='cicek';b.dataset.tur=t;b.setAttribute('aria-label','Çiçek');
 b.style.cssText=`left:${(i+r(0,.6))/sayi*100}%;width:${w}px;height:${hh}px;bottom:${H-.82*hh}px;animation-duration:${r(4,7)}s;animation-delay:-${r(0,5)}s`;
 b.innerHTML=svg(t);bahce.append(b);
}
document.body.append(bahce);

// Tıklayınca: çiçek açar, yapraklar uçar, ışık yayılır
bahce.addEventListener('click',e=>{
 const b=e.target.closest('.cicek');if(!b)return;
 b.classList.remove('acil');void b.offsetWidth;b.classList.add('acil');
 if(RM)return;
 const q=b.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height*40/220,renk=TURLER[b.dataset.tur].renk;
 const isik=document.createElement('i');isik.className='isik';isik.style.cssText=`left:${cx-20}px;top:${cy-20}px`;document.body.append(isik);
 isik.animate([{transform:'scale(.3)',opacity:.9},{transform:'scale(3.2)',opacity:0}],{duration:900,easing:'ease-out'}).onfinish=()=>isik.remove();
 for(let k=0;k<16;k++){
  const p=document.createElement('i');p.className='parca';p.style.cssText=`left:${cx}px;top:${cy}px;background:${renk}`;document.body.append(p);
  const a=r(0,6.283),d=r(60,170);
  p.animate([
   {transform:'translate(-50%,-50%) scale(.4) rotate(0)',opacity:1},
   {transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d-60}px)) scale(1) rotate(${r(0,360)}deg)`,opacity:.9,offset:.55},
   {transform:`translate(calc(-50% + ${Math.cos(a)*d*1.15}px),calc(-50% + ${Math.sin(a)*d+110}px)) scale(.8) rotate(${r(360,720)}deg)`,opacity:0}
  ],{duration:r(1500,2300),easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>p.remove();
 }
});
})();
