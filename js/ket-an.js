// KẾT ẤN: công pháp Huyền Giai Hạ Phẩm không cần vũ khí. Bấm một lần thì hai tay bắt bốn ấn liên tiếp, đủ bốn ấn tự thi triển; bấm lần nữa thì thi triển sớm với số ấn đã xong.
// Đang kết ấn vẫn đi chậm và lướt được, không đánh thường được. Trúng đòn thì vỡ một ấn. Uy lực theo cảm ứng linh căn (elPow), đang Nhập Thể đúng hệ ×1,2.
// Tổng một lần đủ bốn ấn, trúng hết: 620% Tấn Công. 1 / 2 / 3 / 4 ấn: 30 / 55 / 78 / 100%.
const AN_NH=.3,AN_LUC=[0,.3,.55,.78,1],AN_CD=6,AN_NT=1.2;
const AN_MAU={hoa:'#ffe2a0',loi:'#ecd8ff',bang:'#e4faff'};   // mực chữ ấn, sáng hơn màu hệ cho dễ đọc
let ANS=null;   // {k,d,i,id,m,el,t,n,man,day}: đang kết ấn · t: giờ trong ấn đang bắt · n: số ấn đã xong
const AN_C={'kim-o':{chu:[8,3,7,0],R:190,rg:620},'cuu-tieu-loi':{chu:[8,9,7,5],R:230,rg:600},'van-ly-bang':{chu:[10,9,4,0],R:340,rg:0}};
function anThem(d,C){AN_C[d.k]=C;d.an=1;
 d.hg=1;d.grade='Huyền Giai Hạ Phẩm';d.minLv=HG_LV;d.price=60000;d.T=.5;d.rg=C.rg||C.R;
 Object.defineProperty(d,'wt',{get:()=>wType(),enumerable:true});Object.defineProperty(d,'mp',{get:hgMp,enumerable:true});const it=kpItem(d);
 it.type='Công Pháp Huyền Giai · Kết Ấn · '+EL_N[d.el];it.grp='Công Pháp · Kết Ấn';it.icon='assets/items/book-huyen.webp';it.sell=6000;
 it.sub=[['Thi triển','✋ Kết ấn, không cần vũ khí'],['Linh căn cần',EL_EM[d.el]+' '+EL_N[d.el]],['Cảnh giới cần','Trúc Cơ Trung Kỳ'],['Lĩnh ngộ tốn','🩸 '+HG_HUYET+' Tổ Huyết'],['Hồi chiêu',d.cd+' giây'],['Uy lực','620% khi đủ 4 ấn, đổi theo cảm ứng linh căn · Nhập Thể đúng hệ ×1,2'],['Số ấn 1 / 2 / 3 / 4','30% / 55% / 78% / 100%']];
 it.desc=d.desc+' Bấm một lần để kết ấn, đủ bốn ấn tự thi triển, bấm lần nữa để thi triển sớm. Trúng đòn sẽ vỡ một ấn.';
 KPX[d.k]={ev:[],fn(){},sp:()=>null,rg:d.rg};KP_EV[d.k]=[];KP_AIM[d.k]=C.rg?['pos',C.rg,C.R]:['self',C.R];HT[d.k]=1}
