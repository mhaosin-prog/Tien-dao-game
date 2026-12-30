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
function an4Roi(e,ve){const t=e.t,[n,g]=an3Nhip(e),Y=an4Y(e,300),L=e.tk?78:104;for(let i=0;i<n;i++){const T=.5+i*g,v=t-T;if(v>=0)continue;const j=i-(n-1)/2,X=e.x+j*L,y=Y+Math.abs(j)*(e.tk?13:20),[lx,ly]=an3Lech(e,i),u=Math.max(0,1+v/.34),w=u*u;ve(i,X+(e.x+lx-X)*w,y+(e.y+ly-y)*w,1+.25*w,Math.min(1,Math.max(0,(t-i*.03)*6)))}}
// nhánh Khống: trụ vây quanh và vật ở giữa, xếp theo chiều sâu
function an4Vay(e,tru,giua,nhip){const t=e.t,u=t-(e.K||3.75),R=e.R,n=e.tk?10:8,L=[[e.x,e.y+26,0,-2]];if(u<.5)for(let i=0;i<n;i++){const g=i/n*TAU-1.57,v=t-.1-i*.05;if(v>0)L.push([e.x+Math.cos(g)*R,e.y+Math.sin(g)*R*.68,v,i])}for(const q of e.bolt)if(t-q[2]<.5)L.push([q[0],q[1],t-q[2],-1]);L.sort((a,b)=>a[1]-b[1]);
 for(const [x,y,v,i] of L)if(i===-2)giua(t,u);else if(i<0)nhip(x,y,v);else an4(tru,v<.09?0:v<.3?1:u<0?2:3,1,x,y+16,(e.tk?300:265)*(.8+.2*nvE(v/.2)),Math.min(1,v*8)*hgTan(u,.12,.5),{ay:.86,fx:i%2,sy:v<.09?1:.45+.55*nvE((v-.09)/.2)})}
const an4Vong=(e,n,no,ay,vg)=>{const u=e.t-(e.K||9),A=Math.min(1,e.t*4)*hgTan(u,0,.3),S=e.R*2.35;if(A>0){anO(anAnh('ac-nut-'+e.E[0]),0,0,1,1,e.x,e.y,S*1.08*nvE(e.t/.35),A*.8,{});an4(n,0,1,e.x,e.y,S*1.22*nvE(e.t/.5),A*.85,{ay:vg||.825})}if(u>.3)an4(no,3,1,e.x,e.y+acSau(e.x,e.y),e.R*2.3,Math.min(1,(u-.3)*4)*hgTan(u,1.6,2.5),{ay})};
// khuôn A (vật tròn rơi, giữa là lò / xoáy): d ảnh Công, l ảnh Khống, p ảnh Hộ, o {day: đáy vật rơi, no: đáy khung vỡ, thu: thông số linh thú}
const an4A=(d,l,p,o={})=>({
 gc(e){const u=e.t-(e.K||9);if(u<.1)an4(d,0,1,e.x,e.y,(e.tk?600:500)*nvE(e.t/.35),Math.min(1,e.t*4)*(.9+.1*Math.sin(t0*12)),{ay:.78});if(u>.4)an4(d,3,1,e.x,e.y+acSau(e.x,e.y),e.tk?760:640,Math.min(1,(u-.4)*4)*hgTan(u,2,2.9),{ay:.77})},
 vc(e){const t=e.t,u=t-(e.K||3);for(const [x,y,T] of e.bolt){const v=t-T;if(v<.5)an4(d,1,1,x,y+6,230*(.7+.3*nvE(v/.1)),hgTan(v,.25,.5),{ay:.79})}
  an4Roi(e,(i,x,y,z,a)=>an4(d,(t0*5+i|0)%2,0,x,y,150*z,a,{r:t*1.5+i}));
  const Y=an4Y(e,300);if(u<0){const w=Math.max(0,1+u/.42),q=w*w,S=(e.tk?620:500),A=Math.min(1,Math.max(0,(u+.62)*5));if(A>0)an4(d,2,0,e.x,Y-60+(e.y+20-Y+60)*q,S,A,{ay:.5+((o.day||.82)-.5)*q})}
  else if(u<1.05){an4(d,3,0,e.x,e.y-110,(e.tk?640:520)*(1+u*.9),hgTan(u,.08,.45),{r:u*.4});an4(d,2,1,e.x,e.y+8,(o.nz||1)*(e.tk?740:610)*(.65+.35*nvE(u/.16)),hgTan(u,.65,1.05),{ay:.785})}},
 gk(e){an4Vong(e,l,d,.77,o.vg)},
 vk(e){an4Vay(e,l,(t,u)=>{const S=(e.tk?500:410);if(u<0){const c=t<.32?0:u>-1.1?2:1,rung=u>-1.1?Math.sin(t0*48)*3:0;an4(l,c,0,e.x+rung,e.y+34,S*(.7+.3*nvE(t/.45))*(1+.018*Math.sin(t0*11)),Math.min(1,t*5)*.96,{ay:.925})}else{if(u<.9)an4(l,3,0,e.x,e.y+34,S*(1.05+u*.25),hgTan(u,.35,.9),{ay:o.no||.84});if(u<1)an4(d,2,1,e.x,e.y+14,(o.nz||1)*e.R*2.05*(.65+.35*nvE(u/.16)),hgTan(u,.55,1),{ay:.785})}},(x,y,v)=>an4(d,1,1,x,y+6,200*(.7+.3*nvE(v/.1)),hgTan(v,.25,.5),{ay:.79}))},
 vh(e){for(const [x,y,T] of e.bolt){const v=e.t-T;if(v<.5)an4(d,1,1,x,y+8,(e.tk?260:215)*(.7+.3*nvE(v/.1)),hgTan(v,.25,.5),{ay:.79})}an3Thu(e,'an-'+p,o.thu)}});
