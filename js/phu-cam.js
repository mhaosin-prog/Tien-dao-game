// Cầm phù: niệm xong thì lá phù nằm sẵn trong tay, vẫn đi lại, đánh, phóng được; ngắm xong mới quăng, đổi ý thì thu lại.
//  · Chạm ô phù: niệm rồi giữ trong tay. Chạm lần nữa: quăng vào mục tiêu đang ngắm (con đang khóa hoặc đang đánh, không thì con gần nhất).
//  · Giữ hoặc kéo từ ô phù: ngắm. Kéo hướng nào phù nhắm hướng đó, gần yêu thú nào thì bám vào con đó, thả tay là quăng. Chưa niệm xong đã thả thì niệm xong tự quăng.
//  · Bấm ✕, hoặc kéo lên mép trên màn hình rồi thả: thu phù lại. Quăng ra rồi mới mất lá phù và Linh Khí.
//  · Mọi lá phù quăng xa như nhau (PH_R), hiện bằng vòng bát quái quanh người.
const PH_R=400,PH_DAN=50,PH_DZ=22,PH_KEO=100,PH_BAM={dinh:90,loi:62,hoa:50};   // tầm quăng · phù Định Thân chạm yêu thú cách bao xa thì dính · kéo quá bao nhiêu px mới tính là ngắm · kéo bao nhiêu px là tới mép tầm · lệch bao nhiêu thì vẫn bám
let PNA=null,PNQ=null;   // PNA: ngón tay đang ngắm · PNQ: cú quăng đang chờ (niệm chưa xong hoặc chưa rảnh tay)
const phKc=(x,y)=>Math.hypot(x-P.x,(y-P.y)/TR_EK),phCon=()=>FIGHT()?BOARS.filter(b=>b.st!=='dead'&&!b.gone&&!b.hid&&phKc(b.x,b.y)<=PH_R):[];
const phDang=()=>pnDang()||P.phg||null;   // lá phù đang niệm hoặc đang cầm
const phBan=()=>P.phc||P.lock||P.ko>0||P.hurt>0||P.ks||P.skill>0||P.atk>0||P.dash>0||P.rec>0||P.mine||P.pick||P.trA||FD.to;
// tự ngắm: con đang khóa / đang giao chiến còn trong tầm, không thì con gần nhất
function phTu(){const L=phCon(),t=TGT.b;if(t&&L.includes(t)&&(TGT.lock||TGT.t>0))return t;let m=null,d=1e9;for(const b of L){const q=phKc(b.x,b.y);if(q<d){d=q;m=b}}return m}
// đang nhắm vào đâu: {b con bị bám, x, y, tay: người chơi tự kéo}; null là không có gì trong tầm
function phNgam(){const g=phDang();if(!g)return null;
 if(PNQ){if(PNQ.b&&PNQ.b.st!=='dead'){PNQ.x=PNQ.b.x;PNQ.y=PNQ.b.y}return PNQ}
 const p=PNA;if(p&&p.on&&p.len>PH_DZ){
  // hướng trên màn hình đúng bằng hướng tay kéo. Ô phù nằm sát mép dưới nên kéo xuống có ít chỗ hơn: kéo tới mép màn hình là đủ tầm
  const c=p.dx/p.len,s=p.dy/p.len,cho=Math.min(s>0?(innerHeight-4-p.y)/s:1e9,c>0?(innerWidth-6-p.x)/c:c<0?(6-p.x)/c:1e9),m=Math.min(1,p.len/Math.max(30,Math.min(PH_KEO,cho))),mep=PH_R/Math.hypot(c,s/TR_EK),D=mep*m;
  let b=null,bs=PH_BAM[g.k];for(const q of phCon()){const dx=q.x-P.x,dy=q.y-P.y,doc=dx*c+dy*s;if(doc<0)continue;const w=Math.abs(dx*s-dy*c)+Math.abs(doc-D)*(g.k==='dinh'?.12:.22)-12*(q.sc||1)-(p.b===q?16:0);if(w<bs){bs=w;b=q}}
  p.b=b;const r=g.k==='dinh'?mep:Math.max(40,D);return b?{b,x:b.x,y:b.y,tay:1}:{b:null,x:P.x+c*r,y:P.y+s*r,tay:1}}
 const b=phTu();return b?{b,x:b.x,y:b.y}:null}
