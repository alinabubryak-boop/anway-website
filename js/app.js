'use strict';
{
const T={
 uk:{enterSound:"Увійти зі звуком",enterSilent:"Без звуку",nMusic:"Музика",nGallery:"Фото",resident:"Резидентка",bioLab:"Про мене",bioLead:"Я — DJ ANWAY, українська DJ-артистка з Чернівців.",bio:"У своїх сетах поєдную Afro House, Melodic Techno та Indie Dance. Є резиденткою клубів DÁNTE, YOKI та BLACK LOTUS. Виступала в Чернівцях, Івано-Франківську та Житомирі, ділила сцену з провідними артистами української електронної музики, а також представляю свої мікси на KISS FM.",bioCta:"Відкрита до букінгів і виступів в Україні.",listen:"Слухати",mLab:"Мікси та сети",allMixes:"Усі мікси на YouTube",djUa:"DJ · Ukraine",lLab:"Відео з виступів",bLab:"Співпраця",liveSub:"Чернівці · лайв-сет",bP:"Клуби · Фестивалі · Приватні події · Радіо · Бренди",write:"Написати",copy:"Скопіювати пошту",copied:"Скопійовано",soundOn:"Увімкнути звук",soundOff:"Вимкнути звук",close:"Закрити",play:"PLAY",view:"VIEW",ticks:["Dante Nightclub","Black Lotus","Yoki","KISS FM","Melodic techno","Afro house","Indie dance","Чернівці"]},
 en:{enterSound:"Enter with sound",enterSilent:"Enter without sound",nMusic:"Music",nGallery:"Photos",resident:"Resident",bioLab:"About",bioLead:"I'm DJ ANWAY, a Ukrainian DJ from Chernivtsi.",bio:"My sets blend Afro House, Melodic Techno and Indie Dance. Resident at DÁNTE, YOKI and BLACK LOTUS. I've played in Chernivtsi, Ivano-Frankivsk and Zhytomyr, shared the stage with leading artists of Ukrainian electronic music, and present my mixes on KISS FM.",bioCta:"Open for bookings and shows across Ukraine.",listen:"Listen",mLab:"Mixes & sets",allMixes:"All mixes on YouTube",djUa:"DJ · Ukraine",lLab:"Live videos",bLab:"Collaborations",liveSub:"Chernivtsi · Live set",bP:"Clubs · Festivals · Private events · Radio · Brands",write:"Write an email",copy:"Copy email",copied:"Copied",soundOn:"Sound on",soundOff:"Sound off",close:"Close",play:"PLAY",view:"VIEW",ticks:["Dante Nightclub","Black Lotus","Yoki","KISS FM","Melodic techno","Afro house","Indie dance","Chernivtsi"]}
};
const mixes=[
 ["9fTunLOVftE","KISS.CLUB.MIX","Melodic techno","img/stage-dante.jpg"],
 ["hXNKPhuipCA","Leave No Trace","Melodic techno"],
 ["i-otBqMXBYY","Angel Sequence","Melodic techno"],
 ["zv7I1qqrEao","Afro Melodic","Melodic techno"],
 ["mM5wm5-SFyA","Deep Organic Tribal","Afro house"],
 ["0RHNNdsFes4","Desert Dance","Afro house"],
 ["ScIbu9hmSa4","Indie Gravity","Indie dance"],
 ["3HGcBf-Mjk8","Symphony of Your Heart","Melodic techno"]
];
const photos=["stage-dante","portrait","booth-1","lasers","editorial","booth-2","mono","booth-3","live-red","booth-4","live-wide"];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const nl=(navigator.language||'').toLowerCase();
let lang=store.get('anway-lang')||(nl.startsWith('uk')||nl.startsWith('ru')?'uk':'en');
const screen=$('#screen'),list=$('#list');let cur=0;

const setLang=l=>{
  lang=l;store.set('anway-lang',l);document.documentElement.lang=l;
  $$('[data-t]').forEach(el=>{const v=T[l][el.dataset.t];if(v!=null)el.textContent=v});
  $$('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===l));
  const t=T[l].ticks;$('#tick').innerHTML=[...t,...t].map(x=>`<span>${x}</span>`).join('');
  if(window.__stageReady)layout();
  list.innerHTML=mixes.map(([id,ti,g],i)=>`<button data-i="${i}" class="${i===cur?'on':''}"><span class="t">${ti}</span><span class="g cap">${g}</span></button>`).join('');
};
$$('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));

/* hero sound: a separate studio-quality track if media/hero-audio.mp3 exists, otherwise the video's own sound */
const hv=$('#heroV'),ha=$('#heroA'),snd=$('#snd');
let useTrack=true;ha.addEventListener('error',()=>{useTrack=false});
let soundOn=false;
let actx=null,an=null,fd=null,bassS=0,lastBq=-1;
const bassEls=[...document.querySelectorAll(matchMedia('(hover:none),(max-width:760px)').matches?'.name,.wp':'.name,.wp,.sym-pin')];{const io=new IntersectionObserver(es=>es.forEach(e=>{e.target._on=e.isIntersecting;if(!e.isIntersecting)e.target.style.setProperty('--bass',0)}));bassEls.forEach(el=>io.observe(el))}
const meter=()=>{let v=0;if(an&&soundOn&&!ha.paused){an.getByteFrequencyData(fd);for(let i=1;i<7;i++)v+=fd[i];v=Math.max(0,(v/6/255-.45)/.55)}
  bassS+=(v-bassS)*(v>bassS?.5:.12);window.anwayBass=bassS;window.anwaySpec=(an&&soundOn&&!ha.paused)?fd:null;const bq=Math.round(bassS*20)/20;if(bq!==lastBq){lastBq=bq;for(const el of bassEls)if(el.isConnected&&el._on)el.style.setProperty('--bass',bq)}requestAnimationFrame(meter)};
const initA=()=>{if(actx||!window.AudioContext)return;try{actx=new AudioContext();const src=actx.createMediaElementSource(ha);an=actx.createAnalyser();an.fftSize=256;fd=new Uint8Array(an.frequencyBinCount);src.connect(an);an.connect(actx.destination)}catch(e){}};
requestAnimationFrame(meter);
{const io=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target;t.classList.toggle('vis',e.isIntersecting);if(t.id==='heroV'){if(e.isIntersecting){if(!$('#gate')||!document.body.classList.contains('lock'))hv.play().catch(()=>{})}else hv.pause()}}));[hv,$('.stage'),$('.book')].forEach(el=>el&&io.observe(el))}
/* lasers: thin beams with a hot core and soft glow, fanning from emitters; spread and brightness follow the bass */
{const cv=$('#lz'),cx=cv.getContext('2d');let W=0,H=0,dpr=1,t0=performance.now(),flash=0,lastB=0;
 const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let mEnd=0;const mEl=$('#music');const fit=()=>{mEnd=mEl?mEl.offsetTop+mEl.offsetHeight-innerHeight:1e9;dpr=1;W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)};let lastF=0,blank=false;
 fit();addEventListener('resize',fit);addEventListener('load',fit);
 const em=[{x:-.01,y:.18,b:2,base:1.15,ph:0},{x:-.01,y:.82,b:2,base:1.95,ph:1.7},{x:1.01,y:.18,b:2,base:-1.15,ph:3.1},{x:1.01,y:.82,b:2,base:-1.95,ph:4.4}];
 const beam=(x0,y0,a,len,al)=>{const x1=x0+Math.sin(a)*len,y1=y0+Math.cos(a)*len;
   const g=cx.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,`rgba(180,34,50,${al})`);g.addColorStop(.55,`rgba(168,28,44,${al*.45})`);g.addColorStop(1,'rgba(168,28,44,0)');
   cx.strokeStyle=g;cx.lineWidth=14;cx.globalAlpha=.07;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke();
   cx.lineWidth=2.4;cx.globalAlpha=.22;cx.stroke();
   const c=cx.createLinearGradient(x0,y0,x1,y1);c.addColorStop(0,`rgba(235,190,195,${al})`);c.addColorStop(.4,`rgba(200,70,84,${al*.6})`);c.addColorStop(1,'rgba(180,34,50,0)');
   cx.strokeStyle=c;cx.lineWidth=.7;cx.globalAlpha=.55;cx.stroke()};
 const draw=now=>{if(!rm)requestAnimationFrame(draw);if(cv.offsetParent===null&&getComputedStyle(cv).display==='none')return;if(now-lastF<32||document.hidden)return;lastF=now;const t=(now-t0)/1000,b=bassS;
   if(b-lastB>.28&&b>.7)flash=1;lastB=b;flash*=.88;
   const idle=soundOn?0:.18*(.6+.4*Math.sin(t*.7));
   const fade=Math.max(0,Math.min(1,(scrollY-innerHeight*.55)/(innerHeight*.45),(mEnd-scrollY-innerHeight*.3)/(innerHeight*.5)));const I=fade*Math.min(.6,.12+idle*.5+b*.4+flash*.15);if(I<=.005){if(!blank){cx.clearRect(0,0,W,H);cv.style.visibility='hidden';blank=true}return}if(blank){cv.style.visibility='';blank=false}cx.clearRect(0,0,W,H);cx.globalCompositeOperation='lighter';
   const len=Math.min(W*.42,560);
   em.forEach((e,k)=>{const x0=e.x*W,y0=e.y*H,n=e.b;
     const spread=(.07+b*.12)*(W<700?.8:1);
     const sweep=e.base+Math.sin(t*(.25+k*.06)+e.ph)*.22;
     for(let i=0;i<n;i++){const f=n>1?i/(n-1)-.5:0;const a=sweep+f*spread*2+Math.sin(t*1.3+i+k)*.02;
       beam(x0,y0,a,len,I*(.55+.45*Math.cos(f*Math.PI)))}
     const r=cx.createRadialGradient(x0,y0,0,x0,y0,40+b*50);r.addColorStop(0,`rgba(195,60,74,${.3*I})`);r.addColorStop(1,'rgba(168,28,44,0)');
     cx.globalAlpha=1;cx.fillStyle=r;cx.fillRect(x0-160,y0-160,320,320)});
   cx.globalCompositeOperation='source-over'};
 requestAnimationFrame(draw);}
