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
 "fire":[1532,1090,90,97],"taiji":[2110,1083,102,104],"bridgeV":[597,1201,89,138]
};
const TL=80,MW=96,MH=72,WW=MW*TL,WH=MH*TL,HW=Math.round(1360*MS),HH=Math.round(765*MS),CX=48,CY=36;
let curR='';let scene='home';
const FIGHT=()=>scene==='wild'||scene==='mine'||scene==='dam'||scene==='mong'||scene==='thap';   // cảnh có yêu thú ('mong': ảo cảnh nhập môn)
const VIEW={x0:0,x1:1,y0:0,y1:1};
let WALL=[],WOBJ=[],WCOL=[],BRG=[],BOARS=[B];
const BR={x0:3*TL,x1:93*TL,y0:6*TL,y1:53.4*TL},RIV={y0:54.2*TL,y1:57.8*TL};
// dải sông liền mạch (lặp ngang); RW.top/bot: mép nước theo từng cột 8px để va chạm khớp bờ sông lượn sóng
const riverImg=loadImg('maps/river.webp'),RW={p:2713.62,y0:4117.6,h:698.9,st:8,top:[4349,4349,4348,4347,4347,4349,4357,4361,4358,4353,4353,4350,4350,4350,4348,4348,4346,4346,4350,4353,4353,4350,4342,4340,4336,4334,4332,4329,4327,4326,4326,4324,4323,4323,4323,4323,4321,4320,4318,4319,4321,4324,4324,4325,4328,4331,4329,4328,4326,4326,4326,4339,4341,4341,4339,4333,4331,4331,4332,4334,4336,4338,4343,4364,4367,4367,4364,4358,4356,4356,4356,4357,4360,4362,4362,4362,4362,4361,4361,4360,4356,4354,4353,4354,4353,4350,4349,4348,4347,4349,4352,4354,4354,4363,4367,4367,4364,4358,4359,4358,4357,4354,4354,4352,4349,4347,4345,4343,4343,4347,4347,4342,4339,4339,4337,4334,4331,4330,4328,4327,4323,4321,4321,4322,4321,4321,4321,4321,4321,4326,4326,4332,4336,4336,4333,4330,4331,4332,4333,4334,4339,4342,4342,4342,4343,4342,4342,4343,4345,4348,4351,4360,4364,4364,4362,4357,4356,4357,4356,4357,4360,4360,4359,4354,4352,4349,4348,4348,4348,4347,4345,4343,4343,4343,4343,4343,4345,4347,4347,4347,4356,4359,4362,4358,4353,4353,4350,4350,4349,4347,4347,4346,4345,4352,4353,4353,4349,4342,4341,4337,4333,4332,4329,4327,4326,4324,4323,4323,4323,4323,4323,4321,4320,4318,4319,4322,4324,4324,4326,4329,4332,4328,4328,4326,4326,4328,4339,4341,4339,4336,4331,4331,4331,4332,4334,4337,4340,4344,4364,4367,4367,4363,4360,4356,4356,4356,4356,4360,4362,4361,4362,4363,4361,4361,4359,4356,4354,4353,4353,4352,4351,4348,4347,4348,4349,4354,4354,4354,4364,4367,4367,4362,4358,4358,4358,4356,4354,4353,4351,4348,4347,4345,4343,4345,4347,4347,4339,4339,4339,4336,4332,4329,4328,4326,4326,4322,4321,4322,4321,4321,4321,4321,4321,4323,4326,4330,4334,4336,4336,4332,4330,4332,4332,4333,4336,4340,4342,4342,4342,4342,4342,4343,4345,4347,4347,4356,4361,4364,4364,4361,4356,4356,4356,4356,4358,4359,4358,4357,4353,4350],bot:[4634,4633,4630,4623,4620,4620,4621,4623,4623,4621,4617,4610,4604,4605,4607,4615,4619,4619,4619,4619,4615,4611,4609,4609,4608,4608,4608,4606,4603,4601,4601,4601,4598,4595,4595,4595,4595,4598,4600,4601,4601,4601,4604,4606,4606,4608,4609,4610,4615,4616,4618,4620,4620,4623,4624,4628,4628,4628,4623,4618,4615,4617,4626,4632,4633,4635,4635,4636,4636,4637,4638,4638,4638,4638,4638,4636,4636,4634,4634,4633,4631,4630,4625,4623,4623,4623,4623,4623,4619,4619,4617,4617,4617,4617,4617,4617,4610,4607,4611,4612,4610,4606,4599,4593,4591,4591,4596,4604,4611,4610,4607,4606,4606,4606,4604,4601,4601,4599,4599,4599,4595,4595,4595,4595,4598,4601,4601,4601,4601,4601,4605,4606,4608,4609,4611,4613,4616,4617,4620,4621,4625,4626,4628,4629,4629,4623,4618,4615,4618,4624,4631,4631,4631,4633,4633,4636,4638,4638,4638,4638,4638,4638,4638,4636,4634,4634,4633,4631,4631,4625,4624,4623,4623,4623,4623,4620,4620,4619,4617,4618,4619,4621,4621,4622,4621,4616,4607,4604,4607,4610,4618,4619,4619,4619,4618,4615,4610,4609,4609,4609,4608,4606,4604,4604,4601,4601,4601,4596,4595,4595,4595,4597,4600,4601,4601,4601,4601,4605,4606,4606,4609,4609,4612,4615,4617,4619,4620,4622,4623,4625,4628,4628,4628,4623,4616,4615,4619,4630,4633,4634,4636,4636,4636,4636,4638,4638,4638,4638,4638,4638,4636,4636,4634,4633,4632,4631,4629,4626,4623,4623,4623,4623,4622,4620,4619,4617,4617,4617,4617,4617,4617,4610,4607,4612,4612,4610,4604,4596,4591,4591,4591,4596,4607,4612,4612,4606,4606,4606,4606,4603,4601,4601,4599,4599,4598,4595,4595,4595,4595,4598,4601,4601,4601,4601,4603,4606,4606,4608,4610,4611,4614,4617,4617,4620,4621,4625,4626,4629,4630,4628,4623,4615,4615,4620,4626,4631,4631,4633,4633,4633,4636,4638,4639,4639,4638,4638,4638,4636,4636,4634]};
function inRiver(x,y){if(y<4300||y>4660)return false;const i=Math.floor((((x%RW.p)+RW.p)%RW.p)/RW.st)%RW.top.length;return y>RW.top[i]&&y<RW.bot[i]}
// lưới tra cứu vật cản: mỗi ô 160x160 chỉ giữ các vật cản chạm vào nó, khỏi phải dò cả nghìn vật mỗi bước
const CG=160,CGW=Math.ceil(WW/CG),CGH=Math.ceil(WH/CG);let CGRID=null;
const whs=(a,b)=>{let h=Math.imul(a,374761393)+Math.imul(b,668265263);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
const wns=(x,y)=>{const a=Math.floor(x),b=Math.floor(y);let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);return (whs(a,b)*(1-u)+whs(a+1,b)*u)*(1-v)+(whs(a,b+1)*(1-u)+whs(a+1,b+1)*u)*v};
// ===== mạng đường mòn (toạ độ ô, nửa bề rộng tính theo ô): đường nào vẽ ra cũng đi được trọn bề mặt =====
const WROADS=[
 [1.35,[47.5,4.6],[47.4,9],[45.4,16],[46.6,24],[47.6,30],[48,36],[49.8,43],[48.3,49],[48,53.6]],          // Bắc – cầu
 [1.35,[48,58.2],[46.4,62],[47.2,66],[48,68.6]],
 [1.35,[4.6,36],[13,33.4],[24,37],[35,34],[48,36],[58,38],[65,35.6],[73.5,35.5],[82,34.4],[91.4,36]],        // Tây – Đông
 [1.05,[79.5,4.6],[79,10],[71,14.4],[59,13],[45.4,16]],[1,[79,10],[86,18],[88.4,27],[82,34.4]],                 // lối mỏ
 [1,[45.4,16],[36,11.4],[24,13.6],[13,19.6],[8.6,27],[13,33.4]],[.9,[24,13.6],[27.4,24],[24,37]],
 [.9,[46.6,24],[36.6,25.6],[27.4,24]],[.9,[59,13],[62,22.6],[57,30],[58,38]],
 [1,[24,37],[18.6,45],[27.6,49.6],[39,47.4],[49.8,43]],[.9,[13,33.4],[7.6,42],[18.6,45]],
 [1,[49.8,43],[60,47.6],[72,50],[84,46.4],[82,34.4]],
 [.95,[46.4,62],[34,61.2],[21,64.6],[7,62]],[.95,[46.4,62],[60,61.8],[74,65.4],[89,61.6]]];
