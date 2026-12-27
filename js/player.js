// Nhân vật: hành động, vẽ sprite, nhận sát thương
function setMed(v){P.med=v?1:0;medBtn.classList.toggle('on',!!v)}
function toggleMed(){if(!started||P.lock)return;if(P.med)setMed(0);else if(!P.ks&&P.skill<=0&&P.atk<=0&&P.rec<=0&&P.hurt<=0&&P.ko<=0&&P.dash<=0)setMed(1)}
// Đánh: tay không / thương 1 đòn; vũ khí có combo (kiếm) đánh liên hoàn 3 đòn, bấm tiếp trong lúc hoặc ngay sau đòn trước
P.atkT=.5;P.cs=-1;P.cq=0;P.cwin=0;P.agap=0;P.atkHeld=0;P.rec=0;P.sw=0;P.pdg=0;P.stepF=-1;P.hitSet=new Set();
// Tay không: đấm trái → đấm phải → đá quét ngang (khung hình: xem fistImg)
const FIST={pitch:1.2,rec:.2,missRec:.2,gap:.16,combo:[
 {t:.28,fr:[0,1,1,1],hit:[.25,.8],mul:.8,reach:58,rad:74,lunge:7,kb:14,stop:.035,stun:.1},
 {t:.28,fr:[2,3,3,3],hit:[.25,.8],mul:.9,reach:62,rad:74,lunge:9,kb:16,stop:.035,stun:.1},
 {t:.44,fr:[4,5,5,5,4],hit:[.22,.8],mul:1.5,reach:74,rad:88,lunge:12,kb:42,stop:.07,stun:.3,heavy:1}]};
