// Đan điền: linh khí dạng khí đầy dần theo tu vi thật, nhuộm màu theo thuộc tính linh căn.
// Lên tầng: đan điền trong người sáng một nhịp + chỉ số tăng. Lên kỳ mới / viên mãn: nội thị chừng 4 giây. Không có dị tượng bên ngoài.
// Các cảnh giới sau dùng lại nền này: Trúc Cơ khí ngưng thành linh dịch (linhdich.js), Kim Đan nước kết tinh, Nguyên Anh đan nứt hiện anh.
const DD_BG=loadImg('fx/dan-dien.webp'),DD_MACH=loadImg('fx/dan-mach.webp'),DD_KHI=loadImg('fx/dan-khi.webp'),DD_R=250;   // bán kính lòng cầu trên nền 1344×756
const ddFill=(lv=P.lv,ex=P.exp)=>lv<1?0:lv>LV_MAX?Math.min(1,(lv-13+Math.min(1,ex/expNeed(lv)))/4):Math.min(1,(lv-1+Math.min(1,ex/expNeed(lv)))/LV_MAX);   // 0..1: đầy hẳn khi viên mãn tầng 12
const DD_KY=[[0,.45],[1,1.4],[1.9,2.25],[2.6,3]];   // mức khí 0..3 đầu và cuối mỗi kỳ: trong kỳ dày dần, qua kỳ nhảy một nấc rõ
const ddMuc=(f,ky=Math.min(3,Math.floor(f*4+1e-6)))=>DD_KY[ky][0]+(DD_KY[ky][1]-DD_KY[ky][0])*Math.min(1,f*4-ky)
const ddOne=mkC(384,384),ddOx=ddOne.getContext('2d');
// quạt màu theo tỉ lệ cảm ứng từng thuộc tính, viền giữa hai màu hoà vào nhau
function ddTint(g,c,R,rot){const el=P.root?P.root.el:[],w=el.map(k=>Math.max(8,rootPc(k))),S=w.reduce((a,b)=>a+b,0);if(!el.length){g.fillStyle='#bfe8e0';return}if(el.length===1||!g.createConicGradient){g.fillStyle=ELI[el[0]].c;return}
 const q=g.createConicGradient(rot,c,c);let a=0;el.forEach((k,i)=>{const b=a+w[i]/S,m=(b-a)*.28;q.addColorStop(a+m,ELI[k].c);q.addColorStop(b-m,ELI[k].c);a=b});
 const h=hexRgb(ELI[el[0]].c).toString().split(',').map(Number),z=hexRgb(ELI[el[el.length-1]].c).toString().split(',').map(Number),mid='rgb('+h.map((v,i)=>Math.round((v+z[i])/2))+')';q.addColorStop(0,mid);q.addColorStop(1,mid);g.fillStyle=q}
// vẽ khối khí tâm (x,y) bán kính R · s mức 0..3 · t thời gian · k co lại · w sáng thêm
function ddGas(g,x,y,R,s,t,k=1,w=0){if(!DD_KHI.complete||!DD_KHI.naturalWidth)return;const o=ddOx,N=384,i=Math.min(2,Math.floor(s)),f=Math.min(1,s-i);
 o.globalCompositeOperation='source-over';o.globalAlpha=1;o.clearRect(0,0,N,N);
 const L=(c,a,rot,z)=>{if(a<=.01)return;o.save();o.translate(N/2,N/2);o.rotate(rot);o.globalAlpha=a;const u=N*1.24*z;o.drawImage(DD_KHI,(c%2)*512,(c>>1)*512,512,512,-u/2,-u/2,u,u);o.restore()};
 const br=1+.025*Math.sin(t*1.3);
 for(const [c,a] of [[i,1-f*f],[i+1,f]]){L(c,a,t*.22,br);L(c,a*.55,t*.36+2.1,.72*br)}
 o.globalCompositeOperation='source-in';o.globalAlpha=1;ddTint(o,N/2,N/2,t*.13);o.fillRect(0,0,N,N);
 const D=2*R*k*1.0;g.save();g.globalCompositeOperation='lighter';g.drawImage(ddOne,x-D/2,y-D/2,D,D);
 // lõi trắng mờ để thấy khí sáng, không thành quả cầu đặc
 g.globalAlpha=.16+.1*(s/3)+w*.6;const u=D*1.24;g.translate(x,y);g.rotate(t*.22);g.drawImage(DD_KHI,(i%2)*512,(i>>1)*512,512,512,-u/2,-u/2,u,u);g.restore()}
