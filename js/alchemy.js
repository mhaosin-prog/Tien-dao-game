// Bảng Luyện Đan: mở khi đứng cạnh Đan Lò đã đặt ở Gia Viên.
// 5 ô dược liệu nằm trên 5 đỉnh trận ngũ hành; lò ở giữa là nút luyện (sáng lên khi đủ 5 vị).
// Hai ô hai bên: Chân Hỏa (trái, bấm để xem và nuôi lửa: chanhoa.js), Đá Tỷ Lệ (phải, đang khoá).
const ALC_N=5,ALC_POS=[[.4996,.323],[.598,.452],[.561,.659],[.438,.659],[.401,.452]];   // vị trí đỉnh ngũ giác trên ảnh nền (tỉ lệ)
const alc=document.createElement('div');alc.id='alc';alc.hidden=true;
alc.innerHTML='<div class="alcbox"><div class="alct" id="alcT">⚗️ Luyện Đan</div><button class="ix" id="alcX">✕</button>'+
 ALC_POS.map((p,i)=>'<button class="alcs" data-i="'+i+'" style="left:'+(p[0]*100)+'%;top:'+(p[1]*100)+'%"></button>').join('')+
 '<button class="alclo" id="alcLo" style="left:49.96%;top:49.5%"><img id="alcLoImg" alt=""></button>'+
 '<button class="alcx fire" id="alcFire" style="left:21%;top:52%"><small>Chân Hỏa</small></button>'+
 '<button class="alcx stone" id="alcStone" style="left:79%;top:52%"><small>Đá Tỷ Lệ</small></button>'+
 '<button class="alcdp" id="alcDp"><b>📜 Đan Phương</b><small id="alcDpS">Chưa chọn</small></button>'+
 '<div class="alcmsg" id="alcMsg"></div></div>';
document.body.appendChild(alc);
const herbPick=document.createElement('div');herbPick.id='herbPick';herbPick.hidden=true;
herbPick.innerHTML='<div class="spbox"><div class="ibar"><span class="ibt">🌿 Chọn dược liệu</span><button class="ix" id="hpX">✕</button></div><div class="spgrid" id="hpGrid"></div></div>';
document.body.appendChild(herbPick);
const ALC={f:null,slots:Array(ALC_N).fill(null),sel:null};   // sel: đan phương đang theo (pill.k)
const used=id=>ALC.slots.filter(s=>s===id).length;
function openAlchemy(f){ALC.f=f;ALC.slots=Array(ALC_N).fill(null);const it=ITEMS[f.id];
 document.getElementById('alcT').textContent='⚗️ Luyện Đan · '+it.name;const img=document.getElementById('alcLoImg');img.src=withVer(it.icon);
 alc.hidden=false;renderAlc();if(ST.soul<SOUL_ALC)toast('Linh Hồn '+ST.soul+'/'+SOUL_ALC+': chưa đủ hồn lực luyện đan, tỉ lệ thành đan chỉ 0,1% (Linh Hồn 50 ở Luyện Khí Hậu Kỳ)')}
