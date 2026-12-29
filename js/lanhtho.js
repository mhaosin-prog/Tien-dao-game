// Lãnh thổ và tiểu cảnh giới của yêu thú Trúc Cơ: Sơ Kỳ → Trung Kỳ → Hậu Kỳ → Đỉnh Phong.
// Mỗi con Trúc Cơ lập một vùng đỏ làm hang ổ (LT). Ai bước vào (người chơi, yêu thú khác) đều bị đánh. Yêu thú yếu khác loài không dám tới gần.
// Khác tộc xâm phạm nhau: có tỷ lệ đánh nhau thật (dùng đúng bộ chiêu của chúng). Cùng tộc: có tỷ lệ kết minh, chung một lãnh thổ. Con nhỏ cùng tộc được nhận về làm thuộc hạ.
// b.tg tiểu cảnh giới 0..3 · b.tga giây tích lũy · b.lt lãnh thổ · b.di đang đi theo đường {path,i,k} · b.du đang đấu {o,t} · b.sub là thuộc hạ
const TG_HP=[1.1,1.755,2.79,4.2],TG_ATK=TG_HP,TG_T=[1200,2100,3600],TG_P=[.6,.45,.3],LT_K=.64,LT_DM=.65;
const LT=[],LTS={o:null,b:null},LTW={wild:150,dam:150,mine:200};
const ltR=l=>360+45*Math.max(0,...l.own.map(b=>b.tg||0))+70*(l.own.length-1);
const ltIn=(l,x,y,k=1)=>inOv(x,y,l.x,l.y,l.R*k,LT_K);
const ltOk=b=>b&&b.st!=='dead'&&!b.gone&&!b.ma;
const ltHere=l=>l.s===scene;
const ltTc=b=>b.tc&&!b.fake;
const ltName=l=>TCN[l.sp];
const ltNear=(b,d=1000)=>BOARS.includes(b)&&Math.hypot(b.x-P.x,b.y-P.y)<d;
const ltSay=(b,s,c='#ffb09a',big=1)=>{if(ltNear(b,900))floats.push({x:b.x,y:b.y-(b.h||0)-135*(b.sc||1),t:1.7,s,c,big})};
// ===== tiểu cảnh giới =====
{const _s=setBoarLv;setBoarLv=function(b,L){_s(b,L);const g=b.tc?b.tg||0:0;if(!b.tc)return;b.max=b.hp=Math.round(b.max*TG_HP[g]);b.atk=Math.round(b.atk*TG_ATK[g]);b.def=Math.round(b.def*TG_ATK[g]);b.sc*=1+.06*g}}
function ltSet(b,g){const r=b.hp/b.max,tk=b.tcCd;b.tg=Math.max(0,Math.min(3,g|0));setBoarLv(b,12);if(b.boss)b.sc=(b.rock?1.4:2.08)*(1+.06*b.tg);b.hp=Math.max(1,Math.round(b.max*r));b.nuo=0;b.tcCd=tk;b.tga=0;b.tgT=0}
function ltAge(b,s){if(b.tg>=3||b.du)return;if(!b.tgT){b.tgT=TG_T[b.tg||0]*(.8+Math.random()*.5);b.tga=b.tga||0}
 if((b.tga+=hmToc(b))<b.tgT||s===scene&&(b.st==='tk'||b.st==='chase'))return;const near=s===scene&&ltNear(b,1100);
 if(Math.random()<TG_P[b.tg||0]+hmOdds(b)){ltSet(b,(b.tg||0)+1);if(b.lt)b.lt.R=ltR(b.lt);
  if(s===scene){tcSlam(b,b.x,b.y,190,{t:.3,nd:1});for(let i=0;i<10;i++){const a=i/10*6.283;tcSlam(b,b.x+Math.cos(a)*(230+b.tg*30),b.y+Math.sin(a)*(150+b.tg*20),84,{t:-.12-i*.04,nd:1})}}
  if(near){banner.s=bName(b)+' đột phá · Trúc Cơ '+PHASES[b.tg]+'!';banner.t=3.5;shake(9,.8);SFX.play('voidBurst')}else if(started&&P.lv>0)toast('Uy áp từ '+TC_VN[s]+' lại nặng thêm: '+bName(b)+' đã lên Trúc Cơ '+PHASES[b.tg])}
 else{b.tga=b.tgT*.5;b.hp=Math.max(1,Math.round(b.hp*.7));if(near)ltSay(b,'Đột phá thất bại','#ffd27a')}}
// ===== chọn chỗ, lập lãnh thổ =====
function ltGates(s){return s==='wild'?[[47.5*TL,1.2*TL],[79.5*TL,1.2*TL],...DGATE.map(g=>[g.x,g.y])]:s==='dam'?DGATE.map(g=>[g.dx,g.dy]):[[MINE_IN.x,MINE_IN.y],[380*MSC,640*MSC]]}
function ltFit(s,x,y,R,b,own){const G=tcGrid(s),w=(u,v)=>{const i=(u/40)|0,j=(v/40)|0;return i>=0&&j>=0&&i<G.w&&j<G.h&&G.a[j*G.w+i]};
 if(!w(x,y)||s==='wild'&&wDeep(x,y)<37||ltGates(s).some(g=>Math.hypot(g[0]-x,(g[1]-y)/LT_K)<R+330))return 0;
 if(!(b.nest||b.rock)&&tcIn(s,()=>inBossZone(x,y,R*.7)))return 0;
 if(LT.some(l=>l!==own&&l.s===s&&Math.hypot(l.x-x,(l.y-y)/LT_K)<(l.R+R)*1.03))return 0;
 let n=0;for(let i=0;i<12;i++){const a=i*.5236,k=i%2?.4:.75;if(w(x+Math.cos(a)*R*k,y+Math.sin(a)*R*k*LT_K))n++}return n>=(s==='mine'?6:8)}
// Chọn đất: luôn ưu tiên chỗ xa mọi yêu thú Trúc Cơ khác nhất (tính cả đất đã chiếm, chỗ đang định tới, kén sắp nở)
const LT_GAP={wild:1500,dam:1500,mine:800};
function ltFar(b,s,x,y,own){let m=9999;for(const l of LT)if(l!==own&&l.s===s)m=Math.min(m,Math.hypot(l.x-x,(l.y-y)*1.15));
 for(const q of tcArr(s)){if(q===b||!ltOk(q)||own&&q.lt===own)continue;if(q.di&&q.di.k==='lap'){const e=q.di.path[q.di.path.length-1];m=Math.min(m,Math.hypot(e[0]-x,(e[1]-y)*1.15))}else if(q.tc&&!q.fake&&!q.lt)m=Math.min(m,Math.hypot(q.x-x,(q.y-y)*1.15)+250)}return m}
