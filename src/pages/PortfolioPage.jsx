import { Link } from 'react-router-dom';
import { portfolioCases } from '../config/portfolio';

export default function PortfolioPage() {
  return (
    <section className="portfolio-page">
      <div className="portfolio-hero" data-reveal>
        <div className="eyebrow">Portfolio / Projetos Reais</div>
        <h1>
          Cases da <span>ViraClique</span> com estrategia, design e resultado.
        </h1>
        <p>
          Uma vitrine com projetos de diferentes nichos para mostrar como a mesma metodologia se adapta a
          contextos, objetivos e estagios de maturidade distintos.
        </p>
      </div>

      <div className="portfolio-grid" data-reveal>
        {portfolioCases.map((item) => (
          <article key={item.slug} className="portfolio-card">
            <img src={item.cover} alt={item.title} loading="lazy" />
            <div className="portfolio-card-content">
              <span className="portfolio-segment">{item.segment}</span>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <div className="portfolio-metrics">
                {item.metrics.map((metric) => (
                  <span key={`${item.slug}-${metric.label}`}>{metric.label}: {metric.value}</span>
                ))}
              </div>
              <Link className="portfolio-link" to={`/portfolio/${item.slug}`}>
                Ver estudo completo
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
