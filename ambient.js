(() => {
  const root = document.querySelector('.ka-ambient');
  if (!root || !window.IntersectionObserver || !Element.prototype.animate) return;
  const stage = root.querySelector('.ka-stage');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Bounds use percentages of the stage. Pose is depth in cqw, then X/Y/Z in degrees.
  const scenes = [
    {
      duration: 10300,
      layers: [
        ['hero/6.png', [3, 8, 31, 39], [-5, 4, 10, -3], 'Seu primeiro imóvel'],
        ['hero/7.png', [20, 37, 32, 40], [5, -3, 6, -2], 'Dr. Carlos'],
        ['hero/8.png', [51, 10, 31, 39], [-4, 3, -8, 2], 'Campanha de marketing'],
        ['hero/1.png', [66, 39, 30, 38], [4, -4, -9, 3], 'Poke']
      ],
      titles: [['SOCIAL MEDIA', 0, 82, 100, 8.1]]
    },
    {
      duration: 12000,
      layers: [
        ['hero/VIDEO PRA COMPILAR.mp4', [2, 14, 59, 49], [1, 3, 8, -2], 'Composição de motion design'],
        ['videos/portfolio-linkedin-predios.mp4', [65, 30, 32, 61], [3, -3, -9, 2], 'Produção imobiliária']
      ],
      titles: [['MOTION DESIGN', 0, 65, 62, 6.1], ['PRODUÇÃO DE|CONTEÚDO', 61, 16, 39, 4.7]]
    },
    {
      duration: 12200,
      layers: [
        ['videos/dispax-demo.mp4', [4, 12, 91, 56], [2, 4, -7, 1], 'Sistema DISPAX']
      ],
      titles: [['Desenvolvimento e|automações', 0, 71, 100, 7.6]]
    },
    {
      duration: 11500,
      layers: [
        ['videos/jiujitsu-site.mp4', [3, 20, 75, 54], [0, 3, 7, -2], 'Website de jiu-jitsu'],
        ['images/adsos-estilo-atemporal.png', [67, 7, 29, 54], [5, -3, -8, 2], 'Loja virtual ADSOS']
      ],
      titles: [['Websites e E-commerce', 0, 80, 100, 7.4]]
    }
  ];
  const alternate = ['3', '2', '5', '4'];
  let index = 0;
  let cycle = 0;
  let visible = false;
  let timeline = [];

  function sync() {
    const run = visible && !document.hidden && !reduced.matches;
    root.classList.toggle('ka-running', run);
    for (const animation of timeline) {
      if (animation.playState === 'finished') continue;
      if (run) animation.play();
      else animation.pause();
    }
    for (const video of stage.querySelectorAll('video')) {
      if (!run) video.pause();
      else video.play().catch(error => {
        if (error.name !== 'AbortError' && video.isConnected) fallback();
      });
    }
  }

  function clearScene() {
    for (const animation of timeline) {
      animation.onfinish = null;
      animation.cancel();
    }
    timeline = [];
    stage.querySelectorAll('video').forEach(video => video.pause());
    stage.replaceChildren();
  }

  function fallback() {
    clearScene();
    root.classList.remove('ka-running');
    const image = new Image();
    image.className = 'ka-still';
    image.src = 'assets/hero/6.png';
    image.alt = 'Social media';
    stage.append(image);
  }

  function render() {
    clearScene();
    const scene = scenes[index];
    const duration = scene.duration;
    function reveal(node, delay, text = false) {
      if (reduced.matches) return;
      const frame = (ms, opacity, transform, mask, easing) => ({
        offset: ms / duration, opacity, transform, easing,
        ...(text && { clipPath: 'inset(' + mask + ')' })
      });
      const ease = 'cubic-bezier(.22,1,.36,1)';
      const exit = 'cubic-bezier(.65,0,.35,1)';
      const animation = node.animate([
        frame(delay, 0, text ? 'translateY(.45em)' : 'translate3d(-6cqw,3cqw,-17cqw) rotateY(6deg) scale(.95)', '0 0 100%', ease),
        frame(delay + (text ? 1050 : 1700), 1, 'none', '0', ease),
        frame(duration - 1580 + delay * .18, 1, 'none', '0', exit),
        frame(duration, 0, text ? 'translateY(-.3em)' : 'translate3d(3cqw,-2cqw,-15cqw) scale(.96)', '100% 0 0', exit)
      ], {duration, fill: 'both'});
      timeline.push(animation);
    }

    scene.layers.forEach(([path, [x,y,w,h], [z,rx,ry,rz], label], i) => {
      const entry = document.createElement('div');
      entry.className = 'ka-entry';
      entry.style.cssText = `inset:${y}% auto auto ${x}%;width:${w}%;height:${h}%;
        --pose:translateZ(${z}cqw) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg);
        --period:${10 + i * 1.2}s;--phase:${-i * 2.7}s`;
      const pose = document.createElement('div');
      const drift = document.createElement('div');
      pose.className = 'ka-pose';
      drift.className = 'ka-drift';
      const film = path.endsWith('.mp4');
      const media = document.createElement(film ? 'video' : 'img');
      if (film) {
        media.muted = media.loop = media.playsInline = true;
        media.setAttribute('aria-label', label);
      } else media.alt = label;
      if (index === 0 && cycle % 2) {
        path = 'hero/' + alternate[i] + '.png';
        media.alt = 'Arte para redes sociais ' + (i + 1);
      }
      media.onerror = () => { if (media.isConnected) fallback(); };
      media.src = 'assets/' + path;
      drift.append(media);
      pose.append(drift);
      entry.append(pose);
      stage.append(entry);
      reveal(entry, i * 190);
    });
    scene.titles.forEach(([label,x,y,w,size], i) => {
      const title = document.createElement('p');
      title.className = 'ka-title';
      title.style.cssText = `left:${x}%;top:${y}%;width:${w}%;font-size:${size}cqw`;
      stage.append(title);
      label.split('|').forEach((line, row) => {
        const span = document.createElement('span');
        span.textContent = line;
        title.append(span);
        reveal(span, 620 + (i + row) * 175, true);
      });
    });
    // The first layer is the clock for all media and lines in this scene.
    if (timeline.length) timeline[0].onfinish = () => {
      index = (index + 1) % scenes.length;
      if (!index) cycle++;
      render();
    };
    sync();
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(root);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', () => { index = 0; render(); });
  render();
})();
