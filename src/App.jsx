import { useEffect, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar   from './components/Navbar.jsx';
import Hero     from './components/Hero.jsx';
import Problem  from './components/Problem.jsx';
import ServicesIntro from './components/ServicesIntro.jsx';
import Proof    from './components/Proof.jsx';
import Products from './components/Products.jsx';
import Team     from './components/Team.jsx';
import Contact  from './components/Contact.jsx';
import Footer   from './components/Footer.jsx';
import { copy } from './content.js';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [locale, setLocale] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    return window.localStorage.getItem('starry-locale') || 'en';
  });

  const content = useMemo(() => copy[locale], [locale]);

  useEffect(() => {
    document.documentElement.lang = locale === 'ko' ? 'ko' : 'en';
    window.localStorage.setItem('starry-locale', locale);
  }, [locale]);

  useEffect(() => {
    // Lenis smooth scroll — use its own RAF, not GSAP ticker
    let lenis;
    let rafId;
    import('@studio-freight/lenis').then(({ default: Lenis }) => {
      lenis = new Lenis({
        duration: 1.1,
        easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenis.on('scroll', ScrollTrigger.update);
      function raf(t) { lenis.raf(t); rafId = requestAnimationFrame(raf); }
      rafId = requestAnimationFrame(raf);
    });
    return () => { lenis?.destroy(); cancelAnimationFrame(rafId); };
  }, []);

  return (
    <>
      <Navbar locale={locale} setLocale={setLocale} content={content.nav} />
      <main>
        <Hero content={content.hero} locale={locale} />
        <Problem content={content.problem} locale={locale} />
        <ServicesIntro content={content.servicesIntro} locale={locale} />
        <Proof content={content.proof} locale={locale} />
        <Products content={content.products} locale={locale} />
        <Team content={content.team} locale={locale} />
        <Contact content={content.contact} locale={locale} />
      </main>
      <Footer content={content.footer} />
    </>
  );
}
