// Chân Hỏa: ngọn lửa trời đất sinh ra, hiếm nhưng không ít. Năm ngọn cùng cấp, mỗi người chỉ mang một.
// Năm bậc lửa: Phàm Hỏa (lửa đan lò) · Khí Hỏa (lửa của người có Hỏa linh căn, Luyện Khí tầng 7) · Chân Hỏa · Địa Hỏa · Thiên Hỏa (hai bậc sau chưa có trong game).
// Luyện đan không bậc nào bắt buộc: lửa tốt chỉ tăng tỷ lệ thành đan và cơ hội phẩm chất (LUA_CB, dùng ở alchemy.js).
// Đường đi: P.hoaF ngọn lửa đang ở ngoài kia {k,x,y,t} → chạm vào hóa Hỏa Linh (yt 'hl') → thắng thì luyện hóa (giữ vòng hồn lực trong dải sáng) → P.hoa {k,lv,xp}.
const CHD=[
 {n:'Thạch Tâm Chân Hỏa',s:'mine',o:'sâu trong Mỏ Linh Thạch',c:'255,166,60',mau:'vuon',el:['hoa'],xa:210,ch:{ban:2,mua:3,no:3}},
 {n:'Hắc Thủy Chân Hỏa',s:'dam',o:'bãi cát Hắc Thủy Đàm, chỉ lộ khi triều rút',c:'96,190,255',mau:'xa',el:['hoa','thuy'],xa:240,ch:{ban:5,mua:2,lao:1}},
 {n:'Huyết Nha Chân Hỏa',s:'wild',o:'quanh Huyết Nha Lĩnh',c:'255,84,74',mau:'nhen',el:['hoa'],xa:150,ch:{lao:5,ban:1,no:2}},
 {n:'Tử Lôi Chân Hỏa',s:'wild',o:'vùng sâu Hoang Dã',c:'206,120,255',mau:'bao',el:['hoa','loi'],xa:190,ch:{lao:4,ban:3,no:1}},
 {n:'Kim Dương Chân Hỏa',s:'wild',o:'vùng sâu Hoang Dã',c:'255,214,96',mau:'cao',el:['hoa'],xa:230,ch:{mua:4,ban:2,no:2}}];
const CH_SONG=600,CH_NGHI=[3600,18000];   // sống 10 phút · nghỉ 1 đến 5 giờ chơi giữa hai lần, trung bình 3 giờ
// lửa luyện đan: [cộng tỷ lệ thành đan, Thượng, Hoàn Mỹ] tính theo điểm phần trăm
const LUA_CB={lo:[0,0,0],linh:[3,1.5,.5]},CHAN_CB=[[5,3,1],[6,4.5,1.5],[7,6,2],[8,7.5,2.5],[10,9,3]],LUA_N={lo:'Phàm Hỏa',linh:'Khí Hỏa',diem:'Chân Hỏa'};
const luaCong=f=>f==='diem'?(P.hoa?CHAN_CB[P.hoa.lv-1]:LUA_CB.lo):LUA_CB[f]||LUA_CB.lo;
P.hoa=null;P.hoaF=null;P.hoaC=0;
const chI=loadImg('fx/chan-hoa.webp'),chX=loadImg('fx/hoa-chieu.webp'),chV=loadImg('fx/luyen-hoa.webp'),chL=loadImg('enemies/hoa-linh.webp');
const CHN={b:null,thua:0,w:0,E:[],J:[],Z:[],cu:0,bao:0,near:0,hoi:0};
const chTC=()=>P.lv>12,chAn=f=>f.k===1&&damTide()>.5,chHere=()=>P.hoaF&&CHD[P.hoaF.k].s===scene;
const chRg=c=>'rgb('+c+')';
// ===== mọc =====
function chCho(k){const D=CHD[k],b0=B;B={};try{
 for(let i=0;i<900;i++){let x,y;
  if(k===2){const a=Math.random()*6.283,r=BZ.r*(.75+Math.random()*.55);x=BZ.x+Math.cos(a)*r;y=BZ.y+Math.sin(a)*r*.7;if(!tcIn('wild',()=>walkOK(x,y,1))||!wReach(x,y))continue}
  else if(k===0){x=(1500+Math.random()*1000)*MSC;y=(420+Math.random()*900)*MSC;if(!tcIn('mine',()=>walkOK(x,y,1)&&!inBossZone(x,y,2*TL)))continue}
  else if(k===1){damBuild();x=(4+Math.random()*(DW-8))*TL;y=(9+Math.random()*(DH-13))*TL;if(damT(x,y)!==4||!tcIn('dam',()=>walkOK(x,y,1)))continue}
  else return lhSpot0('wild');
  let ok=1;for(let a=0;a<6&&ok;a++)ok=tcIn(D.s,()=>walkOK(x+Math.cos(a)*70,y+Math.sin(a)*48,1));if(ok)return [x,y]}
 return null}finally{B=b0}}
function chMoc(k,p){if(k===undefined)k=(Math.random()*5)|0;p=p||chCho(k);if(!p)return 0;P.hoaF={k,x:Math.round(p[0]),y:Math.round(p[1]),t:CH_SONG};P.hoaC=0;CHN.cu=CHN.bao=CHN.g1=0;
 if(chTC()&&!DU&&!DKP.st&&started){toast('🔥 Linh hồn rung động: có Chân Hỏa vừa hiện thế, '+CHD[k].o);SFX.play('perfect')}return 1}
