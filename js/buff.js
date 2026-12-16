// Cường Hoá: dùng Linh Khí cường hoá Tấn Công, Phòng Thủ, Tốc Độ, Sinh Lực; tiêu hao Linh Khí mỗi giây, bật tắt tuỳ ý
const BUFF_DRAIN=.08,BUFF_MIN=.1;   // mỗi giây mất 8% Linh Khí tối đa; cần ít nhất 10% mới bật được
const buffBtn=document.getElementById('cuong');
const BAU=[];   // các luồng linh khí bốc lên như ngọn lửa quanh người
const rootCol=()=>{const el=P.root?P.root.el:['kim'];return ELI[el[Math.floor(P.t*1.6)%el.length]]};   // màu đổi luân phiên theo các thuộc tính linh căn
function setBuff(on){
 if(on===!!P.buff)return;
 if(on){
  if(!P.root||P.lv<1){toast('Cần đạt Luyện Khí mới dùng được Cường Hoá.');return}
  if(P.mp<ST.mp*BUFF_MIN){floats.push({x:P.x,y:P.y-150,t:.8,s:'Linh Khí không đủ',c:'#8fc4ff'});return}
  const hp0=ST.hp;P.buff=1;refreshStats();P.hp+=ST.hp-hp0;   // phần Sinh Lực tối đa tăng thêm được cộng luôn vào máu
  buffBurst();floats.push({x:P.x,y:P.y-155,t:1.1,s:'Cường Hoá +'+Math.round(ST.bf*100)+'%',c:'#ffe08a'});
 }else{P.buff=0;BAU.length=0;refreshStats();SFX.play('fade')}
 setCls(buffBtn,'on',!!P.buff);
}
function buffBurst(){   // linh khí bùng phát từ đan điền
 const [x,y]=DANT();SFX.play('grand');shake(2,.2);RT.flash=.35;
 for(const k of P.root.el){const c=ELI[k].c;ringFx(x,y+40,c,8,110,.8,5);spark(x,y,c,16,140,.8,30)}
 ringFx(x,y+40,'#ffffff',6,70,.5,3);
}
function updateBuff(dt){
 setCls(buffBtn,'dis',!P.buff&&(!P.root||P.lv<1||P.mp<ST.mp*BUFF_MIN));
 if(!P.buff)return;
 P.mp-=ST.mp*BUFF_DRAIN*dt;
 if(P.mp<=0){P.mp=0;setBuff(false);floats.push({x:P.x,y:P.y-150,t:.9,s:'Hết Linh Khí',c:'#8fc4ff'});return}
 for(const a of BAU){a.t+=dt;a.y-=a.vy*dt;a.x+=Math.sin(a.t*9+a.ph)*18*dt}
 for(let i=BAU.length-1;i>=0;i--)if(BAU[i].t>=BAU[i].life)BAU.splice(i,1);
 if(Math.random()<dt*26){const e=rootCol();BAU.push({x:(Math.random()-.5)*44,y:-8-Math.random()*30,vy:90+Math.random()*70,r:16+Math.random()*14,t:0,life:.55+Math.random()*.3,ph:Math.random()*6,c:e.rgb})}
 // hạt linh khí bốc lên từ đan điền, xoáy quanh người
 if(Math.random()<dt*80){const e=rootCol(),a=Math.random()*6.28,r=10+Math.random()*26;
  PFX2.push({k:0,x:P.x+Math.cos(a)*r,y:P.y-30-Math.random()*40+Math.sin(a)*r*.35,vx:-Math.sin(a)*30,vy:-50-Math.random()*70,t:0,life:.7+Math.random()*.5,r:1.6+Math.random()*2.2,c:e.rgb})}
}
function drawBuffBack(){   // quầng sáng phía sau nhân vật và vòng sáng dưới chân
 if(!P.buff)return;const c=rootCol().rgb,pu=.5+.5*Math.sin(P.t*7);
 glow(c,P.x,P.y-62,58+6*pu,92+8*pu,.5+.15*pu);
 for(const a of BAU){const k=a.t/a.life;glow(a.c,P.x+a.x,P.y+a.y,a.r*(1-k*.4),a.r*1.6*(1-k*.3),.55*(1-k))}   // ngọn linh khí
 glow(c,P.x,P.y-4,70,20,.6);
 ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba('+c+','+(.5+.3*pu)+')';ctx.lineWidth=3;
 ctx.beginPath();ctx.ellipse(P.x,P.y-3,42+5*pu,12+1.5*pu,0,0,7);ctx.stroke();ctx.globalCompositeOperation='source-over';
}
function drawBuffFront(){   // ánh sáng ở đan điền
 if(!P.buff)return;const [x,y]=DANT();glow(rootCol().rgb,x,y,30,24,.65+.2*Math.sin(P.t*11));
 for(const a of BAU){const k=a.t/a.life;if(a.y<-70)glow(a.c,P.x+a.x,P.y+a.y,a.r*.7,a.r*1.2,.3*(1-k))}   // phần ngọn bốc cao vẽ đè lên người
}
buffBtn.addEventListener('pointerdown',e=>{e.stopPropagation();setBuff(!P.buff)});
addEventListener('keydown',e=>{if((e.key==='f'||e.key==='F')&&!e.repeat&&started)setBuff(!P.buff)});
