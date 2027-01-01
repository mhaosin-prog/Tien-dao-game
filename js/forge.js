// Lò Rèn: mua ở Thợ Rèn, đặt ở Gia Viên (như Đan Lò). Luyện Khí Tầng 4 trở lên mới rèn được.
// Rèn 3 bước: ① Nung (giữ Thổi Bễ đưa nhiệt vào vùng vàng trắng, giữ đủ 2,5 giây) · ② Rèn (5 nhịp búa) · ③ Tôi (nhúng nước lúc phôi đỏ anh đào).
// Điểm rèn = Nung 30 + Rèn 50 (Hoàn Hảo 10 · Tốt 6 · Hụt 0) + Tôi 20.
// Khí Đồ theo từng món (24 món), ghép từ Tàn Đồ: mỗi mảnh 25%. Hệ số tỉ lệ: chưa có ×0,3 · 25% ×0,6 · 50% ×0,75 · 75% ×0,9 · Hoàn Mỹ ×1.
// Khí Đồ còn giới hạn phẩm cao nhất: dưới 50% chỉ ra Hạ · 50% tới Trung · 75% tới Thượng · Hoàn Mỹ mới có thể ra Cực.
// Tỉ lệ thành = Điểm × hệ số Khí Đồ × Linh Hồn (thiếu: ×(LH/yêu cầu)²; dư: +1% mỗi điểm, tối đa +15%) + 3% mỗi sao Luyện Khí Sư; kẹp 5–95%.
// Thành công → tung phẩm: phẩm trần = thấp hơn giữa (phẩm theo điểm, phẩm Khí Đồ cho phép); từ Hạ lên Trung 90% · lên Thượng 60% · lên Cực 40%, dừng ở trần.
// Phẩm theo điểm: < 55 Hạ · ≥ 55 Trung · ≥ 82 + 3 nhịp Hoàn Hảo Thượng · ≥ 96 + đủ 5 nhịp Hoàn Hảo + Nung ≥ 27 + Tôi 20 + đủ Linh Hồn → Cực.
// Ngộ Tính mở rộng vùng Hoàn Hảo của nhịp búa: C ×1 → SSS ×1,5.
// Thất bại: mất hết nguyên liệu, trả lại 50% quặng (sắt, đồng, linh thạch khoáng) và 1/3 Huyết Tinh Thạch, nguyên liệu hiếm.
ITEMS['lo-ren']={id:'lo-ren',name:'Lò Rèn',cat:'trang',type:'Lò Rèn',grp:'Lò Rèn',grade:'Nhất Phẩm',icon:'assets/forge/lo-ren.png',forge:1,price:400,sell:120,
 main:['Rèn','Lang Bì · ba bộ Trúc Cơ'],sub:[['Đặt ở','Gia Viên'],['Yêu cầu','Luyện Khí Tầng 4']],sec2:'✦ Thông tin',use:1,useTxt:'📦 Lấy Ra',
 desc:'Lò rèn đá tròn có ống khói, đe sắt đặt trên gốc cây, bễ da và thùng nước tôi. Ở Gia Viên bấm "Lấy Ra" để đặt lò, lại gần bấm ⚒️ Rèn.'};
const FG_SETS=['lang','hac','huyet','loan'],FG_P=['ao','quan','giay','gang','kiem','thuong'];
const FG_REQ={lang:26,hac:110,huyet:110,loan:110},FG_LKN={lang:4},FG_T={lang:1.3,hac:.95,huyet:.95,loan:.95};   // Linh Hồn yêu cầu, tầng tương ứng, thời gian vòng búa
const FG_MAT={   // Lang Bì: áo quần tốn da và quặng, giày găng cần đồ nhẹ, binh khí cần nanh
 lang:{ao:{'da-soi':6,'vay-xa':3,'nanh-soi':2,'quang-dong':4},quan:{'da-soi':5,'vay-xa':2,'nanh-soi':1,'quang-dong':3},
  giay:{'da-soi':4,'long-vuon':2,'nanh-soi':1,'quang-dong':2},gang:{'da-soi':3,'long-vuon':2,'nanh-soi':2,'quang-dong':3},
  kiem:{'nanh-soi':4,'quang-sat':6,'quang-dong':2,'noc-xa':1},thuong:{'nanh-soi':4,'quang-sat':7,'long-vuon':2,'da-trao':1}}};
// Đồ Trúc Cơ: ba nguyên liệu yêu thú riêng từng bộ [loại 1, 2, 3, đồ quý], số lượng theo món [loại 1, loại 2, loại 3, Huyền Thiết, Yêu Đan Nhị Giai, đồ quý]
const FG_TC={hac:['ban-thach-phien','ban-son-cot','bang-thiem-bi','mac-lan'],huyet:['nguyet-lang-bi','cu-nha','tu-dien-giac','huyet-tinh'],loan:['quy-mau-ti','kim-duc-vu','duoi-huyen-ho','thanh-phong-ngoc']},
 FG_TCN={ao:[5,2,0,10,2,1],quan:[4,2,0,8,2,1],giay:[2,0,3,6,1,1],gang:[2,3,0,6,1,1],kiem:[0,4,3,12,3,2],thuong:[0,4,3,12,3,2]};
