// So tài giữa hai người chơi thật.
// Cách chạy: mỗi máy tự diễn lại đối thủ bằng chính mã chiêu của game. Mỗi người chơi khác là một "bóng" có bộ trạng thái riêng (P, ST, chiêu đang bay…);
// khi cần cập nhật hoặc vẽ bóng thì tráo bộ đó vào chỗ các biến chung, chạy xong tráo lại. Tâm ma sau này dùng lại được cách này.
// Máy của người BỊ đánh quyết định trúng hay không (né trên màn hình mình là né được), rồi báo lại số sát thương cho người đánh.
// Trong trận P là một bản sao, hết trận bỏ đi: luyện tập, thuần thục, độ bền, tu vi trong trận không lọt vào bản lưu.
// Chỉ số thật: đúng 100% sát thương, Sinh Lực, hồi máu của chính mình, không luật giảm nào; dùng được cả đan, phù, trận, Ngự Kiếm, Thổ Tường (đồ dùng rồi là mất thật). Ngang cấp: chỉ võ công và thuộc tính, sát thương ×0,4, hồi máu ×0,4.
const DU_K=[1,.4],DU_HOI=[1,.4],DU_CH=[2,1],DU_T=300,DU_XA=900,NG_MAX=12,SO_CANH=['home','town','wild','mine','dam'];   // sát thương giữa người với người, hồi máu trong trận, giờ tối đa (giây), khoảng cách nhận lời, số người vẽ cùng lúc
const SO_P=['name','root','law','km','lv','peak','tr','lt','tp','perm','kp','title','prof','lifeExtra','age','trdk','dc','weak','khieu'];
// LKS: những người chơi ở gần đang được nối để đánh tự do ngoài Hoang Dã · TU: trạng thái trúng đòn của mình khi đánh tự do · AN: mình đang ẩn thân
const LK_MAX=5,LK_XA=1000,LKS=[],TU={choang:0,mien:0,nang:0,kb:null,do:0,danh:-1e9,ke:null,ve:0};let AN=false,soFN=0;
let DU=null,SG=null;   // trận đang đánh · bóng đang được tráo vào
// ===== tráo trạng thái =====
const SO_V='P,ST,EQUIP,BUFF,HOT,EL,ES,ES2,E2,AIM,KAIM,EPK,KCD,KPR,KPT,KULT,KMUL,FXA,VET,vetArm,VS,DSH,TGT,BOARS,B,FORMS,TS,held,joy,floats,P8K,DQ,DP,TRX,TRB,TRP,TRS,PXF,PX_FLY,PX_TR,AO,KC,DTH,PX,PH_CD,PH_TT,PH_DTS,PN_FX,PNA,PNQ,SWD,STR,HGS,HGP,ACP,HTS,PBS,LKV,ANS';
const soLay=new Function('return ['+SO_V+']'),soDat=new Function('a','['+SO_V+']=a'),SO_I={};SO_V.split(',').forEach((k,i)=>SO_I[k]=i);
const soKPush=KPR.push,soKPR=()=>{const a=[];a.push=soKPush;return a};
function soSao(o,d=0){   // bản sao sâu của dữ liệu thường; ảnh, hàm và yêu thú giữ nguyên
 if(!o||typeof o!=='object'||d>7)return o;if(Array.isArray(o))return o.map(v=>soSao(v,d+1));if(o instanceof Set)return new Set(o);
 if(Object.getPrototypeOf(o)!==Object.prototype)return o;const r={};for(const k in o)r[k]=d===0&&(k==='tgt'||k==='ks')?null:soSao(o[k],d+1);return r}
const SO_P0=soSao(P);   // nhân vật trắng, lấy lúc vừa nạp game
const soTrang=P1=>{const a=soLay(),z=(k,v)=>{a[SO_I[k]]=v};z('P',P1);z('EQUIP',Array(8).fill(null));z('BUFF',{});z('HOT',[]);z('EL',{});z('ES',{thoCd:0,amCd:0,heal:0,kimHit:0,thuyHit:0,thuyFlip:0,wall:null});
 z('ES2',{cd:{},prevS:false,told:1});z('E2',[]);z('AIM',null);z('KAIM',null);z('EPK',null);z('KCD',{});z('KPR',soKPR());z('KPT',[]);z('KULT',0);z('KMUL',0);z('FXA',[]);z('VET',[]);z('vetArm',0);
 z('VS',{proc:0,cd:0,fx:[],motes:[],trail:[],fly:[],tr:0,cine:null});z('DSH',{tr:[],on:0,gh:0});z('TGT',{b:null,t:0});z('BOARS',[]);z('FORMS',[]);z('TS',{hs:0,slow:0,shk:0,shm:0});
 z('held',{up:0,down:0,left:0,right:0});z('joy',{x:0,y:0});z('floats',[]);z('P8K',null);z('DQ',null);z('DP',null);soDo(z);return a};
// phù, trận, phi kiếm đang bay của riêng một người
function soDo(z){z('HGS',null);z('HTS',null);z('ANS',null);z('PBS',null);z('LKV',[]);z('HGP',{k:'',t:0});z('ACP',[]);for(const k of ['TRX','TRB','PXF','PX_FLY','PX_TR','PN_FX','SWD','STR'])z(k,[]);for(const k of ['TRP','TRS','PNA','PNQ'])z(k,null);z('AO',{t:0,sw:0,p:1});z('KC',{hp:0,max:0,fl:0,t:0});z('DTH',{d:0,x:0,y:0});z('PX',{hide:0,arr:0,aoe:0});z('PH_CD',{t:0,m:1.2});z('PH_TT',0);z('PH_DTS',0)}
function voi(G,f){if(SG)return f();const s=soLay();soDat(G.s);SG=G;try{return f()}finally{G.s=soLay();soDat(s);SG=null}}
// ===== chặn những việc không được làm khi đang diễn bóng =====
{const _=toast;toast=function(s){if(!SG)_(s)}}{const _=syncElBar;syncElBar=function(){if(!SG)_()}}{const _=setMed;setMed=function(v){if(SG)P.med=v?1:0;else if(!(DU&&v))_(v)}}
{const _=trainHit;trainHit=function(){if(!SG&&!DU)_()}}{const _=trainHurt;trainHurt=function(){if(!SG&&!DU)_()}}{const _=trainGain;trainGain=function(k){if(!SG&&!DU)_(k)}}
{const _=tpGain;tpGain=function(n){if(!SG&&!DU)_(n)}}{const _=profExp;profExp=function(...a){if(!SG&&!DU)_(...a)}}{const _=dbWear;dbWear=function(...a){return SG||DU?false:_(...a)}}
// bóng không đụng tới túi đồ và giao diện của mình
{const _=invN;invN=function(id){return SG?1e9:_(id)}}{const _=invTake;invTake=function(id,n){return SG?true:_(id,n)}}{const _=invPut;invPut=function(id,n){return SG?true:_(id,n)}}
{const _=qsTick;qsTick=function(dt){if(!SG)_(dt)}}{const _=phUi;phUi=function(dt){if(!SG)_(dt)}}{const _=qiTick;qiTick=function(dt){if(!SG)_(dt)}}{const _=phNhac;phNhac=function(){if(!SG)_()}}{const _=trBtns;trBtns=function(){if(!SG)_()}}
{const _=charPanel.refresh;charPanel.refresh=()=>{if(!SG)_()}}
{const _=hitStop;hitStop=function(s){if(!DU&&performance.now()-TU.danh>5000)_(s)}}{const _=slowMo;slowMo=function(s){if(!DU&&performance.now()-TU.danh>5000)_(s)}}
// trong trận: không lưu, không đổi cảnh, không mở bảng nhân vật. Đan, phù, trận, Ngự Kiếm, Thổ Tường: chỉ khi đấu chỉ số thật
const duCam=s=>{if(!DU||SG)return false;toast(s);return true},duDo=()=>{if(!DU||SG)return false;if(DU.m){toast('Đấu ngang cấp: không dùng đan, phù, trận, Ngự Kiếm, Thổ Tường');return true}return DU.t<0||!!DU.xong||DU.choang>0};
const DU_DAN=new Set(['sinh-co','hoi-khi','bo-huyet','song-nguyen','hoi-xuan','cuong-luc','thiet-bi','khinh-than','bao-huyet','kim-cang','nguyen-linh','thong-mach','trang-khi']);
const duDung=id=>{const it=ITEMS[id];return !!it&&(it.phu?it.phu.k!=='don':it.trk?it.trk.k!=='tu'&&it.trk.k!=='du':!!it.k&&DU_DAN.has(it.k))};   // món nào dùng được trong trận
{const _=saveNow;saveNow=function(m){return DU?false:_(m)}}{const _=goScene;goScene=function(t){if(!DU)_(t)}}
{const _=usePill;usePill=function(id,...a){if(DU&&!SG){if(duDo())return false;if(!duDung(id)){toast((ITEMS[id]||{}).name+' không dùng được khi so tài');return false}}return _(id,...a)}}
{const _=usePhu;usePhu=function(id,...a){if(DU&&!SG&&(duDo()||!duDung(id)))return false;return _(id,...a)}}
{const _=trDeploy;trDeploy=function(id,...a){if(DU&&!SG&&(duDo()||!duDung(id)))return false;return _(id,...a)}}
{const _=skill;skill=function(){return duDo()?false:_()}}{const _=castWall;castWall=function(){if(!duDo())_()}}{const _=lcOpen;lcOpen=function(){if(!duCam('Đang so tài'))_()}}
for(const k of ['charBtn','nhanBtn']){$(k).addEventListener('pointerdown',e=>{if(DU){e.stopImmediatePropagation();e.preventDefault();duCam('Đang so tài: không mở bảng nhân vật, nhẫn trữ vật')}},true);$(k).addEventListener('click',e=>{if(DU){e.stopImmediatePropagation()}},true)}
addEventListener('keydown',e=>{if(DU&&/^[cib]$/i.test(e.key))e.stopImmediatePropagation()},true);
// người chơi khác nằm trong BOARS để chiêu của mình chạm được, nhưng bộ não yêu thú, lãnh thổ, bản đồ… chạy thì tạm lấy ra
function ngCong(){if(DU||SG)return;for(const L of LKS)if(L.b.co&&!BOARS.includes(L.b))BOARS.push(L.b)}
function ngTru(){for(let i=BOARS.length-1;i>=0;i--)if(BOARS[i].ng)BOARS.splice(i,1)}
const ngVang=f=>{if(!LKS.length||DU||SG)return f();ngTru();try{return f()}finally{ngCong()}};
{const _=updateWolves;updateWolves=function(dt){if(!DU)ngVang(()=>_(dt))}}{const _=updateBoss;updateBoss=function(dt){if(!DU)ngVang(()=>_(dt))}}{const _=updateMinimap;updateMinimap=function(dt){if(!DU)ngVang(()=>_(dt));else if(started)trTick(dt)}}
{const _=trTick;trTick=function(dt){if(SG||DU||!LKS.length)return _(dt);ngCong();try{_(dt)}finally{ngTru()}}}
{const _=pickTarget;pickTarget=function(){const t=_();return t&&t.ng&&t.hid&&!(TGT.lock&&TGT.b===t)?ngVang(_):t}}
{const _=switchScene;switchScene=function(to){lkDongHet();const cu=scene;_(to);if(TU.ve){TU.ve=0;P.ko=0;P.hp=ST.hp;P.hurt=0;P.dots=null;P.safe=5}else if(to==='wild'&&cu==='home')P.safe=Math.max(P.safe||0,5)}}
// ===== so tài ngang cấp: hai bên cùng một bộ chỉ số, chỉ khác linh căn, công pháp và loại vũ khí =====
function duBang(s){const k=SER[Math.max(1,P.lv)];s.hp=Math.round(600*k);s.mp=Math.round(400*k);s.def=Math.round(22*k*(EL.kim?1+.15*elPow('kim'):1));s.atk=s.atkT=Math.round(34*k);s.cr=s.crT=12;s.cd=175;s.spd=125;s.res=0;return s}
{const _=calcStats;calcStats=function(){const s=_();return P.bang?duBang(s):s}}
function duSan(L){   // sửa nhân vật đang ở trong P (bản sao) cho ngang cấp
 P.bang=1;P.lv=L;P.tp.main=P.tp.sub=null;P.km={};P.age=16;if(P.root){P.root.pc={};for(const k of P.root.el)P.root.pc[k]=60}
 for(const id in P.kp.learned)if(ITEMS[id])P.kp.learned[id]=kpNeed(id,2)+1;
 const w=EQUIP[2]||null;EQUIP=[null,null,w,null,null,null,null,null];syncWeapon()}
