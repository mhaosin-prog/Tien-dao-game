// KẾT ẤN TRUNG PHẨM, đợt 1: Hỏa và Băng. Luật và số giống hệ Lôi (ket-an3.js), khác hình, tên và trạng thái của hệ (Hỏa thiêu, Băng đóng băng).
// Ảnh: an-hoa-duong, an-hoa-lo, an-hoa-phuong, an-bang-thuong, an-bang-quan, an-bang-ho (4 cột × 2 hàng, ô 448)
Object.assign(AN3_TEN,{
 hoa:{c:'Cửu Dương Trụy Thế',k:'Bát Quái Luyện Yêu Lô',h:'Hỏa Phượng Hộ Pháp',ccc:'Cửu Nhật Phần Thiên',kkk:'Luyện Thiên Hóa Địa Lô',hhh:'Phượng Hoàng Niết Bàn'},
 bang:{c:'Huyền Băng Thần Thương',k:'Vạn Niên Băng Quan',h:'Tuyết Hồ Hộ Pháp',ccc:'Băng Long Xuyên Thiên',kkk:'Cửu U Huyền Quan',hhh:'Thiên Hồ Vương Giáng Thế'}});
anThem3({k:'cuu-duong-an',n:'Cửu Dương Phần Thiên Ấn',w:['Cửu','Dương','Phần','Thiên'],el:'hoa',ic:108,ink:'#ffe0b8',eff:'Tự chọn ba ấn Công, Khống, Hộ. Ấn đầu Công: mặt trời rơi xuống một chỗ ×700%. Ấn đầu Khống: lò bát quái nhốt và luyện yêu ×520%. Ấn đầu Hộ: gọi hỏa phượng đánh giúp ×500%. Hai ấn sau cộng thêm hiệu quả, ba ấn giống nhau ra tuyệt kỹ',desc:'Trời chỉ có một mặt trời. Trong tay người này có chín.'},{chu:[7,4,3,0],R:170,rg:620});
anThem3({k:'huyen-bang-an',n:'Huyền Băng Phong Thiên Ấn',w:['Huyền','Băng','Phong','Thiên'],el:'bang',ic:109,ink:'#d8f4ff',eff:'Tự chọn ba ấn Công, Khống, Hộ. Ấn đầu Công: băng thương xuyên trời giáng xuống ×700%. Ấn đầu Khống: băng quan phong ấn cả vùng ×520%. Ấn đầu Hộ: gọi tuyết hồ đánh giúp ×500%. Hai ấn sau cộng thêm hiệu quả, ba ấn giống nhau ra tuyệt kỹ',desc:'Đến gió cũng phải dừng lại xin phép, rồi đứng yên mãi mãi.'},{chu:[7,4,3,0],R:170,rg:620});
subBadgeReady(kpBooks);
const AN4_ANH={'cuu-duong-an':['an-hoa-duong','an-hoa-lo','an-hoa-phuong'],'huyen-bang-an':['an-bang-thuong','an-bang-quan','an-bang-ho']};
{const _=anTai;anTai=k=>{_(k);(AN4_ANH[k]||[]).forEach(anAnh)}}
const an4=(n,c,r,x,y,S,a,o)=>anO(anAnh('an-'+n),c,r,4,2,x,y,S,a,o),an4Y=(e,h)=>Math.max(Math.min(e.y-h,e.y0-285),VIEW.y0+95);
// nhánh Công: n vật treo thành vòng cung trên trời rồi lần lượt rơi. ve(i,x,y,S,a): vẽ một vật
function an4Roi(e,ve){const t=e.t,[n,g]=an3Nhip(e),Y=an4Y(e,300),L=e.tk?78:104;for(let i=0;i<n;i++){const T=.5+i*g,v=t-T;if(v>=0)continue;const j=i-(n-1)/2,X=e.x+j*L,y=Y+Math.abs(j)*(e.tk?13:20),[lx,ly]=an3Lech(e,i),u=Math.max(0,1+v/.34),A=Math.min(1,Math.max(0,(t-i*.03)*6)),nx=Math.sin(t0*2.3+i*1.9)*7*(1-u),ny=Math.sin(t0*3.1+i*1.3)*10*(1-u)-(u>0&&u<.35?26*Math.sin(u/.35*3.14):0),sinh=90*(1-nvE(Math.min(1,t/.35)));for(let q=u>.4?sdG()+1:0;q>=0;q--){const m=Math.max(0,u-q*.1),w=m*m;ve(i,X+nx+(e.x+lx-X)*w,y+ny+sinh+(e.y+ly-y)*w,1+.25*w,A*(q?.34/q:1))}}}
// nhánh Khống: trụ vây quanh và vật ở giữa, xếp theo chiều sâu
// một trụ: hiện vòng chú, trồi lên từ đất, rung theo nhịp, lực chạy quanh vòng, hết giờ thì vỡ thành mảnh
const sdNhip=e=>e.t<.45?9:e.t<3.65?(e.t-.45)%.4:9;
function sdTru(e,im,hang,x,y,S,v,u,i,n,ay){const A=Math.min(1,v*8),fx=i%2,p=sdNhip(e),day=Math.floor((e.t-.45)/.4)%n===i&&u<0?Math.exp(-p*7):0;if(v<.09){anO(im,0,hang,4,2,x,y,S,A,{ay,fx});return}
 if(u<0){const Z=S*(1+.13*day),r=(Math.exp(-p*9)*Math.sin(p*60+i)*.02+.05*Math.exp(-(v-.09)*5)*Math.sin(v*30));sdKhung([[1,0],[2,.42+(i%3)*.08]],v,(c,a)=>anO(im,c,hang,4,2,x,y,Z,A*a,{ay,fx,r,troi:c===1?nvE((v-.09)/.3):1}),.2);if(day>.35)anO(im,2,hang,4,2,x,y,Z,.5*day,{ay,fx,l:1,tinh:1});return}
 const w=u-(i%4)*.05;if(w<0){anO(im,2,hang,4,2,x+Math.sin(t0*70+i)*4,y,S,1,{ay,fx});return}if(sdG())sdVoA(im,2,hang,x,y,S,1,w,{ay,fx,C:4,R:6,v:.8,L:.8,s:i*31});anO(im,3,hang,4,2,x,y,S*(1+w*.25),(sdG()?.55:1)*hgTan(w,.12,.5),{ay,fx})}
