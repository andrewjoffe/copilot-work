const c=document.getElementById('road'),x=c.getContext('2d'),s=document.getElementById('simStats');
const W=c.width,H=c.height,laneW=W/4,p={x:W/2-14,y:H-64,w:28,h:48};
let speed=4,score=0,spawn=0,dash=0,over=false;
const keys={ArrowLeft:false,ArrowRight:false,ArrowUp:false,ArrowDown:false},obs=[];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function addObj(){
  const lane=Math.floor(Math.random()*4),car=Math.random()<0.65;
  const w=car?28:20,h=car?48:28;
  obs.push({x:lane*laneW+(laneW-w)/2,y:-h,w,h,car,v:Math.random()*2.2});
}
function drawRoad(){
  x.fillStyle='#294a2f';x.fillRect(0,0,W,H);
  x.fillStyle='#2f333b';x.fillRect(36,0,W-72,H);
  x.fillStyle='#9aa3b1';x.fillRect(34,0,2,H);x.fillRect(W-36,0,2,H);
  x.strokeStyle='#e9edf5';x.lineWidth=2;x.setLineDash([16,16]);x.lineDashOffset=-dash;
  for(let i=1;i<4;i++){x.beginPath();x.moveTo(36+i*(W-72)/4,0);x.lineTo(36+i*(W-72)/4,H);x.stroke()}
  x.setLineDash([]);
}
function draw(){
  drawRoad();
  for(const o of obs){x.fillStyle=o.car?'#d84a4a':'#f0b34a';x.fillRect(o.x,o.y,o.w,o.h)}
  x.fillStyle='#5e7aff';x.fillRect(p.x,p.y,p.w,p.h);
  if(over){x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='bold 30px sans-serif';x.fillText('CRASH',W/2-62,H/2-8);x.font='16px sans-serif';x.fillText('Press Enter to restart',W/2-78,H/2+22)}
}
function step(){
  if(over)return draw();
  if(keys.ArrowUp)speed=clamp(speed+.06,2,12);else speed=clamp(speed-.01,2,12);
  if(keys.ArrowDown)speed=clamp(speed-.09,2,12);
  const steer=2.5+speed*.2;
  if(keys.ArrowLeft)p.x-=steer;
  if(keys.ArrowRight)p.x+=steer;
  p.x=clamp(p.x,40,W-40-p.w);
  spawn+=speed;dash+=speed*.55;
  if(spawn>48){spawn=0;addObj()}
  for(const o of obs)o.y+=speed+o.v;
  while(obs[0]&&obs[0].y>H+60)obs.shift();
  for(const o of obs)if(hit(p,o)){over=true;break}
  score+=speed*.12;
  s.textContent=`Speed ${speed.toFixed(1)} | Score ${Math.floor(score)}`;
  draw();
}
function reset(){speed=4;score=0;spawn=0;dash=0;over=false;obs.length=0;p.x=W/2-14;s.textContent='Speed 4.0 | Score 0'}
addEventListener('keydown',e=>{if(e.key in keys)keys[e.key]=true;if(over&&e.key==='Enter')reset()});
addEventListener('keyup',e=>{if(e.key in keys)keys[e.key]=false});
(function loop(){step();requestAnimationFrame(loop)})();