function ltSites(b,s,away,own){const R=360,O=[],w=s==='dam'?DWW:s==='mine'?MNW:WW,h=s==='dam'?DWH:s==='mine'?MNH:WH,G=LT_GAP[s],put=(x,y,k=0)=>{if(!ltFit(s,x,y,R,b,own))return;const f=ltFar(b,s,x,y,own),d=Math.hypot(x-b.x,y-b.y);if(f<(s==='mine'?760:950)||away&&d<700)return;O.push([x,y,Math.min(f,G*1.7)*(f<G?1:1.15)-d*.12+k])};
 if(b.nest&&!away){const Z=s==='mine'?MBZ:BZ;put(Z.x,Z.y,900)}if(!away)put(b.x,b.y,150);
 for(let i=0;i<420;i++)put(Math.random()*w,Math.random()*h);return O.sort((p,q)=>q[2]-p[2])}
const ltSite=(b,s,away)=>ltSites(b,s,away)[0]||null;
function ltLap(b,s,away){for(const p of ltSites(b,s,away).slice(0,4))if(ltGo(b,s,p[0],p[1],'lap'))return 1;return 0}
// hai lãnh thổ quá gần nhau: con yếu hơn dời hang đi chỗ thoáng
function ltDoi(s,Z){for(const l of Z){if(l.dc>0){l.dc--;continue}const o=Z.filter(q=>q!==l).sort((p,q)=>Math.hypot(p.x-l.x,p.y-l.y)-Math.hypot(q.x-l.x,q.y-l.y))[0];if(!o)continue;const d=Math.hypot(o.x-l.x,o.y-l.y),pw=q=>q.own.length+Math.max(...q.own.map(b=>b.tg||0))+q.t*1e-6,b=l.own[0];
  if(d>LT_GAP[s]*.8||pw(l)>pw(o)||l.hot||[...l.own,...l.sub].some(q=>q.du||q.ev)||s===scene&&Math.hypot(P.x-l.x,P.y-l.y)<1000)continue;l.dc=6;
  for(const p of ltSites(b,s,1,l).slice(0,3)){if(ltFar(b,s,p[0],p[1],l)<d+300||!tcPath(s,b.x,b.y,p[0],p[1]))continue;if(s===scene)LTF.push({x:l.x,y:l.y,R:l.R,t:0});l.x=p[0];l.y=p[1];l.on=0;for(const q of [...l.own,...l.sub]){ltAnchor(q,l);ltGo(q,s,q.hx,q.hy,'ve')}return}}}
function ltGo(b,s,x,y,k,o={}){const path=Math.hypot(x-b.x,y-b.y)<60?[[x,y]]:tcPath(s,b.x,b.y,x,y);if(!path)return 0;b.di=Object.assign({path,i:0,k,t:0,n:path.length*44/(b.tc?130:100)},o);if(b.st==='hide'){b.hid=0;b.st='idle'}return 1}
function ltMake(s,b,x,y){const l={s,x,y,sp:tcSp(b),own:[b],sub:[],R:0,t:0,on:0,hot:0,seed:Math.random()*99};l.R=ltR(l);b.lt=l;b.sub=0;LT.push(l);return l}
function ltHome(b,l){const n=l.own.indexOf(b),i=n>=0?n:l.sub.indexOf(b)+2,a=i*2.4+l.seed,r=n===0&&l.own.length<2?0:n>=0?l.R*.26:l.R*.5;return [l.x+Math.cos(a)*r,l.y+Math.sin(a)*r*LT_K]}
function ltAnchor(b,l){const s=l.s;let [x,y]=ltHome(b,l);if(!tcIn(s,()=>{const o=B;B={};try{return walkOK(x,y,1)}finally{B=o}})){x=l.x;y=l.y}b.hx=x;b.hy=y;if(b.pk){b.pk.hx=x;b.pk.hy=y}if(b.yt==='qua'&&b.g)for(const q of b.g.m){q.hx=x;q.hy=y}}
function ltOut(b){const l=b.lt;b.lt=null;b.sub=0;if(!l)return;for(const L of [l.own,l.sub]){const i=L.indexOf(b);if(i>=0)L.splice(i,1)}if(!l.own.length)ltEnd(l);else l.R=ltR(l)}
function ltEnd(l){const i=LT.indexOf(l);if(i>=0)LT.splice(i,1);for(const b of l.sub.splice(0)){b.lt=null;b.sub=0;b.du=null;if(b.di&&b.di.l===l)b.di=null}for(const b of l.own.splice(0))b.lt=null;if(ltRob(l))return;if(ltHere(l)){LTF.push({x:l.x,y:l.y,R:l.R,t:0});if(Math.hypot(P.x-l.x,P.y-l.y)<1300)floats.push({x:l.x,y:l.y-40,t:2.4,s:'Lãnh thổ '+ltName(l)+' tan rã',c:'#ffd27a',big:1})}}
// cướp lãnh thổ: chủ cũ chết hoặc bỏ chạy thì kẻ đang cướp chiếm luôn đất đó
function ltRob(l){const b=tcArr(l.s).find(q=>q.cuop===l&&ltOk(q)&&ltTc(q)&&!(q.thua>0));if(!b)return 0;const L=b.lt;if(L&&L!==l)return 0;b.cuop=null;b.di=null;const n=ltMake(l.s,b,l.x,l.y);n.on=l.on;ltAnchor(b,n);const s=bName(b)+' cướp được lãnh thổ '+ltName(l)+'!';if(l.s===scene&&Math.hypot(P.x-l.x,P.y-l.y)<1500){banner.s=s;banner.t=4;LTF.push({x:l.x,y:l.y,R:l.R,t:0});SFX.play('voidBurst')}else if(P.lv>0&&started)toast(TC_VN[l.s]+': '+s);return 1}
function ltSteal(b,s){const C=LT.filter(l=>l.s===s&&!l.ma&&l.sp!==tcSp(b)&&l.own[0]&&!l.own[0].du&&!l.own[0].ev);if(!C.length||b.thua>0||b.hp<b.max*.7)return 0;
 const pw=l=>l.own.reduce((n,q)=>n+TG_HP[q.tg||0]*q.hp/q.max,0)+l.sub.length*.05,l=C.sort((p,q)=>pw(p)+Math.hypot(p.x-b.x,p.y-b.y)/6000-pw(q)-Math.hypot(q.x-b.x,q.y-b.y)/6000)[0];
 if(!ltGo(b,s,l.x,l.y,'danh',{l,cuop:1}))return 0;b.cuop=l;ltSay(b,'Hết đất trống, đi cướp!');return 1}
