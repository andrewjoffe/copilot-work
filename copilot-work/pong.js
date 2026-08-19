const c=document.getElementById('pong'),x=c.getContext('2d'),s=document.getElementById('score');
let py=170,cy=170,bx=380,by=210,vx=4,vy=3,ps=0,cs=0;
const ph=80,pw=10,r=7,inset=24,keys={up:false,down:false};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function reset(d=1){bx=c.width/2;by=c.height/2;vx=4*d;vy=(Math.random()*4-2)||2}
function step(){
  if(keys.up)py-=5;
  if(keys.down)py+=5;
  py=clamp(py,0,c.height-ph);
  bx+=vx;by+=vy;if(by<r||by>c.height-r)vy*=-1;
  cy+=((by-ph/2)-cy)*0.08;
  cy=clamp(cy,0,c.height-ph);
  if(bx<inset+pw+r&&bx>inset&&by>py&&by<py+ph){bx=inset+pw+r;vx=Math.abs(vx)*1.02;vy*=1.02}
  if(bx>c.width-inset-pw-r&&bx<c.width-inset&&by>cy&&by<cy+ph){bx=c.width-inset-pw-r;vx=-Math.abs(vx)*1.02;vy*=1.02}
  vx=clamp(vx,-11,11);vy=clamp(vy,-8,8);
  if(bx<0){cs++;reset(1)} if(bx>c.width){ps++;reset(-1)}
  s.textContent=`You ${ps} : ${cs} CPU`;
}
function draw(){
  x.clearRect(0,0,c.width,c.height);
  x.fillStyle='#d9eefc';x.fillRect(0,0,c.width,c.height);
  x.strokeStyle='#c5172e';x.lineWidth=4;x.beginPath();x.moveTo(c.width/2,0);x.lineTo(c.width/2,c.height);x.stroke();
  x.strokeStyle='#2f6cff';x.lineWidth=3;x.beginPath();x.moveTo(40,0);x.lineTo(40,c.height);x.moveTo(c.width-40,0);x.lineTo(c.width-40,c.height);x.stroke();
  x.strokeStyle='#c5172e';x.lineWidth=3;x.beginPath();x.arc(c.width/2,c.height/2,45,0,7);x.stroke();
  x.strokeStyle='#a2b7d1';x.lineWidth=2;x.strokeRect(1,1,c.width-2,c.height-2);
  x.fillStyle='#c5172e';x.fillRect(0,0,2,c.height);x.fillRect(c.width-2,0,2,c.height);
  x.fillStyle='#1f3f87';x.fillRect(inset,py,pw,ph);x.fillStyle='#444b59';x.fillRect(c.width-inset-pw,cy,pw,ph);
  x.beginPath();x.arc(bx,by,r,0,7);x.fillStyle='#fff';x.fill();
}
(function loop(){step();draw();requestAnimationFrame(loop)})();
function setY(clientY){const b=c.getBoundingClientRect();py=clamp(clientY-b.top-ph/2,0,c.height-ph)}
c.addEventListener('mousemove',e=>setY(e.clientY));
c.addEventListener('touchmove',e=>{setY(e.touches[0].clientY);e.preventDefault()},{passive:false});
addEventListener('keydown',e=>{if(e.key==='ArrowUp')keys.up=true;if(e.key==='ArrowDown')keys.down=true});
addEventListener('keyup',e=>{if(e.key==='ArrowUp')keys.up=false;if(e.key==='ArrowDown')keys.down=false});
