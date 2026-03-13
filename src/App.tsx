import { useState, type CSSProperties, type ReactNode } from 'react'
import './App.css'

function cardColor(color: string): CSSProperties {
  return { ['--card-color' as string]: color }
}

/* Cores da imagem: laranja-amarelado #F0B33B, verde-água #5DC1B9, rosa/vermelho #E94E77, branco */
const ORANGE = '#F0B33B'
const TEAL = '#5DC1B9'
const PINK = '#E94E77'
const WHITE = '#FFFFFF'

type CardId =
  | 'pdcos'
  | 'piom'
  | 'contractos'
  | 'paa'
  | 'logistica'
  | 'saude'
  | 'bi'
  | 'orcamentos'
  | 'cyber'
  | 'tickets'
  | 'appmobile'

function getPopupContent(id: CardId): {
  label: string
  title: string
  color: string
  isWhiteTitle?: boolean
  description?: ReactNode
} {
  const content: Record<CardId, { label: string; title: string; color: string; isWhiteTitle?: boolean; description?: ReactNode }> = {
    pdcos: {
      label: 'PLATAFORMA DOCUMENTAL',
      title: "PDco's",
      color: ORANGE,
      description: (
        <>
          <p>PDOCS - Plataforma Documental Corporativa &amp; Serviços</p>
          <p>
            Solução tecnológica para automatização integrada de processos e documentos para qualquer empresa. A PDOCS reduz custos com consumíveis, operações e tarefas administrativas, permitindo acompanhar em tempo real a execução de todos os documentos e operações.
          </p>
          <p>Cria, edita, recolhe pareceres, suporta assinaturas digitais e despachos, tanto internos como externos.</p>
        </>
      ),
    },
    piom: {
      label: 'PLATAFORMA INTEGRADA DE OPERAÇÕES MINEIRAS',
      title: 'Pi-OM',
      color: WHITE,
      isWhiteTitle: true,
      description: (
        <>
          <p>PI-OM - Plataforma Integrada de Operações Mineiras</p>
          <p>Plataforma tecnológica de gestão administrativa e operacional para empresas do sector mineiro, integrada com várias bases de dados para leitura do solo, da qualidade do ar, da água e do som.</p>
          <p>Desenvolvida em duas versões: Desktop e Mobile.</p>
        </>
      ),
    },
    contractos: {
      label: 'Plataforma Oil & Gas',
      title: 'Contractos Procurement',
      color: PINK,
      description: (
        <>
          <p>PC – Plataforma de Contratos</p>
          <p>Solução tecnológica automatizada para apoiar e otimizar a gestão administrativa de contratos. Permite criar, editar, armazenar e gerir contratos de forma centralizada, com notificações automáticas e integração de assinatura digital.</p>
          <p>Proporciona controlo completo de contratos com colaboradores, fornecedores e clientes, reduzindo erros, aumentando a eficiência operacional e facilitando o acompanhamento de prazos, alterações e responsabilidades.</p>
        </>
      ),
    },
    paa: {
      label: 'PLATAFORMA AGRICOLA',
      title: 'P.AA',
      color: TEAL,
      description: (
        <>
          <p>PAA - Plataforma Agrícola</p>
          <p>Tecnologia para gestão do ciclo completo da agricultura em Angola: registo e gestão de administradores, gestores, logísticos, agricultores e camponeses.</p>
          <p>Abrange terras (com leitura dos solos), plantio, gestão de pragas e desinfestação, colheita e e-commerce agro. Disponível em versões Desktop e Mobile.</p>
        </>
      ),
    },
    logistica: {
      label: 'Cadeia de Aprovisionamento e tracking',
      title: 'Logistica',
      color: ORANGE,
      isWhiteTitle: true,
      description: (
        <>
          <p>PO.M - Plataforma Integrada Logística e Património</p>
          <p>Software para gestão de toda a cadeia de aprovisionamento (civil, aeronáutica e militar), integrado com módulo de património para registo, quantificação e localização de bens tangíveis e intangíveis.</p>
          <p>Realiza cálculos automáticos de tempo de vida útil e avaliação para licitação dos bens. Disponível em versões Desktop e Mobile.</p>
        </>
      ),
    },
    saude: {
      label: 'SERVIÇOS DE SAÚDE',
      title: 'Plataforma Automatizada de saúde e serviços',
      color: ORANGE,
      description: (
        <>
          <p>PaSS – Plataforma Automatizada de Saúde e Serviços Hospitalares</p>
          <p>Solução para automatização e gestão integrada de unidades hospitalares e clínicas, cobrindo desde o registo e triagem até ao acompanhamento pós-atendimento.</p>
          <p>Reduz significativamente o uso de papel e aumenta a eficiência dos processos administrativos e clínicos.</p>
        </>
      ),
    },
    bi: {
      label: 'Estatísticas',
      title: 'Business Intelligence',
      color: PINK,
      description: (
        <>
          <p>BI - Business Intelligence</p>
          <p>Estatística automatizada orientada para análise estratégica de dados, apoiando a tomada de decisões informadas e a previsão operacional e administrativa.</p>
          <p>Recolhe, organiza e interpreta dados, transformando informação bruta em insights claros para identificar tendências, avaliar desempenho, antecipar cenários e otimizar processos.</p>
        </>
      ),
    },
    orcamentos: {
      label: 'Gestão de Orçamentos, Grupos e Projectos',
      title: 'Orçamentos Projectos',
      color: TEAL,
      description: (
        <>
          <p>Orçamentos Projectos</p>
          <p>
            Plataforma concebida para planear, distribuir e controlar orçamentos por grupos,
            centros de custo e projectos, garantindo maior transparência na utilização dos recursos.
          </p>
          <p>
            Permite acompanhar a execução financeira em tempo real, comparar valores previstos
            versus realizados e apoiar a tomada de decisão com relatórios e indicadores claros.
          </p>
        </>
      ),
    },
    cyber: {
      label: 'CYBER SECURITY',
      title: 'Plataforma Integrada de Segurança de Informação',
      color: WHITE,
      isWhiteTitle: true,
      description: (
        <>
          <p>Plataforma Integrada de Segurança de Informação</p>
          <p>
            Solução orientada para a proteção dos ativos digitais da organização, com monitorização
            contínua, controlo de acessos e rastreabilidade das operações críticas.
          </p>
          <p>
            Suporta políticas de segurança, gestão de incidentes, auditoria e conformidade, ajudando
            a prevenir ataques, fugas de informação e vulnerabilidades em tempo útil.
          </p>
        </>
      ),
    },
    tickets: {
      label: 'Assistência Técnica e Operacional',
      title: 'TICKECTS',
      color: TEAL,
      description: (
        <>
          <p>Tickets</p>
          <p>Solução automatizada de gestão de solicitações e atendimento interno, voltada para áreas como TI e manutenção de bens móveis e imóveis.</p>
          <p>Opera com assistente virtual parametrizado, que classifica pedidos, encaminha para os responsáveis e acompanha o estado de cada solicitação, garantindo agilidade e rastreabilidade.</p>
        </>
      ),
    },
    appmobile: {
      label: 'CONSULTORIA',
      title: 'App Mobile & CyberSecurity',
      color: ORANGE,
      description: (
        <>
          <p>App Mobile &amp; CyberSecurity</p>
          <p>
            Desenvolvimento de aplicações móveis integradas com as plataformas GSAPlatform, focadas
            em usabilidade, desempenho e segurança desde a conceção.
          </p>
          <p>
            Inclui consultoria em cibersegurança aplicada a aplicações e infraestruturas, ajudando a
            definir arquiteturas seguras, boas práticas de desenvolvimento e mecanismos de proteção
            de dados sensíveis.
          </p>
        </>
      ),
    },
  }
  return content[id]
}

