// DUNG LINH: phải lĩnh ngộ và vận công pháp bị động (cong-phap-bd.js) mới dùng được, không tự mở theo cảnh giới. Đang nhập thể một hệ, giữ đầy biểu tượng hệ thứ hai thì hai dòng linh dịch hòa làm một. Chín cặp có tên riêng và luật riêng, cặp khác chạy cả hai hệ.
// Đơn linh căn: THUẦN LINH, giữ lại chính biểu tượng đó để nhập lần nữa. Vô là Quy Tắc, không hòa với hệ nào: THÔN PHỆ, kéo biểu tượng Vô ra để mở khe nuốt chiêu yêu thú.
// Ảnh fx/dl-<số thứ tự trong DLH>.webp: 4 ô (va chạm, thành hình, nổ, tan), chân ở 222/256. Chỉ tải khi cần
const DL_LV=13,dlMo=()=>P.lv>=DL_LV&&bdOn(dlDon()?'thuan-linh':'dung-linh'),tpMoK=()=>P.lv>=DL_LV&&bdOn('thon-phe'),DL_HS=.8,DL_THUAN=1.5;
const DL={'hoa-loi':{n:'Lôi Hỏa Kiếp',t:[70,0,16,.76,.5],c:'#ff7a4a',l:'#fff0c8',d:'đòn trúng phát nổ, lan 30% Tấn Công ra xung quanh'},
 'am-quang':{n:'Âm Dương',t:[10,8,20,.6,.42],c:'#ffe9a8',l:'#ffffff',d:'đòn sáng và đòn tối luân phiên, đủ một cặp thì nổ 50% Tấn Công quanh yêu thú'},
 'hoa-tho':{n:'Dung Nham',t:[92,22,0,.7,.42],c:'#ff8a2a',l:'#ffe9a0',d:'bước tới đâu dung nham chảy tới đó, yêu thú đứng trên bị thiêu 15% Tấn Công mỗi nửa giây'},
 'bang-thuy':{n:'Hàn Hải',t:[6,46,110,.7,.44],c:'#8fe6ff',l:'#ffffff',d:'vùng băng rộng hơn, đóng băng nhanh và lâu hơn. Đánh vào yêu thú đang đông cứng thì vỡ băng thêm 50% Tấn Công'},
 'kim-loi':{n:'Lôi Kiếm',t:[44,26,60,.7,.42],c:'#ffd76a',l:'#ffffff',d:'kiếm quang trúng yêu thú nào thì sét đánh yêu thú đó thêm 25% Tấn Công'},
 'moc-thuy':{n:'Sinh Cơ',t:[0,54,62,.6,.32],c:'#7df0c8',l:'#f0fff0',d:'mưa linh khí, hồi 4% Sinh Lực mỗi giây'},
 'hoa-moc':{n:'Liệu Nguyên',t:[84,34,0,.66,.38],c:'#ff9a3a',l:'#f4ffb0',d:'lửa thiêu đốt lan từ yêu thú này sang yêu thú đứng gần'},
 'hoa-thuy':{n:'Vụ Hải',t:[70,84,104,.62,.4],c:'#cfe6f2',l:'#ffffff',d:'hơi nước mù mịt, ngừng ra đòn 1,2 giây thì yêu thú mất dấu mình'},
 'kim-tho':{n:'Kim Cương',t:[70,46,4,.66,.34],c:'#ffcf5a',l:'#fffbe0',d:'thân phủ giáp vàng, giảm 50% sát thương nhận vào, không bị đánh khựng hay đẩy lùi'}};
