// LÀM SỐNG CÁC CHIÊU HUYỀN GIAI CẦM VŨ KHÍ (Trường Hà ở song-dong.js, bộ dụng cụ ở song-lat.js). Chỉ đổi phần nhìn.
const sdBoc=(T,k,f)=>{const _=T[k];T[k]=function(e){f(e,_)}};
// nền đất còn phun lửa, nước, gai… rải rác thay vì nằm im
sdBoc(HG_DAT,'bang-son',(e,_)=>{_(e);if(e.no)sdPhun(e,e.t-e.no-.5,5.2,235,150,150)});
sdBoc(HG_DAT,'bach-quyen',(e,_)=>{_(e);if(e.no2)sdPhun(e,e.t-e.no2-.5,3.4,205,130,135)});
sdBoc(HG_DAT,'doan-khong',(e,_)=>{_(e);const m=e.D/2,c=Math.cos(e.a),s=Math.sin(e.a);sdPhun({E:e.E,q:e.a,x:e.x0+c*m,y:e.y0+s*m},e.t-HG2_VO-.3,3.2,Math.abs(c)*m*.9+45,Math.abs(s)*m*.9+30,130)});
sdBoc(HG_DAT,'that-tinh',(e,_)=>{_(e);if(e.cuoi)sdPhun(e,e.t-1.1,3.6,250,155,140)});
sdBoc(HG_DAT,'long-du',(e,_)=>{_(e);if(e.no2)sdPhun(e,e.t-e.no2-.6,3.2,240,150,145)});
sdBoc(HG_DAT,'bat-hoang',(e,_)=>{_(e);if(e.no2)e.cuoi?sdPhun(e,e.t-e.no2-.8,3.4,235,145,140):sdPhun(e,e.t-e.no2-.3,(e.tat||HT_T)-e.no2-.6,95+14*e.th,60+9*e.th,80)});
for(const el in AN3_HE){const H=AN3_HE[el];sdBoc(H,'gc',(e,_)=>{_(e);if(e.K)sdPhun(e,e.t-e.K-.55,2.1,e.tk?250:200,e.tk?155:125,120)});sdBoc(H,'gk',(e,_)=>{_(e);if(e.K)sdPhun(e,e.t-e.K-.45,1.9,e.R*.8,e.R*.52,115)})}
sdBoc(AN3_DAT,'c',(e,_)=>{_(e);if(e.K)sdPhun(e,e.t-e.K-.55,2.1,220,135,120)});sdBoc(AN3_DAT,'k',(e,_)=>{_(e);if(e.K)sdPhun(e,e.t-e.K-.45,1.9,e.R*.8,e.R*.52,115)});
// Băng Sơn: nắm đấm giáng xuống kéo theo bóng lửa
{const _=hgDam;hgDam=function(S){if(S.ph==='giang'&&sdG()){const E=S.E||hgE(),Z=560+120*S.tu;for(let j=3;j;j--){const th=S.th-j*.035;if(th<.05)continue;const q=Math.min(1,th/.44),h=(S.h0||175)*(1-q**2.4)+46*Math.sin(Math.min(1,q*2)*3.14);hgO(S.k,E[0],0,P.x,P.y-Math.max(0,h-150*nvE(th/.28))+10-j*12,Z*(.1+.9*nvE(th/.2)),.26/j,{ay:.91})}}_(S)}}
// Xạ Nhật: thần thương quay quanh vầng dương; khi đã cắm thì mỗi nhịp rung lên và gọi thêm thương rơi quanh
{const _=drawKP;drawKP=function(){const S=HGS,on=S&&S.k==='xa-nhat'&&S.ph==='treo'&&S.t>.6;const ve=tr=>{const E=hgE(),u=nvE((S.t-.6)/.6),Z=300+130*S.tu,Y=Math.max(P.y-370,VIEW.y0+Z*.5+6)+Math.sin(t0*1.7)*8,n=sdN(6+Math.floor(4*S.tu));for(let i=0;i<n;i++){const z=t0*(1.5+S.tu)+i/n*TAU,sn=Math.sin(z);if(sn>0!==tr)continue;hgO(S.k,E[i%2&&E[1]?1:0],0,P.x+Math.cos(z)*Z*.72*u,Y+sn*Z*.2+Math.sin(t0*3+i*2)*7,(96+26*sn)*(.6+.4*u),(tr?1:.6)*u,{r:-Math.cos(z)*.22})}};if(on)ve(false);_();if(on&&HGS)ve(true)}}
sdBoc(HG_VE,'xa-nhat',(e,_)=>{const t=e.t;if(t<.36&&sdG()){for(let j=3;j;j--){const v=Math.max(0,(t-j*.022)/.34)**2;hgO(e.hk,e.E[0],0,e.x,e.y+10-900*(1-v),470,.3/j,{ay:.92})}}
 const p=t>1.5&&t<9.2?(t-1.5)%1:9,x=e.x;let r=.06*Math.exp(-Math.max(0,t-.34)*5)*Math.sin(t*60);if(p<1)r+=.035*Math.exp(-p*6)*Math.sin(p*50);
 if(t>=.36){ctx.save();ctx.translate(e.x,e.y+30);ctx.rotate(r);ctx.translate(-e.x,-e.y-30);_(e);ctx.restore()}else _(e);
 for(let i=Math.max(0,Math.floor(t-1.5)-1);i<8&&i<=t-1;i++)for(let j=0,m=sdN(5);j<m;j++){const T=1.5+i-.3+j*.055,v=(t-T)/.24;if(v<=0)continue;const a=(j/m+sdH(i*3+j))*TAU,R=105+115*sdH(i*7+j*3),X=e.x+Math.cos(a)*R,Y=e.y+Math.sin(a)*R*.66,w=t-T-.24;if(w>.62)continue;const h=v<1?520*(1-v*v):0,k=(sdH(j+i*5)-.5)*.3;hgO(e.hk,e.E[j%2&&e.E[1]?1:0],0,X-Math.sin(k)*h,Y-h+8,165,Math.min(1,v*4)*hgTan(w,.35,.62),{ay:.93,r:k+(w>0?.12*Math.exp(-w*9)*Math.sin(w*60):0)})}});
