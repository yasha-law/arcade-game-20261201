(function(){
function createInput(canvas,onGesture){const keys=new Set(),mouse={x:480,y:350,active:false},pressed=new Set();const pos=e=>{const r=canvas.getBoundingClientRect();mouse.x=(e.clientX-r.left)*960/r.width;mouse.y=(e.clientY-r.top)*640/r.height;mouse.active=true};window.addEventListener('keydown',e=>{if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault();if(!keys.has(e.key.toLowerCase()))pressed.add(e.key.toLowerCase());keys.add(e.key.toLowerCase());onGesture()});window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));canvas.addEventListener('pointermove',pos);canvas.addEventListener('pointerdown',e=>{pos(e);pressed.add('click');onGesture()});return{keys,mouse,pressed,consume(k){if(pressed.has(k)){pressed.delete(k);return true}return false},clear(){pressed.clear()}}}

window.Comet.input={createInput};
})();
