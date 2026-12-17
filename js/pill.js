// Đan dược Nhất Phẩm (Luyện Khí Kỳ): 20 loại, mua ở Thương Nhân (Thanh Vân Trấn), dùng trong Nhẫn Trữ Vật
// BUFF (stats.js): id -> giây còn lại. Cùng loại uống lại chỉ làm mới thời gian, khác loại dùng chung được.
const PCD={},HOT=[];P.tayTuy=0;
// [id, tên, giá, nhóm, [dòng chính], hiệu lực, hồi lại (giây), mô tả]
const PILL_DEF=[
 ['tu-khi','Tụ Khí Đan',25,'Tu luyện',['Tu vi khi tu luyện','×1,5'],90,0,'Tụ linh khí quanh thân. Trong 90 giây, tu vi nhận được khi tu luyện (kể cả hấp thụ linh thạch) tăng 50%.'],
 ['ngung-khi','Ngưng Khí Đan',10,'Tu luyện',['Tu vi','+200'],0,0,'Linh khí ngưng tụ thành đan. Uống vào nhận ngay 200 tu vi.'],
 ['linh-tuyen','Linh Tuyền Đan',20,'Tu luyện',['Tốc độ hấp thụ linh thạch','×2'],120,0,'Linh tuyền chảy trong kinh mạch: trong 120 giây, mỗi viên linh thạch hấp thụ nhanh gấp đôi.'],
 ['tay-tuy','Tẩy Tủy Đan',150,'Tu luyện',['Tốc độ tu luyện (vĩnh viễn)','+10%'],0,0,'Tẩy tủy phạt cốt, tăng vĩnh viễn 10% tốc độ tu luyện. Mỗi người chỉ hấp thu được 3 viên.'],
 ['tay-linh','Tẩy Linh Đan',300,'Tu luyện',['Khai mở lại linh căn','1 lần'],0,0,'Gột rửa linh căn rồi khai mở lại. Chỉ giữ kết quả mới nếu ít thuộc tính hơn (tốt hơn) linh căn hiện tại.'],
 ['sinh-co','Sinh Cơ Đan',15,'Hồi phục',['Hồi Sinh Lực','40%'],5,15,'Sinh cơ dồi dào, hồi 40% Sinh Lực tối đa, chia đều trong 5 giây.'],
 ['hoi-khi','Hồi Khí Đan',12,'Hồi phục',['Hồi Linh Khí','50%'],0,15,'Hồi ngay 50% Linh Khí tối đa.'],
 ['bo-huyet','Bổ Huyết Đan',8,'Hồi phục',['Hồi Sinh Lực','20%'],0,8,'Bổ khí huyết, hồi ngay 20% Sinh Lực tối đa.'],
 ['song-nguyen','Song Nguyên Đan',25,'Hồi phục',['Hồi Sinh Lực + Linh Khí','30%'],0,20,'Âm dương song nguyên, hồi ngay 30% Sinh Lực và 30% Linh Khí tối đa.'],
 ['hoi-xuan','Hồi Xuân Đan',45,'Hồi phục',['Hồi Sinh Lực','100%'],8,60,'Diệu đan hồi xuân, hồi đầy Sinh Lực trong 8 giây.'],
 ['cuong-luc','Cuồng Lực Đan',20,'Chiến đấu',['Tấn Công','+25%'],60,0,'Huyết khí sôi trào, Tấn Công tăng 25% trong 60 giây.'],
 ['thiet-bi','Thiết Bì Đan',20,'Chiến đấu',['Phòng Thủ','+40%'],60,0,'Da thịt cứng như sắt, Phòng Thủ tăng 40% trong 60 giây.'],
 ['khinh-than','Khinh Thân Đan',18,'Chiến đấu',['Tốc Độ','+20'],60,0,'Thân nhẹ như yến, Tốc Độ +20 trong 60 giây, được vượt trần Tốc Độ.'],
 ['bao-huyet','Bạo Huyết Đan',30,'Chiến đấu',['Tỷ Lệ CM / Sát Thương CM','+10% / +20%'],60,0,'Sát khí bùng lên: trong 60 giây, Tỷ Lệ CM +10%, Sát Thương CM +20%.'],
 ['kim-cang','Kim Cang Đan',35,'Chiến đấu',['Sát thương phải nhận','−60%'],8,0,'Kim cang hộ thể, giảm 60% sát thương phải nhận trong 8 giây.'],
 ['nguyen-linh','Nguyên Linh Đan',22,'Chiến đấu',['Thể Lực khi Phóng, Ngự Kiếm','−50%'],60,0,'Nguyên linh sung mãn: trong 60 giây, Phóng và Ngự Kiếm chỉ tốn một nửa Thể Lực.'],
 ['thong-mach','Thông Mạch Đan',22,'Chiến đấu',['Hồi chiêu Ngự Kiếm','−30%'],60,0,'Kinh mạch thông suốt: trong 60 giây, Ngự Kiếm hồi chiêu nhanh hơn 30%, Thể Lực hồi nhanh hơn 30%.'],
 ['luyen-cot','Luyện Cốt Đan',30,'Luyện tập',['Tiến độ luyện tập','×2'],120,0,'Rèn gân luyện cốt: trong 120 giây, tiến độ luyện Tấn Công, Phòng Thủ, Tốc Độ nhanh gấp đôi.'],
 ['an-tuc','Ẩn Tức Đan',15,'Luyện tập',['Ẩn khí tức','60 giây'],60,0,'Thu liễm khí tức: trong 60 giây, yêu thú không chủ động tấn công (vẫn phản kích nếu bị đánh).'],
 ['trang-khi','Tráng Khí Đan',18,'Luyện tập',['Linh Khí tối đa','+25%'],120,0,'Khí hải mở rộng, Linh Khí tối đa +25% trong 120 giây.'],
];
const PILLS=PILL_DEF.map(([id,n,price,grp,main,dur,cd,desc])=>{
 const it={id:'dan-'+id,k:id,name:n,price,grp,dur,cd,cat:'dan',type:'Đan dược · '+grp,grade:'Nhất Phẩm',icon:'assets/items/dan-'+id+'.png',
  main,sub:[['Hiệu lực',dur?dur+' giây':'Tức thì'],['Hồi lại',cd?cd+' giây':'Không'],['Giá bán','💎 '+price]],sec2:'✦ Thông tin',desc,use:1};
 it._img=loadImg('items/dan-'+id+'.png');ITEMS[it.id]=it;return it;
});
// ===== hệ số do đan dược (gọi từ các hệ thống khác) =====
const cultMul=()=>(BUFF['tu-khi']?1.5:1)*(1+.1*P.tayTuy)*(typeof tpCultMul==='function'?tpCultMul():1);    // tu vi khi tu luyện
const trMul=()=>BUFF['luyen-cot']?2:1;                       // tiến độ luyện tập
const dashCost=()=>DASH_COST*(BUFF['nguyen-linh']?.5:1)*(typeof tpDashMul==='function'?tpDashMul():1),skCost=()=>SK_COST*(BUFF['nguyen-linh']?.5:1);
function buffMod(s){   // chỉ số tạm thời (gọi cuối calcStats)
 if(BUFF['cuong-luc']){s.atk=Math.round(s.atk*1.25);s.atkT=Math.round(s.atkT*1.25)}
 if(BUFF['thiet-bi'])s.def=Math.round(s.def*1.4);
 if(BUFF['khinh-than'])s.spd+=20;
 if(BUFF['bao-huyet']){s.crT+=10;s.cd+=20}
 if(BUFF['trang-khi']&&s.mp>0)s.mp=Math.round(s.mp*1.25);
}
function addBuff(k,d){const neu=!BUFF[k];BUFF[k]=d;refreshStats();return neu}
function healHP(f){P.hp=Math.min(ST.hp,P.hp+ST.hp*f)}
function healMP(f){P.mp=Math.min(ST.mp,P.mp+ST.mp*f)}
// dùng một viên; trả về false nếu không dùng được (không mất đan)
function usePill(id){
 const it=ITEMS[id],k=it.k,no=s=>{toast(s);return false};
 if(PCD[k]>0)return no(it.name+' đang hồi, chờ '+Math.ceil(PCD[k])+' giây');
 const cult=it.grp==='Tu luyện';
 if(cult&&!P.root)return no('Chưa khai mở linh căn, không hấp thu được '+it.name);
 const hpFull=P.hp>=ST.hp-.5,mpFull=ST.mp<=0||P.mp>=ST.mp-.5;
 switch(k){
  case 'tu-khi':case 'linh-tuyen':addBuff(k,it.dur);break;
  case 'yeu-dan':if(P.peak)return no('Tu vi đã viên mãn');gainExp(100);floats.push({x:P.x,y:P.y-150,t:1.2,s:'+100 tu vi',c:'#ff9a7a'});break;
  case 'ngung-khi':if(P.peak)return no('Tu vi đã viên mãn');gainExp(200);floats.push({x:P.x,y:P.y-150,t:1.2,s:'+200 tu vi',c:'#bfeee0'});break;
  case 'tay-tuy':if(P.tayTuy>=3)return no('Đã hấp thu đủ 3 viên Tẩy Tủy Đan');P.tayTuy++;toast('Tốc độ tu luyện vĩnh viễn +10% ('+P.tayTuy+'/3)');break;
  case 'tay-linh':{
   if(P.root.el.length<=1)return no('Đã là Thiên Linh Căn, không cần tẩy linh');
   let r=null;for(let i=0;i<30&&!r;i++)r=rollRoot();
   if(r&&r.el.length<P.root.el.length){P.root=r;banner.s='Linh căn biến đổi · '+ROOTS[r.tier].n;banner.t=3;SFX.play('ascend');
    ringFx(P.x,P.y-4,ROOTS[r.tier].c,14,110,.9,5);r.el.forEach((e,i)=>spark(P.x,P.y-60,ELI[e].c,8,90,.9,40))}
   else toast('Linh căn tẩy lại không tốt hơn, giữ nguyên '+ROOTS[P.root.tier].n);
   break}
  case 'sinh-co':case 'hoi-xuan':if(hpFull)return no('Sinh Lực đang đầy');HOT.push({hp:ST.hp*(k==='sinh-co'?.4:1),t:it.dur,d:it.dur});break;
  case 'bo-huyet':if(hpFull)return no('Sinh Lực đang đầy');healHP(.2);break;
  case 'hoi-khi':if(ST.mp<=0)return no('Chưa có Linh Khí');if(mpFull)return no('Linh Khí đang đầy');healMP(.5);break;
  case 'song-nguyen':if(hpFull&&mpFull)return no('Sinh Lực và Linh Khí đang đầy');healHP(.3);if(ST.mp>0)healMP(.3);break;
  default:addBuff(k,it.dur);
 }
 if(it.cd)PCD[k]=it.cd;
 SFX.play('absorb');spark(P.x,P.y-60,'#bfeee0',10,70,.8,30);
 if(!['ngung-khi','tay-tuy','tay-linh','yeu-dan'].includes(k))floats.push({x:P.x,y:P.y-150,t:1.1,s:it.name,c:'#ffe08a'});
 return true;
}
function updatePills(dt){
 for(const k in PCD)if(PCD[k]>0)PCD[k]-=dt;
 for(const k in BUFF){BUFF[k]-=dt;if(BUFF[k]<=0){delete BUFF[k];refreshStats()}}
 for(let i=HOT.length-1;i>=0;i--){const h=HOT[i],s=Math.min(dt,h.t);P.hp=Math.min(ST.hp,P.hp+h.hp*s/h.d);h.t-=dt;if(h.t<=0)HOT.splice(i,1)}
}
// biểu tượng đan đang có hiệu lực, dưới thanh trạng thái (toạ độ màn hình)
function drawBuffHUD(L,y){
 let x=L,n=0;ctx.font='bold 8.5px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
 for(const k in BUFF){const it=ITEMS['dan-'+k],t=BUFF[k];
  ctx.globalAlpha=t<5&&(t*4|0)%2?.45:1;   // sắp hết thì nhấp nháy
  ctx.fillStyle='rgba(11,20,22,.8)';ctx.fillRect(x,y,19,19);if(it._img.complete)ctx.drawImage(it._img,x+1,y+1,17,17);
  const s=Math.ceil(t)+'';ctx.lineWidth=2.4;ctx.strokeStyle='rgba(0,0,0,.85)';ctx.strokeText(s,x+10,y+23);ctx.fillStyle='#fff';ctx.fillText(s,x+10,y+23);
  x+=22;if(++n%6===0){x=L;y+=28}}
 ctx.globalAlpha=1;ctx.textBaseline='alphabetic';
}
// ===== nhẫn trữ vật: thêm / bớt =====
function invAdd(id,n){const e=INV.find(i=>i.id===id);if(e){e.n+=n;return true}if(INV.length>=INV_CAP)return false;INV.push({id,n});return true}
function invTake(id,n){const k=INV.findIndex(i=>i.id===id);if(k<0||INV[k].n<n)return false;if((INV[k].n-=n)<=0)INV.splice(k,1);return true}
const invN=id=>{const e=INV.find(i=>i.id===id);return e?e.n:0};
// ===== cửa hàng Thương Nhân =====
(function(){
 const sh=$('shop'),grid=$('shGrid'),btn=$('shopBtn');let mode='buy',sel=PILLS[0],q=1,vendor='merchant';
 const buyList=()=>vendor==='thuthu'?TPS.concat(KPS.filter(it=>!it.def.grade)):vendor==='duoclao'?DL_HERBS.map(k=>ITEMS['duoc-'+k]).concat(DL_SEEDS):vendor==='danlao'?DL_LOS:PILLS.concat(KPS.filter(it=>it.def.grade)),owned=it=>it.learn&&((it.id in P.tp.learned)||(it.id in P.kp.learned)||invN(it.id)>0);
 const icon=it=>'<img class="it" src="'+withVer(it.icon)+'" alt="'+it.name+'" draggable="false">';
 const sellList=()=>INV.filter(i=>ITEMS[i.id].sell&&(vendor==='duoclao'?ITEMS[i.id].dl:!ITEMS[i.id].dl)).map(i=>ITEMS[i.id]);   // Dược Lão thu mua dược liệu & hạt giống; Thương Nhân thu mua yêu liệu
 function render(){
  setTxt($('shStone'),'💎 '+stoneN());
  document.querySelectorAll('#shop .shtab').forEach(b=>b.classList.toggle('on',b.dataset.m===mode));
  const list=mode==='buy'?buyList():sellList();
  document.querySelectorAll('#shop .shtab').forEach(b=>b.hidden=vendor==='thuthu'||vendor==='danlao');
  {const t=document.querySelector('#shop .shtab[data-m=sell]');setTxt(t,vendor==='duoclao'?'Bán Dược Liệu':'Bán Yêu Liệu')}$('shop').querySelector('.sht').textContent=vendor==='thuthu'?'📚 Lão Thủ Thư · Tâm Pháp & Công Pháp Hoàng Giai':vendor==='duoclao'?'🌿 Dược Lão · Bách Thảo Đường':vendor==='danlao'?'⚗️ Đan Lão · Đan Lò':'🧓 Thương Nhân';
  document.querySelector('#shop .shq').style.visibility=vendor==='thuthu'?'hidden':'';
  if(!list.includes(sel))sel=list[0]||null;
  grid.innerHTML=list.length?'':(vendor==='duoclao'?'<div class="shempty">Chưa có dược liệu hay hạt giống để bán.<br>Hái dược liệu ở Hoang Dã hoặc trồng ở ruộng Gia Viên.</div>':'<div class="shempty">Chưa có yêu liệu để bán.<br>Giết yêu thú ở Hoang Dã để nhặt yêu liệu.</div>');
  for(const it of list){const d=document.createElement('div');d.className='slot full'+(it===sel?' on':'');
   d.innerHTML=icon(it)+'<b>'+(mode==='buy'?(owned(it)?'Đã có':'💎'+it.price):'×'+invN(it.id))+'</b>';d.onclick=()=>{sel=it;q=1;render()};grid.appendChild(d)}
  detail();
 }
 function detail(){
  const det=document.querySelector('#shop .shdet');det.style.visibility=sel?'':'hidden';if(!sel)return;
  const it=sel,buy=mode==='buy',max=buy?Math.max(1,Math.min(99,Math.floor(stoneN()/it.price))):Math.max(1,invN(it.id));q=Math.max(1,Math.min(q,max));
  $('shIcon').innerHTML=icon(it);$('shName').textContent=it.name;$('shGrade').textContent=it.grade+' · '+(it.grp||it.type);
  $('shMain').innerHTML='<span>'+it.main[0]+'</span><b>'+it.main[1]+'</b>';
  $('shDesc').textContent=it.desc;$('shHave').textContent=it.learn?((it.id in P.tp.learned)?'Đã lĩnh ngộ · '+TP_SN[tpStage(it.id)]:invN(it.id)?'Đang có trong nhẫn, chưa lĩnh ngộ':'Chưa có'):'Đang có: '+invN(it.id)+(buy?'':' · giá bán 💎 '+it.sell+'/cái');if(it.learn)q=1;
  $('shQ').textContent=q;$('shTot').textContent=(buy?'💎 ':'+💎 ')+(buy?it.price:it.sell)*q;
  const b=$('shBuy');b.textContent=buy?'Mua':'Bán';b.classList.toggle('sell',!buy);b.classList.toggle('dis',buy&&(stoneN()<it.price*q||owned(it)));
 }
 function buy(){
  const it=sel;if(!it)return;
  if(mode==='sell'){if(!invTake(it.id,q))return;invAdd(STONE_ID,it.sell*q);SFX.play('absorb');
   toast('Đã bán '+q+' '+it.name+' (+'+it.sell*q+' Linh Thạch)');q=1;render();charPanel.refresh();return}
  if(owned(it)){toast('Đã có '+it.name);return}
  if(it.learn)q=1;   // sách công pháp / tâm pháp: mỗi cuốn chỉ mua một
  const cost=it.price*q;
  if(stoneN()<cost){toast('Không đủ Linh Thạch');return}
  if(!INV.find(i=>i.id===it.id)&&INV.length>=INV_CAP){toast('Nhẫn trữ vật đã đầy');return}
  invTake(STONE_ID,cost);invAdd(it.id,q);SFX.play('absorb');
  toast('Đã mua '+q+' '+it.name+' (−'+cost+' Linh Thạch)');q=1;render();charPanel.refresh();
 }
 document.querySelectorAll('#shop .shtab').forEach(b=>b.addEventListener('click',()=>{if(mode===b.dataset.m)return;mode=b.dataset.m;sel=null;q=1;render()}));
 const open=()=>{if(!started)return;mode='buy';sel=buyList()[0];q=1;sh.hidden=false;render()},close=()=>{sh.hidden=true};
 btn.addEventListener('click',open);$('shX').addEventListener('click',close);
 sh.addEventListener('pointerdown',e=>{if(e.target===sh)close()});
 $('shMinus').addEventListener('click',()=>{q--;detail()});$('shPlus').addEventListener('click',()=>{q++;detail()});
 $('shPlus10').addEventListener('click',()=>{q+=10;detail()});$('shBuy').addEventListener('click',buy);
 // ẩn nút ngữ cảnh khi đang mở bảng (thay cho CSS :has, đỡ tính lại giao diện mỗi khung hình)
 const CTXB=document.getElementById('ctxB'),PNL=['cp','shop','fm','adm'].map(id=>document.getElementById(id)).filter(Boolean);
 function ctxPanels(){setCls(CTXB,'off',PNL.some(p=>!p.hidden))}
 // nút "Mua Đan Dược" hiện khi đứng gần Thương Nhân
 window.updateShopBtn=()=>{ctxPanels();let v=null;
  if(scene==='town'&&npcInit&&!P.lock)for(const n of NPCS)if((n.k==='merchant'||n.k==='thuthu'||n.k==='duoclao'||n.k==='danlao')&&n.near<170){v=n.k;break}
  setHid(btn,!v);if(v&&v!==vendor){vendor=v;btn.querySelector('b').textContent=v==='thuthu'?'📚 Mua Công Pháp':v==='duoclao'?'🌿 Dược Lão':v==='danlao'?'⚗️ Đan Lão':'🛒 Thương Nhân';if(!sh.hidden)open()}
  if(!v&&!sh.hidden)close()};
})();
