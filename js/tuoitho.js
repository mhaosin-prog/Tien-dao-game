// ===== Tuổi thọ =====
// Tuổi bắt đầu 16. Thời gian chỉ trôi khi đang chơi: 1 năm = 20 phút. Mỗi viên linh thạch hấp thụ tốn 6 giờ tuổi.
// Tu luyện công pháp tiêu hao năm tháng (1/2/5/10 năm). Thọ nguyên tối đa theo cảnh giới, tăng mạnh khi qua kỳ.
// Còn dưới 5 năm: Tấn Công/Phòng Thủ/Tốc Độ −10% · dưới 3 năm −25% · dưới 1 năm −40%. Hết thọ: tọa hóa.
const YEAR_SEC=20*60,STONE_YEARS=6/8760;
const LIFE_LK=[102,104,106,112,114,116,122,124,125,128,129,130];   // Luyện Khí tầng 1–12 (Sơ · Trung · Hậu · Đỉnh Phong)
// các cảnh giới sau (khi mở): Trúc Cơ → 300, Kim Đan → 600, Nguyên Anh → 1500, Hóa Thần → 3300 ở Đỉnh Phong
const lifeMax=(lv=P.lv)=>(lv<=0?100:LIFE_LK[Math.min(12,lv)-1])+(typeof tpLifeBonus==='function'?tpLifeBonus():0);   // + tâm pháp (Thanh Mộc VM, Âm Dương)
P.age=16;
const lifeLeft=()=>lifeMax()-P.age;
const agePen=()=>{const r=lifeLeft();return r<1?.4:r<3?.25:r<5?.1:0};
function ageMod(s){const k=agePen();if(!k)return;s.atk=Math.round(s.atk*(1-k));s.atkT=Math.round(s.atkT*(1-k));s.def=Math.round(s.def*(1-k));s.spd=Math.round(s.spd*(1-k))}
{const _bm=buffMod;buffMod=function(s){_bm(s);ageMod(s)}}
let ageBand=-1,ageDead=0;
function addAge(y){P.age+=y;if(P.tox>0&&y>=.5)P.tox=Math.max(0,P.tox-30*y);ageTick(0)}   // bế quan: đan độc tan theo năm tháng
function ageTick(dt){if(!started||ageDead)return;if(dt&&!paused)P.age+=dt/YEAR_SEC;
 const b=agePen();if(b!==ageBand){const was=ageBand;ageBand=b;refreshStats();
  if(was>=0&&b>was)toast(b>=.4?'Thọ nguyên chỉ còn dưới 1 năm! Khí huyết suy kiệt (−40%)':b>=.25?'Thọ nguyên còn dưới 3 năm, cơ thể suy yếu (−25%)':'Thọ nguyên còn dưới 5 năm, chỉ số bắt đầu suy giảm (−10%)')}
 if(lifeLeft()<=0)ageDeath()}
function ageDeath(){ageDead=1;paused=1;SFX.play('crack');
 const d=document.createElement('div');d.id='ageDeath';
 d.innerHTML='<div class="adbox"><h2>Thọ Nguyên Cạn Kiệt</h2><p>Đạo hữu <b>'+(P.name||'')+'</b> đã tọa hóa ở tuổi '+Math.floor(P.age)+', cảnh giới '+realmName()+'.</p><p class="hint">Luân Hồi Chuyển Thế sẽ có ở bản sau.</p><button class="mb pri" id="adGo">Bắt đầu lại</button></div>';
 document.body.appendChild(d);document.getElementById('adGo').onclick=()=>location.reload()}
// ===== Ngộ Tính: khai mở linh căn thì định luôn ngộ tính =====
const NGO=['C','C+','B','B+','A','A+','S','SS','SSS'],NGO_F=[.6,.75,1,1.25,1.6,2,2.6,3.4,4.5],NGO_P=[12,18,30,18,12,6,3,.8,.2];
const NGO_C=['#9a9a9a','#b8b8b8','#8ff0b0','#6fe0a0','#6ab8ff','#4a9cff','#c07aff','#ff9a4a','#ffd84a'];
P.ngo=null;
function rollNgo(){let r=Math.random()*100;for(let i=0;i<9;i++){r-=NGO_P[i];if(r<0)return i}return 2}
// hệ số lĩnh ngộ công pháp: ngộ tính × linh hồn (linh hồn bù tối đa +30%: SS có linh hồn cao vẫn chưa bằng SSS)
const soulF=()=>1+Math.min(.3,(ST.soul||0)/400);
const ngoI=()=>Math.min(8,(P.ngo==null?2:P.ngo)+(typeof tpNgoBonus==='function'?tpNgoBonus():0));   // + tâm pháp (Thanh Tâm, Thái Hư)
const ngoF=()=>NGO_F[ngoI()];
{const _sc=showCard;showCard=function(){_sc();if(RT.res){if(P.ngo==null)P.ngo=rollNgo();const el=document.getElementById('rcSub');
 el.innerHTML=el.textContent+' · Ngộ Tính <b style="color:'+NGO_C[P.ngo]+'">'+NGO[P.ngo]+'</b>'}}}
