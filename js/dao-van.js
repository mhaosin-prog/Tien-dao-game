// PHÁP KHÍ. Bậc: Pháp Khí (có ô ấn) → Linh Khí (g.lb=1, thăng ở Trúc Cơ, xem linh-khi.js). Trang bị nào cũng thành pháp khí được: khắc Ô ẤN (một lần, sau khi rèn), rồi đặt đạo văn vào ô.
//  Phẩm theo số ô: Hạ 1–12 · Trung 13–24 · Thượng 25–36 · Cực = đủ 36 ô, đầy 36 đạo văn, rồi Liên Văn (tỷ lệ và lượng ×1,5).
//  Món nào tấn công thì đạo văn món đó mới chạy. Kiếm, thương cầm tay (ô 2): khi chém hoặc dùng công pháp. Pháp khí lơ lửng (ô 5): chỉ khi chính nó tấn công bằng skill (phap-bao.js); Thổ thì có ngay.
//  Áo, quần, găng, giày: pháp khí bị động, mặc là có; mỗi văn tính 1/4, chạy lên kẻ đánh trúng mình (Kim, Thổ thì luôn có).
//  g.o: số ô ấn · g.v: chuỗi đạo văn, mỗi chữ một văn · g.vc: 1 = đã Liên Văn · g.tn: tay nghề khi luyện (Ấn, Chuông, Gương, Hồ Lô). ST.van: tổng cả người, tính trong calcStats nên bóng người chơi khác cũng có.
const VAN_E=['kim','moc','thuy','hoa','tho','loi','am','bang','quang'],VAN_C={kim:'k',moc:'m',thuy:'t',hoa:'h',tho:'d',loi:'l',am:'a',bang:'b',quang:'q'},VAN_K={};for(const k of VAN_E)VAN_K[VAN_C[k]]=k;
const VAN_N={kim:'Kim',moc:'Mộc',thuy:'Thủy',hoa:'Hoả',tho:'Thổ',loi:'Lôi',am:'Ám',bang:'Băng',quang:'Quang'},VAN_M={kim:'255,205,90',moc:'110,230,110',thuy:'90,170,255',hoa:'255,130,50',tho:'214,150,80',loi:'190,120,255',am:'140,80,220',bang:'150,225,255',quang:'255,240,170'};
const VAN_T={kim:'xuyên giáp',moc:'tỷ lệ trói',thuy:'tỷ lệ đẩy lùi',hoa:'thiêu đốt',tho:'Phòng Thủ',loi:'tỷ lệ tê liệt',am:'giảm hồi máu',bang:'tỷ lệ đóng băng',quang:'tỷ lệ chói mắt'};
const VAN_P={kim:.004,moc:.0025,thuy:.005,hoa:.005,tho:.003,loi:.0025,am:.01,bang:.002,quang:.0025};   // mỗi văn
const VAN_LUC=.005,VAN_CUC=1.5,VAN_GIAP=.25,VAN_BEN=3,VAN_MAX=36,VAN_CC={moc:1,loi:1,bang:1,quang:1};   // uy lực thuộc tính cùng linh căn · Cực · phần của giáp · độ bền mỗi văn Thổ
const VAN_TL=[.9,.6,.35],VAN_LV=[4,7,10],LIEN_TL=.3,LIEN_VO=3,VAN_PN=['Chưa có ô ấn','Hạ Phẩm','Trung Phẩm','Thượng Phẩm','Cực Phẩm'],VAN_PC=['#a89c80','#c8bfae','#7fe8d0','#c890ff','#ffd84a'];
const vN=g=>(g.v||'').length,vPh=g=>g.vc?4:Math.ceil((g.o||0)/12),vDem=(g,k)=>{let n=0;for(const c of g.v||'')if(c===VAN_C[k])n++;return n},vGiap=p=>p==='ao'||p==='quan'||p==='gang'||p==='giay';
const vThuan=g=>vN(g)>0&&[...g.v].every(c=>c===g.v[0]),vGiay=g=>{const n=vN(g);return vThuan(g)?(g.vc?1.5:n>=36?1.1:n>=24?.9:n>=12?.7:.5):g.vc?.7:.5};
// khắc ô ấn: lần lượt từng ô, hỏng 3 lần thì dừng. Tỷ lệ mỗi ô theo tay nghề và theo nấc 12 ô
const O_TN=['Kém','Khá','Tốt','Hoàn hảo'],O_TL=[[.82,.7,.6],[.9,.8,.7],[.95,.88,.78],[.98,.93,.85]],O_BANG=[[56,42,2,0],[22,61,17,1],[5,41,54,10],[1,15,84,38]],O_LOI=3;
const vTay=g=>g.set==='phk'?Math.max(0,Math.min(3,g.tn||0)):g.q;   // trang bị: theo phẩm rèn ra
function vMoO(id){const g=ITEMS[id].gear;if(g.o)return null;const T=O_TL[vTay(g)],L=[];let n=0,h=0;while(n<VAN_MAX&&h<O_LOI){const ok=Math.random()<T[n/12|0]?1:0;L.push(ok);ok?n++:h++}g.o=Math.max(1,n);if(!n)L.push(1);khiExp(2+(g.o/12|0)*2);return L}
// đọc từ bản lưu hoặc hồ sơ người khác; món khắc văn trước khi có ô ấn thì cho đủ ô của phẩm đang có
function vNhan(G,g){G.v=g.v;const n=g.v.length;G.o=Math.min(VAN_MAX,Math.max(n?Math.ceil(n/12)*12:0,typeof g.o==='number'&&isFinite(g.o)?g.o|0:0));if(typeof g.o==='number'&&g.o>=n&&g.o<=VAN_MAX)G.o=g.o|0;G.vc=g.vc&&n===36?1:0;if(g.tn>0)G.tn=Math.min(3,g.tn|0);G.lb=g.lb&&G.o&&/^pk-/.test(g.t||'')?1:0}
const VAN_BAC=g=>g.lb?'Linh Khí ':'Pháp Khí ',LB_CS=2.2;   // Linh Khí: chỉ số chính ×2,2, nên Pháp Khí Cực Phẩm ngang Linh Khí Trung Phẩm
const vPct=v=>String(Math.round(v*1000)/10).replace('.',',')+'%',vS=v=>String(Math.round(v*100)/100).replace('.',',');
// ===== món pháp khí =====
const PK_LOAI={an:['Kỳ Lân Ấn','defP',4,'Ấn đá có kỳ lân ngồi trấn, đáy ấn để trống chờ đạo văn. Đè xuống thì vững như núi.'],chuong:['Trấn Hồn Chung','res',3,'Chuông đồng cổ, tiếng ngân làm tâm thần yên định, tà thuật khó lay.'],guong:['Chiếu Yêu Kính','atkP',2,'Gương đồng tròn soi thấu yêu khí, chiếu vào đâu nơi đó lộ sơ hở.'],holo:['Tử Kim Hồ Lô','mpP',4,'Hồ lô thắt dây đỏ, bên trong chứa được nhiều linh khí hơn vẻ ngoài.']};
const PKM=[1,1.5,2.25,3.25,5];   // chỉ số chính của Ấn, Chuông, Gương, Hồ Lô lớn theo phẩm đạo văn
GSETS.push({k:'phk',n:'Pháp Khí',tm:1,pt:1,pm:1,mat:'',b2:'',b4:'',pn:{}});if(!GMV.res)GMV.res=3;if(!GMV.mpP)GMV.mpP=4;CH_T.phk=1;
for(const p in PK_LOAI){const [n,mk,v,desc]=PK_LOAI[p],id='pk-'+p;GTYPE[p]=n;GSLOT[p]=5;
 ITEMS[id]={id,k:id,name:n,cat:'trang',type:'Pháp khí',grade:'Phôi pháp khí',icon:'assets/items/pk-'+p+'-0.webp',slot:5,price:400,sell:120,gear:{set:'phk',p,q:1,st:{},opts:'',watk:0,setL:[]},
  main:['Chỉ số chính',glbl(mk)+' +'+v+'%'],sub:[['Ô trang bị','Pháp Khí'],['Yêu cầu','Luyện Khí Tầng 4'],['Ô ấn','Khắc ở Lò Rèn, tối đa 36'],['Chỉ số lớn theo phẩm','Hạ ×1,5 · Trung ×2,25 · Thượng ×3,25 · Cực ×5']],sec2:'✦ Thông tin',desc:desc+' Luyện chế ở Lò Rèn hoặc mua phôi ở Thợ Rèn, rồi khắc ô ấn và đặt đạo văn.'}}
{const _=gearMake;gearMake=function(t){const q=/^pk-(an|chuong|guong|holo)$/.exec(t);if(!q)return _(t);const L=PK_LOAI[q[1]];return gearBuild(t,t+'#'+(++gSeq)+Math.random().toString(36).slice(2,5),L[1],{[L[1]]:L[2]},[])}}
{const _=gStar;gStar=function(g,k){return g.set==='phk'?PKM[vPh(g)]*(g.lb?LB_CS:1):_(g,k)}}
// Đạo Văn Thạch
for(const k of VAN_E){const id='dvt-'+k;ITEMS[id]={id,k:id,name:'Đạo Văn Thạch · '+VAN_N[k],cat:'yeu',type:'Vật liệu khắc văn',grade:'Nhất Giai',icon:'assets/items/'+id+'.webp',price:80,sell:16,main:['Khắc 1 văn',VAN_N[k]],
  sub:[['Hiệu ứng',VAN_T[k]+' '+vPct(VAN_P[k])+' mỗi văn'],['Linh căn '+VAN_N[k],'+0,5% uy lực mỗi văn'],['Nguồn','Yêu thú, quặng mỏ, rương báu, Thợ Rèn']],sec2:'✦ Thông tin',desc:'Phiến đá tự sinh đạo văn hệ '+VAN_N[k]+'. Khắc lên trang bị ở Thợ Rèn hoặc Lò Rèn.',_img:loadImg('items/'+id+'.webp')}}