function renderAlc(){
 alc.querySelectorAll('.alcs').forEach((b,i)=>{const id=ALC.slots[i];b.classList.toggle('full',!!id);
  b.innerHTML=id?'<img src="'+withVer(ITEMS[id].icon)+'" alt="">':'<span class="plus">+</span>';b.title=id?ITEMS[id].name:''});
 renderDpSel();
 const n=ALC.slots.filter(Boolean).length,ready=n===ALC_N;
 document.getElementById('alcLo').classList.toggle('ready',ready);
 document.getElementById('alcMsg').textContent=ready?'Đủ '+ALC_N+' vị · bấm lò để bắt đầu luyện đan':'Bỏ dược liệu vào ô trống ('+n+'/'+ALC_N+')';
}
alc.querySelectorAll('.alcs').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i;if(!mini.hidden)return;
 if(ALC.slots[i]){ALC.slots[i]=null;renderAlc();SFX.play('step');return}   // bấm ô đã có: lấy dược liệu ra
 const need=dpNeed(1),own=INV.filter(e=>ITEMS[e.id]&&ITEMS[e.id].cat==='lieu'&&e.n-used(e.id)>0).map(e=>ITEMS[e.id]),G=document.getElementById('hpGrid');
 own.sort((a,b)=>(need[hGoc(b.id)]?1:0)-(need[hGoc(a.id)]?1:0)||(hGoc(a.id)===hGoc(b.id)?tdTuoi(a.id)-tdTuoi(b.id):0));   // vị trong đan phương lên đầu
 const miss=Object.keys(need).filter(id=>{const p=ITEMS['dan-'+ALC.sel],A=p.alt&&p.alt.includes(id)?p.alt:[id];return !own.some(it=>A.includes(hGoc(it.id)))});   // vị đan phương cần nhưng nhẫn không có
 G.innerHTML=(ALC.sel?'<div class="hpsel">📜 '+ITEMS['dan-'+ALC.sel].name+': vị phát sáng là vị cần bỏ vào'+(dpN(ALC.sel)<5?' · còn '+(5-dpN(ALC.sel))+' vị "???" phải tự dò':'')+'</div>':'')+
  (own.length||miss.length?own.map(it=>'<button class="spit'+(need[hGoc(it.id)]?' glow':'')+'" data-id="'+it.id+'"><img src="'+withVer(it.icon)+'" alt=""><i>'+(invN(it.id)-used(it.id))+'</i><b>'+it.name+'</b><small>'+(need[hGoc(it.id)]?'✦ '+(tdTuoi(it.id)?TD_N[tdTuoi(it.id)]:'Đan phương'):it.grade)+'</small></button>').join('')+
   miss.map(id=>'<div class="spit miss"><img src="'+withVer(ITEMS[id].icon)+'" alt=""><b>'+ITEMS[id].name+'</b><small>Thiếu · '+(ITEMS[id].grade==='Nhất Phẩm'?'Dược Lão':'Hoang Dã')+'</small></div>').join('')
  :'<div class="tpempty">Không còn dược liệu nào trong Nhẫn Trữ Vật.<br>Hái ở Hoang Dã, trồng ở ruộng Gia Viên hoặc mua ở Dược Lão.</div>');
 herbPick.dataset.i=i;herbPick.hidden=false}));
herbPick.addEventListener('click',e=>{const b=e.target.closest('.spit');if(!b)return;ALC.slots[+herbPick.dataset.i]=b.dataset.id;herbPick.hidden=true;SFX.play('absorb');renderAlc();toast('Bỏ vào lò: '+ITEMS[b.dataset.id].name)});
document.getElementById('hpX').addEventListener('click',()=>{herbPick.hidden=true});
herbPick.addEventListener('pointerdown',e=>{if(e.target===herbPick)herbPick.hidden=true});
document.getElementById('alcX').addEventListener('click',()=>{if(!MG.busy)alc.hidden=true});
alc.addEventListener('pointerdown',e=>{if(e.target===alc&&mini.hidden)alc.hidden=true});
document.getElementById('alcFire').addEventListener('click',()=>{if(mini.hidden)hpMo()});
['alcStone'].forEach(id=>document.getElementById(id).addEventListener('click',e=>{const b=e.currentTarget;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');
 toast('Đá Tỷ Lệ chưa mở');SFX.play('step')}));
// ===== chọn đan phương trong lò =====
// vị đan phương (đã biết) còn thiếu trong lò: {id: số lượng}
function dpNeed(thay){const o={};if(!ALC.sel)return o;const p=ITEMS['dan-'+ALC.sel];
 dpKnown(ALC.sel).forEach(i=>{const h=p.recipe[i];o[h]=(o[h]||0)+1});for(let s of ALC.slots){if(s)s=hGoc(s);if(s&&p.alt&&p.alt[1]===s)s=p.alt[0];if(s&&o[s]){o[s]--;if(!o[s])delete o[s]}}if(thay&&p.alt&&o[p.alt[0]])o[p.alt[1]]=o[p.alt[0]];return o}   // thay: kể cả vị thay thế được
function renderDpSel(){const s=document.getElementById('alcDpS'),b=document.getElementById('alcDp');
 if(!ALC.sel){s.textContent='Chưa chọn';b.classList.remove('on');return}
 const n=dpN(ALC.sel),put=ALC.sel&&5-Object.values(dpNeed()).reduce((a,v)=>a+v,0)-(5-n);
 s.textContent=ITEMS['dan-'+ALC.sel].name+' · '+DP_LV[n][0]+' '+DP_LV[n][1]+'%'+' · đã bỏ '+put+'/'+n+' vị';b.classList.add('on')}
