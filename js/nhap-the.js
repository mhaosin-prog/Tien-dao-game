// Trúc Cơ: LINH DỊCH NHẬP THỂ. Linh dịch không hóa thành con vật nữa mà chảy khắp thân, trời đất quanh người hưởng ứng, bước chân và đòn đánh đều đổi theo.
// Dùng chung khung của ngung-hinh.js (nút giữ, Linh Khí, hồi chiêu, thời gian). Hệ nào có trong NTH thì theo lối mới này.
// LÔI: trời tối, mây sét từ bốn phía tụ trên đầu → ba đạo lôi giáng xuống người → thân mang lôi điện, chạy để lại tia chớp, đòn đánh giật lan, trời thỉnh thoảng giáng sét.
const NTH={loi:1},NT_LE=1.45,NT_GIANG=[.62,.9,1.18];   // nghi lễ dài bao lâu · lúc ba đạo lôi giáng
const NTI={loi:loadImg('fx/loi.webp'),set:loadImg('fx/nt-loi.webp'),may:loadImg('fx/loic2.webp')};
const NTS={toi:0,den:0,chop:0,may:[],set:[],vet:[],nut:[],mua:[],bong:[],sw:0,lan:0,ck:0};P.nhG=0;
const NTM={tim:['rgba(120,60,255,.28)','rgba(172,110,255,.75)','#fbf4ff'],do:['rgba(255,60,20,.32)','rgba(255,120,50,.8)','#fff2d0'],vang:['rgba(255,180,30,.3)','rgba(255,215,90,.8)','#fffbe6']};NTM.m=NTM.tim;   // màu tia: Dung Linh đổi sang đỏ hoặc vàng
const ntOn=k=>!SG&&!!NH&&(NH.k===k||NH.k2===k)&&P.ko<=0,ntDi=()=>ntOn('loi')&&NH.t>NT_LE?1.15:1;
function ntMo0(k){return ntMo_goc(k)}
function ntMo(k){P.nhG=NT_LE;P.atk=0;P.ks=null;P.dash=0;P.run=false;NH.n=0;NH.cd=NT_LE+1.6;NTS.vet.length=0;banner.s=dlTen(k);banner.t=2.4;SFX.play('voidOpen');
 // mây từ bốn phía kéo về
 if(k==='loi')NTS.may=Array.from({length:9},(_,i)=>{const a=i/9*6.283+Math.random()*.5;return {a,r:520+Math.random()*180,r1:i<3?26+i*16:70+Math.random()*95,s:i<3?250:170+Math.random()*90,h:248+Math.random()*34,p:Math.random()*6,v:.05+Math.random()*.08}});
 return true}
// tia sét gãy khúc: quầng tím, thân tím sáng, lõi trắng
function ntTia(x0,y0,x1,y1,w=1,amp=.16,nhanh=0){const L=Math.hypot(x1-x0,y1-y0),n=Math.max(3,Math.min(14,L/20|0)),nx=-(y1-y0)/L,ny=(x1-x0)/L,Q=[[x0,y0]];for(let i=1;i<n;i++){const u=i/n,d=(Math.random()-.5)*2*amp*L*Math.min(1,28/L*2.2)*(1-.3*u);Q.push([x0+(x1-x0)*u+nx*d,y0+(y1-y0)*u+ny*d])}Q.push([x1,y1]);
 for(const [lw,c] of [[11*w,NTM.m[0]],[5*w,NTM.m[1]],[1.9*w,NTM.m[2]]]){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(Q[0][0],Q[0][1]);for(const q of Q)ctx.lineTo(q[0],q[1]);ctx.stroke()}
 if(nhanh)for(let i=2;i<Q.length-1;i+=2)if(Math.random()<nhanh){const a=Math.atan2(y1-y0,x1-x0)+(Math.random()-.5)*1.9,l=18+Math.random()*46*w;ntTia(Q[i][0],Q[i][1],Q[i][0]+Math.cos(a)*l,Q[i][1]+Math.sin(a)*l,w*.45,.2)}}