for(const s in FG_TC){FG_MAT[s]={};for(const p of FG_P){const [a,b,c,h,y,q]=FG_TCN[p],[A,B_,C,Q]=FG_TC[s],m=FG_MAT[s][p]={};if(a)m[A]=a;if(b)m[B_]=b;if(c)m[C]=c;m['huyen-thiet']=h;m['yeu-dan-2']=y;m[Q]=q;if(GSLOT[p]===2)m['bich-xa-dam']=1}}
const FG_ORE={'huyen-thiet':1,'quang-sat':1,'quang-dong':1,'linh-khoang':1};
const fgBack=(id,n)=>FG_ORE[id]?Math.floor(n/2):ITEMS[id].grade==='Nhị Giai'?Math.round(n/3):0;   // rèn hỏng: quặng lại 1/2, Huyết Tinh và nguyên liệu hiếm lại 1/3
const fgMat=(s,p)=>{const m=Object.assign({},FG_MAT[s][p]);if(m['bich-xa-dam']&&invN('bich-xa-dam')<1&&invN('xich-viem-tam')>0){delete m['bich-xa-dam'];m['xich-viem-tam']=1}return m};   // tôi lưỡi: Bích Xà Linh Đảm hoặc Xích Viêm Hỏa Tâm, có cái nào dùng cái đó
const matTxt=m=>Object.keys(m).map(id=>m[id]+' '+(ITEMS[id]?ITEMS[id].name:id)+(id==='bich-xa-dam'?' (hoặc Xích Viêm Hỏa Tâm)':'')).join(', ');
// ===== Khí Đồ theo món, ghép từ Tàn Đồ =====
P.kdk={};   // số mảnh đã ghép: 'lang-ao' → 0..4
const KD_LV=[['Chưa có',0],['Tàn Đồ',25],['Bán Đồ',50],['Đại Đồ',75],['Hoàn Mỹ',100]],KD_F=[.3,.6,.75,.9,1],KD_CAP=[0,0,1,2,3],QSTEP=[.9,.6,.4];
const kdN=(s,p)=>s==='phk'?4:P.kdk[s+'-'+p]||0,kdHM=()=>Object.values(P.kdk).filter(n=>n>=4).length;
const KDT_PRICE={lang:40,hac:0,huyet:0,loan:0};
for(const s of FG_SETS){const S=GSETS.find(x=>x.k===s),drop=s!=='lang';for(const p of FG_P){const id='kdt-'+s+'-'+p;
 ITEMS[id]={id,name:'Tàn Đồ · '+S.pn[p],cat:'phuong',type:'Khí Đồ · Tàn Đồ (25%)',grade:drop?'Nhị Phẩm':'Nhất Phẩm',icon:'assets/forge/kdf-'+s+'-1.png',kdt:{s,p},
  price:KDT_PRICE[s],sell:drop?120:Math.round(KDT_PRICE[s]*.3),main:['Ghép vào','Khí Đồ '+S.pn[p]],
  sub:[['Mỗi mảnh','+25% Khí Đồ'],['Linh Hồn cần',FG_REQ[s]+(drop?' (Trúc Cơ)':' (Luyện Khí Tầng '+FG_LKN[s]+')')],['Nguyên liệu',matTxt(fgMat(s,p))],['Nguồn',drop?'Yêu thú Trúc Cơ':'Thợ Rèn']],sec2:'✦ Thông tin',
  desc:'Một mảnh bản vẽ rèn '+S.pn[p]+'. Ghép đủ 4 mảnh thành Khí Đồ Hoàn Mỹ. Khí Đồ càng đầy, tỉ lệ rèn càng cao và càng ra được phẩm cao: 50% tới Trung Phẩm, 75% tới Thượng Phẩm, Hoàn Mỹ mới có thể ra Cực Phẩm.',use:1,useTxt:'📜 Ghép Tàn Đồ'}}}
function kdLearn(id){const {s,p}=ITEMS[id].kdt,k=s+'-'+p,n=P.kdk[k]||0,S=GSETS.find(x=>x.k===s);
 if(n>=4){toast('Khí Đồ '+S.pn[p]+' đã Hoàn Mỹ');return false}
 P.kdk[k]=n+1;if(!invN('td-khi'))invAdd('td-khi',1);SFX.play(n+1>=4?'perfect':'absorb');
 tdNote('📘 Từ Điển Khí Đồ: '+S.pn[p]+' '+KD_LV[n+1][0]+' '+KD_LV[n+1][1]+'%'+(n+1>=4?' ✦':''));return true}
