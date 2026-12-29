import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import cssUrl from "../landing.css?url";
import { ArrowRight, ArrowLeft, Check, ChevronDown, Globe2, Headphones, Menu, Mic2, BookOpen, ShieldCheck, Star, X, Play, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "English Up | Seu inglês começa agora" },
      { name: "description", content: "Aprenda inglês com uma trilha organizada do básico à comunicação em situações reais." },
    ],
    links: [{ rel: "stylesheet", href: cssUrl }],
  }),
  component: EnglishUpPage,
});

const modules = [
  ["01","COMECE AQUI","Primeiros passos no inglês","Alfabeto, sons, cumprimentos e as primeiras frases.","HELLO","blue"],
  ["02","VOCABULÁRIO","Palavras para o dia a dia","Construa repertório para falar sobre você, sua rotina e o mundo.","WORDS","red"],
  ["03","ESTRUTURA","Gramática sem complicação","Entenda como organizar frases, perguntas e respostas.","A + B","cream"],
  ["04","COMPREENSÃO","Pronúncia e listening","Treine o ouvido para reconhecer sons e compreender o inglês falado.","LISTEN","blue"],
  ["05","CONVERSAÇÃO","Fale sobre sua rotina","Pratique diálogos e situações comuns do cotidiano.","LET'S TALK","red"],
  ["06","VIAGENS","Inglês para viajar","Aeroporto, hotel, restaurante, compras e passeios.","TRAVEL","cream"],
  ["07","CARREIRA","Inglês no trabalho","Vocabulário profissional, reuniões e comunicação.","CAREER","blue"],
  ["08","CULTURA","Inglês com filmes e séries","Explore expressões e formas naturais de falar.","PLAY","red"],
  ["09","GRAMÁTICA","Tempos verbais","Fale sobre passado, presente e futuro com mais clareza.","TIME","cream"],
  ["10","FLUÊNCIA","Conversação intermediária","Desenvolva ideias, conte histórias e dê opiniões.","SPEAK","blue"],
  ["11","EVOLUÇÃO","Amplie seu repertório","Avance na compreensão e na construção de frases.","LEVEL UP","red"],
  ["12","PRÁTICA","Inglês em ação","Conecte o que aprendeu a situações reais de comunicação.","GO!","cream"],
];

const faqs = [
  ["Preciso saber inglês para começar?","Não. A trilha começa pelos fundamentos do idioma e avança gradualmente, então você pode iniciar mesmo sem conhecimento prévio."],
  ["O curso serve para quem já sabe um pouco?","A jornada passa por conteúdos básicos e intermediários. O quiz desta página ajuda a identificar um ponto de partida aproximado."],
  ["Como vou estudar?","O conteúdo está organizado em módulos que abordam vocabulário, gramática, pronúncia, compreensão auditiva e conversação."],
  ["Posso estudar pelo celular?","Consulte as informações de acesso e compatibilidade na página ou no canal oficial de matrícula antes de comprar."],
  ["Em quanto tempo vou ficar fluente?","Não existe um prazo igual para todos. A evolução depende do seu nível inicial, frequência de estudo e prática constante."],
  ["Como funciona a garantia?","As condições e o prazo de garantia devem ser conferidos nos termos apresentados no checkout antes da confirmação da compra."],
];

const quiz = [
  {q:"Quando alguém diz “How are you?”, você…",a:["Não sei o que significa.","Entendo, mas tenho dificuldade para responder.","Consigo responder e continuar uma conversa."],score:[0,1,2]},
  {q:"Como você se sente ao montar uma frase em inglês?",a:["Ainda não consigo montar frases.","Consigo frases simples, mas erro bastante.","Consigo montar frases e variar estruturas."],score:[0,1,2]},
  {q:"Quando escuta uma conversa em inglês…",a:["Quase não reconheço as palavras.","Entendo algumas palavras e o assunto geral.","Entendo boa parte sem precisar traduzir tudo."],score:[0,1,2]},
  {q:"Você consegue falar sobre sua rotina em inglês?",a:["Ainda não.","Com frases curtas e alguma ajuda.","Sim, consigo explicar minha rotina."],score:[0,1,2]},
];