function chTat(s){P.hoaF=null;CHN.cu=CHN.bao=CHN.g1=0;if(s)toast(s)}
function chDem(){   // mỗi giây chơi
 if(!P.hoaF){if(!chTC())return;if(!(P.hoaC>0))P.hoaC=CH_NGHI[0]+Math.random()*(CH_NGHI[1]-CH_NGHI[0]);if(--P.hoaC<=0)chMoc();return}
 if(CHN.b||LH.on)return;const f=P.hoaF,D=CHD[f.k];if(--f.t<=0){chTat(chTC()?D.n+' đã tan vào trời đất':'');return}
 if(!chHere()||!chTC()||DU)return;if(!CHN.g1&&Math.hypot(f.x-P.x,f.y-P.y)<260)CHN.g1=CHN.cu=1;   // đã đứng ngay cạnh thì khỏi báo
 if(!CHN.g1){CHN.g1=1;CHN.w=.01;if(!CHN.cu)toast('🔥 Linh hồn chấn động: '+D.n+' đang ở trong vùng này')}
 else if(!CHN.cu&&Math.hypot(f.x-P.x,f.y-P.y)<lhcTam(2)){CHN.cu=1;CHN.w=.01;toast('🔥 '+D.n+' ở phía '+lhcHuong(f)+(chAn(f)?', còn chìm dưới nước, chờ triều rút':''));SFX.play('absorb')}
 if(f.t===60)toast('🔥 '+D.n+' sắp tắt, còn 1 phút')}
{const _=tcTick1;tcTick1=function(){_();if(started&&!SG)chDem()}}
// ===== Hỏa Linh: mạnh ngang yêu thú Trúc Cơ cùng kỳ với người chơi =====
YT.hl={n:'Hỏa Linh',el:'hoa',hp:1,atk:1,def:1,sp:165,S:210,base:.944,rg:1300,sh:46,av:[0,0,288],im:chL};YFLY.hl=1;TCN.hl='Hỏa Linh';   // lửa bay được nên đánh tới cả người đang ngự kiếm
const chNL=n=>n.replace(' Chân Hỏa','')+' Hỏa Linh';
{const _=bName;bName=b=>b.yt==='hl'?chNL(CHD[b.hk].n):_(b)}
function chGoi(){const f=P.hoaF,D=CHD[f.k],g=Math.max(0,Math.min(3,P.lv-13)),m={yt:D.mau,tc:1,tg:g,iv:[1,1,1]};setBoarLv(m,12);
 const b=Object.assign(newBoar(f.x,f.y),{yt:'hl',hk:f.k,canh:1,tcf:1,tg:g,lv:1,hx:f.x,hy:f.y,face:P.x<f.x?-1:1,h:0,fin:.5,st:'chase',cd:1.3,sc:1,max:m.max,hp:m.max,atk:m.atk,def:m.def});b.g={m:[b],one:1,sp:'hl'};BOARS.push(b);CHN.b=b;CHN.J.length=CHN.Z.length=0;
 chNo(f.k,f.x,f.y-40,230);kpWave(f.x,f.y-4,220,chRg(D.c),{lw:12});shake(6,.5);SFX.play('voidBurst');banner.s=chNL(D.n)+' hiện hình!';banner.t=2.6;TGT.b=b;TGT.t=6}