const dpPick=document.createElement('div');dpPick.id='dpPick';dpPick.hidden=true;
dpPick.innerHTML='<div class="spbox"><div class="ibar"><button class="ix" id="dppBk" hidden>‹</button><span class="ibt" id="dppT">📜 Chọn đan phương</span><button class="ix" id="dppX">✕</button></div><div class="dpbody" id="dppB"></div></div>';
document.body.appendChild(dpPick);
const dpp=id=>document.getElementById(id);
function dpPickList(){const ks=PILLS.filter(p=>p.recipe&&dpN(p.k)>=2);dpp('dppT').textContent='📜 Chọn đan phương';dpp('dppBk').hidden=true;
 dpp('dppB').innerHTML=ks.length?'<div class="kygrid">'+ks.map(p=>{const n=dpN(p.k);return '<button class="kyc '+(n>=5?'full':'part')+(ALC.sel===p.k?' sel':'')+'" data-k="'+p.k+'"><img src="'+withVer(p.icon)+'" alt=""><b>'+p.name+'</b><small>'+DP_LV[n][0]+' '+DP_LV[n][1]+'%</small></button>'}).join('')+'</div>'+
  (ALC.sel?'<button class="dpgo ghost" id="dppNone">Bỏ chọn đan phương</button>':'')
  :'<div class="tpempty">Từ Điển Đan Phương chưa có đan phương nào.<br>Mua Tàn Phương ở Thương Nhân rồi mở xem trong Nhẫn Trữ Vật.</div>';
 dpp('dppB').querySelectorAll('.kyc').forEach(b=>b.onclick=()=>dpPickOne(b.dataset.k));
 if(dpp('dppNone'))dpp('dppNone').onclick=()=>{ALC.sel=null;dpPick.hidden=true;renderAlc()};
 dpPick.hidden=false}
function dpPickOne(k){const p=ITEMS['dan-'+k],kn=dpKnown(k),n=kn.length;dpp('dppT').textContent='📜 '+p.name+' · '+DP_LV[n][0]+' '+DP_LV[n][1]+'%';dpp('dppBk').hidden=false;
 dpp('dppB').innerHTML='<div class="dptop"><img src="'+withVer(p.icon)+'" alt=""><div><b>'+p.name+'</b><small>'+p.main[0]+': '+p.main[1]+'</small><small>Hỏa hầu: <b class="dph">'+heatName(heatBand(p)[0])+'</b></small></div></div><ol class="dplist">'+
  p.recipe.map((h,i)=>kn.includes(i)?'<li><img src="'+withVer(ITEMS[h].icon)+'" alt=""><span>'+hTen(p,h)+'</span><i>'+(hCo(p,h)?'Có '+hCo(p,h):'Chưa có')+'</i></li>':'<li class="unk"><span>???</span></li>').join('')+'</ol>'+
  (n<5?'<div class="dpnote">Đan phương chưa đủ: '+(5-n)+' vị "???" phải tự chọn. Đoán đúng và luyện thành sẽ ngộ ra Hoàn Mỹ.</div>':'')+
  '<button class="dpgo" id="dppOk">✔ Dùng đan phương này</button>';
 dpp('dppOk').onclick=()=>{ALC.sel=k;dpPick.hidden=true;SFX.play('perfect');renderAlc();toast('Theo đan phương '+p.name+': bấm dấu + để bỏ dược liệu')}}