// niệm xong (hoặc bị đánh lúc đang vung tay): lá phù ở trong tay
function phCam(c){P.phc=null;P.rec=0;P.phg={k:c.k,q:c.q,p:c.p,s:c.s,id:c.id,slot:c.slot,cost:c.cost,C:c.C,t:c.quang?9:0};if(PNQ)PNQ.t=.9;
 if(!c.quang){const [hx,hy]=pnHand();SFX.play('absorb');spark(hx,hy,pnCol(c.k)[0],12,90,.6,20);if(!PNA&&!PNQ)phNhac()}}
let phNhacN=(()=>{try{return +localStorage.getItem('tt-cam')||0}catch(_){return 0}})();
function phNhac(){if(phNhacN>=3||!P.phg)return;phNhacN++;try{localStorage.setItem('tt-cam',phNhacN)}catch(_){}toast('Đang cầm '+PHD[P.phg.k].n+' · chạm để quăng vào mục tiêu · giữ rồi kéo để chọn hướng · ✕ để thu lại')}
// quăng tới t; chưa niệm xong hay chưa rảnh tay thì chờ
function phQuang(t){const g=P.phg;if(!g||phBan()){PNQ={b:t.b||null,x:t.x,y:t.y,tay:t.tay,t:.9};return}
 PNQ=null;let {b,x,y}=t;if(b&&b.st==='dead'){b=phTu();if(!b){toast('Mục tiêu đã chết, vẫn cầm phù trong tay');return}}if(b){x=b.x;y=b.y}
 if((P.mp||0)<g.cost){toast('Cần '+g.cost+' Linh Khí để kích hoạt phù');return}if(!invN(g.id)){phThu('');return}
 const d=phKc(x,y);if(d>PH_R){const k=PH_R/d;x=P.x+(x-P.x)*k;y=P.y+(y-P.y)*k;if(d>PH_R*1.15)b=null}   // mục tiêu vừa chạy khỏi tầm: phù bay tới mép tầm theo hướng đó
 setMed(0);P.phc=Object.assign({},g,{nem:1,quang:1,tg:{b:b||null,x,y},t:0,T:PH_NEM,rel:.18,done:0});P.phg=null;P.rec=PH_NEM;phFace({x,y})}
// thu phù lại: không mất lá phù, không mất Linh Khí
function phThu(s){const c=P.phc,g=phDang();if(PNA){PNA.off();PNA=null}PNQ=null;if(c&&c.nem&&!c.done){if(c.quang){P.phc=null}else phuStop('');P.rec=0}
 if(P.phg){P.phg=null;PH_CD.t=PH_CD.m=.5;const [hx,hy]=pnHand();spark(hx,hy,pnCol(g.k)[0],10,60,.5,60);SFX.play('fade')}if(s&&g)toast(s)}
// ===== ngón tay trên ô phù =====
function phPress(id,slot,el,e){if(PNA||!started||paused||P.phc&&P.phc.quang)return;let moi=0;const g=phDang();if(g&&g.id!==id){phThu('');PH_CD.t=0}   // cầm lá này mà bấm lá khác: đổi phù
 if(!phDang()){if(!usePhu(id))return;P.phc.slot=slot;moi=1}PNQ=null;
 const p=PNA={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0,len:0,on:0,huy:0,b:null,moi},bat=()=>{if(PNA!==p||p.on)return;p.on=1;kpCancelEl.textContent='✕ Kéo lên đây để thu phù';kpCancelEl.hidden=false};
 p.tm=setTimeout(bat,moi?380:200);
 const mv=ev=>{if(ev.pointerId!==p.id)return;p.dx=ev.clientX-p.x;p.dy=ev.clientY-p.y;p.len=Math.hypot(p.dx,p.dy);if(p.len>PH_DZ)bat();p.huy=p.on&&ev.clientY<innerHeight*.26?1:0;kpCancelEl.classList.toggle('on',!!p.huy)};
 const up=ev=>{if(ev.pointerId!==p.id)return;p.off();if(PNA!==p)return;const t=p.huy?null:phNgam();PNA=null;if(p.huy){phThu('Thu phù lại');return}if(!phDang())return;
  if(!p.on&&p.moi)return;   // chạm nhanh: niệm xong thì cầm trong tay
  if(!t){toast('Không có yêu thú trong tầm · giữ ô phù rồi kéo để quăng theo hướng');return}phQuang(t)};
 const cc=ev=>{if(ev.pointerId!==p.id)return;p.off();if(PNA===p)PNA=null};
 p.off=()=>{clearTimeout(p.tm);removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',cc);kpCancelEl.hidden=true;kpCancelEl.classList.remove('on');kpCancelEl.textContent=KP_HUY};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',cc)}
