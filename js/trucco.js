// Yêu thú Trúc Cơ. Sống lâu thì lên tầng; tầng 10+ (Đỉnh Phong) đi tìm dược liệu Nhị Phẩm (trong mỏ: Linh Thạch Khoáng) → ăn → ngủ đông trong kén đá 5 phút →
// lên Trúc Cơ / thất bại tụt một tầng / nổ tan xác. Trúc Cơ chưa có dị tượng trời đất, nhưng khí thế đè người và chiêu nào cũng nứt đất, vỡ đá, gãy cây.
// b.tc=1 đã Trúc Cơ · b.ev đang trên đường tiến hoá {k:'san' tìm | 'an' ăn | 'ken' ngủ} · b.gr giây sống từ lần lên tầng trước
const TC_T=300,TC_OK=.35,TC_OK2=.55,TC_NO=.15,TC_NG=41000,TC_TL=1.25,TC_ATK=12.5,TC_NHIP=2,TC_DEF=10;
// TC_NG: Sinh Lực người Trúc Cơ Sơ Kỳ (luyện hết, đủ bộ Trung Phẩm, Địa Đạo Cơ). Yêu thú cùng kỳ có từ 1 đến 1,25 lần số này tùy loài, không bao giờ hơn.
// LK_NG: Sinh Lực người Luyện Khí từng tầng (luyện hết, đồ Trung Phẩm vừa tầm). Yêu thú thường cũng theo luật 1 đến 1,25 lần; đầu mục, hộ vệ, dị chủng giữ máu riêng.
const LK_NG=[0,200,300,450,1000,1250,1500,2100,2700,3000,4700,5600,6100],lkMau=(b,L)=>LK_NG[L]*(1+(TC_TL-1)*((TCS[tcSp(b)]||[1])[0]-.65)/.9);
const tcMau=q=>TC_NG*(1+(TC_TL-1)*(q-.65)/.9);
const TC_IM=loadImg('fx/dia-liet.webp'),KEN_IM=loadImg('fx/ken.webp');
const TCN={xa:'Song Đầu Bích Xà',vuon:'Bàn Sơn Viên',qua:'Xích Viêm Nha Vương',cao:'Lục Vĩ Huyễn Hồ',nhen:'Quỷ Mẫu Chu',coc:'Huyền Băng Thiềm',dieu:'Kim Dực Điêu',bao:'Tử Điện Lôi Báo',heo:BOSS_NAME,soi:'Thương Nguyệt Lang',da:'Thạch Giáp Thú Vương'};
// chiêu riêng: kiểu nứt đất [tên, kiểu, màu]
const TCK={xa:['Địa Liệt','line','#8fd860'],heo:['Địa Liệt','line','#e0a060'],dieu:['Kim Phong Liệt Địa','line','#ffd86a'],bao:['Tử Điện Tam Liệt','fan','#c08aff'],soi:['Lang Trảo Liệt Địa','fan','#bfe0ff'],qua:['Viêm Vũ Liệt Địa','fan','#ff8a4a'],
 cao:['Lục Vĩ Hồ Hỏa','cage','#d0a0ff'],nhen:['Thiên La Địa Võng','cage','#c9a0ff'],vuon:['Bàn Sơn Chấn','ring','#e0b070'],coc:['Huyền Băng Chấn','ring','#9fe0ff'],da:['Hám Sơn Chấn','ring','#c8d0d8']};
for(const k of ['bao','cao','vuon','dieu','coc','xa','nhen','qua'])YT[k].im2=loadImg('enemies/'+k+'2.webp');
YT.xa.av2=[80,128,128];
ITEMS['yeu-dan-2']={id:'yeu-dan-2',k:'yeu-dan-2',name:'Yêu Đan Nhị Giai',cat:'yeu',type:'Yêu liệu · Yêu thú Trúc Cơ',grade:'Nhị Giai',icon:'assets/items/yeu-dan-2.png',sell:260,main:['Kết từ','Linh dịch Trúc Cơ'],sub:[['Nguồn','Yêu thú Trúc Cơ'],['Công dụng','Để dành cho lúc đột phá Trúc Cơ']],sec2:'✦ Thông tin',desc:'Yêu đan ngưng từ linh dịch của yêu thú đã Trúc Cơ, cầm nặng trĩu tay, bên trong như có sóng nước. Dược sư nói đây là thứ người muốn Trúc Cơ thèm khát nhất.',_img:loadImg('items/yeu-dan-2.png')};
const SOI2=loadImg('enemies/soi2.webp');
const tcUp=b=>{b.tc=1;if(b.rock||(!b.yt&&!b.wolf))b.boss=1;setBoarLv(b,12);if(b.boss){b.sc=b.rock?1.4:2.08;b.roarCd=3;b.lx=undefined;b.armUsed=0;b.armor=0;b.cdSlam=2;b.cdLine=4;b.cdRain=6;b.skCd=1.5}b.tcCd=3};   // Lợn, Thạch Giáp Thú mang hình và chiêu của hai boss cũ
const tcSp=b=>b.yt||(b.rock?'da':b.wolf?'soi':'heo'),tcEl=b=>ytEl(b)||'tho';
const tcAble=b=>!b.boss&&!b.guard&&!b.fake&&!b.canh&&!/^(con|mac|xac)$/.test(b.yt||'')&&b.st!=='dead'&&!b.gone;
const lvTxt=b=>b.tc||b.tcf?(ptKy(b)>3?'':'Trúc Cơ ')+ptTen(ptKy(b)):'Tầng '+b.lv;
{const _n=bName;bName=b=>b.st==='ken'?'Kén · '+_n(b):b.tc||b.tcf?TCN[tcSp(b)]:_n(b)}
// Chỉ số Trúc Cơ riêng từng loài: [máu, công, thủ, nhịp hồi chiêu (nhỏ = ra chiêu dày)]
const TCS={da:[1.55,.9,1.8,1.25],coc:[1.5,.9,1.25,1.2],vuon:[1.3,1.02,1.1,1.25],heo:[1.25,1.1,1.2,1.05],nhen:[1.1,.95,1,1],xa:[.95,1.05,.7,1],soi:[.9,1.1,.75,.82],bao:[.85,1.2,.75,.8],cao:[.8,1.03,.65,.9],dieu:[.75,1.4,.7,.82],qua:[.65,.9,.5,.82]};
const tcTm=b=>(TCS[tcSp(b)]||[1,1,1,1])[3];
// thêm chênh lệch cá thể ±6%: hai con cùng loài cùng tầng cũng không giống hệt nhau
{const _s=setBoarLv;setBoarLv=function(b,L){_s(b,L);if(!b.tc&&b.yt!=='mac'&&b.yt!=='xac'){if(!b.boss&&!b.guard&&b.yt!=='con'&&L>0&&L<13)b.max=lkMau(b,L);else b.max*=YT_CM[L];b.atk*=b.wolf?1+(YT_CA[L]-1)*.45:YT_CA[L];b.hp=b.max=Math.round(b.max);b.atk=Math.round(b.atk)}const v=b.iv=b.iv||hmIv(b);if(b.tc){const k=SER[12],q=TCS[tcSp(b)];b.max=tcMau(q[0]);b.atk=23*k*q[1]*TC_ATK;b.def=11*k*q[2]*TC_DEF;b.sc=b.yt==='qua'?2:1.75}else if(b.boss||b.guard||b.yt==='mac')return;
 {const n=b.tc?TC_NG:b.yt==='con'||b.yt==='xac'?0:LK_NG[L]||0;b.max=b.hp=Math.max(1,Math.round(n?Math.max(n,Math.min(n*TC_TL,b.max*v[0])):b.max*v[0]))}b.atk=Math.max(1,Math.round(b.atk*v[1]));b.def=Math.max(0,Math.round(b.def*v[2]))}}
