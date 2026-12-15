/* Decorative flow field. No libraries, tracking, cookies or external requests. */
(() => {
  document.getElementById('year').textContent = new Date().getFullYear();
  const canvas = document.getElementById('flow');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, visible = true, width = 400, height = 400, start = performance.now();
  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width; height = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr; canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(performance.now());
  }
  function point(u, v, t) {
    const x = u * width;
    const envelope = Math.exp(-Math.pow((u - .53) * 2.6, 2));
    const wave = Math.sin(u * 7.5 - t * .18 + v * 1.6) * envelope;
    const y = height * (.15 + v * .66 + wave * .15);
    return [x, y];
  }
  function draw(now) {
    const t = reduced.matches ? 0 : (now - start) / 1000;
    ctx.clearRect(0, 0, width, height);
    // Smooth streamlines and particles suggest the movement of a fluid.
    for (let j = 0; j < 23; j++) {
      const v = j / 22;
      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const [x,y] = point(.07 + .86 * i / 140, v, t);
        if (i === 0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.strokeStyle = `rgba(186,221,173,${.1 + .32 * Math.sin(v * Math.PI)})`;
      ctx.lineWidth = j % 4 === 0 ? 1 : .6; ctx.stroke();
      for (let k = 0; k < 4; k++) {
        const u = .07 + .86 * ((k / 4 + j * .027 + t * .021) % 1);
        const [x,y] = point(u,v,t);
        ctx.beginPath();ctx.arc(x,y,j % 3 === 0 ? 1.8 : 1.05,0,Math.PI*2);
        ctx.fillStyle = `rgba(209,235,194,${.35 + .5 * Math.sin(v * Math.PI)})`;ctx.fill();
      }
    }
  }
  function loop(now) { frame = 0; if (visible && !document.hidden && !reduced.matches) {draw(now);frame = requestAnimationFrame(loop);} }
  function resume() { cancelAnimationFrame(frame);frame=0;draw(performance.now());if (visible && !document.hidden && !reduced.matches) frame=requestAnimationFrame(loop); }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(entries => {visible=entries[0].isIntersecting;resume();}).observe(canvas);
  document.addEventListener('visibilitychange',resume);reduced.addEventListener('change',resume);
  const links = [...document.querySelectorAll('.nav-links a')];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if(entry.isIntersecting) {
      links.forEach(link => {if(link.hash === '#' + entry.target.id) link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
    }
  },{rootMargin:'-20% 0px -55% 0px',threshold:0});
  document.querySelectorAll('main section[id]').forEach(section=>observer.observe(section));
})();
