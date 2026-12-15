// Nhân vật: hành động, vẽ sprite, nhận sát thương
function setMed(v){P.med=v?1:0;medBtn.classList.toggle('on',!!v)}
function toggleMed(){if(!started)return;if(P.med)setMed(0);else if(P.skill<=0&&P.atk<=0&&P.hurt<=0&&P.ko<=0&&P.dash<=0)setMed(1)}
// Đánh: tay không / thương 1 đòn; vũ khí có combo (kiếm) đánh liên hoàn 3 đòn, bấm tiếp trong lúc hoặc ngay sau đòn trước
P.atkT=.5;P.cs=-1;P.cq=0;P.cwin=0;P.hitSet=new Set();
const curCombo=()=>P.weapon&&P.weapon.combo?P.weapon.combo[P.cs]:null;
function startAtk(step){
 setMed(0);P.hit=0;P.hitSet.clear();P.cq=0;
 const C=P.weapon&&P.weapon.combo;
 if(C){P.cs=step;P.atkT=C[step].t;if(C[step].name)floats.push({x:P.x,y:P.y-150,t:.7,s:C[step].name,c:'#9ff0d8'})}else{P.cs=-1;P.atkT=ATKT}
 P.atk=P.atkT;
}
function attack(){
 if(paused||P.skill>0||P.hurt>0||P.ko>0||P.dash>0)return;
 const C=P.weapon&&P.weapon.combo;
 if(P.atk>0){if(C&&P.cs<C.length-1&&1-P.atk/P.atkT>.4)P.cq=1;return}   // xếp hàng đòn kế
 startAtk(C&&P.cwin>0&&P.cs<C.length-1?P.cs+1:0);
}
function updateAtk(dt){
 if(P.cwin>0)P.cwin-=dt;
 if(P.atk<=0)return;
 const C=curCombo();
 if(C&&C.step){const e=1-P.atk/P.atkT;if(e>C.step[0]&&e<C.step[1]){   // đòn cuối lao tới
  const v=V[P.dir],m=C.step[2]/(C.step[1]-C.step[0])/P.atkT*dt,ox=P.x,oy=P.y;P.x+=v[0]*m;P.y+=v[1]*m;resolve(P,ox,oy,0);clampP()}}
 P.atk-=dt;
 if(P.atk<=0){P.atk=0;if(P.cq&&P.weapon&&P.weapon.combo)startAtk(P.cs+1);else{P.cwin=P.cs>=0?.45:0}}
}
function atkFrame(){
 const e=Math.min(.999,1-P.atk/P.atkT),C=curCombo();
 return C?C.fr[Math.floor(e*C.fr.length)]:Math.min(3,Math.floor(e*4));
}
// vệt kiếm khí của từng đòn (vẽ trên nền, quanh nhân vật)
function drawComboFx(px,py){
 const C=curCombo();if(!C||P.atk<=0||!(C.fx||C.line))return;
 const e0=1-P.atk/P.atkT;
 if(C.line){   // vệt đâm thẳng của thương
  const k=Math.max(0,Math.min(1,(e0-.3)/.35));if(k<=0)return;
  const [L,w]=C.line,a=DIRANG[P.dir],c=Math.cos(a),s=Math.sin(a),fade=e0>.75?Math.max(0,1-(e0-.75)/.25):1;
  const x0=px+c*30,y0=py-58+s*18,x1=x0+c*L*k,y1=y0+s*L*k*.75;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(let i=0;i<3;i++){ctx.strokeStyle='rgba(159,240,216,'+(.2+.27*i)*fade+')';ctx.lineWidth=w*(1-i*.32);ctx.beginPath();ctx.moveTo(x0+c*L*k*.25*i,y0+s*L*k*.19*i);ctx.lineTo(x1,y1);ctx.stroke()}
  ctx.fillStyle='rgba(230,255,248,'+.9*fade+')';ctx.beginPath();ctx.arc(x1,y1,w*.45,0,7);ctx.fill();
  ctx.restore();return;
 }
 const e=e0,[s0,s1,R,w]=C.fx,k=Math.max(0,Math.min(1,(e-.2)/.55));if(k<=0)return;
 const a0=DIRANG[P.dir],cx=px,cy=py-58,from=a0+s0,to=a0+s0+(s1-s0)*k,fade=e>.75?Math.max(0,1-(e-.75)/.25):1;
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 for(let i=0;i<3;i++){ctx.strokeStyle='rgba(159,240,216,'+(.22+.25*i)*fade+')';ctx.lineWidth=w*(1-i*.3);
  ctx.beginPath();ctx.ellipse(cx,cy,R-i*3,(R-i*3)*.62,0,Math.min(from,to),Math.max(from,to));ctx.stroke()}
 ctx.restore();
}
function dash(){
 if(paused||P.skill>0||P.atk>0||P.hurt>0||P.ko>0||P.dash>0||FD.to)return;
 if(P.sp<DASH_COST){floats.push({x:P.x,y:P.y-150,t:.8,s:'Hết thể lực',c:'#ffd27a'});return}
 setMed(0);P.sp-=DASH_COST;P.spd=.8;P.dash=DASH_T;
}
const ATKT=.5;
function sprite(x,y,flip,bob,sx,sy){
 const A=P.atk>0,row=P.dir==='down'?0:P.dir==='up'?1:2;
 let src,f,w,cw;
 if(P.ko>0){const e=KO_T-P.ko;f=e<.5?0:e<.9?1:e<2.4?2:e<2.8?1:0;src=koImg;cw=KCW}
 else if(P.med){f=Math.floor(P.t*2.5)%4;src=medImg;cw=CW}
 else if(P.hurt>0){f=P.hurt>.22?0:1;src=hurtImg;cw=HCW}
 else if(P.skill>0){const e=SKT-P.skill;f=e<.6?0:e<.8?1:e<1?2:3;src=skillImg;cw=SCW}
  else if(P.dash>0){const e=DASH_T-P.dash;f=e<.08?0:e<.2?1:e<.32?2:3;src=dashImg;cw=DCW}
 else if(A){f=atkFrame();if(P.weapon){src=P.weapon.img;cw=P.weapon.cw}else{src=atkImg;cw=ACW}}
 else if(P.moving&&P.run){f=Math.floor(P.t*12)%4;const R=P.weapon&&P.weapon.run;src=R?R[0]:runImg;cw=R?R[1]:RCW}
 else{f=Math.floor(P.t*(P.moving?8:3.5))%4;const S=P.weapon&&(P.moving?P.weapon.walk:P.weapon.idle);src=S?S[0]:P.moving?walk:img;cw=S?S[1]:CW}
 w=cw*SH/CH;
 ctx.save();ctx.translate(x,y);
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,-2,28,7,0,0,7);ctx.fill();
 if(flip)ctx.scale(-1,1);
 ctx.translate(0,bob);ctx.scale(sx,sy);
 ctx.drawImage(src,f*cw,row*CH,cw,CH,-w/2,-SH,w,SH);
 ctx.restore();
}
function addExp(n){P.exp+=n;while(P.exp>=100){P.exp-=100;P.lv++;floats.push({x:P.x,y:P.y-150,t:1.4,s:'Đột phá! Tầng '+P.lv,c:'#9ff0d8'})}}
function hurtPlayer(dmg,sx,sy){
 if(P.hurt>0||P.ko>0)return;
 const n=Math.hypot(P.x-sx,P.y-sy)||1;P.kx=(P.x-sx)/n;P.ky=(P.y-sy)/n;
 P.hurt=.55;P.atk=0;P.cq=0;P.cwin=0;P.dash=0;P.skill=0;setMed(0);P.hp=Math.max(0,P.hp-dmg);
 floats.push({x:P.x,y:P.y-140,t:.8,s:'-'+dmg,c:'#ff7a7a'});
 if(P.hp<=0){P.ko=KO_T;P.hurt=0;P.atk=0;P.dash=0;P.skill=0;floats.push({x:P.x,y:P.y-150,t:1.5,s:'Gục ngã!',c:'#ff7a7a'})}
}