const WGLADE=[[48,36,4.6],[73.5,35.5,9.2],[24,13.6,3.8],[13,19.6,3.4],[27.4,24,4],[62,22.6,4.4],[18.6,45,4],[60,47.6,3.8],[84,46.4,4],[88,18.6,2.8],[21,64.6,3.4],[74,65.4,3.6],[36.6,25.6,3],[7.6,42,2.8],[47.5,7.4,2.6],[79.5,7.6,2.6]];
const WRP=[],WRB=new Map();   // điểm mẫu dọc đường [x, y, nửa bề rộng px]
(function(){for(const R of WROADS){const hw=R[0]*TL,p=R.slice(1);let d=0;
 for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c,n=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])*TL/14);
  for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t,q=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-e[j])*t2+(3*b[j]-a[j]-3*c[j]+e[j])*t3);
   d++;WRP.push([q(0)*TL,q(1)*TL,hw*(.9+.26*wns(d/9,hw))])}}
  const z=p[p.length-1];WRP.push([z[0]*TL,z[1]*TL,hw])}
 WRP.forEach(p=>{const k=(p[0]/320|0)+','+(p[1]/320|0);(WRB.get(k)||WRB.set(k,[]).get(k)).push(p)})})();
// khoảng cách tới mép đường gần nhất (âm = đang trên đường)
function roadD(x,y){let m=9999;const a=x/320|0,b=y/320|0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const L=WRB.get((a+i)+','+(b+j));if(L)for(const p of L){const d=Math.hypot(x-p[0],y-p[1])-p[2];if(d<m)m=d}}return m}
const gladeD=(x,y)=>{let m=9999;for(const g of WGLADE)m=Math.min(m,Math.hypot(x-g[0]*TL,y-g[1]*TL)-g[2]*TL*(.86+.28*wns(Math.atan2(y-g[1]*TL,x-g[0]*TL)*1.6+9,g[0])));return m};
const wReg=(x,y)=>{const dx=x-CX+(wns(x/5,y/5)-.5)*9,dy=y-CY+(wns(x/5+50,y/5)-.5)*9;return Math.abs(dx)>Math.abs(dy)?(dx>0?'e':'w'):(dy>0?'s':'n')};
let WBAD=null;const WBG=40,WBW=Math.ceil(WW/WBG),WBH=Math.ceil(WH/WBG);   // ô trống lọt giữa rừng, không có đường vào
const WDEC=[];   // hoạ tiết nền: [loại, x, y, cỡ, lật, độ đậm]
(function buildWild(){
 let seed=11;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const k0=TL/113,pick=a=>a[(rnd()*a.length)|0];
 BRG.push(['bridgeV',48*TL-72,53.3*TL,144,225],['bridgeV',48*TL-72,53.3*TL+222,144,225]);
 for(let x=0;x<MW;x++){if(x===47||x===79){WALL.push({n:'stairT',x,y:3},{n:'stairB',x,y:4});continue}WALL.push({n:'w'+((x*5+1)%4),x,y:3},{n:'wb'+((x*3+2)%4),x,y:4})}
 const SP={bambooC:[1.2],bambooS:[1.25],bush:[.62,.32,.12],rockBig:[.66,.4,.16],rockA:[.62,.34,.16],rockB:[.62,.34,.16],fern1:[.7],fern2:[.7],fern3:[.75],shrub:[.7],mossA:[.7],mossB:[.7],lanT:[1.1,.3,.1],lanS:[1.1,.3,.1],pebA:[.7],pebB:[.7],
  pine1:[1.8,.12,.05],pine2:[1.8,.12,.05],oak1:[1.8,.16,.06],oak2:[1.8,.16,.06],tallG1:[.8],tallG2:[.8],fbush:[.75,.3,.1],thorn1:[.8],thorn2:[.8],mush:[.7],log:[.9,.32,.1],stump:[.8,.22,.08],tomb0:[1,.25,.1],tomb1:[1,.25,.1],tablet:[1,.25,.1],sign:[1,.12,.05],fire:[1,.2,.08],taiji:[.9,.45,.2]};
 const add=(n,x,y,flip,col,sc=1)=>{const r=A[n],sp=SP[n]||[1],w=r[2]*k0*sp[0]*sc,h=r[3]*k0*sp[0]*sc;WOBJ.push({n,x,y,w,h,flip:flip||0});
  if(col)WCOL.push([x,y-col[1]*.5,col[0],col[1]]);else if(col===undefined&&sp[1])WCOL.push([x,y-w*sp[2]*.6,w*sp[1],w*sp[2]])};
 const BB=()=>rnd()<.6?'bambooC':'bambooS';
 // viền bản đồ: tây thông, đông trúc, nam trúc xen thông (ngoài giới hạn đi)
 for(let y=6;y<MH+1;y+=1.1){add(pick(['pine1','pine2','oak1']),(.6+rnd()*.5)*TL,y*TL,rnd()<.5,0);add(pick(['pine1','pine2']),(1.6+rnd()*.4)*TL,(y+.5)*TL,rnd()<.5,0);add(BB(),(MW-.6-rnd()*.5)*TL,y*TL,rnd()<.5,0);add(BB(),(MW-1.6-rnd()*.4)*TL,(y+.5)*TL,rnd()<.5,0)}
 for(let x=2;x<MW-2;x+=1.2){add(pick(['bambooC','pine1','bambooS']),x*TL,(70.6+rnd()*.4)*TL,rnd()<.5,0);add(BB(),(x+.6)*TL,71.7*TL,rnd()<.5,0)}
 for(const [r0,st] of [[1.2,1.3],[2.75,1.5]])for(let x=.4;x<MW;x+=st){if(x>45&&x<50||Math.abs(x-79.5)<1.7)continue;add(BB(),x*TL,(r0+rnd()*.25)*TL,rnd()<.5,0)}
 for(const c of [47.5,79.5]){add('lanT',(c-1.35)*TL,5.45*TL);add('lanT',(c+1.35)*TL,5.45*TL,1)}
 add('sign',51.4*TL,33.5*TL);add('fire',45.2*TL,39*TL);add('tablet',51.4*TL,39.4*TL);add('lanS',44.8*TL,33.4*TL);
 add('taiji',91.6*TL,34.2*TL);add('taiji',4.7*TL,34.2*TL);add('taiji',50.6*TL,68.6*TL);
 // ===== rừng rậm: cây trồng sát nhau thành khối kín, gốc cây nào chắn đúng chỗ gốc cây đó =====
 const inF=(x,y)=>{const tx=x/TL,ty=y/TL;if(tx<2.6||tx>93.4||ty<6.1||ty>69.8||(ty>52.6&&ty<59))return false;
  const rd=roadD(x,y);if(rd<46||gladeD(x,y)<20)return false;const g=wReg(tx,ty);
  const n=wns(tx/7.5,ty/6.5)*.62+wns(tx/3.1+70,ty/2.8+30)*.38+(rd<260?.09:0);return n>({w:.44,e:.45,s:.5,n:.53})[g]};
 const TREE={w:['pine1','pine2','pine1','oak1','oak2'],e:['bambooC','bambooC','bambooS','bambooC','oak1'],n:['pine1','rockBig','pine2','rockBig','pine1'],s:['oak1','oak2','oak1','pine2','bambooC']},
  LOW={w:['fbush','bush','bush','rockA'],e:['bush','bush','fbush','fbush'],n:['rockBig','rockB','bush','rockA'],s:['fbush','bush','fbush','rockB']};
 for(let j=0,y=6.2*TL;y<69.9*TL;y+=60,j++)for(let x=2.7*TL+(j&1)*50;x<93.4*TL;x+=100){const px=x+(rnd()-.5)*30,py=y+(rnd()-.5)*18;if(!inF(px,py))continue;
  const g=wReg(px/TL,py/TL),edge=!inF(px,py-70)||!inF(px,py-130),n=pick(edge?LOW[g]:TREE[g]);   // mép bắc của rừng trồng cây thấp để không che người đi phía sau
  add(n,px,py,rnd()<.5,[57,37],edge?1.25+rnd()*.25:.94+rnd()*.16)}
 // cụm đá tảng nguyên khối ở Sơn Cốc
 for(let i=0,k=0;i<13&&k<400;k++){const x=(6+rnd()*84)*TL,y=(8+rnd()*40)*TL;if(wReg(x/TL,y/TL)!=='n'&&rnd()<.75||roadD(x,y)<150||gladeD(x,y)<110||inF(x,y))continue;i++;
  add('rockBig',x,y,rnd()<.5,undefined,1.5);add('rockA',x-78,y+16,0,undefined,1.2);if(rnd()<.6)add('rockB',x+76,y+12,1,undefined,1.1)}
 // vật nhỏ rải ở bãi trống
 const DEC={e:['fern1','tallG1','shrub','mossA','fern2','bambooS'],w:['mush','log','stump','fern3','mossA','thorn1','mush'],n:['rockA','rockB','thorn2','tallG2','mossB','pebA','pebB','tomb1'],s:['tallG1','tallG2','fbush','fern1','shrub','tomb0','mossB','pebA']};
 for(let i=0;i<1500;i++){const x=(2.8+rnd()*90.4)*TL,y=(6+rnd()*63.6)*TL,ty=y/TL;if(roadD(x,y)<34||(ty>52.8&&ty<58.8)||inF(x,y))continue;const n=pick(DEC[wReg(x/TL,ty)]);
  if(gladeD(x,y)<0&&(SP[n][1]||rnd()<.7))continue;if(inF(x,y+40)&&SP[n][1])continue;add(n,x,y,rnd()<.5)}
 const nearLift=(x,y)=>(Math.abs(x-79.5*TL)<130||Math.abs(x-47.5*TL)<130)&&y>4.4*TL&&y<9*TL&&y>5.6*TL;
 for(let i=WOBJ.length-1;i>=0;i--)if(nearLift(WOBJ[i].x,WOBJ[i].y))WOBJ.splice(i,1);for(let i=WCOL.length-1;i>=0;i--)if(nearLift(WCOL[i][0],WCOL[i][1]))WCOL.splice(i,1);
 WOBJ.sort((a,b)=>a.y-b.y);
 CGRID=new Array(CGW*CGH);
 for(const c of WCOL){const x0=Math.max(0,Math.floor((c[0]-c[2])/CG)),x1=Math.min(CGW-1,Math.floor((c[0]+c[2])/CG)),
  y0=Math.max(0,Math.floor((c[1]-c[3])/CG)),y1=Math.min(CGH-1,Math.floor((c[1]+c[3])/CG));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)(CGRID[y*CGW+x]||(CGRID[y*CGW+x]=[])).push(c)}
 // loang từ lối vào: khoảng trống không có đường tới thì coi như rừng kín, quái và dược liệu không mọc trong đó
 {const N=WBW*WBH,ok=new Uint8Array(N),seen=new Uint8Array(N),q=[];for(let j=0;j<WBH;j++)for(let i=0;i<WBW;i++)ok[j*WBW+i]=walkWild((i+.5)*WBG,(j+.5)*WBG)?1:0;
  const s=((7*TL/WBG)|0)*WBW+((47.5*TL/WBG)|0);q.push(s);seen[s]=1;while(q.length){const c=q.pop();for(const d of [1,-1,WBW,-WBW]){const n=c+d;if(n>=0&&n<N&&ok[n]&&!seen[n]){seen[n]=1;q.push(n)}}}
  WBAD=new Uint8Array(N);let add2=0;for(let i=0;i<N;i++)if(ok[i]&&!seen[i]&&((i/WBW)|0)>=5.5*TL/WBG){WBAD[i]=1;const x=(i%WBW+.5)*WBG,y=(((i/WBW)|0)+.9)*WBG;if((i%WBW)%2===0&&((i/WBW)|0)%2===0){add(pick(LOW[wReg(x/TL,y/TL)]),x,y,rnd()<.5,0,1.1);add2++}}
  if(add2)WOBJ.sort((a,b)=>a.y-b.y)}
 // hoạ tiết nền
 for(let i=0;i<2600;i++){const x=rnd()*WW,y=(5+rnd()*66)*TL,g=wReg(x/TL,y/TL),r=rnd();if(roadD(x,y)<26||y>52.6*TL&&y<58.9*TL)continue;
  const n=g==='w'?(r<.5?'g2':r<.62?'g3':r<.8?'g1':r<.9?'clov':'f0'):r<.42?'g1':r<.58?'f0':r<.72?'f1':r<.86?'clov':'flw';WDEC.push([n,x,y,(n==='g1'||n==='g2'||n==='g3'?1.5:.95)*(.8+rnd()*.5),rnd()<.5,n[0]==='g'?.55+rnd()*.35:1])}
 for(const p of WRP)if(rnd()<.2){const a=rnd()*6.28,x=p[0]+Math.cos(a)*(p[2]+4),y=p[1]+Math.sin(a)*(p[2]+4);if(roadD(x,y)>-12&&!(y>53*TL&&y<58.5*TL))WDEC.push(['tuftG',x,y,.32+rnd()*.3,rnd()<.5,1,1])}
 // heo rừng yêu thú khắp bản đồ (phía bắc sông)
 for(let i=0;i<15;i++){let x,y,k=0;do{x=(5+rnd()*86)*TL;y=(7+rnd()*45)*TL}while(k++<200&&(Math.hypot(x-47.5*TL,y-36*TL)<500||!walkWild(x,y,1)));
  BOARS.push(Object.assign({},B,{x,y,tm:1+rnd()*2,dir:pick(['down','up','left','right'])}))}
 B.x=44*TL;B.y=30*TL;for(let k=0;k<200&&!walkWild(B.x,B.y,1);k++){B.x=(38+rnd()*8)*TL;B.y=(27+rnd()*6)*TL}
})();
function walkWild(x,y,boar){
 const gx=Math.floor(x/CG),gy=Math.floor(y/CG),L=CGRID?(gx>=0&&gy>=0&&gx<CGW&&gy<CGH?CGRID[gy*CGW+gx]:null):WCOL;
 if(L)for(const c of L){const dx=(x-c[0])/c[2],dy=(y-c[1])/c[3];if(dx*dx+dy*dy<1)return false}
 if(WBAD&&WBAD[Math.floor(y/WBG)*WBW+Math.floor(x/WBG)])return false;
 if(boar)return x>=BR.x0&&x<=BR.x1&&y>=BR.y0&&y<=BR.y1;
 if(inRiver(x,y)&&!(x>47.15*TL&&x<48.85*TL))return false;
 if(x>=2.4*TL&&x<=93.6*TL&&y>=5.3*TL&&y<=69.6*TL)return true;
 if(x>=79.1*TL&&x<=79.9*TL&&y>=.5*TL&&y<5.3*TL)return true;   // bậc đá lên Mỏ Linh Thạch
 if(x>=47.1*TL&&x<=47.9*TL&&y>=.5*TL&&y<5.3*TL)return true;
 return false;
}
function walkOK(x,y,boar){if(boar&&ES.wall&&inWall(x,y))return false;return scene==='home'?walkHome(x,y,boar):scene==='town'?walkTown(x,y)&&!npcBlock(x,y):scene==='mine'?walkMine(x,y,boar):scene==='dam'?walkDam(x,y,boar):scene==='thap'?thpDi(x,y):walkWild(x,y,boar)}
// ===== nền vẽ liền mạch: cỏ loang màu theo vùng, đường đất viền cỏ; dựng sẵn từng mảng rồi dùng lại =====
const mkC=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// khung hình phủ màu (chớp trắng, báo đỏ…): giữ lại dùng tiếp thay vì tô mới mỗi khung
const TINTC=new Map();function tintC(im,sx,sy,w,h,col){const key=(im.src||'')+sx+'|'+sy+col;let c=TINTC.get(key);if(c){TINTC.delete(key);TINTC.set(key,c);return c}
 if(TINTC.size>=28){const k=TINTC.keys().next().value;TINTC.delete(k)}c=mkC(w,h);const g=c.getContext('2d');g.drawImage(im,sx,sy,w,h,0,0,w,h);g.globalCompositeOperation='source-atop';g.fillStyle=col;g.fillRect(0,0,w,h);TINTC.set(key,c);return c}
