/* Hero: particles fly in and settle into the exact logo, then it turns into a solid 3D wordmark
   (bone face, burgundy metal bevel). A fine dust layer stays on the face and shimmers with the bass.
   Portrait: a fine luminous point cloud of her photo, scroll turns it, each kick sends a ripple through it. */
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(pointer:fine)').matches,mob=innerWidth<760;
const bass=()=>window.anwayBass||0;
const damp=(a,b,l,dt)=>a+(b-a)*(1-Math.exp(-l*dt));
const ease=t=>{t=Math.min(1,Math.max(0,t));return 1-Math.pow(1-t,3)};

/* ---------- portrait ---------- */
try{
  const sec=document.querySelector('#sym'),cv=document.querySelector('#symC');
  await new Promise(go=>{const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();go()}},{rootMargin:'150% 0px'});io.observe(sec)});
  const THREE=await import('../vendor/three.module.min.js');
  const img=new Image();img.src='img/m/portrait.jpg';await img.decode();
  const GW=mob?240:340,GH=Math.round(GW*img.height/img.width),oc=document.createElement('canvas');oc.width=GW;oc.height=GH;const o=oc.getContext('2d');o.drawImage(img,0,0,GW,GH);
  const d=o.getImageData(0,0,GW,GH).data,Lr=new Float32Array(GW*GH);for(let i=0;i<GW*GH;i++)Lr[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;
  const blur=(a,rad)=>{const b=new Float32Array(a.length);for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){let s=0,n=0;for(let dy=-rad;dy<=rad;dy++)for(let dx=-rad;dx<=rad;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=GW||Y>=GH)continue;s+=a[Y*GW+X];n++}b[y*GW+x]=s/n}return b};
  const Ls=blur(Lr,1),Ld=blur(Lr,4);
  let bg=0,bn=0;for(let x=0;x<GW;x++){bg+=Ls[x]+Ls[(GH-1)*GW+x];bn+=2}for(let y=0;y<GH;y++){bg+=Ls[y*GW]+Ls[y*GW+GW-1];bn+=2}bg/=bn;
  let mxL=0;Ls.forEach(v=>mxL=Math.max(mxL,v));
  const pos=[],rnd=[],col=[],U0=1000/GW,N=mob?38000:85000;
  const cDark=new THREE.Color(0x5a0f19),cMid=new THREE.Color(0xc0485a),cHi=new THREE.Color(0xf4ece8),tmp=new THREE.Color();
  for(let pass=0;pass<8&&pos.length/3<N;pass++)for(let y=1;y<GH-1;y++)for(let x=1;x<GW-1;x++){if(pos.length/3>=N)break;
    const i=y*GW+x,l=Ls[i],v=(l-bg-.03)/(mxL-bg);
    const gx=Ls[i+1]-Ls[i-1],gy=Ls[i+GW]-Ls[i-GW],edge=Math.min(1,Math.hypot(gx,gy)*9);
    const w=Math.max(v>0?Math.pow(v,.7):0,edge*.5);if(w<=.02||Math.random()>w*.9)continue;
    const jx=x+Math.random()-.5,jy=y+Math.random()-.5,dz=Math.max(0,(Ld[i]-bg)/(mxL-bg));
    pos.push((jx-GW/2)*U0,(GH/2-jy)*U0,dz*110-30+(Math.random()-.5)*8);rnd.push(Math.random(),Math.random(),Math.random());
    const c=Math.max(0,v);if(c<.45)tmp.copy(cDark).lerp(cMid,c/.45);else tmp.copy(cMid).lerp(cHi,(c-.45)/.55);col.push(tmp.r,tmp.g,tmp.b)}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));pg.setAttribute('aR',new THREE.Float32BufferAttribute(rnd,3));pg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  const U={uT:{value:0},uB:{value:0},uIn:{value:0},uOut:{value:0},uPx:{value:2},uD:{value:1000},uK:{value:mob?.66:.95}};
  const pts=new THREE.Points(pg,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexColors:true,
    vertexShader:`attribute vec3 aR;uniform float uT,uB,uIn,uOut,uPx,uD,uK;varying vec3 vC;varying float vA;
    void main(){vec3 p=position;float nx=p.x/1000.+.5;
      float ki=clamp(uIn*1.8-(1.-nx)*.5-aR.x*.3,0.,1.);ki=ki*ki*(3.-2.*ki);
      float ko=clamp(uOut*1.9-nx*.6-aR.x*.3,0.,1.);ko=ko*ko*(3.-2.*ko);
      vec3 dust=vec3(-700.-aR.y*900.,(aR.z-.5)*500.,(aR.x-.5)*700.);
      vec3 wind=vec3(300.+aR.y*1100.,120.+aR.z*700.,300.+(aR.x-.2)*1800.);
      float tt=uT*.8+aR.x*20.;vec3 curl=vec3(sin(tt+p.y*.01),cos(tt*1.3+p.x*.01),sin(tt*.7))*120.;
      p+=(1.-ki)*(dust+curl)+ko*(wind+curl*1.5);
      p.x+=sin(uT*.45+aR.y*60.)*3.2;p.y+=cos(uT*.38+aR.z*60.)*3.2;p.z+=sin(uT*.3+aR.x*40.)*6.;
      vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
      gl_PointSize=uPx*(.55+aR.z*.7)*(uD/-mv.z)*(1.+ko*.6);
      vC=color;vA=ki*(1.-ko)*(.8+aR.y*.4)*uK;}`,
    fragmentShader:`varying vec3 vC;varying float vA;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;
      gl_FragColor=vec4(vC*smoothstep(.5,0.,r)*vA,1.);}`}));
  const r=new THREE.WebGLRenderer({canvas:cv,antialias:false,alpha:true,powerPreference:'high-performance'});r.setPixelRatio(Math.min(devicePixelRatio||1,mob?1.25:1.5));
  const scn=new THREE.Scene();scn.add(pts);
  const H0=GH*U0,cam=new THREE.PerspectiveCamera(28,1,10,30000),T=Math.tan(THREE.MathUtils.degToRad(14));
  const fit=()=>{const W=cv.clientWidth,H=cv.clientHeight;if(!W)return;r.setSize(W,H,false);cam.aspect=W/H;
    U.uD.value=Math.max((H0*.98)/(2*T),(1000*1.2/cam.aspect)/(2*T));cam.position.set(0,-30,U.uD.value);cam.updateProjectionMatrix();
    U.uPx.value=(H/H0)*U0*(mob?.6:.85)*r.getPixelRatio()};
  new ResizeObserver(fit).observe(cv);fit();
  let vis=false,last=performance.now(),mx=0,tx=0,lastBo=-1;new IntersectionObserver(es=>{vis=es[0].isIntersecting},{rootMargin:'100px'}).observe(sec);
  if(fine)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5},{passive:true});
  const big=document.querySelector('.sym-word');
  const loop=now=>{requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(!vis||document.hidden)return;
    const b0=sec.getBoundingClientRect(),p=Math.min(1,Math.max(0,-b0.top/(b0.height-innerHeight))),t=now/1000;
    U.uT.value=rm?0:t;
    U.uIn.value=damp(U.uIn.value,Math.min(1,Math.max(0,(1-b0.top/innerHeight)*1.2)),2.2,dt);
    const ex=(-b0.top-(b0.height-innerHeight))/innerHeight;U.uOut.value=damp(U.uOut.value,Math.min(1,Math.max(0,(ex+.04)/.8)),2.6,dt);
    tx=damp(tx,(p-.45)*.32+U.uOut.value*.35+(fine?mx*.1:0),1.6,dt);pts.rotation.y=tx+(rm?0:Math.sin(t*.32)*.05);pts.rotation.x=-.03+(rm?0:Math.sin(t*.26)*.035)-U.uOut.value*.12;pts.position.y=rm?0:Math.sin(t*.5)*10;pts.position.z=U.uOut.value*160;
    const bo=Math.max(0,Math.min(1,U.uIn.value*1.4-.25,(1.04-p-Math.max(0,ex)*2)/.3));if(Math.abs(bo-lastBo)>.01){lastBo=bo;sec.style.setProperty('--bo',bo.toFixed(3))}
    r.render(scn,cam)};
  requestAnimationFrame(loop);
}catch(e){console.warn('portrait off',e)}
