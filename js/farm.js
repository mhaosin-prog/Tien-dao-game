// Khu ruộng Gia Viên (góc dưới bên trái trong hàng rào): 5 × 2 ô.
// Vòng trồng: ⛏️ Sới Đất → 🌱 Gieo Hạt → 💧 Tưới Nước (đất ướt cây lớn nhanh gấp đôi) → 🧺 Thu Hoạch → đất trở lại đã sới.
// Trạng thái ô: st 0 cỏ (chưa sới), 1 đã sới; wet>0: đất còn ướt (giây); seed: id hạt đang trồng; g: tiến độ lớn 0..1.
const herbImg=h=>h._img||(h._img=Object.assign(new Image(),{src:withVer(h.icon)}));   // ảnh dược liệu để vẽ trên bản đồ (tải khi cần)
const soilImg=loadImg('farm/soil.webp'),growImg=loadImg('farm/grow.webp');
const FARM={x0:268,y0:652,tile:84,gap:10,cols:5,rows:2,plots:[]};
const WET_T=120,GROW_T={'Nhất Phẩm':360,'Nhị Phẩm':900},WET_MUL=2;   // cây tự lớn: Nhất Phẩm 6 phút, Nhị Phẩm 15 phút; đất ướt (2 phút mỗi lần tưới) lớn nhanh gấp đôi
(function(){const F=FARM;for(let r=0;r<F.rows;r++)for(let c=0;c<F.cols;c++){const x=F.x0+c*(F.tile+F.gap)+F.tile/2,y=F.y0+r*(F.tile+F.gap)+F.tile/2;F.plots.push({x,y,st:0,v:(c*7+r*3)%2,wet:0,seed:null,g:0})}})();
const tillBtn=document.getElementById('tillBtn');
let farmAct=null;   // {p, k:'till'|'plant'|'water'|'harvest'}
const ripe=p=>p.seed&&p.g>=1;
function plotAct(p){if(!p.st)return 'till';if(!p.seed)return 'plant';if(ripe(p))return 'harvest';if(p.wet<=0)return 'water';return null}
const ACT_TXT={till:'⛏️ Sới Đất',plant:'🌱 Gieo Hạt',water:'💧 Tưới Nước',harvest:'🧺 Thu Hoạch'};
function nearPlot(){let best=null,bd=95;for(const p of FARM.plots){const k=plotAct(p);if(!k)continue;const d=Math.hypot(P.x-p.x,(P.y-p.y)*1.2);if(d<bd){bd=d;best={p,k}}}return best}
// cây lớn theo thời gian thật, kể cả khi đang ở bản đồ khác; đất ướt thì lớn nhanh gấp đôi
function updateFarm(dt){
 const sp=(typeof ADM!=='undefined'&&ADM.cd)?30:1;   // Admin "hủy hồi chiêu": cây lớn nhanh ×30 để thử
 for(const p of FARM.plots){if(p.wet>0)p.wet=Math.max(0,p.wet-dt*sp);
  if(p.seed&&p.g<1){p.g=Math.min(1,p.g+dt*sp*(p.wet>0?WET_MUL:1)/GROW_T[ITEMS[p.seed].grade]);if(p.g>=1)p.gia=0;if(p.g>=1&&scene==='home')floats.push({x:p.x,y:p.y-40,t:1.2,s:'Đã chín!',c:'#ffe08a'})}
  else if(p.seed)p.gia=(p.gia||0)+dt*sp}   // chín rồi không thu: cây già thêm (tuoi-duoc.js)
 const ok=scene==='home'&&started&&!P.lock&&!P.ks&&P.ko<=0&&!FD.to&&seedPick.hidden;
 farmAct=ok?nearPlot():null;setHid(tillBtn,!farmAct);
 if(farmAct){const t=ACT_TXT[farmAct.k]+(farmAct.k==='harvest'?' '+ITEMS[tdId(ITEMS[farmAct.p.seed].herb,tdRuong(farmAct.p))].name:'');if(tillBtn._t!==t){tillBtn._t=t;tillBtn.querySelector('b').textContent=t}}
}
function farmStart(k,p,extra){setMed(0);P.atk=0;P.dash=0;const a=Math.atan2(p.y-P.y,p.x-P.x);P.dir=angDir(a);
 P.ks=Object.assign({k:'f-'+k,t:0,T:k==='till'?.85:k==='water'?.9:.7,a,tg:null,ev:0,hit:new Set(),plot:p},extra||{})}
tillBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const A=farmAct;if(!A||P.ks)return;
 if(A.k==='plant'){openSeedPick(A.p);return}if(A.k==='harvest'&&!tdThu(A.p))return;farmStart(A.k,A.p)});
