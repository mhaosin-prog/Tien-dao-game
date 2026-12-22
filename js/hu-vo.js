// Hư Vô Pháp Tắc: người giác ngộ Quy Tắc Vô (0,1% mỗi lần khai mở thành công)
// 1) cảnh khai mở riêng: trời tối sầm, lỗ đen nuốt linh khí rồi vỡ tung, chữ "Hư Vô Pháp Tắc · Giáng Thế"
// 2) hào quang thường trực: hạt hư vô xoay quanh người, chạy để lại vệt bóng
// 3) nội tại: đòn đánh bỏ qua 30% phòng thủ, thỉnh thoảng xé không gian xuyên toàn bộ; hạ yêu thú thì Thôn Phệ hút lại linh khí
const VOID_IMG={hole:loadImg('fx/void-hole.webp'),ab:loadImg('fx/void-absorb.webp'),rift:loadImg('fx/void-rift.webp'),mote:loadImg('fx/void-mote.webp')};
const VOID_PIERCE=.3,VOID_PROC=.12,VOID_CD=.8,VOID_DEV=.06,VOID_DEV_BOSS=.25;
const VS={proc:0,cd:0,fx:[],motes:[],trail:[],fly:[],tr:0,cine:null};
const hasVoid=()=>P.law==='vo';
const voidOn=()=>hasVoid()&&P.lv>=1;
// phòng thủ yêu thú sau khi bị Hư Vô xuyên (gọi trong mọi công thức sát thương của người chơi)
function voidDef(D){
 D*=amCut(B);   // Ám Thực ăn mòn phòng thủ
 if(!voidOn()||!(D>0))return D;
 if(VS.cd<=0&&Math.random()<VOID_PROC){VS.proc=1;VS.cd=VOID_CD;return 0}   // Hư Vô Trảm: xuyên toàn bộ phòng thủ
 return D*(1-VOID_PIERCE);
}
// ===== hiệu ứng một lần =====
function voidFx(k,x,y,s,dur,o={}){VS.fx.push(Object.assign({k,x,y,s,dur,t:0},o))}
function voidRift(b){
 const sc=b.sc||1;voidFx('rift',b.x,b.y-40*sc,150*sc,.42,{flip:Math.random()<.5});
 floats.push({x:b.x,y:b.y-BSH*sc-26,t:.9,s:'Hư Vô',c:'#e6c2ff'});SFX.play('rift');
}
function voidDevour(b,test){
 const g=Math.round(ST.mp*(b.boss?VOID_DEV_BOSS:VOID_DEV));if(g<=0&&!test)return;
 P.mp=Math.min(ST.mp,P.mp+g);
 const sc=b.sc||1,n=gfxFx()?6:3;
 for(let i=0;i<n;i++)VS.fly.push({x:b.x+(Math.random()-.5)*40*sc,y:b.y-30*sc-Math.random()*30,t:-i*.05,d:.45+Math.random()*.15,v:[0,1,6,7][i%4],s:14});
 setTimeout(()=>{voidFx('ab',0,0,180,.6,{follow:1});floats.push({x:P.x,y:P.y-150,t:1.2,s:g>0?'Thôn Phệ +'+g+' Linh Khí':'Thôn Phệ',c:'#d8b0ff'});SFX.play('devour')},380);
}
// ===== hào quang =====
function moteNew(m){
 const r=Math.random();m.v=r<.3?0:r<.5?1:r<.7?2+(Math.random()*2|0):r<.85?6+(Math.random()*2|0):4+(Math.random()*2|0);
 m.a=Math.random()*6.28;m.r=44+Math.random()*18;m.h=Math.random()*46;m.sp=(.6+Math.random()*.7)*(Math.random()<.5?-1:1);
 m.t=0;m.life=2.2+Math.random()*2;m.s=(m.v<2?16:20)+Math.random()*8;m.rot=(Math.random()-.5)*.8;return m;
}
function voidUpdate(dt){
 if(VS.cd>0)VS.cd-=dt;VS.proc=0;
 for(let i=VS.fx.length-1;i>=0;i--){VS.fx[i].t+=dt;if(VS.fx[i].t>=VS.fx[i].dur)VS.fx.splice(i,1)}
 for(let i=VS.fly.length-1;i>=0;i--){const f=VS.fly[i];f.t+=dt;if(f.t>=f.d)VS.fly.splice(i,1)}
 if(VS.cine)voidCineUpdate(dt);
 const on=hasVoid()||VS.force,N=on?[4,6,8][gfxFx()]||6:0;
 while(VS.motes.length<N){const m=moteNew({});m.t=Math.random()*m.life;VS.motes.push(m)}
 VS.motes.length=Math.min(VS.motes.length,N);
 for(const m of VS.motes){m.t+=dt;m.a+=m.sp*dt;if(m.t>=m.life)moteNew(m)}
 for(let i=VS.trail.length-1;i>=0;i--){const q=VS.trail[i];q.t+=dt;q.y-=q.vy*dt;if(q.t>=q.life)VS.trail.splice(i,1)}
 if(on&&P.moving){VS.tr-=dt;if(VS.tr<=0&&VS.trail.length<[10,22,34][gfxFx()]){VS.tr=P.run?.05:.1;
  VS.trail.push({x:P.x+(Math.random()-.5)*22,y:P.y-8-Math.random()*40,v:Math.random()<.6?2+(Math.random()*2|0):6+(Math.random()*2|0),t:0,life:.55+Math.random()*.3,s:14+Math.random()*8,vy:10+Math.random()*16,rot:(Math.random()-.5)*1.2})}}
}
function moteDraw(v,x,y,s,a,rot=0){
 const img=VOID_IMG.mote;if(!img.complete||a<=0)return;
 ctx.globalAlpha=Math.min(1,a);
 if(rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.drawImage(img,v*64,0,64,64,-s/2,-s/2,s,s);ctx.restore()}
 else ctx.drawImage(img,v*64,0,64,64,x-s/2,y-s/2,s,s);
}
function moteGlow(x,y,s,a){   // quầng tím mờ quanh hạt (đồ hoạ cao)
 const g=ctx.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,'rgba(170,90,255,'+(.35*a)+')');g.addColorStop(1,'rgba(170,90,255,0)');
 ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(x-s,y-s,s*2,s*2);ctx.globalCompositeOperation='source-over';
}
function voidAura(front){
 if(!(hasVoid()||VS.force)||VS.cine&&VS.cine.t<2.6)return;
 const st=typeof stealthOn==='function'&&stealthOn()?.35:1,glow=gfxFx()>=1;ctx.save();
 if(!front)for(const q of VS.trail){const k=q.t/q.life,a=(1-k)*.8*st;moteDraw(q.v,q.x,q.y,q.s*(1-k*.4),a,q.rot)}
 for(const m of VS.motes){const sn=Math.sin(m.a);if(front!==(sn>=0))continue;
  const x=P.x+Math.cos(m.a)*m.r,y=P.y-26-m.h+sn*m.r*.32+Math.sin(P.t*2+m.a)*3,a=Math.sin(Math.PI*m.t/m.life)*.95*st;
  if(glow)moteGlow(x,y,m.s*1.1,a);moteDraw(m.v,x,y,m.s*(front?1:.85),a*(front?1:.8),m.rot)}
 ctx.restore();
}
{const _b=elemBack;elemBack=function(){_b();voidAura(false)}}
{const _f=elemFront;elemFront=function(){_f();voidAura(true)}}
// ===== cảnh khai mở =====
const VCF=[0,.25,.5,.75,1,1.45,1.9,2.3,2.6],VC_END=3.3;   // thời điểm bắt đầu từng khung của lỗ đen
function voidCine(){
 VS.cine={t:0,f:-1};SFX.play('voidOpen');
 let el=document.getElementById('voidTitle');
 if(!el){el=document.createElement('div');el.id='voidTitle';el.innerHTML='<b>HƯ VÔ PHÁP TẮC</b><i>· Giáng Thế ·</i>';document.body.appendChild(el)}
 el.classList.remove('on');void el.offsetWidth;setTimeout(()=>el.classList.add('on'),950);setTimeout(()=>el.classList.remove('on'),3600);
}
function voidCineUpdate(dt){
 const c=VS.cine;c.t+=dt;let f=0;while(f<7&&c.t>=VCF[f+1])f++;
 if(f!==c.f){c.f=f;if(f===4){shake(3,.6);SFX.play('crack')}if(f===7){shake(7,.45);SFX.play('voidBurst');const [x,y]=DANT();for(let i=0;i<3;i++)ringFx(x,y,'#b06aff',14,150+i*40,.8,4)}}
 if(c.t>=VC_END)VS.cine=null;
}
function drawVoidCine(){
 const c=VS.cine;if(!c)return;const t=c.t,[x,y]=DANT();
 const da=t<.35?t/.35:t<2.6?1:Math.max(0,1-(t-2.6)/.6);
 ctx.globalAlpha=1;ctx.fillStyle='rgba(6,0,16,'+(.8*da)+')';ctx.fillRect(cam.x-4000,cam.y-4000,8000,8000);
 if(t>=VCF[8])return;const f=c.f,S=205,img=VOID_IMG.hole;
 const coreK=f<3?0:f===3?.35:f<7?1:0;   // lõi đen tuyệt đối giữa lỗ đen
 if(coreK){const r=S*.17*coreK*(1+Math.sin(t*14)*.02),g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.8,'rgba(0,0,0,.95)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
 if(img.complete){const k=(t-VCF[f])/(VCF[f+1]-VCF[f]);ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(x,y);ctx.rotate(-t*1.6);
  const s=S*(f===7?1+k*.35:1);ctx.globalAlpha=f===7?1-k*.6:1;ctx.drawImage(img,(f%4)*256,(f>>2)*256,256,256,-s/2,-s/2,s,s);ctx.restore()}
 if(gfxFx()&&f>=1&&f<7)for(let i=0;i<3;i++){const a=t*3+i*2.1,R=S*(.55-((t*.8+i*.33)%1)*.4);moteDraw([2,3,6][i],x+Math.cos(a)*R,y+Math.sin(a)*R*.6,12,.9,a)}   // hạt bị hút vào
}
// ===== vẽ hiệu ứng một lần =====
function drawVoidFx(){
 ctx.save();ctx.globalCompositeOperation='lighter';
 for(const f of VS.fx){const img=VOID_IMG[f.k];if(!img.complete)continue;const fr=Math.min(5,Math.floor(f.t/f.dur*6)),x=f.follow?P.x:f.x,y=f.follow?P.y-60:f.y;
  ctx.globalAlpha=1;ctx.save();ctx.translate(x,y);if(f.flip)ctx.scale(-1,1);ctx.drawImage(img,fr*192,0,192,192,-f.s/2,-f.s/2,f.s,f.s);ctx.restore()}
 ctx.globalCompositeOperation='source-over';
 for(const q of VS.fly){if(q.t<0)continue;const k=Math.min(1,q.t/q.d),e=k*k,tx=P.x,ty=P.y-60;   // hạt bay về người chơi
  const x=q.x+(tx-q.x)*e+Math.sin(k*Math.PI)*24,y=q.y+(ty-q.y)*e-Math.sin(k*Math.PI)*30;moteDraw(q.v,x,y,q.s*(1-k*.4),1-k*.3,k*6)}
 ctx.restore();
}
{const _d=drawFxTop;drawFxTop=function(){_d();ctx.save();try{drawVoidFx();drawVoidCine()}finally{ctx.restore()}}}
{const _u=updateElem;updateElem=function(dt){_u(dt);voidUpdate(dt)}}
// ===== móc vào chiến đấu =====
{const _h=hitBoar;hitBoar=function(d,o={}){const b=B;_h(d,o);if(VS.proc&&b){VS.proc=0;voidRift(b)}}}
{const _k=boarDie;boarDie=function(kb){const b=B;_k(kb);if(voidOn()&&ST.mp>0&&b)voidDevour(b)}}
