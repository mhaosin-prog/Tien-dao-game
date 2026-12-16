// Chỉ số nhân vật (theo cảnh giới + trang bị), thanh trạng thái trên màn hình, thanh thể lực dưới chân
const MP_BASE=1.5,MP_MED=7.5;   // linh khí (mana) tự hồi mỗi giây, nhân theo tư chất linh căn; ngồi thiền hồi gấp 5
function calcStats(){
 const L=Math.max(0,P.lv),W=P.weapon;
 const s={hp:100+20*L,mp:L>0?50+10*(L-1):0,def:2*L,atk:8+2*L,spd:100+2*L,cr:5+.5*L,cd:150,watk:W?W.atk:0,wcr:W?(W.cr||0):0};
 s.atkT=s.atk+s.watk;s.crT=s.cr+s.wcr;return s;
}
let ST=calcStats();
function refreshStats(){ST=calcStats();P.hp=Math.min(P.hp,ST.hp);P.mp=Math.min(P.mp||0,ST.mp)}
const mpRate=()=>ST.mp>0?(P.med?MP_MED:MP_BASE)*rootMult():0;
// sát thương một đòn = Tấn Công × hệ số đòn; có thể chí mạng (× Sát Thương CM)
function rollDmg(mul,noWeapon){
 let d=(noWeapon?ST.atk:ST.atkT)*mul;const crit=Math.random()*100<ST.crT;if(crit)d*=ST.cd/100;
 return{d:Math.max(1,Math.round(d)),crit};
}
const takeDmg=d=>Math.max(1,Math.round(d*100/(100+ST.def)));   // phòng thủ giảm sát thương nhận vào
function updateStats(dt){
 if(ST.mp>0)P.mp=Math.min(ST.mp,(P.mp||0)+mpRate()*dt);
 // thanh thể lực dưới chân: hiện khi đang tiêu hao hoặc đang hồi, ẩn khoảng 1 giây sau khi đầy
 if(P.sp<99.5||P.spd>0)P.spH=1;else if(P.spH>0)P.spH-=dt;
 const want=P.spH>0&&!P.lock?1:0;P.spA+=(want-P.spA)*Math.min(1,dt*(want?10:5));
}
// ===== vẽ =====
function hudTxt(s,x,y){
 ctx.font='bold 9.5px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.lineWidth=2.4;ctx.strokeStyle='rgba(0,0,0,.7)';ctx.strokeText(s,x,y);ctx.fillStyle='#fff';ctx.fillText(s,x,y);ctx.textBaseline='alphabetic';
}
function hudBar(x,y,w,h,f,col,txt){
 ctx.fillStyle='rgba(11,20,22,.82)';ctx.fillRect(x,y,w,h);
 ctx.fillStyle=col;ctx.fillRect(x+1,y+1,(w-2)*Math.max(0,Math.min(1,f)),h-2);
 hudTxt(txt,x+w/2,y+h/2+.5);
}
const spSeg=i=>Math.max(0,Math.min(1,(P.sp-25*i)/25));   // mức đầy của đoạn thể lực thứ i (mỗi đoạn = 25 = 1 lần Phóng)
const spCol=f=>P.tired?'#8a7a45':f<1?'#c9a93e':'#f2cf4a';
// góc trên trái: HP (đỏ), Mana (xanh nước, từ Luyện Khí), Thể lực (4 đoạn vàng); số nằm trong thanh
function drawStatusHUD(L,T){
 const w=150,h=11;let y=T+6;
 hudBar(L,y,w,h,P.hp/ST.hp,'#e0453c',Math.ceil(P.hp)+'/'+ST.hp);y+=h+3;
 if(ST.mp>0){hudBar(L,y,w,h,P.mp/ST.mp,'#2f9ee8',Math.floor(P.mp)+'/'+ST.mp);y+=h+3}
 const g=3,sw=(w-3*g)/4;
 for(let i=0;i<4;i++){const x=L+i*(sw+g),f=spSeg(i);ctx.fillStyle='rgba(11,20,22,.82)';ctx.fillRect(x,y,sw,h);
  if(f>0){ctx.fillStyle=spCol(f);ctx.fillRect(x+1,y+1,(sw-2)*f,h-2)}}
 hudTxt(Math.floor(P.sp)+'/100',L+w/2,y+h/2+.5);
}
// dưới chân nhân vật (toạ độ bản đồ)
function drawStaminaFeet(){
 if(!(P.spA>.02))return;
 const w=48,h=5,g=2,sw=(w-3*g)/4,x0=P.x-w/2,y=P.y+8;
 ctx.globalAlpha=P.spA;
 for(let i=0;i<4;i++){const x=x0+i*(sw+g),f=spSeg(i);
  ctx.fillStyle='rgba(10,16,18,.6)';ctx.fillRect(x-.5,y-.5,sw+1,h+1);
  if(f>0){ctx.fillStyle=spCol(f);ctx.fillRect(x,y,sw*f,h)}}
 ctx.globalAlpha=1;
}
