// Niệm phù: phù quăng ra phải niệm chú trước (thời gian tính ở phChant, phu.js).
// Dưới chân hiện vòng bát quái, trên đầu năm chữ 急急如律令 sáng dần theo tiến độ, đủ năm chữ thì tụ vào lá phù, từ đó cầm sẵn trong tay chờ quăng (phu-cam.js). Bấm Phóng để thôi niệm, bị đánh thì chú vỡ; cả hai đều không mất lá phù.
// Kèm theo: ghim thân yêu thú Trúc Cơ (chúng không ăn choáng thường) và yêu thú cao hơn lá phù một đại cảnh giới nhìn thấu Ảo Ảnh.
let PN_S=['急','急','如','律','令'],PN_C={dinh:['#ffe08a','255,216,110'],hoa:['#ffa868','255,140,70'],loi:['#d0b0ff','180,130,255']},PN_FX=[],PN_I={};
const pnCol=k=>PN_C[k]||PN_C.dinh,pnDang=()=>P.phc&&P.phc.nem&&!P.phc.quang?P.phc:null;   // lá phù đang niệm dở
// một chữ chú trên ấn tròn: chưa sáng thì mờ, sáng thì viền màu và phát quang
function pnGlyph(ch,c,on){const key=ch+c+on;if(PN_I[key])return PN_I[key];const o=mkC(112,112),g=o.getContext('2d'),D=(x,y,q)=>hzFill(g,ch,26+x,25+y,60,q);
 g.save();if(on){g.shadowColor=c;g.shadowBlur=16}g.fillStyle=on?'rgba(46,16,10,.9)':'rgba(16,14,18,.5)';g.beginPath();g.arc(56,56,37,0,7);g.fill();if(on)g.fill();g.restore();
 g.strokeStyle=c;g.globalAlpha=on?1:.4;g.lineWidth=on?4:2.5;g.beginPath();g.arc(56,56,37,0,7);g.stroke();g.globalAlpha=on?1:.4;
 if(on){g.save();g.shadowColor=c;g.shadowBlur=10;D(0,0,c);g.restore();D(.7,0,'#fff6dc');D(-.7,0,'#fff6dc')}else D(0,0,c);return PN_I[key]=o}
// vòng bát quái dưới chân: tô đậm nét để thu nhỏ vẫn rõ
function pnRing(c){const key='ring'+c;if(PN_I[key])return PN_I[key];const h=trHinh(3,c);if(!h)return null;const o=mkC(256,256),g=o.getContext('2d');g.fillStyle='rgba(20,10,8,.5)';g.beginPath();g.arc(128,128,112,0,7);g.fill();for(const [x,y] of [[-1,0],[1,0],[0,-1],[0,1],[0,0]])g.drawImage(h,x,y,256,256);return PN_I[key]=o}
const pnPos=i=>{const a=-Math.PI/2+(i-2)*.52;return [P.x+Math.cos(a)*98,P.y-66+Math.sin(a)*96]};
const pnHand=()=>{const v=V[cardDir(P.dir)];return [P.x+v[0]*30,P.y-88+v[1]*8]};
const pnG=(im,x,y,S,a,r=0)=>{if(a<=0)return;ctx.save();ctx.globalAlpha*=Math.min(1,a);ctx.translate(x,y);if(r)ctx.rotate(r);ctx.drawImage(im,-S/2,-S/2,S,S);ctx.restore()};
// chữ thứ i sáng được bao lâu (giây), âm = chưa sáng
const pnLit=(c,i)=>c.t-(i+.35)/5*Math.max(.2,c.C-.12);
function pnBreak(c){const col=pnCol(c.k)[0];for(let i=0;i<5;i++){if(pnLit(c,i)<0)continue;const [x,y]=pnPos(i);PN_FX.push({ch:PN_S[i],c:col,x,y,vx:(x-P.x)*1.6,vy:-60-Math.random()*60,r:0,w:(Math.random()-.5)*9,t:0})}SFX.play('shatter')}
{const _u=updatePills;updatePills=function(dt){_u(dt);
 for(let i=PN_FX.length-1;i>=0;i--){const e=PN_FX[i];e.t+=dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.vy+=420*dt;e.r+=e.w*dt;if(e.t>.7)PN_FX.splice(i,1)}
 const c=pnDang();if(!c)return;let n=0;while(n<5&&pnLit(c,n)>=0)n++;
 if(n>(c.n||0)){c.n=n;SFX.play('chu',n-1);const [x,y]=pnPos(n-1);spark(x,y,pnCol(c.k)[0],5,60,.5,10)}
 if(Math.random()<dt*26){const a=Math.random()*6.283;spark(P.x+Math.cos(a)*58,P.y+Math.sin(a)*34-4,pnCol(c.k)[0],1,14,.8,70)}}}