const KP_HUY=kpCancelEl.textContent;
addEventListener('blur',()=>{if(PNA){PNA.off();PNA=null}});
// bàn phím: 1, 2 niệm rồi quăng · X thu lại
addEventListener('keydown',e=>{if(e.repeat||!started||paused||e.target.closest&&e.target.closest('input,textarea'))return;if(e.key==='x'||e.key==='X'){if(phDang())phThu('Thu phù lại');return}
 const i=e.key==='1'?0:e.key==='2'?1:-1,id=i<0?null:P.qs[i];if(!id||!invN(id)||!ITEMS[id].phu||!PH_THROW[ITEMS[id].phu.k])return;const g=phDang();if(g&&g.id===id){const t=phNgam();if(t)phQuang(t);else toast('Không có yêu thú trong tầm')}else{if(g){phThu('');PH_CD.t=0}if(usePhu(id))P.phc.slot=i}});
// ===== nút ✕ cạnh ô phù; phù lấy thẳng từ nhẫn (không nằm trong ô nhanh) thì có thêm nút quăng =====
const phBox=document.createElement('div');phBox.id='phGiu';phBox.hidden=true;phBox.innerHTML='<button id="pcQ" class="qsb giu" aria-label="Quăng phù"><img alt=""></button><button id="pcX" aria-label="Thu phù lại">✕</button>';document.body.appendChild(phBox);
const phQb=phBox.querySelector('#pcQ');
phQb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const g=phDang();if(g)phPress(g.id,-1,phQb,e)});
phBox.querySelector('#pcX').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();phThu('Thu phù lại')});
let phUiT=0;
function phUi(dt){const g=phDang(),i=g?P.qs.indexOf(g.id):-1,h=!g||!!(PNA&&PNA.on);phUiT-=dt;if(phBox.hidden!==h){phBox.hidden=h;phUiT=0}
 qsBox.querySelectorAll('.qsb').forEach((b,n)=>{setCls(b,'giu',!!g&&n===i);setCls(b,'ngam',!!g&&n===i&&!!(PNA&&PNA.on))});if(h||phUiT>0)return;phUiT=.2;
 phQb.hidden=i>=0;if(i<0){const s=phIcoU(g.k),im=phQb.querySelector('img');if(im.src!==s)im.src=s}
 const r=qsBox.querySelectorAll('.qsb')[Math.max(0,i)].getBoundingClientRect();phBox.style.left=Math.round(i<0?r.left:r.left+r.width/2-17)+'px';phBox.style.bottom=Math.round(innerHeight-r.top+7)+'px'}
{const _u=updatePills;updatePills=function(dt){_u(dt);const g=P.phg;
 if(g){g.t+=dt;if(!started||!invN(g.id))phThu('');else if(P.ko>0)phThu('Gục ngã, phù thu về nhẫn');else if(P.med)phThu('Ngồi thiền, thu phù lại');else if(phuUnder())phThu('Độn thổ, thu phù lại');else if(!FIGHT()&&!FD.to)phThu('Rời chiến trường, thu phù lại');
  else if(PNQ){if(!phBan())phQuang(PNQ);else if((PNQ.t-=dt)<0)PNQ=null}}
 if((PNA||PNQ)&&!phDang()){if(PNA){PNA.off();PNA=null}PNQ=null}
 if((PNA&&PNA.on||PNQ)&&!P.moving&&!P.ks&&P.atk<=0&&P.dash<=0){const t=phNgam();if(t)phFace(t)}phUi(dt)}}
