// Đan Lò Nhất → Cửu Phẩm. Đan Lão bán Nhất và Nhị Phẩm; mua về nằm trong Nhẫn Trữ Vật.
// Ở Gia Viên: mở lò trong nhẫn bấm "📦 Lấy Ra" → lò hiện trước mặt, đi lại để chọn chỗ, bấm "✅ Đặt Lò". Lại gần lò đã đặt có nút "📦 Thu Lại".
const LO_DEF=[
 ['Thanh Đồng Lò','Lò đồng xanh ba chân đã cũ, gỉ loang lổ, nhưng vẫn giữ được lửa. Lò của người mới nhập môn đan đạo.',300],
 ['Hắc Thiết Lò','Lò sắt đen dày, đinh tán chắc chắn, chịu được lửa mạnh, ít khi nứt vỡ.',1200],
 ['Xích Đồng Lò','Lò đồng đỏ khắc vân mây, dẫn nhiệt đều, đan thành ít tạp chất.',0],
 ['Bạch Ngọc Lò','Lò ngọc trắng viền bạc, ôn dưỡng dược tính, giữ linh khí không tán.',0],
 ['Tử Kim Lò','Lò tử kim khắc phù văn, tự tụ linh khí trời đất vào lò.',0],
 ['Huyền Băng Lò','Lò băng tinh nghìn năm, lửa lạnh luyện đan hệ Băng như ý.',0],
 ['Long Văn Lò','Lò có rồng vàng quấn thân, long khí trấn lò, thành đan hiếm khi thất bại.',0],
 ['Phượng Hoàng Lò','Lò nắp phượng hoàng, lửa niết bàn luyện đan, đan thành có linh tính.',0],
 ['Hỗn Độn Thiên Lò','Lò chứa cả một tinh vân hỗn độn, ngũ sắc thần hỏa, tương truyền luyện được tiên đan.',0],
];
const LO_GRADE=['Nhất','Nhị','Tam','Tứ','Ngũ','Lục','Thất','Bát','Cửu'];
const LOS=LO_DEF.map(([n,d,price],i)=>{const id='dan-lo-'+(i+1),g=LO_GRADE[i]+' Phẩm';
 const it={id,name:n,cat:'trang',type:'Đan Lò',grp:'Đan Lò',grade:g,icon:'assets/furnace/l'+(i+1)+'.png',lo:i+1,price,
  main:['Luyện tối đa',g+' đan'],sub:[['Phẩm cấp',g],['Đặt ở','Gia Viên'],['Luyện đan',i?'Dùng được dược liệu Nhị Phẩm trở lên':'Chỉ dược liệu Nhất Phẩm']],sec2:'✦ Thông tin',
  desc:d+' Ở Gia Viên bấm "Lấy Ra" để đặt lò ở chỗ mình muốn.',use:1,useTxt:'📦 Lấy Ra'};
 ITEMS[id]=it;return it});
const DL_LOS=[LOS[0],LOS[1]];   // Đan Lão chỉ bán Nhất Phẩm và Nhị Phẩm Đan Lò
const FURN=[];   // lò đã đặt ở Gia Viên: {id,x,y}
let FPLACE=null; // đang chọn chỗ đặt: {id,x,y,ok}
const loImg={};const loI=id=>loImg[id]||(loImg[id]=Object.assign(new Image(),{src:withVer(ITEMS[id].sprite||ITEMS[id].icon)}));
const alcBtn=document.getElementById('alcBtn');
const placeBtn=document.getElementById('placeBtn'),placeX=document.getElementById('placeX'),furnBtn=document.getElementById('furnBtn');
// gọi từ nút "Lấy Ra" trong Nhẫn Trữ Vật; trả về true thì nhẫn trừ 1 lò
function takeOutFurnace(id){
 if(scene!=='home'){toast('Chỉ đặt được '+ITEMS[id].name+' ở Gia Viên');return false}
 if(FPLACE){toast('Đang cầm '+ITEMS[FPLACE.id].name+', đặt xuống hoặc cất đi trước đã');return false}
 const fg=ITEMS[id].forge;if(fg&&FURN.some(f=>ITEMS[f.id].forge)){toast('Gia Viên chỉ đặt 1 Lò Rèn');return false}
 if(ITEMS[id].phuan&&FURN.some(f=>ITEMS[f.id].phuan)){toast('Gia Viên chỉ đặt 1 Phù Án');return false}
 if(ITEMS[id].tranb&&FURN.some(f=>ITEMS[f.id].tranb)){toast('Gia Viên chỉ đặt 1 Trận Bàn');return false}
 if(ITEMS[id].lo&&FURN.filter(f=>ITEMS[f.id].lo).length>=3){toast('Gia Viên đặt tối đa 3 Đan Lò');return false}
 FPLACE={id,x:P.x,y:P.y};setTimeout(()=>charPanel.close(),0);
 toast('Đi lại để chọn chỗ, rồi bấm "Đặt Xuống"');return true;
}
const LO_R=[44,18];   // bán kính va chạm (thế giới)
function loSpotOK(x,y){
 if(!walkHomeRaw(x,y))return false;
 for(const f of FURN)if(Math.hypot(f.x-x,(f.y-y)*1.6)<110)return false;
 for(const p of FARM.plots)if(Math.abs(p.x-x)<FARM.tile/2+40&&Math.abs(p.y-y)<FARM.tile/2+26)return false;
 if(Math.hypot(DUM.x-x,(DUM.y-y)*1.6)<110)return false;
 return true}
