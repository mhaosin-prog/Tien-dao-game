// HUYỀN GIAI TRUNG PHẨM, đợt hai: Vạn Nhận Hồi Triều (kiếm) · Truy Ảnh Thần Thương (thương) · Bát Cực Liên Hoàn (quyền). Khung chung ở huyen-giai3.js, bộ làm sống ảnh ở song-lat.js.
// Ảnh mỗi hệ 4 ô rời, game tự cho chuyển động. vn: kiếm · cự kiếm · hoa kiếm · đất nứt | ta: thương · vệt quét · thương trồi · đất xoáy | bc: vòng bát quái · nắm đấm · núi · nền bát quái
Object.assign(SD_HG,{'hoi-trieu':[0,0,0,['d',.004,3]],'truy-anh':[0,['r',.02,9],['u',.02,7],['d',.004,3]],'bat-cuc':[0,['n',.035,6],0,['d',.004,3]]});
const VN_G=[0,2.5,-2.5,1.25,-1.25],VN_R=128,VN_BAY=.24,VN_GOI=.3,VN_ROI=1.12,TA_BAY=.2,TA_RUNG=.55,BC_NHIP=.72,BC_LECH=.2;
const tatCu=(k,f)=>{for(const o of KPR)if(o.ht&&o.hk===k&&!o.tat){const v=f(o);if(v)o.tat=o.t+v}};
HT_MO['hoi-trieu']={g:()=>null,cho:c=>c===4?.32:.2,tg:.3,R:(c,cuoi)=>cuoi?250:120,dang:(th,cuoi)=>cuoi?{k:'thien-loi',t:.6,T:1.4}:{k:'thien-loi',t:th%2?.5:.75,T:1.4},
 ra(S,e){if(e.cuoi){tatCu(e.hk,()=>.001);return}const a=e.a+VN_G[e.th%5];e.gx=e.x+Math.cos(a)*VN_R;e.gy=e.y+Math.sin(a)*VN_R*.66;S.moc.push([e.gx,e.gy])}};
HT_MO['truy-anh']={T:.1,g:c=>c%2?0:null,cho:c=>c%2?.34:.24,tg:.4,R:(c,cuoi)=>cuoi?300:c%2?205:110,dang:th=>th%2?{k:'hoanh-tao',t:.32,T:.8}:{k:'phi-thuong',t:.32,T:.75},dich:S=>S.c%2&&S.moc.length?S.moc[S.moc.length-1]:null,
 ra(S,e){if(e.th%2){tatCu(e.hk,o=>o.th%2?0:.001);if(e.cuoi)tatCu(e.hk,o=>o===e?0:1.2)}else S.moc.push([e.x,e.y])}};
// nhịp: đúng khi bấm lúc vòng sáng khít vòng nhắm. np: 1 đúng nhịp này · 3 đúng cả hai nhịp
HT_MO['bat-cuc']={T:.12,g:()=>62,cho:()=>.3,tg:.5,R:(c,cuoi)=>cuoi?230:155+10*c,dang:(th,cuoi)=>cuoi?{k:'hau-tho',t:.5,T:.95}:{k:'bach-quyen',t:th%2?2.01:3.01,T:9},
 nhip(S){if(!S.c)return 0;const d=Math.abs(S.t-S.tl-BC_NHIP)<=BC_LECH,v=d?S.c===2&&S.np?3:1:0;floats.push({x:P.x,y:P.y-172,t:1.1,s:d?v===3?'Trọn nhịp! Núi dậy!':'Đúng nhịp!':S.t-S.tl<BC_NHIP?'Bấm sớm, lệch nhịp':'Bấm trễ, lệch nhịp',c:d?'#ffe08a':'#b8c4d0',big:d?1:0});if(d)SFX.play('perfect');return v},
 ra(S,e){if(e.cuoi)tatCu(e.hk,o=>o===e?0:1.2)}};
