// Tuổi thọ dược liệu. Mỗi phẩm có một mức trần: Nhất Phẩm trăm năm, Nhị Phẩm nghìn năm, Tam Phẩm vạn năm.
// Cây già là vật phẩm riêng: id gốc + '-a1' trăm năm, '-a2' nghìn năm, '-a3' vạn năm. Dùng trong đan phương như vị gốc, tăng cơ hội ra đan Thượng Phẩm và Hoàn Mỹ.
const TD_N=['Thường','Trăm Năm','Nghìn Năm','Vạn Năm'],TD_C=['','#8fe8ff','#c890ff','#ffd84a'],TD_TRAN={'Nhất Phẩm':1,'Nhị Phẩm':2,'Tam Phẩm':3};
const TD_BAN=[1,3,15,60],TD_HAI=[1,1.3,1.7,2.5];          // giá thu mua, thời gian hái
const TD_TH=[0,.8,2.4,4],TD_HM=[0,.2,.6,1];                // mỗi vị cộng vào cơ hội Thượng, Hoàn Mỹ (%)
const TD_HOANG={'Nhất Phẩm':[0,8],'Nhị Phẩm':[0,8,.8],'Tam Phẩm':[0,30,8,1]};   // % mọc hoang. Tam Phẩm quá hiếm nên tỉ lệ già cao hơn, không thì chẳng ai gặp
const TD_TRONG=[0,7200,72000];                             // giây để cây chín đứng thêm ở ruộng: 2 giờ, 20 giờ chơi
const hGoc=id=>ITEMS[id]&&ITEMS[id].goc||id,tdTuoi=id=>ITEMS[id]&&ITEMS[id].tuoi||0,tdId=(id,t)=>t?hGoc(id)+'-a'+t:hGoc(id);
const TD_BT=it=>[it.id,...[1,2,3].slice(0,TD_TRAN[it.grade]).map(t=>it.id+'-a'+t)];
const hDem=id=>TD_BT(ITEMS[hGoc(id)]).reduce((s,k)=>s+invN(k),0);   // đang có, tính mọi tuổi
function tdHoang(it){const T=TD_HOANG[it.grade];let r=Math.random()*100;for(let t=T.length-1;t>0;t--){if(r<T[t])return it.id+'-a'+t;r-=T[t]}return it.id}
// nhận dạng bằng vòng tuổi như vân gỗ sau lưng cây: trăm năm 1 vòng, nghìn năm 2 vòng có hạt sáng, vạn năm 3 vòng và tia nắng. Không ghi chữ số, dễ lẫn với số lượng
function tdAnh(img,t){const c=mkC(160,160),g=c.getContext('2d'),X=80,Y=80,C=TD_C[t],rgb=hexRgb(C).toString();
 {const q=g.createRadialGradient(X,Y,10,X,Y,78);q.addColorStop(0,'rgba('+rgb+',.5)');q.addColorStop(.7,'rgba('+rgb+',.24)');q.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=q;g.fillRect(0,0,160,160)}
 if(t>2){g.fillStyle='rgba('+rgb+',.6)';for(let i=0;i<16;i++){const a=i*Math.PI/8,L=i%2?70:79;g.beginPath();g.moveTo(X+Math.cos(a-.07)*50,Y+Math.sin(a-.07)*50);g.lineTo(X+Math.cos(a)*L,Y+Math.sin(a)*L);g.lineTo(X+Math.cos(a+.07)*50,Y+Math.sin(a+.07)*50);g.fill()}}
 for(let k=0;k<t;k++){const r=(t>2?66:73)-k*11;for(const [w,m] of [[9,'rgba(6,14,18,.55)'],[k?3.5:5,C]]){g.strokeStyle=m;g.lineWidth=w;g.beginPath();g.arc(X,Y,r,0,7);g.stroke()}}
 if(t===2)for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;g.fillStyle='#fff';g.strokeStyle=C;g.lineWidth=3;g.beginPath();g.arc(X+Math.cos(a)*73,Y+Math.sin(a)*73,5,0,7);g.fill();g.stroke()}
 g.shadowColor='rgba(4,10,14,.9)';g.shadowBlur=7;const z=t>2?120:130;g.drawImage(img,X-z/2,Y-z/2,z,z);return c.toDataURL('image/png')}
