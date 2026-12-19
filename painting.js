// Average rides per hour, Monday to Sunday, from the project's weekday_hour.csv
const W=[[1605,885,560,417,439,689,1619,3185,4300,4385,4429,4627,4988,5228,5783,5887,5744,6332,6493,5346,5020,4907,3928,2444],[1256,521,254,168,245,626,1689,3719,5135,5194,5095,5269,5616,5778,6309,6501,6474,7443,8026,6816,6472,6967,5812,3391],[1589,652,341,223,272,647,1762,3908,5366,5369,5217,5513,5931,6022,6565,6804,7033,8129,8655,7425,7092,7518,6593,4084],[1954,878,469,310,350,760,1923,4097,5605,5624,5414,5618,6024,6177,6795,7083,7268,8426,9226,7898,7452,7901,7432,5441],[3150,1574,854,536,512,759,1675,3292,4378,4629,4932,5242,5708,5901,6563,6863,6778,7511,8143,7498,5996,6090,6652,6449],[5644,4455,3165,1936,1071,484,832,1314,2162,3343,4350,5199,5982,6272,6224,6528,6966,7168,7416,7227,6021,6128,6939,6998],[6062,4797,3420,2282,1327,567,827,1230,1868,2993,4133,4931,5609,5922,6079,5799,5838,5897,5665,4819,4409,4189,3394,2525]];
const MAX=Math.max(...W.flat());
const STOPS=[[0,[18,54,58]],[.22,[43,102,105]],[.48,[110,165,150]],[.72,[201,208,154]],[1,[250,198,43]]];
function tone(t){for(let i=1;i<STOPS.length;i++)if(t<=STOPS[i][0]){const[a,p]=STOPS[i-1],[b,q]=STOPS[i],k=(t-a)/(b-a);return p.map((v,j)=>v+(q[j]-v)*k)}return STOPS.at(-1)[1]}
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// Brush one block per hour. "rect" says where each block sits.
function brush(b,rect,k=1){
  const r=rng(2024);
  for(let d=0;d<7;d++)for(let h=0;h<24;h++){
    const[x,y,w,q]=rect(d,h),c=tone(W[d][h]/MAX),j=()=>(r()-.5)*3.4;
    b.save();b.beginPath();
    b.moveTo(x-.6+j(),y-.6+j());b.lineTo(x+w/2,y+j()*.7);b.lineTo(x+w+.6+j(),y-.6+j());b.lineTo(x+w+j()*.7,y+q/2);
    b.lineTo(x+w+.6+j(),y+q+.6+j());b.lineTo(x+w/2,y+q+j()*.7);b.lineTo(x-.6+j(),y+q+.6+j());b.lineTo(x+j()*.7,y+q/2);b.closePath();
    b.fillStyle=`rgb(${c})`;b.fillRect(x-1,y-1,w+2,q+2);b.fill();b.clip();
    const n=Math.round(q/1.9),lean=(r()-.5)*5;
    for(let i=0;i<n;i++){
      const k=(r()-.5)*26,yy=y+r()*q,s=x-4+r()*w*.45,e=x+w+4-r()*w*.45;
      b.strokeStyle=`rgba(${c.map(v=>Math.max(0,Math.min(255,v+k)))},${.22+r()*.3})`;b.lineWidth=.6+r()*3.4;
      b.beginPath();b.moveTo(s,yy);b.quadraticCurveTo((s+e)/2,yy+lean*r(),e,yy+lean*.5);b.stroke();
    }
    b.restore();
  }
}
document.querySelectorAll("canvas[data-painting]").forEach(c=>{
  const go=()=>{const w=c.clientWidth,h=c.clientHeight;if(!w)return;const p=Math.min(devicePixelRatio||1,2);c.width=w*p;c.height=h*p;
    const b=c.getContext("2d");b.scale(p,p);b.beginPath();b.rect(0,0,w,h);b.clip();brush(b,(d,k)=>[k*w/24,d*h/7,w/24,h/7])};
  new ResizeObserver(go).observe(c);
});
