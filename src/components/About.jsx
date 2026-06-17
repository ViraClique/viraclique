export default function About() {
  return (
    <section id="como" className="section-about">
      <div className="about-shell" data-reveal>
        <div className="about-intro">
          <div className="about-icon" aria-hidden="true">
            <svg width="92" height="92" viewBox="0 0 92 92" fill="none">
              <circle cx="46" cy="24" r="13" stroke="#0A5BFF" strokeWidth="3.2"></circle>
              <circle cx="24" cy="31" r="9" stroke="#0A5BFF" strokeWidth="3.2"></circle>
              <circle cx="68" cy="31" r="9" stroke="#0A5BFF" strokeWidth="3.2"></circle>
              <path d="M12 74c0-13 10-20 22-20s22 7 22 20" stroke="#0A5BFF" strokeWidth="3.2" strokeLinecap="round"></path>
              <path d="M53 74c0-9 7-14 15-14s14 5 14 14" stroke="#0A5BFF" strokeWidth="3.2" strokeLinecap="round"></path>
              <path d="M9 74c0-9 7-14 15-14" stroke="#0A5BFF" strokeWidth="3.2" strokeLinecap="round"></path>
            </svg>
          </div>
          <div className="about-copy">
            <h2>Quem <span>somos</span></h2>
            <p>
              A ViraClique e um estudio de solucoes digitais que conecta design, conteudo e estrategia para
              criar paginas digitais leves, modernas e eficientes.
            </p>
            <p>
              Nosso foco e ajudar pequenas empresas, profissionais e marcas locais a se comunicarem melhor
              online e direcionarem seus clientes para o WhatsApp.
            </p>
          </div>
        </div>

        <div className="about-values">
          <article className="about-value">
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="M24 5c6 0 11 5 11 11 0 4-2 7-4.7 9l1.7 6-5-3h-6l-5 3 1.7-6A10.9 10.9 0 0 1 13 16C13 10 18 5 24 5Z" stroke="#0A5BFF" strokeWidth="2.6" strokeLinejoin="round"></path>
              <path d="M24 12v5" stroke="#0A5BFF" strokeWidth="2.6" strokeLinecap="round"></path>
              <circle cx="24" cy="22" r="1.7" fill="#C6FF00"></circle>
            </svg>
            <h3>clareza</h3>
            <p>Comunicacao simples e objetiva que destaca o que realmente importa.</p>
          </article>

          <article className="about-value">
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="m14 24 8 8 12-12" stroke="#0A5BFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"></path>
              <path d="M6 24c4 0 7-3 9-7 2 4 5 7 9 7 4 0 7-3 9-7 2 4 5 7 9 7" stroke="#0A5BFF" strokeWidth="2.4" strokeLinecap="round"></path>
            </svg>
            <h3>proximidade</h3>
            <p>Atendimento proximo e parceria em cada etapa do projeto.</p>
          </article>

          <article className="about-value">
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="M24 6 8 14v12c0 9 7 14 16 16 9-2 16-7 16-16V14L24 6Z" stroke="#0A5BFF" strokeWidth="2.6" strokeLinejoin="round"></path>
              <path d="M19 23h10M24 18v10" stroke="#C6FF00" strokeWidth="2.6" strokeLinecap="round"></path>
            </svg>
            <h3>solucoes sob medida</h3>
            <p>Paginas feitas para o seu negocio, com estrategia e foco em resultados.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
