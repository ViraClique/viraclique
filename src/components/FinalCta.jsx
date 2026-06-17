import { whatsappUrl } from '../config/site';

export default function FinalCta() {
  return (
    <section className="section-cta">
<div className="cta-box" data-reveal>
<svg viewBox="0 0 600 300" preserveAspectRatio="none" style={{position: "absolute", right: "0", bottom: "0", width: "60%", height: "100%", opacity: "0.7", pointerEvents: "none"}}>
<path d="M620 40 C 420 110 400 240 620 280" stroke="#2f7bff" strokeWidth="2" fill="none"></path>
<path d="M620 90 C 440 160 420 280 620 320" stroke="#4a90ff" strokeWidth="2.5" fill="none" opacity="0.6"></path>
</svg>
<div className="cta-inner">

<div style={{flexShrink: "0", opacity: "0.85"}}>
<svg width="80" height="80" viewBox="0 0 48 48">
<defs><lineargradient id="curG2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6ff7a"></stop><stop offset="0.5" stopColor="#C6FF00"></stop><stop offset="1" stopColor="#9fd400"></stop></lineargradient></defs>
<path d="M9 5 L9 41 L18 32 L24 45 L30 42 L24 29 L37 29 Z" fill="url(#curG2)" stroke="#1a2a00" strokeWidth="1.8" strokeLinejoin="round"></path>
</svg>
</div>

<div className="cta-copy">
<h2>Transforme presença<br />digital em <span>clique.</span></h2>
<p>Vamos criar juntos uma estratégia que conecta, engaja e converte o seu público em clientes.</p>
<a href={whatsappUrl} target="_blank" rel="noopener" className="btn-cta">
          Quero virar esse clique
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M9 7h8v8" stroke="#0D0D10" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"></path></svg>
</a>
<div className="cta-perks">
<div className="perk">
<span className="perk-icon"><svg width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M5 5l14 7-6 1-2 6Z" stroke="#C6FF00" strokeWidth="2" strokeLinejoin="round"></path></svg></span>
            Foco em resultados
          </div>
<div className="perk">
<span className="perk-icon"><svg width="11" height="11" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="2" stroke="#C6FF00" strokeWidth="2.2"></rect></svg></span>
            Processo transparente
          </div>
<div className="perk">
<span className="perk-icon"><svg width="11" height="11" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#C6FF00" strokeWidth="2.4"></circle><circle cx="12" cy="12" r="2" fill="#C6FF00"></circle></svg></span>
            Suporte próximo
          </div>
</div>
</div>
</div>
</div>
</section>
  );
}