// luyện đan: kinh nghiệm Luyện Đan Sư nhân theo ngộ tính
{const _pe=profExp;profExp=function(k,n){_pe(k,Math.max(1,Math.round(n*ngoF())))}}
// ===== Công pháp: 5 cảnh giới lĩnh ngộ =====
// Nhập Môn → Tiểu Thành → Trung Thành → Đại Thành → Viên Mãn. Kinh nghiệm cần (Hạ Phẩm) 150 · 400 · 800 · 1500; Trung Phẩm ×1,6; Thượng Phẩm ×2,5.
// Sát thương cộng thêm tuỳ phẩm (Hoàng Giai): Hạ tới +40%, Trung tới +70%, Thượng (tuyệt kỹ) tới +100%; Viên Mãn hồi chiêu −15%. (áp cho cả chưởng/rồng/thương ném/ngục đá bay ra sau khi tung chiêu và cọc gỗ)
// Kinh nghiệm: tu luyện tiêu hao năm tháng (75/năm × ngộ tính × linh hồn) và mỗi lần thi triển +2 × ngộ tính.
const KPM_N=['Nhập Môn','Tiểu Thành','Trung Thành','Đại Thành','Viên Mãn'],KPM_ST=[0,150,400,800,1500],KPM_DMG={h:[1,1.1,1.2,1.3,1.4],t:[1,1.15,1.3,1.5,1.7],g:[1,1.2,1.4,1.7,2]},kpBuf=id=>{const d=ITEMS[id].def;return KPM_DMG[d.ult?'g':d.el&&d.grade?'t':'h']};
const KPM_COL=['#c8c8c8','#8ff0b0','#6ab8ff','#c07aff','#ffd84a'];
const KP_YEAR_EXP=75;
const kpGradeF=d=>d.ult?2.5:d.el&&d.grade?1.6:1;
const kpExpOf=id=>{const v=P.kp.learned[id];return typeof v==='number'?Math.max(0,v-1):0};   // lưu exp+1 (1 = vừa lĩnh ngộ)
const kpNeed=(id,s)=>Math.round(KPM_ST[s]*kpGradeF(ITEMS[id].def));
function kpStage(id){const e=kpExpOf(id);let s=0;while(s<4&&e>=kpNeed(id,s+1))s++;return s}
function kpAddExp(id,n){if(!(id in P.kp.learned))return;const s0=kpStage(id),cap=kpNeed(id,4);P.kp.learned[id]=Math.min(cap,kpExpOf(id)+n)+1;const s1=kpStage(id);
 if(s1>s0){SFX.play('ascend');floats.push({x:P.x,y:P.y-180,t:1.8,s:ITEMS[id].name+' · '+KPM_N[s1],c:KPM_COL[s1]});if(s1===4){banner.s=ITEMS[id].name+' · Viên Mãn';banner.t=3}}}
const kpDmgMul=k=>{const id='kp-'+k;return id in P.kp.learned?kpBuf(id)[kpStage(id)]:1};
// gắn vào sát thương, hồi chiêu và kinh nghiệm khi thi triển
{const _kc=kpCast;kpCast=function(i,man){const id=P.kp.eq[i],had=id&&ITEMS[id].def.k,before=P.ks;const r=_kc(i,man);
  if(id&&P.ks&&P.ks!==before&&P.ks.k===had){kpAddExp(id,2*ngoF());if(kpStage(id)===4&&KCD[had]>0)KCD[had]*=.85}return r}}
// ===== Ô công pháp (bên phải): mở thêm theo cảnh giới =====
// Luyện Khí Hậu Kỳ 1 ô · Trúc Cơ Sơ Kỳ 2 · Trúc Cơ Hậu Kỳ 3 · Kim Đan Sơ Kỳ 4 … (mỗi cảnh giới Sơ Kỳ và Hậu Kỳ +1) · Trúc Cơ Sơ Kỳ +1 · Trúc Cơ Hậu Kỳ +1 · Kim Đan Sơ Kỳ +1 …(mỗi cảnh giới Sơ Kỳ và Hậu Kỳ +1)
const KP_CAP_BASE=0;   // chưa có ô nào trước Luyện Khí Hậu Kỳ
const KP_CAP_STEPS=[[7,'Luyện Khí Hậu Kỳ'],[13,'Trúc Cơ Sơ Kỳ'],[19,'Trúc Cơ Hậu Kỳ'],[25,'Kim Đan Sơ Kỳ'],[31,'Kim Đan Hậu Kỳ'],[37,'Nguyên Anh Sơ Kỳ'],[43,'Nguyên Anh Hậu Kỳ'],[49,'Hóa Thần Sơ Kỳ'],[55,'Hóa Thần Hậu Kỳ']];
const kpCap=()=>100;   // ô công pháp đã học (bên phải): mở hết
const kpEqCap=()=>KP_CAP_BASE+KP_CAP_STEPS.slice(0,5).filter(s=>P.lv>=s[0]).length;   // ô trang bị công pháp: 5 ô, mở ở LK Hậu Kỳ · Trúc Cơ Sơ/Hậu · Kim Đan Sơ/Hậu
const kpSlotReq=i=>i<KP_CAP_BASE?'Luyện Khí Tầng 1':KP_CAP_STEPS[i-KP_CAP_BASE]?KP_CAP_STEPS[i-KP_CAP_BASE][1]:'cảnh giới cao hơn';