// ===== đường bay: kiếm phóng lên rồi cắm xuống, đầu luôn chỉ theo hướng bay =====
const vnBay=(e,v)=>{const x0=e.x0,y0=e.y0-70,q=v*v*(3-2*v),h=230*Math.sin(Math.min(1,v)*Math.PI)*(1-.35*v);return [x0+(e.gx-x0)*q,y0+(e.gy-y0)*q-h]};
// kiếm về: nhấc lên, quay mũi vào giữa, xuyên qua, rồi vút lên trời. u: giây tính từ lúc thanh này động
function vnVe(e,p,u){const a=Math.atan2((e.y-p[1])/.66,e.x-p[0]),c=Math.cos(a),s=Math.sin(a)*.66,D=Math.hypot(e.x-p[0],(e.y-p[1])/.66);
 if(u<.24){const q=nvE(u/.24),g=Math.atan2(e.y-p[1],e.x-p[0]);let r=g-Math.PI/2;r=Math.atan2(Math.sin(r),Math.cos(r));return [p[0]-c*34*q,p[1]-s*34*q-62*q-56*Math.min(1,u*9),r*q,1]}
 const v=(u-.24)/.17,L=-34+(D+150+34)*Math.min(1,v);if(v<1)return [p[0]+c*L,p[1]+s*L-118+72*Math.sin(v*Math.PI),Math.atan2(s,c)-Math.PI/2,2];
 const w=Math.min(1,(u-.41)/.26);if(w>=1)return null;const X=p[0]+c*(D+150),Y=p[1]+s*(D+150)-118,q=w*w;return [X+c*90*Math.sin(w*2.2)*(1-w*.4)+(e.x-X)*q,Y-640*q-40*w,Math.atan2(-1,c*(1-w))-Math.PI/2,3]}
