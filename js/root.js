// Linh căn và cảnh giới tu luyện: Phàm Nhân -> Luyện Khí Tầng 1..12; khai mở linh căn trên đá âm dương ở Gia Viên
// ===== 9 thuộc tính (thứ tự vòng tròn theo chiều kim đồng hồ, bắt đầu từ trên bên trái) =====
const ELEMS=[
 {k:'kim',n:'Kim',c:'#f2c94c'},{k:'moc',n:'Mộc',c:'#5fc35a'},{k:'thuy',n:'Thủy',c:'#4aa3f0'},{k:'hoa',n:'Hỏa',c:'#f2643a'},
 {k:'tho',n:'Thổ',c:'#c8924a'},{k:'loi',n:'Lôi',c:'#b072f2'},{k:'bang',n:'Băng',c:'#9fdcf5'},{k:'quang',n:'Quang',c:'#fff0b0'},{k:'am',n:'Ám',c:'#6f86b4'}];
const EL_W={kim:1,moc:1,thuy:1,hoa:1,tho:1,loi:.15,bang:.15,quang:.15,am:.15};   // mỗi thuộc tính hiếm có trong ~14% lần khai mở thành công
const EL_RARE={loi:'Hiếm',bang:'Hiếm',quang:'Hiếm',am:'Hiếm'};
const ELI={};for(const e of ELEMS){e.img=loadImg('elements/'+e.k+'.png');e.rgb=hexRgb(e.c);ELI[e.k]=e}
// ===== Quy Tắc: không phải linh căn, không tính vào số thuộc tính, không có % cảm ứng =====
const LAW_P=.001;   // mỗi lần khai mở thành công: 0,1% giác ngộ Vô
{const e={k:'vo',n:'Vô',c:'#8a5cc8',img:loadImg('elements/vo.png')};e.rgb=hexRgb(e.c);ELI.vo=e}
P.law=null;
// có thuộc tính k không; Vô mang theo toàn bộ sức mạnh Ám cũ nên dùng được cả công pháp hệ Ám
const rootHas=k=>k==='vo'?P.law==='vo':!!(P.root&&P.root.el.includes(k))||k==='am'&&P.law==='vo'&&!!P.root;
// ===== cảm ứng linh căn: mỗi thuộc tính một % riêng, roll xong cố định (chỉ thiên tài địa bảo cùng thuộc tính mới tăng được) =====
const GRADES=[{n:'Hạ',a:1,b:25,c:'#b9c4c2'},{n:'Trung',a:26,b:50,c:'#7fd0ff'},{n:'Thượng',a:51,b:75,c:'#d39bff'},{n:'Cực',a:76,b:100,c:'#ffd76a'}];
const gradeOf=p=>GRADES[p>75?3:p>50?2:p>25?1:0];
const PC_P={hoang:[70,25,5,0],huyen:[45,40,13,2],dia:[20,45,28,7],thien:[0,25,50,25],hoanmy:[0,30,50,20]};   // tỉ lệ ra Hạ / Trung / Thượng / Cực
function rollPc(tier){let r=Math.random()*100,i=0;const w=PC_P[tier]||PC_P.huyen;while(i<3&&r>=w[i]){r-=w[i];i++}while(!w[i])i--;const g=GRADES[i];return g.a+Math.floor(Math.random()*(g.b-g.a+1))}
function rootFill(r){if(r){r.pc=r.pc||{};for(const k of r.el)if(!(r.pc[k]>=1))r.pc[k]=rollPc(r.tier)}return r}
const rootPc=k=>P.root&&P.root.pc&&P.root.pc[k]||0;
const pcAvg=r=>r.pc?r.el.reduce((s,k)=>s+(r.pc[k]||0),0)/r.el.length:33;
const pcSpd=p=>.8+.006*p,pcPow=p=>.8+.0045*p;   // tốc độ tu hành ×0,8 → ×1,4 · sức mạnh thuộc tính ×0,8 → ×1,25
// sức mạnh của thuộc tính k trong tay người chơi (Vô là quy tắc: luôn ×1; người có Vô dùng chiêu Ám ít nhất ×1)
const elPow=k=>{if(!P.root||!k||k==='vo')return 1;const p=rootPc(k),v=(p?pcPow(p):1)*(P.root.tier==='thien'?1.1:1)*(p?1+vLuc(k):1);return k==='am'&&P.law==='vo'?Math.max(1,v):v};
// bản lưu trước v9.36: chưa có %, và Ám cũ chính là Vô → giữ linh căn Ám kiểu mới, nhận thêm Quy Tắc Vô
function rootMigrate(){const r=P.root;if(!r||r.pc)return;if(r.el.includes('am'))P.law='vo';if(r.tier==='hoanmy')r.el=ELEMS.map(e=>e.k);rootFill(r)}
// ===== 4 loại linh căn: ít thuộc tính = tinh thuần = tu luyện nhanh =====
const ROOTS={
 thien:{n:'Thiên Linh Căn',c:'#ffd76a',d:'Đơn thuộc tính tinh thuần, vạn người khó gặp một. Linh khí nhập thể không chút trở ngại.'},
 dia:{n:'Địa Linh Căn',c:'#9ff0d8',d:'Song thuộc tính, tư chất xuất chúng, là hạt giống tốt của tông môn.'},
 huyen:{n:'Huyền Linh Căn',c:'#8fc4ff',d:'Ba bốn thuộc tính đan xen, tư chất khá, chăm chỉ ắt có thành tựu.'},
 hoang:{n:'Hoàng Linh Căn',c:'#d8c49a',d:'Tạp linh căn năm đến bảy thuộc tính, tu luyện gian nan hơn người, nhưng linh khí trong đan điền hùng hậu bội phần.'},
 hoanmy:{n:'Hoàn Mỹ Linh Căn',c:'#ffffff',d:'Cửu thuộc tính viên mãn hợp nhất, thiên địa hiếm có. Tu luyện nhanh như Thiên Linh Căn, linh khí gấp chín lần.'}};
