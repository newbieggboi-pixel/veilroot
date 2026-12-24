/* ตัวเชื่อมออนไลน์สำหรับเวอร์ชันเว็บ: เล่นแบบ guest ไม่ต้องสมัคร */
window.WEB=1;(()=>{
let ws=null,up=false,wait=600,me=null,full={},dirty={},snap=[],full_=false;const P=new Map(),LP=new Set(),LC=new Set();
const q=new URLSearchParams(location.search).get('room');if(q){try{localStorage.setItem('arun-sv',JSON.stringify(q.slice(0,16)))}catch(e){}}
const tell=()=>{snap=[{peer:me,sameTab:true,isMe:true,presence:full,updatedAt:Date.now()},...P.values()];for(const f of LP)f({peers:snap})},conn=v=>{if(up===v)return;up=v;for(const f of LC)f(v)};
const open=()=>{try{ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws')}catch(e){return setTimeout(open,3000)}
 ws.onopen=()=>{wait=600;dirty={...full}};ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(_){return}if(m.me){me=m.me;P.clear();conn(true)}if(m.full){window.UI&&UI.toast('ห้องนี้เต็มแล้ว','เลือกเซิร์ฟเวอร์อื่น หรือรอสักครู่')}for(const id of m.out||[])P.delete(id);for(const[id,d,f]of m.up||[]){const o=P.get(id),s=f||!o?{}:{...o.presence};for(const k in d)if(d[k]===null)delete s[k];else s[k]=d[k];P.set(id,{peer:id,sameTab:false,isMe:false,guest:true,kind:'viewer',presence:s,updatedAt:Date.now()})}tell()};
 ws.onclose=()=>{P.clear();conn(false);tell();setTimeout(open,wait*(.7+Math.random()*.6));wait=Math.min(wait*1.7,15000)};ws.onerror=()=>{}};
setInterval(()=>{if(!ws||ws.readyState!==1||!me||ws.bufferedAmount>30000)return;let n=0;for(const k in dirty)n++;if(!n)return;ws.send(JSON.stringify(dirty));dirty={}},80);
const room={presence:async p=>{for(const k in p){const v=p[k]===undefined?null:p[k];if(JSON.stringify(v)===JSON.stringify(full[k]??null))continue;if(v===null)delete full[k];else full[k]=JSON.parse(JSON.stringify(v));dirty[k]=v}},peers:()=>snap,onPeers:f=>{LP.add(f);queueMicrotask(tell);return()=>LP.delete(f)},onConnection:f=>{LC.add(f);queueMicrotask(()=>f(up));return()=>LC.delete(f)},connected:()=>up};
window.claude={use:async n=>n==='room'?room:null};open()})();
