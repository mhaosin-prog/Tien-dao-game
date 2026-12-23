// Hắc Thủy Đàm: hồ nước đen rộng 112×84 ô ở phía nam Hoang Dã. Các đảo nối nhau bằng cầu gỗ, đường đá và bãi cát.
// Ba cổng vào từ Hoang Dã (tây, nam, đông). Nước nông lội được (chậm), nước sâu không qua được.
// Thủy triều: cứ 100 giây nước rút 40 giây, bãi cát lộ ra đi nhanh như đường; nước lên thì vẫn lội qua được, chỉ chậm. Không bao giờ bị kẹt.
const DW=112,DH=84,DWW=DW*TL,DWH=DH*TL,DK=20,DGW=DWW/DK,DGH=DWH/DK;
// [tên, tâm x, y, bán kính x, y (ô), kiểu đất, [tầng thấp, cao], tỉ lệ loài]
const DISL=[
 ['Bờ Bắc',56,4,62,5.6,'rung',[6,7],{vuon:3,xa:3,qua:2}],
 ['Rừng Đước',15,35,10.5,9,'rung',[7,9],{nhen:5,xa:3}],
 ['Đảo Trúc Sương',33,20,8.5,5.6,'rung',[7,8],{cao:4,xa:3}],
 ['Đảo Cổ Thụ',81,20,9.5,5.8,'rung',[7,8],{vuon:4,qua:3}],
 ['Phế Tích Thủy Phủ',97,37,9.6,9.4,'phe',[8,10],{bao:4,cao:3,nhen:2}],
 ['Huyền Đàm',56,43,8.4,5.6,'phe',[12,12],{}],
 ['Đầm Sen',20,62,11,8.4,'rung',[8,9],{coc:5,xa:3}],
 ['Cồn Nguyệt Sa',56,71,14,6.6,'cat',[9,10],{dieu:4,coc:3}],
 ['Bãi Hắc Thạch',92,63,11,8.6,'da',[9,11],{bao:4,dieu:4}],
 ['',44,29,3.2,2.4,'rung'],['',69,29,3.2,2.4,'phe'],['',37,43,3,2.6,'rung'],['',76,43.5,3,2.6,'phe'],['',39,57,3.2,2.6,'cat'],['',73,57,3.4,2.6,'da'],['',6,49,3.4,3,'rung'],['',106,51,3.4,3,'da'],['',56,57.4,3,2.2,'cat'],['',56,24,3.4,2.4,'phe']];
// đường: [kiểu, nửa bề rộng (ô), điểm...]  go = cầu gỗ, da = đường đá, cat = bãi cát theo triều, mon = lối mòn trên đảo
const DROAD=[
 ['mon',.9,[3,6],[14,6.4],[33,6],[56,6.6],[80,6],[98,6.4],[109,6]],
 ['go',.85,[14,6.4],[15,16],[14,27],[15,35]],['go',.85,[33,6],[33,13],[33,20]],['da',1.05,[56,6.6],[56,15],[56,24]],['go',.85,[80,6],[81,13],[81,20]],['da',1,[98,6.4],[98,17],[97,28],[97,37]],
 ['cat',1.1,[15,35],[24,27],[33,20]],['cat',1.1,[81,20],[90,27],[97,37]],
 ['go',.8,[33,20],[39,25],[44,29]],['go',.8,[44,29],[50,26],[56,24]],['go',.8,[56,24],[63,26],[69,29]],['go',.8,[69,29],[75,25],[81,20]],
 ['da',1.1,[56,24],[56,33],[56,43]],['da',1,[37,43],[46,43],[56,43]],['da',1,[56,43],[66,43],[76,43.5]],['da',1.1,[56,43],[56,50],[56,57.4],[56,71]],
 ['go',.85,[15,35],[26,40],[37,43]],['go',.85,[76,43.5],[86,41],[97,37]],
 ['cat',1,[44,29],[40,36],[37,43]],['cat',1,[69,29],[73,36],[76,43.5]],
 ['go',.8,[37,43],[37,50],[39,57]],['go',.8,[76,43.5],[76,50],[73,57]],
 ['cat',1.1,[39,57],[29,60],[20,62]],['cat',1.1,[73,57],[82,60],[92,63]],['go',.85,[39,57],[47,63],[56,71]],['go',.85,[73,57],[65,63],[56,71]],
 ['go',.85,[15,35],[7,41],[6,49],[11,57],[20,62]],['da',1,[97,37],[105,43],[106,51],[101,58],[92,63]],
 ['cat',1.15,[20,62],[31,71],[42,74],[56,71]],['cat',1.15,[92,63],[82,71],[70,74],[56,71]]];