function ntSet(x,y,co,nho){NTS.set.push({x,y,co,t:0,L:nho?.34:.46,f:Math.random()<.5});NTS.chop=Math.max(NTS.chop,nho?.3:.55+.3*co);NTS.nut.push({x,y,t:0,L:nho?1.6:5,s:(nho?120:170)*co});if(NTS.nut.length>8)NTS.nut.shift();
 kpBurst('loi'in KPG?'loi':'dien',x,y-16,nho?14:26,300,{r:40});spark(x,y-14,'#d8b8ff',nho?10:20,190,.7,70);kpWave(x,y-4,(nho?110:170)*co,'#a878ff',{lw:nho?7:12});shake(nho?3:4+3*co,.25);SFX.play(nho?'hitH':'voidBurst')}
function ntLoiTick(N,dt){const S=NTS;
 if(N.cd<=0){const b=nhGan(P.x,P.y,400);if(b){N.cd=3;N.act=.3;ntSet(b.x,b.y,1.05,1);S.sw=1;nhDanh(b,.6,{kb:8,heavy:1,stun:.35},'loi');S.sw=0}}
 if(P.moving&&!P.fly){const v=S.vet[S.vet.length-1];if(!v||Math.hypot(v[0]-P.x,v[1]-P.y)>16)S.vet.push([P.x+(Math.random()-.5)*14,P.y-3+(Math.random()-.5)*8,P.t])}}
