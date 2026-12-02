(function(){
const {rand,clamp,dist2}=window.Comet.random;
const {W,H,TUNE}=window.Comet.config;
function createWorld(random){const w={player:{x:480,y:350,vx:0,vy:0,tail:[],angle:0},asteroids:[],shards:[],particles:[],score:0,lives:3,wave:1,collected:0,mult:2,elapsed:0,phase:0,dash:0,cool:0,invuln:0,shake:0,over:false,notice:2.4,seed:random};for(let i=0;i<9;i++)w.player.tail.push({x:480-i*10,y:350});
const edge=()=>{let s=Math.floor(random()*4);return s===0?{x:rand(random,0,W),y:-25}:s===1?{x:W+25,y:rand(random,0,H)}:s===2?{x:rand(random,0,W),y:H+25}:{x:-25,y:rand(random,0,H)}};
function asteroid(){const p=edge(),a=Math.atan2(H/2-p.y,W/2-p.x)+rand(random,-.65,.65),speed=(72+w.wave*7)*rand(random,.65,1.35);w.asteroids.push({...p,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,r:rand(random,19,34),rot:rand(random,0,6.28),spin:rand(random,-1,1),craters:Array.from({length:4},()=>({a:rand(random,0,6.28),r:rand(random,.12,.28)})),gold:false})}
function shard(gold=false){let x=rand(random,70,W-70),y=rand(random,80,H-70);if(gold&&w.asteroids.length){const a=w.asteroids[Math.floor(random()*w.asteroids.length)];x=clamp(a.x+rand(random,-68,68),45,W-45);y=clamp(a.y+rand(random,-68,68),50,H-50)}w.shards.push({x,y,vx:rand(random,-24,24),vy:rand(random,-24,24),r:gold?11:8,gold,spin:rand(random,0,6.28),age:0})}
function burst(x,y,color,n=10){for(let i=0;i<n;i++){const a=rand(random,0,6.28),s=rand(random,25,180);w.particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rand(random,.3,.9),max:.9,color,r:rand(random,1,4)})}}
function sever(index){const cut=Math.max(0,index);for(let i=cut;i<w.player.tail.length;i++)burst(w.player.tail[i].x,w.player.tail[i].y,'#ff7386',2);w.player.tail.length=cut;w.mult=Math.min(8,1+Math.floor(w.player.tail.length/5))}
function step(dt,target,dashing){if(w.over)return;w.elapsed+=dt;w.notice=Math.max(0,w.notice-dt);w.cool=Math.max(0,w.cool-dt);w.dash=Math.max(0,w.dash-dt);w.invuln=Math.max(0,w.invuln-dt);w.shake=Math.max(0,w.shake-dt*22);w.phase+=dt;
if(w.elapsed>=TUNE.waveSeconds){w.elapsed=0;w.wave++;w.notice=2.5;return 'wave'}
const surge=w.wave%5===0;const astInt=Math.max(.48,2.05-w.wave*.09)/(surge?.43:1),shardInt=Math.max(.65,1.5-w.wave*.035);if(w.phase>astInt){w.phase=0;asteroid();if(surge&&random()<.6)asteroid()}w.spawn=(w.spawn||0)+dt;if(w.spawn>shardInt){w.spawn=0;shard(random()<.055)}
const p=w.player,dx=target.x-p.x,dy=target.y-p.y,mag=Math.hypot(dx,dy)||1,accel=TUNE.ease*(w.dash>0?2:1);p.vx+=(dx/mag)*Math.min(mag,220)*accel*dt;p.vy+=(dy/mag)*Math.min(mag,220)*accel*dt;const max=TUNE.playerSpeed*(w.dash>0?2.3:1);let speed=Math.hypot(p.vx,p.vy);if(speed>max){p.vx*=max/speed;p.vy*=max/speed}p.x=clamp(p.x+p.vx*dt,18,W-18);p.y=clamp(p.y+p.vy*dt,26,H-20);if(speed>4)p.angle=Math.atan2(p.vy,p.vx);
let prev={x:p.x,y:p.y};for(let i=0;i<p.tail.length;i++){let t=p.tail[i],tx=prev.x-t.x,ty=prev.y-t.y,d=Math.hypot(tx,ty)||1,gap=TUNE.tailGap+Math.min(10,i*.08);t.x+=tx/d*(d-gap)*Math.min(1,dt*17);t.y+=ty/d*(d-gap)*Math.min(1,dt*17);prev=t}
for(const a of w.asteroids){a.x+=a.vx*dt;a.y+=a.vy*dt;a.rot+=a.spin*dt}w.asteroids=w.asteroids.filter(a=>a.x>-70&&a.x<W+70&&a.y>-70&&a.y<H+70);
for(const s of w.shards){s.x+=s.vx*dt;s.y+=s.vy*dt;s.spin+=dt*2;s.age+=dt;if(s.x<18||s.x>W-18)s.vx*=-1;if(s.y<28||s.y>H-18)s.vy*=-1;}
for(let i=w.shards.length-1;i>=0;i--){const s=w.shards[i];if(dist2(p,s)<(s.r+15)**2){w.score+=(s.gold?50:10)*w.mult;w.collected++;p.tail.push({x:p.x,y:p.y});w.mult=Math.min(8,1+Math.floor(p.tail.length/5));burst(s.x,s.y,s.gold?'#ffe59a':'#ffc65c',12);w.shards.splice(i,1);w.pickup=true}}
for(const a of w.asteroids){let headHit=false;if(w.invuln<=0&&dist2(p,a)<(a.r+10)**2){w.lives--;w.invuln=TUNE.invuln;w.shake=12;sever(Math.floor(p.tail.length/2));burst(p.x,p.y,'#ff687d',25);w.hit=true;headHit=true;if(w.lives<=0)w.over=true}if(!headHit){for(let i=0;i<p.tail.length;i++){if(dist2(p.tail[i],a)<(a.r+4)**2){sever(i);w.shake=4;break}}}if(w.over)break}
for(const q of w.particles){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.97;q.vy*=.97;q.life-=dt}w.particles=w.particles.filter(q=>q.life>0);return null}
return{w,step,burst,asteroid,shard};}

window.Comet.world={createWorld};
})();
