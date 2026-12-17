// Linh Thạch Hạ Phẩm: khi đang tu luyện, hấp thụ linh thạch để tăng tu vi nhanh hơn và hồi Linh Khí
// thời gian hấp thụ một viên theo linh căn; tu vi mỗi viên cố định nên linh căn tốt hấp thụ nhanh hơn
const STONE_ID='linh-thach-ha',STONE_T={thien:1.5,dia:3,huyen:5,hoang:7.5},STONE_EXP=30,STONE_MP=20;
const SA={on:0,t:0};   // đang hấp thụ, thời gian đã hấp thụ viên hiện tại
const stoneBtn=document.getElementById('stone');
const stoneN=()=>{const e=INV.find(i=>i.id===STONE_ID);return e?e.n:0};
function takeStone(){const k=INV.findIndex(i=>i.id===STONE_ID);if(k<0)return false;if(typeof tpOn==='function')tpOn('tu-linh','stone',15);if(--INV[k].n<=0)INV.splice(k,1);charPanel.refresh();return true}
const stoneT=()=>STONE_T[P.root.tier]*(BUFF['linh-tuyen']?.4:1)*(typeof tpStoneMul==='function'?tpStoneMul():1);
function setStone(on){
 if(on===!!SA.on)return;
 if(on){
  if(!P.root||!P.med)return;
  if(P.lv>=LV_MAX&&P.exp>=expNeed()){toast('Tu vi đã viên mãn.');return}
  if(!takeStone()){toast('Hết linh thạch.');return}
  SA.on=1;SA.t=0;SFX.play('absorb');
 }else SA.on=0;
 setCls(stoneBtn,'on',!!SA.on);
}
function updateStone(dt){
 setHid(stoneBtn,!(P.med&&P.root&&!P.lock));
 if(!stoneBtn.hidden)setTxt(document.getElementById('stoneN'),SA.on?'Đang hấp thụ · còn '+stoneN():'Còn '+stoneN()+' viên');
 if(!SA.on)return;
 if(!P.med){setStone(false);return}
 const T=stoneT();
 gainExp(STONE_EXP/T*dt*cultMul());if(ST.mp>0)P.mp=Math.min(ST.mp,P.mp+STONE_MP/T*dt);   // hấp thụ đều trong suốt thời gian một viên
 SA.t+=dt;setVar(stoneBtn,'--p',Math.min(1,SA.t/T).toFixed(3));
 if(Math.random()<dt*30){const [x,y]=DANT(),a=Math.random()*6.28,r=40+Math.random()*30;   // linh khí từ viên đá tụ vào đan điền
  PFX2.push({k:0,x:x+Math.cos(a)*r,y:y+8+Math.sin(a)*r*.5,vx:-Math.cos(a)*r*1.6,vy:-Math.sin(a)*r*.8,t:0,life:.55,r:1.6+Math.random()*1.6,c:'140,240,235'})}
 if(P.lv>=LV_MAX&&P.exp>=expNeed()){setStone(false);return}
 if(SA.t>=T){SA.t-=T;if(typeof addAge==='function')addAge(STONE_YEARS);   // mỗi viên linh thạch: 6 giờ tuổi
  if(!takeStone()){setStone(false);toast('Đã dùng hết linh thạch.')}}
}
function drawStone(){   // viên linh thạch lơ lửng trước đan điền, nhỏ dần khi hấp thụ
 if(!SA.on)return;const im=ITEMS[STONE_ID]._img;if(!im)return;
 const [x,y]=DANT(),k=SA.t/stoneT(),s=26*(1-.45*k),fy=y+10+Math.sin(P.t*4)*2;
 glow('140,240,235',x,fy,s*1.3,s*1.3,.6);ctx.drawImage(im,x-s/2,fy-s/2,s,s);
}
ITEMS[STONE_ID]._img=loadImg('items/linh-thach-ha.png');
stoneBtn.addEventListener('pointerdown',e=>{e.stopPropagation();setStone(!SA.on)});
