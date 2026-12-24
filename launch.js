(() => {
  const container = document.getElementById('launch');
  const motion = document.getElementById('motion');
  const caption = document.getElementById('caption');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  container.innerHTML = mission.render('assets/lunar-base.webp');
  const scene = container.querySelector('svg');
  const duration = mission.seconds / mission.steps.length;
  const buttons = mission.steps.map(([name], index) => {
    const button = document.createElement('button');
    button.innerHTML = `<span>0${index + 1}</span>${name}`;
    motion.before(button);
    button.onclick = () => {
      // When paused, show a representative frame instead of the transition.
      const offset = scene.animationsPaused() ? [1, 1.5, 2, 2.6][index] : 0;
      scene.setCurrentTime(index * duration + offset);
      update();
    };
    return button;
  });

  let active = -1;
  let timer;
  function update() {
    const index = Math.floor((scene.getCurrentTime() % mission.seconds) / duration);
    if (active === index) return;
    active = index;
    buttons.forEach((button,i) => button.setAttribute('aria-pressed', i === active));
    caption.textContent = mission.steps[active][1];
  }
  function setPaused(paused) {
    clearInterval(timer);
    if (paused) scene.pauseAnimations();
    else {
      scene.unpauseAnimations();
      timer = setInterval(update, 100);
    }
    motion.textContent = paused ? '▶' : 'Ⅱ';
    motion.title = paused ? 'Play animation' : 'Pause animation';
    motion.setAttribute('aria-label', motion.title);
    update();
  }
  motion.onclick = () => setPaused(!scene.animationsPaused());
  reduced.addEventListener('change', event => setPaused(event.matches));
  setPaused(reduced.matches);
})();
