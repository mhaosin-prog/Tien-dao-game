// Đan dược Nhất Phẩm (Luyện Khí Kỳ): 19 loại + Tịnh Hóa, mua ở Thương Nhân (Thanh Vân Trấn), dùng trong Nhẫn Trữ Vật
// BUFF (stats.js): id -> giây còn lại. Cùng loại uống lại chỉ làm mới thời gian, khác loại dùng chung được.
let PCD={},HOT=[];let PM=1;   // PM: hệ số hiệu quả của viên đang uống (phẩm chất × đan độc), phamcap.js đặt trước khi gọi
// [id, tên, giá, nhóm, [dòng chính], hiệu lực, hồi lại (giây), mô tả]
const PILL_DEF=[
 ['tu-khi','Tụ Khí Đan',0,'Tu luyện',['Tu vi khi tu luyện','×2'],180,0,'Tụ linh khí quanh thân. Trong 180 giây, tu vi nhận được khi tu luyện (kể cả hấp thụ linh thạch) tăng gấp đôi.'],
 ['ngung-khi','Ngưng Khí Đan',0,'Tu luyện',['Tu vi','+400'],0,0,'Linh khí ngưng tụ thành đan. Uống vào nhận ngay 400 tu vi.'],
 ['linh-tuyen','Linh Tuyền Đan',0,'Tu luyện',['Tốc độ hấp thụ linh thạch','×2,5'],180,0,'Linh tuyền chảy trong kinh mạch: trong 180 giây, mỗi viên linh thạch hấp thụ nhanh gấp 2,5 lần.'],
 ['tay-tuy','Tẩy Tủy Đan',0,'Tu luyện',['Tốc độ tu luyện','+60%'],300,0,'Tẩy tủy phạt cốt, kinh mạch thông thoáng: trong 300 giây, tốc độ tu luyện tăng 60% (cộng dồn với Tụ Khí Đan).'],
 ['sinh-co','Sinh Cơ Đan',0,'Hồi phục',['Hồi Sinh Lực','35%'],5,25,'Sinh cơ dồi dào, hồi 35% Sinh Lực tối đa, chia đều trong 5 giây.'],
 ['hoi-khi','Hồi Khí Đan',0,'Hồi phục',['Hồi Linh Khí','60%'],0,15,'Hồi ngay 60% Linh Khí tối đa.'],
 ['bo-huyet','Bổ Huyết Đan',0,'Hồi phục',['Hồi Sinh Lực','20%'],0,20,'Bổ khí huyết, hồi ngay 20% Sinh Lực tối đa.'],
 ['song-nguyen','Song Nguyên Đan',0,'Hồi phục',['Hồi Sinh Lực + Linh Khí','25%'],0,30,'Âm dương song nguyên, hồi ngay 25% Sinh Lực và 25% Linh Khí tối đa.'],
 ['hoi-xuan','Hồi Xuân Đan',0,'Hồi phục',['Hồi Sinh Lực','60%'],6,60,'Diệu đan hồi xuân, hồi 60% Sinh Lực trong 6 giây.'],
 ['cuong-luc','Cuồng Lực Đan',0,'Chiến đấu',['Tấn Công','+20%'],90,0,'Huyết khí sôi trào, Tấn Công tăng 20% trong 90 giây.'],
 ['thiet-bi','Thiết Bì Đan',0,'Chiến đấu',['Phòng Thủ','+30%'],90,0,'Da thịt cứng như sắt, Phòng Thủ tăng 30% trong 90 giây.'],
 ['khinh-than','Khinh Thân Đan',0,'Chiến đấu',['Tốc Độ','+30'],90,0,'Thân nhẹ như yến, Tốc Độ +30 trong 90 giây, được vượt trần Tốc Độ.'],
 ['bao-huyet','Bạo Huyết Đan',0,'Chiến đấu',['Hút máu','5% sát thương gây ra'],90,0,'Sát khí bùng lên: trong 90 giây, đòn đánh trúng yêu thú hút lại 5% sát thương gây ra thành Sinh Lực.'],
 ['kim-cang','Kim Cang Đan',0,'Chiến đấu',['Sát thương phải nhận','−30%'],10,0,'Kim cang hộ thể, giảm 30% sát thương phải nhận trong 10 giây.'],
 ['nguyen-linh','Nguyên Linh Đan',0,'Chiến đấu',['Thể Lực Phóng / Linh Khí công pháp','−50% / −25%'],90,0,'Nguyên linh sung mãn: trong 90 giây, Phóng tốn một nửa Thể Lực, công pháp tốn ít hơn 25% Linh Khí.'],
 ['thong-mach','Thông Mạch Đan',0,'Chiến đấu',['Hồi chiêu công pháp','nhanh +30%'],90,0,'Kinh mạch thông suốt: trong 90 giây, công pháp hồi chiêu nhanh hơn 30%, Thể Lực hồi nhanh hơn 30%.'],
 ['luyen-cot','Luyện Cốt Đan',0,'Luyện tập',['Tiến độ luyện tập','×3'],180,0,'Rèn gân luyện cốt: trong 180 giây, tiến độ Luyện Thể nhanh gấp ba.'],
 ['an-tuc','Ẩn Tức Đan',0,'Luyện tập',['Ẩn khí tức','120 giây'],120,0,'Thu liễm khí tức: trong 120 giây, yêu thú không chủ động tấn công (vẫn phản kích nếu bị đánh).'],
 ['trang-khi','Tráng Khí Đan',0,'Luyện tập',['Linh Khí tối đa','+40%'],180,0,'Khí hải mở rộng, Linh Khí tối đa +40% trong 180 giây.'],
 ['tinh-hoa','Tịnh Hóa Đan',0,'Tịnh hóa',['Đan độc','−40'],0,30,'Đan dược thanh lọc kinh mạch, đẩy tạp chất ra khỏi linh căn: giảm ngay 40 điểm đan độc. Bản thân không sinh đan độc.'],
];
const PILLS=PILL_DEF.concat(PILL_DEF2).map(([id,n,price,grp,main,dur,cd,desc],i)=>{const q2=i>=PILL_DEF.length?1:0;
 const it={id:'dan-'+id,k:id,name:n,price,grp,dur,cd,cat:'dan',type:'Đan dược · '+grp,grade:q2?'Nhị Phẩm':'Nhất Phẩm',q2,icon:'assets/items/dan-'+id+(q2?'.webp':'.png'),
  main,sub:[['Hiệu lực',dur?dur+' giây':'Tức thì'],['Hồi lại',cd?cd+' giây':'Không'],['Giá bán','💎 '+price]],sec2:'✦ Thông tin',desc,use:1};
 it._img=loadImg('items/dan-'+id+(q2?'.webp':'.png'));ITEMS[it.id]=it;return it;
});
// ===== hệ số do đan dược (gọi từ các hệ thống khác) =====
const cultMul=()=>(BUFF['tu-nguyen']?2.5:BUFF['tu-khi']?2:1)*(BUFF['tay-tuy']?1.6:1)*(typeof tpCultMul==='function'?tpCultMul():1)*(typeof toxCult==='function'?toxCult():1)*(typeof kmCult==='function'?1+kmCult():1);   // đan độc làm chậm tu luyện    // tu vi khi tu luyện
const trMul=()=>Math.max(BUFF['luyen-cot']?3:1,typeof ltTam==='function'?ltTam():1);                       // tiến độ luyện tập
const dashCost=()=>P.lv>12?0:DASH_COST*dashHeSo(),dashHeSo=()=>(BUFF['nguyen-linh']?.5:1)*(typeof tpDashMul==='function'?tpDashMul():1)*(typeof gearDashMul==='function'?gearDashMul():1)*(typeof kmF==='function'?1-kmF('akieu')/100:1),skCost=()=>P.lv>12?0:SK_COST*(BUFF['nguyen-linh']?.5:1);
function buffMod(s){   // chỉ số tạm thời (gọi cuối calcStats)
 if(BUFF['bao-linh'])s.pc.atk+=.3;else if(BUFF['cuong-luc'])s.pc.atk+=.2;   // cùng công dụng: chỉ tính viên mạnh hơn
 if(BUFF['huyen-vu'])s.pc.def+=.45;else if(BUFF['thiet-bi'])s.pc.def+=.3;
 if(BUFF['loi-anh'])s.spd+=45;else if(BUFF['khinh-than'])s.spd+=30;
 if(BUFF['duong-hon'])s.soul+=30;
 if(BUFF['trang-khi'])s.pc.mp+=.4;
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
 if(it.q2){if(!dan2Dung(it,k,no))return false}else switch(k){
  case 'tu-khi':case 'linh-tuyen':addBuff(k,it.dur*PM);break;
  case 'yeu-dan':if(P.exp>=expNeed())return no(P.peak?'Tu vi đã viên mãn':ccDay());gainExp(100*PM);floats.push({x:P.x,y:P.y-150,t:1.2,s:'+100 tu vi',c:'#ff9a7a'});break;
  case 'ngung-khi':if(P.exp>=expNeed())return no(P.peak?'Tu vi đã viên mãn':ccDay());gainExp(400*PM);floats.push({x:P.x,y:P.y-150,t:1.2,s:'+'+Math.round(400*PM)+' tu vi',c:'#bfeee0'});break;
  case 'tay-tuy':addBuff(k,it.dur*PM);break;
  case 'sinh-co':case 'hoi-xuan':if(hpFull)return no('Sinh Lực đang đầy');HOT.push({hp:ST.hp*(k==='sinh-co'?.35:.6)*Math.min(PM,1.5),t:it.dur,d:it.dur});break;
  case 'bo-huyet':if(hpFull)return no('Sinh Lực đang đầy');healHP(Math.min(1,.2*PM));break;
  case 'hoi-khi':if(ST.mp<=0)return no('Chưa có Linh Khí');if(mpFull)return no('Linh Khí đang đầy');healMP(Math.min(1,.6*PM));break;
  case 'song-nguyen':if(hpFull&&mpFull)return no('Sinh Lực và Linh Khí đang đầy');healHP(Math.min(1,.25*PM));if(ST.mp>0)healMP(Math.min(1,.25*PM));break;
  case 'tinh-hoa':if(!(P.tox>0))return no('Trong người không có đan độc');P.tox=Math.max(0,P.tox-40*PM);floats.push({x:P.x,y:P.y-150,t:1.2,s:'Đan độc −'+Math.round(40*PM),c:'#bff7e6'});break;
  default:addBuff(k,it.dur*PM);
 }
 if(it.cd)PCD[k]=it.cd;
 SFX.play('absorb');spark(P.x,P.y-60,'#bfeee0',10,70,.8,30);
 if(!it.q2&&!['ngung-khi','tay-tuy','yeu-dan'].includes(k))floats.push({x:P.x,y:P.y-150,t:1.1,s:it.name,c:'#ffe08a'});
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
  ctx.fillStyle='rgba(8,30,35,.88)';ctx.strokeStyle='rgba(23,13,3,.7)';ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(x,y,19,19,4.5);ctx.stroke();ctx.fill();ctx.strokeStyle='#d9b05a';ctx.lineWidth=1.2;ctx.stroke();if(it._img.complete)ctx.drawImage(it._img,x+1,y+1,17,17);
  const s=t>=600?Math.ceil(t/60)+'p':Math.ceil(t)+'';ctx.lineWidth=2.4;ctx.strokeStyle='rgba(0,0,0,.85)';ctx.strokeText(s,x+10,y+23);ctx.fillStyle='#fff';ctx.fillText(s,x+10,y+23);
  x+=22;if(++n%3===0){x=L;y+=28}}
 ctx.globalAlpha=1;ctx.textBaseline='alphabetic';
}
// ===== nhẫn trữ vật: thêm / bớt =====
let INV_X=0;   // chỗ tràn tạm
function invAdd(id,n){const e=INV.find(i=>i.id===id);if(e){e.n+=n;return true}if(INV.length>=INV_CAP+INV_X)return false;INV.push({id,n});return true}
// đồ đã làm ra, đã trả tiền hoặc thu lại thì không được mất: nhẫn đầy vẫn nhận, chỉ không nhặt thêm được cho tới khi dọn bớt
function invPut(id,n){INV_X=1e3;try{return invAdd(id,n)}finally{INV_X=0;if(INV.length>INV_CAP)setTimeout(()=>{if(INV.length>INV_CAP)toast('Nhẫn trữ vật đã quá đầy ('+INV.length+'/'+INV_CAP+'), hãy bán hoặc dùng bớt')},1600)}}
function invTake(id,n){const k=INV.findIndex(i=>i.id===id);if(k<0||INV[k].n<n)return false;if((INV[k].n-=n)<=0)INV.splice(k,1);return true}
function invN(id){const e=INV.find(i=>i.id===id);return e?e.n:0}
// ===== cửa hàng Thương Nhân =====
(function(){
 const sh=$('shop'),grid=$('shGrid'),btn=$('shopBtn');let mode='buy',sel=PILLS[0],q=1,vendor='merchant';
 const buyList=()=>chHang(vendor).flatMap(g=>g.L),owned=it=>(it.dpOf&&dpN(it.dpOf)>=5)||(it.profBook&&(P.prof[it.profBook].on||invN(it.id)))||it.learn&&((it.id in P.tp.learned)||(it.id in P.kp.learned)||it.bd&&bdCo(it.k.slice(3))||it.ltb&&ltHoc(it.k)||invN(it.id)>0);
 const icon=it=>'<img class="it" src="'+withVer(it.icon)+'" alt="'+it.name+'" draggable="false">';
 const sellList=()=>INV.filter(i=>ITEMS[i.id].sell&&(vendor==='duoclao'?ITEMS[i.id].dl:vendor==='smith'?(ITEMS[i.id].cat==='yeu'||ITEMS[i.id].gear):!ITEMS[i.id].dl)).map(i=>ITEMS[i.id]);   // Thợ Rèn thu mua da, nanh yêu thú và trang bị   // Dược Lão thu mua dược liệu & hạt giống; Thương Nhân thu mua yêu liệu
 function render(){
  setTxt($('shStone'),'💎 '+stoneN());
  document.querySelectorAll('#shop .shtab').forEach(b=>b.classList.toggle('on',b.dataset.m===mode));
  const list=mode==='buy'?buyList():sellList();
  document.querySelectorAll('#shop .shtab').forEach(b=>b.hidden=vendor==='thuthu'||vendor==='danlao');
  {const t=document.querySelector('#shop .shtab[data-m=sell]');setTxt(t,vendor==='duoclao'?'Bán Dược Liệu':vendor==='smith'?'Bán Yêu Liệu & Trang Bị':'Bán Yêu Liệu')}$('shop').querySelector('.sht').textContent=vendor==='thuthu'?'📚 Lão Thủ Thư · Tâm Pháp & Công Pháp':vendor==='duoclao'?'🌿 Dược Lão · Bách Thảo Đường':vendor==='danlao'?'⚗️ Đan Lão · Đan Lò & Đan Dược':vendor==='smith'?'⚒️ Thợ Rèn · Binh Khí & Giáp Trụ':'🧓 Thương Nhân';if(NM_NG[vendor]&&nmGiam(vendor))$('shop').querySelector('.sht').textContent+=' · bớt '+nmGiam(vendor)*100+'%';
  
  if(!list.includes(sel))sel=list[0]||null;
  grid.innerHTML=list.length?'':(vendor==='duoclao'?'<div class="shempty">Chưa có dược liệu hay hạt giống để bán.<br>Hái dược liệu ở Hoang Dã hoặc trồng ở ruộng Gia Viên.</div>':'<div class="shempty">Chưa có yêu liệu để bán.<br>Giết yêu thú ở Hoang Dã để nhặt yêu liệu.</div>');
  if(mode==='buy'){const Q=chQua(vendor);if(Q){const d=document.createElement('div');d.className='shqua'+(Q.co?' co':'');d.innerHTML='<span>🎁 '+Q.t+'</span>'+(Q.co?'<b>Nhận</b>':'');if(Q.co)d.onclick=()=>{chNhan(vendor);render();charPanel.refresh()};grid.appendChild(d)}}
  let nhom=mode==='buy'?chHang(vendor):[{L:list}];for(const G of nhom){if(G.t&&G.L.length){const h=document.createElement('div');h.className='shnh';h.innerHTML='<span>'+G.t+'</span>'+(mode==='buy'&&G===nhom[0]?'<small>'+chCon_()+'</small>':'');grid.appendChild(h)}
  for(const it of G.L){const con=mode==='buy'?chCon(vendor,it):1/0,d=document.createElement('div');d.className='slot full'+(it===sel?' on':'')+(con<=0?' het':'');
   d.innerHTML=icon(it)+'<b>'+(mode==='buy'?(owned(it)?'Đã có':con<=0?'Hết':chGia(vendor,it)?'💎'+chGia(vendor,it):'Miễn phí'):'×'+invN(it.id))+'</b>'+(con<1/0&&con>0?'<i class="shn">'+con+'</i>':'');d.onclick=()=>{sel=it;q=1;render()};grid.appendChild(d)}}
  detail();
 }
 const duDoi=it=>Object.keys(it.doi).every(k=>invN(k)>=it.doi[k]);   // món phải đưa kèm nguyên liệu (Trúc Cơ Đan)
 function detail(){
  const det=document.querySelector('#shop .shdet');det.style.visibility=sel?'':'hidden';if(!sel)return;
  document.querySelector('#shop .shq').style.visibility=sel.learn||sel.profBook||sel.dpOf?'hidden':'';   // sách chỉ mua một cuốn, thứ khác chọn được số lượng
  const it=sel,buy=mode==='buy',gia=chGia(vendor,it),con=chCon(vendor,it),max=buy?Math.max(1,it.doi?1:Math.min(99,con,Math.floor(stoneN()/gia))):Math.max(1,invN(it.id));q=Math.max(1,Math.min(q,max));
  $('shIcon').innerHTML=icon(it);$('shName').textContent=it.name;$('shGrade').textContent=it.grade+' · '+(it.grp||it.type);
  $('shMain').innerHTML='<span>'+it.main[0]+'</span><b>'+it.main[1]+'</b>';$('shMain').classList.toggle('dai',String(it.main[1]).length>26);
  $('shDesc').textContent=it.desc;$('shHave').textContent=it.learn?((it.id in P.tp.learned)?'Đã lĩnh ngộ · '+TP_SN[tpStage(it.id)]:(it.id in P.kp.learned)||it.bd&&bdCo(it.k.slice(3))?'Đã lĩnh ngộ':invN(it.id)?'Đang có trong nhẫn, chưa lĩnh ngộ':'Chưa có'):'Đang có: '+invN(it.id)+(buy?con<1/0?' · hàng còn '+con:'':' · giá bán 💎 '+it.sell+'/cái');if(it.learn)q=1;
  $('shQ').textContent=q;$('shTot').textContent=buy&&!gia?'Miễn phí':(buy?'💎 ':'+💎 ')+(buy?gia:it.sell)*q;
  const b=$('shBuy');b.textContent=buy?con<=0?'Hết hàng':gia?'Mua':'Nhận':'Bán';b.classList.toggle('sell',!buy);b.classList.toggle('dis',!!(buy&&(con<=0||stoneN()<gia*q||owned(it)||it.doi&&!duDoi(it))));
 }
 function buy(){
  const it=sel;if(!it)return;
  if(mode==='sell'){if(!invTake(it.id,q))return;invPut(STONE_ID,it.sell*q);SFX.play('absorb');
   toast('Đã bán '+q+' '+it.name+' (+'+it.sell*q+' Linh Thạch)');q=1;render();charPanel.refresh();return}
  if(owned(it)){toast('Đã có '+it.name);return}
  if(it.learn)q=1;   // sách công pháp / tâm pháp: mỗi cuốn chỉ mua một
  if(chCon(vendor,it)<q){toast('Hàng đợt này đã hết');return}const cost=chGia(vendor,it)*q;
  if(stoneN()<cost){toast('Không đủ Linh Thạch');return}
  if(it.doi&&!duDoi(it)){toast('Còn thiếu nguyên liệu: '+Object.keys(it.doi).filter(k=>invN(k)<it.doi[k]).map(k=>ITEMS[k].name+' '+invN(k)+'/'+it.doi[k]).join(', '));return}
  if(!INV.find(i=>i.id===it.id)&&INV.length>=INV_CAP){toast('Nhẫn trữ vật đã đầy');return}
  if(it.doi)for(const k in it.doi)invTake(k,it.doi[k]);
  invTake(STONE_ID,cost);invAdd(it.id,q);chMua(vendor,it,q);SFX.play('absorb');
  toast(cost?'Đã mua '+q+' '+it.name+' (−'+cost+' Linh Thạch)':'Đã nhận '+it.name+(it.learn?', vào Nhẫn Trữ Vật để lĩnh ngộ':''));q=1;render();charPanel.refresh();
 }
 document.querySelectorAll('#shop .shtab').forEach(b=>b.addEventListener('click',()=>{if(mode===b.dataset.m)return;mode=b.dataset.m;sel=null;q=1;render()}));
 const open=()=>{if(!started)return;mode='buy';sel=buyList()[0];q=1;sh.hidden=false;render()},close=()=>{sh.hidden=true};
 window.shMo=()=>{if(sh.hidden)open()};tapBtn(btn,()=>{if(sh.hidden)open()});$('shX').addEventListener('click',close);
 sh.addEventListener('pointerdown',e=>{if(e.target===sh)close()});
 $('shMinus').addEventListener('click',()=>{q--;detail()});$('shPlus').addEventListener('click',()=>{q++;detail()});
 $('shPlus10').addEventListener('click',()=>{q+=10;detail()});$('shBuy').addEventListener('click',buy);
 // ẩn nút ngữ cảnh khi đang mở bảng (thay cho CSS :has, đỡ tính lại giao diện mỗi khung hình)
 const CTXB=document.getElementById('ctxB'),PNL_ID=['cp','shop','fm','adm','alc','dpView','seedPick','herbPick','chp','bdp','lcP','gfxP','ltP','ltB'];let PNL=[];   // các bảng tạo sau pill.js → tra lại khi thiếu
 function ctxPanels(){if(PNL.length<PNL_ID.length)PNL=PNL_ID.map(id=>document.getElementById(id)).filter(Boolean);setCls(CTXB,'off',PNL.some(p=>!p.hidden));let n=0;for(const b of CTXB.children)if(!b.hidden)n++;setCls(CTXB,'many',n>3)}   // từ 4 nút trở lên: thu nhỏ, tràn thì sang cột bên trái, không đè nút chiêu
 // nút "Mua Đan Dược" hiện khi đứng gần Thương Nhân
 const SHTEN={merchant:'🛒 Thương Nhân',thuthu:'📚 Mua Công Pháp',duoclao:'🌿 Dược Lão',danlao:'⚗️ Đan Lão',smith:'⚒️ Thợ Rèn'};
 window.updateShopBtn=()=>{ctxPanels();let v=null;
  if(scene==='town'&&npcInit&&!P.lock)for(const n of NPCS)if((n.k==='merchant'||n.k==='thuthu'||n.k==='duoclao'||n.k==='danlao'||n.k==='smith')&&n.near<170){v=n.k;break}
  setHid(btn,!v||!ndGoi(v)&&P.nd>=4);if(v){setTxt(btn.querySelector('b'),ndGoi(v)?'💬 Trò chuyện':SHTEN[v])}if(v&&v!==vendor){vendor=v;0;if(!sh.hidden)open()}
  if(!v&&!sh.hidden)close()};
})();
