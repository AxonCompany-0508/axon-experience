"use client";

import { useMemo, useState } from "react";

const questions = [
  {
    prompt: "Quando você descobre uma marca nova, o que mais chama sua atenção?",
    options: [
      { label: "Uma ideia diferente e bem posicionada", score: 0 },
      { label: "Como ela se comunica e conquista pessoas", score: 1 },
      { label: "A experiência, tecnologia e organização por trás", score: 2 }
    ]
  },
  {
    prompt: "Qual habilidade você gostaria de desenvolver agora?",
    options: [
      { label: "Pensamento estratégico e visão de futuro", score: 0 },
      { label: "Criatividade, comunicação e marketing", score: 1 },
      { label: "Dados, processos e tecnologia", score: 2 }
    ]
  },
  {
    prompt: "Diante de um desafio, qual costuma ser seu primeiro movimento?",
    options: [
      { label: "Entender o cenário antes de agir", score: 0 },
      { label: "Testar uma ideia e observar a resposta", score: 1 },
      { label: "Organizar informações e automatizar etapas", score: 2 }
    ]
  }
];

const profiles = [
  {
    title: "O estrategista",
    description: "Você tende a olhar o contexto, conectar sinais e buscar direção antes de acelerar. Estratégia é transformar observação em escolhas melhores.",
    next: "Explore como posicionamento e planejamento ajudam a construir consistência."
  },
  {
    title: "O explorador",
    description: "Você se interessa por ideias, comunicação e experimentação. Seu olhar percebe como marcas criam conexão e conquistam espaço.",
    next: "Explore como conteúdo, criatividade e distribuição trabalham juntos."
  },
  {
    title: "O construtor",
    description: "Você gosta de entender sistemas, dados e formas de fazer as coisas funcionarem melhor. Tecnologia ganha valor quando resolve problemas reais.",
    next: "Explore como processos e automações podem aproximar informação e decisão."
  }
];

const radarItems = [
  {
    category: "COMPORTAMENTO",
    title: "A atenção virou um ativo disputado.",
    description: "Em um ambiente cheio de estímulos, marcas relevantes não dependem apenas de aparecer. Precisam entregar clareza, contexto e uma experiência que mereça atenção.",
    question: "Sua comunicação está interrompendo ou realmente ajudando?"
  },
  {
    category: "MARKETING",
    title: "Alcance não é o mesmo que preferência.",
    description: "Ser visto pode iniciar uma relação. Confiança, consistência e uma proposta compreensível ajudam a transformar visibilidade em escolha.",
    question: "O público entende por que deveria escolher sua marca?"
  },
  {
    category: "TECNOLOGIA",
    title: "Automatizar não é simplesmente acelerar.",
    description: "Uma boa automação reduz fricção e conecta etapas. Antes de automatizar, vale entender o processo e definir o que precisa melhorar.",
    question: "Qual tarefa repetitiva poderia liberar tempo para algo mais importante?"
  },
  {
    category: "ESTRATÉGIA",
    title: "Crescimento também depende do que você decide não fazer.",
    description: "Priorizar é escolher onde concentrar energia. Uma direção clara evita que iniciativas desconectadas disputem os mesmos recursos.",
    question: "O que hoje consome esforço sem aproximar você do objetivo?"
  }
];

function shareText(text: string) {
  const shareData = { title: "Axon — ideias em movimento", text, url: window.location.href };
  if (typeof navigator !== "undefined" && navigator.share) {
    void navigator.share(shareData).catch(() => undefined);
  } else if (typeof navigator !== "undefined" && navigator.clipboard) {
    void navigator.clipboard.writeText(text + " " + window.location.href);
  }
}

