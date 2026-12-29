// HUYẾT MẠCH YÊU THÚ: thứ tương tự linh căn của người. b.hm từ 5 đến 100 (%). Huyết mạch càng thuần: lên tầng càng nhanh, chỉ số cơ bản càng mạnh, đột phá càng dễ.
// Trên HM_TO (80%): mang hình dạng tổ tiên. Người chơi KHÔNG được biết con số này: không hiện ở đâu cả, để dành cho thần thức ở Nguyên Anh Kỳ.
// Từ HM_VUOT trở lên thì vùng đất không giới hạn được nó: ngay cả map tân thủ, sống đủ lâu cũng thành yêu thú cường đại.
const HM_TO=80,HM_VUOT=70,HM_HP=60;
const hmLoai=b=>!b.guard&&!/^(con|mac|xac)$/.test(b.yt||'');
const hmGieo=()=>{const r=Math.random();return r<.012?80+Math.random()*20:5+75*Math.random()**2.2};   // phần lớn 5–35%, 1,2% trên ngưỡng tổ tiên
const hmIv=b=>{const k=.93+.2*(b.hm||20)/100;return [0,0,0].map(()=>k+(Math.random()-.5)*.05)};
const hmToc=b=>.55+1.8*(b.hm===undefined?25:b.hm)/100;   // 25% là nhịp cũ, 100% nhanh gấp 2,35
const hmOdds=b=>((b.hm===undefined?25:b.hm)-25)/100*.4;
const hmTu=b=>(b.hm||0)>=40||Math.random()<.004;
const hmTo=b=>b.hm>=HM_TO;
const hmChon=C=>{let s=0;const W=C.map(b=>{const w=(5+(b.hm||20))**2;s+=w;return w});let r=Math.random()*s;for(let i=0;i<C.length;i++)if((r-=W[i])<0)return C[i];return C[0]};
function hmDat(b,h){b.hm=Math.max(5,Math.min(100,+h||hmGieo()));b.iv=null}
{const _=setBoarLv;setBoarLv=function(b,L){if(b.hmX||b.hm===undefined){b.hmX=0;b.hm=hmLoai(b)&&!b.fake?hmGieo():20;b.iv=null}_(b,L);
 if(hmTo(b)&&hmLoai(b)&&!b.fake){b.max=b.hp=Math.round(b.max*1.25);b.atk=Math.round(b.atk*1.2);b.def=Math.round(b.def*1.2)}}}
{const _=boarDie;boarDie=function(kb){const b=B;_(kb);if(b&&b.st==='dead')b.hmX=1}}   // con mọc lại sau này là con khác, gieo huyết mạch mới
{const _=yClone;yClone=function(b){_(b);for(const o of b.g&&b.g.fk||[])o.hm=b.hm}}
// tổ ảnh mờ phía sau con mang huyết mạch tổ tiên
{const _=drawBoar;drawBoar=function(){const b=B;if(hmTo(b)&&b.st!=='dead'&&!b.hid&&!b.to&&b.st!=='ken'){const im=ptI(tcSp(b));if(im.complete&&im.naturalWidth)ptO(tcSp(b),0,b.x,b.y-(b.h||0)+6,250*(b.sc||1)*(1+.03*Math.sin(t0*1.6)),(b.fake?.2:.26)+.08*Math.sin(t0*2.1))}_()}}

