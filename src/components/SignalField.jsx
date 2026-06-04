import { useEffect, useRef } from 'react';

const WORDMARK = ['STARRY', 'NIGHT'];

function clamp(min, value, max) {
  return Math.max(min, Math.min(value, max));
}

function seededNoise(index) {
  const value = Math.sin(index * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function createWordMask(width, height) {
  const mask = document.createElement('canvas');
  const ctx = mask.getContext('2d', { willReadFrequently: true });
  mask.width = width;
  mask.height = height;

  const pageX = width <= 900 ? 20 : 42;
  const top = width <= 900 ? 74 : clamp(28, height * 0.042, 54);
  const fontSize = width <= 900
    ? clamp(78, width * 0.26, 150)
    : clamp(142, width * 0.242, 422);
  const lineHeight = fontSize * (width <= 900 ? 0.82 : 0.78);
  const letterSpacing = fontSize * 0.018;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#fff';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `900 ${fontSize}px "Inter Tight", Arial Black, sans-serif`;
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${letterSpacing}px`;

  WORDMARK.forEach((word, row) => {
    const baseline = top + fontSize * 0.78 + row * lineHeight;
    ctx.fillText(word, pageX, baseline);
  });

  return {
    mask,
    typography: { pageX, top, fontSize, lineHeight, letterSpacing },
    data: ctx.getImageData(0, 0, width, height).data,
    bounds: {
      x: pageX,
      y: top,
      width: width - pageX * 2,
      height: lineHeight * 2 + fontSize * 0.2,
    },
  };
}

function buildStars(width, height) {
  const { mask, typography, data, bounds } = createWordMask(width, height);
  const letterTarget = width <= 900 ? 1100 : 4200;
  const letterStars = [];

  let attempts = 0;
  while (letterStars.length < letterTarget && attempts < letterTarget * 90) {
    const r1 = seededNoise(attempts + 41);
    const r2 = seededNoise(attempts + 81);
    const x = Math.floor(bounds.x + r1 * bounds.width);
    const y = Math.floor(bounds.y + r2 * bounds.height);
    const alpha = data[(y * width + x) * 4 + 3];

    if (alpha > 20) {
      const rarity = seededNoise(attempts + 190);
      letterStars.push({
        x,
        y,
        radius: rarity > 0.88 ? 1.22 : 0.42 + seededNoise(attempts + 6) * 0.72,
        alpha: rarity > 0.88 ? 0.42 : 0.1 + seededNoise(attempts + 7) * 0.24,
        phase: seededNoise(attempts + 8) * Math.PI * 2,
        speed: 0.42 + seededNoise(attempts + 9) * 0.7,
        orbit: 0.45 + seededNoise(attempts + 10) * 1.55,
        depth: 0.6 + seededNoise(attempts + 11) * 0.7,
        kind: rarity > 0.82 ? 'pin' : 'dot',
      });
    }
    attempts += 1;
  }

  return { letterStars, mask, typography };
}

export default function SignalField() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const starsRef = useRef({ letterStars: [], mask: null, typography: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const width = Math.max(1, Math.floor(canvas.offsetWidth));
      const height = Math.max(1, Math.floor(canvas.offsetHeight));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      starsRef.current = buildStars(width, height);
    }

    function drawPinStar(x, y, radius, alpha) {
      ctx.strokeStyle = `rgba(242,243,238,${alpha})`;
      ctx.lineWidth = 0.64;
      ctx.beginPath();
      ctx.moveTo(x - radius * 2.5, y);
      ctx.lineTo(x + radius * 2.5, y);
      ctx.moveTo(x, y - radius * 2.5);
      ctx.lineTo(x, y + radius * 2.5);
      ctx.stroke();
      ctx.fillStyle = `rgba(242,243,238,${alpha * 0.9})`;
      ctx.beginPath();
      ctx.arc(x, y, radius * 0.56, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawDotStar(x, y, radius, alpha) {
      ctx.fillStyle = `rgba(242,243,238,${alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawCanvasWordmark(typography) {
      if (!typography) return;
      const { pageX, top, fontSize, lineHeight, letterSpacing } = typography;
      ctx.save();
      ctx.textBaseline = 'alphabetic';
      ctx.font = `900 ${fontSize}px "Inter Tight", Arial Black, sans-serif`;
      if ('letterSpacing' in ctx) ctx.letterSpacing = `${letterSpacing}px`;
      ctx.fillStyle = 'rgba(242,243,238,0.036)';
      ctx.strokeStyle = 'rgba(242,243,238,0.028)';
      ctx.lineWidth = 1;

      WORDMARK.forEach((word, row) => {
        const baseline = top + fontSize * 0.78 + row * lineHeight;
        ctx.fillText(word, pageX, baseline);
        ctx.strokeText(word, pageX, baseline);
      });
      ctx.restore();
    }

    function render(time = 0) {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      ctx.clearRect(0, 0, width, height);
      drawCanvasWordmark(starsRef.current.typography);

      starsRef.current.letterStars.forEach((star, index) => {
        const slow = reduced ? 0.9 : 0.66 + Math.sin(time * 0.00082 * star.speed + star.phase) * 0.34;
        const rare = !reduced && seededNoise(index + Math.floor(time / 1150) * 23) > 0.986 ? 1 : 0;
        const flow = time * 0.00012 * star.speed;
        const driftX = reduced ? 0 : Math.sin(flow + star.phase) * star.orbit * star.depth;
        const driftY = reduced ? 0 : Math.cos(flow * 0.82 + star.phase) * star.orbit * 0.72;
        const alpha = Math.min(0.56, star.alpha * slow + rare * 0.18);

        if (star.kind === 'pin' || rare) {
          drawPinStar(star.x + driftX, star.y + driftY, star.radius + rare * 0.45, alpha);
        } else {
          drawDotStar(star.x + driftX, star.y + driftY, star.radius, alpha);
        }
      });

      if (starsRef.current.mask) {
        ctx.save();
        ctx.globalCompositeOperation = 'destination-in';
        ctx.drawImage(starsRef.current.mask, 0, 0);
        ctx.restore();
      }

      if (!reduced) rafRef.current = requestAnimationFrame(render);
    }

    resize();
    render();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="night-title-field" aria-hidden="true">
      <canvas ref={canvasRef} className="night-title-stars" />
      <div className="night-title-fade" />

      <style>{`
        .night-title-field {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          background: rgb(3, 0, 1);
          isolation: isolate;
        }

        .night-title-field::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: 0;
          background:
            radial-gradient(ellipse at 50% 18%, rgba(242,243,238,0.024), rgba(3,0,1,0) 34%),
            radial-gradient(ellipse at 62% 52%, rgba(242,243,238,0.012), rgba(3,0,1,0) 42%);
          opacity: 0.42;
          animation: nightAir 16s ease-in-out infinite alternate;
        }

        .night-title-stars {
          position: absolute;
          inset: 0;
          z-index: 2;
          width: 100%;
          height: 100%;
          display: block;
          opacity: 0.96;
          mix-blend-mode: screen;
        }

        .night-title-fade {
          position: absolute;
          inset: 0;
          z-index: 4;
          background:
            linear-gradient(to bottom, rgba(3,0,1,0) 0%, rgba(3,0,1,0.04) 44%, rgba(3,0,1,0.7) 74%, rgba(3,0,1,0.96) 100%),
            linear-gradient(to right, rgba(3,0,1,0.28), rgba(3,0,1,0) 20%, rgba(3,0,1,0) 76%, rgba(3,0,1,0.38));
        }

        @keyframes nightAir {
          from {
            opacity: 0.42;
            transform: translate3d(-0.6%, -0.4%, 0) scale(1);
          }
          to {
            opacity: 0.72;
            transform: translate3d(0.8%, 0.5%, 0) scale(1.02);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .night-title-field::before {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
