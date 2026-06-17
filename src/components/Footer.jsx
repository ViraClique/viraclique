import { siteConfig, whatsappUrl } from '../config/site';

export default function Footer() {
  return (
    <footer id="footer">
<div className="footer-inner">
<div>
<img src="/assets/logo-footer.png" alt="ViraClique" className="footer-logo" />
<p className="footer-desc">Conteúdo, estratégia e design que transformam presença digital em cliques, conversas e clientes.</p>
<div className="footer-socials">
<a href={siteConfig.social.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="social-btn">
<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="#fff" strokeWidth="1.8"></rect><circle cx="12" cy="12" r="4" stroke="#fff" strokeWidth="1.8"></circle><circle cx="17.5" cy="6.5" r="1.3" fill="#fff"></circle></svg>
</a>
<a href={siteConfig.social.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="social-btn">
<svg width="17" height="17" viewBox="0 0 24 24" fill="#fff"><path d="M6 9H3v11h3V9Zm-1.5-5A1.75 1.75 0 1 0 4.5 7 1.75 1.75 0 0 0 4.5 4ZM21 13.5c0-2.8-1.5-4.1-3.5-4.1-1.6 0-2.3.9-2.7 1.5V9H12v11h3v-6c0-1.3.6-2.1 1.7-2.1S18 12.7 18 14v6h3Z"></path></svg>
</a>
<a href={siteConfig.social.youtube} target="_blank" rel="noopener" aria-label="YouTube" className="social-btn">
<svg width="17" height="17" viewBox="0 0 24 24" fill="#fff"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z"></path></svg>
</a>
<a href={whatsappUrl} target="_blank" rel="noopener" aria-label="WhatsApp" className="social-btn">
<svg width="17" height="17" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 .9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.4.6c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.2.1.6-.1 1.1Z"></path></svg>
</a>
</div>
</div>
<div className="footer-col">
<h4>Navegação</h4>
<a href="/#top">Início</a>
<a href="/#servicos">Soluções</a>
<a href="/#como">Quem somos</a>
<a href="/portfolio">Portfólio</a>
<a href="#footer">Contato</a>
</div>
<div className="footer-col">
<h4>Soluções</h4>
<a href="#servicos">Conteúdo</a>
<a href="#servicos">Branding leve</a>
<a href="#servicos">Landing pages</a>
<a href="#servicos">Social media</a>
<a href="#servicos">Campanhas</a>
<a href="#servicos">Conversão</a>
</div>
<div className="footer-col">
<h4>Contato</h4>
<div className="footer-contact">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="#7a8094" strokeWidth="1.6"></rect><path d="M3 7l9 6 9-6" stroke="#7a8094" strokeWidth="1.6"></path></svg>
        {siteConfig.email}
      </div>
<div className="footer-contact">
<svg width="16" height="16" viewBox="0 0 24 24" fill="#7a8094"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.3A10 10 0 1 0 12 2Z"></path></svg>
        {siteConfig.phoneDisplay}
      </div>
<div className="footer-contact">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="#7a8094" strokeWidth="1.6"></rect><circle cx="12" cy="12" r="4" stroke="#7a8094" strokeWidth="1.6"></circle></svg>
        {siteConfig.instagramHandle}
      </div>
<div className="footer-contact">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#7a8094" strokeWidth="1.6"></circle><path d="M3 12h18" stroke="#7a8094" strokeWidth="1.4"></path></svg>
        {siteConfig.website}
      </div>
</div>
</div>
<div className="footer-bottom">
<span style={{color: "var(--neon)", marginRight: "6px"}}>✦</span> © {new Date().getFullYear()} ViraClique. Todos os direitos reservados.
  </div>
</footer>
  );
}