const vnLuc=i=>VN_GOI-.24+i*.075;   // thanh thứ i bắt đầu động
const vnKiem=(e,el,x,y,S,a,r,o)=>hgO(e.hk,el,0,x,y,S,a,Object.assign({r},o));
const heI=(e,i)=>e.E[i%2&&e.E[1]?1:0],heC=(e,i)=>HG_C[heI(e,i)||'trang'];
function vetSang(x0,y0,x1,y1,w,c,a){if(a<=0)return;const D=Math.hypot(x1-x0,y1-y0);if(D<6)return;ctx.save();ctx.translate(x1,y1);ctx.rotate(Math.atan2(y1-y0,x1-x0));ctx.globalCompositeOperation='lighter';for(const [k,m,q] of [[1,c,.4],[.36,'#ffffff',.8]]){ctx.globalAlpha=a*q;ctx.fillStyle=m;ctx.beginPath();ctx.moveTo(0,-w*k/2);ctx.quadraticCurveTo(-D*.4,-w*k*.4,-D,0);ctx.quadraticCurveTo(-D*.4,w*k*.4,0,w*k/2);ctx.fill()}ctx.restore()}
// ===== sát thương =====
Object.assign(HG_STEP,{
 'hoi-trieu'(e,dt){if(!e.cuoi){hgLan(e,'a',VN_BAY,()=>{hgNo(e,e.x,e.y,120,.8,{to:e.th%3===2,kb:4,stun:.3});e.no2=e.t;hitStop(.03);shake(5,.16);SFX.play('hit',.9+.07*e.th);SFX.play('crack');kpBurst(hgHat(heI(e,e.th)),e.gx,e.gy-14,12,380,{r:24});kpBurst('da',e.gx,e.gy-8,7,360,{r:20});kpWave(e.gx,e.gy-2,120,hgMau(e),{lw:8,L:.35});tcCrk(e.gx,e.gy,70,e.q*6)});return e.t<(e.tat||HT_T)}
  const N=e.moc.length;for(let i=0;i<N;i++)hgLan(e,'k'+i,vnLuc(i)+.33,()=>{const [mx,my]=e.moc[i],X=e.x-mx,Y=e.y-my,D=Math.hypot(X,Y)||1,L=1+110/D;each(b=>{const u=Math.max(0,Math.min(L,((b.x-mx)*X+(b.y-my)*Y)/(X*X+Y*Y||1)));if(Math.hypot(b.x-mx-X*u,(b.y-my-Y*u)*1.32)<=78+boarR(b)*.6)hgNo(e,0,0,0,.5,{chi:b,kb:3,stun:.3})});hitStop(.025);shake(5,.14);SFX.play('hit',1+.08*i);kpBurst(hgHat(heI(e,i)),e.x,e.y-40,9,460,{r:20})});
  hgLan(e,'n',VN_ROI,()=>{hgNo(e,e.x,e.y,250,3.5,{to:1,kb:34,stun:1});e.no2=e.t;hgChan(e,310,18)});return e.t<6},
 'truy-anh'(e,dt){if(e.th%2===0){hgLan(e,'a',TA_BAY,()=>{hgNo(e,e.x,e.y,110,1,{to:1,kb:8,stun:.5});e.no2=e.t;hitStop(.05);shake(8,.25);SFX.play('hitH');SFX.play('crack');kpWave(e.x,e.y-4,170,hgMau(e),{lw:11,L:.4});kpBurst(hgHat(e.E[0]),e.x,e.y-20,18,480,{r:36});kpBurst('da',e.x,e.y-10,9,430,{r:30});for(let i=0;i<3;i++)tcCrk(e.x,e.y,85,e.a+i*2.1)});return e.t<(e.tat||HT_T)}
  if(!SG&&e.t<.4)P.dir=hg2Huong(e.a+e.t*18);
  hgLan(e,'a',.17,()=>{hgNo(e,e.x,e.y,205,e.cuoi?1.2:1.7,{to:1,kb:e.cuoi?2:18,stun:.5});e.no2=e.t;hitStop(.06);shake(9,.3);SFX.play('hitH');kpWave(e.x,e.y-4,290,hgMau(e),{lw:12,L:.4});kpBurst(hgHat(e.E[0]),e.x,e.y-30,24,560,{r:110});dust(e.x,e.y,12,0,0,200,1.8)});
  if(e.cuoi)hgLan(e,'n',TA_RUNG+.08,()=>{hgNo(e,e.x,e.y,300,2.4,{to:1,kb:26,stun:1,mot:1});e.no3=e.t;hgChan(e,320,18)});return e.t<(e.tat||(e.cuoi?6:HT_T))},
 'bat-cuc'(e,dt){const no=(R,m,o)=>hgNo(e,e.x,e.y,R,m,o),d=e.np&1;
  if(e.th===0)hgLan(e,'a',.14,()=>{no(155,2,{to:1,kb:8,stun:.7});e.no2=e.t;hitStop(.07);shake(9,.3);SFX.play('hitH');kpWave(e.x,e.y-4,240,hgMau(e),{lw:12});kpBurst(hgHat(e.E[0]),e.x,e.y-40,26,560,{r:50});tcCrk(e.x,e.y,95,e.a)});
  else if(!e.cuoi)for(let i=0;i<5;i++)hgLan(e,'a'+i,.12+i*.07,()=>{no(165,d?.5:.4,{to:i===4,kb:i===4?8:1,stun:.35});if(!i)e.no2=e.t;if(i===4)hitStop(.05);shake(4+i*(d?2:1),.16);SFX.play('hit',.8+.1*i);const o=BC_L[i];kpBurst(hgHat(heI(e,i)),e.x+o[0],e.y-46+o[1],d?12:7,460,{r:20});kpWave(e.x+o[0],e.y-46+o[1],90,heC(e,i),{lw:8,L:.25})});
  else{hgLan(e,'a',.26,()=>{no(230,d?3.5:2.7,{to:1,kb:e.np===3?3:28,stun:1});e.no2=e.t;hgChan(e,d?290:240,d?16:12)});if(e.np===3)hgLan(e,'n',.8,()=>{no(270,2,{to:1,kb:34,stun:.8});e.no3=e.t;hgChan(e,340,19);kpBurst('da',e.x,e.y-60,34,760,{r:120})})}
  return e.t<(e.tat||(e.cuoi?6:HT_T))}});