function App() {
  const [activeCard, setActiveCard] = useState<CardId | null>(null)

  const openCard = (id: CardId) => setActiveCard(id)
  const closePopup = () => setActiveCard(null)

  return (
    <div className="ps">
      <div className="ps-header">
        <h1 className="ps-title">
          <span className="ps-title-small">Global Solutions as Platform, Lda.</span>
          <span className="ps-title-main">Plataformas e Serviços.</span>
        </h1>
        <div className="ps-header-logo">
          <img src="/gsa.png" alt="Logotipo GSAPlatform" />
        </div>
      </div>

      <div className="ps-grid">
        {/* Coluna 1: PDco's, Pi-OM (alto), Contractos */}
        <div className="ps-col">
          <article
            className="ps-card ps-card--pdcos ps-row-top ps-card--clickable"
            style={cardColor(ORANGE)}
            onClick={() => openCard('pdcos')}
          >
            <span className="ps-card-label">PLATAFORMA DOCUMENTAL</span>
            <h2 className="ps-card-title">PDco&apos;s</h2>
          </article>
          <article
            className="ps-card ps-card--tall ps-card--piom ps-row-middle ps-card--clickable"
            style={cardColor(WHITE)}
            onClick={() => openCard('piom')}
          >
            <span className="ps-card-label">PLATAFORMA INTEGRADA DE OPERAÇÕES MINEIRAS</span>
            <h2 className="ps-card-title ps-card-title--white">Pi-OM</h2>
          </article>
          <article
            className="ps-card ps-card--contractos ps-row-bottom ps-card--clickable"
            style={cardColor(PINK)}
            onClick={() => openCard('contractos')}
          >
            <span className="ps-card-label">Plataforma Oil & Gas</span>
            <h2 className="ps-card-title">Contractos Procurement</h2>
          </article>
          </div>

          {/* Coluna 2: P.AA, Logística, Saúde */}
          <div className="ps-col">
          <article
            className="ps-card ps-card--paa ps-row-top ps-card--clickable"
            style={cardColor(TEAL)}
            onClick={() => openCard('paa')}
          >
            <span className="ps-card-label">PLATAFORMA AGRICOLA</span>
            <h2 className="ps-card-title">P.AA</h2>
          </article>
          <article
            className="ps-card ps-card--logistica ps-row-middle ps-card--clickable"
            style={cardColor(ORANGE)}
            onClick={() => openCard('logistica')}
          >
            <span className="ps-card-label">Cadeia de Aprovisionamento e tracking</span>
            <div className="ps-card-body ps-card-body--two-col">
              <div className="ps-card-body-left">
                <h2 className="ps-card-title ps-card-title--white">Logistica</h2>
                <p className="ps-card-sub">Património e Manutenção</p>
              </div>
              <ul className="ps-card-list">
                <li>*Civil</li>
                <li>*Militar</li>
                <li>*Aeronautica</li>
              </ul>
            </div>
          </article>
          <article
            className="ps-card ps-card--saude ps-row-bottom ps-card--clickable"
            style={cardColor(ORANGE)}
            onClick={() => openCard('saude')}
          >
            <span className="ps-card-label">SERVIÇOS DE SAÚDE</span>
            <h2 className="ps-card-title">Plataforma Automatizada de saúde e serviços</h2>
          </article>
          </div>

          {/* Coluna 3: sub-grid — Business Intel, Orçamentos, +, Cyber, TICKECTS, App Mobile */}
          <div className="ps-col ps-col--compact">
          <article
            className="ps-card ps-card--bi ps-row-top ps-card--clickable"
            style={cardColor(PINK)}
            onClick={() => openCard('bi')}
          >
            <span className="ps-card-label">Estatísticas</span>
            <h2 className="ps-card-title">Business Intelligence</h2>
          </article>
          <article
            className="ps-card ps-card--orcamentos ps-row-top ps-card--clickable"
            style={cardColor(TEAL)}
            onClick={() => openCard('orcamentos')}
          >
            <span className="ps-card-label">Gestão de Orçamentos, Grupos e Projectos</span>
            <h2 className="ps-card-title">Orçamentos Projectos</h2>
          </article>
          <button type="button" className="ps-add ps-row-top" aria-label="Adicionar">
            +
          </button>
          <article
            className="ps-card ps-card--wide-row ps-card--cyber ps-row-middle ps-card--clickable"
            style={cardColor(WHITE)}
            onClick={() => openCard('cyber')}
          >
            <span className="ps-card-label">CYBER SECURITY</span>
            <h2 className="ps-card-title ps-card-title--white">
              Plataforma Integrada de Segurança de Informação
            </h2>
          </article>
          <article
            className="ps-card ps-card--tickets ps-row-bottom ps-card--clickable"
            style={cardColor(TEAL)}
            onClick={() => openCard('tickets')}
          >
            <span className="ps-card-label">Assistência Técnica e Operacional</span>
            <h2 className="ps-card-title">TICKECTS</h2>
          </article>
          <article
            className="ps-card ps-card--appmobile ps-row-bottom ps-card--clickable"
            style={cardColor(ORANGE)}
            onClick={() => openCard('appmobile')}
          >
            <span className="ps-card-label">CONSULTORIA</span>
            <h2 className="ps-card-title">App Mobile & CyberSecurity</h2>
          </article>
        </div>
      </div>

      {activeCard && (
        <div
          className="ps-popup"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ps-popup-title"
          onClick={closePopup}
        >
          <div
            className="ps-popup-inner"
            style={cardColor(getPopupContent(activeCard).color)}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="ps-popup-close"
              aria-label="Fechar"
              onClick={closePopup}
            >
              <span aria-hidden="true" />
            </button>
            {(() => {
              const { label, title, isWhiteTitle, description } = getPopupContent(activeCard)
              return (
                <>
                  <span className="ps-card-label">{label}</span>
                  <h2 id="ps-popup-title" className={`ps-card-title ${isWhiteTitle ? 'ps-card-title--white' : ''}`}>
                    {title}
                  </h2>
                  {description && <div className="ps-card-description">{description}</div>}
                </>
              )
            })()}
          </div>
        </div>
      )}

      <footer className="ps-footer">
        <div className="ps-footer-marquee" aria-label="Informação institucional em destaque">
          <div className="ps-footer-marquee-inner">
            <span>
              Todos os direitos reservados a Global Solutions as Platform, Lda | Av. Pedro de Castro
              Van Dunem Loy - Cond. Royal Park, Edifício Royal 3.º andar || Luanda - Angola |
              https://gsaplatform.co/ gsaplatform@gsaplatform.co | 923652110 - 2026 |{' '}
              <span className="ps-footer-references">
                Referências: Royal Empire · PipeAgro · Banco Sol · ANRM - Agência Nacional de Recursos Minerais ·
                Copia Group Of Companies · Comando Geral Polícia Nacional · Procuradoria Geral da
                República · Pi-OM - Plataforma Integrada de Operações Mineiras
              </span>
            </span>
            <span aria-hidden="true">
              Todos os direitos reservados a Global Solutions as Platform, Lda | Av. Pedro de Castro
              Van Dunem Loy - Cond. Royal Park, Edifício Royal 3.º andar || Luanda - Angola |
              https://gsaplatform.co/ gsaplatform@gsaplatform.co | 923652110 - 2026 |{' '}
              <span className="ps-footer-references">
                Referências: Royal Empire · PipeAgro · Banco Sol · ANRM - Agência Nacional de Recursos Minerais ·
                Copia Group Of Companies · Comando Geral Polícia Nacional · Procuradoria Geral da
                República · Pi-OM - Plataforma Integrada de Operações Mineiras
              </span>
            </span>
          </div>
        </div>
        <div className="ps-footer-logo" aria-hidden="true">
          <span>G</span>
          <span>S</span>
        </div>
      </footer>
    </div>
  )
}

export default App
