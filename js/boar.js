// Heo rừng yêu thú: AI, nhận đòn, vẽ
const TELE_T=.5,BATK_T=.55;   // báo trước (dừng, cào chân, nháy đỏ) rồi húc theo hướng đã khoá
const nearP=()=>Math.hypot(B.x-P.x,B.y-P.y)<520;
// cảnh giới Lợn Rừng: Luyện Khí Tầng 1–6 (tầng 4 trở lên hiếm). Chỉ số = người cùng tầng × ~1,15 (yêu thú luôn nhỉnh hơn một chút)
// màu tên theo cảnh giới của người chơi: trắng là ngang hoặc thấp hơn, vàng là hơn một tầng, đỏ là hơn từ hai tầng (Trúc Cơ tính nối sau Tầng 12)
const tenMau=b=>{const d=(b.tc||b.tcf?13+(b.tg||0):b.lv||1)-Math.max(1,P.lv);return d<=0?'#f2f8f6':d===1?'#ffd84a':'#ff5a4a'};
// Sinh Lực yêu thú: ngang cảnh giới trở xuống thì nhìn là biết, hơn một tầng trở lên thì hiện ??? cho tới khi mình thật sự đánh trúng (ngừng đánh 20 giây lại mờ)
const slMo=b=>!!b&&b.st!=='dead'&&!DU&&!SG&&tenMau(b)!=='#f2f8f6'&&!(b.loT>0&&t0-b.loT<20),slTi=b=>slMo(b)?0:Math.max(0,b.hp/b.max);
function slHoi(b,x,y,h){if(!slMo(b))return;const w=b.boss?100:46;ctx.fillStyle='rgba(20,14,12,.88)';ctx.fillRect(x-w/2,y-1,w,h+3);ctx.font='bold '+(h+4)+'px system-ui';ctx.textAlign='center';ctx.lineWidth=2.5;ctx.strokeStyle='rgba(0,0,0,.85)';ctx.fillStyle='#ffe9b0';ctx.strokeText('? ? ?',x,y+h+1);ctx.fillText('? ? ?',x,y+h+1)}
const BLV_W=[0,30,27,23,11,6,3],BLV_C=['','#e6f2ef','#e6f2ef','#e6f2ef','#c59bff','#ffb35a','#ff6a5a','#ff6a5a','#ff6a5a','#ff6a5a','#ff4a4a','#ff4a4a','#ff3030'];
// Càng vào sâu (xa cổng Gia Viên) yêu thú càng mạnh: dưới 15 ô tầng 1–2 · dưới 25 ô tới tầng 3 · dưới 34 ô tới tầng 5 · xa hơn tới tầng 8
const wDeep=(x,y)=>Math.hypot(x/TL-47.5,y/TL-4.6),wCap=(x,y)=>{const d=wDeep(x,y);return d<15?2:d<25?3:d<34?5:8};
const BLV_D={2:[0,70,30],3:[0,35,40,25],5:[0,0,30,40,20,10],8:[0,0,0,35,30,20,15]};
function rollBoarLv(x,y){const W=BLV_D[wCap(x,y)];let r=Math.random()*100,L=1;while(L<W.length-1&&r>=W[L]){r-=W[L];L++}return L}
const BOAR_NEAR=6;   // luôn giữ chừng này lợn rừng yếu quanh ven rừng cho người mới
function boarSpot(b){const near=BOARS.filter(o=>o!==b&&!o.yt&&!o.wolf&&!o.boss&&!o.guard&&!o.rock&&wDeep(o.x,o.y)<21).length<BOAR_NEAR;
 for(let i=0;i<120;i++){const x=near?(30+Math.random()*35)*TL:BR.x0+60+Math.random()*(BR.x1-BR.x0-120),y=near?(7+Math.random()*17)*TL:BR.y0+40+Math.random()*(BR.y1-BR.y0-80);if((wDeep(x,y)<21)!==near||wDeep(x,y)<5||!walkOK(x,y,1)||!wReach(x,y)||Math.hypot(x-P.x,y-P.y)<340||inBossZone(x,y,3*TL))continue;b.x=x;b.y=y;return}}
