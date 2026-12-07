# Casos de produto: Acompanha e Acerta

Design de 06/12/2026. Aprovado pelo Lucas: ainda não.

## Por quê

O portfólio quer atrair clientes de produto, UX/UI e design systems, mas quase tudo na parede é site e landing page.
O Lucas conseguiu permissão para usar o Acompanha e o Acerta como casos e mandou os dois arquivos do Figma.
A referência é o portfólio do Victor Belinatti (belinatti.com): imagens com apresentação padronizada e um texto que
mostra o raciocínio. O Lucas quer as duas coisas.

## Objetivos

- Dois casos de produto completos, que entram na parede da home.
- Um padrão de imagem que valha para estes dois e, depois, para os outros casos: mesmo fundo, mesma margem, mesma escala.
- Cada decisão de design com o porquê e uma figura que mostra a decisão.

## Fora do escopo

- Fotografia de mockup (celular na mão, tablet sobre papel). Brigaria com o fundo pérola e viraria o mockup genérico que já saiu do site.
- Um modelo de página novo para produto. A página da obra (`Room.astro`) continua a mesma.
- Protótipo navegável incorporado na página, vídeo do protótipo e animação.
- Refazer as pranchas dos casos que já existem. O padrão vale para eles depois, em outro trabalho.

## O que tornaria isso um fracasso

- Um caso que lista módulos e telas sem dizer o que foi decidido e por quê.
- Texto inventado: decisão, papel ou resultado que o Lucas não confirmou.
- Os vícios que já saíram do site (ver `CLAUDE.md`): rótulos em mono, "Decisão 01", números de tela do Figma como decoração.
- Dado do cliente exposto além do que a permissão cobre.

## Caminhos considerados

1. **Esticar o caso que já existe (escolhido).** Mesma página e mesma ordem de seções. Entram três composições novas
   de prancha: sequência, antes e depois anotado, e detalhe. As imagens saem do Figma e passam pelo mesmo passe-partout.
   Pouco código; a profundidade fica no texto das decisões.
2. **Um modelo longo para produto,** com uma seção por módulo. Mostra mais, mas fica comprido e contraria o "menos é mais".
3. **O formato do Belinatti:** texto curto, coluna de imagens, raciocínio num link externo. Tira a profundidade do site.

O Lucas escolheu o 1 em 06/12/2026.

## O que o Figma tem

**Acompanha** (`vTBHGbzr2kT3X3ChLvfzia`, "acompanha · produto"). Núcleo do produto em 7 páginas: 01 auth,
02 onboarding e cloud, 03 home e navegação, 04 produto, 05 minha loja, 06 conta e empresa, 07 docs fiscais. Desktop
(1600×900) com a versão de celular (390) logo abaixo. Design system em 08 fundamentos, 09 componentes e 10 quarentena.
Uma página de explorações (labs: histórico, assistente de IA, Educação, nova sidebar). Uma página "docs" explica como o
arquivo funciona: endereço de cada tela no nome, etiqueta de status por section, regras para devs (nomes seguem o
Vuetify), ritual de manutenção. A docs diz que todo o núcleo está implementado (26/11/2026) e que o arquivo foi
reorganizado em 25/11/2026.

**Acerta** (`FCTg9I8qxnsUjij4sSuwW2`, "acerta · design"). Capa com "dsgn em revisão", colaboradores Lucas Von e
Rodrigo de Moraes, "powered by ac". Páginas: login e primeiro acesso, análise multidimensional, radar de mercado,
perfil e configurações, e-mails transacionais, componentes. A análise tem fluxo inicial em 5 telas (início, estado,
estado e categoria, classificação, gaveta de produto base), 7 gavetas de filtro, 3 modais, 4 telas de celular,
a documentação do assistente de IA e uma "quantidade · v1" com 4 telas e anotações ao lado de cada uma.
Os concorrentes já aparecem como "Concorrente 1, 2...".

## Imagens

**De onde saem.** Eu exporto os frames pelo Figma (servidor MCP, `get_screenshot`, em 2× do tamanho do frame) e guardo
em `material/<slug>/figma/`, com o nome do frame. Essa pasta não vai para o git. O Figma não é chamado pelo script;
o script só lê os PNGs.

**Script.** Um arquivo novo, `tools/capture/figma.mjs`, que reaproveita as funções de `compose.mjs` (`place`, `round`,
`shadow`, `hairline`; mover para um módulo comum, `tools/capture/lib.mjs`). Não mexer na lista do `compose.mjs`, que
apaga e recria as pranchas das obras listadas. O `figma.mjs` grava em `src/assets/work/<slug>/` só os arquivos que ele
define.

**Padrão.** Prancha de 2400×1500 (16:10), como as outras. Fundo: um tom claro por obra, como o `tint` de `compose.mjs` (minha escolha: tirado da cor de cada produto, o verde do Acompanha e o tom da marca do Acerta). Desktop com
canto 18; celular com canto 52 e contorno fino (`hairline`), sem moldura de aparelho. Mesma sombra das pranchas atuais.

**Composições:**

