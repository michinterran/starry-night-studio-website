import { Fragment } from 'react';
import { useFadeUp, useScrubTextReveal } from '../hooks/useGsapReveal.js';

export default function Team({ content, locale }) {
  const headRef = useScrubTextReveal([locale, 'team-head']);
  const bodyRef = useScrubTextReveal([locale, 'team-body']);
  const cardsRef = useScrubTextReveal([locale, 'team-cards']);
  const noteRef = useFadeUp([locale, 'team-note']);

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
        <TeamHeading
          lines={content.lines}
          baseStyle={H}
          indent="var(--indent-md)"
          locale={locale}
        />
      </div>

      {content.body ? (
        <div ref={bodyRef}>
          <p className="scroll-copy-line" style={{
            fontFamily: 'var(--sans)',
            fontWeight: 400,
            fontSize: 'var(--fs-body)',
            color: 'rgba(242,243,238,0.9)',
            lineHeight: 'var(--lh-body)',
            maxWidth: 720,
            margin: 'calc(var(--section-gap) * -0.55) 0 56px',
            wordBreak: locale === 'ko' ? 'keep-all' : 'normal',
          }}>
            <RevealWords text={content.body} />
          </p>
        </div>
      ) : null}

      <div ref={cardsRef} style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
        gap: 1, background: 'rgba(241,241,241,0.07)',
      }}>
        {content.members.map(m => (
          <div key={m.name} style={{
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
              }}>
                <RevealWords text={m.name} />
              </div>
              <div style={{
                fontFamily: 'var(--sans)', fontSize: 11,
                color: 'var(--accent)', letterSpacing: '0.07em', marginBottom: 4,
              }}>
                <RevealWords text={m.en} />
              </div>
              <div style={{
                fontFamily: 'var(--sans)', fontSize: 11,
                color: 'rgba(242,243,238,0.46)', letterSpacing: '0.05em',
              }}>
                <RevealWords text={m.role} />
              </div>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:9 }}>
              {m.bio.map((b,i) => (
                <div key={i} style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
                  <span style={{ color:'rgba(241,62,2,0.45)', fontSize:11, flexShrink:0, marginTop:1 }}>—</span>
                  <span style={{
                    fontFamily: 'var(--sans)', fontSize: 13,
                    color: 'rgba(242,243,238,0.78)', lineHeight: 1.5,
                  }}>
                    <RevealWords text={b} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div ref={noteRef} className="fade-up" style={{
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

function TeamHeading({ lines, baseStyle, indent, locale }) {
  const isKo = locale === 'ko';

  return lines.map((line, index) => {
    const segments = line.segments || [{ text: line.text, accent: line.accent }];

    return (
      <div key={index} style={{
        display: 'block',
        lineHeight: 1.12,
        paddingLeft: typeof line.indent === 'string' ? line.indent : line.indent ? indent : 0,
      }}>
        <span style={{
          ...baseStyle,
          color: 'rgb(241,241,241)',
          fontStyle: 'normal',
        }}>
          {segments.map((segment, segmentIndex) => (
            <Fragment key={`${index}-${segmentIndex}`}>
              {segmentIndex > 0 ? ' ' : null}
              <RevealWords
                text={segment.text}
                accent={segment.accent}
                italic={segment.accent && !isKo}
              />
            </Fragment>
          ))}
        </span>
      </div>
    );
  });
}

function RevealWords({ text, accent = false, italic = false }) {
  return String(text).split(' ').map((word, index, words) => (
    <Fragment key={`${word}-${index}`}>
      <span className="team-reveal-token" style={{
        display: 'inline-block',
        color: accent ? 'var(--accent)' : 'inherit',
        fontStyle: italic ? 'italic' : 'inherit',
      }}>
        {word}
      </span>
      {index < words.length - 1 ? ' ' : null}
    </Fragment>
  ));
}
