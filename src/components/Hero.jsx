import SignalField from './SignalField.jsx';

export default function Hero({ content, locale }) {
  const FS = 'var(--fs-hero)';
  const isKo = locale === 'ko';
  const headlineLines = (content.headline.lines || [
    {
      segments: [
      { text: content.headline.first },
      { text: content.headline.accent, accent: true },
      { text: content.headline.second },
      ],
    },
  ]).map((line) => Array.isArray(line) ? { segments: line } : line);

  return (
    <section id="hero" className="section-dark" style={{
      position: 'relative', height: '100svh', minHeight: 640, overflow: 'hidden',
    }}>
      <style>{`
        @keyframes heroSlide {
          from { transform: translateY(112%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes heroFade {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0);   }
        }
        .hero-l { animation: heroSlide 1.05s cubic-bezier(0.16,1,0.3,1) both; }
        .hero-l1 { animation-delay: 0.30s; }
        .hero-l2 { animation-delay: 0.46s; }
        .hero-s  { animation: heroFade 0.9s cubic-bezier(0.16,1,0.3,1) 0.85s both; }
        .hero-title {
          font-family: var(--font-display);
          font-size: ${FS};
          font-weight: 400;
          letter-spacing: 0;
          line-height: 1.08;
          color: rgb(241,241,241);
          margin: 0;
        }
        .hero-line-indent {
          padding-left: clamp(92px, 13vw, 245px);
        }
        .hero-title-single {
          white-space: normal;
        }
        html[lang="ko"] .hero-title {
          font-weight: 500;
          line-height: 1.14;
        }
        .hero-accent {
          color: var(--accent);
          font-style: italic;
          display: inline-block;
          margin-right: 0;
        }
        html[lang="ko"] .hero-accent {
          font-style: normal;
          font-weight: 600;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-l, .hero-s { animation: none; }
        }
        @media (max-width: 900px) {
          .hero-title-single { white-space: normal; }
          .hero-line-indent { padding-left: clamp(32px, 10vw, 72px); }
        }
      `}</style>

      <SignalField />

      <div style={{
        position:'absolute', top: isKo ? '64%' : '63%',
        left:'var(--page-x)', right:'var(--page-x)',
        zIndex:2,
      }}>
        <h1 className="hero-title hero-title-single" style={{
          display:'block',
          maxWidth: isKo ? 1120 : 1180,
        }}>
          {headlineLines.map((line, lineIndex) => (
            <span key={lineIndex} className="hero-line-wrap" style={{ display: 'block' }}>
              <span className={`hero-l hero-l${lineIndex + 1} ${line.indent ? 'hero-line-indent' : ''}`} style={{ display: 'block' }}>
                {line.segments.map((segment, segmentIndex) => (
                  <span key={`${lineIndex}-${segmentIndex}`}>
                    {segmentIndex > 0 ? ' ' : ''}
                    <span className={segment.accent ? 'hero-accent' : undefined}>
                      {segment.text}
                    </span>
                  </span>
                ))}
              </span>
            </span>
          ))}
        </h1>
      </div>

      {content.sub.length ? (
        <p className="hero-s" style={{
          position:'absolute',
          bottom:'calc(var(--nav-height) + 54px)', right:'var(--page-x)',
          maxWidth: isKo ? 380 : 360, zIndex:2,
          fontFamily:'var(--font-body)', fontWeight:300, fontSize:'var(--fs-body)',
          color:'rgba(242,243,238,0.78)', lineHeight:'var(--lh-body)',
          wordBreak: isKo ? 'keep-all' : 'normal',
        }}>
          {content.sub.map((line) => (
            <span key={line}>{line}<br/></span>
          ))}
        </p>
      ) : null}
    </section>
  );
}