const LTF=[];   // vùng đỏ đang tan
function ltJoin(b,l,own){if(b.lt===l)return;if(b.lt)ltOut(b);if(!l.own.length)return;b.lt=l;b.sub=own?0:1;(own?l.own:l.sub).push(b);l.R=ltR(l);ltAnchor(b,l)}
// ===== giao chiến giữa yêu thú =====
function ltHurt(b,o,d){if(!ltOk(o)||o.inv||o.st==='ken')return;const e=ytEl(b),k=ytEl(o);d=Math.max(1,Math.round(d*1.25*defMul(b.atk,o.def||0)*(ltTc(b)?LT_DM:.7)*(.85+Math.random()*.3)*(o.st==='tkm'?1.35:o.st==='lshell'?.45:1)*(e&&k&&(KHAC[e]||[]).includes(k)?1.2:1)));
 if(o.kh>0)yTru(o,d,1);else o.hp-=d;o.fl=.13;o.hT=t0+10;if(ltNear(o,800)){floats.push({x:o.x+(Math.random()-.5)*50,y:o.y-(o.h||0)-100*(o.sc||1),t:.8,s:'-'+d,c:'#ffcf8a'});if(Math.random()<.5)kpBurst('da',o.x,o.y-40,4,220,{r:30})}
 ltMad(o,b);
 if(o.hp<=0){o.hp=0;ltDie(o,b)}}
// bị đánh hoặc bị nhắm tới: bỏ việc đang làm, quay lại đánh trả
function ltMad(o,b){if(!ltTc(o)&&ltOk(o)&&!o.ev&&!o.sub&&o.lv){if(ltTc(b))o.run={b,t:3.5};else if(!(o.du&&ltOk(o.du.o)))o.du={o:b,t:0};return}
 if(typeof vlOn!=='undefined'&&vlOn&&Math.random()<.5)return;if(o.du&&ltOk(o.du.o)||!ltTc(o)||o.ev||o.thua>0||!ltOk(b))return;o.du={o:b,t:0};if(o.di&&o.di.k!=='danh')o.di=null}
function ltDie(o,by){const s=B,n=DROPS.length,near=ltNear(o,1100),T=Object.assign({},TS),bs=banner.s,bt=banner.t,mp=P.mp,hp=P.hp;B=o;const nm=bName(o),tc=o.tc;boarDie(18);B=s;P.mp=mp;P.hp=hp;
 if(!near){DROPS.length=n;Object.assign(TS,T);banner.s=bs;banner.t=bt}else{for(let i=DROPS.length-1;i>=n;i--)if(DROPS[i].id==='yeu-dan-2'||Math.random()<.45)DROPS.splice(i,1);if(tc){banner.s=bName(by)+' cắn chết '+nm+', nuốt yêu đan!';banner.t=4}else{banner.s=bs;banner.t=bt}}
 if(tc&&ltTc(by)){by.tga=(by.tga||0)+(by.tgT||TG_T[by.tg||0]||0)*.25;if(!near&&P.lv>0)toast(bName(by)+' vừa cắn chết '+nm+' tranh lãnh thổ')}}
function ltWin(w){if(!w)return;w.du=null;if(w.st!=='dead'&&w.st!=='tk'){w.st='idle';w.tm=1.5}ltBack(w)}
function ltBack(b){if(!b.lt||b.ev||b.di&&b.di.k==='ve')return;if(!ltIn(b.lt,b.x,b.y,.8)||b.sub===0&&Math.hypot(b.hx-b.x,b.hy-b.y)>200)ltGo(b,b.lt.s,b.hx,b.hy,'ve')}
function ltFlee(b,o){   // thua: bỏ đất chạy đi lập chỗ khác
 b.du=null;if(o)ltWin(o);const s=tcOf(b);for(const q of tcArr(s))if(q!==o&&q.du&&q.du.o===b)ltWin(q);if(b.lt)ltOut(b);b.tkCd=Math.max(b.tkCd||0,8);if(b.st!=='tk'){b.st='move';b.tm=1}b.thua=60;b.cuop=null;ltLap(b,s,1);ltSay(b,'Bỏ chạy, nhường lãnh thổ!','#ffd27a');if(o&&ltNear(b,1200)){banner.s=bName(o)+' đánh đuổi '+bName(b)+'!';banner.t=3.5}}
const tcOf=b=>TC_SC.find(s=>tcArr(s).includes(b))||scene;
function ltFight(a,l){const L=l.own.filter(ltOk),o=L[0];if(!o)return;a.du={o,t:0,atk:1};for(const b of [...L,...l.sub.filter(ltOk)])if(!b.ev){b.du={o:a,t:0};b.di=null;if(b.st==='hide'){b.hid=0;b.st='idle'}}
 const s=bName(a)+(a.cuop===l?' tới cướp lãnh thổ ':' xâm phạm lãnh thổ ')+bName(o)+'!';if(l.s===scene&&Math.hypot(P.x-l.x,P.y-l.y)<1500){banner.s=s;banner.t=4;SFX.play('grunt')}else if(P.lv>0&&started)toast(TC_VN[l.s]+': '+s)}