// Bách Quyền: quyền lớn vỡ thành mảnh khí
sdBoc(HG_VE,'bach-quyen',(e,_)=>{_(e);if(e.no2)for(const el of e.E)if(el||el===e.E[0])sdVoH(e.hk,el,1,e.x,e.y-52,470,.9,e.t-e.no2,{r:e.a,C:7,R:6,g:0,v:1.3,L:.7})});
// Nhất Kiếm: kiếm quang nhấp nháy dọc vết chém, hư không vỡ thành mảnh gương
sdBoc(HG_VE,'doan-khong',(e,_)=>{_(e);const t=e.t,c=Math.cos(e.a),s=Math.sin(e.a);if(t>HG2_TACH+.1&&t<HG2_VO)for(let j=0,n=sdN(5);j<n;j++){const g=t/.13+j*.37,i=Math.floor(g),v=g-i,q=e.D*(.08+.84*sdH(i*5+j*11)),o=(sdH(i*7+j)-.5)*90;hgO(e.hk,e.E[(i+j)%2&&e.E[1]?1:0],0,e.x0+c*q-s*o,e.y0+s*q+c*o-46,(150+130*sdH(i+j*3))*(.6+.6*v),1-v,{r:e.a+(sdH(i*9+j*5)-.5)*2.4,ay:.44})}
 const v=t-HG2_VO;if(v>=0)for(const el of e.E)if(el||el===e.E[0])sdVoH(e.hk,el,1,e.x0+c*e.D/2,e.y0+s*e.D/2-46,e.D*1.04,1,v,{r:e.a,C:12,R:7,g:0,v:.75,L:.9})});
// Bá Vương: chiến mã kéo theo hai bóng ngựa phía sau
{const _=hg2Ngua;hg2Ngua=function(e,x,y,A,el){if(sdG()&&A>.2){const c=Math.cos(e.a),s=Math.sin(e.a);for(let j=2;j;j--)_(e,x-c*105*j-s*(j%2?34:-34),y-s*105*j+c*(j%2?26:-26),A*.42/j,el)}_(e,x,y,A,el)}}
// Bát Hoang: cự quyền rút lui bằng cách vỡ vụn
sdBoc(HG_VE,'bat-hoang',(e,_)=>{_(e);if(e.cuoi&&e.no2){const u=e.t-e.no2-.7;if(u>0)sdVoH(e.hk,e.E[0],2,e.x,e.y+40,680,.95,u,{ay:.93,C:7,R:8,v:.8,L:.95});const w=e.t-.62-.45;if(w>0&&sdG())for(let j=0;j<e.moc.length-1;j++)sdVoH(e.hk,e.E[0],2,e.moc[j][0],e.moc[j][1]+24,400,.9,w,{ay:.93,C:4,R:5,v:.7,L:.8,s:j*17})}});
// Thất Tinh: tinh quang từ bảy sao chảy về vầng trăng, trăng nổ thì sao băng rơi
sdBoc(HG_VE,'that-tinh',(e,_)=>{_(e);const t=e.t;if(!e.cuoi){const v=(t0*.55+e.th*.23)%1;hgO(e.hk,e.E[0],1,e.x,e.y-120,86*(1+.9*v),.4*(1-v)*Math.min(1,t*4),{r:v*1.2});return}
 if(t<.52)for(const [k,[x,y]] of e.moc.entries())for(let j=0;j<sdN(5);j++){const v=(t-.02-j*.07-k*.012)/.26;if(v<=0||v>=1)continue;const w=v*v,X=x+(e.x-x)*w+Math.sin(v*3.14)*40*(j%2?1:-1),Y=y-120+(e.y-330-y+120)*w;hgO(e.hk,e.E[k%2&&e.E[1]?1:0],1,X,Y,58*(1-.4*v),Math.sin(v*3.14),{r:v*5})}
 else if(t<1.7)for(let i=0,n=sdN(16);i<n;i++){const v=(t-.52-i*.045)/.36;if(v<=0||v>=1)continue;const a=sdH(i*3)*TAU,R=60+230*sdH(i*7),X=e.x+Math.cos(a)*R,Y=e.y+Math.sin(a)*R*.66,h=430*(1-v);hgO(e.hk,e.E[i%2&&e.E[1]?1:0],1,X+h*.35,Y-h,70,Math.min(1,v*5)*hgTan(v,.85,1),{r:v*7})}});