dpp('alcDp').addEventListener('click',()=>{if(!mini.hidden)return;dpPickList()});
dpp('dppX').addEventListener('click',()=>{dpPick.hidden=true});dpp('dppBk').addEventListener('click',dpPickList);
dpPick.addEventListener('pointerdown',e=>{if(e.target===dpPick)dpPick.hidden=true});
// ===== luyện đan: 3 bước =====
// 1. Chọn lửa + chỉnh nhiệt: vạch chạy trên thanh nhiệt (trên Lửa Yếu → dưới Cực Cao), bấm Dừng trong khung của đan.
//    Phàm Hỏa (lửa đan lò): lúc nhanh lúc chậm · Khí Hỏa (Hỏa linh căn, Luyện Khí tầng 7): đều nhưng nhanh · Chân Hỏa: chậm, lệch xa cũng không nổ lò. Lửa tốt cộng thêm tỷ lệ thành đan và phẩm chất (LUA_CB, CHAN_CB ở chanhoa.js), không bậc nào bắt buộc.
//    Trúng khung ×1 · lệch nhẹ ×0,6 · lệch xa: nổ lò, mất dược liệu. Dược liệu bị trừ khi chốt nhiệt.
// 2. Tinh luyện: vòng tròn co lại rồi phóng to, bấm để chốt độ tinh hoa 1–99% (tâm là 100). Vòng nhanh hay chậm tùy Linh Hồn so với phẩm dược liệu cao nhất trong lò (dlNhip).
// 3. Đan thành: tỉ lệ = tinh hoa × hệ số đan phương (Tàn ,6 · Bán ,75 · Đại ,9 · Hoàn Mỹ 1) × hệ số nhiệt + phần cộng của lửa. Tinh hoa ≥ 90% thêm 1 viên.
// Phẩm dược liệu ngang một cảnh giới linh hồn: [mới dùng được, làm chủ hoàn toàn]. Làm chủ được Nhất Phẩm khi hồn đạt Trúc Cơ, Nhị Phẩm khi đạt Kim Đan, Tam Phẩm khi đạt Nguyên Anh (hai mốc sau tạm đặt).
const DL_HON={1:[50,110],2:[110,260],3:[260,600]},DL_T0=.8,DL_T1=4;
const dlPh=slots=>Math.max(1,...slots.map(s=>s?{'Nhị Phẩm':2,'Tam Phẩm':3}[ITEMS[s].grade]||1:1));
const dlChu=(g,L=ST.soul)=>(L-DL_HON[g][0])/(DL_HON[g][1]-DL_HON[g][0]);   // 0: vừa đủ dùng · 1: làm chủ
const dlNhip=(g,L)=>{const T0=g===1?1.2:DL_T0;return Math.max(.5,T0*Math.pow(DL_T1/T0,Math.min(1,dlChu(g,L))))};   // giây cho một lần co rồi phóng của vòng
// ===== phẩm chất: các yếu tố chỉ tăng cơ hội, vẫn cần may mắn =====
// Thượng: tinh hoa ≥ 80. Hoàn Mỹ: tinh hoa ≥ 95, trúng nhiệt, đan phương đủ 5 vị. Dược liệu già cộng thêm (tuoi-duoc.js). Lửa cộng thêm: luaCong(f).
function dlPham(g,ess,heat,dp,lo,slots,f){const h=Math.max(0,Math.min(1,dlChu(g))),l=Math.max(0,Math.min(3,lo-g)),s=(P.prof&&P.prof.dan&&P.prof.dan.star)||0,lua=luaCong(f),tuoi=tdCong(slots||[]);
 const th=ess<80?0:15+10*h+(ess-80)*.5+2*l+2*s+lua[1]+tuoi.th,hm=ess<95||heat!==1||dp<5?0:1+5*h+(ess-95)*.5+l+s+lua[2]+tuoi.hm;
 return {th:Math.round(th*10)/10,hm:Math.round(hm*10)/10}}
const dlRa=(q,ess)=>{const r=Math.random()*100;return r<q.hm?3:r<q.hm+q.th?2:ess>=50?1:0};
const HEAT_LB=['Lửa Yếu','Lửa Vừa','Lửa Mạnh','Lửa Cao','Cực Cao'];
const HEAT_G={'Pháp khiếu':[.6,.13],'Linh hồn':[.36,.13],'Tịnh hóa':[.5,.14],'Trân phẩm':[.76,.11],'Hồi phục':[.3,.16],'Tu luyện':[.5,.14],'Chiến đấu':[.68,.14],'Luyện tập':[.42,.15]};
const hash=str=>{let h=7;for(const c of str)h=(h*31+c.charCodeAt(0))>>>0;return h};
function heatBand(p,key){if(!p){const h=hash(key);return [.2+(h%60)/100,.14]}   // tổ hợp lạ: khung giả, không lộ đúng sai
 if(p.k==='tay-tuy'||p.k==='tay-linh')return [.86,.09];const g=HEAT_G[p.grp]||[.5,.14];return [g[0]+((hash(p.k)%11)-5)/100,g[1]]}
