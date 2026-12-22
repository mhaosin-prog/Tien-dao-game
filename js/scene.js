// Chuyển cảnh Gia Viên <-> Hoang Dã / Thanh Vân Trấn, banner tên vùng
const FD={t:0,to:null,sw:0},banner={t:0,s:''};let gdt=0;
function goScene(to){if(!FD.to){FD.to=to;FD.t=0;FD.sw=0}}
function switchScene(to){
 const from=scene;if(typeof mineSwap==='function')mineSwap(from,to);scene=to;
 if(to==='wild'&&from==='mine'){W=WW;H=WH;P.x=79.5*TL;P.y=1.6*TL;P.dir='down';banner.s='Hoang Dã · Bắc · Sơn Cốc'}
 else if(to==='mine'){W=MNW;H=MNH;P.x=MINE_IN.x;P.y=MINE_IN.y;P.dir='up';banner.s='Mỏ Linh Thạch';mnZone='Mỏ Ngoài'}
 else if(to==='wild'){W=WW;H=WH;P.x=47.5*TL;P.y=1.6*TL;P.dir='down';banner.s='Hoang Dã · Yêu thú lai vãng'}
 else if(to==='town'){W=TW;H=TH;P.x=TOWN_IN.x;P.y=TOWN_IN.y;P.dir='up';banner.s='Thanh Vân Trấn'}
 else if(from==='town'){W=HW;H=HH;P.x=724*MS;P.y=48*MS;P.dir='down';banner.s='Gia Viên'}
 else{W=HW;H=HH;P.x=680*MS;P.y=715*MS;P.dir='up';banner.s='Gia Viên'}
 banner.t=3;LP.x=P.x;LP.y=P.y;cam.x=P.x;cam.y=P.y-55;floats=[];SWD.length=0;STR.length=0;P.skill=0;
}
function stepFade(dt){
 gdt=dt;if(banner.t>0)banner.t-=dt;
 if(FD.to){FD.t+=dt;if(FD.t>=.35&&!FD.sw){switchScene(FD.to);FD.sw=1}if(FD.t>=.7){FD.to=null;FD.sw=0;FD.t=0}}
}
function checkPortal(){
 if(FD.to)return;
 if(scene==='home'&&P.y>735*MS)goScene('wild');
 else if(scene==='home'&&P.y<34*MS)goScene('town');
 else if(scene==='town'&&P.y>TOWN_OUT_Y)goScene('home');
 else if(scene==='wild'&&P.y<.9*TL)goScene(P.x>60*TL?'mine':'home');
 else if(scene==='mine'&&P.y>1536*MSC)goScene('wild');
}
function drawHUD2(){
 if(banner.t>0){ctx.globalAlpha=Math.min(1,banner.t,3-banner.t+.0)*1;ctx.font='bold 16px system-ui';ctx.textAlign='center';
  ctx.fillStyle='rgba(11,20,22,.6)';const w=ctx.measureText(banner.s).width+28;ctx.fillRect(VW/2-w/2,52,w,28);
  ctx.fillStyle='#e6f2ef';ctx.fillText(banner.s,VW/2,72);ctx.globalAlpha=1}
 if(typeof drawQiInfo==='function')drawQiInfo();
 if(FD.to){const a=FD.t<.35?FD.t/.35:Math.max(0,(.7-FD.t)/.35);ctx.fillStyle='rgba(0,0,0,'+a+')';ctx.fillRect(0,0,VW,VH)}
}