// ===== hồ sơ chiến đấu gửi cho người khác =====
function soHoSo(){const p={};for(const k of SO_P)if(P[k]!==undefined)p[k]=P[k];
 p.age=Math.floor(P.age);p.prof=Object.fromEntries(Object.entries(P.prof).map(([k,v])=>[k,{on:v.on,exp:0,star:v.star}]));p.kp=Object.assign({},p.kp,{learned:Object.fromEntries(Object.entries(P.kp.learned).map(([k,v])=>[k,typeof v==='number'?Math.floor((v-1)/25)*25+1:v]))});p.tp=Object.assign({},p.tp,{learned:Object.fromEntries(Object.entries(P.tp.learned).map(([k,v])=>[k,typeof v==='number'?Math.floor(v/100)*100:v]))});
 const g=[],e=EQUIP.map((id,i)=>{const it=id&&ITEMS[id];if(!it)return null;if(!it.inst)return id;g.push({i,t:it.tpl,mk:it.gear.mk,st:it.gear.st,sb:it.gear.subs,e:it.gear.e||0,d:gDur(it.gear),b:it.gear.b||{},v:it.gear.v||'',vc:it.gear.vc||0,o:it.gear.o||0,lb:it.gear.lb||0});return null});
 return JSON.stringify({v:2,p,g,e})}
const soSo=(v,a,b,d)=>typeof v==='number'&&isFinite(v)?Math.max(a,Math.min(b,v)):d;
function soBong(uid,txt){   // dựng bóng từ hồ sơ; dữ liệu từ máy người khác nên phải lọc trước
 let d;try{d=JSON.parse(txt)}catch(_){return null}if(!d||d.v!==2||!d.p||typeof d.p.name!=='string'||!Array.isArray(d.g)||!Array.isArray(d.e)||!saveClean({v:1,p:d.p,inv:[],eq:d.e,g:d.g}))return null;
 const P1=soSao(SO_P0);for(const k of SO_P)if(k in d.p)P1[k]=saveMix(P1[k],d.p[k]);
 P1.lv=soSo(P1.lv,0,16,1)|0;P1.name=P1.name.slice(0,16);P1.age=soSo(P1.age,0,400,16);
 if(P1.root)if(!Array.isArray(P1.root.el)||!P1.root.el.every(k=>EL_KEYS.includes(k)))return null;
 for(const k in P1.kp.learned)if(!ITEMS[k]||!ITEMS[k].def||!KPD[ITEMS[k].def.k])delete P1.kp.learned[k];P1.kp.eq=[null,null,null,null,null];
 if(P1.tp.main&&!ITEMS[P1.tp.main])P1.tp.main=null;if(P1.tp.sub&&(!ITEMS[P1.tp.sub]||!ITEMS[P1.tp.sub].def||ITEMS[P1.tp.sub].def.hg))P1.tp.sub=null;if(P1.title&&!P1.prof[P1.title])P1.title=null;
 const eq=d.e.slice(0,8).map(id=>id&&ITEMS[id]&&!ITEMS[id].inst?id:null);while(eq.length<8)eq.push(null);const ids=[];
 for(const g of d.g.slice(0,8)){const T=ITEMS[g.t];if(!T||!T.gear||T.inst||!(g.mk in GMV)||!Array.isArray(g.sb)||!g.sb.every(k=>k in GSV)||!g.st)continue;
  const id='nguoi-'+(++soN);gearBuild(g.t,id,g.mk,Object.fromEntries([g.mk,...g.sb].map(k=>[k,soSo(g.st[k],0,1e4,0)])),g.sb);const G=ITEMS[id].gear;if(typeof g.v==='string'&&/^[kmthdlabq]{0,36}$/.test(g.v)){vNhan(G,g)}G.e=soSo(g.e,0,CH_MAX[G.q],0)|0;G.d=soSo(g.d,0,gMax(G),gMax(G));G.b={};for(const m of CH_MOC)if(g.b&&G.subs.includes(g.b[m]))G.b[m]=g.b[m];
  gRefresh(id);eq[g.i===6?6:g.i===5&&T.weapon?5:T.slot]=id;ids.push(id)}
 const G={uid,s:soTrang(P1),ids,don:[],hu:0,M:null};
 voi(G,()=>{EQUIP=eq;syncWeapon();P.hp=ST.hp;P.mp=ST.mp;P.sp=999});return G}
let soN=0;
function soBo(G){if(!G)return;for(const id of G.ids){const i=GINST.indexOf(ITEMS[id]);if(i>=0)GINST.splice(i,1);delete ITEMS[id]}G.ids=[]}
const gP=G=>G.s[SO_I.P];
// ===== gửi vị trí, nhận vị trí =====
const NG=new Map();   // uid → {v: trạng thái mới nhất, t: lúc nhận, G: bóng, pv: phiên bản hồ sơ đã dựng}
const PH_S={t:-9e9,sig:'',n:0,hs:'',hsT:-9e9,pv:0,sid:Math.random().toString(36).slice(2,7)};
function soCo(){return (P.moving?1:0)|(P.run?2:0)|(P.med?4:0)|(P.ko>0?8:0)|(P.lock?16:0)|(P.hurt>0?32:0)|(stealthOn()||phuHide()?64:0)|(typeof DKP!=='undefined'&&DKP.st?128:0)|(P.fly?256:0)|(typeof trCo==='function'?trCo():0)}
const soTT=()=>{let t=0;for(const D of soDich())if(D.G&&D.G.M)t|=soTT1(D.G.M);return t},soDich=()=>DU?[DU]:LKS;
function soTT1(M){return (M.burn||M.kdot&&Object.keys(M.kdot).length?1:0)|(M.slow>0?2:0)|(M.par>0?4:0)|(M.frz>0?8:0)|(M.rootT>0?16:0)|(M.phuStk>0?32:0)}
const soDan=()=>Object.keys(BUFF).filter(k=>DU_DAN.has(k)).join('.')
// ===== chia kênh theo cảnh: chỉ nghe và gửi vị trí trong cảnh mình đang đứng, cảnh không gặp ai (Gia Viên, mỏ, đầm) thì khỏi gửi =====
// vc/{cảnh}/{uid} vị trí · on/{uid} tên cảnh, chỉ ghi lúc đổi cảnh, để đếm người. SVT.cu=1: máy chủ còn luật cũ, dùng tạm vt/{uid} chung như trước.
const SVT={k:'',off:[],da:'',on:'',cu:0,ONL:new Map()};
const soMatNguoi=k=>{const r=NG.get(k);if(r&&!(DU&&DU.r===r)){const L=LKS.find(L=>L.r===r);if(L)lkDong(L);soBo(r.G);NG.delete(k)}};
function soRoiCanh(){for(const f of SVT.off)f();SVT.off=[];SVT.k='';for(const k of [...NG.keys()])soMatNguoi(k)}
function soNgheCanh(){if(!MANG.uid||!started||DU||SG)return;const c=soCanh();
 if(c!==SVT.on){SVT.on=c;MANG.T.dat('on/'+MANG.uid,c).catch(()=>{})}
 const k=SVT.cu?'vt':SO_THAY.test(c)?'vc/'+c:'';if(k===SVT.k)return;soRoiCanh();SVT.k=k;
 if(!SVT.cu&&SVT.da&&SVT.da!==k+'/'+MANG.uid){mangXoa(SVT.da);SVT.da=''}if(!k)return;
 const hong=e=>{if(SVT.k!==k)return;if(!SVT.cu&&clLuat(e)){SVT.cu=1;SVT.k=SVT.da='';SVT.off=[]}else mangHong(e)},nhan=(u,v)=>{if(SVT.k===k)soNhanVT(u,v)};
 for(const ev of ['child_added','child_changed'])SVT.off.push(MANG.T.nghe(k,ev,nhan,hong));SVT.off.push(MANG.T.nghe(k,'child_removed',u=>{if(SVT.k===k)soMatNguoi(u)},()=>{}))}
function soGuiVT(c,txt){if(!SVT.cu&&!SO_THAY.test(c))return;const p=SVT.cu?'vt/'+MANG.uid:'vc/'+c+'/'+MANG.uid;if(p!==SVT.da){if(SVT.da)mangXoa(SVT.da);SVT.da=p;MANG.T.roi(p)}MANG.T.dat(p,txt).catch(e=>{if(SVT.cu||!clLuat(e))mangHong(e)})}
const soOnl=()=>{if(SVT.cu||!SVT.ONL.size){const L=[];for(const r of NG.values())if(soTuoi(r))L.push(r.v.sc);return L}return [...SVT.ONL].filter(a=>a[0]!==MANG.uid).map(a=>a[1])};
function soPhat(gap){   // đẩy trạng thái của mình lên mạng
 if(!MANG.uid||!started)return;const now=performance.now();
 if(now-PH_S.hsT>2000&&!DU){PH_S.hsT=now;const h=soHoSo();if(h!==PH_S.hs&&h.length<20000){PH_S.hs=h;PH_S.pv=(Date.now()/1000|0)%1e8;mangDat('ng/'+MANG.uid,h)}}
 if(now-PH_S.t<(gap||80))return;
 const f=soCo(),el=Object.keys(EL).join('.'),sig=[scene,P.dir,f,el,DU?DU.id:'',Math.round(P.hp),PH_S.pv].join(),mv=P.moving||P.dash>0||P.ks,cung=soCoAi(),cho=DU||LKS.some(L=>now-L.thu<8000)?80:soCanh()!==PH_S.sc?120:!cung?(mv||sig!==PH_S.sig?1200:5000):sig!==PH_S.sig?120:mv?(FIGHT()?125:170):2000;
 if(now-PH_S.t<cho)return;PH_S.t=now;PH_S.sig=sig;PH_S.sc=soCanh();
 soGuiVT(soCanh(),JSON.stringify([1,++PH_S.n,SO_CANH.indexOf(soCanh()),Math.round(P.x),Math.round(P.y),D8.indexOf(P.dir),f,Math.max(0,Math.ceil(P.hp)),ST.hp,P.lv,el,PH_S.pv,P.name,DU?1:0,soTT(),DU||LKS.length?soDan():'',ktPt(),PH_S.sid,BAY.tw]))}
function soNhanVT(uid,txt){if(uid===MANG.uid||typeof txt!=='string')return;let a;try{a=JSON.parse(txt)}catch(_){return}if(!Array.isArray(a)||a[0]!==1)return;for(let i=1;i<10;i++)if(typeof a[i]!=='number'||!isFinite(a[i]))return;
 let r=NG.get(uid);if(!r)NG.set(uid,r={uid,G:null,pv:-1,nap:0});if(r.v&&r.v.n===a[1])return;r.t=performance.now();
 r.v={n:a[1],sc:SO_CANH[a[2]]||'',x:soSo(a[3],-200,2e4,0),y:soSo(a[4],-400,2e4,0),dir:D8[a[5]]||'down',f:a[6]|0,hp:Math.max(0,a[7]),max:Math.max(1,a[8]),lv:soSo(a[9],0,16,1)|0,el:String(a[10]||'').split('.').filter(k=>EL_KEYS.includes(k)),pv:a[11],ten:String(a[12]||'').slice(0,16),dau:a[13]?1:0,tt:a[14]|0,dan:String(a[15]||'').split('.').filter(k=>DU_DAN.has(k)),kt:soSo(a[16],-1,100,-1),sid:String(a[17]||''),tw:+a[18]||0}}
