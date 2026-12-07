import type { ImageMetadata } from 'astro';
import { email, phone } from './contato';


export const site = {
  name: 'Lucas Schünemann',
  role: 'Product designer, UX/UI',
  city: 'Blumenau, Brasil',
  email,
  whatsapp: phone,
  linkedin: 'https://www.linkedin.com/in/lucas-von-helden/',
  instagram: 'https://www.instagram.com/_vonhelden/',
  /** linha de agenda no contato, sem ponto final. Vazia, some */
  status: 'Estou com a agenda aberta para projetos e também converso sobre vagas em empresas',
  description:
    'Lucas Schünemann, product designer em Blumenau. Produtos digitais, design systems e sites para startups, SaaS e empresas B2B, da pesquisa à interface pronta para desenvolver.',
};

export const clients = ['Área Central', 'neth!', 'PF Advogados', 'WF Odontologia', 'RealPlay', 'MetaCumprida', 'Sendeski Café'];

export const services = [
  {
    title: 'Produto e UX/UI',
    text: 'Telas e fluxos para SaaS e plataformas de dados. Inclui pesquisa, arquitetura de informação, protótipo e a interface final no Figma, pronta para o time desenvolver.',
    /** preço de referência: ancora o valor e já filtra quem chega */
    from: 'R$ 8 mil',
    refs: ['neth', 'acompanha', 'acronos'],
  },
  {
    title: 'Design systems',
    text: 'Componentes, tokens e documentação para manter vários produtos consistentes e parar de redecidir o que já foi decidido.',
    from: 'R$ 15 mil',
    refs: ['acronos'],
  },
  {
    title: 'Sites e landing pages',
    text: 'Sites institucionais e páginas de venda, no Framer ou direto em código, publicados no seu domínio. Uma landing page costuma ficar pronta em menos de 20 dias.',
    from: 'R$ 2 mil',
    refs: ['traveldone', 'wf-odontologia', 'pf-advogados'],
  },
];

export const process = [
  { title: 'Conversa', text: 'Entendo o negócio, quem vai usar e o que precisa mudar. Daqui saem o escopo e o prazo.' },
  { title: 'Estrutura', text: 'Defino o que entra, em que ordem e por quê, antes de desenhar as telas.' },
  { title: 'Interface', text: 'Desenho e protótipo no Figma. Site pode ir direto para o Framer ou para o código. Você vê e comenta a cada etapa.' },
  { title: 'Entrega', text: 'Telas e especificações entregues ao time de desenvolvimento, ou o site publicado no seu domínio.' },
];

export const bio = [
  'Sou product designer com foco em UX/UI há mais de cinco anos, cofundador e CPO do neth!, uma startup de vídeos sobre saúde mental.',
  'No neth! cuido da direção de produto, da prototipação em Figma, do roadmap e da gestão do time de desenvolvimento.',
  'Na Área Central, como UX/UI designer, liderei a criação do Acronos, um design system que unificou os padrões de vários produtos e encurtou o caminho até o desenvolvimento. Também reestruturei o fluxo de visualização de documentos de uma das plataformas, o que aumentou a conclusão das tarefas.',
  'Antes do design fui desenvolvedor frontend, e ainda faço em código parte dos sites que desenho.',
  'Em paralelo atendo projetos freelance, na maioria plataformas de dados B2B e sites. Faço cada um da pesquisa à entrega.',
];

export const facts: [string, string][] = [
  ['Formação', 'Interaction Design Foundation'],
  ['Base', 'Blumenau, Santa Catarina'],
  ['Ferramentas', 'Figma, Framer e código'],
];

/* ------------------------------------------------------------------ obras */

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/work/*/*.jpg', { eager: true });
const img = (key: string) => {
  const hit = files[`../assets/work/${key}.jpg`];
  if (!hit) throw new Error(`Imagem não encontrada: ${key}`);
  return hit.default;
};

const clips = import.meta.glob<string>('../assets/work/*/*.mp4', { eager: true, query: '?url', import: 'default' });
const clip = (key: string) => {
  const hit = clips[`../assets/work/${key}.mp4`];
  if (!hit) throw new Error(`Vídeo não encontrado: ${key}`);
  return hit;
};

/** full: largura toda; right e left: pendurada de um lado; center: centralizada e menor */
export type Layout = 'full' | 'right' | 'left' | 'center';
/** Com `video`, a figura vira um vídeo curto em loop e `src` serve de pôster. */
export type Figure = { src: ImageMetadata; caption: string; layout?: Layout; video?: string };

/** O que foi decidido e por quê, com a figura que mostra a decisão (se houver). */
export type Decision = { title: string; text: string; fig?: Figure };