function chXoa(){const b=CHN.b;if(!b)return;CHN.b=null;for(const L of [BOARS,MINE_B,DAM_B,WILD_B]){const i=L?L.indexOf(b):-1;if(i>=0)L.splice(i,1)}if(TGT.b===b){TGT.b=null;TGT.t=0;TGT.lock=0}if(P.tgt===b)P.tgt=null;b.gone=1;CHN.J.length=CHN.Z.length=0}
const chNo=(k,x,y,S,D=.42)=>CHN.E.push({k,c:2,x,y,S,t:0,D});
function chBan(b,n,sp,m){const a0=Math.atan2(P.y-b.y,P.x-b.x);for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*sp;CHN.J.push({b,k:b.hk,x:b.x+Math.cos(a)*46,y:b.y+Math.sin(a)*30,h:70,a,v:440,t:0,m})}SFX.play('swing',.6)}
const CH_M={ban:.6,mua:.65,lao:.95,no:.85},chS=(b,s,c)=>floats.push({x:b.x,y:b.y-205,t:1,s,c:chRg(CHD[b.hk].c),big:1});
YAI.hl=(b,dt,dx,dy,d,mv,step,look)=>{const D=CHD[b.hk];b.h=0;switch(b.st){
 case 'hb':look();if(b.tt<=0){chBan(b,b.nn?3:b.hk===1?5:3,b.hk===1?.24:.3,CH_M.ban);if(b.nn>0){b.nn--;ySet(b,'hb',.3)}else ySet(b,'hr',.4)}break;
 case 'hm':look();if(b.tt<=0){const n=b.hk===4?6:4;for(let i=0;i<n;i++){const a=i*2.4,r=i?60+Math.random()*120:0,L=.28*i;CHN.Z.push({b,k:b.hk,x:P.x+Math.cos(a)*r,y:P.y+Math.sin(a)*r*.65,R:78,t:-L,W:.85,m:CH_M.mua,ro:1,di:i&&i%2})}SFX.play('voidOpen');ySet(b,'hr',.5)}break;
 case 'hv':if(b.tt<=0){const R=b.R;chNo(b.hk,b.x,b.y-40,R*2.5,.5);kpWave(b.x,b.y-4,R,chRg(D.c),{lw:13});shake(5,.3);SFX.play('hitH');if(P.ko<=0&&inOv(P.x,P.y,b.x,b.y,R,.64))mHurt(b,b.atk*CH_M.no,b.x,b.y-1,.3);ySet(b,'hr',.55)}break;
 case 'hg':if(b.tt>.14)yLock(b,dx,dy);if(b.tt<=0){ySet(b,'hL',.34);SFX.play('swing',.7)}break;
 case 'hL':step(b.cx*b.len/b.tt0*dt,b.cy*b.len/b.tt0*dt);if((b.vt=(b.vt||0)-dt)<=0){b.vt=.05;CHN.E.push({k:b.hk,c:3,x:b.x,y:b.y-24,S:120,t:0,D:.5})}yHit(b,66,CH_M.lao);if(b.tt<=0){if(b.nn>0){b.nn--;yLock(b,dx,dy);ySet(b,'hg',.34,{len:Math.min(360,d+110)})}else ySet(b,'hr',.7)}break;
 case 'hr':if(b.tt<=0){b.st='chase';b.cd=.75+Math.random()*.6}break;
 default:{b.st='chase';look();
  if(b.cd<=0&&d<620){let L=[],yeu=b.hp<b.max*.5;for(const k in D.ch){if(k==='no'&&d>230||k==='lao'&&(d<80||d>430))continue;for(let i=0;i<D.ch[k];i++)L.push(k)}if(!L.length)L=['ban'];let k=L[(Math.random()*L.length)|0];if(k===b.lk&&Math.random()<.6)k=L[(Math.random()*L.length)|0];b.lk=k;b.nn=0;
   if(k==='ban'){b.nn=yeu?1:0;ySet(b,'hb',.62)}else if(k==='mua'){ySet(b,'hm',.7);chS(b,'Hỏa Vũ!')}else if(k==='no'){ySet(b,'hv',.9,{R:yeu?215:185});chS(b,'Bạo Viêm!')}
   else{b.nn=(b.hk===3?2:b.hk===2?1:0)+(yeu?1:0);yLock(b,dx,dy);ySet(b,'hg',.55,{len:Math.min(360,d+110)})}return}
  const s=b.sd=b.sd||(Math.random()<.5?-1:1),n=Math.hypot(dx,dy)||1,o=d>D.xa+60?1.4:d<D.xa-60?-.8:.05;if(Math.random()<dt*.4)b.sd=-s;b.di2=1;mv(-dy/n*s+dx/n*o,dx/n*s+dy/n*o,d>D.xa+60?185:115)}}};
{const _=updateBoar;updateBoar=function(dt){const b=B;if(b.yt==='hl'){if(b!==CHN.b)return;if(b.stun>.2)b.stun=.2;b.back=0}_(dt)}}
{const _=hitBoar;hitBoar=function(d,o={}){const b=B,s=b&&b.st;_(d,o);if(b&&b.yt==='hl'&&b.st!=='dead'){b.stun=Math.min(b.stun||0,.08);if(/^h/.test(s))b.st=s;if(b.kb>0)b.kbv*=.3}}}
{const _=spawnDrops;spawnDrops=function(...a){if(B&&B.yt==='hl')return;_(...a)}}
// ===== từng khung =====
function chThua(){const D=CHD[CHN.b.hk];chXoa();CHN.thua=1;chTat('Thua '+chNL(D.n)+', ngọn lửa đã bay mất')}
function chThang(){const b=CHN.b,k=b.hk,x=b.x,y=b.y;chXoa();const f=P.hoaF;f.x=Math.round(x);f.y=Math.round(y);chNo(k,x,y-50,260,.6);kpWave(x,y-4,240,chRg(CHD[k].c),{lw:12});SFX.play('grand');CHN.hoi=1.3}
function chTick(dt){
 if(SG)return;if(CHN.thua&&!(P.ko>0)){CHN.thua=0;P.hp=Math.max(1,Math.min(P.hp,Math.round(ST.hp*.5)))}
 for(let i=CHN.E.length-1;i>=0;i--)if((CHN.E[i].t+=dt)>=CHN.E[i].D)CHN.E.splice(i,1);
 if(CHN.w>0&&(CHN.w+=dt)>1.8)CHN.w=0;
 const f=P.hoaF,b=CHN.b;if(b){
  if(!f){chXoa()}else if(P.ko>0){chThua()}else if(b.st==='dead'||b.hp<=0)chThang();
  else if(CHD[f.k].s!==scene||Math.hypot(b.x-P.x,b.y-P.y)>1300){chXoa();f.t=Math.max(f.t,90);toast('Hỏa linh không thấy ai, tan trở lại thành ngọn lửa')}}
 for(let i=CHN.J.length-1;i>=0;i--){const o=CHN.J[i];o.t+=dt;o.x+=Math.cos(o.a)*o.v*dt;o.y+=Math.sin(o.a)*o.v*dt;o.h+=(46+(P.flh>0?pkZ():0)-o.h)*Math.min(1,dt*5);
  if(P.ko<=0&&Math.abs(P.x-o.x)<34&&Math.abs(P.y-o.y)<26){CHN.J.splice(i,1);chNo(o.k,o.x,o.y-o.h,120,.34);mHurt(o.b,o.b.atk*o.m,o.x-Math.cos(o.a)*9,o.y-Math.sin(o.a)*9);continue}
  if(o.t>1.35){CHN.J.splice(i,1);CHN.E.push({k:o.k,c:3,x:o.x,y:o.y-24,S:90,t:0,D:.5})}}
 for(let i=CHN.Z.length-1;i>=0;i--){const z=CHN.Z[i],t=z.t;z.t+=dt;if(t<0&&z.t>=0&&z.di){z.x+=(P.x-z.x)*.75;z.y+=(P.y-z.y)*.75}   // viên chẵn đuổi theo chỗ đang đứng
  if(z.t<z.W)continue;CHN.Z.splice(i,1);chNo(z.k,z.x,z.y-30,z.R*2.5);shake(3,.15);if(Math.hypot(P.x-z.x,P.y-z.y)<700)SFX.play('hitH');if(P.ko<=0&&inOv(P.x,P.y,z.x,z.y,z.R*.9,.64))mHurt(z.b,z.b.atk*z.m,z.x,z.y-1)}
 if(CHN.hoi>0&&(CHN.hoi-=dt)<=0&&P.hoaF&&P.ko<=0)lhMo(P.hoaF.k);
 lhTick(dt);
 const go=f&&!b&&!LH.on&&!(CHN.hoi>0)&&chHere()&&!P.lock&&P.ko<=0&&!DU&&!FD.to&&!P.fly&&!chAn(f)&&Math.hypot(f.x-P.x,(f.y-P.y)*1.2)<105;CHN.near=go?1:0;setHid(chB,!go);if(go){const s='🔥 Thu phục '+CHD[f.k].n;if(chB._t!==s){chB._t=s;chB.querySelector('b').textContent=s}}}
{const _=updateMinimap;updateMinimap=function(dt){chTick(dt);_(dt)}}
const chB=document.createElement('button');chB.id='hoaBtn';chB.hidden=true;chB.innerHTML='<b></b>';document.getElementById('ctxB').appendChild(chB);
chB.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();chCham()});
function chCham(){if(!CHN.near||CHN.b)return;if(!chTC()){toast('Hồn lực còn yếu, tới Trúc Cơ Kỳ mới thu phục nổi Chân Hỏa');return}if(P.hoa){hpDoi();return}chGoi()}
// ===== vẽ ngoài bản đồ =====
function chVeLua(g,k,x,y,S,t,a=1){if(!chI.complete||!chI.naturalWidth)return;const u=t*8,f=Math.floor(u)%4;g.save();g.globalAlpha*=a;g.drawImage(chI,f*176,k*224,176,224,x-S/2,y-S*1.2,S,S*1.273);g.restore()}
const chO=(g,k,c,x,y,S,a=1,r=0)=>{if(!chX.complete||a<=0)return;g.save();g.globalAlpha*=a;g.translate(x,y);if(r)g.rotate(r);g.drawImage(chX,c*224,k*224,224,224,-S/2,-S/2,S,S);g.restore()};
function chVeNgon(f){const D=CHD[f.k],p=.5+.5*Math.sin(t0*3),a=chAn(f)?0:f.t<60?.55+.35*Math.sin(t0*7):1;if(!a)return;glow(D.c,f.x,f.y-8,96,40,.5+.2*p);glow(D.c,f.x,f.y-52,84,96,.22+.1*p);chVeLua(ctx,f.k,f.x,f.y+4+Math.sin(t0*2)*2,96,t0,a)}
function chVeLinh(b){const c=CHD[b.hk].c,S=YT.hl.S,k=b.tt0?1-b.tt/b.tt0:0,f=/^(hb|hm|hv|hg)$/.test(b.st)?2:/^(hL|hr)$/.test(b.st)?3:b.di2?1:0,ov=f===2,y=b.y+(b.st==='chase'?-Math.abs(Math.sin(b.t*7))*4:0);boarFxBack();
 glow(c,b.x,b.y-6,110,38,.45+.12*Math.sin(b.t*5));ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(b.x,b.y-2,56,13,0,0,7);ctx.fill();
 ctx.save();ctx.translate(b.x+(ov?Math.sin(b.t*44)*1.8:0),y);if(b.face<0)ctx.scale(-1,1);ctx.globalAlpha=b.fin>0?1-b.fin/.6:1;ctx.drawImage(chL,f*288,b.hk*288,288,288,-S/2,-S*.944,S,S);
 if(b.fl>0){ctx.globalAlpha=Math.min(1,b.fl/.1)*.8;ctx.drawImage(tintC(chL,f*288,b.hk*288,288,288,'#fff'),-S/2,-S*.944,S,S)}else if(ov){ctx.globalAlpha=.12+.3*k*(.5+.5*Math.sin(b.t*26));ctx.drawImage(tintC(chL,f*288,b.hk*288,288,288,chRg(c)),-S/2,-S*.944,S,S)}ctx.restore();boarFxFront();
 const hy=b.y-S*.96-8;ctx.fillStyle='#e6f2ef';ctx.fillRect(b.x-30,hy,60,6);ctx.fillStyle='#d65a5a';ctx.fillRect(b.x-30,hy,60*Math.max(0,b.hp)/b.max,6);ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.7)';const s=bName(b)+' · '+lvTxt(b);ctx.strokeText(s,b.x,hy-4);ctx.fillStyle='#ffd060';ctx.fillText(s,b.x,hy-4)}
{const _=drawBoar;drawBoar=function(){if(B.yt==='hl'){if(B.st!=='dead'&&chL.complete)chVeLinh(B)}else _()}}
{const _=ytAvatar;ytAvatar=function(b,x,y){if(b.yt==='hl')chVeLua(ctx,b.hk,x,y+17,30,t0);else _(b,x,y)}}
{const _=visObjs;visObjs=function(){const o=_();if(SG||!FIGHT())return o;const f=P.hoaF;if(f&&!CHN.b&&!(CHN.hoi>1)&&chHere()&&inV(f.x,f.y,150))o.push({y:f.y,f:()=>chVeNgon(f)});return o}}
{const _=drawKPGround;drawKPGround=function(){_();if(SG||!CHN.b&&!CHN.Z.length)return;const b=CHN.b;for(const z of CHN.Z)if(z.t>0)yMark(z.x,z.y,z.R*.9,z.t/z.W,CHD[z.k].c);
 if(b&&b.st==='hv')yMark(b.x,b.y,b.R,1-b.tt/b.tt0,CHD[b.hk].c);if(b&&b.st==='hg'){const k=1-b.tt/b.tt0,L=b.len,W=70;ctx.save();ctx.translate(b.x,b.y-6);ctx.rotate(Math.atan2(b.cy,b.cx));ctx.fillStyle='rgba(255,60,40,.14)';ctx.fillRect(0,-W/2,L,W);ctx.fillStyle='rgba('+CHD[b.hk].c+',.34)';ctx.fillRect(0,-W/2,L*k,W);ctx.strokeStyle='rgba(255,90,60,.75)';ctx.lineWidth=2;ctx.strokeRect(0,-W/2,L,W);ctx.restore()}}}
{const _=drawKP;drawKP=function(){_();if(SG)return;
 for(const z of CHN.Z)if(z.ro&&z.t>z.W*.35){const q=(z.t-z.W*.35)/(z.W*.65);chO(ctx,z.k,Math.floor(t0*12)%2,z.x+(1-q)*150,z.y-30-(1-q)*430,130,Math.min(1,q*4),1.9)}
 for(const o of CHN.J)chO(ctx,o.k,Math.floor(o.t*12)%2,o.x-Math.cos(o.a)*22,o.y-o.h-Math.sin(o.a)*22,118,1,o.a);
 for(const e of CHN.E){const u=e.t/e.D;chO(ctx,e.k,e.c===2&&u>.62?3:e.c,e.x,e.y,e.S*(e.c===2?.65+.4*Math.min(1,u*2.2):1),e.c===3?1-u:u<.62?1:1-(u-.62)/.38)}}}
