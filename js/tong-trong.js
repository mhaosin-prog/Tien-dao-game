// BÊN TRONG TÔNG MÔN: Tông Chủ Điện ('tongdien') có ghế để ngồi, và Dược Viên ('tongvuon', phần trồng trọt ở duoc-vien.js).
// TMC.tr = '' ngoài trời | 'dien' | 'vuon'. Điện vẽ 1 điểm ảnh = 1 đơn vị nên nhỏ gọn, vườn theo cỡ ngoài trời.
// Người ngồi báo lên mạng trong cờ trạng thái: 512 đang ngồi, 3 bit kế là dáng. Chỗ đứng trùng chân ghế nên máy khác tự biết là ghế nào.
const TR={ngoi:null,dang:0,gan:-1,cu:null,khung:null},TR_TEN={dien:'Tông Chủ Điện',vuon:'Dược Viên'},TR_DANG=['Đoan toạ','Uy nghi','Chống cằm','Vắt chân','Thưởng trà','Xếp bằng'],TR_GT=['','Ghế Tông Chủ','Ghế Nội Môn Trưởng Lão','Ghế Ngoại Môn Trưởng Lão','Bồ đoàn'];
TMC.tr='';for(const k in TR_TEN){SC_NAME['tong'+k]=TR_TEN[k];TMC['i'+k]=SO_CANH.push('tong'+k)-1}try{TR.dang=Math.max(0,Math.min(5,+localStorage.getItem('tt-dang')||0))}catch(_){}
const trO=()=>tmcO()?TMC.tr:'',trK=()=>TMC.tr==='dien'?1:TSC,trAnhNen=()=>TMC.tr==='dien'?'trong':'linh-dien',trCan=c=>c==='tongdien'?['trong','ghe1','ghe2','ghe3','do']:['linh-dien','cong','kho','choi','gieng'],trNgoi=()=>!!TR.ngoi,trCo=()=>TR.ngoi?512|TR.dang<<10:0;
function trLuoi(){TGRID.set(TRG[TMC.tr]);const c=(x,y,rx,ry)=>{const k=trK()/TSC;tmcChan(TGRID,x*k,y*k,rx*k,ry*k)};if(TMC.tr==='dien')for(const [l,x,y] of TR_GHE)c(x,y-4,[0,58,48,46,30][l],[0,34,26,24,18][l]);else for(const v of TR_VAT)if(v.c)for(const q of v.c)c(v.x+q[0],v.y,q[1],q[2]);NGRID=null}
// ===== vào, ra =====
function trVao(k){if(FD.to||!tmcO()||TMC.tr||TMC.sua)return;if(P.med)setMed(0);TD.thoi();tmgDong();goScene('tong'+k)}
const trDat=(x,y,d)=>{P.x=x;P.y=y;P.dir=d;LP.x=x;LP.y=y;cam.x=x;cam.y=y-55};
{const _=switchScene;switchScene=function(to){const cu=TMC.on?TMC.tr:'',moi=/^tong(dien|vuon)$/.test(to)?to.slice(4):'';trDung(1);
 if(moi){if(!TMC.on||!tmgCo()){if(!TMC.on)return;return _(TMC.ve&&TMC.ve.sc||'thanh')}TMC.tr=moi;SO_CANH[TMC['i'+moi]]=TMC.id+moi[0];if(moi==='dien'){W=2720;H=1530}trLuoi();banner.s=TR_TEN[moi];banner.t=3;moi==='dien'?trDat(1360,1130,'up'):trDat(1360*TSC,1080*TSC,'up');if(moi==='vuon')dvVao();return}
 if(cu){TMC.tr='';W=TW;H=TH;TR.zd=0;zoom=Math.max(.6,zoom);if(to==='tong'){banner.s=tmcTen();banner.t=3;const o=cu==='vuon'&&TMC.ds.find(o=>o.k==='vuon'&&o.d);tmcLuoi();cu==='dien'?trDat(1360*TSC,606*TSC,'down'):o?trDat(o.x*TSC,(o.y+26)*TSC,'down'):trDat(TMC_VAO[0]*TSC,TMC_VAO[1]*TSC,'up');tmcLuoi();return}}
 _(to)}}
{const _=checkPortal;checkPortal=function(){if(!trO())return _();if(!FD.to&&P.y>(TMC.tr==='dien'?1492:1502*TSC))goScene('tong')}}
{const _=tdToi;tdToi=function(s){return trO()?TMC.tr==='dien'?[1360,1512,1]:[1360*TSC,1516*TSC,1]:_(s)}}
// ===== vẽ =====
{const _=drawTownGround;drawTownGround=function(){if(!trO())return _();const im=tmcAnh(trAnhNen()),k=trK();ctx.fillStyle=TMC.tr==='dien'?'#1a1210':'#4f7a34';ctx.fillRect(VIEW.x0,VIEW.y0,VIEW.x1-VIEW.x0,VIEW.y1-VIEW.y0);if(!im)return;
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=GFX.q==='low'?'low':'medium';const sx=Math.max(0,Math.floor(VIEW.x0/k)-2),sy=Math.max(0,Math.floor(VIEW.y0/k)-2),ex=Math.min(2720,Math.ceil(VIEW.x1/k)+2),ey=Math.min(1530,Math.ceil(VIEW.y1/k)+2);if(ex>sx&&ey>sy)ctx.drawImage(im,sx,sy,ex-sx,ey-sy,sx*k,sy*k,(ex-sx)*k,(ey-sy)*k);if(TMC.tr==='vuon')dvVeDat()}}
// khung cửa điện vẽ đè lên người đi qua dưới nó
function trVeCua(){const im=tmcAnh('trong');if(!im)return;const x=1036,y=1206,w=654,h=316;if(!TR.khung){const c=TR.khung=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),q=p=>{g.beginPath();p.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](a*1.0559-x,b*1.0559-y));g.closePath();g.fill()};q([[984,1144],[1592,1144],[1592,1190],[984,1190]]);q([[984,1180],[1138,1180],[1138,1400],[1062,1440],[1058,1400],[984,1400]]);q([[1592,1180],[1438,1180],[1438,1400],[1514,1440],[1518,1400],[1592,1400]]);g.globalCompositeOperation='source-in';g.drawImage(im,x,y,w,h,0,0,w,h)}
 ctx.save();if(P.y<1475&&P.y>1200&&Math.abs(P.x-1360)<330)ctx.globalAlpha=.5;ctx.drawImage(TR.khung,x,y);ctx.restore()}
