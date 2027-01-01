// THIÊN CƠ THÀNH: cảnh thứ hai dùng chung bộ máy của Thanh Vân Trấn (scene vẫn là 'town', THN.on=1 khi đang ở thành).
// Vào thành thì tráo lưới chặn, vật che, biển tên, người trong trấn và ảnh nền; ra thì tráo lại. Lưu và mạng ghi tên cảnh là 'thanh'.
const THN={on:0,img:null,A:null,B:[],ia:0,ib:0,oa:null,ob:null,t:0,nhac:0,bui:[],khoi:[]};
const THN_CAU=[1440,128],THN_RA=[1360,1492],THN_VAO=[1360,1060],THN_VE=[1318,296];   // (toạ độ ảnh) đầu cầu phía bắc, mặt ngoài cổng thành, chỗ hiện ra khi vào thành, chỗ hiện ra khi về trấn
const THN_SHOP=[{n:'Phù Các',s:'Đồ nghề Phù',x:512,y:752,lx:490,ly:560,i:'🧧'},{n:'Trận Các',s:'Đồ nghề Trận',x:2244,y:744,lx:2290,ly:560,i:'🚩'},{n:'Thiên Bảo Các',s:'Đấu giá · sắp mở',x:1360,y:470,lx:1360,ly:330,i:'🔨'},
 {n:'Tán Tu Phường',s:'Chợ tán tu · sắp mở',x:800,y:1046,lx:790,ly:950,i:'⛺'},{n:'Tuý Tiên Lâu',s:'Tửu lâu',x:2176,y:1216,lx:2200,ly:1000,i:'🍶'},{n:'Bia Thiên Kiêu',s:'Mặt bia còn trống',x:1360,y:845,lx:1360,ly:600,i:'🪨'}];
const THN_WP=[[1360,1040],[1080,1040],[1640,1040],[1100,900],[1620,900],[1080,700],[1640,700],[1000,560],[1720,560],[1360,590],[760,480],[1960,480],[840,420],[1880,420],[1260,1000],[1460,1000],[760,900],[2120,1260],[1980,1290]];
const THN_G=(()=>{const g=new Uint8Array(TOWN_GW*TOWN_GH).fill(1);let i=0,v=0;for(const r of THN_RLE.split(',')){const n=parseInt(r,36);g.fill(v,i,i+n);i+=n;v^=1}return g})(),THN_G0=Uint8Array.from(TGRID),THN_S0=SHOPS.slice(),THN_W0=NPC_WP.slice();
SC_NAME.thanh='Thiên Cơ Thành';SO_CANH.push('thanh');
const thnDu=()=>P.lv>=THN_TANG,thnO=()=>THN.on&&scene==='town';
function thnNap(){if(!THN.img){THN.img=new Image();THN.img.src=withVer('assets/maps/thien-co-thanh.webp');THN.img.onload=()=>THN.img.decode&&THN.img.decode().catch(()=>{})}return THN.img.complete&&THN.img.naturalWidth>0}
const thnThay=(A,B)=>{A.length=0;A.push(...B)};
function thnTrao(on){if(THN.on===on)return;if(on){THN.A=NPCS.slice();THN.ia=npcInit;THN.oa=OCCS;THN_W0.splice(0,THN_W0.length,...NPC_WP)}else{THN.B=NPCS.slice();THN.ib=npcInit;THN.ob=OCCS}
 THN.on=on;TGRID.set(on?THN_G:THN_G0);thnThay(SHOPS,on?THN_SHOP:THN_S0);thnThay(NPC_WP,on?THN_WP:THN_W0);thnThay(NPCS,on?THN.B:THN.A);npcInit=on?THN.ib:THN.ia;OCCS=on?THN.ob:THN.oa;NGRID=null;nmGan=nmDang=null}