function pnVeDat(){const c=pnDang()||P.phg&&P.phg.t<.3&&P.phg;if(c){const k=Math.min(1,(c.C&&c!==P.phg?c.t:9)/.22),f=c===P.phg?1-c.t/.3:1,pr=c===P.phg?1:Math.min(1,c.t/Math.max(.1,c.C)),[col,rgb]=pnCol(c.k),R=74*(1-(1-k)**3)*(1+.05*(c.p-1)),im=pnRing(col);
  if(f>0){glow(rgb,P.x,P.y-4,R*1.5,R,.34*f*k);ctx.save();ctx.translate(P.x,P.y-3);ctx.scale(1,TR_EK);ctx.globalAlpha*=f;if(im){ctx.save();ctx.rotate(t0*1.5);ctx.drawImage(im,-R,-R,R*2,R*2);ctx.restore()}
   ctx.lineCap='round';ctx.strokeStyle='rgba(20,10,0,.5)';ctx.lineWidth=9;ctx.beginPath();ctx.arc(0,0,R*1.08,0,7);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=5.5;ctx.beginPath();ctx.arc(0,0,R*1.08,-Math.PI/2,-Math.PI/2+pr*6.283);ctx.stroke();ctx.restore()}}}
{const _g=drawKPGround;drawKPGround=function(){pnVeDat();_g()}}
function pnVeTop(){const c=pnDang();
 if(c){const col=pnCol(c.k)[0],u=Math.max(0,Math.min(1,(c.t-c.C+.12)/.24)),[hx,hy]=pnHand();for(let i=0;i<5;i++){const l=pnLit(c,i),[x,y]=pnPos(i),o=l>=0,S=o?74*(1+.5*Math.max(0,1-l*7))*(1-.6*u):60;pnG(pnGlyph(PN_S[i],col,o?1:0),x+(hx-x)*u*u,y+(hy-y)*u*u+(o?Math.sin(t0*5+i)*2:0),S,o?1-u*.3:Math.min(1,c.t*6))}
  if(u>0)glow(pnCol(c.k)[1],hx,hy,46*u,46*u,.8*u)}
 for(const e of PN_FX)pnG(pnGlyph(e.ch,e.c,1),e.x,e.y,66*(1-e.t*.5),1-e.t/.7,e.r)}
{const _t=drawFxTop;drawFxTop=function(){_t();pnVeTop()}}
// đang niệm mà bấm Phóng: thôi niệm rồi phóng ngay
const pnCut=()=>{const c=pnDang();if(!c||!started||paused||P.lock||FD.to||P.sp<dashCost())return;phuStop('Thôi niệm, thu phù lại');P.rec=0};
{const _d=dash;dash=function(a){pnCut();_d(a)}}
{const _g=dashGo;dashGo=function(a){pnCut();_g(a)}}
// ===== yêu thú Trúc Cơ: bị phù ghim thì đứng cứng (vẫn cháy, vẫn ăn đòn); đang tung tuyệt kỹ thì xong chiêu mới dính =====
{const _u=updateBoar;updateBoar=function(dt){const b=B;
 if(b.pin>0){if(!b.tc||b.st==='dead'||b.st==='ken')b.pin=0;else if(b.st!=='tk'){b.pin-=dt;tcBase(b,dt);if(b.st==='dead')return;if(!/^(chase|kbroke|petri|tkm)$/.test(b.st)){b.st='chase';b.jz=0;b.hid=0}b.cd=Math.max(b.cd||0,.35);b.tcCd=Math.max(b.tcCd||0,1.2);b.kb=0;b.stun=.1;return}}
 if(b.tc&&AO.t>0&&!AO.sw&&AO.p<2&&AO.T>1.5){if(!AO.see){AO.see=1;floats.push({x:b.x,y:b.y-130*(b.sc||1),t:1.3,s:'Nhìn thấu ảo ảnh!',c:'#ff9a8a'})}AO.sw=2;try{_u(dt)}finally{AO.sw=0}return}
 _u(dt)}}
