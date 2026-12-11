import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import $ from './jq.js';
import Slider from './Slider.jsx';
import { SITE, news, disciplines, gallery, features, img } from './data.js';

function NewsCard({ n }) {
  return (
    <article className="news-card">
      <Link to={`/news/${n.id}`}><img src={img(n.img)} alt="" loading="lazy" /></Link>
      <div className="meta"><span className="tag">{n.tag}</span><time>{n.date}</time></div>
      <h3><Link to={`/news/${n.id}`}>{n.title}</Link></h3>
      <p>{n.lead}</p>
      <Link className="more" to={`/news/${n.id}`}>Читати далі →</Link>
    </article>
  );
}

export function Home() {
  return (
    <>
      <Slider />
      <section className="container section">
        <h1 className="page-title">Кафедра суспільних наук</h1>
        <p className="lead-text">
          Кафедра викладає соціогуманітарні дисципліни для студентів усіх спеціальностей університету: історію,
          філософію, політологію, соціологію, право та культурологію. Наше завдання — не лише дати знання, а й
          навчити мислити критично, аргументувати позицію та поважати думку співрозмовника.
        </p>
        <div className="features">
          {features.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>
      <section className="container section">
        <div className="section-head"><h2>Головні новини</h2><Link to="/news">Усі новини</Link></div>
        <div className="news-grid">{news.map((n) => <NewsCard key={n.id} n={n} />)}</div>
      </section>
    </>
  );
}

export function About() {
  const ref = useRef(null);
  useEffect(() => {
    const $el = $(ref.current);
    $el.accordion({ heightStyle: 'content', collapsible: true, active: 0 });
    return () => $el.accordion('destroy');
  }, []);
  return (
    <section className="container section narrow prose">
      <h1 className="page-title">Про сайт</h1>
      <p>
        Це інформаційний портал кафедри суспільних наук Національного університету «Полтавська політехніка
        імені Юрія Кондратюка». Його мета — зробити інформацію про життя кафедри відкритою й зручною для
        студентів, викладачів та всіх, хто цікавиться соціогуманітарними науками.
      </p>
      <h2>Що можна знайти на порталі</h2>
      <ul>
        <li><strong>Новини</strong> — оголошення про лекції, конференції, круглі столи, конкурси й інші заходи кафедри.</li>
        <li><strong>Галерея</strong> — ілюстрації та фото з життя кафедри.</li>
        <li><strong>Контакти</strong> — адреса, телефон, електронна пошта, години роботи й карта проїзду.</li>
        <li><strong>Дисципліни</strong> — короткі описи курсів, які викладає кафедра.</li>
      </ul>
      <h2>Про кафедру</h2>
      <p>
        Кафедра суспільних наук відповідає за соціогуманітарну складову освіти в університеті. Викладачі
        поєднують навчальну роботу з науковою діяльністю, готують студентів до участі у конференціях та конкурсах,
        розвивають навички аргументації, роботи з інформацією та публічного виступу.
      </p>
      <p>
        Окремий напрям роботи — виховний: дискусійні клуби, екскурсії, зустрічі з практиками, які допомагають
        студентам краще зрозуміти суспільство, у якому вони живуть і працюватимуть.
      </p>
      <h2>Дисципліни кафедри</h2>
      <div ref={ref} className="disciplines">
        {disciplines.map(([t, d]) => [<h3 key={t}>{t}</h3>, <div key={t + 'd'}><p>{d}</p></div>])}
      </div>
    </section>
  );
}

export function Gallery() {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <section className="container section">
      <h1 className="page-title">Галерея</h1>
      <p className="lead-text">Заходи кафедри: лекції, круглі столи, конференції, екскурсії та студентські конкурси. Натисніть на зображення, щоб збільшити.</p>
      <div className="gallery-grid">
        {gallery.map((g) => (
          <figure key={g.file}>
            <button onClick={() => setOpen(g)} aria-label={`Збільшити: ${g.title}`}>
              <img src={img(g.file)} alt={g.desc} loading="lazy" />
            </button>
            <figcaption><strong>{g.title}</strong><span>{g.desc}</span></figcaption>
          </figure>
        ))}
      </div>
      {open && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.title}>
          <img src={img(open.file)} alt={open.desc} />
          <p><strong>{open.title}.</strong> {open.desc}</p>
        </div>
      )}
    </section>
  );
}

export function News() {
  const [q, setQ] = useState('');
  const t = q.trim().toLowerCase();
  const list = news.filter((n) => (n.title + ' ' + n.lead + ' ' + n.tag).toLowerCase().includes(t));
  return (
    <section className="container section">
      <h1 className="page-title">Новини</h1>
      <input className="form-control search" type="search" placeholder="Пошук за назвою, темою чи типом заходу" value={q}
        onChange={(e) => setQ(e.target.value)} aria-label="Пошук новин" />
      {list.length ? <div className="news-grid">{list.map((n) => <NewsCard key={n.id} n={n} />)}</div>
        : <p>Нічого не знайдено. Спробуйте інше слово.</p>}
    </section>
  );
}

export function NewsItem() {
  const { id } = useParams();
  const n = news.find((x) => x.id === Number(id));
  if (!n) return <section className="container section"><p>Новину не знайдено.</p><Link to="/news">До всіх новин</Link></section>;
  const more = news.filter((x) => x.id !== n.id).slice(0, 3);
  return (
    <article className="container section narrow prose">
      <Link to="/news">← Усі новини</Link>
      <div className="meta mt-3"><span className="tag">{n.tag}</span><time>{n.date}</time></div>
      <h1 className="page-title">{n.title}</h1>
      <img className="hero-img" src={img(n.img)} alt="" />
      <p className="lead-text">{n.lead}</p>
      {n.body.map((p, i) => <p key={i}>{p}</p>)}
      <h2>Читайте також</h2>
      <ul>{more.map((x) => <li key={x.id}><Link to={`/news/${x.id}`}>{x.title}</Link> <time className="text-muted">({x.date})</time></li>)}</ul>
    </article>
  );
}

export function Contacts() {
  return (
    <section className="container section">
      <h1 className="page-title">Контакти</h1>
      <div className="contacts">
        <dl>
          <dt>Адреса</dt><dd>{SITE.address}</dd>
          <dt>Телефон</dt><dd>{SITE.phone}</dd>
          <dt>Електронна пошта</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd>
          <dt>Години роботи</dt><dd>{SITE.hours}</dd>
        </dl>
        <iframe title="Карта: розташування університету" loading="lazy" allowFullScreen
          src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`} />
      </div>
    </section>
  );
}
