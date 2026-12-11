import { useEffect } from 'react';
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { Collapse } from 'bootstrap';
import $ from './jq.js';
import { SITE } from './data.js';
import { Home, About, Gallery, News, NewsItem, Contacts } from './pages.jsx';

const links = [['/', 'Головна'], ['/about', 'Про сайт'], ['/gallery', 'Галерея'], ['/news', 'Новини'], ['/contacts', 'Контакти']];

function Logo() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
      <rect width="44" height="44" rx="4" fill="#1F3A5F" />
      <path d="M8 17 22 9l14 8H8Z" fill="#B9852B" />
      <path d="M11 20h4v14h-4zM17 20h4v14h-4zM23 20h4v14h-4zM29 20h4v14h-4z" fill="#fff" />
      <rect x="8" y="35" width="28" height="3" fill="#fff" />
    </svg>
  );
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  // jQuery: кнопка «Нагору» з плавною появою та анімованим прокручуванням
  useEffect(() => {
    const $btn = $('#to-top');
    const $win = $(window);
    const onScroll = () => ($win.scrollTop() > 400 ? $btn.fadeIn(200) : $btn.fadeOut(200));
    $win.on('scroll', onScroll);
    $btn.on('click', () => $('html, body').animate({ scrollTop: 0 }, 400));
    return () => { $win.off('scroll', onScroll); $btn.off('click'); };
  }, []);

  const closeMenu = () => {
    const el = document.getElementById('menu');
    if (el.classList.contains('show')) Collapse.getOrCreateInstance(el).hide();
  };

  return (
    <>
      <header className="site-header">
        <nav className="navbar navbar-expand-md container">
          <Link className="brand" to="/">
            <Logo />
            <span><strong>Кафедра суспільних наук</strong><small>{SITE.university}</small></span>
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu"
            aria-controls="menu" aria-expanded="false" aria-label="Відкрити меню">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="menu" onClick={closeMenu}>
            <ul className="navbar-nav">
              {links.map(([to, t]) => (
                <li className="nav-item" key={to}><NavLink end={to === '/'} className="nav-link" to={to}>{t}</NavLink></li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsItem />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<section className="container section"><h1 className="page-title">Сторінку не знайдено</h1><Link to="/">На головну</Link></section>} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <h4>Кафедра суспільних наук</h4>
            <p>{SITE.university}</p>
          </div>
          <div>
            <h4>Розділи</h4>
            <ul>{links.map(([to, t]) => <li key={to}><Link to={to}>{t}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Контакти</h4>
            <p>{SITE.address}<br />{SITE.phone}<br />{SITE.email}</p>
          </div>
        </div>
        <div className="container copy">© 2026 Кафедра суспільних наук</div>
      </footer>

      <button id="to-top" type="button" aria-label="Прокрутити нагору">↑</button>
    </>
  );
}
