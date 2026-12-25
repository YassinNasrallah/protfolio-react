import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard, A11y } from "swiper/modules";
export default function Showcase({ projects }) {
  const [index, setIndex] = useState(0);
  const p = projects[index];
  return <div className="showcase">
      <article className="feature" key={p.name}>
        <div className="media">
          {p.images.length ? <Swiper
    modules={[Navigation, Pagination, Keyboard, A11y]}
    navigation={p.images.length > 1}
    pagination={{ clickable: true }}
    keyboard={{ enabled: true, onlyInViewport: true }}
    speed={450}
  >
              {p.images.map((src, i) => <SwiperSlide key={src}><img className="shot" src={src} alt={`${p.name}, screenshot ${i + 1}`} loading="lazy" /></SwiperSlide>)}
            </Swiper> : <div className="shot empty">Screenshot coming soon</div>}
        </div>
        <div>
          <h3>{p.name}</h3>
          <p>{p.text}</p>
          <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="actions">
            <a className="btn" href={p.repo} target="_blank" rel="noreferrer">View on GitHub</a>
          </div>
        </div>
      </article>
      {projects.length > 1 && <div className="previews">
          {projects.map((item, i) => <button key={item.name} aria-pressed={i === index} onClick={() => setIndex(i)}>
              {item.images[0] ? <img className="shot" src={item.images[0]} alt="" /> : <span className="shot empty" />}
              {item.name}
            </button>)}
        </div>}
    </div>;
}
