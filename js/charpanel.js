// Bảng Nhân vật (trang bị, công pháp, danh hiệu) và bảng Nhẫn Trữ Vật (nút riêng)
const INV_CAP=100;
const INV_CATS=[['all','Tất Cả'],['dan','Đan Dược'],['lieu','Dược Liệu'],['giong','Hạt Giống'],['trang','Trang Bị'],['cong','Công Pháp'],['phuong','Đan Phương'],['yeu','Yêu Liệu']];
// danh mục vật phẩm; slot = ô trang bị (0-2 cột trái từ trên xuống, 3-5 cột phải)
const ITEMS={
 'thanh-van-kiem':{name:'Thanh Vân Kiếm',cat:'trang',type:'Vũ khí · Kiếm',grade:'Hạ Phẩm',icon:'assets/items/thanh-van-kiem.png',slot:2,
  weapon:{atk:4,cr:5,reach1:72,reach2:95,img:swordAtkImg,cw:SWCW,
   // 3 đòn liên hoàn: t thời gian, fr khung hình, hit khoảng trúng (tỉ lệ), mul hệ số sát thương (× Tấn Công), kb quãng đẩy lùi, stop khựng hình, stun choáng, heavy đòn nặng
   // pitch cao độ tiếng vung, rec hồi sau đòn cuối, missRec hồi thêm nếu đòn cuối hụt, gap nghỉ trước khi lặp chuỗi khi giữ nút
   combo:[
    {t:.26,fr:[0,1,1,1],hit:[.3,.78],mul:1,reach:70,rad:80,lunge:5,kb:22,stop:.045,stun:.12},
    {t:.28,fr:[3,2,2,2],hit:[.3,.78],mul:1.1,reach:78,rad:84,lunge:6,kb:24,stop:.045,stun:.12},
    {t:.42,fr:[0,1,2,2,3],hit:[.4,.78],mul:1.5,reach:100,rad:96,lunge:9,kb:55,stop:.085,stun:.4,heavy:1}],
   pitch:1.15,rec:.22,missRec:.3,gap:.2},
  main:['Tấn Công','+4'],sub:[['Tỷ Lệ CM','+5%'],['Tốc Đánh','Nhanh'],['Tầm Đánh','Vừa'],['Đẩy Lùi','Vừa']],
  desc:'Hàn thiết kiếm khảm ngọc bích. Ra đòn nhanh; giữ Đánh để chém liên hoàn 3 đòn, đòn cuối làm yêu thú choáng.'},
 'thanh-van-thuong':{name:'Thanh Vân Thương',cat:'trang',type:'Vũ khí · Thương',grade:'Hạ Phẩm',icon:'assets/items/thanh-van-thuong.png',slot:2,
  weapon:{atk:3,reach1:95,reach2:125,img:spearAtkImg,cw:SPCW,
   // 3 đòn: quét ngang, vung chém, đâm thẳng (thrust = trúng theo đường đâm)
   combo:[
    {t:.38,fr:[3,0,0,0],hit:[.35,.8],mul:1.1,reach:95,rad:92,lunge:6,kb:34,stop:.055,stun:.18},
    {t:.40,fr:[3,1,1,1],hit:[.35,.8],mul:1.3,reach:100,rad:90,lunge:7,kb:38,stop:.06,stun:.2},
    {t:.58,fr:[3,2,2,2,3],hit:[.4,.78],mul:2,reach:155,rad:92,lunge:12,thrust:1,kb:85,stop:.1,stun:.5,heavy:1}],
   pitch:.78,rec:.34,missRec:.4,gap:.3},
  main:['Tấn Công','+3'],sub:[['Tốc Đánh','Chậm'],['Tầm Đánh','Xa nhất'],['Đẩy Lùi','Mạnh'],['Choáng','Lâu']],
  desc:'Trường thương tua đỏ, cán thiết mộc. Ra đòn chậm nhưng với xa nhất, đẩy lùi mạnh; giữ Đánh để ra 3 đòn.'},
 'linh-thach-ha':{name:'Linh Thạch Hạ Phẩm',cat:'tien',type:'Tiền tệ · Linh thạch',grade:'Hạ Phẩm',icon:'assets/items/linh-thach-ha.png',
  main:['Tu vi mỗi viên','+30'],sub:[['Thiên Linh Căn','1,5 giây'],['Địa Linh Căn','3 giây'],['Huyền Linh Căn','5 giây'],['Hoàng Linh Căn','7,5 giây']],sec2:'⏳ Thời gian hấp thụ một viên',
  desc:'Đá chứa linh khí, cũng là tiền tệ. Khi tu luyện bấm "Dùng Linh Thạch": tu vi tăng nhanh hơn, mỗi viên hồi 20 Linh Khí.'}
};
const INV=[{id:'linh-thach-ha',n:100},{id:'thanh-van-kiem',n:1},{id:'thanh-van-thuong',n:1}];   // vật phẩm trong nhẫn
let EQUIP=[null,null,null,null,null,null,null,null];   // 8 ô: 0 áo, 1 quần, 2 vũ khí, 3 găng, 4 giày, 5 pháp khí, 6 phi hành, 7 bảo mệnh
function syncWeapon(){P.weapon=null;{const it=EQUIP[2]&&ITEMS[EQUIP[2]];if(it&&it.weapon)P.weapon=it.weapon}if(typeof refreshStats==='function')refreshStats()}
(function(){
 const cp=$('cp'),cv=$('cpCv'),cx=cv.getContext('2d'),chips=$('cpChips'),grid=$('cpGrid'),info=$('cpInfo');
 let tab='char',cat='all',anim=0,sel=null,lastR=0;
 const icon=id=>'<img class="it" src="'+withVer(ITEMS[id].icon)+'" alt="'+ITEMS[id].name+'" draggable="false">'+(typeof gBadge==='function'?gBadge(id):'');
 function drawFig(){
  if(cp.hidden)return;
  cx.clearRect(0,0,cv.width,cv.height);cx.imageSmoothingEnabled=false;
  const f=Math.floor(performance.now()/260)%4;   // khung đứng yên, hướng xuống (hàng 0)
  if(img.complete&&img.naturalWidth)cx.drawImage(img,f*CW,0,CW,CH,0,0,CW,CH);
  if(tab==='char'&&performance.now()-lastR>400){lastR=performance.now();renderHead();renderStats()}   // game vẫn chạy: cập nhật số liệu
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
  renderChips();grid.innerHTML='';setTxt($('cpStone'),'💎 '+stoneN());
  const list=cat==='all'?INV:INV.filter(i=>ITEMS[i.id].cat===cat);
  for(let i=0,N=Math.max(INV_CAP,list.length);i<N;i++){const d=document.createElement('div'),it=list[i];
   d.className='slot'+(it?' full':'');
   if(it){d.innerHTML=icon(it.id)+(it.n>1?'<b>'+it.n+'</b>':'');d.dataset.vp=it.id;d.onclick=()=>openInfo({from:'bag',id:it.id})}
   grid.appendChild(d)}
 }
 function openInfo(s){sel=s;const it=ITEMS[s.id];
  $('iTitle').textContent=it.weapon?'⚔️ Chi Tiết Pháp Khí':'💎 Chi Tiết Vật Phẩm';
  $('iIcon').innerHTML=icon(s.id);$('iName').textContent=it.name;$('iGrade').textContent=it.grade+' · '+it.type;
  $('iMain').innerHTML='<span>'+it.main[0]+'</span><b>'+it.main[1]+'</b>';
  $('iSec2').textContent=it.sec2||'✦ Chỉ số phụ';
  $('iSub').innerHTML=it.sub.map(([k,v])=>'<div'+(String(k).length+String(v).length>28?' class="wide"':'')+'><span>'+k+'</span><b>'+v+'</b></div>').join('');   // dòng dài (hiệu ứng bộ) chiếm cả hàng
  $('iDesc').textContent=it.desc;
  // nút luôn nằm cột bên phải: Trang Bị (ô trống), Thay Thế (ô đã có vũ khí), Tháo Xuống (đang mặc)
  const act=$('iAct'),k=it.use?'use':s.from==='equip'?'un':EQUIP[it.slot]?'sw':'eq';act.hidden=it.slot==null&&!it.use;
  act.className='ib '+k;act.innerHTML={eq:'🛡️ Trang Bị',sw:'🔄 Thay Thế',un:'⬇️ Tháo Xuống',use:it.useTxt||'💊 Sử Dụng'}[k];
  $('iPk').hidden=!(s.from==='bag'&&it.weapon&&it.inst&&it.gear);$('iPk').innerHTML=it.inst&&it.gear&&!it.gear.o?'🔮 Cần khắc ô ấn':'🔮 Đặt Ô Pháp Khí';
  $('iBay').hidden=!(s.from==='bag'&&P.lv>12&&pkLaKiem(it)&&it.pk===undefined);
  $('iVut').hidden=!(s.from==='bag'&&vutDuoc(s.id));$('iVutP').hidden=true;
  info.hidden=false;if(typeof qsInfo==='function')qsInfo(s.id);
 }
 const closeInfo=()=>{info.hidden=true;$('iVutP').hidden=true;sel=null};
 // ===== vứt bỏ: món đồ mất hẳn, luôn hỏi lại. Giữ lại Linh Thạch và 5 cuốn từ điển vì từ điển không mua lại được =====
 const vutDuoc=id=>id!==STONE_ID&&id!=='dp-ky'&&!/^td-/.test(id),vutP=$('iVutP');let vutN=1;
 function vutMo(){if(!sel||sel.from!=='bag'||!vutDuoc(sel.id))return;const it=ITEMS[sel.id],n=invN(sel.id);if(n<1)return;vutN=1;toastEl.style.opacity=0;
  vutP.innerHTML='<h3>Vứt bỏ '+(n>1?'bao nhiêu?':'món này?')+'</h3><div class="vh">'+icon(sel.id)+'<b></b></div>'+(n>1?'<div class="vn"><button data-v="-1" aria-label="Bớt một">−</button><input type="range" min="1" max="'+n+'" value="1" aria-label="Số lượng"><button data-v="1" aria-label="Thêm một">+</button><button data-v="all">Hết</button></div>':'')+
   '<p>'+(sel.id==='bao-do'?'Bỏ tấm bản đồ nhận sau cùng. ':'')+'Vứt rồi sẽ mất hẳn, không lấy lại được.'+(it.sell>0&&!it.nosell?' Đem bán được <em></em>.':'')+'</p><div class="vb"><button class="ib cl" data-v="thoi">Giữ lại</button><button class="ib un" data-v="ok">Vứt bỏ</button></div>';
  vutP.querySelector('.vh b').textContent=it.name;const r=vutP.querySelector('input');if(r)r.addEventListener('input',()=>{vutN=+r.value;vutVe()});vutP.hidden=false;vutVe()}
 function vutVe(){const it=ITEMS[sel.id],n=invN(sel.id),r=vutP.querySelector('input'),e=vutP.querySelector('em');vutN=Math.max(1,Math.min(n,vutN));if(r)r.value=vutN;if(e)e.textContent=(it.sell*vutN).toLocaleString('vi-VN')+' Linh Thạch';vutP.querySelector('[data-v=ok]').textContent=n>1?'Vứt '+vutN+' / '+n:'Vứt bỏ'}
 function vutLam(){const id=sel.id,n=Math.min(vutN,invN(id));if(n<1||!vutDuoc(id)||!invTake(id,n))return;if(id==='bao-do')for(let k=0;k<n;k++){let i=P.bao.length-1;while(i>0&&P.bao[i].st)i--;P.bao.splice(i,1)}
  const con=invN(id);toast('Đã vứt '+(n>1?n+' ':'')+ITEMS[id].name);SFX.play('step');saveNow();if(con)openInfo({from:'bag',id});else closeInfo();renderBag()}
 $('iVut').addEventListener('click',vutMo);
 vutP.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!sel)return;const v=b.dataset.v;if(v==='thoi')vutP.hidden=true;else if(v==='ok')vutLam();else{vutN=v==='all'?invN(sel.id):vutN+ +v;vutVe()}});
 $('iBay').addEventListener('click',()=>{   // đặt một thanh kiếm thường vào ô Phi Hành
  if(!sel||sel.from!=='bag')return;const k=INV.findIndex(i=>i.id===sel.id);if(k<0)return;if(--INV[k].n<=0)INV.splice(k,1);const old=EQUIP[6];EQUIP[6]=sel.id;if(old)addItem(old,k);syncWeapon();closeInfo();renderEquip();renderStats();if(tab==='bag')renderBag()});
 $('iPk').addEventListener('click',()=>{   // kiếm, thương đã khắc đạo văn thì thành pháp khí, bay lơ lửng quanh người
  if(!sel||sel.from!=='bag')return;const it=ITEMS[sel.id];if(!it.gear||!it.weapon)return;if(!it.gear.o){toast('Khắc ô ấn ở Thợ Rèn hoặc Lò Rèn thì mới thành pháp khí');return}
  if(GSETS.find(s=>s.k===it.gear.set).tc&&P.lv<13){toast('Trúc Cơ Kỳ mới ngự nổi '+it.name.split(' ·')[0]);return}const k=INV.findIndex(i=>i.id===sel.id);if(k<0)return;if(--INV[k].n<=0)INV.splice(k,1);const old=EQUIP[5];EQUIP[5]=sel.id;if(old)addItem(old,k);syncWeapon();closeInfo();renderEquip();renderStats();if(tab==='bag')renderBag()});
 function doAct(){
  if(!sel)return;const it=ITEMS[sel.id];
  if(it.dpky){openKy();return}
  if(it.tdduoc){bookOpen('duoc');return}
  if(it.ldsb){openLDS();return}
  if(it.tongb){tmgSach();return}
  if(it.lksb){openLDS('khi');return}
  if(it.lpsb){openLDS('phu');return}
  if(it.tdphu){bookOpen('phu');return}
  if(it.ltsb){openLDS('tran');return}
  if(it.tdtran){bookOpen('tran');return}
  if(it.trk){if(trDeploy(sel.id))closeInfo();return}
  if(it.tdkhi){bookOpen('khi');return}
  if(it.dpv){openFragment(sel.id);closeInfo();return}
  if(it.phu&&PH_THROW[it.phu.k]){const id=sel.id;closeInfo();close();if(!phDang()||phDang().id!==id){if(phDang()){phThu('');PH_CD.t=0}if(usePhu(id))P.phc.slot=-1}return}   // phù quăng: đóng nhẫn, niệm rồi cầm trong tay
  if(it.use){if(it.lo||it.forge||it.phuan||it.tranb?takeOutFurnace(sel.id):it.kdt?kdLearn(sel.id):it.pdt?pdLearn(sel.id):it.trdo?trLearn(sel.id):it.profBook?learnProf(sel.id):it.ltd?ltDung(sel.id):it.ltb?learnLT(sel.id):it.bd?learnBD(sel.id):it.learn?(it.kp?learnKP(sel.id):learnTP(sel.id)):usePill(sel.id)){invTake(sel.id,1);closeInfo();renderBag()}return}
  if(sel.from==='bag'){
   if(it.gear&&GSETS.find(s=>s.k===it.gear.set).tc&&P.lv<13){toast('Trúc Cơ Kỳ mới mặc nổi '+it.name.split(' ·')[0]);return}
   if(it.gear&&it.gear.set==='phk'&&P.lv<4){toast('Luyện Khí Tầng 4 mới ngự nổi pháp khí');return}
   const k=INV.findIndex(i=>i.id===sel.id);if(k<0)return;
   if(--INV[k].n<=0)INV.splice(k,1);
   const old=EQUIP[it.slot];if(old)addItem(old,k);   // ô đã có vũ khí thì thay, vũ khí cũ về lại đúng chỗ trong nhẫn
   EQUIP[it.slot]=sel.id;
  }else{
   if(INV.length>=INV_CAP){toast('Nhẫn trữ vật đã đầy');return}
   EQUIP[sel.slot]=null;addItem(sel.id);
  }
  syncWeapon();closeInfo();renderEquip();renderStats();if(tab==='bag')renderBag();
 }
 function addItem(id,at){const e=INV.find(i=>i.id===id);if(e)e.n++;else if(at!=null&&at<=INV.length)INV.splice(at,0,{id,n:1});else INV.push({id,n:1})}
 function show(t){tab=t;closeInfo();
  document.querySelectorAll('#cp .cpt').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));
  $('cpChar').hidden=t!=='char';$('cpBag').hidden=t!=='bag';$('cpCong').hidden=t!=='cong';if(t==='cong')renderCong();$('cpTitle').hidden=t!=='title';if($('cpNmach'))$('cpNmach').hidden=t!=='nmach';if(t==='title'){renderTitles();return}if(t==='nmach'){nmVe();return}
  if(t==='bag'){renderBag();grid.scrollTop=0}else{renderEquip();renderHead();renderStats()}
 }
 function open(t){t=t==='bag'?'bag':'char';
  if(!started||!cp.hidden)return;
  cp.classList.toggle('nhan',t==='bag');cp.querySelector('.cpbox').setAttribute('aria-label',t==='bag'?'Nhẫn trữ vật':'Nhân vật');renderHead();
  toastEl.style.opacity=0;cp.hidden=false;show(t);drawFig();   // Nhẫn Trữ Vật có nút riêng, dùng chung khung bảng nhưng tách khỏi các tab Nhân Vật
 }
 function renderHead(){
  $('cpName').textContent=P.name||'Vô Danh';$('cpRealm').textContent=realmName();
  $('cpRoot').innerHTML=P.root?'<b style="color:'+ROOTS[P.root.tier].c+'">'+ROOTS[P.root.tier].n+'</b>'+P.root.el.concat(P.law||[]).map(k=>'<span class="rel"><img src="'+withVer('assets/elements/'+k+'.png')+'" alt="">'+ELI[k].n+'</span>').join(''):'<span class="none">Chưa khai mở linh căn</span>';
  const need=expNeed(),full=P.lv>=lvMax()&&P.exp>=need;   // thanh tu vi (đã bỏ khỏi màn hình chơi)
  $('cpExpFill').style.width=(P.root?Math.min(1,P.exp/need)*100:0)+'%';
  setTxt($('cpExpTxt'),!P.root?'Chưa khai mở linh căn':full?'Tu vi viên mãn':P.lv>0&&P.exp>=need?'Tu vi đã đầy · chờ đột phá':'Tu vi '+Math.floor(P.exp)+'/'+need+' · +'+fmtN(cultRate())+'/giây khi tu luyện');
 }
 let lastStats='';
 // bảng chỉ số bên trái; phần cộng thêm từ trang bị hiện màu xanh
 function renderStats(){
  const S=ST,n=v=>String(Math.round(v*10)/10).replace('.',','),plus=(v,u='')=>v?'<em>(+'+n(v)+u+')</em>':'';
  const tr=k=>P.lv>=1?' <small>luyện thể +'+ltCs({atk:'tay',def:'lung',spd:'chan'}[k])+'</small>':'';   // tiến độ luyện tầng hiện tại
  const rows=[['❤️','Sinh Lực',Math.ceil(P.hp)+'/'+S.hp],['💧','Linh Khí',S.mp>0?Math.floor(P.mp)+'/'+S.mp:'—'],['🛡️','Phòng Thủ'+tr('def'),S.def+(khCo()?' <em class="dp">(khiên '+Math.round(khTl()*100)+'% Linh Khí = '+khMax().toLocaleString('vi-VN')+')</em>':P.lv>=1?' <em class="dp">(−'+defPct(S.def)+'%)</em>':'')],
   ['⚔️','Tấn Công'+tr('atk'),S.atkT+plus(S.watk)],['💨','Tốc Độ'+tr('spd'),S.spd],['🎯','Tỷ Lệ CM',n(S.crT)+'%'+plus(S.wcr,'%')],['💥','Sát Thương CM',S.cd+'%'],['👁️','Linh Hồn',S.soul],['🧠','Ngộ Tính',P.ngo==null?'—':NGO[P.ngo]],['⏳','Tuổi / Thọ Nguyên',Math.floor(P.age)+' / '+lifeMax()],['🛡️','Kháng Hiệu Ứng',(S.res||0)+'%'],['☠️','Đan Độc',Math.round(P.tox||0)+' / 100'+(P.tox>=20?' <em class="dp">(tu luyện ×'+toxCult().toFixed(2).replace('.',',')+')</em>':'')],['✨','Linh quang hộ thể',(P.hq|0)+' lần']];
  const h=rows.map(r=>r.join('|')).join('#');if(h===lastStats)return;lastStats=h;
  const row=r=>'<div class="srow"><span class="sn"><i>'+r[0]+'</i>'+r[1]+'</span><span class="sv">'+r[2]+'</span></div>';
  // bảng nhân vật chỉ hiện 5 chỉ số chính, "Xem thêm" mở bảng đầy đủ
  $('cpStats').innerHTML=[0,1,3,2,4].map(i=>row(rows[i])).join('')+'<button class="stmore" id="stMore">Xem thêm ▸</button>';
  $('stMore').onclick=()=>{stFull.hidden=false;lastStats='';renderStats()};
  $('stFullB').innerHTML=rows.map(row).join('');
 }
 const stFull=document.createElement('div');stFull.id='stFull';stFull.hidden=true;
 stFull.innerHTML='<div class="sfbox"><div class="ibar"><span class="ibt">📊 Chỉ Số Chi Tiết</span><button class="ix" id="stFullX">✕</button></div><div class="sfbody" id="stFullB"></div></div>';
 document.body.appendChild(stFull);
 $('stFullX').addEventListener('click',()=>{stFull.hidden=true});stFull.addEventListener('pointerdown',e=>{if(e.target===stFull)stFull.hidden=true});
 function close(){if(cp.hidden)return;closeInfo();stFull.hidden=true;cp.hidden=true;cancelAnimationFrame(anim)}
 tapBtn($('charBtn'),()=>open());tapBtn($('nhanBtn'),()=>open('bag'));tapBtn($('theBtn'),()=>ltMo());
 $('cpClose').addEventListener('click',close);
 $('iClose').addEventListener('click',closeInfo);$('iX').addEventListener('click',closeInfo);
 $('iAct').addEventListener('click',doAct);
 info.addEventListener('pointerdown',e=>{if(e.target===info)closeInfo()});
 cp.addEventListener('pointerdown',e=>{if(e.target===cp)close()});   // chạm ra ngoài bảng để đóng
 document.querySelectorAll('#cp .cpt').forEach(b=>b.addEventListener('click',()=>show(b.dataset.tab)));
 addEventListener('keydown',e=>{if((e.key==='c'||e.key==='C')&&!e.repeat){cp.hidden?open():close()}else if((e.key==='b'||e.key==='B')&&!e.repeat&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){cp.hidden?open('bag'):close()}else if(e.key==='Escape'){if(!info.hidden)closeInfo();else close()}});
 window.charPanel={open,close,show,refresh:()=>{if(!cp.hidden){tab==='bag'?renderBag():renderEquip()}}};
})();

