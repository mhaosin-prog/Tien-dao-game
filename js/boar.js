// Heo rừng yêu thú: AI, nhận đòn, vẽ
function hitBoar(dmg){
 B.hp=Math.max(0,B.hp-dmg);B.fl=.18;
 const n=Math.hypot(B.x-P.x,B.y-P.y)||1;B.kx=(B.x-P.x)/n;B.ky=(B.y-P.y)/n;B.kb=.15;
 floats.push({x:B.x,y:B.y-BSH-12,t:.8,s:'-'+dmg});
 if(B.hp<=0){B.st='dead';B.ft=0;addExp(40);floats.push({x:B.x,y:B.y-BSH-26,t:1.4,s:'+40 tu vi',c:'#9ff0d8'});return}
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
   if(along>0&&along<L&&side<46){P.hitSet.add(B);hitBoar(C.dmg+W.atk)}return}
  if(Math.hypot(cx-B.x,cy-(B.y-30))<C.rad){P.hitSet.add(B);hitBoar(C.dmg+W.atk)}
  return;
 }
 const f=Math.floor((1-P.atk/P.atkT)*4),v=V[P.dir];
 if((f!==1&&f!==2)||P.hit>=f)return;
 const W=P.weapon;   // cầm kiếm: tầm với xa hơn và mạnh hơn tay không
 const cx=P.x+v[0]*(f===2?(W?W.reach2:72):(W?W.reach1:55)),cy=P.y-45+v[1]*40;
 if(Math.hypot(cx-B.x,cy-(B.y-30))<(f===2?85:72)){P.hit=f;hitBoar((f===2?16:8)+(W?W.atk:0))}
}
function boarDir(dx,dy){return Math.abs(dx)>=Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')}
function updateBoar(dt){
 B.t+=dt;if(B.fl>0)B.fl-=dt;if(B.cd>0)B.cd-=dt;
 const step=(dx,dy)=>{const ox=B.x,oy=B.y;B.x+=dx;B.y+=dy;resolve(B,ox,oy,1)};
 if(B.st==='dead'){B.ft+=dt;if(B.ft>6){B.hp=B.max;B.st='idle';B.tm=1.5;B.dir='down';for(let i=0;i<40;i++){B.x=BR.x0+60+Math.random()*(BR.x1-BR.x0-120);B.y=BR.y0+40+Math.random()*(BR.y1-BR.y0-80);if(walkOK(B.x,B.y,1)&&Math.hypot(B.x-P.x,B.y-P.y)>300)break}}return}
 if(B.kb>0){B.kb-=dt;step(B.kx*80*dt,B.ky*80*dt)}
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
 const aggro=P.ko<=0&&d<150;
 if(B.st==='idle'){B.tm-=dt;if(aggro){B.st='chase';B.dir=boarDir(dx,dy);floats.push({x:B.x,y:B.y-BSH-12,t:.7,s:'!',c:'#ff6a6a'})}
  else if(B.tm<=0){B.st='move';B.tm=1.2+Math.random()*1.2;const a=Math.random()*6.28;B.wx=Math.cos(a);B.wy=Math.sin(a);B.dir=boarDir(B.wx,B.wy)}}
 else if(B.st==='move'){B.tm-=dt;mv(B.wx,B.wy,38);
  if(aggro){B.st='chase';floats.push({x:B.x,y:B.y-BSH-12,t:.7,s:'!',c:'#ff6a6a'})}
  else if(B.tm<=0){B.st='idle';B.tm=1+Math.random()*1.5}}
 else if(B.st==='chase'){
  if(P.ko>0||d>260){B.st='idle';B.tm=1.5;return}
  B.dir=boarDir(dx,dy);
  if(d<66&&B.cd<=0){B.st='atk';B.at=.6;B.hit=0}else mv(dx,dy,92)}
 else if(B.st==='atk'){
  B.at-=dt;const f=Math.min(3,Math.floor((1-B.at/.6)*4));
  if(f>=1&&f<=2)mv(dx,dy,60);
  if(f===2&&!B.hit){B.hit=1;if(Math.hypot(P.x-B.x,(P.y-B.y)*1.2)<88)hurtPlayer(12,B.x,B.y);else floats.push({x:B.x,y:B.y-BSH-12,t:.6,s:'Hụt',c:'#bfeee0'})}
  if(B.at<=0){B.st='chase';B.cd=.9}}
}
function drawBoar(){
 const row=B.dir==='down'?0:B.dir==='up'?1:2;
 let f;
 if(B.st==='dead')f=B.ft<.35?0:B.ft<.8?1:2;
 else if(B.st==='atk')f=Math.min(3,Math.floor((1-B.at/.6)*4));
 else f=Math.floor(B.t*({idle:3,move:6,chase:10,fear:11})[B.st])%4;
 const sy=(SI[B.st]*3+row)*BH,sx=f*BC;
 ctx.save();ctx.translate(B.x+(B.fl>0?Math.sin(B.fl*90)*2:0),B.y);
 if(B.st==='dead'&&B.ft>4.5)ctx.globalAlpha=Math.max(0,1-(B.ft-4.5)/1.5);
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,-2,36,8,0,0,7);ctx.fill();
 if(B.dir==='left')ctx.scale(-1,1);
 ctx.drawImage(boarImg,sx,sy,BC,BH,-BW/2,-BSH,BW,BSH);
 if(B.fl>0){ctx.globalAlpha=.55;ctx.globalCompositeOperation='lighter';ctx.drawImage(boarImg,sx,sy,BC,BH,-BW/2,-BSH,BW,BSH)}
 ctx.restore();
 if(B.st!=='dead'){
  ctx.fillStyle='#e6f2ef';ctx.fillRect(B.x-22,B.y-BSH-8,44,5);
  ctx.fillStyle=B.st==='fear'?'#e6b84a':'#d65a5a';ctx.fillRect(B.x-22,B.y-BSH-8,44*B.hp/B.max,5)}
}
