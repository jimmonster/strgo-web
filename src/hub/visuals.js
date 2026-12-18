import { escapeHTML as esc } from './core.js';
const D=window.STRGO;
const get = type => D.entries.find(entry => entry.type === type);
export function art(t, size){
  if (t === 'ember-moon') {
    const cover = size === 'large' ? 'moon' : 'card';
    return `<img class="ember-cover" alt="${esc(get(t).name)}视觉示意" loading="lazy" decoding="async" src="/ember-moon/assets/${cover}.webp">`;
  }
const k={'floating-island':['#f5cddd','#315347'],room:['#d2af7c','#244b40'],dance:['#c192ff','#241d51'],nexus:['#89efce','#061a1a'],dreams:['#f9cba4','#42634c'],polyverse:[D.tokens.violet,'#181b40'],meow:['#ffc5e4','#6f486a'],swarmera:['#cbed96','#1e3025'],archive:['#9bd4ff','#111b33']}[t === 'survival' ? 'swarmera' : t]||['#84f3d1','#122c35'];let shape='';
if(t==='room')shape='<path d="M85 135V65L155 30 235 68V138Z" fill="#cfc4a9"/><path d="M85 65L157 105V30Z" fill="#9caa95"/><path d="M157 105L235 68V138L157 177Z" fill="#987c60"/><path d="M96 132L157 165 224 133 157 96Z" fill="#dec4a0"/><path d="M109 93L139 109V59L109 43Z" fill="#e1f1cf"/><path d="M158 128L191 111 216 124 182 142Z" fill="#f2e1c3"/><path d="M158 128V145L182 158V142Z" fill="#bba98d"/><path d="M182 142L216 124V141L182 158Z" fill="#d6bc95"/>';
else if(t==='floating-island')shape='<ellipse cx="160" cy="186" rx="82" ry="11" fill="#040c12" opacity=".35"/><path d="M63 121L109 179 170 195 232 152 257 119Z" fill="#725c53"/><path d="M92 148L124 181 153 187 137 141Z" fill="#96755f"/><ellipse cx="160" cy="116" rx="98" ry="39" fill="#9dbb88"/><path d="M111 130Q150 109 186 136T241 125" fill="none" stroke="#8ec4cd" stroke-width="14"/><path d="M144 73L174 53 206 73V108L174 122 144 106Z" fill="#e9d7b4"/><path d="M135 75L174 45 214 74 174 91Z" fill="#9b7777"/><path d="M171 99V119M185 91V109" stroke="#6c887f" stroke-width="8"/><path d="M100 115V69M93 90L104 81" stroke="#7e6657" stroke-width="6"/><g fill="#e9b6c8"><circle cx="85" cy="67" r="16"/><circle cx="105" cy="59" r="21"/><circle cx="117" cy="78" r="17"/></g><path d="M211 126V96" stroke="#766c56" stroke-width="4"/><circle cx="211" cy="93" r="17" fill="#7f9e71"/>';
else if(t==='panorama')shape='<image href="/assets/panoramas/campus.webp" width="320" height="220" preserveAspectRatio="xMidYMid slice"/><circle cx="160" cy="110" r="42" fill="#070b10" stroke="#79f8cb"/><text x="160" y="119" fill="#f1f7f7" font-size="24" text-anchor="middle">360°</text>';
else if(t==='polyverse')shape='<g fill="none" stroke="#aaa9ff" stroke-width="1.2"><path d="M160 27L235 69 235 142 160 183 85 142 85 69Z M160 27V102L235 142 M85 69L160 102 235 69 M160 102V183"/><path d="M160 61L199 82 199 124 160 146 121 124 121 82Z M160 61V104L199 124 M121 82L160 104 199 82 M160 104V146 M85 69L121 82 M235 69L199 82 M85 142L121 124 M235 142L199 124 M160 27L160 61 M160 183L160 146"/></g>';
else if(t==='meow')shape='<ellipse cx="160" cy="160" rx="75" ry="18" fill="#b284ad" opacity=".3"/><path d="M112 89L110 40 145 68 176 68 208 40 205 93" fill="#ffd5e8"/><ellipse cx="159" cy="111" rx="61" ry="52" fill="#ffe6f0"/><ellipse cx="139" cy="110" rx="5" ry="8" fill="#6f4c67"/><ellipse cx="180" cy="110" rx="5" ry="8" fill="#6f4c67"/><path d="M153 123L165 123 159 130Z" fill="#c6789c"/><path d="M147 135Q159 146 171 135" fill="none" stroke="#c6789c" stroke-width="2"/>';
else if(t==='dreams')shape='<path d="M0 142Q80 70 160 126T320 105V220H0Z" fill="#526c4d"/><path d="M0 180Q100 110 190 164T320 130V220H0Z" fill="#85a47b"/><path d="M148 220Q205 172 168 140Q155 125 175 110" fill="none" stroke="#b2d2c7" stroke-width="23"/><g fill="#f9cfbd"><circle cx="70" cy="129" r="16"/><circle cx="83" cy="112" r="21"/><circle cx="99" cy="129" r="22"/><circle cx="252" cy="133" r="25"/></g><path d="M83 136V184M250 150V191" stroke="#394d40" stroke-width="5"/>';
else if(t==='dance')shape='<path d="M18 180L160 113 304 180 160 219Z" fill="#3b2b5c" stroke="#9070ce"/><g stroke="#dfc5ff" stroke-width="4" fill="#dfc5ff">'+[95,132,170,207].map((x,i)=>`<circle cx="${x}" cy="${85+(i%2)*12}" r="7"/><path d="M${x} ${94+(i%2)*12}v38m0-26l-16-15m16 15l18-16m-18 42l-12 25m12-25l13 20"/>`).join('')+'</g><path d="M30 0L123 186 150 184Z M290 0L197 186 168 184Z" fill="#b39afa" opacity=".13"/>';
else if(t==='swarmera'||t==='survival')shape='<g fill="#345445" stroke="#95dca0"><path d="M160 35L184 81 178 131 160 165 142 131 136 81Z"/><path d="M145 83L105 55 78 93 129 113Z M175 83L215 55 242 93 191 113Z M145 122L103 145 85 185 139 154Z M175 122L217 145 235 185 181 154Z"/><path d="M151 70L160 83 169 70" stroke="#d8ff94" stroke-width="4"/></g>';
else shape='<circle cx="162" cy="105" r="54" fill="#050c12" stroke="'+k[0]+'" stroke-width="2"/><g fill="none" stroke="'+k[0]+'"><ellipse cx="162" cy="109" rx="118" ry="26" transform="rotate(-24 162 109)"/><ellipse cx="162" cy="109" rx="103" ry="19" transform="rotate(-24 162 109)" opacity=".5"/><ellipse cx="162" cy="109" rx="129" ry="33" transform="rotate(-24 162 109)" opacity=".25"/></g>';
return `<svg viewBox="0 0 320 220" role="img" aria-label="${esc(get(t)?.name||'创作')}视觉示意"><defs><radialGradient id="g-${t}"><stop stop-color="${k[1]}"/><stop offset="1" stop-color="#0c141f"/></radialGradient></defs><rect width="320" height="220" fill="url(#g-${t})"/><g opacity=".35" fill="${k[0]}">${Array.from({length:20},(_,i)=>`<circle cx="${(i*53+29)%320}" cy="${(i*37+13)%220}" r="${i%3===0?1.2:.6}"/>`).join('')}</g>${shape}</svg>`}

