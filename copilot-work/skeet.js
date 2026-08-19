const c=document.getElementById('skeet'),x=c.getContext('2d'),s=document.getElementById('skeetStats');
let aimX=c.width/2,aimY=c.height/2,hits=0,misses=0,disc=null;
const g=.14,rand=n=>Math.random()*n;
function launch(){
  const side=Math.floor(Math.random()*3);
  const baseY=c.height-30-rand(26);
  if(side===0)disc={x:24,y:baseY,vx:3.4+rand(1.6),vy:-5.8-rand(1.2),r:12};
  else if(side===1)disc={x:c.width-24,y:baseY,vx:-3.4-rand(1.6),vy:-5.8-rand(1.2),r:12};
  else disc={x:c.width/2,y:c.height-26,vx:(rand(3)-1.5),vy:-6.6-rand(1.4),r:12};
}
function draw(){
  x.clearRect(0,0,c.width,c.height);
  x.fillStyle='#87b8ff';x.fillRect(0,0,c.width,c.height*.72);
  x.fillStyle='#3f5f30';x.fillRect(0,c.height*.72,c.width,c.height*.28);
  if(disc){x.beginPath();x.arc(disc.x,disc.y,disc.r,0,7);x.fillStyle='#ff9a3d';x.fill();x.strokeStyle='#222';x.stroke()}
  x.strokeStyle='#fff';x.lineWidth=2;
  x.beginPath();x.arc(aimX,aimY,14,0,7);x.stroke();
  x.beginPath();x.moveTo(aimX-20,aimY);x.lineTo(aimX+20,aimY);x.moveTo(aimX,aimY-20);x.lineTo(aimX,aimY+20);x.stroke();
}
function step(){
  if(disc){
    disc.x+=disc.vx;disc.y+=disc.vy;disc.vy+=g;
    if(disc.y>c.height+disc.r||disc.x<-30||disc.x>c.width+30){disc=null;misses++;s.textContent=`Hits ${hits} | Misses ${misses}`}
  }
  draw();requestAnimationFrame(step);
}
function shoot(){
  if(!disc)return;
  const dx=aimX-disc.x,dy=aimY-disc.y;
  if(Math.hypot(dx,dy)<=disc.r+12){hits++;disc=null;s.textContent=`Hits ${hits} | Misses ${misses}`}
}
c.addEventListener('mousemove',e=>{const b=c.getBoundingClientRect();aimX=(e.clientX-b.left)*(c.width/b.width);aimY=(e.clientY-b.top)*(c.height/b.height)});
c.addEventListener('click',shoot);
addEventListener('keydown',e=>{if(e.code==='Space'&&!disc){e.preventDefault();launch()}});
launch();step();
