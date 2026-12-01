(() => {
  'use strict';

  const canvas = document.querySelector('#game');
  const ctx = canvas.getContext('2d');
  const ui = {
    level: document.querySelector('#level-value'),
    levelName: document.querySelector('#level-name'),
    score: document.querySelector('#score-value'),
    timer: document.querySelector('#timer-value'),
    sync: document.querySelector('#sync-value'),
    syncCaption: document.querySelector('#sync-caption'),
    integrity: document.querySelector('#integrity-value'),
    restart: document.querySelector('#restart-button')
  };
  const W = canvas.width;
  const H = canvas.height;
  const state = {
    scene: 'START',
    level: 1,
    score: 0,
    time: 0,
    integrity: 3,
    gears: [],
    player: { x: 120, y: 450, facing: 1, invulnerable: 0 },
    door: { open: 0 },
    hazards: [],
    keys: new Set(),
    selected: 0,
    tutorialStep: 0,
    transition: 0,
    lastFrame: 0,
    elapsed: 0,
    anim: 0
  };

  function reset() {
    state.scene = 'START';
    state.level = 1;
    state.score = 0;
    state.time = 0;
    state.integrity = 3;
    state.gears = [];
    state.player.x = 120;
    state.player.y = 450;
    state.door.open = 0;
    state.tutorialStep = 0;
    state.transition = 0;
  }

  function update(dt) {
    state.elapsed += dt;
    state.anim += dt;
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
  }

  function frame(timestamp) {
    const dt = Math.min((timestamp - (state.lastFrame || timestamp)) / 1000, 0.05);
    state.lastFrame = timestamp;
    if (state.scene !== 'START' && state.scene !== 'WIN' && state.scene !== 'LOSE') update(dt);
    render();
    requestAnimationFrame(frame);
  }

  ui.restart.addEventListener('click', reset);
  requestAnimationFrame(frame);
})();
