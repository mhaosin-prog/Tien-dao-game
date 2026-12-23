// Điều khiển: bàn phím, cần ảo, thu phóng, nút hành động
const kmap={ArrowUp:'up',w:'up',ArrowDown:'down',s:'down',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'};
addEventListener('keydown',e=>{const k=kmap[e.key];if(k){held[k]=1;e.preventDefault()}if(e.key===' '||e.key==='j'||e.key==='J'){if(!e.repeat){P.atkHeld=1;attack()}e.preventDefault()}if((e.key==='e'||e.key==='E')&&!e.repeat)toggleMed();if((e.key==='k'||e.key==='K'||e.key==='q'||e.key==='Q')&&!e.repeat)dash();if((e.key==='l'||e.key==='L'||e.key==='u'||e.key==='U')&&!e.repeat)skill();});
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
joyEl.addEventListener('pointerup',jend);joyEl.addEventListener('pointercancel',jend);joyEl.addEventListener('lostpointercapture',jend);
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
// Đánh: chạm để đánh; giữ để đánh liên tiếp theo chuỗi
const atkBtn=document.getElementById('atk');
atkBtn.addEventListener('pointerdown',e=>{try{atkBtn.setPointerCapture(e.pointerId)}catch(_){}P.atkHeld=1;attack()});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])atkBtn.addEventListener(ev,()=>{P.atkHeld=0});
addEventListener('keyup',e=>{if(e.key===' '||e.key==='j'||e.key==='J')P.atkHeld=0});
// chuyển ứng dụng, tắt màn hình: thả hết phím và cần điều khiển, không để nhân vật tự chạy
function ctlReset(){for(const k in held)held[k]=0;runK=0;P.atkHeld=0;jid=null;joy.x=joy.y=0;knob.style.transform=''}
addEventListener('blur',ctlReset);document.addEventListener('visibilitychange',()=>{if(document.hidden)ctlReset()});
const dashBtn=document.getElementById('dash');
const skillBtn=document.getElementById('skill');
// Ngự kiếm: giữ nút để ngắm, kéo ngón tay khỏi tâm nút để chỉnh hướng, thả ra để phóng
const skPad=document.getElementById('skpad'),skDot=document.getElementById('skdot');let skId=null,skCx=0,skCy=0;
const SK_DEAD=20,SK_MAXR=70;
function skPadHide(){skPad.style.display='none';skDot.style.transform='';skillBtn.classList.remove('on')}
function skMove(e){let dx=e.clientX-skCx,dy=e.clientY-skCy;const d=Math.hypot(dx,dy);
 if(d>SK_DEAD){SKA.x=dx/d;SKA.y=dy/d;SKA.m=1}else SKA.m=0;   // kéo về giữa = tự ghim lại
 if(d>SK_MAXR){dx=dx/d*SK_MAXR;dy=dy/d*SK_MAXR}skDot.style.transform='translate('+dx+'px,'+dy+'px)'}
skillBtn.addEventListener('pointerdown',e=>{e.stopPropagation();if(skId!=null)return;SKA.m=0;if(!skill())return;
 skId=e.pointerId;skillBtn.setPointerCapture(e.pointerId);const r=skillBtn.getBoundingClientRect();skCx=r.left+r.width/2;skCy=r.top+r.height/2;
 skPad.style.left=skCx+'px';skPad.style.top=skCy+'px';skPad.style.display='block';skillBtn.classList.add('on');skMove(e)});
skillBtn.addEventListener('pointermove',e=>{if(e.pointerId===skId&&P.aiming)skMove(e)});
const skEnd=e=>{if(e.pointerId!==skId)return;skId=null;skillRelease();skPadHide()};
skillBtn.addEventListener('pointerup',skEnd);skillBtn.addEventListener('pointercancel',skEnd);skillBtn.addEventListener('lostpointercapture',skEnd);
addEventListener('keyup',e=>{if(e.key==='l'||e.key==='L'||e.key==='u'||e.key==='U')skillRelease()});
addEventListener('blur',()=>{if(P.aiming){skillRelease();skPadHide()}});
// giữ lâu lên ảnh, nút: điện thoại không bật bảng "Tải hình ảnh xuống" chen ngang lúc đang giữ để ngắm hay đổi ô nhanh
addEventListener('contextmenu',e=>{if(!(e.target.closest&&e.target.closest('input,textarea')))e.preventDefault()});
