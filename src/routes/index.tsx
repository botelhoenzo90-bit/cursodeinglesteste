import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import cssUrl from "../landing.css?url";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Compass, Globe2, Headphones, Languages, Menu, Mic2, Play, ShieldCheck, Sparkles, Target, BookOpen, Clock3, Award, MessageCircle, Plane, BriefcaseBusiness, GraduationCap, X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "English Up | Três experiências para transformar seu inglês" },
      { name: "description", content: "Compare três propostas completas de página para o curso English Up e descubra a experiência de aprendizagem." },
    ],
    links: [{ rel: "stylesheet", href: cssUrl }],
  }),
  component: EnglishUpPage,
});

const curriculum = [
  ["01","FOUNDATIONS","Fundamentos do inglês","Alfabeto, sons, cumprimentos, apresentações e primeiras construções.","HELLO","blue"],
  ["02","EVERYDAY WORDS","Vocabulário essencial","Palavras e expressões para falar de você, rotina, pessoas e lugares.","WORDS","red"],
  ["03","BUILD SENTENCES","Estrutura das frases","Como organizar ideias, fazer perguntas, responder e negar.","A + B","cream"],
  ["04","LISTEN & UNDERSTAND","Escuta e pronúncia","Reconhecimento de sons, ritmo, pronúncia e compreensão oral.","LISTEN","blue"],
  ["05","SPEAK WITH EASE","Conversação cotidiana","Diálogos, apresentações, preferências e situações do dia a dia.","LET'S TALK","red"],
  ["06","TRAVEL ENGLISH","Inglês para viagens","Aeroporto, imigração, hotel, restaurante, compras e passeios.","TRAVEL","cream"],
  ["07","WORK & CAREER","Inglês profissional","Vocabulário de trabalho, reuniões, apresentações e mensagens.","CAREER","blue"],
  ["08","REAL EXPRESSIONS","Expressões naturais","Frases comuns, expressões e formas mais naturais de se comunicar.","SAY IT","red"],
  ["09","GRAMMAR IN USE","Gramática aplicada","Tempos verbais, conectores e estruturas em contexto.","GRAMMAR","cream"],
  ["10","MORE FLUENCY","Desenvolvimento da fluência","Relatar experiências, explicar ideias e ampliar respostas.","SPEAK UP","blue"],
  ["11","CONFIDENT LISTENING","Compreensão ampliada","Treino de escuta com diferentes contextos e vocabulário.","HEAR IT","red"],
  ["12","ENGLISH IN ACTION","Inglês em ação","Revisão e aplicação dos conhecimentos em situações reais.","GO!","cream"],
];

const quizQuestions = [
  { q: "Quando alguém pergunta “Where are you from?”, você…", sub: "Compreensão de perguntas básicas", a: ["Não reconheço a pergunta.", "Entendo a pergunta, mas preciso pensar para responder.", "Entendo e consigo responder com naturalidade." ] },
  { q: "Como você se sai ao apresentar a si mesmo em inglês?", sub: "Vocabulário e apresentação pessoal", a: ["Ainda não sei como começar.", "Consigo dizer meu nome e algumas informações.", "Consigo me apresentar e acrescentar detalhes." ] },
  { q: "Ao ouvir um vídeo curto em inglês…", sub: "Compreensão auditiva", a: ["Reconheço poucas palavras.", "Entendo palavras-chave e parte da ideia.", "Acompanho boa parte do conteúdo." ] },
  { q: "Qual destas situações combina mais com você?", sub: "Construção de frases", a: ["Preciso começar aprendendo palavras e frases simples.", "Consigo formar frases curtas com alguma dificuldade.", "Consigo explicar ideias e conectar frases." ] },
  { q: "Se precisasse pedir algo em um café no exterior…", sub: "Comunicação prática", a: ["Não saberia o que dizer.", "Tentaria com frases simples e apoio.", "Conseguiria fazer o pedido e tirar dúvidas." ] },
];

