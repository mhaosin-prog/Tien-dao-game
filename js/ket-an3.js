// KẾT ẤN TRUNG PHẨM: người chơi tự chọn ba ấn Công / Khống / Hộ. Ấn đầu quyết định dạng chiêu, hai ấn sau cộng thêm hiệu quả, ba ấn giống nhau ra tuyệt kỹ.
//  Công · Thiên Phạt: dồn một chỗ, 700%          Khống · Lôi Ngục: vùng rộng trói địch, 520%          Hộ · Linh Thú: đứng cạnh đánh giúp 8 giây, 500% (Pháp Tướng để dành cho cảnh giới cao, ảnh ở kho/)
//  Mỗi ấn sau: Công +1/7 sát thương · Khống vùng rộng +15%, choáng +0,35 giây · Hộ hồi 8% Sinh Lực và 15% Linh Thuẫn
//  Tuyệt kỹ: Công ×3 = 900% · Khống ×3 thêm 15% sát thương · Hộ ×3 kéo dài 12 giây (750%)
const AN3_NH=.26,AN3_CHO=6,AN3_N={c:'Công',k:'Khống',h:'Hộ'},AN3_CHU={c:7,k:4,h:3},AN3_DANG={c:1,k:2,h:0},AN3_R={c:170,k:280,h:0},AN3_TAM={c:620,k:560,h:0};
const AN3_HE={};   // hình riêng từng hệ: {vc,vk,vh: vẽ trên · gc,gk,gh: vẽ dưới đất}, xem ket-an4.js
const AN3_TEN={loi:{c:'Thiên Phạt',k:'Lôi Ngục',h:'Lôi Lân Hộ Pháp',ccc:'Cửu Thiên Lôi Phạt',kkk:'Vạn Lôi Thiên Lao',hhh:'Lôi Lân Vương Giáng Thế'}};
const an3Ten=(el,s)=>{const T=AN3_TEN[el];return T[s]||T[s[0]]},an3Dem=(s,k)=>[...s.slice(1)].filter(q=>q===k).length;
const an3Luc=s=>(1+an3Dem(s,'c')/7)*(s==='kkk'?1.15:1);
function anThem3(d,C){anThem(d,C);d.hg=2;d.grade='Huyền Giai Trung Phẩm';d.minLv=HT_LV;d.huyet=HT_HUYET;d.cd=45;d.price=150000;const it=ITEMS['kp-'+d.k];it.grade=d.grade;it.price=d.price;it.sell=15000;
 it.sub=[['Thi triển','✋ Tự chọn 3 ấn, không cần vũ khí'],['Linh căn cần',EL_EM[d.el]+' '+EL_N[d.el]],['Cảnh giới cần','Trúc Cơ Hậu Kỳ'],['Lĩnh ngộ tốn','🩸 '+HT_HUYET+' Tổ Huyết'],['Hồi chiêu',d.cd+' giây'],['⚔️ Ấn đầu Công','700%, dồn một chỗ'],['🕸️ Ấn đầu Khống','520%, vùng rộng, trói chân'],['🛡️ Ấn đầu Hộ','500%, linh thú đánh giúp 8 giây'],['Ấn sau Công','+1/7 sát thương mỗi ấn'],['Ấn sau Khống','vùng rộng +15%, choáng +0,35 giây'],['Ấn sau Hộ','hồi 8% Sinh Lực, 15% Linh Thuẫn'],['Ba ấn giống nhau','ra tuyệt kỹ, mạnh nhất 900%']];
 it.desc=d.desc+' Bấm chiêu rồi chọn ba ấn, đủ ba thì tự thi triển; bấm lại nút chiêu để thi triển sớm. Trúng đòn sẽ vỡ một ấn. Cảm ứng linh căn càng cao càng mạnh, Nhập Thể đúng hệ ×1,2.'}