for(const d of [
 {k:'kim-o',n:'Kim Ô Phần Thiên Ấn',w:['Kim','Ô','Phần','Thiên'],el:'hoa',ic:98,cd:34,ink:'#ffe0b8',eff:'Kết bốn ấn gọi Kim Ô. Kim Ô lao tới mục tiêu, thiêu mọi kẻ trên đường bay ×120%, bổ xuống nổ ×340%, đất cháy 4 giây ×160%',desc:'Mười ngón đan vào nhau, mặt trời nhỏ liền mở mắt.'},
 {k:'cuu-tieu-loi',n:'Cửu Tiêu Thần Lôi Ấn',w:['Cửu','Tiêu','Thần','Lôi'],el:'loi',ic:99,cd:36,ink:'#e8d8ff',eff:'Kết bốn ấn gọi lôi vân bám theo mục tiêu. Tám đạo thiên lôi giáng xuống, mỗi đạo ×40%, đạo thứ chín ×300% đánh cả vùng và làm choáng',desc:'Tám đạo trước là hỏi tội, đạo thứ chín mới là hành hình.'},
 {k:'van-ly-bang',n:'Vạn Lý Băng Phong Ấn',w:['Vạn','Lý','Băng','Phong'],el:'bang',ic:100,cd:38,ink:'#d8f4ff',eff:'Kết bốn ấn đóng băng mặt đất quanh thân ×120%, băng sơn trồi lên ×200%, rồi tất cả vỡ nát ×300%. Kẻ trong vùng bị đông cứng (trừ boss)',desc:'Ấn vừa thành, vạn dặm đã không còn tiếng gió.'}])anThem(d,AN_C[d.k]);
subBadgeReady(kpBooks);
const anAnh=n=>pkAnh('assets/fx/'+n+'.webp');let anTai=k=>{const e=KPD[k].el;anAnh('ac-nut-'+e);pbKinh(AN_MAU[e]);hgI('bang-son',e);hgI('xa-nhat',e);if(k==='kim-o')ptI('qua');else if(k==='cuu-tieu-loi'){anAnh('pb-may');anAnh('loi2')}else anAnh('kpb2')};
// ===== bắt đầu, vỡ ấn, thi triển =====
function anBat(i,d,id,man){
 if(paused||P.lock||P.hvS||P.hvb||P.nhG>0||P.ko>0||P.hurt>0||P.ks||P.dash>0||FD.to||HGS||HTS||P.nhot)return;if(duKhoa()||acKhoa(3))return;if(!FIGHT()){toast('Nơi yên ổn, không cần vận Huyền Giai');return}
 if(!hasEls(d)){toast(d.n+' cần linh căn '+kElN(d));return}if(P.fly||P.flh>0){toast('Đang ngự kiếm, hạ xuống mới kết ấn được');return}
 if((KCD[d.k]||0)>0){toast(d.n+' đang hồi, chờ '+Math.ceil(KCD[d.k])+' giây');return}const m=d.mp;if(P.mp<m){toast('Linh Khí không đủ (cần '+m.toLocaleString('vi')+')');return}
 P.mp-=m;setMed(0);P.atk=0;P.cq=0;P.rec=0;P.atkHeld=0;anTai(d.k);ANS={k:d.k,d,i,id,m,el:d.el,t:0,n:0,man:man||null,g:0};hgTen(d.n,'Kết Ấn · '+EL_N[d.el],HG_C[d.el]);SFX.play('voidOpen');shake(3,.3);kpWave(P.x,P.y-4,150,HG_C[d.el],{lw:9});if(coDich())duGui('hk',d.k)}
function anVo(vi){const S=ANS;if(!S)return;ANS=null;if(SG)return;P.mp=Math.min(ST.mp,P.mp+Math.round(S.m*.6));KCD[S.k]=ADM&&ADM.cd?0:AN_CD;if(vi)floats.push({x:P.x,y:P.y-170,t:1.4,s:vi+', trả lại 60% Linh Khí',c:'#ffb0a0'});if(coDich())duGui('hz')}
function anTung(man){const S=ANS;if(!S||S.n<1||P.hurt>0||P.ko>0)return;man=man||S.man;const C=AN_C[S.k],nt=NH&&NH.t>=NT_LE&&(NH.k===S.el||NH.k2===S.el)?1:0;let b=null,x=P.x,y=P.y;
 if(C.rg){b=anMuc(C.rg,man);if(b){x=b.x;y=b.y}else if(man&&man.dist){x=P.x+Math.cos(man.a)*man.dist;y=P.y+Math.sin(man.a)*man.dist}else{x=P.x+Math.cos(DIRANG[P.dir])*280;y=P.y+Math.sin(DIRANG[P.dir])*220}}
 KCD[S.k]=ADM&&ADM.cd?0:S.d.cd*(kpStage(S.id)===4?.85:1);kpAddExp(S.id,4*ngoF());if(coDich())duGui('hn',S.k,S.n,soR(P.x),soR(P.y),soR(x),soR(y),nt,b&&b.ng?1:0);
 hgTen(S.d.n,S.n===4?'Bốn ấn viên mãn'+(nt?' · Nhập Thể':''):S.n+' / 4 ấn',HG_C[S.el]);ANS=null;anSinh(S.k,S.n,P.x,P.y,x,y,nt,b)}