// Con b nhìn mục tiêu o như nhìn người chơi: mượn nguyên bộ não và chiêu thức sẵn có, sát thương chuyển sang o
function ltSwap(b,o,f){const S={};for(const k of ['x','y','ko','safe','hp','mezT','webT','slT','stunT','dots','moving','hurt','kx','ky','lock'])S[k]=P[k];const sw=AO.sw;LTS.S=S;LTS.sw=sw;P.x=o.x;P.y=o.y;P.ko=0;P.safe=0;P.moving=false;if(!(P.hp>0))P.hp=1;LTS.o=o;LTS.b=b;AO.sw=1;try{f()}finally{Object.assign(P,S);LTS.o=LTS.b=LTS.S=null;AO.sw=sw}}
{const _h=hurtPlayer;hurtPlayer=function(d,x,y){if(LTS.o){ltHurt(LTS.b,LTS.o,d);return}return _h(d,x,y)}}
{const _m=mHurt;mHurt=function(b,d,...a){if(LTS.o){ltHurt(LTS.b,LTS.o,d);return}return _m(b,d,...a)}}
{const _p=plDot;plDot=function(...a){if(!LTS.o)_p(...a)}}{const _p=plWeb;plWeb=function(...a){if(!LTS.o)_p(...a)}}
{const _d=dashInv;dashInv=function(){return LTS.o?false:_d()}}
const ltFoe=b=>b&&b.du&&ltOk(b.du.o)?b.du.o:null;
{const _z=zFire;zFire=function(e){_z(e);const o=ltFoe(e.b);if(o&&(e.k==='c'?inOv(o.x,o.y,e.x,e.y,e.R+18,.64):inL(e,o.x,o.y,24)))ltHurt(e.b,o,e.b.atk*e.m)}}
{const _l=yLand;yLand=function(p){_l(p);const o=ltFoe(p.b);if(o&&p.dmg&&Math.hypot(o.x-p.x,o.y-p.y)<80)ltHurt(p.b,o,p.dmg)}}
// ===== đi theo đường =====
function ltWalk(b,dt){const e=b.di,sp=(b.tc?130:100)*(b.thua>0?1.35:1);b.t+=0;tcBase(b,dt);if(b.st==='dead')return;b.st='move';b.tm=.5;b.wx=b.wx||1;b.wy=b.wy||0;if(b.yt==='qua'&&b.h<62)b.h=Math.min(62,b.h+90*dt);if(b.yt==='dieu'&&b.h<84)b.h=Math.min(84,b.h+110*dt);
 const w=e.path[e.i];if(!w){ltArrive(b);return}e.t+=dt;const got=tcMove(b,w[0],w[1],sp,dt);if(Math.hypot(w[0]-b.x,w[1]-b.y)<16)e.i++;if(got<sp*dt*.25){e.bk=(e.bk||0)+dt;if(e.bk>1.1){e.bk=0;if(e.i<e.path.length-1)e.i++;else{b.x=w[0];b.y=w[1]}}}else e.bk=0;
 if(e.k==='danh'&&e.l&&ltIn(e.l,b.x,b.y,.86))e.i=e.path.length;if(e.i>=e.path.length)ltArrive(b)}
function ltArrive(b){const e=b.di,s=tcOf(b);b.di=null;if(!e)return;const l=e.l&&LT.includes(e.l)?e.l:null;
 if(e.k==='lap'){if(b.lt)return;const same=LT.find(q=>q.s===s&&ltIn(q,b.x,b.y,1.3));if(same||ltFar(b,s,b.x,b.y)<(s==='mine'?600:800)){b.ltW=5;return}const q=ltMake(s,b,b.x,b.y);ltAnchor(b,q);if(s===scene){tcSlam(b,b.x,b.y,150,{t:.3,nd:1});if(ltNear(b,1200)){banner.s=bName(b)+' chiếm đất lập lãnh thổ!';banner.t=3.5}}return}
 if(e.k==='duoi'||e.k==='san')return;
 if(e.k==='nhap'&&l){ltJoin(b,l,b.tc);return}
 if(e.k==='danh'){if(!l||!l.own.length){ltBack(b);return}const o=l.own[0];
  if(e.cuop&&l.sp!==tcSp(b)&&!o.ev){b.cuop=l;ltFight(b,l);return}
  if(l.sp===tcSp(b)){if(l.own.length<3&&Math.random()<(e.p||.5)){const L=b.lt,S=L&&L!==l?L.sub.slice():[];if(L&&L!==l){const O=L.own.filter(q=>q!==b);ltJoin(b,l,1);for(const q of O)if(l.own.length<3)ltJoin(q,l,1);for(const q of S){ltJoin(q,l,0);ltGo(q,s,q.hx,q.hy,'ve')}for(const q of O)ltGo(q,s,q.hx,q.hy,'ve')}else ltJoin(b,l,1);
    const t=bName(b)+' kết minh, chung một lãnh thổ!';if(s===scene&&ltNear(b,1300)){banner.s='Hai '+t;banner.t=4}else if(P.lv>0)toast(TC_VN[s]+': hai '+t)}
   else{ltSay(b,'Đồng tộc, nhưng ai giữ đất nấy','#ffe0a0');if(!b.lt)b.ltW=20;ltBack(b)}return}
  if(o.ev||Math.random()>.6){ltSay(b,'Gầm gừ rồi rút lui','#ffe0a0');ltSay(o,'Gầm cảnh cáo!');ltBack(b);if(!b.lt)b.ltW=15;return}
  ltFight(b,l)}}
// ===== quản lý mỗi giây, cả ba nơi =====
const ltCan=(b,s)=>tcAble(b)&&!b.ev&&!b.tc&&!b.lt&&!b.di&&!b.du&&b.lv&&!/^(chase|fear)$/.test(b.st)&&(s!=='wild'||b.nest||wDeep(b.x,b.y)>=30);
function ltRecruit(l,A){if(l.sub.length>=3+(l.own[0].tg||0)||l.own[0].du)return;const C=A.filter(b=>tcSp(b)===l.sp&&ltCan(b,l.s)&&!(b.pk&&b.pk.m[0]!==b&&ltOk(b.pk.m[0]))).map(b=>[b,Math.hypot(b.x-l.x,b.y-l.y)]).filter(q=>q[1]<2800).sort((a,b)=>a[1]-b[1]);
 for(const [b,d] of C.slice(0,2)){if(Math.random()>(b.lv>=10?.1:.4)*(d<900?1.5:1))continue;const L=b.pk?b.pk.m.filter(q=>ltOk(q)&&!q.lt&&!q.ev):b.yt==='qua'?b.g.m.filter(q=>ltOk(q)&&!q.tc&&!q.lt):[b];
  for(const q of L){ltJoin(q,l,0);if(!ltIn(l,q.x,q.y,.9))ltGo(q,l.s,q.hx,q.hy,'ve')}if(l.s===scene){ltSay(b,b.lv>=10?'Quy phục, mong được chỉ điểm Trúc Cơ!':'Quy phục!','#ffe08a');if(ltNear(b,900))SFX.play('grunt')}return}}