function setBoarLv(b,L){const k=SER[L];b.lv=L;b.max=b.hp=Math.round(230*k);b.atk=Math.round(23*k);b.def=Math.round(11*k);b.sc=Math.min(1.35,1+.06*(L-1));b.rcd=2+Math.random()*3;
 if(b.wolf){b.max=b.hp=Math.round(170*k);b.atk=Math.round(20*k);b.def=Math.round(7*k);b.sc=Math.min(1.3,.98+.05*(L-1)+(b.lead?.1:0))}}   // Thanh Lang: ít máu, ít giáp hơn lợn nhưng nhanh, đi theo bầy
function bName(b){return b.yt?YT[b.yt].n:b.rock?(b.boss?'Thạch Giáp Thú Vương':b.guard?'Thạch Giáp Hộ Vệ':'Thạch Giáp Thú'):b.boss?BOSS_NAME:b.wolf?(b.lead?'Thanh Lang Đầu Đàn':'Thanh Lang'):'Lợn Rừng'}
let TGT={b:null,t:0};   // yêu thú đang giao chiến (hiện avatar + thanh máu phía trên)
const RUSH_SP=620,RUSH_W=72;   // tông thẳng: tốc độ, bề ngang đường tông
const rushTele=()=>B.wolf?.72-.04*(B.lv-1):1.05-.06*(B.lv-1);   // tầng càng cao báo trước càng ngắn
function laneClear(len){for(let s=40;s<len;s+=30)if(!walkOK(B.x+B.cx*s,B.y+B.cy*s,1))return false;return true}
// o: kb quãng đẩy lùi (điểm ảnh), stop khựng hình (giây), stun choáng (giây), heavy đòn nặng (cắt được đòn húc)
// yêu khí hộ thể (yêu thú Trúc Cơ): trừ vào khiên trước, hết khiên mới tới máu. yM: tổng máu và khiên còn lại
const yM=b=>b.hp+(b.kh||0);
function yTru(b,d,thu){if(!thu&&b.tk&&b.tk.to==='hien')return;if(b.kh>0){const x=Math.min(b.kh,d);b.kh-=x;d-=x;b.khF=.25;if(b.kh<.5){b.kh=0;if(typeof ptVo==='function')ptVo(b)}}b.khN=t0;if(!thu&&typeof ptMoc==='function')d=ptMoc(b,d);b.hp=Math.max(0,b.hp-d)}
function boarDie(kb){
 spawnDrops(B.x,B.y,B.lv,B.boss,B.wolf?(B.lead?2:1):0);if(B.boss){banner.s=bName(B)+' đã bị hạ!';banner.t=3.5;shake(8,.5)}B.st='dead';B.ft=0;B.fallen=0;B.stun=0;B.kb=B.kb0=.32;B.kbv=2*kb*1.6/B.kb0;B.burn=null;B.par=0;B.frz=0;B.slow=0;
 hitStop(.12);shake(4,.22);SFX.play('kill');
}
// o.dot: sát thương theo thời gian (thiêu đốt); o.el: đòn từ thuộc tính (không kích hoạt thêm hiệu ứng); o.raw: đã tính phòng thủ
function hitBoar(dmg,o={}){
 if(B.st==='dead')return;
 if(!o.dot)elReveal();   // Ám tàng hình: ra tay là lộ thân
 if(o.dot){yTru(B,dmg);floats.push({x:B.x+(Math.random()-.5)*30,y:B.y-BSH*(B.sc||1)-6,t:.6,s:'-'+dmg,c:'#ff9a4a'});TGT.b=B;TGT.t=Math.max(TGT.t,3);if(B.hp<=0)boarDie(18);return}
 if(!o.el)trainHit();   // luyện Tấn Công: đủ số đòn trúng thì +1
 if(!o.raw)dmg=Math.max(1,Math.round(dmg*defMul(ST.atkT,voidDef(B.def||0))));   // phòng thủ yêu thú
 TGT.b=B;TGT.t=6;   // khung mục tiêu phía trên màn hình
 const kb=(o.kb||18)/(B.sc||1)/(B.boss?2.5:1),heavy=!!o.heavy,busy=B.st==='tele'||B.st==='atk'||B.st==='rtele'||B.st==='rush'||B.st==='roart'||B.st==='roar'||B.st==='howl'||B.st==='ptele'||B.st==='pounce'||B.st==='stele';
 yTru(B,dmg);B.fl=.13;
 // hất lùi theo hướng chém, pha một phần hướng từ người chơi tới quái
 const v=V[P.dir],n=Math.hypot(B.x-P.x,B.y-P.y)||1;
 let kx=v[0]*.7+(B.x-P.x)/n*.3,ky=v[1]*.7+(B.y-P.y)/n*.3;const m=Math.hypot(kx,ky)||1;B.kx=kx/m;B.ky=ky/m;
 B.kb=B.kb0=heavy?.22:.16;B.kbv=2*kb/B.kb0*(busy&&!heavy?.3:1);   // tốc độ giảm dần về 0 nên đi được đúng kb điểm ảnh; đang húc thì đòn nhẹ chỉ đẩy được một chút
 floats.push({x:B.x,y:B.y-BSH-12,t:o.crit?1:.8,s:'-'+dmg,c:o.crit?'#ff9a3c':undefined,big:o.crit?1:0});   // chí mạng: số to, màu cam
 dust(B.x,B.y-2,heavy?5:3,B.kx*60,0,50);grass(B.x,B.y,heavy?5:3,B.kx*80);
 if(B.hp<=0){boarDie(kb);return}
 hitStop((o.stop||.045)+(o.crit?.03:0));if(heavy)shake(3,.15);SFX.play(heavy?'hitH':'hit');
 if(heavy&&busy&&B.st!=='rush'&&!B.boss){B.st='chase';B.cd=.9;if(B.rcd<2)B.rcd=2}            // đòn nặng cắt ngang đòn húc / lúc báo trước tông
 if(!B.boss&&(heavy||!busy))B.stun=Math.max(B.stun||0,o.stun||.12,B.kb0);   // boss: bá thể, đòn thường không làm khựng   // choáng ít nhất hết quãng bị đẩy
 if(B.hp<=B.max*.3&&B.st!=='fear'&&!B.boss&&!B.guard&&!B.wolf&&!B.rock&&!B.yt&&!B.tc&&!B.ev){B.st='fear';B.at=0;floats.push({x:B.x,y:B.y-BSH-26,t:1,s:'Bỏ chạy!',c:'#ffd27a'})}
 else if(B.st==='idle'||B.st==='move'){B.st='chase';floats.push({x:B.x,y:B.y-BSH-26,t:.7,s:'!',c:'#ff6a6a'})}
 if(!o.el)elOnHit(dmg);   // hiệu ứng thuộc tính đang bật (Hỏa, Băng, Lôi)
}
function slash(){for(const b of BOARS){B=b;slash1()}}
function slash1(){
 if(!FIGHT()||P.atk<=0||B.st==='dead')return;
 const C=curCombo();
 if(C){   // đòn combo: trúng mọi con trong tầm, mỗi con một lần mỗi đòn
  const e=1-P.atk/P.atkT;if(e<C.hit[0]||e>C.hit[1]||P.hitSet.has(B))return;
  const v=V[P.dir],W=P.weapon,cx=P.x+v[0]*C.reach,cy=P.y-45+v[1]*40;
  if(C.thrust){   // đâm: trúng mọi con nằm trên đường đâm
   const L=C.reach+20,dx=B.x-P.x,dy=(B.y-30)-(P.y-45),along=dx*v[0]+dy*v[1],side=Math.abs(dx*v[1]-dy*v[0]);
   if(along>0&&along<L+(B.boss||B.tc||B.ev?30:0)&&side<46+(B.boss||B.tc||B.ev?34:0)){P.hitSet.add(B);const r=rollDmg(C.mul);hitBoar(r.d,Object.assign({crit:r.crit},C))}return}
  if(Math.hypot(cx-B.x,cy-(B.y-30))<C.rad+(B.boss||B.tc||B.ev?38:0)){P.hitSet.add(B);const r=rollDmg(C.mul);hitBoar(r.d,Object.assign({crit:r.crit},C))}
  return;
 }
 const f=Math.floor((1-P.atk/P.atkT)*4),v=V[P.dir];
 if((f!==1&&f!==2)||P.hit>=f)return;
 const cx=P.x+v[0]*(f===2?72:55),cy=P.y-45+v[1]*40;
 if(Math.hypot(cx-B.x,cy-(B.y-30))<(f===2?85:72)+(B.boss||B.tc||B.ev?38:0)){P.hit=f;P.hitSet.add(B);const r=rollDmg(f===2?2:1);hitBoar(r.d,{kb:f===2?28:16,stop:f===2?.06:.04,stun:.12,crit:r.crit})}
}
function boarDir(dx,dy){return Math.abs(dx)>=Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')}
function updateBoar(dt){
 if(!B.lv)setBoarLv(B,rollBoarLv(B.x,B.y));   // gán cảnh giới lần đầu (SER nạp sau map)
 boarStatus(dt);B.t+=dt;if(B.fl>0)B.fl-=dt;if(B.cd>0)B.cd-=dt;if(B.rcd>0)B.rcd-=dt;if(B.fin>0)B.fin-=dt;
 const sm=B.slow>0?(B.slowK||.6):1,step=(dx,dy)=>{const ox=B.x,oy=B.y;B.x+=dx*sm;B.y+=dy*sm;resolve(B,ox,oy,1)};   // Băng: chậm 40%
 if(B.kb>0){B.kb-=dt;const s=B.kbv*Math.max(0,B.kb/B.kb0);step(B.kx*s*dt,B.ky*s*dt);if(Math.random()<dt*28)dust(B.x,B.y-2,1,0,0,20,.8)}   // trượt lùi, cày bụi
 if(B.st==='dead'){
  B.ft+=dt;
  if(!B.fallen&&B.ft>=.5){B.fallen=1;dust(B.x,B.y-2,10,0,0,90,1.3);grass(B.x,B.y,6,0,120);if(nearP())SFX.play('fall')}   // đổ xuống đất
  if(B.nest&&!B.rock){if(B.ft>90&&!B.tc&&Math.hypot(B.hx-P.x,B.hy-P.y)>620)nestRespawn(B);return}
  if(B.wolf){wolfDeadTick();return}if(B.rock){rockDeadTick();return}   // khu boss: hộ vệ hồi sinh cùng boss
  if(B.ft>6){B.st='idle';B.tm=1.5;B.dir='down';B.fin=.6;B.kb=0;B.stun=0;
   boarSpot(B);
   setBoarLv(B,rollBoarLv(B.x,B.y))}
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
   if(d<48&&B.cd<=0){B.cd=1.2;hurtPlayer(Math.round(B.atk*.3),B.x,B.y)}
  }
  if(B.hp>=B.max*.6){B.st='idle';B.tm=1}
  return}
 const elite=(B.boss||B.guard)&&!B.tc;
 const aggro=!stealthOn()&&(elite?P.ko<=0&&inBossZone(P.x,P.y):P.ko<=0&&d<(B.wolf?190:150)&&!BUFF['an-tuc']);   // khu boss: ai vào cũng bị tấn công; Ẩn Tức Đan chỉ qua mặt lợn thường
 if(B.st==='idle'){B.tm-=dt;if(aggro){B.st='chase';B.dir=boarDir(dx,dy);floats.push({x:B.x,y:B.y-BSH-12,t:.7,s:'!',c:'#ff6a6a'})}
  else if(B.tm<=0){B.st='move';B.tm=1.2+Math.random()*1.2;const a=Math.random()*6.28;B.wx=Math.cos(a);B.wy=Math.sin(a);
   if((elite&&Math.hypot(B.hx-B.x,B.hy-B.y)>110)||(B.nest&&!B.tc&&Math.hypot(B.hx-B.x,B.hy-B.y)>260)||(B.wolf&&B.pk&&Math.hypot(B.pk.hx-B.x,B.pk.hy-B.y)>260)){if(B.wolf){B.hx=B.pk.hx;B.hy=B.pk.hy}const n=Math.hypot(B.hx-B.x,B.hy-B.y);B.wx=(B.hx-B.x)/n;B.wy=(B.hy-B.y)/n}   // canh quanh chỗ đứng
   B.dir=boarDir(B.wx,B.wy)}}
 else if(B.st==='move'){B.tm-=dt;mv(B.wx,B.wy,B.wolf?50:38);
  if(aggro){B.st='chase';floats.push({x:B.x,y:B.y-BSH-12,t:.7,s:'!',c:'#ff6a6a'})}
  else if(B.tm<=0){B.st='idle';B.tm=1+Math.random()*1.5}}
 else if(B.st==='chase'){
  if(P.ko>0||(elite?!inBossZone(P.x,P.y,250):d>480)){B.st=elite?'home':'idle';B.tm=1.5;return}
  if(boarVsWall())return;   // bị tường đất chặn: húc tường   // đuổi xa hơn để kịp tông khi người chơi bỏ chạy
  B.dir=boarDir(dx,dy);
  if(B.boss&&!B.rock&&B.roarCd<=0&&B.cd<=0&&d<210){B.st='roart';B.tt=ROAR_T;B.roarCd=8+Math.random()*3;SFX.play('grunt');floats.push({x:B.x,y:B.y-BSH*B.sc-30,t:.9,s:'Gầm!',c:'#ff6a6a',big:1});return}
  if(!B.rock&&!B.wolf&&B.rcd<=0&&B.cd<=0&&d>170&&d<400){   // chỉ lợn rừng mới tông; sói vồ, Thạch Giáp Thú phun gai (mskill.js)
const n=Math.hypot(dx,dy)||1;B.cx=dx/n;B.cy=dy/n;B.rlen=B.wolf?Math.min(330,d+70):Math.min(480,d+130);
   if(laneClear(B.rlen)){B.st='rtele';B.tt=rushTele();B.tt0=B.tt;if(nearP())SFX.play('grunt');floats.push({x:B.x,y:B.y-BSH*B.sc-24,t:.8,s:B.wolf?'Vồ!':'Tông!',c:'#ff6a6a'});return}
   B.rcd=1}   // vướng vật cản: thử lại sau
  if(d<110&&B.cd<=0){B.st='tele';B.tt=B.wolf?WTELE:TELE_T;const n=Math.hypot(dx,dy)||1;B.cx=dx/n;B.cy=dy/n;if(nearP())SFX.play('grunt')}
  else if(B.wolf){const o=wolfOff(B);mv(dx+o[0],dy+o[1],wolfSp(B))}   // sói vây quanh người chơi, mỗi con một hướng
  else mv(dx,dy,B.boss?(B.rock?88:105):B.rock?78:92)}
 else if(B.st==='home'){   // rời khu boss: quay về chỗ canh, hồi máu dần
  const hx=B.hx-B.x,hy=B.hy-B.y,hd=Math.hypot(hx,hy);B.hp=Math.min(B.max,B.hp+B.max*.12*dt);
  if(aggro){B.st='chase';return}
  if(hd<24){B.st='idle';B.tm=1}else{B.dir=boarDir(hx,hy);mv(hx,hy,115)}}
 else if(B.st==='howl'){B.tt-=dt;B.dir=boarDir(dx,dy);if(B.tt<=0){B.st='chase';B.cd=.4;wolfHowl(B)}}   // Tru: đầu đàn hú, cả bầy tăng tốc
 else if(B.st==='roart'){B.tt-=dt;B.dir=boarDir(dx,dy);if(B.tt<=0){B.st='roar';B.at=.55;bossRoarHit()}}   // Gầm Chấn: báo trước rồi sóng xung kích
 else if(B.st==='roar'){B.at-=dt;if(B.at<=0){B.st='chase';B.cd=.8}}
 else if(B.st==='tele'){   // báo trước: đứng lại cào chân, nháy đỏ; 0,15 giây cuối khoá hướng húc
  B.tt-=dt;
  if(B.tt>.15){const n=Math.hypot(dx,dy)||1;B.cx=dx/n;B.cy=dy/n;B.dir=boarDir(dx,dy)}
  if(Math.random()<dt*9)dust(B.x-B.cx*30,B.y-2,1,-B.cx*40,0,25,.8);
  if(B.tt<=0){B.st='atk';B.at=BATK_T;B.hit=0;if(nearP())SFX.play('snort')}}
 else if(B.st==='atk'){   // húc thẳng theo hướng đã khoá: né sang bên hoặc Phóng xuyên qua để tránh
  B.at-=dt;const k=1-B.at/BATK_T;
  if(k<.55){const sp=330*(1-k/.55*.75);step(B.cx*sp*dt,B.cy*sp*dt);if(Math.random()<dt*30)dust(B.x-B.cx*26,B.y-2,1,-B.cx*50,0,30)}
  if(!B.hit&&k>.08&&k<.6&&Math.hypot(P.x-B.x,(P.y-B.y)*1.2)<(B.boss?90:62)){B.hit=1;hurtPlayer(B.atk,B.x,B.y)}
  if(B.at<=0){B.st='chase';B.cd=1.1+Math.random()*.5;if(!B.hit)floats.push({x:B.x,y:B.y-BSH-12,t:.6,s:'Hụt',c:'#bfeee0'})}}
 else if(B.st==='rtele'){   // báo trước tông thẳng: hiện đường tông trên mặt đất, 30% đầu còn xoay theo người chơi rồi khoá hướng
  B.tt-=dt;
  if(B.tt>B.tt0*.7){const n=Math.hypot(dx,dy)||1;B.cx=dx/n;B.cy=dy/n;B.rlen=B.wolf?Math.min(330,Math.max(200,d+70)):Math.min(480,Math.max(260,d+130))}
  B.dir=boarDir(B.cx,B.cy);if(Math.random()<dt*14)dust(B.x-B.cx*30,B.y-2,1,-B.cx*50,0,30,.9);
  if(B.tt<=0){B.st='rush';B.rd=0;B.hit=0;B.rsx=B.x;B.rsy=B.y;if(nearP()){SFX.play('snort');shake(2,.12)}}}
 else if(B.st==='rush'){   // lao thẳng theo đường đã khoá: tránh ra khỏi đường hoặc Phóng xuyên qua (né hoàn hảo)
  const want=(B.wolf?780:RUSH_SP)*dt,ox=B.x,oy=B.y;step(B.cx*want,B.cy*want);const got=Math.hypot(B.x-ox,B.y-oy);B.rd+=got;
  if(Math.random()<dt*40)dust(B.x-B.cx*26,B.y-2,1,-B.cx*70,0,40);
  if(!B.hit&&Math.hypot(P.x-B.x,(P.y-B.y)*1.2)<(B.boss?95:66)){B.hit=1;hurtPlayer(Math.round(B.atk*(B.wolf?1.5:1.8)),B.x-B.cx*40,B.y-B.cy*40)}
  if(got<want*.35){if(ES.wall&&Math.hypot(B.x-ES.wall.x,B.y-ES.wall.y)<140)wallHit(2);B.st='chase';B.stun=.9;B.rcd=5+Math.random()*3;B.cd=1;shake(3,.15);dust(B.x+B.cx*20,B.y-4,8,0,0,80,1.2);if(nearP())SFX.play('hitH');
   floats.push({x:B.x,y:B.y-BSH*B.sc-24,t:1,s:'Choáng!',c:'#ffd27a'})}   // đâm vào vật cản: choáng, cơ hội phản công
  else if(B.rd>=B.rlen){B.st='chase';B.rcd=5+Math.random()*3-B.lv*.3;B.cd=.8;if(!B.hit)floats.push({x:B.x,y:B.y-BSH*B.sc-12,t:.6,s:'Hụt',c:'#bfeee0'})}}
}
// đường tông vẽ trên mặt đất (dưới nhân vật): khung mờ + phần đỏ lan dần tới lúc lao
function drawBoarLanes(){
 if(!FIGHT())return;
 for(const b of BOARS){if(b.st!=='rtele'&&b.st!=='tele')continue;
  if(Math.abs(b.x-P.x)>1100||Math.abs(b.y-P.y)>800)continue;
  const L=b.st==='rtele'?b.rlen:150,W=(b.st==='rtele'?(b.wolf?58:RUSH_W):56)*(b.boss?1.5:1),k=b.st==='rtele'?1-b.tt/b.tt0:1-b.tt/(b.wolf?WTELE:TELE_T),a=Math.atan2(b.cy,b.cx);
  ctx.save();ctx.translate(b.x,b.y-6);ctx.rotate(a);
  ctx.fillStyle='rgba(255,60,40,.14)';ctx.fillRect(0,-W/2,L,W);
  ctx.fillStyle='rgba(255,70,40,'+(.22+.18*k)+')';ctx.fillRect(0,-W/2,L*k,W);
  ctx.strokeStyle='rgba(255,90,60,'+(.5+.4*Math.sin(b.t*20)*k)+')';ctx.lineWidth=2;ctx.strokeRect(0,-W/2,L,W);
  ctx.fillStyle='rgba(255,220,200,.55)';   // mũi tên chỉ hướng
  for(let s=50;s<L-20;s+=70){ctx.beginPath();ctx.moveTo(s,-W*.28);ctx.lineTo(s+22,0);ctx.lineTo(s,W*.28);ctx.lineTo(s+8,0);ctx.closePath();ctx.fill()}
  ctx.restore()}
}
// vẽ một khung của sheet đã phủ một màu (nháy trắng khi trúng đòn, nháy đỏ khi báo trước)
const TC=document.createElement('canvas');TC.width=Math.max(BC,WLC,RKC,R2C);TC.height=Math.max(BH,WLH,RKH,R2H);const tcx=TC.getContext('2d');
function tinted(sx,sy,col,im=boarImg,cw=BC,ch=BH){return tintC(im,sx,sy,cw,ch,col)}
function drawBoar(){
 if(B.boss){if(B.rock)drawKing();else drawBoss();return}
 boarFxBack();
 const row=B.dir==='down'?0:B.dir==='up'?1:2;
 let f,grp=B.st,ox=0,oy=0,al=1;
 if(B.st==='dead'){if(B.ft>3.3)return;f=B.ft<.22?0:B.ft<.5?1:2;if(B.ft>2.3){const k=B.ft-2.3;al=Math.max(0,1-k);oy=k*6}}   // nằm một lúc rồi chìm, mờ dần
 else if(B.st==='tele'||B.st==='rtele'||B.st==='ptele'){grp='atk';f=0;ox=Math.sin(B.t*42)*1.6}
 else if(B.st==='pounce'){grp='atk';f=1}
 else if(B.st==='rush'){grp='atk';f=2+(Math.floor(B.t*14)%2)}
 else if(B.st==='atk'){const k=1-B.at/BATK_T;f=k<.3?1:k<.6?2:3}
 else if(B.st==='howl'||B.st==='tcc'){grp='fear';f=Math.floor(B.t*4)%2}
 else f=Math.floor(B.t*({idle:3,move:6,chase:B.wolf?12:10,fear:11})[B.st])%4;
 if(B.wolf){if(B.st==='rush'){f=1}else if(B.stun>0&&B.st!=='dead'&&B.st!=='howl'){grp='fear';f=2+(Math.floor(B.t*8)%2)}}   // sói: bay người khi vồ, rụt lại khi trúng đòn
 const R2=B.rock&&(B.st==='petri'||B.st==='stele');   // Hoá Đá / Thạch Thứ: sheet riêng (nhóm 0 cuộn mình, nhóm 1 dậm chân)
 if(R2){const k=1-B.tt/B.tt0;grp=B.st==='petri'?'idle':'move';f=B.st==='petri'?(k<.08?1:k<.16?2:k>.93?1:3):(k<.45?0:k<.75?1:k<.9?2:3)}
 const IM=R2?rock2Img:B.rock?rockImg:B.wolf?wolfImg:boarImg,cw=R2?R2C:B.rock?RKC:B.wolf?WLC:BC,ch=R2?R2H:B.rock?RKH:B.wolf?WLH:BH,dw=cw*BSH/BH,dh=ch*BSH/BH;
 if(B.fin>0)al=Math.min(al,1-B.fin/.6);   // hiện dần khi xuất hiện lại
 const sy=(SI[grp]*3+row)*ch,sx=f*cw;
 ctx.save();ctx.translate(B.x+ox,B.y+oy);ctx.globalAlpha=al;
 if(B.lv>=4&&B.st!=='dead'){glow(B.lv===4?'180,120,255':B.lv===5?'255,170,80':'255,80,60',0,-10,52*B.sc,16*B.sc,al*(.45+.15*Math.sin(B.t*3)))}   // hào quang yêu thú tầng cao
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,-2,36*B.sc,8*B.sc,0,0,7);ctx.fill();
 if(B.jz)ctx.translate(0,-B.jz);   // sói đang vồ: bay lên khỏi bóng
 ctx.scale(B.sc,B.sc);if(B.dir==='left')ctx.scale(-1,1);
 ctx.drawImage(IM,sx,sy,cw,ch,-dw/2,-dh,dw,dh);
 if(B.fl>0){ctx.globalAlpha=al*Math.min(1,B.fl/.1)*.85;ctx.drawImage(tinted(sx,sy,'#fff',IM,cw,ch),0,0,cw,ch,-dw/2,-dh,dw,dh)}
  else if(B.st==='tele'||B.st==='rtele'||B.st==='ptele'||B.st==='stele'){ctx.globalAlpha=al*(.2+.35*(.5+.5*Math.sin(B.t*26)));ctx.drawImage(tinted(sx,sy,'#ff3b2f',IM,cw,ch),0,0,cw,ch,-dw/2,-dh,dw,dh)}
 ctx.restore();
 boarFxFront();
 if(B.st!=='dead'&&al>.5){
  const hy=B.y-BSH*B.sc-8;
  ctx.fillStyle='#e6f2ef';ctx.fillRect(B.x-22,hy,44,5);
  ctx.fillStyle=B.st==='fear'?'#e6b84a':'#d65a5a';ctx.fillRect(B.x-22,hy,44*slTi(B),5);slHoi(B,B.x,hy,5);
  ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.7)';const s=(B.wolf&&B.lead&&!B.tc?'👑 Đầu Đàn':B.rock&&B.lead?'👑 Thạch Giáp Thú Vương':bName(B))+' · '+lvTxt(B);
  ctx.strokeText(s,B.x,hy-4);ctx.fillStyle=tenMau(B);ctx.fillText(s,B.x,hy-4)}
}