const bLvUp=(b,L)=>{const r=b.hp/b.max,s=b.skCd;setBoarLv(b,Math.max(1,Math.min(12,L)));b.hp=Math.max(1,Math.round(b.max*r));b.skCd=s};
// ===== bầy của từng cảnh, kể cả cảnh đang vắng người =====
const tcArrAll=s=>s===(scene==='mine'||scene==='dam'||scene==='thap'?scene:'wild')?BOARS:s==='mine'?MINE_B:s==='dam'?DAM_B:WILD_B||[];
const tcArr=s=>{const L=tcArrAll(s);return L===BOARS&&L.some(b=>b.ma)?L.filter(b=>!b.ma):L};   // bỏ những con đang do máy khác điều khiển (bay.js)
const TC_SC=['wild','dam','mine'],TC_LO=[['wild','wild',b=>!b.nest],['lon','wild',b=>b.nest],['dam','dam',()=>1],['mine','mine',()=>1]],TC_VN={wild:'Hoang Dã',dam:'Hắc Thủy Đàm',mine:'Mỏ Linh Thạch'};
const tcIn=(s,f)=>{const o=scene;if(s===o)return f();scene=s;try{return f()}finally{scene=o}};   // chạy tạm trong cảnh khác (kiểm tra đường đi)
const tcDeep=(s,x,y)=>s!=='wild'||wDeep(x,y)>=34;
// ===== linh dược Nhị Phẩm mọc ở vùng sâu hai map =====
function lhSpot(s,near){const b0=B;B={};try{return lhSpot0(s,near)}finally{B=b0}}   // B rỗng: walkDam có luật riêng cho Mặc Lân Mãng
function lhSpot0(s,near){if(s==='dam')damBuild();for(let k=0;k<500;k++){let x,y;if(near){const a=Math.random()*6.283,r=700+Math.random()*(900+k*4);x=near.x+Math.cos(a)*r;y=near.y+Math.sin(a)*r}else{x=(s==='dam'?4+Math.random()*(DW-8):5+Math.random()*86)*TL;y=(s==='dam'?9+Math.random()*(DH-13):9+Math.random()*43)*TL}
  if(!tcIn(s,()=>walkOK(x,y,1)&&!inBossZone(x,y,2*TL)))continue;if(!tcDeep(s,x,y)||s==='wild'&&!wReach(x,y)||WHERB.some(h=>(h.sc||'wild')===s&&Math.hypot(h.x-x,h.y-y)<300))continue;return [x,y]}return null}
function lhGrow(s,near,el,ph='Nhị Phẩm'){const p=lhSpot(s,near);if(!p)return null;const L=HERBS.filter(h=>h.grade===ph),M=el?L.filter(h=>lhEl(h)===el):[],A=M.length&&Math.random()<.5?M:L,it=A[(Math.random()*A.length)|0],h={id:tdHoang(it),x:p[0],y:p[1],t:Math.random()*6,rare:ph==='Tam Phẩm'?2:1,lh:1,sc:s,fin:.8};WHERB.push(h);return h}
const LH_EL={Kim:'kim','Mộc':'moc','Thủy':'thuy','Hỏa':'hoa','Thổ':'tho','Lôi':'loi','Băng':'bang','Ám':'am','Quang':'quang'},lhEl=it=>LH_EL[(it.main[1]||'').split(' ·')[0]];
const tcMatch=(b,id)=>{const e=ITEMS[id]&&lhEl(ITEMS[id]);return e===tcEl(b)||hGoc(id)==='duoc-n2-04'||/^duoc-n3-/.test(id)||tdTuoi(id)>1};   // Thất Diệp Liên và mọi linh dược Tam Phẩm, cây nghìn năm hợp mọi loài
// ===== tìm đường tới linh dược: loang trên ô 40 =====
const TCG={};function tcGrid(s){if(TCG[s])return TCG[s];if(s==='dam')damBuild();const G=40,w=Math.ceil((s==='dam'?DWW:s==='mine'?MNW:WW)/G),h=Math.ceil((s==='dam'?DWH:s==='mine'?MNH:WH)/G),a=new Uint8Array(w*h),b0=B;B={};tcIn(s,()=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++)a[y*w+x]=walkOK((x+.5)*G,(y+.5)*G,1)?1:0});B=b0;return TCG[s]={w,h,a}}   // lưới đi được, dựng một lần
function tcPath(s,x0,y0,x1,y1){const M=tcGrid(s);const G=40,w=Math.ceil((s==='dam'?DWW:s==='mine'?MNW:WW)/G),h=Math.ceil((s==='dam'?DWH:s==='mine'?MNH:WH)/G),K=(x,y)=>((y/G)|0)*w+((x/G)|0),S=K(x1,y1),T=K(x0,y0),D=new Int32Array(w*h).fill(-1),Q=[S];D[S]=S;const b0=B;B={};
 const ok=tcIn(s,()=>{for(let i=0;i<Q.length;i++){const c=Q[i];if(c===T)return 1;const cx=c%w,cy=(c/w)|0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=cx+a,ny=cy+b;if(nx<0||ny<0||nx>=w||ny>=h)continue;const n=ny*w+nx;if(D[n]>=0)continue;const f=(u,v)=>u>=0&&v>=0&&u<w&&v<h&&M.a[v*w+u];if(n!==T&&!f(nx,ny))continue;if(a&&b&&!(f(cx+a,cy)&&f(cx,cy+b)))continue;D[n]=c;Q.push(n)}}return 0});B=b0;if(!ok)return null;
 const P_=[];let c=T;while(c!==S&&P_.length<4000){c=D[c];P_.push([(c%w+.5)*G,((c/w|0)+.5)*G])}P_.push([x1,y1]);return P_}
