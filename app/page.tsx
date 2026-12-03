"use client";

import { FormEvent, useMemo, useState } from "react";
import Image from "next/image";
import { MobileExperience } from "./mobile-experience";
import { AudienceExperience } from "./audience-experience";

type Challenge = {
  id: string;
  number: string;
  title: string;
  description: string;
  signal: string;
  direction: string;
};

const challenges: Challenge[] = [
  {
    id: "acquisition",
    number: "01",
    title: "Atrair clientes com consistência",
    description:
      "Sua empresa precisa gerar novas oportunidades sem depender apenas de indicação ou de ações pontuais.",
    signal:
      "Quando a aquisição oscila, o planejamento comercial também fica imprevisível.",
    direction:
      "Conectar posicionamento, conteúdo e campanhas a uma estratégia contínua de geração de demanda."
  },
  {
    id: "conversion",
    number: "02",
    title: "Transformar interesse em vendas",
    description:
      "As pessoas demonstram interesse, mas nem sempre avançam. Atendimento e processo comercial também fazem parte do resultado.",
    signal:
      "Oportunidades sem acompanhamento podem se perder entre o primeiro contato e a decisão de compra.",
    direction:
      "Estruturar atendimento, processo comercial e acompanhamento para dar continuidade às oportunidades."
  },
  {
    id: "management",
    number: "03",
    title: "Ter clareza para decidir",
    description:
      "Crescer exige entender o que funciona, onde estão os gargalos e quais prioridades merecem atenção.",
    signal:
      "Sem informação organizada, decisões importantes acabam dependendo da percepção e da urgência.",
    direction:
      "Organizar dados, rotina de análise e indicadores que apoiem decisões melhores."
  },
  {
    id: "integration",
    number: "04",
    title: "Fazer tudo trabalhar junto",
    description:
      "Marketing, comercial e operação precisam compartilhar objetivos e informações para não funcionarem como áreas isoladas.",
    signal:
      "Quando cada parte trabalha separadamente, esforço e investimento podem perder eficiência.",
    direction:
      "Conectar estratégia, marketing, tecnologia e operação em um plano integrado."
  }
];

const pillars = [
  {
    id: "strategy",
    number: "01",
    title: "Estratégia",
    short: "Direção antes da execução.",
    body:
      "Entender o momento da empresa, definir prioridades e transformar objetivos em um plano que faça sentido para a realidade do negócio.",
    outputs: ["Diagnóstico", "Prioridades", "Planejamento"]
  },
  {
    id: "marketing",
    number: "02",
    title: "Marketing",
    short: "Atrair e construir preferência.",
    body:
      "Conectar posicionamento, conteúdo, mídia e presença digital para aproximar a empresa das pessoas certas.",
    outputs: ["Aquisição", "Presença", "Geração de demanda"]
  },
  {
    id: "technology",
    number: "03",
    title: "Tecnologia",
    short: "Informação que aproxima decisões.",
    body:
      "Usar ferramentas, dados e automações para dar visibilidade à operação e reduzir tarefas desconectadas.",
    outputs: ["Dados", "Ferramentas", "Automação"]
  },
  {
    id: "operations",
    number: "04",
    title: "Operação",
    short: "Transformar oportunidade em processo.",
    body:
      "Organizar atendimento, relacionamento e acompanhamento comercial para que as oportunidades tenham continuidade.",
    outputs: ["Processos", "Relacionamento", "Conversão"]
  }
];

const method = {
  paid: {
    label: "Tráfego pago",
    kicker: "AQUISIÇÃO",
    headline: "Colocar a empresa diante das pessoas certas.",
    description:
      "Campanhas são planejadas a partir do público, da oferta e do objetivo comercial. O trabalho envolve testar, medir e ajustar — não apenas investir orçamento.",
    points: ["Planejamento de campanhas", "Segmentação e criativos", "Medição e otimização"]
  },
  organic: {
    label: "Tráfego orgânico",
    kicker: "AUTORIDADE",
    headline: "Construir presença e confiança ao longo do tempo.",
    description:
      "Conteúdo e posicionamento ajudam as pessoas a entender o valor da empresa, reconhecer sua autoridade e manter a marca presente na decisão.",
    points: ["Posicionamento de marca", "Conteúdo estratégico", "Presença e relacionamento"]
  },
  conversion: {
    label: "Tráfego de conversão",
    kicker: "CONVERSÃO",
    headline: "Dar continuidade ao interesse até a decisão.",
    description:
      "A experiência não termina quando o lead chega. Atendimento, processo, acompanhamento e análise comercial fazem parte da estrutura.",
    points: ["Jornada de atendimento", "Processo e acompanhamento", "Indicadores comerciais"]
  }
};

