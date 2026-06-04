import { Fragment, useMemo, useState } from 'react';
import { useDirectionalWordFade, useSplitLines, useFadeUp, useScrollParagraphs } from '../hooks/useGsapReveal.js';
import HeadingLines from './HeadingLines.jsx';

export default function ServiceSection({ id, content, locale }) {
  const [mediaIndex, setMediaIndex] = useState(0);
  const splitHeadRef = useSplitLines([locale, id]);
  const displayHeadRef = useDirectionalWordFade([locale, id, 'display-title']);
  const copyRef = useScrollParagraphs([locale, id]);
  const mediaRef = useFadeUp([locale, id]);
  const metaRef = useFadeUp([locale, id]);
  const mediaItems = useMemo(() => {
    const items = content.images?.length
      ? content.images
      : content.image
        ? [{ src: content.image, alt: content.imageAlt || content.serviceName }]
        : [];
    return items.slice(0, 6);
  }, [content]);
  const activeMedia = mediaItems[mediaIndex] || mediaItems[0];
  const hasMultipleMedia = mediaItems.length > 1;
  const isInternalLink = content.href?.startsWith('#');

  const moveMedia = (direction) => {
    if (!mediaItems.length) return;
    setMediaIndex((current) => (current + direction + mediaItems.length) % mediaItems.length);
  };

  const H = {
    fontFamily: 'var(--serif)',
    fontSize: locale === 'ko' ? 'clamp(52px, 5.4vw, 92px)' : 'var(--fs-display)',
    fontWeight: locale === 'ko' ? 500 : 400,
    letterSpacing: '0',
    lineHeight: locale === 'ko' ? 1.18 : 1.08,
    display: 'block',
  };

  return (
    <section id={id} className="section-dark service-section" style={{
      minHeight: '100svh',
      padding: 'clamp(138px, 15vh, 198px) var(--page-x)',
      borderTop: '1px solid rgba(241,241,241,0.07)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {content.displayTitle ? (
        <div ref={displayHeadRef} className="service-full-heading">
          <div className="service-eyebrow">{content.eyebrow}</div>
          <h2 className="service-display-title">
            <DirectionalWords text={content.displayTitle} />
          </h2>
        </div>
      ) : null}

      <div className="service-section-grid">
        <div className="service-copy-column">
          {!content.displayTitle ? (
            <>
              <div className="service-eyebrow">{content.eyebrow}</div>
              <div ref={splitHeadRef}>
              <HeadingLines
                lines={content.lines}
                baseStyle={H}
                foreground="rgb(241,241,241)"
                indent="var(--indent-sm)"
                locale={locale}
              />
              </div>
            </>
          ) : null}

          <div ref={copyRef} className="service-body">
            {content.body.map((paragraph) => (
              <p key={paragraph} className="scroll-copy-line">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div ref={mediaRef} className="service-media-wrap">
          <div className="service-carousel-frame fade-up">
            <MediaFrame
              item={activeMedia}
              fallback={content.serviceName}
              className={`service-media-frame service-media-main service-media-${id}`}
            />

            {hasMultipleMedia ? (
              <div className="service-carousel-controls" aria-label={`${content.serviceName} image navigation`}>
                <button type="button" className="service-carousel-prev" onClick={() => moveMedia(-1)} aria-label="Previous image">
                  <svg width="18" height="40" viewBox="0 0 18 40" fill="none" stroke="currentColor" strokeWidth="1.15">
                    <path d="M13 8 5 20l8 12" />
                  </svg>
                </button>
                <button type="button" className="service-carousel-next" onClick={() => moveMedia(1)} aria-label="Next image">
                  <svg width="18" height="40" viewBox="0 0 18 40" fill="none" stroke="currentColor" strokeWidth="1.15">
                    <path d="M5 8l8 12-8 12" />
                  </svg>
                </button>
              </div>
            ) : null}
          </div>

          {hasMultipleMedia ? (
            <div className="service-carousel-count fade-up">
              {String(mediaIndex + 1).padStart(2, '0')} / {String(mediaItems.length).padStart(2, '0')}
            </div>
          ) : null}
        </div>

        <div ref={metaRef} className="service-meta fade-up">
          <div className="service-detail-list">
            {content.details.map((detail) => (
              <div key={detail}>{detail}</div>
            ))}
          </div>

          <a
            href={content.href}
            target={isInternalLink ? undefined : '_blank'}
            rel={isInternalLink ? undefined : 'noopener noreferrer'}
            className="service-link"
          >
            {content.cta}
            <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M0 4h12M8 1l4 3-4 3" />
            </svg>
          </a>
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

function MediaFrame({ item, fallback, className }) {
  return (
    <div className={className}>
      {item?.src ? (
        <img src={item.src} alt={item.alt || fallback} />
      ) : (
        <div className="service-media-placeholder" aria-hidden="true">
          <span>{fallback}</span>
        </div>
      )}
    </div>
  );
}
