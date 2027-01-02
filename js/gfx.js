// Cài đặt đồ hoạ: mở từ nút "Cài đặt" ở menu chính (và trong bảng Hệ Thống). Lưu ở máy (localStorage).
// Chất lượng: Tự động (hạ độ phân giải khi giật) · Thấp · Trung bình · Cao. Khung hình 30 / 60. Hiện FPS.
// Thấp: độ phân giải ×1, bỏ quầng sáng, hạt hiệu ứng còn 35%, làm mịn ảnh thấp → máy yếu chạy được.
const GFX_Q={auto:{n:'Tự động',d:'Tự hạ độ phân giải khi máy chạy không kịp',dpr:2,fx:2,sq:'high'},low:{n:'Thấp',d:'Máy yếu: độ phân giải thấp, ít hiệu ứng, không quầng sáng',dpr:1,fx:0,sq:'low'},
 mid:{n:'Trung bình',d:'Cân bằng: độ phân giải vừa, hiệu ứng vừa',dpr:1.5,fx:1,sq:'medium'},high:{n:'Cao',d:'Máy mạnh: nét nhất, đủ hiệu ứng',dpr:2,fx:2,sq:'high'}};
const GFX=Object.assign({q:'auto',fps:60,show:0},(()=>{try{return JSON.parse(localStorage.getItem('tt-gfx')||'{}')}catch(_){return {}}})());
if(!GFX_Q[GFX.q])GFX.q='auto';
const gfxFx=()=>GFX.q==='auto'&&DPR_CAP<=1.25?1:GFX_Q[GFX.q].fx,gfxGQ=()=>{const q=GFX_Q[GFX.q].sq;return q==='high'&&(GFX.q==='auto'||zoom<.9)?'medium':q},GFX_SQ=()=>GFX_Q[GFX.q].sq;
function gfxSave(){try{localStorage.setItem('tt-gfx',JSON.stringify(GFX))}catch(_){}}
function gfxApply(){DPR_CAP=GFX_Q[GFX.q].dpr;if(GFX.q==='auto'){let v=0;try{v=+localStorage.getItem('tt-dpr')}catch(_){}if(v>=1)DPR_CAP=Math.min(2,v+.25)}   // nhớ mức máy chạy mượt lần trước
 FT.length=0;ftCool=2;resize();fpsTag.hidden=!GFX.show}
// bớt hạt hiệu ứng, bỏ quầng sáng theo mức
{const PM=[.35,.7,1],sc=n=>{const m=PM[gfxFx()];return m>=1?n:Math.max(n>0?1:0,Math.round(n*m))};
 const _d=dust;dust=function(x,y,n,...a){return _d(x,y,sc(n),...a)};
 const _s=spark;spark=function(x,y,c,n,...a){return _s(x,y,c,sc(n),...a)};
 if(typeof shards==='function'){const _h=shards;shards=function(x,y,c,n,...a){return _h(x,y,c,sc(n),...a)}}
 const _g=glow;glow=function(rgb,x,y,rx,ry,a){const f=gfxFx();if(f===0)return;return _g(rgb,x,y,rx,ry,f===1?a*.8:a)}}
// giới hạn 30 hình/giây: bỏ qua khung hình đến sớm (gọi đầu vòng lặp chính)
let gfxLast=0,fpsN=0,fpsT=0;
function gfxSkip(now){if(GFX.fps===30&&now-gfxLast<30)return true;
 if(GFX.show){fpsN++;if(now-fpsT>=500){fpsTag.textContent=Math.round(fpsN*1000/(now-fpsT))+' FPS · '+GFX_Q[GFX.q].n+' · ×'+DPR.toFixed(2).replace(/\.?0+$/,'');fpsN=0;fpsT=now}}
 gfxLast=now;return false}
const fpsTag=document.createElement('div');fpsTag.id='fpsTag';fpsTag.hidden=true;document.body.appendChild(fpsTag);
// ===== bảng cài đặt =====
const gfxP=document.createElement('div');gfxP.id='gfxP';gfxP.hidden=true;
gfxP.innerHTML='<div class="gfbox"><div class="gfbar"><span>⚙️ Cài Đặt</span><button class="gfx" id="gfX" aria-label="Đóng">✕</button></div><div class="gfbody">'+
 '<div id="gfSave"></div><div class="gfsec">Nút bấm</div><div class="gfrow svg"><button id="gfB"><b>🎮 Sắp xếp nút</b><small>Kéo nút chiêu, nút đánh tới chỗ bạn thích, chỉnh to nhỏ</small></button><button id="gfB0"><b>↺ Về mặc định</b><small>Trả mọi nút về chỗ cũ</small></button></div><div class="gfsec">Chất lượng đồ hoạ</div><div class="gfq" id="gfQ">'+Object.keys(GFX_Q).map(k=>'<button data-q="'+k+'"><b>'+GFX_Q[k].n+'</b><small>'+GFX_Q[k].d+'</small></button>').join('')+'</div>'+
 '<div class="gfsec">Khung hình</div><div class="gfrow" id="gfF"><button data-f="30"><b>30 FPS</b><small>Mát máy, tiết kiệm pin</small></button><button data-f="60"><b>60 FPS</b><small>Mượt nhất</small></button></div>'+
 '<div class="gfsec">Khác</div><div class="gfrow"><button id="gfFS"><b>Toàn màn hình</b><small id="gfFSs"></small></button><button id="gfS"><b>Hiện FPS</b><small id="gfSs"></small></button><button id="gfKC"><b>Khí chất quanh người</b><small id="gfKCs"></small></button></div>'+
 '<div class="gfnote">Cài đặt tự lưu trên máy này.</div></div></div>';
document.body.appendChild(gfxP);
function gfxRender(){document.getElementById('gfFS').classList.toggle('on',!!isFS());document.getElementById('gfFSs').textContent=isFS()?'Đang bật':'Đang tắt';gfxP.querySelectorAll('#gfQ button').forEach(b=>b.classList.toggle('on',b.dataset.q===GFX.q));
 gfxP.querySelectorAll('#gfF button').forEach(b=>b.classList.toggle('on',+b.dataset.f===GFX.fps));
 document.getElementById('gfS').classList.toggle('on',!!GFX.show);document.getElementById('gfSs').textContent=GFX.show?'Đang bật':'Đang tắt';document.getElementById('gfKC').classList.toggle('on',GFX.kc!==0);document.getElementById('gfKCs').textContent=GFX.kc!==0?'Đang bật':'Đang tắt'}
function openGfx(){gfxRender();gfxP.hidden=false}
gfxP.addEventListener('click',e=>{const q=e.target.closest('[data-q]'),f=e.target.closest('[data-f]');
 if(q){GFX.q=q.dataset.q;gfxApply();gfxSave();gfxRender();toast('Đồ hoạ: '+GFX_Q[GFX.q].n)}
 else if(f){GFX.fps=+f.dataset.f;gfxSave();gfxRender();toast('Khung hình: '+GFX.fps+' FPS')}
 else if(e.target.closest('#gfFS'))toggleFS();
 else if(e.target.closest('#gfKC')){GFX.kc=GFX.kc===0?1:0;gfxSave();gfxRender()}
 else if(e.target.closest('#gfS')){GFX.show=GFX.show?0:1;gfxApply();gfxSave();gfxRender()}
 else if(e.target.closest('#gfX')||e.target===gfxP)gfxP.hidden=true});
for(const k of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(k,()=>{if(!gfxP.hidden)gfxRender()});
gfxApply();