SMITH_BUY.push(...Object.keys(PK_LOAI).map(p=>ITEMS['pk-'+p]),...VAN_E.map(k=>ITEMS['dvt-'+k]));
// ===== mô tả =====
function vDong(g,p){const L=[],m=g.vc?VAN_CUC:1,G=vGiap(p),q=G?VAN_GIAP:1,s=vGiay(g);
 for(const k of VAN_E){const n=vDem(g,k);if(!n)continue;const v=n*VAN_P[k]*m*q;let t=VAN_T[k]+' '+vPct(v);if(VAN_CC[k])t+=' trong '+vS(s)+' giây';else if(k==='hoa')t+=G?' Tấn Công trong 3 giây':' sát thương đòn trong 3 giây';else if(k==='am')t+=' trong 3 giây';else if(k==='tho')t+=', độ bền +'+n*VAN_BEN;
  if(!G)t+=' · hệ '+VAN_N[k]+' +'+vPct(n*VAN_LUC*m);L.push([VAN_N[k]+' ×'+n,t])}return L}
{const _=gRefresh;gRefresh=function(id){_(id);const it=ITEMS[id];if(!it||!it.inst||!it.gear)return;const g=it.gear,n=vN(g),ph=vPh(g);if(g.set==='phk'){it.sub=it.sub.slice(1);it.name=PK_LOAI[g.p][0];it.iv='assets/items/pk-'+g.p+'-'+Math.max(0,ph-1)+'.webp';if(g.lb)it.iv=it.iv.replace('/pk-','/lk-');it.icon=it.iv;it.grade=ph?VAN_BAC(g)+VAN_PN[ph]:'Phôi pháp khí';it.main=[glbl(g.mk),gfmt(g.mk,gRnd(g.mk,g.st[g.mk]*gStar(g,g.mk)))]}
 if(g.o)it.sub.splice(1,0,['Bậc',VAN_BAC(g)+VAN_PN[ph]],['Đạo văn',n+' / '+g.o+' ô'],...vDong(g,g.p));else it.sub.splice(1,0,['Ô ấn','Chưa khắc']);
 it.desc=it.desc.replace(/ Đạo văn trên giáp.*$/,'')+(n&&vGiap(g.p)?' Đạo văn trên giáp tính một phần tư, chạy ngược lên kẻ đánh trúng bạn.':'')}}
