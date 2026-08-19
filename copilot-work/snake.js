const c=document.getElementById('snake'),x=c.getContext('2d'),s=document.getElementById('snakeStats');
const size=20,cols=Math.floor(c.width/size),rows=Math.floor(c.height/size);
let snake,dir,next,food,score,over,tick;
const rnd=n=>Math.floor(Math.random()*n);
function spawnFood(){do{food={x:rnd(cols),y:rnd(rows)}}while(snake.some(p=>p.x===food.x&&p.y===food.y))}
function reset(){snake=[{x:8,y:10},{x:7,y:10},{x:6,y:10}];dir={x:1,y:0};next={x:1,y:0};score=0;over=false;tick=0;spawnFood();s.textContent='Score 0'}
function drawCell(px,py,color){x.fillStyle=color;x.fillRect(px*size+1,py*size+1,size-2,size-2)}
function draw(){
  x.fillStyle='#121821';x.fillRect(0,0,c.width,c.height);
  x.strokeStyle='#1f2b3c';x.lineWidth=1;
  for(let i=1;i<cols;i++){x.beginPath();x.moveTo(i*size,0);x.lineTo(i*size,c.height);x.stroke()}
  for(let i=1;i<rows;i++){x.beginPath();x.moveTo(0,i*size);x.lineTo(c.width,i*size);x.stroke()}
  drawCell(food.x,food.y,'#ff6a5e');
  snake.forEach((p,i)=>drawCell(p.x,p.y,i?'#6ba8ff':'#9dc4ff'));
  if(over){x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,c.width,c.height);x.fillStyle='#fff';x.font='bold 30px sans-serif';x.fillText('GAME OVER',c.width/2-108,c.height/2-8);x.font='16px sans-serif';x.fillText('Press Enter to restart',c.width/2-78,c.height/2+22)}
}
function step(){
  tick++;if(!over&&tick%6===0){
    dir=next;
    const head={x:snake[0].x+dir.x,y:snake[0].y+dir.y};
    if(head.x<0||head.y<0||head.x>=cols||head.y>=rows||snake.some(p=>p.x===head.x&&p.y===head.y))over=true;
    else{
      snake.unshift(head);
      if(head.x===food.x&&head.y===food.y){score++;spawnFood();s.textContent='Score '+score}
      else snake.pop();
    }
  }
  draw();requestAnimationFrame(step);
}
addEventListener('keydown',e=>{
  if(e.key==='ArrowUp'&&dir.y!==1)next={x:0,y:-1};
  if(e.key==='ArrowDown'&&dir.y!==-1)next={x:0,y:1};
  if(e.key==='ArrowLeft'&&dir.x!==1)next={x:-1,y:0};
  if(e.key==='ArrowRight'&&dir.x!==-1)next={x:1,y:0};
  if(over&&e.key==='Enter')reset();
});
reset();step();