// mũi tên và dấu trên bản đồ: chỉ có khi đã Trúc Cơ và ngọn lửa trong tầm cảm ứng
function chVeTen(){const f=P.hoaF;if(!f||!CHN.cu||CHN.b||LH.on||!chTC()||!chHere()||DU||P.lock)return;const c=CHD[f.k].c,x0=P.x,y0=P.y-46,S=VH/520*zoom,hw=VW/2/S,hh=VH/2/S,RX=Math.min(hw*.62,330),RY=hh*.62,hy=f.y-40;ctx.save();
 if(CHN.w){ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const u=(CHN.w-i*.22)/1.2;if(u<=0||u>=1)continue;const r=30+u*400;ctx.strokeStyle='rgba('+c+','+.6*(1-u)+')';ctx.lineWidth=5*(1-u)+1;ctx.beginPath();ctx.ellipse(x0,y0+30,r,r*.62,0,0,7);ctx.stroke()}ctx.globalCompositeOperation='source-over'}
 if(!(Math.abs(f.x-cam.x)<hw-24&&Math.abs(hy-cam.y)<hh-24)){const dx=f.x-x0,dy=hy-y0,k=1/Math.max(1,Math.hypot(dx/RX,dy/(dy>0?RY*.72:RY))),x=x0+dx*k,y=y0+dy*k,p=.5+.5*Math.sin(t0*4);
  ctx.translate(x,y);ctx.scale(1.45,1.45);glow(c,0,0,36,36,.6+.3*p);ctx.save();ctx.rotate(Math.atan2(dy,dx));ctx.fillStyle=chRg(c);ctx.strokeStyle='rgba(10,16,20,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(30+3*p,0);ctx.lineTo(14,-12);ctx.lineTo(18,0);ctx.lineTo(14,12);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();
  ctx.fillStyle='rgba(8,18,22,.8)';ctx.beginPath();ctx.arc(0,0,15,0,7);ctx.fill();ctx.strokeStyle='rgba('+c+',.9)';ctx.lineWidth=1.6;ctx.stroke();chVeLua(ctx,f.k,0,12,20,t0)}ctx.restore()}
{const _=drawPickBar;drawPickBar=function(){_();if(!SG)chVeTen()}}
{const _=drawMapView;drawMapView=function(g,cw,ch,cx,cy,sc,full,...r){_(g,cw,ch,cx,cy,sc,full,...r);const f=P.hoaF;if(!f||!CHN.cu||!chTC()||!chHere())return;const x=cw/2+(f.x-cx)*sc,y=ch/2+(f.y-cy)*sc,R=full?7:5;if(x<0||y<0||x>cw||y>ch)return;g.fillStyle=chRg(CHD[f.k].c);g.strokeStyle='#0a1216';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y-R*1.5);g.quadraticCurveTo(x+R*1.3,y,x,y+R);g.quadraticCurveTo(x-R*1.3,y,x,y-R*1.5);g.fill();g.stroke()}}
// ===== luyện hóa: giữ thì vòng hồn lực siết lại, thả thì lửa đẩy vòng ra. Vòng nằm trong dải sáng thì tiến độ tăng =====
// r: bán kính vòng 0…1 · c: tâm dải sáng (trôi chậm) · w: nửa bề rộng dải. Chạm 0,06 là phản phệ, chạm 0,97 là lửa sắp thoát; mỗi lần −15% Sinh Lực, lần thứ ba mất lửa.
const LH={on:0},LH_T=15,LH_LOI=3,LH_BUNG=[25,52,78],lhW=()=>.12*(1+Math.max(0,Math.min(1,(ST.soul-110)/200))),lhHop=k=>CHD[k].el.some(e=>rootHas(e));
const lhP=document.createElement('div');lhP.id='hoaLH';lhP.hidden=true;lhP.innerHTML='<canvas></canvas><div class="lhc"><h3></h3><p class="lhs"></p><div class="lhb"><i></i><b></b></div><div class="lhl"></div><button class="lhg">GIỮ<small>để siết vòng</small></button></div>';document.body.appendChild(lhP);
const lhQ=s=>lhP.querySelector(s),lhCv=lhQ('canvas'),lhG=lhCv.getContext('2d');
function lhMo(k){Object.assign(LH,{on:1,hp:P.hp,k,r:.62,v:0,p:0,loi:0,t:0,giu:0,w:lhW(),day:lhHop(k)?.75:1,c:.5,mien:1.2,bung:-1,bt:0,xong:0,fx:0,s:'Giữ để siết, thả để nới'});P.lock=1;P.moving=false;if(P.fly)pkXuong();setMed(1);document.body.classList.add('dotpha','luyenhoa');lhP.hidden=false;lhQ('h3').innerHTML='Luyện hóa<br>'+CHD[k].n;SFX.play('voidOpen');lhGhi();lhVe()}
function lhGhi(){const s=Math.floor(LH.p);if(LH._p!==s){LH._p=s;lhQ('.lhb i').style.width=s+'%';lhQ('.lhb b').textContent=s+'%'}setTxt(lhQ('.lhs'),LH.s);const l='Sai '+LH.loi+'/'+LH_LOI+' · Sinh Lực '+Math.round(P.hp/ST.hp*100)+'%';setTxt(lhQ('.lhl'),l)}
const lhTam=t=>.5+.156*Math.sin(t*.62)+.06*Math.sin(t*1.37+1);
function lhBuoc(L,dt){   // thuần số, không đụng giao diện: trả về 'loi-chat' | 'loi-long' | 'bung' | 'xong' | ''
 L.t+=dt;L.c=lhTam(L.t);let ev='',day=1.6*L.day;
 if(L.bung<LH_BUNG.length-1&&!(L.bt>0)&&L.p>=LH_BUNG[L.bung+1]){L.bung++;L.bt=2;ev='bung'}
 if(L.bt>0){L.bt-=dt;if(L.bt<1.05&&L.bt>.15)day*=1.9}
 L.v+=(L.giu?-1.92:day)*dt;if(L.giu&&L.bt<1.05&&L.bt>.15)L.v-=.8*dt;L.v*=Math.exp(-2.2*dt);L.r+=L.v*dt;if(L.mien>0)L.mien-=dt;
 if(L.mien>0){L.r=Math.max(.12,Math.min(.92,L.r))}else if(L.r<.06||L.r>.97){ev=L.r<.5?'loi-chat':'loi-long';L.loi++;L.r=L.c;L.v=0;L.mien=1.4}
 if(Math.abs(L.r-L.c)<=L.w){L.p=Math.min(100,L.p+100/LH_T*dt);if(L.p>=100)ev='xong'}else L.p=Math.max(0,L.p-2.5*dt);return ev}
