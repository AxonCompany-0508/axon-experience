"use client";

import Image from "next/image";
import { AudienceExperience } from "./audience-experience";
import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";

type Challenge = {
  id: string;
  title: string;
  summary: string;
  signal: string;
  direction: string;
};

type Pillar = {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
  tags: string[];
};

type MethodKey = "paid" | "organic" | "conversion";

const mobileChapters = [
  { id: "m-inicio", label: "A entrada" },
  { id: "m-desafio", label: "Seu cenário" },
  { id: "m-estrutura", label: "A estrutura" },
  { id: "m-t3d", label: "Método T3D" },
  { id: "m-lab", label: "AXON LAB" },
  { id: "m-conversa", label: "Próximo passo" }
];

const challenges: Challenge[] = [
  {
    id: "acquisition",
    title: "Atrair clientes",
    summary: "A geração de oportunidades ainda depende de ações isoladas.",
    signal: "Quando a aquisição oscila, o comercial também perde previsibilidade.",
    direction: "Conectar posicionamento, conteúdo e campanhas a uma estratégia contínua de demanda."
  },
  {
    id: "conversion",
    title: "Vender melhor",
    summary: "Existe interesse, mas parte das oportunidades não avança.",
    signal: "Sem processo e acompanhamento, contatos importantes podem se perder pelo caminho.",
    direction: "Estruturar atendimento, relacionamento e rotina comercial para dar continuidade às oportunidades."
  },
  {
    id: "management",
    title: "Decidir com clareza",
    summary: "Faltam informações organizadas para escolher as próximas prioridades.",
    signal: "Sem indicadores, a empresa pode confundir movimento com evolução.",
    direction: "Organizar dados, rotina de análise e indicadores que apoiem decisões."
  },
  {
    id: "integration",
    title: "Conectar as áreas",
    summary: "Marketing, comercial e operação parecem trabalhar separados.",
    signal: "Quando cada área segue uma direção, o esforço pode se dispersar.",
    direction: "Alinhar estratégia, marketing, tecnologia e operação em um plano integrado."
  }
];

const pillars: Pillar[] = [
  {
    id: "strategy",
    number: "01",
    title: "Estratégia",
    summary: "Direção antes da execução.",
    detail: "Entender o momento da empresa, definir prioridades e transformar objetivos em um plano coerente com a realidade do negócio.",
    tags: ["Diagnóstico", "Prioridades", "Planejamento"]
  },
  {
    id: "marketing",
    number: "02",
    title: "Marketing",
    summary: "Atrair e construir preferência.",
    detail: "Conectar posicionamento, conteúdo, mídia e presença digital para aproximar a empresa das pessoas certas.",
    tags: ["Aquisição", "Presença", "Demanda"]
  },
  {
    id: "technology",
    number: "03",
    title: "Tecnologia",
    summary: "Informação que aproxima decisões.",
    detail: "Usar ferramentas, dados e automações para dar visibilidade à operação e reduzir tarefas desconectadas.",
    tags: ["Dados", "Ferramentas", "Automação"]
  },
  {
    id: "operations",
    number: "04",
    title: "Operação",
    summary: "Transformar oportunidade em processo.",
    detail: "Organizar atendimento, relacionamento e acompanhamento comercial para que as oportunidades tenham continuidade.",
    tags: ["Processos", "Relacionamento", "Conversão"]
  }
];

const methods: Record<MethodKey, {
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  actions: string[];
}> = {
  paid: {
    label: "Pago",
    eyebrow: "AQUISIÇÃO",
    title: "Aparecer para as pessoas certas.",
    description: "Campanhas planejadas a partir do público, da oferta e do objetivo comercial. Investir é só uma parte: testar, medir e ajustar também faz parte do trabalho.",
    actions: ["Planejamento de campanhas", "Segmentação e criativos", "Medição e otimização"]
  },
  organic: {
    label: "Orgânico",
    eyebrow: "AUTORIDADE",
    title: "Construir presença e confiança.",
    description: "Conteúdo e posicionamento ajudam as pessoas a entender o valor da empresa, reconhecer sua autoridade e manter a marca presente na decisão.",
    actions: ["Posicionamento de marca", "Conteúdo estratégico", "Presença e relacionamento"]
  },
  conversion: {
    label: "Conversão",
    eyebrow: "CONVERSÃO",
    title: "Dar continuidade ao interesse.",
    description: "A experiência não termina quando o lead chega. Atendimento, processo, acompanhamento e análise comercial fazem parte da estrutura.",
    actions: ["Jornada de atendimento", "Processo comercial", "Indicadores e acompanhamento"]
  }
};