ITEMS['td-khi']={id:'td-khi',name:'Từ Điển Khí Đồ',cat:'phuong',type:'Bảo vật · Từ điển',grade:'Nhất Phẩm',icon:'assets/recipe/tudien-khi.png',
 main:['Khí Đồ đã biết','—'],sub:[],sec2:'✦ Thông tin',desc:'Cuốn từ điển ghi chép bản vẽ rèn mọi binh khí, giáp trụ. Khí Đồ đã ghép hiện rõ, ghép đủ 4 Tàn Đồ thành Hoàn Mỹ; chưa có mảnh nào chỉ là một bóng đen.',use:1,useTxt:'📖 Mở Từ Điển',tdkhi:1,nosell:1};
{const _ia=invAdd;invAdd=function(id,n){const r=_ia(id,n);if(r&&id==='lo-ren'&&!invN('td-khi'))_ia('td-khi',1);return r}}   // mua Lò Rèn tặng Từ Điển Khí Đồ
SMITH_BUY.unshift(ITEMS['lo-ren'],ITEMS['lks-book'],...FG_SETS.filter(s=>s==='lang').flatMap(s=>FG_P.map(p=>ITEMS['kdt-'+s+'-'+p])));
// Tàn Đồ Trúc Cơ: boss rơi 60% một mảnh
{const _sd=spawnDrops;spawnDrops=function(x,y,L,boss,wolf){_sd(x,y,L,boss,wolf);if(boss&&B&&B.boss&&Math.random()<.6){const a=Math.random()*6.28;DROPS.push({id:kdtTC(),n:1,x,y:y+4,vx:Math.cos(a)*80,vy:Math.sin(a)*40,z:0,vz:300,t:0})}}}
// ===== Luyện Khí Sư: kinh nghiệm dồn đầy thanh, tấn thăng trong sách Luyện Khí Sư =====
function khiExp(n){const s=P.prof.khi;s.on=1;profExp('khi',n)}
const fgStar=()=>P.prof.khi?P.prof.khi.star:0;
const fgNgoMul=()=>1+.5*ngoI()/8;
function fgRate(score,s,kn){const req=FG_REQ[s],L=ST.soul;let r=score*KD_F[kn];if(L<req)r*=(L/req)**2;else r+=Math.min(15,L-req);r+=fgStar()*3;return Math.max(5,Math.min(95,Math.round(r)))}
// khả năng từng phẩm khi rèn thành, với phẩm trần M
const qDist=M=>{const d=[1,0,0,0];for(let i=0;i<M;i++){d[i+1]=d[i]*QSTEP[i];d[i]-=d[i+1]}return d};
const pctS=v=>(Math.round(v*1000)/10+'%').replace('.',',');
// ===== giao diện =====
const fgBtn=document.getElementById('forgeBtn');
const fgEl=document.createElement('div');fgEl.id='forge';fgEl.hidden=true;
fgEl.innerHTML='<div class="fgbox"><div class="fgt" id="fgT">⚒️ Lò Rèn</div><button class="ix" id="fgX">✕</button>'+
 '<canvas id="fgCv"></canvas><div class="fgsel" id="fgSel"></div><div class="fginfo" id="fgInfo"></div>'+
 '<div class="fghud" id="fgHud" hidden></div><button class="fgact" id="fgAct" hidden></button><div class="fgres" id="fgRes" hidden></div></div>';
document.body.appendChild(fgEl);
const fq=id=>document.getElementById(id),fgCv=fq('fgCv'),fgG=fgCv.getContext('2d');
const fgBlank=loadImg('forge/blank.webp'),fgFx=loadImg('forge/fx.webp'),fgRen=loadImg('sprites/kp-ren.webp');
const FG={s:'lang',p:'ao',ph:'sel'};let fgRaf=0,fgLast=0;
function openForge(){if(P.lv<4){toast('Luyện Khí Tầng 4 trở lên mới cầm nổi búa rèn');return}
 P.prof.khi.on=1;fgEl.hidden=false;fgSelect();fgLast=performance.now();if(!fgRaf)fgRaf=requestAnimationFrame(fgLoop)}
