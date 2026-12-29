// Giao diện ngọc bích viền vàng. Mỗi mảnh là một ảnh nền trong suốt ở assets/ui/a (xuất từ tools ngoài): muốn đổi hình chỉ cần thay ảnh cùng khung, mã không phải sửa.
// Nút, ô, bản đồ nhỏ, cần điều khiển là thẻ HTML, hình nền đặt trong css/giao-dien.css qua biến --gd-*. Thanh trạng thái và khung mục tiêu vẽ trên canvas ở đây.
// Toạ độ khung trạng thái tính theo bản thiết kế: ảnh đại diện tâm (57,47), ống Sinh Lực bắt đầu (80,34), ống Linh Khí (84,53.4), hạt Thể Lực hàng y = 73.8.
const GD_ART=['danh','phong','chay','thien','caidat','toan','the-nv','the-lc','the-nhan','the-lt','ngoc','vong-cp','vong-h','o-nhanh','vong-can','khung-bd','bang','ban-h','khung','nut','nut2','muc','o-do','dong'];
document.documentElement.style.setProperty('--gd-nen','url("'+new URL(withVer('assets/ui/menu-nen.webp'),document.baseURI).href+'")');
for(const n of GD_ART){const p='ui/a/'+n+'.webp';loadImg(p);document.documentElement.style.setProperty('--gd-'+n,'url("'+new URL(withVer('assets/'+p),document.baseURI).href+'")')}
const GD_TT=loadImg('ui/a/khung-tt.webp'),GD_MT=loadImg('ui/a/khung-mt.webp'),GD_F='"Lora TT",Georgia,serif';
let gdFv=0;if(document.fonts)document.fonts.load('700 12px "Lora TT"','Luyện Khí Tầng').then(()=>{gdFv++}).catch(()=>{});
// phần màn hình bị tai thỏ che bên trái: canvas không tự né như thẻ HTML nên phải hỏi
let gdSalV=0,gdSalT=-9;const gdSal=()=>{if(t0-gdSalT>1||t0<gdSalT){gdSalT=t0;gdSalV=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sal'))||0}return gdSalV};
const gdNgang=()=>VW>VH,gdTL=()=>gdNgang()?Math.max(.78,Math.min(.88,(VW-376)/292)):Math.max(.55,Math.min(1,(VW-172)/278)),gdOx=()=>gdNgang()?8+gdSal():-14;
const gdPhai=()=>gdOx()+292*gdTL();   // mép phải khung trạng thái
const gdThap=()=>VH<=330,gdBuf=()=>[(gdNgang()?gdSal()+(gdThap()?224:238):222),gdNgang()?gdThap()?86:89:Math.round(100*gdTL())+4];   // chỗ đặt biểu tượng đan: bên phải bốn lệnh bài
const gdTrai=()=>gdBuf()[0]+(Object.keys(BUFF).length?72:0);   // mép trái của khoảng trống giữa màn hình, ngang tầm hai lệnh bài
// ===== ống Sinh Lực / Linh Khí: dải màu có vân nước, trôi chậm =====
const GD_MAU={hp:[['#ffb39c',0],['#f4503f',.22],['#bb1a1f',.65],['#6d0a12',1]],mp:[['#d0f7ff',0],['#53bdf8',.22],['#1f66cc',.65],['#0f2c6c',1]]},GD_DAI={};
function gdDai(k){if(GD_DAI[k])return GD_DAI[k];const W=320,H=15,c=mkC(W*3,H*3),g=c.getContext('2d');g.scale(3,3);const G=g.createLinearGradient(0,0,0,H);for(const [q,o] of GD_MAU[k])G.addColorStop(o,q);g.fillStyle=G;g.fillRect(0,0,W,H);
 g.strokeStyle='rgba(255,255,255,.24)';g.lineWidth=1.2;g.beginPath();for(let x=-26;x<W+26;x+=26){g.moveTo(x,9.4);g.quadraticCurveTo(x+6.5,4,x+13,9.4);g.quadraticCurveTo(x+19.5,14.8,x+26,9.4)}g.stroke();
 const B=g.createLinearGradient(0,0,0,6.3);B.addColorStop(0,'rgba(255,255,255,.55)');B.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=B;g.fillRect(0,0,W,6.3);return GD_DAI[k]=c}
// f: đang còn bao nhiêu · tr: vệt máu vừa mất, tụt chậm theo sau · thap: sắp cạn, đỏ nhấp nháy
function gdOng(x,y,w,h,f,tr,k,thap){f=Math.max(0,Math.min(1,f||0));const m=h*.55,L=w-m*.5,fw=L*f;ctx.save();ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+w-m,y);ctx.lineTo(x+w,y+h/2);ctx.lineTo(x+w-m,y+h);ctx.lineTo(x,y+h);ctx.closePath();ctx.fillStyle='rgba(5,17,21,.9)';ctx.fill();ctx.clip();
 if(tr>f+.003){ctx.fillStyle='rgba(255,226,184,.9)';ctx.fillRect(x+fw,y,L*(Math.min(1,tr)-f),h)}
 if(fw>.3){ctx.drawImage(gdDai(k),(26-(t0*8)%26)*3,0,fw*3,45,x,y,fw,h);ctx.fillStyle=k==='hp'?'#ffd0b8':k==='kh'?'#fff3c4':'#c4f2ff';ctx.fillRect(x+fw-1.4,y,1.8,h);ctx.globalAlpha*=.3;ctx.fillRect(x+fw,y,3,h);ctx.globalAlpha/=.3}
 if(thap){ctx.fillStyle='rgba(255,80,56,'+(.18+.17*Math.sin(t0*8))+')';ctx.fillRect(x,y,w,h)}ctx.fillStyle='rgba(4,9,11,.42)';for(const q of [.25,.5,.75])ctx.fillRect(x+w*q,y,1,h);ctx.restore()}
function gdSo(s,x,y,fs,c='#fff'){ctx.font='800 '+fs+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=fs*.27;ctx.lineJoin='round';ctx.strokeStyle='rgba(6,10,12,.88)';ctx.strokeText(s,x,y);ctx.fillStyle=c;ctx.fillText(s,x,y);ctx.textBaseline='alphabetic'}
const GDP={};   // vệt máu của người chơi (không để trong P kẻo lọt vào bản lưu)
const gdVet=(o,f,dt)=>{if(o.gdF===undefined||f>=o.gdV){o.gdV=f;o.gdC=.35}else if(f<o.gdF-.0005)o.gdC=.35;o.gdF=f;if(o.gdV>f&&(o.gdC-=dt)<=0)o.gdV=Math.max(f,o.gdV-dt*.6);return o.gdV};
// ===== khung trạng thái: phần ít đổi (ảnh, khung, chữ, hạt) vẽ sẵn một tấm, chỉ vẽ lại khi có thay đổi =====
let gdC1=null,gdK1='';
function gdKhung(){const N=Math.ceil(spMax()/25),tc=P.lv>12,hat=tc?'':[...Array(N)].map((_,i)=>Math.round(spSeg(i)*4)).join(''),tuoi=typeof lifeMax==='function'?Math.floor(P.age)+' / '+lifeMax():'',conl=typeof lifeLeft==='function'?lifeLeft():99,S=Math.max(2,DPR),K=[tc,realmName(),tuoi,conl<1?2:conl<5?1:0,hat,P.tired?1:0,Math.round((P.tox||0)/2),avImg.src.length,avImg.complete&&avImg.naturalWidth,GD_TT.naturalWidth,gdFv,S].join('|');
 if(K===gdK1)return gdC1;gdK1=K;const c=gdC1&&gdC1.width===Math.ceil(300*S)?gdC1:(gdC1=mkC(Math.ceil(300*S),Math.ceil(98*S))),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.setTransform(S,0,0,S,0,0);
 g.save();g.beginPath();g.arc(57,47,24.6,0,7);g.fillStyle='#1c4a48';g.fill();g.clip();if(avImg.complete&&avImg.naturalWidth)g.drawImage(avImg,32,22,50,50);g.restore();
 if(GD_TT.naturalWidth)g.drawImage(GD_TT,20,2,276,92);
 const R=realmName().split(' · '),txt=(s,x,y,f,c,w)=>{g.font=f;g.lineJoin='round';if(w){g.lineWidth=w;g.strokeStyle='rgba(6,10,12,.85)';g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)};
 g.textAlign='left';let fs=12.6;g.font='700 '+fs+'px '+GD_F;const w2=R[1]?(g.font='700 8.8px '+GD_F,g.measureText(R[1]).width+13):0;g.font='700 '+fs+'px '+GD_F;let w1=g.measureText(R[0]).width;if(w1+w2+7>168){fs*=(168-w2-7)/w1;w1=168-w2-7}
 txt(R[0],96,21.6+fs*.33,'700 '+fs+'px '+GD_F,'#fff3cf',2.4);
 if(R[1]){const x=96+w1+7;g.beginPath();g.roundRect(x,15.4,w2,12.2,6.1);g.fillStyle='#7a1f16';g.fill();g.strokeStyle='#f0c86a';g.lineWidth=.9;g.stroke();txt(R[1],x+6.5,24.6,'700 8.8px '+GD_F,'#ffe9b0')}
 g.textAlign='center';if(tuoi)txt(tuoi,57,83.2,'700 9px system-ui',conl<1?'#ff6a5a':conl<5?'#ffb070':'#ffe9b0');
 const st=Math.min(13.4,150/Math.max(1,N-1));if(!tc)for(let i=0;i<N;i++){const f=+hat[i]/4,x=90+i*st;g.beginPath();g.moveTo(x,70.2);g.lineTo(x+4.4,73.8);g.lineTo(x,77.4);g.lineTo(x-4.4,73.8);g.closePath();g.fillStyle='rgba(10,30,34,.9)';g.fill();if(f>0){g.save();g.clip();g.fillStyle=P.tired?'#9a874c':'#ffd84e';g.fillRect(x-4.4,70,8.8*f,8);g.fillStyle='rgba(255,250,220,.75)';g.fillRect(x-2.4,71.6,2,1);g.restore()}g.strokeStyle=f>0?'#7a4a10':'#8a7434';g.lineWidth=1;g.stroke()}
 if(P.tox>0){g.fillStyle='rgba(8,20,24,.85)';g.fillRect(86,80,152,3.4);g.fillStyle=P.tox>=50?'#c04ad0':'#8a5ab0';g.fillRect(86.6,80.6,150.8*Math.min(1,P.tox/100),2.2)}   // đan độc: vạch tím mỏng
 return c}
let gdTr=0;
function drawHUDTT(){const dt=Math.min(.1,Math.max(0,t0-gdTr));gdTr=t0;const k=gdTL(),f=ST.hp?P.hp/ST.hp:0,v=gdVet(GDP,f,dt),thap=f<.25&&P.ko<=0;ctx.save();ctx.translate(gdOx(),0);if(k<1)ctx.scale(k,k);
 gdOng(78,34,184,14.5,f,v,'hp',thap);gdOng(80,53.4,164,11.5,ST.mp>0?P.mp/ST.mp:0,0,'mp',0);if(khCo())gdOng(86,67.6,152,11.4,(P.kh||0)/(khMax()||1),0,'kh',0);ctx.drawImage(gdKhung(),0,0,300,98);
 // vòng tu vi quanh ảnh đại diện: đầy thì chuyển vàng
 const e=P.root?Math.min(1,P.exp/expNeed()):0,day=e>=1,PI=Math.PI;if(e>.004){ctx.lineCap='round';ctx.strokeStyle=day?'#ffe08a':'#7ff0cf';const q=ctx.globalAlpha,a=(w,o)=>{ctx.globalAlpha=q*o;ctx.lineWidth=w;ctx.beginPath();ctx.arc(57,47,26.8,-PI/2,-PI/2+e*2*PI);ctx.stroke()};a(6,day?.35+.2*Math.sin(t0*5):.28);a(2.9,1);ctx.globalAlpha=q;ctx.lineCap='butt'}
 if(thap){ctx.strokeStyle='rgba(255,84,62,'+(.55+.4*Math.sin(t0*8))+')';ctx.lineWidth=2.8;ctx.beginPath();ctx.arc(57,47,34,PI*.76,PI*2.24);ctx.stroke()}
 gdSo(Math.ceil(P.hp)+' / '+ST.hp,170,41.7,10.6,thap?'#ffd0c0':'#fff');gdSo(ST.mp>0?Math.floor(P.mp)+' / '+ST.mp:'Chưa có Linh Khí',163,59.5,ST.mp>0?9.2:8.4,ST.mp>0?'#fff':'#9fb8c4');if(khCo())gdSo('🛡 '+Math.round(P.kh||0)+' / '+khMax(),160,73.7,9.2,P.kh>0?'#fff':'#ffb8a0');ctx.restore()}
// ===== khung mục tiêu: co giãn phần giữa, giữ nguyên vòng ảnh và mũi nhọn =====
let gdC2=null,gdK2='';
const gdNhat=h=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*.64+92).toString(16).padStart(2,'0')).join('');   // màu cảnh giới pha nhạt cho dễ đọc trên nền tối
function drawTargetHUD(){const b=TGT.b;if(!tgtOn())return;if(b.st==='dead'&&b.ft>1.4){TGT.t=0;return}
 const {w,x,y}=tgtBox(b),TK=.9,W=(w+2)/TK,cc=b.tc||b.tcf,col=cc?'#ffd060':BLV_C[b.lv]||'#e6f2ef',dt=Math.min(.1,Math.max(0,t0-(b.gdT||t0)));b.gdT=t0;ctx.save();ctx.globalAlpha=Math.min(1,TGT.t/.4);ctx.translate(Math.round(x)-2,y-8);ctx.scale(TK,TK);tgtMat(b,26,32);
 const f=Math.max(0,b.hp/b.max);gdOng(50,34,W-68,11.5,f,gdVet(b,f,dt),b.st==='fear'?'vang':'hp',0);
 const nm=bName(b),lv=cc?lvTxt(b):lvN(b.lv),S=Math.max(2,DPR),K=[nm,lv,W,col,GD_MT.naturalWidth,gdFv,S].join('|');
 if(K!==gdK2||!gdC2){gdK2=K;gdC2=mkC(Math.ceil(W*S),Math.ceil(60*S));const g=gdC2.getContext('2d'),I=GD_MT,q=I.naturalWidth/238,h=I.naturalHeight;g.scale(S,S);
  if(h){g.drawImage(I,0,0,62*q,h,0,0,62,60);g.drawImage(I,62*q,0,134*q,h,61.7,0,W-103.4,60);g.drawImage(I,196*q,0,42*q,h,W-42,0,42,60)}
  g.strokeStyle=col;g.lineWidth=1.8;g.beginPath();g.arc(26,32,17.2,0,7);g.stroke();g.lineJoin='round';g.strokeStyle='rgba(6,10,12,.85)';g.lineWidth=2.4;
  const Z=W-70;let a=11.6,c=9.6;g.font='700 '+a+'px '+GD_F;let n=g.measureText(nm).width;g.font='700 '+c+'px '+GD_F;let m=g.measureText(lv).width;const u=Math.min(1,Z/(n+m+8));if(u<1){a*=u;c*=u}
  g.textAlign='left';g.font='700 '+a+'px '+GD_F;g.strokeText(nm,52,27);g.fillStyle='#fff3df';g.fillText(nm,52,27);g.textAlign='right';g.font='700 '+c+'px '+GD_F;g.strokeText(lv,W-19,27);g.fillStyle=cc?'#ffd98a':gdNhat(col);g.fillText(lv,W-19,27)}
 ctx.drawImage(gdC2,0,0,W,60);gdSo(b.st==='dead'?'Đã hạ':Math.ceil(b.hp)+' / '+b.max,50+(W-68)/2-3,39.9,9.2);ctx.restore()}
