(function(){
function createAudio(){let ctx=null,muted=false;function ready(){if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(A)ctx=new A()}if(ctx?.state==='suspended')ctx.resume()}function tone(f,d=.12,type='sine',vol=.045,slide=0){if(!ctx||muted)return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+d)}return{ready,toggle(){muted=!muted;return muted},pickup(n=0){tone(480+n*26,.11,'triangle',.04,260)},dash(){tone(210,.3,'sawtooth',.035,580)},hit(){tone(105,.32,'sine',.09,-55)},wave(){[440,554,659,880].forEach((f,i)=>setTimeout(()=>tone(f,.24,'triangle',.05,120),i*90))},over(){[660,494,392,294].forEach((f,i)=>setTimeout(()=>tone(f,.28,'sine',.05,-130),i*150))}}}

window.Comet.audio={createAudio};
})();