function fgClose(){if(FG.ph!=='sel'&&FG.ph!=='done'&&FG.paid)toast('Bỏ dở mẻ rèn, nguyên liệu đã hỏng');fgEl.hidden=true;cancelAnimationFrame(fgRaf);fgRaf=0;FG.ph='sel';FG.paid=0}
fq('fgX').addEventListener('click',fgClose);
fgBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(furnNear&&ITEMS[furnNear.id].forge){openForge();eatClick()}});
function fgSelect(){FG.ph='sel';FG.paid=0;['fgHud','fgAct','fgRes'].forEach(i=>fq(i).hidden=true);fq('fgSel').hidden=false;fq('fgInfo').hidden=false;renderFgSel()}
const gid=(s,p,q)=>s==='phk'?'pk-'+p:'tb-'+s+'-'+p+'-'+q;
const fgP=s=>s==='phk'?PK_P:FG_P,fgIm=(s,p)=>withVer(s==='phk'?'assets/items/pk-'+p+'-1.webp':'assets/gear/'+s+'-'+p+'.png');
function renderFgSel(){const s=FG.s;if(!fgP(s).includes(FG.p))FG.p=fgP(s)[0];const S=GSETS.find(x=>x.k===s);
 fq('fgSel').innerHTML='<div class="fgtabs">'+FG_SETS.concat('phk').map(k=>'<button class="fgtab'+(k===s?' on':'')+'" data-s="'+k+'"><img src="'+withVer(k==='phk'?'assets/items/pk-an-3.webp':'assets/forge/kdf-'+k+'-4.png')+'" alt=""><span>'+GSETS.find(x=>x.k===k).n+'</span></button>').join('')+'</div>'+
  '<div class="fggrid">'+fgP(s).map(p=>'<button class="fgpc'+(p===FG.p?' on':'')+'" data-p="'+p+'"><img src="'+fgIm(s,p)+'" alt=""><small>'+S.pn[p].replace(S.n+' ','')+'</small>'+(s==='phk'?'':'<i class="kdb kd'+kdN(s,p)+'">'+KD_LV[kdN(s,p)][1]+'%</i>')+'</button>').join('')+'</div>';
 const m=fgMat(s,FG.p),it=ITEMS[gid(s,FG.p,1)],kn=kdN(s,FG.p),kd=kn,req=FG_REQ[s],L=ST.soul,okM=Object.keys(m).every(id=>invN(id)>=m[id]);
 const pk=s==='phk',stTxt=pk?'':'Chính: '+it.gear.opts+(it.gear.watk?' · Công binh khí +'+it.gear.watk:'')+' · Phụ ngẫu nhiên: Hạ 2 · Trung 3 · Thượng 4 · Cực 5 dòng';
 fq('fgInfo').innerHTML='<div class="fgnm">'+S.pn[FG.p]+'</div><div class="fgst">'+(pk?it.main[1]+' lúc mới luyện, lớn dần tới ×5 theo phẩm. Rèn càng khéo, khắc được càng nhiều ô ấn.':'Trung Phẩm: '+stTxt)+'</div>'+
  '<div class="fgmat">'+Object.keys(m).map(id=>{const h=invN(id);return '<div data-id="'+id+'" class="'+(h>=m[id]?'ok':'no')+'"><img src="'+withVer(ITEMS[id].icon)+'" alt=""><span>'+ITEMS[id].name+'</span><b>'+h+'/'+m[id]+'</b></div>'}).join('')+'</div>'+
  (pk?'':'<div class="fgrow '+(kn>=4?'ok':kn?'':'no')+'"><span>📜 Khí Đồ</span><b>'+KD_LV[kn][0]+(kn?' '+KD_LV[kn][1]+'%':'')+' · ×'+String(KD_F[kn]).replace('.',',')+' · tối đa '+GQ_N[KD_CAP[kn]].replace(' Phẩm','')+'</b></div>')+
  '<div class="fgrow '+(L>=req?'ok':'no')+'"><span>🧠 Linh Hồn</span><b>'+L+' / '+req+(L>=req?' · +'+Math.min(15,L-req)+'%':' · ×'+((L/req)**2).toFixed(2).replace('.',','))+'</b></div>'+
  (fgStar()?'<div class="fgrow ok"><span>⚒️ Luyện Khí Sư</span><b>'+STAR_N[fgStar()]+' Tinh · +'+fgStar()*3+'%</b></div>':'')+
  '<div class="fgrow tot"><span>Tỉ lệ thành tối đa (điểm 100)</span><b>'+fgRate(100,s,kn)+'%</b></div>'+
  '<button class="fggo'+(okM?'':' dis')+'" id="fgGo">⚒️ Bắt Đầu Rèn</button>';
 fq('fgSel').querySelectorAll('.fgtab').forEach(b=>b.onclick=()=>{FG.s=b.dataset.s;renderFgSel();SFX.play('step')});
 fq('fgSel').querySelectorAll('.fgpc').forEach(b=>b.onclick=()=>{FG.p=b.dataset.p;renderFgSel();SFX.play('step')});
 fq('fgInfo').querySelectorAll('.fgmat div').forEach(e=>e.onclick=()=>{const it=ITEMS[e.dataset.id],o=(it.sub||[]).find(x=>x[0]==='Nguồn');toast(it.name+(o?' · '+o[1]:''))});   // chạm để xem kiếm ở đâu
 fq('fgGo').onclick=()=>{if(!okM){toast('Thiếu nguyên liệu: '+Object.keys(m).filter(id=>invN(id)<m[id]).map(id=>ITEMS[id].name).join(', '));return}
  for(const id in m)invTake(id,m[id]);charPanel.refresh();Object.assign(FG,{paid:1,mat:Object.assign({},m),kd,sc:[0,0,0],beats:[],perf:0,qt:undefined,dip:-1,fxT:-1,lab:null,T:.12});startHeat()}}
// ===== ① Nung =====
const HEAT_Z=[.72,.84];
function startHeat(){fq('fgSel').hidden=true;fq('fgInfo').hidden=true;Object.assign(FG,{ph:'heat',T:.12,hold:0,zone:0,over:0,el:0,emb:[]});
 setAct('🌬️ Giữ để Thổi Bễ');fq('fgHud').hidden=false}