const heatName=c=>HEAT_LB[Math.min(4,Math.round(c*4))];
const DP_F={2:.6,3:.75,4:.9,5:1};
const fireLinh=()=>rootHas('hoa')&&P.lv>=7,fireDiem=()=>!!P.hoa;
const mini=document.createElement('div');mini.className='alcmini';mini.hidden=true;alc.querySelector('.alcbox').appendChild(mini);
const MG={};let mgRaf=0;
const fitCv=cv=>{const r=cv.parentElement,h=mini.clientHeight-mini.querySelector('.mgt').offsetHeight-22;cv.style.height=Math.max(80,h)+'px';r.style.height=Math.max(80,h)+'px'};
function mgStop(){cancelAnimationFrame(mgRaf);mgRaf=0}
function mgClose(){if(MG.busy)return;mgStop();if(MG.paid&&!MG.done)toast('Bỏ dở lò đan, dược liệu đã hỏng');Object.keys(MG).forEach(k=>delete MG[k]);mini.hidden=true;ALC.slots=Array(ALC_N).fill(null);renderAlc()}
document.getElementById('alcLo').addEventListener('click',()=>{if(!mini.hidden)return;const n=ALC.slots.filter(Boolean).length;
 if(n<ALC_N){toast('Cần đủ '+ALC_N+' vị dược liệu');return}
 {const c=d2Cam(ALC.slots);if(c){toast(c);return}}
 const need={};for(const s of ALC.slots)need[s]=(need[s]||0)+1;for(const id in need)if(invN(id)<need[id]){toast('Không đủ '+ITEMS[id].name+' trong nhẫn');return}
 Object.assign(MG,{need,brew:[...ALC.slots],p:dpMatch(ALC.slots)});MG.band=(!MG.p&&ALC.sel)?heatBand(ITEMS['dan-'+ALC.sel]):heatBand(MG.p,[...ALC.slots].sort().join());stageFire()});
function stageFire(){const L=fireLinh(),D=fireDiem(),C=f=>'thành đan +'+String(luaCong(f)[0]).replace('.',',')+'%';
 mini.innerHTML='<div class="mgt">① Chọn lửa</div><div class="mgfires">'+
  '<button class="mgf" data-f="lo"><b>🔥 Phàm Hỏa</b><small>Lửa của đan lò · lúc nhanh lúc chậm</small></button>'+
  '<button class="mgf'+(L?'':' lock')+'" data-f="linh"><b>🔥 Khí Hỏa</b><small>'+(L?'Đều nhưng nhanh · '+C('linh'):'🔒 Cần Hỏa linh căn · Luyện Khí tầng 7')+'</small></button>'+
  '<button class="mgf'+(D?'':' lock')+'" data-f="diem"><b>🔥 '+(D?CHD[P.hoa.k].n:'Chân Hỏa')+'</b><small>'+(D?'Chậm và đều, không nổ lò · '+C('diem'):'🔒 Chưa thu phục Chân Hỏa nào')+'</small></button></div>'+
  '<button class="mgcancel">Hủy</button>';mini.hidden=false;
 mini.querySelectorAll('.mgf').forEach(b=>b.onclick=()=>{if(b.classList.contains('lock')){toast(b.querySelector('small').textContent.replace('🔒 ',''));return}stageHeat(b.dataset.f)});
 mini.querySelector('.mgcancel').onclick=mgClose}