// kéo vào ai thì đánh người đó; không kéo thì kẻ đang khoá, sau cùng là kẻ gần nhất
function anMuc(T,man){const on=(b,q)=>b&&b.st!=='dead'&&!b.hid&&!b.gone&&BOARS.includes(b)&&Math.hypot(b.x-P.x,b.y-P.y)<T*q;if(man&&on(man.tg,1.3))return man.tg;if(man&&man.dist)return null;if(TGT.b&&on(TGT.b,1.1))return TGT.b;let r=null,m=1e9;for(const b of BOARS)if(on(b,1)){const d=Math.hypot(b.x-P.x,b.y-P.y);if(d<m){m=d;r=b}}return r}
function anSinh(k,n,x0,y0,x,y,nt,tg){const el=KPD[k].el,a=Math.atan2(y-y0,x-x0),e={k:'hg',hk:k,ht:1,th:0,t:0,x,y,x0,y0,a,E:[el,''],m:AN_LUC[n]*elPow(el)*(nt?AN_NT:1),tu:n/4,sl:n,tg,n:{},hits:new Map(),step:HG_STEP[k],draw:HG_VE[k],g:HG_DAT[k],q:Math.random(),bolt:[]};
 if(SG)SG.nh=k;if(k!=='van-ly-bang')P.dir=hg2Huong(a);KPR.push(e);e.km=kpDmgMul(k);e.kbs=1;HGP={k,t:.5,q:{k:'f-an1',t:0,T:1}};SFX.play('perfect');shake(5,.3);kpWave(x0,y0-50,210,HG_C[el],{lw:12});kpBurst(hgHat(el),x0,y0-70,26,420,{r:60})}
function anTick(dt){const S=ANS;if(!S)return;
 if(SG){S.g+=dt;S.t+=dt;while(S.t>=AN_NH&&S.n<4){S.t-=AN_NH;S.n++}if(S.g>4||P.ko>0)ANS=null;return}
 if(P.ko>0||!FIGHT()||FD.to||P.lock||P.hvS||P.hvb||P.nhot){anVo('Ấn tan');return}
 P.atk=0;P.slT=Math.max(P.slT||0,.06);
 if(P.hurt>0){if(!S.dau){S.dau=1;if(S.n<1){anVo('Trúng đòn, ấn vỡ');return}S.n--;S.t=0;floats.push({x:P.x,y:P.y-170,t:1,s:'Vỡ một ấn!',c:'#ffb0a0'});SFX.play('crack')}return}S.dau=0;
 S.t+=dt;if(S.t>=AN_NH){S.t-=AN_NH;S.n++;const c=HG_C[S.el];SFX.play(S.n===4?'perfect':'swing',.9+S.n*.15);kpWave(P.x,P.y-4,90+S.n*35,c,{lw:5+S.n});if(S.hen){anTung();return}if(S.n>=4){shake(5,.3);anTung()}}}
{const _=updateKP;updateKP=function(dt){anTick(dt);return _(dt)}}
{const _=switchScene;switchScene=function(to){ANS=null;return _(to)}}
{const _=kpCast;kpCast=function(i,man){const id=P.kp.eq[i],d=id&&ITEMS[id]&&ITEMS[id].def;if(SG||!d)return _(i,man);
 if(ANS){if(d.k===ANS.k){if(man)ANS.man=man;if(ANS.n>0)anTung(man);else ANS.hen=1}return}
 if(d.an){if(started)anBat(i,d,id,man);return}return _(i,man)}}
{const _=attack;attack=function(...a){if(!SG&&ANS)return;return _(...a)}}{const _=cast2;cast2=function(...a){if(!SG&&ANS)return;return _(...a)}}{const _=skill;skill=function(...a){if(!SG&&ANS)return;return _(...a)}}
{const _=updateKPBtns;updateKPBtns=function(){_();if(ANS)KB.forEach((b,i)=>{const id=P.kp.eq[i];if(id&&ITEMS[id].def.k===ANS.k)setCls(b,'treo',true)})}}
// bóng của đối thủ
{const _=hgNhan;hgNhan=function(e){const k=e[0];if(k!=='hk'&&k!=='hn'&&k!=='hz')return _(e);if(k==='hz'){ANS=null;return}const d=KPD[e[1]],id='kp-'+e[1],N=(i,a=-1e5,b=1e5)=>soSo(e[i],a,b,0);if(!d||!d.an||!(id in P.kp.learned)||!hasEls(d))return;P.ks=null;P.atk=P.dash=0;anTai(d.k);
 if(k==='hk'){ANS={k:d.k,d,i:0,id,m:0,el:d.el,t:0,n:0,man:null,g:0};SFX.play('voidOpen');return}
 ANS=null;const b=e[8]&&!AN?BOARS.find(b=>b.st!=='dead'):null;anSinh(d.k,N(2,1,4)|0,N(3),N(4),b?b.x:N(5),b?b.y:N(6),e[7]?1:0,b)}}
