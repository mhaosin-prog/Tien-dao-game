// Bảng Nhân vật: tab Nhân Vật (hình nhân vật + 6 ô trang bị) và tab Nhẫn Trữ Vật (ô vật phẩm)
const INV_CAP=30;
const INV_CATS=[['all','Tất Cả'],['dan','Đan Dược'],['lieu','Dược Liệu'],['giong','Hạt Giống'],['trang','Trang Bị'],['yeu','Yêu Liệu']];
// danh mục vật phẩm; slot = ô trang bị (0-2 cột trái từ trên xuống, 3-5 cột phải)
const ITEMS={
 'thanh-van-kiem':{name:'Thanh Vân Kiếm',cat:'trang',type:'Vũ khí · Kiếm',grade:'Hạ Phẩm',icon:'assets/items/thanh-van-kiem.png',slot:2,
  weapon:{atk:4,reach1:72,reach2:95,img:swordAtkImg,cw:SWCW,idle:[swordIdleImg,SWICW],walk:[swordWalkImg,SWWCW],run:[swordRunImg,SWRCW],
   // 3 đòn liên hoàn: t thời gian, fr khung hình, hit khoảng trúng (tỉ lệ), fx [góc đầu, góc cuối, bán kính, độ dày] vệt kiếm khí, step lao tới
   combo:[
    {t:.32,fr:[0,1,1,1],hit:[.35,.8],dmg:8,reach:70,rad:80,lunge:6,fx:[-1.1,1.1,62,9]},
    {t:.34,fr:[3,2,2,2],hit:[.35,.8],dmg:10,reach:78,rad:84,lunge:8,fx:[1.2,-1.2,70,11]},
    {t:.5,fr:[0,1,2,2,3],hit:[.4,.78],dmg:16,reach:105,rad:100,lunge:10,step:[.3,.6,46],fx:[-1.7,1.7,96,15],name:'Thanh Vân Phá!'}]},
  stats:[['Công kích','+4'],['Tầm đánh','Xa hơn tay không'],['Liên chiêu','3 đòn']],
  desc:'Thanh kiếm luyện từ hàn thiết, chuôi khảm ngọc bích, kiếm thân toả thanh quang nhè nhẹ. Khi trang bị, nhân vật cầm kiếm khi đứng, đi, chạy; bấm Đánh liên tục để ra 3 đòn liên hoàn: chém ngang, chém ngược, rồi lao tới chém vòng cung.'},
 'thanh-van-thuong':{name:'Thanh Vân Thương',cat:'trang',type:'Vũ khí · Thương',grade:'Hạ Phẩm',icon:'assets/items/thanh-van-thuong.png',slot:2,
  weapon:{atk:3,reach1:95,reach2:125,img:spearAtkImg,cw:SPCW,idle:[spearIdleImg,SPICW],walk:[spearWalkImg,SPWCW],run:[spearRunImg,SPRCW],
   // 3 đòn: quét ngang, vung chém, lao tới đâm xuyên (line = vệt đâm [dài, dày])
   combo:[
    {t:.34,fr:[3,0,0,0],hit:[.35,.8],dmg:7,reach:95,rad:92,lunge:6,fx:[-1.3,1.3,84,10]},
    {t:.36,fr:[3,1,1,1],hit:[.35,.8],dmg:9,reach:100,rad:90,lunge:8,fx:[1.4,-1.4,90,12]},
    {t:.52,fr:[3,2,2,2,3],hit:[.4,.78],dmg:15,reach:155,rad:92,lunge:14,step:[.3,.6,50],line:[215,16],name:'Thanh Vân Xuyên!'}]},
  stats:[['Công kích','+3'],['Tầm đánh','Xa nhất'],['Liên chiêu','3 đòn']],
  desc:'Trường thương cán gỗ thiết mộc, đầu thương hàn thiết bọc đồng chạm mây, buộc tua đỏ. Khi trang bị, nhân vật cầm thương khi đứng, đi, chạy; bấm Đánh liên tục để ra 3 đòn: quét ngang, vung chém, rồi lao tới đâm xuyên, với tới xa nhất trong các loại vũ khí.'}
};
const INV=[{id:'thanh-van-kiem',n:1},{id:'thanh-van-thuong',n:1}];   // vật phẩm trong nhẫn
const EQUIP=[null,null,null,null,null,null];   // 6 ô trang bị quanh nhân vật (lưu id vật phẩm)
function syncWeapon(){P.weapon=null;for(const id of EQUIP){const it=id&&ITEMS[id];if(it&&it.weapon)P.weapon=it.weapon}}
(function(){
 const cp=$('cp'),cv=$('cpCv'),cx=cv.getContext('2d'),chips=$('cpChips'),grid=$('cpGrid'),info=$('cpInfo');
 let tab='char',cat='all',anim=0,wasPaused=0,sel=null;
 const icon=id=>'<img class="it" src="'+withVer(ITEMS[id].icon)+'" alt="'+ITEMS[id].name+'" draggable="false">';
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
