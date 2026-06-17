import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { whatsappUrl } from '../config/site';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className="navbar">
<nav className="navbar-inner">
    <Link to="/" style={{textDecoration: "none", display: "flex", alignItems: "center"}}>
<img src="/assets/logo-header.png" alt="ViraClique" style={{height: "44px", width: "auto", display: "block"}} />
    </Link>
<div className="nav-links">
    <a href="/#servicos">Serviços</a>
<a href="/#como">Quem somos</a>
<a href="/#solucoes">Soluções</a>
<a href="/#cases">Cases</a>
    <Link to="/portfolio">Portfólio</Link>
  <a href="#footer">Contato</a>
</div>
<a href={whatsappUrl} target="_blank" rel="noopener" className="btn-nav">
      Falar com a ViraClique
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M9 7h8v8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
</a>
<button className="hamburger" type="button" aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={isMenuOpen} aria-controls="mobileMenu" onClick={() => setIsMenuOpen((open) => !open)}>
<span></span><span></span><span></span>
</button>
</nav>
<div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`} id="mobileMenu">
<a onClick={() => setIsMenuOpen(false)} href="/#servicos">Serviços</a>
<a onClick={() => setIsMenuOpen(false)} href="/#como">Quem somos</a>
<a onClick={() => setIsMenuOpen(false)} href="/#solucoes">Soluções</a>
<a onClick={() => setIsMenuOpen(false)} href="/#cases">Cases</a>
<Link onClick={() => setIsMenuOpen(false)} to="/portfolio">Portfólio</Link>
<a onClick={() => setIsMenuOpen(false)} href="#footer">Contato</a>
<a onClick={() => setIsMenuOpen(false)} href={whatsappUrl} target="_blank" rel="noopener" className="btn-nav">Falar com a ViraClique</a>
</div>
</header>
  );
}