// ===== chọn hạt giống để gieo =====
const seedPick=document.createElement('div');seedPick.id='seedPick';seedPick.hidden=true;
seedPick.innerHTML='<div class="spbox"><div class="ibar"><span class="ibt">🌱 Chọn hạt giống</span><button class="ix" id="spX">✕</button></div><div class="spgrid" id="spGrid"></div></div>';
document.body.appendChild(seedPick);
let spPlot=null;
// nút Gieo Hạt mở bảng ngay lúc chạm xuống: cú click khi nhấc tay rơi trúng ô hạt giống vừa hiện ra → bỏ qua click trong 450 ms đầu
let spOpenT=0;
function openSeedPick(p){
 const own=SEEDS.filter(it=>invN(it.id)>0),G=document.getElementById('spGrid');spPlot=p;
 G.innerHTML=own.length?own.map(it=>'<button class="spit" data-id="'+it.id+'"><img src="'+it.icon+'" alt=""><i>'+invN(it.id)+'</i><b>'+ITEMS[it.herb].name+'</b><small>'+it.grade+' · ⏳ '+Math.round(GROW_T[it.grade]/60)+' phút</small></button>').join('')
  :'<div class="tpempty">Chưa có hạt giống nào trong Nhẫn Trữ Vật.</div>';
 seedPick.hidden=false;spOpenT=performance.now();eatClick();
}
seedPick.addEventListener('click',e=>{if(performance.now()-spOpenT<450)return;const b=e.target.closest('.spit');if(!b||!spPlot)return;const id=b.dataset.id;seedPick.hidden=true;
 if(!invN(id))return;farmStart('plant',spPlot,{seed:id})});
document.getElementById('spX').addEventListener('click',()=>{if(performance.now()-spOpenT<450)return;seedPick.hidden=true});
seedPick.addEventListener('pointerdown',e=>{if(e.target===seedPick)seedPick.hidden=true});
// ===== động tác + kết quả (dùng khung chiêu công pháp) =====
const hoeImg=loadImg('sprites/kp-cuoc.webp'),HOE=[331,302];   // cuốc đất: cầm cuốc, giơ cao, bổ xuống, kéo lại
KPD['f-till']={T:.85};KPD['f-plant']={T:.7};KPD['f-water']={T:.9};KPD['f-harvest']={T:.7};
KP_EV['f-till']=[.5];KP_EV['f-plant']=[.4];KP_EV['f-water']=[.2,.4,.6];KP_EV['f-harvest']=[.4];
const _kpEvent=kpEvent;kpEvent=function(K,d){if(!K.k.startsWith('f-'))return _kpEvent(K,d);const p=K.plot;if(!p)return;
 switch(K.k){
  case 'f-till':if(p.st)return;p.st=1;dust(p.x,p.y,12,0,0,90,1.2);grass(p.x,p.y,6,0,90);shake(2,.12);SFX.play('fall');floats.push({x:p.x,y:p.y-30,t:.8,s:'Đã sới đất',c:'#e8c890'});break;
  case 'f-plant':if(p.seed||!invTake(K.seed,1))return;p.seed=K.seed;p.g=0;p.gia=0;dust(p.x,p.y,5,0,0,40,.8);SFX.play('step');nqSu('gieo');
   floats.push({x:p.x,y:p.y-30,t:.9,s:'Đã gieo '+ITEMS[ITEMS[K.seed].herb].name,c:'#bfeec0'});if(p.wet<=0)toast('Tưới nước để cây lớn nhanh gấp đôi');charPanel.refresh();break;
  case 'f-water':for(let i=0;i<6;i++)spark(p.x+(Math.random()-.5)*60,p.y-10+(Math.random()-.5)*40,'#8fd0ff',2,60,.5,20);
   if(K.ev===2){p.wet=WET_T;floats.push({x:p.x,y:p.y-30,t:.8,s:'Đã tưới',c:'#8fd0ff'});SFX.play('absorb');nqSu('tuoi')}break;
  case 'f-harvest':{if(!ripe(p))return;const s=ITEMS[p.seed],h=ITEMS[tdId(s.herb,tdRuong(p))],n2=s.grade==='Nhị Phẩm',n=n2?1+(Math.random()<.4?1:0):2+((Math.random()*2)|0);
   invPut(h.id,n);let msg='+'+n+' '+h.name;if(Math.random()<(n2?.35:.6)){invPut(s.id,1);msg+=' · +1 hạt'}
   floats.push({x:p.x,y:p.y-50,t:1.2,s:msg,c:'#ffe08a'});spark(p.x,p.y-30,'#ffe08a',10,80,.7,30);SFX.play('perfect');p.seed=null;p.g=0;p.gia=0;charPanel.refresh();nqSu('thu');break}
 }};