function soNapHS(r,ep){if(r.nap||!r.v||!ep&&(r.pv===r.v.pv||performance.now()<(r.doi||0)))return r.cho;const pv=r.v.pv;r.nap=1;
 return r.cho=MANG.T.lay('ng/'+r.uid).then(t=>{r.nap=0;r.pv=pv;const G=t&&soBong(r.uid,t);if(!G)return;const o=r.G;const L=o&&LKS.find(L=>L.G===o);if(o&&DU&&DU.G===o||L&&gBan(o)){r.pv=-1;r.doi=performance.now()+1500;soBo(G);return}r.G=G;if(L)lkGan(L,o);const g=gP(G);g.x=r.v.x;g.y=r.v.y;g.dir=r.v.dir;soBo(o)}).catch(e=>{r.nap=0;mangHong(e)})}
const gBan=G=>{const q=gP(G);return !!q.ks||!!G.s[SO_I.HGS]||!!G.s[SO_I.HTS]||!!G.s[SO_I.ANS]||!!G.s[SO_I.PBS]||q.atk>0||q.dash>0||!!q.phc||q.skill>0||['FORMS','KPR','E2','PX_FLY','SWD','PXF'].some(k=>G.s[SO_I[k]].length>0)};   // bóng đang dở chiêu thì chưa thay hồ sơ mới
const soTuoi=r=>r&&r.v&&performance.now()-r.t<(r.v.dau?7000:15000);
const soCanh=()=>typeof tmcCanh==='function'&&tmcCanh()||(typeof ttpCanh==='function'&&ttpCanh()||(thnO()?'thanh':scene)),SO_THAY=/^(wild|town|thanh|phuong\d|t[a-z0-9]{8}[dv]?)$/;   // những cảnh người chơi thấy nhau
// có ai khác đang ở cùng cảnh không: không có ai thì báo vị trí thưa đi, đỡ tốn lượng dữ liệu của gói miễn phí
const soCoAi=()=>{const c=soCanh();for(const r of NG.values())if(soTuoi(r)&&r.v.sc===c)return true;return false};
const soGan=()=>{const L=[],C=soCanh();if(SO_THAY.test(C)&&!FD.to&&!DU)for(const r of NG.values())if(soTuoi(r)&&r.v.sc===C){const d=Math.hypot(r.v.x-P.x,r.v.y-P.y);if(d<1500)L.push([d,r])}return L.sort((a,b)=>a[0]-b[0]).slice(0,NG_MAX).map(a=>a[1])};
let soThay=[];
// ===== chuyển động của bóng =====
function gDi(v,dt,dau){   // chạy trong bóng: bước theo vị trí mạng, đang lao bằng chiêu thì chỉ nắn nhẹ
 const dx=v.x-P.x,dy=v.y-P.y,d=Math.hypot(dx,dy),lao=P.dash>0||P.ks;
 if(d>260){P.x=v.x;P.y=v.y}else if(d>.5){const k=Math.min(1,dt*(lao?2.5:11));P.x+=dx*k;P.y+=dy*k}
 P.moving=!!(v.f&1)&&!lao&&P.atk<=0;P.run=!!(v.f&2);if(!lao&&P.atk<=0)P.dir=v.dir;P.med=v.f&4?1:0;P.ko=v.f&8?1.5:0;P.an=v.f&64;{const cu=P.flT;P.flT=v.f&256?1:0;if(P.flT&&!cu)dkpFx('ngu-kiem',2,P.x,P.y+6,210,.78,[.13,.17,.17,.3])}P.flA=P.flT?(P.flA||0)+dt:0;P.flh=Math.max(0,Math.min(1,(P.flh||0)+(v.f&256?2.6:-3)*dt));
 let dk=0;for(const k of v.el)if(!EL[k]){EL[k]=1;dk|=k==='kim'}for(const k in EL)if(!v.el.includes(k)){delete EL[k];dk|=k==='kim'}if(dk)refreshStats();
 if(dau&&!P.bang){let q=0;for(const k of v.dan)if(!BUFF[k]){q=1}for(const k in BUFF)if(DU_DAN.has(k)&&!v.dan.includes(k)){delete BUFF[k];q=1}for(const k of v.dan)BUFF[k]=9;if(q)refreshStats()}
 if(!dau){P.hp=v.hp;ST.hp=Math.max(1,v.max)}}
function gLuot(dt){if(!(P.dash>0))return;const e=DASH_T-P.dash;if(e>=.08&&e<.32){const k=(e-.08)/.24,m=DASH_D/.24*(1.4-.8*k)*dt,u=[Math.cos(P.da),Math.sin(P.da)],n=Math.max(1,Math.ceil(m/8));for(let i=0;i<n;i++){const ox=P.x,oy=P.y;P.x+=u[0]*m/n;P.y+=u[1]*m/n;resolve(P,ox,oy,0)}}P.dash=Math.max(0,P.dash-dt)}
// ===== vẽ bóng =====
function gVe(G){voi(G,()=>{if(phuUnder()){phuHideDraw();return}const C=curCombo(),lg=P.atk>0?Math.sin((1-P.atk/P.atkT)*Math.PI)*(C?C.lunge:8):0,v=V[P.dir],bob=P.moving?-Math.abs(Math.sin(P.t*(P.run?12:8)*Math.PI/2))*(P.run?3:2):0;
 let dl=0;if(P.dash>0){const e=DASH_T-P.dash;if(e>=.08&&e<.32)dl=Math.sin((e-.08)/.24*Math.PI)*16}
 pkNang(()=>{drawRootBack();elemBack()});const tm=G.tamma;if(tm){tmHao();ctx.filter='brightness(.1) saturate(.2)'}sprite(P.x+v[0]*lg,P.y+v[1]*lg,P.dir==='left',bob-dl,1,1);if(tm){ctx.filter='none';tmMat()}ctx.globalAlpha=1;pkNang(()=>{drawRootFront();elemFront()})})}
const ktVo={};
function gTen(r){const G=r.G,p=gP(G),v=r.v;if(v.kt>=0){const c=ktVo[r.uid]||(ktVo[r.uid]={p:100,t:0,f:0});if(v.kt<c.p)c.f=t0+.18;if(!v.kt&&c.p>0)c.t=t0+.5;c.p=v.kt;if(c.f>t0||c.t>t0)ktVe(p,v.kt/100,c.f-t0,Math.min(.5,c.t-t0));ktThanh(p.x,p.y-SH-20,v.kt/100)}const y=p.y-SH-14,f=Math.max(0,Math.min(1,v.hp/v.max));ctx.save();const do_=DU||soThu_(r);ctx.textAlign='center';ctx.lineJoin='round';
 ctx.fillStyle='rgba(8,14,18,.85)';ctx.fillRect(p.x-27,y,54,7);ctx.fillStyle=do_?'#e0604a':'#7fc8b4';ctx.fillRect(p.x-26,y+1,52*f,5);
 ctx.font='700 14px '+GD_F;ctx.lineWidth=3.2;ctx.strokeStyle='rgba(6,10,12,.9)';ctx.strokeText(v.ten,p.x,y-6);ctx.fillStyle=do_?'#ffb8a0':'#ffe9b0';ctx.fillText(v.ten,p.x,y-6);
 if(!DU){ctx.font='700 10.5px '+GD_F;const s=lvN(v.lv)+(v.f&128?' · đang đột phá Trúc Cơ':v.dau?' · đang so tài':'');ctx.strokeText(s,p.x,y-22);ctx.fillStyle='#bfe6dc';ctx.fillText(s,p.x,y-22)}ctx.restore()}
