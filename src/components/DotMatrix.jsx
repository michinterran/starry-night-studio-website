import { useEffect, useRef } from 'react';

class P {
  constructor(x, y) {
    this.ox = x; this.oy = y;
    this.x = x; this.y = y;
    this.vx = 0; this.vy = 0;
    this.r = Math.random() * 0.85 + 0.3;
    this.a = Math.random() * 0.09 + 0.05;
  }
  update(mx, my, R) {
    const dx = this.x - mx, dy = this.y - my;
    const d = Math.sqrt(dx*dx + dy*dy);
    if (d < R && d > 0) {
      const f = ((R-d)/R)**2 * 11;
      this.vx += dx/d*f; this.vy += dy/d*f;
    }
    this.vx += (this.ox-this.x)*0.065; this.vy += (this.oy-this.y)*0.065;
    this.vx *= 0.80; this.vy *= 0.80;
    this.x += this.vx; this.y += this.vy;
  }
  resting() {
    return (this.x-this.ox)**2+(this.y-this.oy)**2 < .1
        && this.vx*this.vx+this.vy*this.vy < .003;
  }
  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(220,200,195,${this.a})`;
    ctx.fill();
  }
}

function sample(lines, W, H) {
  const off = document.createElement('canvas');
  off.width = W; off.height = H;
  const ctx = off.getContext('2d');

  // FURO: font fills FULL height, left-aligned, partial right-side crop intentional
  const lh = H / lines.length;
  const fs = lh * 0.87;  // Height-based — fills viewport top-to-bottom

  ctx.fillStyle = '#fff';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `900 ${fs}px 'Inter Tight', sans-serif`;

  // Start text slightly left of canvas edge — FURO style bleed
  const x0 = -fs * 0.02;
  lines.forEach((l, i) => ctx.fillText(l, x0, lh * i + lh * 0.5));

  const d = ctx.getImageData(0,0,W,H).data;
  const gap = 3;
  const pts = [];
  for (let y=0; y<H; y+=gap)
    for (let x=0; x<W; x+=gap)
      if (d[(y*W+x)*4+3] > 80) pts.push([x, y]);
  return pts.map(([x,y]) => new P(x, y));
}

export default function DotMatrix({ lines = ['STARRY','NIGHT','STUDIO'] }) {
  const cvs     = useRef(null);
  const parts   = useRef([]);
  const mouse   = useRef({x:-9999,y:-9999});
  const raf     = useRef(null);
  const running = useRef(false);

  useEffect(() => {
    const c   = cvs.current;
    const ctx = c.getContext('2d');

    function init() {
      c.width  = c.offsetWidth;
      c.height = c.offsetHeight;
      parts.current = sample(lines, c.width, c.height);
      ctx.clearRect(0,0,c.width,c.height);
      for (const p of parts.current) p.draw(ctx);
    }

    function loop() {
      ctx.clearRect(0,0,c.width,c.height);
      const {x:mx,y:my} = mouse.current;
      const R = Math.min(c.width,c.height) * 0.10;
      let allRest = true;
      for (const p of parts.current) {
        p.update(mx,my,R);
        p.draw(ctx);
        if (!p.resting()) allRest = false;
      }
      if (allRest && mx < -100) { running.current=false; return; }
      raf.current = requestAnimationFrame(loop);
    }

    function kick() {
      if (running.current) return;
      running.current = true;
      raf.current = requestAnimationFrame(loop);
    }

    const onMove = e => {
      const r = c.getBoundingClientRect();
      mouse.current = {x:e.clientX-r.left, y:e.clientY-r.top};
      kick();
    };
    const onLeave = () => { mouse.current={x:-9999,y:-9999}; kick(); };

    init();
    window.addEventListener('resize', init);
    c.addEventListener('mousemove', onMove);
    c.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener('resize', init);
    };
  }, []);

  return (
    <canvas ref={cvs} aria-hidden="true" style={{
      position:'absolute', inset:0, width:'100%', height:'100%', display:'block',
    }}/>
  );
}