let WT=null;
function wildTex(){
 if(WT||!atlasImg.naturalWidth)return WT;WT={d:{}};const src=(n)=>{const r=A[n],S=r[2]-8,c=mkC(S,r[3]-8);c.getContext('2d').drawImage(atlasImg,r[0]+4,r[1]+4,S,r[3]-8,0,0,S,r[3]-8);return c};
 // tách hoa cỏ khỏi ô nền vuông: điểm ảnh gần màu cỏ thì trong suốt
 const soft=c=>{const g=c.getContext('2d'),R=c.width/2,q=g.createRadialGradient(R,R,R*.35,R,R,R);q.addColorStop(0,'#000');q.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='destination-in';g.fillStyle=q;g.fillRect(0,0,c.width,c.height);return c};
 for(const n of ['f0','f1','clov','flw']){const c=src(n),g=c.getContext('2d');let I;try{I=g.getImageData(0,0,c.width,c.height)}catch(e){WT.d[n]=soft(c);continue}   // mở bằng tệp cục bộ: không đọc được điểm ảnh thì làm mềm mép
  const p=I.data,b=[p[0],p[1],p[2]];
  for(let i=0;i<p.length;i+=4){const d=Math.abs(p[i]-b[0])+Math.abs(p[i+1]-b[1])+Math.abs(p[i+2]-b[2]);p[i+3]=Math.max(0,Math.min(255,(d-26)*7))}g.putImageData(I,0,0);WT.d[n]=c}
 for(const n of ['g1','g2','g3'])WT.d[n]=soft(src(n));{const r=A.tuftG,c=mkC(r[2],r[3]);c.getContext('2d').drawImage(atlasImg,r[0],r[1],r[2],r[3],0,0,r[2],r[3]);WT.d.tuftG=c}
 // vân đất không lộ mép ô: chồng nhiều mảng mềm, tự lặp quanh mép
 const tex=(ns,base,n)=>{const S=480,c=mkC(S,S),g=c.getContext('2d'),P=ns.map(k=>soft(src(k)));g.fillStyle=base;g.fillRect(0,0,S,S);
  for(let i=0;i<n;i++){const x=whs(i,5)*S,y=whs(i,9)*S,p=P[i%P.length],s=150;for(const ox of [0,-S,S])for(const oy of [0,-S,S])if(x+ox>-s&&x+ox<S+s&&y+oy>-s&&y+oy<S+s)g.drawImage(p,x+ox-s/2,y+oy-s/2,s,s)}return c};
 WT.core=tex(['rd0','rd1'],'#9a7347',90);WT.edge=tex(['d3','d2'],'#b8935a',0);{const g=WT.edge.getContext('2d');for(let i=0;i<240;i++){g.fillStyle=['rgba(150,112,62,.35)','rgba(206,170,112,.4)','rgba(128,94,52,.3)'][i%3];const w=8+whs(i,3)*30;g.fillRect(whs(i,1)*(480-w)|0,whs(i,2)*476|0,w,3)}}
 {const r=A.g0,g=mkC(1,1).getContext('2d');g.drawImage(atlasImg,r[0]+40,r[1]+40,8,8,0,0,1,1);WT.g='#81993f';try{const p=g.getImageData(0,0,1,1).data;WT.g='rgb('+p[0]+','+p[1]+','+p[2]+')'}catch(e){}}
 return WT}