anThem3({k:'ngu-loi',n:'Ngũ Lôi Chính Pháp Ấn',w:['Ngũ','Lôi','Chính','Pháp'],el:'loi',ic:107,ink:'#e8d8ff',eff:'Tự chọn ba ấn Công, Khống, Hộ. Ấn đầu Công: thiên phạt giáng xuống một chỗ ×700%. Ấn đầu Khống: lôi ngục vây kín ×520%. Ấn đầu Hộ: gọi lôi lân đánh giúp ×500%. Hai ấn sau cộng thêm hiệu quả, ba ấn giống nhau ra tuyệt kỹ',desc:'Lôi có năm đường, đi đường nào là do bàn tay người kết ấn.'},{chu:[7,4,3,0],R:170,rg:620});
subBadgeReady(kpBooks);
{const _=anTai;anTai=k=>{_(k);if(k==='ngu-loi'){anAnh('an-loi-nguc');anAnh('an-loi-lan');hgI('xa-nhat','loi')}}}
// ===== nút chọn ấn =====
const anC=document.createElement('div');anC.id='anC';anC.hidden=true;anC.innerHTML='<div class="t"></div><div class="r"><button data-a="c">⚔️<span>Công</span></button><button data-a="k">🕸️<span>Khống</span></button><button data-a="h">🛡️<span>Hộ</span></button></div>';document.body.appendChild(anC);
anC.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-a]');if(!b)return;e.preventDefault();e.stopPropagation();an3Chon(b.dataset.a);b.classList.add('tap');setTimeout(()=>b.classList.remove('tap'),130)});
function an3Chon(a){const S=ANS;if(!S||!S.tp||!AN3_N[a]||S.chon.length+S.hang.length>=3)return;S.hang+=a;an3Ve()}
function an3Ve(){const S=ANS,on=!!(S&&S.tp);if(anC.hidden===on)anC.hidden=!on;if(!on)return;const s=S.chon+S.hang,v=s+Math.ceil(S.con);if(S.ve===v)return;S.ve=v;anC.querySelector('.t').innerHTML=(s?'<b>'+an3Ten(S.el,s)+'</b>':'<b>Chọn ấn đầu</b>')+' <i>'+[0,1,2].map(i=>s[i]?AN3_N[s[i]]:'·').join(' ')+'</i> <u>'+Math.ceil(S.con)+'</u>'}
// ===== bắt đầu, kết từng ấn, thi triển =====
{const _=anBat;anBat=function(i,d,id,man){const m=P.mp;_(i,d,id,man);const S=ANS;if(d.hg===2&&S&&S.k===d.k&&!S.tp){Object.assign(S,{tp:1,chon:'',hang:'',con:AN3_CHO,chu:[]});an3Ve()}}}
{const _=anTick;anTick=function(dt){const S=ANS;if(!S||!S.tp){_(dt);if(!SG)an3Ve();return}
 if(SG){S.g+=dt;if(S.hang){S.t+=dt;if(S.t>=AN3_NH){S.t=0;S.chon+=S.hang[0];S.chu.push(AN3_CHU[S.hang[0]]);S.hang=S.hang.slice(1);S.n=S.chon.length}}if(S.g>9||P.ko>0)ANS=null;return}
 if(P.ko>0||!FIGHT()||FD.to||P.lock||P.hvS||P.hvb||P.nhot){anVo('Ấn tan');an3Ve();return}P.atk=0;P.slT=Math.max(P.slT||0,.06);S.con-=dt;
 if(P.hurt>0){if(!S.dau){S.dau=1;S.hang='';S.t=0;if(S.n){S.n--;S.chon=S.chon.slice(0,-1);S.chu.pop();if(coDich())duGui('hy','-');floats.push({x:P.x,y:P.y-170,t:1,s:'Vỡ một ấn!',c:'#ffb0a0'});SFX.play('crack')}}an3Ve();return}S.dau=0;
 if(S.hang){if(!S.t){S.pose=AN3_DANG[S.hang[0]];S.chu[S.n]=AN3_CHU[S.hang[0]];if(coDich())duGui('hy',S.hang[0])}S.t+=dt;if(S.t>=AN3_NH){S.t=0;S.chon+=S.hang[0];S.hang=S.hang.slice(1);S.n=S.chon.length;SFX.play(S.n===3?'perfect':'swing',.9+S.n*.2);kpWave(P.x,P.y-4,110+S.n*45,HG_C[S.el],{lw:6+S.n*2});if(S.n===3){an3Tung();an3Ve();return}}}
 else if(S.som&&S.n){an3Tung();an3Ve();return}
 if(S.con<=0){if(S.n)an3Tung();else anVo('Hết giờ chọn ấn')}an3Ve()}}
{const _=anTung;anTung=function(man){const S=ANS;if(!S||!S.tp)return _(man);if(man)S.man=man;S.som=1}}
{const _=kpCast;kpCast=function(i,man){const S=ANS,id=P.kp.eq[i],d=id&&ITEMS[id]&&ITEMS[id].def;if(!SG&&S&&S.tp&&d&&d.k===S.k){if(man)S.man=man;if(S.n||S.hang)S.som=1;else if(S.con<AN3_CHO-.35){anVo('Thu ấn');an3Ve()}return}return _(i,man)}}
function an3Tung(){const S=ANS,s=S.chon,f=s[0],T=AN3_TAM[f],nt=NH&&NH.t>=NT_LE&&(NH.k===S.el||NH.k2===S.el)?1:0,man=S.man;let b=null,x=P.x,y=P.y;
 if(T){b=anMuc(T,man);if(b){x=b.x;y=b.y}else if(man&&man.dist){x=P.x+Math.cos(man.a)*man.dist;y=P.y+Math.sin(man.a)*man.dist}else{x=P.x+Math.cos(DIRANG[P.dir])*280;y=P.y+Math.sin(DIRANG[P.dir])*220}}
 KCD[S.k]=ADM&&ADM.cd?0:S.d.cd*(kpStage(S.id)===4?.85:1);kpAddExp(S.id,6*ngoF());if(coDich())duGui('hn',S.k,s.length,soR(P.x),soR(P.y),soR(x),soR(y),nt,b&&b.ng?1:0,s);
 const h=an3Dem(s,'h');if(h){P.hp=Math.min(ST.hp,P.hp+ST.hp*.08*h);if(khCo())P.kh=Math.min(khMax(),(P.kh||0)+khMax()*.15*h)}
 hgTen(an3Ten(S.el,s),[...s].map(q=>AN3_N[q]).join(' · ')+(s[2]&&s[0]===s[1]&&s[1]===s[2]?' · Tuyệt kỹ':''),HG_C[S.el]);ANS=null;an3Sinh(S.k,s,P.x,P.y,x,y,nt,b)}
