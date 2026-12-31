// LÀM SỐNG CHIÊU HOÀNG GIAI: mọi chiêu vẽ qua kfx (ảnh 4 cột × 3 hàng, ô 256), hiệu ứng thuộc tính qua fxDraw và fx2. Bộ dụng cụ ở song-lat.js. Chỉ đổi phần nhìn.
// mỗi hàng: [kiểu uốn, nhịp ra đòn của 'fx', cờ] · nhịp: d đâm tới · c vung · n nổ · cờ v: khung cuối vỡ mảnh từ khung nguyên · q: xoay tròn quanh tâm
const SH_K={
 quyen:[[['n',.022,5],'d'],[['n',.028,5],'d'],[['n',.028,6],'d']],kiem:[[0,'c'],[['n',.022,6],'d'],[['m',.018,6],0]],thuong:[[['n',.02,6],'d'],[0,'c'],[['n',.03,6],0]],
 tp1:[[0,'n'],[['z',.014],'d'],[['m',.016,8],'c']],tp2:[[['z',.014],'d'],[0,'c'],[0,0,'q']],tp3:[[['m',.02,5],'n'],[['m',.014,9],'n'],[['r',.03,6],0]],tp4:[[0,'n'],[0,'n'],[['z',.014],0]],
 a1:[[0,'c'],[['u',.02,4],'n'],[['u',.02,4],0]],a2:[[['m',.03,3],'n'],[0,'c'],[0,0,'v']],a3:[[0,0,'v'],[['u',.022,4],0],[['n',.05,5],0]],
 b1:[[0,'c','v'],[['n',.028,7],0],[0,0,'v']],b2:[[0,0,'v'],[0,0,'v'],[0,0,'v']],b3:[[['n',.022,4],0],[['m',.018,6],0],[0,'n']],
 f1:[[['u',.075,8],0],[['u',.05,8],'n'],[['n',.05,6],0]],f2:[[['u',.045,7],0],[['u',.06,8],0],[['m',.014,6],'n']],
 k1:[[0,'n','v'],[0,0],[0,'d','v']],k2:[[0,0,'v'],[0,0],[0,0]],k3:[[0,0,'v'],[0,0,'v'],[0,'d']],
 m1:[[['u',.035,4],'n'],[0,0],[['r',.03,5],'d']],m2:[[['d',.007,2.5],0],[['m',.028,3],'n'],[['u',.035,3],0]],m3:[[0,'n','v'],[['m',.03,9],0],[['m',.024,4],0]],
 o1:[[0,0,'v'],[0,0,'v'],[0,0,'v']],o2:[[0,0],[['m',.026,9],0],[0,0,'v']],o3:[[0,0,'v'],['th',0],[0,0]],
 q1:[[['n',.022,5],'d'],[0,'c'],[['n',.022,6],'d']],q2:[[0,'n'],[['n',.014,5],0],[['n',.03,7],0]],q3:[[['m',.016,4],0],[0,0],[['u',.012,5],0]],
 t1:[[['n',.03,7],'d'],[['u',.06,5],0],[['n',.03,7],'d']],t2:[[['r',.016,4],0],[['m',.022,3],0,'v'],[['d',.01,3],0]],t3:[[['m',.016,11],0],[['u',.055,5],0],[['u',.05,3.6],0]],
 l1:[[['z',.02],0],[['z',.012],0],[['z',.01],0]],l2:[[['z',.014],'n'],[['n',.014,6],0],[['z',.014],0]],tho2:[[0,'n','v'],[0,0],[0,0]]},SH_F={'f1,2,2':['u',.06,8],'f1,2,3':0,'f2,0,0':0,'f2,2,3':['m',.012,8]};
