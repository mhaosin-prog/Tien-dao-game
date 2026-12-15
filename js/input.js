// Điều khiển: bàn phím, cần ảo, thu phóng, nút hành động
const kmap={ArrowUp:'up',w:'up',ArrowDown:'down',s:'down',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'};
addEventListener('keydown',e=>{const k=kmap[e.key];if(k){held[k]=1;e.preventDefault()}if(e.key===' '||e.key==='j'||e.key==='J'){attack();e.preventDefault()}if((e.key==='e'||e.key==='E')&&!e.repeat)toggleMed();if((e.key==='k'||e.key==='K'||e.key==='q'||e.key==='Q')&&!e.repeat)dash();if((e.key==='l'||e.key==='L'||e.key==='u'||e.key==='U')&&!e.repeat)skill();});
addEventListener('keyup',e=>{const k=kmap[e.key];if(k)held[k]=0});
// nút hướng (nếu có)
document.querySelectorAll('[data-k]').forEach(b=>{
 const k=b.dataset.k;
 b.addEventListener('pointerdown',e=>{held[k]=1;b.classList.add('on');b.setPointerCapture(e.pointerId)});
 const up=()=>{held[k]=0;b.classList.remove('on')};
 b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up);
});
// cần điều khiển ảo
const joy={x:0,y:0},joyEl=document.getElementById('joy'),knob=document.getElementById('knob');let jid=null;
function jmove(e){const r=joyEl.getBoundingClientRect(),R=r.width/2,L=R*.8;let dx=e.clientX-(r.left+R),dy=e.clientY-(r.top+R);const d=Math.hypot(dx,dy),m=Math.min(d,L);if(d>0){dx=dx/d*m;dy=dy/d*m}
 knob.style.transform='translate('+dx+'px,'+dy+'px)';const a=m/L;joy.x=a<.18?0:dx/L;joy.y=a<.18?0:dy/L}
joyEl.addEventListener('pointerdown',e=>{jid=e.pointerId;joyEl.setPointerCapture(e.pointerId);jmove(e)});
joyEl.addEventListener('pointermove',e=>{if(e.pointerId===jid)jmove(e)});
const jend=e=>{if(e.pointerId===jid){jid=null;joy.x=joy.y=0;knob.style.transform=''}};
joyEl.addEventListener('pointerup',jend);joyEl.addEventListener('pointercancel',jend);
// chụm hai ngón / con lăn chuột để thu phóng
const ptr=new Map();let pd=0;
cv.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===2){const [a,b]=[...ptr.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
cv.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;ptr.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd>0)zoom=clampZ(zoom*d/pd);pd=d}});
const pend=e=>{ptr.delete(e.pointerId);pd=0};
cv.addEventListener('pointerup',pend);cv.addEventListener('pointercancel',pend);cv.addEventListener('pointerleave',pend);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=clampZ(zoom*(e.deltaY<0?1.1:.9))},{passive:false});
// nút hành động
const runBtn=document.getElementById('run');
runBtn.addEventListener('pointerdown',()=>{runT=runT?0:1;runBtn.classList.toggle('on',!!runT)});
addEventListener('keydown',e=>{if(e.key==='Shift')runK=1});addEventListener('keyup',e=>{if(e.key==='Shift')runK=0});
const medBtn=document.getElementById('med');
medBtn.addEventListener('pointerdown',toggleMed);
document.getElementById('atk').addEventListener('pointerdown',attack);
const dashBtn=document.getElementById('dash');
dashBtn.addEventListener('pointerdown',dash);
const skillBtn=document.getElementById('skill');
skillBtn.addEventListener('pointerdown',e=>{e.stopPropagation();skill()});