function an3Sinh(k,s,x0,y0,x,y,nt,tg){const el=KPD[k].el,f=s[0],nk=an3Dem(s,'k'),a=Math.atan2(y-y0,x-x0),e={k:'hg',hk:k,ht:1,th:0,t:0,x,y,x0,y0,a,E:[el,''],s,tk:s==='ccc'||s==='kkk'||s==='hhh',m:an3Luc(s)*elPow(el)*(nt?AN_NT:1),R:AN3_R[f]*(1+.15*nk),nk,tu:1,tg,n:{},hits:new Map(),step:AN3_STEP[f],draw:(AN3_HE[el]||{})['v'+f]||AN3_VE[f],g:(AN3_HE[el]||{})['g'+f]||AN3_DAT[f],q:Math.random(),bolt:[]};
 if(SG)SG.nh=k;if(f!=='h')P.dir=hg2Huong(a);if(f==='h')for(let i=KPR.length-1;i>=0;i--)if(KPR[i].hk===k&&KPR[i].s&&KPR[i].s[0]==='h')KPR.splice(i,1);
 KPR.push(e);e.km=kpDmgMul(k);e.kbs=1;HGP={k,t:.5,q:{k:'f-an1',t:0,T:1}};SFX.play('perfect');SFX.play('voidOpen');shake(7,.4);kpWave(x0,y0-50,270,HG_C[el],{lw:15});kpWave(x0,y0-50,150,'#ffffff',{lw:8});kpBurst(hgHat(el),x0,y0-70,38,480,{r:70})}
// bóng của đối thủ
{const _=hgNhan;hgNhan=function(e){const k=e[0];if(k==='hy'){const S=ANS;if(!S||!S.tp)return;if(e[1]==='-'){S.hang='';S.t=0;if(S.n){S.n--;S.chon=S.chon.slice(0,-1);S.chu.pop()}}else if(AN3_N[e[1]]&&S.chon.length+S.hang.length<3){S.hang+=e[1];S.pose=AN3_DANG[e[1]]}return}
 const d=(k==='hk'||k==='hn')&&KPD[e[1]];if(!d||!d.an||d.hg!==2)return _(e);if(!(('kp-'+d.k) in P.kp.learned)||!hasEls(d))return;if(k==='hk'){_(e);if(ANS)Object.assign(ANS,{tp:1,chon:'',hang:'',con:9,chu:[]});return}
 const s=e[9],N=i=>soSo(e[i],-1e5,1e5,0);if(typeof s!=='string'||!/^[ckh]{1,3}$/.test(s))return;P.ks=null;P.atk=P.dash=0;anTai(d.k);ANS=null;const b=e[8]&&!AN?BOARS.find(b=>b.st!=='dead'):null;an3Sinh(d.k,s,N(3),N(4),b?b.x:N(5),b?b.y:N(6),e[7]?1:0,b)}}
