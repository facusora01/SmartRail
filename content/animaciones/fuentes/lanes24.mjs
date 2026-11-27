// finds lane assignment minimizing crossings for fig24
const PORT=34, YS=630, YC=350;
const sx=[240,639,950,1256,1650];
const gA=[535,605,675,745,815], oA=[1080,1150,1220,1290,1360];
const links=[];
for(let i=0;i<5;i++){links.push({k:'g',i,px:sx[i]-PORT,ax:gA[i]});links.push({k:'o',i,px:sx[i]+PORT,ax:oA[i]});}
const need=links.filter(l=>l.px!==l.ax);
const lanes=[385,410,435,460,485,510,535,560];
function pts(l,y){return l.px===l.ax?[[l.px,YS],[l.ax,YC]]:[[l.px,YS],[l.px,y],[l.ax,y],[l.ax,YC]];}
function segs(p){const s=[];for(let i=0;i<p.length-1;i++)s.push([p[i],p[i+1]]);return s;}
function cross(a,b){const[h,v]=[a,b];let c=0;for(const s1 of segs(a))for(const s2 of segs(b)){
 const h1=s1[0][1]===s1[1][1],h2=s2[0][1]===s2[1][1];if(h1===h2)continue;
 const H=h1?s1:s2,V=h1?s2:s1;const hy=H[0][1],vx=V[0][0];
 const x0=Math.min(H[0][0],H[1][0]),x1=Math.max(H[0][0],H[1][0]);const y0=Math.min(V[0][1],V[1][1]),y1=Math.max(V[0][1],V[1][1]);
 if(vx>x0&&vx<x1&&hy>y0&&hy<y1)c++;}return c;}
function perm(a){if(a.length<2)return[a];const r=[];a.forEach((x,i)=>perm([...a.slice(0,i),...a.slice(i+1)]).forEach(p=>r.push([x,...p])));return r;}
let best=[];let bs=1e9;
for(const p of perm(lanes)){
 const P=links.map(l=>pts(l,l.px===l.ax?0:p[need.indexOf(l)]));
 let sc=0;
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const c=cross(P[i],P[j]);sc+=c*(links[i].k===links[j].k?100:1);}
 // prefer short total horizontal-lane height deviation: nothing
 if(sc<bs){bs=sc;best=[p];}else if(sc===bs)best.push(p);
}
console.log(bs,best.length);
const b=best[0];need.forEach((l,i)=>console.log(l.k+l.i,b[i]));