const vBadge=id=>{const g=ITEMS[id].gear,n=vN(g);return g.o?'<i class="gbv" style="color:'+VAN_PC[vPh(g)]+'">'+(g.vc?'✦':n+'/'+g.o)+'</i>':''};
// ===== cộng dồn cả người =====
function vanTinh(){const T={co:0,on:{},df:{},luc:{},tho:0,xg:0,pk:null},cong=(o,k,p,t)=>{const q=o[k]||(o[k]={p:0,t:0});q.p+=p;q.t=Math.max(q.t,t)};
 EQUIP.forEach((id,i)=>{const it=i!==6&&id&&ITEMS[id],g=it&&it.gear;if(!g||!g.v)return;T.co=1;const G=i<5&&i!==2,m=(g.vc?VAN_CUC:1)*gDF(g),s=vGiay(g),D={};for(const c of g.v)D[c]=(D[c]||0)+1;
  for(const c in D){const k=VAN_K[c];if(!k)continue;const v=D[c]*VAN_P[k]*m*(G?VAN_GIAP:1);if(i===5){const q=T.pk||(T.pk={on:{},luc:{},xg:0});q.luc[k]=(q.luc[k]||0)+D[c]*VAN_LUC*m;if(k==='kim'){q.xg+=v;continue}if(k!=='tho'){cong(q.on,k,v,s);continue}}if(k==='tho')T.tho+=v;else if(k==='kim')T.xg+=v;else cong(G?T.df:T.on,k,v,s);if(i===2)T.luc[k]=(T.luc[k]||0)+D[c]*VAN_LUC*m}});return T.co?T:null}
{const _=buffMod;buffMod=function(s){_(s);s.van=P.bang?null:vanTinh();if(s.van&&s.van.tho)s.pc.def+=s.van.tho}}
{const _=syncWeapon;syncWeapon=function(){_();if(ST.van)refreshStats()}}
function vLuc(k){const v=ST.van;return v&&v.luc[k]||0}
{const _=voidDef;voidDef=function(D){const v=vNguon();return _(v&&v.xg?D*(1-Math.min(.6,v.xg)):D)}}
// ===== kháng: tỷ lệ thật = tỷ lệ × (1 − kháng/75), thời gian thật = thời gian × (1 − kháng) =====
const vKhang=b=>b.ta?Math.min(75,b.khang||0):b.boss||b.to?45:b.tc?((b.tg||0)>=2?30:15):0,vTL=(p,K)=>p*Math.max(0,1-K/75);
// đặt hiệu ứng lên kẻ địch b; V: bảng {hệ:{p,t}}; d: sát thương gốc cho Hoả; b.ta: mình đang bị đòn của người khác
function vDat(b,V,d){const K=vKhang(b),sup=elSup(b);
 if(V.hoa){const s=Math.max(1,d*vTL(V.hoa.p,K)/3);if(K<75&&(!b.burn||b.burn.dps<s))b.burn={t:3,dps:s,tk:b.burn?b.burn.tk:0};}
 if(V.am&&K<75){b.hcT=3;b.hcK=Math.min(.9,vTL(V.am.p,K));vHien('am',b,3)}
 if(b.ccImm>0)return;const L=['moc','loi','bang','quang'].filter(k=>V[k]);for(let i=L.length;i>1;){const j=(Math.random()*i--)|0;[L[i],L[j]]=[L[j],L[i]]}
 for(const k of L){if(Math.random()>=vTL(V[k].p,K)*sup)continue;const t=V[k].t*(b.ta?1:1-K/100);   // người chơi: thời gian đã nhân (1 − kháng) khi máy họ nhận hiệu ứng
  b.stun=Math.max(b.stun||0,t);b.ccImm=t+3;if(k==='moc'){b.rootT=t;b.rootT0=t}else if(k==='loi')b.par=Math.max(b.par||0,t);else if(k==='bang'){b.frz=t;b.frz0=t}else b.blind=Math.max(b.blind||0,t);
  vHien(k,b,t);if(!b.ta)floats.push({x:b.x,y:b.y-BSH*(b.sc||1)-34,t:1,s:{moc:'Trói buộc!',loi:'Tê liệt!',bang:'Đóng băng!',quang:'Chói mắt!'}[k],c:'rgb('+VAN_M[k]+')',big:1});SFX.play(k==='bang'?'shatter':k==='loi'?'hitH':'absorb');return}}
const vNguon=()=>PBV?ST.van&&ST.van.pk:ST.van;   // đòn của pháp bảo thì dùng đạo văn của chính nó
{let on=0;const _=hitBoar;hitBoar=function(d,o={}){const b=B,v=vNguon();if(on||!b||o.dot||o.phu||b.st==='dead'||b.fake)return _(d,o);
 if(!v||!(v.xg||Object.keys(v.on).length)||o.el||b.ng&&!SG||b.vT>t0||t0<b.vT-1&&b.vT)return _(d,o);b.vT=t0+.25;   // mỗi kẻ địch tối đa 4 lần xét mỗi giây, để chiêu nhiều nhát không ăn gian
 const V=v.on,w=V.thuy;if(w&&Math.random()<vTL(w.p,vKhang(b))){o=Object.assign({},o,{kb:(o.kb||18)+60+w.t*55});}
 vNo(b);const h0=yM(b);on=1;try{_(d,o)}finally{on=0}if(b.st==='dead'||!(yM(b)<h0))return;const pb=B;B=b;vDat(b,V,h0-yM(b));B=pb}}
// giáp có đạo văn: yêu thú đánh trúng mình thì dính ngược
{const _=hurtPlayer;hurtPlayer=function(d,x,y){const h=P.hp+(P.kh||0),b=B;_(d,x,y);const v=ST.van;if(SG||!v||LTS.o||!FIGHT()||!b||b.st==='dead'||b.ng||!(P.hp+(P.kh||0)<h)||b.vG>t0||!BOARS.includes(b))return;b.vG=t0+.25;
 const V=v.df,pb=B;B=b;if(V.thuy&&Math.random()<vTL(V.thuy.p,vKhang(b))&&!b.boss){const n=Math.hypot(b.x-P.x,b.y-P.y)||1;b.kx=(b.x-P.x)/n;b.ky=(b.y-P.y)/n;b.kb=b.kb0=.22;b.kbv=2*(60+V.thuy.t*55)/.22;vNo(b,'thuy')}
 vDat(b,V,ST.atkT);if(v.tho)vHien('tho',P,1.1);B=pb}}