GD_MAU.vang=[['#fff0b0',0],['#ecb948',.22],['#a8701c',.65],['#5a3608',1]];
// ===== biển tên vùng, thông tin linh khí: bảng ngọc hai đầu nhọn =====
function gdBang(x,y,w,h){const m=Math.min(11,h*.4);const p=()=>{ctx.beginPath();ctx.moveTo(x-m*.6,y+h/2);ctx.lineTo(x+m*.4,y);ctx.lineTo(x+w-m*.4,y);ctx.lineTo(x+w+m*.6,y+h/2);ctx.lineTo(x+w-m*.4,y+h);ctx.lineTo(x+m*.4,y+h);ctx.closePath()};p();ctx.fillStyle='rgba(8,30,35,.86)';ctx.fill();ctx.strokeStyle='rgba(20,11,3,.75)';ctx.lineWidth=3.6;ctx.stroke();const G=ctx.createLinearGradient(x,0,x+w,0);G.addColorStop(0,'#b57d2f');G.addColorStop(.5,'#fff0b8');G.addColorStop(1,'#a66d27');ctx.strokeStyle=G;ctx.lineWidth=1.5;p();ctx.stroke()}
// ===== nút: thêm khung, vòng, số giây hồi chiêu =====
KB.forEach(b=>{b.innerHTML='<i class="ic"></i><i class="cd"></i><i class="vg"></i><b class="gi"></b>'});
const gdGiay=(e,s)=>{const t=s>0?String(Math.ceil(s)):'';if(e&&e._gd!==t){e._gd=t;e.textContent=t}};
{const _u=updateKPBtns;updateKPBtns=function(){_u();KB.forEach((b,i)=>{const id=P.kp.eq[i];if(id)gdGiay(b.lastChild,KCD[ITEMS[id].def.k]||0)})}}
{const _s=syncElBar;syncElBar=function(){_s();for(const b of elBar.children){let e=b._gi;if(!e){e=b._gi=document.createElement('b');e.className='gi';b.appendChild(e)}const k=b.dataset.k;gdGiay(e,Math.max(exOwn(k)&&ES2.cd[k]>0?ES2.cd[k]:0,k==='tho'&&ES.thoCd>0?ES.thoCd:0))}}}
