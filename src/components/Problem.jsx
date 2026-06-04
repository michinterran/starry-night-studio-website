import { useSplitLines, useScrollStoryWords } from '../hooks/useGsapReveal.js';
import HeadingLines from './HeadingLines.jsx';

export default function Problem({ content, locale }) {
  const headRef = useSplitLines([locale]);
  const storyRef = useScrollStoryWords([locale]);
  const showStars = false;
  const starCount = 440;
  const rand = (seed) => {
    const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return value - Math.floor(value);
  };

  const H = {
    fontFamily: 'var(--serif)',
    fontSize: locale === 'ko' ? 'clamp(48px, 4.9vw, 86px)' : 'clamp(54px, 5.2vw, 92px)',
    fontWeight: locale === 'ko' ? 500 : 400,
    letterSpacing: '0',
    lineHeight: locale === 'ko' ? 1.2 : 1.08,
    display: 'block',
  };

  const story = content.story || [{ text: Array.isArray(content.body) ? content.body.join(' ') : content.body }];

  return (
    <section className="section-light story-white-section" style={{
      background: 'rgb(241,241,241)',
      color: 'rgb(18,16,17)',
      minHeight: '100svh',
      padding: 'clamp(132px, 17vh, 214px) var(--page-x) clamp(122px, 16vh, 190px)',
      borderTop: '1px solid rgba(3,0,1,0.08)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <style>{`
        .story-white-section::before,
        .story-white-section::after {
          content: "+";
          position: absolute;
          font-family: var(--sans);
          font-size: 18px;
          line-height: 1;
          color: rgba(3,0,1,0.34);
          pointer-events: none;
          user-select: none;
        }
        .story-white-section::before {
          top: 12.4vh;
          left: 50%;
        }
        .story-white-section::after {
          top: 29.5vh;
          right: 22.5vw;
        }
        .story-white-inner {
          max-width: 1320px;
          min-height: calc(100svh - clamp(254px, 33vh, 404px));
          margin: 0 auto;
          display: grid;
          grid-template-rows: auto 1fr auto;
          align-items: start;
        }
        .story-white-head {
          width: min(860px, 100%);
          margin: 0 auto;
          text-align: center;
        }
        .story-white-head .split-line {
          padding-left: 0 !important;
        }
        .story-white-head .split-line-inner {
          text-align: center;
        }
        .story-white-body {
          align-self: end;
          width: min(1180px, 100%);
          margin: clamp(140px, 28vh, 330px) auto 0;
        }
        .story-white-body p {
          margin: 0;
          font-family: var(--sans);
          font-size: clamp(34px, 3.2vw, 61px);
          font-weight: 700;
          letter-spacing: 0;
          line-height: 1.22;
          text-align: left;
          color: rgba(18,16,17,0.92);
          word-break: ${locale === 'ko' ? 'keep-all' : 'normal'};
        }
        .story-white-body .scroll-story-word {
          display: inline;
          color: rgba(18,16,17,0.22);
          will-change: color;
        }
        .story-white-body .story-muted {
          color: rgba(18,16,17,0.22);
        }
        .story-white-body .story-accent {
          color: rgba(241,62,2,0.22);
          font-family: var(--serif);
          font-style: ${locale === 'ko' ? 'normal' : 'italic'};
          font-weight: ${locale === 'ko' ? 700 : 400};
        }
        .story-hidden-stars {
          display: none;
        }
        .story-star-cluster {
          position: relative;
          width: 480px;
          height: 360px;
          pointer-events: none;
          opacity: 0.98;
        }
        .story-star-cluster span {
          position: absolute;
          width: var(--star-size, 4px);
          height: var(--star-size, 4px);
          color: rgba(242,243,238,0.92);
          font-size: var(--star-font, 9px);
          line-height: 1;
          transform: translate(-50%, -50%);
        }
        @media (max-width: 900px) {
          .story-white-section {
            padding-top: 118px !important;
          }
          .story-white-section::before {
            top: 11vh;
            left: 50%;
          }
          .story-white-section::after {
            display: none;
          }
          .story-white-inner {
            min-height: calc(100svh - 236px);
          }
          .story-white-body {
            margin-top: clamp(92px, 20vh, 180px);
          }
          .story-white-body p {
            font-size: clamp(27px, 8vw, 42px);
            line-height: 1.28;
          }
        }
      `}</style>

      <div className="story-white-inner">
        <div ref={headRef} className="story-white-head">
          <HeadingLines
            lines={content.lines}
            baseStyle={H}
            foreground="rgb(18,16,17)"
            indent="0"
            locale={locale}
          />
        </div>

        {showStars ? (
          <div className="story-hidden-stars story-star-cluster" aria-hidden="true">
            {Array.from({ length: starCount }).map((_, index) => {
              const angle = rand(index + 1) * Math.PI * 2;
              const isCore = index < 250;
              const radiusSeed = isCore ? Math.pow(rand(index + 11), 2.1) : Math.pow(rand(index + 23), 0.72);
              const radius = radiusSeed * (isCore ? 102 : 224);
              const wobble = 0.78 + rand(index + 41) * 0.52;
              const x = 240 + Math.cos(angle) * radius * wobble;
              const y = 178 + Math.sin(angle) * radius * (0.62 + rand(index + 53) * 0.28);
              const distance = Math.min(1, Math.hypot(x - 240, y - 178) / 224);
              const alpha = Math.max(0.24, 1 - distance * 0.54 + rand(index + 67) * 0.22);
              const size = index % 9 === 0 ? 5 : index % 5 === 0 ? 4 : 3;
              return (
                <span key={index} style={{
                  left: `${x}px`,
                  top: `${y}px`,
                  '--star-alpha': alpha.toFixed(3),
                  '--star-size': `${size}px`,
                  '--star-font': `${size + 5}px`,
                }}>+</span>
              );
            })}
          </div>
        ) : <div />}

        <div ref={storyRef} className="story-white-body">
          <p>
            {story.flatMap((part, partIndex) => (
              part.text.split(/(\s+)/).map((token, tokenIndex) => {
                if (!token.trim()) return token;
                const toneClass = part.tone === 'muted' ? ' story-muted' : part.tone === 'accent' ? ' story-accent' : '';
                return (
                  <span
                    key={`${partIndex}-${tokenIndex}-${token}`}
                    className={`scroll-story-word${toneClass}`}
                    data-tone={part.tone || 'default'}
                  >
                    {token}
                  </span>
                );
              })
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