function money(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  }).format(value);
}

function MobileBrandMark({ size = 42 }: { size?: number }) {
  return (
    <Image
      src="/axon-logo.svg"
      alt="Axon — O sinal que move o seu negócio"
      width={size}
      height={size}
      className="m-brand-logo"
    />
  );
}

function ChapterLabel({ number, children }: { number: string; children: ReactNode }) {
  return (
    <div className="m-chapter-label">
      <span>{number} / 06</span>
      <span className="m-chapter-label-line" />
      <span>{children}</span>
    </div>
  );
}

export function MobileExperience() {
  const [activeChapter, setActiveChapter] = useState("m-inicio");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeChallenge, setActiveChallenge] = useState(challenges[0].id);
  const [activePillar, setActivePillar] = useState(pillars[0].id);
  const [activeMethod, setActiveMethod] = useState<MethodKey>("paid");
  const [investment, setInvestment] = useState(2000);
  const [cpl, setCpl] = useState(5);
  const [conversion, setConversion] = useState(10);
  const [ticket, setTicket] = useState(500);
  const [formNotice, setFormNotice] = useState(false);

  const selectedChallenge = challenges.find((item) => item.id === activeChallenge) ?? challenges[0];
  const selectedPillar = pillars.find((item) => item.id === activePillar) ?? pillars[0];
  const selectedMethod = methods[activeMethod];
  const activeIndex = Math.max(0, mobileChapters.findIndex((item) => item.id === activeChapter));

  const projection = useMemo(() => {
    const leads = cpl > 0 ? Math.floor(investment / cpl) : 0;
    const sales = Math.floor((leads * conversion) / 100);
    const revenue = sales * ticket;
    return {
      leads,
      sales,
      revenue,
      roas: investment > 0 ? revenue / investment : 0,
      acquisitionCost: sales > 0 ? investment / sales : 0
    };
  }, [investment, cpl, conversion, ticket]);

  useEffect(() => {
    const elements = mobileChapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!("IntersectionObserver" in window) || elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveChapter(visible.target.id);
      },
      { rootMargin: "-18% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  function goToChapter(id: string) {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleDiagnostic(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormNotice(true);
  }

  const nextChapter = mobileChapters[Math.min(activeIndex + 1, mobileChapters.length - 1)];

  return (
    <main className="mobile-experience">
      <header className="m-header">
        <a className="m-brand" href="#m-inicio" aria-label="Axon — início">
          <MobileBrandMark />
          <span>AXON</span>
        </a>
        <button
          type="button"
          className={menuOpen ? "m-menu-button is-open" : "m-menu-button"}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fechar capítulos" : "Abrir capítulos"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "FECHAR" : "CAPÍTULOS"}</span>
          <i /><i />
        </button>
      </header>

      {menuOpen && (
        <nav className="m-menu-panel" aria-label="Capítulos da experiência">
          <p>ESCOLHA POR ONDE EXPLORAR</p>
          {mobileChapters.map((chapter, index) => (
            <button key={chapter.id} type="button" onClick={() => goToChapter(chapter.id)}>
              <span>0{index + 1}</span>{chapter.label}<b>↗</b>
            </button>
          ))}
        </nav>
      )}

      <section className="m-hero m-chapter" id="m-inicio">
        <div className="m-hero-topline"><span>AXON / EXPERIENCE</span><span>UMA ESTRUTURA DE CRESCIMENTO</span></div>
        <div className="m-hero-content">
          <p className="m-eyebrow"><span /> ESTRATÉGIA · MARKETING · TECNOLOGIA</p>
          <h1>Crescimento não acontece por acaso.<em> É construído.</em></h1>
          <p className="m-hero-description">
            Uma estrutura completa para conectar as partes que fazem uma empresa avançar.
          </p>
          <button className="m-primary-button" type="button" onClick={() => goToChapter("m-desafio")}>
            Entrar na experiência <span>↓</span>
          </button>
        </div>

        <div className="m-hero-system">
          <div className="m-system-ring m-ring-one" />
          <div className="m-system-ring m-ring-two" />
          <div className="m-system-center"><strong>AXON</strong><small>GROWTH STRUCTURE</small></div>
          <button className="m-system-node m-node-top" type="button" onClick={() => { setActivePillar("strategy"); goToChapter("m-estrutura"); }}>ESTRATÉGIA</button>
          <button className="m-system-node m-node-right" type="button" onClick={() => { setActivePillar("marketing"); goToChapter("m-estrutura"); }}>MARKETING</button>
          <button className="m-system-node m-node-bottom" type="button" onClick={() => { setActivePillar("technology"); goToChapter("m-estrutura"); }}>TECNOLOGIA</button>
          <button className="m-system-node m-node-left" type="button" onClick={() => { setActivePillar("operations"); goToChapter("m-estrutura"); }}>OPERAÇÃO</button>
        </div>
        <div className="m-hero-bottomline">
          <span>TOQUE NOS PILARES PARA EXPLORAR</span>
          <span>01 — 06</span>
        </div>
      </section>

      <section className="m-section m-chapter" id="m-desafio">
        <div className="m-section-inner">
          <ChapterLabel number="02">SEU MOMENTO</ChapterLabel>
          <p className="m-overline">UMA PERGUNTA PARA COMEÇAR</p>
          <h2>O que mais impede sua empresa de <em>avançar hoje?</em></h2>
          <p className="m-section-intro">Toque no ponto que mais conversa com sua realidade. Explore a leitura e veja uma direção possível.</p>

          <div className="m-choice-list">
            {challenges.map((challenge, index) => (
              <button
                type="button"
                key={challenge.id}
                className={activeChallenge === challenge.id ? "m-choice-card is-selected" : "m-choice-card"}
                aria-pressed={activeChallenge === challenge.id}
                onClick={() => setActiveChallenge(challenge.id)}
              >
                <span className="m-choice-number">0{index + 1}</span>
                <span className="m-choice-title">{challenge.title}</span>
                <span className="m-choice-icon">{activeChallenge === challenge.id ? "−" : "+"}</span>
              </button>
            ))}
          </div>

          <article className="m-insight-card" key={selectedChallenge.id}>
            <div className="m-insight-top"><span>SEU PONTO DE ATENÇÃO</span><span>{selectedChallenge.id.toUpperCase()}</span></div>
            <h3>{selectedChallenge.summary}</h3>
            <div className="m-insight-block">
              <span>O QUE PODE ESTAR ACONTECENDO</span>
              <p>{selectedChallenge.signal}</p>
            </div>
            <div className="m-insight-block m-insight-direction">
              <span>UMA DIREÇÃO POSSÍVEL</span>
              <p>{selectedChallenge.direction}</p>
            </div>
            <button type="button" className="m-inline-link" onClick={() => goToChapter("m-estrutura")}>
              Ver como as partes se conectam <span>↗</span>
            </button>
          </article>
          <p className="m-small-note">Esta leitura é um ponto de partida. A estratégia depende do contexto de cada empresa.</p>
        </div>
      </section>

      <div className="mobile-audience-wrap"><AudienceExperience /></div>

      <section className="m-section m-section-dark m-chapter" id="m-estrutura">
        <div className="m-section-inner">
          <ChapterLabel number="03">A ESTRUTURA</ChapterLabel>
          <p className="m-overline m-overline-light">CRESCIMENTO É CONEXÃO</p>
          <h2>Quatro pilares.<em> Uma direção.</em></h2>
          <p className="m-section-intro m-intro-light">Toque em cada parte da estrutura. Perceba como uma área influencia as outras.</p>

          <div className="m-pillar-stack">
            {pillars.map((pillar) => (
              <button
                type="button"
                key={pillar.id}
                className={activePillar === pillar.id ? "m-pillar-card is-selected" : "m-pillar-card"}
                aria-pressed={activePillar === pillar.id}
                onClick={() => setActivePillar(pillar.id)}
              >
                <span className="m-pillar-no">{pillar.number}</span>
                <span className="m-pillar-copy"><strong>{pillar.title}</strong><small>{pillar.summary}</small></span>
                <span className="m-pillar-plus">{activePillar === pillar.id ? "−" : "+"}</span>
              </button>
            ))}
          </div>

          <article className="m-pillar-detail" key={selectedPillar.id}>
            <div className="m-detail-overline"><span>{selectedPillar.number} / 04</span><span>COMO CONTRIBUI</span></div>
            <h3>{selectedPillar.title}</h3>
            <p>{selectedPillar.detail}</p>
            <div className="m-tag-row">
              {selectedPillar.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </article>
          <div className="m-connection-note"><span className="m-connection-mark">↗</span><p>Nenhum pilar trabalha sozinho. O valor está na conexão entre eles.</p></div>
        </div>
      </section>

      <section className="m-section m-chapter" id="m-t3d">
        <div className="m-section-inner">
          <ChapterLabel number="04">MÉTODO T3D</ChapterLabel>
          <p className="m-overline">TRÊS DIMENSÕES, UMA DIREÇÃO</p>
          <h2>Marketing conectado <em>ao crescimento.</em></h2>
          <p className="m-section-intro">Deslize pelas dimensões ou toque em uma delas para descobrir seu papel.</p>

          <div className="m-method-tabs" role="tablist" aria-label="Dimensões do método T3D">
            {(Object.keys(methods) as MethodKey[]).map((key, index) => (
              <button
                type="button"
                role="tab"
                aria-selected={activeMethod === key}
                className={activeMethod === key ? "m-method-tab is-selected" : "m-method-tab"}
                key={key}
                onClick={() => setActiveMethod(key)}
              >
                <span>0{index + 1}</span>{methods[key].label}<b>{activeMethod === key ? "●" : "○"}</b>
              </button>
            ))}
          </div>

          <article className="m-method-card" key={activeMethod}>
            <div className="m-method-card-top"><span>{selectedMethod.eyebrow}</span><span>AXON / T3D</span></div>
            <h3>{selectedMethod.title}</h3>
            <p>{selectedMethod.description}</p>
            <div className="m-method-actions">
              <span>NA PRÁTICA</span>
              {selectedMethod.actions.map((action, index) => (
                <div key={action}><b>0{index + 1}</b>{action}</div>
              ))}
            </div>
          </article>
          <div className="m-swipe-hint"><span>←</span> EXPLORE AS TRÊS DIMENSÕES <span>→</span></div>
        </div>
      </section>

      <section className="m-section m-section-lab m-chapter" id="m-lab">
        <div className="m-section-inner">
          <ChapterLabel number="05">AXON LAB</ChapterLabel>
          <p className="m-overline m-overline-light">SEUS NÚMEROS. SUAS HIPÓTESES.</p>
          <h2>Vamos brincar com <em>cenários reais?</em></h2>
          <p className="m-section-intro m-intro-light">Mova os controles e veja como as premissas mudam a projeção. Não é promessa de resultado: é uma forma de pensar o negócio.</p>

          <div className="m-calculator">
            <div className="m-calc-top"><span>SIMULADOR DE CENÁRIOS</span><span>AO VIVO</span></div>
            <label className="m-range-field">
              <span><span>Investimento em anúncios</span><strong>{money(investment)}</strong></span>
              <input type="range" min={500} max={10000} step={250} value={investment} onChange={(event) => setInvestment(Number(event.target.value))} />
              <small><span>R$ 500</span><span>R$ 10 mil</span></small>
            </label>
            <label className="m-range-field">
              <span><span>Custo por lead (CPL)</span><strong>{money(cpl)}</strong></span>
              <input type="range" min={5} max={100} step={5} value={cpl} onChange={(event) => setCpl(Number(event.target.value))} />
              <small><span>R$ 5</span><span>R$ 100</span></small>
            </label>
            <label className="m-range-field">
              <span><span>Conversão em vendas</span><strong>{conversion}%</strong></span>
              <input type="range" min={1} max={40} step={1} value={conversion} onChange={(event) => setConversion(Number(event.target.value))} />
              <small><span>1%</span><span>40%</span></small>
            </label>
            <label className="m-range-field">
              <span><span>Ticket médio</span><strong>{money(ticket)}</strong></span>
              <input type="range" min={100} max={3000} step={50} value={ticket} onChange={(event) => setTicket(Number(event.target.value))} />
              <small><span>R$ 100</span><span>R$ 3 mil</span></small>
            </label>
            <button
              type="button"
              className="m-reset-button"
              onClick={() => { setInvestment(2000); setCpl(5); setConversion(10); setTicket(500); }}
            >
              ↺ Restaurar cenário inicial
            </button>
            <div className="m-calc-result" aria-live="polite">
              <span>FATURAMENTO BRUTO PROJETADO</span>
              <strong>{money(projection.revenue)}</strong>
              <div className="m-calc-metrics">
                <div><small>LEADS</small><b>{projection.leads.toLocaleString("pt-BR")}</b></div>
                <div><small>VENDAS</small><b>{projection.sales.toLocaleString("pt-BR")}</b></div>
                <div><small>ROAS</small><b>{projection.roas.toFixed(1).replace(".", ",")}x</b></div>
                <div><small>CUSTO / VENDA</small><b>{money(projection.acquisitionCost)}</b></div>
              </div>
            </div>
          </div>
          <p className="m-lab-disclaimer">Simulação ilustrativa. Não considera margem, impostos, cancelamentos, custos operacionais, qualidade dos leads ou variações de desempenho. Faturamento não é lucro.</p>
        </div>
      </section>

      <section className="m-section m-section-close m-chapter" id="m-conversa">
        <div className="m-section-inner">
          <ChapterLabel number="06">SEU PRÓXIMO PASSO</ChapterLabel>
          <p className="m-overline m-overline-light">A EXPERIÊNCIA CONTINUA NA SUA EMPRESA</p>
          <h2>Seu negócio tem uma próxima fase.<em> Vamos entender qual é?</em></h2>
          <p className="m-section-intro m-intro-light">A Axon conecta estratégia, marketing, tecnologia e operação para construir uma estrutura coerente com o momento de cada empresa.</p>

          <div className="m-final-points">
            <div><span>01</span><p>Entender seu cenário e suas prioridades.</p></div>
            <div><span>02</span><p>Identificar oportunidades de evolução.</p></div>
            <div><span>03</span><p>Traçar um caminho possível para avançar.</p></div>
          </div>

          <form className="m-contact-card" onSubmit={handleDiagnostic}>
            <div className="m-contact-top"><span>CONVERSA ESTRATÉGICA</span><span>AXON / START</span></div>
            {formNotice ? (
              <div className="m-form-notice" role="status">
                <span>✓</span>
                <h3>Pronto para o próximo passo.</h3>
                <p>Esta versão é uma demonstração visual. A conexão segura com o atendimento e o CRM será ativada em uma próxima etapa.</p>
                <button type="button" onClick={() => setFormNotice(false)}>Voltar ao formulário</button>
              </div>
            ) : (
              <>
                <h3>Conte um pouco sobre sua empresa.</h3>
                <label><span>Seu nome</span><input name="name" autoComplete="name" placeholder="Como podemos te chamar?" required /></label>
                <label><span>Empresa</span><input name="company" autoComplete="organization" placeholder="Nome da empresa" required /></label>
                <label><span>WhatsApp</span><input name="phone" type="tel" autoComplete="tel" placeholder="(00) 00000-0000" required /></label>
                <label><span>O que mais precisa avançar?</span>
                  <select name="challenge" defaultValue="" required>
                    <option value="" disabled>Escolha uma prioridade</option>
                    <option>Atrair clientes</option>
                    <option>Melhorar conversão e vendas</option>
                    <option>Organizar processos e gestão</option>
                    <option>Conectar marketing e comercial</option>
                    <option>Estruturar o crescimento</option>
                  </select>
                </label>
                <button className="m-primary-button m-submit-button" type="submit">Preparar meu diagnóstico <span>↗</span></button>
                <small className="m-form-disclaimer">Demonstração: os dados não são enviados nem armazenados nesta versão.</small>
              </>
            )}
          </form>
          <div className="m-brand-signoff"><strong>AXON</strong><span>O SINAL QUE MOVE O SEU NEGÓCIO.</span></div>
        </div>
      </section>

      <footer className="m-footer">
        <a className="m-brand" href="#m-inicio"><MobileBrandMark /><span>AXON</span></a>
        <p>Uma estrutura completa de crescimento empresarial.</p>
        <span>© {new Date().getFullYear()} AXON</span>
      </footer>

      <div className="m-progress-dock">
        <div className="m-progress-info">
          <span>{String(activeIndex + 1).padStart(2, "0")} / 06</span>
          <strong>{mobileChapters[activeIndex].label}</strong>
        </div>
        <div className="m-progress-track"><i style={{ width: ((activeIndex + 1) / mobileChapters.length) * 100 + "%" }} /></div>
        <button
          type="button"
          aria-label={activeIndex === mobileChapters.length - 1 ? "Voltar ao início" : "Ir para o próximo capítulo"}
          onClick={() => goToChapter(activeIndex === mobileChapters.length - 1 ? "m-inicio" : nextChapter.id)}
        >
          {activeIndex === mobileChapters.length - 1 ? "↑" : "↓"}
        </button>
      </div>
    </main>
  );
}
