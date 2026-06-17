import { Link } from 'react-router-dom';
import { portfolioCases } from '../config/portfolio';

export default function Cases() {
  return (
    <section id="cases" className="section-cases">
<div data-reveal>
<div className="eyebrow">Aplicações / Cases</div>
<h2 className="section-title">Soluções que funcionam em <span style={{color: "#86c00a"}}>diferentes negócios.</span></h2>
</div>
<div className="cases-grid" data-reveal>
{portfolioCases.map((item) => (
<Link key={item.slug} className="case-card" to={`/portfolio/${item.slug}`}>
<img src={item.cover} alt={item.title} loading="lazy" />
<div className="case-overlay"></div>
<div className="case-badge"><svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M4 9l1-4h14l1 4M4 9v10h16V9M4 9h16M9 19v-5h6v5" stroke="#C6FF00" strokeWidth="1.8" strokeLinejoin="round"></path></svg></div>
<div className="case-info"><h3>{item.title}</h3><p>{item.summary}</p></div>
<span className="case-arrow"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M9 7h8v8" stroke="#0D0D10" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"></path></svg></span>
 </Link>
))}
</div>
<div className="cases-more" data-reveal>
<Link to="/portfolio" className="btn-secondary">Ver portfolio completo</Link>
</div>
</section>
  );
}