// cổng: [x, y ở Hoang Dã, chỗ hiện ra ở Hoang Dã, x, y ở Hắc Thủy Đàm]
const DGATE=[[6.2,62,9.6,62,14,4.1],[48,69,48.1,66.2,56,4.1],[90.4,61.5,86.6,61.8,98,4.1]].map((g,i)=>({i,x:g[0]*TL,y:g[1]*TL,ox:g[2]*TL,oy:g[3]*TL,dx:g[4]*TL,dy:g[5]*TL,n:['Cổng Tây','Cổng Nam','Cổng Đông'][i]}));
// vật thể riêng của đầm (ảnh vẽ): [x, y, rộng, cao] trong maps/dam-vat.webp và chiều cao khi vẽ
const damVat=loadImg('maps/dam-vat.webp'),DA={"duoc":[0,0,213,250],"lieu":[217,0,242,250],"kho":[463,0,250,246],"non":[717,0,174,250],"say":[0,254,219,250],"nam":[223,254,220,250],"sen":[447,254,250,192],"la":[701,254,250,182],"dalon":[0,508,235,250],"danho":[239,508,250,195],"tinh":[493,508,241,250],"go":[738,508,250,174],"cot":[0,762,132,250],"cotnga":[136,762,250,189],"den":[390,762,127,250],"bia":[521,762,191,250],"cong":[0,1016,500,456],"tuong":[504,1016,380,500],"thuyen":[0,1520,500,466],"dan":[504,1520,500,385]},
 DAH={duoc:205,lieu:210,kho:205,non:120,say:84,nam:62,sen:44,la:40,dalon:165,danho:84,tinh:125,go:64,cot:170,cotnga:92,den:120,bia:112,cong:350,tuong:270,thuyen:230,dan:165};
