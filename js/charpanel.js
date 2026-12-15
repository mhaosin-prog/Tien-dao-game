// Bảng Nhân vật: tab Nhân Vật (hình nhân vật + 6 ô trang bị) và tab Nhẫn Trữ Vật (ô vật phẩm)
const INV_CAP=30;
const INV=[];   // vật phẩm trong nhẫn: {id,name,cat,icon,n}; cat là một trong các khoá của INV_CATS
const EQUIP=[null,null,null,null,null,null];   // 6 ô trang bị quanh nhân vật
const INV_CATS=[['all','Tất Cả'],['dan','Đan Dược'],['lieu','Dược Liệu'],['giong','Hạt Giống'],['trang','Trang Bị'],['yeu','Yêu Liệu']];
(function(){
 const cp=$('cp'),cv=$('cpCv'),cx=cv.getContext('2d'),chips=$('cpChips'),grid=$('cpGrid');
 let tab='char',cat='all',anim=0,wasPaused=0;
 function drawFig(){
  if(cp.hidden)return;
  cx.clearRect(0,0,cv.width,cv.height);cx.imageSmoothingEnabled=false;
  const f=Math.floor(performance.now()/260)%4;   // khung đứng yên, hướng xuống (hàng 0)
  if(img.complete&&img.naturalWidth)cx.drawImage(img,f*CW,0,CW,CH,0,0,CW,CH);
  anim=requestAnimationFrame(drawFig);
 }
 function renderChips(){
  chips.innerHTML='';
  for(const [k,n] of INV_CATS){const b=document.createElement('button');b.className='chip'+(k===cat?' on':'');
   b.textContent=k==='all'?n+' '+INV.length+'/'+INV_CAP:n;b.onclick=()=>{cat=k;renderBag()};chips.appendChild(b)}
 }
 function renderBag(){
  renderChips();grid.innerHTML='';
  const list=cat==='all'?INV:INV.filter(i=>i.cat===cat);
  for(let i=0;i<INV_CAP;i++){const d=document.createElement('div'),it=list[i];
   d.className='slot'+(it?' full':'');if(it){d.innerHTML='<span class="it">'+(it.icon||'❔')+'</span>'+(it.n>1?'<b>'+it.n+'</b>':'');d.title=it.name}
   grid.appendChild(d)}
 }
 function show(t){tab=t;
  document.querySelectorAll('#cp .cpt').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));
  $('cpChar').hidden=t!=='char';$('cpBag').hidden=t!=='bag';
  if(t==='bag'){renderBag();grid.scrollTop=0}
 }
 function open(){
  if(!started||!cp.hidden)return;
  wasPaused=paused;paused=1;
  $('cpName').textContent=P.name||'Vô Danh';$('cpRealm').textContent='Luyện Khí tầng '+P.lv;
  toastEl.style.opacity=0;cp.hidden=false;show('char');drawFig();   // luôn mở tab Nhân Vật trước
 }
 function close(){if(cp.hidden)return;cp.hidden=true;cancelAnimationFrame(anim);paused=wasPaused;last=performance.now()}
 $('charBtn').addEventListener('click',open);
 $('cpClose').addEventListener('click',close);
 cp.addEventListener('pointerdown',e=>{if(e.target===cp)close()});   // chạm ra ngoài bảng để đóng
 document.querySelectorAll('#cp .cpt').forEach(b=>b.addEventListener('click',()=>show(b.dataset.tab)));
 addEventListener('keydown',e=>{if((e.key==='c'||e.key==='C')&&!e.repeat){cp.hidden?open():close()}else if(e.key==='Escape')close()});
 window.charPanel={open,close,refresh:()=>{if(!cp.hidden&&tab==='bag')renderBag()}};
})();