// ===== luật từng ấn =====
const AN_KO=[.38,.86];   // Kim Ô: rời tay, chạm đất
Object.assign(HG_STEP,{
 'kim-o'(e,dt){const [a,b]=AN_KO;if(e.tg&&e.tg.st!=='dead'&&e.t<b-.08){e.x=e.tg.x;e.y=e.tg.y}
  if(e.t>=a&&e.t<b+.05){const u=Math.min(1,(e.t-a)/(b-a)),v=u*u*(3-2*u);e.bx=e.x0+(e.x-e.x0)*v;e.by=e.y0+(e.y-e.y0)*v;each(o=>{if(!e.hits.get(o)&&Math.hypot(o.x-e.bx,(o.y-e.by)*1.2)<105+boarR(o)*.6){e.hits.set(o,1);hgNo(e,0,0,0,1.2,{chi:o,kb:10});hitStop(.03)}});if(Math.random()<dt*50)kpBurst('lua',e.bx,e.by-60,3,160,{r:60})}
  hgLan(e,'c',a,()=>{SFX.play('swing',.6);shake(4,.25)});
  hgLan(e,'n',b,()=>{hgNo(e,e.x,e.y,190,3.4,{to:1,kb:26,stun:.5});hgChan(e,250,13)});for(let i=0;i<4;i++)hgLan(e,'t'+i,b+.7+i,()=>hgNo(e,e.x,e.y,190,.4,{kb:1}));return e.t<5.4},
 'cuu-tieu-loi'(e,dt){const R=230;if(e.tg&&e.tg.st!=='dead'&&e.t<1.7){const q=Math.min(1,dt*9);e.x+=(e.tg.x-e.x)*q;e.y+=(e.tg.y-e.y)*q}
  for(let i=0;i<8;i++)hgLan(e,'l'+i,.5+i*.14,()=>{const A=[];each(b=>{if(Math.hypot(b.x-e.x,(b.y-e.y)*1.32)<R+boarR(b)*.6)A.push(b)});const m=e.tg&&A.includes(e.tg)?e.tg:A[(Math.random()*A.length)|0],g=Math.random()*TAU,r=Math.random()*R*.8,x=m?m.x:e.x+Math.cos(g)*r,y=m?m.y:e.y+Math.sin(g)*r*.7;
   e.bolt.push([x,y,e.t,i%2]);if(m)hgNo(e,m.x,m.y,70,.4,{kb:4});shake(3,.12);SFX.play('hitH');kpBurst('dien',x,y-20,9,380,{r:40});tcCrk(x,y,55)});
  hgLan(e,'n',1.9,()=>{e.z=1;hgNo(e,e.x,e.y,R,3,{to:1,kb:22,stun:.7});hgChan(e,290,16)});return e.t<5},
 'van-ly-bang'(e,dt){const R=340;hgLan(e,'a',.16,()=>{hgNo(e,e.x,e.y,R,1.2,{to:1,kb:0});kpWave(e.x,e.y,R*1.2,HG_C.bang,{lw:12,L:.6});shake(5,.3);SFX.play('voidBurst')});
  hgLan(e,'b',.7,()=>{hgNo(e,e.x,e.y,R,2,{to:1,kb:0});shake(9,.45);SFX.play('crack');e.nui=[];for(let i=0;i<10;i++){const g=i*.628+.3,r=235+(i%2)*55,s=Math.sin(g);e.nui.push([e.x+Math.cos(g)*r,e.y+s*r*.68,(i%5)*.05,(s>.3?.62:s<-.3?1.2:.95)+(i%2)*.12,i%2]);kpBurst('bang',e.nui[i][0],e.nui[i][1]-30,8,300,{r:40})}});
  hgLan(e,'n',1.75,()=>{hgNo(e,e.x,e.y,R,3,{to:1,kb:30,stun:.4});hgChan(e,320,15);for(const q of e.nui||[])kpBurst('bang',q[0],q[1]-60,14,560,{r:70})});return e.t<4.6}});
