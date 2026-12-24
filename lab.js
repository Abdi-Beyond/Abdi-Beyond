// Draw a perspective mesh, painting nearer ridges over distant ones.
function landscape() {
  let svg = '<circle cx="362" cy="84" r="57" fill="#ff642b"/>';
  for (let z = 0; z < 36; z++) {
    const points = [];
    for (let i = 0; i <= 70; i++) {
      const x = i * 8;
      const peak = (cx, cz, w, d) => Math.exp(-(((x-cx)/w)**2 + ((z-cz)/d)**2));
      const height = 104*peak(269,12,80,10) + 74*peak(458,17,84,11)
        + 52*peak(135,19,76,10) + 39*peak(350,26,95,8);
      const y = 139 + z*2.25 - height*(1+.09*Math.sin(x/17+z/4)+.04*Math.cos(x/7-z/5)) + 6*Math.sin(x/35+z/4);
      points.push(x+','+y.toFixed(1));
    }
    svg += '<path d="M'+points.join(' ')+' V240 H0Z" fill="#faf9f5" stroke="#383935" stroke-width=".75"/>';
  }
  $('terrain').innerHTML = svg;
}
landscape();

// Isometric hardware, with a shared chassis and individual service symbols.
function rack(y, orange = false) {
  return `<g transform="translate(0 ${y})" stroke="#242524" stroke-width="1.7" stroke-linejoin="round">
    <path fill="${orange?'#ff763d':'#faf9f5'}" d="M7 29 60 2 113 29 60 56Z"/>
    <path fill="${orange?'#fb6024':'#eeeee9'}" d="M7 29 60 56V69L7 42Z"/>
    <path fill="${orange?'#ce4210':'#393a37'}" d="M60 56 113 29V42L60 69Z"/>
    <path stroke-width="3" d="M14 39l3 1.5m3 1.5 3 1.5m3 1.5 3 1.5"/>
    <path stroke="white" d="M96 44l10-5"/></g>`;
}
const icons = [
  rack(30)+rack(14)+'<path d="m36 43 23-12 10 5m-22 13 10 5 26-13m-8-3 8 3-1 5M36 38v5l8 3" fill="none" stroke="#252623" stroke-width="3"/>',
  rack(30)+rack(14,true)+'<text x="60" y="50" text-anchor="middle" transform="rotate(-14 60 43) skewX(-8)" font-family="Arial" font-size="26" font-weight="1000" font-style="italic">GO</text>',
  rack(30)+[0,1,2].map(i=>`<g transform="translate(${23+i*17} ${30-i*9})" stroke="#222" stroke-width="1.8" stroke-linejoin="round"><path fill="#ff7539" d="M0 0 9-5 49 15 40 20 0 0V20L40 40V20L49 15V35L40 40"/><path fill="#fff1df" d="M0 0 40 20V40L0 20Z"/><path fill="none" d="M0 0 20 23 40 20"/></g>`).join(''),
  rack(30)+[[18,34],[46,20],[46,49],[74,35]].map(([x,y])=>`<g transform="translate(${x} ${y})" stroke="#222" stroke-width="1.6"><path fill="#ff6b2b" d="M0 0 13-7 26 0V16L13 23 0 16Z"/><path fill="#ffac7b" d="M0 0 13-7 26 0 13 7Z"/><path fill="#de5019" d="M13 7 26 0V16L13 23Z"/></g>`).join(''),
  rack(30)+[48,33,18].map(y=>`<g transform="translate(60 ${y})" stroke="#222" stroke-width="1.8"><path fill="#e8e8e3" d="M-36 0v14a36 14 0 0 0 72 0V0"/><ellipse rx="36" ry="14" fill="#fff"/><circle cx="-23" cy="17" r="2" fill="#ff6523" stroke="none"/></g>`).join('')
];
const services = [
  ['Gateway','kong','Kong authenticates requests and limits bursts per client. The model assumes the gateway and API can accept the full slider range.'],
  ['Go API','golang','Validate the payment and its idempotency key in a Gin handler. Return 202 only after SQS accepts the message. A client retry must reuse the same key.'],
  ['SQS queue','sqs','Each accepted payment adds one message. Workers delete messages after a successful write. A visibility timeout allows another worker to retry if a pod exits.'],
  ['Go workers','kubernetes','Each pod runs a bounded pool of goroutines and handles up to 1,000 payments/s here. The simulated autoscaler targets 80% utilization, adds one pod per second and waits before scaling down.'],
  ['DynamoDB','dynamodb','Use a conditional write keyed by payment ID to prevent duplicate records on redelivery. The simulation assumes enough write capacity for all workers.']
];
const notes = $('notes');
function inspect(index) {
  const [name,id,description] = services[index];
  notes.hidden = false;
  notes.querySelector('strong').textContent = name;
  notes.querySelector('p').textContent = description;
  const link = notes.querySelector('a');
  link.href = '#'+id;
  link.textContent = 'Explore '+find(id).name+' ↓';
  nodes.forEach((node,i)=>node.setAttribute('aria-expanded',i===index));
  notes.scrollIntoView({block:'nearest'});
}
const nodes = services.map(([name],i)=>{
  const node = el('button',{className:'service',onclick:()=>{
    if(node.getAttribute('aria-expanded')==='true') closeNotes();
    else inspect(i);
  }});
  node.setAttribute('aria-expanded','false');
  node.innerHTML = `<svg viewBox="0 0 120 104" aria-hidden="true">${icons[i]}</svg><strong>${name}</strong><span></span>`;
  $('diagram').append(node);
  return node;
});
function closeNotes(){
  notes.hidden = true;
  nodes.forEach(node=>node.setAttribute('aria-expanded','false'));
}
notes.querySelector('button').onclick = closeNotes;