| Nome | O que é | Quando usar |
|---|---|---|
| `desk` (já existe) | uma tela de desktop centrada | a tela principal de uma decisão |
| `phones` (já existe) | celulares lado a lado | a versão de celular |
| `sequence` | um fluxo da esquerda para a direita: até 3 telas de desktop em degrau ou até 4 de celular | fluxo inicial do Acerta, onboarding do Acompanha |
| `pair` com anotação | v1 e versão final lado a lado, a anotação do Figma junto da v1 | Processo; "quantidade · v1" do Acerta |
| `detail` | um recorte de uma tela, ampliado | um componente que carrega a decisão (o card de Análise de Preços, uma gaveta de filtro) |

A anotação vem dos frames "anotações" do próprio Figma, não é desenhada pelo script.
Telas compridas (a análise do Acerta tem 3868 px de altura) entram como `detail` ou cortadas na primeira dobra.

`Fig.astro` não muda: cada composição vira uma imagem com legenda, nos layouts que já existem (`full/right/left/center`).

## Os casos

Mesma ordem de sempre: ficha, capa, Desafio, Decisões (cada uma com figura), Processo, Resultado, Depoimento,
"Hoje eu faria diferente", figuras que sobram. Seção sem conteúdo some.

**Acompanha.** O objeto em `site.ts` já existe, sem imagens. Ganha capa, figura em cada decisão e Processo.
Decisões candidatas, a confirmar com o Lucas:
- Tela de produto em coluna única com a confiança à vista (já escrita). Figura: `04.1.01 Produto` e um `detail` do card de Análise de Preços.
- Simulador da Reforma Tributária (já escrita). Figura: a tela em `07 docs fiscais`.
- Calculadora de margem (`04.1.04`, `04.1.05`), se tiver sido decisão dele.
- Processo: o arquivo organizado para o desenvolvimento (endereço, status, regras para devs). Mostra design ops, que interessa a quem contrata design system.

Corrigir o desafio: hoje diz que as telas "seguem para desenvolvimento", e a docs diz que o núcleo está implementado.

**Acerta.** Caso novo: objeto em `projects` (`site.ts`), o inglês em `site.en.ts`, imagens em `src/assets/work/acerta/`.
Decisões candidatas, a confirmar:
- O fluxo inicial em etapas (estado, categoria, classificação). Figura: `sequence`.
- Filtros em gaveta. Figura: `detail` ou `phones` com duas gavetas.
- Quantidade: da v1 anotada para a versão final. Vai para Processo, com `pair`.
- Radar de mercado, se houver uma decisão clara.

Depoimento só com aprovação, pelo caminho de `material/depoimentos.md`. O Rodrigo de Moraes já aprovou um para o Acompanha.

**Parede.** Os dois entram na parede com `wall`. A posição de cada um e quem sai (se alguém sair) fica com o Lucas.

**Inglês.** Os dois casos com tradução em `site.en.ts`, como os outros. O build reclama se faltar decisão ou legenda.

**Documentação do repositório.** Atualizar `CLAUDE.md`, `docs/PROJETOS.md` e a memória "portfolio-casos": o
Acompanha deixa de ser "sem imagens", e o Acerta entra na tabela.

## Perguntas para o Lucas (antes de escrever os casos)

Vão para `material/acompanha/notas.md` e `material/acerta/notas.md`.

1. A permissão cobre mostrar marcas, produtos e preços como estão nas telas, ou é preciso trocar por dados fictícios?
2. O Acerta é do mesmo cliente do Acompanha? O "ac" da capa e o "AC • Design System" são da Área Central?
3. Qual foi o seu papel em cada um, e o que foi do Rodrigo e do time?
4. Quais das decisões candidatas foram suas, e qual o porquê de cada uma nas suas palavras?
5. Em que ponto está o Acerta (a capa diz "em revisão")? Está no ar?
6. Na parede: onde entram os dois, e alguém sai?

## O que fica com quem constrói

- A escolha exata dos frames de cada figura, mostrada ao Lucas numa folha de contato antes de compor.
- O texto das legendas e das decisões, sempre a partir das respostas do Lucas.
- O degrau da `sequence` e o tamanho do recorte do `detail`, conferidos no desktop (1440) e no celular (390).

## Respostas do Lucas (06/12/2026)

1. Dados: trocar por fictícios nas telas usadas. Eu faço a troca no Figma.
2. Os dois são produtos da Área Central, desenhados e idealizados pelo Lucas. Cliente na ficha: Área Central.
3. Papel: UX/UI designer do produto inteiro, do discovery à entrega; Rodrigo de Moraes foi o PM.
4. Todas as decisões de design são dele. O texto do porquê eu escrevo a partir das telas e das anotações do Figma, e ele revisa.
5. O Acerta está no ar.
6. Os dois são os casos principais de UX/UI e abrem a parede.

**Como a troca de dados é feita (minha escolha):** as telas escolhidas são duplicadas numa página nova de cada arquivo,
"portfólio · dados fictícios". Só as cópias mudam; as telas originais, que o time usa, ficam como estão. Troca: marcas,
nomes de produto, GTIN, preços e números de loja e região, nome e iniciais de usuário. Os dados novos têm de ser plausíveis
e coerentes entre as telas de um mesmo caso (o mesmo produto fictício aparece igual na capa e no detalhe).