// ===== Tu luyện công pháp: tiêu hao năm tháng =====
const kpTrain=document.createElement('div');kpTrain.id='kpTrain';kpTrain.hidden=true;
kpTrain.innerHTML='<div class="ktbox"><div class="ibar"><span class="ibt" id="ktT">🧘 Tu Luyện Công Pháp</span><button class="ix" id="ktX">✕</button></div><div class="ktbody" id="ktB"></div></div>';
document.body.appendChild(kpTrain);
function openKPTrain(id){const it=ITEMS[id],s=kpStage(id),e=kpExpOf(id),full=s>=4,per=Math.round(KP_YEAR_EXP*ngoF()*soulF());
 const nx=full?kpNeed(id,4):kpNeed(id,s+1),pv=full?1:(e-kpNeed(id,s))/(nx-kpNeed(id,s));
 document.getElementById('ktT').textContent='🧘 Tu Luyện · '+it.name;
 document.getElementById('ktB').innerHTML='<div class="kttop"><img src="'+it.icon+'" alt=""><div><b style="color:'+KPM_COL[s]+'">'+KPM_N[s]+'</b><small>Sát thương '+(s?'+'+Math.round((kpBuf(id)[s]-1)*100)+'%':'cơ bản')+(s<4?' · '+KPM_N[s+1]+': +'+Math.round((kpBuf(id)[s+1]-1)*100)+'%':' · hồi chiêu −15%')+'</small>'+
  '<div class="ktbar"><i style="width:'+(pv*100).toFixed(1)+'%"></i><span>'+(full?'Viên Mãn':Math.floor(e)+' / '+nx)+'</span></div></div></div>'+
  '<div class="ktinfo">Ngộ Tính <b style="color:'+NGO_C[ngoI()]+'">'+NGO[ngoI()]+'</b> ×'+String(ngoF()).replace('.',',')+' · Linh Hồn '+ST.soul+' ×'+soulF().toFixed(2).replace('.',',')+' → <b>'+per+' kinh nghiệm / năm</b></div>'+
  '<div class="ktinfo">Tuổi '+Math.floor(P.age)+' / '+lifeMax()+' · còn '+Math.max(0,lifeLeft()).toFixed(1).replace('.',',')+' năm thọ nguyên</div>'+
  (full?'<div class="ktinfo ok">Công pháp đã Viên Mãn.</div>':'<div class="ktyears">'+[1,2,5,10].map(y=>'<button data-y="'+y+'"'+(lifeLeft()<=y?' class="risk"':'')+'><b>'+y+' năm</b><small>+'+per*y+'</small></button>').join('')+'</div>');
 document.getElementById('ktB').querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{const y=+b.dataset.y;
  if(lifeLeft()<=y&&!b.dataset.ok){b.dataset.ok=1;toast('Tu luyện '+y+' năm sẽ cạn thọ nguyên! Bấm lần nữa để xác nhận');return}
  const s0=kpStage(id);kpAddExp(id,per*y);addAge(y);tpOn(null,'train',60*y);SFX.play('absorb');toast('Bế quan '+y+' năm: '+it.name+' +'+per*y+' kinh nghiệm'+(kpStage(id)>s0?' · đạt '+KPM_N[kpStage(id)]:''));
  if(!ageDead)openKPTrain(id);if(typeof renderCong==='function')renderCong()});
 kpTrain.hidden=false}
document.getElementById('ktX').addEventListener('click',()=>{kpTrain.hidden=true});
kpTrain.addEventListener('pointerdown',e=>{if(e.target===kpTrain)kpTrain.hidden=true});
// thêm nút Tu Luyện và cảnh giới lĩnh ngộ vào danh sách công pháp
{const _op=openKPPick;openKPPick=function(slot,only){_op(slot,only);
 document.querySelectorAll('#kpList .tpr').forEach(r=>{const b=r.querySelector('button[data-id]');if(!b)return;const id=b.dataset.id,s=kpStage(id),tpi=r.querySelector('.tpi');
  const tag=document.createElement('small');tag.className='kpm';tag.innerHTML='<b style="color:'+KPM_COL[s]+'">'+KPM_N[s]+'</b> · sát thương '+(s?'+'+Math.round((kpBuf(id)[s]-1)*100)+'%':'cơ bản');tpi.insertBefore(tag,tpi.children[1]);
  const t=document.createElement('button');t.className='kptr';t.textContent='Tu Luyện';t.onclick=e=>{e.stopPropagation();openKPTrain(id)};b.parentNode.insertBefore(t,b)})}}
