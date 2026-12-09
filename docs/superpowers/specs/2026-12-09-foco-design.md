# Redesign "Foco", direção B (Vidro)

Data: 09/12/2026. Pedido original: `~/Downloads/redesign-site-foco/prompt-redesign-foco.md`. Protótipo aprovado: `material/prototipos-foco/` (opção B).

## Para que serve

O site precisa convencer quem tem um projeto a chamar o Lucas e mostrar a recrutadores como ele pensa. A frase principal fala de clareza. A identidade transforma isso em imagem: o mundo em volta fica fora de foco e só uma coisa está nítida por vez. Bom design decide o que fica em foco.

## Objetivos

- Em qualquer tela, o assunto fica claro em um segundo.
- Parecer trabalho de designer de produto, não de desenvolvedor criativo.
- Dar para reconhecer o site sem o nome: Plus Jakarta Sans, grafite, fotos noturnas, vidro, âmbar mínimo.

## Fora do escopo

- Reescrever textos. Todo o conteúdo de `site.ts`, `site.en.ts`, `i18n.ts` e dos artigos continua igual. Se algum texto precisar mudar, eu aponto e não altero.
- Trocar a stack. Continua Astro, Lenis e View Transitions.

## O que seria fracasso mesmo funcionando

- Glassmorphism de template: borda branca brilhante, manchas de gradiente, cara de dashboard.
- Desfoque sobre qualquer texto ou tela de projeto que precise ser lida.
- Efeito que não ajuda a entender nada; site travando no celular.
- Voltar qualquer item da limpeza de 04/12/2026 (mono, numeração, setas, eyebrows).

## Restrições

- Contraste AA em todo texto, inclusive sobre foto.
- No máximo uma camada com `backdrop-filter` ativa ao mesmo tempo. Desfoque estático vem exportado na imagem.
- `prefers-reduced-motion`: sem deslizar e sem transição de foco; os estados finais aparecem direto.
- Teclado e leitores de tela: tudo que reage ao mouse também reage ao foco. Fotos com `alt`; fotos de fundo decorativas com `alt=""`.
- Desktop 1440 e celular 390 sem rolagem horizontal; `npm run build` passando.

## Abordagens consideradas

- **A. Rack focus:** foto de Xangai na tela toda; ao rolar, a frase perde foco e a foto ganha. Mais cinematográfica, e por isso mais perto de "desenvolvedor criativo". Depende de efeito ligado à rolagem.
- **B. Vidro (escolhida pelo Lucas):** a rua de Kyoto fixa e nítida atrás; ao rolar, um vidro esfumaçado sobe trazendo o conteúdo. O que está no vidro fica nítido, a cidade vira contexto. Projetos em lista com prévia.
- **C. Mesa de luz:** projetos primeiro, desfocados até o hover. Mais sóbria, usa pouco as fotos.

## Base visual

| Papel | Cor |
|---|---|
| Fundo | `#141412` |
| Texto | `#EEEAE2` |
| Texto secundário | `#A9A397` (7,6:1 sobre o fundo) |
| Linhas | `#3A3935` |
| Superfícies | `#2B2A26` |
| Acento | `#D9A25B`, em doses mínimas |

- Plus Jakarta Sans (troca pedida pelo Lucas em 09/12/2026, no lugar da Host Grotesk), via `@fontsource-variable/plus-jakarta-sans`. Texto em 400, títulos grandes em 400 com `letter-spacing` levemente negativo, maiúscula só no começo.
- O índigo sai. O âmbar aparece em: item ativo da lista de projetos, contorno de foco do teclado e o preço "A partir de" nos serviços. Em nenhum outro lugar.
- Botão principal: fundo pérola com texto grafite. Secundário: contorno `#3A3935`.
- Grão de filme sutil (SVG em `::after`) só nos contêineres de foto, nunca sobre texto.

## Fotos

As fotos vêm de `~/Downloads/redesign-site-foco/fotos/originais/` e vão para `src/assets/fotos/`, geradas por um script em `tools/` (com `sharp`, que o Astro já instala). O script aplica o tratamento dos posts (saturação 85%, leve aquecimento, contraste +5%, brilho 94%) e exporta duas versões quando a foto é fundo: nítida e já desfocada (brilho ~75%, gaussiano forte). O Astro cuida dos tamanhos e formatos.

| Foto | Uso |
|---|---|
| `kyoto-rua` | Fundo fixo da home (nítida na abertura, desfocada sob o vidro) |
| `xangai-rua` | Fundo desfocado do contato |
| `xangai-rio` | Sobre, retrato de frente. A torre em rosa e azul perde saturação no script para não brigar com o âmbar |
| `kyoto-poste` | Sobre, segunda foto |
| `cafe` | Reserva; não entra agora |

