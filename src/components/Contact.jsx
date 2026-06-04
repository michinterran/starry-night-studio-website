import { useState } from 'react';
import { useSplitLines } from '../hooks/useGsapReveal.js';
import HeadingLines from './HeadingLines.jsx';

export default function Contact({ content, locale }) {
  const headRef = useSplitLines([locale]);
  const [topic, setTopic] = useState(0);
  const [form,  setForm]  = useState({name:'',email:'',msg:''});
  const [sent,  setSent]  = useState(false);

  const inp = {
    width:'100%', background:'transparent',
    border:'none', borderBottom:'1px solid rgba(241,241,241,0.12)',
    padding:'12px 0', color:'rgb(241,241,241)',
    fontFamily:'var(--sans)', fontSize:14,
    outline:'none', borderRadius:0, transition:'border-color 0.2s',
  };

  const H = {
    fontFamily: 'var(--serif)',
    fontSize: 'var(--fs-display)',
    fontWeight: 400,
    letterSpacing: '0',
    lineHeight: 1.12,
    display: 'block',
  };

  return (
    <section id="contact" className="section-dark" style={{
      minHeight: '100svh',
      padding: 'clamp(148px, 16vh, 210px) var(--page-x) 180px',
      borderTop: '1px solid rgba(241,241,241,0.07)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div aria-hidden="true" style={{
        position:'absolute', bottom:-50, right:-20,
        fontFamily:'var(--serif)', fontSize:'var(--fs-decor)',
        fontWeight:400, fontStyle:'italic',
        color:'rgba(241,62,2,0.05)',
        lineHeight:1, letterSpacing:'0',
        pointerEvents:'none', userSelect:'none',
      }}>Let's go</div>

      <div ref={headRef} style={{ marginBottom:'var(--section-gap)' }}>
        <HeadingLines
          lines={content.lines}
          baseStyle={H}
          foreground="rgb(241,241,241)"
          indent="var(--indent-md)"
          locale={locale}
        />
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
        gap: '100px',
      }}>
        {/* Left */}
        <div>
          <p style={{
            fontFamily:'var(--sans)', fontWeight:400, fontSize:'var(--fs-body)',
            color:'rgba(242,243,238,0.9)', lineHeight:'var(--lh-body)', marginBottom:36,
          }}>
            {content.body}
          </p>
          {content.meta.map(([l,v,href]) => (
            <div key={l} style={{ display:'flex', gap:20, alignItems:'baseline', marginBottom:11 }}>
              <span style={{ fontFamily:'var(--sans)', fontSize:9, letterSpacing:'0.15em', textTransform:'uppercase', color:'rgba(242,243,238,0.22)', minWidth:52 }}>{l}</span>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" style={{
                  fontFamily:'var(--sans)', fontSize:'var(--fs-body)',
                  color:'rgba(242,243,238,0.84)', textDecoration:'none',
                  borderBottom:'1px solid rgba(242,243,238,0.2)',
                }}>{v}</a>
              ) : (
                <span style={{ fontFamily:'var(--sans)', fontSize:'var(--fs-body)', color:'rgba(242,243,238,0.78)' }}>{v}</span>
              )}
            </div>
          ))}
          <div style={{
            marginTop:24, paddingTop:16,
            borderTop:'1px solid rgba(241,241,241,0.07)',
            fontFamily:'var(--sans)', fontSize:10, letterSpacing:'0.1em',
            textTransform:'uppercase', color:'var(--accent)',
          }}>
            {content.cohort}
          </div>
        </div>

        {/* Form */}
        {sent ? (
          <div style={{ paddingTop:20 }}>
            <div style={{
              fontFamily:'var(--serif)', fontSize:'48px',
              fontWeight:400, color:'rgb(241,241,241)', letterSpacing:'0', marginBottom:16,
            }}>{content.fields.received}</div>
            <p style={{ fontFamily:'var(--sans)', fontSize:'var(--fs-body)', color:'rgba(242,243,238,0.58)', lineHeight:'var(--lh-body)' }}>
              {content.fields.receivedBody}
            </p>
          </div>
        ) : (
          <form onSubmit={e=>{e.preventDefault();setSent(true);}} noValidate>
            <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:36 }}>
              {content.topics.map((t,i) => (
                <button key={t} type="button" onClick={()=>setTopic(i)} style={{
                  fontFamily:'var(--sans)', fontSize:10, letterSpacing:'0.1em', textTransform:'uppercase',
                  padding:'7px 14px', background:'transparent', borderRadius:0,
                  border:`1px solid ${topic===i ? 'var(--accent)' : 'rgba(241,241,241,0.12)'}`,
                  color: topic===i ? 'var(--accent)' : 'rgba(242,243,238,0.35)',
                  cursor:'pointer', transition:'all 0.2s',
                }}>{t}</button>
              ))}
            </div>

            {[
              {id:'cn', lbl:content.fields.name,  type:'text',  ph:content.fields.namePlaceholder,  k:'name'},
              {id:'ce', lbl:content.fields.email, type:'email', ph:content.fields.emailPlaceholder, k:'email'},
            ].map(f => (
              <div key={f.id} style={{ marginBottom:24 }}>
                <label htmlFor={f.id} style={{ display:'block', fontFamily:'var(--sans)', fontSize:9, letterSpacing:'0.16em', textTransform:'uppercase', color:'rgba(242,243,238,0.28)', marginBottom:8 }}>{f.lbl}</label>
                <input id={f.id} type={f.type} required placeholder={f.ph}
                  value={form[f.k]} onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))}
                  style={inp}
                  onFocus={e=>e.target.style.borderColor='rgba(241,241,241,0.45)'}
                  onBlur={e=>e.target.style.borderColor='rgba(241,241,241,0.12)'}
                />
              </div>
            ))}
            <div style={{ marginBottom:32 }}>
              <label htmlFor="cm" style={{ display:'block', fontFamily:'var(--sans)', fontSize:9, letterSpacing:'0.16em', textTransform:'uppercase', color:'rgba(242,243,238,0.28)', marginBottom:8 }}>{content.fields.message}</label>
              <textarea id="cm" required rows={4} placeholder={content.fields.messagePlaceholder}
                value={form.msg} onChange={e=>setForm(p=>({...p,msg:e.target.value}))}
                style={{...inp,resize:'none',paddingBottom:20}}
                onFocus={e=>e.target.style.borderColor='rgba(241,241,241,0.45)'}
                onBlur={e=>e.target.style.borderColor='rgba(241,241,241,0.12)'}
              />
            </div>
            <button type="submit" style={{
              fontFamily:'var(--sans)', fontSize:11, letterSpacing:'0.14em', textTransform:'uppercase',
              fontWeight:500, padding:'15px 40px',
              background:'var(--accent)', color:'rgb(241,241,241)',
              border:'none', cursor:'pointer', borderRadius:0, transition:'opacity 0.2s',
            }}
              onMouseEnter={e=>e.currentTarget.style.opacity='0.8'}
              onMouseLeave={e=>e.currentTarget.style.opacity='1'}
            >{content.fields.submit}</button>
          </form>
        )}
      </div>
    </section>
  );
}