// người khác ẩn thân thì không vẽ gì (độn thổ còn thấy mô đất, ảo ảnh thì chỉ thấy ảo ảnh); trận của người khác chỉ hiện khi đã kích hoạt
const soVeDS=()=>DU?(DU.G?[DU]:[]):soThay.map(r=>LKS.find(L=>L.r===r)||{r,G:r.G}),soThu_=r=>{const L=LKS.find(L=>L.r===r);return !!L&&performance.now()-L.thu<15000};
const gHien=(G,f)=>voi(G,()=>{const F=FORMS;FORMS=F.filter(q=>q.on>.02);try{return f()}finally{FORMS=F}});
{const _=visObjs;visObjs=function(){const o=DU&&DU.r.tamma?[]:_();for(const D of soVeDS()){const G=D.G;if(!G)continue;const p=gP(G);
 if(G.M){for(const it of gHien(G,()=>phuDecoyItem().concat(FORMS.length||TRX.length?trItems():[],elemItems())))o.push({y:it.y,f:()=>voi(G,it.f)});o.push({y:P.y+1,f:()=>{B=G.M;boarFxFront()}})}
 const dat=voi(G,phuUnder);if(p.an&&!dat||!inV(p.x,p.y,260))continue;
 o.push({y:p.y+(p.flh>0?p.flh*900:0),f:()=>{const b=D.b;if(b&&!dat){B=b;boarFxBack()}gVe(G);if(dat)return;if(b){B=b;boarFxFront()}const z=voi(G,pkZ);if(z){ctx.save();ctx.translate(0,-z)}gTen(D.r);if(z)ctx.restore()}})}return o}}
{const _=drawKPGround;drawKPGround=function(){if(DU)duVong();_();for(const D of soVeDS())if(D.G&&D.G.M)gHien(D.G,()=>{pxVeDat();trVeDat();if(!P.an)pnVeDat();drawEl2Ground();for(const e of KPR){if(e.g)e.g(e);if(e.k==='prison'){const k=e.t,f=k<.2?0:k<.4?1:k<3.9?2:3,al=k>3.9?Math.max(0,1-(k-3.9)/.4):1;if(KP_RING.complete){ctx.save();ctx.globalAlpha=al;const S=e.R*2.6;ctx.drawImage(KP_RING,f*256,0,256,256,e.x-S/2,e.y-S*.5,S,S);ctx.restore()}}}})}}
{const _=drawKP;drawKP=function(){_();if(!SG)for(const D of soVeDS())if(D.G&&D.G.M)gHien(D.G,()=>{drawElemFx();drawEl2Top();drawKP();drawSwords();pxVeTop();if(!P.an){pnVeTop();phVeTop();drawFloat2()}})}}
function drawFloat2(){ctx.save();ctx.textAlign='center';ctx.font='bold 15px '+GD_F;ctx.lineWidth=3;ctx.strokeStyle='rgba(6,10,12,.8)';for(const f of floats)if(!/^[-+]/.test(f.s)){ctx.strokeText(f.s,f.x,f.y);ctx.fillStyle='#ffb8a0';ctx.fillText(f.s,f.x,f.y)}ctx.restore()}
function duVong(){const D=DU,p=.5+.5*Math.sin(t0*3);ctx.save();ctx.translate(D.cx,D.cy);ctx.scale(1,1/1.3);for(const [w,a,c] of [[16,.13,'255,190,90'],[5,.55+.25*p,'255,214,130'],[1.6,.9,'255,246,214']]){ctx.lineWidth=w;ctx.strokeStyle='rgba('+c+','+a+')';ctx.beginPath();ctx.arc(0,0,D.R,0,7);ctx.stroke()}ctx.restore()}
{const _=updateBoar;updateBoar=function(dt){if(B.ng)return;if(DU||!LKS.length)_(dt);else ngVang(()=>_(dt))}}{const _=drawBoar;drawBoar=function(){if(!B.ng)_()}}{const _=bName;bName=function(b){return b.ng?b.ten:_(b)}}
const soMat=new Image();soMat.src=withVer('assets/ui/avatar-default.png');
{const _=tgtMat;tgtMat=function(b,x,y){if(!b.ng)return _(b,x,y);ctx.save();ctx.beginPath();ctx.arc(x,y,17,0,7);ctx.clip();{const D=soVeDS().find(D=>D.b===b||D.G&&D.G.M===b),k=D&&D.G?nhKhoa(gP(D.G).nh):'',i=k&&nhAnh('avatar',k)||soMat;if(i.complete&&i.naturalWidth)ctx.drawImage(i,x-17,y-17,34,34)};ctx.restore()}}
// ===== vào trận =====
const duNhan=k=>k==='danh'?'Đánh thường':k==='dot'?'Thiêu đốt, chảy máu…':k==='phan'?'Phản đòn':k==='kiem'?'Ngự Kiếm Quyết':k.startsWith('p:')?(PHD[k.slice(2)]||{}).n||'Phù':k.startsWith('t:')?(TRD[k.slice(2)]||{}).n||'Trận':k[1]===':'?(EL2[k.slice(2)]||{}).n||k:(KPD[k]||{}).n||k;
function duBatDau(r,m,n){
 if(DU||!r.G)return;lkDongHet();$('soKq').hidden=true;const id=[MANG.uid,r.uid].sort().join('_'),g=gP(r.G),L=Math.max(1,P.lv,r.v.lv);
 if(P.med)setMed(0);P.ks=null;P.atk=P.rec=P.dash=P.skill=P.aiming=0;P.cq=P.cwin=0;soThe(0);if(!$('cp').hidden)charPanel.close();
 if(HGS)hgXoa();const cu=soLay(),hp0=P.hp,d=Math.hypot(g.x-P.x,(g.y-P.y)*1.3),pv=r.pv;
 const s=soLay(),z=(k,v)=>{s[SO_I[k]]=v},P1=soSao(P);
 for(const [k,v] of Object.entries({EQUIP:EQUIP.slice(),BUFF:{},HOT:[],EL:{},E2:[],KCD:{},KPR:soKPR(),KPT:[],KULT:0,FXA:[],VET:[],FORMS:[],floats:[],DQ:null,TGT:{b:null,t:0},ES:{thoCd:0,amCd:0,heal:0,kimHit:0,thuyHit:0,thuyFlip:0,wall:null},ES2:{cd:{},prevS:false,told:1}}))z(k,v);
 z('P',P1);soDo(z);if(!m)z('BUFF',Object.fromEntries(Object.entries(BUFF).filter(e=>DU_DAN.has(e[0]))));
 Object.assign(P1,{dots:null,webT:0,mezT:0,slT:0,safe:0,tox:0,hurt:0,ko:0,bell:0,hv:0,tk:null,dh:0,tx:0,kt:0,pt:0,td:0,tdT:0,gShield:0,gShCd:0,chT:0,ccRev:0,phc:null,phg:null});
 const b=Object.assign(newBoar(g.x,g.y),{ng:r.uid,ten:r.v.ten,lv:Math.max(1,r.v.lv),atk:1,sc:1,st:'chase',hp:r.v.max,max:r.v.max,def:0});z('BOARS',[b]);z('B',b);
 DU={r,G:null,b,id,m,n,cu,hp0,pv,t:-3.4,dem:9,luc:performance.now(),cx:(P.x+g.x)/2,cy:(P.y+g.y)/2,R:Math.max(520,d/2+70),toi:{},doi:{},choang:0,mien:0,nang:0,kb:null,cho:[],tran:new Map(),tn:0,thT:0,ph:'',off:null,xong:0,hpT:0,mat:performance.now()};DU.s=DU;b.lk=DU;
 soDat(s);$('soMB').hidden=$('soMB')._h=true;if(tcAp)tcAp=0;if(m)duSan(L);else syncWeapon();refreshStats();P.hp=ST.hp;P.mp=ST.mp;P.sp=spMax();khDay();P.fly=0;P.flh=0;P.flg=null;DU.hpT=P.hp;
 duGan(r,L);if(!r.tamma){soNapHS(r,1).then(()=>{if(DU&&DU.r===r&&DU.t<0)duGan(r,L)});
 mangXoa('dau/'+id+'/'+MANG.uid);MANG.T.roi('dau/'+id+'/'+MANG.uid);DU.off=MANG.T.nghe('dau/'+id+'/'+r.uid,'child_added',(k,v)=>duNhanTin(v),mangHong)}
 toastEl.style.opacity=0;document.body.classList.add('dau');$('soHang').hidden=false;$('soTui').hidden=!!m;SFX.play('grand')}
function duGan(r,L){const G=r.G;if(!G)return;const D=DU;G.don=[];G.M=duBia();voi(G,()=>{KPR=soKPR();E2=[];FXA=[];VET=[];FORMS=[];G.hen=[];P.ks=null;P.atk=P.dash=P.rec=0;if(D.m&&!P.bang)duSan(L);refreshStats();P.hp=ST.hp;P.mp=ST.mp});D.G=G;D.b.max=D.b.hp=G.s[SO_I.ST].hp;D.b.def=G.s[SO_I.ST].def;D.b.lv=Math.max(1,gP(G).lv);D.b.atk=G.s[SO_I.ST].atkT}
const duBia=()=>Object.assign(newBoar(P.x,P.y),{lv:Math.max(1,P.lv),hp:1e9,max:1e9,atk:ST.atkT,def:khDef(),sc:1,st:'chase',ta:1});   // "bia" đứng đúng chỗ mình trong thế giới của bóng
// ===== gửi chiêu của mình =====
// {tg}: mục tiêu đang nhắm, người nhận chỉ cần biết có phải mình không
function guiD(D,...a){if(D.G&&DU_PHA[a[0]]){const q={x:P.x,y:P.y,lv:P.lv};voi(D.G,()=>duPhaTuong(q))}if(D.r.tamma||D.xong&&a[0]!=='z'&&a[0]!=='x')return;D.gd=1;
 mangThem('dau/'+D.id+'/'+MANG.uid,JSON.stringify([D.free?'f'+PH_S.sid+':'+PH_S.n:D.n,...a.map(v=>v&&v.tg!==undefined?v.tg&&v.tg.ng===D.r.uid?1:0:v)]))}
const coDich=()=>!SG&&(!!DU||LKS.length>0),duGui=(...a)=>{if(SG)return;for(const D of soDich())guiD(D,...a)},soR=Math.round,soR3=v=>Math.round(v*1e3)/1e3;
const duKhoa=()=>!SG&&(DU?DU.t<0||!!DU.xong||DU.choang>0:TU.choang>0);
{const _=attack;attack=function(){if(!duKhoa())_()}}
{const _=startAtk;startAtk=function(s){_(s);if(coDich())duGui('a',s,D8.indexOf(P.dir),soR(P.x),soR(P.y))}}
{const _=kpCast;kpCast=function(i,man){if(duKhoa())return;const o=P.ks;_(i,man);const K=P.ks;if(coDich()&&K&&K!==o)duGui('k',K.k,soR3(K.a),soR(K.pd||0),K.man?1:0,{tg:K.tg||null},soR(P.x),soR(P.y))}}
{const _=dash;dash=function(a){if(duKhoa())return;const o=P.dash;_(a);if(coDich()&&P.dash>0&&!(o>0))duGui('d',soR3(P.da),soR(P.x),soR(P.y))}}
{const _=dashTurn;dashTurn=function(a){_(a);if(coDich()&&P.dash>0&&P.dash<DASH_T)duGui('d',soR3(P.da),soR(P.x),soR(P.y),1)}}
{const _=elToggle;let im=0;elToggle=function(k){if(duKhoa())return;im=!!DU&&!SG&&!EL[k]&&elOwn(k)&&P.mp>=elCps(k)*2&&Object.keys(EL).length<elMax()&&k!=='tho';try{_(k)}finally{im=0}};const t=toast;toast=function(s){if(!im)t(s)}}   // trong trận: bật thuộc tính không hiện bảng chữ dài che màn hình
{const _=aimUpdate;aimUpdate=function(a){if(!a.fix)_(a)}}
{const _=cast2;cast2=function(k,a){if(duKhoa())return;const o=ES2.cd[k]>0;_(k,a);if(coDich()&&!o&&ES2.cd[k]>0)duGui('e',k,soR3(a.ang),soR(a.dist),soR(a.px),soR(a.py),{tg:a.tg||null},soR(P.x),soR(P.y))}}
{const _=castWall;castWall=function(){const o=ES.wall;_();if(coDich()&&ES.wall&&ES.wall!==o)duGui('w',D8.indexOf(P.dir),soR(P.x),soR(P.y))}}
{const _=skillRelease;skillRelease=function(){const o=P.aiming;_();if(coDich()&&o&&P.skill>0)duGui('s',soR3(P.aim),{tg:P.tgt||null},soR(P.x),soR(P.y))}}
// phù và trận: so trạng thái mỗi khung, đổi gì thì báo nấy
// trận chưa kích hoạt thì không báo cho ai biết; trận đang chạy cứ 3 giây báo lại một lần cho người tới sau
function duGuiDo(D){const c=P.phc,g=P.phg,k=c&&!c.done?(c.nem?c.quang?'q':'n':'s')+c.id:g?'c'+g.id:'',G=(...a)=>guiD(D,...a);
 if(k!==D.ph){const cu=D.ph;D.ph=k;if(k[0]==='q')G('p','q',c.id,{tg:c.tg.b||null},soR(c.tg.x),soR(c.tg.y),soR(P.x),soR(P.y));else if(k[0]==='n')G('p','n',c.id,soR3(c.C));else if(k[0]==='s')G('p','s',c.id,0,0,0,soR(P.x),soR(P.y));else if(!k&&/^[nc]/.test(cu))G('p','x','')}
 const u=phuUnder();if(u!==!!D.dat){D.dat=u;if(!u)G('p','l','')}
 const hen=t0>D.thT;for(const f of FORMS){let t=D.tran.get(f);if(!t&&!f.act||f.s!==scene)continue;if(!t||f.act&&t0>t.lai){f.gid=f.gid||++soFN;if(!t)D.tran.set(f,t={act:1,hp:f.hp});t.lai=t0+3;G('tr',f.gid,f.id,f.fl.map(q=>[soR(q.x),soR(q.y)]),soR(f.hp))}
  if(t.act!==(f.act?1:0)){t.act=f.act?1:0;G('tb',f.gid,t.act)}if(hen&&Math.abs(t.hp-f.hp)>f.hm*.01){t.hp=f.hp;G('th',f.gid,soR(f.hp),t.act)}}
 if(hen)D.thT=t0+.5;for(const [f] of D.tran)if(!FORMS.includes(f)){D.tran.delete(f);G('te',f.gid,f.hp<=0?1:0)}}
// ===== nhận chiêu của đối thủ =====
function duNhanTin(txt){const D=DU;let e;try{e=JSON.parse(txt)}catch(_){return}if(!D||!Array.isArray(e)||e[0]!==D.n)return;const k=e[1],N=i=>soSo(e[i],-1e5,1e5,0);D.mat=performance.now();
 if(k==='z'){if(!D.xong)duXong(1);else if(D.xong===2&&performance.now()-D.het<1500)duXong(3);return}
 if(k==='x'){if(!D.xong)duXong(1,'Đối thủ đã rời trận');return}
 if(k==='t'){if(!D.xong)duXong(3,'Hết giờ');return}
 duNhanChung(D,e)}