function setAct(t){const b=fq('fgAct');b.hidden=false;b.textContent=t;b.classList.remove('dis')}
const fgAct=fq('fgAct');
fgAct.addEventListener('pointerdown',e=>{e.preventDefault();if(FG.ph==='heat'){FG.hold=1}else if(FG.ph==='ham')hamTap();else if(FG.ph==='que')queDip()});
['pointerup','pointerleave','pointercancel'].forEach(ev=>fgAct.addEventListener(ev,()=>{FG.hold=0}));
function heatTick(dt){FG.el+=dt;const T=FG.T;
 FG.T=Math.max(0,Math.min(1,T+(FG.hold?.34+.06*Math.sin(FG.el*7):-.13)*dt));
 if(FG.hold&&Math.random()<dt*30)FG.emb.push({x:.5+(Math.random()-.5)*.08,y:.5,vy:-.12-Math.random()*.1,vx:(Math.random()-.5)*.05,t:0});
 if(FG.T>=HEAT_Z[0]&&FG.T<=HEAT_Z[1])FG.zone+=dt;if(FG.T>.95){FG.over+=dt;if(Math.random()<dt*3)SFX.play('step')}
 fq('fgHud').innerHTML='<b>① Nung phôi</b> · giữ nhiệt trong vùng vàng trắng <b>'+FG.zone.toFixed(1).replace('.',',')+' / 2,5 giây</b>'+(FG.over>0?' · <span class="bad">quá nóng, phôi rạn!</span>':'');
 if(FG.zone>=2.5||FG.el>=12){const s=Math.max(0,Math.min(30,Math.round(30*Math.min(1,FG.zone/2.5)-Math.min(18,FG.over*12)-Math.max(0,FG.el-7)*2)));FG.sc[0]=s;FG.hold=0;
  fgFloat(s>=24?'Nung chuẩn! +'+s:s>=12?'Nung tạm được +'+s:'Phôi nung hỏng +'+s,s>=24?'#ffe08a':s>=12?'#ffc07a':'#ff8a7a');SFX.play(s>=24?'perfect':'absorb');FG.ph='wait';setTimeout(startHam,700)}}
// ===== ② Rèn =====
function startHam(){if(fgEl.hidden)return;Object.assign(FG,{ph:'ham',bi:0,bt:0,lab:null,strike:-9});setAct('🔨 Đánh');nextBeat()}
function nextBeat(){FG.bt=0;FG.dur=FG_T[FG.s]*Math.pow(.9,FG.bi)*(.85+Math.random()*.3)}   // nhanh dần, mỗi nhịp lệch ngẫu nhiên ±15%: không đếm nhịp được
const FG_PW=.0062,R1=.17,R0=.04,ringR=()=>R1-(R1)*(FG.bt/FG.dur);   // bán kính (tỉ lệ chiều rộng) từ R1 về 0
function hamTap(){if(FG.lab&&FG.lab.t<.45)return;const W=1,d=Math.abs(ringR()-R0),pw=FG_PW*fgNgoMul();
 const res=d<=pw?2:d<=pw*2.6?1:0;beatDone(res)}
function beatDone(res){const pts=[0,6,10][res];FG.beats.push(res);if(res===2)FG.perf++;FG.sc[1]+=pts;FG.strike=FG.el2||0;
 FG.lab={s:['Hụt!','Tốt','Hoàn Hảo!'][res],c:['#ff8a7a','#ffe2a0','#9fffb0'][res],t:0};SFX.play(res===2?'perfect':res===1?'hitH':'step');if(res)shake(res*1.5,.08);
 FG.fxT=res?0:-1;FG.bi++;if(FG.bi>=5){FG.ph='wait';setTimeout(startQue,750)}else nextBeat()}
function hamTick(dt){FG.bt+=dt;if(FG.lab)FG.lab.t+=dt;if(FG.fxT>=0)FG.fxT+=dt;
 if(ringR()<R0-FG_PW*fgNgoMul()*2.6)beatDone(0);   // vòng đã qua khuôn: hụt
 fq('fgHud').innerHTML='<b>② Rèn</b> · bấm khi vòng sáng trùng khuôn · nhịp <b>'+Math.min(5,FG.bi+1)+' / 5</b> · '+FG.beats.map(r=>['✗','○','★'][r]).join(' ')}
// ===== ③ Tôi =====
const QUE_T=3.4;
function startQue(){if(fgEl.hidden)return;Object.assign(FG,{ph:'que',qt:0,dip:-1});setAct('💧 Nhúng Nước')}
const queC=()=>Math.max(0,4-4*FG.qt/QUE_T);
function queDip(){if(FG.dip>=0)return;const c=queC(),d=Math.abs(c-2),s=c<=0?0:d<=.25?20:d<=.6?12:4;FG.sc[2]=s;FG.dip=0;FG.cDip=c;
 SFX.play('absorb');fgFloat(s===20?'Tôi chuẩn! +20':s===12?'Tôi hơi lệch +12':'Tôi sai lúc +'+s,s===20?'#9fffb0':s===12?'#ffe2a0':'#ff8a7a');fq('fgAct').classList.add('dis');setTimeout(fgResult,1100)}