function ltTick(){for(let i=LT.length-1;i>=0;i--){const l=LT[i];if(l.ma)continue;l.own=l.own.filter(b=>ltOk(b)&&b.lt===l);l.sub=l.sub.filter(b=>ltOk(b)&&b.lt===l);if(!l.own.length)ltEnd(l)}
 for(const s of TC_SC){const A=tcArr(s),here=s===scene;if(!A.length)continue;const T=A.filter(b=>ltTc(b)&&ltOk(b)&&!b.ev);
  for(const b of T){ltAge(b,s);if(b.thua>0)b.thua--;if(!b.du&&!(b.hT>t0)&&!(b.pT>t0-5)&&b.hp<b.max&&(!here||/^(idle|move|hide)$/.test(b.st))){b.hp=Math.min(b.max,b.hp+b.max*.006);if(b.nuo&&b.hp>=b.max*.95){b.nuo=0;if(b.atk0)b.atk=b.atk0}}   // yên ổn 10 giây mới hồi máu, chậm; hồi gần đầy thì hết Cuồng Bạo
   if(b.lt&&b.sub){const l=b.lt;if(l.own.length<3){const i=l.sub.indexOf(b);if(i>=0)l.sub.splice(i,1);l.own.push(b);b.sub=0;l.R=ltR(l);ltAnchor(b,l)}else ltOut(b)}   // thuộc hạ vừa Trúc Cơ: lên làm chủ chung
   if(b.lt||b.di||b.du||here&&!/^(idle|move|hide)$/.test(b.st))continue;if(b.ltW>0){b.ltW--;continue}
   const kin=LT.filter(l=>l.s===s&&!l.ma&&l.sp===tcSp(b)&&l.own.length<3&&l.own[0]!==b).sort((p,q)=>Math.hypot(p.x-b.x,p.y-b.y)-Math.hypot(q.x-b.x,q.y-b.y))[0];
   if(kin&&!b.kin1){b.kin1=1;if(ltGo(b,s,kin.x,kin.y,'danh',{l:kin}))continue}
   const inl=LT.find(l=>l.s===s&&!l.ma&&ltIn(l,b.x,b.y)&&l.sp!==tcSp(b));if(inl&&!(b.thua>0)&&Math.random()<.5){ltFight(b,inl);continue}
   if(!ltLap(b,s)){const k=LT.filter(l=>l.s===s&&!l.ma&&l.sp===tcSp(b)&&l.own.length<3)[0];if(k&&ltGo(b,s,k.x,k.y,'danh',{l:k,p:.8}))continue;if(!(Math.random()<.55&&ltSteal(b,s)))b.ltW=25}}   // hết đất trống: xin ở chung với đồng tộc
  for(const b of A){if(!ltOk(b))continue;if(b.cuop&&!LT.includes(b.cuop))b.cuop=null;if(!b.tc&&!b.ev&&!b.fake&&b.lv&&b.hp<b.max&&!(b.hT>t0)&&!(b.pT>t0-5)&&(!here||LT_FREE.test(b.st)))b.hp=Math.min(b.max,b.hp+b.max*.01);
   if(b.sub&&!b.ev&&!b.tc&&b.gT)b.gr+=.6;   // ở trong lãnh thổ lớn nhanh hơn
   if(!here&&b.di){b.di.t++;if(b.di.t>=b.di.n){const q=b.di.path[b.di.path.length-1];b.x=q[0];b.y=q[1];ltArrive(b)}}
   if(!here&&b.du&&b.du.atk){const o=b.du.o;if(!ltOk(o)){b.du=null;continue}if(++b.du.t<45)continue;const pw=q=>TG_HP[q.tg||0]*(q.hp/q.max+.3)*(.65+Math.random()*.7),w=pw(b)>pw(o)*(1+.08*(o.lt?o.lt.sub.length:0))?b:o,L=w===b?o:b;w.hp=Math.max(1,Math.round(w.hp*(.35+Math.random()*.3)));for(const q of A)if(q.du&&q!==b&&q!==o)q.du=null;b.du=o.du=null;
    if(Math.random()<.5){L.hp=0;L.st='dead';L.ft=0;L.fallen=1;L.spn=1;if(L.lt)ltOut(L);w.tga=(w.tga||0)+(w.tgT||0)*.25;if(P.lv>0)toast(TC_VN[s]+': '+bName(w)+' cắn chết '+bName(L)+' tranh lãnh thổ')}else{L.hp=Math.round(L.max*.2);ltFlee(L,null)}ltBack(w)}}
  const Z=LT.filter(l=>l.s===s&&!l.ma);for(const l of Z){l.t++;if(l.t%20===0)ltRecruit(l,A)}if((ltDt[s]=(ltDt[s]||0)+1)%10===0&&Z.length>1)ltDoi(s,Z);
  if(LTW[s]>0)LTW[s]--;else{LTW[s]=60;if(Z.length>1&&!T.some(b=>b.du)&&Math.random()<.5){const C=Z.filter(l=>!l.hot&&l.own[0]&&!l.own[0].di&&!l.own[0].ev&&l.own[0].hp>l.own[0].max*.7&&(!here||/^(idle|move|hide)$/.test(l.own[0].st))),a=C[(Math.random()*C.length)|0];if(a){const t=Z.filter(l=>l!==a).sort((p,q)=>Math.hypot(p.x-a.x,p.y-a.y)-Math.hypot(q.x-a.x,q.y-a.y))[0],b=a.own[0];if(ltGo(b,s,t.x,t.y,'danh',{l:t})){LTW[s]=260+Math.random()*200;ltSay(b,'Rời hang đi tranh đất!')}}}}}}