// ===== luật =====
const an3Gan=(x,y,T)=>{if(TGT.b&&TGT.b.st!=='dead'&&BOARS.includes(TGT.b)&&!TGT.b.hid&&Math.hypot(TGT.b.x-x,TGT.b.y-y)<T)return TGT.b;let r=null,m=T;each(b=>{if(b.hid)return;const d=Math.hypot(b.x-x,b.y-y);if(d<m){m=d;r=b}});return r};
const an3Lech=(e,i)=>[Math.sin(i*2.4+e.q*6)*38,Math.cos(i*1.7+e.q*9)*18],an3Nhip=e=>e.tk?[9,.16]:[5,.22];   // chỗ rơi và nhịp của từng đòn nhỏ nhánh Công
const AN3_STEP={
 c(e,dt){const n=e.tk?9:5,B=.5+(n-1)*(e.tk?.16:.22),K=B+.55;e.K=K;anBam(e,dt,K-.15);
  for(let i=0;i<n;i++)hgLan(e,'l'+i,.5+i*(e.tk?.16:.22),()=>{hgNo(e,e.x,e.y,95,4/n,{kb:3});{const [lx,ly]=an3Lech(e,i);e.bolt.push([e.x+lx,e.y+ly,e.t,i%2])};shake(4,.14);SFX.play('hitH');kpBurst(hgHat(e.E[0]),e.x,e.y-20,10,420,{r:46});tcCrk(e.x+RA(-40,40),e.y+RA(-26,26),70)});
  hgLan(e,'n',K,()=>{hgNo(e,e.x,e.y,e.R,3,{to:1,kb:24,stun:.5+.35*e.nk});hgChan(e,e.tk?340:290,e.tk?22:17)});return e.t<K+3},
 k(e,dt){anBam(e,dt,.3);const R=e.R;e.K=3.75;if(e.t>.4&&e.t<e.K)each(b=>{if(b.boss||b.ta||b.ng||b.st==='tk')return;const dx=e.x-b.x,dy=e.y-b.y,D=Math.hypot(dx,dy);if(D<R*1.1&&D>70){const ox=b.x,oy=b.y,v=(e.tk?130:75)*dt/D;b.x+=dx*v;b.y+=dy*v;resolve(b,ox,oy,1)}});
  for(let i=0;i<8;i++)hgLan(e,'t'+i,.45+i*.4,()=>{hgNo(e,e.x,e.y,R,.45,{kb:0,stun:SG?.12:.42});kpWave(e.x,e.y-4,R*1.05,HG_C[e.E[0]],{lw:8,L:.4});shake(3,.15);SFX.play('hitH');const g=i*2.4,r=R*(.2+.09*i);e.bolt.push([e.x+Math.cos(g)*r,e.y+Math.sin(g)*r*.68,e.t,i%2])});
  hgLan(e,'n',e.K,()=>{hgNo(e,e.x,e.y,R,1.6,{to:1,kb:18,stun:.5+.35*e.nk});hgChan(e,R*1.05,15)});return e.t<e.K+2.6},
 h(e,dt){if(P.ko>0||!FIGHT())return false;const D=e.tk?12:8,n=e.tk?15:10;e.D=D;const q=Math.min(1,dt*6),v=V[P.dir]||[0,1],sx=v[0]>0?-1:v[0]<0?1:e.ben||1;e.ben=sx;if(e.hx===undefined){e.hx=P.x+sx*(e.tk?150:118);e.hy=P.y-14}e.hx+=(P.x+sx*(e.tk?150:118)-e.hx)*q;e.hy+=(P.y-14-e.hy)*q;e.x=P.x;e.y=P.y;
  if(e.c===undefined){e.c=0;e.cho=.7}e.cho-=dt;if(e.c<n&&e.cho<=0){const b=an3Gan(P.x,P.y,520);if(b){e.c++;e.cho=.78;e.danh={t:e.t,x0:e.hx,y0:e.hy,b,x:b.x,y:b.y}}else e.cho=.15}
  const A=e.danh;if(A&&!A.xong){if(A.b.st!=='dead'){A.x=A.b.x;A.y=A.b.y}if(e.t-A.t>=.22){A.xong=1;if(hgNo(e,A.x,A.y,90,.5,{kb:8,stun:.1+.1*e.nk})&&!SG&&khCo())P.kh=Math.min(khMax(),(P.kh||0)+khMax()*.02);e.bolt=[[A.x,A.y,e.t,1]];shake(4,.15);SFX.play('hitH');kpBurst(hgHat(e.E[0]),A.x,A.y-30,12,420,{r:50});tcCrk(A.x,A.y,65)}}
  return e.t<D+.5}};
