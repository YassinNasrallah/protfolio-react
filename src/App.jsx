import Showcase from "./components/Showcase";
import { categories, certificates, contact, skills } from "./data/portfolio";
function LinkedIn() {
  return contact.linkedin ? <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> : <span className="muted">LinkedIn (coming soon)</span>;
}
export default function App() {
  return <>
      <header className="wrap">
        <nav aria-label="Main">{["about", "projects", "skills", "contact"].map((id) => <button key={id} onClick={() => document.getElementById(id)?.scrollIntoView()}>{id[0].toUpperCase() + id.slice(1)}</button>)}</nav>
      </header>
      <main className="wrap">
        <section className="hero">
          <h1>Yassin Nassrallah</h1>
          <p className="role">Software Developer</p>
          <p>I build web applications with React and TypeScript, and backend services with Java and Spring Boot.</p>
          <div className="actions">
            <button className="btn" onClick={() => document.getElementById("projects")?.scrollIntoView()}>View projects</button>
            <a className="btn ghost" href={`mailto:${contact.email}`}>Contact me</a>
            <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
            <LinkedIn />
          </div>
        </section>
        <section id="about">
          <h2>About me</h2>
          <p>I am a software developer focused on building modern applications with JavaScript, React, TypeScript, Java and Spring Boot. My interests are software architecture, clean code, UI/UX and backend development. I hold a Baccalaureate in Physics.</p>
        </section>
        <section id="projects">
          <h2>Projects</h2>
          {categories.map((c) => <div className={`category ${c.id}`} key={c.id}>
              <h3>{c.title}</h3><p className="muted">{c.note}</p>
              <Showcase projects={c.projects} />
            </div>)}
        </section>
        <section id="skills">
          <h2>Skills</h2>
          <dl>{Object.entries(skills).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.join(", ")}</dd></div>)}</dl>
          <h2>Certifications &amp; Learning</h2>
          <div className="grid">{certificates.map((c) => <article className="cert" key={c.title}>
              <img className="shot empty" src={c.image}></img>
              <h3>{c.title}</h3>{c.issuer && <p>{c.issuer}</p>}<p className="muted">{c.text}</p>
              {c.link ? <a href={c.link}>Verify</a> : <span className="muted">Verification link not added yet</span>}
            </article>)}
          </div>
        </section>
        <section id="contact">
          <h2>Contact</h2>
          <div className="actions"><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={contact.github}>GitHub</a><LinkedIn /></div>
        </section>
      </main>
    </>;
}