// ===== quản lý mỗi giây =====
const TC_MX={wild:4,lon:1,dam:3,mine:2},TU_MAX={wild:3,lon:2,dam:3,mine:1},TCM={wild:{h:20},lon:{h:15},dam:{h:12},mine:{h:40}},growT=L=>(140+28*L)*(.75+Math.random()*.5);let tcSec=0,tcPend=[];
function tcHunt(b,s,force,m=b.nest&&s==='wild'?'lon':s){   // bắt đầu đi tìm thuốc
 let h=null,o=null;if(s==='mine'){const A=ONODES.filter(n=>n.st&&n.k==='linh');o=A.sort((p,q)=>Math.hypot(p.x-b.x,p.y-b.y)-Math.hypot(q.x-b.x,q.y-b.y))[0];if(!o)return 0}
 else{const A=WHERB.filter(x=>(x.sc||'wild')===s&&x.rare);h=A.sort((p,q)=>Math.hypot(p.x-b.x,p.y-b.y)/(1+tdTuoi(p.id))-Math.hypot(q.x-b.x,q.y-b.y)/(1+tdTuoi(q.id)))[0]||lhGrow(s,b,tcEl(b));if(!h)return 0}
 const tx=o?o.x:h.x,ty=o?o.y+46:h.y,path=tcPath(s,b.x,b.y,tx,ty);if(!path){if(h&&h.lh&&!force){const i=WHERB.indexOf(h);if(i>=0)WHERB.splice(i,1)}return 0}
 b.ev={k:'san',h,o,path,i:0,t:0,s,m};b.hid=0;if(b.st==='hide')b.st='idle';TCM[m].b=b;return 1}
function tcEnd(b,cd=240){if(b.ev&&TCM[b.ev.m||b.ev.s].b===b)TCM[b.ev.m||b.ev.s].b=null;b.ev=null;b.evCd=cd}
function tcKen(b,x,y,id,t=TC_T){b.ev={k:'ken',s:b.ev?b.ev.s:'wild',m:b.ev?b.ev.m:undefined,t:0,T:t,id,ok:id&&tcMatch(b,id)?1:0};b.st='ken';b.x=x;b.y=y;b.hx=x;b.hy=y;b.jz=0;b.h=0;b.hid=0;b.kb=0;b.stun=0;b.burn=null;b.khp=b.hp/b.max;b.max=b.hp=Math.round(230*SER[b.lv]*7);if(b.wolf&&b.pk&&b.pk.m.length>1){const i=b.pk.m.indexOf(b);if(i>=0)b.pk.m.splice(i,1);b.pk={side:0,m:[b],buff:0,howlCd:0,rot:0,hx:x,hy:y};b.lead=1;b.solo=1}}
function tcRoll(b){return Math.random()<(b.ev.ok?TC_OK2:TC_OK)+(b.lt?.1:0)+hmOdds(b)?1:Math.random()<(b.ev.ok?.1/.45:TC_NO/.65)?-1:0}
function tcHatch(b,r){const s=b.ev.s,here=s===scene,near=here&&Math.hypot(b.x-P.x,b.y-P.y)<1100;if(r===undefined)r=tcRoll(b);tcEnd(b,b.nest?240:600);b.st='idle';b.tm=1.5;b.t=0;
 if(here){TCX.push({k:'vo',x:b.x,y:b.y,t:0,D:7});if(near){shake(r===1?9:5,.6);SFX.play('hitH');SFX.play('shatter')}kpBurst('da',b.x,b.y-30,22,380,{r:70})}
 if(r===1){tcUp(b);b.fin=0;if(b.yt==='xa')b.st='move';
  if(here){tcSlam(b,b.x,b.y,170,{t:.3,nd:1});for(let i=0;i<6;i++){const a=i/6*6.283;tcSlam(b,b.x+Math.cos(a)*210,b.y+Math.sin(a)*140,90,{t:-.1-i*.05})}}
  if(near){banner.s=TCN[tcSp(b)]+' phá kén · Trúc Cơ!';banner.t=3.5}else if(started&&P.lv>0)toast('Mặt đất '+TC_VN[s]+' rung chuyển: một yêu thú vừa bước vào Trúc Cơ!')}
 else if(r===0){setBoarLv(b,Math.max(1,b.lv-1));b.hp=Math.round(b.max*.4);b.gr=0;b.gT=growT(b.lv);b.tu=1;if(near)floats.push({x:b.x,y:b.y-150,t:1.8,s:'Trúc Cơ thất bại, tụt tầng',c:'#ffd27a',big:1})}
 else{if(here){DROPS.push({id:'yeu-dan-1',n:2,x:b.x,y:b.y+6,vx:40,vy:20,z:0,vz:320,t:0});if(near)floats.push({x:b.x,y:b.y-150,t:1.8,s:'Yêu khí nghịch loạn, nổ tan xác!',c:'#ff8a6a',big:1});tcSlam(b,b.x,b.y,150,{t:.3,nd:1})}b.st='dead';b.hp=0;b.ft=3.4;b.fallen=1;b.spn=1}}
function tcTick1(){   // mỗi giây một lần, cho cả ba nơi
 for(const [m,s,F] of TC_LO){const M=TCM[m],A=tcArr(s).filter(F),here=s===scene;let TU=A.filter(b=>b.tu&&b.st!=='dead'&&!b.tc).length;M.b=M.b&&M.b.st!=='dead'&&M.b.ev&&A.includes(M.b)?M.b:null;
  for(const b of A){if(!b.lv||b.tc||b.ev||!tcAble(b))continue;if(b.evCd>0)b.evCd--;if(!b.gT){b.gT=growT(b.lv);b.gr=Math.random()*b.gT*.8;b.l0=b.lv;b.tu=0}
   b.gr+=hmToc(b);let cap=s==='wild'&&(b.hm||0)<HM_VUOT?(wCap(b.x,b.y)>=8?12:wCap(b.x,b.y)):12;if(!b.tu){const c0=Math.min(cap,b.l0+2,s==='wild'?8:12);if(b.lv>=c0&&cap===12&&b.gr>=b.gT&&TU<TU_MAX[m]+((b.hm||0)>=HM_VUOT?2:0)&&!A.some(o=>o!==b&&o.tu&&!o.tc&&o.st!=='dead'&&tcSp(o)===tcSp(b))&&hmTu(b)){b.tu=1;TU++}else cap=c0}   // thường: lên tối đa 2 tầng; vài con có thiên tư mới tới Đỉnh Phong
   if(b.lv<cap&&b.gr>=b.gT&&b.st!=='chase'){b.gr=0;bLvUp(b,b.lv+1);b.gT=growT(b.lv);if(here&&Math.hypot(b.x-P.x,b.y-P.y)<600)floats.push({x:b.x,y:b.y-110*(b.sc||1),t:1.4,s:'Đột phá tầng '+b.lv,c:'#ffe08a'})}}
  if(!M.b&&--M.h<=0){M.h=40;const T=A.filter(b=>b.tc&&b.st!=='dead').length;if(T<TC_MX[m]&&Math.random()<[.4,.2,.12,.08][T]){const C=A.filter(b=>b.lv>=10&&!b.tc&&!b.ev&&!(b.evCd>0)&&tcAble(b)&&(b.st==='idle'||b.st==='move'||b.st==='hide'));/* loài đã có con Trúc Cơ thì nhường loài khác */const co=new Set(tcArr(s).filter(b=>b.tc&&b.st!=='dead').map(tcSp)),D=C.filter(b=>!co.has(tcSp(b))),E=D.length?D:Math.random()<.3?C:[];if(E.length)tcHunt(hmChon(E),s,0,m)}}
  const b=M.b;if(b&&!here){const e=b.ev;e.t++;   // vắng người: chỉ tính giờ
   if(e.k==='san'&&e.t>60||e.k==='an'){const q=e.path[e.path.length-1],id=tcEat(b);if(id)tcKen(b,q[0],q[1],id);else tcEnd(b)}else if(e.k==='ken'&&e.t>=e.T)tcHatch(b)}
  if(m!=='mine'&&m!=='lon'&&started){M.g=(M.g||90)-1;if(M.g<=0){M.g=150;if(WHERB.filter(h=>h.lh&&h.sc===s).length<2&&Math.random()<.4)lhGrow(s)}}}}
