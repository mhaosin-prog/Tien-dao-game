// Thanh Lang (sói xám): sống theo bầy 3–6 con ở Thâm Lâm (Tây) và Rừng Trúc (Đông).
// Mỗi bầy có một con Đầu Đàn cao hơn cả bầy đúng 1 tầng. Một con bị đánh hay phát hiện người là cả bầy lao vào.
// Đầu Đàn hú (Tru) khi bầy vào trận: cả bầy tăng 30% tốc độ trong 6 giây. Chiêu Vồ: báo hướng rồi nhảy bổ tới, né được.
const PACKS=[],WOLF_RESP=25;
function wolfHome(side){   // điểm đi được trong vùng Tây (side<0) hoặc Đông (side>0), xa lối vào và khu boss
 for(let k=0;k<200;k++){
  const tx=side<0?6+Math.random()*24:66+Math.random()*24,ty=10+Math.random()*40,x=tx*TL,y=ty*TL;
  if(Math.abs(tx-CX)<=Math.abs(ty-CY))continue;   // phải đúng vùng Tây/Đông
  if(wDeep(x,y)<24||inBossZone(x,y,4*TL)||Math.hypot(x-P.x,y-P.y)<700)continue;
  let ok=walkWild(x,y,1);for(let a=0;a<6&&ok;a++)ok=walkWild(x+Math.cos(a)*110,y+Math.sin(a)*80,1);
  if(ok)return [x,y];
 }
 return [side<0?20*TL:76*TL,30*TL];
}
function rollPack(pk){
 const n=3+((Math.random()*4)|0);const [hx,hy]=wolfHome(pk.side),L=Math.min(5,rollBoarLv(hx,hy));   // thành viên tầng 1–5, đầu đàn hơn 1 tầng; càng xa cổng càng mạnh
 pk.hx=hx;pk.hy=hy;pk.L=L;pk.buff=0;pk.howlCd=0;pk.dead=0;pk.rot=Math.random()*6.283;
 pk.m.forEach(w=>{w.st='dead';w.ft=99});
 while(pk.m.length<n){const w=Object.assign(newBoar(hx,hy),{wolf:1,pk});pk.m.push(w);BOARS.push(w)}
 while(pk.m.length>n){const w=pk.m.pop();const i=BOARS.indexOf(w);if(i>=0)BOARS.splice(i,1)}
 pk.m.forEach((w,i)=>{w.lead=i===0?1:0;const a=i/n*6.283+Math.random()*.5,r=i?55+Math.random()*60:0;
  w.x=hx+Math.cos(a)*r;w.y=hy+Math.sin(a)*r*.7;if(!walkWild(w.x,w.y,1)){w.x=hx;w.y=hy}
  setBoarLv(w,L+(w.lead?1:0));Object.assign(w,{st:'idle',tm:.5+Math.random()*2,dir:['down','up','left','right'][(Math.random()*4)|0],fin:.6,kb:0,stun:0,ft:0,fallen:0,fl:0,burn:null,par:0,frz:0,slow:0,hx,hy})});
}
(function(){for(const side of [-1,-1,1,1]){const pk={side,m:[]};PACKS.push(pk);rollPack(pk)}})();
const wolfOff=b=>{const pk=b.pk,i=pk.m.indexOf(b),n=pk.m.length,a=i/n*6.283+pk.rot;return [Math.cos(a)*85,Math.sin(a)*60]};
const wolfSp=b=>130*(b.pk&&b.pk.buff>0?1.3:1);
function wolfHowl(b){const pk=b.pk;pk.buff=6;pk.howlCd=16;
 floats.push({x:b.x,y:b.y-BSH*b.sc-30,t:1,s:'Tru!',c:'#8ff0e6',big:1});if(Math.hypot(b.x-P.x,b.y-P.y)<700){SFX.play('grunt');shake(2,.2)}
 for(const w of pk.m)if(w.st!=='dead'){spark(w.x,w.y-40,'#8ff0e6',8,70,.6,30);if(w.st==='idle'||w.st==='move')w.st='chase'}}
// con đã chết: chờ cả bầy bị hạ rồi sau WOLF_RESP giây cả bầy xuất hiện lại ở chỗ khác (tầng mới)
function wolfDeadTick(){const pk=B.pk;if(!pk)return;if(pk.m.some(w=>w.st!=='dead'))return;if(B!==pk.m[0])return;
 if(Math.min(...pk.m.map(w=>w.ft))>WOLF_RESP)rollPack(pk)}
const W_BUSY={chase:1,tele:1,atk:1,rtele:1,rush:1,howl:1};
function updateWolves(dt){
 if(scene!=='wild')return;
 for(const pk of PACKS){
  if(pk.buff>0)pk.buff-=dt;if(pk.howlCd>0)pk.howlCd-=dt;pk.rot+=dt*.35;
  const alive=pk.m.filter(w=>w.st!=='dead');if(!alive.length)continue;
  // tách nhau ra, không chồng lên một chỗ (trừ con đang vồ)
  for(let i=0;i<alive.length;i++)for(let j=i+1;j<alive.length;j++){const a=alive[i],b=alive[j];if(a.st==='rush'||b.st==='rush')continue;
   const dx=b.x-a.x,dy=(b.y-a.y)*1.4,d=Math.hypot(dx,dy);if(d>=64||d<.01)continue;const push=(64-d)*.5*Math.min(1,dt*8),ux=dx/d,uy=dy/d/1.4;
   let ox=a.x,oy=a.y;a.x-=ux*push;a.y-=uy*push;resolve(a,ox,oy,1);ox=b.x;oy=b.y;b.x+=ux*push;b.y+=uy*push;resolve(b,ox,oy,1)}
  const hot=alive.some(w=>W_BUSY[w.st]);if(!hot)continue;
  // một con vào trận: cả bầy ở gần lao vào (trừ khi người chơi đang tàng hình)
  if(!stealthOn()&&P.ko<=0)for(const w of alive)if((w.st==='idle'||w.st==='move')&&Math.hypot(w.x-P.x,w.y-P.y)<620){w.st='chase';floats.push({x:w.x,y:w.y-BSH*w.sc-12,t:.7,s:'!',c:'#ff6a6a'})}
  const ld=pk.m[0];
  if(ld.st==='chase'&&pk.howlCd<=0&&alive.length>1&&ld.stun<=0&&Math.hypot(ld.x-P.x,ld.y-P.y)<520){ld.st='howl';ld.tt=1;ld.t=0}
 }
}
