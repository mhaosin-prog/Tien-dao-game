// Khu ruộng Gia Viên (góc dưới bên trái trong hàng rào): 5 × 2 ô. Đứng gần ô trống bấm "⛏️ Sới Đất" để sới từng ô.
// Trạng thái ô: 0 cỏ (chưa sới), 1 đất sới khô, 2 đất sới đã tưới (dùng khi có hạt giống).
const soilImg=loadImg('farm/soil.webp');
const FARM={x0:268,y0:652,tile:84,gap:10,cols:5,rows:2,plots:[]};
(function(){const F=FARM;for(let r=0;r<F.rows;r++)for(let c=0;c<F.cols;c++){const x=F.x0+c*(F.tile+F.gap)+F.tile/2,y=F.y0+r*(F.tile+F.gap)+F.tile/2;F.plots.push({x,y,st:0,v:(c*7+r*3)%2})}})();
const tillBtn=document.getElementById('tillBtn');
let tillTg=null;
function nearPlot(){let best=null,bd=95;for(const p of FARM.plots){if(p.st)continue;const d=Math.hypot(P.x-p.x,(P.y-p.y)*1.2);if(d<bd){bd=d;best=p}}return best}
function updateFarm(){
 const ok=scene==='home'&&started&&!P.lock&&!P.ks&&P.ko<=0&&!FD.to;
 tillTg=ok?nearPlot():null;setHid(tillBtn,!tillTg);
}
tillBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const p=tillTg;if(!p||P.ks)return;
 setMed(0);P.atk=0;P.dash=0;const a=Math.atan2(p.y-P.y,p.x-P.x);P.dir=angDir(a);P.ks={k:'till',t:0,T:.85,a,tg:null,ev:0,hit:new Set(),plot:p}});
// dùng khung chiêu công pháp: động tác cuốc đất, ô đất lật lên đúng lúc tay chạm đất
KPD.till={k:'till',T:.85};KP_EV.till=[.5];
const _kpEvent=kpEvent;kpEvent=function(K,d){if(K.k!=='till')return _kpEvent(K,d);const p=K.plot;if(!p||p.st)return;
 p.st=1;dust(p.x,p.y,12,0,0,90,1.2);grass(p.x,p.y,6,0,90);shake(2,.12);SFX.play('fall');
 floats.push({x:p.x,y:p.y-30,t:.8,s:'Đã sới đất',c:'#e8c890'});
 const left=FARM.plots.filter(q=>!q.st).length;if(!left)toast('Đã sới xong cả ruộng')};
const hoeImg=loadImg('sprites/kp-cuoc.webp'),HOE=[331,302];   // động tác cuốc đất: cầm cuốc, giơ cao, bổ xuống, kéo lại
const _kpSprite=kpSprite;kpSprite=function(){const K=P.ks;if(K&&K.k==='till'){const t=K.t;return [hoeImg,HOE[0],HOE[1],t<.15?0:t<.4?1:t<.68?2:3]}return _kpSprite()};
// vẽ trên mặt đất: ô đã sới; ô chưa sới hiện khung mờ khi lại gần, ô sắp sới sáng hơn
function drawFarm(){
 if(scene!=='home')return;const F=FARM,T=F.tile,cx=F.x0+(F.cols*(T+F.gap))/2,cy=F.y0+(F.rows*(T+F.gap))/2,near=Math.hypot(P.x-cx,P.y-cy)<480;
 for(const p of F.plots){
  if(p.st&&soilImg.complete)ctx.drawImage(soilImg,((p.st===2?2:0)+p.v)*128,0,128,128,p.x-T/2-4,p.y-T/2-4,T+8,T+8);
  else if(near){const on=p===tillTg;ctx.save();ctx.strokeStyle=on?'rgba(255,230,160,.9)':'rgba(255,240,200,.35)';ctx.lineWidth=on?2.5:1.5;ctx.setLineDash([7,6]);
   ctx.strokeRect(p.x-T/2+4,p.y-T/2+4,T-8,T-8);if(on){ctx.fillStyle='rgba(255,220,140,.12)';ctx.fillRect(p.x-T/2+4,p.y-T/2+4,T-8,T-8)}ctx.restore()}
 }
}