// một người ngồi trên ghế: nửa dưới thu ngắn lại cho ra dáng ngồi, đầu gối ngang mép nệm. Trên bồ đoàn thì quay lưng về phía dưới
const TR_EO=200,TR_CHAN=.6;
function trVeNguoi(nh,loai,dang,x,y){const bd=loai===4,im0=bd?P8IMG.ngoi5:P8IMG.ghe,im=nh&&nhAnh(bd?'p8-ngoi5':'p8-ghe',nh)||im0;if(!im||!im.naturalWidth)return;const s=SH/CH,w=280*s,cu=P.nh,hit=1+.008*Math.sin(t0*1.7+x);P.nh='';try{ctx.imageSmoothingEnabled=true;if(bd){const h=290*s*hit;ctx.drawImage(im,1120,0,280,290,x-w/2,y-h,w,h);return}
  const k=dang===5?.82:TR_CHAN,c=dang*280,d=(290-TR_EO)*s*k,t=TR_EO*s*hit,g=6*s;y+=5*s*k;ctx.drawImage(im,c,TR_EO,280,290-TR_EO,x-w/2,y-d,w,d);ctx.drawImage(im,c,0,280,TR_EO+1,x-w/2,y-d-t,w,t+s)}finally{P.nh=cu}}
const TR_KT=[0,[140,35,51],[116,25,42],[114,25,42],[74,9,0]];   // bề ngang ghế, bàn chân cao hơn chân ghế bao nhiêu, mép nệm cao bao nhiêu (ngồi xếp bằng)
const trO2=(x,y)=>TR_GHE.findIndex(g=>Math.abs(g[1]-x)<8&&Math.abs(g[2]-y)<8),trAi=i=>soThay.find(r=>r.v&&r.v.f&512&&trO2(r.v.x,r.v.y)===i);
function trVeGhe(i){const [l,x,y]=TR_GHE[i],im=tmcAnh(['','ghe1','ghe2','ghe3','do'][l]);if(!im)return;const [w,cao]=TR_KT[l],h=w*im.naturalHeight/im.naturalWidth;if(x+w<VIEW.x0||x-w>VIEW.x1||y<VIEW.y0||y-h>VIEW.y1+40)return;ctx.save();ctx.fillStyle='rgba(0,0,0,.26)';ctx.beginPath();ctx.ellipse(x,y-5,w*.52,w*.11,0,0,7);ctx.fill();
 const toi=TR.ngoi&&TR.ngoi.i===i,r=toi?null:trAi(i),co=toi||r,sau=!co&&l<4&&P.y<y-6&&P.y>y-h&&Math.abs(P.x-x)<w*.5;if(sau)ctx.globalAlpha=.55;ctx.imageSmoothingEnabled=true;ctx.drawImage(im,x-w/2,y-h,w,h);ctx.restore();
 if(co){const g=toi?TR.dang:Math.min(5,r.v.f>>10&7);if(l<4){const q=ctx.createRadialGradient(x,0,4,x,0,w*.4);q.addColorStop(0,'rgba(20,8,6,.5)');q.addColorStop(1,'rgba(20,8,6,0)');ctx.save();ctx.translate(0,y-TR_KT[l][2]-15);ctx.scale(1,.3);ctx.fillStyle=q;ctx.beginPath();ctx.arc(x,0,w*.4,0,7);ctx.fill();ctx.restore()}trVeNguoi(toi?nhKhoa(P.nh):r.G?nhKhoa(gP(r.G).nh):'',l,g,x,y-(g===5&&l<4?TR_KT[l][2]-3:cao))}}