function queTick(dt){if(FG.dip>=0){FG.dip+=dt;return}FG.qt+=dt;
 fq('fgHud').innerHTML='<b>③ Tôi</b> · nhúng nước khi phôi <b style="color:#ff6a4a">đỏ anh đào</b>';
 if(queC()<=0){FG.sc[2]=0;FG.dip=0;FG.cDip=0;fgFloat('Phôi nguội mất rồi +0','#ff8a7a');fq('fgAct').classList.add('dis');setTimeout(fgResult,900)}}
// ===== kết quả =====
function fgResult(){if(fgEl.hidden)return;FG.ph='res';fq('fgAct').hidden=true;fq('fgHud').hidden=true;
 const s=FG.s,score=FG.sc[0]+FG.sc[1]+FG.sc[2],req=FG_REQ[s],L=ST.soul,rate=0;FG.score=score;
 const qs=score>=96&&FG.perf>=5&&FG.sc[0]>=27&&FG.sc[2]>=20&&L>=req?3:score>=82&&FG.perf>=3?2:score>=55?1:0,M=Math.min(qs,KD_CAP[FG.kd]),dist=qDist(M);FG.M=M;FG.dist=dist;
 const R=fq('fgRes');R.hidden=false;FG.rate=fgRate(score,s,FG.kd);const rate2=FG.rate,q=qs;
 R.innerHTML='<div class="fgrt">Tổng kết mẻ rèn</div>'+
  '<div class="fgrow"><span>① Nung</span><b>'+FG.sc[0]+' / 30</b></div><div class="fgrow"><span>② Rèn · '+FG.perf+' Hoàn Hảo</span><b>'+FG.sc[1]+' / 50</b></div><div class="fgrow"><span>③ Tôi</span><b>'+FG.sc[2]+' / 20</b></div>'+
  '<div class="fgrow"><span>Điểm rèn</span><b>'+score+' · '+(s==='phk'?'tay nghề ':'tới ')+'<i style="color:'+PQ_COL[q]+'">'+(s==='phk'?O_TN[q]:GQ_N[q])+'</i></b></div>'+
  '<div class="fgrow"><span>'+(s==='phk'?'':'Khí Đồ '+KD_LV[FG.kd][1]+'% · ')+'Linh Hồn '+L+'/'+req+'</span><b>×'+String(KD_F[FG.kd]).replace('.',',')+' · '+(L>=req?'+'+Math.min(15,L-req)+'%':'×'+((L/req)**2).toFixed(2).replace('.',','))+'</b></div>'+
  (fgStar()?'<div class="fgrow"><span>Luyện Khí Sư</span><b>+'+fgStar()*3+'%</b></div>':'')+(s==='phk'?'':'<div class="fgrow"><span>Khả năng phẩm khi thành</span><b>'+dist.map((v,i)=>v>0?'<i style="color:'+PQ_COL[i]+'">'+GQ_N[i].replace(' Phẩm','')+' '+pctS(v)+'</i>':'').filter(Boolean).join(' · ')+'</b></div>')+(M<qs?'<div class="fgrow no"><span>Khí Đồ '+KD_LV[FG.kd][1]+'% chỉ cho tới</span><b>'+GQ_N[M]+'</b></div>':'')+
  '<div class="fgrow tot"><span>Tỉ lệ thành</span><b>'+rate2+'%</b></div><button class="fggo" id="fgDo">🔨 Thành Hình</button>';
 fq('fgDo').onclick=()=>{fq('fgDo').disabled=true;FG.paid=0;SFX.play('ascend');shake(3,.3);setTimeout(()=>fgFinish(),900)}}
