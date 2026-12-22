// Nạp ảnh từ thư mục assets/ và kích thước khung sprite
// Ảnh có thể nạp xong trước khi main.js chạy (khi mở file trực tiếp), nên main.js cũng tự kiểm tra lại.
let loaded=0;const IMGS=[];
// số phiên bản lấy từ ?v= của chính file này
const GAME_VER=(document.currentScript&&new URL(document.currentScript.src).searchParams.get('v'))||'';
// ảnh mang mã băm nội dung (js/manifest.js): cập nhật game chỉ tải lại ảnh nào thật sự đổi
const withVer=p=>{if(p.startsWith('data:'))return p;const h=typeof AV!=='undefined'&&AV[p.replace(/^assets\//,'')];return h?p+'?h='+h:GAME_VER?p+'?v='+GAME_VER:p};
function loadProgress(){const el=document.getElementById('loadTxt');if(!el)return;
 el.textContent=loaded<IMGS.length?'Đang tải tài nguyên… '+Math.floor(loaded/IMGS.length*100)+'%':''}
function loadImg(path){
 const i=new Image();i.decoding='async';let tries=0,done=false;
 // đếm đúng một lần cho mỗi ảnh, kể cả ảnh lỗi: một ảnh hỏng không được làm kẹt màn tải
 const fin=()=>{if(done)return;done=true;loaded++;loadProgress();if(loaded===IMGS.length&&typeof onAssetsReady==='function')onAssetsReady()};
 i.onload=()=>{
  // giải nén sẵn ngay lúc tải (ngoài luồng chính), lúc chơi không phải giải nén hình lần đầu dùng (nguyên nhân giật)
  (i.decode?i.decode():Promise.resolve()).catch(()=>{}).then(fin)};
 i.onerror=()=>{
  if(tries<2){tries++;setTimeout(()=>{i.src=withVer('assets/'+path)+(withVer('assets/'+path).includes('?')?'&':'?')+'r='+tries+'-'+Date.now()},600*tries);return}   // mạng chập chờn: thử tải lại 2 lần
  const m='Không tải được ảnh: assets/'+path;console.error(m);
  if(typeof toast==='function')toast(m);else addEventListener('load',()=>toast(m));
  fin()};
 i.src=withVer('assets/'+path);IMGS.push(i);return i;
}
// nhân vật chính
const img=loadImg('sprites/player-idle.webp');        // đứng yên
const walk=loadImg('sprites/player-walk.webp');       // đi bộ
const runImg=loadImg('sprites/player-run.webp');     // chạy
const fistImg=loadImg('sprites/player-fist.webp');   // tay không 6 khung: lấy đà, đấm trái, lấy đà, đấm phải, co gối, đá
// cầm Thanh Vân Kiếm: đứng, đi, chạy, vung kiếm
const swordIdleImg=loadImg('sprites/player-sword-idle.webp'),swordWalkImg=loadImg('sprites/player-sword-walk.webp'),
 swordRunImg=loadImg('sprites/player-sword-run.webp'),swordAtkImg=loadImg('sprites/player-sword-attack.webp');
// cầm Thanh Vân Thương: đứng, đi, chạy, đánh
const spearIdleImg=loadImg('sprites/player-spear-idle.webp'),spearWalkImg=loadImg('sprites/player-spear-walk.webp'),
 spearRunImg=loadImg('sprites/player-spear-run.webp'),spearAtkImg=loadImg('sprites/player-spear-attack.webp');
const dashImg=loadImg('sprites/player-dash.webp');    // phóng
const hurtImg=loadImg('sprites/player-hurt.webp');    // bị đánh
const koImg=loadImg('sprites/player-ko.webp');      // gục ngã
const medImg=loadImg('sprites/player-meditate.webp');     // tu luyện
const bloodImg=loadImg('sprites/player-blood.webp');      // khai mở linh căn thất bại: phun máu
const skillImg=loadImg('sprites/player-skill-ngu-kiem.webp');   // Ngự Kiếm Quyết
// quái
const boarImg=loadImg('enemies/boar.webp');
// bản đồ
const mapImg=loadImg('maps/gia-vien.webp');     // Gia Viên (ảnh 2720x1530)
const atlasImg=loadImg('maps/hoang-da-tileset.webp');   // tileset Hoang Dã

// kích thước khung: mỗi sheet 3 hàng (xuống, lên, ngang) x 4 khung
const CW=210,CH=280,SH=130,SW=SH*CW/CH;          // khung chuẩn, SH = chiều cao vẽ trên màn hình
const SWCW=404,SWICW=262,SWWCW=274,SWRCW=320;   // mỗi khung có 20px trống hai bên để không lem sang khung kế   // độ rộng khung kiếm: đánh, đứng, đi, chạy
const SPCW=458,SPICW=326,SPWCW=326,SPRCW=330;   // độ rộng khung thương: đánh, đứng, đi, chạy
const BLCW=354;   // độ rộng khung phun máu
const ACW=320,HCW=320,KCW=400,RCW=240,DCW=272,SCW=292; // độ rộng khung: đánh, bị đánh, gục, chạy, phóng, kỹ năng
const BC=210,BH=168,BSH=88,BW=BC*BSH/BH;
const wolfImg=loadImg('enemies/wolf.webp'),WLC=236,WLH=173,WTELE=.38;
const rockImg=loadImg('enemies/rock.webp'),RKC=264,RKH=210,rock2Img=loadImg('enemies/rock2.webp'),R2C=264,R2H=230;   // rock2: Hoá Đá, Thạch Thứ
const kingImg=loadImg('enemies/rock-king.webp'),KGC=256,KGH=260;   // Thạch Giáp Thú Vương: 5 nhóm (đứng, đi, chạy, đập đất, gục) × 3 hướng   // Thạch Giáp Thú: cùng bố cục sheet, ô 264×210   // Thanh Lang: cùng bố cục sheet với lợn rừng, ô 236×173           // heo rừng (sheet thu nhỏ 60%)
const SI={idle:0,move:1,chase:2,atk:3,fear:4,dead:5}; // nhóm hàng trong sheet heo rừng