const faqItems = [
  ["O curso é indicado para iniciantes?","A proposta começa pelos fundamentos e avança gradualmente. Consulte a descrição oficial dos módulos para confirmar o conteúdo e o nível contemplado."],
  ["Quem já conhece um pouco de inglês pode aproveitar?","A trilha reúne fundamentos, vocabulário, gramática, compreensão e comunicação. O quiz é uma orientação inicial, não uma certificação de proficiência."],
  ["Como os conteúdos estão organizados?","A página apresenta uma trilha em módulos, com temas que vão da base do idioma a situações práticas. Confira a área oficial de matrícula para ver o conteúdo e formato de cada aula."],
  ["Posso estudar pelo celular?","A compatibilidade, plataforma e requisitos de acesso devem ser confirmados na página oficial de matrícula."],
  ["Em quanto tempo vou aprender inglês?","O ritmo varia conforme o ponto de partida, frequência de estudo e prática. Não é adequado prometer fluência em um prazo fixo."],
  ["Qual é o valor e como funciona a garantia?","Preço, formas de pagamento, prazo de acesso e condições de garantia precisam ser confirmados no checkout oficial antes da compra."],
];

const concepts = [
  {
    id: "01", name: "THE AMERICAN EDIT", style: "concept-editorial", eyebrow: "DIREÇÃO 01 · EDITORIAL / PREMIUM", badge: "AUTORIDADE E CLAREZA",
    headline: <>O inglês que abre<br/><em>novos caminhos.</em></>,
    lead: "Uma jornada completa para sair do estudo solto e construir uma comunicação mais segura, etapa por etapa.",
    cta: "QUERO COMEÇAR MINHA JORNADA", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1500&q=90",
    imageAlt: "Rua urbana americana ao entardecer",
    kicker: "YOUR NEXT CHAPTER STARTS HERE",
    introTitle: "Você não precisa estudar mais. Precisa estudar com direção.",
    introText: "Quando cada vídeo ensina uma coisa diferente, é difícil conectar o que você aprende. Uma trilha organizada ajuda a entender o que vem primeiro, como os assuntos se relacionam e onde aplicar cada conhecimento.",
    method: "Uma estrutura pensada para construir a base, desenvolver compreensão e levar o idioma para situações que fazem parte da vida.",
    quizTitle: "Descubra seu ponto de partida.",
    offerTitle: "Dê ao seu inglês um plano de verdade.",
    offerText: "Acesse a apresentação oficial do curso e confira os detalhes para começar com clareza.",
    footer: "LEARN WITH PURPOSE. SPEAK WITH CONFIDENCE."
  },
  {
    id: "02", name: "THE BLUE EXPERIENCE", style: "concept-blue", eyebrow: "DIREÇÃO 02 · MODERNA / ENERGÉTICA", badge: "MOVIMENTO E MOTIVAÇÃO",
    headline: <>Seu mundo é maior<br/>quando você <em>fala inglês.</em></>,
    lead: "Aprenda no seu ritmo, conecte palavras e ideias e prepare-se para usar o inglês em conversas, viagens e oportunidades.",
    cta: "QUERO DESTRAVAR MEU INGLÊS", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1500&q=90",
    imageAlt: "Paisagem urbana de Londres com ônibus vermelho",
    kicker: "THINK BIG. SPEAK ENGLISH.",
    introTitle: "Chega de começar do zero toda vez.",
    introText: "Aprender um idioma exige continuidade. Em vez de acumular conteúdos aleatórios, siga uma sequência que conecta vocabulário, estrutura, escuta e conversação.",
    method: "Cada etapa tem um papel: entender, praticar, repetir e ampliar. Assim você enxerga sua evolução e sabe qual habilidade desenvolver em seguida.",
    quizTitle: "Vamos mapear o seu inglês?",
    offerTitle: "O próximo passo começa com você.",
    offerText: "Conheça a proposta completa, veja o que está incluído e confira as condições atuais de matrícula.",
    footer: "BIG IDEAS. NEW PLACES. MORE POSSIBILITIES."
  },
  {
    id: "03", name: "THE LANGUAGE CLUB", style: "concept-club", eyebrow: "DIREÇÃO 03 · CLUBE / SOFISTICADO", badge: "IMERSÃO E EXPERIÊNCIA",
    headline: <>Make English part<br/>of your <em>world.</em></>,
    lead: "Uma experiência de aprendizagem com uma trilha clara para ampliar seu repertório e ganhar confiança ao se expressar.",
    cta: "ENTRAR PARA ESSA JORNADA", image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=1500&q=90",
    imageAlt: "Cabine de avião e vista de viagem",
    kicker: "A LANGUAGE. A THOUSAND POSSIBILITIES.",
    introTitle: "O idioma ganha sentido quando encontra a sua vida.",
    introText: "Não basta reconhecer palavras isoladas. É preciso compreender como elas se conectam, ouvir o idioma em contexto e praticar formas de expressar o que você pensa.",
    method: "Uma jornada que combina fundamentos, situações reais e prática progressiva para transformar o contato com o inglês em conhecimento aplicável.",
    quizTitle: "Where are you right now?",
    offerTitle: "Your next chapter starts now.",
    offerText: "Explore os detalhes do programa e veja as informações oficiais de acesso, investimento e garantia.",
    footer: "EXPLORE MORE. CONNECT BETTER. GO FURTHER."
  }
];