// ===== khung mục tiêu (toạ độ màn hình), phần vẽ khung ở giao-dien.js =====
// chỗ đặt: giữa khung trạng thái và cụm nút góc phải; hẹp quá thì xuống hàng dưới, rất hẹp thì nằm giữa lệnh bài và bản đồ nhỏ
let hdR=0,hdRt=-9;function hudR(){if(t0-hdRt>.5||t0<hdRt){hdRt=t0;hdR=VW-170;for(const e of [caiBtn,fsBtn,document.getElementById('chtB')]){if(!e)continue;const r=e.getBoundingClientRect();if(r.width)hdR=Math.min(hdR,r.left)}}return hdR}
const tgtOn=()=>FIGHT()&&!!TGT.b&&TGT.t>0;
function tgtBox(b){const a=gdPhai()+4,z=hudR()-8,w=b.boss||b.tc||b.tcf?290:226;if(z-a>=200){const k=Math.min(w,z-a);return {w:k,x:a+(z-a-k)/2,y:26}}
 const q=VW-174-a;if(q>=186){const k=Math.min(w,q);return {w:k,x:a+(q-k)/2,y:54}}
 const l=gdTrai(),r=VW-176,k=Math.max(190,Math.min(w,r-l));return {w:k,x:Math.max(8,l+(r-l-k)/2),y:gdNgang()?100:214}}
// mặt yêu thú trong vòng tròn bán kính 17 quanh (ax, ay)
function tgtMat(b,ax,ay){ctx.save();ctx.beginPath();ctx.arc(ax,ay,17,0,7);ctx.fillStyle='#2a3a36';ctx.fill();ctx.clip();
 if(b.yt)ytAvatar(b,ax,ay);else if(b.rock&&b.boss){if(kingImg.complete)ctx.drawImage(kingImg,78,70,100,100,ax-19,ay-17,38,38)}else if(b.boss){if(bossImg.complete)ctx.drawImage(bossImg,62,22,128,128,ax-19,ay-17,38,38)}else if(b.rock){if(rockImg.complete)ctx.drawImage(rockImg,84,46,100,100,ax-19,ay-17,38,38)}else if(b.wolf&&b.tc&&SOI2.complete)ctx.drawImage(SOI2,90,122,110,110,ax-19,ay-17,38,38);else if(b.wolf){if(wolfImg.complete)ctx.drawImage(wolfImg,72,14,92,92,ax-19,ay-17,38,38)}else if(boarImg.complete)ctx.drawImage(boarImg,52,18,106,106,ax-19,ay-17,38,38);ctx.restore()}