const sound=on=>{soundOn=on;snd.classList.toggle('on',on);if(on&&useTrack){initA();if(actx)actx.resume()}
  if(useTrack){hv.muted=true;if(on){ha.volume=0;ha.play().then(()=>{let v=0;const f=setInterval(()=>{v=Math.min(1,v+.05);ha.volume=v;if(v>=1)clearInterval(f)},60)}).catch(()=>{useTrack=false;sound(on)})}else ha.pause()}
  else{hv.muted=!on;if(on)hv.play().catch(()=>{})}};
snd.addEventListener('click',()=>sound(!soundOn));window.anwaySound=on=>sound(on);window.anwayOn=()=>soundOn&&!ha.paused;
const quiet=()=>{if(soundOn)sound(false)};

/* set player: waveform of the KISS FM set, drives the same audio as the site sound */
{const PK=[0.23,0.77,0.82,0.74,0.8,0.72,0.49,0.76,0.76,0.75,0.69,0.13,0.58,0.71,0.68,0.68,0.64,0.32,0.6,0.69,0.6,0.62,0.55,0.32,0.34,0.31,0.17,0.24,0.24,0.35,0.36,0.26,0.24,0.39,0.34,0.25,0.03,0.42,0.43,0.43,0.4,0.28,0.29,0.78,0.76,0.78,0.73,0.77,0.67,0.71,0.69,0.68,0.66,0.18,0.43,0.56,0.59,0.58,0.61,0.59,0.32,0.24,0.28,0.28,0.25,0.29,0.08,0.09,0.64,0.7,0.64,0.66,0.75,0.36,0.72,0.71,0.73,0.69,0.69,0.23,0.32,0.32,0.26,0.15,0.22,0.34,0.61,0.63,0.68,0.62,0.67,0.47,0.61,0.64,0.65,0.62,0.43,0.15,0.14,0.19,0.3,0.21,0.31,0.38,0.39,0.36,0.34,0.31,0.28,0.11,0.15,0.22,0.34,0.28,0.41,0.76,0.67,0.66,0.69,0.6,0.47,0.61,0.62,0.6,0.56,0.41,0.53,0.58,0.59,0.59,0.56,0.63,0.58,0.6,0.62,0.6,0.63,0.5,0.7,0.67,0.73,0.66,0.6,0.4,0.28,0.3,0.26,0.28,0.27,0.22,0.75,0.77,0.8,0.73,0.78,0.72,0.73,0.65,0.69,0.67,0.5,0.36,0.76,0.73,0.72,0.75,0.72,0.63,0.72,0.67,0.67,0.71,0.51,0.22,0.19,0.18,0.26,0.19,0.21,0.23,0.21,0.19,0.18,0.17,0.23,0.29,0.28,0.28,0.26,0.27,0.27,0.37,0.43,0.42,0.42,0.47,0.32,0.25,0.26,0.6,0.77,0.78,0.57,0.74,0.71,0.63,0.64,0.66,0.63,0.64,0.43,0.59,0.62,0.63,0.63,0.62,0.63,0.65,0.69,0.65,0.7,0.65,0.61,0.68,0.73,0.73,0.76,0.69,0.64,0.73,0.75,0.73,0.75,0.71,0.46,0.43,0.42,0.41,0.43,0.45,0.47,0.19,0.19,0.18,0.14,0.18,0.74,0.73,0.72,0.73,0.72,0.59,0.74,0.67,0.71,0.71,0.62,0.57,0.69,0.74,0.71,0.72,0.76,0.56,0.45,0.46,0.45,0.47,0.46,0.21,0.16,0.14,0.15,0.14,0.12,0.15,0.16,0.18,0.19,0.23,0.22,0.28,0.55,0.35,0.39,0.39,0.46,0.48,0.47,0.18,0.18,0.17,0.15,0.26,0.7,0.7,0.71,0.69,0.72,0.59,0.68,0.65,0.67,0.64,0.62,0.58,0.74,0.77,0.74,0.74,0.84,0.77,0.87,0.86,0.85,0.84,0.9,0.54,0.46,0.5,0.53,0.32,0.25,0.89,0.95,0.91,0.99,1.0,0.91,0.86,0.87,0.89,0.89,0.53,0.66,0.82,0.82,0.88,0.86,0.89,0.85,0.82,0.81,0.85,0.83,0.57,0.81,0.97,0.93,0.99,0.95,0.94,0.83,0.9,0.89,0.97,0.95,0.76,0.08,0.07,0.09,0.16,0.12,0.17,0.23,0.2,0.2,0.23,0.21,0.22,0.24,0.21,0.22,0.33,0.25,0.73,0.83,0.87,0.88,0.83,0.85,0.78,0.79,0.77,0.83,0.79,0.54,0.74,0.77,0.73,0.79,0.78,0.67,0.6,0.64,0.6,0.69,0.35,0.27,0.32,0.41,0.71,0.79,0.71,0.79,0.76,0.67,0.75,0.72,0.69,0.73,0.66,0.43,0.68,0.68,0.69,0.66,0.67,0.65,0.67,0.66,0.72,0.63,0.45,0.36,0.14,0.16,0.19,0.22,0.21,0.36,0.35,0.38,0.36,0.38,0.36,0.41,0.34,0.36,0.36,0.33,0.34,0.38,0.41,0.41,0.4,0.38,0.36,0.21,0.69,0.76,0.7,0.76,0.72,0.52,0.77,0.73,0.74,0.76,0.67,0.39,0.67,0.69,0.68,0.7,0.68,0.71,0.68,0.71,0.79,0.81,0.57,0.61,0.7,0.63,0.64,0.67,0.56,0.38,0.11];
 const wp=$('#wp'),wv=$('#wpWave'),cv=wv.querySelector('canvas'),cx=cv.getContext('2d'),tip=$('#wpTip');
 const fmt=x=>{x=Math.max(0,x|0);return String(x/60|0).padStart(2,'0')+':'+String(x%60).padStart(2,'0')};
 const dur=()=>isFinite(ha.duration)&&ha.duration>0?ha.duration:1260;
 let W=0,H=0,hov=-1,vis=false,drag=false;
 const fit=()=>{const d=Math.min(devicePixelRatio||1,2);W=wv.clientWidth;H=wv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};
 new ResizeObserver(fit).observe(wv);fit();
 const draw=()=>{if(!W)return;cx.clearRect(0,0,W,H);const bw=W<600?2:3,gap=W<600?2:2,n=Math.floor(W/(bw+gap)),mid=H*.68,pr=ha.currentTime/dur(),b=window.anwayBass||0;
   const gP=cx.createLinearGradient(0,0,0,mid);gP.addColorStop(0,'#e0727e');gP.addColorStop(.5,'#b8283a');gP.addColorStop(1,'#7a1422');
   for(let i=0;i<n;i++){const f=i/n,v=PK[Math.floor(f*PK.length)]||0,near=Math.max(0,1-Math.abs(f-pr)*n/14);
     const h=Math.max(2,v*mid*.94*(1+(soundOn&&!ha.paused?b*.35*near:0))),x=i*(bw+gap);
     const played=f<=pr,hv2=hov>=0&&f<=hov;
     cx.fillStyle=played?gP:hv2?'rgba(236,230,226,.5)':'rgba(236,230,226,.2)';cx.globalAlpha=1;cx.fillRect(x,mid-h,bw,h);
     cx.globalAlpha=.28;cx.fillRect(x,mid+2,bw,h*.42)}
   cx.globalAlpha=1;const px=pr*W;cx.fillStyle='#ece6e2';cx.fillRect(px,0,1,H);
   $('#wpCur').textContent=fmt(ha.currentTime);$('#wpDur').textContent=fmt(dur())};
 const loop=()=>{if(vis)draw();requestAnimationFrame(loop)};requestAnimationFrame(loop);
 new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:0}).observe(wp);
 const sync=()=>wp.classList.toggle('on',soundOn&&!ha.paused);ha.addEventListener('play',sync);ha.addEventListener('pause',sync);
 $('#wpBtn').addEventListener('click',()=>{if(soundOn&&!ha.paused)sound(false);else sound(true);setTimeout(sync,50)});
 const at=e=>{const r=wv.getBoundingClientRect();return Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))};
 const seek=f=>{ha.currentTime=f*dur();if(!(soundOn&&!ha.paused))sound(true)};
 wv.addEventListener('pointermove',e=>{hov=at(e);tip.style.left=hov*100+'%';tip.textContent=fmt(hov*dur());if(drag)ha.currentTime=hov*dur()});
 wv.addEventListener('pointerleave',()=>{hov=-1});
 wv.addEventListener('pointerdown',e=>{drag=true;wv.setPointerCapture(e.pointerId);seek(at(e))});
 wv.addEventListener('pointerup',()=>{drag=false;if(!matchMedia('(pointer:fine)').matches)hov=-1});
 ha.addEventListener('loadedmetadata',draw);
 if(!useTrack)wp.style.display='none';ha.addEventListener('error',()=>{wp.style.display='none'});}

