const $=id=>document.getElementById(id),dc=$('dealerCards'),pc=$('playerCards'),dt=$('dealerTotal'),pt=$('playerTotal'),st=$('status'),fs=$('bjStats'),balanceEl=$('balance'),betSel=$('bet');
const dealBtn=$('deal'),hitBtn=$('hit'),standBtn=$('stand'),doubleBtn=$('double');
const ranks=['A','2','3','4','5','6','7','8','9','10','J','Q','K'],suits=['S','H','D','C'];
let shoe=[],run=0,dealer=[],player=[],round=false,dealerHidden=true,bet=15,canDouble=false,bank=100;
const minBet=15;
const val=r=>r==='A'?11:['K','Q','J','10'].includes(r)?10:+r;
const hiLo=r=>r==='A'||['10','J','Q','K'].includes(r)?-1:(+r>=2&&+r<=6?1:0);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function buildShoe(){shoe=[];for(let d=0;d<6;d++)for(const s of suits)for(const r of ranks)shoe.push({r,s,v:val(r)});shuffle(shoe);run=0;updateStats()}
function draw(){if(shoe.length<52)buildShoe();const c=shoe.pop();run+=hiLo(c.r);updateStats();return c}
function total(h){let t=h.reduce((n,c)=>n+c.v,0),a=h.filter(c=>c.r==='A').length;while(t>21&&a){t-=10;a--}return t}
function showHand(el,hand,hideSecond){el.innerHTML='';hand.forEach((c,i)=>{const d=document.createElement('span');d.className='card-chip'+(hideSecond&&i===1?' hidden-chip':'');d.textContent=hideSecond&&i===1?'??':c.r+c.s;el.appendChild(d)})}
function fillBets(){
  const prev=+betSel.value||minBet;
  betSel.innerHTML='';
  for(let b=minBet;b<=bank;b+=5){const o=document.createElement('option');o.value=b;o.textContent='$'+b;betSel.appendChild(o)}
  betSel.value=Math.min(prev,bank);
  if(!betSel.value&&betSel.options.length)betSel.value=betSel.options[betSel.options.length-1].value;
}
function updateStats(){
  const decks=Math.max(shoe.length/52,0.25),trueCount=(run/decks).toFixed(1);
  fs.textContent=`Running: ${run} | True: ${trueCount} | Balance: $${bank} | Bet: $${bet}`;
  balanceEl.textContent=`Balance: $${bank}`;
}
function render(){showHand(dc,dealer,dealerHidden);showHand(pc,player,false);dt.textContent='Total: '+(dealerHidden&&dealer[0]?dealer[0].v:total(dealer));pt.textContent='Total: '+total(player)}
function setButtons(inRound){
  hitBtn.disabled=!inRound;
  standBtn.disabled=!inRound;
  doubleBtn.disabled=!(inRound&&canDouble&&bank>=bet);
  dealBtn.disabled=inRound||bank<minBet;
  betSel.disabled=inRound||bank<minBet;
}
function finish(msg,outcome='lose'){
  round=false;
  dealerHidden=false;
  if(outcome==='win')bank+=bet*2;
  if(outcome==='blackjack')bank+=Math.floor(bet*2.5);
  if(outcome==='push')bank+=bet;
  setButtons(false);
  fillBets();
  updateStats();
  st.textContent=bank<minBet?msg+' | Out of funds':msg;
  render();
}
function dealerPlay(){
  dealerHidden=false;
  while(total(dealer)<17)dealer.push(draw());
  const p=total(player),d=total(dealer);
  if(d>21||p>d)finish('You win','win');
  else if(p<d)finish('Dealer wins','lose');
  else finish('Push','push');
}
function startRound(){
  if(bank<minBet){st.textContent='Not enough balance to bet';setButtons(false);return}
  const chosen=+betSel.value;
  if(!Number.isFinite(chosen)||chosen<minBet||chosen>bank||chosen%5!==0){st.textContent='Pick a valid bet';return}
  bet=chosen;
  bank-=bet;
  player=[draw(),draw()];dealer=[draw(),draw()];round=true;dealerHidden=true;canDouble=true;
  setButtons(true);
  updateStats();
  st.textContent='Your turn';
  render();
  const p=total(player),d=total(dealer);
  if(p===21||d===21){
    dealerHidden=false;
    if(p===21&&d!==21)finish('Blackjack! You win','blackjack');
    else if(d===21&&p!==21)finish('Dealer blackjack','lose');
    else finish('Push','push');
  }
}
function hit(){if(!round)return;player.push(draw());canDouble=false;setButtons(true);render();if(total(player)>21)finish('Bust - dealer wins','lose')}
function stand(){if(!round)return;dealerPlay()}
function doubleDown(){
  if(!round||!canDouble||bank<bet)return;
  bank-=bet;
  bet*=2;
  player.push(draw());
  canDouble=false;
  updateStats();
  render();
  if(total(player)>21)finish('Bust on double','lose');
  else dealerPlay();
}

betSel.onchange=()=>{bet=+betSel.value||minBet;updateStats()};
dealBtn.onclick=startRound;hitBtn.onclick=hit;standBtn.onclick=stand;doubleBtn.onclick=doubleDown;
buildShoe();fillBets();setButtons(false);updateStats();render();
