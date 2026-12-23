// Vạ lây và đánh thường.
// 1) Chiêu diện rộng của yêu thú trúng tất cả ai đứng trong vùng: người chơi lẫn yêu thú khác, chỉ chừa đồng tộc và cùng lãnh thổ.
// 2) Mọi yêu thú đều có đánh thường. Hàn Thiềm, Cổ Điêu, Hỏa Nha, Huyễn Hồ trước chỉ có chiêu: thêm trạng thái 'nat' (áp sát, vồ/mổ/đớp một phát nhanh).
const vlSp=b=>b.yt==='con'?'nhen':tcSp(b),vlKin=(a,b)=>a===b||a.lt&&a.lt===b.lt||a.g&&a.g===b.g||vlSp(a)===vlSp(b);
const vlCan=(b,q)=>ltOk(q)&&!q.fake&&!q.inv&&!q.canh&&q.st!=='ken'&&!/^(mac|xac)$/.test(q.yt||'')&&!vlKin(b,q);
let vlOn=0;
function vlSplash(b,test,dmg,no){if(!b||!b.atk||b.fake)return;const L=BOARS.filter(q=>q!==no&&Math.abs(q.x-b.x)<1500&&vlCan(b,q)&&test(q));vlOn=1;try{for(const q of L)ltHurt(b,q,dmg*.65)}finally{vlOn=0}}
// vùng nổ, làn lao của tuyệt kỹ
{const _z=zFire;zFire=function(e){_z(e);const b=e.b;if(e.m>.1)vlSplash(b,q=>e.k==='c'?inOv(q.x,q.y,e.x,e.y,e.R*.95,.64):inL(e,q.x,q.y,12),b.atk*e.m,ltFoe(b))}}
{const _l=yLand;yLand=function(p){_l(p);if(p.dmg)vlSplash(p.b,q=>inOv(q.x,q.y,p.x,p.y,yR[p.k]+8,.62),p.dmg,ltFoe(p.b))}}
// chiêu tung quanh thân: hết giai đoạn thì nổ [bán kính, hệ số]
const VLA={roart:[ROAR_R,1.1],dcry:[215,.4],lshell:[140,1],kslamt:[QUAKE_R,1.2],vhop:[95,.6],ddive:[78,1.2]},VLR=/^(rush|bdash|qdive|cpounce|pounce)$/;
// người chơi thật đứng gần khi yêu thú đánh nhau
function vlReal(f){const S=LTS.S;if(!S||!(S.hp>0)||S.ko>0||S.safe>0)return;const c={},o=LTS.o,b=LTS.b,sw=AO.sw;for(const k in S)c[k]=P[k];Object.assign(P,S);LTS.o=LTS.b=null;AO.sw=LTS.sw;try{f()}finally{for(const k in S)S[k]=P[k];Object.assign(P,c);LTS.o=o;LTS.b=b;AO.sw=sw}}
const vlBy=(o,r)=>LTS.S&&Math.hypot(LTS.S.x-o.x,(LTS.S.y-o.y)*1.25)<r;
{const _m=mHurt;mHurt=function(b,d,x,y,st){if(LTS.o&&b){const o=LTS.o;_m(b,d,x,y,st);if(vlBy(o,70))vlReal(()=>mHurt(b,d*.8,x,y,st));return}return _m(b,d,x,y,st)}}
{const _h=hurtPlayer;hurtPlayer=function(d,x,y){if(LTS.o){const o=LTS.o;_h(d,x,y);if(vlBy(o,58))vlReal(()=>hurtPlayer(Math.round(d*.8),x,y));return}return _h(d,x,y)}}
{const _u=updateBoar;updateBoar=function(dt){const b=B,s=b.st,run=b.run;
 // yêu thú nhỏ trúng vạ lây: bỏ chạy khỏi kẻ mạnh
 if(run&&s!=='dead'){if((run.t-=dt)<=0||b.tc||b.ev||run.b.st==='dead')b.run=null;else if(/^(idle|move|chase|hide)$/.test(s)&&!(b.stun>0)&&!(b.kb>0)&&!(b.pT>t0)){tcBase(b,dt);if(b.st==='dead')return;b.hid=0;const a=Math.atan2(b.y-run.b.y,b.x-run.b.x)+Math.sin(b.t*2+b.lv)*.4,g=tcMove(b,b.x+Math.cos(a)*120,b.y+Math.sin(a)*120,165,dt);b.st='move';b.tm=.4;b.wx=Math.cos(a);b.wy=Math.sin(a);if(g<dt*50){const v=a+(b.lv&1?1.4:-1.4);tcMove(b,b.x+Math.cos(v)*120,b.y+Math.sin(v)*120,165,dt)}return}}
 _u(dt);const n=b.st;if(n==='dead'||b.fake)return;
 if(n!==s){const v=VLA[s];if(v&&!(b.stun>.1)&&b.tt<=(b.tt0||0)){const R=v[0]*(b.tc&&v[0]<130?1.35:1);vlSplash(b,q=>inOv(q.x,q.y,b.x,b.y,R,.62),b.atk*v[1]);
   if(b.du&&P.ko<=0&&!(P.safe>0)&&!dashInv()&&inOv(P.x,P.y,b.x,b.y,R,.62))mHurt(b,b.atk*v[1]*.8,b.x,b.y,0)}b.rhS=null;b.rhP=0;
  if(NA_ST[n])naFx(b,NA_ST[n])}
 if(VLR.test(n)){const S=b.rhS=b.rhS||new Set(),r=(b.boss||b.tc?64:44);vlSplash(b,q=>!S.has(q)&&Math.hypot(q.x-b.x,(q.y-b.y)*1.2)<r&&(S.add(q),1),b.atk*.9,ltFoe(b));if(b.du&&!b.rhP&&P.ko<=0&&!(P.safe>0)&&!dashInv()&&Math.hypot(P.x-b.x,(P.y-b.y)*1.2)<r-4){b.rhP=1;mHurt(b,b.atk*.8,b.x,b.y,0)}}
 if(n==='lcone'&&!(b.vlT>t0)){b.vlT=t0+.3;const A=Math.atan2(b.cy,b.cx);vlSplash(b,q=>{const px=q.x-b.x,py=(q.y-b.y)*1.25,l=Math.hypot(px,py);let d=Math.atan2(py,px)-A;d=Math.atan2(Math.sin(d),Math.cos(d));return l<LCR&&Math.abs(d)<(l<60?1.1:.58)},b.atk*.42,ltFoe(b))}
 if(b.tk&&b.tk.beam>0&&!(b.vlT>t0)){b.vlT=t0+.35;const e=b.tk;vlSplash(b,q=>{const px=q.x-b.x,py=(q.y-b.y)*1.15;for(let i=0;i<e.n;i++){const a=e.a+i/e.n*TAU,al=px*Math.cos(a)+py*Math.sin(a);if(al>30&&al<e.beam&&Math.abs(-px*Math.sin(a)+py*Math.cos(a))<44)return 1}return 0},b.atk*.75,ltFoe(b))}}}
