import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import cssUrl from "../landing.css?url";
import { ArrowDown, ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, Globe2, Headphones, Menu, Mic2, Plane, Play, Sparkles, X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "English Up | Destrave seu inglês" },
      { name: "description", content: "Uma jornada de inglês do básico à comunicação: vocabulário, gramática, compreensão e conversação." },
    ],
    links: [{ rel: "stylesheet", href: cssUrl }],
  }),
  component: EnglishUpPage,
});

const modules = [
  { n: "01", level: "START", title: "Primeiros passos", desc: "Alfabeto, sons, cumprimentos e as primeiras frases.", icon: "HELLO", color: "blue" },
  { n: "02", level: "BÁSICO", title: "Vocabulário essencial", desc: "Palavras e expressões para falar sobre sua rotina.", icon: "WORDS", color: "red" },
  { n: "03", level: "BÁSICO", title: "Gramática na prática", desc: "Monte frases, faça perguntas e organize suas ideias.", icon: "A + B", color: "cream" },
  { n: "04", level: "BÁSICO", title: "Pronúncia e listening", desc: "Reconheça sons e desenvolva a compreensão auditiva.", icon: "♫", color: "blue" },
  { n: "05", level: "A1 · A2", title: "Conversação cotidiana", desc: "Diálogos, perguntas e situações do dia a dia.", icon: "LET'S TALK", color: "red" },
  { n: "06", level: "A2", title: "Inglês para viagens", desc: "Aeroporto, hospedagem, restaurantes e passeios.", icon: "TRAVEL", color: "cream" },
  { n: "07", level: "A2 · B1", title: "Inglês profissional", desc: "Vocabulário e comunicação para o ambiente de trabalho.", icon: "CAREER", color: "blue" },
  { n: "08", level: "B1", title: "Inglês com conteúdos", desc: "Filmes, séries, músicas e expressões naturais.", icon: "PLAY", color: "red" },
  { n: "09", level: "B1", title: "Tempos verbais", desc: "Entenda estruturas e fale sobre diferentes momentos.", icon: "TIME", color: "cream" },
  { n: "10", level: "B1 · B2", title: "Conversação intermediária", desc: "Conte histórias, explique ideias e dê opiniões.", icon: "SPEAK", color: "blue" },
  { n: "11", level: "B2", title: "Expansão do inglês", desc: "Amplie repertório, precisão e naturalidade.", icon: "LEVEL UP", color: "red" },
  { n: "12", level: "PRÁTICA", title: "Inglês em ação", desc: "Conecte o que aprendeu a contextos reais.", icon: "GO!", color: "cream" },
];

const questions = [
  ["Preciso ter conhecimento prévio?", "Não. A proposta começa pelos fundamentos do idioma e avança gradualmente. Você pode iniciar mesmo que esteja dando os primeiros passos."],
  ["O curso é indicado para quem está começando?", "Sim. A trilha apresenta conteúdos introdutórios e segue para temas de maior complexidade, respeitando uma progressão de aprendizagem."],
  ["Como os módulos estão organizados?", "Os módulos percorrem vocabulário, gramática, pronúncia, compreensão auditiva e conversação, além de temas ligados a viagens e trabalho."],
  ["Posso estudar pelo celular?", "A compatibilidade, a plataforma e as condições de acesso devem ser confirmadas no canal oficial de matrícula."],
  ["Em quanto tempo vou aprender inglês?", "O ritmo de evolução varia conforme seu ponto de partida, frequência de estudo e prática. O curso oferece uma trilha de conteúdos; fluência exige dedicação contínua."],
  ["Onde vejo valores e acesso?", "As informações atualizadas sobre investimento, pagamento e liberação do conteúdo devem ser consultadas no canal oficial de inscrição."],
];

