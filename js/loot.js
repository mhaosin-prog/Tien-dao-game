// Yêu liệu rơi ra khi giết yêu thú: bật ra trên đất, lại gần bấm Đánh hoặc chạm vào để nhặt; bán cho Thương Nhân lấy linh thạch
const LOOT_DEF=[   // [id, tên, giá bán, tỉ lệ rơi (Lợn Rừng), dòng chính, mô tả]
 ['da-lon-rung','Da Lợn Rừng',3,.35,['Nguyên liệu','Thợ Rèn'],'Tấm da thô lông cứng của lợn rừng. Nung thành Cường Hóa Thạch, hoặc bán cho Thương Nhân, Thợ Rèn.'],
 ['nanh-lon-rung','Nanh Lợn Rừng',5,.2,['Nguyên liệu','Thợ Rèn'],'Nanh cong sắc của lợn rừng. Nung thành Cường Hóa Thạch, hoặc bán cho Thương Nhân, Thợ Rèn.'],
 ['da-soi','Da Sói',4,.35,['Nguyên liệu','Thợ Rèn'],'Tấm da sói xám lông dày, đầu lông còn vương chút linh khí. Dùng rèn giáp Lang Bì, hoặc bán cho Thương Nhân, Thợ Rèn.'],
 ['nanh-soi','Nanh Sói',6,.18,['Nguyên liệu','Thợ Rèn'],'Nanh sói cong và sắc, có vết nứt phát ánh xanh mờ. Dùng rèn bộ Lang Bì, hoặc bán cho Thương Nhân, Thợ Rèn.'],
 ['yeu-dan-1','Yêu Đan Nhất Giai',25,.06,['Tu vi khi hấp thụ','+100'],'Yêu đan kết từ yêu khí của yêu thú nhất giai. Hấp thụ nhận 100 tu vi, hoặc bán.'],
];
const LOOTS=LOOT_DEF.map(([id,name,sell,p,main,desc])=>{
 const it={id,k:id==='yeu-dan-1'?'yeu-dan':id,name,sell,p,cat:'yeu',type:'Yêu liệu · '+(id.endsWith('soi')?'Thanh Lang':id==='yeu-dan-1'?'Yêu thú':'Lợn Rừng'),grade:'Nhất Giai',icon:'assets/items/'+id+'.png',
  main,sub:[['Nguồn',id.endsWith('soi')?'Thanh Lang (sói)':id==='yeu-dan-1'?'Mọi yêu thú':'Lợn Rừng'],['Tỉ lệ rơi',id==='yeu-dan-1'?'3–26% theo tầng':Math.round(p*100)+'%'],['Giá bán','💎 '+sell]],sec2:'✦ Thông tin',desc};
 if(id==='yeu-dan-1'){it.use=1;it.grp='Tu luyện';it.cd=0;it.useTxt='✨ Hấp Thụ'}
 it._img=loadImg('items/'+id+'.png');ITEMS[id]=it;return it;
});
// Nguyên liệu của yêu thú tiên hiệp: mỗi loài một món thường, một món hiếm. YLOOT[loài]=[[id,tỉ lệ],[id,tỉ lệ]] (Hỏa Nha đi bầy nên tỉ lệ mỗi con thấp)
const YLOOT={},YSRC={xa:['Bích Lân Xà','Rừng Tây'],vuon:['Cử Phụ','Rừng Bắc'],qua:['Hỏa Nha','Rừng Nam'],cao:['Huyễn Hồ','Rừng Đông'],nhen:['Quỷ Diện Chu','Rừng Tây, Đông'],coc:['Hàn Thiềm','Rừng Bắc'],dieu:['Cổ Điêu','Rừng Bắc, Nam'],bao:['Lôi Giác Báo','Rừng Đông, Nam']};
for(const [sp,id,name,sell,p0,rare,desc] of [
 ['xa','vay-xa','Vảy Bích Lân',5,.7,0,'Vảy rắn xanh ngọc, mỏng mà dai, xếp lớp lên áo giáp thì đao kiếm khó xuyên.'],
 ['xa','noc-xa','Nọc Bích Lân',12,.3,1,'Lọ nọc rắn sánh xanh. Tôi lưỡi thép vào nọc, vết chém khó lành.'],
 ['vuon','long-vuon','Da Lông Cử Phụ',5,.7,0,'Cuộn da vượn lông dày, lót giày và găng rất êm.'],
 ['vuon','da-trao','Đá Vuốt Vượn',11,.3,1,'Phiến đá Cử Phụ mài vuốt nhiều năm, thấm yêu khí thổ hệ, dùng mài binh khí.'],
 ['qua','vu-hoa-nha','Lông Hỏa Nha',4,.24,0,'Lông quạ đen, chóp lông vẫn cháy âm ỉ. Bỏ vào lò rèn giữ lửa rất lâu.'],
 ['qua','trao-hoa-nha','Vuốt Hỏa Nha',7,.13,1,'Vuốt quạ đỏ như than hồng, gắn lên găng và chuôi binh khí.'],
 ['cao','duoi-ho','Đuôi Huyễn Hồ',10,.6,0,'Đuôi cáo mềm như mây, phủ lên giáp thì bóng người nhoè đi đôi chút.'],
 ['cao','ho-hoa-chau','Hồ Hỏa Châu',28,.22,1,'Viên châu tím bọc hồ hỏa, kết từ yêu lực của Huyễn Hồ. Nung ra được nhiều Cường Hóa Thạch.'],
 ['nhen','to-nhen','Tơ Quỷ Diện',6,.7,0,'Cuộn tơ nhện trắng tím, nhẹ mà bền hơn dây sắt.'],
 ['nhen','noc-nang','Nang Độc Quỷ Diện',13,.28,1,'Túi độc tím sẫm của Quỷ Diện Chu, còn đập khe khẽ.'],
 ['coc','da-thiem','Da Hàn Thiềm',6,.7,0,'Da cóc lạnh buốt, lót trong giáp sắt giúp phôi nguội đều, không nứt.'],
 ['coc','han-chau','Hàn Châu',24,.24,1,'Viên châu băng trong bụng Hàn Thiềm, quanh năm không tan. Nung ra được nhiều Cường Hóa Thạch.'],
 ['dieu','kim-vu','Linh Vũ Cổ Điêu',8,.7,0,'Lông vũ vàng óng cứng như thép mỏng, gắn vào giày thì bước nhẹ hẳn.'],
 ['dieu','sung-dieu','Sừng Cổ Điêu',26,.24,1,'Chiếc sừng trên đầu Cổ Điêu, cứng hơn tinh thiết. Nung ra được nhiều Cường Hóa Thạch.'],
 ['bao','da-bao','Da Lôi Báo',10,.65,0,'Da báo tím đốm vàng, chạm vào còn tê tay.'],
 ['bao','loi-giac','Lôi Giác',28,.22,1,'Sừng sét của Lôi Giác Báo, tia lửa điện vẫn nhảy quanh. Nung ra được nhiều Cường Hóa Thạch.']]){const p=Math.round(p0*60)/100;   // v19.6: giảm còn sáu phần mười
 ITEMS[id]={id,k:id,name,sell,p,cat:'yeu',type:'Yêu liệu · '+YSRC[sp][0],grade:rare?'Nhị Giai':'Nhất Giai',icon:'assets/items/'+id+'.png',main:['Nguyên liệu','Thợ Rèn'],
  sub:[['Nguồn',YSRC[sp][0]+' ('+YSRC[sp][1]+')'],['Tỉ lệ rơi',Math.round(p*100)+'%'+(sp==='qua'?' mỗi con':'')],['Giá bán','💎 '+sell]],sec2:'✦ Thông tin',desc,_img:loadImg('items/'+id+'.png')};
 (YLOOT[sp]=YLOOT[sp]||[]).push([id,p])}