// ===== ĐỒNG TỘC HỘ PHÁP =====
// Khi một yêu thú đi tìm linh dược, nuốt thuốc hoặc nằm trong kén đột phá, đồng tộc quanh đó kéo tới canh. Huyết mạch của nó từ HM_HP trở lên thì Trúc Cơ cùng tộc cũng rời lãnh địa tới hộ pháp, xong việc mới về.
// Viết theo "con đang đột phá" (b.ev) chứ không theo cảnh giới, nên các đại cảnh giới sau dùng lại được. q.hoP: đang hộ pháp cho ai · q.hoN nhà cũ.
const HO_R=2200,HO_MAX=5,HO_TC=2;
const hoTam=b=>{const e=b.ev;if(e.k==='ken'||!e.path||!e.path.length)return [b.x,b.y];return e.path[e.path.length-1]};
const hoRanh=(q,b)=>q!==b&&ltOk(q)&&!q.ev&&!q.di&&!q.du&&!q.hoP&&!(q.thua>0)&&tcSp(q)===tcSp(b)&&!q.fake&&/^(idle|move|hide)$/.test(q.st);
const hoBon=q=>q.pk&&q.pk.m.length>1?q.pk.m.filter(o=>ltOk(o)&&!o.ev&&!o.lt&&!o.tc):q.yt==='qua'&&q.g?q.g.m.filter(o=>ltOk(o)&&!o.ev&&!o.lt&&!o.tc):[q];
function hoDat(q,b,s,i){const [cx,cy]=hoTam(b),a=i*2.4+(b.hoS||0),r=q.tc?200:135+(i%3)*28;let x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.66;const B0=B;B={};const ok=tcIn(s,()=>walkOK(x,y,1));B=B0;if(!ok){x=cx;y=cy+60}return [x,y]}
function hoGoi(q,b,s,i){const [x,y]=hoDat(q,b,s,i);if(!q.hoN)q.hoN=[q.hx,q.hy,q.pk?q.pk.hx:0,q.pk?q.pk.hy:0];q.hoP=b;q.hx=x;q.hy=y;if(q.pk){q.pk.hx=x;q.pk.hy=y}q.hid=0;if(q.st==='hide')q.st='idle';if(!ltGo(q,s,x,y,'ho')){hoTha(q,s,1);return 0}return 1}
function hoTha(q,s,im){const n=q.hoN;q.hoP=null;q.hoN=null;if(q.di&&q.di.k==='ho')q.di=null;if(n){q.hx=n[0];q.hy=n[1];if(q.pk){q.pk.hx=n[2];q.pk.hy=n[3]}}if(!im&&ltOk(q)&&!q.du&&Math.hypot(q.hx-q.x,q.hy-q.y)>120)ltGo(q,s,q.hx,q.hy,'ve')}
function hoTick(){for(const s of TC_SC){const A=tcArr(s),here=s===scene;if(!A.length)continue;
  for(const q of A)if(q.hoP&&(!ltOk(q)||!ltOk(q.hoP)||!q.hoP.ev))hoTha(q,s,!ltOk(q));
  for(const b of A){const e=b.ev;if(!e||e.ma||!ltOk(b))continue;e.hoT=(e.hoT||0)+1;if(e.hoT%3!==1)continue;if(!b.hoS)b.hoS=Math.random()*6;
   const G=A.filter(q=>q.hoP===b),[cx,cy]=hoTam(b),D=q=>Math.hypot(q.x-cx,q.y-cy);
   // vào kén rồi: các con canh dời theo chỗ kén
   if(e.k==='ken'&&!e.hoK){e.hoK=1;G.forEach((q,i)=>{const [x,y]=hoDat(q,b,s,i);q.hx=x;q.hy=y;if(q.pk){q.pk.hx=x;q.pk.hy=y}if(!q.di&&Math.hypot(q.x-x,q.y-y)>90)ltGo(q,s,x,y,'ho')})}
   let n=G.filter(q=>!q.tc).length;if(n<HO_MAX){const C=A.filter(q=>hoRanh(q,b)&&!q.tc&&!q.lt&&tcAble(q)&&D(q)<HO_R).sort((p,q)=>D(p)-D(q))[0];if(C)for(const q of hoBon(C))if(n<HO_MAX+2&&hoRanh(q,b)&&hoGoi(q,b,s,n+1))n++}
   if((b.hm||0)>=HM_HP){const t=G.filter(q=>q.tc).length;if(t<HO_TC){const C=A.filter(q=>hoRanh(q,b)&&ltTc(q)&&q.hp>q.max*.4).sort((p,q)=>D(p)-D(q))[0];if(C&&hoGoi(C,b,s,t*3+7)){C.hoL=C.lt||null;if(here&&(ltNear(b,1300)||ltNear(C,1300))){banner.s=bName(C)+' rời lãnh địa, hộ pháp cho tộc nhân!';banner.t=4;SFX.play('grunt')}else if(started&&P.lv>0)toast(TC_VN[s]+': '+bName(C)+' rời lãnh địa, đi về phía khí tức đồng tộc')}}}
   if(here&&!e.hoB&&A.some(q=>q.hoP===b&&!q.di)&&ltNear(b,950)){e.hoB=1;toast('Đồng tộc kéo về, vây quanh '+(e.k==='ken'?'kén':'kẻ sắp đột phá')+' hộ pháp!')}}}}
{const _=ltTick;ltTick=function(){hoTick();_()}}
const hoGan=q=>{const p=q.hoP;return P.ko<=0&&!(P.safe>0)&&!stealthOn()&&(Math.hypot(P.x-p.x,(P.y-p.y)*1.2)<360||Math.hypot(P.x-q.x,(P.y-q.y)*1.2)<250)};
{const _=updateBoar;updateBoar=function(dt){const q=B,p=q.hoP;if(!p||q.st==='dead'||!ltOk(p)||!p.ev){_(dt);return}
 const l=q.lt;q.lt=null;   // đang hộ pháp: tạm không bị lãnh thổ kéo về
 try{const xa=Math.hypot(q.x-p.x,q.y-p.y);
  if(/^(idle|move|hide)$/.test(q.st)&&!(q.stun>0)&&!q.du){
   if(hoGan(q)){q.di=null;q.hid=0;q.st='chase';if(!(q.hoK>t0)){q.hoK=t0+6;ltSay(q,'Hộ pháp!','#ff9a6a')}}
   else if(!q.di&&Math.hypot(q.x-q.hx,q.y-q.hy)>170&&!(q.hoV>t0)){q.hoV=t0+2;ltGo(q,scene,q.hx,q.hy,'ho')}}
  else if(q.st==='chase'&&!q.du&&!(q.pT>t0)&&xa>620&&!hoGan(q)){q.st='idle';q.tm=.4;ltGo(q,scene,q.hx,q.hy,'ho')}
  // Trúc Cơ hộ pháp cản luôn yêu thú Trúc Cơ khác tộc bén mảng tới
  if(q.tc&&!q.du&&/^(idle|move)$/.test(q.st)&&!(q.scn>t0)){q.scn=t0+1;const o=BOARS.find(o=>ltTc(o)&&ltOk(o)&&tcSp(o)!==tcSp(q)&&Math.hypot(o.x-p.x,o.y-p.y)<420);if(o)q.du={o,t:0}}
  _(dt)}finally{if(!q.lt&&l&&LT.includes(l))q.lt=l}}}
// đụng vào kén hoặc kẻ sắp đột phá: cả bọn canh cùng lao lên
{const _=hitBoar;hitBoar=function(d,o={}){const b=B,r=_(d,o);if(b&&b.ev&&!b.ev.ma&&!SG)for(const q of BOARS)if(q.hoP===b&&ltOk(q)&&/^(idle|move|hide)$/.test(q.st)){q.di=null;q.hid=0;q.st='chase'}return r}}
// bảng quản trị / máy thử
function hmTest(){if(!FIGHT())return 'Hãy ra Hoang Dã, Đầm hoặc Mỏ trước';const b=BOARS.filter(b=>ltOk(b)&&tcAble(b)&&!b.ev).sort((a,c)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(c.x-P.x,c.y-P.y))[0];if(!b)return 'Không có yêu thú gần đây';hmDat(b,95);setBoarLv(b,b.lv);return bName(b)+' gần nhất mang huyết mạch tổ tiên'}
