import { useSplitLines, useFadeUp } from '../hooks/useGsapReveal.js';
import HeadingLines from './HeadingLines.jsx';

export default function Team({ content, locale }) {
  const headRef  = useSplitLines([locale]);
  const cardsRef = useFadeUp([locale]);

  const H = {
    fontFamily: 'var(--serif)',
    fontSize: 'var(--fs-display)',
    fontWeight: 400,
    letterSpacing: '0',
    lineHeight: 1.12,
    display: 'block',
  };

  return (
    <section id="team" className="section-dark" style={{
      minHeight: '100svh',
      padding: 'clamp(148px, 16vh, 210px) var(--page-x)',
      borderTop: '1px solid rgba(241,241,241,0.07)',
      position: 'relative',
    }}>
      <div ref={headRef} style={{ marginBottom: 'var(--section-gap)' }}>
        <HeadingLines
          lines={content.lines}
          baseStyle={H}
          foreground="rgb(241,241,241)"
          indent="var(--indent-md)"
          locale={locale}
        />
      </div>

      {content.body ? (
        <p style={{
          fontFamily: 'var(--sans)',
          fontWeight: 400,
          fontSize: 'var(--fs-body)',
          color: 'rgba(242,243,238,0.9)',
          lineHeight: 'var(--lh-body)',
          maxWidth: 720,
          margin: 'calc(var(--section-gap) * -0.55) 0 56px',
          wordBreak: locale === 'ko' ? 'keep-all' : 'normal',
        }}>
          {content.body}
        </p>
      ) : null}

      <div ref={cardsRef} style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
        gap: 1, background: 'rgba(241,241,241,0.07)',
      }}>
        {content.members.map(m => (
          <div key={m.name} className="fade-up" style={{
            background: 'rgb(3,0,1)',
            padding: 'var(--card-pad)',
            minHeight: 360,
          }}>
            <div style={{ marginBottom: 28 }}>
              <div style={{
                fontFamily: 'var(--serif)',
                fontSize: 'var(--fs-card-title)',
                fontWeight: 400, letterSpacing: '0', lineHeight: 1.12,
                color: 'rgb(241,241,241)', marginBottom: 6,
              }}>{m.name}</div>
              <div style={{
                fontFamily: 'var(--sans)', fontSize: 11,
                color: 'var(--accent)', letterSpacing: '0.07em', marginBottom: 4,
              }}>{m.en}</div>
              <div style={{
                fontFamily: 'var(--sans)', fontSize: 11,
                color: 'rgba(242,243,238,0.46)', letterSpacing: '0.05em',
              }}>{m.role}</div>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:9 }}>
              {m.bio.map((b,i) => (
                <div key={i} style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
                  <span style={{ color:'rgba(241,62,2,0.45)', fontSize:11, flexShrink:0, marginTop:1 }}>—</span>
                  <span style={{
                    fontFamily: 'var(--sans)', fontSize: 13,
                    color: 'rgba(242,243,238,0.78)', lineHeight: 1.5,
                  }}>{b}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: 1, padding: '13px var(--card-pad)',
        background: 'rgba(241,62,2,0.05)',
        borderTop: '1px solid rgba(241,62,2,0.12)',
        fontFamily: 'var(--sans)', fontSize: 10,
        color: 'rgba(241,62,2,0.45)', letterSpacing: '0.07em',
      }}>
        {content.note}
      </div>
    </section>
  );
}