const ROOT_P=[['fail',.25],['huyen',.509],['dia',.125],['hoang',.105],['thien',.01],['hoanmy',.001]];   // tỉ lệ: Huyền phổ biến nhất › Địa › Hoàng › Thiên 1% › Hoàn Mỹ 0,1%
const ROOT_RANK={hoang:0,huyen:1,dia:2,thien:3,hoanmy:4};
// ===== cảnh giới =====
const PHASES=['Sơ Kỳ','Trung Kỳ','Hậu Kỳ','Đỉnh Phong'],LV_MAX=12,TC_EXP=[40000,70000,110000,160000];
const lvMax=()=>P.lv>LV_MAX?16:LV_MAX,lvN=lv=>lv<=0?'Phàm Nhân':lv>LV_MAX?'Trúc Cơ '+PHASES[Math.min(3,lv-13)]:'Luyện Khí Tầng '+lv;
// hệ số theo tầng (dùng cho chỉ số gốc, trần luyện, tu vi cần): trong kỳ tăng đều 1 → 1,5 → 2,
// sang kỳ mới nhảy so với tầng cuối kỳ trước: Trung Kỳ ×1,5, Hậu Kỳ ×1,75, Đỉnh Phong ×2
// tầng 13–16 = Trúc Cơ Sơ, Trung, Hậu Kỳ, Đỉnh Phong: gốc ×10 Tầng 12, mỗi kỳ ×1 / 1,35 / 1,8 / 2,4 (nhân thêm Đạo Cơ, dotpha.js)
const SER=[0,1,1.5,2,3,3.5,4,7,7.5,8,16,16.5,17,170,229.5,306,408];
const YT_CM=[1,1.5,1.6,1.8,2,2.1,2.2,2.5,2.6,2.7,3,3,3,1,1,1,1],YT_CA=[1,1,1,1.05,1.25,1.4,1.55,1.75,1.95,2.15,2.4,2.4,2.4,1,1,1,1];   // yêu thú theo tầng: hệ số máu, công (cân bằng v10)
const phaseIdx=lv=>Math.min(3,Math.floor((Math.max(1,lv)-1)/3));
const ZONE_QI={home:2,wild:3,town:2,mine:3,dam:4};   // linh khí mỗi vùng
const zoneQi0=()=>scene==='mine'?mineQi():ZONE_QI[scene]||2,zoneQi=()=>{const m=typeof trQi==='function'?trQi():1;return m>1?Math.round(zoneQi0()*m*10)/10:zoneQi0()};   // Tụ Linh Trận nhân thêm
const phaseOf=lv=>lv>LV_MAX?PHASES[Math.min(3,lv-13)]:PHASES[Math.min(3,Math.floor((lv-1)/3))];
const realmName=(lv=P.lv)=>lv<=0?'Phàm Nhân':lv>LV_MAX?'Trúc Cơ · '+phaseOf(lv):'Luyện Khí Tầng '+lv+' · '+phaseOf(lv);
const expNeed=(lv=P.lv)=>lv<=0?200:lv>LV_MAX?TC_EXP[Math.min(3,lv-13)]:Math.round(400*SER[lv]);   // tu vi cần để lên tầng kế (Phàm Nhân → Tầng 1: 200)
const rootBase=r=>r.tier==='hoanmy'?5:5/r.el.length,rootSpd=r=>rootBase(r)*pcSpd(pcAvg(r));   // Hoàn Mỹ tu luyện ngang Thiên Linh Căn
const rootMult=()=>P.root?rootSpd(P.root):0;   // linh căn càng ít thuộc tính càng nhanh: Thiên ×5 … Hoàng 7 thuộc tính ×0,71
const fmtN=v=>String(Math.round(v*100)/100).replace('.',',');
const tcCult=()=>P.lv>LV_MAX?3:1;   // Trúc Cơ: đan điền hoá lỏng, hấp thu nhanh gấp ba
const cultRate=()=>zoneQi()*rootMult()*tcCult();   // tu vi mỗi giây khi ngồi thiền
function addExp(n){   // n = linh khí hấp thu; trả về tu vi thật sự nhận (đã nhân hệ số linh căn)
 if(!P.root)return 0;return gainExp(n*rootMult()*cultMul()*tcCult());
}
function gainExp(g){   // cộng thẳng tu vi (linh thạch), tự đột phá khi đầy
 if(!P.root)return 0;P.exp+=g;
 while(P.lv<lvMax()&&P.exp>=expNeed()){if(ccGiu()){P.exp=expNeed();break}ccChot();P.exp-=expNeed();P.lv++;breakthrough()}   // căn cơ chưa đủ thì chờ người chơi bấm Đột Phá (can-co.js)
 if(P.lv>=lvMax()&&P.exp>=expNeed()){P.exp=expNeed();if(!P.peak){P.peak=1;floats.push({x:P.x,y:P.y-170,t:2,s:(P.lv>LV_MAX?'Trúc Cơ':'Luyện Khí')+' viên mãn',c:'#ffe08a'})}}
 return g;
}
function breakthrough(){
 floats.push({x:P.x,y:P.y-155,t:1.8,s:'Đột phá! Luyện Khí Tầng '+P.lv,c:'#ffe08a'});
 if(P.lv===1||(P.lv-1)%3===0){banner.s=P.lv===1?'Dẫn khí nhập thể · Luyện Khí Sơ Kỳ':'Bước vào Luyện Khí '+phaseOf(P.lv);banner.t=3}
 refreshStats();P.hp=ST.hp;P.mp=ST.mp;SFX.play('ascend');shake(2,.15);
 const cols=P.root.el.map(k=>ELI[k].c);
 ringFx(P.x,P.y-4,'#ffe08a',14,110,.9,5);cols.forEach((c,i)=>{ringFx(P.x,P.y-4,c,10,80+i*12,.8+i*.08,3);spark(P.x,P.y-60,c,8,90,.9,40)});
}
// ===== nghi thức khai mở linh căn =====
const STONE={x:577*MS,y:298*MS};   // đá âm dương trong sân Gia Viên
const SPIN_T=6.2,BLOOD_T=1.6,HP_MIN=35;
const ORBC=()=>[P.x,P.y-64],DANT=()=>[P.x,P.y-46];   // tâm vòng quay, đan điền
const RT={st:'off',t:0,p:0,res:null,orbs:[],cp:0,gc:null,gca:0,flash:0,rf:0,aura:0,zoom:0,ev:{}};
function rollRoot(){
 let r=Math.random(),tier='fail';for(const [k,p] of ROOT_P){if(r<p){tier=k;break}r-=p}
 if(tier==='fail')return null;
 const n=tier==='thien'?1:tier==='dia'?2:tier==='huyen'?3+(Math.random()<.5?1:0):tier==='hoanmy'?ELEMS.length:5+Math.floor(Math.random()*3);   // Hoàng 5–7
 const pool=ELEMS.map(e=>e.k),pick=[];   // bốc theo trọng số, không lặp: Ngũ Hành thường gặp, Lôi/Băng/Quang/Ám hiếm
 for(let i=0;i<n;i++){let s=0;for(const k of pool)s+=EL_W[k];let y=Math.random()*s,j=0;for(;j<pool.length-1;j++){y-=EL_W[pool[j]];if(y<0)break}pick.push(pool.splice(j,1)[0])}
return rootFill({tier,el:ELEMS.map(e=>e.k).filter(k=>pick.includes(k)),law:Math.random()<LAW_P?'vo':undefined});
}
function crackLines(){   // vết nứt trên quả cầu: vài đường gấp khúc từ tâm ra mép (đơn vị = bán kính)
 const L=[];for(let i=0;i<3;i++){let a=Math.random()*6.28,x=0,y=0;const pts=[[0,0]];for(let s=0;s<4;s++){a+=(Math.random()-.5)*1.2;x+=Math.cos(a)*.13;y+=Math.sin(a)*.13;pts.push([x,y])}L.push(pts)}return L}
