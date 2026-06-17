import { Link, useParams } from 'react-router-dom';
import { getPortfolioCase } from '../config/portfolio';

export default function PortfolioCasePage() {
  const { slug } = useParams();
  const caseItem = getPortfolioCase(slug);

  if (!caseItem) {
    return (
      <section className="portfolio-page">
        <div className="portfolio-not-found" data-reveal>
          <h1>Case nao encontrado.</h1>
          <p>Este projeto pode ter sido removido ou o link esta desatualizado.</p>
          <Link className="portfolio-link" to="/portfolio">
            Voltar para o portfolio
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="portfolio-page">
      <article className="portfolio-detail" data-reveal>
        <img src={caseItem.cover} alt={caseItem.title} className="portfolio-detail-cover" />
        <div className="portfolio-detail-content">
          <span className="portfolio-segment">{caseItem.segment}</span>
          <h1>{caseItem.title}</h1>
          <p>{caseItem.summary}</p>

          <div className="portfolio-detail-block">
            <h3>Desafio</h3>
            <p>{caseItem.challenge}</p>
          </div>

          <div className="portfolio-detail-block">
            <h3>Estrategia aplicada</h3>
            <ul>
              {caseItem.approach.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>

          <div className="portfolio-detail-block">
            <h3>Resultados</h3>
            <ul>
              {caseItem.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          </div>

          <div className="portfolio-metrics">
            {caseItem.metrics.map((metric) => (
              <span key={`${caseItem.slug}-${metric.label}`}>{metric.label}: {metric.value}</span>
            ))}
          </div>

          <Link className="portfolio-link" to="/portfolio">
            Ver outros cases
          </Link>
        </div>
      </article>
    </section>
  );
}