Saem `rio.jpg`, `perfil.jpg`, `copo.jpg`, `copo-perto.jpg` do Sobre (ficam no repositório até o Lucas confirmar), o `BarPortrait.astro` e o `Quiet.astro`.

## Como o vidro funciona

Sem `backdrop-filter` na folha grande, para não pesar:

- Duas camadas fixas atrás da página: a foto nítida e, por cima, a mesma foto já desfocada e escurecida.
- A camada desfocada é recortada (`clip-path: inset(...)`) a partir do topo da folha de conteúdo. Um único valor CSS, atualizado no evento de rolagem da Lenis (ou no `scroll` nativo no toque e com movimento reduzido).
- Resultado: acima da borda da folha, a foto é nítida; abaixo, desfocada, com o conteúdo nítido por cima. A borda é uma linha fina `#ffffff14`, sem brilho.
- Quanto mais se desce, mais escura a folha fica (tinta grafite de 72% até ~90%), para a foto recuar e os serviços e o Sobre ficarem em fundo calmo.
- O cabeçalho fixo é o único vidro de verdade (`backdrop-filter: blur`): transparente na abertura, e vidro quando há conteúdo passando por baixo.

## Rolagem

- Lenis continua só para roda do mouse e links internos, com `lerp` mais baixo (de 0,09 para ~0,07) para ficar mais suave. No toque, a rolagem do aparelho.
- O recorte do vidro e o cabeçalho leem a posição da Lenis, para andarem juntos com a rolagem suave e não atrasarem um quadro.
- Títulos grandes continuam deslizando até o lugar com `animation-timeline: view()`.

## Home, de cima para baixo

1. **Abertura:** foto de Kyoto na tela toda, nítida. A frase grande no céu, em degraus como hoje (`home.lead`). Mais nada.
2. **Vidro sobe:** apresentação (`leadMute`) e os botões "Falar sobre um projeto" e "Ver projetos". "Com quem já trabalhei" logo abaixo, em texto.
3. **Projetos:** lista com os nomes grandes à esquerda e prévia fixa à direita. Passar o mouse ou o teclado num nome troca a prévia (crossfade) e o resumo. O item ativo fica em pérola com o tipo de serviço em âmbar; os outros em cinza. Clique leva ao caso, com a capa viajando até lá (View Transitions, como hoje). Os casos da parede atual (com `wall`) entram nessa lista; "Outros projetos" fica abaixo, em linhas menores.
   - No celular não há prévia ao lado: cada item mostra a capa abaixo do nome, e o item no centro da tela fica ativo.
4. **Serviços e Como funciona:** linhas com o preço, como hoje, no vidro.
5. **Sobre:** as duas fotos (Xangai e Kyoto) com larguras e alturas diferentes, fora do grid, e o texto.
6. **Textos:** linhas, como hoje.
7. **Contato:** a foto de fundo troca para Xangai desfocada (crossfade entre as camadas fixas) e o vidro fica mais transparente. Texto, faixas de orçamento e botões nítidos por cima.

## Páginas de caso

- Fundo grafite liso, sem foto de fundo. A capa do projeto é a única coisa nítida e grande na primeira tela.
- As figuras mantêm os layouts desencontrados (`full/right/left/center`).
- Foco ao rolar: cada figura entra um pouco mais escura e chega ao brilho normal quando está na tela (`animation-timeline: view()`, só brilho e opacidade, sem desfoque, porque as telas precisam ser lidas).
- Cabeçalho de vidro fixo, igual ao da home.

## Tema

O site fica só no escuro. Saem o botão "Tema" do rodapé, o script de tema e o tema claro do CSS. A chave `tema` no localStorage deixa de ser lida.

## Rodapé

Sem o campo de barras. Fica o "© 2026 Lucas Schünemann" e "Voltar ao topo".

## Fica com quem constrói

- Medidas, espaçamentos e tamanhos exatos de cada seção.
- A intensidade exata do desfoque e da tinta, conferida com medição de contraste.
- Como a lista de projetos se comporta entre 760 e 1100 px.

## Precisa mudar junto

- `CLAUDE.md` e a memória: fundo pérola, retrato de barras, tema e índigo deixam de valer.
- `og.jpg` e `og-en.jpg` (`tools/capture/og.mjs`) com o visual novo.

## Minhas decisões, para o Lucas conferir

- Site só no escuro, sem botão de tema.
- Saem o retrato de barras e o campo de barras do rodapé.
- Na foto de Xangai no rio, a torre perde saturação.
- O âmbar só nos três lugares listados.
- A parede da home vira a lista com prévia; o layout desencontrado continua no Sobre e nos casos.
- O trabalho fica num branch `redesign-foco` até você aprovar subir para a `main`.
