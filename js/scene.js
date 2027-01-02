// Chuyển cảnh Gia Viên <-> Hoang Dã / Thanh Vân Trấn, banner tên vùng
const FD={t:0,to:null,sw:0},banner={t:0,s:''};let gdt=0;
function goScene(to){if(!FD.to){FD.to=to;FD.t=0;FD.sw=0;warmFirst(to);if(!TMH.tat)taiRieng(to)}}
// chỗ hiện ra lùi vào trong một đoạn so với cổng, để nhân vật không bị mép màn hình hay thanh nút che
function switchScene(to){
 const from=scene;if(typeof mineSwap==='function')mineSwap(from,to);scene=to;
 if(to==='wild'&&from==='dam'){const g=DGATE[damG];W=WW;H=WH;P.x=g.ox;P.y=g.oy;P.dir=['right','up','left'][damG];banner.s='Hoang Dã · Nam · Sông Suối'}
 else if(to==='dam'){damEnter();const g=DGATE[from==='wild'?damG:1];W=DWW;H=DWH;P.x=g.dx;P.y=g.dy+175;P.dir='down';banner.s='Hắc Thủy Đàm';damR=''}
 else if(to==='wild'&&from==='mine'){W=WW;H=WH;P.x=79.5*TL;P.y=2.6*TL;P.dir='down';banner.s='Hoang Dã · Bắc · Sơn Cốc'}
 else if(to==='mine'){W=MNW;H=MNH;P.x=MINE_IN.x;P.y=MINE_IN.y-70;P.dir='up';banner.s='Mỏ Linh Thạch';mnZone='Mỏ Ngoài'}
 else if(to==='wild'){W=WW;H=WH;P.x=47.5*TL;P.y=2.6*TL;P.dir='down';banner.s='Hoang Dã · Yêu thú lai vãng'}
 else if(to==='town'){W=TW;H=TH;P.x=TOWN_IN.x;P.y=TOWN_IN.y-60;P.dir='up';banner.s='Thanh Vân Trấn'}
 else if(from==='town'){W=HW;H=HH;P.x=724*MS;P.y=48*MS+90;P.dir='down';banner.s='Gia Viên'}
 else{W=HW;H=HH;P.x=680*MS;P.y=715*MS-60;P.dir='up';banner.s='Gia Viên'}
 banner.t=3;LP.x=P.x;LP.y=P.y;cam.x=P.x;cam.y=P.y-55;floats=[];SWD.length=0;STR.length=0;P.skill=0;
}
function stepFade(dt){
 gdt=dt;if(banner.t>0)banner.t-=dt;
 if(FD.to){FD.t+=dt;if(FD.t>=.35&&!FD.sw){switchScene(FD.to);FD.sw=1;FD.w=performance.now();taiCanh(FD.to)}else if(FD.sw&&warmLeft(FD.to)&&performance.now()-FD.w<700)FD.t=.35;   // lần đầu tới: giữ màn tối thêm tối đa 0,7 giây cho hình của cảnh kịp giải nén
  if(FD.t>=.7){FD.to=null;FD.sw=0;FD.t=0}}
}
function checkPortal(){
 if(FD.to)return;
 if(scene==='home'&&P.y>735*MS)goScene('wild');
 else if(scene==='home'&&P.y<34*MS)goScene('town');
 else if(scene==='town'&&P.y>TOWN_OUT_Y)goScene('home');
 else if(scene==='wild'&&P.y<.9*TL)goScene(P.x>60*TL?'mine':'home');
 else if(scene==='mine'&&P.y>1536*MSC)goScene('wild');
 else if(scene==='wild'||scene==='dam')for(const g of DGATE){const w=scene==='wild';if(Math.hypot(P.x-(w?g.x:g.dx),(P.y-(w?g.y:g.dy))*1.5)<52){damG=g.i;goScene(w?'dam':'wild');break}}
}
const CTXE=document.getElementById('ctxB');
function drawHUD2(){
 // giữa trên màn hình, xếp chồng cho khỏi đè nhau: khung mục tiêu → thông báo / tên vùng → linh khí. Đang có thông báo thì tên vùng xuống dưới chân nhân vật, linh khí chờ thông báo tắt
 const tg=tgtOn()?tgtBox(TGT.b).y+41:0,ty=tg?tg+6:76,on=toastOn();if(toastEl._y!==ty){toastEl._y=ty;toastEl.style.top=ty+'px'}setCls(CTXE,'low',tg);
 {const r=CTX_R(),A=gdTrai()+6,L=r.width?Math.round((A+r.left-8)/2):0,M=L?Math.max(200,r.left-8-A):gdNgang()?Math.max(230,Math.min(420,VW-2*gdBuf()[0]-10)):0,k=L?L+'px':'50%';if(toastEl._x!==k+M){toastEl._x=k+M;toastEl.style.left=k;toastEl.style.width=M?'max-content':'';toastEl.style.maxWidth=M?M+'px':''}}   // có nút ngữ cảnh: thông báo nằm gọn giữa biểu tượng đan và nút, không che nút
 if(banner.t>0){const y=on?VH-108:tg?tg+5:52;ctx.globalAlpha=Math.max(0,Math.min(1,banner.t,3-banner.t));ctx.font='700 15.5px '+GD_F;ctx.textAlign='center';
  const w=ctx.measureText(banner.s).width+34,r=CTX_R();let x=VW/2;if(r.width&&y<r.bottom&&x+w/2>r.left-8)x=Math.max(w/2+(y<138?gdTrai():8),r.left-12-w/2);gdBang(x-w/2,y,w,28);   // né các nút ngữ cảnh bên phải
  ctx.fillStyle='#fff0c4';ctx.fillText(banner.s,x,y+19.4);ctx.globalAlpha=1}
 if(!on&&typeof drawQiInfo==='function')drawQiInfo(tg?tg+37:84);
 if(FD.to){const a=FD.t<.35?FD.t/.35:Math.max(0,(.7-FD.t)/.35);ctx.fillStyle='rgba(0,0,0,'+a+')';ctx.fillRect(0,0,VW,VH)}
}