// tìm một người ở cả hai nơi (bảng Nhân Mạch cần đủ mọi người dù đang đứng ở đâu)
const thnNguoi=k=>NPCS.find(n=>n.k===k)||(THN.on?THN.A:THN.B).find(n=>n.k===k);
{const _=buildOcc;buildOcc=function(){if(!THN.on)return _();if(!thnNap()){OCCS=null;return}OCCS=[];for(const k in THN_OCC){const [x0,y0,x1,y1,bot,p]=THN_OCC[k],c=document.createElement('canvas');c.width=x1-x0+1;c.height=y1-y0+1;const g=c.getContext('2d');g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i]-x0,p[i+1]-y0);g.closePath();g.clip();g.drawImage(THN.img,-x0,-y0);OCCS.push({k,x0,y0,x1,y1,bot,c})}}}
{const _=townOccItems;townOccItems=function(e){return THN.on&&!thnNap()?{items:[],ghost:false}:_(e)}}
{const _=npcGrid;npcGrid=function(){return THN.on&&!thnNap()?TGRID:_()}}
{const _=drawTownGround;drawTownGround=function(){if(!THN.on)return _();if(!thnNap()){ctx.fillStyle='#8c9094';ctx.fillRect(VIEW.x0,VIEW.y0,VIEW.x1-VIEW.x0,VIEW.y1-VIEW.y0);return}
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=GFX.q==='low'?'low':'medium';const sx=Math.max(0,Math.floor(VIEW.x0/TSC)-2),sy=Math.max(0,Math.floor(VIEW.y0/TSC)-2),ex=Math.min(2720,Math.ceil(VIEW.x1/TSC)+2),ey=Math.min(1530,Math.ceil(VIEW.y1/TSC)+2);if(ex>sx&&ey>sy)ctx.drawImage(THN.img,sx,sy,ex-sx,ey-sy,sx*TSC,sy*TSC,(ex-sx)*TSC,(ey-sy)*TSC);thnVeNen()}}
// chưa đủ tầng: nhịp cầu phía bắc không bước qua được
{const _=walkTown;walkTown=function(x,y){if(!THN.on&&P.root&&!thnDu()&&Math.hypot(x/TSC-THN_CAU[0],y/TSC-THN_CAU[1])<46)return false;return _(x,y)}}
{const _=switchScene;switchScene=function(to){const tu=THN.on&&scene==='town';if(to==='thanh'){if(!tu)_('town');thnTrao(1);P.x=THN_VAO[0]*TSC;P.y=THN_VAO[1]*TSC;P.dir='up';banner.s='Thiên Cơ Thành'}else{thnTrao(0);_(to);if(tu&&to==='town'){P.x=THN_VE[0]*TSC;P.y=THN_VE[1]*TSC;P.dir='down'}}
 if(to==='thanh'||tu){LP.x=P.x;LP.y=P.y;cam.x=P.x;cam.y=P.y-55}}}
{const _=checkPortal;checkPortal=function(){if(FD.to||scene!=='town')return _();const x=P.x/TSC,y=P.y/TSC;
 if(THN.on){if(y>THN_RA[1]&&Math.abs(x-THN_RA[0])<130)goScene('town');return}
 const d=Math.hypot(x-THN_CAU[0],y-THN_CAU[1]);if(d<420&&P.lv>=THN_TANG-1)thnNap();
 if(d<34&&thnDu()){if(thnNap())goScene('thanh');else if(performance.now()-THN.nhac>3000){THN.nhac=performance.now();toast('Cổng thành đang mở, chờ một chút')}return}
 if(d<74&&P.root&&!thnDu()&&P.nd>=4&&performance.now()-THN.nhac>6000){THN.nhac=performance.now();const g=thnNguoi('linhgac');if(g)g.loi={L:['Dừng bước! Qua cầu là Thiên Cơ Thành.','Luyện Khí Tầng '+THN_TANG+' mới được qua.'],t:0,T:5.5};else toast('Qua cầu là Thiên Cơ Thành. Chỉ tu sĩ Luyện Khí Tầng '+THN_TANG+' trở lên mới được qua')}
 _()}}
