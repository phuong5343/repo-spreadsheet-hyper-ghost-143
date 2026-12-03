import{readFileSync,readdirSync,mkdirSync,writeFileSync}from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const E=c=>({e:c}),isE=v=>v&&v.e;
const TN=v=>v===+v?v:v===!!v?v?1:0:v==null?0:v===v+""?((m)=>m?+m[1]*(m[2]?0.01:1):E("#VALUE!"))(v.trim().match(/^([+-]?\d*\.?\d+)(%?)$/)):v;
const TT=v=>v===v+""?v:v==null?"":v===!!v?v?"TRUE":"FALSE":v===+v?""+ +v.toPrecision(15):v;
const TB=v=>{if(v===!!v)return v;if(v===+v)return v!==0;if(v==null)return false;if(v===v+""){const u=v.toUpperCase();return{TRUE:true,FALSE:false}[u]??E("#VALUE!")}return v};
const CM=(a,b)=>{a=a??(b===+b?0:b===b+""?"":false);b=b??(a===+a?0:a===a+""?"":false);const r=x=>x===+x?0:x===x+""?1:2,d=r(a)-r(b);if(d)return d;if(a===a+""){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);};
const RC=k=>[+k.slice(1),k.charCodeAt(0)-65];
const R=(r,c)=>String.fromCharCode(65+c)+r;
const KK=(a,b)=>{const A=RC(a),B=RC(b),o=[],x=Math.min(A[0],B[0]),y=Math.max(A[0],B[0]),u=Math.min(A[1],B[1]),w=Math.max(A[1],B[1]);for(let r=x;r<=y;r++)for(let c=u;c<=w;c++)o.push(R(r,c));return o;};
const NM=s=>s.replace(/\$/g,"");
const P=o=>({"+":3,"-":3,"*":4,"/":4,"^":5,"&":2}[o]||1);
function parse(f){const T=[];let y=0;
for(const m of f.matchAll(/\d+(?:\.\d+)?|"([^"]*)"|\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?|[A-Z]+|<>|<=|>=|[=<>+*/^%(),&-]/g)){const s=m[0],c=s[0];
if(+c==c)T.push(["n",+s]);
else if(c==='"')T.push(["s",m[1]]);
else if(/[A-Z]/.test(s)){if(/\d/.test(s)){const p=s.split(":"),a=NM(p[0]),b=p[1]?NM(p[1]):0;T.push(b?["g",a,b]:["r",a]);if(b)RR.push(...KK(a,b));else RR.push(a)}else T.push(["w",s.toUpperCase()]);}
else T.push(["o",s]);}
const V=[],O=[];
const red=()=>{const o=O.pop(),b=V.pop();V.push(o.u?["u",o.op,b]:["B",o.op,V.pop(),b])};
let ex=true;
for(let t=0;t<T.length;t++){const k=T[t][0],v=T[t][1];
if(k!=="w"&&k!=="o"){V.push(k==="g"?["g",v,T[t][2]]:[k,v]);ex=false;}
else if(k==="w"){if(v==="TRUE"||v==="FALSE"){V.push(["T",v[0]==="T"]);ex=false;}else if(T[t+1]?.[1]==="("){y=v;ex=true;}}
else if(v==="("){O.push({p:1,v:V.length,f:y});y=0;ex=true;}
else if(v===")"||v===","){while(O.length&&!O[O.length-1].p)red();if(v===")"){const q=O.pop();if(q.f)V.push(["c",q.f,V.splice(q.v)]);}ex=v===",";}
else if(v==="%"){V.push(["p",V.pop()]);ex=false;}
else if((v==="+"||v==="-")&&ex){O.push({u:1,op:v});ex=true;}
else{const pr=P(v);let z;while((z=O[O.length-1])&&!z.p&&(z.u?6:P(z.op))>=pr)red();O.push({op:v});ex=true;}}
while(O.length)red();
return V[0];}
const LK=(v,K,ty)=>{let b=-1,i=-1;for(const k of K){i++;const c=evC(k);if(c==null||isE(c)||typeof c!=typeof v)continue;const d=CM(c,v);if(!ty){if(!d)return i}else if(d*(ty||-1)<=0)b=i;else break;}return b;};
function ev(n){switch(n[0]){
case"n":case"s":case"T":return n[1];
case"r":return evC(n[1]);
case"p":{const v=ev(n[1]);if(isE(v))return v;const t=TN(v);return isE(t)?t:t/100;}
case"u":{const v=ev(n[2]);if(isE(v))return v;const t=TN(v);if(isE(t))return t;return n[1]==="-"?-t:t;}
case"B":{const l=ev(n[2]);if(isE(l))return l;const r=ev(n[3]);if(isE(r))return r;const o=n[1];
if(o==="&")return TT(l)+TT(r);
if(P(o)===1){const c=CM(l,r);return o==="="?c===0:o==="<>"?c!==0:o==="<"?c<0:o===">"?c>0:o==="<="?c<=0:c>=0;}
const a=TN(l),b=TN(r);if(isE(a))return a;if(isE(b))return b;let z;
if(o==="/"){if(b===0)return E("#DIV/0!");z=a/b}else if(o==="^"){z=Math.pow(a,b);if(a===0&&b<=0)return E(b?"#DIV/0!":"#NUM!");if(isNaN(z))return E("#NUM!")}else z=o==="+"?a+b:o==="-"?a-b:a*b;
return isFinite(z)?z:E("#NUM!");}
case"c":return fn(n[1],n[2]);}}
function fn(f,A){
const V=E("#VALUE!"),Q=E("#N/A"),F=E("#REF!"),U=E("#NUM!");
const G=n=>n[0]==="r"?[n[1]]:n[0]==="g"?KK(n[1],n[2]):0;
const T=n=>{const t=TN(ev(n));return isE(t)?t:t|0};
const Z=m=>{let s=m>3?"":[0,0,1/0,-1/0][m],c=0;
const H=(v,r)=>{if(isE(v))return m===4?0:v;if(m===4){if(v===+v||!r&&v!==undefined&&!isE(TN(v)))c++;return 0}if(m===5){s+=TT(v);return 0}const t=r?v:TN(v);if(isE(t)||r&&v!==+v)return isE(t)?t:0;s=m<2?s+t:m===2?s<t?s:t:s>t?s:t;c++;return 0};
for(const n of A){const g=G(n);if(g)for(const k of g){const e=H(evC(k),1);if(e)return e}else{const e=H(ev(n),0);if(e)return e}}
if(m>3)return m===4?c:s;const z=m===1?c?s/c:E("#DIV/0!"):m<2?s:c?s:0;return z&&z.e?z:isFinite(z)?z:U};
const m={SUM:0,AVERAGE:1,MIN:2,MAX:3,COUNT:4,CONCAT:5}[f];if(m+1)return Z(m);
if(f==="IF"){const b=TB(ev(A[0]));if(isE(b))return b;return b?ev(A[1]):ev(A[2])}
if(f[0]==="Y"||f==="MONTH"||f==="DAY"){const t=TN(ev(A[0]));if(isE(t))return t;const s=Math.floor(t);if(s<61||s>2958465)return U;const d=new Date(864e5*(s-25569));return f==="YEAR"?d.getUTCFullYear():f==="MONTH"?d.getUTCMonth()+1:d.getUTCDate()}
if("IV".includes(f[0])||f==="MATCH"){
if(f==="INDEX"){const g=G(A[0]);if(!g)return V;const a=RC(g[0]),b=RC(g.at(-1)),w=b[1]-a[1]+1,h=b[0]-a[0]+1;let r=T(A[1]),c=A.length>2?T(A[2]):1;if(isE(r))return r;if(isE(c))return c;if(A.length===2&&h===1&&w>1){c=r;r=1}if(r<1||c<1)return V;if(r>h||c>w)return F;return evC(R(a[0]+r-1,a[1]+c-1))}
const v=ev(A[0]);if(isE(v))return v;if(v===undefined)return Q;const g=G(A[1]);if(!g)return V;const a=RC(g[0]),b=RC(g.at(-1)),w=b[1]-a[1]+1;
if(f==="MATCH"){let y=A.length>2?T(A[2]):1;if(isE(y))return y;y=Math.sign(y);if(b[0]>a[0]&&w>1)return Q;const i=LK(v,g,y);return i<0?Q:i+1}
const c=T(A[2]);if(isE(c))return c;const p=A.length>3?TB(ev(A[3])):true;if(isE(p))return p;if(c<1)return V;if(c>w)return F;const i=LK(v,g.filter((_,j)=>j%w<1),+p);return i<0?Q:evC(R(a[0]+i,a[1]+c-1))}
if("LR".includes(f[0])){const v=ev(A[0]);if(isE(v))return v;const s=TT(v);if(f==="LEN")return s.length;const n=A.length>1?T(A[1]):1;if(isE(n))return n;if(n<0)return V;return f==="LEFT"?s.slice(0,n):n?s.slice(-n):""}
if(f==="DATE"){const a=A.map(T);for(const x of a)if(isE(x))return x;if(a[0]<1900||a[0]>9999)return U;const s=Date.UTC(a[0],a[1]-1,a[2])/864e5+25569;return s<61||s>2958465?U:s}
return E("#NAME?")}
let C={},G={},F=[],CI=new Set(),RR=[],V;
const LV=s=>s[0]==="'"?s.slice(1):s==="TRUE"||s==="FALSE"?s==="TRUE":+s==s?+s:s;
const evC=k=>{if(CI.has(k))return E("#CIRC!");const c=C[k];return Array.isArray(c)?C[k]=ev(c):c};
const J=(x,t)=>{for(const y of G[x])if(y===t)CI.add(t);else if(!V.has(y)&&G[y]){V.add(y);J(y,t)}};
for(const d of readdirSync(I)){C={};G={};F=[];CI=new Set();
for(const l of readFileSync(I+"/"+d+"/workbook.txt","utf8").trim().split("\n")){const[k,s]=l.split("\t");if(s[0]==="="){RR=[];const a=parse(s.slice(1));C[k]=a;G[k]=RR;F.push(k)}else C[k]=LV(s)}
for(const k of F){V=new Set;J(k,k)}
mkdirSync(O+"/"+d,{recursive:!0});let o="";for(const k of F){const v=evC(k);o+=k+"\t"+(v==null?0:isE(v)?v.e:v===!!v?(v?"TRUE":"FALSE"):JSON.stringify(v))+"\n"}writeFileSync(O+"/"+d+"/values.txt",o)}