function fgFinish(){const ok=Math.random()*100<FG.rate,s=FG.s,R=fq('fgRes');FG.ph='done';FG.paid=0;let html;
 if(ok){let r=Math.random(),acc=0;FG.q=0;for(let i=0;i<4;i++){acc+=FG.dist[i];if(r<acc){FG.q=i;break}}
  if(s==='phk')FG.q=FG.M;else P.forgeBest=Math.max(P.forgeBest==null?-1:P.forgeBest,FG.q);if(FG.perf>=5)P.forgePerf5=1;const tid=gid(s,FG.p,FG.q);invPut(tid,1);nqSu('ren');const id=INV[INV.length-1].id;FG.id=id;if(s==='phk')ITEMS[id].gear.tn=FG.M;khiExp(10+[0,2,6,15][FG.q]);P.forgeOk=(P.forgeOk||0)+1;SFX.play('perfect');
  html='<div class="fgwin"><img src="'+withVer(ITEMS[id].icon)+'" alt=""><div><b style="color:'+PQ_COL[FG.q]+'">✦ Rèn thành ✦</b><span>'+ITEMS[id].name+'</span><small class="fgsub">Chính: '+ITEMS[id].main.join(' ')+'<br>'+(s==='phk'?'Tay nghề '+O_TN[FG.M]:'')+ITEMS[id].gear.subs.map(k=>glbl(k)+' '+gfmt(k,ITEMS[id].gear.st[k])).join(' · ')+'</small></div></div>'}
 else{let back=[];for(const id in FG.mat){const n=fgBack(id,FG.mat[id]);if(n){invPut(id,n);back.push(n+' '+ITEMS[id].name)}}khiExp(3);SFX.play('hitH');
  html='<div class="fgwin bad"><div><b>Phôi nứt vỡ, rèn thất bại</b><span>Tỉ lệ '+FG.rate+'%'+(back.length?' · nhặt lại '+back.join(', '):'')+'</span></div></div>'}
 charPanel.refresh();R.innerHTML='<div class="fgrt">'+(ok?'Thành công':'Thất bại')+'</div>'+html+'<div class="fgbtns">'+(ok?'<button class="fggo" id="fgO">🔮 Khắc Ô Ấn</button>':'')+'<button class="fggo'+(ok?' ghost':'')+'" id="fgAgain">⚒️ Rèn tiếp</button><button class="fggo ghost" id="fgEnd">Đóng</button></div>';
 if(ok)fq('fgO').onclick=()=>{const id=FG.id;fgClose();CHS.id=id;VK_.res=null;chOpen('khac')};fq('fgAgain').onclick=fgSelect;fq('fgEnd').onclick=fgClose}
// ===== vẽ trên ảnh nền =====
const FGF=[];function fgFloat(s,c){FGF.push({s,c,t:0})}
function fgSize(){const b=fgCv.parentElement,w=b.clientWidth,h=b.clientHeight,d=Math.min(2,devicePixelRatio||1);if(fgCv.width!==Math.round(w*d)){fgCv.width=Math.round(w*d);fgCv.height=Math.round(h*d)}return [w,h,d]}
function drawBlank(g,W,x,y,len,heat,ang){if(!fgBlank.complete)return;const f0=Math.max(0,Math.min(4,Math.floor(heat))),f1=Math.min(4,f0+1),k=heat-f0,th=len*120/400;
 g.save();g.translate(x,y);g.rotate(ang);g.drawImage(fgBlank,f0*120,0,120,400,-th/2,-len/2,th,len);if(k>0&&f1!==f0){g.globalAlpha=k;g.drawImage(fgBlank,f1*120,0,120,400,-th/2,-len/2,th,len)}g.restore()}
