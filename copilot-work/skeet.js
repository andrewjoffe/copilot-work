const c=document.getElementById('skeet'),x=c.getContext('2d'),s=document.getElementById('skeetStats');
const ammoInfo=document.getElementById('ammoInfo'),ammoDots=document.getElementById('ammoDots'),reloadInfo=document.getElementById('reloadInfo'),reloadBar=document.getElementById('reloadBar');
let aimX=c.width/2,aimY=c.height/2,hits=0,misses=0,disc=null,bullets=4,reloading=false,reloadT=0,flash=0;
const g=.14,rand=n=>Math.random()*n;
const mag=4,reloadMs=1200;
function launch(){
  const side=Math.floor(Math.random()*3);
  const baseY=c.height-30-rand(26);
  if(side===0)disc={x:24,y:baseY,vx:3.4+rand(1.6),vy:-5.8-rand(1.2),r:12};
  else if(side===1)disc={x:c.width-24,y:baseY,vx:-3.4-rand(1.6),vy:-5.8-rand(1.2),r:12};
  else disc={x:c.width/2,y:c.height-26,vx:(rand(3)-1.5),vy:-6.6-rand(1.4),r:12};
}
function updateAmmo(){
  ammoInfo.textContent=`Mag: ${bullets}/${mag}`;
  ammoDots.textContent='|'.repeat(bullets)+'·'.repeat(mag-bullets);
  if(!reloading){reloadInfo.textContent='';reloadBar.style.width='0%'}
}
function startReload(){
  if(reloading||bullets===mag)return;
  reloading=true;reloadT=0;reloadInfo.textContent='Reloading...';
}
function draw(){
  x.clearRect(0,0,c.width,c.height);
  x.fillStyle='#87b8ff';x.fillRect(0,0,c.width,c.height*.72);
  x.fillStyle='#3f5f30';x.fillRect(0,c.height*.72,c.width,c.height*.28);
  if(disc){x.beginPath();x.arc(disc.x,disc.y,disc.r,0,7);x.fillStyle='#ff9a3d';x.fill();x.strokeStyle='#222';x.stroke()}
  const gunX=c.width/2,gunY=c.height-24,a=Math.atan2(aimY-gunY,aimX-gunX);
  x.lineCap='round';x.strokeStyle='#222';x.lineWidth=14;x.beginPath();x.moveTo(gunX,gunY);x.lineTo(gunX+Math.cos(a)*52,gunY+Math.sin(a)*52);x.stroke();
  x.fillStyle='#444';x.fillRect(gunX-16,gunY-8,32,16);
  if(flash>0){x.strokeStyle='rgba(255,245,180,.9)';x.lineWidth=3;x.beginPath();x.moveTo(gunX+Math.cos(a)*56,gunY+Math.sin(a)*56);x.lineTo(aimX,aimY);x.stroke();x.beginPath();x.arc(gunX+Math.cos(a)*56,gunY+Math.sin(a)*56,8+flash,0,7);x.fillStyle='rgba(255,220,80,.7)';x.fill();flash--}
  x.strokeStyle='#fff';x.lineWidth=2;
  x.beginPath();x.arc(aimX,aimY,14,0,7);x.stroke();
  x.beginPath();x.moveTo(aimX-20,aimY);x.lineTo(aimX+20,aimY);x.moveTo(aimX,aimY-20);x.lineTo(aimX,aimY+20);x.stroke();
}
function step(){
  if(reloading){
    reloadT+=16;
    reloadBar.style.width=Math.min(100,reloadT/reloadMs*100)+'%';
    if(reloadT>=reloadMs){reloading=false;bullets=mag;updateAmmo()}
  }
  if(disc){
    disc.x+=disc.vx;disc.y+=disc.vy;disc.vy+=g;
    if(disc.y>c.height+disc.r||disc.x<-30||disc.x>c.width+30){disc=null;misses++;s.textContent=`Hits ${hits} | Misses ${misses}`}
  }
  draw();requestAnimationFrame(step);
}
function shoot(){
  if(reloading)return;
  if(bullets<=0){startReload();return}
  bullets--;flash=4;updateAmmo();
  if(bullets===0)startReload();
  if(!disc)return;
  const dx=aimX-disc.x,dy=aimY-disc.y;
  if(Math.hypot(dx,dy)<=disc.r+12){hits++;disc=null;s.textContent=`Hits ${hits} | Misses ${misses}`}
}
c.addEventListener('mousemove',e=>{const b=c.getBoundingClientRect();aimX=(e.clientX-b.left)*(c.width/b.width);aimY=(e.clientY-b.top)*(c.height/b.height)});
c.addEventListener('click',shoot);
addEventListener('keydown',e=>{if(e.code==='Space'&&!disc){e.preventDefault();launch()}});
launch();updateAmmo();step();
