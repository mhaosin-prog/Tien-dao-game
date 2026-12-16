// Âm thanh tổng hợp bằng WebAudio: không cần file âm thanh, tạo tiếng ngay khi chơi.
// Trình duyệt chỉ cho phát tiếng sau lần chạm/bấm đầu tiên, nên mỗi lần chạm đều gọi unlock().
const SFX=(()=>{
 let ac=null,master=null,noiseBuf=null,on=true,lastT={};
 try{on=localStorage.getItem('tt_snd')!=='0'}catch(e){}
 function init(){
  if(ac)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
  ac=new A();master=ac.createGain();master.gain.value=.55;master.connect(ac.destination);
  noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 }
 function unlock(){try{init();if(ac&&ac.state==='suspended')ac.resume()}catch(e){}}
 // bao âm: lên nhanh trong a giây, tắt dần trong dec giây
 function env(g,t,a,peak,dec){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec)}
 // tiếng ồn lọc (gió, đất, va chạm)
 function noise(t,dec,type,f0,f1,q,peak,a=.008){
  const s=ac.createBufferSource();s.buffer=noiseBuf;const f=ac.createBiquadFilter();f.type=type;f.Q.value=q;
  f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+a+dec);
  const g=ac.createGain();env(g,t,a,peak,dec);s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random()*.6);s.stop(t+a+dec+.05);
 }
 // âm có cao độ (thịch, rống, chuông)
 function tone(t,dec,type,f0,f1,peak,a=.004,lp=0){
  const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+a+dec);
  const g=ac.createGain();env(g,t,a,peak,dec);
  if(lp){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;o.connect(f);f.connect(g)}else o.connect(g);
  g.connect(master);o.start(t);o.stop(t+a+dec+.05);
 }
 const S={
  swing(k=1){const t=ac.currentTime;noise(t,.17/Math.sqrt(k),'bandpass',650*k,2300*k,1.1,.32,.03)},            // vung gió
  hit(){const t=ac.currentTime;tone(t,.13,'sine',170,55,.75);noise(t,.06,'lowpass',2200,500,.7,.45);noise(t,.035,'bandpass',950,0,1.5,.3)}, // phập
  hitH(){const t=ac.currentTime;tone(t,.22,'sine',130,38,.9);noise(t,.1,'lowpass',1800,300,.7,.6);noise(t,.05,'bandpass',800,0,1.2,.35)},  // đòn nặng
  kill(){const t=ac.currentTime;tone(t,.4,'sine',110,32,.9);noise(t,.3,'lowpass',700,150,.6,.45,.01)},
  grunt(){const t=ac.currentTime;tone(t,.34,'sawtooth',96,68,.3,.03,520);noise(t,.28,'bandpass',320,220,2,.14,.03)}, // heo gầm báo trước
  snort(){const t=ac.currentTime;noise(t,.13,'bandpass',1300,550,1.4,.3,.01)},                               // heo lao tới
  hurt(){const t=ac.currentTime;tone(t,.16,'triangle',330,140,.35);noise(t,.08,'lowpass',1600,400,.7,.4)},
  dash(){const t=ac.currentTime;noise(t,.2,'bandpass',1100,3200,.9,.22,.02)},
  perfect(){const t=ac.currentTime;tone(t,.5,'sine',880,0,.22,.004);tone(t+.04,.6,'sine',1320,0,.14,.004)},  // né đúng lúc
  step(){const t=ac.currentTime;noise(t,.05,'lowpass',650,0,.7,.1,.004)},
  fall(){const t=ac.currentTime;tone(t,.2,'sine',90,40,.5);noise(t,.18,'lowpass',500,120,.6,.35,.01)},      // heo ngã xuống đất
 };
 return{
  play(n,a){if(!on||!ac||ac.state!=='running'||!S[n])return;const t=ac.currentTime;if(lastT[n]&&t-lastT[n]<.03)return;lastT[n]=t;try{S[n](a)}catch(e){}},
  unlock,get on(){return on},set on(v){on=!!v;try{localStorage.setItem('tt_snd',on?'1':'0')}catch(e){}}
 };
})();
addEventListener('pointerdown',SFX.unlock,true);addEventListener('keydown',SFX.unlock,true);
