/* ===== ท่าไม้ตายบอส (เพิ่มใหม่ ไม่แทนท่าเดิม) =====
   จุดโดน [{t วินาที, x,z ห่างจากบอส, r รัศมี, m คูณดาเมจ}] ใช้ทั้งดาเมจ วงเตือน และภาพ Three.js จึงตรงกันเสมอ */
const BULT=(()=>{const T=Math.PI*2,c=Math.cos,s=Math.sin,ring=(n,R,t,r,m,o=0,dt=0)=>Array.from({length:n},(_,i)=>({t:t+i*dt,x:c(i/n*T+o)*R,z:s(i/n*T+o)*R*.86,r,m}));return{
bwolf:{n:'จันทราดับแสง',c:['#8a4aff','#f0dcff'],d:4.6,pull:[1,2.55,2.3],h:()=>[{t:2.6,x:0,z:0,r:5.6,m:1.7}]},
bspid:{n:'สวนกุหลาบโลหิต',c:['#ff1f5a','#ffb0c8'],d:5.2,h:q=>[...ring(7,5.3,1.7,1.9,1,q()*T,.13),{t:3.5,x:0,z:0,r:4,m:1.5}]},
bgol:{n:'แกนพิภพแตก',c:['#ff6a14','#ffe08a'],d:5,h:q=>{const o=q()*T,L=[];for(let k=0;k<3;k++)for(let i=0;i<5;i++){const a=i/5*T+o,R=2.6+k*2.3;L.push({t:1.7+k*.42,x:c(a)*R,z:s(a)*R*.86,r:1.45+k*.12,m:1.1})}return L}},
crabk:{n:'มหาวังวนกลืนสมุทร',c:['#1f9ae8','#d8fbff'],d:4.8,pull:[.9,2.9,1.7],h:()=>[{t:1.8,x:0,z:0,r:2.8,m:.9},{t:3,x:0,z:0,r:5.8,m:1.5}]},
yking:{n:'ศูนย์องศานิรันดร์',c:['#5ac8ff','#f0fcff'],d:5.2,h:q=>{const L=[];for(let i=0;i<11;i++){const a=i*2.4+q()*.5,R=1.8+i*.52;L.push({t:1.8+i*.13,x:c(a)*R,z:s(a)*R*.86,r:1.6,m:1})}L.push({t:3.75,x:0,z:0,r:3.9,m:1.5});return L}},
worm:{n:'พายุทรายกลืนเมือง',c:['#e0a048','#fff0b8'],d:5.8,h:q=>{const o=q()*T,d=q()<.5?-1:1,L=[];for(let i=0;i<9;i++){const a=o+d*i*.62,R=2.2+i*.42;L.push({t:1.7+i*.36,x:c(a)*R,z:s(a)*R*.86,r:1.9,m:.8})}return L}},
dragon:{n:'อุกกาบาตวันสิ้นโลก',c:['#ff4a0c','#ffe27a'],d:6,h:q=>{const L=[];for(let i=0;i<9;i++){const a=i*2.4+q()*.8,R=2.4+q()*4.4;L.push({t:1.7+i*.22,x:c(a)*R,z:s(a)*R*.86,r:1.9,m:1})}L.push({t:4.4,x:0,z:0,r:4.4,m:1.8});return L}},
guard:{n:'คำพิพากษาสวรรค์',c:['#ffc648','#fffbe6'],d:5.6,h:q=>{const o=q()*T;return[...ring(5,3.4,1.9,1.6,1,o,.10),...ring(7,6.2,2.7,1.6,1,o+.4,.07),{t:4,x:0,z:0,r:4.2,m:1.8}]}}}})();
const bultRng=s=>{let a=(s*2654435761)>>>0||7;return()=>{a^=a<<13;a>>>=0;a^=a>>>17;a^=a<<5;a>>>=0;return a/4294967296}},bultHits=(k,seed)=>{const q=bultRng(seed);for(let i=0;i<9;i++)q();return BULT[k].h(q)};
if(typeof MOBL!=='undefined'){
/* โหลด Three.js เฉพาะเมื่อเข้าใกล้บอส เกมจึงเปิดเร็วเท่าเดิม */
let BFX=null,bfL=0;const BCV=document.createElement('canvas');BCV.id='cfx';$('c').after(BCV);
const bfScale=()=>[.42,.58,.78][SET.q]??.58,bfLoad=()=>{if(bfL)return;bfL=1;import('./bossfx.js').then(m=>{m.default.init(BCV,SET.q===0);BFX=m.default}).catch(e=>{bfL=2;console.warn('three',e)})};
BCV.addEventListener('webglcontextlost',e=>{e.preventDefault();BFX=null;bfL=2;BCV.style.display='none'});
const bfKey=m=>BULT[m.k]?m.k:BULT[m.T.src]?m.T.src:null,ULTHP=[.75,.45,.18];
/* บอสเริ่มท่าเมื่อพลังชีวิตลดถึง 75% 45% 18% ทุกเครื่องเห็นพลังชีวิตเท่ากันจึงเริ่มใกล้เคียงกัน */
function bossUlt(m,stage){const k=bfKey(m),U=BULT[k];if(!k||m.dead)return;const seed=(m.id+1)*37+stage*101,H=bultHits(k,seed),x=m.x,z=m.z,y=hAt(x,z);m.ult={t:0,d:U.d,h0:H[0].t,k,pt:m.pt};m.st=2;m.t=0;m.dur=U.d;m.ex=undefined;m.pt=2;m.sl=0;
 if(BFX){BFX.size(R.w*bfScale(),R.h*bfScale(),SET.q===0);BFX.play(k,x,y,z,H,seed)}else{FX.circle(x,z,U.c[0],6,2.5);after(H[0].t,()=>FX.pillar(x,z,U.c[0],3,12,1.4))}
 if(hypot(P.x-x,P.z-z)<26){if(!BFX)E.dim=U.d*.72;UI.cut(U.n,U.c);snd('ult');snd('rumble')}
 for(const h of H){const hx=x+h.x,hz=z+h.z,w=min(1.25,h.t-.15);after(h.t-w,()=>{if(!m.dead)tele(hx,hz,h.r,w,U.c[0])});after(h.t,()=>{if(m.dead)return;shake(h.r>3?1:.34,hx,hz);if(h.r>3){flash(U.c[0],.22);warp(hx,y,hz,9,1.1,.7);snd('boom')}else snd('pop');hitP(hx,hz,h.r,m.T.atk*h.m,m)})}}
function ultStep(dt){let near_=0;for(const m of MOBL){if(!m.T.boss)continue;const k=bfKey(m);if(!k)continue;const d=hypot(m.x-P.x,m.z-P.z);if(d<34&&!m.dead){near_=1;if(BFX&&!BFX['w'+k]&&!BFX.on)BFX.warm(k,bultHits(k,5))}
  if(m.dead){m.us=undefined;m.ult=null;continue}const r=m.hp/m.mhp,n=ULTHP.filter(v=>r<v).length;if(m.us===undefined||r>.985)m.us=n;
  if(m.ult){const u=m.ult;u.t+=dt;m.st=2;m.dur=u.d;/* ง้างค้างไว้ แล้วฟาดตรงจังหวะระเบิด */const q=u.t<u.h0?.10+.22*ss(0,u.h0,u.t)+.02*sin(u.t*30)*ss(.4,1,u.t/u.h0):min(.93,.45+.48*(u.t-u.h0)/(u.d-u.h0));m.t=q*u.d;m.stn=0;const p=BULT[u.k].pull;if(p&&u.t>p[0]&&u.t<p[1]&&d<9&&d>1&&P.on&&!P.dead&&!P.dash&&!P.leap)move(P,(m.x-P.x)/d*p[2]*dt,(m.z-P.z)/d*p[2]*dt);if(u.t>=u.d){m.ult=null;m.pt=u.pt;m.t=m.dur;}}
  else if(n>m.us&&d<40){m.us=n;bossUlt(m,n)}}
 if(near_&&!bfL)bfLoad()}
{const t0=tick;tick=function(dt){t0(dt);ultStep(min(dt,.05))};const d0=draw;draw=function(dt){d0(dt);if(BFX&&BFX.on){BFX.size(R.w*bfScale(),R.h*bfScale(),SET.q===0);BFX.render(min(dt,.05),VP)}};
const s0=snd,L={rumble:()=>{nois(70,240,2.2,.5,.5);tone(42,78,2.2,'sawtooth',.10)},boom:()=>{tone(90,24,1.3,'sine',.6);nois(1500,60,1.3,.6,.4);tone(180,40,.5,'square',.06)},pop:()=>{tone(150,45,.35,'sine',.28);nois(1100,180,.28,.24,.6)}};snd=function(k){if(!L[k])return s0(k);if(!AC||!SET.snd)return;L[k]()};
{const p0=UI.p_adv;UI.p_adv=function(b){p0.call(this,b);if(INS.on)return;const R_=b.querySelectorAll('.cr')[1];if(!R_)return;const q=el('button','btn b2',R_,'ดูท่าไม้ตายบอส');q.style.margin='4px 0 8px';R_.insertBefore(q,R_.children[1]);q.onclick=()=>window.open('boss.html','_blank')}}
window.BFXI={get fx(){return BFX},get st(){return bfL},cv:BCV};
const c0=INS.clear;INS.clear=function(){BFX&&BFX.clear();return c0.apply(this,arguments)}}
}
