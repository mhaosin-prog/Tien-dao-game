// Dược liệu mọc hoang ở Hoang Dã: Nhất Phẩm mọc rải rác khắp nơi; Nhị Phẩm hiếm, mọc ở ổ lợn Huyết Nha Lĩnh và vùng sâu hai map (trucco.js).
// Lại gần bấm "🌿 Hái …" để hái. Hái xong chỗ khác sẽ mọc lại sau một lúc.
const WHERB=[],WH_MAX=22,WH_RESP=16,WH2_TRY=45,WH2_P=.3;
let whT=0,wh2T=WH2_TRY,whAct=null;
const pickBtn=document.getElementById('pickBtn');
function whSpot(boss){
 for(let k=0;k<120;k++){let x,y;
  if(boss){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*BZ.r*.8;x=BZ.x+Math.cos(a)*r;y=BZ.y+Math.sin(a)*r*.7}
  else{x=BR.x0+80+Math.random()*(BR.x1-BR.x0-160);y=BR.y0+60+Math.random()*(BR.y1-BR.y0-120);if(inBossZone(x,y,2*TL))continue}
  if(!walkWild(x,y,1)||!wReach(x,y))continue;if(WHERB.some(h=>Math.hypot(h.x-x,h.y-y)<160))continue;
  if(Math.hypot(x-47.5*TL,y-3*TL)<500)continue;   // không mọc sát lối vào
  return [x,y]}
 return null;
}
function whSpawn(boss){const pos=whSpot(boss);if(!pos)return;const L=boss?HERBS.filter(h=>h.grade==='Nhị Phẩm'):HERBS.filter(h=>h.grade==='Nhất Phẩm');
 const it=L[(Math.random()*L.length)|0];WHERB.push({id:tdHoang(it),x:pos[0],y:pos[1],t:Math.random()*6,rare:boss?1:0,fin:.8})}
(function(){for(let i=0;i<WH_MAX;i++)whSpawn(false)})();
function updateWildHerbs(dt){
 for(const h of WHERB){h.t+=dt;if(h.fin>0)h.fin-=dt}
 const n1=WHERB.filter(h=>!h.rare).length;
 if(n1<WH_MAX){whT+=dt;if(whT>=WH_RESP){whT=0;whSpawn(false)}}else whT=0;
 if(!WHERB.some(h=>h.rare&&!h.lh)){wh2T-=dt;if(wh2T<=0){wh2T=WH2_TRY;if(Math.random()<WH2_P){whSpawn(true);if(scene==='wild')toast('Nghe đồn Huyết Nha Lĩnh vừa mọc một gốc linh dược hiếm…')}}}
 // nút hái
 const ok=yON()&&started&&!P.lock&&!P.ks&&P.ko<=0&&!FD.to;let best=null,bd=80;
 if(ok)for(const h of WHERB){if((h.sc||'wild')!==scene)continue;const d=Math.hypot(P.x-h.x,(P.y-h.y)*1.2);if(d<bd){bd=d;best=h}}
 updatePick(dt);
 whAct=P.pick?null:best;setHid(pickBtn,!whAct);
 if(best){const t='🌿 Hái '+ITEMS[best.id].name;if(pickBtn._t!==t){pickBtn._t=t;pickBtn.querySelector('b').textContent=t}}
}
// hái cần thời gian: Nhất Phẩm 3 giây, Nhị Phẩm 20 giây, Tam Phẩm 40 giây. Di chuyển, đánh, Phóng hay bị tấn công đều làm ngắt.
// Hái Nhị Phẩm trong khu boss làm lộ thân (Ám tàng hình mất tác dụng) suốt lúc hái.
const PICK_T={0:3,1:20,2:40},WH_C=['#bfeec0','#ffb0ff','#ffe08a'];
pickBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const h=whAct;if(!h||P.ks||P.pick)return;if(INV.length>=INV_CAP+INV_X&&!invN(h.id)){toast('Nhẫn trữ vật đã đầy, chưa hái được');return}
 setMed(0);P.atk=0;P.dash=0;P.dir=angDir(Math.atan2(h.y-P.y,h.x-P.x));P.pick={h,t:0,T:PICK_T[h.rare]*TD_HAI[tdTuoi(h.id)]};
 if(h.rare){elReveal();toast('Linh khí dược liệu dao động… bị phát hiện rồi!')}});
