// LINH KHÍ: bậc trên của Pháp Khí, dành cho Trúc Cơ. Thăng từ chính món cũ, giữ nguyên ô ấn và đạo văn. Khác về chất: đạo văn hoá hình, đòn mang linh uy xuyên giáp, và mỗi món có thêm một bản lĩnh mới.
//  Ấn · Trấn Vực Ấn: giáng xong đất thành trấn vực 5 giây, đạo văn trồi lên đánh mỗi giây, kẻ bên trong bị đè chậm một nửa.
//  Chuông · Luyện Hồn Lao: hút kẻ địch quanh chỗ úp, chuông đi theo chủ kéo cả tù nhân; tiếng ngân càng lâu càng đau và chấn cả bên ngoài.
//  Gương · Vạn Tượng Kính: tích lại sát thương đã chịu, đủ ngưỡng hoặc khi thu gương thì phóng trả tất cả ra xung quanh.
//  Hồ Lô · Thôn Thiên Hồ: rót linh khí xong thì linh long bay ra đánh địch, rót càng nhiều càng đau; yêu thú chết gần đó bị hút vào bình.
const LK_UY=.3,VUC_T=5,VUC_M=.08,VUC_CH=.5,CH_HUT=250,CH_THEO=150,CH_LUYEN=.2,CH_LMAX=1,CH_CHAN=.5,CH_CR=280,GU_NG=.3,GU_R=340,HL_RONG=[0,6,7,8.5,11],HL_AN=.05,LK_VAN=12;
const LK_LIEU={an:{'huyen-thiet':10,'yeu-dan-2':3,'ban-son-cot':4},chuong:{'huyen-thiet':10,'yeu-dan-2':3,'tu-dien-giac':3},guong:{'huyen-thiet':8,'yeu-dan-2':3,'thanh-phong-ngoc':1},holo:{'huyen-thiet':6,'yeu-dan-2':3,'huyet-tinh':2}};
const lkEl=()=>{const it=pbMon();return it&&pkChinh(it.gear)||''},lkO=(k,el)=>hgI(k,el);
// linh uy: đòn của Linh Khí bỏ qua 30% Phòng Thủ
{const _=voidDef;voidDef=function(D){const it=PBV&&pbMon();return _(it&&it.gear.lb?D*(1-LK_UY):D)}}
// ----- ấn -----
function lkVuc(S,R,mul){LKV=LKV.filter(e=>e.k!=='vuc');LKV.push({k:'vuc',x:S.x,y:S.y,R,ph:S.ph,el:lkEl(),t:0,n:1,mul:mul*VUC_M,g:[]});if(!SG)SFX.play('voidBurst')}
function lkVucDanh(e){const L=pbQuanh(e.x,e.y,e.R);for(const b of L)pbDanh(b,e.mul,{kb:0,stun:0});e.g=[];for(const b of L.slice(0,4))e.g.push([b.x,b.y+6,0,1]);const n=tuNhe()?3:6;for(let i=0;i<n;i++){const a=i/n*TAU+e.n*1.3,r=e.R*(.35+.45*((i*.618+e.n*.37)%1));e.g.push([e.x+Math.cos(a)*r,e.y+Math.sin(a)*r/1.32,.05+i*.045,.72])}
 e.g.sort((a,b)=>a[1]-b[1]);e.tg=e.t;SFX.play('crack',.6);shake(3,.16)}
// ----- chuông -----
function lkChuong(S,dt){if(S.st==='bay'){if(SG)return;for(const b of pbQuanh(S.x,S.y,CH_HUT))if(!b.boss&&!b.ng){const D=Math.hypot(b.x-S.x,b.y-S.y);if(D>12){const v=Math.min(D,900*dt),x=b.x,y=b.y;b.x+=(S.x-b.x)/D*v;b.y+=(S.y-b.y)/D*v;resolve(b,x,y,1)}}return}
 if(S.st!=='nhot')return;const dx=P.x-S.x,dy=P.y-S.y,D=Math.hypot(dx,dy);if(D<=CH_THEO||P.ko>0)return;const v=Math.min(D-CH_THEO,420*dt),x=S.x,y=S.y,o={x:x+dx/D*v,y:y+dy/D*v};if(!SG)resolve(o,x,y,1);S.x=o.x;S.y=o.y;S.keo=t0;for(const b of S.L){b.x+=o.x-x;b.y+=o.y-y}
 if((S.bui=(S.bui||0)-dt)<=0){S.bui=.12;dust(S.x,S.y+10,3,0,0,70,1)}}