function lhTick(dt){if(!LH.on)return;P.safe=9;P.lock=1;if(!P.med)setMed(1);P.hp=Math.min(P.hp,LH.hp);if(LH.fx>0)LH.fx-=dt;
 if(LH.xong){LH.xt-=dt;LH.t+=dt;if(LH.xt<=0)lhDong();else lhVe();return}
 const e=lhBuoc(LH,dt);if(e==='bung'){LH.s='⚠️ Lửa sắp bùng, chuẩn bị siết!';SFX.play('grunt')}else if(e==='xong'){lhXong(1)}
 else if(e){LH.hp=P.hp=Math.max(1,P.hp-Math.round(ST.hp*.15));LH.fx=.5;SFX.play('hurt');LH.s=e==='loi-chat'?'Siết quá chặt, lửa phản phệ!':'Vòng quá lỏng, lửa suýt thoát!';if(LH.loi>=LH_LOI)lhXong(0)}
 else if(!(LH.bt>0)&&LH.t>3)LH.s=Math.abs(LH.r-LH.c)<=LH.w?'Tốt, giữ nguyên trong dải sáng':LH.r>LH.c?'Vòng đang rộng: giữ':'Vòng đang chặt: thả';
 else if(LH.bt>0&&LH.bt<1.05)LH.s='🔥 Lửa bùng, siết lại!';
 lhGhi();lhVe()}