// ===== từng khung: người chơi bước vào vùng đỏ =====
const ltDt={};let ltT=0,ltCur=null,ltWn=0;
function ltFrame(dt){if(started&&!FD.to){ltT+=dt;if(ltT>=1){ltT-=1;ltTick()}}if(ltWn>0)ltWn-=dt;for(let i=LTF.length-1;i>=0;i--)if((LTF[i].t+=dt)>4)LTF.splice(i,1);if(!FIGHT()){ltCur=null;LTF.length=0;return}
 let cur=null;for(const l of LT){if(!ltHere(l))continue;l.on=Math.min(1,l.on+dt*.6);const i=ltIn(l,P.x,P.y)&&P.ko<=0&&!(P.safe>0)&&!stealthOn();l.hot=i?1:Math.max(0,l.hot-dt*.5);if(ltIn(l,P.x,P.y))cur=l;l.inP=i;
  if(!i&&ltWn<=0&&!cur&&ltIn(l,P.x,P.y,1.32)){ltWn=25;toast('Phía trước là lãnh thổ '+ltName(l)+', bước vào sẽ bị tấn công!')}}
 if(cur&&cur!==ltCur){banner.s='Lãnh thổ '+ltName(cur)+' · '+PHASES[Math.max(...cur.own.map(b=>b.tg||0))];banner.t=3;if(cur.inP)SFX.play('grunt')}ltCur=cur;
 for(const e of TCX){if(e.k!=='nut'||!e.go||e.nd||e.ltd)continue;e.ltd=1;const o=ltFoe(e.b);if(o&&inOv(o.x,o.y,e.x,e.y,e.R+20,.66))ltHurt(e.b,o,e.b.atk*(e.m||.4))}
 for(const e of UB){const o=e.k==='ho'&&!e.lth&&ltFoe(e.b);if(o&&Math.hypot(o.x-e.x,(o.y-e.y)*1.25)<e.R+24){e.lth=1;ltHurt(e.b,o,e.b.atk*e.m*.7)}}}
{const _m=updateMinimap;updateMinimap=function(dt){ltFrame(dt);_m(dt)}}
// ===== não: thêm lớp lãnh thổ bên ngoài bộ não cũ =====
{const _h=hitBoar;hitBoar=function(d,o={}){const b=B;if(b&&b.st!=='dead'&&!LTS.o){b.pT=t0+5;if(b.lt&&!o.dot)for(const q of [...b.lt.own,...b.lt.sub])if(q!==b&&ltOk(q)&&!q.ev&&/^(idle|move|hide)$/.test(q.st)&&Math.hypot(q.x-b.x,q.y-b.y)<700){q.st='chase';q.hid=0}}_h(d,o)}}
const LT_FREE=/^(idle|move|hide)$/;
{const _u=updateBoar;updateBoar=function(dt){const b=B;
 if(b.st==='dead'){if(b.lt)ltOut(b);if(b.du||b.di||b.tg){b.du=b.di=null;b.tg=0;b.tga=0;b.tgT=0;b.kin1=0;b.thua=0;b.cuop=null;b.run=null}_u(dt);return}
 if(b.ev||b.fake||b.canh||b.yt==='con'||b.yt==='mac'||b.yt==='xac'||b.guard||!LT.length&&!b.tc&&!b.di&&!b.du){_u(dt);return}
 const hitP=b.pT>t0,l=b.lt,busy=b.stun>0||b.kb>0;
 // --- đang đấu với yêu thú khác
 if(b.du){const o=b.du.o;if(!ltOk(o)||!BOARS.includes(o)||(b.du.t+=dt)>150||Math.hypot(o.x-b.x,o.y-b.y)>1500){b.du=null;if(ltOk(o)&&o.du&&o.du.o===b)o.du=null;ltBack(b)}
  else if(o.thua>0&&o.di&&!b.du.atk||b.sub&&l&&!ltIn(l,o.x,o.y,1.25)){b.du=null;ltBack(b)}
  else if(!b.tc&&!b.sub&&(ltTc(o)||b.du.t>16||b.hp<b.max*.25)){b.du=null;if(o.du&&o.du.o===b&&!ltTc(o))o.du=null}
  else if(ltTc(b)&&ltTc(o)&&b.hp<b.max*.22&&!b.du.r&&b.st!=='tk'){b.du.r=1;if(Math.random()<.5){ltFlee(b,o);return}}
  else if(!hitP){ltMad(o,b);const dv=Math.hypot(o.x-b.x,o.y-b.y);
   if(b.di&&b.di.k==='duoi'){if(dv<150&&b.di.t>.6||b.di.t>6||busy)b.di=null;else{ltWalk(b,dt);if(b.st!=='dead'){b.st=b.di?'move':'chase'}return}}else if(b.di)b.di=null;
   if(LT_FREE.test(b.st)&&!busy){b.st='chase';b.hid=0}
   // đứng ì vì vướng cây đá: tìm đường vòng
   if(b.st==='chase'&&!busy&&dv>105){if(Math.hypot(b.x-(b.vx0||0),b.y-(b.vy0||0))>22){b.vx0=b.x;b.vy0=b.y;b.vk=0}else if((b.vk=(b.vk||0)+dt)>1.6){b.vk=0;if(ltGo(b,tcOf(b),o.x,o.y,'duoi'))return}}else b.vk=0;
   if(!ltNear(b,850)||!ltTc(o))b.tkCd=Math.max(b.tkCd||0,1);
   const dd=Math.hypot(o.x-b.x,o.y-b.y);if(b.st==='chase'&&dd>430&&!busy){tcBase(b,dt);if(b.st!=='dead'){tcMove(b,o.x,o.y,170,dt);b.st='chase'}return}
   ltSwap(b,o,()=>_u(dt));return}}
 // --- đang đi đường
 if(b.di&&LT_FREE.test(b.st)&&!busy&&!hitP){if(b.di.k!=='ve'||!l||!l.inP){if(P.ko<=0&&!stealthOn()&&!(P.safe>0)&&b.tc&&!(b.thua>0)&&Math.hypot(P.x-b.x,P.y-b.y)<170&&(scene!=='wild'||wDeep(P.x,P.y)>=34)){b.st='chase'}else{ltWalk(b,dt);return}}}
 if(l&&LT.includes(l)){const inn=ltIn(l,b.x,b.y,.92),d=Math.hypot(P.x-b.x,P.y-b.y);
  // kẻ xâm phạm: người chơi trước, rồi tới yêu thú lạ
  if(l.inP&&LT_FREE.test(b.st)&&!busy){b.hid=0;if(d<(b.yt?560:440)){b.st='chase';ltSay(b,'!','#ff6a6a')}else{tcBase(b,dt);if(b.st==='dead')return;const g=tcMove(b,P.x,P.y,b.tc?165:120,dt);b.st='move';b.tm=.4;b.wx=(P.x-b.x)/d;b.wy=(P.y-b.y)/d;if(g<dt*30&&(b.lsk=(b.lsk||0)+dt)>1.4){b.lsk=0;ltGo(b,l.s,P.x,P.y,'san')}return}}
  if(!l.inP&&b.st==='chase'&&!hitP&&!ltIn(l,b.x,b.y,1.55)){b.st='idle';b.tm=.6;ltGo(b,l.s,b.hx,b.hy,'ve');return}
  if(!l.inP&&!b.du&&LT_FREE.test(b.st)&&!busy){
   if(!(b.scn>t0)){b.scn=t0+.7;for(const o of BOARS)if(o!==b&&o.lt!==l&&ltOk(o)&&!o.fake&&!o.canh&&!/^(con|mac|xac)$/.test(o.yt||'')&&!o.guard&&o.st!=='ken'&&tcSp(o)!==l.sp&&ltIn(l,o.x,o.y,.95)&&(b.tc||!o.tc)){if(o.tc&&(o.di&&o.di.k==='danh'||o.thua>0))continue;b.du={o,t:0};break}}
   if(!inn){b.osT=(b.osT||0)+dt;if(b.osT>.8){b.osT=0;if(ltGo(b,l.s,b.hx,b.hy,'ve'))return}}else b.osT=0}}
 // --- yêu thú yếu khác loài: không dám tới gần vùng đỏ
 else if(!b.tc&&LT.length&&!busy&&!(b.boss)&&/^(idle|move|chase|hide)$/.test(b.st))for(const q of LT){if(!ltHere(q)||q.sp===tcSp(b)||!ltIn(q,b.x,b.y,b.st==='chase'?1.06:1.22))continue;
   if(b.st==='chase'||!(b.soT>t0)){if(ltNear(b,700)&&!(b.soT>t0))floats.push({x:b.x,y:b.y-112*(b.sc||1),t:1.3,s:'Run sợ, không dám tới gần!',c:'#d8d0ff'});b.soT=t0+6}
   tcBase(b,dt);if(b.st==='dead')return;b.hid=0;const a=Math.atan2((b.y-q.y)/LT_K,b.x-q.x)+Math.sin(b.t*.9)*.35,g=tcMove(b,b.x+Math.cos(a)*120,b.y+Math.sin(a)*120,150,dt);b.st='move';b.tm=.5;b.wx=Math.cos(a);b.wy=Math.sin(a);if(g<dt*40){const v=a+(b.lv&1?1.3:-1.3);tcMove(b,b.x+Math.cos(v)*120,b.y+Math.sin(v)*120,150,dt)}return}
 _u(dt)}}
