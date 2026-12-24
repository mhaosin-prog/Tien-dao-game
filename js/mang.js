// Mạng: tài khoản và đường truyền giữa các người chơi (Firebase). Nhân vật vẫn lưu trên máy, mạng chỉ mang vị trí, hồ sơ chiến đấu, lời mời và chiêu thức.
// Chỗ chứa: vt/{uid} vị trí + trạng thái · ng/{uid} hồ sơ chiến đấu · thu/{uid} thư mời · dau/{uidA_uidB}/{uid} chiêu trong trận.
// Luật bảo vệ của cơ sở dữ liệu nằm ở tools/firebase-rules.json. Cấu hình dưới đây là mã công khai của trang web, không phải mật khẩu.
const MANG_CFG={apiKey:'AIzaSyBrEwkzBviW0Ocg1glcIxuKl4lrCFmJfo4',authDomain:'aniskun-b17db.firebaseapp.com',databaseURL:'https://aniskun-b17db-default-rtdb.asia-southeast1.firebasedatabase.app',
 projectId:'aniskun-b17db',storageBucket:'aniskun-b17db.firebasestorage.app',messagingSenderId:'913261004552',appId:'1:913261004552:web:76491ee50b60dd05bd4ebd'};
const MANG_SDK='https://www.gstatic.com/firebasejs/10.12.2/firebase-',MANG_DOM='@tutien-game.example.com';
const MANG={T:null,uid:'',ten:'',st:'tat',loi:'',off:[],khi:[]};   // st: tat · tai · cho (đã nối, chưa vào) · vao
const mangTen=s=>String(s||'').trim().toLowerCase();
const mangNho=v=>{try{if(v===undefined)return localStorage.getItem('tt-acc')||'';if(v)localStorage.setItem('tt-acc',v);else localStorage.removeItem('tt-acc')}catch(_){}return ''};
// ===== đường truyền Firebase =====
function mangNap(u){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no({code:'tai'})};document.head.appendChild(s)})}
async function mangFire(){
 if(!window.firebase||!firebase.database){await mangNap(MANG_SDK+'app-compat.js');await mangNap(MANG_SDK+'auth-compat.js');await mangNap(MANG_SDK+'database-compat.js')}
 if(!firebase.apps.length)firebase.initializeApp(MANG_CFG);
 const A=firebase.auth(),D=firebase.database();
 return {
  cu:()=>new Promise(r=>{const f=A.onAuthStateChanged(u=>{f();r(u?{uid:u.uid,ten:(u.email||'').split('@')[0]}:null)})}),
  vao:(t,m,moi)=>(moi?A.createUserWithEmailAndPassword(t+MANG_DOM,m):A.signInWithEmailAndPassword(t+MANG_DOM,m)).then(r=>({uid:r.user.uid,ten:t})),
  ra:()=>A.signOut(),
  dat:(p,v)=>D.ref(p).set(v),xoa:p=>D.ref(p).remove(),them:(p,v)=>D.ref(p).push(v),lay:p=>D.ref(p).once('value').then(s=>s.val()),
  roi:p=>D.ref(p).onDisconnect().remove(),
  nghe:(p,ev,cb,no)=>{const r=D.ref(p),f=s=>cb(s.key,s.val());r.on(ev,f,no);return ()=>r.off(ev,f)},
  noi:cb=>{const r=D.ref('.info/connected'),f=s=>cb(!!s.val());r.on('value',f);return ()=>r.off('value',f)}};
}
const MANG_LOI={'auth/email-already-in-use':'Tên này đã có người dùng.','auth/invalid-credential':'Sai tên hoặc mật khẩu.','auth/invalid-login-credentials':'Sai tên hoặc mật khẩu.','auth/wrong-password':'Sai mật khẩu.','auth/user-not-found':'Chưa có tài khoản này, hãy bấm Tạo mới.',
 'auth/weak-password':'Mật khẩu cần từ 6 ký tự.','auth/operation-not-allowed':'Máy chủ chưa bật đăng nhập bằng mật khẩu (Firebase → Authentication).','auth/configuration-not-found':'Máy chủ chưa bật đăng nhập bằng mật khẩu (Firebase → Authentication).',
 'auth/network-request-failed':'Không có mạng, thử lại sau.','auth/too-many-requests':'Thử sai nhiều lần quá, chờ vài phút.',tai:'Không tải được phần kết nối. Kiểm tra mạng rồi thử lại.',luat:'Máy chủ từ chối: chưa dán luật (Firebase → Realtime Database → Rules).'};