function lhXong(ok){const k=LH.k;LH.xong=ok?1:2;LH.xt=ok?2.2:1.6;LH.giu=0;if(ok){P.hoa={k,lv:1,xp:0};LH.s='Luyện hóa thành công';SFX.play('grand')}else{LH.s='Ngọn lửa đã thoát mất';SFX.play('voidBurst')}P.hoaF=null;CHN.cu=0;refreshStats()}
function lhDong(){const ok=LH.xong===1,k=LH.k;LH.on=0;LH.giu=0;P.lock=0;P.safe=5;setMed(0);lhP.hidden=true;document.body.classList.remove('dotpha','luyenhoa');if(ok){banner.s='Thu phục '+CHD[k].n+'!';banner.t=3.5;toast('Mở lò luyện đan, chọn Chân Hỏa để dùng. Bấm ô Chân Hỏa bên trái lò để nuôi lửa')}else toast(CHD[k].n+' đã thoát'+(P.hoa?', '+CHD[P.hoa.k].n+' vẫn còn':''));charPanel.refresh();saveNow()}
function lhVe(){const r=lhCv.getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1),W=Math.max(200,Math.round(r.width*q));if(lhCv.width!==W)lhCv.width=lhCv.height=W;const g=lhG,k=W/360,D=CHD[LH.k],X=180,Y=184,R=u=>34+u*132;g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,360,360);
 const V=(c,x,y,S,a,ro=0)=>{g.save();g.globalAlpha=a;g.translate(x,y);if(ro)g.rotate(ro);g.drawImage(chV,c*256,0,256,256,-S/2,-S/2,S,S);g.restore()},vg=(u,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(X,Y,R(u),0,7);g.stroke()};
 g.save();g.globalCompositeOperation='lighter';let gr=g.createRadialGradient(X,Y,8,X,Y,170);gr.addColorStop(0,'rgba('+D.c+',.5)');gr.addColorStop(1,'rgba('+D.c+',0)');g.fillStyle=gr;g.fillRect(0,0,360,360);g.restore();
 V(3,X,Y,330,.35,LH.t*.25);
 if(LH.xong===1){const u=1-LH.xt/2.2;chVeLua(g,LH.k,X,Y+62,110+20*Math.sin(LH.t*3),LH.t);V(1,X,Y,(R(LH.r)*2/.65)*(1-.5*Math.min(1,u*2)),1-Math.max(0,u-.5)*2,LH.t);if(u<.6)V(2,X,Y,240+260*u,1-u/.6);return}
 if(LH.xong===2){const u=1-LH.xt/1.6;chVeLua(g,LH.k,X+u*60,Y+62-u*260,110*(1-u*.4),LH.t,1-u);V(1,X,Y,R(LH.r)*2/.65*(1+u*.6),.7*(1-u));return}
 const nong=LH.bt>0,bung=nong&&LH.bt<1.05,tr=Math.abs(LH.r-LH.c)<=LH.w;
 vg(0.03,'rgba(255,80,60,.55)',3);vg(1,'rgba(255,80,60,.55)',3);   // hai vạch giới hạn
 const S=104*(bung?1.45:nong?1.12+.06*Math.sin(LH.t*30):1+.04*Math.sin(LH.t*5));chVeLua(g,LH.k,X+(nong?Math.sin(LH.t*50)*2:0),Y+S*.58,S,LH.t);
 V(1,X,Y,R(LH.r)*2/.65,.6,LH.t*.5);
 g.strokeStyle=tr?'rgba(110,255,170,.42)':'rgba(120,190,255,.36)';g.lineWidth=LH.w*2*132;g.beginPath();g.arc(X,Y,R(LH.c),0,7);g.stroke();vg(LH.c-LH.w,'rgba(225,245,255,.95)',2);vg(LH.c+LH.w,'rgba(225,245,255,.95)',2);
 vg(LH.r,'rgba(20,12,4,.75)',7);vg(LH.r,tr?'#eafff2':'#ffe08a',4);
 if(LH.fx>0){const q=g.createRadialGradient(X,Y,20,X,Y,172);q.addColorStop(0,'rgba(255,50,30,'+LH.fx+')');q.addColorStop(1,'rgba(255,50,30,0)');g.fillStyle=q;g.fillRect(0,0,360,360)}}
{const giu=v=>e=>{if(!LH.on)return;e.preventDefault();e.stopPropagation();LH.giu=v&&!LH.xong?1:0;lhQ('.lhg').classList.toggle('on',!!LH.giu)};lhP.addEventListener('pointerdown',giu(1));for(const n of ['pointerup','pointercancel','pointerleave'])lhP.addEventListener(n,giu(0));window.addEventListener('blur',()=>{LH.giu=0});lhP.addEventListener('contextmenu',e=>e.preventDefault())}
// ===== bảng Chân Hỏa: đổi lửa, nuôi lửa, chỗ tìm =====
const CH_XP=[10,20,35,55],hpP=document.createElement('div');hpP.id='hoaP';hpP.hidden=true;document.body.appendChild(hpP);
const hpAnh=(k,c='')=>'<i class="hoai '+c+'" style="background-image:url('+withVer('assets/fx/chan-hoa.webp')+');background-position-y:'+k*25+'%"></i>',hpS=v=>String(v).replace('.',',');
const hpCong=b=>'Thành đan +'+hpS(b[0])+'% · Thượng +'+hpS(b[1])+'% · Hoàn Mỹ +'+hpS(b[2])+'%';
const hpGia=id=>{if(id==='yeu-dan-2')return 4;const it=ITEMS[id];if(!it||it.cat!=='lieu'||lhEl(it)!=='hoa')return 0;return ({'Nhất Phẩm':1,'Nhị Phẩm':3,'Tam Phẩm':12}[it.grade]||0)*[1,2,4,8][tdTuoi(id)]};
function hpKhung(t,b){hpP.innerHTML='<div class="hpb"><div class="ibar"><span class="ibt">'+t+'</span><button class="ix" data-x="1">✕</button></div><div class="hpn">'+b+'</div></div>';hpP.hidden=false}
function hpMo(){const h=P.hoa;
 if(!h){hpKhung('🔥 Chân Hỏa','<p class="hpt">Ngươi chưa có Chân Hỏa. Không có vẫn luyện được mọi loại đan, có thì dễ thành đan và ra phẩm cao hơn.</p><div class="hpl">'+CHD.map((D,k)=>'<div>'+hpAnh(k)+'<b>'+D.n+'</b><small>'+D.o[0].toUpperCase()+D.o.slice(1)+'</small></div>').join('')+'</div><p class="hpt">Từ Trúc Cơ, linh hồn sẽ tự báo khi có Chân Hỏa hiện thế. Mỗi ngọn chỉ cháy 10 phút.</p>');return}
 const D=CHD[h.k],mx=h.lv>=5,can=CH_XP[h.lv-1],L=INV.filter(o=>hpGia(o.id)>0).sort((a,b)=>(b.id==='yeu-dan-2')-(a.id==='yeu-dan-2')||hpGia(a.id)-hpGia(b.id));
 hpKhung('🔥 '+D.n,'<div class="hpc"><div class="hpq">'+hpAnh(h.k,'to')+'<b>Cấp '+h.lv+'/5</b></div><div class="hpr"><p>Đang có: <b>'+hpCong(CHAN_CB[h.lv-1])+'</b></p><p>'+(mx?'Đã nuôi tới cực hạn của Chân Hỏa.':'Cấp '+(h.lv+1)+': '+hpCong(CHAN_CB[h.lv]))+'</p><p>Kim nhiệt chạy chậm và đều. Lệch xa cũng không nổ lò.</p>'+
  (mx?'':'<div class="hpx"><i style="width:'+Math.min(100,h.xp/can*100)+'%"></i><b>'+h.xp+' / '+can+'</b></div><div class="hpf">'+(L.length?L.map(o=>'<button data-id="'+o.id+'"><img src="'+withVer(ITEMS[o.id].icon)+'" alt=""><em>'+o.n+'</em><small>+'+hpGia(o.id)+'</small></button>').join(''):'<p>Lửa ăn Yêu Đan Nhị Giai và dược liệu hệ Hỏa. Trong nhẫn chưa có món nào.</p>')+'</div>')+'</div></div>')}