// ===== chiến lợi phẩm theo tiểu cảnh giới =====
{const _s=spawnDrops;spawnDrops=function(x,y,L,...a){const b=B,g=b&&b.tc?b.tg||0:0;_s(x,y,L,...a);if(!g)return;const A=(id,n)=>{const q=Math.random()*6.283,s=70+Math.random()*90;ITEMS[id]&&DROPS.push({id,n,x,y:y+6,vx:Math.cos(q)*s,vy:Math.sin(q)*s*.5+14,z:0,vz:320,t:0})};A('yeu-dan-2',g);A(STONE_ID,160*g);for(let i=0;i<g;i++)A(kdtTC(tcBo(b)),1)}}
// ===== vẽ: vùng đỏ, viền vuốt cào, vật trong hang =====
let ltTex=null;function ltTexB(){if(ltTex)return ltTex;const W=768,H=492,c=mkC(W,H),g=c.getContext('2d'),X=W/2,Y=H/2,R=W/2-26;let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
 g.save();g.translate(X,Y);g.scale(1,LT_K);const q=g.createRadialGradient(0,0,R*.1,0,0,R);q.addColorStop(0,'rgba(150,14,10,.09)');q.addColorStop(.62,'rgba(170,16,10,.15)');q.addColorStop(.93,'rgba(205,24,14,.42)');q.addColorStop(1,'rgba(205,24,14,0)');g.fillStyle=q;g.beginPath();g.arc(0,0,R,0,7);g.fill();
 // vệt máu khô loang lổ
 for(let i=0;i<70;i++){const a=rn()*6.283,r=R*Math.sqrt(rn())*.93,s=5+rn()*20;g.fillStyle='rgba(96,6,6,'+(.12+rn()*.2)+')';for(let k=0;k<5;k++)g.fillRect(Math.cos(a)*r+(rn()-.5)*s*2,Math.sin(a)*r+(rn()-.5)*s*2,s*(.3+rn()*.6),s*(.3+rn()*.5))}
 // viền: nét gãy và gai nhọn hướng ra
 for(const [w,co] of [[9,'rgba(60,4,4,.75)'],[4,'rgba(255,74,44,.9)']]){g.strokeStyle=co;g.lineWidth=w;g.beginPath();for(let i=0;i<=96;i++){const a=i/96*6.283,r=R*.945+((i%96)*37%11-5)*1.5;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.stroke()}
 for(let i=0;i<48;i++){const a=i/48*6.283+.03,r=R*.95,h=i%4?14:26,d=.018;g.fillStyle=i%4?'rgba(214,44,26,.85)':'rgba(255,92,56,.95)';g.beginPath();g.moveTo(Math.cos(a-d)*r,Math.sin(a-d)*r);g.lineTo(Math.cos(a)*(r+h),Math.sin(a)*(r+h));g.lineTo(Math.cos(a+d)*r,Math.sin(a+d)*r);g.fill()}
 // vuốt cào ba vệt
 for(let i=0;i<9;i++){const a=i/9*6.283+.3,r=R*(.62+.2*(i%2));g.save();g.translate(Math.cos(a)*r,Math.sin(a)*r);g.rotate(a+.9);for(let k=-1;k<2;k++){g.fillStyle='rgba(38,4,4,.7)';g.beginPath();g.moveTo(-34,k*12);g.quadraticCurveTo(0,k*12-7,36,k*12+5);g.quadraticCurveTo(0,k*12+4,-34,k*12);g.fill()}g.restore()}g.restore();return ltTex=c}
{const _g=drawKPGround;drawKPGround=function(){if(FIGHT()){const im=LT.length||LTF.length?ltTexB():null,D=(x,y,R,a)=>{if(!inV(x,y,R+40))return;const S=R*2*768/716;ctx.save();ctx.globalAlpha=a;ctx.drawImage(im,x-S/2,y-S*LT_K/2,S,S*LT_K);ctx.restore()};
  for(const l of LT)if(ltHere(l))D(l.x,l.y,l.R,l.on*(l.hot>0?.95+.05*Math.sin(t0*9):.72+.08*Math.sin(t0*1.6+l.seed)));for(const e of LTF)D(e.x,e.y,e.R,.7*(1-e.t/4))}_g()}}
const LTP={xa:'gai',coc:'bang',da:'tinh',nhen:'am',vuon:'nham',heo:'nham',soi:'nham',bao:'nham',dieu:'nham',cao:'nham',qua:'nham'};
{const _v=visObjs;visObjs=function(){const o=_v();if(!FIGHT())return o;for(const l of LT){if(!ltHere(l)||!inV(l.x,l.y,l.R))continue;const f=LTP[l.sp],n=6+l.own.length;for(let i=0;i<n;i++){const a=i/n*6.283+l.seed,r=l.R*(.6+.12*((i*7)%3)),x=l.x+Math.cos(a)*r,y=l.y+Math.sin(a)*r*LT_K;if(!inV(x,y,120))continue;const S=118+24*((i*5)%3);o.push({y,f:()=>{const im=tkBake(f),F=TKF[f];if(im)ctx.globalAlpha=l.on,ctx.drawImage(im,(f==='tinh'?2:1)*F[2],0,F[2],F[2],x-S/2,y-S*F[6],S,S)}})}}return o}}
{const _d=drawMapView;drawMapView=function(g,cw,ch,cx,cy,sc,full){_d(g,cw,ch,cx,cy,sc,full);for(const l of LT){if(!ltHere(l))continue;const x=(l.x-cx)*sc+cw/2,y=(l.y-cy)*sc+ch/2,r=l.R*sc;if(x<-r||y<-r||x>cw+r||y>ch+r)continue;g.save();g.fillStyle='rgba(230,30,20,.26)';g.strokeStyle='rgba(255,70,50,.95)';g.lineWidth=full?2:1.5;g.beginPath();g.ellipse(x,y,r,r*LT_K,0,0,7);g.fill();g.stroke();
  if(full){g.font='bold 11px system-ui';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.8)';const s=ltName(l)+' · '+PHASES[Math.max(...l.own.map(b=>b.tg||0))]+(l.own.length>1?' ×'+l.own.length:'')+(l.sub.length?' · '+l.sub.length+' thuộc hạ':''),w=g.measureText(s).width/2+4,x0=x;const X=Math.max(w,Math.min(cw-w,x0));g.strokeText(s,X,y-r*LT_K-5);g.fillStyle='#ffb0a0';g.fillText(s,X,y-r*LT_K-5)}g.restore()}}}
{const _d=drawBoar;drawBoar=function(){const b=B;_d();if(b.sub&&b.lt&&b.st!=='dead'&&!b.hid&&!b.ev){const y=b.y-(b.h||0)-(b.jz||0)-(b.yt?104:92)*(b.sc||1)-14;ctx.fillStyle='#ff5a40';ctx.beginPath();ctx.moveTo(b.x-6,y-7);ctx.lineTo(b.x+6,y-7);ctx.lineTo(b.x,y+1);ctx.fill()}}}   // thuộc hạ: dấu đỏ nhỏ trên đầu
// ===== lưu =====
const ltSaveX=b=>{const l=b.lt;return [b.tg||0,Math.round(b.tga||0),l?Math.round(l.x):0,l?Math.round(l.y):0,l&&l.own[0]===b?l.sub.filter(q=>ltOk(q)&&!q.ev&&!q.tc).slice(0,6).map(q=>q.lv):[],Math.round(b.hm||0)]};
function ltLoad(b,a){const [,sp,,,,hp]=a,g=Math.max(0,Math.min(3,a[7]|0));if(g)ltSet(b,g);b.tga=Math.max(0,+a[8]||0);b.hp=Math.max(1,Math.round(b.max*Math.min(100,hp)/100));const x=+a[9]||0,y=+a[10]||0,s=scene;if(!x||!y)return;
 let l=LT.find(q=>q.s===s&&q.sp===sp&&Math.hypot(q.x-x,q.y-y)<30);if(l)ltJoin(b,l,1);else if(ltFit(s,x,y,360,b)||b.boss){l=ltMake(s,b,x,y);ltAnchor(b,l);l.on=1}else return;
 if(Array.isArray(a[11]))for(const L of a[11].slice(0,6)){const i=l.sub.length,v=i*2.4+l.seed;let u=l.x+Math.cos(v)*l.R*.5,w=l.y+Math.sin(v)*l.R*.5*LT_K;if(!walkOK(u,w,1)){u=l.x;w=l.y}const q=tcMake(sp,u,w,s);setBoarLv(q,Math.max(1,Math.min(12,L|0)));ltJoin(q,l,0)}}
// ===== quản trị =====
function ltTest(k){if(!FIGHT())return 'Hãy ra Hoang Dã, Đầm hoặc Mỏ trước';const T=BOARS.filter(b=>ltTc(b)&&ltOk(b)&&!b.ev).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));
 if(k==='len'){const b=T[0];if(!b)return 'Chưa có yêu thú Trúc Cơ';if(b.tg>=3)return bName(b)+' đã Đỉnh Phong';ltSet(b,(b.tg||0)+1);if(b.lt)b.lt.R=ltR(b.lt);tcSlam(b,b.x,b.y,190,{t:.3,nd:1});return bName(b)+' lên Trúc Cơ '+PHASES[b.tg]}
 if(k==='cuop'){const b=T.find(b=>b.lt&&LT.some(l=>ltHere(l)&&l.sp!==tcSp(b)));let c=b;if(!c)return 'Cần ít nhất hai lãnh thổ khác loài';ltOut(c);c.hp=c.max;c.thua=0;return ltSteal(c,scene)?bName(c)+' mất đất, đi cướp lãnh thổ '+ltName(c.cuop):'Không có đường tới'}
 if(k==='toi'){const L=LT.filter(ltHere);if(!L.length)return 'Chưa có lãnh thổ nào ở đây';const l=L[(ltTest.i=(ltTest.i||0)+1)%L.length];for(let i=0;i<40;i++){const a=1.57+(i%2?-1:1)*i*.16,x=l.x+Math.cos(a)*l.R*1.25,y=l.y+Math.sin(a)*l.R*1.25*LT_K;if(walkOK(x,y)){P.x=x;P.y=y;break}}cam.x=P.x;cam.y=P.y;return 'Tới lãnh thổ '+ltName(l)}
 // gọi hai con khác loài tới đánh nhau
 const sp=scene==='mine'?['da','coc']:['bao','vuon','coc','cao','dieu','xa'].sort(()=>Math.random()-.5).slice(0,2),M=[];for(let n=0;n<2;n++){let x=P.x,y=P.y;for(let i=0;i<40;i++){const a=(n?0:3.14)+(i%2?-1:1)*i*.12,u=P.x+Math.cos(a)*(330+i*4),v=P.y-60+Math.sin(a)*220;if(walkOK(u,v,1)){x=u;y=v;break}}const b=tcMake(sp[n],x,y,scene);tcUp(b);b.kin1=1;b.ltW=30;b.hid=0;b.st='idle';M.push(b)}
 M[0].du={o:M[1],t:0,atk:1};M[1].du={o:M[0],t:0};return bName(M[0])+' đấu '+bName(M[1])}