export type Project = {
  slug: string;
  name: string;
  year: string;
  when: string;
  type: string;
  service: string;
  client: string;
  industry: string;
  tools: string;
  /** o que foi meu e o que foi do time */
  role?: string;
  duration?: string;
  link?: string;
  summary: string;
  /** o problema de partida */
  challenge: string[];
  decisions: Decision[];
  process?: { text: string; figs?: Figure[] };
  /** pranchas do design system (ícones, componentes, um módulo montado); só legenda, sem texto */
  system?: Figure[];
  /** só com dado real; sem isso a seção não aparece */
  result?: string[];
  /** as palavras de quem contratou, como foram ditas, com nome e permissão */
  quote?: { text: string; author: string; role: string; /** só no inglês, marcada como tradução */ translation?: string };
  /** o que eu faria diferente hoje */
  retro?: string;
  /** a capa (a primeira) e as figuras que não pertencem a nenhuma decisão */
  images: Figure[];
  /**
   * Só os casos completos vão para a parede da home; os outros ficam no índice.
   * Posição em colunas de 12, proporção, recuo vertical e imagem própria.
   */
  wall?: { col: string; ratio: string; drop?: string; img?: ImageMetadata };
};

export const projects: Project[] = [
  {
    slug: 'acompanha',
    name: 'Acompanha',
    year: '2025–26',
    when: '2025 a 2026',
    type: 'Produto',
    service: 'Design de produto',
    client: 'Área Central',
    industry: 'Materiais de construção',
    tools: 'Figma',
    role: 'UX/UI do produto inteiro, do discovery à entrega, com Rodrigo de Moraes como PM',
    summary: 'SaaS que mostra para lojas de material de construção se elas estão comprando bem.',
    challenge: [
      'Uma loja de material de construção compra o tempo todo, mas nem sempre sabe se comprou bem. O Acompanha monitora preço e demanda do mercado regional e compara com o que a loja de fato pagou. Desenhei o produto desde o discovery, e o núcleo dele já está no ar.',
      'As telas aqui usam dados fictícios.',
    ],
    decisions: [
      {
        title: 'A loja e a região no mesmo card',
        text: 'A tela de produto passou por várias versões até chegar a esta. Quem decide uma compra quer saber se o preço que pagou é bom, e isso só se responde comparando. O card de análise de preços põe a faixa de preço da loja logo acima da faixa da região, com o volume de cada uma, e alterna entre melhor compra, tendência e última compra sem sair da tela.',
        fig: {
          src: img('acompanha/02-analise-de-precos'),
          caption: 'A faixa de preço da loja e a da região, uma sobre a outra.',
          layout: 'right',
        },
      },
      {
        title: 'Um simulador em vez de um cenário',
        text: 'A Reforma Tributária troca IPI, PIS e COFINS pela CBS, e ICMS e ISS pelo IBS. Em vez de mostrar um cenário fixo dessa transição, a área de créditos traz um simulador na própria tela: a loja muda as alíquotas de CBS e IBS e vê na hora o crédito que teria no mês, ao lado do crédito real.',
        fig: {
          src: img('acompanha/v-simulador'),
          video: clip('acompanha/v-simulador'),
          caption: 'A tela de minha loja desce até o simulador: as alíquotas de CBS e IBS ficam editáveis, e o crédito simulado aparece ao lado do real.',
          layout: 'center',
        },
      },
      {
        title: 'Margem e markup lado a lado',
        text: 'Margem e markup partem do mesmo custo e dão números diferentes, e trocar um pelo outro faz a loja vender abaixo do que planejou. A calculadora deixa escolher o custo de base (o menor, o maior ou um manual), sugere a faixa de margem da categoria e mostra o preço de venda, a margem e o markup juntos. Um botão de ajuda explica a diferença com as duas fórmulas e quando usar cada uma.',
        fig: {
          src: img('acompanha/04-calculadora'),
          caption: 'A calculadora de margem e, ao lado, a explicação de margem bruta e markup.',
          layout: 'full',
        },
      },
    ],
    process: {
      text: 'Organizei o arquivo do Figma para que desenvolvimento e produto achassem tudo sem perguntar. Cada tela leva no nome o endereço onde mora (página, section e tela, como 06.3.02), cada section tem uma etiqueta de status (rascunho, em revisão, pronto para dev, implementado) e os componentes seguem os nomes do Vuetify, o framework usado no código. Uma página de documentação explica essas regras.',
      figs: [
        { src: img('acompanha/05-endereco'), caption: 'A regra do endereço, na documentação do arquivo.', layout: 'full' },
        { src: img('acompanha/06-status'), caption: 'As etiquetas de status: só o que está pronto para dev vai para o código.', layout: 'full' },
      ],
    },
    // aprovado por Rodrigo de Moraes em 09/10/2026
    quote: {
      text: 'O Lucas pegou um assunto árido como a Reforma Tributária e transformou num simulador que o lojista entende. A tela de produto foi e voltou várias vezes até ficar simples, e ele nunca se apegou à primeira versão.',
      author: 'Rodrigo de Moraes',
      role: 'Product Manager',
    },
    system: [
      { src: img('acompanha/ds-icones'), caption: 'Os ícones do Acompanha, numa grade.', layout: 'full' },
      { src: img('acompanha/ds-componentes'), caption: 'Botões em seis tipos e três estados, tags de status e de oportunidade, chips de categoria e o filtro.', layout: 'right' },
      { src: img('acompanha/ds-modulo'), caption: 'Um módulo montado com esses componentes: a sazonalidade de preço e de compra ao longo do ano.', layout: 'left' },
    ],
    images: [
      { src: img('acompanha/01-capa'), caption: 'A tela de produto: preço, posição da loja e da região, mix de compras e análise de preços.' },
      { src: img('acompanha/07-celular'), caption: 'No celular, a tela de produto e a de produto base, em uma coluna.', layout: 'full' },
    ],
    wall: { col: '1 / -1', ratio: '16 / 9' },
  },
  {
    slug: 'acerta',
    name: 'Acerta',
    year: '2026',
    when: '2026',
    type: 'Produto',
    service: 'Design de produto',
    client: 'Área Central',
    industry: 'Materiais de construção',
    tools: 'Figma',
    role: 'UX/UI do produto inteiro, do discovery à entrega, com Rodrigo de Moraes como PM',
    summary: 'Inteligência de mercado para indústrias de material de construção, a partir das compras das lojas.',
    challenge: [
      'Uma indústria de material de construção vende para as lojas, mas não vê o que acontece depois: quanto do mercado é dela, em que região perde espaço, quem lidera cada categoria. O Acerta responde isso com as notas fiscais de compra das lojas. Desenhei o produto desde o discovery, e ele já está no ar.',
      'As telas aqui usam dados fictícios.',
    ],
    decisions: [
      {
        title: 'Um recorte que desce um nível por vez',
        text: 'Uma indústria costuma perguntar por um estado, uma categoria ou um produto. A análise começa na visão nacional e desce um nível a cada clique no mapa ou na lista: estado, categoria, classificação. O caminho fica no topo da tela, e cada nível vira uma etiqueta que sai com um clique, para voltar sem refazer o recorte.',
        fig: {
          src: img('acerta/v-recorte'),
          video: clip('acerta/v-recorte'),
          caption: 'Da visão nacional a São Paulo, a pisos e porcelanatos e ao porcelanato esmaltado, um nível por vez, com o caminho no topo da tela.',
          layout: 'full',
        },
      },
      {
        title: 'As marcas da indústria em cor, os concorrentes sem nome',
        text: 'O dado vem das compras das lojas, então inclui as marcas dos concorrentes. Nos gráficos de share, as marcas da indústria aparecem em cor e com o nome, e as outras viram Concorrente 1, 2 e 3, em linha tracejada. A indústria vê a própria posição sem ver o nome de quem está à frente.',
        fig: {
          src: img('acerta/03-share'),
          caption: 'A evolução mensal do share: três marcas da indústria em cor e três concorrentes anônimos.',
          layout: 'full',
        },
      },
      {
        title: 'Cada filtro diz o que muda',
        text: 'Os filtros valem para todas as telas e mudam muito o resultado: comparar com todos os concorrentes ou só com os diretos, com todas as lojas ou só com os clientes da indústria. Por isso cada opção traz uma linha que explica o que ela considera, e o que está fora do plano aparece com cadeado, sem sumir da lista.',
        fig: {
          src: img('acerta/v-filtro'),
          video: clip('acerta/v-filtro'),
          caption: 'A gaveta de marcas entra sobre a análise, e cada opção diz o que considera.',
          layout: 'full',
        },
      },
    ],
    process: {
      text: 'Cada comportamento novo sai do Figma com uma anotação para o desenvolvimento ao lado da tela. Na primeira versão da métrica por quantidade, a anotação define que valor é o padrão, que a escolha continua valendo ao trocar de classificação e que, numa classificação sem quantidade, a tela volta para valor e mostra um aviso.',
      figs: [
        { src: img('acerta/05-anotacao'), caption: 'A primeira versão da troca entre valor e quantidade, com a anotação de comportamento ao lado.', layout: 'full' },
      ],
    },
    system: [
      { src: img('acerta/ds-icones'), caption: 'Os ícones do Acerta, numa grade.', layout: 'full' },
      { src: img('acerta/ds-componentes'), caption: 'Botões, filtros fechados e aplicados, chips de estado, mês e faixa de preço, seleção, tags de marca e de status.', layout: 'right' },
      { src: img('acerta/ds-modulo'), caption: 'Um módulo montado com esses componentes: a distribuição de um produto base e os SKUs ligados a ele.', layout: 'left' },
    ],
    images: [
      { src: img('acerta/01-capa'), video: clip('acerta/v-analise'), caption: 'A análise de uma classificação: mercado, distribuição e presença por estado.' },
      { src: img('acerta/06-radar'), caption: 'O radar de mercado: em quantas lojas cada marca lidera e como as lojas compram, direto ou por distribuidor.', layout: 'full' },
    ],
    wall: { col: '1 / span 7', ratio: '16 / 10' },
  },
  {
    slug: 'acronos',
    name: 'Acronos',
    year: '2025',
    when: 'Fevereiro de 2025',
    type: 'Interface, design system',
    service: 'Design system',
    client: 'Área Central',
    industry: 'Software',
    tools: 'Figma, design tokens, Framer',
    role: 'Liderei a criação, das bases à documentação',
    link: 'https://acronosds.framer.website',
    summary: 'Sistema de design para consistência entre os produtos digitais da Área Central.',
    challenge: [
      'Antes do Acronos, cada time da Área Central construía os próprios componentes. As pequenas diferenças entre eles se acumulavam até virar atrito, entre os produtos e entre design e desenvolvimento.',
    ],
    decisions: [
      {
        title: 'Bases antes de componentes',
        text: 'A primeira versão começou pelas bases: famílias de cor, tipografia, espaçamentos e efeitos, já com tema claro e escuro. É em cima delas que os componentes são construídos.',
        fig: {
          src: img('acronos/04-cores'),
          caption: 'Cores: as famílias da marca em escala, do tom mais escuro ao mais claro.',
          layout: 'right',
        },
      },
      {
        title: 'Poucas opções, bem nomeadas',
        text: 'Cada opção que o sistema oferece é uma decisão a mais para o time. Por isso há só dois estilos de sombra, e os botões se organizam em três eixos: hierarquia, cor e estado.',
        fig: { src: img('acronos/05-botoes'), caption: 'Botões: variações de hierarquia, cor e estado.', layout: 'center' },
      },
      {
        title: 'Documentação fora do Figma',
        text: 'A documentação fica num site aberto. Quem é de design ou de desenvolvimento encontra o componente, vê a prévia e lê como usar sem abrir o Figma. Um changelog registra o que mudou em cada versão.',
        fig: { src: img('acronos/03-componentes'), caption: 'O índice de componentes, cada um com a sua prévia.', layout: 'left' },
      },
    ],
    process: {
      text: 'O ponto de partida foram sistemas de referência, como o Carbon, da IBM, e o Nimbus, da Nuvemshop, adaptados para produtos SaaS e pensados primeiro para o celular. Hoje são quatro guias de estilo e doze componentes documentados, da navegação aos formulários e tabelas.',
    },
    // aprovado por Rodrigo de Moraes em 09/10/2026
    quote: {
      text: 'Antes do Acronos, cada time resolvia o mesmo componente do seu jeito. O Lucas organizou as bases e documentou tudo num lugar que design e desenvolvimento usam de verdade. A gente parou de redecidir o que já estava decidido.',
      author: 'Rodrigo de Moraes',
      role: 'Product Manager na Área Central',
    },
    images: [
      {
        src: img('acronos/01-capa'),
        caption: 'A documentação no tema escuro: navegação lateral com guias de estilo e componentes, e atalhos para os mais usados.',
      },
      { src: img('acronos/02-claro'), caption: 'O mesmo início no tema claro.', layout: 'right' },
      { src: img('acronos/06-celular'), caption: 'No celular, a documentação vira uma coluna, com o menu recolhido.', layout: 'full' },
    ],
    wall: { col: '9 / span 4', ratio: '4 / 5', drop: '14vh', img: img('acronos/00-parede') },
  },
  // marca fictícia, feita como estudo: o texto precisa dizer isso
  {
    slug: 'yi',
    name: 'yī',
    year: '2026',
    when: 'Dezembro de 2026',
    type: 'Web',
    service: 'Marca, design e desenvolvimento',
    client: 'Projeto pessoal',
    industry: 'Chá, loja online (marca fictícia)',
    tools: 'HTML, CSS e JavaScript, com GSAP, na Vercel',
    role: 'Projeto solo: marca, design e código',
    link: 'https://yi-site-theta.vercel.app',
    summary: 'Site de uma marca fictícia de chá chinês, em que a oxidação da folha define a linha, a letra e a cor de cada produto.',
    challenge: [
      'Quem não conhece chá chinês encontra seis nomes difíceis e nenhuma pista do que muda de um para o outro. O site precisava mostrar essa diferença antes de a pessoa ler qualquer descrição.',
      'O yī é um estudo. Os chás, os lugares e os tempos de preparo são reais; a loja e os preços são inventados, e o próprio site avisa.',
    ],
    decisions: [
      {
        title: 'Um número define o desenho',
        text: 'Os chás estão em ordem de oxidação, que é o quanto a folha reagiu com o ar antes de ir ao fogo: de 10% no Longjing a 76% no Lapsang. Esse número marca a altura da linha em cada lata. O peso da letra, de 200 a 800, e a cor, do verde ao vinho, seguem a mesma ordem. Dá para comparar dois chás só de olhar.',
        fig: {
          src: img('yi/02-prateleira'),
          caption: 'A prateleira: a linha sobe, a letra engrossa e a cor escurece do primeiro ao último chá.',
          layout: 'full',
        },
      },
      {
        title: 'A tela vira a xícara',
        text: 'Cada chá tem um tempo certo para a primeira infusão, difícil de guardar quando é só um número na ficha. Aqui a pessoa escolhe o chá, segura o botão do mouse e solta quando acha que está pronto. A cor sobe em tempo real até a linha do ponto certo, e o site responde se ficou fraco, no ponto ou amargo. No celular e no teclado, um botão faz o mesmo.',
        fig: {
          src: img('yi/03-infusao'),
          video: clip('yi/03-infusao'),
          caption: 'A primeira infusão do Da Hong Pao, em tempo real: dez segundos a 95 °C.',
          layout: 'full',
        },
      },
      {
        title: 'A mesma regra em inglês e em chinês',
        text: 'O site inteiro existe nos dois idiomas, com o preço em dólar num e em yuan no outro. Os nomes em caracteres chineses usam os mesmos pesos dos nomes em letras latinas, então a escala continua legível quando o idioma muda.',
        fig: {
          src: img('yi/04-idiomas'),
          caption: 'O mesmo cartão nos dois idiomas: o Longjing com a letra mais fina da escala e a linha em 10%.',
          layout: 'full',
        },
      },
    ],
    process: {
      text: 'Comecei pela marca. Um kit reuniu as três regras (peso, linha e cor), o logo, os tokens em CSS e JSON e os dados dos seis chás num arquivo só. O site foi construído em cima dele: cada seção lê a cor, o peso e a linha do chá que está mostrando. As fotos são do Unsplash.',
    },
    images: [
      { src: img('yi/01-capa'), caption: 'A abertura: as seis latas em ordem de oxidação, cada uma com a sua linha.' },
      { src: img('yi/05-celular'), caption: 'No celular, as colunas da prateleira viram faixas, na mesma ordem.', layout: 'full' },
    ],
    wall: { col: '1 / span 6', ratio: '16 / 10' },
  },
  {
    slug: 'neth',
    name: 'neth!',
    year: '2026',
    when: 'Em andamento',
    type: 'Produto',
    service: 'Direção de produto',
    client: 'neth!',
    industry: 'Saúde mental, educação em saúde',
    tools: 'Figma',
    role: 'Cofundador e CPO: direção de produto, protótipos, roadmap e gestão do time de desenvolvimento',
    link: 'https://somosneth.com',
    summary: 'Vídeos curtos sobre saúde mental, feitos por profissionais de saúde, para pessoas, empresas e consultórios.',
    challenge: [
      'Quem tenta entender a própria saúde mental na internet esbarra antes em opinião e em promessa fácil, num formato feito para prender a atenção. O neth! precisava ser fácil de assistir e ter fonte para o que diz, sem tomar mais tempo de tela da pessoa.',
    ],
    decisions: [
      {
        title: 'Vídeo curto, sem feed infinito',
        text: 'O formato é o vídeo curto. Não há feed infinito, anúncio nem meta de tempo de tela: a pessoa escolhe uma playlist por tema, assiste e sai. Avaliações curtas mostram a evolução em números.',
        fig: {
          src: img('neth/02-celular'),
          caption: 'No celular: a abertura, as playlists por tema e o espaço sem anúncio.',
          layout: 'full',
        },
      },
      {
        title: 'Nome e registro em cada vídeo',
        text: 'Cada vídeo tem um responsável técnico com nome, formação e registro no conselho, e o roteiro passa por revisão antes da gravação. O site mostra esse caminho inteiro, inclusive os pontos em que um vídeo pode ser barrado.',
        fig: {
          src: img('neth/03-metodo'),
          caption: 'O método na própria home: pauta com origem, nome e registro, revisão antes da câmera.',
          layout: 'right',
        },
      },
      {
        title: 'A conta é de quem assiste',
        text: 'O mesmo catálogo chega por três caminhos: a assinatura individual, o plano para empresas, que cobre a etapa de informação e prevenção da NR-01, e o neth! Clínica, em que um profissional convida até 14 pacientes. Em todos, a conta é de quem usa. O RH vê números do time, não quais vídeos cada pessoa viu; o profissional libera o acesso, não acompanha o paciente.',
        fig: {
          src: img('neth/04-empresas'),
          caption: 'Para empresas: o que o RH vê e o que não vê, lado a lado.',
          layout: 'center',
        },
      },
    ],
    images: [
      {
        src: img('neth/01-capa'),
        caption: 'A abertura, com a Janeth: a personagem que dá as boas-vindas e aparece nos assuntos mais pesados, onde só texto deixaria a tela dura demais.',
      },
    ],
    wall: { col: '8 / span 5', ratio: '16 / 10', drop: '18vh' },
  },
  // segunda versão, em código; a primeira (Framer, 2025) segue em traveldone.framer.website
  {
    slug: 'traveldone',
    name: 'TravelDone',
    year: '2026',
    when: 'Primeira versão em 2025, a atual em 2026',
    type: 'Web',
    service: 'Landing page',
    client: 'MetaCumprida',
    industry: 'Infoproduto',
    tools: 'HTML, CSS e JavaScript, na Vercel',
    role: 'Design e desenvolvimento',
    link: 'https://traveldone.vercel.app',
    summary: 'Página de venda de um curso sobre planejar viagens em família.',
    challenge: [
      'O TravelDone é um curso online sobre juntar dinheiro, achar promoção, usar milhas e montar roteiro, ensinado por um casal que viaja em família há mais de 15 anos. A página precisava mostrar logo quem ensina, para quem serve e quanto custa.',
    ],
    decisions: [
      {
        title: 'Preço, acesso e garantia antes de rolar',
        text: 'Logo abaixo do botão de compra ficam as três respostas que decidem a compra: um ano de acesso, sete dias de garantia e 10× de R$ 27,70. No celular, uma barra com o preço, a garantia e o botão acompanha a rolagem.',
        fig: {
          src: img('traveldone/05-celular'),
          caption: 'No celular: a abertura, para quem é o curso e o preço. A barra com a garantia e o botão de compra fica fixa no pé da tela.',
          layout: 'full',
        },
      },
      {
        title: 'As viagens da família como prova',
        text: 'Em vez de fotos de banco de imagens, quinze viagens do casal, de Barcelona a Fortaleza, passam na horizontal enquanto a página rola, com o lugar escrito embaixo de cada foto e um contador de 01 a 15.',
        fig: {
          src: img('traveldone/02-viagens'),
          video: clip('traveldone/02-viagens'),
          caption: 'A galeria de viagens: a página para e as fotos correm na horizontal.',
          layout: 'full',
        },
      },
      {
        title: 'Depoimentos com a conversa original',
        text: 'Os dois depoimentos aparecem ao lado do print da mensagem em que o aluno escreveu. Quem lê vê de onde a frase veio.',
        fig: {
          src: img('traveldone/03-depoimentos'),
          caption: 'O que os alunos disseram, cada frase com o print da conversa.',
          layout: 'right',
        },
      },
    ],
    process: {
      text: 'A primeira versão foi feita no Framer, em 2025. A atual foi refeita do zero em HTML, CSS e JavaScript, com o pagamento pela Hotmart.',
    },
    // aprovado por Fernanda e Wagner em 09/10/2026
    quote: {
      text: 'A página nova mostra quem a gente é de verdade: as nossas viagens, o preço e a garantia, sem cara de propaganda de curso. O Lucas entendeu o que a gente queria antes de a gente saber explicar.',
      author: 'Fernanda e Wagner',
      role: 'criadores do TravelDone',
    },
    images: [
      {
        src: img('traveldone/01-capa'),
        caption: 'A abertura: a promessa, quem ensina e, logo abaixo do botão, acesso, garantia e parcelamento.',
      },
      {
        src: img('traveldone/04-preco'),
        caption: 'O preço como um ingresso: o que vem no curso de um lado, a garantia de sete dias do outro.',
        layout: 'center',
      },
    ],
    wall: { col: '1 / span 7', ratio: '16 / 10' },
  },
  {
    slug: 'von',
    name: 'VON',
    year: '2026',
    when: 'Agosto a outubro de 2026',
    type: 'Projeto pessoal',
    service: 'Conceito, design e desenvolvimento',
    client: 'Projeto pessoal',
    industry: 'Portfólio interativo',
    tools: 'TypeScript, three.js, Web Audio, Vite',
    role: 'Projeto solo: conceito, design, código e som',
    link: 'https://galery-lemon.vercel.app',
    summary: 'Um portfólio por onde se anda: uma galeria 3D em ilhas flutuantes, com cada projeto exposto como escultura.',
    challenge: [
      'Eu queria saber se dava para fazer um portfólio em que a pessoa anda, sem pesar mais que um site comum. Na VON, um boneco de cromo percorre ilhas brancas sobre um mar de nuvens, e cada projeto está exposto numa sala, como escultura, com uma placa que abre o caso completo.',
    ],
    decisions: [
      {
        title: 'Dois tempos na mesma tela',
        text: 'O mundo é renderizado pequeno e ampliado sem suavização, com o serrilhado do CGI do começo dos anos 2000: demos de placa de vídeo, Frutiger Aero, o Aqua dos primeiros Mac OS X e menus de DVD. A interface por cima é o contrário: nítida, em vidro fosco, com a grade e a hierarquia do design suíço.',
        fig: {
          src: img('von/02-sala'),
          caption: 'A sala do Acronos: a escultura de módulos e a placa com o resumo do caso.',
          layout: 'right',
        },
      },
      {
        title: 'Nada para baixar',
        text: 'Nenhuma imagem, modelo 3D ou arquivo de áudio é carregado. As esculturas são geradas em código, a música é generativa e os efeitos são sintetizados na hora com Web Audio. O site inteiro pesa cerca de 185 kB com gzip.',
        fig: {
          src: img('von/03-passeio'),
          video: clip('von/03-passeio'),
          caption: 'Um passeio de dia, de noite e pelo tubo de vidro até a colina. Tudo o que aparece é gerado em código, na hora.',
          layout: 'full',
        },
      },
      {
        title: 'Andar é opcional',
        text: 'Quem anda acha mais: NPCs que conversam, um fliperama com jogo de verdade, uma lagoa, um mirante e um jardim com respiração guiada. Quem tem pressa abre o catálogo e vai direto a qualquer sala. Sem WebGL, a galeria abre como lista e continua navegável.',
        fig: { src: img('von/05-catalogo'), caption: 'O catálogo: os seis trabalhos e as outras salas, a um clique.', layout: 'center' },
      },
    ],
    images: [
      { src: img('von/01-capa'), caption: 'A entrada: a galeria inteira aparece ao fundo antes de você entrar.' },
      { src: img('von/04-caso'), caption: 'O caso completo abre em tela cheia, com as imagens num monitor.', layout: 'left' },
      { src: img('von/06-celular'), caption: 'No celular: toque no chão para andar, pinça para o zoom.', layout: 'full' },
    ],
    wall: { col: '9 / span 4', ratio: '16 / 10', drop: '14vh' },
  },

  /* fora da parede: só no índice */
  // segunda versão, em código; a primeira (Framer, 2025) segue em wfodontologia.framer.website
  {
    slug: 'wf-odontologia',
    name: 'WF Odontologia',
    year: '2026',
    when: 'Primeira versão em 2025, a atual em 2026',
    type: 'Web',
    service: 'Site',
    client: 'WF Odontologia',
    industry: 'Odontologia',
    tools: 'HTML, CSS e JavaScript, na Vercel',
    role: 'Design e desenvolvimento',
    link: 'https://wfodondotologia.vercel.app',
    summary: 'Site de uma clínica odontológica com duas unidades no Alto Vale do Itajaí.',
    challenge: [
      'A WF tem duas clínicas, em Braço do Trombudo e em Rio do Sul, e atende todas as especialidades. A primeira versão do site, feita no Framer, abria com "Encontre sua Meta.", uma frase que não dizia nada disso. A segunda precisava dizer o que a clínica faz e onde, e levar cada pessoa ao WhatsApp da unidade certa.',
    ],
    decisions: [
      {
        title: 'O quê e onde, na primeira linha',
        text: 'A abertura agora diz o serviço e a região: odontologia completa no Alto Vale do Itajaí, com as duas cidades logo acima. É a mesma informação do título da página, que é o que aparece na busca.',
        fig: {
          src: img('wf-odontologia/02-antes-depois'),
          caption: 'À esquerda, a primeira versão, no Framer; à direita, a atual.',
          layout: 'full',
        },
      },
      {
        title: 'Todas as especialidades, sem trocar de clínica',
        text: 'O que diferencia a clínica é atender todas as áreas, então o tratamento inteiro fica com a mesma equipe. As oito especialidades viram uma lista que abre uma de cada vez, para quem quer saber o que cada uma inclui.',
        fig: {
          src: img('wf-odontologia/03-especialidades'),
          caption: 'As especialidades, da clínica geral à odontopediatria.',
          layout: 'right',
        },
      },
      {
        title: 'Um WhatsApp para cada unidade',
        text: 'Cada clínica tem o seu cartão, com telefone, WhatsApp e mapa, e o fechamento pede para escolher a unidade antes de abrir a conversa. No celular, o botão de agendar fica fixo no pé da tela.',
        fig: {
          src: img('wf-odontologia/04-clinicas'),
          caption: 'As duas unidades, cada uma com o seu WhatsApp e o seu mapa.',
          layout: 'left',
        },
      },
    ],
    process: {
      text: 'A primeira versão foi feita no Framer, em 2025, e continua no ar. A segunda foi refeita do zero em HTML, CSS e JavaScript, com o texto reescrito seção por seção e um passo a passo do atendimento: contato, avaliação, plano e acompanhamento.',
    },
    // aprovado por Fernanda e Wagner em 09/10/2026
    quote: {
      text: 'Agora o site diz em uma linha o que a clínica faz e onde, e cada paciente cai no WhatsApp da unidade certa. Ficou com a cara da clínica: sério, mas sem ser frio.',
      author: 'Fernanda e Wagner',
      role: 'dentistas da WF Odontologia',
    },
    images: [
      { src: img('wf-odontologia/01-capa'), caption: 'A abertura: o que a clínica faz, onde fica e a nota no Google.' },
      {
        src: img('wf-odontologia/05-celular'),
        caption:
          'No celular, o botão de agendar acompanha a rolagem. Na versão anterior, quase nove em cada dez visitas chegavam pelo celular, a maioria pelo Instagram (Framer Analytics, setembro a outubro de 2026).',
        layout: 'full',
      },
    ],
  },
  {
    slug: 'pf-advogados',
    name: 'PF Advogados',
    year: '2024',
    when: 'Janeiro de 2024',
    type: 'Web',
    service: 'Site',
    client: 'Passig & Firmino Advogados',
    industry: 'Advocacia, direito imobiliário',
    tools: 'Framer',
    role: 'Design e construção no Framer',
    link: 'https://passigfirmino.adv.br',
    summary: 'Site institucional para um escritório de advocacia em Rio do Sul.',
    challenge: [
      'Quem procura um advogado chega com um problema e pouca vontade de ler. O site precisava passar seriedade logo na abertura e levar a pessoa até uma conversa com o escritório, sem desvios no caminho.',
    ],
    decisions: [
      {
        title: 'Um caminho só',
        text: 'Todas as seções terminam no mesmo lugar: a conversa pelo WhatsApp. O botão aparece na abertura, fica fixo no canto da tela durante a rolagem e volta no fechamento. Para um escritório pequeno, é o canal que o cliente já tem aberto.',
        fig: {
          src: img('pf-advogados/05-rolagem'),
          video: clip('pf-advogados/05-rolagem'),
          caption: 'No celular, o botão do WhatsApp acompanha a rolagem do começo ao fim.',
          layout: 'full',
        },
      },
      {
        title: 'Serviços que descrevem situações',
        text: 'Cada uma das seis áreas de atuação ganha um cartão curto, com o nome da área e, logo abaixo, as situações em que ela entra: imóvel sem escritura, construção não averbada, conflito com o condomínio. Quem chega se reconhece na descrição antes de saber o nome técnico.',
        fig: {
          src: img('pf-advogados/02-servicos'),
          caption: 'As áreas de atuação: compra e venda, contratos, regularização, locações, posse e condomínios.',
          layout: 'right',
        },
      },
      {
        title: 'As dúvidas antes da ligação',
        text: 'Dez perguntas frequentes, escritas como o cliente perguntaria, respondidas uma de cada vez. Logo depois vêm as avaliações do Google, na voz de quem já foi atendido.',
        fig: {
          src: img('pf-advogados/04-duvidas'),
          caption: 'As perguntas frequentes, abertas uma de cada vez.',
          layout: 'center',
        },
      },
    ],
    result: [
      'O site nasceu para a defesa de motoristas com a CNH suspensa. Quando o escritório passou a atuar em Direito Imobiliário, a mesma estrutura de seções (serviços, quem somos, dúvidas e avaliações) recebeu o conteúdo novo.',
    ],
    // aprovado por Ramon Passig em 09/10/2026
    quote: {
      text: 'Um escritório vive de confiança, e o site passa isso logo na primeira tela. É simples de navegar e leva o cliente direto para a conversa com a gente.',
      author: 'Ramon Passig',
      role: 'Passig & Firmino Advogados',
    },
    images: [
      {
        src: img('pf-advogados/01-capa'),
        caption: 'A abertura: o que o escritório faz em uma frase e o botão para falar com um advogado.',
      },
    ],
  },
  {
    slug: 'real',
    name: 'Real',
    year: '2026',
    when: '2026',
    type: 'Web',
    service: 'Landing page',
    client: 'RealPlay',
    industry: 'Psicologia, mentoria clínica',
    tools: 'Framer',
    role: 'Design e construção no Framer',
    link: 'https://somosreal.framer.website',
    summary: 'Landing page para o Real, uma mentoria clínica para psicólogos.',
    challenge: [
      'O Real é uma mentoria para psicólogos que sabem o que fazer, mas precisam de ajuda no como fazer na sessão. A página precisava explicar um programa longo, com encontros ao vivo e conteúdo gravado, e levar quem se identifica até a lista de espera.',
    ],
    decisions: [],
    // aprovado por Toia em 09/10/2026
    quote: {
      text: 'O Lucas transformou um programa longo, cheio de detalhes, numa página que se lê com calma e leva direto para a lista de espera. Do jeito que a gente fala com os nossos alunos.',
      author: 'Toia',
      role: 'psicóloga e mentora do Real',
    },
    images: [
      { src: img('real/01-capa'), caption: 'A abertura: o que é o Real em uma frase e o caminho para a lista de espera.' },
      {
        src: img('real/02-projeto'),
        caption: 'Os dois mentores e o que a mentoria inclui, de sessões comentadas a trocas em grupo.',
        layout: 'right',
      },
      {
        src: img('real/03-celular'),
        caption:
          'No celular: a abertura, o que é o Real e para quem é. É por ele que chegam quase nove em cada dez visitas (Framer Analytics, setembro a outubro de 2026).',
        layout: 'full',
      },
    ],
  },
];