// phần chung cho so tài và đánh tự do
function duNhanChung(D,e){const k=e[1],N=i=>soSo(e[i],-1e5,1e5,0);
 if(k==='h'){const d=Math.max(0,N(3)),b=D.b;duGhi(D.toi,String(e[2]),d,e[4]);b.hp=Math.max(0,N(5));D.thu=performance.now();if(D.free&&d>0)TU.danh=D.thu;if(b.an)return;if(e[6])floats.push({x:b.x,y:b.y-150,t:.8,s:'Đỡ',c:'#c8d0e0'});if(d>0)floats.push({x:b.x+(Math.random()-.5)*26,y:b.y-BSH-14,t:e[4]?1:.8,s:'-'+soR(d),c:e[4]?'#ff9a3c':e[2]==='dot'?'#ff9a4a':undefined,big:e[4]?1:0});return}
 if(k==='n'){floats.push({x:D.b.x,y:D.b.y-150,t:.7,s:'Né!',c:'#bfeee0'});return}
 if(k==='r'){D.cho.push(['r',N(2)]);return}if(k==='pv'){D.cho.push(['pv',String(e[2]),N(3),N(4)]);return}
 if(['a','k','d','e','w','s','p','tr','tb','th','te','hv','hx','ht','hu','hb','hc','hd','hk','hn','hz','hy'].includes(k))D.cho.push(e.slice(1))}
// đòn đối thủ ra trong lúc bị vách trận ngăn cách: trừ vào độ bền trận; đứng cạnh tường đất của mình thì phá tường
const DU_PHA={a:1,k:4,e:3.5,s:3};
function duPhaVach(b,k){const m=DU_PHA[k];if(!m)return;if(FORMS.length){const f=trDome()||trGiam(b,P.x,P.y);if(f&&(f.k!=='kim'||trFlat(f,b.x,b.y)<f.R+240))trDo(f,b,b.atk*m,f.k==='kim'?trGoc(f,b.x,b.y):trGoc(f,P.x,P.y))}duPhaTuong(b)}
function duPhaTuong(b){const w=ES.wall;if(w&&w.st==='up'&&Math.hypot(b.x-w.x,(b.y-w.y)*1.3)<(w.side?95:125)){const o=B;B=b;wallHit(1);B=o}}
function duDien(G,e){   // chạy trong bóng: ra đúng chiêu đối thủ vừa ra
 const N=(i,a=-1e5,b=1e5)=>soSo(e[i],a,b,0),k=e[0],ve=(i)=>{const x=N(i),y=N(i+1);if(Math.hypot(x-P.x,y-P.y)>30){P.x=x;P.y=y}};P.mp=ST.mp;P.sp=999;P.ko=0;if(k[0]==='h'){hgNhan(e);return}const an=AN;   // an: mình đang có ảo ảnh hoặc ẩn thân, đòn khoá mục tiêu không bám theo mình
 if(k==='tr'){const it=ITEMS[e[2]];if(!it||!it.trk||it.trk.k==='du'||it.trk.k==='tu'||!Array.isArray(e[3])||e[3].length<3||e[3].length>9||!e[3].every(q=>Array.isArray(q)&&isFinite(q[0])&&isFinite(q[1]))||FORMS.length>3&&!FORMS.some(f=>f.sn===e[1]))return;{const f=FORMS.find(f=>f.sn===e[1]);if(f){f.moi=performance.now();f.hp=N(4,1,f.hm);if(!f.act){P.mp=1e12;trToggle(f);P.mp=ST.mp}return}}trNap(it.trk.k);const f=trBuild(e[2],e[3].map(q=>({x:+q[0],y:+q[1],t:0})),0);f.sn=e[1];f.moi=performance.now();f.hp=N(4,1,f.hm);P.mp=1e12;trToggle(f);P.mp=ST.mp;return}
 if(k[0]==='t'){const f=FORMS.find(f=>f.sn===e[1]);if(!f)return;const bat=v=>{if(!!f.act!==!!v){P.mp=1e12;trToggle(f);P.mp=ST.mp}};f.moi=performance.now();if(k==='tb')bat(e[2]);else if(k==='th'){bat(e[3]);const h=N(2,1,f.hm);if(h<f.hp)f.sh=.3;f.hp=h}else trEnd(f,e[2]?'vo':'thu');return}
 if(k==='p'){const it=ITEMS[e[2]],ph=it&&it.phu;if(e[1]==='x'){if(P.phc||P.phg)phThu('');P.phc=P.phg=null;P.rec=0;return}if(e[1]==='l'){phuEmerge();return}if(!ph||ph.k==='don')return;P.hurt=0;P.ks=null;P.atk=0;const c={k:ph.k,q:ph.q,p:ph.p,s:ph.s,id:e[2],cost:0,t:0,done:0};
  if(e[1]==='n'){const C=N(3,.3,6);P.phg=null;P.phc=Object.assign(c,{nem:1,C,T:C})}
  else if(e[1]==='q'){ve(6);P.phg=null;P.phc=Object.assign(c,{nem:1,quang:1,tg:{b:e[3]&&!an?G.M:null,x:N(4),y:N(5)},T:PH_NEM,rel:.18});P.rec=PH_NEM}
  else if(!PH_THROW[ph.k]){ve(6);P.phc=Object.assign(c,{T:.6,rel:.44})}return}
 P.hurt=0;P.med=0;
 if(k==='w'){P.dir=D8[N(1)]||P.dir;ve(2);ES.thoCd=0;castWall();return}
 if(k==='s'){P.ks=null;P.atk=P.rec=P.dash=0;ve(3);P.aim=N(1);P.tgt=e[2]&&!an?G.M:null;P.manual=P.tgt?0:1;P.dir=angDir(P.aim);P.aiming=0;P.sf=0;P.skill=SKT-.6;return}
 if(k==='a'){const C=wpnC().combo;P.ks=null;P.dash=0;P.rec=0;P.dir=D8[N(2)]||P.dir;ve(3);startAtk(C?Math.max(0,Math.min(C.length-1,N(1)|0)):0);G.nh='danh'}
 else if(k==='d'){if(!e[4]){P.ks=null;P.atk=P.rec=0;P.dash=0;ve(2);dash(N(1))}else if(P.dash>0)dashTurn(N(1))}
 else if(k==='k'){const id='kp-'+e[1];if(!ITEMS[id]||!KPD[e[1]]||KPD[e[1]].wt!==wType())return;P.atk=P.rec=P.dash=0;P.ks=null;ve(6);P.kp.eq=[id,null,null,null,null];if(!(id in P.kp.learned))return;KCD={};kpCast(0,{a:N(2),tg:e[5]&&!an?G.M:null,dist:N(3)});if(P.ks)P.ks.man=!!e[4];G.nh=e[1]}
 else if(k==='e'){const K=String(e[1]);if(!EL2[K]||!exOwn(K))return;ve(7);ES2.cd={};cast2(K,{k:K,fix:1,ang:N(2),dist:N(3),px:N(4),py:N(5),tg:e[6]&&!an?G.M:null,len:99,dx:0,dy:0});G.nh='e:'+K}}
// đòn của bóng trúng "bia": ghi lại, để máy mình tính tiếp
{const _=hitBoar;hitBoar=function(d,o={}){const b=B;
 if(b&&b.ng&&!SG){duTrungGia(b,d,o);return}
 if(!SG||!b||!b.ta)return _(d,o);
 const G=SG,h0=b.hp,k=G.lab?G.lab:o.dot?'dot':P.ks?P.ks.k:EPK?'e:'+({blade:'kim',wave:'thuy',vine:'moc',fball:'hoa',patch:'hoa',spike:'tho',storm:'loi',field:'bang',holy:'quang',abyss:'am'}[EPK]||EPK):KMUL&&G.nh!=='danh'?G.nh:P.atk>0?'danh':G.nh||'danh';
 G.sau=(G.sau||0)+1;_(d,o);G.sau--;if(!G.sau&&b.hp<h0)G.don.push({d:h0-b.hp,dot:!!o.dot,nang:!!o.heavy,cm:!!o.crit,k,kb:o.kb||18,kx:b.kx,ky:b.ky})}}
{const _=phHit;phHit=function(b,w,e,o){if(!SG)return _(b,w,e,o);const l=SG.lab;SG.lab='p:'+e;try{_(b,w,e,o)}finally{SG.lab=l}}}
{const _=trStrike;trStrike=function(f,b,e,m){if(!SG)return _(f,b,e,m);const l=SG.lab;SG.lab='t:'+f.k;try{_(f,b,e,m)}finally{SG.lab=l}}}
{const _=phLoi;phLoi=function(b,f){if(b.ta&&!(SG&&SG.xa)){const D=soDich().find(D=>D.G&&D.G.M===b);if(D)D.G.hen.push([b,f]);return}_(b,f)}}   // sét của Lôi Phù rơi trễ: chờ tới khung kế của bóng
// chiêu của mình chạm đối thủ trên màn hình mình: chỉ có hình và tiếng, con số thật do máy đối thủ báo về
function duTrungGia(b,d,o){const D=b.lk;if(!D)return;if(D.r.tamma)tmTrung(D,b,d,o);if(D.dang){guiD(D,'r',soR(d));duGhi(D.toi,'phan',0);return}if(!b.an){TGT.b=b;TGT.t=6}if(o.dot)return;elReveal();if(P.dh>0)P.dh=0;b.fl=.13;SFX.play(o.heavy?'hitH':'hit');if(b.an)return;dust(b.x,b.y-2,o.heavy?5:3,0,0,50);
 if(!o.el){const f=floats;floats=[];const c=b.ccImm;b.ccImm=9;try{if(EL.hoa)fxPlay('hoa',0,b.x,b.y-40,170,.4);if(EL.bang)fxPlay('bang',0,b.x,b.y-40,140,.35);if(EL.am){fxPlay('am',1,b.x,b.y-40,140,.35);amAdd(b)}if(EL.quang){fxPlay('quang',1,b.x,b.y-40,125,.3);if(Math.random()<BL_P*elPow('quang'))blind(b,BL_T)}}finally{floats=f;b.ccImm=c}}}
function duGhi(T,k,d,cm){const q=T[k]||(T[k]={d:0,n:0,cm:0});q.d+=d;q.n++;if(cm)q.cm++}
// Khiên Phòng Thủ của người Trúc Cơ: luật ở khien.js. Ở đây chỉ gửi phần trăm còn lại cho máy khác và vẽ.
const ktPt=()=>khCo()?soR(100*(P.kh||0)/(khMax()||1)):-1;
function ktVe(p,f,fl,vo){if(f<=0&&!(vo>0))return;const x=p.x,y=p.y-54,q=vo>0?1+(.5-vo)*1.4:1+.02*Math.sin(t0*4),a=vo>0?vo*1.6:.16+.34*f+(fl>0?.35:0);ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,a);
 const g=ctx.createRadialGradient(x,y,24,x,y,72*q);g.addColorStop(0,'rgba(90,190,255,0)');g.addColorStop(.72,'rgba(90,190,255,.16)');g.addColorStop(1,'rgba(150,230,255,.75)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,56*q,72*q,0,0,6.2832);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#bff2ff';ctx.stroke();ctx.restore()}