const shKieu=(K,S,li,neo)=>{if(!K||K==='th')return K;const q=K.slice();q.n=Math.max(4,Math.min(13,Math.round(S/21*[.5,.72,1][sdG()])));q.de=li?0:.7;return q};
// vẽ một ô 256 có uốn, gốc tọa độ đã ở giữa ảnh; neo: đường đất trong ảnh
function shO(im,f,row,S,K,li){if(!K){ctx.drawImage(im,f*256,row*256,256,256,-S/2,-S/2,S,S);return}if(K==='th'){const h=1+.02*Math.sin(t0*3);ctx.save();ctx.translate(0,S*.38);ctx.scale(1-.01*Math.sin(t0*3),h);ctx.translate(0,-S*.38);ctx.drawImage(im,f*256,row*256,256,256,-S/2,-S/2,S,S);ctx.restore();return}
 const neo=K[0]==='u'?.94:.5;ctx.save();ctx.translate(0,S*(neo-.5));sdLat(im,f*256,row*256,256,256,S,S,neo,shKieu(K,S,li));ctx.restore()}
kfx=function(sh,row,f,x,y,s,a,rot,flip){const img=sh==='tho2'?EL2_FX.tho:KP_FX[sh];if(!img||!img.complete||!img.naturalWidth&&!img.width||a<=0||tuNgoai(x,y,s*1.1))return;const R=(SH_K[sh]||[])[row]||[],key=sh+','+row+','+f,sol=KP_SOLID[sh]||sh==='tho2';let K=key in SH_F?SH_F[key]:R[0],A=Math.min(1,a);
 // khung tan: mảnh nguyên khối vỡ ra trước, bụi vụn nở rộng dần theo độ mờ
 if(f===3&&R[2]==='v'){const u=.04+(1-A)*.62;ctx.save();if(!sol)ctx.globalCompositeOperation='lighter';sdVo(img,2*256,row*256,256,256,x,y,s,1,u,{r:Math.abs(rot)>3?0:rot,fx:Math.abs(rot)>3,C:5,R:5,v:.75,L:.72,g:900});ctx.restore();s*=1+.3*(1-A)}else if(f===3&&A<1&&!(sh==='tp3'&&row===2)&&!(sh==='thuong'&&row===2)&&sh!=='b3'&&sh!=='q2')s*=1+.16*(1-A);
 if(R[2]==='q'&&f<3)rot+=t0*4.5;if(sh==='k2'&&!row&&f<3)rot+=.035*Math.sin(t0*3.4);ctx.save();ctx.globalAlpha=A;if(!sol)ctx.globalCompositeOperation='lighter';ctx.translate(x,y);ctx.rotate(rot);if(Math.cos(rot)<0&&R[2]!=='q')ctx.scale(1,-1);if(flip)ctx.scale(1,-1);shO(img,f,row,s,K,!sol);
 if(KP_SOLID[sh]>0&&sdG()){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=A*KP_SOLID[sh];shO(img,f,row,s*1.05,K,1)}ctx.restore()};