function LevelQuiz({ concept }: { concept: typeof concepts[number] }) {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<number[]>([]);
  const score = useMemo(() => answers.reduce((sum, value) => sum + value, 0), [answers]);
  const result = answers.length === quizQuestions.length;
  const level = score <= 3 ? "Iniciante" : score <= 7 ? "Básico em desenvolvimento" : "Intermediário";
  const description = score <= 3
    ? "Seu melhor começo é construir uma base: sons, vocabulário essencial e frases curtas. A trilha pode ajudar a organizar esses primeiros passos."
    : score <= 7
      ? "Você já reconhece alguns elementos do idioma. O próximo passo é conectar o que sabe, fortalecer a compreensão e praticar respostas mais completas."
      : "Você demonstra familiaridade com situações básicas. Vale aprofundar estruturas, ampliar repertório e praticar a comunicação em contextos variados.";
  const choose = (value: number) => {
    setAnswers(current => [...current, value]);
    setStep(current => current + 1);
  };
  const restart = () => { setStep(-1); setAnswers([]); };
  return <div className="quiz-panel">
    <div className="quiz-panel-top"><div><span className="micro-label">LEVEL CHECK · {concept.id}</span><h3>{concept.quizTitle}</h3></div><div className="quiz-medallion"><Target/></div></div>
    {!result && step === -1 && <div className="quiz-welcome"><div className="quiz-welcome-art"><span>EN</span><b>01—05</b><i>✦</i></div><div className="quiz-welcome-copy"><span className="quiz-step-label">SEU INGLÊS, SEU PONTO DE PARTIDA</span><h4>Antes de avançar, entenda onde você está.</h4><p>Responda cinco perguntas sobre situações comuns. Não é uma prova nem substitui uma avaliação de proficiência: é um guia rápido para refletir sobre seu contato atual com o idioma.</p><button className="quiz-primary" onClick={() => setStep(0)}>COMEÇAR A AVALIAÇÃO <ArrowRight/></button><small><Clock3/> Cerca de 1 minuto · 5 perguntas</small></div></div>}
    {!result && step >= 0 && <div className="quiz-active">
      <div className="quiz-progress-head"><span>PERGUNTA <b>{step + 1}</b> / 05</span><span>{Math.round((step + 1) / 5 * 100)}%</span></div>
      <div className="quiz-progress"><i style={{width: ((step + 1) / 5 * 100) + "%"}}/></div>
      <div className="quiz-question-meta">{quizQuestions[step].sub}</div>
      <h4>{quizQuestions[step].q}</h4>
      <div className="quiz-answers">{quizQuestions[step].a.map((answer, index) => <button key={answer} onClick={() => choose(index)}><span>{String.fromCharCode(65 + index)}</span><b>{answer}</b><ArrowUpRight/></button>)}</div>
      <button className="quiz-back" onClick={() => { if (step === 0) { setStep(-1); setAnswers([]); } else { setStep(step - 1); setAnswers(current => current.slice(0, -1)); } }}><ChevronLeft/> VOLTAR À ANTERIOR</button>
    </div>}
    {result && <div className="quiz-result"><div className="result-ring"><span><Award/></span></div><span className="quiz-step-label">SEU RESULTADO INICIAL</span><h4>Seu ponto de partida é <em>{level}.</em></h4><p>{description}</p><div className="result-meter"><span/><span/><span className={score > 3 ? "filled" : ""}/><span className={score > 7 ? "filled" : ""}/></div><div className="result-note"><Sparkles/> Este resultado é orientativo e considera apenas suas respostas neste teste.</div><div className="result-actions"><a href={"#offer-" + concept.id} className="quiz-primary">VER COMO COMEÇAR <ArrowRight/></a><button onClick={restart}>REFAZER QUIZ</button></div></div>}
  </div>;
}