function lkNgan(S){S.luyen=Math.min(CH_LMAX,(S.luyen||0)+CH_LUYEN);if(!SG)for(const b of pbQuanh(S.x,S.y,CH_CR))if(!S.L.includes(b)&&!S.ng.includes(b))pbDanh(b,LB_BANG.get(CH_NGAN)[S.ph]*CH_CHAN,{kb:26,stun:.2});LKV.push({k:'chan',x:S.x,y:S.y,el:lkEl(),t:0,T:.55})}
// ----- gương -----
function lkKho(S,m){S.kho=Math.min(ST.hp,(S.kho||0)+m);if(S.kho>=ST.hp*GU_NG)lkKinh(S)}
function lkKinh(S){const K=S.kho||0;S.kho=0;if(!(K>ST.hp*.01))return;LKV.push({k:'kinh',x:P.x,y:P.y,ph:S.ph,el:lkEl(),t:0,T:.75});if(SG)return;SFX.play('voidBurst');SFX.play('shatter');shake(9,.4);hitStop(.05);floats.push({x:P.x,y:P.y-190,t:1.4,s:'Vạn tượng quy nhất!',c:PB_MAU[S.ph],big:1});
 const pb=B;for(const b of pbQuanh(P.x,P.y,GU_R)){if(b.ng)continue;B=b;PBV=1;try{hitBoar(Math.max(1,Math.round(K)),{raw:1,kb:44,heavy:true,stun:.35})}finally{PBV=0;B=pb}}
 const D=S.D;if(D&&!D.xong&&D.b&&Math.hypot(D.b.x-P.x,D.b.y-P.y)<GU_R)guiD(D,'r',soR(K))}
// ----- hồ lô -----
function lkRong(S){if(!(S.nhan>.02))return;const g=pbNham(520),b=g.b||(SG&&BOARS[0]);if(!b)return;const a=-Math.PI/2;LKV.push({k:'rong',b,t:0,el:lkEl()||'thuy',mul:S.nhan*HL_RONG[S.ph],r:{x:P.x+40,y:P.y-20,a,v:[[P.x+40,P.y-20]],lat:1}});SFX.play('absorb');SFX.play('voidOpen')}
{const _=spawnDrops;spawnDrops=function(x,y,L,boss,wolf){const b=B;_(x,y,L,boss,wolf);if(SG||!b||b.fake)return;const it=pbMon(),g=it&&it.gear;if(!g||g.p!=='holo'||!g.lb||!g.o||Math.hypot(x-P.x,y-P.y)>460)return;g.lk=Math.min(LB_BANG.get(HL_SUC)[vPh(g)],(g.lk||0)+HL_AN*(b.boss?6:b.tc?2:1));LKV.push({k:'hut',x,y:y-40,t:0,T:.9});SFX.play('absorb',.6)}}
// ===== mỗi khung =====
function lkTick(dt){for(const e of LKV){e.t+=dt;
  if(e.k==='vuc'){for(const b of pbQuanh(e.x,e.y,e.R)){b.slow=Math.max(b.slow||0,.3);b.slowK=VUC_CH}if(e.n<=VUC_T&&e.t>=e.n){lkVucDanh(e);e.n++}if(e.t>VUC_T+.7||P.ko>0)e.het=1}
  else if(e.k==='rong'){const r=e.r,b=e.b;if(e.no){if(e.t-e.no>.5)e.het=1;continue}if(e.t>3||!BOARS.includes(b)){e.het=1;continue}
   const w=Math.atan2(b.y-r.y,b.x-r.x);let q=Math.atan2(Math.sin(w-r.a),Math.cos(w-r.a));const D=Math.hypot(b.x-r.x,b.y-r.y),lai=(e.t<.3?4:D<170?13:8)*dt;r.a+=Math.max(-lai,Math.min(lai,q))+Math.sin(e.t*10)*1.6*dt;const v=(e.t<.3?420:D<170?640:880)*dt;r.x+=Math.cos(r.a)*v;r.y+=Math.sin(r.a)*v*.86;const L=r.v[0];if(Math.hypot(L[0]-r.x,L[1]-r.y)>9)r.v.unshift([r.x,r.y]);if(r.v.length>70)r.v.length=70;
   if(D<60||e.t>2.6){e.no=e.t;e.nx=b.x;e.ny=b.y;for(const o of pbQuanh(b.x,b.y,120))pbDanh(o,e.mul*(o===b?1:.6),{heavy:true,kb:34,stun:.45});hitStop(.05);shake(9,.3);SFX.play('hitH');SFX.play('voidBurst');kpWave(b.x,b.y-20,210,VAN_SAC[e.el],{lw:11});tcCrk(b.x,b.y,90,5)}}
  else if(e.t>e.T)e.het=1}
 LKV=LKV.filter(e=>!e.het)}
