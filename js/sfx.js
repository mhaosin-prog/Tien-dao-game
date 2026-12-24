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
  chu(i=0){const t=ac.currentTime,f=[220,247,294,330,392][i]||392;tone(t,.34,'triangle',f,0,.2,.02,1500);tone(t,.3,'sine',f*2,0,.07,.02);noise(t,.14,'bandpass',f*5,0,3,.05,.03)},   // niệm chú: năm âm ngũ cung cao dần
  step(){const t=ac.currentTime;noise(t,.05,'lowpass',650,0,.7,.1,.004)},
  fall(){const t=ac.currentTime;tone(t,.2,'sine',90,40,.5);noise(t,.18,'lowpass',500,120,.6,.35,.01)},      // heo ngã xuống đất
  // ===== linh căn, đột phá =====
  crack(){const t=ac.currentTime;for(let i=0;i<4;i++)noise(t+i*.045+Math.random()*.02,.03,'highpass',2600+Math.random()*2200,0,.8,.38,.002);noise(t,.12,'bandpass',600,200,1.5,.25,.005)},   // răng rắc
  shatter(){const t=ac.currentTime;noise(t,.35,'highpass',1800,5200,.6,.42,.004);for(let i=0;i<5;i++)tone(t+i*.03,.25+Math.random()*.2,'sine',1800+Math.random()*1800,0,.08,.002);tone(t,.3,'sine',140,50,.5)},
  absorb(){const t=ac.currentTime;[523,659,784,1047].forEach((f,i)=>tone(t+i*.09,.6,'sine',f,0,.16,.01));noise(t,.5,'bandpass',400,2400,.8,.12,.15)},   // thuộc tính nhập thể
  grand(){const t=ac.currentTime;[392,523,659,784,1047,1319].forEach((f,i)=>tone(t+i*.07,.9,'sine',f,0,.15,.01));tone(t,1.2,'triangle',196,196,.12,.05);noise(t,.8,'bandpass',600,3600,.7,.12,.2)},   // Thiên Linh Căn
  cough(){const t=ac.currentTime;noise(t,.14,'lowpass',900,300,.7,.45,.01);tone(t,.18,'triangle',200,90,.3);noise(t+.22,.1,'lowpass',800,300,.7,.3,.01)},   // phun máu
  ascend(){const t=ac.currentTime;[392,494,587,784].forEach((f,i)=>tone(t+i*.06,.9,'triangle',f,f*1.01,.1,.02));noise(t,.7,'bandpass',800,3000,.6,.1,.2)},   // đột phá
  voidOpen(){const t=ac.currentTime;tone(t,2.4,'sine',140,38,.55,.3,400);tone(t+.1,2.2,'sawtooth',70,30,.18,.4,260);noise(t,2.3,'lowpass',300,1400,2,.35,.8)},   // Hư Vô giáng thế: tiếng gầm trầm hút vào
  voidBurst(){const t=ac.currentTime;tone(t,.9,'sine',90,28,.8,.004);noise(t,.7,'lowpass',2600,200,.8,.6,.005);[1319,988,740].forEach((f,i)=>tone(t+.05+i*.06,.9,'sine',f,f*.5,.12,.01))},
  devour(){const t=ac.currentTime;noise(t,.35,'bandpass',300,2400,2,.3,.2);tone(t+.3,.4,'sine',660,990,.14,.01)},
  rift(){const t=ac.currentTime;noise(t,.12,'highpass',2400,6000,.8,.35,.002);tone(t,.25,'square',220,60,.12,.003,900)},
  fade(){const t=ac.currentTime;noise(t,.4,'bandpass',2200,500,1,.12,.05)},   // thuộc tính tan biến
 };
 let dr=null;   // tiếng ngân khi khai mở linh căn, cao dần theo tiến độ
 return{
  play(n,a){if(!on||!ac||ac.state!=='running'||!S[n])return;const t=ac.currentTime;if(lastT[n]&&t-lastT[n]<.03)return;lastT[n]=t;try{S[n](a)}catch(e){}},
  droneStart(){if(!on||!ac||ac.state!=='running'||dr)return;try{
   const g=ac.createGain();g.gain.value=.0001;g.connect(master);const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=600;f.connect(g);
   const o1=ac.createOscillator(),o2=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain();o1.type='sine';o2.type='triangle';o1.frequency.value=110;o2.frequency.value=165;
   o1.connect(f);o2.connect(f);l.frequency.value=5;lg.gain.value=.035;l.connect(lg);lg.connect(g.gain);o1.start();o2.start();l.start();
   g.gain.exponentialRampToValueAtTime(.12,ac.currentTime+.6);dr={g,f,o1,o2,l}}catch(e){dr=null}},
  droneSet(p){if(!dr)return;const t=ac.currentTime,m=1+p*1.2;dr.o1.frequency.setTargetAtTime(110*m,t,.1);dr.o2.frequency.setTargetAtTime(165*m,t,.1);dr.f.frequency.setTargetAtTime(600+p*2400,t,.1);dr.l.frequency.setTargetAtTime(5+p*9,t,.1)},
  droneStop(){if(!dr)return;const t=ac.currentTime,d=dr;dr=null;try{d.g.gain.cancelScheduledValues(t);d.g.gain.setValueAtTime(Math.max(.0001,d.g.gain.value),t);d.g.gain.exponentialRampToValueAtTime(.0001,t+.4);for(const o of [d.o1,d.o2,d.l])o.stop(t+.45)}catch(e){}},
  unlock,get on(){return on},set on(v){on=!!v;try{localStorage.setItem('tt_snd',on?'1':'0')}catch(e){}}
 };
})();
addEventListener('pointerdown',SFX.unlock,true);addEventListener('keydown',SFX.unlock,true);
