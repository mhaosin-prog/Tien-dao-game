// Chỉ số nhân vật (gốc theo cảnh giới + luyện tập + trang bị), thanh trạng thái trên màn hình, thanh thể lực dưới chân
// Chỉ số gốc tăng khi đột phá (theo hệ số SER của tầng). Tấn Công, Phòng Thủ, Tốc Độ còn tăng nhờ luyện tập:
// mỗi tầng có trần luyện riêng, chỉ luyện được trần của tầng đang ở; lên tầng thì phần đã luyện được giữ, phần chưa luyện mất.
const CRP=[5,7,9,12],CDP=[150,160,175,200];   // Tỷ Lệ CM, Sát Thương CM theo kỳ
const TR_SPD=[0,3,3,3,4,4,4,4,5,5,5,5,5];       // trần luyện Tốc Độ mỗi tầng: cộng dồn tối đa +50 (Tốc Độ 150) trong Luyện Khí
const TR_K=L=>[50,25,14,8][phaseIdx(L)];   // hệ số trần luyện giảm dần theo kỳ: Sơ Kỳ như cũ, càng cao càng ít để chỉ số luyện không lấn át trang bị, công pháp
const trCap=(k,L)=>L<1?0:k==='atk'?Math.round(TR_K(L)*SER[L]):k==='def'?Math.round(TR_K(L)*SER[L]/2):TR_SPD[L];   // Tấn Công 13, 19, 25… Phòng Thủ bằng một nửa
const TR_UNIT=L=>1;     // mỗi mốc luyện cộng bao nhiêu: kỳ cao cộng nhiều hơn để thời gian luyện mỗi tầng tương đương
const HIT_PER=10,HURT_PER=5,RUN_PER=8;        // 1 mốc = 10 đòn đánh trúng / 5 lần chịu đòn / 8 giây chạy liên tục
const TR_NAME={atk:'Tấn Công',def:'Phòng Thủ',spd:'Tốc Độ'};
const MP_IDLE=.6,MP_MED=3;                    // Linh Khí hồi mỗi giây × hệ số linh căn (ngồi thiền hồi gấp 5)
P.tr={atk:Array(13).fill(0),def:Array(13).fill(0),spd:Array(13).fill(0)};P.trc={hit:0,hurt:0,run:0};
const BUFF={};   // đan dược đang có hiệu lực: id -> giây còn lại (pill.js)
const sumA=a=>a.reduce((s,v)=>s+v,0);
// Linh khí (Mana) theo linh căn: tạp linh căn hấp thu chậm nhưng chứa được nhiều linh khí hơn. Thiên ×1 · Địa ×2 · Huyền ×3 / ×4 · Hoàng ×5 (hồi linh khí vẫn theo tốc độ hấp thu: Thiên nhanh nhất)
const rootMpMul=()=>P.root?P.root.el.length:1;   // linh khí: Thiên ×1 … Hoàng ×5–7, Hoàn Mỹ ×8
function calcStats(){
 const L=Math.max(0,P.lv),W=P.weapon,k=SER[L];
 const s=L>0?{hp:Math.round(200*k),mp:Math.round(100*k*rootMpMul()),def:Math.round(10*k),atk:Math.round(20*k),cr:CRP[phaseIdx(L)],cd:CDP[phaseIdx(L)]}
  :{hp:100,mp:0,def:0,atk:8,cr:5,cd:150};   // Phàm Nhân
 s.tAtk=sumA(P.tr.atk);s.tDef=sumA(P.tr.def);s.tSpd=sumA(P.tr.spd);
 s.atk+=s.tAtk;s.def+=s.tDef;s.spd=100+s.tSpd;
 s.soul=L>0?SOUL_LK[Math.min(12,L)-1]:5;   // Linh Hồn tăng theo tu vi, nhảy mạnh khi qua kỳ; đạt 50 (Luyện Khí Hậu Kỳ) mới luyện đan được
 s.watk=W?W.atk:0;s.wcr=W?(W.cr||0):0;s.atkT=s.atk+s.watk;s.crT=s.cr+s.wcr;if(typeof buffMod==='function')buffMod(s);if(typeof elemMod==='function')elemMod(s);if(typeof tpMod==='function')tpMod(s);return s;
}
let ST=calcStats();
const SOUL_LK=[10,14,18,26,30,34,50,54,58,72,76,80];   // Luyện Khí tầng 1–12: Sơ · Trung · Hậu · Đỉnh Phong
const SOUL_ALC=50;   // linh hồn tối thiểu để luyện đan
function refreshStats(){ST=calcStats();P.hp=Math.min(P.hp,ST.hp);P.mp=Math.min(P.mp||0,ST.mp)}
const mpRate=()=>ST.mp>0?(P.med?MP_MED:MP_IDLE)*rootMult()*(typeof tpMpMul==='function'?tpMpMul():1)*(typeof kmF==='function'?1+kmF('aduy')/100:1):0;
// ===== luyện tập =====
function trainGain(k){
 if(!P.root||P.lv<1)return;
 const L=P.lv,cap=trCap(k,L),b=P.tr[k];if(b[L]>=cap)return;
 const u=Math.min(k==='spd'?1:TR_UNIT(L),cap-b[L]);b[L]+=u;refreshStats();
 floats.push({x:P.x,y:P.y-150,t:.9,s:'+'+u+' '+TR_NAME[k],c:'#9fe8a0'});
 if(b[L]>=cap)toast(TR_NAME[k]+' đã đạt trần luyện Tầng '+L+'. Đột phá để luyện tiếp.');
}
function trainHit(){if(typeof tpOn==='function')tpOn('liet-huyet','hit',3);if(P.lv>=1&&(P.trc.hit+=trMul())>=HIT_PER){P.trc.hit=0;trainGain('atk')}}
function trainHurt(){if(typeof tpOn==='function')tpOn('thiet-cot','hurt',6);if(P.lv>=1&&(P.trc.hurt+=trMul())>=HURT_PER){P.trc.hurt=0;trainGain('def')}}
// sát thương một đòn = Tấn Công × hệ số đòn; có thể chí mạng (× Sát Thương CM)
function rollDmg(mul,noWeapon){
 let d=(noWeapon?ST.atk:ST.atkT)*mul*(typeof tpDmgMul==='function'?tpDmgMul():1);const crit=Math.random()*100<ST.crT+(P._lbCr||0);P._lbCr=0;if(crit)d*=ST.cd/100;
 return{d:Math.max(1,Math.round(d)),crit};
}
// Phòng Thủ giảm sát thương (chung cho người chơi và yêu thú): nhận = sát thương × A/(A + 0,5×Phòng Thủ), A = Tấn Công bên đánh.
// Tính theo tỉ lệ nên cảnh giới nào cũng cân: cùng tầng giảm ~20–25%, chênh tầng thì chênh lệch rõ.
const DEF_K=.5,defMul=(A,D)=>A>0?A/(A+DEF_K*D):1;
const takeDmg=(d,A)=>Math.max(1,Math.round(d*defMul(A||ST.atk,ST.def)*(BUFF['kim-cang']?.3:1)*(typeof elDmgMul==='function'?elDmgMul():1)*(typeof tpTakeMul==='function'?tpTakeMul(d):1)));
const defPct=D=>{const L=Math.max(1,P.lv);return Math.round((1-defMul(23*SER[L],D))*100)};   // % giảm trước yêu thú cùng tầng (hiện trong bảng)   // phòng thủ giảm sát thương nhận vào
function updateStats(dt){
 if(ST.mp>0)P.mp=Math.min(ST.mp,(P.mp||0)+mpRate()*dt);
 if(P.moving&&P.run&&P.lv>=1){P.trc.run+=dt*trMul();tpOn('phong-hanh','run',dt);if(P.trc.run>=RUN_PER){P.trc.run-=RUN_PER;trainGain('spd')}}else P.trc.run=0;   // phải chạy liên tục mới luyện Tốc Độ
 // thanh thể lực dưới chân: hiện khi đang tiêu hao hoặc đang hồi, ẩn khoảng 1 giây sau khi đầy
 if(P.sp<spMax()-.5||P.spd>0)P.spH=1;else if(P.spH>0)P.spH-=dt;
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
const spMax=()=>100+15*Math.max(0,Math.min(12,P.lv));   // Thể Lực: Phàm Nhân 100, mỗi tầng +15, tầng 12 là 280
const spSeg=i=>Math.max(0,Math.min(1,(P.sp-25*i)/25));   // mức đầy của đoạn thể lực thứ i (mỗi đoạn = 25 = 1 lần Phóng)
const spCol=f=>P.tired?'#8a7a45':f<1?'#c9a93e':'#f2cf4a';
// góc trên trái: HP (đỏ), Mana (xanh nước, từ Luyện Khí), Thể lực (4 đoạn vàng); số nằm trong thanh
// ảnh đại diện tròn ở góc trái, các thanh nằm bên phải ảnh
const avImg=new Image();avImg.src=withVer('assets/ui/avatar-default.png');
function setAvatar(url){avImg.src=url||withVer('assets/ui/avatar-default.png')}
const AV_D=46;
function drawAvatar(L,T){const r=AV_D/2,cx=L+r,cy=T-10+r;ctx.save();
 ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fillStyle='#16282b';ctx.fill();ctx.save();ctx.clip();
 if(avImg.complete&&avImg.naturalWidth)ctx.drawImage(avImg,cx-r,cy-r,AV_D,AV_D);ctx.restore();
 const low=typeof lifeLeft==='function'?lifeLeft():99;
 ctx.lineWidth=2.5;ctx.strokeStyle=low<1?'#8a8a8a':'#d9b45a';ctx.stroke();ctx.lineWidth=1;ctx.strokeStyle='rgba(0,0,0,.6)';ctx.beginPath();ctx.arc(cx,cy,r+1.6,0,7);ctx.stroke();
 if(typeof lifeMax==='function'){   // tuổi / thọ nguyên phía trên ảnh đại diện
  const s=Math.floor(P.age)+'/'+lifeMax();ctx.font='bold 10px system-ui';ctx.textAlign='center';const tw=ctx.measureText(s).width+10,ty=cy-r-1;
  ctx.fillStyle='rgba(11,20,22,.9)';ctx.beginPath();ctx.roundRect(cx-tw/2,ty-7,tw,13,6.5);ctx.fill();ctx.strokeStyle=low<5?'#ff7a5a':'rgba(217,180,90,.8)';ctx.lineWidth=1;ctx.stroke();
  ctx.fillStyle=low<1?'#ff5a4a':low<5?'#ffb070':'#ffe2a0';ctx.textBaseline='middle';ctx.fillText(s,cx,ty);ctx.textBaseline='alphabetic'}
 ctx.restore()}
function drawStatusHUD(L,T){
 const w=150,h=11;let y=T+6;
 hudBar(L,y,w,h,P.hp/ST.hp,'#e0453c',Math.ceil(P.hp)+'/'+ST.hp);y+=h+3;
 if(ST.mp>0){hudBar(L,y,w,h,P.mp/ST.mp,'#2f9ee8',Math.floor(P.mp)+'/'+ST.mp);y+=h+3}
 // thể lực: một thanh mỏng
 const sh=4;ctx.fillStyle='rgba(11,20,22,.82)';ctx.fillRect(L,y,w,sh);ctx.fillStyle=spCol(P.sp>=spMax()?1:.5);ctx.fillRect(L+.5,y+.5,(w-1)*Math.max(0,Math.min(1,P.sp/spMax())),sh-1);
 if(P.tox>0){y+=sh+2;ctx.fillStyle='rgba(11,20,22,.82)';ctx.fillRect(L,y,w,3);ctx.fillStyle=P.tox>=50?'#c04ad0':'#8a5ab0';ctx.fillRect(L+.5,y+.5,(w-1)*Math.min(1,P.tox/100),2)}   // đan độc: vạch tím mỏng
}
// dưới chân nhân vật (toạ độ bản đồ)
function drawStaminaFeet(){
 if(!(P.spA>.02))return;
 const N=Math.ceil(spMax()/25),g=N>6?1.5:2,h=5,w=Math.min(84,48+(N-4)*6),sw=(w-(N-1)*g)/N,x0=P.x-w/2,y=P.y+8;
 ctx.globalAlpha=P.spA;
 for(let i=0;i<N;i++){const x=x0+i*(sw+g),f=spSeg(i);
  ctx.fillStyle='rgba(10,16,18,.6)';ctx.fillRect(x-.5,y-.5,sw+1,h+1);
  if(f>0){ctx.fillStyle=spCol(f);ctx.fillRect(x,y,sw*f,h)}}
 ctx.globalAlpha=1;
}
