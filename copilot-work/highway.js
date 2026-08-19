const c=document.getElementById('road'),x=c.getContext('2d'),s=document.getElementById('simStats');
const W=c.width,H=c.height,laneW=(W-72)/4,leftEdge=36,p={x:W/2-14,y:H-108,w:28,h:48};
let speed=4,score=0,spawn=0,dash=0,over=false,rpm=1600;
const maxRoadSpeed=12,maxSpeedMph=150,idleRpm=900,maxRpm=7000;
const sameDirMph=55,sameRoadSpeed=sameDirMph/maxSpeedMph*maxRoadSpeed;
const keys={ArrowLeft:false,ArrowRight:false,ArrowUp:false,ArrowDown:false},obs=[];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
const mph=()=>clamp(speed/maxRoadSpeed*maxSpeedMph,0,maxSpeedMph);
function updateDash(accel=0,throttle=0){
  const speedMph=mph();
  const targetRpm=idleRpm+(speedMph/maxSpeedMph)*3400+throttle*1200+Math.max(0,accel)*14000;
  rpm=clamp(rpm*0.78+targetRpm*0.22,idleRpm,maxRpm);
  s.textContent=`Score ${Math.floor(score)}`;
}
function addObj(){
  if(Math.random()<0.65){
    const lane=Math.random()<0.5?2:3,w=28,h=48;
    obs.push({x:leftEdge+lane*laneW+(laneW-w)/2,y:-h,w,h,car:true,sameDir:true,v:(Math.random()-.5)*.35});
  }else{
    const lane=Math.floor(Math.random()*2),car=Math.random()<0.55;
    const w=car?28:20,h=car?48:28;
    obs.push({x:leftEdge+lane*laneW+(laneW-w)/2,y:-h,w,h,car,sameDir:false,v:Math.random()*2.2});
  }
}
function drawRoad(){
  x.fillStyle='#294a2f';x.fillRect(0,0,W,H);
  x.fillStyle='#2f333b';x.fillRect(36,0,W-72,H);
  x.fillStyle='#9aa3b1';x.fillRect(34,0,2,H);x.fillRect(W-36,0,2,H);
  x.strokeStyle='#e9edf5';x.lineWidth=2;x.setLineDash([16,16]);x.lineDashOffset=-dash;
  for(let i=1;i<4;i++){x.beginPath();x.moveTo(36+i*(W-72)/4,0);x.lineTo(36+i*(W-72)/4,H);x.stroke()}
  x.setLineDash([]);
  x.strokeStyle='#f0d35f';x.lineWidth=3;x.beginPath();x.moveTo(36+2*(W-72)/4,0);x.lineTo(36+2*(W-72)/4,H);x.stroke();
}
function drawMeters(){
  const speedMph=Math.round(mph()),rpmShown=Math.round(rpm/10)*10;
  const baseW=160,barH=8,mx=W/2-baseW/2,my=p.y+p.h+6;
  x.fillStyle='rgba(9,12,18,.85)';x.fillRect(mx-8,my-10,baseW+16,34);
  x.fillStyle='#d7dbe3';x.font='11px sans-serif';
  x.fillText(`SPD ${speedMph} mph`,mx,my-1);
  x.fillText(`RPM ${rpmShown}`,mx+84,my-1);
  x.fillStyle='#2a313d';x.fillRect(mx,my+2,74,barH);x.fillRect(mx+84,my+2,74,barH);
  x.fillStyle='#5e7aff';x.fillRect(mx,my+2,74*(speedMph/maxSpeedMph),barH);
  x.fillStyle='#f0b34a';x.fillRect(mx+84,my+2,74*(rpm/maxRpm),barH);
  x.setLineDash([]);
}
function draw(){
  drawRoad();
  for(const o of obs){x.fillStyle=o.sameDir?'#8c98ab':(o.car?'#d84a4a':'#f0b34a');x.fillRect(o.x,o.y,o.w,o.h)}
  x.fillStyle='#5e7aff';x.fillRect(p.x,p.y,p.w,p.h);
  drawMeters();
  if(over){x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='bold 30px sans-serif';x.fillText('CRASH',W/2-62,H/2-8);x.font='16px sans-serif';x.fillText('Press Enter to restart',W/2-78,H/2+22)}
}
function step(){
  if(over){updateDash(0,0);return draw()}
  const prevSpeed=speed;
  const throttle=keys.ArrowUp?1:0;
  if(keys.ArrowUp)speed=clamp(speed+.06,2,maxRoadSpeed);else speed=clamp(speed-.01,2,maxRoadSpeed);
  if(keys.ArrowDown)speed=clamp(speed-.09,2,maxRoadSpeed);
  const accel=Math.max(0,speed-prevSpeed);
  const steer=2.5+speed*.2;
  if(keys.ArrowLeft)p.x-=steer;
  if(keys.ArrowRight)p.x+=steer;
  p.x=clamp(p.x,40,W-40-p.w);
  spawn+=speed;dash+=speed*.55;
  if(spawn>48){spawn=0;addObj()}
  for(const o of obs)o.y+=o.sameDir?(speed-sameRoadSpeed+o.v):(speed+o.v);
  while(obs[0]&&(obs[0].y>H+60||obs[0].y<-80))obs.shift();
  for(const o of obs)if(hit(p,o)){over=true;break}
  score+=speed*.12;
  updateDash(accel,throttle);
  draw();
}
function reset(){speed=4;score=0;spawn=0;dash=0;over=false;rpm=1600;obs.length=0;p.x=W/2-14;updateDash(0,0)}
addEventListener('keydown',e=>{if(e.key in keys)keys[e.key]=true;if(over&&e.key==='Enter')reset()});
addEventListener('keyup',e=>{if(e.key in keys)keys[e.key]=false});
updateDash(0,0);
(function loop(){step();requestAnimationFrame(loop)})();