function groundCracks(){
 const L=[];for(let i=0;i<7;i++){let a=i/7*6.28+Math.random()*.5,x=0,y=0;const pts=[[0,0]];for(let s=0;s<6;s++){a+=(Math.random()-.5)*.9;x+=Math.cos(a)*14;y+=Math.sin(a)*5;pts.push([x,y])}L.push(pts)}return L}
function beginMortal(){   // vào game: phàm nhân ngồi thiền trên đá âm dương, chờ khai mở linh căn
 P.lock=1;P.lv=0;P.exp=0;P.root=null;P.law=null;P.km={};P.peak=0;P.mp=0;refreshStats();P.hp=ST.hp;
 P.x=STONE.x;P.y=STONE.y;LP.x=P.x;LP.y=P.y;cam.x=P.x;cam.y=P.y-55;P.dir='down';setMed(1);
 RT.st='ready';RT.zoom=1.4;document.body.classList.add('rootlock');rootUI();
}
function startRitual(){
 if(RT.st!=='ready')return;
 if(P.hp<HP_MIN){toast('Khí huyết chưa đủ, hãy điều tức thêm một lúc rồi thử lại.');return}
 RT.st='spin';RT.t=0;RT.p=0;RT.res=rootFill(rollRoot());RT.zoom=1.75;RT.cp=0;RT.gc=null;RT.ev={};P.dir='down';
 RT.orbs=ELEMS.map((e,i)=>({e,i,a:i/ELEMS.length*Math.PI*2-Math.PI*.75,s:0,al:0,rad:1,lift:0,jx:0,jy:0,keep:!!RT.res&&RT.res.el.includes(e.k),cr:crackLines()}));
 SFX.droneStart();rootUI();
}
function orbPos(o){
 const [cx,cy]=ORBC();let x=cx+Math.cos(o.a)*86*o.rad+o.jx,y=cy+Math.sin(o.a)*30*o.rad+o.jy;
 if(o.lift>0){const [dx,dy]=DANT();x+=(dx-x)*o.lift;y+=(dy-y)*o.lift}
 return[x,y];
}
const once=k=>{if(RT.ev[k])return false;RT.ev[k]=1;return true};
const ease=k=>k<0?0:k>1?1:k*k*(3-2*k);
function updateRitual(dt){
 if(RT.zoom){zoom+=(RT.zoom-zoom)*Math.min(1,dt*2.5);if(RT.st==='done'&&Math.abs(zoom-RT.zoom)<.01){zoom=RT.zoom;RT.zoom=0}}
 if(P.blood>0)P.blood-=dt;
 if(RT.flash>0)RT.flash-=dt;if(RT.rf>0)RT.rf-=dt;if(RT.aura>0)RT.aura-=dt;
 if(RT.st==='ready'){setCls($('rootBtn'),'dis',P.hp<HP_MIN);setTxt($('rootSub'),P.hp<HP_MIN?'Khí huyết chưa đủ, đang điều tức…':'Mở ra con đường tu tiên')}
 if(RT.st==='spin'){
  RT.t+=dt;const x=Math.min(1,RT.t/SPIN_T);RT.p=1-Math.pow(1-x,1.7);
  for(const o of RT.orbs){const ap=ease((RT.t-o.i*.12)/.5);o.s=ap;o.al=ap;o.a+=(1+4.5*RT.p)*dt;
   if(ap>0&&Math.random()<dt*(3+10*RT.p)){const [px,py]=orbPos(o);spark(px,py,o.e.c,1,25,.5,10)}}
  SFX.droneSet(RT.p);rootUI();
  if(x>=1){RT.st='resolve';RT.t=0;SFX.droneStop();rootUI()}
 }
 else if(RT.st==='resolve'){RT.t+=dt;if(RT.res)resolveOk(dt);else resolveFail(dt);rootUI()}   // rootUI: ẩn thanh tiến độ sau 0,5 giây
 if(RT.gc&&RT.st!=='spin'&&RT.st!=='resolve')RT.gca=Math.max(0,RT.gca-dt*.8);
}
function resolveOk(dt){
 const t=RT.t,thien=RT.res.tier==='thien'||RT.res.tier==='hoanmy',TA=thien?2.1:1.5;   // TA: lúc thuộc tính nhập thể
 if(once('fade')){SFX.play('fade');for(const o of RT.orbs)if(!o.keep){const [x,y]=orbPos(o);spark(x,y,o.e.c,12,70,.8,15)}}
 for(const o of RT.orbs){
  if(!o.keep){const k=ease(t/.7);o.rad=1+.5*k;o.s=1-k;o.al=1-k;o.a+=4*dt;continue}   // các thuộc tính khác tan biến
  o.a+=(5.5-3.5*ease(t/1))*dt;
  if(thien){const k=ease((t-.6)/.6);o.rad=1-k;o.lift=k;o.s=1+.3*k+(t>1.2?Math.sin(t*9)*.08:0)}   // bày vào đan điền rồi mới nhập thể
  else{const k=ease((t-.6)/.8);o.rad=1-k;o.lift=k;o.s=1-.4*k}
  if(t>=TA)o.al=0;
 }
 if(t>=TA&&once('absorb')){
  const [x,y]=DANT();SFX.play(thien?'grand':'absorb');shake(thien?3:2,.25);RT.flash=.5;RT.aura=1.8;
  for(const k of RT.res.el){const c=ELI[k].c;ringFx(x,y+40,c,10,thien?130:95,1,4);spark(x,y,c,thien?26:14,110,1,30)}
  P.root=RT.res;P.law=RT.res.law||null;if(P.law&&typeof voidCine==='function')voidCine();
 }
 if(t>=TA+(RT.res.law?3.4:.9)&&once('card')){RT.st='card';showCard()}   // Vô: chờ cảnh Hư Vô Pháp Tắc
}
function resolveFail(dt){
 const t=RT.t,j=t<.9?2+10*(t/.9):0;
 RT.cp=ease((t-.25)/.6);
 if(!RT.gc&&t>.3){RT.gc=groundCracks();RT.gca=1}
 for(const t0 of [0,.3,.6])if(t>=t0&&once('cr'+t0))SFX.play('crack');
 for(const o of RT.orbs){if(t<.9){o.jx=(Math.random()-.5)*j;o.jy=(Math.random()-.5)*j*.7;o.a+=(5+Math.sin(t*30)*3)*dt}}
 if(t>=.9&&once('shatter')){   // vỡ tan: mảnh vụn văng ra, tất cả thuộc tính tan biến
  for(const o of RT.orbs){const [x,y]=orbPos(o);shards(x,y,o.e.c,9,160);spark(x,y,o.e.c,6,90,.6,10);o.al=0}
  SFX.play('shatter');shake(5,.35);RT.rf=.6;
 }
 if(t>=1&&once('blood')){P.blood=BLOOD_T;P.hp=Math.max(1,P.hp-30);floats.push({x:P.x,y:P.y-140,t:1.1,s:'-30',c:'#ff7a7a'});setTimeout(()=>SFX.play('cough'),60)}   // phun máu
 if(t>=3&&once('card')){RT.st='card';showCard()}
}
function showCard(){
 const r=RT.res,T=$('rcTitle'),E=$('rcEls');
 if(r){const R=ROOTS[r.tier];T.textContent=R.n;T.style.color=R.c;T.className='rct'+(r.tier==='thien'?' thien':r.tier==='hoanmy'?' hoanmy':'');
  $('rcSub').textContent=r.el.length+' thuộc tính · Tu luyện ×'+fmtN(rootSpd(r))+' · Linh khí ×'+r.el.length;
  E.classList.toggle('many',r.el.length+(r.law?1:0)>=6);E.innerHTML=(r.law?r.el.concat('vo'):r.el).map(k=>'<div class="rce"><img src="'+withVer('assets/elements/'+k+'-art.webp')+'" alt=""><span style="color:'+ELI[k].c+'">'+ELI[k].n+'</span>'+(k==='vo'?'<i class="rcr am">Quy Tắc</i>':'<i class="rcr" style="color:'+gradeOf(r.pc[k]).c+'">'+gradeOf(r.pc[k]).n+' '+r.pc[k]+'%</i>')+'</div>').join('');
  $('rcDesc').textContent=R.d+' Hãy tiếp tục tu luyện để dẫn khí nhập thể, đột phá Luyện Khí Tầng 1.';$('rcBtn').textContent='Bước vào tiên đồ'}
 else{T.textContent='Khai Mở Thất Bại';T.style.color='#ff7a6a';T.className='rct';$('rcSub').textContent='Linh khí nghịch loạn';E.innerHTML='';
  $('rcDesc').textContent='Chín luồng linh khí va chạm trong kinh mạch rồi vỡ tan, phản phệ làm mất 30 khí huyết. Ngồi điều tức cho khí huyết hồi lại rồi thử lần nữa.';$('rcBtn').textContent='Thử lại'}
 $('rootCard').hidden=false;
}
function closeCard(){
 $('rootCard').hidden=true;
 if(RT.res){RT.st='done';RT.zoom=1;P.lock=0;document.body.classList.remove('rootlock');t0=0;setMed(1);   // tiếp tục ngồi tu luyện, đủ tu vi sẽ đột phá
  toast('Linh căn đã thành. Đang tu luyện… đi lại sẽ dừng tu luyện.')}
 else{RT.st='ready';RT.zoom=1.4;RT.res=null}
 rootUI();
}
function rootUI(){
 const b=$('rootBtn'),bar=$('rootBar');
 setHid(b,!(started&&RT.st==='ready'));
 setHid(bar,!(RT.st==='spin'||(RT.st==='resolve'&&RT.t<.5)));
 if(!bar.hidden){const pc=Math.max(1,Math.floor(RT.p*100));setVar($('rbFill'),'transform','scaleX('+pc/100+')');setTxt($('rbPct'),pc+'%')}
}
$('rootBtn').addEventListener('click',startRitual);
$('rcBtn').addEventListener('click',closeCard);
// ===== vẽ =====
function drawOrb(o){
 if(o.al<=0||o.s<=0)return;
 const [x,y]=orbPos(o),z=o.lift>0?1:Math.sin(o.a),sz=34*o.s*(1+.12*z);
 glow(o.e.rgb,x,y,sz,sz,o.al*.55);
 ctx.globalAlpha=o.al*(z<0?.82:1);
 ctx.drawImage(o.e.img,x-sz/2,y-sz/2,sz,sz);
 if(RT.cp>0){   // răng rắc: vết nứt trắng lan dần trên quả cầu
  ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=1.3;ctx.lineCap='round';
  for(const L of o.cr){const n=Math.ceil((L.length-1)*RT.cp);ctx.beginPath();ctx.moveTo(x,y);for(let i=1;i<=n;i++)ctx.lineTo(x+L[i][0]*sz,y+L[i][1]*sz);ctx.stroke()}
 }
 ctx.globalAlpha=1;
}
function drawTrail(o){   // vệt sáng phía sau quả cầu trên vòng quay
 if(o.al<=0||o.lift>.3||o.rad<.3)return;
 const [cx,cy]=ORBC();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
 for(let i=0;i<5;i++){const a1=o.a-.18*i,a0=a1-.2;ctx.strokeStyle='rgba('+o.e.rgb+','+(.32*(1-i/5)*o.al)+')';ctx.lineWidth=3.2*o.s*(1-i/6);
  ctx.beginPath();ctx.ellipse(cx+o.jx,cy+o.jy,86*o.rad,30*o.rad,0,a0,a1);ctx.stroke()}
 ctx.globalCompositeOperation='source-over';
}
function drawRootBack(){   // vẽ trước nhân vật: ánh sáng trên đá, vết nứt mặt đá, quả cầu phía sau
 const act=RT.st==='spin'||RT.st==='resolve';
 if(act){const p=RT.st==='spin'?RT.p:RT.res?Math.max(0,1-RT.t/2):Math.max(0,1-RT.t);
  glow('255,236,170',P.x,P.y-4,80,26,.15+.35*p)}
 if(RT.gc&&RT.gca>0){const k=Math.min(1,RT.st==='resolve'?(RT.t-.3)/.5:1);
  for(const L of RT.gc){const n=Math.max(1,Math.ceil((L.length-1)*k));
   for(const [col,w,oy] of [['rgba(25,18,14,'+.85*RT.gca+')',2.2,0],['rgba(255,240,220,'+.3*RT.gca+')',1,1]]){
    ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(P.x,P.y-2+oy);for(let i=1;i<=n;i++)ctx.lineTo(P.x+L[i][0],P.y-2+L[i][1]+oy);ctx.stroke()}}}
 if(act)for(const o of RT.orbs)if(o.lift<=0&&Math.sin(o.a)<0){drawTrail(o);drawOrb(o)}
}
function drawRootFront(){   // vẽ sau nhân vật: quả cầu phía trước, chớp sáng, hào quang, ánh linh căn ở đan điền
 if(RT.st==='spin'||RT.st==='resolve')for(const o of RT.orbs)if(o.lift>0||Math.sin(o.a)>=0){drawTrail(o);drawOrb(o)}
 const [dx,dy]=DANT();
 if(RT.flash>0){const k=RT.flash/.5,r=120*(1.2-k*.4);glow('255,250,230',dx,dy,r,r,.9*k)}
 if(P.root&&(RT.aura>0||P.med)){   // hào quang sau khi nhập thể; khi tu luyện có ánh nhẹ ở đan điền
  const el=P.root.el,c=ELI[el[Math.floor(P.t/1.2)%el.length]].rgb,a=RT.aura>0?Math.min(1,RT.aura)*.55:.22+.1*Math.sin(P.t*3),r=RT.aura>0?70:22;
  glow(c,dx,dy,r,r*(RT.aura>0?1.3:.8),a)}
}
function drawRootScreen(){   // lớp màn hình: viền đỏ khi phản phệ
 if(RT.rf>0){const a=Math.min(1,RT.rf/.6)*.45,g=ctx.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.3,VW/2,VH/2,Math.max(VW,VH)*.7);
  g.addColorStop(0,'rgba(160,0,0,0)');g.addColorStop(1,'rgba(160,0,0,'+a+')');ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH)}
}
