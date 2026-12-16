// Heo rừng yêu thú: AI, nhận đòn, vẽ
const TELE_T=.5,BATK_T=.55;   // báo trước (dừng, cào chân, nháy đỏ) rồi húc theo hướng đã khoá
const nearP=()=>Math.hypot(B.x-P.x,B.y-P.y)<520;
// o: kb quãng đẩy lùi (điểm ảnh), stop khựng hình (giây), stun choáng (giây), heavy đòn nặng (cắt được đòn húc)
function hitBoar(dmg,o={}){
 trainHit();   // luyện Tấn Công: đủ số đòn trúng thì +1
 const kb=o.kb||18,heavy=!!o.heavy,busy=B.st==='tele'||B.st==='atk';
 B.hp=Math.max(0,B.hp-dmg);B.fl=.13;
 // hất lùi theo hướng chém, pha một phần hướng từ người chơi tới quái
 const v=V[P.dir],n=Math.hypot(B.x-P.x,B.y-P.y)||1;
 let kx=v[0]*.7+(B.x-P.x)/n*.3,ky=v[1]*.7+(B.y-P.y)/n*.3;const m=Math.hypot(kx,ky)||1;B.kx=kx/m;B.ky=ky/m;
 B.kb=B.kb0=heavy?.22:.16;B.kbv=2*kb/B.kb0*(busy&&!heavy?.3:1);   // tốc độ giảm dần về 0 nên đi được đúng kb điểm ảnh; đang húc thì đòn nhẹ chỉ đẩy được một chút
 floats.push({x:B.x,y:B.y-BSH-12,t:o.crit?1:.8,s:'-'+dmg,c:o.crit?'#ff9a3c':undefined,big:o.crit?1:0});   // chí mạng: số to, màu cam
 dust(B.x,B.y-2,heavy?5:3,B.kx*60,0,50);grass(B.x,B.y,heavy?5:3,B.kx*80);
 if(B.hp<=0){
  spawnDrops(B.x,B.y);B.st='dead';B.ft=0;B.fallen=0;B.stun=0;B.kb=B.kb0=.32;B.kbv=2*kb*1.6/B.kb0;
  hitStop(.12);shake(4,.22);SFX.play('kill');return}
 hitStop((o.stop||.045)+(o.crit?.03:0));if(heavy)shake(3,.15);SFX.play(heavy?'hitH':'hit');
 if(heavy&&busy){B.st='chase';B.cd=.9}            // đòn nặng cắt ngang đòn húc
 if(heavy||!busy)B.stun=Math.max(B.stun||0,o.stun||.12,B.kb0);   // choáng ít nhất hết quãng bị đẩy
 if(B.hp<=B.max*.3&&B.st!=='fear'){B.st='fear';B.at=0;floats.push({x:B.x,y:B.y-BSH-26,t:1,s:'Bỏ chạy!',c:'#ffd27a'})}
 else if(B.st==='idle'||B.st==='move'){B.st='chase';floats.push({x:B.x,y:B.y-BSH-26,t:.7,s:'!',c:'#ff6a6a'})}
}
function slash(){for(const b of BOARS){B=b;slash1()}}
function slash1(){
 if(scene!=='wild'||P.atk<=0||B.st==='dead')return;
 const C=curCombo();
 if(C){   // đòn combo: trúng mọi con trong tầm, mỗi con một lần mỗi đòn
  const e=1-P.atk/P.atkT;if(e<C.hit[0]||e>C.hit[1]||P.hitSet.has(B))return;
  const v=V[P.dir],W=P.weapon,cx=P.x+v[0]*C.reach,cy=P.y-45+v[1]*40;
  if(C.thrust){   // đâm: trúng mọi con nằm trên đường đâm
   const L=C.reach+20,dx=B.x-P.x,dy=(B.y-30)-(P.y-45),along=dx*v[0]+dy*v[1],side=Math.abs(dx*v[1]-dy*v[0]);
   if(along>0&&along<L&&side<46){P.hitSet.add(B);const r=rollDmg(C.mul);hitBoar(r.d,Object.assign({crit:r.crit},C))}return}
  if(Math.hypot(cx-B.x,cy-(B.y-30))<C.rad){P.hitSet.add(B);const r=rollDmg(C.mul);hitBoar(r.d,Object.assign({crit:r.crit},C))}
  return;
 }
 const f=Math.floor((1-P.atk/P.atkT)*4),v=V[P.dir];
 if((f!==1&&f!==2)||P.hit>=f)return;
 const cx=P.x+v[0]*(f===2?72:55),cy=P.y-45+v[1]*40;
 if(Math.hypot(cx-B.x,cy-(B.y-30))<(f===2?85:72)){P.hit=f;P.hitSet.add(B);const r=rollDmg(f===2?2:1);hitBoar(r.d,{kb:f===2?28:16,stop:f===2?.06:.04,stun:.12,crit:r.crit})}
}
function boarDir(dx,dy){return Math.abs(dx)>=Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')}
function updateBoar(dt){
 B.t+=dt;if(B.fl>0)B.fl-=dt;if(B.cd>0)B.cd-=dt;if(B.fin>0)B.fin-=dt;
 const step=(dx,dy)=>{const ox=B.x,oy=B.y;B.x+=dx;B.y+=dy;resolve(B,ox,oy,1)};
 if(B.kb>0){B.kb-=dt;const s=B.kbv*Math.max(0,B.kb/B.kb0);step(B.kx*s*dt,B.ky*s*dt);if(Math.random()<dt*28)dust(B.x,B.y-2,1,0,0,20,.8)}   // trượt lùi, cày bụi
 if(B.st==='dead'){
  B.ft+=dt;
  if(!B.fallen&&B.ft>=.5){B.fallen=1;dust(B.x,B.y-2,10,0,0,90,1.3);grass(B.x,B.y,6,0,120);if(nearP())SFX.play('fall')}   // đổ xuống đất
  if(B.ft>6){B.hp=B.max;B.st='idle';B.tm=1.5;B.dir='down';B.fin=.6;B.kb=0;B.stun=0;
   for(let i=0;i<40;i++){B.x=BR.x0+60+Math.random()*(BR.x1-BR.x0-120);B.y=BR.y0+40+Math.random()*(BR.y1-BR.y0-80);if(walkOK(B.x,B.y,1)&&Math.hypot(B.x-P.x,B.y-P.y)>300)break}}
  return}
 if(B.stun>0){B.stun-=dt;return}   // choáng: đứng khựng
 const dx=P.x-B.x,dy=P.y-B.y,d=Math.hypot(dx,dy*1.2);
 const mv=(vx,vy,sp)=>{const n=Math.hypot(vx,vy)||1;step(vx/n*sp*dt,vy/n*sp*dt)};
 if(B.st==='fear'){
  B.hp=Math.min(B.max,B.hp+2.5*dt);
  if(d<230){
   let ax=-dx,ay=-dy;const sx=B.x<(BR.x0+BR.x1)/2?1:-1,sy=B.y<(BR.y0+BR.y1)/2?1:-1;
   if(B.x<BR.x0+104||B.x>BR.x1-104)ay+=sy*Math.abs(ax||1)*1.5;
   if(B.y<BR.y0+39||B.y>BR.y1-39)ax+=sx*Math.abs(ay||1)*1.5;
   B.dir=boarDir(ax,ay);mv(ax,ay,115);
   if(d<48&&B.cd<=0){B.cd=1.2;hurtPlayer(6,B.x,B.y)}
  }
  if(B.hp>=B.max*.6){B.st='idle';B.tm=1}
  return}
 const aggro=P.ko<=0&&d<150&&!BUFF['an-tuc'];   // Ẩn Tức Đan: không chủ động lao vào
 if(B.st==='idle'){B.tm-=dt;if(aggro){B.st='chase';B.dir=boarDir(dx,dy);floats.push({x:B.x,y:B.y-BSH-12,t:.7,s:'!',c:'#ff6a6a'})}
  else if(B.tm<=0){B.st='move';B.tm=1.2+Math.random()*1.2;const a=Math.random()*6.28;B.wx=Math.cos(a);B.wy=Math.sin(a);B.dir=boarDir(B.wx,B.wy)}}
 else if(B.st==='move'){B.tm-=dt;mv(B.wx,B.wy,38);
  if(aggro){B.st='chase';floats.push({x:B.x,y:B.y-BSH-12,t:.7,s:'!',c:'#ff6a6a'})}
  else if(B.tm<=0){B.st='idle';B.tm=1+Math.random()*1.5}}
 else if(B.st==='chase'){
  if(P.ko>0||d>260){B.st='idle';B.tm=1.5;return}
  B.dir=boarDir(dx,dy);
  if(d<110&&B.cd<=0){B.st='tele';B.tt=TELE_T;const n=Math.hypot(dx,dy)||1;B.cx=dx/n;B.cy=dy/n;if(nearP())SFX.play('grunt')}
  else mv(dx,dy,92)}
 else if(B.st==='tele'){   // báo trước: đứng lại cào chân, nháy đỏ; 0,15 giây cuối khoá hướng húc
  B.tt-=dt;
  if(B.tt>.15){const n=Math.hypot(dx,dy)||1;B.cx=dx/n;B.cy=dy/n;B.dir=boarDir(dx,dy)}
  if(Math.random()<dt*9)dust(B.x-B.cx*30,B.y-2,1,-B.cx*40,0,25,.8);
  if(B.tt<=0){B.st='atk';B.at=BATK_T;B.hit=0;if(nearP())SFX.play('snort')}}
 else if(B.st==='atk'){   // húc thẳng theo hướng đã khoá: né sang bên hoặc Phóng xuyên qua để tránh
  B.at-=dt;const k=1-B.at/BATK_T;
  if(k<.55){const sp=330*(1-k/.55*.75);step(B.cx*sp*dt,B.cy*sp*dt);if(Math.random()<dt*30)dust(B.x-B.cx*26,B.y-2,1,-B.cx*50,0,30)}
  if(!B.hit&&k>.08&&k<.6&&Math.hypot(P.x-B.x,(P.y-B.y)*1.2)<62){B.hit=1;hurtPlayer(12,B.x,B.y)}
  if(B.at<=0){B.st='chase';B.cd=1.1+Math.random()*.5;if(!B.hit)floats.push({x:B.x,y:B.y-BSH-12,t:.6,s:'Hụt',c:'#bfeee0'})}}
}
// vẽ một khung của sheet đã phủ một màu (nháy trắng khi trúng đòn, nháy đỏ khi báo trước)
const TC=document.createElement('canvas');TC.width=BC;TC.height=BH;const tcx=TC.getContext('2d');
function tinted(sx,sy,col){tcx.globalCompositeOperation='source-over';tcx.clearRect(0,0,BC,BH);tcx.drawImage(boarImg,sx,sy,BC,BH,0,0,BC,BH);
 tcx.globalCompositeOperation='source-atop';tcx.fillStyle=col;tcx.fillRect(0,0,BC,BH);return TC}
function drawBoar(){
 const row=B.dir==='down'?0:B.dir==='up'?1:2;
 let f,grp=B.st,ox=0,oy=0,al=1;
 if(B.st==='dead'){if(B.ft>3.3)return;f=B.ft<.22?0:B.ft<.5?1:2;if(B.ft>2.3){const k=B.ft-2.3;al=Math.max(0,1-k);oy=k*6}}   // nằm một lúc rồi chìm, mờ dần
 else if(B.st==='tele'){grp='atk';f=0;ox=Math.sin(B.t*42)*1.6}
 else if(B.st==='atk'){const k=1-B.at/BATK_T;f=k<.3?1:k<.6?2:3}
 else f=Math.floor(B.t*({idle:3,move:6,chase:10,fear:11})[B.st])%4;
 if(B.fin>0)al=Math.min(al,1-B.fin/.6);   // hiện dần khi xuất hiện lại
 const sy=(SI[grp]*3+row)*BH,sx=f*BC;
 ctx.save();ctx.translate(B.x+ox,B.y+oy);ctx.globalAlpha=al;
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,-2,36,8,0,0,7);ctx.fill();
 if(B.dir==='left')ctx.scale(-1,1);
 ctx.drawImage(boarImg,sx,sy,BC,BH,-BW/2,-BSH,BW,BSH);
 if(B.fl>0){ctx.globalAlpha=al*Math.min(1,B.fl/.1)*.85;ctx.drawImage(tinted(sx,sy,'#fff'),0,0,BC,BH,-BW/2,-BSH,BW,BSH)}
 else if(B.st==='tele'){ctx.globalAlpha=al*(.2+.35*(.5+.5*Math.sin(B.t*26)));ctx.drawImage(tinted(sx,sy,'#ff3b2f'),0,0,BC,BH,-BW/2,-BSH,BW,BSH)}
 ctx.restore();
 if(B.st!=='dead'&&al>.5){
  ctx.fillStyle='#e6f2ef';ctx.fillRect(B.x-22,B.y-BSH-8,44,5);
  ctx.fillStyle=B.st==='fear'?'#e6b84a':'#d65a5a';ctx.fillRect(B.x-22,B.y-BSH-8,44*B.hp/B.max,5)}
}