function updateFurnace(){
 const home=scene==='home'&&started&&!FD.to;
 if(FPLACE){if(!home){invPut(FPLACE.id,1);FPLACE=null}else{const v=V[P.dir];FPLACE.x=P.x+v[0]*85;FPLACE.y=P.y+v[1]*60+(P.dir==='up'?-10:P.dir==='down'?30:0);FPLACE.ok=loSpotOK(FPLACE.x,FPLACE.y)}}
 setHid(placeBtn,!FPLACE);setHid(placeX,!FPLACE);if(FPLACE)setCls(placeBtn,'dis',!FPLACE.ok);
 let near=null;if(home&&!FPLACE&&!P.ks)for(const f of FURN)if(Math.hypot(P.x-f.x,(P.y-f.y)*1.3)<120){near=f;break}
 furnNear=near;setHid(furnBtn,!near);const fgN=!!(near&&ITEMS[near.id].forge),phN=!!(near&&ITEMS[near.id].phuan),trN_=!!(near&&ITEMS[near.id].tranb);setHid(alcBtn,!near||fgN||phN||trN_);if(typeof tranBtn!=='undefined')setHid(tranBtn,!trN_);setHid(document.getElementById('forgeBtn'),!fgN);setHid(document.getElementById('phuBtn'),!phN);
}
let furnNear=null;
placeBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!FPLACE)return;if(!FPLACE.ok){toast('Không đặt được ở đây');return}
 FURN.push({id:FPLACE.id,x:FPLACE.x,y:FPLACE.y,t:0});dust(FPLACE.x,FPLACE.y,10,0,0,80,1.2);SFX.play('fall');toast('Đã đặt '+ITEMS[FPLACE.id].name);FPLACE=null});
placeX.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!FPLACE)return;invPut(FPLACE.id,1);toast('Đã cất '+ITEMS[FPLACE.id].name+' vào Nhẫn Trữ Vật');FPLACE=null;charPanel.refresh()});
furnBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const f=furnNear;if(!f)return;
 if(!invAdd(f.id,1)){toast('Nhẫn trữ vật đã đầy');return}FURN.splice(FURN.indexOf(f),1);toast('Đã thu '+ITEMS[f.id].name+' vào Nhẫn Trữ Vật');charPanel.refresh()});
// lò chặn đường đi
const walkHomeRaw=walkHome;
walkHome=function(x,y,boar){if(!walkHomeRaw(x,y,boar))return false;for(const f of FURN){const dx=(x-f.x)/LO_R[0],dy=(y-f.y)/LO_R[1];if(dx*dx+dy*dy<1)return false}return true};
function drawLo(id,x,y,al,t){const img=loI(id);if(!img.complete)return;const S=ITEMS[id].forge?150:ITEMS[id].phuan?150:ITEMS[id].tranb?158:118,lv=ITEMS[id].lo;
 ctx.save();ctx.globalAlpha=al;ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y-2,46,13,0,0,7);ctx.fill();
 if(lv>=4)glow('255,220,160',x,y-50,70,60,.18+.08*Math.sin(t*2));
 ctx.drawImage(img,x-S/2,y-S+8,S,S);ctx.restore()}
function furnItems(){
 if(scene!=='home')return [];const out=FURN.map(f=>({y:f.y,f:()=>{f.t+=1/60;drawLo(f.id,f.x,f.y,1,t0)}}));
 if(FPLACE){const F=FPLACE;out.push({y:F.y,f:()=>{drawLo(F.id,F.x,F.y,.6,t0);ctx.save();ctx.strokeStyle=F.ok?'rgba(140,255,170,.9)':'rgba(255,110,90,.9)';ctx.lineWidth=2;ctx.setLineDash([6,5]);
  ctx.beginPath();ctx.ellipse(F.x,F.y-2,50,15,0,0,7);ctx.stroke();ctx.restore()}})}
 return out}
alcBtn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(furnNear){openAlchemy(furnNear);eatClick()}});
