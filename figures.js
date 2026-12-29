/* Parametric plates. See Conventions for the meaning of each drawing. */
window.Figures = (() => {
  'use strict';
  const {PI, cos, sin, exp, sqrt, tanh, cosh} = Math;
  const colors = {
    shrinking:[19,98,84], steady:[46,85,150], expanding:[166,81,37]
  };
  const mix = (rgb,t) => 'rgb('+rgb.map((v,i)=>Math.round(v*t+[252,253,249][i]*(1-t))).join(',')+')';
  function setup(canvas,w,h) {
    const px = 3;
    canvas.width=w*px; canvas.height=h*px;
    const c=canvas.getContext('2d');
    c.scale(px,px); c.lineJoin='round'; c.lineCap='round';
    return c;
  }
  function stroke(c,pts,color,width=0.7,fill) {
    c.beginPath();
    for(const p of pts)c.lineTo(p[0],p[1]);
    if(fill) { c.closePath(); c.fillStyle=fill; c.fill(); }
    if(width) {c.lineWidth=width; c.strokeStyle=color; c.stroke();}
  }
  function mesh(c,project,A,B,rgb,thin=.57,ink=.80) {
    const grid=Array.from({length:A+1},(_,i)=>
      Array.from({length:B+1},(_,j)=>project(i/A,j/B)));
    const faces=[];
    for(let i=0;i<A;i++) for(let j=0;j<B;j++) {
      const p=[grid[i][j],grid[i+1][j],grid[i+1][j+1],grid[i][j+1]];
      const a=p[0],b=p[1],d=p[3];
      const cross=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);
      const depth=p.reduce((s,t)=>s+t[2],0)/4;
      faces.push({p,depth,cross});
    }
    faces.sort((a,b)=>a.depth-b.depth);
    for (const {p,depth,cross} of faces) {
      stroke(c,p,mix(rgb,ink),thin,mix(rgb,.045+.085*(1-depth)+.04*(cross<0)));
    }
  }
  function banner(canvas) {
    const c=setup(canvas,620,208);
    function pt(u,v) {
      const x=u*7-3.5, y=v*4-2;
      const z=1.5*exp(-.70*(x-1.1)**2-.66*(y+.58)**2)
          -1.12*exp(-.77*(x+.98)**2-.81*(y-.47)**2)
          +.36*sin(x*1.75+y*1.23+.3)+.10*x*y;
      return [310+74*x-32*y,111+20*y-z*49+.6*x,v*1.1-.18*u];
    }
    mesh(c,pt,66,36,[17,94,78],.43,.72);
    c.globalCompositeOperation='destination-in';
    const grad=c.createLinearGradient(0,0,620,0);
    for(const [x,a] of [[0,0],[.09,.25],[.31,1],[.84,1],[1,.06]])
      grad.addColorStop(x,'rgba(0,0,0,'+a+')');
    c.fillStyle=grad; c.fillRect(0,0,620,208);
  }
  function draw(canvas,id,type) {
    const rgb=colors[type], c=setup(canvas,300,155);
    const ink=mix(rgb,.95), faded=mix(rgb,.52);
    const line=(p,t=.65,dashed=false,color=ink)=>{
      if(dashed)c.setLineDash([3,3]);
      stroke(c,p,color,t);
      c.setLineDash([]);
    };
    const curve=(fn,n=90)=>Array.from({length:n+1},(_,i)=>fn(i/n));
    const revolve=(fn,angle=.34,tilt=.34,N=22,M=32,x0=150,y0=78)=>{
      function project(u,v) {
        const [x,r]=fn(u), a=v*2*PI;
        const p=x*cos(tilt)-r*sin(a)*sin(tilt), q=-r*cos(a);
        return [x0+p*cos(angle)+q*sin(angle),y0-p*sin(angle)+q*cos(angle),(x*sin(tilt)+r*sin(a)*cos(tilt))/62];
      }
      mesh(c,project,N,M,rgb,.57,.78);
      for (const u of [0,1]) line(curve(v=>project(u,v)),1.1);
    };
    if(id==='SH01'||id==='EX01'){
      const sign=id==='SH01'?1:-1;
      const point=(u,v)=>{
        const r=u*91,a=v*2*PI;
        return [150+r*cos(a),78+sign*(37-77*u*u)+r*.35*sin(a),u*sin(a)];
      };
      line([[150,7],[150,146]],.7,true,faded);
      mesh(c,point,15,36,rgb,.6,.8);
      line(curve(v=>point(1,v)),1.1);
      line([[150,78+sign*37],[150,78-sign*68]],.7,true,faded);
    } else if(id==='SH02'){
      revolve(u=>[(u-.5)*176,39],.365,.46,18,32);
    } else if(id==='SH03'||id==='SH04'){
      const r=Toric.compute(id==='SH03'?'koiso-cao':'wang-zhu');
      const form=(x,y,h)=>id==='SH03'
        ? [163+38*(x-y)-16*(x+y),113-15*(x+y)+6*(x-y)-h,-.42*(x+y)]
        : [149+43*(x-y),109+13*(x+y)+5*(x-y)-h,.42*(x+y)];
      const [lo,hi]=id==='SH03'?[-1,1]:[-2,1];
      const srf=(x,y)=>form(x,y,49+34*r.c*(x+y));
      const corners=r.vertices.map(([x,y])=>form(x,y,0));
      stroke(c,corners,faded,.8,mix(rgb,.085));
      for (let i=0;i<r.vertices.length;i++) {
        const [x,y]=r.vertices[i];
        line([corners[i],srf(x,y)],.8,true,faded);
      }
      const strip=(a,b,n)=>mesh(c,(u,v)=>{
        const s=a+(b-a)*v;
        const w=id==='SH03'?2+s:2-Math.abs(s);
        const x=s*.5+(u-.5)*w;
        return srf(x,s-x);
      },24,n,rgb,.55,.8);
      if(id==='SH03')strip(lo,hi,14);
      else {strip(lo,0,11);strip(0,hi,6);}
      line(r.vertices.concat([r.vertices[0]]).map(v=>srf(...v)),1.08);
      for(const [x,y] of r.vertices) {
        c.beginPath(); c.arc(...srf(x,y).slice(0,2),2.1,0,2*PI); c.fillStyle=ink;c.fill();
      }
    } else if(id==='SH05'||id==='EX03'){
      const e=id==='EX03';
      revolve(u=>[(u-.5)*155,16+35*(sqrt(1+6*(u-.40)**2)-1)*(e?1.6:1.34)],.27,.38,24,30,146,83);
    } else if(id==='SH06'){
      revolve(u=>[(u-.5)*168,31+14*exp(-48*(u-.19)**2)-10*exp(-43*(u-.44)**2)],.33,.48,26,32);
    } else if(id==='ST01'){
      // r(s) = tanh s, hence z'(s) = sqrt(1 - sech(s)^4).
      revolve(u=>{
        const s=u*4.8, v=cosh(s);
        const z=Math.asinh(v)-sqrt(1+v*v)/v-Math.asinh(1)+sqrt(2);
        return [39*z-88,39*tanh(s)];
      },.36,.38,27,32,151,84);
    } else if(id==='ST02'){
      revolve(u=>[174*u*u-95,52*u],.34,.37,23,32,147,85);
    } else if(id==='ST03'){
      revolve(u=>[169*u*u-90,38*sqrt(Math.log(1+7*u*u))],.23,.47,24,30,150,80);
    } else {
      revolve(u=>[158*u*u-89,58*u*sqrt(.36+.64*u*u)],.29,.45,24,32,145,86);
    }
  }
  return {banner,draw};
})();