const ddMc=mkC(672,378),ddMx=ddMc.getContext('2d');
// ánh sáng chạy dọc kinh mạch về đan điền; p 0..1 (1 = tới nơi)
function ddPulse(g,X,Y,Z,ps,a,rot){if(!DD_MACH.complete)return;const m=ddMx;m.globalCompositeOperation='source-over';m.clearRect(0,0,672,378);for(const p of ps){const r=370-p*250,q=m.createRadialGradient(336,189,Math.max(1,r-46),336,189,r+46);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.4,'rgba(255,255,255,1)');q.addColorStop(1,'rgba(255,255,255,0)');m.fillStyle=q;m.fillRect(0,0,672,378)}
 m.globalCompositeOperation='source-in';ddTint(m,336,189,rot);m.fillRect(0,0,672,378);m.globalCompositeOperation='destination-in';m.drawImage(DD_MACH,0,0,672,378);
 g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;for(let i=0;i<2;i++)g.drawImage(ddMc,X-672*Z,Y-378*Z,1344*Z,756*Z);g.restore()}
// ===== màn nội thị =====
const NTP=document.createElement('div');NTP.id='ntP';NTP.hidden=true;NTP.innerHTML='<canvas></canvas><div class="ntl"></div><div class="ntr"></div><div class="nts">Chạm để bỏ qua</div>';document.body.appendChild(NTP);
const ntCv=NTP.querySelector('canvas'),NT={q:null,on:null,g:null,raf:0},NT_T=4.8;
const ST_N={hp:'Sinh Lực',mp:'Linh Khí',atk:'Tấn Công',def:'Phòng Thủ',spd:'Tốc Độ',cr:'Tỷ Lệ CM',cd:'Sát Thương CM',soul:'Linh Hồn'};
const KY_D=['Khí loãng nhập thể, đan điền vừa có hơi ấm.','Khí tụ thành dòng, xoay quanh đan điền.','Khí dày như sương, cuộn không ngừng.','Khí đặc gần kín đan điền.','Đan điền đầy khí, không còn một kẽ hở. Bước sau là ngưng khí thành dịch.'];
const ddSt=()=>{const r={};for(const k in ST_N)r[k]=ST[k]||0;return r},ddDiff=(a,b)=>Object.keys(ST_N).filter(k=>Math.round(b[k]-a[k])>0).map(k=>[k,Math.round(b[k]-a[k])]);
const smo=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
function ntSize(){const w=innerWidth,h=innerHeight,d=Math.min(1.5,devicePixelRatio||1);if(ntCv.width!==Math.round(w*d)||ntCv.height!==Math.round(h*d)){ntCv.width=Math.round(w*d);ntCv.height=Math.round(h*d)}}
// o: {s0 mức trước, s1 mức sau, title, sub, st [[k,+]], view 1 = chỉ ngắm}
function ntOpen(o){NT.on=o;o.t=0;o.l=performance.now();o.ev=0;NTP.hidden=false;NTP.classList.remove('sh');NTP.classList.toggle('vw',!!o.view);
 NTP.querySelector('.ntl').innerHTML='<small>'+o.pre+'</small><b>'+o.title+'</b><p>'+o.sub+'</p>';
 NTP.querySelector('.ntr').innerHTML=(o.st||[]).map(([k,v],i)=>'<div style="transition-delay:'+i*.09+'s"><span>'+ST_N[k]+'</span><b>'+v+'</b></div>').join('');
 NTP.querySelector('.nts').textContent=o.view?'Chạm để đóng':'Chạm để bỏ qua';if(o.view)NTP.classList.add('sh');else SFX.play('absorb');cancelAnimationFrame(NT.raf);NT.raf=requestAnimationFrame(ntFrame)}