const TR_VAT=[{a:'cong',x:1360,y:1462,w:590,c:[[-146,15,12],[146,15,12]]},{a:'kho',x:392,y:1232,w:300,c:[[0,140,46]]},{a:'gieng',x:2322,y:1196,w:172,c:[[0,84,36]]},{a:'choi',x:1950,y:246,w:250}];
function trVeVat(v){const im=tmcAnh(v.a);if(!im)return;const w=v.w*TSC,h=w*im.naturalHeight/im.naturalWidth,X=v.x*TSC,Y=v.y*TSC;if(X+w/2<VIEW.x0||X-w/2>VIEW.x1||Y<VIEW.y0||Y-h>VIEW.y1)return;ctx.save();if(P.y<Y&&P.y>Y-h&&Math.abs(P.x-X)<w*.46)ctx.globalAlpha=.55;ctx.drawImage(im,X-w/2,Y-h,w,h);ctx.translate(X,Y);if(v.a==='cong')tmcChu1('DƯỢC VIÊN',0,-h*.62,w*.17,20,'#f6e3b0','#3a1c08');ctx.restore()}
{const _=townOccItems;townOccItems=function(e){if(!trO())return _(e);return soThemPho({ghost:false,items:TMC.tr==='dien'?TR_GHE.map((g,i)=>({y:g[2],f:()=>trVeGhe(i)})).concat([{y:1478,f:trVeCua}]):TR_VAT.map(v=>({y:v.y*TSC,f:()=>trVeVat(v)})).concat(dvCay())})}}
{const _=soNguoiPho;soNguoiPho=function(r){if(!(TMC.on&&TMC.tr==='dien'&&r.v.f&512))return _(r);const i=trO2(r.v.x,r.v.y),p=gP(r.G),y=r.v.y-SH-(i>=0?TR_KT[TR_GHE[i][0]][1]:0)-8;ctx.save();ctx.textAlign='center';ctx.lineJoin='round';ctx.font='700 14px '+GD_F;ctx.lineWidth=3.2;ctx.strokeStyle='rgba(6,10,12,.9)';ctx.strokeText(r.v.ten,p.x,y);ctx.fillStyle='#ffe9b0';ctx.fillText(r.v.ten,p.x,y);ctx.restore()}}
// ===== bản đồ =====
{const _=mapBg;mapBg=function(){if(!trO())return _();const im=tmcAnh(trAnhNen());return im?{img:im,k:trK()}:null}}
{const _=mapMarks;mapMarks=function(){if(!trO())return _();return TMC.tr==='dien'?[['👑','Ghế Tông Chủ',1360,520,'Cao nhất điện'],['🪑','Ghế Trưởng Lão',1000,760,'Bốn ghế nội môn, sáu ghế ngoại môn'],['🧘','Bồ đoàn',860,1110,'Đệ tử ngồi'],['⛩️','Cửa điện',1360,1480,'Ra sân tông']]:[['🏠','Kho Dược Viên',392*TSC,1232*TSC,'Bán hạt, xem kho'],['🌱','Linh điền',1360*TSC,760*TSC,'72 ô trồng chung'],['⛩️','Cổng vườn',1360*TSC,1470*TSC,'Ra sân tông']]}}
{const _=openFullMap;openFullMap=function(...a){const r=_(...a);if(trO())$('fmTitle').textContent='🗺️ '+TR_TEN[TMC.tr]+' · '+tmcTen();return r}}
// ===== tầm nhìn: trong điện thu nhỏ được tới khi thấy trọn bề ngang, ngồi xuống thì tự lùi ra xa =====
const trZoom=()=>TMC.on&&TMC.tr==='dien'?Math.min(.6,Math.max(.3,VW*520/(VH*2720)*1.002)):.6;
function trNhin(z){TR.zd=z}
// ===== ngồi, đứng =====
const trDuoc=l=>l===1?tmgToi()===1:l===2?tmgToi()<=2:l===3?tmgToi()<=3:true;
function trNgoiXuong(i){const g=TR_GHE[i];if(!g||TR.ngoi||P.lock||P.ko>0)return;if(!trDuoc(g[0]))return toast(TR_GT[g[0]]+(g[0]===1?' chỉ dành cho Tông Chủ':' dành cho '+(g[0]===2?'Nội Môn Trưởng Lão':'Trưởng Lão')+' trở lên'));if(trAi(i))return toast('Ghế này đã có người ngồi');if(P.med)setMed(0);TD.thoi();TR.ngoi={i,x:P.x,y:P.y,t:performance.now()};P.x=LP.x=g[1];P.y=LP.y=g[2];P.dir=g[0]===4?'up':'down';if(!TR.zc)TR.zc=zoom;trNhin(trZoom());SFX.play('step')}
function trDung(im){const n=TR.ngoi;if(!n)return;TR.ngoi=null;if(TR.zc){if(im)zoom=TR.zc;else if(Math.abs(zoom-trZoom())<.05||TR.zd)trNhin(TR.zc);TR.zc=0}if(im)TR.zd=0;const g=TR_GHE[n.i];P.x=LP.x=n.x;P.y=LP.y=n.y;if(!im&&!walkTown(P.x,P.y)){P.x=LP.x=g[1];P.y=LP.y=g[2]+30}}
function trDoiDang(){TR.dang=(TR.dang+1)%6;try{localStorage.setItem('tt-dang',TR.dang)}catch(_){}SFX.play('step')}
const trNut={};for(const [k,f] of [['ngoi',()=>TR.ngoi?trDung():trNgoiXuong(TR.gan)],['dang',trDoiDang],['so',()=>tmgMo('tong')]]){const b=document.createElement('button');b.id='tr_'+k;b.hidden=true;b.innerHTML='<b></b>';document.getElementById('ctxB').appendChild(b);tapBtn(b,f);trNut[k]=b}setTxt(trNut.so.firstChild,'📜 Sổ Tông');
{const _=updateMinimap;updateMinimap=function(dt){_(dt);const t=trO(),ok=t==='dien'&&!P.lock&&!DU&&!FD.to;if(t)setTxt($('mmName'),TR_TEN[t]);
 if(t&&!DU){if(tmgCo()&&TMG.id===TMC.id)TMC.mat=0;else if((TMC.mat+=dt||.016)>5){TMC.mat=0;toast('Bạn không còn ở trong tông này');tmcRa()}}
 if(TR.ngoi){const n=TR.ngoi,g=TR_GHE[n.i],r=trAi(n.i);if(t!=='dien'||P.ko>0||P.med||P.atk>0||P.dash>0||P.ks||P.skill>0||Math.hypot(P.x-g[1],P.y-g[2])>.5||joy.x||joy.y||held.left||held.right||held.up||held.down)trDung();else if(r&&r.uid<MANG.uid&&performance.now()-n.t<4000){trDung();toast(r.v.ten+' đã ngồi xuống trước')}}
 if(TR.zd){if(ptr.size>1)TR.zd=0;else{zoom+=(TR.zd-zoom)*Math.min(1,(dt||.016)*5);if(Math.abs(zoom-TR.zd)<.004){zoom=TR.zd;TR.zd=0}}}
 if(TR.lop!==!!TR.ngoi){TR.lop=!!TR.ngoi;document.body.classList.toggle('trngoi',TR.lop)}
 TR.gan=-1;if(ok&&!TR.ngoi){let m=74;TR_GHE.forEach((g,i)=>{const d=Math.hypot(P.x-g[1],(P.y-g[2]-14)*1.3);if(d<m&&!trAi(i)){m=d;TR.gan=i}})}
 setHid(trNut.ngoi,!(ok&&(TR.ngoi||TR.gan>=0)));if(ok)setTxt(trNut.ngoi.firstChild,TR.ngoi?'Đứng Dậy':'🪑 '+TR_GT[(TR_GHE[TR.gan]||[0])[0]]);setHid(trNut.dang,!(ok&&TR.ngoi&&TR_GHE[TR.ngoi.i][0]<4));if(ok&&TR.ngoi)setTxt(trNut.dang.firstChild,'Dáng: '+TR_DANG[TR.dang]);setHid(trNut.so,!(ok&&!TR.ngoi&&TR.gan<0))}}
// đang ngồi thì không bị đẩy khỏi ghế, kẻo ghế là ô chặn
{const _=walkTown;walkTown=function(x,y){if(TR.ngoi&&x===TR_GHE[TR.ngoi.i][1]&&y===TR_GHE[TR.ngoi.i][2])return true;return _(x,y)}}