// ===== giảm hồi máu: bớt phần máu vừa hồi được của mỗi nhịp =====
{const _=boarStatus;boarStatus=function(dt){_(dt);const b=B;if(!b||b.ta)return;if(b.hcT>0){b.hcT-=dt;const g=b.hp-(b._hc||b.hp);if(g>0&&g<b.max*.2)b.hp-=g*b.hcK;b._hc=b.hp}else b._hc=0}}
{const _=updateGear;updateGear=function(dt){_(dt);if(SG)return;if(P.hcT>0){P.hcT-=dt;const g=P.hp-(P._hc||P.hp);if(g>0&&P.ko<=0)P.hp-=g*P.hcK;P._hc=P.hp}else P._hc=0}}
if(typeof BAY_TT!=='undefined'){BAY_TT.push('hcT');BAY_KEM.hcT=['hcK']}
// ===== đấu người =====
{const _=duChiu;duChiu=function(D,G,dt){const M=G.M,h=P.hp+(P.kh||0),V=ST.van&&ST.van.df,co=G.don.some(q=>!q.dot);if(!co&&!(D.s.vdT>0))M.hcT=0;_(D,G,dt);
 if(M.hcT>0&&co){P.hcT=M.hcT;P.hcK=M.hcK}M.hcT=0;M._hc=0;
 if(co&&V&&P.hp+(P.kh||0)<h&&!(D.vG>t0)){D.vG=t0+.25;for(const k in V)if(Math.random()<V[k].p||k==='hoa'||k==='am')guiD(D,'pv',k,Math.round(V[k].p*1000)/1000,V[k].t);if(ST.van.tho)vHien('tho',P,1.1)}}}
{const _=gNhip;gNhip=function(D,dt,now){if(D.G&&D.G.M)D.G.M.khang=ST.res||0;return _(D,dt,now)}}
function vPhan(D,e){   // giáp của đối thủ dội lại mình
 const k=e[1],p=soSo(e[2],0,.6,0),t=soSo(e[3],0,1.5,0),K=Math.min(75,ST.res||0),S=D.s;if(!VAN_C[k]||P.ko>0||P.safe>0||dashInv()||P.hgL||Math.random()>=1-K/75)return;
 if(k==='hoa'){const A=D.G.s[SO_I.ST].atkT;plDot('hoa',3,Math.max(1,A*p/3*defMul(A,khDef())));return}
 if(k==='am'){P.hcT=3;P.hcK=p;vHien('am',P,3);return}
 if(k==='thuy'){const n=Math.hypot(P.x-D.b.x,P.y-D.b.y)||1;S.kb={x:(P.x-D.b.x)/n,y:(P.y-D.b.y)/n,t:.16,v:2*80/.16};vNo(P,'thuy');return}
 if(!VAN_CC[k]||S.mien>0)return;const s=t*(1-K/100);S.choang=s;S.mien=s+3;P.dash=0;if(!(P.ks&&KPD[P.ks.k]&&KPD[P.ks.k].ult))P.ks=null;P.atk=P.rec=0;P.skill=0;vHien(k,P,s);floats.push({x:P.x,y:P.y-165,t:1,s:{moc:'Trói chân!',loi:'Tê liệt!',bang:'Đóng băng!',quang:'Chói mắt!'}[k],c:'#ffd27a'})}
// ===== nguồn đá =====
const vNgau=L=>'dvt-'+L[(Math.random()*L.length)|0],V_NGU=['kim','moc','thuy','hoa','tho'];
{const _=spawnDrops;spawnDrops=function(x,y,L,boss,wolf){const b=B;_(x,y,L,boss,wolf);if(!b||b.fake||b.yt==='con'||b.yt==='xac'||b.st==='ken'||b.yt==='hl')return;const n=b.boss?6:b.tc?2+(b.tg||0):Math.random()<.2?1:0,e=typeof ytEl==='function'&&ytEl(b);if(!n)return;
 const G={};for(let i=0;i<n;i++){const id=e&&VAN_C[e]?'dvt-'+e:vNgau(V_NGU);G[id]=(G[id]||0)+1}for(const id in G){const a=Math.random()*6.283;DROPS.push({id,n:G[id],x,y:y+5,vx:Math.cos(a)*95,vy:Math.sin(a)*48+12,z:0,vz:320,t:0})}}}