export function AudienceExperience() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [radarIndex, setRadarIndex] = useState(() => Math.floor(Date.now() / 86400000) % radarItems.length);
  const [showResult, setShowResult] = useState(false);
  const radar = radarItems[radarIndex];
  const answeredCount = answers.filter((answer) => typeof answer === "number").length;
  const profile = useMemo(() => {
    if (answeredCount !== questions.length) return profiles[0];
    const total = answers.reduce((sum, score) => sum + score, 0);
    return profiles[Math.min(2, Math.floor(total / 2.5))];
  }, [answers]);

  function selectAnswer(questionIndex: number, score: number) {
    setAnswers((current) => {
      const next = [...current];
      next[questionIndex] = score;
      return next;
    });
    setShowResult(false);
  }

  return (
    <section className="audience-experience" id="axon-radar">
      <div className="audience-shell">
        <div className="audience-intro">
          <span className="audience-kicker">AXON / IDEIAS EM MOVIMENTO</span>
          <p className="audience-overline">CURIOSIDADE TAMBÉM MOVE O MUNDO</p>
          <h2>Não precisa ter uma empresa para <em>pensar como quem constrói.</em></h2>
          <p>Explore comportamento, marketing, estratégia e tecnologia. Descubra seu jeito de pensar e leve uma ideia nova com você.</p>
        </div>

        <div className="audience-grid">
          <article className="audience-quiz">
            <div className="audience-card-top"><span>01 / INTERAÇÃO</span><span>3 PERGUNTAS</span></div>
            <p className="audience-overline">UM TESTE RÁPIDO DE PERSPECTIVA</p>
            <h3>Qual é o seu jeito de enxergar oportunidades?</h3>
            <div className="audience-progress" aria-label={`Pergunta ${Math.min(answeredCount + 1, 3)} de 3`}>
              <i style={{ width: (answeredCount / questions.length) * 100 + "%" }} />
            </div>
            {questions.map((question, index) => (
              <fieldset className="audience-question" key={question.prompt}>
                <legend><span>0{index + 1}</span>{question.prompt}</legend>
                <div className="audience-options">
                  {question.options.map((option) => (
                    <button
                      type="button"
                      key={option.label}
                      className={answers[index] === option.score ? "is-picked" : ""}
                      aria-pressed={answers[index] === option.score}
                      onClick={() => selectAnswer(index, option.score)}
                    >
                      {option.label}<b>{answers[index] === option.score ? "✓" : "↗"}</b>
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
            {showResult && answeredCount === questions.length ? (
              <div className="audience-result" aria-live="polite">
                <span>SEU PERFIL DE PERSPECTIVA</span>
                <h4>{profile.title}</h4>
                <p>{profile.description}</p>
                <small>{profile.next}</small>
                <button type="button" onClick={() => shareText(`Meu perfil na experiência Axon: ${profile.title}. ${profile.description}`)}>
                  Compartilhar meu resultado ↗
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="audience-primary"
                disabled={answers.length !== questions.length}
                onClick={() => setShowResult(true)}
              >
                Revelar meu perfil <span>↗</span>
              </button>
            )}
            <button className="audience-reset" type="button" onClick={() => { setAnswers([]); setShowResult(false); }}>
              Refazer experiência
            </button>
          </article>

          <article className="audience-radar">
            <div className="audience-card-top"><span>02 / RADAR AXON</span><span>IDEIA DO DIA</span></div>
            <div className="radar-orbit" aria-hidden="true"><span>AXON</span><i /><b /></div>
            <span className="radar-category">{radar.category}</span>
            <h3>{radar.title}</h3>
            <p>{radar.description}</p>
            <div className="radar-question"><span>PARA PENSAR</span><strong>{radar.question}</strong></div>
            <div className="radar-controls">
              <button type="button" aria-label="Ideia anterior" onClick={() => setRadarIndex((radarIndex + radarItems.length - 1) % radarItems.length)}>←</button>
              <span>{String(radarIndex + 1).padStart(2, "0")} / {String(radarItems.length).padStart(2, "0")}</span>
              <button type="button" aria-label="Próxima ideia" onClick={() => setRadarIndex((radarIndex + 1) % radarItems.length)}>→</button>
            </div>
            <button className="radar-share" type="button" onClick={() => shareText(`Radar Axon — ${radar.title} ${radar.description}`)}>
              Compartilhar esta ideia ↗
            </button>
          </article>
        </div>
        <div className="audience-footer-note"><span>AXON / OPEN PERSPECTIVES</span><p>Conhecimento não é exclusivo de quem empreende. É para quem quer entender melhor o mundo em movimento.</p></div>
      </div>
    </section>
  );
}
