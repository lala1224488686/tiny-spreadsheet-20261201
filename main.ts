import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[D,V,R,N,A,U,C]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const isE=v=>v&&v.e;
const fin=x=>isFinite(x)?x:U;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/yg;
const at=s=>[s.charCodeAt()-64,+s.slice(1)];
const EP=Date.UTC(1899,11,30)/864e5;
function parse(s){const t=[...s.matchAll(TOK)],q=[];let i=0;const is=v=>t[i]&&t[i][5]==v,LV=['=<><=>=','&','+-','*/','^',''],prim=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const[a,b]=x[3].replaceAll('$','').split(':').map(at),z=b||a,o=[Math.min(a[0],z[0]),Math.min(a[1],z[1]),Math.max(a[0],z[0]),Math.max(a[1],z[1])];q.push(o);return['g',o,b?0:1]}if(x[4]){const w=x[4].toUpperCase();if(is('(')){i++;const a=[];for(;!is(')');a.push(ex(0)),is(',')&&i++);i++;return['f',w,a]}return['l',w=='TRUE'?true:w=='FALSE'?false:N]}const e=ex(0);return i++,e},un=()=>(is('-')||is('+')?['u',t[i++][5],un()]:prim()),pc=()=>{let a=un();for(;is('%');i++)a=['p',a];return a},ex=l=>{let a=l>4?pc():ex(l+1);while(LV[l].includes(t[i]?.[5]))a=['b',t[i++][5],a,ex(l+1)];return a};return[ex(0),q]}
function wb(text){const grid={},ord=[];for(const line of text.split('\n'))if(line){const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,ref};if(s[0]=='='){[x.a,x.q]=parse(s.slice(1));ord.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;grid[r*32+c]=x}
const fl=Object.values(grid).filter(x=>x.a),dep=new Map();
for(const f of fl){const s=[];for(const q of f.q)for(const g of fl)if(!(g.c<q[0]||g.c>q[2]||g.r<q[1]||g.r>q[3]))s.push(g);dep.set(f,s)}
const cyc=new Set(fl.filter(f=>{const s=new Set(dep.get(f));s.forEach(w=>dep.get(w).forEach(u=>s.add(u)));return s.has(f)}));
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toNum=v=>{if(typeof v!='string')return typeof v=='number'?v:v==null?0:v.e?v:+v;const m=NT.exec(v);return m?+m[1]/(m[2]?100:1):V};
const toText=v=>typeof v=='string'?v:v==null?'':v.e?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const toBool=v=>typeof v=='boolean'?v:isE(v)?v:v==null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const sub=(v,w)=>v==null?({number:0,string:'',boolean:false}[typeof w]??false):v;
const ordr=(a,b)=>{a=sub(a,b);b=sub(b,a);const d=rk(a)-rk(b);if(d)return d<0?-1:1;if(rk(a)==1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}return a<b?-1:a>b?1:0};
const get=(c,r)=>{const x=grid[r*32+c];if(!x||!x.a)return x?x.v:null;if(cyc.has(x))return C;x.v??=ev(x.a)??0;return x.v};
const rect=n=>n[0]=='g'?n[1]:null;
const all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rect(n);for(const v of q?all(q):[toNum(ev(n))]){if(isE(v))return v;if(!q||typeof v=='number')o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x==null||x.e||rk(x)!=rk(v))continue;const o=ordr(x,v);if(o==0&&t==0)return k;if(t!=0){if(t==1?o<=0:o>=0)f=k;else break}}return f};
const whole=v=>v.e?v:Math.trunc(v),cnt=(a,l,h)=>a.length>=l&&a.length<=h,W=n=>whole(toNum(ev(n)));
const side=(a,l)=>{if(!cnt(a,1,2))return V;const t=toText(ev(a[0]));if(t.e)return t;const n=W(a[1]||['l',1]);if(n.e)return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{if(!cnt(a,1,1))return V;let n=toNum(ev(a[0]));if(n.e)return n;if((n=Math.floor(n))<61||n>2958465)return U;const d=new Date((n+EP)*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)};
const G=(a,f)=>{const x=nums(a);return x.e?x:f(x)};
const F={SUM:a=>G(a,x=>fin(x.reduce((a,b)=>a+b,0))),AVERAGE:a=>G(a,x=>x.length?fin(x.reduce((a,b)=>a+b,0)/x.length):D),MIN:a=>G(a,x=>x.length?Math.min(...x):0),MAX:a=>G(a,x=>x.length?Math.max(...x):0),COUNT:a=>a.reduce((n,x)=>{const q=rect(x);if(q)return n+all(q).filter(v=>typeof v=='number').length;const v=ev(x);return n+(typeof v=='string'?!toNum(v).e:typeof v!='object'?1:0)},0),IF:a=>{if(!cnt(a,2,3))return V;const c=toBool(ev(a[0]));if(c.e)return c;return c?ev(a[1]):ev(a[2]||['l',false])},VLOOKUP:a=>{if(!cnt(a,3,4))return V;const v=ev(a[0]);if(isE(v))return v;if(v==null)return A;const q=rect(a[1]);if(!q)return V;const c=W(a[2]);if(c.e)return c;const p=toBool(ev(a[3]||['l',true]));if(p.e)return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=look(v,all([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:get(q[0]+c-1,q[1]+k)},INDEX:a=>{if(!cnt(a,2,3))return V;const q=rect(a[0]);if(!q)return V;let r=W(a[1]);if(r.e)return r;let c=a.length==3?W(a[2]):1;if(c.e)return c;if(a.length<3&&q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return get(q[0]+c-1,q[1]+r-1)},MATCH:a=>{if(!cnt(a,2,3))return V;const v=ev(a[0]);if(isE(v))return v;if(v==null)return A;const q=rect(a[1]);if(!q)return V;let t=a.length==3?W(a[2]):1;if(t.e)return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=look(v,all(q),t);return k<0?A:k+1},CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?all(q):[ev(x)]){const t=toText(v);if(t.e)return t;s+=t}}return s},LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>{if(!cnt(a,1,1))return V;const t=toText(ev(a[0]));return t.e?t:t.length},DATE:a=>{if(!cnt(a,3,3))return V;const p=a.map(W);for(const v of p)if(v.e)return v;const[y,m,d]=p;if(y<1900||y>9999)return U;const s=Date.UTC(y,m-1,d)/864e5-EP;return s>=61&&s<=2958465?s:U},YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const bin=(o,a,b)=>{if(o=='&'){const s=toText(a),t=s.e?s:toText(b);return t.e?t:s+t}if('<=>'.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const r=ordr(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}const x=toNum(a);if(x.e)return x;const y=toNum(b);if(y.e)return y;if(o=='/'&&y==0)return D;if(o=='^'){if(x==0&&y==0)return U;if(x==0&&y<0)return D;return(x**y)!=(x**y)?U:fin(x**y)}return fin(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y)};
const ev=n=>{switch(n[0]){case'l':return n[1];case'g':return n[2]?get(n[1][0],n[1][1]):V;case'u':{const v=ev(n[2]),x=toNum(v);return n[1]=='+'?v:x.e?x:-x||0}case'p':{const x=toNum(ev(n[1]));return x.e?x:x/100}case'f':return F[n[1]]?F[n[1]](n[2]):N;default:return bin(n[1],ev(n[2]),ev(n[3]))}};
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
return ord.map(x=>x.ref+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
fs.readdirSync(I).sort().forEach(id=>{const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))});
