import { useState, useEffect } from 'react';
import { LOCALES } from '../content.js';

function LocaleToggle({ locale, setLocale, onLight = false }) {
  return (
    <div role="group" aria-label="Language" style={{
      display: 'inline-flex',
      alignItems: 'center',
      border: `1px solid ${onLight ? 'rgba(3,0,1,0.14)' : 'rgba(241,241,241,0.12)'}`,
      height: 30,
    }}>
      {Object.entries(LOCALES).map(([key, label]) => {
        const active = locale === key;
        return (
          <button key={key} type="button" onClick={() => setLocale(key)}
            aria-pressed={active}
            style={{
              height: '100%',
              padding: '0 10px',
              border: 'none',
              borderRight: key === 'en' ? `1px solid ${onLight ? 'rgba(3,0,1,0.14)' : 'rgba(241,241,241,0.12)'}` : 'none',
              background: active ? (onLight ? 'rgba(3,0,1,0.12)' : 'rgba(242,243,238,0.16)') : 'transparent',
              color: active ? (onLight ? 'rgb(18,16,17)' : 'rgb(241,241,241)') : (onLight ? 'rgba(18,16,17,0.42)' : 'rgba(241,241,241,0.45)'),
              fontFamily: 'var(--font-nav)',
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: '0.08em',
              cursor: 'pointer',
              transition: 'background 0.2s, color 0.2s',
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export default function Navbar({ locale, setLocale, content }) {
  const [atTop,    setAtTop]    = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [onLight,  setOnLight]  = useState(false);

  useEffect(() => {
    const h = () => {
      setAtTop(window.scrollY < window.innerHeight * 0.45);
      const lightSection = document.querySelector('.story-white-section');
      if (!lightSection) {
        setOnLight(false);
        return;
      }
      const rect = lightSection.getBoundingClientRect();
      const navHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 77;
      setOnLight(rect.top <= navHeight && rect.bottom >= navHeight);
    };
    h();
    window.addEventListener('scroll', h, {passive:true});
    return () => window.removeEventListener('scroll', h);
  }, []);

  const navText = onLight ? 'rgb(18,16,17)' : 'rgb(241,241,241)';
  const navMuted = onLight ? 'rgba(18,16,17,0.76)' : (locale === 'ko' ? 'rgba(241,241,241,0.88)' : 'rgba(241,241,241,0.78)');
  const brandFont = "'Instrument Serif', Georgia, serif";

  const linkStyle = {
    fontFamily: 'var(--font-nav)',
    fontSize: 'var(--fs-nav)', fontWeight: locale === 'ko' ? 500 : 400,
    letterSpacing: locale === 'ko' ? '0.02em' : '1px',
    textTransform: locale === 'ko' ? 'none' : 'uppercase',
    textDecoration: 'none',
    color: navMuted,
    transition: 'color 0.2s',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  };

  const NavLinks = () => (
    <>
      {content.links.map(([l, h]) => (
        <a key={h} href={h} style={linkStyle}
          onMouseEnter={e=>e.target.style.color=navText}
          onMouseLeave={e=>e.target.style.color=navMuted}
        >{l}</a>
      ))}
      <a href="#contact" style={{
        ...linkStyle,
        color: navText,
        display: 'inline-flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{
          width: 5, height: 5, borderRadius: '50%',
          background: onLight ? 'rgba(18,16,17,0.74)' : 'rgba(242,243,238,0.72)', display: 'inline-block', flexShrink: 0,
        }}/>
        {content.contact}
      </a>
    </>
  );

  return (
    <>
      {/* ── BOTTOM NAV — initial state (FURO exact) ── */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100,
        height: 'var(--nav-height)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 var(--page-x)',
        borderTop: '1px solid rgba(241,241,241,0.07)',
        background: 'rgba(3,0,1,0.94)',
        backdropFilter: 'blur(12px)',
        opacity: atTop ? 1 : 0,
        pointerEvents: atTop ? 'auto' : 'none',
        transition: 'opacity 0.4s',
      }}>
        {/* Left brand */}
        <div style={{ display:'flex', alignItems:'center', gap:14 }}>
          <span style={{
            fontFamily: brandFont,
            fontSize: 24,
            fontWeight: 400,
            color: 'rgb(241,241,241)', letterSpacing: '0.02em',
            whiteSpace: 'nowrap',
          }}>
            {content.shortBrand}
          </span>
        </div>
        {/* Right */}
        <div style={{display:'flex', alignItems:'center', gap:24}} className="nav-links">
          <NavLinks />
          <LocaleToggle locale={locale} setLocale={setLocale} />
        </div>
        <button onClick={()=>setMenuOpen(o=>!o)} className="burger" aria-label="menu"
          style={{display:'none', background:'none', border:'none', color:navText, cursor:'pointer', padding:8}}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
            {menuOpen
              ? <><line x1="2" y1="2" x2="16" y2="16"/><line x1="16" y1="2" x2="2" y2="16"/></>
              : <><line x1="2" y1="5" x2="16" y2="5"/><line x1="2" y1="9" x2="16" y2="9"/><line x1="2" y1="13" x2="16" y2="13"/></>
            }
          </svg>
        </button>
      </div>

      {/* ── TOP NAV — after scroll ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: 'var(--nav-height)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 var(--page-x)',
        borderBottom: `1px solid ${onLight ? 'rgba(3,0,1,0.08)' : 'rgba(241,241,241,0.07)'}`,
        background: onLight ? 'rgba(241,241,241,0.94)' : 'rgba(3,0,1,0.94)',
        backdropFilter: 'blur(20px)',
        opacity: atTop ? 0 : 1,
        transform: atTop ? 'translateY(-100%)' : 'translateY(0)',
        pointerEvents: atTop ? 'none' : 'auto',
        transition: 'opacity 0.4s, transform 0.45s cubic-bezier(0.16,1,0.3,1)',
      }}>
        <a href="#hero" style={{
          fontFamily: brandFont,
          fontSize: 26,
          fontWeight: 400,
          color: navText, textDecoration: 'none', letterSpacing: '0.01em',
          whiteSpace: 'nowrap',
        }}>
          {content.brand}
        </a>
        <div style={{display:'flex', alignItems:'center', gap:24}} className="nav-links">
          <NavLinks />
          <LocaleToggle locale={locale} setLocale={setLocale} onLight={onLight} />
        </div>
        <button onClick={()=>setMenuOpen(o=>!o)} className="burger" aria-label="menu"
          style={{display:'none', background:'none', border:'none', color:navText, cursor:'pointer', padding:8}}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
            {menuOpen
              ? <><line x1="2" y1="2" x2="16" y2="16"/><line x1="16" y1="2" x2="2" y2="16"/></>
              : <><line x1="2" y1="5" x2="16" y2="5"/><line x1="2" y1="9" x2="16" y2="9"/><line x1="2" y1="13" x2="16" y2="13"/></>
            }
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div style={{
          position:'fixed', inset:0, zIndex:99, background:'rgb(3,0,1)',
          display:'flex', flexDirection:'column',
          alignItems:'flex-start', justifyContent:'flex-end',
          padding:'0 var(--page-x) 96px', gap:24,
        }}>
          {[...content.links, [content.contact, '#contact']].map(([l, h]) => (
            <a key={h} href={h} onClick={()=>setMenuOpen(false)} style={{
              fontFamily:'var(--font-display)',
              fontSize:'var(--fs-section)', fontWeight:400,
              color:'rgb(241,241,241)', textDecoration:'none',
              fontStyle: locale === 'ko' ? 'normal' : 'italic',
              letterSpacing:'0', lineHeight:1.12,
            }}>{l}</a>
          ))}
          <LocaleToggle locale={locale} setLocale={setLocale} />
        </div>
      )}

      <style>{`
        @media (max-width:640px) {
          .nav-links { display:none !important; }
          .burger    { display:flex !important; }
        }
      `}</style>
    </>
  );
}