const WTINT={w:'38,92,30',e:'52,120,52',n:'150,146,70',s:'110,150,50'};
// vẽ nền vùng [x0,y0,w,h] (toạ độ bản đồ) lên g ở tỉ lệ k
function paintWild(g,x0,y0,w,h,k){const G=paintWildG(g,x0,y0,w,h,k);let r;do r=G.next();while(!r.done);return r.value}
// bản chia nhỏ: dừng (yield) giữa các bước để rải việc ra nhiều khung hình
function* paintWildG(g,x0,y0,w,h,k){
 const T=wildTex();if(!T)return false;const x1=x0+w,y1=y0+h;
 g.setTransform(k,0,0,k,-x0*k,-y0*k);g.imageSmoothingEnabled=true;g.fillStyle=T.g;g.fillRect(x0,y0,w,h);
 for(let y=Math.floor(y0/230)-2;y*230<y1+320;y++)for(let x=Math.floor(x0/230)-2;x*230<x1+320;x++){const cx=(x+whs(x,y))*230,cy=(y+whs(y,x+7))*230,R=270+whs(x+3,y)*150,a=.1+.16*wns(x/2.3+11,y/2.3);
  const q=g.createRadialGradient(cx,cy,0,cx,cy,R),t=whs(x+9,y+4)<.72?WTINT[wReg(cx/TL,cy/TL)]:'186,196,86';q.addColorStop(0,'rgba('+t+','+a+')');q.addColorStop(1,'rgba('+t+',0)');g.fillStyle=q;g.fillRect(cx-R,cy-R,R*2,R*2);if(x&1)yield}
 const dec=o=>{const [n,x,y,s,f,a]=o,S=TL*s*(n==='tuftG'?1.2:1);if(x+S<x0||x-S>x1||y+S<y0||y-S>y1)return;g.globalAlpha=a;if(f){g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(T.d[n],-S/2,y-S/2,S,S);g.restore()}else g.drawImage(T.d[n],x-S/2,y-S/2,S,S);g.globalAlpha=1;return 1};
 {let n=0;for(const o of WDEC)if(!o[6]&&dec(o)&&++n%12===0)yield}yield;
 if(riverImg.naturalWidth&&y1>RW.y0&&y0<RW.y0+RW.h)for(let i=Math.floor(x0/RW.p);i<=Math.floor(x1/RW.p);i++)g.drawImage(riverImg,i*RW.p-.5,RW.y0,RW.p+1,RW.h);
 // đường: bóng viền → mép đất sáng → lòng đường
 const pts=WRP.filter(p=>p[0]+p[2]+60>x0&&p[0]-p[2]-60<x1&&p[1]+p[2]+60>y0&&p[1]-p[2]-60<y1);
 if(pts.length){const c=mkC(Math.ceil(w*k),Math.ceil(h*k)),q=c.getContext('2d'),lay=function*(ex,fill,al){q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,c.width,c.height);q.setTransform(k,0,0,k,-x0*k,-y0*k);q.fillStyle='#000';q.beginPath();
   let n=0;for(const p of pts){if(++n%60===0){q.fill();q.beginPath();yield}const r=p[2]+ex+(wns(p[0]/26,p[1]/26+ex)-.5)*16;if(r<=0)continue;const ax=p[0]+(wns(p[1]/40,ex+3)-.5)*8;q.moveTo(ax+r,p[1]);q.arc(ax,p[1],r,0,6.2832)}q.fill();yield;
   q.globalCompositeOperation='source-in';if(typeof fill==='string')q.fillStyle=fill;else{const pt=q.createPattern(fill,'repeat');pt.setTransform(new DOMMatrix().scale(.72));q.fillStyle=pt}q.fillRect(x0,y0,w,h);yield;
   g.globalAlpha=al;g.setTransform(1,0,0,1,0,0);g.drawImage(c,0,0);g.setTransform(k,0,0,k,-x0*k,-y0*k);g.globalAlpha=1};
  yield;yield* lay(9,'rgb(74,98,34)',.55);yield;yield* lay(3,'rgb(112,80,42)',.9);yield;yield* lay(-1,T.edge,1);yield;yield* lay(-21,T.core,.5);yield;yield* lay(-31,T.core,.85);yield}
 for(const o of WDEC)if(o[6])dec(o);yield;
 const dr=(n,x,y,W2,H2)=>{const r=A[n];g.drawImage(atlasImg,r[0],r[1],r[2],r[3],x,y,W2,H2)};
 for(const o of WALL)if((o.x+1)*TL>x0&&o.x*TL<x1&&(o.y+1)*TL>y0&&o.y*TL<y1){const r=A[o.n];g.drawImage(atlasImg,r[0]+3,r[1]+3,r[2]-6,r[3]-6,o.x*TL-.5,o.y*TL-.5,TL+1,TL+1)}
 for(const t of [47,79])for(const y of [0,1,2])if((t+1)*TL>x0&&t*TL<x1&&(y+1)*TL>y0&&y*TL<y1)dr('pathV'+(y&1),t*TL,y*TL,TL,TL);
 for(const b of BRG)dr(b[0],b[1],b[2],b[3],b[4]);
 return true}