for(const it of HERBS)for(let t=1;t<=TD_TRAN[it.grade];t++){const id=it.id+'-a'+t,sell=it.sell*TD_BAN[t];
 const v=Object.assign({},it,{id,goc:it.id,tuoi:t,name:it.name+' · '+TD_N[t],type:'Dược liệu · '+TD_N[t],sell,price:0,_img:null,
  sub:[['Phẩm cấp',it.grade],['Tuổi',TD_N[t]],['Giá thu mua','💎 '+sell],['Khi luyện đan','Thượng +'+String(TD_TH[t]).replace('.',',')+'% · Hoàn Mỹ +'+String(TD_HM[t]).replace('.',',')+'%']],
  desc:it.desc+[,' Đã sống trăm năm, dược lực lắng sâu.',' Đã sống nghìn năm, linh khí thấm tới tận rễ.',' Vạn năm mới thành, trời đất khó dung thứ hai.'][t]});
 let u=null,im=null;Object.defineProperty(v,'icon',{configurable:true,enumerable:true,get(){   // vẽ khi cần tới: hơn 160 món, không dựng sẵn
  if(u)return u;if(!im){im=new Image();im.onload=()=>{try{u=tdAnh(im,t);v._img=null;document.querySelectorAll('[data-id="'+id+'"] img').forEach(e=>e.src=u);if(typeof charPanel!=='undefined')charPanel.refresh()}catch(_){u=it.icon}};im.src=withVer(it.icon)}return u||it.icon}});
 ITEMS[id]=v}
// cộng của các vị trong lò
const tdCong=slots=>slots.reduce((a,s)=>{const t=s?tdTuoi(s):0;a.th+=TD_TH[t];a.hm+=TD_HM[t];return a},{th:0,hm:0});
// ruộng: cây chín không thu thì đứng già thêm, tới trần của phẩm thì thôi
const tdRuong=p=>{if(!ripe(p))return 0;const m=Math.min(2,TD_TRAN[ITEMS[p.seed].grade]);let t=0;while(t<m&&(p.gia||0)>=TD_TRONG[t+1])t++;return t};
const tdCon=p=>{const t=tdRuong(p),m=Math.min(2,TD_TRAN[ITEMS[p.seed].grade]);return t<m?TD_TRONG[t+1]-(p.gia||0):0};   // giây còn lại tới bậc kế, 0 nếu đã tới trần
const tdGio=s=>{s=Math.ceil(s/60);return s>=60?Math.floor(s/60)+' giờ'+(s%60?' '+s%60+' phút':''):s+' phút'};
let tdXac=null;
function tdThu(p){   // cây đang già dở: hỏi lại một lần để khỏi lỡ tay
 const c=tdCon(p);if((p.gia||0)<900||!c||tdXac&&tdXac.p===p&&performance.now()-tdXac.t<3500){tdXac=null;return true}
 tdXac={p,t:performance.now()};toast('Còn '+tdGio(c)+' nữa thành '+TD_N[tdRuong(p)+1]+'. Chạm lần nữa để thu ngay');return false}
function tdNhan(p){const t=tdRuong(p),c=tdCon(p),s=t?TD_N[t]:c?'Già thêm '+tdGio(c):'';if(!s)return;const y=p.y+FARM.tile*.5;ctx.save();ctx.font='bold 11px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';const w=ctx.measureText(s).width+12;ctx.fillStyle='rgba(11,20,22,.78)';ctx.beginPath();ctx.roundRect(p.x-w/2,y-8,w,16,8);ctx.fill();ctx.strokeStyle=t?TD_C[t]:'rgba(217,180,90,.55)';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle=t?TD_C[t]:'#d8caa0';ctx.fillText(s,p.x,y+.5);ctx.restore()}