// đòn đánh trúng: giật thêm, lan hai con
for(const _ of [hitBoar])hitBoar=function(d,o={}){const b=B,h0=b&&yM(b);_(d,o);if(SG||DU||NTS.sw||NVS.sw||!b||!ntOn('loi')||NH.t<NT_LE||o.dot||o._nh||!(yM(b)<h0)||NTS.lan>t0)return;NTS.lan=t0+.12;
 const x=b.x,y=b.y,k=b.sc||1;NTS.sw=1;try{const L=[[P.x,P.y-62],[x,y-40*k]];if(b.st!=='dead')nhDanh(b,.15,{kb:2},'loi');let c=b;const da=[b];for(let i=0;i<2;i++){let g=null,m=190;for(const q of BOARS){if(q.st==='dead'||q.hid||da.includes(q))continue;const e=Math.hypot(q.x-c.x,q.y-c.y);if(e<m){m=e;g=q}}if(!g)break;da.push(g);L.push([g.x,g.y-40*(g.sc||1)]);nhDanh(g,.15,{kb:3,stun:.15},'loi');c=g}
  NTS.day={L,t:.2};kpBurst('dien',x,y-40*k,12,260,{r:26})}finally{NTS.sw=0;B=b}};
{const _=updateMinimap;updateMinimap=function(dt){if(!SG)ntTick(dt);_(dt)}}
function ntTick(dt){const S=NTS,on=ntOn('loi')&&FIGHT();if(P.nhG>0)P.nhG=!SG&&NH&&P.ko<=0&&FIGHT()?P.nhG-dt:0;
 const D=on?(NH.t<NT_LE?.66:.36)*(NH.k2?.55:NH.thuan?1.3:1):0;S.toi+=(D-S.toi)*Math.min(1,dt*(on?3.4:2));if(!on)S.toi=Math.max(0,S.toi-dt*.12);if(S.chop>0)S.chop-=dt*4.5;if(S.day&&(S.day.t-=dt)<=0)S.day=null;
 for(let i=S.set.length-1;i>=0;i--)if((S.set[i].t+=dt)>S.set[i].L)S.set.splice(i,1);for(let i=S.nut.length-1;i>=0;i--)if((S.nut[i].t+=dt)>S.nut[i].L)S.nut.splice(i,1);while(S.vet.length&&P.t-S.vet[0][2]>.7)S.vet.shift();
 if(on&&P.moving){S.bt=(S.bt||0)-dt;if(S.bt<=0){S.bt=.07;S.bong.push([P.x,P.y,P.dir,0]);if(S.bong.length>4)S.bong.shift()}}for(let i=S.bong.length-1;i>=0;i--)if((S.bong[i][3]+=dt)>.3)S.bong.splice(i,1);
 if(!on&&!S.toi){S.may.length=0;S.mua.length=0}}
{const _=switchScene;switchScene=function(to){Object.assign(NTS,{toi:0,chop:0,day:null});for(const k of ['may','set','vet','nut','mua','bong'])NTS[k].length=0;P.nhG=0;return _(to)}}
// ===== vẽ =====
const ntA=(c,f)=>{ctx.globalCompositeOperation=f;ctx.globalAlpha=c};
{const _=drawKPGround;drawKPGround=function(){_();if(SG)return;const S=NTS;if(!S.nut.length&&!S.vet.length&&!S.bong.length)return;ctx.save();
 for(const n of S.nut){const u=n.t/n.L,a=Math.min(1,(1-u)*2.2);   // vết cháy nứt, sét còn chạy trong khe
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=.62*a;{ctx.save();ctx.translate(n.x,n.y);ctx.scale(1,.42);const g=ctx.createRadialGradient(0,0,4,0,0,n.s*.56);g.addColorStop(0,'rgba(9,4,16,1)');g.addColorStop(.5,'rgba(14,7,24,.7)');g.addColorStop(1,'rgba(14,7,24,0)');ctx.fillStyle=g;ctx.fillRect(-n.s*.6,-n.s*.6,n.s*1.2,n.s*1.2);ctx.restore()}ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a*(.5+.5*Math.abs(Math.sin(t0*17+n.x)));if(u<.75)for(let i=0;i<5;i++){const g=i*1.257+n.x,r=n.s*(.32+.16*((i*7)%3));ntTia(n.x,n.y,n.x+Math.cos(g)*r,n.y+Math.sin(g)*r*.42,.42,.16)}}
 ctx.globalCompositeOperation='lighter';for(let i=1;i<S.vet.length;i++){const p=S.vet[i-1],q=S.vet[i],a=1-(P.t-q[2])/.7;if(a<=0||Math.hypot(p[0]-q[0],p[1]-q[1])>70)continue;ctx.globalAlpha=a;ntTia(p[0],p[1],q[0],q[1],.9*a+.25,.34,.35)}
 // dư ảnh tím phía sau khi di chuyển
 if(S.bong.length&&!P.hvb){ctx.globalCompositeOperation='source-over';const F=P.bongTat,d=P.dir,yf=nguCao();P.bongTat=1;ctx.filter='brightness(.55) sepia(1) hue-rotate(215deg) saturate(5)';for(const b of S.bong){P.dir=b[2];ctx.globalAlpha=.42*(1-b[3]/.3);sprite(b[0],b[1]-yf,P.dir==='left',0,1,1)}ctx.filter='none';P.dir=d;P.bongTat=F}
 ctx.restore()}}
function ntTroi(){const S=NTS;if(S.toi<=0)return;const x=VIEW.x0,y=VIEW.y0,w=VIEW.x1-x,h=VIEW.y1-y,px=P.x,py=P.y-50;ctx.save();
 const g=ctx.createRadialGradient(px,py,40,px,py,w*.6);g.addColorStop(0,'rgba(24,12,52,'+S.toi*.42+')');g.addColorStop(.4,'rgba(14,8,38,'+S.toi+')');g.addColorStop(1,'rgba(5,3,18,'+Math.min(.95,S.toi*1.45)+')');ctx.fillStyle=g;ctx.fillRect(x-20,y-20,w+40,h+40);
 // mưa giông xiên
 if(gfxFx()){const n=gfxFx()>1?46:24;ctx.globalAlpha=Math.min(1,S.toi*1.5);ctx.strokeStyle='rgba(170,180,255,.34)';ctx.lineWidth=1.3;ctx.beginPath();for(let i=0;i<n;i++){const u=(i*.618+t0*(1.5+i%5*.16))%1,X=x+((i*97.3)%1000)/1000*(w+120)-u*70,Y=y+u*(h+60)-30;ctx.moveTo(X,Y);ctx.lineTo(X-6,Y+22)}ctx.stroke()}
 ctx.restore()}