const ktThanh=(x,y,f)=>{ctx.fillStyle='rgba(8,14,18,.85)';ctx.fillRect(x-27,y,54,5);ctx.fillStyle='#6fd0ff';ctx.fillRect(x-26,y+1,52*Math.max(0,Math.min(1,f)),3)};
{const _f=elemFront;elemFront=function(){_f();if(SG||P.ko>0)return;if(P.khF>0||P.khV>0)ktVe(P,(P.kh||0)/(khMax()||1),P.khF,P.khV)}}
// ===== mình nhận đòn =====
const DU_TT=['phuStk','burn','kdot','slow','slowK','slowE','par','frz','rootT','link','iceT','brkT','wkT','blind','amN','amT','ccImm'];
function duChiu(D,G,dt){const M=G.M,L=G.don.splice(0),b=D.b,S=D.s;let ne=0;
 if(D.t<0||D.xong){M.hp=1e9;return}
 if(P.hgL){M.hp=1e9;M.stun=M.slow=M.phuStk=M.par=M.frz=0;M.burn=M.kdot=null;return}   // đang đứng trên không (Băng Sơn Liệt Địa)
 if(D.free){if(P.ko>0||P.safe>0||FD.to){M.hp=1e9;M.stun=M.slow=M.phuStk=M.par=M.frz=0;M.burn=M.kdot=null;return}if(L.length){D.thu=TU.danh=performance.now();TU.ke=D}}
 if(L.some(h=>!h.dot)&&dashInv()){ne=1;if(!P.pdg)guiD(D,'n');perfectDodge();for(const k of DU_TT)M[k]=G.luu[k]}
 const G1={},vach=FORMS.length?trDome()||trGiam(b,P.x,P.y):null;let dat=phuUnder();
 for(const h of L){if(ne&&!h.dot)continue;B=b;let d=h.d*DU_K[D.m];const cm=h.cm,o=G1[h.k]||(G1[h.k]={d:0,cm:0,do:0});
  if(vach){o.do=1;trGon(vach,vach.k==='kim'?trGoc(vach,b.x,b.y):trGoc(vach,P.x,P.y));if(!h.dot)SFX.play('hit');continue}   // vách trận của mình đỡ hết
  if(dat){if(!h.nang){o.do=1;continue}phuEmerge();dat=false}   // đang độn thổ: chỉ sợ đòn nặng chấn địa
  if(KC.on&&KC.hp>0){const q=h.dot?Math.max(1,soR(d)):takeDmg(d*amCut(b),1e12);KC.hp-=q;KC.fl=.18;o.do=1;SFX.play('hit');floats.push({x:P.x+(Math.random()-.5)*30,y:P.y-130,t:.7,s:'🛡 -'+q,c:'#ffd84a'});continue}
  if(!h.dot){const h0=P.hp;D.dang=1;const at=b.atk;b.atk=1e12;let ch;try{ch=elBeforeHurt(d,b.x,b.y)}finally{D.dang=0;B=b;b.atk=at}if(ch){o.do=1;o.d+=Math.max(0,h0-P.hp);continue}}
  d=h.dot?Math.max(1,soR(d)):takeDmg(d*amCut(b),1e12);
  
  const sh=P.gShield>0?Math.min(soR(P.gShield),d):0;if(sh){P.gShield=Math.max(0,P.gShield-sh);floats.push({x:P.x+26,y:P.y-120,t:.8,s:'Khiên -'+sh,c:'#c8d0e0'})}
  const dm=khDo(d-sh);if(!h.dot&&d>0)cyHurt(d,b,D);if(dm>0&&P.fly)pkXuong(1);P.hp=Math.max(0,P.hp-dm);o.d+=dm;o.cm|=cm;
  if(dm>0)floats.push({x:P.x+(Math.random()-.5)*20,y:P.y-140,t:cm?1:.8,s:'-'+dm,c:h.dot?'#ff9a6a':'#ff7a7a',big:cm?1:0});
  if(h.dot)continue;
  if(EL.kim)ES.kimHit=.4;if(EL.thuy){ES.thuyHit=.45;ES.thuyFlip=b.x>P.x}
  SFX.play(h.nang?'hitH':'hurt');dust(P.x,P.y-2,h.nang?5:3,h.kx*60,0,50);shake(h.nang?3:1.4,.12);S.do=.25;
  const ba=P.ks&&KPD[P.ks.k]&&KPD[P.ks.k].ult;   // tuyệt kỹ: bá thể
  if(!ba&&!ltTuy('lung'))S.kb={x:h.kx,y:h.ky,t:.16,v:2*Math.min(80,h.kb*.65)/.16};
  if(h.nang&&!ba&&S.nang<=0){S.nang=1.2;P.kx=P.ky=0;P.hurt=Math.max(P.hurt,.3*ccMul());P.atk=0;P.cq=0;P.cwin=0;P.rec=0;P.dash=0;P.ks=null}}
 if(P.hp<=0&&tpVM('cuu-chuyen')&&!(P.ccRev>0)){P.ccRev=D.free?300:999;P.hp=soR(ST.hp*.3);banner.s='Cửu Chuyển · Hồi Sinh';banner.t=2.5;SFX.play('grand');spark(P.x,P.y-60,'#ff9a6a',20,120,1,40)}
 for(const k in G1){const o=G1[k];duGhi(D.doi,k,o.d,o.cm);guiD(D,'h',k,soR(o.d),o.cm?1:0,soR(P.hp),o.do)}
 if(!ne&&(vach||dat)){M.stun=M.slow=M.phuStk=M.par=M.frz=0;M.burn=M.kdot=null}
 if(!ne){   // khống chế: tối đa 2 giây (ngang cấp 1 giây), xong thì miễn 3 giây
  const st=M.stun>.35?Math.min(DU_CH[D.m],M.stun)*ccMul():0;if(st>0&&S.mien>0)M.phuStk=M.par=M.frz=0;
  if(st>0&&S.mien<=0){S.choang=st;S.mien=st+3;P.dash=0;if(!(P.ks&&KPD[P.ks.k]&&KPD[P.ks.k].ult))P.ks=null;P.atk=P.rec=0;P.skill=0;floats.push({x:P.x,y:P.y-165,t:1,s:M.phuStk>0?'Định Thân!':M.frz>0?'Đóng Băng!':M.par>0?'Tê liệt!':M.rootT>0?'Trói chân!':'Choáng!',c:'#ffd27a'})}
  if(M.slow>0)P.slT=Math.max(P.slT||0,Math.min(.3,M.slow));
  const dx=M.x-M.x0,dy=M.y-M.y0;for(const f of G.s[SO_I.FORMS])if(f.k==='vu'&&f.act&&f.on>.35&&trIn(f,P.x,P.y)&&voi(G,()=>trMe(f,M)))P.mezT=Math.max(P.mezT||0,.2);   // trong Mê Vụ Trận: mất phương hướng
  if((dx||dy)&&(!dashInv()||G.s[SO_I.FORMS].length)){const ox=P.x,oy=P.y;P.x+=dx;P.y+=dy;resolve(P,ox,oy,0)}}
 M.stun=0;M.hp=1e9}
// ===== mỗi khung hình của trận =====
function gNhip(D,dt,now){const G=D.G,v=D.r.v,b=D.b;
 if(G&&v){const M=G.M,mx=P.x,my=P.y;M.x=M.x0=mx;M.y=M.y0=my;M.st='chase';M.stun=0;M.def=khDef();M.lv=Math.max(1,P.lv);M.ccImm=Math.max(0,D.s.mien);G.luu={};for(const k of DU_TT)G.luu[k]=M[k]&&typeof M[k]==='object'&&k!=='link'?JSON.parse(JSON.stringify(M[k])):M[k];
  for(const e of D.cho.splice(0))if(e[0]==='r'){if(D.t>=0&&!D.xong&&!(D.free&&P.ko>0)){const d=Math.max(1,soR(Math.min(e[1],ST.hp*.3)));P.hp=Math.max(0,P.hp-d);D.hpT=P.hp;duGhi(D.doi,'phan',d);floats.push({x:P.x,y:P.y-140,t:.9,s:'-'+d+' phản đòn',c:'#d8b8ff'});guiD(D,'h','phan',d,0,soR(P.hp),0)}}else if(e[0]==='pv'){if(D.t>=0&&!D.xong)vPhan(D,e)}else if(!D.xong){voi(G,()=>{BOARS=[M];duDien(G,e)});if(D.t>=0&&!(D.free&&(P.ko>0||P.safe>0)))duPhaVach(b,e[0])}
  voi(G,()=>{BOARS=[M];P.t+=dt;P.mp=ST.mp;P.sp=999;TGT.b=M;if(P.hurt>0)P.hurt-=dt;if(v.f&32&&!P.ks&&P.atk<=0&&P.dash<=0)P.hurt=Math.max(P.hurt,.12);
   gDi(v,dt,1);G.xa=1;for(const [q,f] of G.hen.splice(0))phLoi(q,f);G.xa=0;
   if(P.skill>0){if(SKT-P.skill<SK_REL)trackTgt(0);else if(!P.sf){P.sf=1;fireSwords()}P.skill=Math.max(0,P.skill-dt)}G.lab='kiem';updateSwords(dt);G.lab='';P.hp=Math.max(1,Math.min(ST.hp,b.hp));gLuot(dt);updateAtk(dt);updateElem(dt);updateEl2(dt);updateKP(dt);for(const k in BUFF)if(DU_DAN.has(k))BUFF[k]=9;updatePills(dt);updateGear(dt);slash();for(const f of FORMS)f.hp=Math.max(f.hp,f.hm*.02);if(FORMS.length||TRX.length||TRB.length){P.mp=1e12;trTick(dt);P.mp=ST.mp;if(FORMS.length){trGiu(dt);trKin(dt);if(FORMS.length>1)trKep()}}G.tuong=!!ES.wall&&inWall(M.x,M.y);B=M;boarStatus(dt);for(const f of floats){f.t-=dt;f.y-=30*dt}floats=floats.filter(f=>f.t>0);if(KULT>0)KULT-=dt});
  duChiu(D,G,dt);const g=gP(G);b.x=g.x;b.y=g.y;b.dir=cardDir(g.dir);b.st='chase';b.kb=0;b.stun=0;b.atk=G.s[SO_I.ST].atkT;if(v.dau||D.free){b.max=v.max;b.hp=v.hp}
  const T=v.tt;b.burn=T&1?{t:1,dps:0,tk:-9}:null;b.slow=T&2?.3:0;b.slowK=.6;b.par=T&4?.2:0;b.frz=T&8?.5:0;b.frz0=1;b.rootT=T&16?.4:0;b.rootT0=1;b.phuStk=T&32?.4:0;b.phuT0=1;b.phuK='dinh';b.phuP=1;b.kdot=null;b.link=null;b.iceT=0;
  for(const k of ['blind','blImm','amT','ccImm','fl','wkT'])if(b[k]>0)b[k]-=dt;if(!(b.amT>0))b.amN=0;
  const ao=G.s[SO_I.AO];if(ao.t>0){b.x=ao.x;b.y=ao.y}b.an=!!(v.f&64);b.hid=b.an||D.free&&now-D.thu>15000?1:0;   // đối thủ có ảo ảnh: tự ngắm sẽ nhắm vào ảo ảnh; độn thổ: không ngắm được
  if(FORMS.length){const x=b.x,y=b.y,Q=BOARS;BOARS=[b];trGiu(dt);trKin(dt);BOARS=Q;b.x=x;b.y=y}
  if(G.tuong&&D.px!==undefined){P.x=D.px;P.y=D.py;P.moving=false}D.px=P.x;D.py=P.y}}
