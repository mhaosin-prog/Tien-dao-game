// TỐI ƯU KHUNG HÌNH. Nạp sớm (ngay sau gfx.js), các nơi khác gọi tới.
// TAI: máy đang nặng tới đâu (0 nhẹ · 1 nặng · 2 quá tải), tự đo theo thời gian khung hình, dùng cho mọi mức đồ hoạ kể cả Thấp.
// Nặng thì bớt lớp phủ phụ và hạt trước; sát thương, tầm đánh, vùng báo nguy không đổi.
let TAI=0;const TUD={s:0,n:0,x:0,nghi:3,em:0};
function tuDo(raw){if(!started||paused||document.hidden||raw<=0)return;if(TUD.nghi>0){TUD.nghi-=raw;return}
 TUD.s+=raw;TUD.n++;if(TUD.n<24)return;const tb=TUD.s/TUD.n*1000,nen=GFX.fps===30?33.4:16.7;TUD.tb=tb;TUD.s=TUD.n=0;
 if(tb>nen*1.36&&TAI<2){TAI=tb>nen*2?2:TAI+1;TUD.nghi=.5;TUD.em=0}else if(tb<nen*1.12){if(++TUD.em>=8&&TAI>0){TAI--;TUD.em=0}}else TUD.em=0}
const tuNhe=()=>Math.max(TAI,gfxFx()===0?1:0);
// hình nằm hẳn ngoài màn thì khỏi vẽ (r: nửa cạnh, đã tính dư)
const tuNgoai=(x,y,r)=>x+r<VIEW.x0||x-r>VIEW.x1||y+r<VIEW.y0||y-r>VIEW.y1;
// chiêu Huyền Giai đang bung: trời nền, sét lẻ của Nhập Thể nhường chỗ cho nhìn rõ chiêu, đỡ chồng nhiều lớp phủ kín màn
const tuDinh=()=>!SG&&KPR.some(e=>e.k==='hg'&&e.t-(e.no||0)<1.4),tuNhuong=()=>HGS&&!SG||tuDinh()?0:1-Math.min(1,HGA*1.05);
// nền tối dần ra rìa: vẽ sẵn một lần cho mỗi màu rồi phóng ra, thay cho tạo dải màu cả màn mỗi khung
const TUN={};function tuNen(c,st,x,y,R,a){if(a<.03)return;const k=c+st;let v=TUN[k];if(!v){v=TUN[k]=document.createElement('canvas');v.width=v.height=128;const g=v.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,40);for(const [q,l] of st)r.addColorStop(q,'rgba('+c+','+l+')');g.fillStyle=r;g.fillRect(0,0,128,128)}
 // chỉ vẽ đúng phần trong màn; ngoài ảnh thì tô màu rìa
 const H=R*1.6,x0=VIEW.x0-20,y0=VIEW.y0-20,w=VIEW.x1-x0+20,h=VIEW.y1-y0+20,s=128/(H*2),sx=(x0-x+H)*s,sy=(y0-y+H)*s;ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=Math.min(1,a);
 if(sx>=0&&sy>=0&&sx+w*s<=128&&sy+h*s<=128)ctx.drawImage(v,sx,sy,w*s,h*s,x0,y0,w,h);else{const g=ctx.createRadialGradient(x,y,0,x,y,R);for(const [q,l] of st)g.addColorStop(q,'rgba('+c+','+l+')');ctx.fillStyle=g;ctx.fillRect(x0,y0,w,h)}ctx.restore()}
// mức Thấp: dùng bản ảnh chiêu thu nửa (nhẹ bộ nhớ và băng thông gấp 4), làm một lần cho mỗi ảnh
function tuNho(im){if(gfxFx()!==0||DPR>1.05)return im;if(im._nho)return im._nho;const c=document.createElement('canvas');c.width=im.naturalWidth/2;c.height=im.naturalHeight/2;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,c.width,c.height);return im._nho=c}
{const _g=glow;glow=function(rgb,x,y,rx,ry,a){if(a<.02||TAI===2||tuNgoai(x,y,Math.max(rx,ry)))return;return _g(rgb,x,y,rx,ry,a)}}
// giải nén ảnh ngay khi tải xong, từng ảnh một, lúc rảnh: khỏi khựng ở khung hình đầu tiên tung chiêu
const TUQ=[];let tuCho=0;function tuSan(im){const f=()=>{TUQ.push(im);if(!tuCho){tuCho=1;setTimeout(tuLam,60)}};if(im.complete&&im.naturalWidth)f();else im.addEventListener('load',f,{once:true});return im}
function tuLam(){const im=TUQ.shift();if(!im){tuCho=0;return}const k=()=>{if(gfxFx()===0){const c=tuNho(im);try{if(c!==im)c.getContext('2d').getImageData(0,0,1,1)}catch(_){}}setTimeout(tuLam,90)};if(im.decode)im.decode().then(k,k);else k()}