function EnglishUpPage() {
  const track = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(0);
  const scrollModules = (direction: number) => {
    const el = track.current;
    if (!el) return;
    const amount = Math.max(280, el.clientWidth * 0.82);
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };
  const scrollToEnroll = () => document.getElementById("matricula")?.scrollIntoView({ behavior: "smooth" });
  return (
    <main className="eu-page">
      <header className="eu-header">
        <div className="eu-container eu-nav">
          <a className="eu-logo" href="#top" aria-label="English Up início"><span className="eu-logo-mark">E<span>U</span></span><span className="eu-logo-type">ENGLISH UP<small>YOUR WORLD STARTS HERE</small></span></a>
          <button className="eu-menu-toggle" aria-label="Abrir menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <nav className={menuOpen ? "eu-menu is-open" : "eu-menu"}>
            <a href="#curso" onClick={() => setMenuOpen(false)}>O curso</a><a href="#conteudo" onClick={() => setMenuOpen(false)}>Conteúdo</a><a href="#metodo" onClick={() => setMenuOpen(false)}>Como funciona</a><a href="#duvidas" onClick={() => setMenuOpen(false)}>Dúvidas</a>
            <button className="eu-nav-cta" onClick={scrollToEnroll}>QUERO COMEÇAR <ArrowRight size={15} /></button>
          </nav>
        </div>
      </header>

      <section className="eu-hero" id="top">
        <div className="eu-hero-stars" />
        <div className="eu-container eu-hero-layout">
          <div className="eu-hero-copy">
            <div className="eu-kicker"><span className="eu-flag">🇺🇸</span> OPEN YOUR WORLD</div>
            <h1>O inglês não precisa ser um sonho distante<span>.</span></h1>
            <p className="eu-hero-sub">Comece do básico, construa sua confiança e avance para se comunicar em um mundo de novas possibilidades.</p>
            <div className="eu-hero-buttons"><button className="eu-btn eu-btn-red" onClick={scrollToEnroll}>QUERO APRENDER INGLÊS <ArrowRight size={18} /></button><a className="eu-btn eu-btn-outline" href="#conteudo"><Play size={15} /> CONHECER O CONTEÚDO</a></div>
            <div className="eu-hero-checks"><span><Check size={16} /> Do básico em diante</span><span><Check size={16} /> Conteúdo organizado</span></div>
          </div>
          <div className="eu-hero-visual">
            <div className="eu-hero-photo" role="img" aria-label="Vista de Manhattan, Nova York" />
            <div className="eu-photo-overlay" />
            <div className="eu-photo-label"><span>NEW YORK CITY</span><b>THE WORLD<br />IS WAITING.</b><i>USA · 40° N</i></div>
            <div className="eu-round-stamp"><span>LEARN</span><b>✦</b><span>EXPLORE</span></div>
            <div className="eu-floating-card"><span className="eu-card-icon">Aa</span><span><b>One step at a time.</b><small>Seu inglês começa aqui.</small></span></div>
          </div>
        </div>
        <div className="eu-hero-marquee"><div className="eu-container"><span>LEARN</span><b>✦</b><span>PRACTICE</span><b>✦</b><span>SPEAK</span><b>✦</b><span>EXPLORE</span><b>✦</b><span>CONNECT</span></div></div>
      </section>

      <section className="eu-benefits" id="curso"><div className="eu-container eu-benefit-grid">
        <article><span><Globe2 /></span><div><b>Um idioma, novos caminhos</b><small>Mais possibilidades no mundo.</small></div></article>
        <article><span><BookOpen /></span><div><b>Trilha de aprendizagem</b><small>Conteúdos em sequência.</small></div></article>
        <article><span><Headphones /></span><div><b>Ouvir e compreender</b><small>Treine seus ouvidos.</small></div></article>
        <article><span><Mic2 /></span><div><b>Falar com confiança</b><small>Pratique a comunicação.</small></div></article>
      </div></section>

      <section className="eu-intro eu-section"><div className="eu-container eu-intro-grid">
        <div className="eu-intro-picture"><div className="eu-intro-photo" /><div className="eu-picture-note"><span>YOUR NEXT CHAPTER</span><b>Say yes<br />to the world.</b></div><span className="eu-red-star">✳</span></div>
        <div className="eu-intro-text"><div className="eu-label">TALVEZ VOCÊ SE IDENTIFIQUE</div><h2>Você até conhece algumas palavras. Mas, na hora de falar, <em>falta confiança?</em></h2>
          <p>Aprender um novo idioma pode parecer complicado quando você não sabe por onde começar ou sente que está sempre estudando assuntos soltos.</p>
          <p>O English Up reúne uma sequência de temas para ajudar você a construir sua base, desenvolver a compreensão e levar o idioma para situações práticas.</p>
          <ul>{["Entenda os fundamentos antes de avançar.","Amplie seu vocabulário com temas do cotidiano.","Trabalhe pronúncia, escuta e construção de frases.","Conheça expressões usadas em diferentes situações."].map(item => <li key={item}><Check size={17} />{item}</li>)}</ul>
          <a className="eu-inline-link" href="#conteudo">DESCUBRA A TRILHA COMPLETA <ArrowRight size={16} /></a>
        </div>
      </div></section>

      <section className="eu-curriculum eu-section" id="conteudo"><div className="eu-container">
        <div className="eu-section-head"><div><div className="eu-label eu-label-light">YOUR ENGLISH ROADMAP</div><h2>Do primeiro “hello”<br />a novas possibilidades<span>.</span></h2><p>Explore os temas que fazem parte da jornada de aprendizagem.</p></div><div className="eu-slider-arrows"><button onClick={() => scrollModules(-1)} aria-label="Voltar módulos"><ArrowLeft /></button><button onClick={() => scrollModules(1)} aria-label="Avançar módulos"><ArrowRight /></button></div></div>
        <div className="eu-module-track" ref={track} onScroll={() => { const el = track.current; if (!el) return; const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-module]")); let nearest = 0; let distance = Number.POSITIVE_INFINITY; cards.forEach((card, index) => { const current = Math.abs(card.getBoundingClientRect().left - el.getBoundingClientRect().left); if (current < distance) { distance = current; nearest = index; } }); setActive(nearest); }}>
          {modules.map((m, i) => <article className={"eu-module eu-module-" + m.color} data-module key={m.n}><div className="eu-module-art"><span className="eu-module-index">UNIT {m.n}</span><strong>{m.icon}</strong><span className="eu-module-spark">✦ ✦ ✦</span></div><div className="eu-module-body"><div className="eu-module-meta"><span>MÓDULO {m.n}</span><small>{m.level}</small></div><h3>{m.title}</h3><p>{m.desc}</p><span className="eu-module-bottom">ETAPA DE APRENDIZAGEM <ArrowRight size={14} /></span></div></article>)}
        </div>
        <div className="eu-track-foot"><div className="eu-track-dots">{modules.map((m, i) => <button key={m.n} className={active === i ? "selected" : ""} aria-label={"Ir ao módulo " + m.n} onClick={() => { const el = track.current; const card = el?.querySelectorAll<HTMLElement>("[data-module]")[i]; if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" }); setActive(i); }} />)}</div><span>DESLIZE PARA VER OS 12 MÓDULOS <ArrowRight size={14} /></span></div>
      </div></section>

      <section className="eu-method eu-section" id="metodo"><div className="eu-container"><div className="eu-centered"><div className="eu-label">SIMPLES DE ENTENDER. FÁCIL DE ACOMPANHAR.</div><h2>Aprender um idioma é uma jornada.<br /><em>Tenha um caminho para seguir.</em></h2><p>Uma progressão que conecta conhecimento, compreensão e prática.</p></div><div className="eu-method-steps">
        {[["01","Construa sua base","Comece pelos sons, palavras e expressões fundamentais."],["02","Organize suas frases","Conheça estruturas e padrões para se comunicar."],["03","Treine a compreensão","Desenvolva o listening e reconheça diferentes sons."],["04","Pratique conversas","Explore diálogos e situações do cotidiano."],["05","Amplie seu repertório","Avance para temas e construções mais complexas."]].map(([n,t,d]) => <article key={n}><span>{n}</span><div className="eu-step-rule" /><h3>{t}</h3><p>{d}</p></article>)}
      </div></div></section>

      <section className="eu-world"><div className="eu-container eu-world-grid"><div><div className="eu-label">ENGLISH GOES EVERYWHERE</div><h2>O mundo fica maior quando você <em>se comunica.</em></h2><p>Viajar, estudar, trabalhar ou simplesmente aproveitar seus conteúdos favoritos: o inglês pode fazer parte de muitos momentos da sua vida.</p><button className="eu-btn eu-btn-red" onClick={scrollToEnroll}>COMECE SUA JORNADA <ArrowRight size={17} /></button></div><div className="eu-world-tiles">
        <article className="eu-world-tile eu-tile-travel"><span>01 / TRAVEL</span><b>Explore<br />new places.</b><small>Descubra novos destinos.</small></article>
        <article className="eu-world-tile eu-tile-career"><span>02 / CAREER</span><b>Go further<br />at work.</b><small>Amplie seus horizontes.</small></article>
        <article className="eu-world-tile eu-tile-culture"><span>03 / CULTURE</span><b>Enjoy the<br />original.</b><small>Conecte-se a outros conteúdos.</small></article>
        <article className="eu-world-tile eu-tile-people"><span>04 / CONNECTION</span><b>Meet the<br />world.</b><small>Crie novas conexões.</small></article>
      </div></div></section>

      <section className="eu-features eu-section"><div className="eu-container"><div className="eu-centered"><div className="eu-label">WHY ENGLISH UP</div><h2>Mais clareza para estudar.<br /><em>Mais repertório para avançar.</em></h2></div><div className="eu-feature-grid">
        <article><span><BookOpen /></span><h3>Conteúdo progressivo</h3><p>Uma sequência que parte dos fundamentos e apresenta novos desafios.</p></article>
        <article><span><Headphones /></span><h3>Compreensão auditiva</h3><p>Temas voltados a sons, pronúncia e entendimento do idioma falado.</p></article>
        <article><span><Mic2 /></span><h3>Comunicação cotidiana</h3><p>Vocabulário e diálogos conectados a situações que você pode vivenciar.</p></article>
        <article><span><Sparkles /></span><h3>Aprendizado amplo</h3><p>Assuntos de viagens, trabalho, cultura e desenvolvimento do idioma.</p></article>
      </div></div></section>

      <section className="eu-enroll" id="matricula"><div className="eu-container"><div className="eu-enroll-panel"><div className="eu-enroll-decoration">USA <span>✦</span> ENGLISH</div><div className="eu-label eu-label-light">YOUR TIME IS NOW</div><h2>Seu próximo capítulo<br />pode começar com <em>hello.</em></h2><p>Dê o primeiro passo para aprender inglês com uma trilha completa e organizada.</p><a className="eu-btn eu-btn-white" href="#duvidas">QUERO SABER COMO COMEÇAR <ArrowRight size={18} /></a><small>Consulte as informações de matrícula, valores e acesso no canal oficial do curso.</small></div></div></section>

      <section className="eu-faq eu-section" id="duvidas"><div className="eu-container eu-faq-grid"><div><div className="eu-label">FREQUENT QUESTIONS</div><h2>Suas dúvidas,<br />respondidas<span>.</span></h2><p>Confira algumas informações importantes antes de iniciar sua jornada.</p><div className="eu-faq-mark">FAQ<span>✳</span></div></div><div className="eu-questions">{questions.map(([q, a], i) => <article className={openFaq === i ? "eu-question is-open" : "eu-question"} key={q}><button aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{q}</span><ChevronDown size={19} /></button>{openFaq === i && <p>{a}</p>}</article>)}</div></div></section>

      <footer className="eu-footer"><div className="eu-container"><div className="eu-footer-main"><a className="eu-logo eu-footer-logo" href="#top"><span className="eu-logo-mark">E<span>U</span></span><span className="eu-logo-type">ENGLISH UP<small>YOUR WORLD STARTS HERE</small></span></a><p>Seu mundo começa com uma palavra.<br /><b>Your world starts here.</b></p><a href="#top">VOLTAR AO TOPO ↑</a></div><div className="eu-footer-bottom"><span>© {new Date().getFullYear()} English Up. Todos os direitos reservados.</span><span>LEARN · PRACTICE · SPEAK · EXPLORE</span></div></div></footer>
    </main>
  );
}