const DBZ={x:56*TL,y:43*TL,r:9.4*TL,k:.7};
let DAM=null,DAM_B=[],DAM_D=[],damG=1;
const TIDE_T=100,TIDE_L=40;
const damTide=()=>{const t=(t0%TIDE_T),a=TIDE_T-TIDE_L;return t<a-6?1:t<a?(a-t)/6:t<TIDE_T-6?0:1-(TIDE_T-t)/6};   // 1 = nước lên, 0 = nước rút
function damBuild(){
 if(DAM)return DAM;const N=DGW*DGH,D={land:new Float32Array(N).fill(9999),isl:new Uint8Array(N),go:new Float32Array(N).fill(9999),da:new Float32Array(N).fill(9999),cat:new Float32Array(N).fill(9999),mon:new Float32Array(N).fill(9999),T:new Uint8Array(N),obj:[],col:null,deco:[],groups:[],safe:null};
 let seed=77;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296},pick=a=>a[(rnd()*a.length)|0];
 // khoảng cách tới bờ các đảo
 DISL.forEach((s,i)=>{const m=Math.min(s[3],s[4])*TL,cx=s[1]*TL,cy=s[2]*TL,rx=s[3]*TL,ry=s[4]*TL,x0=Math.max(0,((cx-rx-340)/DK)|0),x1=Math.min(DGW-1,((cx+rx+340)/DK)|0),y0=Math.max(0,((cy-ry-340)/DK)|0),y1=Math.min(DGH-1,((cy+ry+340)/DK)|0);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const X=(x+.5)*DK,Y=(y+.5)*DK,q=(Math.hypot((X-cx)/rx,(Y-cy)/ry)-1)*m,k=y*DGW+x;if(q<D.land[k]){D.land[k]=q;D.isl[k]=i}}});
 for(let k=0;k<N;k++)if(D.land[k]<400){const x=(k%DGW)*DK,y=((k/DGW)|0)*DK;D.land[k]+=(wns(x/210+3,y/210)-.5)*130+(wns(x/70,y/70+9)-.5)*46}
 // đường
 for(const R of DROAD){const G=D[R[0]],hw=R[1]*TL,p=R.slice(2);for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c,n=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])*TL/16);
  for(let j=0;j<=n;j++){const t=j/n,t2=t*t,t3=t2*t,q=u=>.5*(2*b[u]+(c[u]-a[u])*t+(2*a[u]-5*b[u]+4*c[u]-e[u])*t2+(3*b[u]-a[u]-3*c[u]+e[u])*t3),X=q(0)*TL,Y=q(1)*TL,W=hw+(R[0]==='cat'?(wns(X/90,Y/90)-.3)*50:0),r=Math.ceil((hw+130)/DK),gx=(X/DK)|0,gy=(Y/DK)|0;
   for(let y=Math.max(0,gy-r);y<=Math.min(DGH-1,gy+r);y++)for(let x=Math.max(0,gx-r);x<=Math.min(DGW-1,gx+r);x++){const d=Math.hypot((x+.5)*DK-X,(y+.5)*DK-Y)-W,k=y*DGW+x;if(d<G[k])G[k]=d}}}}
 // loại ô: 0 nước sâu, 1 nước nông, 2 đất, 3 cầu gỗ, 4 bãi cát, 5 đường đá
 for(let k=0;k<N;k++){const l=D.land[k];D.T[k]=l<0?2:D.da[k]<0?5:D.go[k]<0?3:D.cat[k]<0?4:l<95||D.cat[k]<34||D.da[k]<22?1:0}
 DAM=D;
 const near=(x,y)=>Math.min(damF(D.go,x,y),damF(D.da,x,y),damF(D.cat,x,y),damF(D.mon,x,y)),COL=[];
 const SP={bambooC:1.15,bambooS:1.2,bush:.95,rockBig:.95,rockA:.95,rockB:.95,pine1:1.5,pine2:1.5,oak1:1.6,oak2:1.6,fbush:1,thorn1:.9,thorn2:.9,mush:.7,log:.9,stump:.8,tomb0:1.1,tomb1:1,tablet:1.1,lanT:1.1,lanS:1.1,fern1:.7,fern3:.75,tallG1:.8,tallG2:.8,mossA:.7,mossB:.7,pebA:.7,pebB:.7,shrub:.7};
 const add=(n,x,y,col,sc=1,flip)=>{const r=DA[n]||A[n],s=DA[n]?DAH[n]/r[3]*sc:TL/113*SP[n]*sc;D.obj.push({n,x,y,w:r[2]*s,h:r[3]*s,flip:flip===undefined?rnd()<.5:flip,own:DA[n]?1:0});if(col)COL.push([x,y-col[1]*.4,col[0],col[1]])};
 const TREE={rung:['duoc','lieu','duoc','oak2','kho'],phe:['cot','bia','cotnga','kho','dalon','cot'],cat:['danho','kho','danho','bush'],da:['dalon','tinh','dalon','danho','kho']},CR={rung:[38,24],phe:[34,20],cat:[34,20],da:[48,24]},
  TRI={0:['pine1','duoc','oak1','lieu','pine2'],1:['duoc','duoc','duoc','kho','non'],2:['bambooC','bambooS','bambooC','lieu'],3:['lieu','lieu','kho','oak1'],6:['lieu','duoc','bambooC']},   // mỗi đảo một kiểu rừng
  LOW={rung:['fern1','nam','tallG1','non','mossA','shrub','fern3','nam'],phe:['mossB','nam','tallG2','mossA','cotnga'],cat:['go','pebB','tallG1','pebA'],da:['pebA','danho','thorn2','tinh']},LSC={cotnga:.62,danho:.6,tinh:.5};
 // ===== công trình lớn: tìm chỗ đất trống gần điểm muốn đặt, không chắn đường =====
 const BIG=[],big=(n,tx,ty,col,sh)=>{let bst=null,bd=1e9;for(let r=0;r<=460;r+=30)for(let a=0;a<6.28;a+=.35){const X=tx*TL+Math.cos(a)*r,Y=ty*TL+Math.sin(a)*r,l=damF(D.land,X,Y);if(sh?l<14||l>70:l>-90)continue;if(near(X,Y)<col[0]+26||near(X,Y-40)<30||BIG.some(b=>Math.hypot(b[0]-X,b[1]-Y)<260)||DGATE.some(g=>Math.hypot(g.dx-X,g.dy-Y)<330))continue;if(r<bd){bd=r;bst=[X,Y]}}if(bst){add(n,bst[0],bst[1],col);BIG.push(bst)}return bst};
 D.dan=[[20,65],[97,41],[56,74],[33,17.6]].map(q=>big('dan',q[0],q[1],[92,40])).filter(Boolean);
 for(const q of [[93,33],[101,42],[81,17],[88,60]])big('tuong',q[0],q[1],[78,36]);
 for(const q of [[47,77],[8,38],[84,69],[27,16],[100,56],[13,70]])big('thuyen',q[0],q[1],[96,30],1);
 // cổng đá: ba cổng dịch chuyển và lối vào Phế Tích; hai trụ chặn, giữa đi lọt
 const arch=(X,Y,sc)=>{add('cong',X,Y,null,sc,false);for(const s of [-1,1])COL.push([X+s*132*sc,Y-10,68*sc,17])};
 for(const g of DGATE)arch(g.dx,g.dy+22,1);{let X=97*TL,Y=31*TL,b=1e9;for(let x=93*TL;x<101*TL;x+=8){const d=damF(D.da,x,Y);if(d<b){b=d;X=x}}arch(X,Y,1.3);BIG.push([X,Y])}
 // vật cản lớn: chừa đường đi, chừa bãi giữa đảo, chừa cổng
 for(let j=0,y=30;y<DWH-40;y+=62,j++)for(let x=20+(j&1)*52;x<DWW-20;x+=104){const X=x+(rnd()-.5)*40,Y=y+(rnd()-.5)*22,l=damF(D.land,X,Y);if(l>-46)continue;const i=D.isl[damK(X,Y)],s=DISL[i],kd=s[5];
  if(near(X,Y)<54||i===5||BIG.some(b=>Math.hypot(b[0]-X,(b[1]-Y)*(Y>b[1]?.7:1.3))<190))continue;if(i&&Math.hypot((X/TL-s[1])/s[3],(Y/TL-s[2])/s[4])<.36)continue;if(DGATE.some(g=>Math.hypot(g.dx-X,g.dy-Y)<230))continue;
  const nz=wns(X/330+5,Y/290)*.6+wns(X/120,Y/110+4)*.4;if(nz<(kd==='rung'?.46:kd==='da'?.55:.6))continue;add(pick(TRI[i]||TREE[kd]),X,Y,CR[kd],.9+rnd()*.25)}
 for(let i=0;i<1500;i++){const X=rnd()*DWW,Y=rnd()*DWH,l=damF(D.land,X,Y);if(l>-24||near(X,Y)<16)continue;const s=DISL[D.isl[damK(X,Y)]];if(D.isl[damK(X,Y)]===5&&rnd()<.8)continue;{const n=pick(LOW[s[5]]);if(BIG.some(b=>Math.hypot(b[0]-X,(b[1]-Y)*1.6)<130))continue;add(n,X,Y,null,(.85+rnd()*.35)*(LSC[n]||1))}}
 // cột đá quanh đài Huyền Đàm, đèn đá ở đầu các đường đá
 for(let i=0;i<10;i++){const a=i/10*6.283+.31;const X=DBZ.x+Math.cos(a)*7.2*TL,Y=DBZ.y+Math.sin(a)*4.7*TL;if(near(X,Y)>26)add(i%2?'den':'cot',X,Y,[24,14],i%2?1:.95)}
 for(const g of DGATE){add('den',g.dx-150,g.dy+92,[20,12]);add('den',g.dx+150,g.dy+92,[20,12])}
 D.obj.sort((a,b)=>a.y-b.y);
 // lưới va chạm: vật cản đánh thẳng vào ô, rồi loang từ cổng: ô không tới được thì khoá lại
 const B=D.block=new Uint8Array(N);for(const c of COL){const x0=((c[0]-c[2])/DK)|0,x1=((c[0]+c[2])/DK)|0,y0=((c[1]-c[3])/DK)|0,y1=((c[1]+c[3])/DK)|0;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(x>=0&&y>=0&&x<DGW&&y<DGH&&(((x+.5)*DK-c[0])/c[2])**2+(((y+.5)*DK-c[1])/c[3])**2<1.05)B[y*DGW+x]=1}
 for(let k=0;k<N;k++){const x=k%DGW,y=(k/DGW)|0;if(!D.T[k]||y<4||x<3||x>DGW-4||y>DGH-4)B[k]=1}
 const S=D.reach=new Uint8Array(N),q=[damK(DGATE[1].dx,DGATE[1].dy+60)];S[q[0]]=1;while(q.length){const c=q.pop();for(const d of [1,-1,DGW,-DGW]){const n=c+d;if(n>=0&&n<N&&!B[n]&&!S[n]){S[n]=1;q.push(n)}}}
 // hoa sen, lá súng, lau sậy trên nước
 for(let i=0;i<2600;i++){const X=rnd()*DWW,Y=rnd()*DWH,l=damF(D.land,X,Y);if(l<8||near(X,Y)<22||DBZ&&((X-DBZ.x)/(DBZ.r+60))**2+((Y-DBZ.y)/(DBZ.r*DBZ.k+60))**2<1)continue;const sen=Math.hypot(X/TL-20,(Y/TL-62)*1.2)<18;if(!sen&&(l>330||rnd()<.45))continue;D.deco.push([rnd()<(sen?.32:.12)?'sen':rnd()<.3?'lau':'la',X,Y,12+rnd()*16,rnd()*6.28])}
 D.deco.sort((a,b)=>a[2]-b[2]);
 return D}