function ntClose(){const o=NT.on;NTP.hidden=true;NT.on=null;cancelAnimationFrame(NT.raf);if(o&&o.done)o.done()}
function ntFrame(now){const o=NT.on;if(!o)return;const dt=Math.min(.05,Math.max(0,(now-o.l)/1000));o.l=now;o.t+=dt;const t=o.t;ntSize();
 const g=ntCv.getContext('2d'),W=ntCv.width,H=ntCv.height,Z=Math.max(W/1344,H/756)*(o.view?1:1.06-.06*smo(t/3)),TT=o.T||NT_T,X=W/2,Y=H/2,R=DD_R*Z;
 g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle='#05080d';g.fillRect(0,0,W,H);
 if(DD_BG.complete)g.drawImage(DD_BG,X-672*Z,Y-378*Z,1344*Z,756*Z);
 if(o.hoa){ldCanh(g,X,Y,Z,R,o,dt);const fo=Math.max(1-smo(t/.45),smo((t-TT+.5)/.5));if(fo>0){g.globalAlpha=fo;g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalAlpha=1}if(t>TT-.5)NTP.classList.remove('sh');if(t>=TT){ntClose();return}NT.raf=requestAnimationFrame(ntFrame);return}
 g.save();g.beginPath();g.arc(X,Y,R*1.01,0,7);g.clip();
 if(o.view&&P.lv>LV_MAX){ldNgam(g,X,Y,R,t);g.restore();ddPulse(g,X,Y,Z,[(t*.2)%1],.28,t*.13)}
 else if(o.view){ddGas(g,X,Y,R,o.s1,t);g.restore();ddPulse(g,X,Y,Z,[(t*.28)%1,(t*.28+.5)%1],.5,t*.13)}
 else{ // 0,3–1,9 khí cuộn nhanh và co lại · 1,9 nở ra dày hơn
  const c=smo((t-.3)/1.6),e=smo((t-1.9)/1.1),k=(t<1.9?1-.52*c:.48+.52*e)*(o.k0===0?(t<1.9?0:e)||.001:1),s=o.s0+(o.s1-o.s0)*e,w=t<1.9?c*.7:.7*(1-e);o.rt=(o.rt||0)+dt*(1+7*(t<1.9?c:1-e));ddGas(g,X,Y,R,s,o.rt,k,w);
  if(t>1.85&&t<2.8){const q=(t-1.85)/.95;g.save();g.globalCompositeOperation='lighter';ddTint(g,X,Y,o.rt*.13);g.strokeStyle=g.fillStyle;for(const [lw,al] of [[34,.12],[20,.16],[9,.3],[3,.5]]){g.globalAlpha=(1-q)*al;g.lineWidth=Math.max(1,lw*Z);g.beginPath();g.arc(X,Y,R*(.42+.58*smo(q)),0,7);g.stroke()}g.restore()}
  g.restore();if(t<2.1)ddPulse(g,X,Y,Z,[smo((t-.2)/1.1),smo((t-.6)/1.1),smo((t-1)/1.1)],Math.min(1,t*2)*(1-smo((t-1.8)/.3)),t*.13);
  if(t>1.9&&o.ev<1){o.ev=1;SFX.play('ascend');NTP.classList.add('sh')}
  const fo=Math.max(1-smo(t/.45),smo((t-NT_T+.5)/.5));if(fo>0){g.globalAlpha=fo;g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalAlpha=1}
  if(t>NT_T-.5)NTP.classList.remove('sh');if(t>=NT_T){ntClose();return}}
 NT.raf=requestAnimationFrame(ntFrame)}
NTP.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const o=NT.on;if(o&&(o.view||o.t>.4))ntClose()});
function ddView(){if(!P.root||P.lv<1){toast('Cần đạt Luyện Khí Tầng 1 mới nội thị được');return}const f=ddFill(),i=P.peak?4:phaseIdx(P.lv);
 ntOpen({view:1,s1:ddMuc(f),pre:'Nội thị đan điền · '+(P.lv>LV_MAX?'Trúc Cơ':'Luyện Khí'),title:(P.peak?'Viên Mãn':phaseOf(P.lv)),sub:P.lv>LV_MAX?LD_D[P.peak?4:Math.min(3,P.lv-13)]+'<br><em>Linh dịch '+Math.round(ldCao()*100)+'% đan điền</em>':KY_D[i]+'<br><em>Linh khí đầy '+Math.floor(f*100)+'%</em>'})}