// nhịp ra đòn: đâm thì lao tới, vung thì quét theo cung, nổ thì bung; khung sau hiện dần chồng lên khung trước
const shFx=e=>{if(e.t<0)return;const k=e.t/e.dur,n=e.f1-e.f0+1,z=k*n,f=Math.min(e.f1,e.f0+Math.floor(z)),R=(SH_K[e.sh]||[])[e.row]||[],N=e.dur>.17&&!e.flat?R[1]:0,o=nvE(Math.min(1,k/.55)),c=Math.cos(e.rot),s=Math.sin(e.rot);let x=e.x,y=e.y,S=e.s,r=e.rot;if(e.follow){x=P.x+c*(e.off||40);y=P.y-55+s*(e.off||40)}
 if(N==='d'){const q=e.follow?0:-34+46*o;x+=c*q;y+=s*q;S*=.84+.2*o}else if(N==='c'){r+=(e.flip?-1:1)*(c<0?-1:1)*(-.62*(1-o)+.1*k);S*=.88+.17*o}else if(N==='n')S*=.72+.28*nvE(Math.min(1,k*4))+.08*k;
 const A=(1-Math.max(0,k-.6)/.4)*(e.al||1),d=z-Math.floor(z);if(N==='c'&&sdG()&&k<.5)for(let j=1;j<3;j++)kfx(e.sh,e.row,f,x,y,S*(1-.03*j),A*.26/j,r-(e.flip?-1:1)*(c<0?-1:1)*.2*j,e.flip);
 kfx(e.sh,e.row,f,x,y,S,A,r,e.flip);if(n>1&&f<e.f1&&f<2&&d>.55)kfx(e.sh,e.row,f+1,x,y,S,A*(d-.55)/.45*.8,r,e.flip)};
{const _=drawKP;drawKP=function(){for(const e of KPR)if(e.k==='fx'&&!e.draw)e.draw=shFx;return _.apply(this,arguments)}}
// vòng và nổ thuộc tính
const SH_E={kim:[0,0],moc:[['m',.014,3],['u',.03,4]],thuy:[['m',.018,4],['m',.018,4]],hoa:[0,['u',.05,7]],tho:[0,0],loi:[['z',.012],['z',.012],['z',.014]],bang:[0,0,0],quang:[['m',.014,4],0,['r',.012,4]],am:[['m',.018,4],0,['u',.02,4]],vo:[['m',.016,4],['m',.012,5],0]},
 SH_E2={kim:[['n',.04,6],0],moc:[['u',.035,3],['n',.045,6]],thuy:[['u',.045,5],['u',.035,6]],hoa:[['n',.05,7],0,['u',.035,7]],tho:[0],loi:[['z',.012]],bang:[['d',.005,2],0],quang:[['m',.008,6],0],am:[['m',.014,3],['u',.02,5]],vo:[['m',.02,4],['m',.02,4]]};
const shVong=(img,f,row,s,K,li)=>{if(!K||!sdG()){ctx.drawImage(img,f*256,row*256,256,256,-s/2,-s/2,s,s);return}shO(img,f,row,s,K,li)};
fxDraw=function(k,row,f,x,y,s,a=1,flip=false,sx=1){const img=EL_FX[k];if(!img.complete||a<=0||tuNgoai(x,y,s))return;ctx.save();ctx.globalAlpha=Math.min(1,a);if(k==='am')ctx.globalCompositeOperation='multiply';else if(k!=='tho')ctx.globalCompositeOperation='lighter';ctx.translate(x,y);if(flip)ctx.scale(-1,1);if(sx!==1)ctx.scale(sx,1);shVong(img,f,row,s,(SH_E[k]||[])[row],1);ctx.restore()};
fx2=function(k,row,f,x,y,s,a=1,rot=0,flip=false){const img=EL2_FX[k];if(!img.complete||a<=0||tuNgoai(x,y,s))return;ctx.save();ctx.globalAlpha=Math.min(1,a);if(k==='am')ctx.globalCompositeOperation='multiply';else if(!EL2_SOLID[k])ctx.globalCompositeOperation='lighter';ctx.translate(x,y);if(rot)ctx.rotate(rot);if(flip)ctx.scale(-1,1);shVong(img,f,row,s,(SH_E2[k]||[])[row],!EL2_SOLID[k]);ctx.restore()};
// ảnh nền đen có vài khung vẽ tràn mép ô, nhìn như bị cắt thẳng: làm mờ dần hai bên mép (nền đen cộng sáng nên phủ đen là trong suốt)
for(const sh of ['quyen','kiem','thuong','tp1','tp2','tp4','q1','q3']){const im=KP_FX[sh],lam=()=>{if(!im.naturalWidth)return;const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.drawImage(im,0,0);const D=30;for(let i=0;i<4;i++)for(const [x,a,b] of [[i*256,1,0],[i*256+256-D,0,1]]){const G=g.createLinearGradient(x,0,x+D,0);G.addColorStop(0,'rgba(0,0,0,'+a+')');G.addColorStop(1,'rgba(0,0,0,'+b+')');g.fillStyle=G;g.fillRect(x,0,D,c.height)}c.complete=true;KP_FX[sh]=c};if(im.complete&&im.naturalWidth)lam();else im.addEventListener('load',lam,{once:true})}