function an4Vay(e,tru,giua,nhip){const t=e.t,u=t-(e.K||3.75),R=e.R,n=e.tk?10:8,L=[[e.x,e.y+26,0,-2]];if(u<.5)for(let i=0;i<n;i++){const g=i/n*TAU-1.57,v=t-.1-i*.05;if(v>0)L.push([e.x+Math.cos(g)*R,e.y+Math.sin(g)*R*.68,v,i])}for(const q of e.bolt)if(t-q[2]<.5)L.push([q[0],q[1],t-q[2],-1]);L.sort((a,b)=>a[1]-b[1]);
 for(const [x,y,v,i] of L)if(i===-2)giua(t,u);else if(i<0)nhip(x,y,v);else sdTru(e,anAnh('an-'+tru),1,x,y+16,e.tk?300:265,v,u,i,n,.86)}
const an4Vong=(e,n,no,ay,vg)=>{const u=e.t-(e.K||9),A=Math.min(1,e.t*4)*hgTan(u,0,.3),S=e.R*2.35;if(A>0){anO(anAnh('ac-nut-'+e.E[0]),0,0,1,1,e.x,e.y,S*1.08*nvE(e.t/.35),A*.8,{r:t0*.5});an4(n,0,1,e.x,e.y,S*1.22*nvE(e.t/.5),A*.85,{ay:vg||.825})}if(u>.3)an4(no,3,1,e.x,e.y+acSau(e.x,e.y),e.R*2.3,Math.min(1,(u-.3)*4)*hgTan(u,1.6,2.5),{ay})};
// khuôn A (vật tròn rơi, giữa là lò / xoáy): d ảnh Công, l ảnh Khống, p ảnh Hộ, o {day: đáy vật rơi, no: đáy khung vỡ, thu: thông số linh thú}
const an4A=(d,l,p,o={})=>({
 gc(e){const u=e.t-(e.K||9);if(u<.1)an4(d,0,1,e.x,e.y,(e.tk?600:500)*nvE(e.t/.35),Math.min(1,e.t*4)*(.9+.1*Math.sin(t0*12)),{ay:.78});if(u>.4)an4(d,3,1,e.x,e.y+acSau(e.x,e.y),e.tk?760:640,Math.min(1,(u-.4)*4)*hgTan(u,2,2.9),{ay:.77})},
 vc(e){const t=e.t,u=t-(e.K||3);for(const [x,y,T] of e.bolt){const v=t-T;if(v<.5)an4(d,1,1,x,y+6,230*(.7+.3*nvE(v/.1)),hgTan(v,.25,.5),{ay:.79})}
  an4Roi(e,(i,x,y,z,a)=>an4(d,(t0*5+i|0)%2,0,x,y,150*z,a,{r:t*1.5+i}));
  const Y=an4Y(e,300);if(u<0){const w=Math.max(0,1+u/.42),q=w*w,S=(e.tk?620:500),A=Math.min(1,Math.max(0,(u+.62)*5));if(A>0)for(let j=q>.05?2:0;j>=0;j--){const m=Math.max(0,w-j*.09),k=m*m;an4(d,2,0,e.x+(w>0?0:Math.sin(t0*40)*3),Y-60+(e.y+20-Y+60)*k,S,A*(j?.3/j:1),{ay:.5+((o.day||.82)-.5)*k})}}
  else if(u<1.05){sdVoA(anAnh('an-'+d),2,0,e.x,e.y+20,e.tk?600:480,.95,u,{ay:o.day||.82,C:7,R:7,v:1.15,L:.95});an4(d,3,0,e.x,e.y-110,(e.tk?640:520)*(1+u*.9),hgTan(u,.08,.45),{r:u*.4});an4(d,2,1,e.x,e.y+8,(o.nz||1)*(e.tk?740:610)*(.65+.35*nvE(u/.16)),hgTan(u,.65,1.05),{ay:.785})}},
 gk(e){an4Vong(e,l,d,.77,o.vg)},
 vk(e){an4Vay(e,l,(t,u)=>{const S=(e.tk?500:410),p=sdNhip(e),no=Math.exp(-p*8),K=e.K||3.75;if(u<0){const rung=u>-1.1?Math.sin(t0*48)*3:0;sdKhung([[0,0],[1,.32],[2,K-1.1]],t,(c,a)=>an4(l,c,0,e.x+rung,e.y+34,S,Math.min(1,t*5)*.97*a,{ay:.925,sy:1+.07*no*Math.cos(p*34),sx:1-.03*no*Math.cos(p*34),troi:c===0?nvE(t/.25):c===1?nvE((t-.2)/.35):1}),.22)}else{sdVoA(anAnh('an-'+l),2,0,e.x,e.y+34,S,1,u,{ay:.925,C:8,R:8,v:1,L:1});if(u<.9)an4(l,3,0,e.x,e.y+34,S*(1.05+u*.25),.7*hgTan(u,.35,.9),{ay:o.no||.84});if(u<1)an4(d,2,1,e.x,e.y+14,(o.nz||1)*e.R*2.05*(.65+.35*nvE(u/.16)),hgTan(u,.55,1),{ay:.785})}},(x,y,v)=>an4(d,1,1,x,y+6,200*(.7+.3*nvE(v/.1)),hgTan(v,.25,.5),{ay:.79}))},
 vh(e){for(const [x,y,T] of e.bolt){const v=e.t-T;if(v<.5)an4(d,1,1,x,y+8,(e.tk?260:215)*(.7+.3*nvE(v/.1)),hgTan(v,.25,.5),{ay:.79})}an3Thu(e,'an-'+p,o.thu)}});
