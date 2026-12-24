/* เซิร์ฟเวอร์เกม Veilroot: ไฟล์เกม + ห้องออนไลน์แบบ guest ใช้ Node.js ล้วน ไม่ต้องติดตั้งแพ็กเกจ */
'use strict';
const http=require('http'),fs=require('fs'),path=require('path'),zlib=require('zlib'),crypto=require('crypto');
const PORT=+process.env.PORT||3000,MAX_ROOM=+process.env.MAX_ROOM||24,MAX_ALL=+process.env.MAX_PLAYERS||300,MAX_IP=+process.env.MAX_PER_IP||40,PUB=['อรุณ','จันทรา','พฤกษา','อัคคี'];
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.webmanifest':'application/manifest+json'};
/* โหลดไฟล์ทั้งหมดเข้าหน่วยความจำครั้งเดียว */
const F=new Map(),dir=path.join(__dirname,'public');for(const n of fs.readdirSync(dir)){const b=fs.readFileSync(path.join(dir,n)),t=MIME[path.extname(n)];if(!t)continue;F.set('/'+n,{b,t,e:'"'+crypto.createHash('sha1').update(b).digest('hex').slice(0,16)+'"',z:/text|json/.test(t)?zlib.gzipSync(b,{level:9}):null})}
const srv=http.createServer((q,r)=>{let p;try{p=decodeURIComponent(q.url.split('?')[0])}catch(e){r.writeHead(400);return r.end()}if(p==='/healthz'){r.writeHead(200,{'content-type':'text/plain'});return r.end('ok '+C.size)}if(p==='/')p='/index.html';const f=F.get(p);if(!f||(q.method!=='GET'&&q.method!=='HEAD')){r.writeHead(404,{'content-type':'text/plain; charset=utf-8'});return r.end('ไม่พบหน้านี้')}
 const h={'content-type':f.t,etag:f.e,'cache-control':/html|javascript/.test(f.t)?'no-cache':'public, max-age=86400','x-content-type-options':'nosniff','referrer-policy':'same-origin','vary':'accept-encoding'};if(q.headers['if-none-match']===f.e){r.writeHead(304,h);return r.end()}let b=f.b;if(f.z&&/\bgzip\b/.test(q.headers['accept-encoding']||'')){b=f.z;h['content-encoding']='gzip'}h['content-length']=b.length;r.writeHead(200,h);r.end(q.method==='HEAD'?undefined:b)});
/* ===== ผู้เล่น ===== */
const C=new Map(),IP=new Map();
const send=(c,o)=>{const d=Buffer.from(JSON.stringify(o)),n=d.length;if(c.s.writableLength>1e6){c.s.destroy();return}const h=n<126?Buffer.from([0x81,n]):n<65536?Buffer.from([0x81,126,n>>8,n&255]):(()=>{const b=Buffer.alloc(10);b[0]=0x81;b[1]=127;b.writeUInt32BE(0,2);b.writeUInt32BE(n,6);return b})();c.s.write(Buffer.concat([h,d]))};
const ctl=(c,op,d=Buffer.alloc(0))=>{try{c.s.write(Buffer.concat([Buffer.from([0x80|op,d.length]),d]))}catch(e){}};
const num=(v,a,b)=>typeof v==='number'&&isFinite(v)?Math.min(b,Math.max(a,v)):0,txt=(v,n)=>String(v??'').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'').trim().slice(0,n);
const arr=(v,n)=>Array.isArray(v)&&v.length<=n,nums=(v,n)=>arr(v,n)&&v.every(x=>typeof x==='number'&&isFinite(x));
/* ตรวจทุกช่องที่ผู้เล่นส่งมา คืน undefined = ทิ้ง */
const OK={sv:v=>txt(v,16)||'อรุณ',n:v=>txt(v,16)||'Guest',g:v=>v==='m'?'m':'f',c:v=>/^[a-z]{3,8}$/.test(v)?v:undefined,h:v=>/^#[0-9a-f]{6}$/i.test(v)?v:undefined,e:v=>v===0||v===1?v:null,lv:v=>num(v,1,60),p:v=>nums(v,2)&&v.length===2?[num(v[0],-360,360),num(v[1],-290,315)]:undefined,r:v=>num(v,-4,4),s:v=>v===2?2:0,w:v=>v?1:0,v:v=>num(v,0,20),hp:v=>num(v,0,1),x:v=>v?1:0,k:v=>num(v,0,1e9),
 a:v=>arr(v,6)&&typeof v[1]==='string'&&/^[a-z0-9]{2,3}$/.test(v[1])&&v.every((x,i)=>i===1||typeof x==='number')?v:undefined,em:v=>arr(v,2)&&typeof v[0]==='number'&&/^[a-z]{2,8}$/.test(v[1])?v:undefined,
 ct:(v,c)=>{if(!arr(v,2)||typeof v[0]!=='number')return;const t=Date.now();if(t-(c.ct||0)<1200)return;const s=txt(v[1],80);if(!s)return;c.ct=t;return[v[0],s]},
 q:v=>arr(v,16)&&v.every(x=>nums(x,8))?v:undefined,mb:v=>arr(v,32)&&v.every(x=>nums(x,6))?v:undefined};