const V_QUANG={sat:['kim','tho'],dong:['kim','hoa'],linh:VAN_E,thiet:['kim','tho'],ngoc:['moc','thuy','bang','quang'],huyet:['hoa','am','loi']};
function vMo(k){if(Math.random()>=.35||!V_QUANG[k])return '';const id=vNgau(V_QUANG[k]);invPut(id,1);return ' · +1 '+ITEMS[id].name}
{const _=baoLoot;baoLoot=function(b){const L=_(b);for(let i=0;i<=b.t;i++)L.push([vNgau(VAN_E),3+b.t*2]);return L}}
// ===== hình =====
const vAnh={},pkAnh=u=>{let i=vAnh[u];if(!i){i=vAnh[u]=new Image();i.decoding='async';i.src=withVer(u)}return i.complete&&i.naturalWidth?i:null},V_CHU='assets/ui/dao-van.webp',V_LIEN='assets/fx/lien-van.webp',V_BAN='assets/ui/khac-ban.webp',V_LUA='assets/fx/pk-lua.webp',V_TT='assets/fx/pk-tt.webp',V_NO='assets/fx/pk-no.webp',V_VET='assets/fx/pk-vet.webp',V_KHI='assets/fx/pk-khi.webp';
const V_TTK=['moc','loi','bang','quang','am','tho'],V_KS={moc:[128,.42,8],loi:[132,.5,-48],bang:[150,.41,12],quang:[96,.5,-98],am:[84,.5,-100],tho:[150,.5,-46]};   // cỡ, tâm so với đáy khung, lệch dọc
let VFX=[],vLuot=0;
const vO1=(im,c,r,x,y,S,a=1,fl)=>{const w=im.width/4;ctx.save();ctx.globalAlpha*=Math.max(0,Math.min(1,a));ctx.translate(x,y);if(fl)ctx.scale(-1,1);ctx.drawImage(im,c*w,r*w,w,w,-S/2,-S/2,S,S);ctx.restore()};
// trạng thái đang dính trên người (lặp đều tới khi hết)
function vHien(k,b,D){const c=VFX.find(e=>e.b===b&&e.k===k&&!e.no);if(c&&t0-c.t<c.D&&t0>=c.t){c.D=Math.max(c.D,t0-c.t+D);return}if(VFX.length>18)VFX.shift();VFX.push({k,b,D,t:t0})}
// chớp nổ lúc trúng đòn, lần lượt theo các hệ có trên vũ khí
function vNo(b,k){if(b._vn>t0&&b._vn<t0+1)return;b._vn=t0+.12;if(!k){const id=EQUIP[PBV?5:2],g=id&&ITEMS[id]&&ITEMS[id].gear;if(!g||!g.v)return;const T=[...new Set(g.v)];k=VAN_K[T[vLuot++%T.length]]}
 if(VFX.length>18)VFX.shift();VFX.push({k,b,no:1,D:.32,t:t0,dx:(Math.random()-.5)*26,dy:(Math.random()-.5)*26,fl:b.x<P.x})}
// lửa bám trên thân, dùng cho mọi kiểu thiêu đốt
const LUA_D=[[-.3,-52,82],[.28,-70,84],[-.02,-28,98],[.38,-26,70],[-.42,-18,68],[.04,-92,66]];   // chỗ lửa bén trên thân: lệch ngang, cao, cỡ
function pkLua(x,y,sc,a,seed=0){const im=pkAnh(V_LUA);if(!im)return;const n=gfxFx()?6:4;for(let i=0;i<n;i++){const [u,h,z]=LUA_D[i],f=Math.floor(t0*12+i*2.6+seed*3.7)%8,S=z*sc*(.92+.12*Math.sin(t0*5+i*1.9));vO1(im,f%4,f>>2,x+u*72*sc+Math.sin(t0*3+i)*1.5,y+h*sc-S*.2,S,a*.93,(i+seed)&1)}}
const vCo=(b,k)=>VFX.some(e=>e.b===b&&e.k===k&&!e.no&&t0-e.t<e.D);
{const _=boarFxFront;boarFxFront=function(){const b=B,L=[];for(const [k,f] of [['loi','par'],['bang','frz'],['quang','blind'],['moc','rootT']])if(b[f]>0&&vCo(b,k)){L.push([f,b[f]]);b[f]=0}try{_()}finally{for(const [f,v] of L)b[f]=v}}}   // trạng thái do đạo văn thì không vẽ chồng hình cũ
function vVe(){const lua=P.dots&&Object.keys(P.dots).some(k=>k!=='doc');if(lua&&P.ko<=0)pkLua(P.x,P.y,.92,.9,1);if(!VFX.length)return;VFX=VFX.filter(e=>t0-e.t<e.D&&t0>=e.t&&(e.no||e.b===P||e.b.st!=='dead'));const tt=pkAnh(V_TT),no=pkAnh(V_NO);
 for(const e of VFX){const b=e.b,ta=b===P||b.ta,x=ta?P.x:b.x,y=(ta?P.y:b.y)-(b.h||0),s=ta?1:Math.max(.85,Math.min(2,(b.sc||1)*(b.boss||b.tc?1.3:1))),t=t0-e.t;if(x<VIEW.x0-140||x>VIEW.x1+140)continue;
  if(e.no){if(no)vO1(no,Math.min(3,t/e.D*4|0),VAN_E.indexOf(e.k),x+e.dx*s,y-50*s+e.dy*s,132*Math.min(1.35,s),1,e.fl);continue}
  if(!tt)continue;const [S0,m,dy]=V_KS[e.k],S=S0*s*Math.min(1,.6+t*4),cy=m===.5?y+dy*s:y+dy*s-S*m;vO1(tt,Math.floor(t0*(e.k==='loi'?14:e.k==='bang'?5:8))%4,V_TTK.indexOf(e.k),x,cy,S,Math.min(1,t*8,(e.D-t)*5)*.95)}}
{const _=drawKP;drawKP=function(){_();if(!SG)vVe()}}
const pkChinh=g=>{const D={};let m=0,k='';for(const c of g.v||''){D[c]=(D[c]||0)+1;if(D[c]>m){m=D[c];k=VAN_K[c]}}return k};
function pkLuon(sau){   // pháp khí lượn quanh người, linh khí cuộn quanh nó theo phẩm
 const id=EQUIP[5],it=id&&ITEMS[id];if(!it||P.ko>0||typeof hvKhuat==='function'&&!SG&&hvKhuat())return;const a=t0*1.25,s=Math.sin(a),im=pkAnh(it.iv||it.icon);if(s<0!==!!sau||!im)return;
 const x=P.x+Math.cos(a)*74,y=P.y-82+s*20+Math.sin(t0*2.7)*4,g=it.gear||{},ph=vPh(g),ki=!!it.weapon,r=ki?Math.PI*.75+Math.sin(t0*1.7)*.1:Math.sin(t0*1.7)*.12,S=(ki?92:g.lb?88:70)*(sau?.88:1),kh=ph&&pkAnh(V_KHI),w=S*(ki?1.5:1.75),f=Math.floor(t0*7)%4,q=kh?kh.width/4:0;
 ctx.save();ctx.globalAlpha=.22;ctx.fillStyle='#0a1412';ctx.beginPath();ctx.ellipse(x,P.y+s*14,S*.24,S*.09,0,0,6.2832);ctx.fill();ctx.restore();
 if(kh)ctx.drawImage(kh,f*q,(ph-1)*q,q,q*.52,x-w/2,y-w/2,w,w*.52);
 ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.drawImage(im,-S/2,-S/2,S,S);ctx.restore();
 if(kh)ctx.drawImage(kh,f*q,(ph-1+.52)*q,q,q*.48,x-w/2,y-w/2+w*.52,w,w*.48)}
{const _=drawRootBack;drawRootBack=function(){_();pkLuon(1)}}
{const _=drawRootFront;drawRootFront=function(){_();pkLuon(0)}}
// vệt chém của vũ khí có đạo văn: đổi hẳn sang vệt theo hệ
{const _=vetDraw;vetDraw=function(q){const id=EQUIP[2],g=id&&ITEMS[id]&&ITEMS[id].gear,im=g&&g.v&&!q.th&&pkAnh(V_VET);if(!im)return _(q);if(q.vk===undefined){const T=[...new Set(g.v)];q.vk=VAN_E.indexOf(VAN_K[T[vLuot%T.length]])}
 const k=q.t/q.life,e=1-(1-Math.min(1,k/.4))**2,S=q.r*2.95,w=im.width/3;ctx.save();ctx.translate(P.x,P.y-44);ctx.scale(1,.88);ctx.rotate(q.a+q.s*(e-1)*.9);ctx.translate(q.r*.42,0);ctx.rotate(Math.PI/2);if(q.s<0)ctx.scale(-1,1);ctx.globalAlpha=k<.5?1:Math.max(0,2-k*2);const c=Math.max(.05,e);
 ctx.beginPath();ctx.rect(-S/2,-S/2,S*c,S);ctx.clip();ctx.drawImage(im,q.vk%3*w,(q.vk/3|0)*w,w,w,-S/2,-S/2,S,S);ctx.restore()}}