// ===== vẽ =====
const lkNut=el=>pkAnh('assets/fx/ac-nut-'+(el||'quang')+'.webp');
// phần nằm trên đất
function lkVeDat(){for(const e of LKV){
  if(e.k==='vuc'){const A=Math.min(1,e.t*4,(VUC_T+.7-e.t)*1.6),z=Math.min(1,.4+e.t*2.4),R=e.R*z,c=VAN_SAC[e.el]||PB_MAU[e.ph];ctx.save();ctx.translate(e.x,e.y);ctx.scale(1,1/1.32);const G=ctx.createRadialGradient(0,0,R*.2,0,0,R*1.05);G.addColorStop(0,'rgba(10,6,16,.1)');G.addColorStop(.8,'rgba(10,6,16,.4)');G.addColorStop(1,'rgba(10,6,16,0)');ctx.globalAlpha=A;ctx.fillStyle=G;ctx.beginPath();ctx.arc(0,0,R*1.05,0,7);ctx.fill();ctx.restore();
   pbI(lkNut(e.el),0,1,1,e.x,e.y,R*2.24,A);pbVong(e.x,e.y,R*.72,R*.72/1.32,c,A*.9,24+R*.04,14,.55);const u=(e.t%1);pbVong(e.x,e.y,R*(1-.6*u),R*(1-.6*u)/1.32,'#fff6d8',A*.55*Math.sin(u*Math.PI),20,12,-.6)}
  else if(e.k==='chan'){const u=e.t/e.T;pbI(lkNut(e.el),0,1,1,e.x,e.y,CH_CR*2*(.35+.65*u),(1-u)*1.1)}
  else if(e.k==='kinh'){const u=e.t/e.T;pbI(lkNut(e.el),0,1,1,e.x,e.y,GU_R*2*(.2+.8*Math.min(1,u*1.6)),(1-u)*1.2)}
  else if(e.k==='rong'&&e.no)pbI(hgI('long-du',e.el),3,4,1,e.nx,e.ny-4,300,1-(e.t-e.no)/.5)}}