// ===== vẽ =====
function anO(im,c,r,C,R,x,y,S,a,o={}){if(!im||a<=0||!(im.naturalWidth||im.width)||tuNgoai(x,y,S*1.2))return;const w=(im.naturalWidth||im.width)/C,h=(im.naturalHeight||im.height)/R;ctx.save();if(o.l)ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(1,a);ctx.translate(x,y);if(o.r)ctx.rotate(o.r);ctx.scale((o.fx?-1:1)*(o.sx||1),o.sy||1);const H=S*h/w;ctx.drawImage(im,c*w+.5,r*h+.5,w-1,h-1,-S/2,-H*(o.ay===undefined?.5:o.ay),S,H);ctx.restore()}
Object.assign(HG_DAT,{
 'kim-o'(e){const u=e.t-AN_KO[1];if(u>0)hgO('bang-son','hoa',3,e.x,e.y+acSau(e.x,e.y),470*nvE(u/.25),hgTan(u,3.7,4.5),{ay:.64,sang:.16+.12*Math.sin(t0*5)});
  if(e.t<1)anO(anAnh('ac-nut-hoa'),0,0,1,1,e.x,e.y,360*nvE(e.t/.3),.75*Math.min(1,e.t*4)*hgTan(e.t,.8,1),{})},
 'cuu-tieu-loi'(e){const u=e.t-1.9;if(u<.1)anO(anAnh('ac-nut-loi'),0,0,1,1,e.x,e.y,520*nvE(e.t/.35),Math.min(1,e.t*4)*(.75+.2*Math.sin(t0*14)),{});if(u>0)hgO('bang-son','loi',3,e.x,e.y+acSau(e.x,e.y),560*nvE(u/.2),hgTan(u,2.2,3),{ay:.64,sang:.2+.14*Math.sin(t0*9)})},
 'van-ly-bang'(e){const u=nvE((e.t-.05)/.5);if(e.t<1.75)anO(anAnh('kpb2'),e.t>.7?2:1,1,4,3,e.x,e.y,860*u,Math.min(1,e.t*6),{sy:.98});else anO(anAnh('kpb2'),3,1,4,3,e.x,e.y,860+60*nvE((e.t-1.75)/.4),hgTan(e.t-1.75,.5,1.3),{});
  if(e.t>1.75)hgO('bang-son','bang',3,e.x,e.y+acSau(e.x,e.y),620,.9*hgTan(e.t-1.75,2,2.8),{ay:.64})}});
