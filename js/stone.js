// Linh Thạch Hạ Phẩm: khi đang tu luyện, hấp thụ linh thạch để tăng tu vi nhanh hơn và hồi Linh Khí
// thời gian hấp thụ một viên theo linh căn; tu vi mỗi viên cố định nên linh căn tốt hấp thụ nhanh hơn
const STONE_ID='linh-thach-ha',STONE_T={hoanmy:1.5,thien:1.5,dia:3,huyen:5,hoang:7.5},STONE_EXP=30,STONE_MP=20;
// tu vi mỗi viên ngẫu nhiên theo tư chất (tư chất cao ít hao phí hơn); mỗi viên để lại chút tạp chất (đan độc), ít hơn nhiều so với uống đan
const STONE_RNG={hoanmy:[27,30],thien:[27,30],dia:[25,30],huyen:[22,30],hoang:[18,30]},STONE_TOXR={hoanmy:.1,thien:.1,dia:.2,huyen:.3,hoang:.45};   // tạp chất mỗi viên: linh căn tinh thuần lọc sạch hơn
const stoneTox=()=>STONE_TOXR[P.root.tier]||.3;
const rollStone=()=>{const r=STONE_RNG[P.root.tier]||[18,30];return r[0]+Math.floor(Math.random()*(r[1]-r[0]+1))};
const SA={on:0,t:0};   // đang hấp thụ, thời gian đã hấp thụ viên hiện tại
const stoneBtn=document.getElementById('stone');
const stoneN=()=>{const e=INV.find(i=>i.id===STONE_ID);return e?e.n:0};
function takeStone(){const k=INV.findIndex(i=>i.id===STONE_ID);if(k<0)return false;if(typeof tpOn==='function')tpOn('tu-linh','stone',15);if(--INV[k].n<=0)INV.splice(k,1);charPanel.refresh();return true}
const stoneT=()=>STONE_T[P.root.tier]*(BUFF['linh-tuyen']?.4:1)*(typeof tpStoneMul==='function'?tpStoneMul():1);
function setStone(on){
 if(on===!!SA.on)return;
 if(on){
  if(!P.root||!P.med)return;
  if(P.exp>=expNeed()){toast(P.lv>=lvMax()?'Tu vi đã viên mãn.':ccDay());return}
  if((P.tox||0)>=100){toast('Tạp chất trong người đã quá nhiều, không hấp thụ thêm linh thạch được. Dùng Tịnh Hóa Đan hoặc chờ đan độc tan');return}
  if(!takeStone()){toast('Hết linh thạch.');return}
  SA.on=1;SA.t=0;SA.g=rollStone();SFX.play('absorb');
 }else SA.on=0;
 setCls(stoneBtn,'on',!!SA.on);
}
function updateStone(dt){
 setHid(stoneBtn,!(P.med&&P.root&&!P.lock));
 if(!stoneBtn.hidden)setTxt(document.getElementById('stoneN'),SA.on?'Đang hấp thụ · còn '+stoneN():'Còn '+stoneN()+' viên');
 if(!SA.on)return;
 if(!P.med||P.exp>=expNeed()){setStone(false);return}
 const T=stoneT();
 gainExp(SA.g/T*dt*cultMul()*(typeof trQi==='function'?1+(trQi()-1)*.6:1));   // Tụ Linh Trận: hấp thụ được nhiều hơn
 if(ST.mp>0)P.mp=Math.min(ST.mp,P.mp+Math.max(STONE_MP,ST.mp*.04)/T*dt);   // hấp thụ đều trong suốt thời gian một viên
 SA.t+=dt;setVar(stoneBtn,'--p',Math.min(1,SA.t/T).toFixed(3));
 if(Math.random()<dt*30){const [x,y]=DANT(),a=Math.random()*6.28,r=40+Math.random()*30;   // linh khí từ viên đá tụ vào đan điền
  PFX2.push({k:0,x:x+Math.cos(a)*r,y:y+8+Math.sin(a)*r*.5,vx:-Math.cos(a)*r*1.6,vy:-Math.sin(a)*r*.8,t:0,life:.55,r:1.6+Math.random()*1.6,c:'140,240,235'})}
 if(P.lv>=lvMax()&&P.exp>=expNeed()){setStone(false);return}
 if(SA.t>=T){SA.t-=T;if(typeof addAge==='function')addAge(STONE_YEARS);   // mỗi viên linh thạch: 6 giờ tuổi
  floats.push({x:P.x+26,y:P.y-120,t:.8,s:'+'+Math.round(SA.g*cultMul())+' tu vi',c:SA.g>=29?'#ffe08a':'#bfeee0'});
  const was=P.tox||0;P.tox=Math.min(100,was+stoneTox());if(was<50&&P.tox>=50)toast('Tạp chất linh thạch tích tụ, đan độc đã tới 50: tu luyện chậm lại');
  if(P.tox>=100){setStone(false);toast('Tạp chất quá nhiều (đan độc 100), ngừng hấp thụ linh thạch');return}
  if(!takeStone()){setStone(false);toast('Đã dùng hết linh thạch.')}else SA.g=rollStone()}
}
function drawStone(){   // viên linh thạch lơ lửng trước đan điền, nhỏ dần khi hấp thụ
 if(!SA.on)return;const im=ITEMS[STONE_ID]._img;if(!im)return;
 const [x,y]=DANT(),k=SA.t/stoneT(),s=26*(1-.45*k),fy=y+10+Math.sin(P.t*4)*2;
 glow('140,240,235',x,fy,s*1.3,s*1.3,.6);ctx.drawImage(im,x-s/2,fy-s/2,s,s);
}
ITEMS[STONE_ID]._img=loadImg('items/linh-thach-ha.png');
stoneBtn.addEventListener('pointerdown',e=>{e.stopPropagation();setStone(!SA.on)});