const DLH=['hoa-loi','am-quang','hoa-tho','bang-thuy','kim-loi','moc-thuy','hoa-moc','hoa-thuy','kim-tho'],DLI={},dlI=f=>DLI[f]||(DLI[f]=loadImg('fx/dl-'+DLH.indexOf(f)+'.webp')),DLS={no:[],t:0,luot:0,danh:-9,vo:0,cd:0,moi:0},TPK={ngam:null,khe:null,cd:0};
const dlKey=(a,b)=>[a,b].sort().join('-'),dlHs=()=>!NH?1:NH.thuan?DL_THUAN:NH.k2?DL_HS:1,dlDon=()=>!!P.root&&P.root.el.length===1;
const dlDuoc=()=>dlMo()&&!!NH&&NH.t>NT_LE,dlThuanCo=k=>dlDuoc()&&dlDon()&&NH.k===k&&!NH.thuan;
const dlTenCap=(a,b)=>{const q=DL[dlKey(a,b)];return q?q.n:'Song Linh '+ELI[a].n+' '+ELI[b].n};
const dlTen=k=>NH&&dlDuoc()&&k!==NH.k?dlTenCap(NH.k2||NH.k,k):NH&&dlDuoc()&&dlDon()?'Thuần Linh':NHD[k][0];
const dlAn=()=>!SG&&!!NH&&NH.f==='hoa-thuy'&&NH.t>NT_LE&&P.t-DLS.danh>1.2;
function dlGioi(k){if(P.lv<DL_LV||!P.root)return '';if(!dlMo())return '<br><b>'+(dlDon()?'Thuần Linh':'Dung Linh')+'</b>: cần công pháp bị động '+BDCP[dlDon()?'thuan-linh':'dung-linh'].n;if(dlDon())return '<br><b>Thuần Linh</b>: đang nhập thể thì giữ đầy biểu tượng này lần nữa, mọi hiệu quả gấp rưỡi, Linh Khí cháy gấp đôi';
 return '<br><b>Dung Linh</b> (đang nhập thể thì giữ đầy biểu tượng hệ khác, Linh Khí cháy gấp đôi):'+P.root.el.filter(b=>b!==k&&b!=='vo'&&NHD[b]).map(b=>{const q=DL[dlKey(k,b)];return '<br>· với '+ELI[b].n+': '+(q?'<b>'+q.n+'</b>, '+q.d:'mang cả hai hệ')}).join('')+'<br>Khi dung hợp, mỗi hệ giữ 80% hiệu quả'}
const dlMau=C=>NH&&NH.f?DL[NH.f].t:C.t;
function dlLiem(){const N=NH,q=N&&N.f&&DL[N.f];if(N&&N.f==='am-quang')return DLS.luot%2?{c:'#6a4cd8',l:'#d8ccff'}:NV.quang;return q?{c:q.c,l:q.l}:{c:ELI[N.k].c,l:ELI[N.k2].c}}
function dlHoa(k){const N=NH;P.mp-=nhMp();setMed(0);elReveal();const thuan=N.k===k;if(thuan)N.thuan=1;else{if(N.k2){NHC[N.k]=NH_CD;N.k=N.k2}N.k2=k;N.thuan=0;N.f=DL[dlKey(N.k,k)]?dlKey(N.k,k):''}
 const ten=thuan?'Thuần Linh':dlTenCap(N.k,N.k2);N.t=0;N.T=99;N.bao=0;
 {const s=[N.k2?N.k2:N.k,N.k];NTM.m=N.f==='hoa-loi'?NTM.do:N.f==='kim-loi'?NTM.vang:NTM.tim;if(s.includes('loi')){const kk=N.k;ntMo0('loi');N.k=kk}}
 P.nhG=NT_LE;P.atk=0;P.ks=null;P.dash=0;P.run=false;N.n=0;N.cd=NT_LE+1.6;nvHat();for(const q of [N.k,N.k2])if(q&&NV[q])nvThem(q);NVS.k=(nvDs()[0])||NVS.k;NVS.cu=true;DLS.no.length=0;DLS.t=0;DLS.luot=0;DLS.danh=-9;if(N.f)dlI(N.f);
 banner.s=ten;banner.t=2.6;SFX.play('voidOpen');shake(4,.3)}