function ntMay(){const S=NTS,N=NH,im=NTI.may;if(!S.may.length||S.toi<=0||!im.complete)return;const on=ntOn('loi'),t=on?N.t:9,u=Math.min(1,t/.6),e=1-Math.pow(1-u,3),A=Math.min(1,S.toi*3),le=on&&t<NT_LE;ctx.save();
 for(let i=S.may.length-1;i>=0;i--){const m=S.may[i],r=m.r+(m.r1-m.r)*e,a=m.a+t0*m.v,cx=P.x+Math.cos(a)*r*1.25,cy=Math.max(P.y-nguCao()-m.h-(le?0:18),VIEW.y0+(le?58:nguTren()?14:40))+Math.sin(a)*r*.2,nh=S.chop>.25||Math.sin(t0*9+m.p*7)>.93,f=le?t>.5?i<3?2:nh?2:1:0:nh?2:i%3?0:1,s=m.s*(1+.04*Math.sin(t0*2+m.p));
  ctx.globalAlpha=A*(le?.96:.82);ctx.drawImage(im,f*256,0,256,256,cx-s/2,cy-s*.36,s,s*.72);if(nh){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=A*.5;ctx.drawImage(im,512,0,256,256,cx-s/2,cy-s*.36,s,s*.72);ctx.globalCompositeOperation='source-over'}}
 if(on&&t>.35&&Math.random()<.5){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.9*A;const c=Math.max(P.y-250,VIEW.y0+36),k=()=>(Math.random()-.5)*240;ntTia(P.x+k(),c+k()*.12,P.x+k(),c+k()*.12,.6,.14,.3)}
 ctx.restore()}
function ntSetVe(){const S=NTS,Q=NTI.set;if(!S.set.length||!Q.complete)return;ctx.save();for(const q of S.set){const u=q.t/q.L,top=Math.max(VIEW.y0+30,q.y-300),H=q.y-top,a=u<.45?1:1-(u-.45)/.55,f=u<.14?0:u<.45?1:u<.7?2:3,w=H*.8*q.co;ctx.globalCompositeOperation='lighter';
  glow('110,70,255',q.x,q.y-H*.45,64*q.co,H*.7,.4*a);ctx.globalAlpha=a*.9;ctx.save();ctx.translate(q.x,0);if(q.f)ctx.scale(-1,1);ctx.drawImage(Q,f*256,0,256,232,-w/2,top,w,H+10);ctx.restore();
  if(u<.5){const n=q.co>1?2:1;for(let i=0;i<n;i++)ntTia(q.x+(i?-1:1)*(q.f?54:-54),top,q.x+(i?-1:1)*18,q.y-4,.75*q.co,.2,.4)}
  if(u>.06){const g=u<.5?1:2,s=230*q.co;ctx.globalAlpha=a*(q.L<.4?.42:.75);ctx.drawImage(Q,g*256,256+110,256,146,q.x-s/2,q.y-s*.35,s,s*.57)}
  // người đứng trong sét: bóng đen viền sáng, lóe theo từng đạo
  if(ntOn('loi')&&NH.t<NT_LE&&u<.62){ctx.globalCompositeOperation='source-over';const F=P.bongTat;P.bongTat=1;ctx.globalAlpha=u<.3?.95:.95*(1-(u-.3)/.32);ctx.filter='brightness(9)';for(const [x,y] of [[-2.5,0],[2.5,0],[0,-2.5]])sprite(P.x+x,P.y+y,false,0,1,1);ctx.filter='brightness(.1) saturate(2)';sprite(P.x,P.y,false,0,1,1);ctx.filter='none';P.bongTat=F}}
 ctx.restore()}
