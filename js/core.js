// Lõi: canvas, camera, trạng thái nhân vật và hằng số chung
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const MS=1.3;let W=Math.round(1360*MS),H=Math.round(765*MS);let DPR=1,VW=1,VH=1,zoom=1,t0=0;const cam={x:884,y:728};
function resize(){DPR=Math.min(2,devicePixelRatio||1);VW=innerWidth;VH=innerHeight;cv.width=Math.round(VW*DPR);cv.height=Math.round(VH*DPR)}
addEventListener('resize',resize);resize();
const clampZ=z=>Math.max(.6,Math.min(2.5,z));

// trạng thái điều khiển & nhân vật
const held={up:0,down:0,left:0,right:0};
const P={lock:0,root:null,blood:0,peak:0,mp:0,spA:0,spH:0,weapon:null,run:0,x:884,y:728,dir:'down',t:0,atk:0,hit:0,moving:false,hp:100,hurt:0,kx:0,ky:0,med:0,exp:0,lv:0,ko:0,sp:100,tired:0,spd:0,dash:0};
const Q=[];                // hạt linh khí bay lên khi tu luyện
let runT=0,runK=0;         // chạy: bật bằng nút (runT) hoặc giữ Shift (runK)
const KO_T=3.2;            // thời gian gục ngã
const DASH_T=.42,DASH_D=240,DASH_COST=25,RUN_COST=14;
let paused=1,started=0;
const $=id=>document.getElementById(id);

// heo rừng đang xử lý (các hàm boar dùng biến B; danh sách đầy đủ ở BOARS)
let B={x:1480,y:1240,dir:'down',hp:60,max:60,st:'idle',t:0,tm:1.5,wx:0,wy:0,fl:0,at:0,hit:0,cd:0,ft:0,kb:0,kx:0,ky:0};
let floats=[];
const V={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