// nghi lễ và nhịp chung cho một hệ, hai hệ, Thuần Linh
function dhNhip(N,dt){if(!N.nap&&dlMo()){N.nap=1;for(const b of P.root.el)if(b!==N.k&&DL[dlKey(N.k,b)]){dlI(dlKey(N.k,b));if(NV[b])nvI(b)}}   // tải sẵn ảnh các cặp có thể hòa
 const L=N.k2?[N.k,N.k2]:[N.k];
 if(N.t<NT_LE){P.safe=Math.max(P.safe||0,.15);P.dir='down';while(N.n<3&&N.t>=NT_GIANG[N.n]){N.n++;const co=(.7+.22*N.n)*(N.thuan?1.3:1),q=N.n===3?L:[L[(N.n-1)%L.length]];for(const k of q)if(k==='loi')ntSet(P.x,P.y,co+.05);else nvGiang(k,co*(L.length>1&&N.n===3?.85:1));
   if(N.n===3){if(N.f){DLS.no.push({f:N.f,x:P.x,y:P.y,t:0,L:1.35,s:400});kpWave(P.x,P.y-4,330,DL[N.f].c,{lw:16});kpWave(P.x,P.y-4,230,'#ffffff',{lw:7});shake(9,.45)}nvVung(P.x,P.y,N.k2||N.thuan?220:170,.8,{kb:60,heavy:1},N.k)}}return}
 for(const k of L)if(k==='loi')ntLoiTick(N,dt);else nvTickHe(N,k,dt);nvTickChung(N,dt);
 if(P.atk>0||P.ks||P.skill>0)DLS.danh=P.t;
 if(N.f==='hoa-tho'&&(DLS.t-=dt)<=0){DLS.t=.5;for(const b of BOARS)if(b.st!=='dead'&&!b.hid&&(inOval(b,P.x,P.y,62)||NVS.vet.some(v=>Math.hypot(v.x-b.x,(v.y-b.y)*1.5)<48+boarR(b)*.4))){EPK='hoa';NVS.sw=1;try{dotHit(b,.15)}finally{EPK=null;NVS.sw=0}spark(b.x,b.y-14,'#ff8a3a',4,80,.6,60)}}
 if(dlAn())for(const b of BOARS)if(b.st==='chase'){b.st=b.guard||b.boss?'home':'idle';b.tm=1.5}}
// đòn trúng: luật riêng của từng cặp (gọi trong nhap-the2.js, mỗi 0,12 giây một lần)
function dlTrung(b,dong){const N=NH,f=N&&N.f;if(!f)return;const x=b.x,y=b.y,no=(s,L=.55)=>DLS.no.push({f,x,y,t:.12,L,s});
 if(f==='hoa-loi'){if(DLS.cd>P.t)return;DLS.cd=P.t+.45;no(230);shake(4,.2);SFX.play('hitH');kpBurst('tan',x,y-26,16,280,{r:36});kpBurst('dien',x,y-26,8,260,{r:30});nvVung(x,y,115,.3,{kb:16,heavy:1},'hoa')}
 else if(f==='am-quang'){DLS.luot++;NVS.no.push({k:DLS.luot%2?'am':'quang',c:2,x,y,t:0,L:.36,s:140,chan:1});if(DLS.luot%2===0){no(260);shake(5,.22);SFX.play('voidBurst');kpWave(x,y-4,170,'#ffffff',{lw:9});nvVung(x,y,135,.5,{kb:14,heavy:1},'quang')}}
 else if(f==='bang-thuy'){if((dong||b.frz>0)&&!(DLS.cd>P.t)){DLS.cd=P.t+.4;no(240);SFX.play('shatter');kpBurst('bang',x,y-36,22,320,{r:40});nvVung(x,y,90,.5,{kb:10,heavy:1},'bang')}}
 else if(f==='hoa-moc'){const q=NVS.dot.find(q=>q.b===b);if(!q)NVS.dot.push({b,t:.5,n:3})}}