// tự đi: từ thành về trấn thì ra cổng, từ trấn tới thành thì lên cầu
{const _=tdToi;tdToi=function(s){if(thnO())return s==='thanh'?null:[THN_RA[0]*TSC,(THN_RA[1]+14)*TSC,1];if(s==='thanh')return scene==='town'?[THN_CAU[0]*TSC,THN_CAU[1]*TSC,1]:_('town');return _(s)}}
// ===== bản đồ nhỏ, bản đồ lớn =====
{const _=mapBg;mapBg=function(){return thnO()?thnNap()?{img:THN.img,k:TSC}:null:_()}}
{const _=mapMarks;mapMarks=function(){if(!thnO()){const m=_();if(scene==='town')m.push(['🏙️','Cầu sang Thiên Cơ Thành',THN_CAU[0]*TSC,(THN_CAU[1]-20)*TSC,'Luyện Khí Tầng '+THN_TANG+' trở lên']);return m}
 const m=THN_SHOP.map(s=>[s.i,s.n,s.x*TSC,s.y*TSC,s.s]);m.push(['⛩️','Cổng thành',THN_RA[0]*TSC,(THN_RA[1]+10)*TSC,'Về Thanh Vân Trấn']);return m}}
{const _=updateMinimap;updateMinimap=function(dt){_(dt);if(thnO())setTxt($('mmName'),SC_NAME.thanh)}}
{const _=openFullMap;openFullMap=function(...a){const r=_(...a);if(thnO())$('fmTitle').textContent='🗺️ Bản đồ · '+SC_NAME.thanh;return r}}
// ===== lưu =====
{const _=saveData;saveData=function(...a){const d=_(...a);if(d&&thnO()&&d.sc==='town'&&!FD.to)d.sc='thanh';return d}}
{const _=saveLoad;saveLoad=function(i){const d=saveRead(i);_(i);if(started&&d&&d.sc==='thanh'&&thnO()&&d.x!=null){const x=P.x,y=P.y;P.x=d.x;P.y=d.y;if(!walkOK(P.x,P.y)){P.x=x;P.y=y}LP.x=P.x;LP.y=P.y;cam.x=P.x;cam.y=P.y-55}}}
// cửa tiệm đang đứng gần: đứng trước cửa hoặc gần người bán đều được
const thnCua=()=>{if(!thnO())return null;for(const [k,i] of [['phusu',0],['transu',1]]){const s=THN_SHOP[i],n=NPCS.find(n=>n.k===k);if(n&&n.near<170||Math.hypot(P.x-s.x*TSC,P.y-s.y*TSC)<130)return k}return null};
// ===== cảnh động: lá bùa bay, khói lư đồng, trận văn sáng nhịp =====
function thnVeNen(){const t=THN.t,low=GFX.q==='low';ctx.save();ctx.globalCompositeOperation='lighter';
 const el=(x,y,rx,ry,a,c)=>{x*=TSC;y*=TSC;rx*=TSC;ry*=TSC;if(x+rx<VIEW.x0||x-rx>VIEW.x1||y+ry<VIEW.y0||y-ry>VIEW.y1)return;ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);const g=ctx.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,'rgba('+c+','+a+')');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.fillRect(-rx,-rx,rx*2,rx*2);ctx.restore()};
 el(2008,752,120,58,.16+.12*Math.sin(t*1.7),'110,235,255');
 // vòng sáng chạy trên trận văn quảng trường
 for(let i=0;i<(low?1:2);i++){const u=(t*.16+i*.5)%1,r=(150+u*200)*TSC;ctx.globalAlpha=Math.sin(u*Math.PI)*.4;ctx.strokeStyle='#8ff0ff';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(1360*TSC,775*TSC,r,r*.53,0,0,7);ctx.stroke()}ctx.globalAlpha=1;
 if(!low)for(const [x,y] of [[1200,944],[1183,1051],[1520,944],[1537,1051],[2076,908],[2054,1038],[2160,1085],[2257,1130],[2290,1143],[584,502],[630,597]])el(x,y,24,24,.16+.07*Math.sin(t*3+x),'255,205,110');ctx.restore()}
{const _=drawFxTop;drawFxTop=function(){_();if(!thnO())return;const w=VIEW.x1-VIEW.x0,h=VIEW.y1-VIEW.y0;ctx.save();
 for(const k of THN.khoi){const a=Math.sin(Math.min(1,k.t/k.T)*Math.PI)*.3;ctx.globalAlpha=a;ctx.fillStyle='#e8e4da';ctx.beginPath();ctx.arc(k.x+Math.sin(k.t*1.3+k.p)*10,k.y-k.t*26,5+k.t*6,0,7);ctx.fill()}
 for(const b of THN.bui){const x=VIEW.x0+((b.x+THN.t*b.v-cam.x*.0)%(w+80)+w+80)%(w+80)-40,y=VIEW.y0+((b.y+THN.t*b.v*.36+Math.sin(THN.t*1.1+b.p)*22)%(h+60)+h+60)%(h+60)-30,g=THN.t*b.q+b.p;ctx.save();ctx.translate(x,y);ctx.rotate(.5*Math.sin(g));ctx.scale(Math.cos(g*1.3)*.85||.1,1);ctx.globalAlpha=.85;ctx.fillStyle='#f0c552';ctx.strokeStyle='#8a5a16';ctx.lineWidth=1.3;ctx.fillRect(-5,-10,10,20);ctx.strokeRect(-5,-10,10,20);ctx.strokeStyle='#b3371f';ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(-2,-1);ctx.lineTo(2,1);ctx.lineTo(0,6);ctx.stroke();ctx.restore()}ctx.restore()}}
{const _=updateNPC;updateNPC=function(dt){_(dt);if(!thnO())return;THN.t+=dt;if(!THN.bui.length)for(let i=0;i<(GFX.q==='low'?3:7);i++)THN.bui.push({x:Math.random()*2e3,y:Math.random()*1e3,v:16+Math.random()*26,q:1+Math.random()*1.4,p:Math.random()*6});
 for(const k of THN.khoi)k.t+=dt;THN.khoi=THN.khoi.filter(k=>k.t<k.T);if(GFX.q!=='low'&&Math.random()<dt*5)THN.khoi.push({x:(Math.random()<.5?1190:1530)*TSC+(Math.random()-.5)*14,y:478*TSC,t:0,T:2+Math.random()*1.2,p:Math.random()*6})}}
