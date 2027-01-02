// MÀN CHỜ TẢI 0 → 100%. Phần trăm đếm việc thật: tệp mã và ảnh đã tải xong, ảnh của nơi sắp tới đã giải nén, ngoại hình nhân vật đã nhuộm xong.
// Ba lúc: mở game (k 'mo'), vào chơi (k 'vao'), đổi bản đồ (k 'canh'). Trong lúc chờ, thế giới đứng yên (main.js cho dt = 0) nên không ai bị đánh.
const TMH={on:1,k:'mo',p:0,t:performance.now(),doi:performance.now(),cu:-1,khung:0,V:[],tong:1,T:.5,xong:null,tat:0};
const TMH_MEO=['Linh căn càng tốt, hấp thu linh khí càng nhanh.','Phóng đúng lúc có thể xuyên qua đòn húc của yêu thú.','Chụm hai ngón tay trên màn hình để thu phóng tầm nhìn.','Khu Linh Mạch trong Mỏ Linh Thạch có linh khí gấp đôi.','Lán Thợ Mỏ là nơi an toàn, có thể nghỉ chân.','Luyện Khí Tầng 4 mới được qua cầu vào Thiên Cơ Thành.','Mười lần gục ngã đầu tiên có linh quang của sư phụ hộ thể, không mất gì.','Đan phương Nhị Phẩm không nơi nào bán, chỉ rơi ra khi săn yêu thú.','Ở Tán Tu Phường có thể trả giá với chủ sạp.','Nói ở kênh Ở Gần, lời sẽ hiện trên đầu nhân vật.'];
const taiE=i=>document.getElementById(i),taiOn=()=>TMH.on;
performance.setResourceTimingBufferSize&&performance.setResourceTimingBufferSize(2000);
function taiHien(ten){const e=taiE('tai');e.className='';e.hidden=false;taiE('taiT').textContent=ten;taiE('taiM').textContent=TMH_MEO[Math.random()*TMH_MEO.length|0];TMH.p=0;TMH.cu=-1;TMH.khung=0;TMH.cham=0;TMH.on=1;TMH.t=TMH.l=TMH.doi=performance.now();taiVe()}
function taiVe(){const n=Math.floor(TMH.p*100);if(n===TMH.n)return;TMH.n=n;taiE('taiF').style.transform='scaleX('+TMH.p+')';taiE('taiP').textContent=n+'%'}
// ===== mở game: tệp mã 15%, ảnh 80%, giải nén hình nhân vật 5% =====
function taiMoGame(){const het=document.readyState!=='loading';let js=1;
 if(!het){const N=document.querySelectorAll('script[src]').length;js=Math.min(.97,N/57)}
 const co=typeof IMGS!=='undefined'&&typeof loaded!=='undefined',n=co?loaded:0,m=Math.max(1,co?IMGS.length:0,het?0:484);
 let am=0;if(typeof GAME_READY!=='undefined'&&GAME_READY&&typeof WARM!=='undefined'){if(TMH.am0==null)TMH.am0=Math.max(1,WARM.length);const c=WARM.filter(i=>WARM_CAN.test(i.src)).length;am=c?Math.min(.95,1-c/TMH.am0):1}
 return am>=1?1:Math.min(.99,.15*js+.8*n/m+.05*am)}
// ===== vào chơi, đổi bản đồ: danh sách việc, mỗi việc [nặng, xong chưa, thử lại] =====
function taiAnh(lay){const v=[3,()=>{const i=lay();return !!(i&&i.complete&&i.naturalWidth)},()=>{const i=lay();if(i&&i.complete&&!i.naturalWidth)i.src=i.src.replace(/&r=\d+$/,'')+'&r='+Date.now()}];v[1]();return v}
function taiRieng(c){   // ảnh chỉ tải khi cần của từng nơi
 if(c==='thanh')return[taiAnh(()=>(thnNap(),THN.img))];
 if(/^phuong/.test(c))return['nen','quay','sap1','sap2','sap3','sap4','sap5','sap6','cong','bang','cay','den'].map(n=>taiAnh(()=>(ttpAnh(n),TTP_ANH[n])));if(c==='tongdien'||c==='tongvuon')return trCan(c).map(n=>taiAnh(()=>(tmcAnh(n),TMC_ANH[n])));if(c==='tong')return tmcCan().map(n=>taiAnh(()=>(tmcAnh(n),TMC_ANH[n])));return[]}