function stageHeat(f){MG.fire=f;
 mini.innerHTML='<div class="mgt">② Chỉnh nhiệt · '+LUA_N[f]+'</div><div class="mgrow"><canvas class="mgc" width="160" height="300"></canvas><div class="mgside"><div class="mghint">Dừng vạch trong khung sáng<br><b>'+heatName(MG.band[0])+'</b></div><button class="mggo">Dừng</button></div></div>';
 const cv=mini.querySelector('canvas'),g=cv.getContext('2d');fitCv(cv);let y=0,dir=1,t=0,last=performance.now();
 const spd=()=>f==='diem'?.42:f==='linh'?1.25:Math.max(.3,.95*(1+.75*Math.sin(t*2.3)+.4*Math.sin(t*5.7+1)));
 const draw=()=>{const H=300,T=12,B=288,bh=B-T,[c,w]=MG.band;g.clearRect(0,0,160,H);
  const gr=g.createLinearGradient(0,T,0,B);gr.addColorStop(0,'#3a6bd0');gr.addColorStop(.3,'#e0b23a');gr.addColorStop(.6,'#ef7a2a');gr.addColorStop(1,'#e02a2a');
  g.fillStyle=gr;g.globalAlpha=.55;g.fillRect(62,T,36,bh);g.globalAlpha=1;
  g.fillStyle='rgba(255,240,180,.22)';g.fillRect(56,T+(c-w/2-.07)*bh,48,(w+.14)*bh);
  g.fillStyle='rgba(140,255,170,.55)';g.fillRect(56,T+(c-w/2)*bh,48,w*bh);g.strokeStyle='#8ff0b0';g.lineWidth=2;g.strokeRect(56,T+(c-w/2)*bh,48,w*bh);
  g.font='bold 11px system-ui';g.textAlign='right';g.fillStyle='#ffe2a0';HEAT_LB.forEach((l,i)=>g.fillText(l,52,T+bh*i/4+4));
  g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;g.strokeRect(62,T,36,bh);
  const yy=T+y*bh;g.fillStyle='#fff';g.fillRect(52,yy-2,56,4);g.beginPath();g.moveTo(110,yy);g.lineTo(122,yy-7);g.lineTo(122,yy+7);g.fill()};
 const loop=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;y+=dir*spd()*dt;if(y>1){y=1;dir=-1}if(y<0){y=0;dir=1}MG.y=y;draw();mgRaf=requestAnimationFrame(loop)};mgRaf=requestAnimationFrame(loop);
 dlBam(()=>{mgStop();draw();for(const id in MG.need)invTake(id,MG.need[id]);MG.paid=1;charPanel.refresh();
  const d=Math.abs(y-MG.band[0])-MG.band[1]/2;MG.heat=d<=0?1:d<=.07||f==='diem'?.6:0;
  if(!MG.heat){MG.done=1;profExp('dan',1);SFX.play('hitH');spark(ALC.f.x,ALC.f.y-60,'#ff6a2a',14,110,.7,40);
   mini.querySelector('.mgside').innerHTML='<div class="mgres bad">💥 Nổ lò!<br><small>Hỏa hầu lệch quá xa, dược liệu hóa tro.</small></div><button class="mggo">Đóng</button>';mini.querySelector('.mggo').onclick=mgClose;return}
  SFX.play(MG.heat===1?'perfect':'step');mini.querySelector('.mgside').innerHTML='<div class="mgres '+(MG.heat===1?'ok':'mid')+'">'+(MG.heat===1?'Hỏa hầu vừa vặn':'Hỏa hầu hơi lệch')+'<br><small>Hệ số nhiệt ×'+String(MG.heat).replace('.',',')+'</small></div><button class="mggo">Tinh luyện ›</button>';
  mini.querySelector('.mggo').onclick=stageRefine})}
