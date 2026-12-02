import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const Q='#VALUE!',D='#DIV/0!',H='#REF!',M='#NAME?',J='#N/A',K='#NUM!',Y='#CIRC!';
const E=c=>({e:c}),isE=v=>v&&v.e;
function parse(s,w){s=s.replaceAll('$','');
 const t=[...s.matchAll(/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|([A-Z]\d+(?::[A-Z]\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g)];
 let i=0;
 const op=v=>t[i]?.[5]===v;
 const bin=(n,os)=>()=>{let a=n();while(os.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
 const prim=()=>{
  const x=t[i++];
  if(x[1])return['l',+x[1]];
  if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
  if(x[3]){const[a,b=a]=x[3].split(':').map(q=>[q.charCodeAt(0)&31,+q.slice(1)]);if((a[0]-w.c)*(b[0]-w.c)<=0&&(a[1]-w.r)*(b[1]-w.r)<=0)w.b=1;return['g',[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],a===b]}
  if(x[4]){const w=x[4].toUpperCase(),a=[];
   if(!op('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['l',E(M)];
   for(i++;!op(')');op(',')&&i++)a.push(cmp());
   i++;return['f',w,a]}
  const e=cmp();i++;return e};
 const un=()=>(op('-')||op('+')?['u',t[i++][5],un()]:prim());
 const pc=()=>{let a=un();for(;op('%');i++)a=['u','%',a];return a};
 const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<><=>=');
 return cmp();
}
let N;
const toN=v=>typeof v==='number'?v:v==null?0:isE(v)?v:typeof v==='boolean'?+v:(N=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)$/.exec(v.trim()))?N[2]?+N[1]/100:+N[1]:E(Q);
const toT=v=>typeof v==='string'?v:v==null?'':isE(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15)||0);
const toB=v=>typeof v==='boolean'?v:isE(v)?v:v==null?false:typeof v==='number'?v!==0:(N=v.toUpperCase())==='TRUE'?true:N==='FALSE'?false:E(Q);
const rk=v=>v===+v?0:typeof v==='string'?1:2;
const ord=(a,b)=>{
 a=a??(b===+b?0:typeof b==='string'?'':false);
 b=b??(a===+a?0:typeof a==='string'?'':false);
 const x=rk(a)-rk(b);if(x)return x<0?-1:1;
 if(rk(a)===1){a=a.toLowerCase();b=b.toLowerCase();return(a>b)-(a<b)}
 return Math.sign(a-b)};
const fin=x=>isFinite(x)?x:E(K);
function wb(text){
 const C={},od=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)&31,r=+ref.slice(1),x={c,r,f:ref};
  if(s[0]==='='){x.a=parse(s.slice(1),x);od.push(x)}
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:isNaN(s)?s:+s;
  C[r*32+c]=x}
 const get=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.b)return E(Y);if(!('v'in x)){x.b=1;x.v=ev(x.a)??0;x.b=0}return x.v};
 const rc=n=>n[0]==='g'?n[1]:null;
 const cs=(q,w)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(w?q[0]:q[2]);c++)o.push(get(c,r));return o};
 const it=n=>{const v=toN(ev(n));return isE(v)?v:v|0};
 const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cs(q)){if(isE(v))return v;if(v===+v)o.push(v)}}else{const v=toN(ev(n));if(isE(v))return v;o.push(v)}}return o};
 const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
 const mkSide=l=>a=>{const t=toT(ev(a[0]));if(isE(t))return t;const n=a[1]?it(a[1]):1;if(isE(n))return n;if(n<0)return E(Q);return l?t.slice(0,n):n===0?'':t.slice(-n)};
 const mkPart=k=>a=>{const n=it(a[0]);if(isE(n))return n;if(n<61||n>2958465)return E(K);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
 const mkMm=h=>a=>{const x=nums(a);if(isE(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
 const G={
  SUM:a=>{const x=nums(a);return isE(x)?x:fin(x.reduce((s,v)=>s+v,0))},
  AVERAGE:a=>{const x=nums(a);if(isE(x))return x;return x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):E(D)},
  MIN:mkMm(0),MAX:mkMm(1),
  COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of cs(q))n+=v===+v;else{const v=ev(x);n+=v===+v||typeof v==='boolean'||typeof v==='string'&&!isE(toN(v))}}return n},
  IF:a=>{const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
  VLOOKUP:a=>{const v=ev(a[0]);if(isE(v))return v;if(v==null)return E(J);const q=rc(a[1]);if(!q)return E(Q);const col=it(a[2]);if(isE(col))return col;const ap=a[3]?toB(ev(a[3])):true;if(isE(ap))return ap;if(col<1||col>q[2]-q[0]+1)return E(col<1?Q:H);const k=lk(v,cs(q,1),ap?1:0);return k<0?E(J):get(q[0]+col-1,q[1]+k)},
  INDEX:a=>{const q=rc(a[0]);if(!q)return E(Q);let row=it(a[1]);if(isE(row))return row;let col=1;if(a[2]){col=it(a[2]);if(isE(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1||row>q[3]-q[1]+1||col>q[2]-q[0]+1)return E(row<1||col<1?Q:H);return get(q[0]+col-1,q[1]+row-1)},
  MATCH:a=>{const v=ev(a[0]);if(isE(v))return v;if(v==null)return E(J);const q=rc(a[1]);if(!q)return E(Q);let t=1;if(a[2]){t=it(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E(J);const k=lk(v,cs(q),t);return k<0?E(J):k+1},
  CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t}}return s},
  LEFT:mkSide(1),RIGHT:mkSide(0),
  LEN:a=>{const t=toT(ev(a[0]));return isE(t)?t:t.length},
  DATE:a=>{const p=a.map(it),e=p.find(isE);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return E(K);const mo=y*12+m-1,yy=mo/12|0,s=Date.UTC(yy,mo-yy*12,1)/864e5+d-1+25569;return s<61||s>2958465?E(K):s},
  YEAR:mkPart(0),MONTH:mkPart(1),DAY:mkPart(2)};
 function bn(o,a,b){
  if(o==='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t}
  if('<>='.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const d=ord(a,b);return o==='='?d===0:o==='<>'?d!==0:(o[0]==='<'?-d:d)>=(o[1]?0:1)}
  const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;
  if(o!=='^')return o==='/'?(y===0?E(D):fin(x/y)):fin(o==='+'?x+y:o==='-'?x-y:x*y);
  if(x===0&&y===0)return E(K);if(x===0&&y<0)return E(D);
  const p=Math.pow(x,y);return p!==p?E(K):fin(p)}
 function ev(n){
  if(!n)return E(Q);
  const k=n[0];
  if(k==='l')return n[1];
  if(k==='g')return n[2]?get(n[1][0],n[1][1]):E(Q);
  if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=toN(v);if(isE(x))return x;return n[1]==='%'?x/100:x===0?0:-x}
  if(k==='f')return G[n[1]]?G[n[1]](n[2]):E(M);
  return bn(n[1],ev(n[2]),ev(n[3]))}
 const fmt=v=>isE(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):''+(v||0);
 return od.map(x=>x.f+'\t'+fmt(get(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){
 fs.mkdirSync(O+'/'+id,{recursive:true});
 fs.writeFileSync(O+'/'+id+'/values.txt',wb(''+fs.readFileSync(I+'/'+id+'/workbook.txt')));
}