// khuôn B (vật nhọn cắm xuống, giữa là quan tài / kén): o {mui: mũi vật rơi, hoa: mặt đất của khung nở, thu}
const an4B=(d,l,p,o={})=>({
 gc(e){const u=e.t-(e.K||9);if(u<.1)an4(l,0,1,e.x,e.y,(e.tk?660:550)*nvE(e.t/.35),Math.min(1,e.t*4)*(.9+.1*Math.sin(t0*9)),{ay:.825});if(u>.3)an4(d,3,1,e.x,e.y+acSau(e.x,e.y),e.tk?760:640,Math.min(1,(u-.3)*4)*hgTan(u,2,2.9),{ay:.52})},
 vc(e){const t=e.t,u=t-(e.K||3);for(const [x,y,T] of e.bolt){const v=t-T;if(v<.6)an4(d,0,1,x,y+6,190*(.7+.3*nvE(v/.1)),hgTan(v,.35,.6),{ay:.83})}
  an4Roi(e,(i,x,y,z,a)=>an4(d,0,0,x,y,190*z,a,{ay:.8}));
  const Y=an4Y(e,300);if(u<0){const w=Math.max(0,1+u/.34),q=w*w,S=(e.tk?640:510),A=Math.min(1,Math.max(0,(u+.7)*5));if(A>0)an4(d,w>0?2:1,0,e.x,Y+(e.y+16-Y)*q,S,A,{ay:.45+((o.mui||.89)-.45)*q})}
  else if(u<1.7){if(u<.5)an4(d,3,0,e.x,e.y-90,(e.tk?640:520)*(1+u*.9),hgTan(u,.1,.5),{});if(u<.42)an4(d,1,1,e.x,e.y+12,(e.tk?700:580)*(.75+.25*nvE(u/.1)),1,{ay:.82});else an4(d,2,1,e.x,e.y+6,(o.hz||1)*(e.tk?690:570)*(.72+.28*nvE((u-.42)/.2)),hgTan(u,1.25,1.7),{ay:o.hoa||.64})}},
 gk(e){an4Vong(e,l,d,.52)},
 vk(e){an4Vay(e,l,(t,u)=>{const S=(e.tk?540:440);if(u<0){const c=t<.3?0:t<.95?1:2;an4(l,c,0,e.x+(u>-.6?Math.sin(t0*48)*2.5:0),e.y+26,S*(.75+.25*nvE(t/.4)),Math.min(1,t*5)*.97,{ay:o.lo||.84,sy:t<.95&&t>=.3?.6+.4*nvE((t-.3)/.2):1})}else{if(u<.7)o.ln?an4(l,3,0,e.x,e.y+26,S*(1.05+u*.3),hgTan(u,.3,.7),{ay:o.ln}):an4(l,3,0,e.x,e.y-100,S*(1.1+u*1.1),hgTan(u,.2,.7),{});if(u<1.5)an4(d,2,1,e.x,e.y+10,(o.hz||1)*e.R*1.85*(.6+.4*nvE(u/.2)),hgTan(u,1,1.5),{ay:o.hoa||.64})}},(x,y,v)=>an4(d,0,1,x,y+6,175*(.7+.3*nvE(v/.1)),hgTan(v,.3,.5),{ay:.83}))},
 vh(e){for(const [x,y,T] of e.bolt){const v=e.t-T;if(v<.6)an4(d,0,1,x,y+8,(e.tk?250:205)*(.7+.3*nvE(v/.1)),hgTan(v,.35,.6),{ay:.83})}an3Thu(e,'an-'+p,o.thu)}});
AN3_HE.hoa=an4A('hoa-duong','hoa-lo','hoa-phuong',{thu:{bay:92,z:1.04}});
AN3_HE.bang=an4B('bang-thuong','bang-quan','bang-ho');