function stageRefine(){const gp=MG.g=dlPh(MG.brew),chu=dlChu(gp),T=dlNhip(gp)*(typeof tpVM==='function'&&tpVM('thai-hu')?1.5:1);
 mini.innerHTML='<div class="mgt">③ Tinh luyện dược liệu '+['','Nhất','Nhị','Tam'][gp]+' Phẩm · Linh Hồn '+ST.soul+'</div><div class="mgrow"><canvas class="mgc ring" width="300" height="300"></canvas><div class="mgside"><div class="mghint">Bấm khi vòng sáng<br>thu nhỏ sát tâm<br><b>'+(chu<0?'Vượt quá hồn lực':chu<.35?'Rất khó khống chế':chu<.75?'Khá khó':chu<1?'Vững tay':'Làm chủ hoàn toàn')+'</b></div><button class="mggo">Tinh Luyện</button></div></div>';
 const cv=mini.querySelector('canvas'),g=cv.getContext('2d');fitCv(cv);const R0=12,R1=138,C=150;let t=0,last=performance.now(),r=R1;
 const pct=()=>Math.max(1,Math.min(99,Math.round(100*(1-(r-R0)/(R1-R0)))));
 const draw=()=>{g.clearRect(0,0,300,300);
  [[0,'rgba(140,140,140,.12)'],[25,'rgba(90,160,255,.12)'],[50,'rgba(160,110,255,.14)'],[75,'rgba(255,200,90,.18)']].forEach(([p0,col])=>{g.beginPath();g.arc(C,C,R0+(R1-R0)*(1-p0/100),0,7);g.fillStyle=col;g.fill()});
  g.font='bold 11px system-ui';g.textAlign='center';g.fillStyle='rgba(255,226,160,.85)';
  for(const p0 of [0,25,50,75]){const rr=R0+(R1-R0)*(1-p0/100);g.beginPath();g.arc(C,C,rr,0,7);g.strokeStyle='rgba(255,226,160,.55)';g.lineWidth=1;g.stroke();g.fillText(p0+'%',C,C-rr+13)}
  g.beginPath();g.arc(C,C,R0,0,7);g.fillStyle='#ffe08a';g.fill();g.fillStyle='#3a2a0a';g.font='bold 9px system-ui';g.fillText('100',C,C+3);
  g.beginPath();g.arc(C,C,r,0,7);g.strokeStyle='#bff7ff';g.lineWidth=4;g.shadowColor='#7fe8ff';g.shadowBlur=10;g.stroke();g.shadowBlur=0};
 const loop=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;r=R0+(R1-R0)*Math.abs(1-2*((t/T)%1));draw();mgRaf=requestAnimationFrame(loop)};mgRaf=requestAnimationFrame(loop);
 dlBam(()=>{mgStop();draw();MG.ess=Math.min(99,pct()+(typeof tpEssBonus==='function'?tpEssBonus():0));SFX.play(MG.ess>=80?'perfect':'absorb');stageResult()})}
