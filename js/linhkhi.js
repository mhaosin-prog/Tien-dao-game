// Linh khí thiên địa: (1) vào vùng nào hiện linh khí mỗi giây và lời đánh giá, (2) hạt linh khí chín màu trôi nổi khắp nơi.
// Ngũ Hành nhiều, Lôi / Băng / Quang / Ám lẻ tẻ. Map càng nhiều linh khí càng nhiều hạt; tư chất càng cao càng cảm nhận được nhiều.
const QI_W={kim:1,moc:1,thuy:1,hoa:1,tho:1,loi:.12,bang:.12,quang:.12,am:.12};
const QI_SEE={hoang:.65,huyen:1,dia:1.5,thien:2.2,hoanmy:2.8};
const QIP=[],QIB={t:0,q:0,sc:''};let qiSpr=null;
const qiRate=q=>q>=5?['Linh khí dồi dào · rất hợp bế quan','#8dffb8']:q>=3?['Linh khí khá · hợp tu luyện','#bfe8ff']:['Linh khí loãng · tu luyện chậm','#ffd9a0'];
function qiSprites(){qiSpr={};for(const e of ELEMS){const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),q=g.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,e.c+'cc');q.addColorStop(.4,e.c+'66');q.addColorStop(1,e.c+'00');g.fillStyle=q;g.fillRect(0,0,32,32);
 g.fillStyle=e.k==='am'?'#1a0a2a':'#ffffff';g.fillRect(14,14,4,4);g.fillStyle=e.c;g.fillRect(13,15,1,2);g.fillRect(18,15,1,2);g.fillRect(15,13,2,1);g.fillRect(15,18,2,1);qiSpr[e.k]=c}}
const QI_SUM=Object.values(QI_W).reduce((s,v)=>s+v,0);
const qiPick=()=>{let r=Math.random()*QI_SUM;for(const k in QI_W){r-=QI_W[k];if(r<0)return k}return 'kim'};
const qiCount=()=>Math.round(Math.min(130,13*zoneQi()*(P.root?QI_SEE[P.root.tier]||1:.3))*[.4,.75,1][gfxFx()]);
function qiNew(p,any){p.k=qiPick();p.x=VIEW.x0+Math.random()*(VIEW.x1-VIEW.x0);p.y=any?VIEW.y0+Math.random()*(VIEW.y1-VIEW.y0):VIEW.y1+10;p.v=7+Math.random()*13;p.w=Math.random()*6.28;p.s=17+Math.random()*15;p.t=any?Math.random()*6:0;p.L=6+Math.random()*7;return p}
// Hấp thu linh khí khi ngồi thiền: hạt bay tới đan điền có tỉ lệ hấp thu = % cảm ứng thuộc tính đó, hụt thì tan mất.
// Quỹ thưởng tích đều theo thời gian (15% tốc độ tu luyện) nên máy để đồ hoạ thấp (ít hạt) vẫn nhận như nhau.
const QI_BON=.15;let qiBank=0;
function qiEat(k){const g=qiBank;qiBank=0;if(Math.random()*100>=rootPc(k))return;if(g>0&&!P.peak)gainExp(g);spark(P.x,P.y-60,ELI[k].c,4,40,.5,14)}
function qiTick(dt){
 if(P.med&&P.root&&started){const r=cultRate()*cultMul()*QI_BON;qiBank=Math.min(r*8,qiBank+r*dt)}else qiBank=0;
 if(QIB.t>0&&!toastOn())QIB.t-=dt;if(!started)return;const q=zoneQi();if((scene!==QIB.sc||q!==QIB.q)&&!P.lock){QIB.sc=scene;QIB.q=q;QIB.t=5}
 const N=qiCount();while(QIP.length<N)QIP.push(qiNew({},1));if(QIP.length>N)QIP.length=N;
 const W=VIEW.x1-VIEW.x0,H=VIEW.y1-VIEW.y0;
 for(const p of QIP){p.t+=dt;p.y-=p.v*dt;p.x+=Math.sin(p.t*.9+p.w)*9*dt;
  if(P.med&&P.root&&P.root.el.includes(p.k)){const dx=P.x-p.x,dy=P.y-60-p.y,d=Math.hypot(dx,dy)||1;if(d<260){const u=(1-d/260)*120+20;p.x+=dx/d*u*dt;p.y+=dy/d*u*dt;if(d<16){qiEat(p.k);qiNew(p,1);p.t=0;continue}}}   // ngồi thiền: linh khí hợp thuộc tính tụ về đan điền
  if(p.t>p.L){qiNew(p,1);p.t=0;continue}
  if(p.x<VIEW.x0-20)p.x+=W+40;else if(p.x>VIEW.x1+20)p.x-=W+40;if(p.y<VIEW.y0-20)p.y+=H+40;else if(p.y>VIEW.y1+20)p.y-=H+40}
}
{const _u=updatePills;updatePills=function(dt){_u(dt);qiTick(dt)}}
{const _t=drawFxTop;drawFxTop=function(){_t();if(!QIP.length)return;if(!qiSpr)qiSprites();ctx.save();
 for(const p of QIP){const a=Math.min(1,p.t*1.2,(p.L-p.t)*1.2)*(.62+.38*Math.sin(p.t*2.6+p.w));if(a<=.03)continue;ctx.globalAlpha=a;ctx.drawImage(qiSpr[p.k],p.x-p.s/2,p.y-p.s/2,p.s,p.s)}ctx.restore()}}
function drawQiInfo(y0=84){if(!ggP.hidden||QIB.t<=0||FD.to||P.phc||P.phg)return;const a=Math.min(1,QIB.t,(5-QIB.t)*2),[s,c]=qiRate(QIB.q),l1='✦ Linh khí '+String(QIB.q).replace('.',',')+' / giây',l2=P.root?'ạn hấp thu '+fmtN(cultRate()*(typeof cultMul==='function'?cultMul():1))+' tu vi / giây':'';
 // nằm giữa hai lệnh bài (và biểu tượng đan) với nút ngữ cảnh bên phải. Không vừa thì xếp thành ba dòng hẹp, vẫn không vừa mới xuống hàng dưới
 const r=CTX_R(),A=gdTrai()+6,Z=r.width?r.left-12:VW-176,F=['bold 13px system-ui','12px system-ui'],rong=L=>Math.max(...L.map(([t,k])=>(ctx.font=F[k],ctx.measureText(t).width)))+30;
 ctx.save();ctx.globalAlpha=Math.max(0,a);ctx.textAlign='center';let L=[[l1+(l2?' · b'+l2:''),0],[s,1]],w=rong(L),y=y0;
 if(w>Z-A&&l2){L=[[l1,0],['B'+l2,0],[s,1]];w=rong(L)}
 let x=Math.max(A+w/2,Math.min(VW/2,Z-w/2));if(w>Z-A){y=Math.max(142,y0);x=r.width&&r.bottom>y-6?Math.max(w/2+8,Math.min(VW/2,Z-w/2)):VW/2}
 gdBang(x-w/2,y,w,L.length*17+6);L.forEach(([t,k],i)=>{ctx.font=F[k];ctx.fillStyle=k?'#e6f2ef':c;ctx.fillText(t,x,y+16+i*17)});ctx.restore()}
let ctxRt=0,ctxRc={width:0};function CTX_R(){if(t0-ctxRt>.2||t0<ctxRt){ctxRt=t0;ctxRc=document.getElementById('ctxB').getBoundingClientRect()}return ctxRc}