function tcEat(b){const e=b.ev;if(e.o){if(!e.o.st)return 0;e.o.st=0;e.o.rt=ORE_DEF[e.o.k][4];return 'linh-khoang'}const i=WHERB.indexOf(e.h);if(i<0)return 0;WHERB.splice(i,1);return e.h.id}
// ===== điều khiển từng con =====
function tcMove(b,tx,ty,sp,dt){const n=Math.hypot(tx-b.x,ty-b.y)||1,ox=b.x,oy=b.y,m=Math.min(n,sp*dt*(b.slow>0?(b.slowK||.6):1));b.x+=(tx-b.x)/n*m;b.y+=(ty-b.y)/n*m;resolve(b,ox,oy,1);b.dir=boarDir(tx-ox,ty-oy);if(Math.abs(tx-ox)>4)b.face=tx<ox?-1:1;return Math.hypot(b.x-ox,b.y-oy)}
const tcBase=(b,dt)=>{boarStatus(dt);b.t+=dt;for(const k of ['fl','cd','skCd','rcd','hopCd','mzCd','crCd','fin'])if(b[k]>0)b[k]-=dt};
const TC_HIT=/^(roar|kslam|xbite|nbite|bclaw|cpounce|vslap|vhop|ddive|qdive|ltong|lcone|dcry|cmez|broar|atk|pounce|stele|bend|btele)$/,TC_LINE=/^(rush|bdash)$/;
{const _u=updateBoar;updateBoar=function(dt){const b=B,e=b.ev;
 if(b.st==='dead'){b.gT=0;if(b.ft>(b.boss?4.5:3.4)){if(b.ev)tcEnd(b);if(b.tc){b.tc=0;b.boss=0}if(b.solo){const i=BOARS.indexOf(b);if(i>=0)BOARS.splice(i,1);return}}_u(dt);return}
 if(e&&e.k==='ken'){tcBase(b,dt);if(b.st==='dead')return;b.st='ken';b.kb=0;b.stun=0;e.t+=dt;const l=e.T-e.t;if(l<14&&Math.random()<dt*(l<5?14:4)){kpBurst('da',b.x+(Math.random()-.5)*70,b.y-30-Math.random()*70,2,120,{r:20});if(l<5&&Math.hypot(b.x-P.x,b.y-P.y)<700)shake(2,.12)}if(l<=0)tcHatch(b);return}
 if(e&&/^(idle|move|hide)$/.test(b.st)&&!(b.stun>0)&&!(b.kb>0)){tcBase(b,dt);if(b.st==='dead')return;b.st='move';b.tm=.5;b.wx=b.wx||1;b.wy=b.wy||0;
  if(b.yt==='qua'&&b.h<62)b.h=Math.min(62,b.h+90*dt);if(b.yt==='dieu'&&b.h<84&&e.k==='san')b.h=Math.min(84,b.h+110*dt);
  const gone=e.o?!e.o.st:!WHERB.includes(e.h);
  if(gone){const d=Math.hypot(P.x-b.x,P.y-b.y),q=e.path[e.path.length-1],pl=Math.hypot(P.x-q[0],P.y-q[1])<500;tcEnd(b,120);if(pl&&d<900){b.st='chase';b.rage=1;b.atk=Math.round(b.atk*1.3);floats.push({x:b.x,y:b.y-130*(b.sc||1),t:1.6,s:'Mất linh dược, nổi điên!',c:'#ff6a5a',big:1});SFX.play('grunt')}return}
  if(e.k==='san'){e.t+=dt;const w=e.path[e.i],got=tcMove(b,w[0],w[1],96,dt);if(Math.hypot(w[0]-b.x,w[1]-b.y)<14)e.i++;if(got<96*dt*.25){e.bk=(e.bk||0)+dt;if(e.bk>1.2){e.bk=0;if(e.i<e.path.length-1)e.i++;else{b.x=w[0];b.y=w[1]}}}else e.bk=0;
   if(Math.random()<dt*.5&&Math.hypot(P.x-b.x,P.y-b.y)<600)floats.push({x:b.x,y:b.y-112*(b.sc||1)-(b.h||0),t:1.1,s:'Đánh hơi…',c:'#ffd0ff'});
   if(e.i>=e.path.length){e.k='an';e.t=0;if(Math.hypot(P.x-b.x,P.y-b.y)<600)floats.push({x:b.x,y:b.y-120,t:1.4,s:'Đang nuốt linh dược!',c:'#ffb0ff',big:1})}}
  else{e.t+=dt;b.st='idle';if(b.h>0)b.h=Math.max(0,b.h-120*dt);if(Math.random()<dt*10)spark(b.x+(b.face||1)*26,b.y-14,'#ffb0ff',1,50,.6,16);if(e.t>=4){const id=tcEat(b);if(id){SFX.play('absorb');kpBurst('da',b.x,b.y-10,12,180,{r:40});tcKen(b,b.x,b.y,id)}else tcEnd(b)}}
  return}
 if(e&&e.k==='an')e.t=0;
 if(!b.tc){if(b.lv>3&&!b.boss&&(b.rock||b.yt==='coc'||!b.yt&&!b.wolf))for(const k of ['cd','rcd','skCd'])if(b[k]>0)b[k]-=dt*.8;_u(dt);return}   // lợn, thiềm, thạch thú chậm chạp: hồi chiêu nhanh hơn để theo kịp loài khác
 // ----- Trúc Cơ -----
 for(const k of ['cd','rcd','skCd','naCd','hopCd','cdSlam','cdLine','cdRain'])if(b[k]>0)b[k]-=dt*(TC_NHIP-1);   // Trúc Cơ ra đòn dày gấp đôi Luyện Khí
 if(b.tcCd>0)b.tcCd-=dt*TC_NHIP;if(b.stun>.2)b.stun=.2;
 if(b.st==='tcc'){tcBase(b,dt);if(b.st==='dead')return;b.kb=0;b.stun=0;b.tt-=dt;const dx=P.x-b.x,dy=P.y-b.y;if(b.tt>.35){const n=Math.hypot(dx,dy)||1;b.cx=dx/n;b.cy=dy/n;b.dir=boarDir(dx,dy);if(Math.abs(dx)>8)b.face=dx<0?-1:1}if(Math.random()<dt*24)dust(b.x+(Math.random()-.5)*90,b.y,1,0,-60,20,1.2);if(b.tt<=0){tcCast(b);b.st='chase';b.cd=1;b.tcCd=(8+Math.random()*4)*tcTm(b)}return}
 const d=Math.hypot(P.x-b.x,(P.y-b.y)*1.2);
 if(b.st==='chase'&&!(b.tcCd>0)&&b.cd<=dt*1.5&&!(b.stun>0)&&P.ko<=0&&d<470&&d>16&&!stealthOn()&&!(P.safe>0)){b.st='tcc';b.tt=b.tt0=1.15;b.jz=0;const k=TCK[tcSp(b)];floats.push({x:b.x,y:b.y-(b.h||0)-125*b.sc,t:1.3,s:k[0]+'!',c:k[2],big:1});SFX.play('grunt');shake(2,.4);return}
 const s0=b.st,x0=b.x,y0=b.y;_u(dt);
 if(TC_LINE.test(b.st)){b.lnD=(b.lnD||0)+Math.hypot(b.x-x0,b.y-y0);if(b.lnD>120){b.lnD=0;tcSlam(b,b.x,b.y,62,{ln:Math.atan2(b.cy||0,b.cx||1),m:.4})}}else b.lnD=0;
 if(b.st!==s0&&b.st!=='dead'&&(TC_HIT.test(s0)||TC_LINE.test(s0))){const k=/^(xbite|nbite|bclaw|vslap|atk)$/.test(s0)?46:0;tcSlam(b,b.x+(b.cx||0)*k,b.y+(b.cy||0)*k,/^(ddive|vhop|dcry|bend|pounce|cmez)$/.test(s0)?135:100)}}}
{const _l=yLand;yLand=function(p){_l(p);if(p.b&&p.b.tc)tcSlam(p.b,p.x,p.y,86)}}
{const _y=yHit;yHit=function(b,r,...a){return _y(b,b.tc?r*1.35:r,...a)}}
// Kén: đòn nào cũng ăn, không bị đẩy, không choáng; đánh vào thì yêu thú quanh đó kéo tới
{const _h=hitBoar;hitBoar=function(d,o={}){const b=B,k=b&&b.st==='ken',st=b&&b.st;_h(d,o);if(k){if(b.st!=='dead'){b.st='ken';b.kb=0;b.stun=0;if(!o.dot)kpBurst('da',b.x,b.y-60,4,150,{r:30});if(!(b.alT>t0)){b.alT=t0+6;let n=0;for(const q of BOARS)if(q!==b&&!q.ev&&(q.st==='idle'||q.st==='move')&&!q.boss&&!q.guard&&Math.hypot(q.x-b.x,q.y-b.y)<700){q.st='chase';n++}if(n)floats.push({x:b.x,y:b.y-170,t:1.3,s:'Yêu thú quanh đây bị kinh động!',c:'#ff8a6a'})}}return}
 if(b&&b.tc&&b.st!=='dead'){b.stun=Math.min(b.stun||0,.08);if(st==='tcc'||/tele$|^(rush|bdash|broar|lbre|vthrow|cmez|dcry|roart)$/.test(st))b.st=st;if(b.kb>0)b.kbv*=.3}}}
