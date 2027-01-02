// Lõi: canvas, camera, trạng thái nhân vật và hằng số chung
const cv=document.getElementById('c'),ctx=cv.getContext('2d',{alpha:false});
const MS=1.3;let W=Math.round(1360*MS),H=Math.round(765*MS);let DPR=1,VW=1,VH=1,zoom=1,t0=0;const cam={x:884,y:728};
let GAME_READY=0;   // đã tải và giải nén xong mọi ảnh
let DPR_CAP=2;   // độ phân giải tối đa; tự hạ khi máy chạy không kịp
function resize(){DPR=Math.min(DPR_CAP,devicePixelRatio||1);VW=innerWidth;VH=innerHeight;cv.width=Math.round(VW*DPR);cv.height=Math.round(VH*DPR)}
addEventListener('resize',resize);resize();
const clampZ=z=>Math.max(typeof trZoom==='function'?trZoom():.6,Math.min(2.5,z));
// khung hình chậm kéo dài (dưới ~42 hình/giây) thì hạ độ phân giải từng bước 0,25, thấp nhất 1,25
const FT=[];let ftCool=2;
function perfWatch(raw){tuDo(raw);
 if(!started||paused||document.hidden||raw<=0||(typeof GFX!=='undefined'&&GFX.q!=='auto'))return;   // chỉ tự hạ khi chọn Tự động
 if(ftCool>0){ftCool-=raw;return}
 FT.push(raw);if(FT.length<60)return;
 const A=FT.slice().sort((a,b)=>a-b).slice(0,54),av=A.reduce((s,v)=>s+v,0)/54;FT.length=0;   // bỏ 6 khung khựng nhất rồi lấy trung bình
 if(av>(GFX.fps===30?.038:.0205)&&DPR>1){DPR_CAP=Math.max(1,DPR-.25);resize();ftCool=1.5;try{localStorage.setItem('tt-dpr',DPR_CAP)}catch(_){}}
}
// chỉ ghi vào DOM khi giá trị thật sự đổi (ghi mỗi khung hình làm trình duyệt tính lại giao diện liên tục)
const setCls=(el,c,on)=>{on=!!on;if(el['_'+c]!==on){el['_'+c]=on;el.classList.toggle(c,on)}};
const setVar=(el,k,v)=>{if(el['_'+k]!==v){el['_'+k]=v;el.style.setProperty(k,v)}};
const setTxt=(el,v)=>{if(el._t!==v){el._t=v;el.textContent=v}};
const setHid=(el,v)=>{v=!!v;if(el._h!==v){el._h=v;el.hidden=v}};

// trạng thái điều khiển & nhân vật
let held={up:0,down:0,left:0,right:0};
let P={lock:0,root:null,blood:0,peak:0,mp:0,spA:0,spH:0,weapon:null,run:0,x:884,y:728,dir:'down',t:0,atk:0,hit:0,moving:false,hp:100,hurt:0,kx:0,ky:0,med:0,exp:0,lv:0,ko:0,sp:100,tired:0,spd:0,dash:0};
const Q=[];                // hạt linh khí bay lên khi tu luyện
let runT=0,runK=0;         // chạy: bật bằng nút (runT) hoặc giữ Shift (runK)
const KO_T=3.2;            // thời gian gục ngã
const DASH_T=.42,DASH_D=240,DASH_COST=20,RUN_COST=6;
let paused=1,started=0;
const $=id=>document.getElementById(id);

// heo rừng đang xử lý (các hàm boar dùng biến B; danh sách đầy đủ ở BOARS)
let B={x:1480,y:1240,dir:'down',hp:60,max:60,st:'idle',t:0,tm:1.5,wx:0,wy:0,fl:0,at:0,hit:0,cd:0,ft:0,kb:0,kx:0,ky:0};
let floats=[];
const V={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
// Bảng mở bằng pointerdown: cú click khi nhấc ngón tay rơi trúng nút trong bảng vừa hiện ra → nuốt các click trong 450 ms sau khi mở
let eatClickUntil=0;const eatClick=()=>{eatClickUntil=performance.now()+450};
addEventListener('click',e=>{if(performance.now()<eatClickUntil){e.stopPropagation();e.preventDefault()}},true);
// nút trên màn chơi: nhận ngay khi chạm. Trình duyệt điện thoại không tạo 'click' khi tay kia đang giữ cần điều khiển
function tapBtn(el,f){el.addEventListener('pointerdown',e=>{if(e.button>0)return;e.preventDefault();f();eatClick()});el.addEventListener('click',f)}