const DROPS=[];
const YD_P=[0,.03,.04,.05,.07,.1,.13,.16,.18,.2,.23,.25,.26];   // tỉ lệ Yêu Đan theo tầng yêu thú
function spawnDrops(x,y,L=1,boss,wolf=0){
 let i=0;
 if(wolf){   // Thanh Lang: chỉ rơi Yêu Đan (theo tầng); Đầu Đàn rơi thêm vài viên linh thạch
  const add=(id,n)=>{const a=-1.2-Math.random()*.8+i*.9;i++;DROPS.push({id,n,x,y:y+4,vx:Math.cos(a)*70+(Math.random()-.5)*40,vy:Math.random()*30,z:0,vz:240+Math.random()*60,t:0})};
  if(Math.random()<YD_P[Math.min(12,L)]*1.1)add('yeu-dan-1',1);
  if(wolf===2){add('da-soi',1);add('nanh-soi',1);add(STONE_ID,3+((Math.random()*5)|0))}else{if(Math.random()<ITEMS['da-soi'].p)add('da-soi',1);if(Math.random()<ITEMS['nanh-soi'].p)add('nanh-soi',1)}
  return}
 if(boss){   // boss: chắc chắn rơi nhiều yêu liệu + linh thạch
  const add=(id,n)=>{const a=Math.random()*6.28,s=60+Math.random()*90;DROPS.push({id,n,x,y:y+4,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.5,z:0,vz:260+Math.random()*80,t:0})};
  for(let k=0;k<3;k++)add('yeu-dan-1',1);for(let k=0;k<3;k++)add('da-lon-rung',1);for(let k=0;k<2;k++)add('nanh-lon-rung',1);add(STONE_ID,40+((Math.random()*31)|0))}
const list=LOOTS.filter(it=>!it.id.endsWith('soi')).map(it=>({id:it.id,p:it.id==='yeu-dan-1'?YD_P[L]:it.p}));if(L>=4)list.push({id:'da-lon-rung',p:.25},{id:'nanh-lon-rung',p:.12});   // tầng cao rơi thêm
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
  if(!d.hut)continue;   // bấm Đánh khi đứng gần, hoặc chạm vào món đồ (tu-di.js)
  if(dist<34){const it=ITEMS[d.id];
   if(!invAdd(d.id,d.n||1)){if(!d.full){d.full=1;toast('Nhẫn trữ vật đã đầy')}d.hut=0;continue}
   floats.push({x:P.x,y:P.y-150,t:1,s:'+'+(d.n||1)+' '+it.name,c:d.id==='yeu-dan-1'?'#ff9a7a':'#ffe2a0'});SFX.play('absorb');DROPS.splice(i,1);charPanel.refresh();continue}
  {const s=Math.min(dist,430*dt);d.x+=dx/dist*s;d.y+=dy/dist*s}   // hút về phía người chơi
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
  if(im.getContext||im.complete&&im.naturalWidth)ctx.drawImage(im,d.x-s/2,d.y-s-6-d.z+bob,s,s);   // sách công pháp, phù, trận kỳ dùng ảnh vẽ sẵn trên canvas
 }
 ctx.globalAlpha=1;
}