const WCH=512,WCC=new Map();
// Nền theo mảng: mỗi khung chỉ làm vài mili giây, dựng trước cả vùng lộ ra khi camera lùi; mảng chưa kịp thì lót tạm bản đồ thu nhỏ.
// o: {sz cỡ mảng, map, cap, mx,my mảng cuối, make(i,j) generator trả về canvas, mini() → {img,k}}
let chT=0;
function chGround(o){
 const Z=o.sz,n=v=>Math.floor(v/Z),cl=(v,m)=>Math.max(0,Math.min(m,v)),x0=cl(n(VIEW.x0),o.mx),x1=cl(n(VIEW.x1),o.mx),y0=cl(n(VIEW.y0),o.my),y1=cl(n(VIEW.y1),o.my),J=o.jobs||(o.jobs=new Map()),t1=++chT,miss=[];let have=0,tr=Math.max(.3,.9/(ctx.getTransform().a||1));   // tr: phần chồng mép giữa hai ô đất, tối thiểu gần 1 điểm ảnh để không lộ đường kẻ khi camera lùi xa
 const run=(key,ms)=>{let j=J.get(key);if(!j){j={g:o.make(key%64,(key/64)|0)};J.set(key,j)}const e=performance.now()+ms;for(;;){const r=j.g.next();if(r.done){J.delete(key);if(r.value)o.map.set(key,{c:r.value,t:t1});return 1}if(performance.now()>=e)return 0}};
 for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const c=o.map.get(i+j*64);if(c){c.t=t1;have++}else miss.push([i,j])}
 if(miss.length&&!have){for(const [i,j] of miss)run(i+j*64,1e9);miss.length=0}   // vừa vào khu: dựng hết trong lúc màn hình đang mờ
 let mi=null;for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const c=o.map.get(i+j*64);if(c)ctx.drawImage(c.c,i*Z-tr,j*Z-tr,Z+tr*2,Z+tr*2);
  else if(mi=mi||o.mini()){const X=i*Z/mi.k,Y=j*Z/mi.k,S=Z/mi.k,w=Math.min(S,mi.img.width-X),h=Math.min(S,mi.img.height-Y);if(w>0&&h>0)ctx.drawImage(mi.img,X,Y,w,h,i*Z-tr,j*Z-tr,w*mi.k+tr*2,h*mi.k+tr*2)}else{ctx.fillStyle='#54683a';ctx.fillRect(i*Z,j*Z,Z,Z)}}
 const cx=(VIEW.x0+VIEW.x1)/2,cy=(VIEW.y0+VIEW.y1)/2;let bk=-1,bd=1e9;const see=(i,j,v)=>{const key=i+j*64,d=Math.hypot((i+.5)*Z-cx,(j+.5)*Z-cy)-(J.has(key)?200:0)+(v?0:1e5);if(d<bd){bd=d;bk=key}};
 if(miss.length)for(const [i,j] of miss)see(i,j,1);
 else for(let j=cl(n(VIEW.y0-330),o.my);j<=cl(n(VIEW.y1+330),o.my);j++)for(let i=cl(n(VIEW.x0-420),o.mx);i<=cl(n(VIEW.x1+420),o.mx);i++){const c=o.map.get(i+j*64);if(c)c.t=t1;else see(i,j)}
 if(bk>=0&&run(bk,miss.length?5:2.2))while(o.map.size>o.cap){let q=null;for(const [k,v] of o.map)if(!q||v.t<q[1])q=[k,v.t];if(q[1]===t1)break;o.map.delete(q[0])}
 if(J.size>6)for(const k of J.keys()){if(k!==bk){J.delete(k);break}}
}
const WCO={sz:WCH,map:WCC,cap:36,mx:Math.ceil(WW/WCH)-1,my:Math.ceil(WH/WCH)-1,mini:()=>typeof wildMini!=='undefined'&&wildMini?{img:wildMini,k:TL/8}:null,
 make:function*(i,j){if(!riverImg.naturalWidth)return null;const k=GFX.q==='low'?1:1.3,c=mkC(Math.round(WCH*k),Math.round(WCH*k));return (yield* paintWildG(c.getContext('2d'),i*WCH,j*WCH,WCH,WCH,c.width/WCH))?c:null}};
