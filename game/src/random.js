(function(){
function seeded(seed=0xC0A37){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rand=(r,a,b)=>a+r()*(b-a);
const dist2=(a,b)=>{const x=a.x-b.x,y=a.y-b.y;return x*x+y*y};

window.Comet.random={seeded,clamp,rand,dist2};
})();