// phần đứng, xếp lớp theo độ sâu
function lkVat(o,ve){for(const e of LKV){
  if(e.k==='vuc'){const im=hgI('bang-son',e.el),dt=e.t-(e.tg===undefined?9e9:e.tg);if(e.t<1)o.push({y:e.y+12,f:()=>ve(()=>{const u=e.t,z=e.R*1.75*(1-(1-Math.min(1,u*4))**3);pbI(im,1,4,1,e.x,e.y+e.R*.2-z*.42,z,u<.55?1:(1-u)/.45)})});
   if(dt>=0&&dt<.75)for(const [x,y,tr,s] of e.g){const u=(dt-tr)/.6;if(u<=0||u>=1)continue;o.push({y,f:()=>ve(()=>{const k=Math.min(1,u*5),w=150*s;ctx.save();ctx.beginPath();ctx.rect(x-w,y-w*1.2,w*2,w*1.2+8);ctx.clip();pbI(im,s===1?1:2,4,1,x,y-w*.4+(1-k)*w*.7,w,u<.6?1:(1-u)/.4);ctx.restore()})})}}
  else if(e.k==='rong')o.push({y:Math.max(e.r.y,P.y)+30,f:()=>ve(()=>{if(!e.no)rongVe({t:e.t,cuoi:0},e.r,e.el,Math.min(1,e.t*6),190,560);else{const u=(e.t-e.no)/.5;pbI(hgI('bang-son',e.el),1,4,1,e.nx,e.ny-90,270*(.7+.4*u),1.3-u*1.3)}})});
  else if(e.k==='kinh')o.push({y:P.y+60,f:()=>ve(()=>{const u=e.t/e.T,mh=PF('manh'),c=e.ph;pbI(LKI('guong',c),0,1,1,e.x,e.y-110,230+320*u,(1-u)*.85,u*.8);pbI(mh,6,4,2,e.x,e.y-80,340*(.4+u),1-u,u);const n=tuNhe()?8:16;for(let i=0;i<n;i++){const a=i/n*TAU+.2,r=GU_R*.95*(1-(1-Math.min(1,u*1.5))**2);pbI(mh,i%6,4,2,e.x+Math.cos(a)*r,e.y-50+Math.sin(a)*r/1.32,58,(1-u)*1.4,a+Math.PI/2)}})});
  else if(e.k==='hut')o.push({y:P.y+50,f:()=>ve(()=>{const u=e.t/e.T;ctx.save();ctx.globalAlpha=1;for(let i=0;i<9;i++){const v=u*1.5-i*.05;if(v<=0||v>=1)continue;const w=v*v,x=e.x+(P.x+40-e.x)*w+Math.sin(i*2+v*7)*26*(1-v),y=e.y+(P.y-80-e.y)*w-60*Math.sin(v*Math.PI);pbI(PF('khi'),0,5,1,x,y,54*(1-.6*v),.9,t0*6+i)}ctx.restore()})})}}
{const _=visObjs;visObjs=function(){const o=_();if(SG)return o;if(LKV.length)lkVat(o,f=>f());for(const D of soVeDS())if(D.G&&D.G.s[SO_I.LKV]&&D.G.s[SO_I.LKV].length)voi(D.G,()=>lkVat(o,f=>{if(D.G)voi(D.G,f)}));return o}}
{const _=pbVeDat;pbVeDat=function(){_();if(LKV.length)lkVeDat();const S=PBS;
  if(S&&S.lb&&S.k==='chuong'&&S.st==='nhot')pbI(lkNut(lkEl()),0,1,1,S.x,S.y,S.R*(2.5+.05*Math.sin(t0*4)),Math.min(1,S.t*3)*.95);
  if(S&&S.lb&&S.k==='chuong'&&S.st==='bay'){const u=S.t/.42;pbI(lkNut(lkEl()),0,1,1,S.x,S.y,CH_HUT*2*(1-.55*u),Math.min(1,u*3))}
  if(S&&S.lb&&S.k==='an'&&S.st==='nap')pbI(lkNut(lkEl()),0,1,1,S.x,S.y,anR(S.q)*2.1,Math.min(.8,S.t*1.5))}}