const BC_L=[[26,-34],[-22,22],[30,30],[-28,-24],[0,0]];   // chỗ năm quyền liên tiếp trúng
// ===== mặt đất =====
Object.assign(HG_DAT,{
 'hoi-trieu'(e){if(!e.no2)return;const u=e.t-e.no2;if(!e.cuoi){const A=Math.min(1,((e.tat||HT_T)-e.t)*4),i=e.th;hgO(e.hk,heI(e,i),3,e.gx,e.gy+acSau(e.gx,e.gy),205*nvE(u/.14),A,{ay:.54,fx:i%2});
   // khí nối các thanh kiếm đang cắm thành trận
   const S=KPR,T=[];for(const o of S)if(o.hk===e.hk&&!o.cuoi&&o.no2&&o.th<e.th&&!o.tat)T.push(o);ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';const v=nvE(u/.3);for(const o of T){const X=e.gx+(o.gx-e.gx)*v,Y=e.gy+(o.gy-e.gy)*v;for(const [w,c,a] of [[7,hgMau(e),.32],[2,'#ffffff',.6]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.globalAlpha=A*a*(.7+.3*Math.sin(t0*6+o.th));ctx.setLineDash(w<3?[16,22]:[]);ctx.lineDashOffset=-t0*90;ctx.beginPath();ctx.moveTo(e.gx,e.gy-6);ctx.lineTo(X,Y-6);ctx.stroke()}}ctx.restore();return}
  hgHai(e.E,(el,q,i)=>hgO(e.hk,el,3,e.x,e.y+acSau(e.x,e.y),690*nvE(u/.2),q*hgTan(u,3.6,4.8),{ay:.54,fx:i,sang:.14+.12*Math.sin(t0*5)}));sdPhun(e,u-.5,3.6,235,150,145)},
 'truy-anh'(e){if(!e.no2)return;const u=e.t-e.no2;if(e.th%2===0){const A=Math.min(1,((e.tat||HT_T)-e.t)*4);hgO(e.hk,e.E[0],3,e.x,e.y+acSau(e.x,e.y),235*nvE(u/.16),A,{ay:.5});for(let i=0;i<2;i++){const v=(t0*.9+i/2)%1;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=(1-v)*.7*A;ctx.strokeStyle=heC(e,i);ctx.lineWidth=7*(1-v)+1;ctx.beginPath();ctx.ellipse(e.x,e.y,30+95*v,(30+95*v)*.62,0,0,7);ctx.stroke();ctx.restore()}return}
  const L=e.tat||(e.cuoi?6:HT_T),A=Math.min(1,(L-e.t)/1.1)*(e.cuoi||u<3?1:.7),w=e.no3?nvE((e.t-e.no3)/.25):0;hgHai(e.E,(el,q,i)=>hgO(e.hk,el,3,e.x,e.y+acSau(e.x,e.y),(420+270*w)*nvE(u/.2),q*A,{ay:.5,fx:(i+(e.th>>1))%2,sang:.14+.12*Math.sin(t0*5)}));e.cuoi?sdPhun(e,u-1.2,3.4,240,150,140):sdPhun(e,u-.3,L-e.no2-.6,125,80,85)},
 'bat-cuc'(e){if(!e.no2)return;const u=e.t-e.no2,L=e.tat||(e.cuoi?6:HT_T),A=Math.min(1,(L-e.t)/1.1)*(e.cuoi||u<3?1:.7),Z=e.cuoi?e.np&1?640:540:330+50*e.th;hgHai(e.E,(el,q,i)=>hgO(e.hk,el,3,e.x,e.y+acSau(e.x,e.y),Z*nvE(u/.18),q*A,{ay:.52,fx:i,sang:.12+.1*Math.sin(t0*5)}));e.cuoi?sdPhun(e,u-.9,3.4,230,145,140):sdPhun(e,u-.3,L-e.no2-.6,100,62,80)}});
// ===== chiêu =====
Object.assign(HG_VE,{
 'hoi-trieu'(e){const t=e.t;if(!e.cuoi){const el=heI(e,e.th),c=heC(e,e.th);
   if(t<VN_BAY){const v=t/VN_BAY,p=vnBay(e,v),q=vnBay(e,Math.max(0,v-.06)),z=vnBay(e,Math.max(0,v-.4)),r=Math.atan2(p[1]-q[1],p[0]-q[0])-Math.PI/2;vetSang(z[0],z[1],p[0],p[1],40,c,.9);for(let j=sdG()?2:0;j;j--){const w=vnBay(e,Math.max(0,v-j*.11));vnKiem(e,el,w[0],w[1],225,.3/j,r)}vnKiem(e,el,p[0],p[1],235,Math.min(1,t*20),v<.06?Math.PI:r,{sang:.4});return}
   const u=t-VN_BAY,A=Math.min(1,((e.tat||HT_T)-t)*5),g=(e.q-.5)*.34,r=g+.2*Math.exp(-u*6)*Math.sin(u*46)+.012*Math.sin(t0*3+e.th);if(A<=0)return;
   hgO(e.hk,el,0,e.gx,e.gy+14,240,A,{ay:.88,r,sang:.16+.16*Math.sin(t0*5+e.th*1.3)});if(u<.3)hgO('bang-son',el,2,e.gx,e.gy+6,120,1-u/.3,{ay:.88,troi:nvE(u/.1)});
   const v=(t0*.8+e.th*.27)%1;hgO(e.hk,el,0,e.gx,e.gy+14-v*34,240*(1+.12*v),.32*(1-v)*A,{ay:.88,r});return}
  // gọi kiếm về
  const N=e.moc.length;for(let i=0;i<N;i++){const p=e.moc[i],u=t-vnLuc(i),el=heI(e,i),c=heC(e,i);if(u<=0){hgO(e.hk,el,0,p[0]+(sdH(i+Math.floor(t0*40))-.5)*7,p[1]+14,240,1,{ay:.88});continue}
   const q=vnVe(e,p,u);if(!q)continue;const dai=q[3]>1;if(dai){const z=vnVe(e,p,Math.max(.24,u-.09));if(z)vetSang(z[0],z[1],q[0],q[1],q[3]===2?62:34,c,q[3]===2?1:.7);if(sdG())for(let j=2;j;j--){const w=vnVe(e,p,Math.max(.24,u-j*.022));if(w)vnKiem(e,el,w[0],w[1],240,.3/j,w[2])}}vnKiem(e,el,q[0],q[1],240,1,q[2],{sang:dai?.5:.2})}
  // hoa kiếm nở ở giữa lúc kiếm giao nhau
  const h0=VN_GOI+.12,hu=t-h0,hL=VN_ROI-h0;if(hu>0&&hu<hL+.35)hgHai(e.E,(el,q,i)=>hgO(e.hk,el,2,e.x,e.y-58,(150+190*nvE(hu/hL))*(hu>hL?1+(hu-hL)*3:1),q*Math.min(1,hu*6)*hgTan(hu,hL,hL+.35),{r:(i?-1:1)*(hu*2+hu*hu*7),sang:.35}));
  // cự kiếm
  const k0=VN_ROI-.24;if(t>k0){const v=Math.min(1,(t-k0)/.24),q=v*v,y=e.y+44-900*(1-q),u=t-VN_ROI;if(v<1){glow(hexRgb(hgMau(e)),e.x,y-220,180,330,.45);vetSang(e.x,y-900,e.x,y-60,170,hgMau(e),.7);if(sdG())for(let j=2;j;j--)hgO(e.hk,e.E[0],1,e.x,y-j*75,500,.28/j,{ay:.92})}
   if(u<1.25)hgHai(e.E,(el,al,i)=>hgO(e.hk,el,1,e.x,y,500*(i?1.05:1),al,{ay:.92,fx:i,r:u>0?.05*Math.exp(-u*6)*Math.sin(u*55):0,sang:.3+.2*Math.exp(-Math.max(0,u)*4)}));
   else for(const el of e.E)if(el||el===e.E[0])sdVoH(e.hk,el,1,e.x,e.y+44,500,1,u-1.25,{ay:.92,C:5,R:9,v:.55,L:.95});
   if(u>0&&u<.42)hgHai(e.E,(el,al)=>hgO(e.hk,el,2,e.x,e.y-20,760*(.5+.6*nvE(u/.2)),al*hgTan(u,.1,.42),{r:u*2,sy:.6,sang:.4}))}},
 'truy-anh'(e){const t=e.t,Y0=e.y0-50;if(e.th%2===0){const el=e.E[e.th%4&&e.E[1]?1:0],c=HG_C[el||'trang'];
   if(t<TA_BAY){const f=w=>{const v=Math.max(0,w/TA_BAY);return [e.x0+(e.x-e.x0)*v,Y0+(e.y-Y0)*v-60*Math.sin(v*Math.PI)]},p=f(t),z=f(t-.09),q=f(t-.01),r=Math.atan2(p[1]-q[1],p[0]-q[0])-Math.PI/2;vetSang(z[0],z[1],p[0],p[1],56,c,1);if(sdG())for(let j=2;j;j--){const w=f(t-j*.025);hgO(e.hk,el,0,w[0],w[1],330,.3/j,{r})}hgO(e.hk,el,0,p[0],p[1],340,1,{r:t<.012?e.a-Math.PI/2:r,sang:.45});return}
   const u=t-TA_BAY,A=Math.min(1,((e.tat||HT_T)-t)*6),r=-Math.cos(e.a)*.42+.16*Math.exp(-u*5)*Math.sin(u*52)+.01*Math.sin(t0*3);if(A<=0)return;hgO(e.hk,el,0,e.x,e.y+10,345,A,{ay:.88,r,sang:.2+.18*Math.sin(t0*6)});const v=(t0*1.1)%1;hgO(e.hk,el,0,e.x,e.y+10-v*30,345*(1+.1*v),.35*(1-v)*A,{ay:.88,r});if(u<.34)hgO('bang-son',el,2,e.x,e.y+8,190,1-u/.34,{ay:.88,troi:nvE(u/.1)});return}
  // hóa ảnh tới chỗ thương: bóng thương nối đuôi trên đường đi
  if(t<.3){const X=e.x-e.x0,Y=e.y-e.y0,D=Math.hypot(X,Y);if(D>50){vetSang(e.x0,e.y0-50,e.x,e.y-50,70*(1-t/.3),hgMau(e),1-t/.3);for(let j=0;j<4;j++){const v=(j+.5)/4,w=t-v*.09;if(w>0&&w<.2)hgO(e.hk,heI(e,j),0,e.x0+X*v,e.y0+Y*v-46,250,.6*(1-w/.2),{r:e.a-Math.PI/2})}}}
  // quét một vòng: vệt khí chạy đuổi, thương quay theo
  const Q=.42,m=t-.05;if(m>0&&m<Q+.18){const v=Math.min(1,m/Q),g=e.a-1.4+nvE(v)*7.4,A=hgTan(m,Q*.6,Q+.18);ctx.save();ctx.translate(e.x,e.y-36);ctx.scale(1,.64);ctx.translate(-e.x,-e.y+36);const oy=e.y-36,R=138,G=sdG()?5:3;for(let j=G;j>=0;j--){const z=g-j*.42*(1-.45*v),el=heI(e,j);hgO(e.hk,el,1,e.x+Math.cos(z)*R,oy+Math.sin(z)*R,330*(.85+.25*v),A*(j?.62*(1-j/(G+1)):1),{r:z+Math.PI/2,sang:j?0:.5})}
   for(let j=2;j>=0;j--){const z=g+.12-j*.13;hgO(e.hk,e.E[0],0,e.x+Math.cos(z)*112,oy+Math.sin(z)*112,320,A*(j?.28/j:1),{r:z-Math.PI/2,sang:j?0:.3})}ctx.restore()}
  if(e.cuoi&&t>TA_RUNG){const u=t-TA_RUNG,L=[];for(const [r,n,d,s] of [[0,1,0,430],[128,5,.1,200],[215,8,.24,215],[300,8,.38,185]]){const k=r?sdN(n):1;for(let i=0;i<k;i++){const a=i/k*TAU+r*.01;L.push([e.x+Math.cos(a)*r,e.y+Math.sin(a)*r*.62,d+sdH(i*3+r)*.05,s*(.85+.3*sdH(i*7+r)),i,r])}}L.sort((a,b)=>a[1]-b[1]);
   for(const [x,y,d,s,i,r] of L){const w=u-d;if(w<=0)continue;const el=heI(e,i),X=r?.5+.16*sdH(i):1.7;if(w<X)hgO(e.hk,el,2,x,y+s*.09,s,1,{ay:.93,fx:i%2,troi:nvE(w/.15),sy:1+.14*Math.exp(-w*8)*Math.cos(w*30),sang:.3*hgTan(w,.05,.5)});else if(w<X+.3)hgO(e.hk,el,2,x,y+s*.09,s,1-(w-X)/.3*.4,{ay:.93,fx:i%2,troi:1-(w-X)/.3})}}},
 'bat-cuc'(e){const t=e.t,c=Math.cos(e.a),s=Math.sin(e.a),d=e.np&1,fy=c<0?1:0,vong=(x,y,S,a,g,o)=>hgHai(e.E,(el,q,i)=>hgO(e.hk,el,0,x,y,S*(i?1.12:1),a*q,Object.assign({r:(i?-1:1)*g,sang:.35},o)));
  if(e.th===0){if(t<.62)vong(e.x-c*30,e.y-52-s*30,280*(.35+.65*nvE(t/.18)),.95*Math.min(1,t*12)*hgTan(t,.34,.62),t*5+t*t*8);
   if(t<.3){const v=Math.min(1,t/.13),D=Math.max(60,Math.hypot(e.x-e.x0,e.y-e.y0)),k=(-D+20)*(1-v*v)+(t>.13?(t-.13)*170:0);for(let j=sdG()?2:0;j>=0;j--)hgHai(e.E,(el,q,i)=>hgO(e.hk,el,1,e.x+c*(k-j*52),e.y-52+s*(k-j*52),370,(j?.3/j:1)*q*hgTan(t,.18,.3),{r:e.a,fy,sang:j?0:.45}))}return}
  if(!e.cuoi){vong(e.x-c*46,e.y-52-s*46,(d?370:290)*(.4+.6*nvE(t/.15)),.95*Math.min(1,t*12)*hgTan(t,.5,.8),t*7+t*t*16);if(d&&t<.8)vong(e.x-c*46,e.y-52-s*46,(560-230*nvE(t/.4)),.5*Math.min(1,t*6)*hgTan(t,.45,.75),-t*6);
   for(let i=0;i<5;i++){const w=t-(.12+i*.07)+.09;if(w<=0||w>.24)continue;const v=Math.min(1,w/.09),k=-190*(1-v*v)+(w>.09?(w-.09)*200:0),o=BC_L[i],el=heI(e,i),X=e.x+o[0]*1.5+c*k,Y=e.y-52+o[1]*1.5+s*k;for(let j=sdG()?1:0;j>=0;j--)hgO(e.hk,el,1,X-c*42*j,Y-s*42*j,(d?345:275)*(i===4?1.25:1),(j?.3:1)*hgTan(w,.13,.24),{r:e.a+(sdH(i*3)-.5)*.3,fy,sang:j?0:.4})}return}
  // đòn ba: cự quyền giáng từ trời
  const K=.26,Z=d?680:560;if(t<K+.45){const v=Math.min(1,t/K),y=e.y-Z*.3-620*(1-v*v);if(t<K)vetSang(e.x,y-560,e.x,y,150,hgMau(e),.6);if(t<K+.1)for(let j=t<K&&sdG()?2:0;j>=0;j--)hgHai(e.E,(el,q,i)=>hgO(e.hk,el,1,e.x,y-j*70+(t>K?10:0),Z,(j?.28/j:1)*q*Math.min(1,t*14),{r:Math.PI/2,fy:i,sang:j?0:.4,sx:t>K?.94:1}));else for(const el of e.E)if(el||el===e.E[0])sdVoH(e.hk,el,1,e.x,e.y-Z*.3,Z,.95,t-K-.1,{r:Math.PI/2,C:7,R:5,g:0,v:.9,L:.35})}
  // vòng bát quái nằm trên đất, nở ra theo chấn động
  const u=t-K;if(u>0&&u<.8){const S=300+(d?620:380)*nvE(u/.5);ctx.save();ctx.translate(e.x,e.y-8);ctx.scale(1,.5);ctx.translate(-e.x,-e.y+8);vong(e.x,e.y-8,S,.9*hgTan(u,.25,.8),u*3);ctx.restore()}
  if(e.np!==3)return;const w=t-.74;if(w<0)return;const X=1.75,ring=(tr)=>{if(w>X+.2)return;const A=Math.min(1,w*5)*hgTan(w,X-.2,X+.2);ctx.save();const y=e.y-190-10*Math.sin(t0*3);ctx.beginPath();ctx.rect(e.x-500,tr?y:y-400,1000,400);ctx.clip();ctx.translate(e.x,y);ctx.scale(1,.34);ctx.translate(-e.x,-y);vong(e.x,y,430,.95*A,w*2.6);ctx.restore()};
  ring(false);if(w<X)hgHai(e.E,(el,q,i)=>hgO(e.hk,el,2,e.x+(w<.3?(sdH(Math.floor(t0*40))-.5)*10:0),e.y+46,530,q*(i?hgTan(w,.5,1):1),{ay:.93,fx:i,troi:nvE(w/.26),sy:1+.1*Math.exp(-w*7)*Math.cos(w*26),sang:.12+.3*Math.exp(-w*3)+.08*Math.sin(t0*6)}));else sdVoH(e.hk,e.E[0],2,e.x,e.y+46,530,1,w-X,{ay:.93,C:8,R:7,v:.75,L:1.1});ring(true)}});
// ===== nhịp của Bát Cực: vòng sáng thu dần về vòng nhắm quanh người =====
const bcNhip=()=>{const S=HTS;return S&&!SG&&S.k==='bat-cuc'&&S.c>0&&S.tl!==undefined?S.t-S.tl:-1};
function bcNhipVe(){const d=bcNhip();if(d<0||d>BC_NHIP+BC_LECH+.12||P.ko>0)return;const ok=Math.abs(d-BC_NHIP)<=BC_LECH,R0=52,r=R0+Math.max(-14,(BC_NHIP-d)*190),x=P.x,y=P.y-58,c=ok?'#ffe27a':'#ffffff';ctx.save();ctx.globalAlpha=d>BC_NHIP+BC_LECH?.35:1;for(const [w,k] of [[11,'rgba(0,0,0,.55)'],[6,ok?'#ffb52e':'#8fb4d8']]){ctx.strokeStyle=k;ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,R0,0,7);ctx.stroke()}ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=9;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=4.5;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();if(ok){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.3;ctx.fillStyle='#ffd45a';ctx.beginPath();ctx.arc(x,y,R0,0,7);ctx.fill()}ctx.restore()}
{const _=drawKPAim;drawKPAim=function(){_();if(started)bcNhipVe()}}
{const _=updateKPBtns;updateKPBtns=function(){_();const d=bcNhip(),on=d>=0&&Math.abs(d-BC_NHIP)<=BC_LECH;KB.forEach((b,i)=>setCls(b,'nhip',on&&P.kp.eq[i]==='kp-bat-cuc'))}}
// thức nhổ thương luôn tới chỗ thương đang cắm, ngắm đâu cũng vậy
{const _=kpAimCalc;kpAimCalc=function(p){_(p);const S=HTS;if(!S||SG||S.k!==p.k||S.k!=='truy-anh')return;const q=HT_MO['truy-anh'].dich(S);if(q){p.tg=null;p.a=Math.atan2(q[1]-P.y,q[0]-P.x);p.dist=Math.hypot(q[0]-P.x,q[1]-P.y)}}}