function EnglishUpPage() {
  const track=useRef<HTMLDivElement>(null);
  const [active,setActive]=useState(0);
  const [faq,setFaq]=useState<number|null>(0);
  const [menu,setMenu]=useState(false);
  const [step,setStep]=useState(-1);
  const [answers,setAnswers]=useState<number[]>([]);
  const [result,setResult]=useState(false);
  const [paused,setPaused]=useState(false);
  const [testimonial,setTestimonial]=useState(0);
  const total=answers.reduce((s,n)=>s+n,0);
  const level=total<=2?"Iniciante":total<=5?"Básico em desenvolvimento":"Intermediário";
  const scrollModules=(d:number)=>track.current?.scrollBy({left:d*340,behavior:"smooth"});
  const goOffer=()=>document.getElementById("oferta")?.scrollIntoView({behavior:"smooth"});
  useEffect(()=>{
    if(paused)return;
    const id=window.setInterval(()=>{
      const el=track.current;if(!el)return;
      const max=el.scrollWidth-el.clientWidth;
      if(el.scrollLeft>=max-8)el.scrollTo({left:0,behavior:"smooth"});
      else el.scrollBy({left:330,behavior:"smooth"});
    },3600);
    return()=>window.clearInterval(id);
  },[paused]);
  const answer=(value:number)=>{const next=[...answers,value];setAnswers(next);if(next.length===quiz.length)setResult(true);else setStep(step+1);};
  const restart=()=>{setStep(-1);setAnswers([]);setResult(false);};
  const testimonials=[
    {quote:"Aprender fica mais leve quando você sabe qual é o próximo passo.",name:"Uma jornada com direção",detail:"Organização para estudar com mais clareza"},
    {quote:"Pequenos avanços consistentes ajudam a construir confiança.",name:"Um passo de cada vez",detail:"Prática e evolução contínua"},
    {quote:"O inglês pode fazer parte da sua rotina, dos seus planos e das suas conquistas.",name:"Seu próximo capítulo",detail:"Conhecimento para novas possibilidades"}
  ];
  return <main className="eu-page">
    <header className="eu-header"><div className="eu-container eu-nav">
      <a className="eu-logo" href="#inicio"><span className="eu-logo-mark">E<span>U</span></span><span className="eu-logo-type">ENGLISH UP<small>YOUR WORLD STARTS HERE</small></span></a>
      <button className="eu-menu-toggle" aria-label="Abrir menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      <nav className={menu?"eu-menu is-open":"eu-menu"}><a href="#curso" onClick={()=>setMenu(false)}>O curso</a><a href="#modulos" onClick={()=>setMenu(false)}>Módulos</a><a href="#professor" onClick={()=>setMenu(false)}>Professor</a><a href="#quiz" onClick={()=>setMenu(false)}>Seu nível</a><a href="#duvidas" onClick={()=>setMenu(false)}>Dúvidas</a><button className="eu-nav-cta" onClick={goOffer}>VER A OFERTA <ArrowRight size={15}/></button></nav>
    </div></header>

    <section className="eu-hero" id="inicio"><div className="eu-hero-noise"/><div className="eu-container eu-hero-grid">
      <div className="eu-hero-copy"><div className="eu-kicker"><span className="eu-kicker-line"/> ENGLISH UP · CURSO COMPLETO</div>
        <div className="eu-hero-tag"><span>🇺🇸</span> DO ZERO À COMUNICAÇÃO</div>
        <h1>Chegou a hora de parar de só <em>entender</em> inglês.</h1>
        <p>Aprenda a construir frases, compreender conversas e se expressar com mais confiança. Um caminho organizado para levar o inglês da teoria para a sua vida.</p>
        <div className="eu-hero-actions"><button className="eu-btn eu-btn-red" onClick={goOffer}>QUERO COMEÇAR AGORA <ArrowRight size={18}/></button><a className="eu-btn eu-btn-glass" href="#modulos"><Play size={15}/> VER O QUE VOU APRENDER</a></div>
        <div className="eu-hero-proof"><span><Check/> Do básico ao intermediário</span><span><Check/> 12 módulos de aprendizagem</span></div>
      </div>
      <div className="eu-hero-stage"><div className="eu-hero-image"/><div className="eu-hero-image-shade"/><div className="eu-hero-image-caption"><small>THE WORLD IS YOURS</small><b>Speak beyond<br/>borders.</b></div><div className="eu-hero-orbit">ENGLISH <b>✦</b> OPPORTUNITY</div><div className="eu-hero-sticker"><span>YOUR</span><b>NEW<br/>CHAPTER</b><span>STARTS NOW</span></div><div className="eu-hero-mini"><span className="eu-mini-icon">Aa</span><div><b>Start speaking.</b><small>Comece com uma palavra.</small></div></div></div>
    </div><div className="eu-hero-ribbon"><div className="eu-container"><span>LEARN WITH PURPOSE</span><b>✦</b><span>BUILD CONFIDENCE</span><b>✦</b><span>OPEN NEW DOORS</span><b>✦</b><span>MAKE IT HAPPEN</span></div></div></section>

    <section className="eu-proof-strip"><div className="eu-container"><div><Globe2/><b>Inglês para a vida real</b><small>Conteúdos aplicáveis ao cotidiano</small></div><div><BookOpen/><b>Trilha organizada</b><small>Um caminho para acompanhar</small></div><div><Headphones/><b>Escuta e compreensão</b><small>Contato com o idioma falado</small></div><div><Mic2/><b>Mais prática</b><small>Foco em comunicação</small></div></div></section>

    <section className="eu-section eu-pain" id="curso"><div className="eu-container eu-two-col"><div className="eu-pain-visual"><div className="eu-pain-photo"/><div className="eu-pain-note"><span>IT'S YOUR TIME</span><b>Don't let<br/>English stop you.</b></div><span className="eu-pain-spark">✳</span></div><div className="eu-pain-copy"><div className="eu-label">VOCÊ NÃO PRECISA CONTINUAR ASSIM</div><h2>Já travou na hora de falar, mesmo conhecendo algumas palavras?</h2><p>Talvez você já tenha tentado aprender inglês com vídeos soltos, listas de palavras e explicações que não se conectam. Sem uma sequência, fica difícil perceber o progresso e saber o que estudar depois.</p><p>O English Up organiza essa jornada em etapas: você constrói a base, entende como o idioma funciona e avança para temas que aproximam o estudo da comunicação real.</p><ul><li><Check/>Pare de estudar assuntos desconectados.</li><li><Check/>Entenda a estrutura antes de decorar frases.</li><li><Check/>Amplie seu vocabulário com contexto.</li><li><Check/>Tenha um próximo passo claro na aprendizagem.</li></ul><button className="eu-text-link" onClick={()=>document.getElementById("modulos")?.scrollIntoView({behavior:"smooth"})}>CONHEÇA OS MÓDULOS <ArrowRight/></button></div></div></section>

    <section className="eu-modules" id="modulos"><div className="eu-container"><div className="eu-mod-head"><div><div className="eu-label eu-label-light">A SUA JORNADA, ETAPA POR ETAPA</div><h2>Do primeiro “hello”<br/>à confiança para se comunicar<span>.</span></h2><p>Veja os temas que você vai explorar ao longo do curso.</p></div><div className="eu-mod-controls"><button onClick={()=>scrollModules(-1)} aria-label="Módulos anteriores"><ArrowLeft/></button><button onClick={()=>scrollModules(1)} aria-label="Próximos módulos"><ArrowRight/></button></div></div>
      <div className="eu-module-track" ref={track} onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onTouchStart={()=>setPaused(true)} onTouchEnd={()=>setPaused(false)} onScroll={()=>{const el=track.current;if(!el)return;const cards=Array.from(el.querySelectorAll<HTMLElement>("[data-module]"));let ix=0,dist=Infinity;cards.forEach((c,i)=>{const d=Math.abs(c.offsetLeft-el.scrollLeft-el.offsetLeft);if(d<dist){dist=d;ix=i;}});setActive(ix);}}>
        {modules.map(m=><article className={"eu-module eu-module-"+m[5]} data-module key={m[0]}><div className="eu-module-art"><span>MODULE {m[0]}</span><b>{m[4]}</b><i>✦ ✦ ✦</i></div><div className="eu-module-content"><div className="eu-module-kicker">{m[1]}</div><h3>{m[2]}</h3><p>{m[3]}</p><div className="eu-module-foot">ETAPA {m[0]} <ArrowRight/></div></div></article>)}
      </div><div className="eu-module-footline"><div className="eu-dots">{modules.map((m,i)=><button key={m[0]} className={active===i?"active":""} onClick={()=>{const c=track.current?.querySelectorAll<HTMLElement>("[data-module]")[i];if(c)track.current?.scrollTo({left:c.offsetLeft-track.current.offsetLeft,behavior:"smooth"});}} aria-label={"Ir ao módulo "+m[0]}/>)}</div><span>CARROSSEL AUTOMÁTICO · 12 MÓDULOS</span></div>
    </div></section>

    <section className="eu-section eu-teacher" id="professor"><div className="eu-container eu-teacher-grid"><div className="eu-teacher-photo-wrap"><div className="eu-teacher-photo"/><div className="eu-teacher-badge"><Star fill="currentColor"/> <span>APRENDIZAGEM<br/>COM DIREÇÃO</span></div></div><div><div className="eu-label">QUEM VAI TE ACOMPANHAR</div><h2>Aprenda com orientação em cada etapa da sua jornada.</h2><p>Uma experiência de aprendizagem pensada para tornar o inglês mais claro, organizado e próximo da sua realidade.</p><div className="eu-teacher-points"><span><Check/> Conteúdo estruturado</span><span><Check/> Explicações por etapas</span><span><Check/> Foco em situações práticas</span></div><div className="eu-teacher-note">A foto e a apresentação pessoal do professor serão inseridas com o material oficial do curso.</div></div></div></section>

    <section className="eu-quiz-section" id="quiz"><div className="eu-container eu-quiz-grid"><div className="eu-quiz-intro"><div className="eu-label eu-label-light">DESCUBRA SEU PONTO DE PARTIDA</div><h2>Qual é o seu nível de inglês <em>hoje?</em></h2><p>Responda a quatro perguntas rápidas. No final, você recebe uma indicação inicial e entende como a trilha pode ajudar no seu desenvolvimento.</p><div className="eu-quiz-clock">⏱ <b>MENOS DE 1 MINUTO</b></div><div className="eu-quiz-deco">A<span>+</span></div></div><div className="eu-quiz-card">
      {step===-1&&!result&&<div className="eu-quiz-start"><span className="eu-quiz-icon"><Sparkles/></span><div className="eu-quiz-step">TESTE RÁPIDO · 4 PERGUNTAS</div><h3>Vamos descobrir de onde você está começando?</h3><p>Não é uma prova. Responda com sinceridade para receber uma orientação mais útil.</p><button className="eu-btn eu-btn-red" onClick={()=>setStep(0)}>COMEÇAR QUIZ <ArrowRight/></button></div>}
      {step>=0&&!result&&<div className="eu-quiz-question"><div className="eu-quiz-progress"><span>PERGUNTA {step+1} DE {quiz.length}</span><div><i style={{width:((step+1)/quiz.length*100)+"%"}}/></div></div><h3>{quiz[step].q}</h3><div className="eu-quiz-options">{quiz[step].a.map((a,i)=><button key={a} onClick={()=>answer(quiz[step].score[i])}><span>{String.fromCharCode(65+i)}</span>{a}<ArrowRight/></button>)}</div><button className="eu-quiz-back" onClick={()=>step===0?setStep(-1):(setStep(step-1),setAnswers(answers.slice(0,-1)))}><ArrowLeft/> VOLTAR</button></div>}
      {result&&<div className="eu-quiz-result"><span className="eu-result-check"><Check/></span><div className="eu-quiz-step">SEU RESULTADO INICIAL</div><h3>Seu ponto de partida: <em>{level}</em></h3><p>{total<=2?"A trilha pode ajudar você a construir uma base sólida, começando por vocabulário, frases e estruturas essenciais.":total<=5?"Você já tem algum contato com o idioma. A sequência pode ajudar a organizar o que sabe e desenvolver compreensão e conversação.":"Você demonstra familiaridade com fundamentos do inglês. Os conteúdos intermediários podem ajudar a ampliar repertório e praticar comunicação."}</p><button className="eu-btn eu-btn-red" onClick={goOffer}>QUERO CONHECER O CURSO <ArrowRight/></button><button className="eu-quiz-restart" onClick={restart}>Refazer o teste</button></div>}
    </div></div></section>

    <section className="eu-section eu-testimonials"><div className="eu-container"><div className="eu-test-head"><div><div className="eu-label">SUA EVOLUÇÃO COMEÇA COM UM PASSO</div><h2>Imagine onde o seu inglês<br/><em>pode te levar.</em></h2></div><div className="eu-test-arrows"><button onClick={()=>setTestimonial((testimonial+2)%3)} aria-label="Anterior"><ArrowLeft/></button><button onClick={()=>setTestimonial((testimonial+1)%3)} aria-label="Próximo"><ArrowRight/></button></div></div><div className="eu-testimonial-card"><div className="eu-quote-mark">“</div><div className="eu-testimonial-copy"><div className="eu-stars">★★★★★</div><blockquote>{testimonials[testimonial].quote}</blockquote><b>{testimonials[testimonial].name}</b><small>{testimonials[testimonial].detail}</small></div><div className="eu-testimonial-side"><span>ENGLISH UP</span><b>YOUR<br/>VOICE.<br/><em>YOUR<br/>FUTURE.</em></b><i>✦</i></div></div><div className="eu-test-disclaimer">Este espaço está preparado para receber depoimentos reais de alunos do curso. Não foram publicados relatos fictícios.</div></div></section>

    <section className="eu-offer" id="oferta"><div className="eu-container"><div className="eu-offer-top"><div className="eu-label eu-label-light">TAKE THE NEXT STEP</div><h2>Seu inglês pode começar <em>agora.</em></h2><p>Conheça o curso, siga uma trilha organizada e comece a desenvolver sua comunicação.</p></div><div className="eu-offer-card"><div className="eu-offer-main"><div className="eu-offer-chip">ENGLISH UP · CURSO COMPLETO</div><h3>Uma nova forma de aprender inglês.</h3><p>Tenha acesso a uma jornada de conteúdos para construir sua base e avançar na comunicação.</p><ul><li><Check/> 12 módulos de aprendizagem</li><li><Check/> Vocabulário e gramática</li><li><Check/> Pronúncia e compreensão auditiva</li><li><Check/> Inglês para viagens e trabalho</li><li><Check/> Temas para ampliar sua comunicação</li></ul><div className="eu-offer-price"><span>CONSULTE A CONDIÇÃO ESPECIAL</span><b>Oferta disponível na página de matrícula</b></div><a className="eu-btn eu-btn-red" href="#matricula-info">QUERO ACESSAR O CURSO <ArrowRight/></a></div><div className="eu-offer-aside"><div className="eu-offer-seal"><ShieldCheck/><b>COMPRA<br/>SEGURA</b></div><h4>Comece a investir no seu inglês.</h4><p>Antes de finalizar, confira o valor, as formas de pagamento, o prazo de acesso e as condições de garantia informadas oficialmente.</p><div className="eu-guarantee"><ShieldCheck/><div><b>GARANTIA E TRANQUILIDADE</b><small>Consulte o prazo e as regras de garantia apresentados no checkout.</small></div></div><div className="eu-offer-flag">🇺🇸 <span>LEARN · PRACTICE · SPEAK</span></div></div></div><div className="eu-offer-legal" id="matricula-info">Valores, formas de pagamento, prazo de acesso e condições de garantia devem ser confirmados na página oficial de matrícula.</div></div></section>

    <section className="eu-faq eu-section" id="duvidas"><div className="eu-container eu-faq-grid"><div><div className="eu-label">AINDA TEM DÚVIDAS?</div><h2>Vamos deixar tudo <em>mais claro.</em></h2><p>Confira as respostas para algumas das perguntas mais comuns antes de começar.</p><div className="eu-faq-art">LET'S<br/><span>GO!</span><i>✦</i></div></div><div className="eu-faq-list">{faqs.map(([q,a],i)=><article className={faq===i?"is-open":""} key={q}><button onClick={()=>setFaq(faq===i?null:i)} aria-expanded={faq===i}>{q}<ChevronDown/></button>{faq===i&&<p>{a}</p>}</article>)}</div></div></section>

    <footer className="eu-footer"><div className="eu-container"><div className="eu-footer-main"><a className="eu-logo" href="#inicio"><span className="eu-logo-mark">E<span>U</span></span><span className="eu-logo-type">ENGLISH UP<small>YOUR WORLD STARTS HERE</small></span></a><p>Seu mundo começa com uma palavra.<br/><b>Your world starts here.</b></p><button onClick={goOffer}>VER A OFERTA ↑</button></div><div className="eu-footer-bottom"><span>© {new Date().getFullYear()} English Up. Todos os direitos reservados.</span><span>LEARN · PRACTICE · SPEAK · EXPLORE</span></div></div></footer>
  </main>;
}