// khí linh: tiểu long theo hệ đạo văn bơi quanh chủ, chữ văn xoay quanh thân món đồ
function lkLinh(sau){const it=pbMon(),g=it&&it.gear;if(!g||!g.lb||P.ko>0||PBS&&PBS.k!=='guong'||typeof hvKhuat==='function'&&!SG&&hvKhuat())return;const el=pkChinh(g),a=t0*1.25,q=Math.sin(a),cy=P.y-74;
 if(!PBS&&(q<0)===!!sau){const x=P.x+Math.cos(a)*74,y=P.y-82+q*20+Math.sin(t0*2.7)*4;pbVong(x,y,54,17,VAN_SAC[el]||PB_MAU[vPh(g)],.95,17,8,1.6)}
 const v=[],b=-t0*1.7,f=z=>[P.x+Math.cos(z)*98,cy+Math.sin(z)*36+10*Math.sin(z*5)];for(let i=0;i<22;i++)v.push(f(b+i*.085));const h=f(b);ctx.save();ctx.beginPath();if(sau)ctx.rect(P.x-160,cy-160,320,160);else ctx.rect(P.x-160,cy,320,160);ctx.clip();rongVe({t:0,cuoi:1},{x:h[0],y:h[1],v,lat:1},el,1,46,150);ctx.restore()}
{const _=pkLuon;pkLuon=function(sau){if(sau)lkLinh(1);_(sau);if(!sau)lkLinh(0)}}
// gương đã tích bao nhiêu
{const _=pbVeNguoi;pbVeNguoi=function(sau){_(sau);const S=PBS;if(sau||!S||!S.lb||S.k!=='guong'||SG)return;const w=84,x=P.x-w/2,y=P.y+16,f=Math.min(1,(S.kho||0)/(ST.hp*GU_NG));ctx.fillStyle='rgba(6,12,16,.85)';ctx.fillRect(x-2,y-2,w+4,9);ctx.fillStyle=f>.75?'#ffd27a':PB_MAU[S.ph];ctx.fillRect(x,y,w*f,5)}}
{const _=pbNut;pbNut=function(){_();const it=pbMon();if(!it||!it.gear.lb)return;const el=pkChinh(it.gear);if(it.gear.p!=='holo')LKI(it.gear.p,Math.max(1,vPh(it.gear)));lkNut(el);hgI('bang-son',el);hgI('long-du',el);if(it.gear.p==='holo')hgI('long-du',el||'thuy')}}
// ===== mô tả =====
function lkTa(p,ph){const q=Math.max(1,ph),mp=v=>Math.round(v*100)+'%',T=A=>LB_BANG.get(A)[q],uy=['Linh uy','Bỏ qua '+mp(LK_UY)+' Phòng Thủ'];
 if(p==='an')return [['Cách dùng','Giữ nút để rút Linh Khí, kéo để ngắm, thả ra thì giáng'],['Rút tối đa',mp(AN_MAX[q])+' Linh Khí, giáng tới '+Math.round(AN_MAX[q]*T(AN_HS)*100)+'% Tấn Công'],['✦ Trấn vực',VUC_T+' giây, mỗi giây đạo văn trồi lên đánh '+mp(VUC_M)+' đòn giáng, kẻ bên trong chậm một nửa'],uy,['Hồi chiêu',PB_CD.an+' giây']];
 if(p==='chuong')return [['Cách dùng','Bấm để úp, kéo để chọn chỗ, bấm lại để thu'],['Hao','5% Linh Khí mỗi giây, 8% với boss, Trúc Cơ, người'],['Độ cứng',mp(T(CH_BEN))+' Sinh Lực của bạn'],['✦ Nhiếp hồn','Hút kẻ địch quanh chỗ úp, chuông đi theo bạn, kéo cả kẻ bên trong'],['✦ Luyện hồn','Mỗi 2 giây ×'+mp(T(CH_NGAN))+' Tấn Công, mỗi tiếng đau thêm '+mp(CH_LUYEN)+' (tối đa gấp đôi), chấn cả bên ngoài bằng nửa'],uy,['Hồi chiêu',PB_CD.chuong+' giây']];
 if(p==='guong')return [['Cách dùng','Bấm để treo gương, bấm lại để thu'],['Tác dụng','Chịu 50% sát thương, dội lại 50%'],['✦ Vạn tượng','Tích sát thương đã chịu; đủ '+mp(GU_NG)+' Sinh Lực hoặc khi thu gương thì phóng trả tất cả ra xung quanh'],['Mòn độ bền','1 mỗi giây, '+vS(T(GU_DON))+' mỗi đòn chịu'],['Hồi chiêu',PB_CD.guong+' giây']];
 return [['Cách dùng','Bấm để rót linh khí trong bình, tốn 2% Linh Khí'],['Sức chứa',mp(T(HL_SUC))+' Linh Khí tối đa của bạn'],['Tích đầy','Khoảng '+Math.round(T(HL_SUC)/T(HL_TOC)/60*10)/10+' phút, toạ thiền nhanh gấp 3'],['✦ Linh long','Rót xong rồng bay ra đánh địch, mỗi 1% Linh Khí rót được là '+vS(HL_RONG[q])+'% Tấn Công'],['✦ Thôn linh','Yêu thú chết gần bạn bị hút vào bình, +'+mp(HL_AN)+' mỗi con'],uy,['Hồi chiêu',PB_CD.holo+' giây']]}