// ===== Thôn Phệ của Vô =====
const TP_CD=14,TP_T=2.6,TP_R=165,tpMp=()=>Math.round(2500*SER[P.lv]/170*tpElCost());
const tpGioi=()=>!tpMoK()?(P.lv<13?'':'<br><b>Thôn Phệ</b>: cần công pháp bị động '+BDCP['thon-phe'].n):'<br><b>Thôn Phệ</b> (kéo biểu tượng ra để ngắm rồi thả): mở khe hư không hút yêu thú vào, nuốt chiêu đang tung, mỗi chiêu nuốt được trả lại 12% Linh Khí. Khe khép gây 80% Tấn Công. Tốn '+tpMp().toLocaleString('vi-VN')+' Linh Khí, hồi '+TP_CD+' giây';
const tpDich=p=>{const a=Math.atan2(p.dy,p.dx),d=290*Math.min(1,p.len/90);return [P.x+Math.cos(a)*d,P.y+Math.sin(a)*d]};
function tpMo(p){const no=s=>toast(s);if(DU)return no('Đang quyết đấu, chưa dùng Thôn Phệ được');if(!FIGHT()||P.ko>0||P.lock||P.hvb||P.hvS)return;if(TPK.cd>0)return no('Thôn Phệ đang hồi, chờ '+Math.ceil(TPK.cd)+' giây');if(P.mp<tpMp())return no('Linh Khí không đủ (cần '+tpMp().toLocaleString('vi-VN')+')');
 const [x,y]=tpDich(p);P.mp-=tpMp();TPK.cd=TP_CD;setMed(0);elReveal();TPK.khe={x,y,t:0,n:0,s:scene,an:new Set()};hvKhe(x,y,1,.3,TP_T-.3,.35,300);kpWave(x,y-4,220,'#b48cff',{lw:10});SFX.play('voidOpen');shake(4,.25);floats.push({x:P.x,y:P.y-165,t:1.1,s:'Thôn Phệ',c:'#d8b8ff',big:1})}