const fmt = n => n.toLocaleString('en-US');
let pods, queue, cooldown, writes, burst, timer;
function render(message) {
  const rate = +$('load').value;
  const strained = rate > pods*1000;
  $('rate').textContent = fmt(rate)+' req/s';
  const stats = [fmt(rate)+' req/s',fmt(rate)+' accepted/s',fmt(queue)+' queued',pods+' pods',fmt(writes)+' writes/s'];
  nodes.forEach((node,i)=>node.querySelector('span').textContent = stats[i]);
  const health = strained ? 'Overloaded' : queue ? 'Recovering' : 'Healthy';
  if ($('health').textContent !== health) $('health').textContent = health;
  $('health').classList.toggle('warn',strained || queue>0);
  $('diagram').style.setProperty('--speed', (1.6-rate/8000)+'s');
  if ($('event').textContent !== message) $('event').textContent = message;
  $('kill').disabled = pods<=1;
}
function resetLab(){
  $('load').value = writes = 2400;
  queue = cooldown = burst = 0;
  pods = 3;
  restart('Pipeline ready. Select a component to explore its design.');
}
function restart(message){
  clearInterval(timer);
  render(message);
  timer=setInterval(tick,1000);
}
function tick(){
  if (burst && --burst===0) $('load').value=2400;
  const rate = +$('load').value;
  const target = Math.max(3,Math.ceil(rate/800));
  if (pods===target && !queue && writes===rate && !burst) {
    render('Pipeline ready. Select a component to explore its design.');
    return;
  }
  // Account for the elapsed second before resizing for the next one.
  writes = Math.min(queue+rate,pods*1000);
  queue += rate-writes;
  let message = 'All payments processed. Queue empty.';
  if(pods<target){
    pods++;
    cooldown=6;
    message = 'Kubernetes scaled up to '+pods+' worker pods.';
  } else if(queue){
    cooldown=6;
    message = 'Draining queued payments with spare worker capacity.';
  } else if(pods>target && --cooldown<=0){
    pods--;
    cooldown=6;
    message = 'Low utilization. Scaled down to '+pods+' worker pods.';
  }
  render(message);
}
$('load').oninput = ()=>{
  burst=0;
  restart('Traffic changed. Checking worker capacity…');
};
$('spike').onclick = ()=>{
  $('load').value = 10000;
  burst=13;
  restart('Traffic spike for 12 seconds. Watch the queue and pod count.');
};
$('kill').onclick = ()=>{
  pods--;
  restart('Worker pod terminated. Kubernetes will reconcile the replica count.');
};
$('reset').onclick = resetLab;
resetLab();