const _kpSprite=kpSprite;kpSprite=function(){const K=P.ks;if(K&&K.k.startsWith('f-')){const t=K.t;
 if(K.k==='f-till')return [hoeImg,HOE[0],HOE[1],t<.15?0:t<.4?1:t<.68?2:3];
 if(K.k==='f-water')return [KP_IMG.cast,KP_DIM.cast[0],KP_DIM.cast[1],t<.15?1:t<.8?2:3];   // vẩy tay tưới
 return [KP_IMG.hauthu,KP_DIM.hauthu[0],KP_DIM.hauthu[1],t<.2?0:t<.55?2:3]}   // cúi xuống gieo / hái
 return _kpSprite()};
// ===== vẽ =====
function drawFarm(){
 if(scene!=='home')return;const F=FARM,T=F.tile,cx=F.x0+(F.cols*(T+F.gap))/2,cy=F.y0+(F.rows*(T+F.gap))/2,near=Math.hypot(P.x-cx,P.y-cy)<480,tg=farmAct&&farmAct.p;
 for(const p of F.plots){
  if(p.st&&soilImg.complete)ctx.drawImage(soilImg,((p.wet>0?2:0)+p.v)*128,0,128,128,p.x-T/2-4,p.y-T/2-4,T+8,T+8);
  else if(near){ctx.save();ctx.strokeStyle=p===tg?'rgba(255,230,160,.9)':'rgba(255,240,200,.35)';ctx.lineWidth=p===tg?2.5:1.5;ctx.setLineDash([7,6]);ctx.strokeRect(p.x-T/2+4,p.y-T/2+4,T-8,T-8);ctx.restore()}
  if(p.st&&p===tg){ctx.save();ctx.strokeStyle='rgba(255,230,160,.8)';ctx.lineWidth=2;ctx.setLineDash([7,6]);ctx.strokeRect(p.x-T/2,p.y-T/2,T,T);ctx.restore()}
 }
}
// cây vẽ cùng chiều sâu với nhân vật (đứng sau cây thì cây che)
// thời gian còn lại đến khi chín (giây), theo tốc độ hiện tại (đất ướt lớn nhanh gấp đôi)
const growLeft=p=>(1-p.g)*GROW_T[ITEMS[p.seed].grade]/(p.wet>0?WET_MUL:1)/((typeof ADM!=='undefined'&&ADM.cd)?30:1);
const fmtGrow=s=>{s=Math.ceil(s);const m=Math.floor(s/60),x=s%60;return m+':'+String(x).padStart(2,'0')};
function drawGrowTag(p){const T=FARM.tile,txt=(p.wet>0?'💧 ':'⏳ ')+fmtGrow(growLeft(p)),y=p.y+T*.5;
 ctx.save();ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';const w=ctx.measureText(txt).width+12;
 ctx.fillStyle='rgba(11,20,22,.78)';ctx.beginPath();ctx.roundRect(p.x-w/2,y-8,w,16,8);ctx.fill();ctx.strokeStyle=p.wet>0?'rgba(140,200,255,.8)':'rgba(217,180,90,.7)';ctx.lineWidth=1;ctx.stroke();
 ctx.fillStyle=p.wet>0?'#bfe2ff':'#ffe2a0';ctx.fillText(txt,p.x,y+.5);ctx.restore()}
function farmItems(){
 if(scene!=='home')return [];const out=[],T=FARM.tile;
 for(const p of FARM.plots){if(!p.seed)continue;const s=p.g>=1?3:p.g>=.55?2:p.g>=.2?1:0;
  out.push({y:p.y+T*.4,f:()=>{if(growImg.complete){const w=T+6,h=w*160/256;ctx.drawImage(growImg,s*256,0,256,160,p.x-w/2,p.y+T*.42-h,w,h)}
   if(s===3){const h=ITEMS[ITEMS[p.seed].herb],img=herbImg(h),tg=tdRuong(p);if(tg)tdHao(ctx,tg,p.x,p.y-T*.55-17,54,t0*.35);const b=Math.sin(t0*3+p.x)*3;
    if(img.complete){ctx.save();ctx.globalAlpha=.95;ctx.drawImage(img,p.x-17,p.y-T*.55-34+b,34,34);ctx.restore()}if(Math.hypot(P.x-p.x,P.y-p.y)<170)tdNhan(p)}
   else drawGrowTag(p)}})}
 return out;
}