// chốt ngay lúc chạm xuống, không đợi nhấc tay: vòng chạy nhanh thì chậm một nhịp là lệch
function dlBam(f){const b=mini.querySelector('.mggo');let x=0;const go=e=>{e.preventDefault();e.stopPropagation();if(x)return;x=1;if(e.type==='pointerdown')eatClick();f()};b.addEventListener('pointerdown',go);b.addEventListener('click',go)}
// không có đan phương vẫn luyện được (mò mẫm / hỏi người khác): hệ số ×0,3, thành công → ngộ ra Hoàn Mỹ.
// Bảng tổng kết hiện hệ số theo đan phương đang chọn, không theo tổ hợp thật, để không lộ tổ hợp đúng hay sai trước khi khai lò.
const DP_NONE=.3;
function stageResult(){const p=MG.p,n=p?dpN(p.k):0,rf=n>=2?DP_F[Math.min(5,n)]:DP_NONE,lua=luaCong(MG.fire),them=r=>Math.min(99,Math.round(r)+lua[0]),rate=ST.soul<SOUL_ALC?0.1:them(MG.ess*rf*MG.heat);
 const weak=ST.soul<SOUL_ALC;   // linh hồn dưới 50: hồn lực không khống chế nổi lò đan, tỉ lệ chỉ 0,1%
 const sn=ALC.sel?dpN(ALC.sel):0,sf=sn>=2?DP_F[Math.min(5,sn)]:DP_NONE,shown=weak?0.1:them(MG.ess*sf*MG.heat);
 const tier=MG.ess>=95?'Gần như thuần khiết':MG.ess>=80?'Tinh thuần':MG.ess>=50?'Còn tạp chất':'Nhiều tạp chất',lo0=ITEMS[ALC.f.id].lo||1,Q=dlPham(MG.g,MG.ess,MG.heat,sn,lo0,MG.brew,MG.fire),gia=MG.brew.filter(s=>tdTuoi(s)).length,so=v=>String(v).replace('.',',')+'%';   // cơ hội hiện ra tính theo đan phương đang chọn, không lộ tổ hợp thật
 mini.innerHTML='<div class="mgt">④ Đan thành</div><div class="mgsum">'+
  '<div><span>Tinh hoa</span><b>'+MG.ess+'% <small>'+tier+'</small></b></div>'+
  '<div><span>Hỏa hầu</span><b>×'+String(MG.heat).replace('.',',')+'</b></div>'+
  '<div><span>Đan phương</span><b>'+(sn>=2?'×'+String(sf).replace('.',',')+' <small>'+DP_LV[Math.min(5,sn)][0]+'</small>':'×0,3 <small>Không có · mò mẫm</small>')+'</b></div>'+
  (lua[0]?'<div><span>'+LUA_N[MG.fire]+'</span><b>+'+so(lua[0])+' <small>Thượng +'+so(lua[1])+' · Hoàn Mỹ +'+so(lua[2])+'</small></b></div>':'')+
  (gia?'<div><span>Dược liệu già</span><b>'+gia+' vị <small>Thượng +'+so(Math.round(tdCong(MG.brew).th*10)/10)+' · Hoàn Mỹ +'+so(Math.round(tdCong(MG.brew).hm*10)/10)+'</small></b></div>':'')+
  '<div class="tot"><span>Tỉ lệ thành đan</span><b>'+String(shown).replace('.',',')+'%'+'</b></div>'+'<div><span>Nếu thành đan</span><b><i style="color:'+PQ_COL[2]+'">Thượng '+so(Q.th)+'</i> · <i style="color:'+PQ_COL[3]+'">Hoàn Mỹ '+so(Q.hm)+'</i></b></div>'+(weak?'<div class="warn">Linh Hồn '+ST.soul+'/'+SOUL_ALC+': hồn lực chưa đủ khống chế lò đan (cần Luyện Khí Hậu Kỳ)</div>':'')+'</div><button class="mggo">⚗️ Khai Lò</button>';
 mini.querySelector('.mggo').onclick=e=>{e.currentTarget.disabled=true;MG.busy=1;document.getElementById('alcLo').classList.add('busy');SFX.play('ascend');   // đang khai lò: chưa cho đóng
  setTimeout(()=>{document.getElementById('alcLo').classList.remove('busy');MG.busy=0;MG.done=1;
   const lo=ITEMS[ALC.f.id].lo||1;let msg,ok=false;
   if(!p)msg='Dược tính xung khắc, tổ hợp này không thành đan. Dược liệu hoá tro.';
   else if(Math.random()*100<rate){ok=true;const k=p.grp==='Trân phẩm'?1:1+(MG.ess>=90?1:0)+(lo>=2&&Math.random()<.3?1:0),q=dlRa(dlPham(MG.g,MG.ess,MG.heat,n,lo,MG.brew,MG.fire),MG.ess);danDem(p,q,k);if(q>=2)P.brewTh=(P.brewTh||0)+1;MG.q=q;invPut(pqId(p.id,q),k);P.brewOk=(P.brewOk||0)+1;nqSu('dan');P.brewBest=Math.max(P.brewBest==null?-1:P.brewBest,q);msg='Thành đan! Nhận '+k+' '+p.name+' · '+PQ_N[q]+'.';if(dpEnlighten(p))msg+=' ✦ Ngộ đạo: '+p.name+' thành Hoàn Mỹ Đan Phương!'}
   else msg=p.name+' luyện thất bại (tỉ lệ '+rate+'%).';
   tpOn(null,'brew',40);profExp('dan',(ok?12+(MG.ess>=90?6:0)+[0,0,6,15][MG.q||0]:4)*(p&&p.q2?2:1));SFX.play(ok?'perfect':'hitH');spark(ALC.f.x,ALC.f.y-60,ok?'#ffe08a':'#888',ok?16:8,90,.8,40);charPanel.refresh();
   mini.innerHTML='<div class="mgres big '+(ok?'ok':'bad')+'">'+(ok?'✦ Đan thành ✦<br><b style="color:'+PQ_COL[MG.q]+'">'+PQ_N[MG.q]+'</b>':'Luyện đan thất bại')+'<br><small>'+msg+'</small></div><button class="mggo">Đóng</button>';mini.querySelector('.mggo').onclick=mgClose},1300)}}
function updateAlchemy(){}
const _alcX=document.getElementById('alcX');_alcX.addEventListener('click',()=>{if(!mini.hidden)mgClose()},true);