/* hero logo: glass wordmark, slight 3D tilt on the mouse */
{const hero=$('.hero'),tl=$('#hName .tilt'),gl=$('.glass'),cv=$('.glass .gfx'),cx=cv.getContext('2d');let started=false;
 /* the wordmark plays in like a track: a playhead runs across on a 128 bpm pulse, an equaliser jumps inside the letters and leaves the glass behind; on hover the live spectrum of her set rises inside the letters */
 const rmo=matchMedia('(prefers-reduced-motion: reduce)').matches;let W=0,H=0,dpr=1,t0=0;
 const size=()=>{dpr=Math.min(devicePixelRatio||1,2);W=gl.clientWidth;H=gl.clientHeight;cv.width=W*dpr;cv.height=H*dpr;gl.style.setProperty('--gw',W+'px')};new ResizeObserver(size).observe(gl);size();
 const NB=innerWidth<760?56:112,seed=[...Array(NB)].map(()=>Math.random()*6.28),DUR=1500,BEAT=60000/128,lv=new Float32Array(NB);
 let hov=0,hovT=0,flash=0;
 if(matchMedia('(hover:hover)').matches){gl.addEventListener('pointerenter',()=>hovT=1);gl.addEventListener('pointerleave',()=>hovT=0)}
 else gl.addEventListener('touchstart',()=>{hovT=1;clearTimeout(gl._t);gl._t=setTimeout(()=>hovT=0,2600)},{passive:true});
 const grad=()=>{const g=cx.createLinearGradient(0,H,0,0);g.addColorStop(0,'rgba(90,15,25,.0)');g.addColorStop(.25,'rgba(168,28,44,.85)');g.addColorStop(.7,'rgba(226,90,104,.9)');g.addColorStop(1,'rgba(255,236,232,.95)');return g};
 let idleDone=false;const frame=now=>{requestAnimationFrame(frame);if(document.hidden||scrollY>innerHeight)return;
   const e=Math.min(1,(now-t0)/DUR);if(e>=1&&flash<=0&&hov<.01&&!hovT){if(!idleDone){cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);gl.style.setProperty('--p','100%');idleDone=true}return}idleDone=false;
   cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);const bw=W/NB,spec=window.anwaySpec,b=window.anwayBass||0;
   const ph=e<1?(e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2):1;if(e<1)gl.style.setProperty('--p',Math.min(100,ph*103).toFixed(2)+'%');
   const kick=Math.pow(1-((now-t0)%BEAT)/BEAT,3);
   if(e<1){for(let k=0;k<NB;k++){const x=k*bw,d=(x/W)-ph;if(d>0.015)continue;
       const near=Math.max(0,1+d*5),h=near*(.25+.75*Math.abs(Math.sin(now*.02+seed[k]))*(.55+kick*.45))+(1-near);
       cx.fillStyle=`rgba(255,240,236,${(near*.95+(1-near)*.3).toFixed(3)})`;cx.fillRect(x+bw*.2,H*(1-h),bw*.6,H*h)}
     cx.fillStyle='rgba(255,255,255,1)';cx.fillRect(ph*W-1.5,-H*.1,3,H*1.2);if(e>.97)flash=1}
   if(flash>0){cx.fillStyle=`rgba(255,240,236,${(flash*.55).toFixed(3)})`;cx.fillRect(0,0,W,H);flash=Math.max(0,flash-.045)}
   hov+=(hovT-hov)*.08;
   if(e>=1&&hov>.01){cx.globalAlpha=hov;cx.fillStyle=grad();
     for(let k=0;k<NB;k++){let v;
       if(spec){const i=Math.floor(Math.pow(k/NB,1.6)*spec.length*.7)+1;v=spec[i]/255}
       else v=(.35+.5*Math.abs(Math.sin(now*.004*(1+k%7*.13)+seed[k])))*(.6+.4*Math.pow(1-((now)%BEAT)/BEAT,2));
       lv[k]+=(v-lv[k])*.35;const h=Math.max(.04,lv[k]);cx.fillRect(k*bw+bw*.18,H*(1-h),bw*.64,H*h)}
     cx.globalAlpha=1}};
 const go=()=>{if(started)return;started=true;hero.classList.add('go');t0=performance.now()+(rmo?-DUR:250);requestAnimationFrame(frame)};
 new MutationObserver(()=>{if(!document.body.classList.contains('lock'))go()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 if(!document.body.classList.contains('lock'))go();
 if(matchMedia('(pointer:fine)').matches){let tx=0,ty=0,mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
   const f=()=>{tx+=(mx-tx)*.06;ty+=(my-ty)*.06;if(scrollY<innerHeight&&(Math.abs(mx-tx)>.001||Math.abs(my-ty)>.001)){tl.style.setProperty('--ry',(tx*7).toFixed(2)+'deg');tl.style.setProperty('--rx',(-ty*5).toFixed(2)+'deg')}requestAnimationFrame(f)};f()}}

/* symbiosis: sound toggle + timecode */
{const sy=$('#sym'),tx=$('#symTx'),tm=$('#symT');const f=x=>String(x/60|0).padStart(2,'0')+':'+String((x|0)%60).padStart(2,'0');
 $('#symBtn').addEventListener('click',()=>sound(!(soundOn&&!ha.paused)));
 setInterval(()=>{const on=soundOn&&!ha.paused;sy.classList.toggle('on',on);tx.dataset.t=on?'soundOff':'soundOn';tx.textContent=T[lang][tx.dataset.t];tm.textContent=on?'KISS FM Session · '+f(ha.currentTime):''},500);}

/* reveal on scroll */
const rvIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvIO.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
const reveal=()=>{$$('.rv:not(.in)').forEach(el=>rvIO.observe(el))};

/* gate */
const gate=$('#gate'),bar=$('#bar');const t0=performance.now();
const tickN=()=>{const p=Math.min(1,(performance.now()-t0)/1500);bar.style.width=p*100+'%';if(p<1)requestAnimationFrame(tickN);else gate.classList.add('ready')};
requestAnimationFrame(tickN);
const enter=withSound=>{hv.play().catch(()=>{});sound(withSound);gate.classList.add('out');document.body.classList.remove('lock');setTimeout(()=>{gate.remove();reveal()},1000)};
$('#enterSound').addEventListener('click',()=>enter(true));
$('#enterSilent').addEventListener('click',()=>enter(false));

/* nav, menu, mobile bar */
const nav=$('#nav'),mbar=$('#mbar'),hn=$('.name');
let sTick=false,navOn=null,barOn=null,bookIn=false;new IntersectionObserver(es=>{bookIn=es[0].isIntersecting;barOn=null;onScroll()},{rootMargin:'0px 0px -35% 0px'}).observe(document.querySelector('#booking'));const onScroll=()=>{if(sTick)return;sTick=true;requestAnimationFrame(()=>{sTick=false;const y=scrollY,a=y>40,b=y>innerHeight*.8&&!bookIn;if(a!==navOn){navOn=a;nav.classList.toggle('on',a)}if(b!==barOn){barOn=b;mbar.classList.toggle('on',b)}})};
addEventListener('scroll',onScroll,{passive:true});onScroll();
$('#burger').addEventListener('click',()=>document.body.classList.toggle('menu'));
$$('#mmenu a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu')));