function duTick(dt){const D=DU,now=performance.now();const th=Math.min(.25,(now-D.luc)/1000);D.luc=now;if(!D.xong)D.t+=th;
 const s=D.t<0?Math.ceil(-D.t):0;if(s!==D.dem){D.dem=s;const e=$('soDem');if(s>0){e.textContent=s>3?'':s;e.hidden=false;SFX.play('step')}else{e.textContent='Đấu!';setTimeout(()=>{e.hidden=true},700);SFX.play('perfect')}e.classList.remove('nay');void e.offsetWidth;e.classList.add('nay')}
 if(D.t>=0){const q=Math.max(0,DU_T-D.t);setTxt($('soGio'),Math.floor(q/60)+':'+String(Math.floor(q%60)).padStart(2,'0'))}
 for(const k of ['choang','mien','nang','do'])if(D[k]>0)D[k]-=dt;if(D.choang>0){P.hurt=Math.max(P.hurt,.12);P.kx=P.ky=0}
 if(D.kb){const k=D.kb,m=k.v*Math.max(0,k.t/.16)*dt,ox=P.x,oy=P.y;P.x+=k.x*m;P.y+=k.y*m;resolve(P,ox,oy,0);k.t-=dt;if(k.t<=0)D.kb=null}
 plTick(dt);
 if(P.hp>D.hpT)P.hp=D.hpT+(P.hp-D.hpT)*DU_HOI[D.m];   // hồi máu trong trận yếu đi như sát thương
 const b=D.b;AN=AO.t>0||stealthOn()||phuHide();duGuiDo(D);gNhip(D,dt,now);
 D.hpT=P.hp;if(b.an){TGT.b=null;TGT.t=0;TGT.lock=0}else{TGT.b=b;TGT.t=6;TGT.lock=1}
 {const dx=P.x-D.cx,dy=(P.y-D.cy)*1.3,q=Math.hypot(dx,dy);if(q>D.R){P.x=D.cx+dx/q*D.R;P.y=D.cy+dy/q*D.R/1.3;P.dash=0}}   // không ra khỏi vòng đấu
 if(D.xong)return;
 if(P.hp<=0||P.ko>0){duGui('z');for(const w of [600,1500])setTimeout(()=>{if(DU===D&&D.xong===2)guiD(D,'z')},w);duXong(2);return}   // báo thua lặp lại, phòng khi tin đầu bị rớt
 if(D.t>=DU_T){duGui('t');duXong(3,'Hết giờ');return}
 if(now-Math.max(D.mat,D.r.t||0)>7000){duGui('x');duXong(1,'Mất liên lạc với đối thủ')}}
// ===== đánh tự do ngoài Hoang Dã: ai ở gần cũng nối, không cần mời. Gục thì về Gia Viên, không mất gì =====
function lkGan(L,cu){const G=L.r.G;L.G=G;G.don=[];G.hen=[];G.M=cu&&cu.M||duBia();voi(G,()=>{P.hp=Math.max(1,L.r.v.hp)});L.b.def=voi(G,khDef);L.b.lv=Math.max(1,gP(G).lv);L.b.ten=L.r.v.ten}
function lkMo(r){const g=gP(r.G),id=[MANG.uid,r.uid].sort().join('_'),b=Object.assign(newBoar(g.x,g.y),{ng:r.uid,ten:r.v.ten,lv:Math.max(1,r.v.lv),atk:1,def:0,sc:1,st:'chase',hp:r.v.hp,max:r.v.max,hid:1,co:0}),p='dau/'+id+'/';
 const L={r,b,id,free:1,m:0,t:1,xong:0,toi:{},doi:{},cho:[],tran:new Map(),thT:0,ph:'',s:TU,thu:-1e9,don:performance.now(),off:null};b.lk=L;LKS.push(L);lkGan(L);mangXoa(p+MANG.uid);MANG.T.roi(p+MANG.uid);L.off=MANG.T.nghe(p+r.uid,'child_added',(k,v)=>lkTin(L,v),mangHong)}
function lkDong(L){const i=LKS.indexOf(L);if(i<0)return;LKS.splice(i,1);if(L.off)L.off();const j=BOARS.indexOf(L.b);if(j>=0)BOARS.splice(j,1);if(TGT.b===L.b){TGT.b=null;TGT.t=0;TGT.lock=0}if(P.tgt===L.b)P.tgt=null;if(P.ks&&P.ks.tg===L.b)P.ks.tg=null;if(MANG.uid)mangXoa('dau/'+L.id+'/'+MANG.uid);
 const G=L.G;G.M=null;G.s[SO_I.FORMS]=[];G.s[SO_I.KPR]=soKPR();for(const k of ['E2','TRX','TRB','PXF','PX_FLY','SWD','STR'])G.s[SO_I[k]]=[]}
function lkDongHet(){for(const L of LKS.slice())lkDong(L)}
function lkTin(L,txt){let e;try{e=JSON.parse(txt)}catch(_){return}if(!Array.isArray(e)||typeof e[0]!=='string'||e[0][0]!=='f')return;const [sid,n]=e[0].slice(1).split(':'),v=L.r.v;if(v.sid&&(sid!==v.sid||Math.abs(n-v.n)>40))return;   // bỏ tin cũ còn sót từ lần trước
 if(e[1]==='z'){L.thu=-1e9;L.cho=[];if(e[2]===MANG.uid){banner.s='Đánh bại '+v.ten+'!';banner.t=2.6;SFX.play('grand')}return}
 duNhanChung(L,e)}
function lkNhip(dt){const now=performance.now(),S=TU;
 if(now-S.danh<8000&&S.hpT>0&&P.hp>S.hpT)P.hp=S.hpT+(P.hp-S.hpT)*DU_HOI[0];   // đang đánh nhau: đan, hút máu, hồi máu chỉ còn một nửa
 AN=AO.t>0||stealthOn()||phuHide();
 for(const L of LKS.slice()){const r=L.r,d=soThay.includes(r)?Math.hypot(r.v.x-P.x,r.v.y-P.y):1e9;if(d>LK_XA*1.25||r.v.dau||!r.G)lkDong(L)}
 if(scene==='wild'&&!FD.to&&!P.lock)for(const r of soThay){if(LKS.length>=LK_MAX)break;if(r.G&&!r.v.dau&&!(r.v.f&128)&&Math.hypot(r.v.x-P.x,r.v.y-P.y)<LK_XA&&!LKS.some(L=>L.r===r))lkMo(r)}
 for(const k of ['choang','mien','nang','do'])if(S[k]>0)S[k]-=dt;if(!LKS.length){S.kb=null;return}
 if(S.choang>0&&P.ko<=0){P.hurt=Math.max(P.hurt,.12);P.kx=P.ky=0}
 if(S.kb){const k=S.kb,m=k.v*Math.max(0,k.t/.16)*dt,ox=P.x,oy=P.y;P.x+=k.x*m;P.y+=k.y*m;resolve(P,ox,oy,0);k.t-=dt;if(k.t<=0)S.kb=null}
 for(const L of LKS){duGuiDo(L);gNhip(L,dt,now);const b=L.b,co=!b.an&&!(L.r.v.f&136);if(b.co!==co){b.co=co;const i=BOARS.indexOf(b);if(!co&&i>=0)BOARS.splice(i,1)}
  if(TGT.b===b){if(!co){TGT.b=null;TGT.t=0;TGT.lock=0}else if(TGT.lock){L.thu=Math.max(L.thu,now-9000);b.hid=0}}
  const F=L.G.s[SO_I.FORMS];if(F.some(f=>now-f.moi>12000))L.G.s[SO_I.FORMS]=F.filter(f=>now-f.moi<=12000);
  if(L.gd&&now-L.don>20000){L.don=now;L.gd=0;mangXoa('dau/'+L.id+'/'+MANG.uid)}}
 S.hpT=P.hp;ngCong();
 if(P.hp<=0&&P.ko<=0&&!TU.ve&&S.ke){const k=S.ke;P.hp=0;P.ko=KO_T;P.hurt=P.atk=P.dash=P.skill=P.rec=0;P.ks=null;S.choang=0;S.kb=null;S.kt=null;TU.ve=1;if(phDang())phThu('');for(const L of LKS)guiD(L,'z',k.r.uid);banner.s='Bị '+k.r.v.ten+' đánh bại';banner.t=2.6;floats.push({x:P.x,y:P.y-150,t:1.5,s:'Gục ngã!',c:'#ff7a7a'});SFX.play('kill');shake(6,.35)}
 }
// kq: 1 thắng · 2 thua · 3 hoà
function duXong(kq,ly){const D=DU;if(!D)return;const lan=!D.xong;D.xong=kq;D.ly=ly||'';if(lan){D.het=performance.now();D.lau=Math.max(0,D.t);
  P.ks=null;P.atk=0;P.dash=0;P.hurt=0;if(kq===2){P.ko=2.6;P.hp=1}else P.hp=Math.max(1,P.hp);if(kq===1&&D.G)D.G.thua=1;SFX.play(kq===1?'grand':kq===2?'kill':'fade');shake(6,.4);
  setTimeout(()=>duRa(D),kq===2?2300:1700)}
 banner.s=kq===1?'Thắng Trận!':kq===2?'Bại Trận':'Hoà';banner.t=2}
function duRa(D){if(DU!==D)return;if(HGS)hgXoa();if(phDang())phThu('');for(const f of FORMS.slice())trEnd(f,'thu');
 const x=P.x,y=P.y,dir=P.dir,kq=D.xong,G=D.G,trw=P.trw;
 soDat(D.cu);DU=null;P.trw=trw;P.x=x;P.y=y;P.dir=dir;LP.x=x;LP.y=y;P.t+=.01;P.hp=kq===2?1:Math.max(1,Math.min(ST.hp,D.hp0));P.ko=0;P.hurt=0;P.dash=0;P.atk=0;P.ks=null;P.safe=6;TGT.b=null;TGT.t=0;TGT.lock=0;floats=[];P.moving=false;refreshStats();updateMinimap(0);kpButtons();
 if(D.off)D.off();const p='dau/'+D.id+'/'+MANG.uid;setTimeout(()=>{if(MANG.T&&!DU&&!D.r.tamma)mangXoa(p)},4000);
 if(D.r.G===G){D.r.G=null;D.r.pv=-1}soBo(G);PH_S.t=-9e9;if(D.r.tamma){document.body.classList.remove('dau');$('soHang').hidden=$('soTui').hidden=$('soDo').hidden=$('soDem').hidden=true;tmXong(kq);return}
 document.body.classList.remove('dau');$('soHang').hidden=true;$('soTui').hidden=$('soDo').hidden=true;$('soDem').hidden=true;duBang2(D,kq)}
// ===== thư mời =====
const soTH={moi:null,cho:null,tm:0};   // moi: lời mời mình gửi · cho: lời mời đang chờ mình trả lời
const soThu=(uid,o)=>mangThem('thu/'+uid,Object.assign({tu:MANG.uid},o));
const soRanh=()=>started&&!DU&&scene==='wild'&&!FD.to&&!P.lock&&P.ko<=0&&P.lv>=1&&!P.phg&&!P.phc&&SAVE&&!ageDead&&!TRP;
function soMoi(r,m){if(!soRanh()){toast('Lúc này chưa so tài được');return}if(!soTuoi(r)||!r.G){toast('Chưa nhận đủ thông tin đối phương, chờ chút');return}if(r.v.dau){toast(r.v.ten+' đang so tài');return}if(r.v.lv<1){toast(r.v.ten+' còn là Phàm Nhân');return}
 if(Math.hypot(r.v.x-P.x,r.v.y-P.y)>DU_XA){toast('Lại gần hơn mới mời được');return}
 const n=Math.random().toString(36).slice(2,10);soTH.moi={uid:r.uid,n,m};PH_S.hsT=-9e9;soPhat();soThu(r.uid,{k:'moi',n,m,ten:P.name});soThe(0);toast('Đã gửi lời thách đấu tới '+r.v.ten);clearTimeout(soTH.tm);soTH.tm=setTimeout(()=>{if(soTH.moi&&soTH.moi.n===n){soTH.moi=null;toast(r.v.ten+' không trả lời')}},20000)}
