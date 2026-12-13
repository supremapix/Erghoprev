
const slides = [
  [
    "Análise Ergonômica do Trabalho (AET)",
    "Observe a atividade real e identifique o que precisa ser ajustado no posto de trabalho.",
    "analise-ergonomica-do-trabalho",
    "Ergonomista observa uma atividade em uma estação de montagem"
  ],
  [
    "Consultoria em ergonomia",
    "Entenda as prioridades da sua empresa e planeje melhorias adequadas à rotina da equipe.",
    "consultoria-em-ergonomia",
    "Equipe conversa sobre a organização dos postos de trabalho"
  ],
  [
    "Laudo ergonômico",
    "Documente as condições avaliadas, os achados e as recomendações para os postos de trabalho.",
    "laudo-ergonomico",
    "Profissional revisa desenhos e medições em sua mesa"
  ],
  [
    "Ergonomia no GRO/PGR",
    "Integre a identificação dos fatores de risco ergonômicos à gestão de riscos ocupacionais.",
    "ergonomia-gro-pgr",
    "Especialista e supervisor observam uma área de trabalho na logística"
  ],
  [
    "Treinamentos em ergonomia",
    "Oriente a equipe sobre ajustes do posto e prevenção de sobrecargas no trabalho.",
    "palestras-e-treinamentos",
    "Instrutora demonstra o ajuste de uma cadeira para uma equipe"
  ],
  [
    "Palestras e SIPAT",
    "Leve orientações práticas sobre ergonomia para as conversas de segurança da sua equipe.",
    "palestras-e-treinamentos",
    "Palestrante conversa com uma equipe em uma sala de treinamento"
  ],
  [
    "Projeto ergonômico",
    "Planeje ou reorganize ambientes e postos considerando quem executa cada atividade.",
    "projeto-ergonomico",
    "Profissionais estudam um modelo de bancada de trabalho"
  ],
  [
    "Ergonomia no home office",
    "Veja o que considerar no mobiliário, nos equipamentos e na organização do trabalho remoto.",
    "",
    "Pessoa em estação de trabalho montada em casa"
  ],
  [
    "Postos de trabalho corporativos",
    "Alinhe mobiliário, equipamentos e organização do escritório às atividades reais da equipe.",
    "projeto-ergonomico",
    "Especialista orienta o ajuste de uma estação de escritório"
  ],
  [
    "Ergonomia na indústria e na logística",
    "Avalie as exigências de alcance, movimentação e manuseio nos fluxos de trabalho.",
    "analise-ergonomica-do-trabalho",
    "Profissional observa uma bancada de embalagem em área de distribuição"
  ]
];
export const homeHero = ({esc,icon,wa}) => `<section class="eg-hero" data-eg-hero aria-labelledby="eg-hero-title">
  <div class="container">
    <figure class="eg-gallery">
      <div class="eg-photos" id="eg-photos">${slides.map(([title,desc,slug,alt],i)=>`<img ${i?'data-src':'src'}="/assets/hero-ergonomia-${String(i+1).padStart(2,'0')}.webp"${i?' hidden':' fetchpriority="high"'} width="1440" height="960" alt="${esc(alt)}" decoding="async">`).join('')}</div>
      <figcaption>Imagens ilustrativas</figcaption>
    </figure>
    <div class="eg-marquee">
      <div class="eg-intro">
        <span class="eyebrow"><span class="red-dash"></span>Ergonomia que faz sentido</span>
        <h1 id="eg-hero-title">Trabalho mais humano.<br><em>Empresas mais conscientes.</em></h1>
        <p>Um olhar técnico para as condições de trabalho. A ErghoPrev apoia sua empresa com análises, projetos e orientação em ergonomia.</p>
        <div class="hero-actions">${wa('Conversar com a equipe')}<a href="/servicos/" class="text-link">Conhecer os serviços ${icon('arrow')}</a></div>
        <div class="hero-note">${icon('pin')}Curitiba e Região Metropolitana</div>
      </div>
      <div class="eg-feature" aria-label="Serviços em destaque">
        <div class="eg-feature-head"><span>Serviços em destaque</span><span data-eg-count hidden>01 / 10</span></div>
        <div class="eg-panels" id="eg-panels">${slides.map(([title,desc,slug],i)=>`<a class="eg-panel" href="${slug?'/servicos/'+slug+'/':'/conteudos/home-office-diagnostico-rotina/'}"${i?' hidden':''}><strong>${esc(title)}</strong><span>${esc(desc)}</span><b>Saiba mais ${icon('arrow')}</b></a>`).join('')}</div>
        <div class="eg-controls" data-eg-controls hidden aria-label="Controles do carrossel">
          <button type="button" data-eg-prev aria-label="Imagem anterior" aria-controls="eg-photos eg-panels">←</button>
          <button type="button" data-eg-pause aria-controls="eg-photos eg-panels">Pausar</button>
          <button type="button" data-eg-next aria-label="Próxima imagem" aria-controls="eg-photos eg-panels">→</button>
        </div>
        <div class="eg-meter" data-eg-meter hidden aria-hidden="true"><i></i></div>
        <span class="eg-sr" data-eg-status role="status"></span>
      </div>
    </div>
  </div>
</section>`;