Object.assign(HG_VE,{
 'kim-o'(e){const im=ptI('qua'),[a,b]=AN_KO,t=e.t;if(!im.complete||!im.naturalWidth)return;
  if(t<b){const u=Math.max(0,(t-a)/(b-a)),v=u*u*(3-2*u),x=e.x0+(e.x-e.x0)*v,y=e.y0+(e.y-e.y0)*v,cao=262+20*Math.sin(Math.min(1,u*1.5)*2.1)-190*Math.max(0,u-.55)/.45,S=(t<a?300*nvE(t/.3):330+90*v),r=t<a?0:Math.max(-.5,Math.min(.5,Math.cos(e.a)*.5))*Math.sin(u*3.14),vo=1+.07*Math.sin(t0*22);
   if(t>a)for(let i=3;i>0;i--){const p=Math.max(0,u-i*.09),q=p*p*(3-2*p);anO(im,1,0,4,1,e.x0+(e.x-e.x0)*q,e.y0+(e.y-e.y0)*q-cao,S*(1-.06*i),.34-.08*i,{r,sx:vo})}
   anO(im,t<.12?0:t<a?1:2,0,4,1,x,y-cao,S,Math.min(1,t*8),{r,sx:vo});return}
  const u=t-b;if(u<.55)anO(im,3,0,4,1,e.x,e.y-120-90*u,430*(1+u*.6),hgTan(u,.1,.55),{});if(u<1){hgO('xa-nhat','hoa',2,e.x,e.y+20,640*(.6+.4*nvE(u/.2)),hgTan(u,.45,1),{ay:.88,sang:.4*hgTan(u,.05,.5)});hgO('bang-son','hoa',1,e.x,e.y+22,560*(.6+.4*nvE(u/.2)),hgTan(u,.5,1),{ay:.88})}},
 'cuu-tieu-loi'(e){const may=anAnh('pb-may'),t=e.t,A=Math.min(1,t*4)*hgTan(t,2.3,2.9),Y=Math.max(e.y-330,VIEW.y0+90),S=640*(.6+.4*nvE(t/.5));
  const tia=(x,y,v,big)=>{const s=big?640:250,c=v<.07?0:v<.2?1:2;if(!big){anO(anAnh('loi2'),c,0,4,1,x,y+16,250,hgTan(v,.16,.4),{l:1,ay:.92});const im=hgI('xa-nhat','loi');if(im.complete&&im.naturalWidth&&y-Y>210){ctx.save();ctx.globalAlpha=hgTan(v,.1,.32);ctx.drawImage(im,2*HG_N+HG_N*.3,2,HG_N*.4,HG_N*.5,x-34,Y+10,68,y-Y-190);ctx.restore()}}};
  for(const [x,y,T] of e.bolt)if(t-T<.4)tia(x,y,t-T);
  if(e.z&&t-1.9<1){const u=t-1.9,B=760*(.7+.3*nvE(u/.15));const im=hgI('xa-nhat','loi');if(im.complete&&im.naturalWidth){ctx.save();ctx.globalAlpha=hgTan(u,.4,.8);const h=e.y+20-B*.88-Y;if(h>0)ctx.drawImage(im,2*HG_N+HG_N*.2,2,HG_N*.6,HG_N*.16,e.x-B*.3,Y,B*.6,h+B*.02);ctx.restore()}hgO('xa-nhat','loi',2,e.x,e.y+20,B,hgTan(u,.5,1),{ay:.88,sang:.45*hgTan(u,.05,.5)});hgO('bang-son','loi',1,e.x,e.y+22,640*(.6+.4*nvE(u/.2)),hgTan(u,.45,1),{ay:.88})}
  const f=Math.min(3,t<.25?0:t<.5?1:t<1.6?2+(t0*12|0)%2:3);anO(may,f,0,4,1,e.x+Math.sin(t0*1.3)*6,Y,S,A,{});anO(may,2,0,4,1,e.x-Math.sin(t0)*9,Y-22,S*.8,A*.7,{fx:1})},
 'van-ly-bang'(e){const im=anAnh('kpb2'),t=e.t;for(const [x,y,tr,z,fx] of [...(e.nui||[])].sort((a,b)=>a[1]-b[1])){const v=t-.7-tr;if(v<0)continue;const S=300*z;if(t<1.75){const c=v<.08?0:v<.16?1:2;anO(im,c,2,4,3,x,y+22,S,1,{ay:.98,fx,sy:.5+.5*nvE(v/.16)})}else{const u=t-1.75;anO(im,3,2,4,3,x,y-50-70*u,S*(1+u*.7),hgTan(u,.15,.7),{fx})}}
  if(t>1.75&&t<2.75){const u=t-1.75;hgO('bang-son','bang',1,e.x,e.y+24,820*(.6+.4*nvE(u/.2)),hgTan(u,.45,1),{ay:.88,sang:.3*hgTan(u,.05,.4)})}}});