// Render the detailed sky once per size. Only the small orbiting lights move.
export function startOrbit(canvas, motion = 'auto') {
  const ctx = canvas?.getContext('2d');
  if (!ctx) return () => {};
  const sky = document.createElement('canvas'), paint = sky.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tau = 2 * Math.PI;
  let w, h, radius, x, y, frame, last = 0, visible = true;
  const circle = (c, x, y, r, fill) => {
    c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, tau); c.fill();
  };
  function gradient(g, stops) {
    for (const [offset, color] of stops) g.addColorStop(offset, color);
    return g;
  }
  function glow(c, x, y, r, color) {
    circle(c, x, y, r, gradient(c.createRadialGradient(x, y, 0, x, y, r), [[0, color], [1, color.slice(0, 7) + '00']]));
  }
  function rings(front) {
    paint.save(); paint.translate(x, y); paint.rotate(-.32);
    const color = gradient(paint.createLinearGradient(-2.4 * radius, 0, 2.4 * radius, 0), [
      [0, '#6bb5ff'], [.25, '#c7f8ff'], [.52, '#faffed'], [.75, '#f3d9fe'], [1, '#ad8eff']
    ]);
    for (const [distance, width, alpha] of [[1.44,.06,.22],[1.58,.14,.42],[1.69,.025,.96],[1.78,.04,.58],[1.91,.009,.76],[2.24,.009,.42],[2.7,.006,.27]]) {
      paint.strokeStyle = color; paint.globalAlpha = alpha;
      paint.lineWidth = Math.max(.6, radius * width); paint.beginPath();
      paint.ellipse(0, 0, radius * distance, radius * distance * .23, 0, front ? 0 : Math.PI, front ? Math.PI : tau);
      paint.stroke();
    }
    paint.restore();
  }
  function renderSky() {
    let seed = 177;
    const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
    paint.clearRect(0, 0, w, h);
    glow(paint, x + radius, y, radius * 3.7, '#7743dd70');
    glow(paint, x - radius, y, radius * 2.38, '#52f9e77a');
    for (let i = 0; i < Math.min(490, w * h / 540); i++) {
      const sx = random() * w, sy = random() * h, bright = i % 17 === 0;
      paint.globalAlpha = .2 + random() * .74;
      circle(paint, sx, sy, bright ? 1.1 : .3 + random() * .56, '#edffff');
      if (bright) {
        glow(paint, sx, sy, 8, '#b6ecff67');
        paint.fillRect(sx - 3, sy - .35, 6, .7); paint.fillRect(sx - .35, sy - 4, .7, 8);
      }
    }
    paint.globalAlpha = 1;
    rings(false);
    paint.save(); paint.translate(x, y); paint.scale(radius, radius); paint.rotate(-.32);
    circle(paint, 0, 0, 1, gradient(paint.createLinearGradient(-.6, -.8, .55, .87), [
      [0, '#f2ffed'], [.14, '#9afde4'], [.4, '#38bcca'], [.69, '#4777c2'], [.84, '#50549c'], [1, '#2e255b']
    ]));
    paint.clip();
    for (let i = 0; i < 116; i++) {
      const band = random() * 2 - 1, bend = .08 + random() * .1;
      paint.lineWidth = .002 + random() ** 4 * .055;
      paint.strokeStyle = i % 3 === 0 ? '#4753b1' : '#deffed';
      paint.globalAlpha = .035 + random() * .18;
      paint.beginPath(); paint.moveTo(-1.1, band);
      paint.bezierCurveTo(-.5, band + bend, .56, band + bend * 1.15, 1.1, band); paint.stroke();
    }
    paint.globalAlpha = 1;
    circle(paint, 0, 0, 1, gradient(paint.createRadialGradient(-.43, -.62, .1, -.5, -.63, 1.68), [
      [0, '#e8fffe00'], [.47, '#15234911'], [.74, '#0d143cbd'], [1, '#0d1030f7']
    ]));
    circle(paint, 0, 0, 1, gradient(paint.createRadialGradient(0, 0, .79, 0, 0, 1), [[0, '#83eaff00'], [.9, '#83eaff25'], [1, '#c2ffffab']]));
    paint.restore(); rings(true);
    const mx = x + radius * 1.78, my = y + radius * .56, mr = radius * .185;
    circle(paint, mx, my, mr, gradient(paint.createRadialGradient(mx - mr * .55, my - mr * .65, 0, mx, my, mr), [[0, '#fff8de'], [.45, '#fec68f'], [1, '#b168ad']]));
  }
  function draw(time = 0) {
    cancelAnimationFrame(frame);
    const moving = visible && motion !== 'off' && !reduced.matches && !document.hidden;
    if (!time || time - last > 40) {
      last = time; ctx.clearRect(0, 0, w, h); ctx.drawImage(sky, 0, 0, w, h);
      ctx.save(); ctx.translate(x, y); ctx.rotate(-.32);
      for (const [distance, phase, speed] of [[2.24,2.73,.00019],[2.7,5.73,.00013],[1.78,.98,.00024]]) {
        const angle = phase + time * speed, px = Math.cos(angle) * radius * distance, py = Math.sin(angle) * radius * distance * .23;
        if (py < 0 && Math.hypot(px, py) < radius) continue;
        glow(ctx, px, py, 10, '#96f3ffbc'); circle(ctx, px, py, 2.2, '#f7fffc');
      }
      ctx.restore();
    }
    if (moving) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const box = canvas.getBoundingClientRect(), scale = Math.min(devicePixelRatio || 1, 2);
    if (!box.width || !box.height) return;
    w = box.width; h = box.height; x = w * .55; y = h * .49; radius = Math.min(w * .205, h * .344);
    sky.width = canvas.width = Math.round(w * scale); sky.height = canvas.height = Math.round(h * scale);
    ctx.scale(scale, scale); paint.scale(scale, scale); renderSky(); draw();
  }
  const onMotionChange = () => draw();
  const observer = new ResizeObserver(resize);
  const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; draw(); });
  observer.observe(canvas); visibility.observe(canvas); reduced.addEventListener('change', onMotionChange);
  resize();
  return () => {
    cancelAnimationFrame(frame); observer.disconnect(); visibility.disconnect(); reduced.removeEventListener('change', onMotionChange);
  };
}