function ConceptSite({ concept }: { concept: typeof concepts[number] }) {
  const [faq, setFaq] = useState<number | null>(0);
  const [moduleIndex, setModuleIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollModules = (direction: number) => setModuleIndex(current => (current + direction + curriculum.length) % curriculum.length);
  return <article className={"concept-site " + concept.style} id={"site-" + concept.id}>
    <div className="concept-ribbon"><span>PROPOSTA {concept.id}</span><b>{concept.name}</b><span>{concept.badge}</span></div>
    <header className="concept-header"><div className="concept-container concept-nav"><a className="concept-logo" href={"#site-" + concept.id}><span className="logo-monogram">E<span>U</span></span><span>ENGLISH UP<small>LEARN · PRACTICE · SPEAK</small></span></a><button className="concept-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X/> : <Menu/>}</button><nav className={menuOpen ? "concept-links is-open" : "concept-links"}><a href={"#path-" + concept.id} onClick={() => setMenuOpen(false)}>O método</a><a href={"#modules-" + concept.id} onClick={() => setMenuOpen(false)}>Conteúdo</a><a href={"#level-" + concept.id} onClick={() => setMenuOpen(false)}>Seu nível</a><a href={"#faq-" + concept.id} onClick={() => setMenuOpen(false)}>Dúvidas</a><a className="nav-enroll" href={"#offer-" + concept.id} onClick={() => setMenuOpen(false)}>CONHECER O CURSO <ArrowUpRight/></a></nav></div></header>
    <section className="concept-hero"><div className="concept-container hero-layout"><div className="hero-copy"><div className="hero-overline"><span/> {concept.kicker}</div><div className="hero-pill"><Globe2/> CURSO COMPLETO DE INGLÊS</div><h1>{concept.headline}</h1><p>{concept.lead}</p><div className="hero-buttons"><a className="hero-main-cta" href={"#offer-" + concept.id}>{concept.cta} <ArrowRight/></a><a className="hero-secondary" href={"#modules-" + concept.id}><Play/> EXPLORAR O CONTEÚDO</a></div><div className="hero-assurances"><span><Check/> Trilha organizada</span><span><Check/> Do básico ao intermediário</span></div></div><div className="hero-visual"><img src={concept.image} alt={concept.imageAlt}/><div className="hero-image-shade"/><div className="hero-image-caption"><span>ENGLISH UP / {concept.id}</span><b>Go beyond<br/>what you know.</b></div><div className="hero-floating-card"><div className="floating-icon"><Languages/></div><div><b>One step at a time.</b><small>Seu próximo passo começa aqui.</small></div></div><div className="hero-image-index">01 <i/> 03</div></div></div><div className="hero-bottom-line"><div className="concept-container"><span>LEARN WITH PURPOSE</span><b>✳</b><span>BUILD YOUR CONFIDENCE</span><b>✳</b><span>OPEN NEW DOORS</span><b>✳</b><span>MAKE IT HAPPEN</span></div></div></section>
    <section className="concept-benefits"><div className="concept-container benefits-grid"><div><span className="benefit-icon"><BookOpen/></span><b>Aprendizado organizado</b><small>Conteúdos em uma sequência clara.</small></div><div><span className="benefit-icon"><Headphones/></span><b>Compreensão auditiva</b><small>Contato com sons e inglês falado.</small></div><div><span className="benefit-icon"><MessageCircle/></span><b>Comunicação prática</b><small>Vocabulário para situações reais.</small></div><div><span className="benefit-icon"><Compass/></span><b>Evolução progressiva</b><small>Um caminho para seguir avançando.</small></div></div></section>
    <section className="concept-section path-section" id={"path-" + concept.id}><div className="concept-container path-grid"><div className="path-photo"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85" alt="Pessoas estudando e colaborando em uma mesa"/><div className="photo-stamp"><span>YOUR</span><b>TIME<br/>TO GROW</b><i>✦</i></div><div className="photo-label">A BETTER WAY TO LEARN</div></div><div className="path-copy"><span className="section-eyebrow">01 / UMA NOVA FORMA DE APRENDER</span><h2>{concept.introTitle}</h2><p>{concept.introText}</p><p>{concept.method}</p><div className="path-checks"><span><Check/> Fundamentos antes de avançar</span><span><Check/> Vocabulário dentro de contexto</span><span><Check/> Escuta e comunicação na mesma jornada</span><span><Check/> Conteúdo dividido em etapas</span></div><a className="inline-arrow" href={"#modules-" + concept.id}>VEJA A TRILHA COMPLETA <ArrowRight/></a></div></div></section>
    <section className="concept-method"><div className="concept-container"><div className="method-heading"><div><span className="section-eyebrow">02 / O MÉTODO EM QUATRO MOVIMENTOS</span><h2>Entenda. Pratique.<br/><em>Conecte. Avance.</em></h2></div><p>Uma sequência simples de acompanhar, que ajuda a transformar contato com o idioma em conhecimento cada vez mais consistente.</p></div><div className="method-steps"><div><span>01</span><Languages/><h3>Construa a base</h3><p>Conheça sons, palavras, expressões e estruturas essenciais.</p></div><div><span>02</span><Headphones/><h3>Treine a compreensão</h3><p>Reconheça palavras e ideias em contextos falados.</p></div><div><span>03</span><Mic2/><h3>Pratique a expressão</h3><p>Organize frases e desenvolva respostas para situações reais.</p></div><div><span>04</span><Target/><h3>Amplie seu repertório</h3><p>Conecte os conhecimentos e avance para novos temas.</p></div></div></div></section>
    <section className="concept-modules" id={"modules-" + concept.id}><div className="concept-container"><div className="modules-heading"><div><span className="section-eyebrow">03 / CONTEÚDO PROGRAMÁTICO</span><h2>Uma jornada completa.<br/><em>Um passo de cada vez.</em></h2><p>Explore os temas que compõem a trilha de aprendizagem.</p></div><div className="module-controls"><button onClick={() => scrollModules(-1)} aria-label="Módulo anterior"><ChevronLeft/></button><button onClick={() => scrollModules(1)} aria-label="Próximo módulo"><ChevronRight/></button></div></div><div className="module-showcase"><div className="module-feature"><div className={"module-art tone-" + curriculum[moduleIndex][5]}><span>ENGLISH UP · MODULE {curriculum[moduleIndex][0]}</span><b>{curriculum[moduleIndex][4]}</b><i>✳</i><small>LEARN / PRACTICE / REPEAT</small></div><div className="module-feature-copy"><div><span>{curriculum[moduleIndex][1]}</span><h3>{curriculum[moduleIndex][2]}</h3><p>{curriculum[moduleIndex][3]}</p></div><b className="module-count">{curriculum[moduleIndex][0]}<small>/ 12</small></b></div></div><div className="module-list">{curriculum.map((item, index) => <button key={item[0]} className={moduleIndex === index ? "selected" : ""} onClick={() => setModuleIndex(index)}><span>{item[0]}</span><div><small>{item[1]}</small><b>{item[2]}</b></div><ArrowUpRight/></button>)}</div></div><div className="module-bottom"><span>12 ETAPAS DE APRENDIZAGEM</span><span>SELECIONE UM MÓDULO PARA EXPLORAR</span></div></div></section>
    <section className="concept-use"><div className="concept-container use-layout"><div className="use-copy"><span className="section-eyebrow">04 / ENGLISH IN REAL LIFE</span><h2>Leve o inglês para os lugares que você quer chegar.</h2><p>O idioma pode fazer parte de diferentes momentos da sua vida. A trilha aborda temas que aproximam o aprendizado de situações cotidianas.</p><div className="use-cards"><div><Plane/><b>Viagens</b><small>Aeroporto, hospedagem, alimentação e passeios.</small></div><div><BriefcaseBusiness/><b>Trabalho</b><small>Comunicação profissional, reuniões e carreira.</small></div><div><Globe2/><b>Dia a dia</b><small>Apresentações, conversas e novas experiências.</small></div></div></div><div className="use-photo"><img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1100&q=85" alt="Pessoa viajando com mala em uma estação"/><div className="use-photo-tag"><span>THE WORLD</span><b>IS WAITING.</b></div></div></div></section>
    <section className="concept-quiz" id={"level-" + concept.id}><div className="concept-container quiz-layout"><div className="quiz-intro"><span className="section-eyebrow">05 / DESCUBRA SEU NÍVEL</span><div className="quiz-number">05<span>QUESTIONS</span></div><h2>Seu inglês hoje.<br/><em>Seu próximo passo amanhã.</em></h2><p>Faça uma autoavaliação rápida e receba uma indicação inicial sobre o ponto em que vale concentrar seus estudos.</p><div className="quiz-promise"><span><ShieldCheck/></span><div><b>Sem pressão. Sem julgamento.</b><small>É um guia orientativo, não uma prova oficial.</small></div></div></div><LevelQuiz concept={concept}/></div></section>
    <section className="concept-offer" id={"offer-" + concept.id}><div className="concept-container"><div className="offer-heading"><span className="section-eyebrow">06 / SUA PRÓXIMA ETAPA</span><h2>{concept.offerTitle}</h2><p>{concept.offerText}</p></div><div className="offer-card"><div className="offer-main"><span className="offer-tag">ENGLISH UP · CURSO COMPLETO</span><h3>Mais clareza para aprender. Mais repertório para se comunicar.</h3><p>Uma proposta de aprendizagem organizada para quem quer desenvolver o inglês com consistência.</p><div className="offer-includes"><span><Check/> Trilha de 12 módulos</span><span><Check/> Vocabulário e estruturas</span><span><Check/> Pronúncia e compreensão</span><span><Check/> Situações do cotidiano, viagens e trabalho</span><span><Check/> Quiz orientativo de nível</span></div><a className="offer-cta" href="#official-enrollment">VER CONDIÇÕES DE MATRÍCULA <ArrowRight/></a></div><div className="offer-side"><div className="offer-shield"><ShieldCheck/></div><span className="offer-side-kicker">ANTES DE SE MATRICULAR</span><h3>Confira todos os detalhes.</h3><p>Veja na página oficial o investimento, as formas de pagamento, o prazo de acesso, o conteúdo liberado e as condições de garantia.</p><div className="offer-detail"><Check/><span><b>Informações transparentes</b><small>Consulte os termos oficiais antes de concluir.</small></span></div><div className="offer-detail"><Check/><span><b>Compra com segurança</b><small>Confirme os dados diretamente no checkout.</small></span></div><div className="offer-flag">🇺🇸 <b>YOUR FUTURE IS YOURS</b></div></div></div><div className="offer-footnote" id="official-enrollment">Preço, condições comerciais, prazo de acesso e garantia devem ser apresentados e confirmados na página oficial de matrícula.</div></div></section>
    <section className="concept-faq" id={"faq-" + concept.id}><div className="concept-container faq-layout"><div className="faq-intro"><span className="section-eyebrow">07 / PERGUNTAS FREQUENTES</span><h2>Antes de começar,<br/><em>tire suas dúvidas.</em></h2><p>Informação clara para você entender a proposta e decidir com tranquilidade.</p><div className="faq-big-word">ASK<span>.</span></div></div><div className="faq-accordion">{faqItems.map(([question, answer], index) => <article className={faq === index ? "faq-open" : ""} key={question}><button onClick={() => setFaq(faq === index ? null : index)} aria-expanded={faq === index}><span><small>0{index + 1}</small>{question}</span><ChevronDown/></button>{faq === index && <p>{answer}</p>}</article>)}</div></div></section>
    <section className="concept-last-cta"><div className="concept-container last-cta-inner"><div><span className="section-eyebrow">YOUR STORY. YOUR VOICE.</span><h2>O próximo passo<br/><em>é seu.</em></h2><p>Conheça a proposta completa do English Up e descubra como começar.</p></div><a href={"#offer-" + concept.id}>{concept.cta} <ArrowUpRight/></a></div></section>
    <footer className="concept-footer"><div className="concept-container footer-top"><a className="concept-logo" href={"#site-" + concept.id}><span className="logo-monogram">E<span>U</span></span><span>ENGLISH UP<small>LEARN · PRACTICE · SPEAK</small></span></a><p>{concept.footer}</p><a href={"#site-" + concept.id}>VOLTAR AO TOPO ↑</a></div><div className="concept-container footer-bottom"><span>ENGLISH UP · CONCEITO {concept.id}</span><span>Conteúdo e condições sujeitos às informações oficiais do curso.</span></div></footer>
  </article>;
}

function EnglishUpPage() {
  return <main className="comparison-page"><div className="comparison-intro"><div className="comparison-brand"><span className="logo-monogram">E<span>U</span></span><div><b>ENGLISH UP</b><small>TRÊS DIREÇÕES CRIATIVAS · UM CURSO</small></div></div><div className="comparison-copy"><span>SELEÇÃO DE DESIGN · 2026</span><h1>Três experiências.<br/><em>Qual representa o seu curso?</em></h1><p>Explore as três propostas completas, uma após a outra. Cada versão tem identidade visual, narrativa e experiência próprias — incluindo conteúdo programático, quiz interativo, oferta e FAQ.</p></div><div className="comparison-index">{concepts.map(concept => <a key={concept.id} href={"#site-" + concept.id}><span>{concept.id}</span><b>{concept.name}</b><ArrowUpRight/></a>)}</div></div>{concepts.map(concept => <ConceptSite key={concept.id} concept={concept}/>)}<div className="comparison-end"><span>ENGLISH UP · DESIGN EXPLORATION</span><b>Escolha a direção visual que mais combina com o curso.</b><a href="#site-01">VOLTAR AO INÍCIO ↑</a></div></main>;
}
