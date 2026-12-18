// Bản đồ Hoang Dã: dựng từ tileset theo hạt giống cố định
// vị trí từng ô trong tileset: [x, y, rộng, cao]
const A={
 "bambooC":[0,470,213,223],"bambooS":[217,470,121,223],"bush":[342,470,200,173],"fern1":[546,470,96,96],"fern2":[646,470,82,82],"shrub":[732,470,94,80],
 "fern3":[830,470,106,83],"mossA":[940,470,86,61],"mossB":[1030,470,98,74],"lanT":[1132,470,57,109],"lanS":[1193,470,51,75],"rockBig":[1248,470,212,207],
 "rockA":[1464,470,99,86],"rockB":[1567,470,102,86],"pebA":[1673,470,85,61],"pebB":[1762,470,87,70],"g0":[36,0,113,113],"d0":[36,117,113,113],
 "w0":[36,230,113,113],"wb0":[36,347,113,113],"g1":[153,0,113,113],"d1":[153,117,113,113],"w1":[153,230,113,113],"wb1":[153,347,113,113],
 "g2":[270,0,113,113],"d2":[270,117,113,113],"w2":[270,230,113,113],"wb2":[270,347,113,113],"g3":[387,0,113,113],"d3":[387,117,113,113],
 "w3":[387,230,113,113],"wb3":[387,347,113,113],"f0":[585,0,113,113],"f1":[702,0,113,113],"rd0":[585,117,113,113],"rd1":[702,117,113,113],
 "Atl":[819,0,113,113],"Abl":[819,117,113,113],"Atm":[936,0,113,113],"Abm":[936,117,113,113],"Atr":[1053,0,113,113],"Abr":[1053,117,113,113],
 "Btl":[1170,0,113,113],"Bbl":[1170,117,113,113],"Btm":[1287,0,113,113],"Bbm":[1287,117,113,113],"Btr":[1404,0,113,113],"Bbr":[1404,117,113,113],
 "Ctl":[1521,0,113,113],"Cbl":[1521,117,113,113],"Ctr":[1638,0,113,113],"Cbr":[1638,117,113,113],"tuftG":[1755,0,113,113],"tuftD":[1755,117,113,113],
 "clov":[1872,0,113,113],"flw":[1872,117,113,113],"pathV0":[1989,0,113,113],"pathV1":[1989,117,113,113],"st0":[585,230,113,113],"sb0":[585,347,113,113],
 "st1":[702,230,113,113],"sb1":[702,347,113,113],"st2":[819,230,113,113],"sb2":[819,347,113,113],"st3":[936,230,113,113],"sb3":[936,347,113,113],
 "st4":[1053,230,113,113],"sb4":[1053,347,113,113],"st5":[1170,230,113,113],"sb5":[1170,347,113,113],"stairT":[1404,230,113,113],"stairB":[1404,347,113,113],
 "rvN0":[585,700,113,113],"rvS0":[585,817,113,113],"rvN1":[702,700,113,113],"rvS1":[702,817,113,113],"rvN2":[819,700,113,113],"rvS2":[819,817,113,113],
 "rvN3":[936,700,113,113],"rvS3":[936,817,113,113],"rvN4":[1053,700,113,113],"rvS4":[1053,817,113,113],"rvW0":[36,817,113,113],"rvW1":[153,817,113,113],
 "rvR0":[1404,817,113,113],"rvR1":[1521,817,113,113],"pine1":[45,944,96,127],"pine2":[156,940,105,131],"oak1":[270,944,113,126],"oak2":[391,944,104,126],
 "tallG1":[836,963,88,88],"tallG2":[947,963,89,89],"fbush":[1172,962,109,92],"thorn1":[1526,964,102,86],"thorn2":[1648,968,92,81],"mush":[1766,969,91,83],
 "log":[1876,967,102,83],"stump":[1991,974,106,74],"tomb0":[47,1085,91,106],"tomb1":[167,1106,86,85],"tablet":[279,1087,95,103],"sign":[1191,1089,79,99],
 "fire":[1532,1090,90,97],"taiji":[2110,1083,130,104],"bridgeV":[597,1201,89,138]
};
const TL=80,MW=96,MH=72,WW=MW*TL,WH=MH*TL,HW=Math.round(1360*MS),HH=Math.round(765*MS),CX=48,CY=36;
let curR='';let scene='home';
const FIGHT=()=>scene==='wild'||scene==='mine';   // cảnh có yêu thú
const VIEW={x0:0,x1:1,y0:0,y1:1};
const GR=[],OV=[],WALL=[],WOBJ=[],WCOL=[],WRIDGE=[],BRG=[],BOARS=[B];
const BR={x0:3*TL,x1:93*TL,y0:6*TL,y1:53.4*TL},RIV={y0:54.2*TL,y1:57.8*TL};
// dải sông liền mạch (lặp ngang); RW.top/bot: mép nước theo từng cột 8px để va chạm khớp bờ sông lượn sóng
const riverImg=loadImg('maps/river.webp'),RW={p:2713.62,y0:4117.6,h:698.9,st:8,top:[4349,4349,4348,4347,4347,4349,4357,4361,4358,4353,4353,4350,4350,4350,4348,4348,4346,4346,4350,4353,4353,4350,4342,4340,4336,4334,4332,4329,4327,4326,4326,4324,4323,4323,4323,4323,4321,4320,4318,4319,4321,4324,4324,4325,4328,4331,4329,4328,4326,4326,4326,4339,4341,4341,4339,4333,4331,4331,4332,4334,4336,4338,4343,4364,4367,4367,4364,4358,4356,4356,4356,4357,4360,4362,4362,4362,4362,4361,4361,4360,4356,4354,4353,4354,4353,4350,4349,4348,4347,4349,4352,4354,4354,4363,4367,4367,4364,4358,4359,4358,4357,4354,4354,4352,4349,4347,4345,4343,4343,4347,4347,4342,4339,4339,4337,4334,4331,4330,4328,4327,4323,4321,4321,4322,4321,4321,4321,4321,4321,4326,4326,4332,4336,4336,4333,4330,4331,4332,4333,4334,4339,4342,4342,4342,4343,4342,4342,4343,4345,4348,4351,4360,4364,4364,4362,4357,4356,4357,4356,4357,4360,4360,4359,4354,4352,4349,4348,4348,4348,4347,4345,4343,4343,4343,4343,4343,4345,4347,4347,4347,4356,4359,4362,4358,4353,4353,4350,4350,4349,4347,4347,4346,4345,4352,4353,4353,4349,4342,4341,4337,4333,4332,4329,4327,4326,4324,4323,4323,4323,4323,4323,4321,4320,4318,4319,4322,4324,4324,4326,4329,4332,4328,4328,4326,4326,4328,4339,4341,4339,4336,4331,4331,4331,4332,4334,4337,4340,4344,4364,4367,4367,4363,4360,4356,4356,4356,4356,4360,4362,4361,4362,4363,4361,4361,4359,4356,4354,4353,4353,4352,4351,4348,4347,4348,4349,4354,4354,4354,4364,4367,4367,4362,4358,4358,4358,4356,4354,4353,4351,4348,4347,4345,4343,4345,4347,4347,4339,4339,4339,4336,4332,4329,4328,4326,4326,4322,4321,4322,4321,4321,4321,4321,4321,4323,4326,4330,4334,4336,4336,4332,4330,4332,4332,4333,4336,4340,4342,4342,4342,4342,4342,4343,4345,4347,4347,4356,4361,4364,4364,4361,4356,4356,4356,4356,4358,4359,4358,4357,4353,4350],bot:[4634,4633,4630,4623,4620,4620,4621,4623,4623,4621,4617,4610,4604,4605,4607,4615,4619,4619,4619,4619,4615,4611,4609,4609,4608,4608,4608,4606,4603,4601,4601,4601,4598,4595,4595,4595,4595,4598,4600,4601,4601,4601,4604,4606,4606,4608,4609,4610,4615,4616,4618,4620,4620,4623,4624,4628,4628,4628,4623,4618,4615,4617,4626,4632,4633,4635,4635,4636,4636,4637,4638,4638,4638,4638,4638,4636,4636,4634,4634,4633,4631,4630,4625,4623,4623,4623,4623,4623,4619,4619,4617,4617,4617,4617,4617,4617,4610,4607,4611,4612,4610,4606,4599,4593,4591,4591,4596,4604,4611,4610,4607,4606,4606,4606,4604,4601,4601,4599,4599,4599,4595,4595,4595,4595,4598,4601,4601,4601,4601,4601,4605,4606,4608,4609,4611,4613,4616,4617,4620,4621,4625,4626,4628,4629,4629,4623,4618,4615,4618,4624,4631,4631,4631,4633,4633,4636,4638,4638,4638,4638,4638,4638,4638,4636,4634,4634,4633,4631,4631,4625,4624,4623,4623,4623,4623,4620,4620,4619,4617,4618,4619,4621,4621,4622,4621,4616,4607,4604,4607,4610,4618,4619,4619,4619,4618,4615,4610,4609,4609,4609,4608,4606,4604,4604,4601,4601,4601,4596,4595,4595,4595,4597,4600,4601,4601,4601,4601,4605,4606,4606,4609,4609,4612,4615,4617,4619,4620,4622,4623,4625,4628,4628,4628,4623,4616,4615,4619,4630,4633,4634,4636,4636,4636,4636,4638,4638,4638,4638,4638,4638,4636,4636,4634,4633,4632,4631,4629,4626,4623,4623,4623,4623,4622,4620,4619,4617,4617,4617,4617,4617,4617,4610,4607,4612,4612,4610,4604,4596,4591,4591,4591,4596,4607,4612,4612,4606,4606,4606,4606,4603,4601,4601,4599,4599,4598,4595,4595,4595,4595,4598,4601,4601,4601,4601,4603,4606,4606,4608,4610,4611,4614,4617,4617,4620,4621,4625,4626,4629,4630,4628,4623,4615,4615,4620,4626,4631,4631,4633,4633,4633,4636,4638,4639,4639,4638,4638,4638,4636,4636,4634]};
function roadCap(y0,dir){   // 4 cột đường × 3 hàng; dir 1: mờ ở đáy (bờ bắc), -1: mờ ở đỉnh (bờ nam)
 const c=document.createElement('canvas');c.width=4*TL;c.height=3*TL;const g=c.getContext('2d');g.imageSmoothingQuality='high';
 for(let j=0;j<3;j++)for(let i=0;i<4;i++){const n=GR[(y0+j)*MW+46+i],r=A[n];if(n&&(n[0]==='d'||n.startsWith('rd')))g.drawImage(atlasImg,r[0],r[1],r[2],r[3],i*TL-.5,j*TL-.5,TL+1,TL+1)}
 g.globalCompositeOperation='destination-out';const gr=g.createLinearGradient(0,dir>0?2.1*TL:1.95*TL,0,dir>0?2.75*TL:1.2*TL);
 gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=gr;g.fillRect(0,0,c.width,c.height);return c}
