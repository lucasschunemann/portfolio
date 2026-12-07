# Movimento e design system nos casos de produto

Design de 06/12/2026. Aprovado pelo Lucas: ainda não.

## Por quê

O Lucas voltou ao belinatti.com e quer duas coisas de lá:

1. Os casos de produto mostrando o design system, como o caso da Claro mostra ícones e componentes.
2. Animações bem mais criativas no site inteiro. Nas palavras dele, o que agrada no Victor é que "parece vivo e dá vontade de mexer".

Ele escolheu o caminho A, "Barras vivas", e os dois trabalhos entram juntos.

## Objetivos

- **Trabalho 1.** Uma seção "Design system" no Acompanha e no Acerta, com três pranchas por caso.
- **Trabalho 2.** Movimento que responde a quem mexe (cursor, dedo, rolagem, clique), partindo das barras, que já são a marca do site.

## Princípio que concilia com o `CLAUDE.md`

O `CLAUDE.md` veta animação que roda sozinha: entrada em cada bloco, cortina nas imagens, linha que enche com a rolagem.
Esses vetos continuam. A regra nova é esta: **a página só se mexe quando a pessoa mexe.** O retrato de barras e o
rodapé seguem como as duas únicas exceções que se movem sem gesto. O `CLAUDE.md` muda para dizer isso no fim do trabalho.

## Fora do escopo

- A linha do tempo arrastável no lugar da parede (caminho B, recusado).
- Fundo, letra e cores. Ficam como estão.
- Cursor customizado, WebGL e bibliotecas novas de animação. Minha escolha: CSS, um pouco de JS próprio e o Lenis, que já está no site.
- Texto novo de decisão. As pranchas de design system têm só legenda.

## O que tornaria isso um fracasso

- Movimento que atrapalha a leitura: texto que some, entra atrasado ou balança enquanto se lê.
- Celular travando, ou rolagem horizontal aparecendo por causa de um título deslocado.
- Vídeo pesado. Cada clipe abaixo de 1,5 MB.
- Os clichês da lista global (marquee, grão, selo girando, bolinha pulsando).
- Dado real do cliente nas pranchas novas.
- Sem versão parada para quem pede movimento reduzido.

## Caminhos considerados

- **A. Barras vivas (escolhido).** O que já existe passa a reagir: retrato, parede, títulos, telas dos casos.
- **B. Linha do tempo arrastável.** Recusado: copia o Victor e tira a parede, de que o Lucas gosta.
- **C. Só microinterações.** Recusado: muda pouco perto do que ele pediu.

## Trabalho 1: design system

**Onde.** Uma seção nova, "Design system" ("Design system" em inglês também), depois de Processo, no mesmo estilo de
título das outras. Só figuras com legenda. Some quando o caso não tem pranchas, como as outras seções.

**Três pranchas por caso**, no padrão 2400×1500 das outras:

| Prancha | O que mostra | Fundo |
|---|---|---|
| Ícones | uma grade com os ícones do produto, em branco | escuro, tirado da cor de cada obra (minha escolha: verde escuro no Acompanha, azul-ardósia no Acerta) |
| Componentes | botões, filtros, tags e tooltips soltos, com estados lado a lado | o tom claro da obra (`tint` do `figma.mjs`) |
| Módulo | um módulo de produto montado com esses componentes | o tom claro da obra |

**De onde saem.** Das páginas de componentes de cada arquivo do Figma:

- Acompanha: "08 fundamentos" e "09 componentes".
- Acerta: "componentes", nas seções de marca e ícones, ações, filtros, tags, tooltips e blocos de dados.

Eu monto cada prancha como um frame novo na página "portfólio · dados fictícios" de cada arquivo, com instâncias
dos componentes originais e dados fictícios. Os componentes e telas originais não mudam. Exporto em 2× para
`material/<slug>/figma/`, e o `figma.mjs` só ajusta tamanho e grava `src/assets/work/<slug>/`.

**Módulo.** Um que ainda não apareça nas decisões, para não repetir imagem. A escolha vai numa folha de contato para o Lucas.

**Inglês.** As legendas em `site.en.ts`. O `localize()` já reclama se a contagem não bater.

## Trabalho 2: movimento

**1. Retrato de barras (abertura).** Hoje as barras perto do cursor só mudam de cor.

- Passam a esticar e a se afastar do cursor, como se empurradas, e voltam com atraso, como mola.
- Cursor mais rápido empurra mais.
- No celular, o dedo faz o mesmo enquanto rola a página, sem bloquear a rolagem.
- Na rolagem, as barras descem em degraus conforme a abertura sai da tela. Já existe o `fall`; o efeito fica mais forte.

**2. Parede.**

- Com o cursor sobre a obra, a imagem dentro da moldura acompanha o cursor (alguns pixels, leve ampliação) e volta ao centro quando ele sai. Só em aparelho com mouse.
- No clique, a capa cresce até o topo do caso. A transição já existe por nome (`obra-<slug>`) e passa a ter duração e curva ajustadas, ida e volta.

**3. Títulos de seção.** Os títulos grandes, que já começam em colunas diferentes, deslizam um pouco na horizontal
com a rolagem, cada um para o lado da sua coluna. O deslocamento fica dentro da página, sem rolagem horizontal.

**4. Telas que se mexem nos casos.** Clipes curtos, sem som e em loop, feitos dos PNGs do Figma com ffmpeg. Tocam
quando aparecem na tela, como o `clips()` já faz. Cada clipe substitui a figura parada da decisão correspondente, e a
figura parada vira o pôster do vídeo.

- Acerta:
  - o recorte descendo de Brasil para estado, e de estado para categoria (decisão 1);
  - a gaveta de filtro entrando (decisão 3);
  - a análise rolando, na capa da página do caso.
- Acompanha: a tela de produto rolando, na capa da página do caso. É minha escolha, para os dois casos ficarem parecidos.

**5. Rodapé.** Fica como está.

**Movimento reduzido.** Cada efeito tem a versão parada:

- O retrato fica parado, como já fica hoje.
- A imagem da parede não acompanha o cursor.
- Os títulos ficam no lugar.
- Os vídeos mostram o pôster, com controles.
- A troca de página é imediata.

**Desempenho.** Animação só roda enquanto o elemento está visível. Nada de dependência nova.

## Documentação

- `CLAUDE.md`: a regra de movimento passa a ser "a página só se mexe quando a pessoa mexe", com a lista do que reage. Os vetos atuais continuam.
- `docs/PROJETOS.md`: a seção de design system de cada caso.

## O que fica com quem constrói

- Raio de alcance, força e mola do retrato; quantos pixels a imagem da parede anda; quanto os títulos deslizam.
  Tudo conferido em 1440 e 390.
- Duração dos clipes (minha estimativa: 6 a 10 s) e o movimento de cada um.
- Os frames exatos de cada prancha, mostrados ao Lucas antes de compor.
