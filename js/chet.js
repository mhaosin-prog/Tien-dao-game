// GỤC NGÃ Ở HOANG DÃ, MỎ, HẮC THỦY ĐÀM: sống lại ở Gia Viên. P.hq: số lần linh quang hộ thể của sư phụ còn lại (10), còn thì không mất gì.
// Hết linh quang: mất 5% linh thạch, 3 năm tuổi thọ, suy yếu 3 phút. Đang suy yếu mà gục nữa: cực kỳ suy yếu 10 phút. Đang cực kỳ suy yếu mà gục: chết hẳn. So tài với người và ảo cảnh không tính.
if(P.hq===undefined)P.hq=10;P.yeu=P.yeu|0;
const CHET_ST=.05,CHET_NAM=3,CHET_YEU=[0,180,600];let chetDang=0,chetBao=null;
const chetTinh=()=>started&&!SG&&!DU&&!TU.ve&&!DKP.st&&FIGHT()&&scene!=='mong'&&scene!=='thap';
function chetVe(){chetDang=1;let t;
 if(P.hq>0){P.hq--;t={quang:1};}
 else if(P.yeu===2&&P.weak>0){chetHan();return}
 else{const n=Math.ceil(stoneN()*CHET_ST);if(n)invTake(STONE_ID,n);P.lifeExtra=(P.lifeExtra||0)-CHET_NAM;P.yeu=P.weak>0?2:1;P.weak=Math.max(P.yeu===2?0:P.weak||0,CHET_YEU[P.yeu]);t={n,y:P.yeu}}
 chetBao=t;goScene('home')}
function chetHan(){ageDead=1;paused=1;SFX.play('crack');const d=document.createElement('div');d.id='ageDeath';d.innerHTML='<div class="adbox"><h2>Thân Tử Đạo Tiêu</h2><p>Đạo hữu <b>'+svEsc(P.name||'')+'</b> gục ngã khi thân thể đã cực kỳ suy yếu, cảnh giới '+realmName()+'. Sư phụ cũng không cứu được.</p><button class="mb pri" id="adGo">Bắt đầu lại</button></div>';document.body.appendChild(d);document.getElementById('adGo').onclick=()=>location.reload()}
{const _=updateMinimap;updateMinimap=function(dt){_(dt);if(SG)return;
 if(P.ko>0&&P.ko<1.5&&!chetDang&&!FD.to&&P.hp<=0&&chetTinh())chetVe();
 if(chetDang&&P.ko>0&&P.ko<.4&&!ageDead)P.ko=.4;   // nằm yên tới khi về nhà
 if(chetDang&&chetBao&&scene==='home'){const t=chetBao;chetBao=null;chetDang=0;P.ko=0;P.hurt=0;P.dots=null;P.safe=3;P.x=STONE.x;P.y=STONE.y+70;if(!walkOK(P.x,P.y))P.y=STONE.y+110;LP.x=P.x;LP.y=P.y;cam.x=P.x;cam.y=P.y-55;refreshStats();P.hp=t.quang?ST.hp:Math.round(ST.hp*.4);P.mp=Math.max(P.mp,ST.mp*.3);
  if(t.quang){kpWave(P.x,P.y-50,170,'#fff0b0',{lw:10});spark(P.x,P.y-60,'#ffe9a0',22,110,1,40);SFX.play('grand');toast('Linh quang hộ thể của sư phụ đưa bạn về. Còn '+P.hq+' lần');if(!P.hq)setTimeout(()=>toast('Linh quang hộ thể đã hết. Từ giờ gục ngã là mất linh thạch, tuổi thọ và suy yếu'),3200)}
  else{SFX.play('fade');toast((t.y===2?'Cực kỳ suy yếu 10 phút, gục nữa là chết hẳn':'Suy yếu 3 phút')+' · mất '+t.n+' Linh Thạch, '+CHET_NAM+' năm tuổi thọ')}saveNow()}}}