// khung nở tan đi: hoa thì vỡ thành cánh, cây (o.rut) thì rút về lòng đất
const sdHoa=(e,o,d,x,y,Z,v,ay)=>{if(!o.rut)sdVoA(anAnh('an-'+d),2,1,x,y,Z,1,v,{ay,C:8,R:7,v:.8,L:.75});else if(v<.5)an4(d,2,1,x,y,Z,hgTan(v,.3,.5),{ay,troi:1-(v/.5)**2})};
// khuôn B (vật nhọn cắm xuống, giữa là quan tài / kén): o {mui: mũi vật rơi, hoa: mặt đất của khung nở, thu}
const an4B=(d,l,p,o={})=>({
 gc(e){const u=e.t-(e.K||9);if(u<.1)an4(l,0,1,e.x,e.y,(e.tk?660:550)*nvE(e.t/.35),Math.min(1,e.t*4)*(.9+.1*Math.sin(t0*9)),{ay:.825});if(u>.3)an4(d,3,1,e.x,e.y+acSau(e.x,e.y),e.tk?760:640,Math.min(1,(u-.3)*4)*hgTan(u,2,2.9),{ay:.52})},
 vc(e){const t=e.t,u=t-(e.K||3);for(const [x,y,T] of e.bolt){const v=t-T;if(v<.6)an4(d,0,1,x,y+6,190*(.7+.3*nvE(v/.1)),hgTan(v,.35,.6),{ay:.83})}
  an4Roi(e,(i,x,y,z,a)=>an4(d,0,0,x,y,190*z,a,{ay:.8}));
  const Y=an4Y(e,300);if(u<0){const w=Math.max(0,1+u/.34),q=w*w,S=(e.tk?640:510),A=Math.min(1,Math.max(0,(u+.7)*5));if(A>0)for(let j=q>.05?2:0;j>=0;j--){const m=Math.max(0,w-j*.1),k=m*m;an4(d,w>0?2:1,0,e.x+(w>0?0:Math.sin(t0*44)*3),Y+(e.y+16-Y)*k-(w>0?0:26*Math.max(0,1+(u+.34)/.25)),S,A*(j?.3/j:1),{ay:.45+((o.mui||.89)-.45)*k})}}
  else if(u<1.7){if(u<.5)an4(d,3,0,e.x,e.y-90,(e.tk?640:520)*(1+u*.9),hgTan(u,.1,.5),{});{const Z=(o.hz||1)*(e.tk?690:570),w=u-.42,H=o.hoa||.64;if(u<.56)an4(d,1,1,e.x,e.y+12,(e.tk?700:580)*(.75+.25*nvE(u/.1)),hgTan(u,.4,.56),{ay:.82,r:.045*Math.exp(-u*7)*Math.sin(u*62)});if(w>0&&w<.9)an4(d,2,1,e.x,e.y+6,Z*(.35+.65*nvE(w/.26))*(1+.02*Math.sin(t0*8)),Math.min(1,w*8),{ay:H,sy:1+.12*Math.exp(-w*6)*Math.sin(w*26)});else if(w>=.9)sdHoa(e,o,d,e.x,e.y+6,Z,w-.9,H)}}},
 gk(e){an4Vong(e,l,d,.52)},
 vk(e){an4Vay(e,l,(t,u)=>{const S=(e.tk?540:440);if(u<0){const p=sdNhip(e),no=Math.exp(-p*6),LA=o.lo||.84,up=o.up;sdKhung([[0,0],[1,.3],[2,.95]],t,(k,a)=>{const v=t-(k===0?0:k===1?.25:.9),cao=up&&k<2?-300*(1-nvE(Math.min(1,v/.26)))**2:0;an4(l,k,0,e.x+(u>-.6?Math.sin(t0*48)*2.5:0),e.y+26+cao,S*(1+.05*no),Math.min(1,t*6)*.97*a,{ay:LA,r:(o.lac||.02)*no*Math.sin(p*32),troi:up||k===2?1:nvE(v/.3)})},.22)}else{sdVoA(anAnh('an-'+l),2,0,e.x,e.y+26,S,1,u,{ay:o.lo||.84,C:8,R:8,v:1,L:1});if(u<.7)o.ln?an4(l,3,0,e.x,e.y+26,S*(1.05+u*.3),.7*hgTan(u,.3,.7),{ay:o.ln}):an4(l,3,0,e.x,e.y-100,S*(1.1+u*1.1),.6*hgTan(u,.2,.7),{});const Z=(o.hz||1)*e.R*1.85,H=o.hoa||.64;if(u<.85)an4(d,2,1,e.x,e.y+10,Z*(.35+.65*nvE(u/.24))*(1+.02*Math.sin(t0*8)),Math.min(1,u*8),{ay:H,sy:1+.12*Math.exp(-u*6)*Math.sin(u*26)});else sdHoa(e,o,d,e.x,e.y+10,Z,u-.85,H)}},(x,y,v)=>an4(d,0,1,x,y+6,175*(.7+.3*nvE(v/.1)),hgTan(v,.3,.5),{ay:.83}))},
 vh(e){for(const [x,y,T] of e.bolt){const v=e.t-T;if(v<.6)an4(d,0,1,x,y+8,(e.tk?250:205)*(.7+.3*nvE(v/.1)),hgTan(v,.35,.6),{ay:.83})}an3Thu(e,'an-'+p,o.thu)}});
AN3_HE.hoa=an4A('hoa-duong','hoa-lo','hoa-phuong',{thu:{bay:92,z:1.04}});
AN3_HE.bang=an4B('bang-thuong','bang-quan','bang-ho');