function inRiver(x,y){if(y<4300||y>4660)return false;const i=Math.floor((((x%RW.p)+RW.p)%RW.p)/RW.st)%RW.top.length;return y>RW.top[i]&&y<RW.bot[i]}
// lưới tra cứu vật cản: mỗi ô 160x160 chỉ giữ các vật cản chạm vào nó, khỏi phải dò cả 800 vật mỗi bước
const CG=160,CGW=Math.ceil(WW/CG),CGH=Math.ceil(WH/CG);let CGRID=null;
(function buildWild(){
 const hs=(a,b)=>{let h=Math.imul(a,374761393)+Math.imul(b,668265263);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
 let seed=11;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const k0=TL/113,pick=a=>a[(rnd()*a.length)|0];
 const reg=(x,y)=>{const dx=x-CX,dy=y-CY;return Math.hypot(dx,dy)<5?'c':Math.abs(dx)>Math.abs(dy)?(dx>0?'e':'w'):(dy>0?'s':'n')};
 const nearRoad=(x,y,m)=>Math.abs(y-35.5)<m||Math.abs(x-48)<m;
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const r=hs(x,y),g=reg(x,y);
  // ranh giới vùng Tây hoà dần trong dải ~8 ô (nhiễu theo ô) thay vì cắt thẳng theo đường chéo
  const dx=x-CX,dy=y-CY,wt=Math.min(1,Math.max(0,((-dx)-Math.abs(dy))/8+.5+(hs(x+101,y+57)-.5)*.5)),isW=g!=='c'&&hs(x+37,y+91)<wt;
  GR.push(isW?(r<.5?'g2':r<.8?'g3':r<.9?'g1':r<.95?'f0':'clov'):r<.8?'g0':r<.88?'g1':r<.92?'f0':r<.96?'f1':r<.98?'clov':'flw')}
 const set=(x,y,n)=>{GR[y*MW+x]=n};
 // sông ngang phía nam (y 54-57)
 for(let x=0;x<MW;x++){set(x,54,'rvN'+((x*7+3)%5));set(x,55,hs(x,55)>.9?'rvR0':'rvW'+(x&1));set(x,56,hs(x,56)>.9?'rvR1':'rvW'+((x+1)&1));set(x,57,'rvS'+((x*5+1)%5))}
 BRG.push(['bridgeV',48*TL-72,53.3*TL,144,225],['bridgeV',48*TL-72,53.3*TL+222,144,225]);
 // đường bốn hướng
 for(let x=3;x<93;x++){set(x,34,'d'+((x*3)&3));set(x,37,'d'+((x*5+1)&3));set(x,35,'rd'+(x&1));set(x,36,'rd'+((x+1)&1))}
 const ns=(y0,y1)=>{for(let y=y0;y<=y1;y++){if(y>=54&&y<=57)continue;set(46,y,'d'+(y&3));set(49,y,'d'+((y+2)&3));set(47,y,'rd'+(y&1));set(48,y,'rd'+((y+1)&1))}};
 ns(9,53);ns(58,69);
 for(const y of [0,1,2,5,6,7,8])OV.push({n:'pathV'+(y&1),x:47,y},{n:'pathV'+(y&1),x:79,y});
 // đất lộ thiên
 const under=(x,y,c,r)=>{for(let j=0;j<r;j++)for(let i=0;i<c;i++)OV.push({n:((x+i+y+j)&1)?'rd1':'rd0',x:x+i,y:y+j})};
 const patch=(kind,x,y)=>{const cols=kind==='C'?['l','r']:['l','m','r'];under(x,y,cols.length,2);cols.forEach((k,i)=>{OV.push({n:kind+'t'+k,x:x+i,y});OV.push({n:kind+'b'+k,x:x+i,y:y+1})})};
 for(let i=0;i<20;i++){const x=3+((rnd()*88)|0),y=8+((rnd()*44)|0);if(nearRoad(x+1,y+1,5))continue;patch(pick(['A','B','C']),x,y)}
 // vách núi phía bắc, bậc đá ở lối ra
 for(let x=0;x<MW;x++){if(x===47||x===79){WALL.push({n:'stairT',x,y:3},{n:'stairB',x,y:4});continue}WALL.push({n:'w'+((x*5+1)%4),x,y:3},{n:'wb'+((x*3+2)%4),x,y:4})}
 // dải đá nhô rải rác
 const ridge=(x,y)=>{for(let c=0;c<5;c++)WALL.push({n:'st'+c,x:x+c,y},{n:'sb'+c,x:x+c,y:y+1});WRIDGE.push([(x+.18)*TL,(y+.5)*TL,(x+4.85)*TL,(y+1.9)*TL])};
 for(let i=0;i<14;i++){const x=4+((rnd()*84)|0),y=9+((rnd()*40)|0);if(nearRoad(x+2.5,y+1,6)||nearRoad(x,y,6))continue;ridge(x,y)}
 const SP={bambooC:[1.2,0,0],bambooS:[1.25,0,0],bush:[.62,.32,.12],rockBig:[.66,.36,.13],rockA:[.62,.32,.14],rockB:[.62,.32,.14],fern1:[.7],fern2:[.7],fern3:[.75],shrub:[.7],mossA:[.7],mossB:[.7],lanT:[1.1,.3,.1],lanS:[1.1,.3,.1],pebA:[.7],pebB:[.7],
  pine1:[1.8,.12,.05],pine2:[1.8,.12,.05],oak1:[1.8,.16,.06],oak2:[1.8,.16,.06],tallG1:[.8],tallG2:[.8],fbush:[.75,.3,.1],thorn1:[.8],thorn2:[.8],mush:[.7],log:[.9,.32,.1],stump:[.8,.22,.08],tomb0:[1,.25,.1],tomb1:[1,.25,.1],tablet:[1,.25,.1],sign:[1,.12,.05],fire:[1,.2,.08],taiji:[.9,.45,.2]};
 const add=(n,x,y,flip,nocol)=>{const r=A[n],sp=SP[n]||[1],w=r[2]*k0*sp[0],h=r[3]*k0*sp[0];WOBJ.push({n,x,y,w,h,flip:flip||0});if(sp[1]&&!nocol)WCOL.push([x,y-w*sp[2]*.6,w*sp[1],w*sp[2]])};
 const BB=()=>rnd()<.6?'bambooC':'bambooS';
 const MX=79.5,addN=(n,x,y,f,c)=>{if(Math.abs(x-MX*TL)<1.7*TL)return;add(n,x,y,f,c)};   // chừa lối lên Mỏ Linh Thạch (vách bắc, cột 79)
 // viền bản đồ: tây thông, đông trúc, nam trúc xen thông
 for(let y=3;y<MH+1;y+=1.1){add(pick(['pine1','pine2','oak1']),(.8+rnd()*.5)*TL,y*TL,rnd()<.5,1);add(pick(['pine1','pine2']),(1.9+rnd()*.5)*TL,(y+.5)*TL,rnd()<.5,1);add(BB(),(MW-.8-rnd()*.5)*TL,y*TL,rnd()<.5,1);add(BB(),(MW-1.9-rnd()*.5)*TL,(y+.5)*TL,rnd()<.5,1)}
 for(let x=2;x<MW-2;x+=1.2){add(pick(['bambooC','pine1','bambooS']),x*TL,(70.2+rnd()*.5)*TL,rnd()<.5,1);add(BB(),(x+.6)*TL,71.4*TL,rnd()<.5,1)}
 for(let x=.4;x<MW;x+=1.3){if(x>45&&x<50)continue;addN(BB(),x*TL,(1.2+rnd()*.5)*TL,rnd()<.5,1)}
 for(let x=.9;x<MW;x+=1.5){if(x>45&&x<50)continue;addN(BB(),x*TL,(2.7+rnd()*.2)*TL,rnd()<.5,1)}
 add('lanT',46.15*TL,5.45*TL);add('lanT',48.85*TL,5.45*TL,1);add('lanT',78.15*TL,5.45*TL);add('lanT',80.85*TL,5.45*TL,1);
 // ngã tư: biển chỉ đường, lửa trại, bia đá; cuối đường: Thái cực bia
 add('sign',51.2*TL,33.3*TL);add('fire',44.6*TL,39.2*TL);add('tablet',51.6*TL,39.4*TL);add('lanS',44.4*TL,33.4*TL);
 add('taiji',91.3*TL,36.4*TL);add('taiji',4.7*TL,36.4*TL);add('taiji',48*TL,68.2*TL);
 // cây cối theo vùng
 const sets={e:['bambooC','bambooC','bambooC','bambooS','bambooS','fern1','tallG1','oak1','shrub','mossA'],
  w:['pine1','pine2','pine1','oak1','oak2','mush','log','stump','fern3','mossA','thorn1','rockA'],
  n:['rockA','rockB','rockBig','thorn2','tallG2','fern2','bush','mossB','pebA','pebB','pine1','tomb1'],
  s:['tallG1','tallG2','fbush','bush','fern1','shrub','tomb0','rockB','mossB','pebA','oak2','thorn1'],
  c:['tallG1','fern2','mossA','pebA','fbush']};
 for(let i=0;i<2600;i++){const x=(2.6+rnd()*90.8)*TL,y=(5.6+rnd()*63.8)*TL,tx=x/TL,ty=y/TL;
  if(nearRoad(tx,ty,2.8)||(ty>53.2&&ty<58.4))continue;
  add(pick(sets[reg(tx,ty)]),x,y,rnd()<.5,Math.hypot(tx-CX,ty-CY)<9&&0)}
 // chùm cỏ trên nền
 for(let i=0;i<220;i++){const x=2+((rnd()*92)|0),y=5+((rnd()*64)|0);if(y>=54&&y<=57)continue;OV.push({n:rnd()<.6?'tuftG':'tuftD',x,y})}
 {const clr=(x,y)=>x>77.4*TL&&x<81.6*TL&&y>4.4*TL&&y<9.6*TL&&!(y<5.6*TL&&(Math.abs(x-78.15*TL)<5||Math.abs(x-80.85*TL)<5));   // dọn cây che lối lên mỏ
  for(let i=WOBJ.length-1;i>=0;i--)if(clr(WOBJ[i].x,WOBJ[i].y))WOBJ.splice(i,1);for(let i=WCOL.length-1;i>=0;i--)if(clr(WCOL[i][0],WCOL[i][1]))WCOL.splice(i,1)}
 WOBJ.sort((a,b)=>a.y-b.y);
 CGRID=new Array(CGW*CGH);
 for(const c of WCOL){const x0=Math.max(0,Math.floor((c[0]-c[2])/CG)),x1=Math.min(CGW-1,Math.floor((c[0]+c[2])/CG)),
  y0=Math.max(0,Math.floor((c[1]-c[3])/CG)),y1=Math.min(CGH-1,Math.floor((c[1]+c[3])/CG));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)(CGRID[y*CGW+x]||(CGRID[y*CGW+x]=[])).push(c)}
 // heo rừng yêu thú khắp bản đồ (phía bắc sông)
 for(let i=0;i<15;i++){let x,y,k=0;do{x=(5+rnd()*86)*TL;y=(7+rnd()*45)*TL}while(k++<60&&(Math.hypot(x-47.5*TL,y-36*TL)<500||!walkWild(x,y,1)));
  BOARS.push(Object.assign({},B,{x,y,tm:1+rnd()*2,dir:pick(['down','up','left','right'])}))}
 B.x=44*TL;B.y=30*TL;
})();
function walkWild(x,y,boar){
 const gx=Math.floor(x/CG),gy=Math.floor(y/CG),L=CGRID?(gx>=0&&gy>=0&&gx<CGW&&gy<CGH?CGRID[gy*CGW+gx]:null):WCOL;
 if(L)for(const c of L){const dx=(x-c[0])/c[2],dy=(y-c[1])/c[3];if(dx*dx+dy*dy<1)return false}
 for(const r of WRIDGE)if(x>r[0]&&x<r[2]&&y>r[1]&&y<r[3])return false;
 if(boar)return x>=BR.x0&&x<=BR.x1&&y>=BR.y0&&y<=BR.y1;
 if(inRiver(x,y)&&!(x>47.15*TL&&x<48.85*TL))return false;
 if(x>=2.4*TL&&x<=93.6*TL&&y>=5.3*TL&&y<=69.6*TL)return true;
 if(x>=79.1*TL&&x<=79.9*TL&&y>=.5*TL&&y<5.3*TL)return true;   // bậc đá lên Mỏ Linh Thạch
 if(x>=47.1*TL&&x<=47.9*TL&&y>=.5*TL&&y<5.3*TL)return true;
 return false;
}
function walkOK(x,y,boar){if(boar&&ES.wall&&inWall(x,y))return false;return scene==='home'?walkHome(x,y,boar):scene==='town'?walkTown(x,y)&&!npcBlock(x,y):scene==='mine'?walkMine(x,y,boar):walkWild(x,y,boar)}
function drawT(n,tx,ty){const r=A[n];ctx.drawImage(atlasImg,r[0]+3,r[1]+3,r[2]-6,r[3]-6,tx*TL-.5,ty*TL-.5,TL+1,TL+1)}
// ô cỏ ba lá đậm (g2/g3): cạnh nào giáp ô cỏ thường thì làm mờ dần, khỏi lộ đường cắt vuông
const DENSE={g2:1,g3:1},FEA={};
const dense=(x,y)=>x<0||y<0||x>=MW||y>=MH||DENSE[GR[y*MW+x]]===1;
function featherTile(n,m){const k=n+m;if(FEA[k])return FEA[k];const r=A[n],S=r[2]-6,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
 g.drawImage(atlasImg,r[0]+3,r[1]+3,S,S,0,0,S,S);g.globalCompositeOperation='destination-out';const f=S*.34;
 const ed=[[0,0,0,f],[0,S,0,S-f],[0,0,f,0],[S,0,S-f,0]];   // trên, dưới, trái, phải
 ed.forEach((e,i)=>{if(!(m>>i&1))return;const gr=g.createLinearGradient(e[0],e[1],e[2],e[3]);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,S,S)});
 return FEA[k]=c}
