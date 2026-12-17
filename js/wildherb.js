// Dược liệu mọc hoang ở Hoang Dã: Nhất Phẩm mọc rải rác khắp nơi; Nhị Phẩm hiếm, chỉ mọc trong khu boss Huyết Nha Lĩnh.
// Lại gần bấm "🌿 Hái …" để hái. Hái xong chỗ khác sẽ mọc lại sau một lúc.
const WHERB=[],WH_MAX=14,WH_RESP=25,WH2_TRY=45,WH2_P=.3;
let whT=0,wh2T=WH2_TRY,whAct=null;
const pickBtn=document.getElementById('pickBtn');
function whSpot(boss){
 for(let k=0;k<120;k++){let x,y;
  if(boss){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*BZ.r*.8;x=BZ.x+Math.cos(a)*r;y=BZ.y+Math.sin(a)*r*.7}
  else{x=BR.x0+80+Math.random()*(BR.x1-BR.x0-160);y=BR.y0+60+Math.random()*(BR.y1-BR.y0-120);if(inBossZone(x,y,2*TL))continue}
  if(!walkWild(x,y,1))continue;if(WHERB.some(h=>Math.hypot(h.x-x,h.y-y)<160))continue;
  if(Math.hypot(x-47.5*TL,y-3*TL)<500)continue;   // không mọc sát lối vào
  return [x,y]}
 return null;
}
function whSpawn(boss){const pos=whSpot(boss);if(!pos)return;const L=boss?HERBS.filter(h=>h.grade==='Nhị Phẩm'):HERBS.filter(h=>h.grade==='Nhất Phẩm');
 const it=L[(Math.random()*L.length)|0];WHERB.push({id:it.id,x:pos[0],y:pos[1],t:Math.random()*6,rare:boss?1:0,fin:.8})}
(function(){for(let i=0;i<WH_MAX;i++)whSpawn(false)})();
function updateWildHerbs(dt){
 for(const h of WHERB){h.t+=dt;if(h.fin>0)h.fin-=dt}
 const n1=WHERB.filter(h=>!h.rare).length;
 if(n1<WH_MAX){whT+=dt;if(whT>=WH_RESP){whT=0;whSpawn(false)}}else whT=0;
 if(!WHERB.some(h=>h.rare)){wh2T-=dt;if(wh2T<=0){wh2T=WH2_TRY;if(Math.random()<WH2_P){whSpawn(true);if(scene==='wild')toast('Nghe đồn Huyết Nha Lĩnh vừa mọc một gốc linh dược hiếm…')}}}
 // nút hái
 const ok=scene==='wild'&&started&&!P.lock&&!P.ks&&P.ko<=0&&!FD.to;let best=null,bd=80;
 if(ok)for(const h of WHERB){const d=Math.hypot(P.x-h.x,(P.y-h.y)*1.2);if(d<bd){bd=d;best=h}}
 whAct=best;setHid(pickBtn,!best);
 if(best){const t='🌿 Hái '+ITEMS[best.id].name;if(pickBtn._t!==t){pickBtn._t=t;pickBtn.querySelector('b').textContent=t}}
}
pickBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const h=whAct;if(!h||P.ks)return;
 setMed(0);P.atk=0;P.dash=0;const a=Math.atan2(h.y-P.y,h.x-P.x);P.dir=angDir(a);P.ks={k:'f-pick',t:0,T:.7,a,tg:null,ev:0,hit:new Set(),herb:h}});
KPD['f-pick']={T:.7};KP_EV['f-pick']=[.4];
const _whEvent=kpEvent;kpEvent=function(K,d){if(K.k!=='f-pick')return _whEvent(K,d);const h=K.herb,i=WHERB.indexOf(h);if(i<0)return;
 WHERB.splice(i,1);const it=ITEMS[h.id],n=h.rare?1:1+(Math.random()<.35?1:0);
 if(INV.length>=INV_CAP&&!invN(h.id)){toast('Nhẫn trữ vật đã đầy');WHERB.push(h);return}
 invAdd(h.id,n);floats.push({x:h.x,y:h.y-40,t:1.1,s:'+'+n+' '+it.name,c:h.rare?'#ffb0ff':'#bfeec0',big:h.rare?1:0});
 spark(h.x,h.y-20,h.rare?'#ffb0ff':'#bfeec0',h.rare?14:6,70,.6,30);SFX.play(h.rare?'perfect':'absorb');charPanel.refresh()};
const _whSprite=kpSprite;kpSprite=function(){const K=P.ks;if(K&&K.k==='f-pick'){const t=K.t;return [KP_IMG.hauthu,KP_DIM.hauthu[0],KP_DIM.hauthu[1],t<.2?0:t<.55?2:3]}return _whSprite()};
function drawWildHerbs(){
 if(scene!=='wild')return;
 for(const h of WHERB){if(h.x<VIEW.x0-60||h.x>VIEW.x1+60||h.y<VIEW.y0-60||h.y>VIEW.y1+60)continue;
  const it=ITEMS[h.id],img=herbImg(it),s=h.rare?46:38,b=Math.sin(h.t*2.2)*2,al=h.fin>0?1-h.fin/.8:1,pul=.5+.5*Math.sin(h.t*3);
  ctx.save();ctx.globalAlpha=al;
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(h.x,h.y,s*.42,s*.14,0,0,7);ctx.fill();
  glow(h.rare?'255,140,255':'180,255,190',h.x,h.y-s*.4,s*(h.rare?.95:.7),s*(h.rare?.95:.7),(h.rare?.45:.22)+pul*.15);
  if(img.complete)ctx.drawImage(img,h.x-s/2,h.y-s+b,s,s);
  if(h.rare&&Math.random()<.08)spark(h.x+(Math.random()-.5)*30,h.y-s*.6,'#ffd0ff',1,30,.6,10);
  ctx.restore()}
}