// ===== vẽ (hệ Lôi) =====
const AN3_DAT={
 c(e){const u=e.t-(e.K||9);if(u<.1)anO(anAnh('ac-nut-'+e.E[0]),0,0,1,1,e.x,e.y,(e.tk?560:460)*nvE(e.t/.35),Math.min(1,e.t*4)*(.8+.18*Math.sin(t0*15)),{});if(u>.45)anH(e,3,1,e.x,e.y+acSau(e.x,e.y),e.tk?760:640,Math.min(1,(u-.45)*4)*hgTan(u,2,2.9),{ay:.785})},
 k(e){const u=e.t-(e.K||9),A=Math.min(1,e.t*4)*hgTan(u,0,.3),S=e.R*2.35;if(A>0){anO(anAnh('ac-nut-'+e.E[0]),0,0,1,1,e.x,e.y,S*1.08*nvE(e.t/.35),A,{});anO(anAnh('an-loi-nguc'),0,0,4,2,e.x,e.y,S*1.18*nvE(e.t/.5),A*.85,{ay:.855})}if(u>.3)anH(e,3,1,e.x,e.y+acSau(e.x,e.y),e.R*2.4,Math.min(1,(u-.3)*4)*hgTan(u,1.6,2.5),{ay:.785})},
 h(e){const A=Math.min(1,e.t*3)*hgTan(e.t,(e.D||8)-.3,(e.D||8)+.4);anO(anAnh('ac-nut-'+e.E[0]),0,0,1,1,P.x,P.y,(e.tk?380:300)*nvE(e.t/.4),A*(.5+.12*Math.sin(t0*6)),{})}};
const AN3_VE={
 c(e){const t=e.t,K=e.K||3,Y=Math.max(Math.min(e.y-350,e.y0-285),VIEW.y0+105),A=Math.min(1,t*4)*hgTan(t,K+.35,K+.95),u=t-K;
  for(const [x,y,T,k] of e.bolt){const v=t-T;if(v<.4)anTia(e,v<.06?0:1,x,y+8,k?270:310,hgTan(v,.16,.4),Y+10)}
  if(u>-.42&&u<0){const w=(u+.42)/.42;hgO('xa-nhat',e.E[0],0,e.x,e.y+14-(e.y-Y+80)*(1-w*w),e.tk?560:440,Math.min(1,w*5),{ay:.95,sang:.4})}
  if(u>=0&&u<1){anTia(e,2,e.x,e.y+6,Math.max(560,(e.y-Y)*1.42)*(e.tk?1.12:1)*(.8+.2*nvE(u/.12)),hgTan(u,.65,1),Y+10);if(e.tk)for(const j of [-1,1])anTia(e,2,e.x+j*215,e.y+30,430*(.8+.2*nvE(u/.12)),hgTan(u,.5,.9),Y+10)}
  if(t<K+.05)anH(e,t<.25?0:t<.9?1:2,0,e.x+Math.sin(t0*1.3)*6,Y,(e.tk?760:680)*(.6+.4*nvE(t/.5))+12*Math.sin(t0*13),A,{});else anH(e,3,0,e.x,Y,(e.tk?760:700)+170*u,A,{})},
 k(e){const t=e.t,K=e.K||3.75,u=t-K,R=e.R,n=e.tk?10:8,L=[];if(u<.5)for(let i=0;i<n;i++){const g=i/n*TAU+-1.57,v=t-.1-i*.05;if(v>0)L.push([e.x+Math.cos(g)*R,e.y+Math.sin(g)*R*.68,v,i])}for(const q of e.bolt)if(t-q[2]<.42)L.push([q[0],q[1],q[2],-1,q[3]]);L.sort((a,b)=>a[1]-b[1]);
  for(const [x,y,v,i,k] of L){if(i<0){anTia(e,t-v<.06?0:1,x,y+8,250,hgTan(t-v,.16,.42),y-320)}else anO(anAnh('an-loi-nguc'),v<.09?0:v<.3?1:u<0?2:3,0,4,2,x,y+18,(e.tk?300:265)*(.8+.2*nvE(v/.2)),Math.min(1,v*8)*hgTan(u,.12,.5),{ay:.9,fx:i%2,sy:v<.09?1:.45+.55*nvE((v-.09)/.2)})}
  {const S=(e.tk?380:320)*nvE(t/.5),y=e.y-165-8*Math.sin(t*3);if(u<0)anO(anAnh('an-loi-nguc'),t<.3?0:t<.9?1:2,1,4,2,e.x,y,S*(1+.05*Math.sin(t0*9)+Math.max(0,u+.5)*.35),Math.min(1,t*4),{});else if(u<.6)anO(anAnh('an-loi-nguc'),3,1,4,2,e.x,y,S*(1.2+u*1.3),hgTan(u,.15,.6),{})}
  if(u>=0&&u<.95){anTia(e,2,e.x,e.y+8,R*2.1*(.8+.2*nvE(u/.12)),hgTan(u,.55,.95),e.y-R*1.55);hgO('bang-son',e.E[0],1,e.x,e.y+22,R*2.2*(.6+.4*nvE(u/.2)),hgTan(u,.35,.8)*.8,{ay:.88})}},
 h(e){const t=e.t;for(const [x,y,T] of e.bolt){const v=t-T;if(v<.6){if(v<.42)anTia(e,v<.06?0:1,x,y+8,e.tk?300:260,hgTan(v,.16,.42),y-262);anH(e,v<.3?1:3,0,x,y-262,(e.tk?250:210)*nvE(Math.min(1,v*8+.4)),hgTan(v,.3,.6),{})}}
  an3Thu(e,'an-loi-lan')}};
