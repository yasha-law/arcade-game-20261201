(function(){
const W=960,H=640,TAU=Math.PI*2;
const TUNE={playerSpeed:330,ease:5.2,tailGap:15,shardEvery:1.45,asteroidEvery:2.1,waveSeconds:19,dashSeconds:.24,dashCooldown:2,invuln:2,lives:3,maxTail:60};
const COLORS={ink:'#090b25',cyan:'#75f7ff',white:'#f4ffff',amber:'#ffc65c',gold:'#ffe59a',rose:'#ff687d',muted:'#8b91bb'};

window.Comet.config={W,H,TAU,TUNE,COLORS};
})();
