export default function Footer({ content }) {
  return (
    <footer className="section-dark" style={{
      borderTop:'1px solid rgba(241,241,241,0.07)',
      padding:'40px var(--page-x)',
    }}>
      <div style={{
        display:'flex', flexWrap:'wrap',
        justifyContent:'space-between', alignItems:'center', gap:16,
      }}>
        <span style={{
          fontFamily:"'Inter Tight',sans-serif",
          fontSize:11, color:'rgba(242,243,238,0.25)',
          letterSpacing:'0.08em',
        }}>
          © {new Date().getFullYear()} Starry Night Studio
        </span>
        <span style={{
          fontFamily:"'Inter Tight',sans-serif",
          fontSize:10, color:'rgba(242,243,238,0.2)',
          letterSpacing:'0.1em', textTransform:'uppercase',
        }}>
          {content.tagline}
        </span>
      </div>
    </footer>
  );
}