function hpAn(id){const h=P.hoa,g=hpGia(id);if(!h||h.lv>=5||!g||!invTake(id,1))return;h.xp+=g;SFX.play('absorb');while(h.lv<5&&h.xp>=CH_XP[h.lv-1]){h.xp-=CH_XP[h.lv-1];h.lv++;SFX.play('perfect');toast(CHD[h.k].n+' lên Cấp '+h.lv)}if(h.lv>=5)h.xp=0;charPanel.refresh();hpMo();chO5()}
function hpDoi(){const a=P.hoa,f=P.hoaF;hpKhung('🔥 Đổi Chân Hỏa?','<div class="hpd"><div>'+hpAnh(a.k,'to')+'<b>'+CHD[a.k].n+'</b><small>Đang có · Cấp '+a.lv+'</small></div><u>→</u><div>'+hpAnh(f.k,'to')+'<b>'+CHD[f.k].n+'</b><small>Ngọn mới · Cấp 1</small></div></div><p class="hpt">Mỗi người chỉ mang một Chân Hỏa. Thu phục được ngọn mới thì ngọn cũ mất'+(a.lv>1?' cùng Cấp '+a.lv+' đã nuôi':'')+'. Thất bại thì ngọn cũ vẫn còn.</p><div class="hpk"><button data-x="1">Thôi</button><button data-go="1">Thu phục</button></div>')}
hpP.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target===hpP)hpP.hidden=true});
hpP.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x)hpP.hidden=true;else if(b.dataset.go){hpP.hidden=true;if(CHN.near&&!CHN.b)chGoi();else toast('Hãy đứng gần ngọn lửa')}else if(b.dataset.id)hpAn(b.dataset.id)});
// ô Chân Hỏa bên trái lò
function chO5(){const b=document.getElementById('alcFire'),h=P.hoa;b.classList.toggle('co',!!h);b.innerHTML=(h?hpAnh(h.k):'')+'<small>'+(h?CHD[h.k].n.replace(' Chân Hỏa','')+' · Cấp '+h.lv:'Chân Hỏa')+'</small>'}
{const _=renderAlc;renderAlc=function(){_();chO5()}}
// ===== quản trị =====
let chTh=-1;function chAdm(){if(CHN.b||LH.on)return 'Đang thu phục rồi';if(!FIGHT())return 'Hãy ra Hoang Dã, Đầm hoặc Mỏ trước';const L=CHD.map((D,k)=>k).filter(k=>CHD[k].s===scene);chTh++;const k=L[chTh%L.length];let p=null;for(let i=0;i<90&&!p;i++){const a=i*.7,x=P.x+Math.cos(a)*(150+i*7),y=P.y+Math.sin(a)*(110+i*5);if(walkOK(x,y,1))p=[x,y]}if(!p)p=chCho(k);if(!p)return 'Không tìm được chỗ';chMoc(k,p);return CHD[k].n+' đã hiện'+(k===1?', chỉ lộ khi triều rút':'')}