// ===== thăng bậc: trong mục Khắc Văn =====
const lkThieu=(id)=>{const g=ITEMS[id].gear;return P.lv<13?'Cần Trúc Cơ Kỳ':vN(g)<LK_VAN?'Cần khắc ít nhất '+LK_VAN+' đạo văn':Object.keys(LK_LIEU[g.p]).some(m=>invN(m)<LK_LIEU[g.p][m])?'Chưa đủ nguyên liệu':''};
function lkThang(id){const g=ITEMS[id].gear;if(g.set!=='phk'||g.lb||!g.o||lkThieu(id))return 0;for(const m in LK_LIEU[g.p])invTake(m,LK_LIEU[g.p][m]);g.lb=1;g.d=gMax(g);khiExp(30);vXong(id);pbNut();return 1}
{const _=chRender;chRender=function(){_();if(CHS.t!=='khac'||!CHS.id||vKe)return;const R=cq('vkR'),id=CHS.id,g=ITEMS[id]&&ITEMS[id].gear;if(!R||!g||g.set!=='phk'||!g.o||g.lb)return;const L=LK_LIEU[g.p],th=lkThieu(id),d=document.createElement('div');d.className='lkb';
 d.innerHTML='<div class="vkt"><b>Thăng Linh Khí</b><small>Giữ nguyên ô ấn và đạo văn, chắc chắn thành công</small></div><div class="chn">Skill thành <b>'+LB_N[g.p]+'</b>. '+{an:'Giáng xong đất hoá trấn vực, đạo văn trồi lên đánh mỗi giây.',chuong:'Hút kẻ địch vào chuông, chuông kéo tù nhân đi theo bạn.',guong:'Tích sát thương đã chịu rồi phóng trả ra xung quanh.',holo:'Rót linh khí xong, linh long bay ra đánh địch.'}[g.p]+'</div>'+Object.keys(L).map(m=>'<div class="chrow"><span>'+ITEMS[m].name+'</span><b class="'+(invN(m)>=L[m]?'ok':'no')+'">'+invN(m)+' / '+L[m]+'</b></div>').join('')+(th?'<div class="chn no">🔒 '+th+'</div>':'')+'<div class="vkb"><button class="chgo'+(th?' dis':'')+'" id="vkLb">✦ Thăng Linh Khí</button></div>';R.appendChild(d);
 cq('vkLb').onclick=()=>{if(VK_.busy)return;const t=lkThieu(id);if(t){toast(t);return}VK_.busy=1;SFX.play('voidOpen');VK_.lien={t:performance.now(),ok:-1};setTimeout(()=>{lkThang(id);VK_.lien.ok=1;SFX.play('ascend');setTimeout(()=>{VK_.busy=0;VK_.res={ok:1,s:'✦ Khí linh thức tỉnh, thành Linh Khí!'};if(!CHP.hidden)chRender()},1100)},700)}}}
{const _=vThu;vThu=function(){const r=_();for(const p in LK_LIEU)for(const m in LK_LIEU[p])invPut(m,LK_LIEU[p][m]);charPanel.refresh();return r+', kèm nguyên liệu thăng Linh Khí'}}
for(const id in ITEMS)if(ITEMS[id].inst&&ITEMS[id].gear&&ITEMS[id].gear.set==='phk')gRefresh(id);
pbNut();