// ===== đất nứt =====
const TCX=[],TCB=[];   // vết nứt, kén vỡ · cây đá đã gãy (chờ mọc lại)
function tcSlam(b,x,y,R,o={}){if(!Number.isFinite(x))return;if(TCX.length>46){const i=TCX.findIndex(e=>e.k==='nut'&&e.t>1);if(i>=0)TCX.splice(i,1)}TCX.push({k:'nut',b,x,y,R,t:-(o.t||0),go:0,ln:o.ln,m:o.m===undefined?.6:o.m,nd:o.nd,c:o.c,D:13+Math.random()*4,W:o.w||.42,f:Math.random()<.5?-1:1})}
function tcCast(b){const [,k,c]=TCK[tcSp(b)],a=Math.atan2(P.y-b.y,P.x-b.x),S=(x,y,R,t)=>{if(mWalk(x,y)||walkOK(x,y,1))tcSlam(b,x,y,R,{t,m:.95,c,w:.5})};shake(6,.4);SFX.play('hitH');
 if(k==='line')for(let i=0;i<8;i++)S(b.x+Math.cos(a)*(90+i*82),b.y+Math.sin(a)*(90+i*82),84,i*.09);
 else if(k==='fan')for(const u of [-.42,0,.42])for(let i=0;i<6;i++)S(b.x+Math.cos(a+u)*(100+i*88),b.y+Math.sin(a+u)*(100+i*88),66,i*.1);
 else if(k==='cage'){for(let i=0;i<6;i++){const v=i/6*6.283+a;S(P.x+Math.cos(v)*150,P.y+Math.sin(v)*105,72,i*.06)}S(P.x,P.y,80,.75)}
 else for(let j=0;j<3;j++)for(let i=0,n=7+j*3;i<n;i++){const v=i/n*6.283+j*.3;S(b.x+Math.cos(v)*(115+j*125),b.y+Math.sin(v)*(115+j*125)*.68,72,j*.42)}}
function tcBreak(x,y,R){if(scene!=='wild'&&scene!=='dam')return;let n=0;const L=scene==='dam'?DAM.obj:WOBJ,W=R*.72;
 for(const o of L){if(o.brk||n>=3)continue;if(Math.abs(o.x-x)>W||Math.abs(o.y-y)>W*.7)continue;const cay=/^(pine|oak|bamboo|kho|lieu|duoc)/.test(o.n),da=/^(rock|dalon|danho)/.test(o.n);if(!cay&&!da)continue;
  let c=null;if(scene==='wild'){const M=CGRID[Math.floor((o.y-20)/CG)*CGW+Math.floor(o.x/CG)]||[];c=M.find(q=>Math.abs(q[0]-o.x)<3&&o.y-q[1]>=0&&o.y-q[1]<70&&!q[4]);if(!c)continue;c[4]=[c[2],c[3]];c[2]=c[3]=.001}
  n++;o.brk=1;TCB.push({o,c,s:scene,da,t:0,D:70+Math.random()*40,fl:Math.random()<.5});kpBurst('da',o.x,o.y-30,da?14:8,320,{r:50});if(!da)kpBurst('la',o.x,o.y-o.h*.5,14,260,{r:o.h*.3})}
 if(n)SFX.play('shatter')}