/* live — 3D stage */
const lv=[
 {src:"media/live-dante-2.mp4",poster:"media/live-dante-2.jpg",t:"Dante Nightclub",s:"liveSub"},
 {src:"media/live-anway-red.mp4",poster:"media/live-anway-red.jpg",t:"",s:""},
 {src:"media/live-dante-crowd.mp4",poster:"media/live-dante-crowd.jpg",t:"Dante Nightclub",s:"liveSub"},
 {src:"media/favourite-id.mp4",poster:"media/favourite-id.jpg",t:"",s:""},
 {src:"media/live-crowd-blue.mp4",poster:"media/live-crowd-blue.jpg",t:"",s:""},
 {src:"media/live-dante-1.mp4",poster:"media/live-dante-1.jpg",t:"Dante Nightclub",s:"liveSub"},
 {src:"media/live-dante-3.mp4",poster:"media/live-dante-3.jpg",t:"Dante Nightclub",s:"liveSub"}
];
const ring=$('#ring'),stage=$('#stage');let act=1,inView=false;
ring.innerHTML=lv.map((v,i)=>`<button class="panel" data-i="${i}" data-cur="play" aria-label="${v.t||'Live video '+(i+1)}"><video src="${v.src}" poster="${v.poster}" muted loop playsinline preload="none"></video><span class="pp"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4zM16 8.5a5 5 0 010 7M19 5.5a9 9 0 010 13"/></svg></span></button>`).join('');
const panels=$$('.panel');$('#stC').textContent=String(lv.length).padStart(2,'0');
const pauseClips=()=>panels.forEach(p=>{const v=p.querySelector('video');v.muted=true;p.classList.remove('sound');if(!p.classList.contains('on')||!inView)v.pause()});
const layout=()=>{const pw=panels[0].offsetWidth,mob=innerWidth<700;
  panels.forEach((p,k)=>{const d=k-act,ad=Math.abs(d),v=p.querySelector('video');
    p.style.setProperty('--x',(d*pw*(mob?.62:.82))+'px');p.style.setProperty('--z',(-ad*(mob?180:300))+'px');
    p.style.setProperty('--ry',(d===0?0:-Math.sign(d)*(mob?42:36))+'deg');p.style.setProperty('--b',d===0?1:.42);p.style.setProperty('--s',d===0?1:.5);
    p.style.setProperty('--o',ad>2?0:1);p.style.visibility=ad>2?'hidden':'';p.style.zIndex=10-ad;p.classList.toggle('on',d===0);
    if(d===0&&inView){v.play().catch(()=>{})}else{if(d!==0){v.muted=true;p.classList.remove('sound')}v.pause()}});
  const it=lv[act];$('#stT').textContent=it.t;$('#stS').textContent=it.s?T[lang][it.s]:'';$('#stN').textContent=String(act+1).padStart(2,'0')};