const mangLoi=e=>MANG_LOI[e&&e.code]||(/PERMISSION_DENIED|permission_denied/i.test(String(e&&(e.code||e.message)))?MANG_LOI.luat:'Lỗi kết nối: '+String(e&&(e.code||e.message)||e).slice(0,80));
async function mangTai(){if(MANG.T)return MANG.T;MANG.st='tai';try{MANG.T=await (window.MANG_GIA?window.MANG_GIA():mangFire());MANG.st='cho';return MANG.T}catch(e){MANG.st='tat';throw e}}
function mangVaoXong(u){MANG.uid=u.uid;MANG.ten=u.ten;MANG.st='vao';mangNho(u.ten);mangNut();for(const f of MANG.khi)try{f(1)}catch(e){console.warn(e)}}
async function mangDangXuat(){for(const f of MANG.khi)try{f(0)}catch(e){console.warn(e)}const T=MANG.T;MANG.uid=MANG.ten='';MANG.st='cho';mangNho('');mangNut();if(T)try{await T.ra()}catch(_){}}
// ghi lỗi một lần cho mỗi loại, không làm phiền liên tục
function mangHong(e){const s=mangLoi(e);if(s!==MANG.loi){MANG.loi=s;toast(s)}}
const mangDat=(p,v)=>MANG.T.dat(p,v).catch(mangHong),mangXoa=p=>MANG.T.xoa(p).catch(()=>{}),mangThem=(p,v)=>Promise.resolve(MANG.T.them(p,v)).catch(mangHong);
// ===== bảng đăng nhập ở menu =====
function mangNut(){const b=document.querySelector('#mainv [data-act=login]');if(b)b.textContent=MANG.uid?'👤 '+MANG.ten:'Đăng nhập'}
const tkBao=(s,ok)=>{const e=$('tkErr');e.textContent=s;e.classList.toggle('ok',!!ok)};
function mangMo(){
 if(MANG.uid){if(confirm('Đang đăng nhập: '+MANG.ten+'. Đăng xuất?'))mangDangXuat();return}
 uiView('tk');tkBao('');mangTai().catch(e=>tkBao(mangLoi(e)))}
async function tkGui(moi){
 const t=mangTen($('tkTen').value),m=$('tkMk').value;
 if(!/^[a-z0-9_]{3,16}$/.test(t)){tkBao('Tên tài khoản: 3–16 ký tự, chỉ gồm a–z, 0–9 và dấu _');return}
 if(m.length<6){tkBao('Mật khẩu cần từ 6 ký tự.');return}
 const B=[$('tkMoi'),$('tkVao')];B.forEach(b=>b.disabled=true);tkBao('Đang kết nối…',1);
 try{const T=await mangTai(),u=await T.vao(t,m,moi);$('tkMk').value='';$('tkMk').blur();$('tkTen').blur();mangVaoXong(u);uiView('main');toast(moi?'Đã tạo tài khoản '+t:'Đã đăng nhập: '+t)}
 catch(e){tkBao(mangLoi(e))}finally{B.forEach(b=>b.disabled=false)}
}
$('tkBack').addEventListener('click',()=>{$('tkMk').value='';uiView('main')});$('tkVao').addEventListener('click',()=>tkGui(0));$('tkMoi').addEventListener('click',()=>tkGui(1));
for(const i of ['tkTen','tkMk']){$(i).addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();if(i==='tkTen')$('tkMk').focus();else tkGui(0)}});$(i).addEventListener('keyup',e=>e.stopPropagation())}
// lần trước đã đăng nhập thì tự nối lại sau khi mở game
if(mangNho())setTimeout(()=>mangTai().then(T=>T.cu()).then(u=>{if(u&&!MANG.uid)mangVaoXong(u);else if(!u)mangNho('')}).catch(e=>console.warn('Chưa nối được mạng:',mangLoi(e))),1200);