// linh thú của nhánh Hộ, dùng chung cho mọi hệ. o.bay: độ cao khi bay (hàng 0 là vòng vỗ cánh)
function an3Thu(e,ten,o={}){const t=e.t,D=e.D||8,im=anAnh(ten),A=Math.min(1,t*3)*hgTan(t,D,D+.5),S=(e.tk?330:245)*nvE(t/.35)*(o.z||1),q=e.danh,w=q?t-q.t:9;
  // hiện ra gầm một tiếng, đứng hoặc bước theo chủ; đánh: thu mình, phóng, giáng móng, nhảy lùi về
  let x=e.hx||P.x,y=e.hy||P.y,r=0,c=o.bay?(t0*(P.moving?11:8)|0)%4:P.moving?2+(t0*6|0)%2:(t0*2.2|0)%2,fx=e.ben>0?0:1,cao=0;if(t<.65){r=1;c=3}
  if(w<.22){const u=w/.22,v=u*u;x=q.x0+(q.x-q.x0)*v;y=q.y0+(q.y-q.y0)*v;r=1;c=u<.3?0:1;cao=50*Math.sin(u*3.14);fx=q.x<q.x0}else if(w<.36){x=q.x+(q.x<q.x0?46:-46);y=q.y+4;r=1;c=2;fx=q.x<q.x0}else if(w<.62){const u=(w-.36)/.26,v=1-(1-u)**2,X=q.x+(q.x<q.x0?46:-46);x=X+(x-X)*v;y=q.y+(y-q.y)*v;r=1;c=1;cao=66*Math.sin(u*3.14);fx=q.x>q.x0}
  if(t>D)c=r?c:0;const B=o.bay?o.bay+7*Math.sin(t0*3.2):0,ay=o.bay?.5:.87;if(o.bay&&w>=.12&&w<.36)cao-=o.bay*.55;cao+=B;ctx.save();ctx.globalAlpha=.3*A;ctx.fillStyle='#0a0618';ctx.beginPath();ctx.ellipse(x,y+12,S*(o.bay?.2:.3),S*(o.bay?.05:.075),0,0,7);ctx.fill();ctx.restore();
  if(w<.22&&c===1)for(let j=2;j;j--)anO(im,1,1,4,2,x-(q.x-q.x0)*.13*j,y-(q.y-q.y0)*.13*j+16-cao,S,A*.3/j,{ay,fx});anO(im,c,r,4,2,x,y+16-cao,S,A,{ay,fx})}