let vlHz=0;
function vlFrame(dt){if(!FIGHT())return;
 for(const e of TCX){if(e.k!=='nut'||!e.go||e.nd||e.vl)continue;e.vl=1;vlSplash(e.b,q=>inOv(q.x,q.y,e.x,e.y,e.R*.95,.64),e.b.atk*(e.m||.4),ltFoe(e.b))}
 for(const e of MSK){if(e.vl||!e.src||e.t<(e.k==='fall'?FALL_PRE+.3:.12))continue;e.vl=1;const o=ltFoe(e.src);if(o&&inOv(o.x,o.y,e.x,e.y,72,.64))ltHurt(e.src,o,e.dmg);vlSplash(e.src,q=>inOv(q.x,q.y,e.x,e.y,58,.64),e.dmg,o)}
 for(const e of UB)if(e.k==='ho'&&e.t>0){const S=e.vs=e.vs||new Set();vlSplash(e.b,q=>!S.has(q)&&Math.hypot(q.x-e.x,(q.y-e.y)*1.25)<e.R+10&&(S.add(q),1),e.b.atk*e.m,ltFoe(e.b))}
 if((vlHz+=dt)>.6){vlHz=0;for(const e of UZ)if(e.go&&e.hz&&e.t-e.W>.3&&e.t-e.W<e.hz)vlSplash(e.b,q=>e.k==='l'?inL(e,q.x,q.y,-4):inOv(q.x,q.y,e.x,e.y,e.R*.85,.62),e.b.atk*.06);for(const z of YZ)if(z.b&&z.k!=='to')vlSplash(z.b,q=>inOv(q.x,q.y,z.x,z.y,yR[z.k],.62),z.b.atk*.08)}
 for(let i=NAF.length-1;i>=0;i--)if((NAF[i].t+=dt)>=NAF[i].D)NAF.splice(i,1)}
{const _m=updateMinimap;updateMinimap=function(dt){_m(dt);vlFrame(dt)}}
// ===== đánh thường =====
// NA: [tầm, sát thương, lực lao, lúc trúng từ–đến, khung hình theo tiến độ, kiểu vết]
const NA={coc:[98,.8,210,.42,.72,[[.32,0],[.5,1],[.76,2],[9,3]],'can'],dieu:[92,.75,300,.36,.66,[[.3,0],[.66,1],[9,3]],'mo'],qua:[84,.7,330,.36,.66,[[.3,0],[.66,1],[9,3]],'mo'],cao:[90,.7,320,.34,.66,[[.28,0],[.46,1],[.72,2],[9,3]],'can']};
const NA_ST={atk:'can',bclaw:'vuot',xbite:'can',nbite:'can',vend:'vuot',vslap:0};
const NAF=[];
function naFx(b,k){if(k==='vuot'&&b.yt==='vuon'&&!(b.cd>1))return;const c=b.cx||b.face||1,s=b.cy||0;NAF.push({k,b,a:Math.atan2(s,c),x:b.x+c*52*(b.sc||1),y:b.y-34*(b.sc||1)+s*36,S:58*(b.sc||1),t:-(k==='can'?.06:.04),D:.26,c:TCK[tcSp(b)]?TCK[tcSp(b)][2]:'#fff'})}
for(const sp in NA){const f=YAI[sp],Q=NA[sp];YAI[sp]=function(b,dt,dx,dy,d,mv,step,look,q){
 if(b.naCd===undefined)b.naCd=.8+Math.random()*2.5;if(b.naCd>0)b.naCd-=dt;const fly=YFLY[sp];
 if(b.st==='nat'){const k=1-b.tt/b.tt0;if(k<.3)yLock(b,dx,dy);else if(k<.62)step(b.cx*Q[2]*dt,b.cy*Q[2]*dt);if(fly)b.h=Math.max(14,(b.h||0)-330*dt);
  if(k>=Q[3]&&!b.naF){b.naF=1;naFx(b,Q[6]);SFX.play('swing',1.2)}if(k>Q[3]&&k<Q[4]&&yHit(b,68,Q[1])){SFX.play('hit');if(sp==='qua')plDot('lua',1.2,b.atk*.08);if(sp==='coc')P.slT=Math.max(P.slT||0,.8)}
  if(b.tt<=0){b.st='chase';b.naN=(b.naN||0)+1;const lien=b.tc&&b.naN<2+((b.tg||0)>1?1:0)&&d<Q[0]+45;if(lien){yLock(b,dx,dy);ySet(b,'nat',.42);b.naF=0}else{b.naN=0;b.naCd=(1.1+Math.random()*1.1)*(b.tc?tcTm(b):1);b.cd=Math.max(b.cd||0,.45)}}return}
 if(b.st==='chase'&&!(b.naCd>0)&&!(b.cd>.2)&&P.ko<=0){b.naA=(b.naA||0)+dt;if(d<Q[0]&&(!fly||b.h<46)){b.naA=0;b.naF=0;yLock(b,dx,dy);ySet(b,'nat',b.tc?.52:.64);return}
  if(d<250&&b.naA<2){look();if(fly)b.h=Math.max(24,(b.h||0)-260*dt);if(d>58){const v=sp==='coc'?(Math.floor(b.t*9)%4%3?175:60):sp==='qua'?230:sp==='dieu'?205:178;mv(dx,dy,v)}return}
  if(b.naA>=2){b.naA=0;b.naCd=1.5}else if(d>=250)b.naA=0}
 return f(b,dt,dx,dy,d,mv,step,look,q)}}
{const _f=ytFrame;ytFrame=function(b){if(b.st!=='nat')return _f(b);const k=b.tt0?1-b.tt/b.tt0:0,Q=NA[b.yt];return [4+(b.dir==='down'?0:b.dir==='up'?1:2),Q?Q[5].find(q=>k<q[0])[1]:1]}}
// Cử Phụ: vài giây lại xông tới tát thẳng, không chỉ đứng xa ném đá
{const f=YAI.vuon;YAI.vuon=function(b,dt,dx,dy,d,mv,step,look,q){if(b.naCd===undefined)b.naCd=1+Math.random()*2.5;if(b.naCd>0)b.naCd-=dt;
 if(b.st==='chase'&&!(b.naCd>0)&&!(b.cd>.2)&&P.ko<=0){b.naA=(b.naA||0)+dt;if(d<100){b.naA=0;b.naCd=2.6+Math.random()*2;b.hopCd=Math.max(b.hopCd||0,1);yLock(b,dx,dy);ySet(b,'vslap',.42*yLate(b));return}if(d<340&&b.naA<2.4){look();mv(dx,dy,165);return}b.naA=0;b.naCd=2}
 return f(b,dt,dx,dy,d,mv,step,look,q)}}