// thân mang lôi điện
function ntThan(){const S=NTS;if(!ntOn('loi')||P.hvb||P.hvS)return;const N=NH,yf=nguCao(),le=N.t<NT_LE,cuoi=Math.min(1,(N.T-N.t)/1.2),v=V[P.dir],CB=curCombo(),lg=P.atk>0?Math.sin((1-P.atk/P.atkT)*Math.PI)*(CB?CB.lunge:8):0,X=P.x+v[0]*lg,Y=P.y+v[1]*lg-yf,A=(le?N.n/3:.75+.25*Math.sin(t0*13))*cuoi;if(A<=0)return;ctx.save();ctx.globalCompositeOperation='lighter';
 const F=P.bongTat;P.bongTat=1; glow('150,90,255',X,Y-58,92,104,.5*A);ctx.globalAlpha=(.1+(S.chop>.1?.22:0))*A;sprite(X,Y,P.dir==='left',P.moving?-Math.abs(Math.sin(P.t*(P.run?12:8)*Math.PI/2))*(P.run?3:2):0,1,1);P.bongTat=F;
 const im=NTI.loi;if(im.complete){ctx.globalAlpha=.8*A;const f=(t0*11|0)%3,s=214;ctx.drawImage(im,f*256,256,256,256,X-s/2,Y-64-s*.5,s,s)}
 // tia bò quanh thân: từ chân lên vai, vai sang tay, phóng xuống đất
 ctx.globalAlpha=A;const r=()=>Math.random()-.5,n=gfxFx()>1?3:2;for(let i=0;i<n;i++){const y0=Y-12-Math.random()*96,y1=Y-12-Math.random()*96;ntTia(X+r()*50,y0,X+r()*50,y1,.5,.24,.2)}if(Math.random()<.4){const a=Math.random()*6.283,R=60+Math.random()*50;ntTia(X+r()*20,Y-40,X+Math.cos(a)*R,Y+Math.sin(a)*R*.4,.6,.2,.4)}
 // đòn đánh: vầng lôi quét theo hướng chém
 if(P.atk>0&&!le){const e=1-P.atk/P.atkT;if(e>.12&&e<.8){const g=Math.atan2(v[1],v[0]),R=96+30*e,q=Math.min(1,(e-.12)*3.4),d=(P.cs||0)%2?-1:1,w=e<.5?1.25:1.25*(1-(e-.5)/.3);ctx.globalAlpha=1;let p=null;for(let i=0;i<=5;i++){const a=g+d*(-1.15+2.3*q*i/5),x=X+Math.cos(a)*R,y=Y-50+Math.sin(a)*R*.72;if(p)ntTia(p[0],p[1],x,y,w*(.5+.5*i/5),.16,.35);p=[x,y]}glow('190,140,255',p[0],p[1],40,40,.8)}}
 ctx.restore()}
{const _=drawKP;drawKP=function(){if(!SG)ntTroi();_();if(SG)return;ntThan();ntMay();ntSetVe();const D=NTS.day;if(D){ctx.save();ntA(Math.min(1,D.t*8),'lighter');for(let i=1;i<D.L.length;i++){ntTia(D.L[i-1][0],D.L[i-1][1],D.L[i][0],D.L[i][1],i>1?1.15:.7,.16,.3);glow('180,120,255',D.L[i][0],D.L[i][1],44,44,.7)}ctx.restore()}
 if(NTS.chop>0){ctx.save();ntA(Math.min(.34,NTS.chop*.4),'lighter');ctx.fillStyle='#8f7cff';ctx.fillRect(VIEW.x0-20,VIEW.y0-20,VIEW.x1-VIEW.x0+40,VIEW.y1-VIEW.y0+40);ctx.restore()}}}
