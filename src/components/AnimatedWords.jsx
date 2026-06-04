export default function AnimatedWords({ text }) {
  return text.split(' ').map((word, index, words) => (
    <span key={`${word}-${index}`}>
      <span className="split-word">{word}</span>
      {index < words.length - 1 ? ' ' : ''}
    </span>
  ));
}
