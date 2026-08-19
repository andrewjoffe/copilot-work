const $=id=>document.getElementById(id),dc=$('dealerCards'),pc=$('playerCards'),dt=$('dealerTotal'),pt=$('playerTotal'),st=$('status'),fs=$('bjStats');
const dealBtn=$('deal'),hitBtn=$('hit'),standBtn=$('stand'),doubleBtn=$('double');
const ranks=['A','2','3','4','5','6','7','8','9','10','J','Q','K'],suits=['S','H','D','C'];
let shoe=[],run=0,dealer=[],player=[],round=false,dealerHidden=true,bet=1,canDouble=false;
const val=r=>r==='A'?11:['K','Q','J','10'].includes(r)?10:+r;
const hiLo=r=>r==='A'||['10','J','Q','K'].includes(r)?-1:(+r>=2&&+r<=6?1:0);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function buildShoe(){shoe=[];for(let d=0;d<6;d++)for(const s of suits)for(const r of ranks)shoe.push({r,s,v:val(r)});shuffle(shoe);run=0;updateStats()}
function draw(){if(shoe.length<52)buildShoe();const c=shoe.pop();run+=hiLo(c.r);updateStats();return c}
function total(h){let t=h.reduce((n,c)=>n+c.v,0),a=h.filter(c=>c.r==='A').length;while(t>21&&a){t-=10;a--}return t}
function showHand(el,hand,hideSecond){el.innerHTML='';hand.forEach((c,i)=>{const d=document.createElement('span');d.className='card-chip'+(hideSecond&&i===1?' hidden-chip':'');d.textContent=hideSecond&&i===1?'??':c.r+c.s;el.appendChild(d)})}
function updateStats(){const decks=Math.max(shoe.length/52,0.25),trueCount=(run/decks).toFixed(1);fs.textContent=`Running: ${run} | True: ${trueCount}`}
function render(){showHand(dc,dealer,dealerHidden);showHand(pc,player,false);dt.textContent='Total: '+(dealerHidden&&dealer[0]?dealer[0].v:total(dealer));pt.textContent='Total: '+total(player)}
function setButtons(inRound){hitBtn.disabled=!inRound;standBtn.disabled=!inRound;doubleBtn.disabled=!(inRound&&canDouble)}
function finish(msg){round=false;dealerHidden=false;setButtons(false);st.textContent=msg;render()}
function dealerPlay(){dealerHidden=false;while(total(dealer)<17)dealer.push(draw());const p=total(player),d=total(dealer);if(d>21||p>d)finish('You win');else if(p<d)finish('Dealer wins');else finish('Push')}
function startRound(){player=[draw(),draw()];dealer=[draw(),draw()];round=true;dealerHidden=true;bet=1;canDouble=true;setButtons(true);st.textContent='Your turn';render();
  const p=total(player),d=total(dealer);if(p===21||d===21){dealerHidden=false;if(p===21&&d!==21)finish('Blackjack! You win');else if(d===21&&p!==21)finish('Dealer blackjack');else finish('Push')}}
function hit(){if(!round)return;player.push(draw());canDouble=false;setButtons(true);render();if(total(player)>21)finish('Bust - dealer wins')}
function stand(){if(!round)return;dealerPlay()}
function doubleDown(){if(!round||!canDouble)return;bet*=2;player.push(draw());canDouble=false;render();if(total(player)>21)finish('Bust on double');else dealerPlay()}

dealBtn.onclick=startRound;hitBtn.onclick=hit;standBtn.onclick=stand;doubleBtn.onclick=doubleDown;buildShoe();render();
