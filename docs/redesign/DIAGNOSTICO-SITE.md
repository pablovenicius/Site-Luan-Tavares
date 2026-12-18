# Diagnóstico do site do Luan Tavares (etapa 1 de 5)

18/12/2026. Site no ar: https://site-luan-tavares.vercel.app

Usado como base:
- `luan-app/DESIGN.md`, com a direção "Caderno de treino";
- `luan-app/tailwind.config.ts`;
- o guia visual v2.

Revisão feita com as skills `no-ai-design-slop` e `refactoring-ui`.

Prints do "antes" ficam em `docs/redesign/antes/`:

| Arquivo | O que mostra |
|---|---|
| `site-desktop-1a-tela.png` | Primeira tela no computador (1440 px) |
| `site-desktop-inteiro.png` | Página inteira no computador |
| `site-celular-1a-tela.png` | Primeira tela no celular (390 px) |
| `site-celular-inteiro.png` | Página inteira no celular |
| `comparativo-site-x-app.png` | Site e app lado a lado |

## O que já está igual ao app (manter)

- **Paleta:** ink, lima, fg, muted e subtle, com os mesmos valores HEX.
- **Fontes:** Space Grotesk 500, Plus Jakarta Sans e JetBrains Mono.
- **Componentes:**
  - botão em pílula lima sólido;
  - rótulo de seção com traço lima de 1 px;
  - números e CREF em fonte mono.
- **Sem sinais de IA:** não tem gradiente roxo, vidro, Inter, emoji como ícone nem rótulo em MAIÚSCULAS espaçadas. Isso foi resolvido nos commits anteriores.
- **Fotos reais do Luan com alunos:** são o melhor material do site e ficam.

## O que denuncia "feito por IA" (ordem de impacto)

1. **Celular desenhado em código, na seção Sobre.** É um app inventado: "Cadeira extensora", vídeo, "Marcar feito", mãozinha, selos flutuantes "App personalizado" e "Online". Ele não se parece com o app de verdade, que mostra a série, as repetições, a carga e o "0/3 feitas". Tem fundo em degradê, barra de progresso em degradê e textos de 8 a 11 px. Quem usa o app abre o site e vê outro produto.
2. **Brilhos de fundo.** Há uma luz lima radial no topo (Hero) e outra no "Pronto para começar?" (Contato). Também há um brilho que segue o cursor (`Spot`) em três seções e textura de granulado. O guia v2 proíbe todos esses efeitos.
3. **Faixa de palavras rolando sem parar** ("Emagrecimento · Condicionamento · Força"). É animação em loop puramente decorativa, com título em peso 700. O DESIGN.md proíbe as duas coisas.
4. **Quatro cartões iguais** ("Treino sob medida", "Vídeos dos exercícios" etc.), cada um com ícone numa caixinha, título e duas linhas. É a fórmula clássica de site gerado. No app, isso seria uma lista com divisórias e o ícone solto.
5. **FAQ com cada pergunta num cartão e um botão "Saiba mais".** A pergunta aberta ganha a pílula lima sólida. No app, o lima é só da ação principal, e listas usam linhas.
6. **Linha do tempo do método com bolinhas 01–05,** a primeira cheia de lima. É um modelo pronto de página. No app, sequência é número em mono com divisória.
7. **Números "01" e "02" gigantes e apagados** nos cartões de serviço. São enfeite e não informam nada.
8. **Textos de clichê:**
   - "feito para você";
   - "Mais do que passar exercícios, acompanho o seu processo";
   - "Bom treino não é igual para todo mundo";
   - "Resultado vem de continuidade, não de esforço isolado";
   - "Pronto para começar?";
   - travessão em "etapas claras — e todas".
9. **Barra de progresso de rolagem** no topo. É decoração e compete com o traço lima, que é a assinatura da marca.

## O que está diferente do app

| Ponto | App | Site hoje |
|---|---|---|
| Escala de texto | 8 tamanhos: 12 · 14 · 15 · 17 · 20 · 28 · 40 · 56 | 17 tamanhos, incluindo 8, 9, 10, 11 e 13 px e três `clamp` diferentes |
| Peso máximo | 600 só em botão | `font-bold` (700) na faixa, nos cartões e no botão do formulário |
| Ícones | Um conjunto, traço 1,7 | Arquivo próprio com traços de 1,6, 1,8 e 2 misturados |
| Ícone | Solto ao lado do texto | Dentro de caixinha com fundo lima escuro |
| Listas | Linha com divisória `white/[.07]` | Cartão para cada item (FAQ, Sobre) |
| Uso do lima | Uma ação por tela; filtros e abas em contorno | Pergunta aberta do FAQ, bolinha do método e brilhos |
| Movimento | Fade de 10 px; nada em loop | Palavras subindo no título, parallax, faixa infinita e brilho no cursor |
| Formulário de contato | "Quero treinar com o Luan" salva o lead no funil do app | Só abre o WhatsApp; o lead não entra no funil |
| Nome do token de título | `font-display` | `font-serif` (sobra da época do Playfair) |

## Nota pela refactoring-ui: 5/10

- **Passa:**
  - a hierarquia aparece quando se aperta os olhos;
  - funciona em tons de cinza;
  - tem respiro;
  - o contraste está ok.
- **Falha:**
  - a escala de espaçamento e texto não é fixa;
  - os rótulos competem com o conteúdo (selos, "01/02" gigantes, "Saiba mais");
  - a largura do texto não é limitada em todas as seções.

## O que não muda

Itens já aprovados, que ficam como estão:
- a estrutura de navegação;
- as âncoras;
- o WhatsApp;
- o SEO;
- o foco por teclado;
- as fotos.

## Pendente de você para a etapa 2

Os colchetes do pedido não foram preenchidos. Pelo próprio site, entendi o seguinte (confirmar):
- **Objetivo:** trazer alunos novos. A consultoria online é o foco principal e o presencial em Aracaju vem em segundo.
- **Ação principal:** chamar no WhatsApp.
- **Público:** não está escrito em lugar nenhum. Preciso da faixa etária e do perfil.