const movingInput=()=>!!(joy.x||joy.y||(typeof held!=='undefined'&&(held.left||held.right||held.up||held.down)));
function pickCancel(why){const k=P.pick;P.pick=null;floats.push({x:P.x,y:P.y-150,t:.9,s:why||'Bị ngắt',c:'#ff9a8a'})}
function updatePick(dt){
 const k=P.pick;if(!k)return;
 if((k.h.sc||'wild')!==scene||WHERB.indexOf(k.h)<0){P.pick=null;return}
 if(P.hurt>0){pickCancel('Bị tấn công, ngắt hái');return}
 if(movingInput()||P.ks||P.atk>0||P.dash>0||P.ko>0){pickCancel('Ngắt hái');return}
 if(k.h.rare)elReveal();   // lộ thân suốt lúc hái
 k.t+=dt;if(Math.random()<dt*(k.h.rare?10:5))spark(k.h.x+(Math.random()-.5)*26,k.h.y-16,WH_C[k.h.rare],1,40,.5,14);
 if(k.t>=k.T){P.pick=null;const h=k.h,i=WHERB.indexOf(h),it=ITEMS[h.id],n=h.rare?1:1+(Math.random()<.35?1:0);
  if(INV.length>=INV_CAP+INV_X&&!invN(h.id)){toast('Nhẫn trữ vật đã đầy');return}
  WHERB.splice(i,1);invAdd(h.id,n);floats.push({x:h.x,y:h.y-40,t:1.1,s:'+'+n+' '+it.name,c:WH_C[h.rare],big:h.rare?1:0});
  spark(h.x,h.y-20,WH_C[h.rare],h.rare?14:6,70,.6,30);SFX.play(h.rare?'perfect':'absorb');charPanel.refresh()}
}
const _whSprite=kpSprite;kpSprite=function(){if(P.pick&&!P.ks){const f=Math.floor(P.pick.t*2.5)%2?2:3;return [KP_IMG.hauthu,KP_DIM.hauthu[0],KP_DIM.hauthu[1],f]}return _whSprite()};   // cúi xuống hái
// thanh tiến độ hái trên đầu nhân vật
function drawPickBar(){const k=P.pick;if(!k||!yON())return;const w=76,h=8,x=P.x-w/2,y=P.y+16,f=Math.min(1,k.t/k.T);
 ctx.save();ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(x-2,y-2,w+4,h+4);ctx.fillStyle=['#8fe8a0','#e08aff','#ffc850'][k.h.rare];ctx.fillRect(x,y,w*f,h);
 ctx.font='bold 11px system-ui';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.75)';const s='Đang hái '+ITEMS[k.h.id].name+' · '+Math.ceil(k.T-k.t)+'s';
 ctx.strokeText(s,P.x,y+h+14);ctx.fillStyle="#fff";ctx.fillText(s,P.x,y+h+14);ctx.restore()}
function drawWildHerbs(){
 if(!yON())return;
 for(const h of WHERB){if((h.sc||'wild')!==scene||h.x<VIEW.x0-60||h.x>VIEW.x1+60||h.y<VIEW.y0-60||h.y>VIEW.y1+60)continue;
  const it=ITEMS[h.id],img=herbImg(it),s=[38,46,58][h.rare],b=Math.sin(h.t*2.2)*2,al=h.fin>0?1-h.fin/.8:1,pul=.5+.5*Math.sin(h.t*3);
  ctx.save();ctx.globalAlpha=al;
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(h.x,h.y,s*.42,s*.14,0,0,7);ctx.fill();
  glow(['180,255,190','255,140,255','255,205,90'][h.rare],h.x,h.y-s*.4,s*(h.rare?.95:.7),s*(h.rare?.95:.7),(h.rare?.45:.22)+pul*.15);
  {const tg=tdTuoi(h.id);if(tg)glow(hexRgb(TD_C[tg]).toString(),h.x,h.y-s*.5,s*(.8+.2*tg),s*(.8+.2*tg),.45+.25*pul)}
  if(img.complete)ctx.drawImage(img,h.x-s/2,h.y-s+b,s,s);
  if(h.rare&&Math.random()<.08)spark(h.x+(Math.random()-.5)*30,h.y-s*.6,h.rare>1?'#ffe9a0':'#ffd0ff',1,30,.6,10);
  ctx.restore()}
}