// ===== đột phá =====
breakthrough=function(){   // thay bản cũ: không còn vòng sáng lan ra ngoài
 const a=ddSt(),kp=P.lv<=LV_MAX&&(P.lv===1||(P.lv-1)%3===0);refreshStats();P.hp=ST.hp;P.mp=ST.mp;
 if(!NT.g)NT.g={a,t:0,n:0,kp:0};NT.g.n++;NT.g.t=0;
 if(kp){NT.g.kp=1;NT.q={from:NT.q?NT.q.from:P.lv-1,a:NT.q?NT.q.a:a,lv:P.lv}}};
{const _g=gainExp;gainExp=function(g){const p=P.peak,r=_g(g);if(P.peak&&!p&&!P.vmSeen&&P.lv<=LV_MAX){P.vmSeen=1;NT.q={from:NT.q?NT.q.from:P.lv,a:NT.q?NT.q.a:ddSt(),lv:P.lv,vm:1}}return r}}
let ddGl=0;   // nhịp sáng đan điền trong người
const ntBusy=()=>P.lock||P.ko>0||P.ks||P.hurt>0||P.atk>0||P.dash>0||FD.to||!NTP.hidden||(CTXB_=document.getElementById('ctxB'),CTXB_.classList.contains('off'))||!lcP.hidden||BOARS.some(b=>b.st!=='dead'&&b.st!=='idle'&&b.st!=='walk'&&b.st!=='rest'&&Math.hypot(b.x-P.x,b.y-P.y)<520);
let CTXB_=null;
function ddTick(dt){if(ddGl>0)ddGl-=dt;const G=NT.g;
 if(G){G.t+=dt;if(G.t>.12){NT.g=null;if(P.lv>0){ddGl=1.8;SFX.play(G.kp?'absorb':'ascend');floats.push({x:P.x,y:P.y-152,t:2.2,s:lvN(P.lv),c:'#ffe08a'});
  if(!G.kp)ddDiff(G.a,ddSt()).slice(0,5).forEach(([k,v],i)=>floats.push({x:P.x-92,y:P.y-112+i*19,t:2.4+i*.12,s:ST_N[k]+' +'+v,c:'#9ff0d8'}))}}}
 const q=NT.q;if(NT.on&&!NT.on.view)P.safe=Math.max(P.safe||0,.4);
 if(q&&started){if(P.lv<q.lv||P.lv<1){NT.q=null;return}q.w=(q.w||0)+dt;if(q.w>.9&&!ntBusy()){NT.q=null;const i=q.vm?4:phaseIdx(P.lv),b=ddSt();
  ntOpen({s0:q.from<1?0:q.vm?2.6:ddMuc(q.from/LV_MAX,phaseIdx(q.from)),k0:q.from<1?0:1,s1:q.vm?3:ddMuc(ddFill()),pre:q.vm?'Đan điền đầy khí · Luyện Khí':q.from<1?'Dẫn khí nhập thể':'Đột phá Luyện Khí Tầng '+P.lv,title:(q.vm?'Viên Mãn':phaseOf(P.lv)),sub:KY_D[i],st:ddDiff(q.a,b).map(([k,v])=>[k,'+'+v])})}}}
{const _m=updateMinimap;updateMinimap=function(dt){ddTick(dt);ddMini();_m(dt)}}
// nhịp sáng: vẽ trên người, gọn trong thân
{const _d=drawPickBar;drawPickBar=function(){_d();if(!(ddGl>0)||!P.root)return;const u=1-ddGl/1.8,a=Math.sin(Math.min(1,u)*Math.PI),x=P.x,y=P.y-46,el=P.root.el;
 el.forEach((k,i)=>{const w=t0*2+i/el.length*6.283;glow(hexRgb(ELI[k].c).toString(),x+Math.cos(w)*5,y+Math.sin(w)*3,24,24,a*.8/Math.sqrt(el.length))});glow('255,255,255',x,y,11,11,a*.7);
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const q=(u*2.2+i/14)%1,v=i*2.4,r=46*(1-q);ctx.globalAlpha=a*q*.9;ctx.fillStyle=ELI[el[i%el.length]].c;ctx.fillRect(x+Math.cos(v)*r-1.5,y+Math.sin(v)*r*1.15-1.5,3,3)}ctx.restore()}}
// ===== ô nhỏ trong bảng Linh Căn =====
{const _r=lcRender;lcRender=function(){_r();if(!P.root)return;const h=document.querySelector('#lcL .lcst');if(!h)return;const b=document.createElement('button');b.className='ddb';b.id='ddB';b.innerHTML='<canvas width="112" height="112"></canvas><span><b>Đan Điền</b><small>'+(P.lv<1?'Chưa có linh khí':(P.lv>LV_MAX?'Linh dịch '+Math.round(ldCao()*100):'Khí đầy '+Math.floor(ddFill()*100))+'% · '+(P.peak?'Viên Mãn':phaseOf(P.lv)))+'</small></span><i>Nội thị ›</i>';b.onclick=ddView;h.after(b);ddMini(1)}}
let ddMt=0;function ddMini(f){if(lcP.hidden&&!f)return;const n=performance.now();if(!f&&n-ddMt<60)return;ddMt=n;const c=document.querySelector('#ddB canvas');if(!c)return;const g=c.getContext('2d');g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,112,112);if(DD_BG.complete)g.drawImage(DD_BG,672-272,378-272,544,544,0,0,112,112);if(P.lv>LV_MAX)ldNgam(g,56,56,51,n/1000);else if(P.lv>0)ddGas(g,56,56,51,ddMuc(ddFill()),n/1000)}
