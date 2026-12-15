// Bảng Nhân vật: tab Nhân Vật (hình nhân vật + 6 ô trang bị) và tab Nhẫn Trữ Vật (ô vật phẩm)
const INV_CAP=30;
const INV_CATS=[['all','Tất Cả'],['dan','Đan Dược'],['lieu','Dược Liệu'],['giong','Hạt Giống'],['trang','Trang Bị'],['yeu','Yêu Liệu']];
// danh mục vật phẩm; slot = ô trang bị (0-2 cột trái từ trên xuống, 3-5 cột phải)
const ITEMS={
 'thanh-van-kiem':{name:'Thanh Vân Kiếm',cat:'trang',type:'Vũ khí · Kiếm',grade:'Hạ Phẩm',icon:'assets/items/thanh-van-kiem.png',slot:2,
  weapon:{atk:4,reach1:72,reach2:95,img:swordAtkImg,cw:SWCW,idle:[swordIdleImg,SWICW],walk:[swordWalkImg,SWWCW],run:[swordRunImg,SWRCW]},
  stats:[['Công kích','+4'],['Tầm đánh','Xa hơn tay không']],
  desc:'Thanh kiếm luyện từ hàn thiết, chuôi khảm ngọc bích, kiếm thân toả thanh quang nhè nhẹ. Khi trang bị, nhân vật cầm kiếm khi đứng, đi, chạy; đòn Đánh chuyển sang thế vung kiếm, với tới xa hơn.'},
 'thanh-van-thuong':{name:'Thanh Vân Thương',cat:'trang',type:'Vũ khí · Thương',grade:'Hạ Phẩm',icon:'assets/items/thanh-van-thuong.png',slot:2,
  weapon:{atk:3,reach1:95,reach2:125,img:spearAtkImg,cw:SPCW},
  stats:[['Công kích','+3'],['Tầm đánh','Xa nhất']],
  desc:'Trường thương cán gỗ thiết mộc, đầu thương hàn thiết bọc đồng chạm mây, buộc tua đỏ. Khi trang bị, đòn Đánh chuyển sang thế đâm thương, với tới xa nhất trong các loại vũ khí.'}
};
const INV=[{id:'thanh-van-kiem',n:1},{id:'thanh-van-thuong',n:1}];   // vật phẩm trong nhẫn
const EQUIP=[null,null,null,null,null,null];   // 6 ô trang bị quanh nhân vật (lưu id vật phẩm)
function syncWeapon(){P.weapon=null;for(const id of EQUIP){const it=id&&ITEMS[id];if(it&&it.weapon)P.weapon=it.weapon}}
(function(){
 const cp=$('cp'),cv=$('cpCv'),cx=cv.getContext('2d'),chips=$('cpChips'),grid=$('cpGrid'),info=$('cpInfo');
 let tab='char',cat='all',anim=0,wasPaused=0,sel=null;
 const icon=id=>'<img class="it" src="'+ITEMS[id].icon+'" alt="'+ITEMS[id].name+'" draggable="false">';
 function drawFig(){
  if(cp.hidden)return;
  cx.clearRect(0,0,cv.width,cv.height);cx.imageSmoothingEnabled=false;
  const f=Math.floor(performance.now()/260)%4;   // khung đứng yên, hướng xuống (hàng 0)
  if(img.complete&&img.naturalWidth)cx.drawImage(img,f*CW,0,CW,CH,0,0,CW,CH);
  anim=requestAnimationFrame(drawFig);
 }
 function renderEquip(){
  document.querySelectorAll('#cpChar .slot').forEach(d=>{const id=EQUIP[+d.dataset.slot];
   d.classList.toggle('full',!!id);d.innerHTML=id?icon(id):'';d.onclick=id?()=>openInfo({from:'equip',slot:+d.dataset.slot,id}):null})
 }
 function renderChips(){
  chips.innerHTML='';
  for(const [k,n] of INV_CATS){const b=document.createElement('button');b.className='chip'+(k===cat?' on':'');
   b.textContent=k==='all'?n+' '+INV.length+'/'+INV_CAP:n;b.onclick=()=>{cat=k;renderBag()};chips.appendChild(b)}
 }
 function renderBag(){
  renderChips();grid.innerHTML='';
  const list=cat==='all'?INV:INV.filter(i=>ITEMS[i.id].cat===cat);
  for(let i=0;i<INV_CAP;i++){const d=document.createElement('div'),it=list[i];
   d.className='slot'+(it?' full':'');
   if(it){d.innerHTML=icon(it.id)+(it.n>1?'<b>'+it.n+'</b>':'');d.onclick=()=>openInfo({from:'bag',id:it.id})}
   grid.appendChild(d)}
 }
 function openInfo(s){sel=s;const it=ITEMS[s.id];
  $('iIcon').innerHTML=icon(s.id);$('iName').textContent=it.name;$('iGrade').textContent=it.grade+' · '+it.type;
  $('iStats').innerHTML=it.stats.map(([k,v])=>'<div><span>'+k+'</span><b>'+v+'</b></div>').join('');
  $('iDesc').textContent=it.desc;
  const act=$('iAct');act.hidden=it.slot==null;act.textContent=s.from==='equip'?'Tháo xuống':(EQUIP[it.slot]?'Thay vũ khí':'Trang bị');
  info.hidden=false;
 }
 const closeInfo=()=>{info.hidden=true;sel=null};
 function doAct(){
  if(!sel)return;const it=ITEMS[sel.id];
  if(sel.from==='bag'){
   const k=INV.findIndex(i=>i.id===sel.id);if(k<0)return;
   if(--INV[k].n<=0)INV.splice(k,1);
   const old=EQUIP[it.slot];if(old)addItem(old,k);   // ô đã có vũ khí thì thay, vũ khí cũ về lại đúng chỗ trong nhẫn
   EQUIP[it.slot]=sel.id;
  }else{
   if(INV.length>=INV_CAP){toast('Nhẫn trữ vật đã đầy');return}
   EQUIP[sel.slot]=null;addItem(sel.id);
  }
  syncWeapon();closeInfo();renderEquip();if(tab==='bag')renderBag();
 }
 function addItem(id,at){const e=INV.find(i=>i.id===id);if(e)e.n++;else if(at!=null&&at<=INV.length)INV.splice(at,0,{id,n:1});else INV.push({id,n:1})}
 function show(t){tab=t;closeInfo();
  document.querySelectorAll('#cp .cpt').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));
  $('cpChar').hidden=t!=='char';$('cpBag').hidden=t!=='bag';
  if(t==='bag'){renderBag();grid.scrollTop=0}else renderEquip();
 }
 function open(){
  if(!started||!cp.hidden)return;
  wasPaused=paused;paused=1;
  $('cpName').textContent=P.name||'Vô Danh';$('cpRealm').textContent='Luyện Khí tầng '+P.lv;
  toastEl.style.opacity=0;cp.hidden=false;show('char');drawFig();   // luôn mở tab Nhân Vật trước
 }
 function close(){if(cp.hidden)return;closeInfo();cp.hidden=true;cancelAnimationFrame(anim);paused=wasPaused;last=performance.now()}
 $('charBtn').addEventListener('click',open);
 $('cpClose').addEventListener('click',close);
 $('iClose').addEventListener('click',closeInfo);
 $('iAct').addEventListener('click',doAct);
 info.addEventListener('pointerdown',e=>{if(e.target===info)closeInfo()});
 cp.addEventListener('pointerdown',e=>{if(e.target===cp)close()});   // chạm ra ngoài bảng để đóng
 document.querySelectorAll('#cp .cpt').forEach(b=>b.addEventListener('click',()=>show(b.dataset.tab)));
 addEventListener('keydown',e=>{if((e.key==='c'||e.key==='C')&&!e.repeat){cp.hidden?open():close()}else if(e.key==='Escape'){if(!info.hidden)closeInfo();else close()}});
 window.charPanel={open,close,refresh:()=>{if(!cp.hidden){tab==='bag'?renderBag():renderEquip()}}};
})();