const wpnC=()=>P.weapon||FIST;
const curCombo=()=>{const W=wpnC();return W.combo?W.combo[P.cs]||null:null};
function startAtk(step){
 setMed(0);P.hit=0;P.hitSet.clear();P.cq=0;P.sw=0;
 const C=wpnC().combo;
 if(C){P.cs=step;P.atkT=C[step].t}else{P.cs=-1;P.atkT=ATKT}
 P.atk=P.atkT;
}
function attack(){
 if(paused||P.lock||P.hvS||P.nhG>0||P.hgL||P.hgG||P.ks||P.skill>0||P.hurt>0||P.ko>0||P.dash>0||P.rec>0)return;
 const C=wpnC().combo;
 if(P.atk>0){if(C&&P.cs<C.length-1&&1-P.atk/P.atkT>.4)P.cq=1;return}   // xếp hàng đòn kế
 startAtk(C&&P.cwin>0&&P.cs<C.length-1?P.cs+1:0);
}
function updateAtk(dt){
 if(P.cwin>0)P.cwin-=dt;
 if(P.rec>0){P.rec-=dt;if(P.rec>0)return;P.rec=0;if(P.atkHeld)P.agap=.06}   // đang hồi sau đòn cuối: chưa làm gì được
 if(P.agap>0){P.agap-=dt;if(P.agap<=0&&P.atkHeld&&P.atk<=0)attack()}   // giữ nút: hết chuỗi nghỉ chút rồi đánh lại
 if(P.atk<=0)return;
 P.atk-=dt;
 const W=wpnC(),CC=curCombo(),e=1-Math.max(0,P.atk)/P.atkT;
 if(!P.sw&&e>=Math.max(0,(CC?CC.hit[0]:.25)-.15)){P.sw=1;   // tiếng vung gió + bụi dưới chân khi ra đòn
  SFX.play('swing',W?W.pitch*(1+P.cs*.06):1.15);const v=V[P.dir];dust(P.x-v[0]*8,P.y-2,2,v[0]*50,0,30,.8)}
 if(P.atk<=0){P.atk=0;const C=W&&W.combo;
  if(C&&P.cs===C.length-1){P.rec=W.rec+(P.hitSet.size?0:W.missRec);P.cwin=0;return}   // đòn cuối: hồi lâu, đánh hụt càng hở
  if(C&&(P.cq||P.atkHeld))startAtk(P.cs+1);   // bấm tiếp hoặc giữ nút: ra đòn kế trong chuỗi
  else{P.cwin=C?.45:0;if(P.atkHeld)P.agap=C?W.gap:.08}}
}
function atkFrame(){
 const e=Math.min(.999,1-P.atk/P.atkT),C=curCombo();
 return C?C.fr[Math.floor(e*C.fr.length)]:Math.min(3,Math.floor(e*4));
}
const dashBusy=()=>P.ks||P.skill>0||P.atk>0||P.rec>0||P.hurt>0||P.ko>0||P.dash>0;
// a: góc phóng tự do (radian); bỏ trống = theo cần điều khiển, không thì hướng đang nhìn
function dash(a){
 if(paused||P.lock||FD.to||dashBusy())return;
 if(P.lv>12&&P.dcd>0)return;
 if(P.sp<dashCost()){floats.push({x:P.x,y:P.y-150,t:.8,s:'Hết thể lực',c:'#ffd27a'});return}
 if(a===undefined){const vx=held.right-held.left+joy.x,vy=held.down-held.up+joy.y;a=vx||vy?Math.atan2(vy,vx):DIRANG[P.dir]}
 dashTurn(a);setMed(0);P.sp-=dashCost();P.dcd=.9*dashHeSo();if(typeof tpOn==='function'){tpOn('phong-hanh','dash',4);P.pdNext=tpVM('phong-hanh')?1:0}if(typeof gearSet==='function')P.lbNext=gearSet('lang')>=4?1:0;P.spd=.8;P.dash=DASH_T;P.pdg=0;
 dust(P.x,P.y-2,6,-Math.cos(a)*70,-Math.sin(a)*20,60);SFX.play('dash');
}
function dashTurn(a){P.da=a;P.dir=D8[(Math.round(a/(Math.PI/4))+8)%8]}   // thân quay về hướng gần nhất trong 8 hướng, còn đường phóng theo đúng góc
// Phóng có khoảnh khắc bất tử: từ 0,03 tới 0,36 giây đầu không bị trúng đòn
function dashInv(){if(P.dash<=0)return false;const e=DASH_T-P.dash;return e>=.03&&e<.36}
function perfectDodge(){   // né đúng lúc đòn đánh tới: hoàn thể lực và chậm thời gian một chút
 if(P.pdg)return;P.pdg=1;P.dcd=0;P.sp=Math.min(spMax(),P.sp+DASH_COST);slowMo(.4);SFX.play('perfect');
 floats.push({x:P.x,y:P.y-150,t:.7,s:'Né!',c:'#bfeee0'});
}
const ATKT=.5;
function sprite(x,y,flip,bob,sx,sy){
 const A=P.atk>0,row=P.dir==='down'?0:P.dir==='up'?1:2;
 let src,f,w,cw;
 const KS=kpSprite();let chh=CH;
 if(KS){src=KS[0];cw=KS[1];chh=KS[2];f=KS[3]}
 else if(P.blood>0){const e=1-P.blood/BLOOD_T;f=Math.min(3,Math.floor(e*4));src=bloodImg;cw=BLCW}   // phun máu khi khai mở thất bại
 else if(P.ko>0){const e=KO_T-P.ko;f=e<.5?0:e<.9?1:e<2.4?2:e<2.8?1:0;src=koImg;cw=KCW}
 else if(P.med){f=Math.floor(P.t*2.5)%4;src=medImg;cw=CW}
 else if(P.hurt>0){f=P.hurt>.22?0:1;src=hurtImg;cw=HCW}
 else if(P.skill>0){const e=SKT-P.skill;f=e<.6?0:e<.8?1:e<1?2:3;src=skillImg;cw=SCW}
  else if(P.dash>0){const e=DASH_T-P.dash;f=e<.08?0:e<.2?1:e<.32?2:3;src=dashImg;cw=DCW}
 else if(A){f=atkFrame();if(P.weapon){src=P.weapon.img;cw=P.weapon.cw}else{src=fistImg;cw=ACW}}
 else if(P.rec>0&&!P.weapon){f=0;src=fistImg;cw=ACW}
 else if(P.rec>0&&P.weapon){f=3;src=P.weapon.img;cw=P.weapon.cw}   // giữ thế thu đòn khi đang hồi
 else if(P.moving&&P.run){f=Math.floor(P.t*12)%4;const R=P.weapon&&P.weapon.run;src=R?R[0]:runImg;cw=R?R[1]:RCW}
 else{f=Math.floor(P.t*(P.moving?8:3.5))%4;const S=P.weapon&&(P.moving?P.weapon.walk:P.weapon.idle);src=S?S[0]:P.moving?walk:img;cw=S?S[1]:CW}
 w=cw*SH/CH;
 ctx.save();ctx.translate(x,y);
 if(!P.bongTat){ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,-2,28,7,0,0,7);ctx.fill()}
 if(flip)ctx.scale(-1,1);
 ctx.translate(0,bob);ctx.scale(sx,sy);
 const dh=SH*chh/CH;ctx.drawImage(src,f*cw,row*chh,cw,chh,-w/2,-dh,w,dh);
 ctx.restore();
}
function hurtPlayer(dmg,sx,sy){
 if(P.ko>0||P.safe>0)return;
 if(dashInv()){perfectDodge();return}   // đang Phóng: đòn đi xuyên qua
 if(P.hurt>0)return;
 const n=Math.hypot(P.x-sx,P.y-sy)||1;P.kx=(P.x-sx)/n;P.ky=(P.y-sy)/n;
 if(elBeforeHurt(dmg,sx,sy))return;   // Ám: phản đòn / dịch chuyển
 dmg=takeDmg(dmg*(FIGHT()?amCut(B):1),B&&B.atk);if(FIGHT()&&B){TGT.b=B;TGT.t=6}trainHurt();P.hurt=.55*(typeof ccMul==='function'?ccMul():1);P.atk=0;P.cq=0;P.cwin=0;P.rec=0;P.dash=0;P.skill=0;if(!(P.ks&&KPD[P.ks.k].ult))P.ks=null;setMed(0);/* tuyệt kỹ: bá thể, bị đánh không bị ngắt chiêu */
 const sh=P.gShield>0?Math.min(Math.round(P.gShield),dmg):0;if(sh){P.gShield=Math.max(0,P.gShield-sh);dmg-=sh;floats.push({x:P.x+26,y:P.y-120,t:.8,s:'Khiên -'+sh,c:'#c8d0e0'})}   // khiên Hắc Thiết đỡ trước, kể cả đòn chí tử
 dmg=khDo(dmg);P.hp=Math.max(0,P.hp-dmg);
 hitStop(.07);shake(3,.18);SFX.play('hurt');dust(P.x,P.y-2,4,P.kx*60,0,50);
 if(dmg>0)floats.push({x:P.x,y:P.y-140,t:.8,s:'-'+dmg,c:'#ff7a7a'});elAfterHurt(sx);
 if(P.hp<=0){P.ko=KO_T;P.hurt=0;P.atk=0;P.dash=0;P.skill=0;floats.push({x:P.x,y:P.y-150,t:1.5,s:'Gục ngã!',c:'#ff7a7a'})}
}