function drawG(x,y){const n=GR[y*MW+x];if(!DENSE[n]||!atlasImg.naturalWidth){drawT(n,x,y);return}
 const m=(dense(x,y-1)?0:1)|(dense(x,y+1)?0:2)|(dense(x-1,y)?0:4)|(dense(x+1,y)?0:8);
 if(!m){drawT(n,x,y);return}
 drawT('g0',x,y);ctx.drawImage(featherTile(n,m),x*TL-.5,y*TL-.5,TL+1,TL+1)}
function drawWildGround(){
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=GFX_SQ();
 const x0=Math.max(0,Math.floor(VIEW.x0/TL)-1),x1=Math.min(MW-1,Math.ceil(VIEW.x1/TL)),y0=Math.max(0,Math.floor(VIEW.y0/TL)-1),y1=Math.min(MH-1,Math.ceil(VIEW.y1/TL));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)drawG(x,y);
 if(riverImg.naturalWidth&&VIEW.y1>RW.y0&&VIEW.y0<RW.y0+RW.h){const k0=Math.floor(VIEW.x0/RW.p),k1=Math.floor(VIEW.x1/RW.p);
  for(let k=k0;k<=k1;k++)ctx.drawImage(riverImg,k*RW.p-.5,RW.y0,RW.p+1,RW.h);
  // vẽ lại con đường Nam–Bắc nối vào cầu (mờ dần về phía bờ) cho khỏi bị cỏ của dải sông phủ mất
  if(atlasImg.naturalWidth){if(!RW.rn)RW.rn=roadCap(51,1),RW.rs=roadCap(58,-1);ctx.drawImage(RW.rn,46*TL,51*TL);ctx.drawImage(RW.rs,46*TL,58*TL)}}
 for(const o of OV)if(o.x>=x0-1&&o.x<=x1&&o.y>=y0-1&&o.y<=y1)drawT(o.n,o.x,o.y);
 for(const o of WALL)if(o.x>=x0-1&&o.x<=x1&&o.y>=y0-1&&o.y<=y1)drawT(o.n,o.x,o.y);
 for(const b of BRG){const r=A[b[0]];ctx.drawImage(atlasImg,r[0],r[1],r[2],r[3],b[1],b[2],b[3],b[4])}
}
function drawObj(o){
 const r=A[o.n];
 if(o.flip){ctx.save();ctx.translate(o.x,0);ctx.scale(-1,1);ctx.drawImage(atlasImg,r[0],r[1],r[2],r[3],-o.w/2,o.y-o.h,o.w,o.h);ctx.restore()}
 else ctx.drawImage(atlasImg,r[0],r[1],r[2],r[3],o.x-o.w/2,o.y-o.h,o.w,o.h);
}
function visObjs(){if(scene==='mine')return mineObjs();const out=[];for(const o of WOBJ)if(o.x+o.w/2>VIEW.x0&&o.x-o.w/2<VIEW.x1&&o.y>VIEW.y0&&o.y-o.h<VIEW.y1)out.push({y:o.y,f:()=>drawObj(o)});return out}
