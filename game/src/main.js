(function(){
const {createRenderer}=window.Comet.render;
const {createWorld}=window.Comet.world;
const {createAudio}=window.Comet.audio;
const {createInput}=window.Comet.input;
const {seeded,clamp}=window.Comet.random;
const {W,H,TUNE}=window.Comet.config;
const canvas=document.querySelector('#game'),audio=createAudio(),input=createInput(canvas,()=>audio.ready()),renderer=createRenderer(canvas);let rng=seeded(0xC0A37),sim=createWorld(rng),world=sim.w,screen='title',last=performance.now(),lastScore=0,lastWave=1,lastLives=3;const params=new URLSearchParams(location.search),shot=params.get('shot');
function bestScore(){try{return Number(localStorage.getItem('cometCourierBest')||0)||0}catch{return 0}}
function saveBest(){try{if(world.score>bestScore())localStorage.setItem('cometCourierBest',String(world.score))}catch{}}
function start(){rng=seeded(0xC0A37+Math.floor(performance.now()));sim=createWorld(rng);world=sim.w;screen='play';lastScore=0;lastWave=1;lastLives=3}
function setShot(){
if(!shot)return;
if(shot==='title'){screen='title';return}
screen='play';world.wave=shot==='surge'?5:shot==='over'?4:2;world.notice=shot==='surge'?2.4:0;
world.player.x=410;world.player.y=350;world.player.vx=0;world.player.vy=0;
world.score=shot==='play'?320:shot==='surge'?1280:960;world.collected=shot==='play'?19:shot==='surge'?55:43;world.mult=6;
world.player.tail=Array.from({length:shot==='over'?22:28},(_,i)=>({x:410-i*8,y:350+Math.sin(i*.55)*10}));
world.asteroids=[];const points=shot==='surge'?[[70,90],[210,540],[340,100],[475,550],[610,95],[745,545],[890,100],[155,300],[805,300],[320,220],[650,430],[500,165],[460,500]]:[[90,110],[870,120],[120,540],[840,530],[300,95],[700,545],[900,330]];
for(const [i,pos] of points.entries())world.asteroids.push({x:pos[0],y:pos[1],r:22+(i%3)*4,rot:i*.7,spin:.35,craters:[{a:.5,r:.22},{a:2.4,r:.17},{a:4.3,r:.14}],vx:shot==='surge'?(i%2?18:-18):0,vy:shot==='surge'?(i%2?-12:12):0});
world.shards=[[180,260],[760,260],[550,500],[510,205],[305,450],[840,390],[120,390],[700,410]].map(([x,y],i)=>({x,y,r:i===5?11:8,gold:i===5,spin:i*.8,age:0,vx:0,vy:0}));
if(shot==='over'){world.lives=0;world.over=true;screen='over'}
}
setShot();
function frame(now){const dt=Math.min(.035,(now-last)/1000||0);last=now;
if(input.consume('m')){const muted=audio.toggle();canvas.dataset.muted=String(muted)}if(input.consume('p')&&screen==='play')screen='paused';else if(input.consume('p')&&screen==='paused')screen='play';
if(screen==='title'){const t=now/1000,target={x:480+Math.cos(t*.63)*190,y:350+Math.sin(t*.91)*100};world.player.x=target.x;world.player.y=target.y;let follow={x:world.player.x,y:world.player.y};for(const tail of world.player.tail){const dx=follow.x-tail.x,dy=follow.y-tail.y,d=Math.hypot(dx,dy)||1;tail.x+=dx/d*(d-15)*.12;tail.y+=dy/d*(d-15)*.12;follow=tail}world.asteroids=[];world.shards=[];for(let i=0;i<4;i++)world.asteroids.push({x:(i*233+now*.025)%1000,y:(i*157+90)%640,r:23,rot:t+i,spin:.6,craters:[{a:.2,r:.23},{a:2.8,r:.15}],vx:0,vy:0});world.shards=[{x:600+Math.sin(t)*90,y:300+Math.cos(t*.8)*100,r:9,gold:false,spin:t}];if(input.consume('enter')||input.consume(' ')||input.consume('click'))start()}
if(screen==='play'){let target=input.mouse.active?input.mouse:{x:world.player.x,y:world.player.y};const k=input.keys,speed=TUNE.playerSpeed*dt;if(k.has('a')||k.has('arrowleft'))target={...target,x:world.player.x-speed};if(k.has('d')||k.has('arrowright'))target={...target,x:world.player.x+speed};if(k.has('w')||k.has('arrowup'))target={...target,y:world.player.y-speed};if(k.has('s')||k.has('arrowdown'))target={...target,y:world.player.y+speed};if((input.consume(' ')||input.consume('click'))&&world.cool<=0){world.dash=TUNE.dashSeconds;world.cool=TUNE.dashCooldown;world.invuln=Math.max(world.invuln,.34);audio.dash()}world.hit=false;world.pickup=false;sim.step(dt,{x:clamp(target.x,18,W-18),y:clamp(target.y,26,H-20)});if(world.pickup)audio.pickup(world.mult);if(world.hit)audio.hit();if(world.wave!==lastWave){lastWave=world.wave;audio.wave()}if(world.score>lastScore){lastScore=world.score;saveBest()}if(world.over){screen='over';audio.over()}}
if(screen==='over'&&(input.consume('r')||input.consume('click')))start();renderer.render(world,screen,dt,bestScore(),canvas.dataset.muted==='true');input.clear();requestAnimationFrame(frame)}
requestAnimationFrame(frame);

window.Comet.main={};
})();