const damK=(x,y)=>Math.max(0,Math.min(DGH-1,(y/DK)|0))*DGW+Math.max(0,Math.min(DGW-1,(x/DK)|0));
function damF(G,x,y){   // nội suy mượt giữa các ô
 const u=Math.max(0,Math.min(DGW-1.001,x/DK-.5)),v=Math.max(0,Math.min(DGH-1.001,y/DK-.5)),i=u|0,j=v|0,a=u-i,b=v-j,k=j*DGW+i,k2=j<DGH-1?k+DGW:k;return (G[k]*(1-a)+G[k+1]*a)*(1-b)+(G[k2]*(1-a)+G[k2+1]*a)*b}
function walkDam(x,y,boar){if(x<0||y<0||x>=DWW||y>=DWH)return false;const k=((y/DK)|0)*DGW+((x/DK)|0);
 if(boar&&B&&B.yt==='mac')return ((x-DBZ.x)/(DBZ.r+70))**2+((y-DBZ.y)/(DBZ.r*DBZ.k+60))**2<1;   // Mặc Lân Mãng bơi được trong đầm của nó
 if(DAM.block[k]||!DAM.reach[k])return false;return !(boar&&y<7.4*TL&&DGATE.some(g=>Math.abs(g.dx-x)<260))}   // yêu thú không chắn cổng