// vòng ấn dưới chân
function anVong(){const S=ANS;if(!S)return;const q=S.n+Math.min(1,S.t/AN_NH),s=(150+58*q)*nvE(Math.min(1,(S.n*AN_NH+S.t)/.18));anO(anAnh('ac-nut-'+S.el),0,0,1,1,P.x,P.y,s,.55+.11*q,{})}
{const _=drawKPGround;drawKPGround=function(){_();if(SG)return;anVong();for(const D of soVeDS())if(D.G&&D.G.M&&D.G.s[SO_I.ANS])voi(D.G,anVong)}}
// chữ ấn: ấn vừa thành bật lớn trước ngực rồi bay về vòng quanh người
{const _=drawKP;drawKP=function(){const S=ANS;_();if(!S)return;const im=pbKinh(AN_MAU[S.el]);if(!im)return;const chu=AN_C[S.k].chu;
 for(let i=0;i<=S.n&&i<4;i++){const moi=i===S.n,v=moi?Math.min(1,S.t/AN_NH):1,g=-Math.PI/2+i*Math.PI/2+t0*1.1,ve=(x,y,z,a)=>{ctx.save();ctx.globalAlpha=a;ctx.drawImage(im,chu[i]*72,0,72,72,x-z/2,y-z/2,z,z);ctx.restore()};
  const X=P.x+Math.cos(g)*104,Y=P.y-72+Math.sin(g)*88,k=moi?nvE(Math.max(0,(v-.45)/.55)):1;ve(P.x+(X-P.x)*k,P.y-212+(Y-P.y+212)*k,moi?132-70*k+34*(1-Math.min(1,v*4)):62,moi?Math.min(1,v*5):.95)}}}
// dáng: chắp tay kết ấn, lúc thi triển thì đẩy chưởng
KP_IMG.ketan=loadImg('sprites/kp-ketan.webp');   // bốn cột = bốn ấn, cùng khuôn với kp-cast
{const _=kpSprite;kpSprite=function(){const K=P.ks,D=KP_DIM.cast;if(K&&K.k==='f-an0')return KP_IMG.ketan.naturalWidth?[KP_IMG.ketan,D[0],D[1],K.n|0]:[KP_IMG.cast,D[0],D[1],0];if(K&&K.k==='f-an1')return [KP_IMG.cast,D[0],D[1],HGP.t>.42?1:2];return _()}}
{const _=sprite;sprite=function(x,y,f,bob,sx,sy){if(!ANS||P.bongTat||P.ko>0||P.dash>0||P.hurt>0||P.ks)return _(x,y,f,bob,sx,sy);P.ks={k:'f-an0',n:Math.min(3,ANS.n),t:ANS.t/AN_NH,T:9,a:DIRANG[P.dir],ev:0,hit:new Set()};try{return _(x,y,f,bob,sx,sy)}finally{P.ks=null}}}