// ===== bàn khắc văn (một mục trong bảng Thợ Rèn / Lò Rèn) =====
const VK_={k:'kim',res:null,fx:[],lien:null,busy:0,raf:0,tay:0};
{const b=document.createElement('button');b.dataset.t='khac';b.textContent='🔮 Khắc Văn';CHP.querySelector('[data-t="fix"]').before(b);b.onclick=()=>{CHS.t='khac';CHS.res=null;CHS.to=null;VK_.res=null;chRender()};chBtn.innerHTML='<b>⭐ Cường Hóa · Khắc Văn</b>'}
let vKe=null;   // chuỗi khắc ô đang diễn: {L, t, id}
const O_NHIP=95;
const vO=i=>{const v=i%12,r=i/12|0,a=v*Math.PI/6-Math.PI/2+(r===1?Math.PI/12:0),R=[.388,.571,.7927][r];return [Math.cos(a)*R*.5+.5,Math.sin(a)*R*.5+.5,r?.1:.066]};
const vTi=g=>Math.min(1,VAN_TL[Math.min(2,vN(g)/12|0)]+fgStar()*.02),vLienTi=()=>Math.min(1,LIEN_TL+fgStar()*.02);
const vKhoa=g=>{const n=vN(g);return n>=VAN_MAX?(P.lv<13?'Liên Văn cần Trúc Cơ Kỳ':''):P.lv<VAN_LV[n/12|0]?'Khắc văn '+VAN_PN[(n/12|0)+1]+' cần Luyện Khí Tầng '+VAN_LV[n/12|0]:''};
function vKhac(id,k){const g=ITEMS[id].gear;if(g.vc||vN(g)>=(g.o||0)||vKhoa(g)||!invTake('dvt-'+k,1))return -1;const ok=Math.random()<vTi(g);if(ok)g.v=(g.v||'')+VAN_C[k];khiExp(ok?2:1);return ok?1:0}
function vLien(id){const g=ITEMS[id].gear;if(g.vc||g.o!==VAN_MAX||vN(g)<VAN_MAX||vKhoa(g))return -1;const ok=Math.random()<vLienTi();if(ok)g.vc=1;else g.v=g.v.slice(0,-LIEN_VO);khiExp(ok?20:4);return ok?1:0}
function vXong(id){const g=ITEMS[id].gear;g.d=Math.min(gMax(g),gDur(g));gRefresh(id);syncWeapon();charPanel.refresh();if(started)saveNow()}
{const _=chRender;chRender=function(){const kv=CHS.t==='khac';CHP.classList.toggle('kv',kv);if(!kv){_();const g=CHS.id&&ITEMS[CHS.id]&&ITEMS[CHS.id].gear;if(g&&g.set==='phk'&&(CHS.t==='up'||CHS.t==='heir'))cq('chR').innerHTML='<div class="chh">'+ITEMS[CHS.id].name+'</div><div class="chn">Món này không cường hoá bằng sao. Khắc thêm đạo văn ở mục Khắc Văn để lên phẩm, chỉ số chính lớn theo.</div>';return}
 CHP.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t==='khac'));cq('chW').innerHTML='💎 '+fmtN(invN(STONE_ID));
 const W=wornGear(),A=W.concat(bagGear());if(!A.includes(CHS.id))CHS.id=A[0]||null;const L=cq('chL'),R=cq('chR'),y=L.scrollTop;
 L.innerHTML=A.length?'<div class="chg">'+A.map(id=>gTile(id,id===CHS.id,W.includes(id))).join('')+'</div>':'<div class="chn">Chưa có trang bị nào để khắc. Thợ Rèn có bán pháp khí.</div>';L.scrollTop=y;
 L.querySelectorAll('.cht').forEach(b=>b.onclick=()=>{if(VK_.busy)return;CHS.id=b.dataset.id;VK_.res=null;VK_.tay=0;SFX.play('step');chRender()});if(!CHS.id){R.innerHTML='';return}
 const id=CHS.id,it=ITEMS[id],g=it.gear,n=vN(g),ph=vPh(g),kh=vKhoa(g),co=invN('dvt-'+VK_.k),D=vDong(g,g.p),full=n>=VAN_MAX,day=!full&&n>=(g.o||0);
 if(!cq('vkC'))R.innerHTML='<canvas id="vkC" width="580" height="580"></canvas><div id="vkR"></div>';
 if(!g.o||vKe){const tn=vTay(g),q=O_BANG[tn];cq('vkR').innerHTML='<div class="vkt"><b>'+it.name+'</b><small>Bước cuối của luyện chế: khắc ô ấn</small></div><div class="chn">Mỗi ô ấn chứa một đạo văn. Khắc lần lượt từng ô, hỏng '+O_LOI+' lần thì dừng và giữ số ô đã có. Mỗi món chỉ khắc một lần.</div><div class="chrow"><span>Tay nghề khi luyện</span><b>'+O_TN[tn]+'</b></div><div class="chrow"><span>1–12 ô · Hạ</span><b>'+q[0]+'%</b></div><div class="chrow"><span>13–24 ô · Trung</span><b>'+q[1]+'%</b></div><div class="chrow"><span>25–36 ô · Thượng</span><b>'+q[2]+'%'+(q[3]?' <small>(đủ 36: '+q[3]+'%)</small>':'')+'</b></div><div class="vkb"><button class="chgo'+(vKe?' dis':'')+'" id="vkO">🔨 Khắc Ô Ấn</button></div>';
  cq('vkO').onclick=()=>{if(vKe||VK_.busy)return;if(P.lv<4){toast('Luyện Khí Tầng 4 mới khắc được ô ấn');return}const L=vMoO(id);if(!L)return;VK_.busy=1;vKe={L,id,t:performance.now(),i:-1};vXong(id);chRender();setTimeout(()=>{vKe=null;VK_.busy=0;const ph=vPh(g);VK_.res={ok:1,s:'✦ '+g.o+' ô ấn · '+VAN_PN[ph]};SFX.play(ph>=3?'ascend':'perfect');if(!CHP.hidden)chRender()},L.length*O_NHIP+500)};if(!VK_.raf)VK_.raf=requestAnimationFrame(vBan);return}
 cq('vkR').innerHTML='<div class="vkt"><b style="color:'+VAN_PC[ph]+'">'+it.name+'</b><small>'+VAN_BAC(g)+VAN_PN[ph]+' · '+n+' / '+g.o+' ô'+(n&&vThuan(g)?' · thuần '+VAN_N[pkChinh(g)]:'')+'</small></div>'+(VK_.res?'<div class="chres '+(VK_.res.ok?'ok':'no')+'">'+VK_.res.s+'</div>':'')+
  (g.vc||full||day?'':'<div class="vke">'+VAN_E.map(k=>'<button data-k="'+k+'" class="'+(k===VK_.k?'on':'')+(invN('dvt-'+k)?'':' het')+'">'+cImg('dvt-'+k)+'<i>'+invN('dvt-'+k)+'</i></button>').join('')+'</div><div class="chn"><b>'+VAN_N[VK_.k]+'</b>: '+VAN_T[VK_.k]+' +'+vPct(VAN_P[VK_.k]*(vGiap(g.p)?VAN_GIAP:1))+' mỗi văn'+(vGiap(g.p)?' (giáp tính 1/4)':'')+'</div>')+
  (D.length?'<div class="vkd">'+D.map(q=>'<div><b>'+q[0]+'</b><span>'+q[1]+'</span></div>').join('')+'</div>':'')+
  (g.vc?'<div class="chn">36 đạo văn đã liên kết. Đây là đỉnh của '+VAN_BAC(g).trim()+'.</div>':day?'<div class="chn">Đã đầy '+g.o+' ô ấn. Muốn lên phẩm cao hơn thì phải luyện món nhiều ô hơn.</div>':kh?'<div class="chn no">🔒 '+kh+'</div>':'<div class="chrow"><span>'+(full?'Liên Văn':'Tỷ lệ khắc')+'</span><b class="'+((full?vLienTi():vTi(g))>=.6?'ok':'no')+'">'+Math.round((full?vLienTi():vTi(g))*100)+'%</b></div><div class="chn">'+(full?'Thành: Cực Phẩm, mọi hiệu ứng ×1,5. Hỏng: vỡ '+LIEN_VO+' văn cuối.':'Hỏng thì chỉ mất đá, văn đã khắc còn nguyên.')+'</div>')+
  (g.set==='phk'?'<div class="chn">Đạo văn chạy theo skill của chính món này. Riêng Thổ có ngay.</div>':vGiap(g.p)?'<div class="chn">Pháp khí bị động: mặc trên người là có, chạy lên kẻ đánh trúng bạn.</div>':'')+
  '<div class="vkb">'+(g.vc||day?'':full?'<button class="chgo'+(kh?' dis':'')+'" id="vkL">✦ Liên Văn</button>':'<button class="chgo'+(kh||!co?' dis':'')+'" id="vk1">Khắc 1</button><button class="chgo'+(kh||!co?' dis':'')+'" id="vk5">Khắc 5</button>')+(n&&!g.vc?'<button class="chgo ghost" id="vkT">'+(VK_.tay?'Chắc chứ?':'Tẩy 1')+'</button>':'')+'</div>';
 cq('vkR').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{VK_.k=b.dataset.k;VK_.tay=0;chRender()});
 const chay=async lan=>{if(VK_.busy)return;if(kh){toast(kh);return}if(!co){toast('Hết Đạo Văn Thạch hệ '+VAN_N[VK_.k]);return}VK_.busy=1;VK_.tay=0;let ok=0,hu=0;for(let i=0;i<lan;i++){const n0=vN(g),r=vKhac(id,VK_.k);if(r<0)break;SFX.play(r?'hitH':'shatter');VK_.fx.push({i:Math.min(35,n0),k:VK_.k,ok:r,t:performance.now()});r?ok++:hu++;await new Promise(q=>setTimeout(q,lan>1?170:120))}VK_.busy=0;const ph1=vPh(g);VK_.res={ok:ok>0,s:(ok?'Thành '+ok:'')+(ok&&hu?' · ':'')+(hu?'hỏng '+hu:'')+(ph1>ph?' · lên '+VAN_PN[ph1]+'!':'')};if(ph1>ph)SFX.play('perfect');vXong(id);if(!CHP.hidden)chRender()};
 const o=(i,f)=>{const b=cq(i);if(b)b.onclick=f};o('vk1',()=>chay(1));o('vk5',()=>chay(5));
 o('vkT',()=>{if(VK_.busy)return;if(!VK_.tay){VK_.tay=1;VK_.res={ok:0,s:'Tẩy văn cuối ('+VAN_N[VAN_K[g.v.slice(-1)]]+'), không trả lại đá'};chRender();return}VK_.tay=0;VK_.res=null;g.v=g.v.slice(0,-1);vXong(id);chRender()});
 o('vkL',()=>{if(VK_.busy)return;if(kh){toast(kh);return}VK_.busy=1;SFX.play('voidOpen');VK_.lien={t:performance.now(),ok:-1};setTimeout(()=>{const r=vLien(id);VK_.lien.ok=r;SFX.play(r?'ascend':'shatter');setTimeout(()=>{VK_.busy=0;VK_.res={ok:r,s:r?'✦ Liên Văn thành công, đạt Cực Phẩm!':'Liên Văn thất bại, vỡ '+LIEN_VO+' văn cuối'};vXong(id);if(!CHP.hidden)chRender()},1100)},700)});
 if(!VK_.raf)VK_.raf=requestAnimationFrame(vBan)}}
