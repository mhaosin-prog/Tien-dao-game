// Kỹ năng Ngự Kiếm Quyết: giữ nút để ngắm (tự ghim quái gần nhất, kéo nút để chỉnh hướng), thả nút để phóng
const SKT=1.2,SK_REL=.8,SK_COST=30,SK_CD=2.5,SK_MUL=1.75,SK_RANGE=440,SK_TURN=7;let skCd=0;let SWD=[],STR=[];P.skill=0;P.sf=0;P.aim=0;P.aiming=0;P.tgt=null;P.manual=0;
const DIRANG={right:0,down:Math.PI/2,left:Math.PI,up:-Math.PI/2};
const angDir=a=>Math.abs(Math.cos(a))>=Math.abs(Math.sin(a))?(Math.cos(a)>0?'right':'left'):(Math.sin(a)>0?'down':'up');
function pickTarget(){
 if(TGT.lock&&TGT.b&&TGT.b.st!=='dead'&&Math.hypot(TGT.b.x-P.x,TGT.b.y-P.y)<SK_RANGE*1.3)return TGT.b;   // ưu tiên mục tiêu đang khoá
 let best=null,bd=SK_RANGE;
 if(FIGHT())for(const b of BOARS){if(b.st==='dead')continue;const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<bd){bd=d;best=b}}
 return best;
}
let SKA={x:0,y:0,m:0};   // hướng kéo trên nút Ngự kiếm (m=1 khi kéo ra khỏi vùng giữa)
function updateAim(){
 // hướng ngắm: kéo nút Ngự kiếm (cảm ứng) hoặc phím hướng (bàn phím); cần di chuyển không ảnh hưởng
 let ax=0,ay=0,man=0;
 if(SKA.m){ax=SKA.x;ay=SKA.y;man=1}
 else{ax=held.right-held.left;ay=held.down-held.up;man=ax||ay?1:0}
 if(man){P.manual=1;P.tgt=null;P.aim=Math.atan2(ay,ax)}   // tự chỉnh hướng, bỏ ghim
 else{P.manual=0;trackTgt(1)}
 P.dir=angDir(P.aim);
}
function trackTgt(pick){
 if(P.manual)return;
 if(pick&&(!P.tgt||P.tgt.st==='dead'||Math.hypot(P.tgt.x-P.x,P.tgt.y-P.y)>SK_RANGE*1.3))P.tgt=pickTarget();
 if(P.tgt&&P.tgt.st!=='dead'){P.aim=Math.atan2(P.tgt.y-50-(P.y-82),P.tgt.x-P.x);P.dir=angDir(P.aim)}
}
// bấm giữ: vào thế ngắm (trừ thể lực); thả ra: phóng kiếm
function skill(){
 if(!started||paused||P.lock||P.atk>0||P.rec>0||P.hurt>0||P.ko>0||P.dash>0||P.skill>0||FD.to||skCd>0)return false;
 if(P.sp<skCost()){floats.push({x:P.x,y:P.y-150,t:.8,s:'Hết thể lực',c:'#ffd27a'});return false}
 setMed(0);P.sp-=skCost();P.spd=.8;P.skill=SKT;P.sf=0;P.hit=0;P.aiming=1;
 P.manual=0;P.tgt=null;P.aim=DIRANG[P.dir];updateAim();
 floats.push({x:P.x,y:P.y-150,t:1,s:P.tgt?'Ghim mục tiêu!':'Ngự Kiếm Quyết!',c:'#9ff0d8'});
 return true;
}
function skillRelease(){
 if(!P.aiming)return;
 P.aiming=0;SKA.m=0;
 if(P.skill<=0)return;
 P.skill=SKT-.6;skCd=SK_CD*(BUFF['van-phap']?.55:BUFF['thong-mach']?.7:1);   // nhảy sang động tác vung kiếm, phóng sau .2 giây
}
function fireSwords(){
 const a=P.aim,c=Math.cos(a),sn=Math.sin(a),px=-sn,py=c;
 for(const o of [-17,17])SWD.push({x:P.x+c*36+px*o,y:P.y-82+sn*30+py*o,ang:a,t:0,life:1,tgt:P.manual?null:P.tgt,hit:new Set()});
}
function updateSwords(dt){
 for(const s of SWD){
  s.t+=dt;
  const T=s.tgt;
  if(T&&T.st!=='dead'){ // bay đuổi theo mục tiêu đã ghim
   const want=Math.atan2(T.y-50-s.y,T.x-s.x);let d=want-s.ang;d=Math.atan2(Math.sin(d),Math.cos(d));
   const m=SK_TURN*dt;s.ang+=Math.max(-m,Math.min(m,d));
  }
  s.x+=Math.cos(s.ang)*580*dt;s.y+=Math.sin(s.ang)*580*dt;
  if(Math.random()<dt*50)STR.push({x:s.x-Math.cos(s.ang)*18+(Math.random()-.5)*8,y:s.y-Math.sin(s.ang)*18+(Math.random()-.5)*8,t:.35,m:.35});
  if(FIGHT())for(const b of BOARS){
   if(b.st==='dead'||s.hit.has(b))continue;
   if(Math.hypot(s.x-b.x,(s.y-(b.y-50*(b.boss?2:1)))*1.1)<62+(b.boss?40:0)){s.hit.add(b);B=b;const r=rollDmg(SK_MUL,1);hitBoar(r.d,{kb:18,stop:.03,stun:.1,crit:r.crit});for(let i=0;i<6;i++)STR.push({x:s.x+(Math.random()-.5)*20,y:s.y+(Math.random()-.5)*20,t:.45,m:.45})}
  }
 }
 for(let i=SWD.length-1;i>=0;i--)if(SWD[i].t>=SWD[i].life)SWD.splice(i,1);
 for(const q of STR)q.t-=dt;
 while(STR.length&&STR[0].t<=0)STR.shift();
}
function drawSwords(){
 ctx.save();
 const e=SKT-P.skill;
 if(P.skill>0&&e<SK_REL){const at=P.t; // vòng linh khí + tia ngắm + khung ghim
  const pu=.5+.5*Math.sin(at*18);
  ctx.strokeStyle='rgba(159,240,216,'+(.4+.35*pu)+')';ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(P.x,P.y-2,44+8*pu,14+3*pu,0,0,7);ctx.stroke();
  ctx.beginPath();ctx.ellipse(P.x,P.y-2,62-8*pu,20-3*pu,0,0,7);ctx.stroke();
  const ox=P.x,oy=P.y-82,c=Math.cos(P.aim),sn=Math.sin(P.aim);
  const len=P.tgt?Math.min(SK_RANGE,Math.hypot(P.tgt.x-ox,P.tgt.y-50-oy)):240;
  ctx.setLineDash([10,8]);ctx.lineDashOffset=-at*60;ctx.lineWidth=2.5;ctx.strokeStyle='rgba(159,240,216,.75)';
  ctx.beginPath();ctx.moveTo(ox+c*50,oy+sn*50);ctx.lineTo(ox+c*len,oy+sn*len);ctx.stroke();ctx.setLineDash([]);
  const hx=ox+c*(len+6),hy=oy+sn*(len+6);ctx.fillStyle='rgba(159,240,216,.9)';
  ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(hx-c*12-sn*7,hy-sn*12+c*7);ctx.lineTo(hx-c*12+sn*7,hy-sn*12-c*7);ctx.closePath();ctx.fill();
  if(P.tgt){const T=P.tgt,r=34+3*Math.sin(at*14),cx=T.x,cy=T.y-46;
   ctx.strokeStyle='rgba(255,120,110,.95)';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(cx,cy,r,r*.8,0,0,7);ctx.stroke();
   for(let k=0;k<4;k++){const g=at*3+k*Math.PI/2;ctx.beginPath();ctx.moveTo(cx+Math.cos(g)*(r-6),cy+Math.sin(g)*(r-6)*.8);ctx.lineTo(cx+Math.cos(g)*(r+8),cy+Math.sin(g)*(r+8)*.8);ctx.stroke()}}
 }
 ctx.globalCompositeOperation='lighter';
 for(const q of STR){ctx.fillStyle='rgba(159,240,216,'+(q.t/q.m*.7)+')';const r=2+q.t/q.m*4;ctx.fillRect(Math.round(q.x-r/2),Math.round(q.y-r/2),r,r)}
 ctx.globalCompositeOperation='source-over';
 for(const s of SWD){
  const fade=Math.min(1,(s.life-s.t)/.15);
  ctx.save();ctx.globalAlpha=fade;ctx.translate(s.x,s.y);ctx.rotate(s.ang);
  ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(127,200,180,.3)';ctx.beginPath();ctx.ellipse(4,0,46,12,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(159,240,216,.25)';ctx.beginPath();ctx.ellipse(10,0,64,5,0,0,7);ctx.fill();
  ctx.globalCompositeOperation='source-over';
  ctx.fillStyle='#bfeee0';ctx.strokeStyle='#14242a';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(-14,-4);ctx.lineTo(26,-4);ctx.lineTo(40,0);ctx.lineTo(26,4);ctx.lineTo(-14,4);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff';ctx.fillRect(-12,-1.2,38,2.4);
  ctx.fillStyle='#5fa896';ctx.fillRect(-18,-8,5,16);
  ctx.fillStyle='#3d7468';ctx.fillRect(-31,-2.5,13,5);
  ctx.fillStyle='#9ff0d8';ctx.fillRect(-35,-3.5,5,7);
  ctx.restore();
 }
 ctx.restore();
}
