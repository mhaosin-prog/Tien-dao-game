// Yêu liệu rơi ra khi giết yêu thú: bật ra trên đất, lại gần tự nhặt vào Nhẫn Trữ Vật; bán cho Thương Nhân lấy linh thạch
const LOOT_DEF=[   // [id, tên, giá bán, tỉ lệ rơi (Lợn Rừng), dòng chính, mô tả]
 ['da-lon-rung','Da Lợn Rừng',3,.6,['Nguyên liệu','Thợ Rèn'],'Tấm da thô lông cứng của lợn rừng. Bán cho Thương Nhân, sau này Thợ Rèn dùng may giáp da.'],
 ['nanh-lon-rung','Nanh Lợn Rừng',5,.35,['Nguyên liệu','Thợ Rèn'],'Nanh cong sắc của lợn rừng. Bán cho Thương Nhân, sau này Thợ Rèn dùng rèn và nâng cấp vũ khí.'],
 ['da-soi','Da Sói',4,.55,['Nguyên liệu','Thợ Rèn'],'Tấm da sói xám lông dày, đầu lông còn vương chút linh khí. Bán cho Thương Nhân, sau này Thợ Rèn dùng may giáp nhẹ.'],
 ['nanh-soi','Nanh Sói',6,.3,['Nguyên liệu','Thợ Rèn'],'Nanh sói cong và sắc, có vết nứt phát ánh xanh mờ. Bán cho Thương Nhân, sau này Thợ Rèn dùng rèn vũ khí.'],
 ['yeu-dan-1','Yêu Đan Nhất Giai',25,.06,['Tu vi khi hấp thụ','+100'],'Yêu đan kết từ yêu khí của yêu thú nhất giai. Hấp thụ nhận 100 tu vi, hoặc bán, sau này Đan Lão dùng luyện đan.'],
];
const LOOTS=LOOT_DEF.map(([id,name,sell,p,main,desc])=>{
 const it={id,k:id==='yeu-dan-1'?'yeu-dan':id,name,sell,p,cat:'yeu',type:'Yêu liệu · '+(id.endsWith('soi')?'Thanh Lang':id==='yeu-dan-1'?'Yêu thú':'Lợn Rừng'),grade:'Nhất Giai',icon:'assets/items/'+id+'.png',
  main,sub:[['Nguồn',id.endsWith('soi')?'Thanh Lang (sói)':id==='yeu-dan-1'?'Lợn Rừng, Thanh Lang':'Lợn Rừng'],['Tỉ lệ rơi',id==='yeu-dan-1'?'6–40% theo tầng':Math.round(p*100)+'%'],['Giá bán','💎 '+sell]],sec2:'✦ Thông tin',desc};
 if(id==='yeu-dan-1'){it.use=1;it.grp='Tu luyện';it.cd=0;it.useTxt='✨ Hấp Thụ'}
 it._img=loadImg('items/'+id+'.png');ITEMS[id]=it;return it;
});
const DROPS=[];
const YD_P=[0,.06,.09,.13,.2,.28,.4,.5,.55,.6,.7,.75,.8];   // tỉ lệ Yêu Đan theo tầng yêu thú
function spawnDrops(x,y,L=1,boss,wolf=0){
 let i=0;
 if(wolf){   // Thanh Lang: chỉ rơi Yêu Đan (theo tầng); Đầu Đàn rơi thêm vài viên linh thạch
  const add=(id,n)=>{const a=-1.2-Math.random()*.8+i*.9;i++;DROPS.push({id,n,x,y:y+4,vx:Math.cos(a)*70+(Math.random()-.5)*40,vy:Math.random()*30,z:0,vz:240+Math.random()*60,t:0})};
  if(Math.random()<YD_P[Math.min(12,L)]*1.1)add('yeu-dan-1',1);
  if(wolf===2){add('da-soi',1);add('nanh-soi',1);add(STONE_ID,3+((Math.random()*5)|0))}else{if(Math.random()<.55)add('da-soi',1);if(Math.random()<.3)add('nanh-soi',1)}
  return}
 if(boss){   // boss: chắc chắn rơi nhiều yêu liệu + linh thạch
  const add=(id,n)=>{const a=Math.random()*6.28,s=60+Math.random()*90;DROPS.push({id,n,x,y:y+4,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.5,z:0,vz:260+Math.random()*80,t:0})};
  for(let k=0;k<3;k++)add('yeu-dan-1',1);for(let k=0;k<3;k++)add('da-lon-rung',1);for(let k=0;k<2;k++)add('nanh-lon-rung',1);add(STONE_ID,40+((Math.random()*31)|0))}
const list=LOOTS.filter(it=>!it.id.endsWith('soi')).map(it=>({id:it.id,p:it.id==='yeu-dan-1'?YD_P[L]:it.p}));if(L>=4)list.push({id:'da-lon-rung',p:.5},{id:'nanh-lon-rung',p:.3});   // tầng cao rơi thêm
 for(const it of list)if(Math.random()<it.p){const a=-1.2-Math.random()*.8+i*.9;i++;
  DROPS.push({id:it.id,x,y:y+4,vx:Math.cos(a)*70+(Math.random()-.5)*40,vy:Math.random()*30,z:0,vz:240+Math.random()*60,t:0})}
}
function updateDrops(dt){
 if(!FIGHT())return;
 for(let i=DROPS.length-1;i>=0;i--){const d=DROPS[i];d.t+=dt;
  if(d.z>0||d.vz>0){d.vz-=760*dt;d.z=Math.max(0,d.z+d.vz*dt);d.x+=d.vx*dt;d.y+=d.vy*dt;if(d.z===0&&d.vz<0){d.vz=d.vz<-120?-d.vz*.35:0;d.vx*=.5;d.vy*=.5}}
  if(d.t>90){DROPS.splice(i,1);continue}
  if(d.t<.7||P.ko>0)continue;
  const dx=P.x-d.x,dy=P.y-d.y,dist=Math.hypot(dx,dy);
  if(dist<34){const it=ITEMS[d.id];
   if(!invAdd(d.id,d.n||1)){if(!d.full){d.full=1;toast('Nhẫn trữ vật đã đầy')}continue}
   floats.push({x:P.x,y:P.y-150,t:1,s:'+'+(d.n||1)+' '+it.name,c:d.id==='yeu-dan-1'?'#ff9a7a':'#ffe2a0'});SFX.play('absorb');DROPS.splice(i,1);charPanel.refresh();continue}
  if(dist<150&&!d.full){const s=Math.min(dist,(180+(150-dist)*3)*dt);d.x+=dx/dist*s;d.y+=dy/dist*s}   // hút về phía người chơi
 }
}
// mỗi món là một mục trong danh sách vẽ theo chiều sâu (xác lợn có y=-1 nên đồ luôn nằm trên xác)
function dropItems(){
 if(!FIGHT())return [];
 return DROPS.filter(d=>d.x>VIEW.x0-60&&d.x<VIEW.x1+60&&d.y>VIEW.y0-60&&d.y<VIEW.y1+60).map(d=>({y:d.y,f:()=>drawDrop(d)}));
}
function drawDrop(d){{
  const it=ITEMS[d.id],a=d.t>85?Math.max(0,(90-d.t)/5):1,bob=d.z>0?0:Math.sin(d.t*3.2)*3,s=40;
  ctx.globalAlpha=a*.35;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(d.x,d.y,15,5,0,0,7);ctx.fill();
  glow(d.id==='yeu-dan-1'?'255,110,70':'255,220,150',d.x,d.y-16-d.z,30,22,a*(.35+.15*Math.sin(d.t*4)));
  ctx.globalAlpha=a;const im=it._img||(it._img=Object.assign(new Image(),{src:withVer(it.icon)}));   // vật phẩm thêm sau (Tàn Đồ, quặng…) chưa có ảnh rơi sẵn
  if(im.complete&&im.naturalWidth)ctx.drawImage(im,d.x-s/2,d.y-s-6-d.z+bob,s,s);
 }
 ctx.globalAlpha=1;
}