// ===== tab Công Pháp: 1 ô Tâm Pháp + 30 ô Công Pháp (hiện tất cả đang khoá, sẽ mở dần theo cảnh giới / công pháp học được) =====
const CONG_N=100,CONG={tam:null,slots:Array(CONG_N).fill(null),open:0};   // open: số ô đã mở khoá
function renderCong(){
 const g=document.getElementById('cgGrid');
 if(!g.children.length)for(let i=0;i<CONG_N;i++){const d=document.createElement('div');d.className='cgslot';d.dataset.i=i;
  d.addEventListener('click',()=>{if(!Object.keys(P.kp.learned)[i]){d.classList.remove('shake');void d.offsetWidth;d.classList.add('shake');toast('Ô trống: mua sách công pháp ở Lão Thủ Thư rồi lĩnh ngộ');SFX.play('step')}});g.appendChild(d)}
 const L=Object.keys(P.kp.learned);CONG.open=L.length;
 const cap=kpCap();for(const d of g.children){const i=+d.dataset.i,id=L[i];d.classList.toggle('lock',!id&&i>=cap);d.classList.toggle('open',!id&&i<cap);d.classList.toggle('full',!!id);d.classList.toggle('on',!!id&&P.kp.eq.includes(id));
  d.innerHTML=id?'<img src="'+ITEMS[id].icon+'" alt="">':'';d.onclick=id?()=>openKPPick(-1,id):null}
 const q=document.getElementById('cgEq'),ec=kpEqCap();
 if(!q.children.length)for(let i=0;i<5;i++){const d=document.createElement('div');d.className='cgslot';q.appendChild(d)}
 [...q.children].forEach((d,i)=>{const id=P.kp.eq[i],op=i<ec;d.className='cgslot'+(!op?' lock':id?' full':' plus');d.innerHTML=id?'<img src="'+ITEMS[id].icon+'" alt=""><i>'+(i+1)+'</i>':'';
  d.onclick=()=>{if(!op){d.classList.remove('shake');void d.offsetWidth;d.classList.add('shake');toast('Ô trang bị công pháp thứ '+(i+1)+' mở khi đạt '+kpSlotReq(i));SFX.play('step');return}openKPPick(i)}});
 const t=document.getElementById('cgTam'),open=P.lv>=1||Object.keys(P.tp.learned).length>0,id=P.tp.main,it=id&&ITEMS[id];
 t.className='cgbig '+(!open?'lock':it?'full':'');t.innerHTML=it?'<img src="'+it.icon+'" alt="">':'';
 document.getElementById('cgNote').innerHTML=it?'<b>'+it.name+'</b><br>'+TP_SN[tpStage(id)]+(P.lv>12&&P.tp.sub&&ITEMS[P.tp.sub]?'<br><small>Phụ tu: '+ITEMS[P.tp.sub].name+'</small>':''):open?'Chạm để chọn tâm pháp':'Mở ở Luyện Khí Tầng 1';
 t.onclick=()=>{if(!open){t.classList.remove('shake');void t.offsetWidth;t.classList.add('shake');toast('Ô Tâm Pháp mở khi đạt Luyện Khí Tầng 1');SFX.play('step');return}openTPPick()};
 document.getElementById('cgCount').textContent=L.length+'/'+kpCap();
}