// ===== người trong thành =====
NPCS.push({k:'linhgac',x:1482,y:140,dir:'down',fps:.7});
THN.B.push({k:'phusu',x:785,y:707,dir:'down',fps:.9,say:'Khẽ thôi, mực còn ướt.'},{k:'transu',x:2008,y:762,dir:'down',fps:.8,say:'Đứng yên. Ngươi đang ở sinh môn.'},{k:'chuongquy',x:1298,y:464,dir:'down',fps:.7,say:'Mời quý khách ghé Thiên Bảo Các.'},{k:'tieuduoc',walk:1},{k:'cohan',walk:1},{k:'laoho',walk:1});
for(const k in THN_NG){const a=THN_NG[k],n=thnNguoi(k);NM_NG[k]=a;ND_AI[a[3]]=[a[0],'assets/ui/'+a[2]+'.webp'];if(n)n.n=a[0];NM_CH[k]=THN_CH[k];nmChao[k]=THN_CHAO[k];GG_HOI[k]=THN_HOI[k];if(k!=='linhgac')GG_MO[k]=THN_MO[k]}
Object.assign(GG_MUA,THN_MUA,{chuongquy:'Xem sảnh đấu giá'});
Object.defineProperty(GG_MO,'linhgac',{enumerable:true,get:()=>thnDu()?THN_QUA.concat(THN_MO.linhgac):[THN_CHAN[1].replace('{t}',realmName(P.lv))]});
// chỗ quen của từng người, chuyện họ nói với nhau và câu họ tự nói khi dừng chân
Object.assign(DT_CHO,{tieuduoc:[[640,790,[0]],[940,232,[0]],[2020,1010,[0]]],cohan:[[1360,800,[0]],[1700,620,[0]],[1830,262,[0]]],laoho:[[1985,1222,[0]],[2140,1262,[0]],[1180,1200,[0]]]});
Object.assign(DT_CH,{cohanlaoho:[['Tiền bối lại say.','Say đâu, đất nó nghiêng đấy chứ.'],['Kiếm của lão đâu?','Đổi rượu từ năm ngoái rồi.']],cohantieuduoc:[['Giỏ nặng. Ta xách.','Ơ… cảm ơn huynh!'],['Cỏ này cầm máu?','Đúng rồi, huynh nhớ hay ghê!']],laohotieuduoc:[['Nha đầu, có cỏ giã rượu không?','Có! Mà lão uống ít thôi nhé.'],['Hôm nay hái được nhiều chưa?','Đầy giỏ rồi, lão xem này!']]});
const THN_RAO={tieuduoc:['Phơi nắng thêm một chút là khô…','Hôm nay gió thơm ghê!','Một, hai, ba… thiếu một gốc rồi!'],cohan:['…','Nặng chân trái.','Một nghìn nhát nữa.'],laoho:['Rượu hôm nay nhạt quá.','Chà, nắng đẹp.','Ngày xưa chỗ này còn là bãi cỏ.']};
function thnRao(n){const L=THN_RAO[n.k];if(L&&Math.random()<.45){n.loi={L:[L[Math.random()*L.length|0]],t:-.5,T:3.2};n.wait=Math.max(n.wait||0,4.5)}}
{const _=drawNPC;drawNPC=function(n){if(THN_NG[n.k]&&!NPC_IMG[n.k])NPC_IMG[n.k]=loadImg('sprites/npc-'+n.k+'.webp');_(n)}}
{const _=updateNPC;updateNPC=function(dt){_(dt);if(scene==='town')for(const n of NPCS)if(!n.walk&&n.loi&&(n.loi.t+=dt)>n.loi.T)n.loi=null}}
// sảnh đấu giá: xem trước khi chưa khai trương
const thnS=ndEl('thnS');thnS.innerHTML='<p>Thiên Bảo Các chưa khai trương. Ngày mở cửa, Đại Hội Đấu Giá diễn ra mỗi tối thứ Bảy, 19:30.</p><button aria-label="Đóng">✕</button>';
thnS.addEventListener('pointerdown',e=>e.stopPropagation());thnS.addEventListener('click',e=>{e.stopPropagation();thnS.hidden=true;P.lock=0});
{const _=ggMua;ggMua=function(){if(GG.k!=='chuongquy')return _();ggDong();P.lock=1;thnS.style.backgroundImage='url("'+withVer('assets/ui/dau-gia.webp')+'")';thnS.hidden=false}}