function vBan(){const c=cq('vkC');if(!c||CHP.hidden||CHS.t!=='khac'){VK_.raf=0;return}VK_.raf=requestAnimationFrame(vBan);const x=c.getContext('2d'),S=580,now=performance.now(),b=pkAnh(V_BAN),ch=pkAnh(V_CHU),ln=pkAnh(V_LIEN),it=ITEMS[CHS.id];if(!it)return;const g=it.gear;x.clearRect(0,0,S,S);if(b)x.drawImage(b,0,0,S,S);
 // ô chưa khắc thì bịt lại bằng mặt đá; đang diễn thì mở dần từng ô
 let mo=g.o||0;if(vKe&&vKe.id===CHS.id){const j=Math.min(vKe.L.length,((now-vKe.t)/O_NHIP|0)+1);mo=0;for(let i=0;i<j;i++)mo+=vKe.L[i];if(j-1>vKe.i){vKe.i=j-1;const ok=vKe.L[j-1];VK_.fx.push({i:Math.min(35,ok?mo-1:mo),k:'quang',ok,t:now});SFX.play(ok?'hit':'shatter')}}
 for(let i=mo;i<VAN_MAX;i++){const [u,v,z]=vO(i),r=S*(z>.08?.04:.027);x.fillStyle='#313c3e';x.beginPath();x.arc(u*S,v*S,r,0,6.2832);x.fill();x.strokeStyle='rgba(12,18,20,.7)';x.lineWidth=1.5;x.stroke();x.fillStyle='rgba(120,140,136,.28)';x.beginPath();x.arc(u*S,v*S,r*.13,0,6.2832);x.fill()}
 if(ch)[...(g.v||'')].forEach((q,i)=>{const [u,v,z]=vO(i),w=z*S*(1+.05*Math.sin(now/300+i));x.globalAlpha=.86+.14*Math.sin(now/400+i*.7);x.drawImage(ch,VAN_E.indexOf(VAN_K[q])*128,0,128,128,u*S-w/2,v*S-w/2,w,w)});x.globalAlpha=1;
 if(g.vc){x.save();x.globalCompositeOperation='lighter';x.strokeStyle='rgba(255,214,110,'+(.4+.2*Math.sin(now/350))+')';x.lineWidth=2.5;for(let r=0;r<3;r++){x.beginPath();for(let i=0;i<=12;i++){const p=vO(r*12+(i*5)%12);i?x.lineTo(p[0]*S,p[1]*S):x.moveTo(p[0]*S,p[1]*S)}x.stroke()}x.restore()}
 const im=pkAnh(it.icon);if(im){const w=S*.2,y=Math.sin(now/600)*4;x.drawImage(im,S/2-w/2,S/2-w/2+y,w,w)}
 VK_.fx=VK_.fx.filter(e=>now-e.t<520);for(const e of VK_.fx){const [u,v,z]=vO(e.i),t=(now-e.t)/520,R=z*S*(.6+t*1.5),q=x.createRadialGradient(u*S,v*S,0,u*S,v*S,R);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=1-t;q.addColorStop(0,e.ok?'#fff':'#ff8a70');q.addColorStop(.35,e.ok?'rgba('+VAN_M[e.k]+',.8)':'rgba(255,60,40,.6)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(u*S-R,v*S-R,R*2,R*2);x.restore()}
 const L=VK_.lien;if(L&&ln){const t=(now-L.t)/1000,w=S*(L.ok===1?1.04:.98);let f=0,r=0;if(L.ok<0){f=Math.min(1,t/.35|0)}else{const q=t-.7;r=L.ok?0:1;f=L.ok?(q<.6?2:3):q<.25?1:q<.6?2:3;if(q>1.1)VK_.lien=null}x.save();x.globalCompositeOperation='lighter';x.drawImage(ln,f*256,r*256,256,256,S/2-w/2,S/2-w/2,w,w);x.restore()}}
function vThu(){for(const k of VAN_E)invPut('dvt-'+k,60);for(const p in PK_LOAI){invPut('pk-'+p,1);const g=ITEMS[INV[INV.length-1].id].gear;if(g&&g.set==='phk')g.tn=3};charPanel.refresh();return 'Nhận 60 viên mỗi hệ và 4 pháp khí'}
// ===== luyện chế Ấn, Chuông, Gương, Hồ Lô ở Lò Rèn: không cần Khí Đồ, tay nghề quyết định tỷ lệ khắc ô ấn =====
const PK_P=['an','chuong','guong','holo'];
FG_MAT.phk={an:{'linh-khoang':4,'quang-dong':6,'da-trao':2},chuong:{'quang-dong':10,'linh-khoang':3,'han-chau':1},guong:{'quang-dong':6,'linh-khoang':4,'ho-hoa-chau':1},holo:{'linh-khoang':5,'to-nhen':3,'duoi-ho':2}};
FG_REQ.phk=26;FG_T.phk=1.3;FG_LKN.phk=4;Object.assign(GSETS.find(x=>x.k==='phk').pn,Object.fromEntries(PK_P.map(p=>[p,PK_LOAI[p][0]])));