const damT=(x,y)=>DAM?DAM.T[damK(x,y)]:2;
function damWet(x,y){const t=damT(x,y);return t===1?1:t===4?damTide():0}   // 0 khô … 1 nước nông
const damSlow=()=>scene==='dam'&&P.dash<=0?1-.28*damWet(P.x,P.y):1;
// ===== nền: tính theo điểm ảnh khối 4px từ các trường khoảng cách, giữ nét điểm ảnh =====
const DCH=480,DCC=new Map();let dcT=0,dcF=0;
const DLAND={rung:[[44,66,46],[54,80,52],[36,54,42]],phe:[[74,82,86],[88,97,100],[60,68,74]],cat:[[158,150,120],[172,164,134],[142,133,106]],da:[[50,52,62],[62,65,76],[40,41,50]]};
function damPix(p,o,X,Y,px,py){
 const D=DAM,h=whs(px,py),n=(wns(X/26,Y/26)-.5)*22+(h-.5)*5,l=damF(D.land,X,Y)+n,go=damF(D.go,X,Y),da=damF(D.da,X,Y)+n*.35,ca=damF(D.cat,X,Y)+n;let c;
 if(l<0){const s=DISL[D.isl[damK(X,Y)]][5],K=DLAND[s],m=wns(X/95+40,Y/95)+(h-.5)*.25;c=m>.62?K[1]:m<.36?K[2]:K[0];
  if(s==='phe'){const u=((X%80)+80)%80,v=((Y+((X/80|0)&1)*26)%52+52)%52;if(u<4||v<4)c=[48,56,60];else if(wns(X/150,Y/150+7)>.64)c=[52,72,54]}
  const mo=Math.min(damF(D.mon,X,Y)+n*.8,s==='rung'||s==='cat'?Math.min(go,da,ca)+n*.8:99);if(mo<0)c=mo<-9?(s==='cat'?[186,176,142]:[96,86,68]):s==='cat'?[140,130,102]:[74,68,54];
  if(l>-7)c=[126,146,138];else if(l>-22)c=s==='cat'?[128,118,92]:[52,50,44]}
 else if(da<0){const u=((X%64)+64)%64,v=((Y+((X/64|0)&1)*22)%44+44)%44;c=da>-7?[44,52,58]:u<4||v<4?[58,66,70]:h>.8?[104,114,114]:[90,99,102];if(wns(X/60,Y/60+3)>.7)c=[64,84,66]}
 else if(ca<0&&go>0)c=ca>-10?[112,112,92]:h>.75?[166,156,124]:[150,141,110];
 else{const sh=Math.min(l/95,(ca+0)/34<1?ca/34:1,da/22),w=wns(X/120+9,Y/54),w2=wns(X/38,Y/15+20);
  if(sh<1){const t=sh<.5?0:1;c=t?[24,58,68]:[34,76,84];if(l<7||ca<6||da<5)c=[92,136,140];else if(w2>.74)c=t?[34,72,82]:[50,96,102]}
  else{c=w>.62?[13,30,42]:w<.36?[8,18,28]:[10,24,35];if(w2>.8)c=[20,44,58]}}
 if(go<0&&l>-30){c=null;p[o]=p[o+1]=p[o+2]=0;p[o+3]=255;const u=((X+Y*.0)%22+22)%22;c=go>-9?[52,38,28]:u<3?[62,46,34]:h>.82?[128,100,72]:[108,82,58]}   // ván gỗ
 p[o]=c[0];p[o+1]=c[1];p[o+2]=c[2];p[o+3]=255}
function damDeco(g,d){const [k,x,y,s,a]=d,n=k==='lau'?'say':k,r=DA[n],h=DAH[n]*(.7+s/40),w=h*r[2]/r[3];g.save();g.translate(x,y);if(a>3.14)g.scale(-1,1);if(n!=='say')g.globalAlpha=.96;g.drawImage(damVat,r[0],r[1],r[2],r[3],-w/2,-h*(n==='say'?.95:.6),w,h);g.restore()}
function damChunk(i,j){const key=i+j*64;let c=DCC.get(key);if(c){c.t=++dcT;return c}
 const n=DCH/4,s=mkC(n,n),q=s.getContext('2d'),I=q.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++)damPix(I.data,(y*n+x)*4,i*DCH+x*4+2,j*DCH+y*4+2,i*n+x,j*n+y);q.putImageData(I,0,0);
 const m=mkC(DCH,DCH),g=m.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(s,0,0,DCH,DCH);g.setTransform(1,0,0,1,-i*DCH,-j*DCH);
 for(const d of DAM.deco)if(d[1]>i*DCH-60&&d[1]<i*DCH+DCH+60&&d[2]>j*DCH-60&&d[2]<j*DCH+DCH+70)damDeco(g,d);
 c={c:m,t:++dcT};DCC.set(key,c);if(DCC.size>32){let o=null;for(const [k,v] of DCC)if(!o||v.t<o[1])o=[k,v.t];DCC.delete(o[0])}return c}
