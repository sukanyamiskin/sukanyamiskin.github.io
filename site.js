(()=>{
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
  const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;

  // The line that keeps changing its ending
  if(!calm)$$(".roll").forEach(r=>{const s=[...r.children];let i=0;setInterval(()=>{s.forEach(x=>x.classList.remove("out"));s[i].classList.replace("on","out");i=(i+1)%s.length;s[i].classList.add("on")},2800)});

  // The window: sky, lights and the number of taxis all follow the hour
  const scene=$(".scene");
  if(scene){
    const THU=W[3],few=innerWidth<=820,all=$$(".cab"),cabs=few?all.slice(0,4):all;
    const K=[[0,"#46527f","#8088ab",.75],[4,"#4b5887","#9a94b5",.7],[6,"#8fabd2","#f3cdbd",.28],[8,"#b1cee8","#f4ead9",0],[16,"#b4d2ea","#e9f0f0",0],[18,"#b0cce8","#f9e7b8",0],[20,"#8e9fce","#f3bba4",.28],[22,"#525f8e","#a094b6",.66],[24,"#46527f","#8088ab",.75]];
    const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,k)=>`rgb(${rgb(a).map((v,i)=>Math.round(v+(rgb(b)[i]-v)*k))})`;
    const pill=$(".sky");
    const set=h=>{
      const i=K.findIndex(k=>k[0]>h),a=K[i-1],b=K[i],k=(h-a[0])/(b[0]-a[0]),dk=a[3]+(b[3]-a[3])*k,S=(n,v)=>scene.style.setProperty(n,v);
      S("--s1",mix(a[1],b[1],k));S("--s2",mix(a[2],b[2],k));S("--dk",dk);
      const sun=h>=6&&h<20,q=sun?(h-6)/14:((h+4)%24)/10;S("--ox",16+q*68);S("--oy",52-Math.sin(q*Math.PI)*38);S("--oc",sun?"#fff0b8":"#f4f2e6");
      $(".lights").style.opacity=Math.min(1,dk/.6);
      const n=Math.round(cabs.length*THU[h]/9226);all.forEach((c,j)=>c.style.opacity=j<n?1:0);
      const night=dk>.4;pill.innerHTML=(night?'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round" aria-hidden="true"><path d="M16.500 12A7 7 0 0 1 8 3.500 7 7 0 1 0 16.500 12Z"/></svg>Night':'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="3.600"/><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.300 4.300l1.400 1.400M14.300 14.300l1.400 1.400M15.700 4.300l-1.400 1.400M5.700 14.300l-1.400 1.400"/></svg>Day');
      pill.setAttribute("aria-label",night?"It’s night outside the window. Switch to day":"It’s day outside the window. Switch to night");pill.onclick=()=>set(night?18:22);
    };
    set(18);
  }

  // Lung page: one golden dot in a crowd
  const dots=$("#dots");if(dots){const draw=()=>{const w=dots.clientWidth,h=dots.clientHeight,k=devicePixelRatio||1,c=dots.getContext("2d"),r=rng(7);dots.width=w*k;dots.height=h*k;c.scale(k,k);const nx=w<500?38:56,s=w/nx,ny=Math.floor(h/s),gx=Math.floor(nx*.69),gy=Math.floor(ny*.36);for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const g=x===gx&&y===gy,q=r();c.fillStyle=g?"#f7b90f":["#d6d9e6","#c9cfe2","#dcd5e4"][Math.floor(q*3)];c.beginPath();c.arc((x+.5)*s,(y+.5)*s,s*(g?.36:.22+q*.1),0,7);c.fill()}};draw();addEventListener("resize",draw)}

  // Project pages: progress line and side index
  const pr=$("#prog");if(pr){const f=()=>{const d=document.documentElement;pr.style.width=100*scrollY/Math.max(1,d.scrollHeight-innerHeight)+"%"};addEventListener("scroll",f,{passive:true});f()}
  const links=$$(".toc li a");if(links.length){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle("on",l.hash==="#"+e.target.id))}),{rootMargin:"-20% 0px -65%"});$$(".case section").forEach(s=>io.observe(s))}
})();