function drawWildGround(){ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=gfxGQ();chGround(WCO)}
function drawObj(o){
 const r=A[o.n];
 if(o.flip){ctx.save();ctx.translate(o.x,0);ctx.scale(-1,1);ctx.drawImage(atlasImg,r[0],r[1],r[2],r[3],-o.w/2,o.y-o.h,o.w,o.h);ctx.restore()}
 else ctx.drawImage(atlasImg,r[0],r[1],r[2],r[3],o.x-o.w/2,o.y-o.h,o.w,o.h);
}
function visObjs(){if(scene==='mine')return mineObjs();if(scene==='thap')return [];const out=[];for(const o of WOBJ)if(o.x+o.w/2>VIEW.x0&&o.x-o.w/2<VIEW.x1&&o.y>VIEW.y0&&o.y-o.h<VIEW.y1)out.push({y:o.y,f:()=>drawObj(o)});return out}
// ===== vùng Hoang Dã người chơi đi tới được =====
// Vài khe đất bị cây, đá quây kín. Thảo dược hay yêu thú hiện ra trong đó thì không ai tới được, nên mọi chỗ mọc, chỗ hiện đều hỏi wReach trước.
let WRCH=null;const WRG=20;
function wReachMap(){const w=Math.ceil(WW/WRG),h=Math.ceil(WH/WRG),s=new Uint8Array(w*h),q=new Int32Array(w*h),c0=((2.6*TL/WRG)|0)*w+((47.5*TL/WRG)|0);let a=0,b=0;s[c0]=1;q[b++]=c0;
 while(a<b){const c=q[a++],x=c%w,y=(c/w)|0;for(let k=0;k<4;k++){const u=x+(k===0?1:k===1?-1:0),v=y+(k===2?1:k===3?-1:0);if(u<0||v<0||u>=w||v>=h)continue;const n=v*w+u;if(s[n])continue;if(walkWild((u+.5)*WRG,(v+.5)*WRG,0)){s[n]=1;q[b++]=n}else s[n]=2}}
 return WRCH={w,h,s}}
function wReach(x,y,R=40){const M=WRCH||wReachMap();for(let j=-R;j<=R;j+=WRG)for(let i=-R;i<=R;i+=WRG){const u=((x+i)/WRG)|0,v=((y+j)/WRG)|0;if(u>=0&&v>=0&&u<M.w&&v<M.h&&M.s[v*M.w+u]===1)return true}return false}