async function soNhanThu(v){if(!v||typeof v!=='object'||typeof v.tu!=='string'||typeof v.n!=='string')return;const r=NG.get(v.tu);
 if(v.k==='moi'){if(!r||!soTuoi(r))return;if(!soRanh()||soTH.cho||soTH.moi){soThu(v.tu,{k:'ban',n:v.n});return}
  soTH.cho={r,n:v.n,m:v.m?1:0};soNapHS(r);$('soMTen').textContent=r.v.ten;$('soMTa').textContent=lvN(r.v.lv)+' thách đấu · '+(v.m?'So tài ngang cấp (chỉ số bằng nhau)':'Chỉ số thật');$('soMoi').hidden=false;SFX.play('perfect');
  const n=v.n;setTimeout(()=>{if(soTH.cho&&soTH.cho.n===n)soTraLoi(0)},16000);return}
 const q=soTH.moi;if(!q||q.n!==v.n||q.uid!==v.tu)return;clearTimeout(soTH.tm);soTH.moi=null;
 if(v.k==='nhan'){if(!r||!r.G||!soRanh()){soThu(v.tu,{k:'huy',n:v.n});return}duBatDau(r,q.m,v.n)}
 else toast((r&&r.v?r.v.ten:'Đối phương')+(v.k==='ban'?' đang bận':' từ chối'))}
async function soTraLoi(ok){const c=soTH.cho;soTH.cho=null;$('soMoi').hidden=true;if(!c)return;
 if(!ok){soThu(c.r.uid,{k:'tuchoi',n:c.n});return}
 if(!c.r.G)await soNapHS(c.r,1);
 if(!soRanh()||!soTuoi(c.r)||!c.r.G||Math.hypot(c.r.v.x-P.x,c.r.v.y-P.y)>DU_XA*1.4){toast('Lúc này chưa so tài được');soThu(c.r.uid,{k:'ban',n:c.n});return}
 PH_S.hsT=-9e9;soPhat();soThu(c.r.uid,{k:'nhan',n:c.n});duBatDau(c.r,c.m,c.n);
 for(const t of [1500,3200])setTimeout(()=>{if(DU&&DU.n===c.n&&!DU.xong&&!(c.r.v&&c.r.v.dau))soThu(c.r.uid,{k:'nhan',n:c.n})},t)}   // thư nhận đấu bị lạc: gửi lại, bên kia đã vào trận thì bỏ qua
// ===== giao diện =====
{const d=document.createElement('div');d.innerHTML=`<div id="soThe" class="sohop" hidden><button class="sox" aria-label="Đóng">✕</button><b id="soTen"></b><small id="soTa"></small><div class="sohg"><button data-m="0">⚔️ Chỉ số thật</button><button data-m="1">⚖️ Ngang cấp</button></div></div>
<div id="soMoi" class="sohop" hidden><b id="soMTen"></b><small id="soMTa"></small><div class="sohg"><button data-r="0" class="phu">Từ chối</button><button data-r="1">Nhận đấu</button></div></div>
<div id="soDem" hidden></div><button id="soTui" hidden aria-label="Túi đồ">🎒</button><div id="soDo" hidden></div><button id="soHang" hidden><b id="soGio">5:00</b><span>Đầu hàng</span></button>
<div id="soKq" hidden><div class="sokb"><h2 id="soKt"></h2><p id="soKg"></p><div class="sokc"><div><h3 id="soK1"></h3><div id="soL1"></div></div><div><h3 id="soK2"></h3><div id="soL2"></div></div></div><div class="sohg"><button id="soLai" class="phu">Đấu lại</button><button id="soDong">Đóng</button></div></div></div><div id="soMang" hidden></div><button id="soMB" hidden>🤝 Mời so tài</button>`;while(d.firstChild)document.body.appendChild(d.firstChild)}
for(const i of ['soThe','soMoi','soKq'])$(i).addEventListener('pointerdown',e=>e.stopPropagation());
let soChon=null;function soThe(r){soChon=r||null;$('soThe').hidden=!r;if(!r)return;$('soTen').textContent=r.v.ten;$('soTa').textContent=lvN(r.v.lv)+' · Sinh Lực '+soR(r.v.hp)+'/'+r.v.max;eatClick()}
$('soThe').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m!==undefined&&soChon)soMoi(soChon,+b.dataset.m);else soThe(0)});
$('soMoi').addEventListener('click',e=>{const b=e.target.closest('button');if(b)soTraLoi(+b.dataset.r)});
let soHangT=0;$('soHang').addEventListener('click',()=>{if(!DU||DU.xong)return;const b=$('soHang').querySelector('span');if(performance.now()-soHangT>2500){soHangT=performance.now();b.textContent='Chạm lần nữa';setTimeout(()=>{b.textContent='Đầu hàng'},2500);return}soHangT=0;b.textContent='Đầu hàng';duGui('z');duXong(2,'Bạn đầu hàng')});
$('soHang').addEventListener('pointerdown',e=>e.stopPropagation());
// túi đồ trong trận: chạm là dùng; phù quăng thì niệm xong hiện nút quăng cạnh ô nhanh
function duTui(){const e=$('soDo');e.innerHTML='';const L=INV.filter(o=>duDung(o.id)&&o.n>trUsed(o.id));if(!L.length){e.textContent='Trong nhẫn không có đan chiến đấu, phù hay trận kỳ';return}
 for(const o of L){const it=ITEMS[o.id],b=document.createElement('button'),i=document.createElement('img'),n=document.createElement('b'),t=document.createElement('span');i.src=it.icon.startsWith('data:')?it.icon:withVer(it.icon);i.alt='';n.textContent=o.n;t.textContent=it.name;b.append(i,n,t);b.dataset.id=o.id;e.append(b)}}
$('soTui').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const d=$('soDo');d.hidden=!d.hidden;if(!d.hidden)duTui()});$('soDo').addEventListener('pointerdown',e=>e.stopPropagation());
$('soDo').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!DU)return;const id=b.dataset.id;$('soDo').hidden=true;if(!invN(id))return;if(usePill(id))invTake(id,1)});
let soCuoi=null;
function duBang2(D,kq){soCuoi={uid:D.r.uid,m:D.m};const lau=Math.max(1,D.lau||0),tong=T=>Object.values(T).reduce((s,q)=>s+q.d,0),so=n=>soR(n).toLocaleString('vi-VN');
 $('soKq').className=kq===1?'thang':kq===2?'thua':'';$('soKt').textContent=kq===1?'Thắng Trận':kq===2?'Bại Trận':'Hoà';$('soKg').textContent=(D.ly?D.ly+' · ':'')+'Trận kéo dài '+(lau>=60?Math.floor(lau/60)+' phút ':'')+soR(lau%60)+' giây · '+(D.m?'Ngang cấp':'Chỉ số thật');
 const cot=(h,l,ten,T)=>{const t=tong(T);$(h).textContent=ten+': '+so(t)+' ('+so(t/lau)+'/giây)';const L=Object.entries(T).filter(a=>a[1].d>0).sort((a,b)=>b[1].d-a[1].d),m=L.length?L[0][1].d:1;$(l).innerHTML='';
  for(const [k,q] of L){const e=document.createElement('div');e.className='sokr';e.style.setProperty('--w',(q.d/m*100).toFixed(1)+'%');const a=document.createElement('span'),b=document.createElement('b');a.textContent=duNhan(k)+' ×'+q.n;b.textContent=so(q.d)+' · '+soR(q.d/t*100)+'%';e.append(a,b);$(l).append(e)}
  if(!L.length)$(l).textContent='Không gây sát thương'};
 cot('soK1','soL1','Bạn gây',D.toi);cot('soK2','soL2',(D.b.ten||'Đối thủ')+' gây',D.doi);$('soKq').hidden=false}
$('soDong').addEventListener('click',()=>{$('soKq').hidden=true});$('soLai').addEventListener('click',()=>{$('soKq').hidden=true;const r=soCuoi&&NG.get(soCuoi.uid);if(r&&soTuoi(r)){if(r.G)soMoi(r,soCuoi.m);else soNapHS(r,1).then(()=>soMoi(r,soCuoi.m))}else toast('Đối phương không còn ở đây')});
// chạm vào người chơi khác là khoá mục tiêu (map-ui.js); lúc chưa đánh nhau thì hiện thêm nút mời so tài
$('soMB').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const b=TGT.b,r=b&&b.ng&&NG.get(b.ng);if(r)soThe(r)});
// ===== nhịp chung =====
{const _=updateFx;updateFx=function(dt){_(dt);if(!SG)soTick(dt)}}
function soTick(dt){
 if(DU&&DU.r.tamma){tmPhat();tmNhip(dt);if(DU)duTick(dt);return}
 if(!MANG.uid){if(soThay.length)soThay=[];if(LKS.length)lkDongHet();return}
 if(DU){duTick(dt);if(DU)soPhat();return}
 if(TU.ve&&P.ko<KO_T-1.8&&!FD.to)goScene('home');
 soNgheCanh();soThay=soGan();lkNhip(dt);for(const r of soThay){soNapHS(r);if(r.G&&!r.G.M)voi(r.G,()=>{P.t+=dt;gDi(r.v,dt,0);for(let i=FXA.length-1;i>=0;i--)if((FXA[i].t+=dt)>=FXA[i].dur)FXA.splice(i,1)})}
 if(soChon&&!soThay.includes(soChon))soThe(0);
 const n=soOnl().length,e=$('soMang'),gan=soThay.filter(r=>!(r.v.f&64)).length;setHid(e,scene!=='wild'||!!FD.to);setTxt(e,'🌐 '+(n?n+' đạo hữu đang chơi'+(gan?' · '+gan+' ở gần':''):'Chưa có ai khác'));
 setHid($('soMB'),!(TGT.b&&TGT.b.ng&&TGT.lock&&performance.now()-TU.danh>9000));soPhat()}
// rời trang giữa trận quá 5 giây: coi như bỏ cuộc
let soAn=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)soAn=performance.now();else if(DU&&!DU.r.tamma&&!DU.xong&&soAn&&performance.now()-soAn>5000){duGui('z');duXong(2,'Bạn rời trận quá lâu')}});
addEventListener('pagehide',()=>{if(DU&&!DU.xong)duGui('x')});
MANG.khi.push(vao=>{lkDongHet();for(const f of MANG.off)f();MANG.off=[];for(const r of NG.values())if(!(DU&&DU.r===r))soBo(r.G);NG.clear();
 if(!vao){if(DU&&!DU.xong)duXong(2,'Đã đăng xuất');if(SVT.da)mangXoa(SVT.da);mangXoa('on/'+MANG.uid);soRoiCanh();Object.assign(SVT,{da:'',on:'',cu:0});SVT.ONL.clear();$('soMang').hidden=true;return}
 const T=MANG.T,u=MANG.uid;PH_S.t=PH_S.hsT=-9e9;PH_S.hs='';MANG.loi='';soRoiCanh();Object.assign(SVT,{da:'',on:'',cu:0});SVT.ONL.clear();
 MANG.off.push(T.noi(c=>{MANG.noi=c;if(c){T.roi('on/'+u);T.roi('thu/'+u);SVT.da=SVT.on='';PH_S.t=-9e9}}));
 for(const ev of ['child_added','child_changed'])MANG.off.push(T.nghe('on',ev,(k,v)=>{if(typeof v==='string')SVT.ONL.set(k,v)},()=>{}));MANG.off.push(T.nghe('on','child_removed',k=>SVT.ONL.delete(k),()=>{}));
 T.xoa('thu/'+u).catch(mangHong).then(()=>{if(MANG.uid===u)MANG.off.push(T.nghe('thu/'+u,'child_added',(k,v)=>{mangXoa('thu/'+u+'/'+k);soNhanThu(v)},mangHong))})});
