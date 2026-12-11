// Tile covers on the home page: simplified versions of one figure of each work page, drawn in the page.
{
const pts=a=>a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
const draw={
// Frictional contact: rigid cylinder pressed and dragged on a clamped block; contact zones of the Hertz-type test (lambda = 1e4)
fric(svg,W,H){const X0=-1.2,X1=1.2,Y0=-0.15,Y1=1.6,k=Math.min(W/(X1-X0),H/(Y1-Y0))*0.92,ox=W/2,oy=(H+k*(Y1+Y0))/2;
  const P=(x,y)=>[ox+k*x,oy-k*y],cs=[-0.25390625,0.328125],ss=[-0.19921875,0.19921875],id='cc'+Math.random().toString(36).slice(2);let g='';
  g+=`<clipPath id="${id}"><rect x="0" y="0" width="${W}" height="${P(0,1)[1]}"/></clipPath>`;
  const C=P(0.04,2.0);g+=`<circle cx="${C[0]}" cy="${C[1]}" r="${k}" fill="var(--ink)" fill-opacity=".07" stroke="var(--ink)" stroke-width="1.5" clip-path="url(#${id})"/>`;
  const [a,b]=P(-1,1),[c,d]=P(1,0);g+=`<rect x="${a}" y="${b}" width="${c-a}" height="${d-b}" fill="var(--c1)" fill-opacity=".07" stroke="var(--ink)" stroke-width="1.5"/>`;
  for(let x=-1;x<1.001;x+=0.1){const [p,q]=P(x,0),[r,s]=P(x-0.07,-0.07);g+=`<line x1="${p}" y1="${q}" x2="${r}" y2="${s}" stroke="var(--mute)"/>`;}
  const seg=(x0,x1,col,op)=>{const [p,q]=P(x0,1),[r]=P(x1,1);g+=`<line x1="${p}" y1="${q}" x2="${r}" y2="${q}" stroke="${col}" stroke-opacity="${op}" stroke-width="8"/>`;};
  seg(-0.5,cs[0],'var(--mute)',.5);seg(cs[0],ss[0],'var(--c2)',1);seg(ss[0],ss[1],'var(--c3)',1);seg(ss[1],cs[1],'var(--c2)',1);seg(cs[1],0.5,'var(--mute)',.5);
  const arrow=(x0,y0,x1,y1)=>{const [p,q]=P(x0,y0),[r,s]=P(x1,y1),L=Math.hypot(r-p,s-q),u=(r-p)/L,v=(s-q)/L,h=7;
    g+=`<line x1="${p}" y1="${q}" x2="${r-u*h*.6}" y2="${s-v*h*.6}" stroke="var(--ink)" stroke-width="2"/><path d="M${r} ${s}L${r-u*h-v*h*.5} ${s-v*h+u*h*.5}L${r-u*h+v*h*.5} ${s-v*h-u*h*.5}Z" fill="var(--ink)"/>`;};
  arrow(-0.3,1.55,-0.3,1.25);arrow(0.15,1.38,0.5,1.38);return g;},
// Strain gradient elasticity: geometrically similar cantilever plates (schematic): smaller ones bend less than classical theory predicts
sge(svg,W,H){const sc=[1,0.5,0.25],rel=[0.22,0.13,0.06],cl=0.22,gap=0.12,tot=sc.reduce((a,b)=>a+b,0)+gap*2+0.18,k=Math.min((W-24)/tot,(H-20)/0.42);
  let x0=(W-k*tot)/2,g='';
  sc.forEach((s,i)=>{const L=k*s,t=0.07*L,wx=x0+0.06*k,yc=H/2-0.065*k;
    for(let y=yc-1.5*t;y<yc+1.6*t;y+=Math.max(4,t/2))g+=`<line x1="${wx}" y1="${y}" x2="${wx-5}" y2="${y+5}" stroke="var(--mute)"/>`;
    g+=`<line x1="${wx}" y1="${yc-1.8*t}" x2="${wx}" y2="${yc+1.8*t}" stroke="var(--ink)" stroke-width="1.5"/>`;
    const shape=d=>{const N=32,top=[],bot=[];for(let j=0;j<=N;j++){const q=j/N,w=d*L*q*q*(3-q)/2;top.push([wx+q*L,yc+w-t/2]);bot.push([wx+q*L,yc+w+t/2]);}return top.concat(bot.reverse());};
    g+=`<polygon points="${pts(shape(0))}" fill="none" stroke="var(--mute)" stroke-opacity=".5"/>`;
    g+=`<polygon points="${pts(shape(rel[i]))}" fill="var(--c1)" fill-opacity=".3" stroke="var(--c1)" stroke-width="1.2"/>`;
    g+=`<polygon points="${pts(shape(cl))}" fill="none" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
    x0+=0.06*k+L+gap*k;});return g;},
// Cartesian SDG for Stokes: the three staggered meshes from one Cartesian grid, shown in turn
stokes(svg,W,H){const mode=svg._mode||0,n=6,m=4,pad=12,sz=Math.min((W-2*pad)/n,(H-2*pad)/m),ox=(W-n*sz)/2,oy=(H-m*sz)/2;
  const P=(i,j)=>[ox+i*sz,oy+(m-j)*sz],tri=(i,j,u)=>u?[P(i,j),P(i+1,j+1),P(i,j+1)]:[P(i,j),P(i+1,j),P(i+1,j+1)],pairs=[];
  if(mode===0){for(let i=0;i<n;i++)for(let j=0;j<=m;j++)pairs.push({t:[j<m?tri(i,j,0):null,j>0?tri(i,j-1,1):null],q:j%2});}
  else if(mode===1){for(let j=0;j<m;j++)for(let i=0;i<=n;i++)pairs.push({t:[i<n?tri(i,j,1):null,i>0?tri(i-1,j,0):null],q:i%2});}
  else{for(let i=0;i<n;i++)for(let j=0;j<m;j++)pairs.push({t:[tri(i,j,0),tri(i,j,1)],q:(i+j)%2});}
  const fills=['var(--c1)','var(--c2)'];let g='';
  for(const pr of pairs)for(const t of pr.t.filter(Boolean))g+=`<polygon points="${pts(t)}" fill="${fills[pr.q]}" fill-opacity=".24"/>`;
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)for(const u of [0,1])g+=`<polygon points="${pts(tri(i,j,u))}" fill="none" stroke="var(--mute)" stroke-dasharray="3 3"/>`;
  const bold=[];
  for(let i=0;i<=n;i++)for(let j=0;j<m;j++)if(mode!==0||i===0||i===n)bold.push([P(i,j),P(i,j+1)]);
  for(let j=0;j<=m;j++)for(let i=0;i<n;i++)if(mode!==1||j===0||j===m)bold.push([P(i,j),P(i+1,j)]);
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)if(mode!==2)bold.push([P(i,j),P(i+1,j+1)]);
  for(const [a,b] of bold)g+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--ink)" stroke-width="1.6"/>`;return g;},
// Unified FEM software: eight elements as different inputs to one framework (P1, P2, CR, discontinuous P1, RT, Nedelec, HDG, SDG)
unifem(svg,W,H){const items=['P1','P2','CR','DG','RT','NED','HDG','SDG'],cw=W/4,ch=H/2,s=Math.min(cw*0.62,ch*0.72);let g='';
  items.forEach((name,k)=>{const cx=(k%4+0.5)*cw,cy=(Math.floor(k/4)+0.5)*ch+s*0.03;const A=[cx-s/2,cy+s*0.38],B=[cx+s/2,cy+s*0.38],C=[cx,cy-s*0.45],V=[A,B,C],r=Math.max(3,s*0.045);
    const mid=(p,q,t=0.5)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],E=[[A,B],[B,C],[C,A]],G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];
    g+=`<polygon points="${pts(V)}" fill="var(--c1)" fill-opacity=".06" stroke="var(--ink)" stroke-width="1.5"/>`;
    const dot=p=>g+=`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="var(--c1)"/>`;
    const nrm=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),m=mid(p,q);let n=[dy/L,-dx/L];if(n[0]*(m[0]-G[0])+n[1]*(m[1]-G[1])<0)n=[-n[0],-n[1]];return n},tan=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);return [dx/L,dy/L]};
    const arrow=(p,d)=>{const L=s*0.2,q=[p[0]+d[0]*L,p[1]+d[1]*L];g+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--c2)" stroke-width="1.6"/><path d="M${q[0]+d[0]*5} ${q[1]+d[1]*5}L${q[0]-d[1]*3.5} ${q[1]+d[0]*3.5}L${q[0]+d[1]*3.5} ${q[1]-d[0]*3.5}Z" fill="var(--c2)"/>`;};
    if(name==='P1')V.forEach(dot);
    if(name==='P2'){V.forEach(dot);E.forEach(e=>dot(mid(...e)));}
    if(name==='CR')E.forEach(e=>dot(mid(...e)));
    if(name==='DG')V.forEach(p=>dot(mid(p,G,0.3)));
    if(name==='HDG'){V.forEach(p=>dot(mid(p,G,0.3)));E.forEach(e=>{for(const t of [0.3,0.7]){const q=mid(...e,t);g+=`<circle cx="${q[0]}" cy="${q[1]}" r="${r}" fill="var(--c3)"/>`;}});}
    if(name==='RT')E.forEach(e=>arrow(mid(...e),nrm(...e)));
    if(name==='NED')E.forEach(e=>{const m=mid(...e,0.38),n=nrm(...e);arrow([m[0]-n[0]*7,m[1]-n[1]*7],tan(...e));});
    if(name==='SDG'){V.forEach(p=>g+=`<line x1="${G[0]}" y1="${G[1]}" x2="${p[0]}" y2="${p[1]}" stroke="var(--mute)" stroke-dasharray="3 3"/>`);
      E.forEach(e=>dot(mid(...e)));V.forEach(p=>{const q=mid(G,p);g+=`<rect x="${q[0]-r}" y="${q[1]-r}" width="${2*r}" height="${2*r}" fill="var(--bg)" stroke="var(--c2)" stroke-width="1.4"/>`;});}});
  return g;}
};
for(const svg of document.querySelectorAll('svg.cover[data-c]')){const f=draw[svg.dataset.c];
  // drawn in a fixed 480 x 270 box and scaled with the tile, so proportions and line weights stay the same at any width
  svg.setAttribute('viewBox','0 0 480 270');const redraw=()=>{svg.innerHTML=f(svg,480,270)};redraw();
  if(svg.dataset.c==='stokes'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{svg._mode=((svg._mode||0)+1)%3;redraw()},2600);}
}