function tcWorld(dt){
 for(let i=TCX.length-1;i>=0;i--){const e=TCX[i];e.t+=dt;if(e.t>=e.D){TCX.splice(i,1);continue}if(e.k!=='nut'||e.go||e.t<e.W)continue;e.go=1;const d=Math.hypot(P.x-e.x,P.y-e.y);
  if(d<800){shake(Math.min(5,e.R/26),.16);if(d<520)SFX.play('hitH')}kpBurst('da',e.x,e.y-8,e.R>80?9:5,290,{r:e.R*.4});dust(e.x,e.y,6,0,0,90,1.4);if(e.c)kpWave(e.x,e.y-3,e.R,e.c,{lw:5});tcBreak(e.x,e.y,e.R);
  if(!e.nd&&P.ko<=0&&inOv(P.x,P.y,e.x,e.y,e.R*.86,.64))mHurt(e.b,e.b.atk*e.m,e.x,e.y-1,e.c?.3:0)}
 for(let i=TCB.length-1;i>=0;i--){const q=TCB[i];q.t+=dt;if(q.t<q.D)continue;const o=q.o;if(q.s===scene&&(Math.hypot(P.x-o.x,P.y-o.y)<120||BOARS.some(b=>Math.hypot(b.x-o.x,b.y-o.y)<80)))continue;if(q.c){q.c[2]=q.c[4][0];q.c[3]=q.c[4][1];q.c.length=4}o.brk=0;TCB.splice(i,1)}}
// ===== uy áp =====
let tcAp=0,tcApOn=0,tcAura=null;const tcEl_=document.createElement('div');tcEl_.id='tcAp';cv.after(tcEl_);
const tcSlow=()=>1-.2*tcAp-ptAp();   // ptAp: uy áp tổ tiên (phan-to.js)
function tcPress(dt){let k=0,near=null;if(FIGHT())for(const b of BOARS)if(b.tc&&b.st!=='dead'){const d=b.st==='tk'?150:Math.hypot(b.x-P.x,b.y-P.y),v=plKin(b)?0:Math.max(0,Math.min(1,(660+70*(b.tg||0)-d)/360));if(v>k){k=v;near=b}
  for(const o of BOARS)if(!o.tc&&!o.ma&&!o.ev&&!o.di&&!o.boss&&tcSp(o)!==tcSp(b)&&!o.guard&&(o.st==='idle'||o.st==='move')&&!(b.yt==='qua'&&o.g===b.g)){const dx=o.x-b.x,dy=o.y-b.y,q=Math.hypot(dx,dy);if(q<360+45*(b.tg||0)&&q>1){o.st='move';o.tm=.6;o.wx=dx/q;o.wy=dy/q;tcMove(o,o.x+dx/q*100,o.y+dy/q*100,95,dt)}}}
 if(P.ko>0||P.lv>12)k=0;tcAura=near;tcAp+=(k-tcAp)*Math.min(1,dt*2.5);if(tcAp<.01)tcAp=0;if(k>.12&&!tcApOn){tcApOn=1;floats.push({x:P.x,y:P.y-170,t:1.8,s:'Uy áp Trúc Cơ! Hít thở khó khăn…',c:'#ffb0a0',big:1});SFX.play('grunt')}else if(!k)tcApOn=0;
 const o=(tcAp*.9*(.92+.08*Math.sin(t0*2.2))).toFixed(2);if(tcEl_._o!==o){tcEl_._o=o;tcEl_.style.opacity=o;tcEl_.style.display=o==='0.00'?'none':'block'}}
{const _m=updateMinimap;updateMinimap=function(dt){if(started){tcSec+=dt;if(tcSec>=1){tcSec=0;tcTick1();tcRestore()}tcPress(dt)}tcWorld(dt);_m(dt)}}
// ===== vẽ =====
const tcCell=(c,r,x,y,S,a=1,by=.5,fx=1,rot=0)=>{if(!TC_IM.complete||a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);if(rot)ctx.rotate(rot);if(fx<0)ctx.scale(-1,1);ctx.drawImage(TC_IM,c*256,r*256,256,256,-S/2,-S*by,S,S);ctx.restore()};
const inV=(x,y,m=160)=>x>VIEW.x0-m&&x<VIEW.x1+m&&y>VIEW.y0-m&&y<VIEW.y1+m;
{const _g=drawKPGround;drawKPGround=function(){for(const e of TCX){if(!inV(e.x,e.y,e.R*1.4)||e.k!=='nut'||e.t<0&&!e.c)continue;const al=Math.min(1,(e.D-e.t)/3),S=e.R*2.35;
  if(!e.go&&!e.nd){const k=Math.max(0,Math.min(1,e.t/e.W));yMark(e.x,e.y,e.R*.86,k)}if(e.t<0)continue;
  const f=e.go?(e.R>95||e.c?3:2):Math.min(2,Math.floor(e.t/e.W*3));if(e.ln!==undefined)tcCell(e.go?3:f,1,e.x,e.y,S*1.25,al,.53,1,Math.atan2(Math.sin(e.ln)*.8,Math.cos(e.ln)));else tcCell(f,0,e.x,e.y,S,al,.55,e.f)}
 _g()}}
{const _v=visObjs;visObjs=function(){const o=_v();if(!FIGHT())return o;
 for(const q of TCB)if(q.s===scene&&inV(q.o.x,q.o.y,200)){const w=q.o,g=q.D-q.t<4?1-(q.D-q.t)/4:0;o.push({y:w.y,f:()=>{if(q.da)tcCell(0,3,w.x,w.y,Math.max(90,Math.min(190,w.w*1.15)),1-g,.8);else{tcCell(1,3,w.x,w.y+4,118,1-g,.8);if(w.h>120)tcCell(2,3,w.x+(q.fl?70:-70),w.y+16,150,1-g,.8,q.fl?1:-1)}}})}
 for(const e of TCX){if(!inV(e.x,e.y,220))continue;if(e.k==='vo'){const f=e.t<.35?2:3,a=Math.min(1,(e.D-e.t)/2);o.push({y:e.y-2,f:()=>kenDraw(f,1,e.x,e.y,a)})}
  else if(e.go&&e.R>58&&e.ln===undefined){const u=e.t-e.W;if(u<.5||(e.R>95&&u<6)){const f=u<.08?0:u<.26?1:u<.5?2:3,a=u<.5?1:Math.min(1,(6-u)/2);o.push({y:e.y+4,f:()=>tcCell(f,2,e.x,e.y+4,e.R*1.75,a,.8,e.f)})}}}
 return o}}
{const _o=drawObj;drawObj=function(o){if(!o.brk)_o(o)}}
{const _d=damObjs;damObjs=function(){const s=DAM.obj;if(!TCB.some(q=>q.s==='dam'))return _d();DAM.obj=s.filter(o=>!o.brk);try{return _d()}finally{DAM.obj=s}}}
function kenDraw(c,r,x,y,a=1,dx=0,sy=1,S=230){if(!KEN_IM.complete)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x+dx,y);ctx.scale(1,sy);ctx.drawImage(KEN_IM,c*322,r*362,322,362,-S/2,-S*1.124*.865,S,S*1.124);ctx.restore()}
function tcKenDraw(b){const e=b.ev,l=e.T-e.t,t=e.t,f=t<.6?0:t<1.4?1:t<2.2?2:3,sh=l<14?Math.sin(b.t*46)*(l<5?3.2:1.4)*(Math.sin(b.t*3)>-.2?1:0):0,br=1+.012*Math.sin(b.t*1.6),c=ELI[tcEl(b)]?ELI[tcEl(b)].c:'#ffe0a0',rg=hexRgb(c).toString();
 if(t<1.4){const o=b.st;b.st='idle';b.fin=.6*t/1.4;b._kd=1;drawBoar();b._kd=0;b.fin=0;b.st=o}
 if(l<14)kenDraw(l<6?1:0,1,b.x,b.y,1,sh,br);else kenDraw(f,0,b.x,b.y,1,sh,br);if(t>2.2)glow(rg,b.x,b.y-95,70,85,.16+.1*Math.sin(b.t*1.6)+(l<14?.2:0));if(b.fl>0)glow('255,255,255',b.x,b.y-95,90,110,b.fl*4);
 const y=b.y-242;ctx.save();ctx.font='bold 13px system-ui';ctx.textAlign='center';ctx.lineWidth=3.5;ctx.strokeStyle='rgba(0,0,0,.75)';const s=bName(b)+' · còn '+fmtT(Math.max(0,l));ctx.strokeText(s,b.x,y);ctx.fillStyle='#ffd8a0';ctx.fillText(s,b.x,y);if(b.hp<b.max){ctx.fillStyle='#1a1410';ctx.fillRect(b.x-41,y+5,82,7);ctx.fillStyle='#d0a060';ctx.fillRect(b.x-40,y+6,80*b.hp/b.max,5)}ctx.restore()}