const tpChieu=b=>b.st!=='dead'&&!/^(idle|move|walk|chase|home|hide|fear|rest|ret|daze|back|sleep)$/.test(b.st);
function tpTick(dt){if(TPK.cd>0)TPK.cd-=dt;const K=TPK.khe;if(!K)return;if(K.s!==scene||!FIGHT()){TPK.khe=null;return}K.t+=dt;
 for(const b of BOARS){if(b.st==='dead'||b.hid)continue;const dx=K.x-b.x,dy=K.y-b.y,d=Math.hypot(dx,dy*1.4);if(d>TP_R+boarR(b)*.5)continue;
  if(tpChieu(b)&&!K.an.has(b)){K.an.add(b);if(!b.boss)b.st='chase';b.cd=Math.max(b.cd||0,1.6);b.tcCd=Math.max(b.tcCd||0,3);b.stun=Math.max(b.stun||0,b.boss?.4:1.2);const g=Math.min(ST.mp-P.mp,Math.round(ST.mp*.12));P.mp+=g;K.n++;for(let i=0;i<7;i++)VS.fly.push({x:b.x+(Math.random()-.5)*50,y:b.y-30-Math.random()*40,t:-i*.04,d:.5,v:[0,1,6,7][i%4],s:16});floats.push({x:b.x,y:b.y-120,t:1.2,s:'Nuốt chiêu! +'+g.toLocaleString('vi-VN')+' Linh Khí',c:'#d8b8ff',big:1});SFX.play('devour')}
  if(d>26&&!b.boss){const m=(150-d*.4)*dt/Math.max(1,(b.sc||1)*.9),ox=b.x,oy=b.y;b.x+=dx/d*m;b.y+=dy/d*m;resolve(b,ox,oy,1)}}
 if(K.t>=TP_T){TPK.khe=null;kpWave(K.x,K.y-4,230,'#b48cff',{lw:13});kpBurst('dien',K.x,K.y-40,18,300,{r:40});shake(6,.3);SFX.play('voidBurst');for(const b of BOARS)if(b.st!=='dead'&&!b.hid&&inOval(b,K.x,K.y,TP_R))exHit(b,.8,{kb:50,heavy:1})}}
{const _=updateMinimap;updateMinimap=function(dt){if(!SG){tpTick(dt);for(let i=DLS.no.length-1;i>=0;i--)if((DLS.no[i].t+=dt)>=DLS.no[i].L)DLS.no.splice(i,1);if(!NH)NTM.m=NTM.tim;
  if(dlMo()&&P.root&&(P.nhBiet||0)<2&&started&&!P.lock&&FIGHT()&&!DU){P.nhBiet=2;banner.s='Linh dịch dung hợp';banner.t=3;toast(dlDon()?'Thuần Linh: đang nhập thể thì giữ đầy chính biểu tượng đó lần nữa':'Dung Linh: đang nhập thể một hệ thì giữ đầy biểu tượng hệ khác để hai dòng linh dịch hòa làm một')}}_(dt)}}
{const _=switchScene;switchScene=function(to){DLS.no.length=0;TPK.khe=TPK.ngam=null;return _(to)}}
// ===== vẽ =====
function dlO(f,c,x,y,s,a){const im=dlI(f);if(!im.complete||!im.naturalWidth||a<=0)return;const q=im.naturalWidth/4;ctx.save();ctx.globalAlpha=Math.min(1,a);ctx.drawImage(im,c*q,0,q,q,x-s/2,y-s*222/256,s,s);ctx.restore()}
// Thái Cực xoay dưới chân
function dlThaiCuc(x,y,R,a,t){ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(1,.42);ctx.rotate(t);const c=(X,Y,r,m,u=0,v=6.2832)=>{ctx.fillStyle=m;ctx.beginPath();ctx.arc(X,Y,r,u,v);ctx.fill()},S='#fff6d8',T='#0b0618';
 ctx.shadowColor='#ffe9a8';ctx.shadowBlur=22;c(0,0,R,S);ctx.shadowBlur=0;c(0,0,R*.97,T,Math.PI/2,Math.PI*1.5);c(0,-R*.485,R*.485,S);c(0,R*.485,R*.485,T);c(0,-R*.485,R*.14,T);c(0,R*.485,R*.14,S);ctx.lineWidth=R*.05;ctx.strokeStyle='#ffe28a';ctx.beginPath();ctx.arc(0,0,R*1.07,0,7);ctx.stroke();ctx.strokeStyle='#6a4cd8';ctx.lineWidth=R*.025;ctx.beginPath();ctx.arc(0,0,R*1.16,0,7);ctx.stroke();
 ctx.fillStyle='#ffe28a';for(let i=0;i<8;i++){ctx.save();ctx.rotate(i*.7854);for(let j=0;j<3;j++)if((i*5+j*3)%7<4)ctx.fillRect(-R*.13,-R*(1.27+j*.07),R*.26,R*.04);else{ctx.fillRect(-R*.13,-R*(1.27+j*.07),R*.11,R*.04);ctx.fillRect(R*.02,-R*(1.27+j*.07),R*.11,R*.04)}ctx.restore()}ctx.restore()}
{const _=drawKPGround;drawKPGround=function(){_();if(SG)return;const N=NH;
 if(N&&N.f==='am-quang'&&!P.hvb&&!nguTren()&&P.ko<=0){const u=nvE(N.t/1.1),c=Math.min(1,(N.T-N.t)/1);dlThaiCuc(P.x,P.y,(N.t<NT_LE?128:92)*u,.88*c,P.t*(N.t<NT_LE?3:1.1))}
 if(N&&N.f==='hoa-tho'&&N.t>NT_LE)for(const v of NVS.vet)glow('255,110,30',v.x,v.y-4,52,24,.5*Math.max(0,1-v.t/v.L));
 const p=TPK.ngam;if(p){const [x,y]=tpDich(p);ctx.save();ctx.strokeStyle='rgba(200,150,255,.85)';ctx.lineWidth=3;ctx.setLineDash([10,7]);ctx.lineDashOffset=-P.t*30;ctx.beginPath();ctx.ellipse(x,y,TP_R,TP_R*.6,0,0,7);ctx.stroke();ctx.globalAlpha=.22;ctx.fillStyle='#7a3cff';ctx.fill();ctx.restore()}
 const K=TPK.khe;if(K){const u=Math.min(1,K.t*3);ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const r=((1-(P.t*.9+i/4)%1))*TP_R*u;ctx.globalAlpha=.5*(1-r/TP_R)+.1;ctx.strokeStyle='#b48cff';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(K.x,K.y,r,r*.6,0,0,7);ctx.stroke()}for(let i=0;i<16;i++){const v=(P.t*1.1+i*.618)%1,a=i*2.4+v*3,r=TP_R*(1-v)*u;moteDraw(2+i%6,K.x+Math.cos(a)*r,K.y-30*v+Math.sin(a)*r*.6,17,Math.sin(v*Math.PI))}ctx.restore()}}}
{const _=drawKP;drawKP=function(){const N=NH;if(!SG&&N&&N.f==='am-quang'&&P.ko<=0){   // nửa trời sáng, nửa trời tối
  const k=Math.min(1,NVS.toi*1.7),x=VIEW.x0,w=VIEW.x1-x,y=VIEW.y0,h=VIEW.y1-y,g=ctx.createLinearGradient(P.x-190,0,P.x+190,0);g.addColorStop(0,'rgba(255,232,170,.42)');g.addColorStop(.5,'rgba(120,100,150,.12)');g.addColorStop(1,'rgba(6,2,22,.72)');ctx.save();ctx.globalAlpha=k;ctx.fillStyle=g;ctx.fillRect(x-20,y-20,w+40,h+40);ctx.restore()}
 _();if(SG)return;
 if(N&&P.ko<=0&&!P.hvb&&N.t>NT_LE){const X=P.x,Y=P.y-(nguCao()),c=Math.min(1,(N.T-N.t)/1.2);
  if(N.f==='kim-loi'){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.85*c;for(let i=0;i<2;i++){const j=Math.random()*6|0,a=-Math.PI/2+(j-3)*.36,b=a+.36;ntTia(X+Math.cos(a)*112,Y-62+Math.sin(a)*100,X+Math.cos(b)*112,Y-62+Math.sin(b)*100,.55,.2,.2)}ctx.restore()}
  if(N.f==='kim-tho'&&hgDon()===1){ctx.save();const F=P.bongTat;P.bongTat=1;ctx.globalAlpha=.5*c;ctx.filter='sepia(1) saturate(4) hue-rotate(-8deg) brightness(1.15)';sprite(X,Y,P.dir==='left',0,1,1);ctx.filter='none';P.bongTat=F;ctx.restore();glow('255,200,70',X,Y-58,84,100,.35*c)}
  if(N.f==='hoa-thuy')dlSuong(c)}
 for(const q of DLS.no){const u=q.t/q.L,a=u<.6?1:1-(u-.6)/.4,k=u<.2?0:u<.5?1:u<.76?2:3;if(q.f==='am-quang'){const r=q.s*.46,g=ctx.createRadialGradient(q.x,q.y-q.s*.36,8,q.x,q.y-q.s*.36,r);g.addColorStop(0,'rgba(10,5,26,.92)');g.addColorStop(.55,'rgba(12,6,32,.6)');g.addColorStop(1,'rgba(12,6,32,0)');ctx.save();ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(q.x-r,q.y-q.s*.36-r,r*2,r*2);ctx.restore()}else glow(hexRgb(DL[q.f].c),q.x,q.y-60,q.s*.42,q.s*.42,.45*a);dlO(q.f,k,q.x,q.y+4,q.s*(.85+.25*u),a)}}}
function dlSuong(c){const x=VIEW.x0,w=VIEW.x1-x,y=VIEW.y0,h=VIEW.y1-y,im=glowImg('225,238,246');ctx.save();for(let i=0;i<16;i++){const s=230+i%5*60,X=x-140+nvM(nvR(i,7)*2600+P.t*(14+i%4*7)-x,w+280),Y=y-60+nvM(nvR(i,8)*1700-y,h+120);ctx.globalAlpha=c*(.24+.1*Math.sin(P.t*.8+i))*(Math.hypot(X-P.x,Y-P.y+50)<130?.5:1);ctx.drawImage(im,X-s/2,Y-s*.3,s,s*.6)}ctx.restore()}
