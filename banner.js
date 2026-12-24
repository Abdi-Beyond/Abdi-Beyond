// Sample the actual logo silhouettes on a monospace grid. Each occupied
// cell becomes a moving glyph, with a short scatter between technologies.
(() => {
  const canvas = document.getElementById('ascii');
  const ctx = canvas.getContext('2d');
  const grid = document.createElement('canvas');
  const sample = grid.getContext('2d', {willReadFrequently:true});
  const cols = 120, rows = 46;
  const glyphs = '01=+x%#@&0{}#*';
  const rand = n => Math.abs(Math.sin(n*128.29)*10000)%1;
  const palette = ['#6ceaff','#fff2de','#6abcff','#88acff','#ffc66d','#a3c8ff',
    '#eeeef9','#5ceba1','#83caff','#ffad61','#ffdb75','#78bfff'];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches, active = 0, previous, elapsed = 0, last = 0;
  const shapes = [];
  const cycle = [0,2,3,4,5,6,7,8,9,1,10,11];

  function sampleLogo(file) {
    grid.width = grid.height = 384;
    sample.scale(16,16);
    sample.fill(new Path2D(logoPaths[file]));
    const pixels = sample.getImageData(0,0,384,384).data;
    let top=384, bottom=0;
    for(let y=0;y<384;y++) for(let x=0;x<384;x++){
      if(pixels[(y*384+x)*4+3]>100){top=Math.min(top,y);bottom=Math.max(bottom,y)}
    }
    const size = Math.min(1180, 676*384/(bottom-top+1));
    const cells=[];
    for(let row=0;row<rows;row++) for(let col=0;col<cols;col++){
      const x=Math.floor(((col+.5-cols/2)*12/size+.5)*384);
      const y=Math.floor(((row+.5-rows/2)*18/size+.5)*384);
      if(x<0||y<0||x>=384||y>=384)continue;
      const alpha=pixels[(y*384+x)*4+3];
      if(alpha>60) cells.push({col,row,seed:rand(row*cols+col),alpha:alpha/255});
    }
    return cells;
  }
  const buttons = PROFILE.stack.map(([file,,label],index)=>{
    const img=new Image();
    img.alt='';
    shapes[index]=sampleLogo(file);
    img.src='assets/'+file+'.svg';
    const button=document.createElement('button');
    button.append(img);
    button.title=label;
    button.setAttribute('aria-label',label);
    button.onclick=()=>choose(index);
    document.getElementById('stack').append(button);
    return button;
  });
  const command=document.getElementById('command');
  const details=document.getElementById('details');
  const motion=document.getElementById('motion');
  function choose(index){
    previous=active===index?undefined:active;
    active=index;
    elapsed=0;
    const [,id,label]=PROFILE.stack[index];
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
    details.href='#'+id;
    details.textContent='Explore '+label+' ↗';
    canvas.style.setProperty('--glow',palette[index]+'19');
    paint();
  }
  function drawShape(index,scatter){
    if(!shapes[index])return;
    ctx.font='bold 20px monospace';
    for(const {col,row,seed,alpha} of shapes[index]){
      const shift=Math.min(1,scatter*(1+seed));
      const wave=Math.sin(col*.083+row*.12-elapsed*.002);
      const n=Math.floor(seed*97+elapsed*.0009+wave*2);
      ctx.fillStyle=wave>.91?'#ebffff':palette[index];
      ctx.globalAlpha=alpha*(1-shift)*(.63+seed*.37);
      ctx.fillText(glyphs[n%glyphs.length]||'+',col*12+shift*(seed-.5)*480,
        row*18+16+shift*(rand(seed)-.5)*840);
    }
  }
  function paint(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.font='18px monospace';
    ctx.fillStyle=palette[active];
    for(let i=1;i<360;i++){
      const x=rand(i)*cols|0;
      const y=(rand(i+12)*rows+elapsed*.001*(1+rand(i)))%rows|0;
      ctx.globalAlpha=.07+rand(i+42)*.28;
      ctx.fillText('.:01+;/-'[i%8],x*12,y*18+16);
    }
    const transition = paused||previous===undefined ? 1 : Math.min(1,elapsed/850);
    if(transition<1)drawShape(previous,transition);
    drawShape(active,1-transition);
    ctx.globalAlpha=1;
    const line=PROFILE.stack[active][3];
    command.textContent=paused?line:line.slice(0,Math.floor(elapsed/32));
  }
  function tick(now){
    if(!paused && now-last>=55 && !document.hidden){
      elapsed+=Math.min(100,now-last);
      last=now;
      if(elapsed>5500)choose(cycle[(cycle.indexOf(active)+1)%cycle.length]);
      else paint();
    }
    if(!paused)requestAnimationFrame(tick);
  }
  function setPaused(value){
    paused=value;
    motion.textContent=paused?'▶':'Ⅱ';
    motion.title=paused?'Play skill animation':'Pause skill animation';
    motion.setAttribute('aria-label',motion.title);
    canvas.parentElement.classList.toggle('paused',paused);
    if(paused)paint();
    else requestAnimationFrame(tick);
  }
  motion.onclick=()=>setPaused(!paused);
  reduced.addEventListener('change',e=>setPaused(e.matches));
  choose(0);
  setPaused(paused);
})();