// Thương Nguyệt Lang: khuôn 4×8 như yêu thú (đi xuống, lên, ngang, gục | đánh xuống, lên, ngang, tru)
function drawSoi2(b){const r=b.dir==='down'?0:b.dir==='up'?1:2,k=b.tt0?1-b.tt/b.tt0:0,w=(n,s)=>Math.floor(b.t*s)%n,st=b.st;let R=r,f=0,al=1,oy=0,ox=0;
 if(st==='dead'){if(b.ft>3.3)return;R=3;f=b.ft<.22?0:b.ft<.5?1:2;if(b.ft>2.3){al=Math.max(0,3.3-b.ft);oy=(b.ft-2.3)*6}}
 else if(st==='tk'){R=7;f=b.tk&&b.tk.t<.35?0:1}else if(st==='tkm'){R=7;f=3}else if(st==='tcc'){R=7;f=k<.45?0:1}else if(st==='howl'){R=7;f=b.tt>.6?0:1}else if(st==='tele'||st==='rtele'||st==='ptele'){R=4+r;ox=Math.sin(b.t*42)*1.6}else if(st==='pounce'||st==='rush'){R=4+r;f=1}
 else if(st==='atk'){const q=1-b.at/BATK_T;R=4+r;f=q<.3?1:q<.6?2:3}else if(st==='fear'||b.stun>0){R=7;f=3}else if(st==='idle'){R=4+r;f=3}else f=w(4,st==='move'?6:12);
 if(b.fin>0)al=Math.min(al,1-b.fin/.6);const S=BSH*1.54,by=.888,side=R===2||R===3||R>5,tl=/tele$|^(tcc)$/.test(st);
 boarFxBack();ctx.save();ctx.translate(b.x+ox,b.y+oy);ctx.globalAlpha=al;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,-2,36*b.sc,8*b.sc,0,0,7);ctx.fill();if(b.jz)ctx.translate(0,-b.jz);ctx.scale(b.sc,b.sc);
 if(side&&(b.dir==='left'||(b.dir!=='right'&&P.x<b.x)))ctx.scale(-1,1);ctx.drawImage(SOI2,f*288,R*288,288,288,-S/2,-S*by,S,S);
 if(b.fl>0){ctx.globalAlpha=al*Math.min(1,b.fl/.1)*.85;ctx.drawImage(ytTint(SOI2,f*288,R*288,'#fff'),-S/2,-S*by,S,S)}else if(tl){ctx.globalAlpha=al*(.15+.3*(.5+.5*Math.sin(b.t*26)));ctx.drawImage(ytTint(SOI2,f*288,R*288,'#ff3b2f'),-S/2,-S*by,S,S)}ctx.restore();boarFxFront();
 if(st!=='dead'&&al>.5){const hy=b.y-BSH*b.sc-8-(b.jz||0);ctx.fillStyle='#e6f2ef';ctx.fillRect(b.x-26,hy,52,6);ctx.fillStyle='#d65a5a';ctx.fillRect(b.x-26,hy,52*slTi(b),6);slHoi(b,b.x,hy,6);ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.7)';const s=bName(b)+' · '+lvTxt(b);ctx.strokeText(s,b.x,hy-4);ctx.fillStyle=tenMau(b);ctx.fillText(s,b.x,hy-4)}}
{const _d=drawBoar;drawBoar=function(){if(B.wolf&&(B.tc||hmTo(B))&&SOI2.complete&&SOI2.naturalWidth)drawSoi2(B);else _d()}}
{const _d=drawBoar;drawBoar=function(){const b=B;if(b.st==='ken'&&b.ev){tcKenDraw(b);return}
 if(b.tc&&b.st!=='dead'&&!b._kd){const u=b.t,z=60*b.sc;glow('255,90,60',b.x,b.y-6,z*1.25,z*.42,.3+.1*Math.sin(u*2.4));ctx.save();for(let i=0;i<9;i++){const q=(u*.45+i*.111)%1,a=i*2.4+Math.floor(u*.45+i*.111)*1.7,r=z*(.5+.6*((i*37%10)/10));ctx.globalAlpha=Math.sin(q*Math.PI)*.85;ctx.fillStyle=i%3?'#8a7a66':'#5a4c3e';const s=3+i%3*1.6;ctx.fillRect(b.x+Math.cos(a)*r-s/2,b.y+Math.sin(a)*r*.36-q*46-s/2,s,s)}ctx.restore()}
 _d();if(b.ev&&b.ev.k!=='ken'&&b.st!=='dead'){const y=b.y-(b.h||0)-118*(b.sc||1);ctx.font='15px system-ui';ctx.textAlign='center';ctx.fillText('🌿',b.x,y+Math.sin(b.t*4)*3)}}}
{const _f=ytFrame;ytFrame=function(b){if(b.st!=='tcc')return _f(b);const k=1-b.tt/b.tt0;return /^(bao|cao|dieu)$/.test(b.yt)?[7,k<.4?0:1]:[4+(b.dir==='down'?0:b.dir==='up'?1:2),k<.6?0:1]}}
// ===== chiến lợi phẩm =====
{const _s=spawnDrops;spawnDrops=function(x,y,L,boss,wolf){const b=B;if(b&&b.st==='ken'){const id=b.ev&&b.ev.id;DROPS.push({id:'yeu-dan-1',n:2,x,y:y+4,vx:50,vy:20,z:0,vz:300,t:0});if(id&&Math.random()<.4)DROPS.push({id,n:1,x,y:y+4,vx:-50,vy:20,z:0,vz:320,t:0});TCX.push({k:'vo',x,y,t:0,D:6});tcEnd(b);b.ft=3.4;return}
 _s(x,y,L,boss,wolf);if(!b||!b.tc)return;const R=(a,c)=>a+((Math.random()*(c-a+1))|0),A=(id,n)=>{const a=Math.random()*6.283,s=60+Math.random()*90;ITEMS[id]&&DROPS.push({id,n,x,y:y+6,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.5+14,z:0,vz:300+Math.random()*90,t:0})};
 for(let i=0;i<2;i++)A(kdtTC(tcBo(b)),1);A('yeu-dan-2',Math.random()<.3?2:1);A(STONE_ID,R(140,240));A('ch-thach',R(14,24));A('huyet-tinh',R(1,2));A('yeu-dan-1',R(2,3));A('bd-manh-'+R(1,4),1);if(!b.boss&&Math.random()<.5)A('pdt-'+['loi','ho','dt'][R(0,2)],1);if(b.yt)for(const [id] of YLOOT[b.yt]||[])A(id,R(2,4));if(b.yt)ytBook(b,8);
 banner.s='Hạ được '+TCN[tcSp(b)]+'!';banner.t=3.5;shake(8,.5)}}