type MethodKey = keyof typeof method;

function currency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  }).format(value);
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d="M4.5 15.5 15 5M6 5h9v9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BrandMark() {
  return (
    <Image
      src="/axon-logo.svg"
      alt="Axon — O sinal que move o seu negócio"
      width={64}
      height={64}
      className="brand-logo"
      priority
    />
  );
}

function RangeField({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="range-field">
      <span className="range-head">
        <span>{label}</span>
        <strong>{display}</strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <span className="range-limits">
        <span>{min === 1 ? "1%" : currency(min)}</span>
        <span>{max === 40 ? "40%" : currency(max)}</span>
      </span>
    </label>
  );
}

export default function HomePage() {
  const [activeChallenge, setActiveChallenge] = useState(challenges[0].id);
  const [activePillar, setActivePillar] = useState(pillars[0].id);
  const [activeMethod, setActiveMethod] = useState<MethodKey>("paid");
  const [investment, setInvestment] = useState(2000);
  const [cpl, setCpl] = useState(5);
  const [conversion, setConversion] = useState(10);
  const [ticket, setTicket] = useState(500);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);

  const selectedChallenge =
    challenges.find((item) => item.id === activeChallenge) ?? challenges[0];
  const selectedPillar =
    pillars.find((item) => item.id === activePillar) ?? pillars[0];
  const selectedMethod = method[activeMethod];

  const projection = useMemo(() => {
    const leads = cpl > 0 ? Math.floor(investment / cpl) : 0;
    const sales = Math.floor((leads * conversion) / 100);
    const revenue = sales * ticket;
    return {
      leads,
      sales,
      revenue,
      roas: investment > 0 ? revenue / investment : 0,
      cac: sales > 0 ? investment / sales : 0
    };
  }, [investment, cpl, conversion, ticket]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleDiagnostic(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormSent(true);
  }

  return (
    <>
      <div className="desktop-experience">
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Axon — início" onClick={closeMenu}>
          <BrandMark />
          <span>AXON</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegação principal">
          <a href="#perspectiva" onClick={closeMenu}>Perspectiva</a>
          <a href="#axon-radar" onClick={closeMenu}>Radar Axon</a>
          <a href="#estrutura" onClick={closeMenu}>Estrutura</a>
          <a href="#metodo" onClick={closeMenu}>Método T3D</a>
          <a href="#lab" onClick={closeMenu}>Axon Lab</a>
          <a className="nav-cta" href="#conversa" onClick={closeMenu}>
            Vamos conversar <ArrowIcon />
          </a>
        </nav>
      </header>

      <section className="hero section-shell" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> ESTRATÉGIA · MARKETING · TECNOLOGIA · OPERAÇÃO</p>
          <h1>
            Crescimento não acontece por acaso.
            <em> É construído.</em>
          </h1>
          <p className="hero-description">
            Conectamos as partes que fazem uma empresa avançar — da estratégia
            à aquisição, da tecnologia à operação comercial.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#perspectiva">
              Explore uma nova perspectiva <ArrowIcon />
            </a>
            <a className="text-link" href="#estrutura">Conheça a estrutura</a>
          </div>
          <div className="hero-note">
            <span className="note-dot" />
            UMA ESTRUTURA COMPLETA DE CRESCIMENTO EMPRESARIAL
          </div>
        </div>

        <div className="hero-visual" aria-label="Diagrama conceitual dos pilares conectados da Axon">
          <div className="visual-topline"><span>AXON / GROWTH SYSTEM</span><span>01 — 04</span></div>
          <div className="system-visual">
            <div className="system-orbit orbit-one" />
            <div className="system-orbit orbit-two" />
            <div className="system-core"><span>AXON</span><small>GROWTH STRUCTURE</small></div>
            <span className="system-node node-strategy">ESTRATÉGIA</span>
            <span className="system-node node-marketing">MARKETING</span>
            <span className="system-node node-tech">TECNOLOGIA</span>
            <span className="system-node node-operations">OPERAÇÃO</span>
            <span className="system-cross cross-a" />
            <span className="system-cross cross-b" />
          </div>
          <div className="visual-bottomline"><span>PARTES CONECTADAS.</span><span>UMA DIREÇÃO.</span></div>
          <span className="visual-caption">UMA VISÃO INTEGRADA DO NEGÓCIO</span>
        </div>
        <a className="hero-index" href="#perspectiva">
          <span>ROLE PARA EXPLORAR</span><span className="scroll-line" />
        </a>
      </section>

      <section className="intro-section" id="perspectiva">
        <div className="section-shell intro-grid">
          <div className="section-label"><span>01 / UMA NOVA PERSPECTIVA</span><span className="label-rule" /></div>
          <div className="intro-content">
            <p className="overline">O CRESCIMENTO TEM MAIS DE UMA PEÇA</p>
            <h2>
              Mais marketing não resolve uma operação desconectada.
              <span> É preciso olhar para o negócio inteiro.</span>
            </h2>
            <p className="intro-lead">
              Uma empresa pode atrair atenção e ainda perder oportunidades.
              Pode vender bem e não ter clareza sobre os próximos passos.
              O crescimento ganha consistência quando as áreas deixam de
              trabalhar isoladas.
            </p>
          </div>
        </div>
      </section>

      <section className="challenge-section section-shell">
        <div className="section-heading">
          <div>
            <p className="overline">OLHE PARA A SUA REALIDADE</p>
            <h2>Onde sua empresa<br /><em>precisa avançar?</em></h2>
          </div>
          <p className="section-aside">
            Escolha um desafio para explorar. Não existe uma resposta pronta:
            cada negócio tem um contexto e prioridades diferentes.
          </p>
        </div>

        <div className="challenge-layout">
          <div className="challenge-list" role="tablist" aria-label="Desafios empresariais">
            {challenges.map((challenge) => (
              <button
                className={activeChallenge === challenge.id ? "challenge-item is-active" : "challenge-item"}
                key={challenge.id}
                type="button"
                role="tab"
                aria-selected={activeChallenge === challenge.id}
                onClick={() => setActiveChallenge(challenge.id)}
              >
                <span className="challenge-number">{challenge.number} / DESAFIO</span>
                <span className="challenge-title">{challenge.title}</span>
                <span className="challenge-arrow"><ArrowIcon /></span>
              </button>
            ))}
          </div>

          <div className="challenge-detail" role="tabpanel">
            <div className="detail-topline"><span>UM PONTO DE PARTIDA</span><span>AXON / INSIGHT</span></div>
            <p className="detail-kicker">{selectedChallenge.number} — {selectedChallenge.title}</p>
            <h3>{selectedChallenge.description}</h3>
            <div className="detail-insight">
              <span>O QUE PODE ESTAR ACONTECENDO</span>
              <p>{selectedChallenge.signal}</p>
            </div>
            <div className="detail-direction">
              <span>UMA DIREÇÃO POSSÍVEL</span>
              <p>{selectedChallenge.direction}</p>
            </div>
          </div>
        </div>
      </section>

      <AudienceExperience />

      <section className="structure-section" id="estrutura">
        <div className="section-shell">
          <div className="section-label section-label-light"><span>02 / A ESTRUTURA</span><span className="label-rule" /></div>
          <div className="structure-heading">
            <div>
              <p className="overline overline-light">CRESCIMENTO É CONEXÃO</p>
              <h2>Quatro pilares.<br /><em>Uma estrutura integrada.</em></h2>
            </div>
            <p>
              Cada pilar tem uma responsabilidade. O valor aparece quando
              estratégia, marketing, tecnologia e operação avançam na mesma direção.
            </p>
          </div>

          <div className="pillar-experience">
            <div className="pillar-grid" role="tablist" aria-label="Pilares da Axon">
              {pillars.map((pillar) => (
                <button
                  className={activePillar === pillar.id ? "pillar-card is-active" : "pillar-card"}
                  type="button"
                  role="tab"
                  aria-selected={activePillar === pillar.id}
                  key={pillar.id}
                  onClick={() => setActivePillar(pillar.id)}
                >
                  <span className="pillar-number">{pillar.number}</span>
                  <span className="pillar-card-title">{pillar.title}</span>
                  <span className="pillar-short">{pillar.short}</span>
                  <span className="pillar-plus">{activePillar === pillar.id ? "−" : "+"}</span>
                </button>
              ))}
            </div>
            <div className="pillar-detail" role="tabpanel">
              <div className="pillar-detail-index">{selectedPillar.number} / 04</div>
              <div className="pillar-detail-copy">
                <p className="overline overline-light">COMO ESSE PILAR CONTRIBUI</p>
                <h3>{selectedPillar.title}</h3>
                <p>{selectedPillar.body}</p>
                <div className="pillar-tags">
                  {selectedPillar.outputs.map((output) => <span key={output}>{output}</span>)}
                </div>
              </div>
              <div className="pillar-detail-mark"><span className="pillar-detail-wordmark">AXON</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="method-section section-shell" id="metodo">
        <div className="section-label"><span>03 / MÉTODO T3D</span><span className="label-rule" /></div>
        <div className="section-heading method-heading">
          <div>
            <p className="overline">TRÊS DIMENSÕES, UMA DIREÇÃO</p>
            <h2>Marketing conectado<br /><em>ao crescimento.</em></h2>
          </div>
          <p className="section-aside">
            O T3D organiza a atuação em três frentes complementares.
            Explore cada uma e entenda o papel que ela desempenha.
          </p>
        </div>

        <div className="method-tabs" role="tablist" aria-label="Dimensões do método T3D">
          {(Object.keys(method) as MethodKey[]).map((key, index) => (
            <button
              type="button"
              role="tab"
              aria-selected={activeMethod === key}
              className={activeMethod === key ? "method-tab is-active" : "method-tab"}
              key={key}
              onClick={() => setActiveMethod(key)}
            >
              <span>0{index + 1}</span>{method[key].label}<ArrowIcon />
            </button>
          ))}
        </div>

        <div className="method-panel" role="tabpanel">
          <div className="method-panel-meta"><span>{selectedMethod.kicker}</span><span>AXON / T3D</span></div>
          <div className="method-panel-main">
            <div>
              <p className="overline">UMA DAS DIMENSÕES DA ESTRATÉGIA</p>
              <h3>{selectedMethod.headline}</h3>
              <p className="method-description">{selectedMethod.description}</p>
            </div>
            <div className="method-points">
              <span>NA PRÁTICA</span>
              {selectedMethod.points.map((point, index) => (
                <div className="method-point" key={point}><b>0{index + 1}</b>{point}</div>
              ))}
            </div>
          </div>
          <p className="method-footnote">O método é aplicado conforme o diagnóstico, o contexto e as prioridades de cada empresa.</p>
        </div>
      </section>

      <section className="operation-section">
        <div className="section-shell">
          <div className="section-label"><span>04 / DA ESTRATÉGIA À OPERAÇÃO</span><span className="label-rule" /></div>
          <div className="operation-heading">
            <p className="overline">O TRABALHO ACONTECE NA PRÁTICA</p>
            <h2>Planejar é o começo.<br /><em>Fazer evoluir é o processo.</em></h2>
            <p>
              Cada empresa tem seu próprio ponto de partida. A estrutura de
              trabalho organiza as etapas sem perder de vista a realidade do negócio.
            </p>
          </div>

          <div className="process-list">
            {[
              ["01", "Diagnóstico", "Entender o momento, os objetivos e os gargalos da empresa."],
              ["02", "Planejamento", "Definir prioridades, responsabilidades e indicadores de acompanhamento."],
              ["03", "Implementação", "Colocar as estratégias e os processos em funcionamento."],
              ["04", "Gestão", "Acompanhar a operação, observar dados e manter a execução conectada."],
              ["05", "Otimização", "Aprender com o que acontece e ajustar o caminho com critério."]
            ].map(([number, title, description]) => (
              <div className="process-row" key={number}>
                <span className="process-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="process-mark">+</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lab-section" id="lab">
        <div className="section-shell">
          <div className="section-label section-label-light"><span>05 / AXON LAB</span><span className="label-rule" /></div>
          <div className="lab-heading">
            <div>
              <p className="overline overline-light">EXPERIMENTE OS NÚMEROS</p>
              <h2>Uma decisão melhor<br /><em>começa com perguntas melhores.</em></h2>
            </div>
            <p>
              Ajuste as premissas e explore um cenário hipotético de aquisição
              e vendas. A simulação é educativa, não uma promessa de resultado.
            </p>
          </div>

          <div className="calculator">
            <div className="calculator-controls">
              <div className="calculator-title"><span>SIMULADOR DE CENÁRIOS</span><span>AXON LAB / 01</span></div>
              <RangeField
                label="Investimento mensal em mídia"
                value={investment}
                min={500}
                max={10000}
                step={250}
                display={currency(investment)}
                onChange={setInvestment}
              />
              <RangeField
                label="Custo estimado por lead (CPL)"
                value={cpl}
                min={5}
                max={100}
                step={5}
                display={currency(cpl)}
                onChange={setCpl}
              />
              <RangeField
                label="Conversão de lead em venda"
                value={conversion}
                min={1}
                max={40}
                step={1}
                display={conversion + "%"}
                onChange={setConversion}
              />
              <RangeField
                label="Ticket médio"
                value={ticket}
                min={100}
                max={3000}
                step={50}
                display={currency(ticket)}
                onChange={setTicket}
              />
              <button
                className="reset-button"
                type="button"
                onClick={() => {
                  setInvestment(2000);
                  setCpl(5);
                  setConversion(10);
                  setTicket(500);
                }}
              >
                Restaurar cenário inicial
              </button>
            </div>

            <div className="calculator-results" aria-live="polite">
              <div className="results-topline"><span>RESULTADO DA SIMULAÇÃO</span><span>ESTIMATIVA</span></div>
              <div className="revenue-result">
                <span>Faturamento bruto projetado</span>
                <strong>{currency(projection.revenue)}</strong>
                <small>Não representa lucro nem resultado garantido.</small>
              </div>
              <div className="result-grid">
                <div><span>Leads estimados</span><strong>{projection.leads.toLocaleString("pt-BR")}</strong></div>
                <div><span>Vendas estimadas</span><strong>{projection.sales.toLocaleString("pt-BR")}</strong></div>
                <div><span>ROAS projetado</span><strong>{projection.roas.toFixed(1).replace(".", ",")}x</strong></div>
                <div><span>Custo por venda</span><strong>{currency(projection.cac)}</strong></div>
              </div>
              <div className="formula-note">
                <b>Como calculamos</b>
                <span>Leads = investimento ÷ CPL</span>
                <span>Vendas = leads × conversão</span>
                <span>Faturamento = vendas × ticket médio</span>
              </div>
            </div>
          </div>
          <p className="lab-disclaimer">
            Cenário ilustrativo baseado somente nas quatro premissas ajustadas.
            Não considera margem, impostos, cancelamentos, custos operacionais,
            qualidade dos leads ou variações de desempenho.
          </p>
        </div>
      </section>

      <section className="ecosystem-section section-shell">
        <div className="section-label"><span>06 / ECOSSISTEMA AXON</span><span className="label-rule" /></div>
        <div className="ecosystem-grid">
          <div>
            <p className="overline">TECNOLOGIA A SERVIÇO DA OPERAÇÃO</p>
            <h2>Ferramentas precisam aproximar <em>pessoas, processos e decisões.</em></h2>
            <p className="ecosystem-copy">
              A tecnologia ganha valor quando resolve uma necessidade concreta.
              O ecossistema Axon nasce dessa ideia: conectar informações e apoiar
              a rotina de gestão e relacionamento das empresas.
            </p>
            <span className="availability-note"><i /> PRODUTOS E RECURSOS APRESENTADOS CONFORME SUA DISPONIBILIDADE</span>
          </div>
          <div className="ecosystem-card">
            <div className="ecosystem-card-top"><strong className="ecosystem-wordmark">AXON</strong><span>AXON / ECOSYSTEM</span></div>
            <div className="ecosystem-visual">
              <div className="ecosystem-line line-one" />
              <div className="ecosystem-line line-two" />
              <div className="ecosystem-center">A</div>
              <span className="eco-node eco-one">DADOS</span>
              <span className="eco-node eco-two">CLIENTES</span>
              <span className="eco-node eco-three">PROCESSOS</span>
            </div>
            <div className="ecosystem-card-bottom">
              <div><span>01 / PLATAFORMA</span><strong>Axon CRM</strong><small>Gestão de relacionamento e oportunidades</small></div>
              <span className="status-label">ECOSSISTEMA AXON</span>
            </div>
          </div>
        </div>
      </section>

      <section className="closing-section" id="conversa">
        <div className="section-shell closing-grid">
          <div className="closing-copy">
            <p className="overline overline-light">O PRÓXIMO PASSO COMEÇA COM UMA CONVERSA</p>
            <h2>Seu negócio tem uma próxima fase.<em> Vamos entender qual é.</em></h2>
            <p>
              Cada empresa tem uma realidade, uma estrutura e prioridades
              diferentes. Conte um pouco sobre o seu momento para iniciarmos
              uma conversa com contexto.
            </p>
            <div className="closing-signature"><strong>AXON</strong><span>O SINAL QUE MOVIMENTA SEU NEGÓCIO.</span></div>
          </div>

          <form className="diagnostic-form" onSubmit={handleDiagnostic}>
            <div className="form-heading"><span>CONVERSA ESTRATÉGICA</span><span>01 / 04</span></div>
            {formSent ? (
              <div className="form-confirmation" role="status">
                <span className="confirmation-mark">✓</span>
                <h3>Seu próximo passo está preparado.</h3>
                <p>
                  Esta primeira versão demonstra a experiência do formulário.
                  O envio seguro para o Axon CRM será ativado na etapa de integração.
                </p>
                <button className="button button-light" type="button" onClick={() => setFormSent(false)}>
                  Voltar ao formulário
                </button>
              </div>
            ) : (
              <>
                <h3>Vamos começar pelo seu contexto.</h3>
                <label className="form-field">
                  <span>Seu nome</span>
                  <input name="name" autoComplete="name" placeholder="Como podemos te chamar?" required />
                </label>
                <label className="form-field">
                  <span>Empresa</span>
                  <input name="company" autoComplete="organization" placeholder="Nome da empresa" required />
                </label>
                <label className="form-field">
                  <span>E-mail de contato</span>
                  <input name="email" type="email" autoComplete="email" placeholder="voce@empresa.com.br" required />
                </label>
                <label className="form-field">
                  <span>Qual é o principal desafio hoje?</span>
                  <select name="challenge" defaultValue="" required>
                    <option value="" disabled>Selecione uma opção</option>
                    <option>Atrair mais clientes</option>
                    <option>Melhorar as vendas e conversões</option>
                    <option>Organizar marketing e operação</option>
                    <option>Usar melhor dados e tecnologia</option>
                    <option>Estruturar o crescimento da empresa</option>
                  </select>
                </label>
                <button className="button button-light form-submit" type="submit">
                  Preparar meu diagnóstico <ArrowIcon />
                </button>
                <p className="form-privacy">
                  Demonstração de interface. Nenhum dado será enviado ou armazenado nesta versão.
                </p>
              </>
            )}
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-shell footer-main">
          <a className="brand brand-footer" href="#inicio"><BrandMark /><span>AXON</span></a>
          <p>Estratégia, marketing, tecnologia e operação.<br />Uma estrutura completa de crescimento empresarial.</p>
          <a className="footer-top" href="#inicio">Voltar ao início ↑</a>
        </div>
        <div className="section-shell footer-bottom">
          <span>© {new Date().getFullYear()} AXON. TODOS OS DIREITOS RESERVADOS.</span>
          <span>O SINAL QUE MOVIMENTA SEU NEGÓCIO.</span>
        </div>
      </footer>
    </main>
      </div>
      <MobileExperience />
    </>
  );
}