function drawDamGround(){
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=GFX_SQ();const n=v=>Math.floor(v/DCH),mx=Math.ceil(DWW/DCH)-1,my=Math.ceil(DWH/DCH)-1,x0=Math.max(0,n(VIEW.x0)),x1=Math.min(mx,n(VIEW.x1)),y0=Math.max(0,n(VIEW.y0)),y1=Math.min(my,n(VIEW.y1));
 for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++)ctx.drawImage(damChunk(i,j).c,i*DCH-.3,j*DCH-.3,DCH+.6,DCH+.6);
 const t=t0,td=damTide();
 // triều lên: phủ lớp nước mỏng lên bãi cát; gợn sáng trôi trên mặt nước
 const st=40;if(td>.02){ctx.fillStyle='rgba(30,84,96,'+.6*td+')';ctx.beginPath();for(let y=Math.floor(VIEW.y0/st)*st;y<VIEW.y1;y+=st)for(let x=Math.floor(VIEW.x0/st)*st;x<VIEW.x1;x+=st){const T=DAM.T[damK(x+20,y+20)];if(T===4){ctx.moveTo(x+48,y+20);ctx.ellipse(x+20,y+20,30,25,0,0,7)}}ctx.fill()}
 ctx.lineWidth=2.2;ctx.lineCap='round';ctx.strokeStyle='rgba(150,215,220,.26)';ctx.beginPath();
 for(let y=Math.floor(VIEW.y0/70)*70;y<VIEW.y1+70;y+=70)for(let x=Math.floor(VIEW.x0/110)*110;x<VIEW.x1+110;x+=110){const h=whs(x,y),k=(t*.16+h)%1,X=x+h*90+Math.sin(t*.5+h*6)*14,Y=y+whs(y,x)*60,T=damT(X,Y);if(T>1&&!(T===4&&td>.6))continue;const w=26*Math.sin(k*Math.PI);if(w<4)continue;ctx.moveTo(X-w,Y);ctx.quadraticCurveTo(X,Y-5,X+w,Y)}ctx.stroke();
 for(const g of DGATE)damGateFx(g.dx,g.dy);
 if(++dcF%5===0){for(let j=Math.max(0,y0-1);j<=Math.min(my,y1+1);j++)for(let i=Math.max(0,x0-1);i<=Math.min(mx,x1+1);i++)if(!DCC.has(i+j*64)&&DCC.size<32){damChunk(i,j);return}}
}
function damGateFx(x,y){if(x<VIEW.x0-120||x>VIEW.x1+120||y<VIEW.y0-120||y>VIEW.y1+120)return;const t=t0;ctx.save();ctx.translate(x,y);glow('60,210,220',0,0,86,46,.5+.12*Math.sin(t*3));ctx.scale(1,.5);ctx.lineWidth=5;for(let i=0;i<3;i++){ctx.strokeStyle='rgba(120,240,240,'+(.85-.22*i)+')';ctx.beginPath();ctx.arc(0,0,58-i*15,t*(1.4+i*.5)*(i%2?-1:1),t*(1.4+i*.5)*(i%2?-1:1)+4.4);ctx.stroke()}ctx.fillStyle='rgba(8,30,40,.7)';ctx.beginPath();ctx.arc(0,0,24,0,7);ctx.fill();ctx.restore()}
function damGateTag(x,y,s){if(Math.hypot(P.x-x,P.y-y)>620)return;ctx.save();ctx.font='bold 15px system-ui';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.75)';ctx.strokeText(s,x,y-46);ctx.fillStyle='#9ff0f0';ctx.fillText(s,x,y-46);ctx.restore()}
{const _g=drawWildGround;drawWildGround=function(){_g();for(const g of DGATE)damGateFx(g.x,g.y)}}
// ngả màu vật thể cho hợp không khí đầm (dựng một lần)
let damAtlas=null;function damAt(){if(damAtlas)return damAtlas;if(!atlasImg.naturalWidth)return null;const c=mkC(atlasImg.naturalWidth,atlasImg.naturalHeight),g=c.getContext('2d');g.drawImage(atlasImg,0,0);g.globalCompositeOperation='multiply';g.fillStyle='#8fb0b8';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(atlasImg,0,0);return damAtlas=c}
const DGL={den:[.52,.42,.5,1],nam:[.62,.75,.32,.8],tinh:[.62,.6,.34,.8],dan:[.8,.55,.42,.5]};   // vật phát sáng: [cao, bán kính, độ đậm, tỉ lệ dẹt]
function damObjs(){const out=[],at=damAt();if(at)for(const o of DAM.obj)if(o.x+o.w/2>VIEW.x0&&o.x-o.w/2<VIEW.x1&&o.y>VIEW.y0&&o.y-o.h<VIEW.y1)out.push({y:o.y,f:()=>{const r=o.own?DA[o.n]:A[o.n];ctx.save();if(o.h>95&&P.y<o.y&&P.y-18>o.y-o.h&&Math.abs(P.x-o.x)<o.w*.46)ctx.globalAlpha=o.n==='cong'?.75:.5;   // người đứng sau: vật mờ đi
  ctx.translate(o.x,0);if(o.flip)ctx.scale(-1,1);ctx.drawImage(o.own?damVat:at,r[0],r[1],r[2],r[3],-o.w/2,o.y-o.h,o.w,o.h);ctx.restore();const G=DGL[o.n],dry=o.n==='dan'&&DAM.dan.some((q,i)=>q[0]===o.x&&DSP[i].cd>0);if(dry){ctx.fillStyle='rgba(40,52,56,.8)';ctx.beginPath();ctx.ellipse(o.x,o.y-o.h*.845,o.w*.17,o.h*.075,0,0,7);ctx.fill()}else if(G)glow('70,240,220',o.x,o.y-o.h*G[0],o.h*G[1],o.h*G[1]*G[3],G[2]*(.8+.2*Math.sin(t0*2.2+o.x)))}});
 const rip=(x,y,w,s)=>out.push({y:y+.6,f:()=>{ctx.save();ctx.fillStyle='rgba(30,72,82,'+.55*w+')';ctx.beginPath();ctx.ellipse(x,y+1,26*s,9*s,0,0,7);ctx.fill();ctx.strokeStyle='rgba(170,225,228,'+.6*w+')';ctx.lineWidth=2;for(const k of [0,.5]){const q=(t0*.9+k)%1;ctx.globalAlpha=1-q;ctx.beginPath();ctx.ellipse(x,y+1,(20+20*q)*s,(7+7*q)*s,0,0,7);ctx.stroke()}ctx.restore()}});
 if(P.dash<=0&&!phuHide()){const w=damWet(P.x,P.y);if(w>.1)rip(P.x,P.y,w,1)}
 for(const b of BOARS)if(b.st!=='dead'&&!(b.h>10)&&!b.hid&&b.yt!=='mac'&&b.x>VIEW.x0&&b.x<VIEW.x1&&b.y>VIEW.y0&&b.y<VIEW.y1){const w=damWet(b.x,b.y);if(w>.1)rip(b.x,b.y,w,1.3*(b.sc||1))}
 return out}
{const _v=visObjs;visObjs=function(){return scene==='dam'?damObjs():_v()}}
// sương mù trôi và đom đóm
{const _t=drawFxTop;drawFxTop=function(){_t();if(scene==='wild')for(const g of DGATE)damGateTag(g.x,g.y,'Hắc Thủy Đàm');if(scene!=='dam')return;for(const g of DGATE)damGateTag(g.dx,g.dy+150,'Về Hoang Dã · '+g.n.replace('Cổng ',''));dspDraw();
 const f=gfxFx();if(!f)return;const W=VIEW.x1-VIEW.x0,H=VIEW.y1-VIEW.y0;for(let i=0;i<(f>1?6:3);i++){const sp=9+i*3,w=W+700,x=VIEW.x0-350+(((i*431+t0*sp-VIEW.x0*.9)%w)+w)%w,y=VIEW.y0+(((i*197-VIEW.y0*.9)%(H+200))+H+200)%(H+200)-60;glow('150,190,200',x,y,330,90,.13+.04*Math.sin(t0*.6+i))}
 ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const x=VIEW.x0+(((i*173+Math.sin(t0*.7+i)*40-VIEW.x0)%W)+W)%W,y=VIEW.y0+(((i*97+Math.cos(t0*.5+i*2)*30-VIEW.y0)%H)+H)%H,a=.5+.5*Math.sin(t0*2.4+i*1.7);ctx.fillStyle='rgba(120,255,220,'+.7*a+')';ctx.fillRect(x-2,y-2,4,4);ctx.fillStyle='rgba(80,220,200,'+.16*a+')';ctx.beginPath();ctx.arc(x,y,11,0,7);ctx.fill()}ctx.restore()}}