function fgLoop(now){const dt=Math.min(.05,(now-fgLast)/1000);fgLast=now;fgRaf=requestAnimationFrame(fgLoop);if(fgEl.hidden)return;
 FG.el2=(FG.el2||0)+dt;
 if(FG.ph==='heat')heatTick(dt);else if(FG.ph==='ham')hamTick(dt);else if(FG.ph==='que')queTick(dt);
 const [W,H,d]=fgSize(),g=fgG;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);
 const ph=FG.ph,live=ph!=='sel';
 // lửa lò sáng theo nhiệt
 const heat=ph==='heat'||(ph==='wait'&&!FG.beats.length)?FG.T:ph==='ham'||(ph==='wait'&&FG.beats.length<5)?.8:.4;
 const fl=.25+.5*heat+.08*Math.sin(FG.el2*9);const gr=g.createRadialGradient(W*.5,H*.5,0,W*.5,H*.5,W*.16);gr.addColorStop(0,'rgba(255,170,60,'+fl*.55+')');gr.addColorStop(1,'rgba(255,120,40,0)');
 g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(W*.3,H*.25,W*.4,H*.5);g.globalCompositeOperation='source-over';
 if(!live)return drawFloats(g,W,H,dt);
 if(ph==='heat'||(ph==='wait'&&!FG.beats.length)){
  drawBlank(g,W,W*.5,H*.505,W*.15,FG.T*4,Math.PI/2);
  for(let i=FG.emb.length-1;i>=0;i--){const e=FG.emb[i];e.t+=dt;e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.t>.9){FG.emb.splice(i,1);continue}g.fillStyle='rgba(255,'+(180-e.t*120|0)+',60,'+(1-e.t)+')';g.fillRect(e.x*W,e.y*H,3,3)}
  const bx=W*.655,by0=H*.22,bh=H*.42,bw=W*.022;   // thanh nhiệt
  const lg=g.createLinearGradient(0,by0+bh,0,by0);lg.addColorStop(0,'#3a3a40');lg.addColorStop(.35,'#a02818');lg.addColorStop(.6,'#ff5a20');lg.addColorStop(.8,'#ffc040');lg.addColorStop(1,'#fff8d0');
  g.fillStyle='rgba(0,0,0,.6)';g.fillRect(bx-4,by0-4,bw+8,bh+8);g.fillStyle=lg;g.fillRect(bx,by0,bw,bh);
  const zy0=by0+bh*(1-HEAT_Z[1]),zy1=by0+bh*(1-HEAT_Z[0]);g.strokeStyle='#9fffb0';g.lineWidth=2;g.strokeRect(bx-5,zy0,bw+10,zy1-zy0);
  g.fillStyle='rgba(255,90,70,.35)';g.fillRect(bx,by0,bw,bh*.05);
  const my=by0+bh*(1-FG.T);g.fillStyle='#fff';g.fillRect(bx-8,my-2,bw+16,4);
  g.font='bold '+Math.round(W*.016)+'px system-ui';g.textAlign='left';g.fillStyle='#ffe2a0';g.fillText(Math.round(400+FG.T*1100)+'°',bx+bw+10,my+4)}
 else if(ph==='ham'||(ph==='wait'&&FG.qt===undefined)){
  const cx=W*.5,cy=H*.578;drawBlank(g,W,cx,cy+H*.008,W*.15,Math.max(2.6,4-FG.beats.length*.28),Math.PI/2);
  if(ph==='ham'){const r=ringR()*W,r0=R0*W,pw=FG_PW*fgNgoMul()*W;
   g.save();g.translate(cx,cy);g.scale(1,.55);g.strokeStyle='rgba(159,255,176,.35)';g.lineWidth=pw*2;g.beginPath();g.arc(0,0,r0,0,7);g.stroke();
   g.strokeStyle='#9fffb0';g.lineWidth=2;g.beginPath();g.arc(0,0,r0,0,7);g.stroke();
   g.strokeStyle='#fff3c0';g.shadowColor='#ffb040';g.shadowBlur=12;g.lineWidth=4;g.beginPath();g.arc(0,0,Math.max(1,r),0,7);g.stroke();g.restore()}
  if(FG.fxT>=0&&FG.fxT<.45&&fgFx.complete){const f=Math.min(3,Math.floor(FG.fxT/.45*4)),s=W*.3;g.globalCompositeOperation='lighter';g.drawImage(fgFx,f*320,0,320,320,cx-s/2,cy-s*.62,s,s);g.globalCompositeOperation='source-over'}
  if(FG.lab&&FG.lab.t<.7){g.globalAlpha=1-FG.lab.t/.7;g.font='900 '+Math.round(W*.034)+'px system-ui';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.8)';
   const yy=cy-H*.14-FG.lab.t*30;g.strokeText(FG.lab.s,cx,yy);g.fillStyle=FG.lab.c;g.fillText(FG.lab.s,cx,yy);g.globalAlpha=1}
  if(fgRen.complete){const since=FG.el2-FG.strike,f=since<.12?2:since<.3?3:ph==='ham'&&ringR()<R0+.05?1:0,h=H*.36,w=h*331/302;   // người rèn góc trái
   g.drawImage(fgRen,f*331,2*302,331,302,W*.12,H*.9-h,w,h)}}
 else if(ph==='que'||ph==='res'||ph==='done'||ph==='wait'){
  const bx=W*.705,by=H*.555,dip=FG.dip>=0?Math.min(1,FG.dip/.3):0,c=FG.dip>=0?FG.cDip*(1-dip):queC();
  if(ph==='que'||FG.dip<1.2)drawBlank(g,W,bx,by-H*.16+dip*H*.12,H*.24,c,0);
  if(FG.dip>=0&&FG.dip<1.1&&fgFx.complete){const f=Math.min(3,Math.floor(FG.dip/1.1*4)),s=W*.22;g.drawImage(fgFx,f*320,320,320,320,bx-s/2,by-s*.82,s,s)}
  if(ph==='que'&&FG.dip<0){const x0=W*.78,y0=H*.3,w=W*.018,h=H*.3,lg=g.createLinearGradient(0,y0+h,0,y0);
   lg.addColorStop(0,'#4a4a52');lg.addColorStop(.25,'#7a2a20');lg.addColorStop(.5,'#e0402a');lg.addColorStop(.75,'#ff9a30');lg.addColorStop(1,'#fff0b0');
   g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x0-4,y0-4,w+8,h+8);g.fillStyle=lg;g.fillRect(x0,y0,w,h);
   g.strokeStyle='#9fffb0';g.lineWidth=2;g.strokeRect(x0-5,y0+h*(1-2.25/4),w+10,h*.5/4);
   const my=y0+h*(1-c/4);g.fillStyle='#fff';g.fillRect(x0-8,my-2,w+16,4)}}
 drawFloats(g,W,H,dt)}
function drawFloats(g,W,H,dt){for(let i=FGF.length-1;i>=0;i--){const f=FGF[i];f.t+=dt;if(f.t>1.4){FGF.splice(i,1);continue}
 g.globalAlpha=Math.min(1,(1.4-f.t)*2);g.font='900 '+Math.round(W*.03)+'px system-ui';g.textAlign='center';g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.8)';const y=H*.3-f.t*25;
 g.strokeText(f.s,W*.5,y);g.fillStyle=f.c;g.fillText(f.s,W*.5,y);g.globalAlpha=1}}