const roomN=s=>{let n=0;for(const c of C.values())if(c.st.sv===s)n++;return n};
function msg(c,t){const now=Date.now();if(now-c.rt>1000){c.rt=now;c.rn=0}if(++c.rn>40){c.s.destroy();return}let m;try{m=JSON.parse(t)}catch(e){return}if(!m||typeof m!=='object'||Array.isArray(m))return;
 if(m.sv!==undefined){const s=OK.sv(m.sv);if(s!==c.st.sv){if(roomN(s)>=MAX_ROOM){send(c,{full:1});s!==c.st.sv&&(c.no=1);return}c.no=0;c.mv=1;c.st.sv=s;c.ch.sv=s}}if(c.no)return;
 for(const k in m){if(k==='sv'||!Object.prototype.hasOwnProperty.call(OK,k))continue;let v=m[k]===null?null:OK[k](m[k],c);if(v===undefined)continue;if(v===null)delete c.st[k];else c.st[k]=v;c.ch[k]=v}}
const pub=s=>PUB.includes(s)?s:'?';
/* กระจายสถานะ 12 ครั้งต่อวินาที ส่งเฉพาะช่องที่เปลี่ยน และเฉพาะคนในห้องเดียวกัน */
setInterval(()=>{const G=new Map(),mv=[];for(const c of C.values()){if(!c.st.sv)continue;(G.get(c.st.sv)||G.set(c.st.sv,[]).get(c.st.sv)).push(c);if(c.mv)mv.push(c)}
 for(const[,L]of G){for(const c of L){const up=[];for(const o of L){if(o===c)continue;if(c.mv||o.mv)up.push([o.id,o.st,1]);else if(o.any)up.push([o.id,o.ch])}for(const o of mv)if(o.st.sv!==c.st.sv)up.push([o.id,{sv:pub(o.st.sv),p:[0,0]},1]);if(c.mv)for(const o of C.values())if(o!==c&&o.st.sv&&o.st.sv!==c.st.sv&&!o.mv)up.push([o.id,{sv:pub(o.st.sv),p:[0,0]},1]);if(up.length||gone.length)send(c,{up,out:gone})}}
 gone.length=0;for(const c of C.values()){c.mv=0;c.any=0;for(const k in c.ch){delete c.ch[k]}}},83);
const gone=[];const kill=c=>{if(!C.delete(c.id))return;gone.push(c.id);const n=(IP.get(c.ip)||1)-1;n?IP.set(c.ip,n):IP.delete(c.ip)};
srv.on('upgrade',(q,s,head)=>{const no=t=>{s.write('HTTP/1.1 '+t+'\r\nConnection: close\r\n\r\n');s.destroy()},key=q.headers['sec-websocket-key'],og=q.headers.origin;if(q.url.split('?')[0]!=='/ws'||!key)return no('400 Bad Request');try{if(og&&![q.headers.host,q.headers['x-forwarded-host'],process.env.RENDER_EXTERNAL_HOSTNAME,...(process.env.ALLOW_HOSTS||'').split(',')].filter(Boolean).includes(new URL(og).host)){console.log('ws ปฏิเสธ origin',og,'host',q.headers.host,q.headers['x-forwarded-host']||'');return no('403 Forbidden')}}catch(e){return no('403 Forbidden')}
 const ip=process.env.TRUST_PROXY==='1'?String(q.headers['x-forwarded-for']||'').split(',')[0].trim()||s.remoteAddress:s.remoteAddress;if(C.size>=MAX_ALL||(IP.get(ip)||0)>=MAX_IP)return no('503 Service Unavailable');IP.set(ip,(IP.get(ip)||0)+1);
 s.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+crypto.createHash('sha1').update(key+'258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')+'\r\n\r\n');s.setNoDelay(true);
 const c={id:crypto.randomBytes(8).toString('hex'),s,ip,st:{},ch:{},rt:0,rn:0,seen:Date.now()};c.ch=new Proxy({},{set(t,k,v){t[k]=v;c.any=1;return true}});C.set(c.id,c);send(c,{me:c.id});let buf=Buffer.alloc(0),frag=null;
 const onData=d=>{c.seen=Date.now();buf=buf.length?Buffer.concat([buf,d]):d;for(;;){if(buf.length<2)return;const op=buf[0]&15,fin=buf[0]&128,mk=buf[1]&128;let n=buf[1]&127,o=2;if(n===126){if(buf.length<4)return;n=buf.readUInt16BE(2);o=4}else if(n===127)return s.destroy();if(!mk||n>12000)return s.destroy();if(buf.length<o+4+n)return;const k=buf.subarray(o,o+4),b=Buffer.from(buf.subarray(o+4,o+4+n));for(let i=0;i<n;i++)b[i]^=k[i&3];buf=buf.subarray(o+4+n);if(op===8){ctl(c,8);return s.end()}if(op===9){ctl(c,10,b.subarray(0,125));continue}if(op===10)continue;if(op===1||op===0){const w=op===0?(frag?Buffer.concat([frag,b]):null):b;if(!w||w.length>12000)return s.destroy();if(!fin){frag=w;continue}frag=null;msg(c,w.toString())}else return s.destroy()}};s.on('data',onData);if(head&&head.length)onData(head);console.log('ws เข้า รวม',C.size);
 s.on('close',()=>kill(c));s.on('error',()=>{kill(c);s.destroy()})});
setInterval(()=>{for(const c of C.values()){if(Date.now()-c.seen>45000){c.s.destroy();continue}ctl(c,9)}},15000);
process.on('SIGTERM',()=>{for(const c of C.values())ctl(c,8);process.exit(0)});
srv.listen(PORT,'0.0.0.0',()=>console.log('Veilroot เปิดที่พอร์ต '+PORT));
