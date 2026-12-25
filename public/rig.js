/* ===== เครื่องมือปั้นโมเดล 3D: ท่อ แผ่น ทรงรี แผ่นเหล็ก ลอนผม ===== */
const V3={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>hypot(a[0],a[1],a[2]),norm:a=>{const l=hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},mix:(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]};
/* วัสดุ */const MA={cloth:0,skin:1,metal:2,leather:3,hair:4,gold:5,glow:6,face:7,gem:8,fur:9};
const RGB={};const rgb=h=>RGB[h]||(RGB[h]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)));
const shade=(h,k)=>'#'+rgb(h).map(v=>max(0,min(255,round(k<1?v*k:v+(255-v)*(k-1)))).toString(16).padStart(2,'0')).join('');
/* เมทริกซ์ 3x4 แบบแถว */
const M4={id:()=>[1,0,0,0,0,1,0,0,0,0,1,0],mul(a,b){const o=new Array(12);for(let r=0;r<3;r++)for(let c=0;c<4;c++)o[r*4+c]=a[r*4]*b[c]+a[r*4+1]*b[4+c]+a[r*4+2]*b[8+c]+(c===3?a[r*4+3]:0);return o},pt:(m,p)=>[m[0]*p[0]+m[1]*p[1]+m[2]*p[2]+m[3],m[4]*p[0]+m[5]*p[1]+m[6]*p[2]+m[7],m[8]*p[0]+m[9]*p[1]+m[10]*p[2]+m[11]],dir:(m,p)=>[m[0]*p[0]+m[1]*p[1]+m[2]*p[2],m[4]*p[0]+m[5]*p[1]+m[6]*p[2],m[8]*p[0]+m[9]*p[1]+m[10]*p[2]],
 tr:(x,y,z)=>[1,0,0,x,0,1,0,y,0,0,1,z],sc:(x,y=x,z=x)=>[x,0,0,0,0,y,0,0,0,0,z,0],rx:a=>{const c=cos(a),s=sin(a);return[1,0,0,0,0,c,-s,0,0,s,c,0]},ry:a=>{const c=cos(a),s=sin(a);return[c,0,s,0,0,1,0,0,-s,0,c,0]},rz:a=>{const c=cos(a),s=sin(a);return[c,-s,0,0,s,c,0,0,0,0,1,0]},of:(...m)=>m.reduce((a,b)=>M4.mul(a,b))};
/* กระดูก */const B_={hip:0,ch:1,hd:2,uR:3,fR:4,wR:5,uL:6,fL:7,wL:8,tR:9,sR:10,ftR:11,tL:12,sL:13,ftL:14,c1:15,c2:16,c3:17,p1:18,p2:19,skR:20,skL:21,skB:22,flo:23,wiR:24,wiL:25,tail:26},NB=27;
const SKL={hip:[0,.92,0],ch:[0,1.05,0],hd:[0,1.44,-.01],shX:.2,shY:1.325,elY:1.065,wrY:.815,hpX:.098,hpY:.90,knY:.505,anY:.125,LA1:.26,LA2:.25,LT:.395,LS:.38};
const LEVO=(a,b,n)=>Array.from({length:n+1},(_,i)=>lerp(a,b,i/n));
const HAIRS=['ฟูสั้น','หางม้า','ยาวปล่อย','บ็อบ','ทวินเทล','ตั้งแหลม','เสยหลัง','เปียข้าง','มวยคู่','หยักศกยาว'],FRINGE=['ปัดกลาง','ตรง','แสก','ปัดข้าง','เปิดหน้าผาก','ปิดตาข้าง'];
