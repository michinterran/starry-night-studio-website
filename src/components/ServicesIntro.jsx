import { Fragment } from 'react';
import { useDirectionalWordFade } from '../hooks/useGsapReveal.js';

export default function ServicesIntro({ content, locale }) {
  const headRef = useDirectionalWordFade([locale, 'services-intro']);

  return (
    <section className="section-dark services-intro" aria-labelledby="services-intro-title">
      <div className="services-intro-inner">
        <div className="services-intro-eyebrow">{content.eyebrow}</div>
        <div ref={headRef} className="services-intro-title-wrap">
          <h2 id="services-intro-title" className="services-intro-title">
            <DirectionalWords text={content.title} />
          </h2>
        </div>
      </div>
    </section>
  );
}

function DirectionalWords({ text }) {
  return text.split(' ').map((word, index, words) => (
    <Fragment key={`${word}-${index}`}>
      <span className="directional-word">{word}</span>
      {index < words.length - 1 ? ' ' : null}
    </Fragment>
  ));
}