// ===== yêu thú trong đầm: 16 nhóm, mỗi đảo một loại =====
const DAM_YG=[];
function damHome(g){const s=DISL[g.isl];for(let k=0;k<160;k++){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*.82,x=(s[1]+Math.cos(a)*r*Math.min(s[3],50))*TL,y=(s[2]+Math.sin(a)*r*s[4])*TL;if(x<160||y<200||x>DWW-160||y>DWH-160)continue;
  if(damF(DAM.land,x,y)>-30||Math.hypot(x-P.x,y-P.y)<640||DGATE.some(q=>Math.hypot(q.dx-x,q.dy-y)<620)||YG.some(o=>o!==g&&o.x&&Math.hypot(o.x-x,o.y-y)<330))continue;let ok=walkOK(x,y,1);for(let i=0;i<6&&ok;i++)ok=walkOK(x+Math.cos(i)*70,y+Math.sin(i)*52,1);if(ok)return [x,y]}return null}
{const _r=yRoll;yRoll=function(g){if(g.isl===undefined){_r(g);return}const h=damHome(g);if(!h)return;const s=DISL[g.isl],w=s[7];let t=0,sp='xa';for(const k in w)t+=w[k];let r=Math.random()*t;for(const k in w){if(r<w[k]){sp=k;break}r-=w[k]}yFill(g,sp,h[0],h[1],s[6][0]+((Math.random()*(s[6][1]-s[6][0]+1))|0))}}
function damInit(){   // vào đầm lần đầu
 for(const i of [0,0,1,1,2,2,3,3,4,4,6,6,7,7,8,8]){const g={ar:'dam',isl:i,m:[]};YG.push(g);yRoll(g)}
 if(typeof macSpawn==='function')macSpawn()}