// ===== lưu: con đã Trúc Cơ và kén đang ngủ =====
// [cảnh, loài, x, y, 1, % máu, 12] đã Trúc Cơ · [cảnh, loài, x, y, 0, giây còn lại, tầng, linh dược đã ăn] kén · gọi từ save.js
function tcSaveOut(){const L=tcPend.slice();for(const s of TC_SC)for(const b of tcArrAll(s)){if(b.st==='dead')continue;if(b.tc)L.push([s,tcSp(b),Math.round(b.x),Math.round(b.y),1,Math.round(b.hp/b.max*100),12,...ltSaveX(b)]);else if(b.ev&&b.ev.k==='ken')L.push([s,tcSp(b),Math.round(b.x),Math.round(b.y),0,Math.max(1,Math.round(b.ev.T-b.ev.t)),b.lv,b.ev.id||'',Math.round(b.hm||0)])}return L.slice(0,14)}
function tcSaveIn(L){tcPend=(Array.isArray(L)?L:[]).filter(a=>Array.isArray(a)&&TC_SC.includes(a[0])&&Object.keys(TCN).includes(a[1])&&isFinite(a[2])&&isFinite(a[3])).slice(0,14)}
function tcMake(sp,x,y,s){let b;if(sp==='heo'||sp==='soi'||sp==='da'){b=Object.assign(newBoar(x,y),{hx:x,hy:y,solo:1});if(sp==='da')Object.assign(b,{rock:1,la:5,lb:6});if(sp==='soi'){b.wolf=1;b.lead=1;b.pk={side:0,m:[b],buff:0,howlCd:0,rot:0,hx:x,hy:y}}setBoarLv(b,12);BOARS.push(b)}
 else{const g={ar:'',m:[],one:1};YG.push(g);yFill(g,sp,x,y,12);b=g.m[0];if(sp==='qua')b.x=x,b.y=y}return b}
function tcRestore(){if(!tcPend.length||!started||FD.to)return;tcPend=tcPend.filter(a=>{const [s,sp,x,y,tc,v,lv,id]=a;if(s!==scene)return true;const b=tcMake(sp,x,y,s);hmDat(b,tc?a[12]:a[8]);if(tc){tcUp(b);ltLoad(b,a)}else{setBoarLv(b,Math.max(1,Math.min(12,lv|0)));b.ev={s};tcKen(b,x,y,ITEMS[id]?id:null,Math.min(TC_T,v));b.ev.s=s;b.ev.t=0;b.ev.T=Math.min(TC_T,v)+2.5;TCM[s].b=b}return false})}
// ===== quản trị =====
function tcCall(sp){if(!FIGHT())return 'Hãy ra Hoang Dã, Đầm hoặc Mỏ trước';let x=P.x+330,y=P.y;for(let i=0;i<16;i++){const a=i*.39,u=P.x+Math.cos(a)*330,v=P.y+Math.sin(a)*250;if(walkOK(u,v,1)){x=u;y=v;break}}const b=tcMake(sp,x,y,scene);tcUp(b);return 'Đã gọi '+TCN[sp]}
function tcTest(k){if(!FIGHT())return 'Hãy ra Hoang Dã, Đầm hoặc Mỏ trước';const s=scene,M=TCM[s];if(k==='no'){if(!M.b||M.b.ev.k!=='ken')return 'Chưa có kén nào ở đây';M.b.ev.t=M.b.ev.T-7;const n=M.b;P.x=n.x-150;P.y=n.y+60;return 'Kén sắp nở'}
 if(M.b){P.x=M.b.x-190;P.y=M.b.y+30;return 'Tới chỗ '+bName(M.b)}const sp=s==='mine'?'da':['bao','cao','dieu','coc','vuon','xa','nhen'][(Math.random()*7)|0];let p=null;for(let i=0;i<60&&!p;i++){const a=Math.random()*6.28,r=250+i*30,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(walkOK(x,y,1)&&(s!=='wild'||wDeep(x,y)>=34||i>40))p=[x,y]}if(!p)return 'Không tìm được chỗ';const b=tcMake(sp,p[0],p[1],s);setBoarLv(b,11);return tcHunt(b,s,1)?bName(b)+' bắt đầu đi tìm thuốc':'Không có đường tới linh dược, thử lại'}