// vết vuốt, vết cắn, vết mổ (vẽ bằng nét, sẽ thay bằng ảnh khi có)
{const _d=drawKP;drawKP=function(){_d();for(const e of NAF){if(e.t<0||!inV(e.x,e.y,120))continue;const k=e.t/e.D,q=Math.min(1,k*2.6),al=k<.45?1:1-(k-.45)/.55,S=e.S;ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e.a);ctx.globalAlpha=al;
 const cut=(x0,y0,x1,y1,b,w)=>{const mx=(x0+x1)/2+b,my=(y0+y1)/2,ex=x0+(x1-x0)*q,ey=y0+(y1-y0)*q;for(const [m,c] of [[1.9,e.c],[.8,'#ffffff']]){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(mx+w*m,my,ex,ey);ctx.quadraticCurveTo(mx-w*m*.5,my,x0,y0);ctx.fill()}};
 if(e.k==='vuot')for(const i of [-1,0,1])cut(i*S*.3-S*.1,-S*.72,i*S*.3+S*.12,S*.72,S*.42,S*.07);
 else if(e.k==='mo')for(const i of [-.34,.34])cut(-S*.5,i*S,S*.62,i*S*.12,0,S*.09);
 else for(const v of [-1,1])for(const i of [-.26,.1])cut(i*S-S*.1,v*S*.66,i*S+S*.22,v*S*.05,v*S*.12,S*.085);
 ctx.restore()}}}