function damEnter(){damBuild();const f=!DAM.init;if(f){DAM.init=1;damInit()}}
// vùng đang đứng
function damZone(){if(inBossZone(P.x,P.y))return 'Huyền Đàm · Khu Boss';const k=damK(P.x,P.y),T=DAM.T[k],s=DISL[DAM.isl[k]];return DAM.land[k]<0&&s[0]?s[0]:T===4?'Bãi Thủy Triều':''}
// ===== Linh Tuyền: đứng cạnh đài nước khi không giao chiến thì hồi 8% máu, linh lực mỗi giây; mỗi đài dùng được 12 giây rồi cạn 3 phút =====
const DSP_U=12,DSP_CD=180,DSP=[0,1,2,3].map(()=>({u:0,cd:0,on:0}));let damQuiet=0,dspTip=0;
function dspTick(dt){
 for(const s of DSP)if(s.cd>0){s.cd-=dt;if(s.cd<=0){s.cd=0;s.u=0}}else if(!s.on&&s.u>0)s.u=Math.max(0,s.u-dt*DSP_U/DSP_CD);   // dùng dở thì nước tự đầy dần
 if(scene!=='dam'){damQuiet=0;return}
 const busy=P.hurt>0||P.atk>0||P.ks||P.skill>0||P.dots||BOARS.some(b=>b.st!=='dead'&&b.st!=='idle'&&b.st!=='move'&&b.st!=='hide'&&b.st!=='home'&&Math.hypot(b.x-P.x,b.y-P.y)<420);damQuiet=busy?0:damQuiet+dt;
 DAM.dan.forEach((q,i)=>{const s=DSP[i];s.on=0;if(!s||P.ko>0||Math.hypot(P.x-q[0],(P.y-q[1]+30)*1.4)>165)return;
  if(s.cd>0)return;if(!dspTip){dspTip=1;toast('Linh Tuyền: đứng cạnh khi không giao chiến để hồi máu và linh lực')}
  const need=P.hp<ST.hp||P.mp<ST.mp;if(!need||damQuiet<2.5)return;s.on=1;s.u+=dt;
  P.hp=Math.min(ST.hp,P.hp+ST.hp*.08*dt);P.mp=Math.min(ST.mp,P.mp+ST.mp*.08*dt);
  if(Math.random()<dt*22)Q.push({x:P.x+(Math.random()-.5)*60,y:P.y-4,vy:-34-Math.random()*30,t:1.2});
  if(s.u>=DSP_U){s.cd=DSP_CD;s.on=0;toast('Linh Tuyền đã cạn, 3 phút sau nước lại đầy')}})}
function dspDraw(){DAM.dan.forEach((q,i)=>{const s=DSP[i],d=Math.hypot(P.x-q[0],P.y-q[1]);if(d>560||!s)return;ctx.save();ctx.textAlign='center';ctx.font='bold 15px system-ui';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.75)';const y=q[1]-182,t=s.cd>0?'Linh Tuyền cạn · '+fmtT(s.cd):'Linh Tuyền';ctx.strokeText(t,q[0],y);ctx.fillStyle=s.cd>0?'#9fb0b4':'#9ff0f0';ctx.fillText(t,q[0],y);
  if(s.cd<=0){const w=90;ctx.fillStyle='rgba(8,24,30,.8)';ctx.fillRect(q[0]-w/2-1,y+7,w+2,7);ctx.fillStyle='#54e0d8';ctx.fillRect(q[0]-w/2,y+8,w*(1-s.u/DSP_U),5);
   if(d<240&&!s.on&&damQuiet<2.5&&(P.hp<ST.hp||P.mp<ST.mp)){ctx.font='12px system-ui';ctx.strokeText('Đang giao chiến, chưa hồi được',q[0],y+28);ctx.fillStyle='#ffd27a';ctx.fillText('Đang giao chiến, chưa hồi được',q[0],y+28)}}
  if(s.on){ctx.strokeStyle='rgba(120,245,235,.8)';ctx.lineWidth=2.5;for(const k of [0,.5]){const u=(t0*.8+k)%1;ctx.globalAlpha=1-u;ctx.beginPath();ctx.ellipse(P.x,P.y-2,26+30*u,9+11*u,0,0,7);ctx.stroke()}}ctx.restore()})}
let damR='',damTd=1;
function damTick(){if(scene!=='dam'||FD.to)return;const r=damZone();if(r&&r!==damR){damR=r;banner.s='Hắc Thủy Đàm · '+r;banner.t=3}
 const td=damTide()<.5?0:1;if(td!==damTd){damTd=td;toast(td?'🌊 Thủy triều dâng, bãi cát ngập nông, lội chậm hơn':'🏖️ Thủy triều rút, bãi cát lộ ra, đi nhanh như đường')}
 if(P.moving&&damWet(P.x,P.y)>.4&&Math.random()<.12)spark(P.x+(Math.random()-.5)*26,P.y-4,'#a8e4ea',2,40,.35,30)}
{const _m=updateMinimap;updateMinimap=function(dt){damTick();dspTick(dt);_m(dt)}}
// ảnh thu nhỏ cho bản đồ
let damMini=null;function damMap(){if(damMini)return damMini;damBuild();const c=mkC(DGW,DGH),g=c.getContext('2d'),I=g.createImageData(DGW,DGH);for(let y=0;y<DGH;y++)for(let x=0;x<DGW;x++)damPix(I.data,(y*DGW+x)*4,(x+.5)*DK,(y+.5)*DK,x*5,y*5);g.putImageData(I,0,0);
 for(const o of DAM.obj)if(o.h>90){g.fillStyle='rgba(20,40,32,.75)';g.fillRect(o.x/DK-1.5,o.y/DK-3.5,3,4)}return damMini=c}
