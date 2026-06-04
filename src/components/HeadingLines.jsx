export default function HeadingLines({
  lines,
  baseStyle,
  foreground,
  indent = 'var(--indent-sm)',
  locale,
}) {
  const isKo = locale === 'ko';

  return lines.map((line, index) => {
    const segments = line.segments || [{ text: line.text, accent: line.accent }];

    return (
      <div key={index} className="split-line" style={{
        paddingLeft: typeof line.indent === 'string' ? line.indent : line.indent ? indent : 0,
      }}>
        <span className="split-line-inner" style={{
          ...baseStyle,
          color: foreground,
          fontStyle: 'normal',
        }}>
          {segments.map((segment, segmentIndex) => (
            <span key={`${index}-${segmentIndex}`}>
              {segmentIndex > 0 ? ' ' : ''}
              <span style={{
                color: segment.accent ? 'var(--accent)' : 'inherit',
                fontStyle: segment.accent && !isKo ? 'italic' : 'normal',
                fontWeight: segment.accent && isKo ? 600 : 'inherit',
              }}>
                {segment.text}
              </span>
            </span>
          ))}
        </span>
      </div>
    );
  });
}