const go=i=>{act=(i+lv.length)%lv.length;layout()};
$('#lPrev').onclick=()=>go(act-1);$('#lNext').onclick=()=>go(act+1);
let dx0=null,moved=false;
stage.addEventListener('pointerdown',e=>{dx0=e.clientX;moved=false});
stage.addEventListener('pointermove',e=>{if(dx0!==null&&Math.abs(e.clientX-dx0)>8)moved=true;
  if(matchMedia('(pointer:fine)').matches){const r=stage.getBoundingClientRect();const mx=(e.clientX-r.left)/r.width-.5,my=(e.clientY-r.top)/r.height-.5;ring.style.transform=`rotateY(${mx*8}deg) rotateX(${-my*5}deg)`}});
stage.addEventListener('pointerleave',()=>{ring.style.transform=''});
addEventListener('pointerup',e=>{if(dx0===null)return;const dx=e.clientX-dx0;dx0=null;if(Math.abs(dx)>50)go(act+(dx<0?1:-1))});
ring.addEventListener('click',e=>{const p=e.target.closest('.panel');if(!p||moved)return;const i=+p.dataset.i;
  if(i!==act){go(i);return}
  const v=p.querySelector('video');
  if(p.classList.contains('sound')){v.muted=true;p.classList.remove('sound')}
  else{quiet();v.muted=false;v.play().catch(()=>{});p.classList.add('sound')}});
stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(act+1);if(e.key==='ArrowLeft')go(act-1)});
new IntersectionObserver(es=>{inView=es[0].isIntersecting;layout();if(!inView)pauseClips()},{threshold:.2}).observe(stage);
addEventListener('resize',layout);

/* music */
const show=(i,go)=>{cur=i;const [id,ti,g,cov]=mixes[i];
  screen.classList.toggle('live',!!go);
  if(go){quiet();pauseClips();screen.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="${ti}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"></iframe>`}
  else screen.innerHTML=`<img src="${cov||`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}" ${cov?`srcset="${cov.replace('img/','img/m/')} 720w, ${cov} 1280w" sizes="(max-width:900px) 100vw, 62vw" style="object-position:50% 30%"`:''} alt=""><button class="pl" data-cur="play"><small class="cap">${g}</small><b>${ti}</b></button><span class="disc"><svg viewBox="0 0 16 16"><path d="M3 1l12 7-12 7z"/></svg></span>`;
  if(!go&&!cov){const im=screen.querySelector('img');im.addEventListener('error',()=>{im.src=`https://i.ytimg.com/vi/${id}/hqdefault.jpg`},{once:true})}
  $$('#list button').forEach((b,k)=>b.classList.toggle('on',k===i))};
list.addEventListener('click',e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i,true);if(innerWidth<900)screen.scrollIntoView({block:'center'})}});
screen.addEventListener('click',e=>{if(e.target.closest('.pl'))show(cur,true)});

