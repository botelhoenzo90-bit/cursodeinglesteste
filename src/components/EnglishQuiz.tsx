import { useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, Check, RotateCcw, Sparkles, Target, Trophy } from 'lucide-react';
import { getQuizLevel, quizQuestions, scoreQuiz } from '@/lib/english-quiz';

export function EnglishQuiz() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [review, setReview] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const question = quizQuestions[step];
  const score = scoreQuiz(answers);
  const level = getQuizLevel(score);
  const focusTitle = () => requestAnimationFrame(() => titleRef.current?.focus());
  const restart = () => { setAnswers([]); setStep(0); setFinished(false); setReview(false); setStarted(true); focusTitle(); };
  return <section id="quiz" className="english-section quiz-section">
    <div className="english-container quiz-layout">
      <div className="quiz-copy"><span className="eyebrow"><Sparkles size={16} /> SEU PONTO DE PARTIDA</span><h2>O seu inglês está <br />em que <em>nível?</em></h2><p>Troque o “acho que sei” por um primeiro direcionamento. Descubra por onde começar com um quiz leve e interativo.</p><div className="quiz-points"><span><Check size={18} /> 10 perguntas progressivas</span><span><Check size={18} /> Resultado na hora</span><span><Check size={18} /> Sem cadastro</span></div><p className="fine-print">Avaliação indicativa de vocabulário, leitura e gramática. Não é um teste oficial e não avalia escuta ou fala.</p></div>
      <div className="quiz-card">
        {!started ? <div className="quiz-intro"><div className="quiz-symbol"><Target size={38} /></div><span className="mini-label">LET’S FIND YOUR START</span><h3>Um novo começo<br />em poucas perguntas.</h3><p>Escolha a alternativa que parece certa. Não sabe uma resposta? Tudo bem — esse também é um ponto de partida.</p><button className="english-button red-button" onClick={() => {setStarted(true); focusTitle();}}>Descobrir meu nível <ArrowRight size={19} /></button><small>Sem pressão. Sem cronômetro. No seu ritmo.</small></div>
        : finished ? <div className="quiz-result" aria-live="polite"><div className="quiz-symbol"><Trophy size={36} /></div><span className="mini-label">SEU RESULTADO INDICATIVO</span><h3 ref={titleRef} tabIndex={-1}>{level.title}</h3><span className="score-chip">{score} de {quizQuestions.length} respostas corretas</span><h4>{level.label}</h4><p>{level.description}</p><div className="recommended"><BookLabel /> Comece explorando: <strong>{level.module}</strong></div><a className="english-button blue-button" href="#modulos">Explorar a trilha <ArrowRight size={18} /></a><div className="quiz-result-actions"><button onClick={() => setReview(!review)}>{review ? 'Ocultar revisão' : 'Revisar respostas'}</button><button onClick={restart}><RotateCcw size={15} /> Refazer quiz</button></div>{review && <div className="quiz-review">{quizQuestions.map((q, i) => <div key={q.prompt}><strong>{i + 1}. {answers[i] === q.correct ? 'Resposta correta' : 'Vamos aprender'}</strong><p>{q.prompt}</p><span>Sua resposta: {answers[i] === -1 ? 'Não sei ainda' : q.options[answers[i] ?? -1]}</span><p><b>Correta: {q.options[q.correct]}</b><br />{q.explanation}</p></div>)}</div>}</div>
        : question && <div className="quiz-question"><div className="quiz-top"><span>PERGUNTA {String(step + 1).padStart(2, '0')}</span><span>{step + 1} / {quizQuestions.length}</span></div><div className="quiz-progress" role="progressbar" aria-label="Progresso do quiz" aria-valuemin={0} aria-valuemax={10} aria-valuenow={step + 1}><span style={{width: `${(step + 1) * 10}%`}} /></div><h3 ref={titleRef} tabIndex={-1}>{question.prompt}</h3><fieldset><legend className="sr-only">Escolha uma resposta</legend>{[...question.options, 'Não sei ainda'].map((option, i) => { const value = i === question.options.length ? -1 : i; return <label className={`quiz-option ${answers[step] === value ? 'selected' : ''}`} key={option}><input type="radio" name={`question-${step}`} checked={answers[step] === value} onChange={() => setAnswers(previous => { const next = [...previous]; next[step] = value; return next; })} /><span className="option-letter">{i === 4 ? '?' : String.fromCharCode(65 + i)}</span><span>{option}</span>{answers[step] === value && <Check size={18} />}</label>; })}</fieldset><div className="quiz-bottom"><button className="quiz-back" disabled={step === 0} onClick={() => {setStep(step - 1); focusTitle();}}><ArrowLeft size={17} /> Voltar</button><button className="english-button blue-button" disabled={answers[step] === undefined} onClick={() => {if (step === quizQuestions.length - 1) setFinished(true); else setStep(step + 1); focusTitle();}}>{step === quizQuestions.length - 1 ? 'Ver meu resultado' : 'Próxima pergunta'}<ArrowRight size={17} /></button></div></div>}
      </div>
    </div>
  </section>;
}
function BookLabel() { return <Target size={18} />; }