function taiViec(c,nguoi){const V=taiRieng(c),sc=/^(thanh|phuong|tong)/.test(c)?'town':c,R=WARM_SC[sc];warmFirst(sc);
 for(const i of new Set(WARM))if(R&&R.test(i.src)||WARM_CAN.test(i.src))V.push([1,()=>!WARM.includes(i)]);
 const k=nguoi&&typeof nhKhoa==='function'&&nhKhoa(P.nh);if(k)for(const n of NH_CHINH){nhAnh(n,k,1);V.push([1,()=>{const M=NHH.L.get(k),i=M&&M.s.get(n);return !!i&&i!==1}])}
 return V}
const taiTen=c=>({thanh:'Thiên Cơ Thành'})[c]||SC_NAME[c]||'Tiên Đạo Chi Lộ',taiO=()=>typeof TMC!=='undefined'&&TMC.on?'tong'+(TMC.tr||''):typeof TTP!=='undefined'&&TTP.on?'phuong'+TTP.on:typeof THN!=='undefined'&&THN.on?'thanh':scene;
function taiBat(k,c,xong){if(TMH.tat||DU){if(xong)xong();return}TMH.k=k;TMH.T=k==='vao'?1.1:.7;TMH.xong=xong||null;TMH.V=taiViec(c,k==='vao');TMH.tong=TMH.V.reduce((s,v)=>s+v[0],0);taiHien(taiTen(c))}
const taiCanh=c=>taiBat('canh',c),taiVao=f=>taiBat('vao',taiO(),f);
function taiThat(){if(TMH.k==='mo')return taiMoGame();TMH.V=TMH.V.filter(v=>!v[1]());return TMH.tong?1-TMH.V.reduce((s,v)=>s+v[0],0)/TMH.tong:1}
function taiTick(){if(!TMH.on)return;const now=performance.now(),dt=Math.min(.1,(now-(TMH.l||now))/1000);TMH.l=now;const r=taiThat();
 if(r!==TMH.cu){TMH.cu=r;TMH.doi=now;if(TMH.cham){TMH.cham=0;taiE('tai').className='';taiE('taiM').textContent=TMH_MEO[0]}}
 TMH.p=Math.max(TMH.p,Math.min(r,TMH.p+dt/TMH.T));taiVe();
 if(r>=1&&TMH.p>=1){if(++TMH.khung>=4)taiXong();return}   // thêm vài khung cho cảnh mới vẽ trọn một lượt phía sau
 const dung=now-TMH.doi;
 if(r<1&&TMH.k!=='mo'&&dung>3500&&now-(TMH.thu||0)>3500){TMH.thu=now;for(const v of TMH.V)if(v[2])v[2]()}   // ảnh hỏng giữa chừng: tải lại
 if(r<1&&!TMH.cham&&dung>(TMH.k==='mo'?15e3:9e3)){TMH.cham=1;taiE('tai').className='cham';taiE('taiM').textContent=TMH.k==='mo'?'Mạng đang chậm, vẫn đang tải tiếp. Chờ lâu quá thì tải lại trang.':'Mạng đang chậm, vẫn đang tải tiếp. Có thể vào trước, hình sẽ hiện dần.';taiE('taiB').textContent=TMH.k==='mo'?'Tải lại trang':'Vào luôn'}}
function taiXong(){TMH.on=0;const con=TMH.V.filter(v=>v[2]);TMH.V=[];if(con.length){let n=0;const h=setInterval(()=>{const c=con.filter(v=>!v[1]());for(const v of c)v[2]();if(!c.length||++n>40)clearInterval(h)},5000)}   // vào sớm khi ảnh chưa đủ: âm thầm tải tiếp
 const e=taiE('tai');e.className='ra';setTimeout(()=>{if(!TMH.on)e.hidden=true},300);const f=TMH.xong;TMH.xong=null;if(f)f()}
taiE('taiB').addEventListener('click',()=>{if(TMH.k==='mo')location.reload();else if(TMH.on)taiXong()});
for(const k of ['pointerdown','touchstart','click'])taiE('tai').addEventListener(k,e=>e.stopPropagation());
taiHien('TU TIÊN');(function v(){if(TMH.on&&TMH.k==='mo'){taiTick();requestAnimationFrame(v)}})();
