import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { slides, img } from './data.js';

export default function Slider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n) => setI((n + slides.length) % slides.length);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="slider" aria-roledescription="carousel" aria-label="Головні події"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {slides.map((s, n) => (
        <div key={s.title} className={'slide' + (n === i ? ' active' : '')} aria-hidden={n !== i}>
          <img src={img(s.img)} alt="" />
          <div className="slide-caption container">
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <Link className="btn btn-accent" to={s.to}>Докладніше</Link>
          </div>
        </div>
      ))}
      <button className="slider-btn prev" onClick={() => go(i - 1)} aria-label="Попередній слайд">‹</button>
      <button className="slider-btn next" onClick={() => go(i + 1)} aria-label="Наступний слайд">›</button>
      <div className="dots">
        {slides.map((s, n) => (
          <button key={s.title} className={n === i ? 'on' : ''} onClick={() => go(n)} aria-label={`Слайд ${n + 1}`} />
        ))}
      </div>
    </section>
  );
}