// ===== hình vẽ =====
// đứng yên thì giơ phù trước mặt, đang ngắm thì giơ cao; đi, chạy, đánh thì lá phù lơ lửng bên tay
const PH_TAY={niem:[[[1,-78],[1,-79],[-28,-123],[-28,-121]],[[31,-92],[30,-92],[32,-118],[33,-119]],[[36,-87],[33,-84],[-19,-123],[-21,-123]]],di:{down:[30,-66],up:[32,-84],left:[-34,-76],right:[34,-76]}};
const phDung=()=>!!P.phg&&!(P.moving||P.med||P.lock||P.hurt>0||P.ko>0||P.atk>0||P.rec>0||P.dash>0||P.skill>0||P.blood>0),phKh=()=>PNA&&PNA.on||PNQ?3:Math.floor(P.phg.t*2)%2;
{const _k=kpSprite;kpSprite=function(){const S=_k();return S||!phDung()?S:[PX_IMG.niem,330,330,phKh()]}}
function phTay(){const d=cardDir(P.dir);if(phDung()&&!P.mine&&!P.pick&&!P.trA&&!P.ks){const q=PH_TAY.niem[d==='down'?0:d==='up'?1:2][phKh()];return [P.x+q[0]*(d==='left'?-1:1),P.y+q[1],1]}const q=PH_TAY.di[d];return [P.x+q[0],P.y+q[1]+Math.sin(t0*4)*3,0]}
// vòng tầm quăng: hai vòng mảnh kẹp tám quẻ bát quái xoay chậm
const PH_QUE=[7,3,5,1,6,2,4,0];
function phVong(col,rgb,al){ctx.save();ctx.translate(P.x,P.y-2);ctx.scale(1,TR_EK);const G=ctx.createRadialGradient(0,0,PH_R*.5,0,0,PH_R);G.addColorStop(0,'rgba('+rgb+',0)');G.addColorStop(1,'rgba('+rgb+','+.2*al+')');ctx.fillStyle=G;ctx.beginPath();ctx.arc(0,0,PH_R,0,7);ctx.fill();
 ctx.globalAlpha*=al;ctx.strokeStyle='rgba(20,10,4,.45)';ctx.lineWidth=7;ctx.beginPath();ctx.arc(0,0,PH_R,0,7);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=3.5;ctx.beginPath();ctx.arc(0,0,PH_R,0,7);ctx.stroke();ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,PH_R-34,0,7);ctx.stroke();
 ctx.rotate(t0*.14);ctx.lineWidth=4;ctx.lineCap='butt';ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,c=Math.cos(a),s=Math.sin(a);for(let j=0;j<3;j++){const r=PH_R-10-j*7,L=(u,v)=>{ctx.moveTo(c*r-s*u,s*r+c*u);ctx.lineTo(c*r-s*v,s*r+c*v)};if(PH_QUE[i]>>j&1)L(-17,17);else{L(-17,-4);L(4,17)}}}ctx.stroke();ctx.restore()}
