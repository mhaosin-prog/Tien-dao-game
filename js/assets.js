// Nạp ảnh từ thư mục assets/ và kích thước khung sprite
// Ảnh có thể nạp xong trước khi main.js chạy (khi mở file trực tiếp), nên main.js cũng tự kiểm tra lại.
let loaded=0;const IMGS=[];
// số phiên bản lấy từ ?v= của chính file này, gắn vào đường dẫn ảnh để điện thoại không dùng ảnh cũ trong bộ nhớ đệm
const GAME_VER=(document.currentScript&&new URL(document.currentScript.src).searchParams.get('v'))||'';
const withVer=p=>GAME_VER?p+'?v='+GAME_VER:p;
function loadImg(path){
 const i=new Image();
 i.onload=()=>{if(++loaded===IMGS.length&&typeof onAssetsReady==='function')onAssetsReady()};
 i.onerror=()=>{const m='Không tải được ảnh: assets/'+path;console.error(m);
  if(typeof toast==='function')toast(m);else addEventListener('load',()=>toast(m))};
 i.src=withVer('assets/'+path);IMGS.push(i);return i;
}
// nhân vật chính
const img=loadImg('sprites/player-idle.png');        // đứng yên
const walk=loadImg('sprites/player-walk.png');       // đi bộ
const runImg=loadImg('sprites/player-run.png');     // chạy
const atkImg=loadImg('sprites/player-attack.png');     // đánh thường (tay không)
// cầm Thanh Vân Kiếm: đứng, đi, chạy, vung kiếm
const swordIdleImg=loadImg('sprites/player-sword-idle.png'),swordWalkImg=loadImg('sprites/player-sword-walk.png'),
 swordRunImg=loadImg('sprites/player-sword-run.png'),swordAtkImg=loadImg('sprites/player-sword-attack.png');
// cầm Thanh Vân Thương: đứng, đi, chạy, đánh
const spearIdleImg=loadImg('sprites/player-spear-idle.png'),spearWalkImg=loadImg('sprites/player-spear-walk.png'),
 spearRunImg=loadImg('sprites/player-spear-run.png'),spearAtkImg=loadImg('sprites/player-spear-attack.png');
const dashImg=loadImg('sprites/player-dash.png');    // phóng
const hurtImg=loadImg('sprites/player-hurt.png');    // bị đánh
const koImg=loadImg('sprites/player-ko.png');      // gục ngã
const medImg=loadImg('sprites/player-meditate.png');     // tu luyện
const bloodImg=loadImg('sprites/player-blood.png');      // khai mở linh căn thất bại: phun máu
const skillImg=loadImg('sprites/player-skill-ngu-kiem.png');   // Ngự Kiếm Quyết
// quái
const boarImg=loadImg('enemies/boar.png');
// bản đồ
const mapImg=loadImg('maps/gia-vien.webp');     // Gia Viên (ảnh 2720x1530)
const atlasImg=loadImg('maps/hoang-da-tileset.webp');   // tileset Hoang Dã

// kích thước khung: mỗi sheet 3 hàng (xuống, lên, ngang) x 4 khung
const CW=210,CH=280,SH=130,SW=SH*CW/CH;          // khung chuẩn, SH = chiều cao vẽ trên màn hình
const SWCW=404,SWICW=262,SWWCW=274,SWRCW=320;   // mỗi khung có 20px trống hai bên để không lem sang khung kế   // độ rộng khung kiếm: đánh, đứng, đi, chạy
const SPCW=458,SPICW=326,SPWCW=326,SPRCW=330;   // độ rộng khung thương: đánh, đứng, đi, chạy
const BLCW=354;   // độ rộng khung phun máu
const ACW=320,HCW=320,KCW=400,RCW=240,DCW=272,SCW=292; // độ rộng khung: đánh, bị đánh, gục, chạy, phóng, kỹ năng
const BC=350,BH=280,BSH=88,BW=BC*BSH/BH;           // heo rừng
const SI={idle:0,move:1,chase:2,atk:3,fear:4,dead:5}; // nhóm hàng trong sheet heo rừng