/* gallery */
const rail=$('#rail'),prog=$('#prog');
rail.innerHTML=photos.map(p=>`<figure data-cur="view"><img src="img/${p}.jpg" srcset="img/m/${p}.jpg 720w, img/${p}.jpg 1280w" sizes="(max-width:700px) 78vw, 58vh" alt="ANWAY" loading="lazy" decoding="async"><span class="vw">VIEW</span></figure>`).join('');
if(!matchMedia('(hover:hover)').matches){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{root:rail,rootMargin:'0px -30% 0px -30%',threshold:.01});rail.querySelectorAll('figure').forEach(f=>io.observe(f))}
const step=d=>rail.scrollBy({left:d*rail.clientWidth*.6,behavior:'smooth'});
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
const rp=()=>{const m=rail.scrollWidth-rail.clientWidth;const f=rail.clientWidth/rail.scrollWidth;prog.style.width=f*100+'%';prog.style.left=(m?rail.scrollLeft/m:0)*(1-f)*100+'%'};
rail.addEventListener('scroll',rp,{passive:true});addEventListener('resize',rp);
const lb=$('#lb'),lbi=lb.querySelector('img');
let lbI=0;const lbShow=i=>{lbI=(i+photos.length)%photos.length;lbi.src=`img/${photos[lbI]}.jpg`};
const lbOpen=i=>{lbShow(i);lb.classList.add('on');document.documentElement.classList.add('lbon')},lbClose=()=>{lb.classList.remove('on');document.documentElement.classList.remove('lbon')};
rail.addEventListener('click',e=>{const f=e.target.closest('figure');if(f)lbOpen([...rail.children].indexOf(f))});
lb.addEventListener('click',e=>{if(e.target===lbi&&lbi.naturalWidth){const r=lbi.getBoundingClientRect();lbShow(lbI+(e.clientX>r.left+r.width/2?1:-1));return}lbClose()});
{let sx=null;lb.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>40){lbShow(lbI+(d<0?1:-1))}},{passive:true})}
addEventListener('keydown',e=>{if(e.key==='Escape'){lbClose();document.body.classList.remove('menu')}if(lb.classList.contains('on')){if(e.key==='ArrowRight')lbShow(lbI+1);if(e.key==='ArrowLeft')lbShow(lbI-1)}});

/* copy */
$('#copy').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('tommkaaa@gmail.com');b.textContent=T[lang].copied}catch{b.textContent='tommkaaa@gmail.com'}setTimeout(()=>b.textContent=T[lang].copy,2200)});
$('#yr').textContent=new Date().getFullYear();

/* cursor */
const c=$('#cur');
if(matchMedia('(pointer:fine)').matches){let x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
  addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;const h=e.target.closest('[data-cur]');c.classList.toggle('big',!!h);c.textContent=h?T[lang][h.dataset.cur]:''});
  let run=false;const loop=()=>{cx+=(x-cx)*.18;cy+=(y-cy)*.18;c.style.transform=`translate(${cx}px,${cy}px)`;if(Math.abs(x-cx)+Math.abs(y-cy)>.3)requestAnimationFrame(loop);else run=false};
  addEventListener('mousemove',()=>{if(!run){run=true;requestAnimationFrame(loop)}},{passive:true});loop()}


window.__stageReady=1;setLang(lang);show(0,false);rp();layout();
}