const phChan=(x,y,r,k,col,w,q)=>{ctx.strokeStyle='rgba(20,10,4,.5)';ctx.lineWidth=w+3;ctx.beginPath();ctx.ellipse(x,y,r,r*k,0,0,7);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.setLineDash([r*.5,r*.285]);ctx.lineDashOffset=t0*(q||40);ctx.beginPath();ctx.ellipse(x,y,r,r*k,0,0,7);ctx.stroke();ctx.setLineDash([])};
// chỗ phù sẽ rơi: Hỏa Phù hiện vùng nổ, Lôi Phù hiện từng con sẽ bị sét đánh, Định Thân hiện con sẽ dính hoặc đường bay
function phDich(t,g,col,rgb,dam){ctx.save();ctx.globalAlpha*=dam?1:.7;const K=phBig(g.p),chan=(b,w)=>phChan(b.x,b.y-2,(b.boss?95:44*(b.sc||1)),.36,col,w,b===t.b?50:-50);
 if(g.k==='hoa'&&dam){const R=PH_NO.hoa*K,x=t.x,y=t.y;ctx.save();ctx.translate(x,y);ctx.scale(1,1/1.3);const G=ctx.createRadialGradient(0,0,R*.15,0,0,R);G.addColorStop(0,'rgba('+rgb+',.42)');G.addColorStop(.8,'rgba('+rgb+',.2)');G.addColorStop(1,'rgba('+rgb+',.34)');ctx.fillStyle=G;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.fill();ctx.restore();phChan(x,y,R,1/1.3,col,3.5,60)}
 else if(g.k==='loi'&&dam){const L=phLoiCon(t.x,t.y,g.p,t.b);for(const b of L)if(b!==t.b)chan(b,3);if(!t.b)phChan(t.x,t.y,54,TR_EK,col,4)}
 else if(!t.b){const a=Math.atan2(t.y-P.y,t.x-P.x),L=Math.hypot(t.x-P.x,t.y-P.y);ctx.save();ctx.translate(P.x,P.y-4);ctx.rotate(a);const G=ctx.createLinearGradient(30,0,L,0);G.addColorStop(0,'rgba('+rgb+',0)');G.addColorStop(1,'rgba('+rgb+',.5)');ctx.fillStyle=G;ctx.fillRect(30,-24,L-52,48);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(L+8,0);ctx.lineTo(L-24,-32);ctx.lineTo(L-14,0);ctx.lineTo(L-24,32);ctx.closePath();ctx.fill();ctx.restore()}
 if(t.b&&t.b.st!=='dead')chan(t.b,dam?5:3.5);ctx.restore()}
{const _g=drawKPGround;drawKPGround=function(){const g=phDang();if(g&&started&&FIGHT()){const ng=PNA&&PNA.on,huy=ng&&PNA.huy,[c,r]=pnCol(g.k),t=phNgam();phVong(huy?'#ff6a5a':c,huy?'255,90,80':r,ng||PNQ?1:.55);if(t&&!huy)phDich(t,g,c,r,ng||PNQ)}_g()}}
{const _t=drawFxTop;drawFxTop=function(){_t();const g=phDang();if(!g||!started)return;const [col,rgb]=pnCol(g.k),t=phNgam(),ng=PNA&&PNA.on,huy=ng&&PNA.huy;
 if(P.phg&&!phuHide()&&P.ko<=0){const [x,y,san]=phTay(),K=1+.12*(g.p-1),b=.5+.5*Math.sin(t0*6);glow(rgb,x,y,(46+8*b)*K,(46+8*b)*K,san?.6:.5);   // lá phù trong tay
  if(!san){const im=PH_STK[g.k];if(im){const w=17*K,h=w/PH_AR;ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t0*3)*.12+(P.dir==='left'?-.12:.12));ctx.drawImage(im,-w/2,-h/2,w,h);ctx.restore()}}
  ctx.save();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.globalAlpha*=.75;ctx.beginPath();ctx.ellipse(x,y,25*K,9*K,-.35,t0*4,t0*4+4.2);ctx.stroke();ctx.restore();if(Math.random()<.22)spark(x+(Math.random()-.5)*20,y+8,col,1,16,.6,40)}
 if(!t||huy)return;const [hx,hy]=P.phg?phTay():pnHand(),b=t.b,ty=b?b.y-(b.h||0)-BSH*(b.sc||1)*.6:t.y;
 if(ng||PNQ){ctx.save();ctx.lineCap='round';const q=()=>{ctx.beginPath();ctx.moveTo(hx,hy);ctx.quadraticCurveTo((hx+t.x)/2,Math.min(hy,ty)-34,t.x,ty);ctx.stroke()};ctx.setLineDash([3,13]);ctx.lineDashOffset=-t0*80;ctx.strokeStyle='rgba(20,10,4,.55)';ctx.lineWidth=9;q();ctx.strokeStyle=col;ctx.lineWidth=5.5;q();ctx.restore()}
 if(b&&b.st!=='dead'){const s=(b.sc||1)*(b.boss?1.6:1),y=b.y-(b.h||0)-BSH*s-58+Math.sin(t0*5)*4;pnG(pnGlyph(PHD[g.k].c,col,1),b.x,y,ng||PNQ?64:50,ng||PNQ?1:.85)}}}   // ấn phù trên đầu mục tiêu
