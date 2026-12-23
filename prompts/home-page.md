# Prompt de implementação: Home page da Vertex

## Objetivo

Substituir a página padrão do create-next-app (`app/page.tsx`) pela home da referência `design/vertex-home.png`:

1. **Header** do site: logo, navegação (Courses, My Learning), sino de notificações e avatar.
2. **Hero**: selo "Intelligent Learning", título em duas linhas, subtítulo, botão "Explore Courses" e campo de busca grande com dica "⌘ K".
3. **All Courses**: título, link "View all courses" e grade de 3 cards de curso.
4. **Rodapé da página**: linha "New courses and lessons added every week." com estrela, e a decoração de barras laranja em degradê no fim da página.
5. **Moldura**: fundo quente, faixas laterais com hachura diagonal e linhas verticais delimitando a coluna de conteúdo.

Fica fora do escopo: Sanity, Clerk, PostHog, a página de busca, o catálogo `/courses` e `/my-learning`. Esta tarefa só entrega a tela.

## Skills e documentação lidas

- `AGENTS.md`: seção 3 (reproduzir a referência sem redesenhar; responsivo até mobile), seção 5 (páginas só exibem dados; browser sem token), seção 7 (sino de notificações é só apresentação), seção 13 (checks).
- `prompts/design-system.md`: tokens, fontes e componentes já criados.
- `node_modules/next/dist/docs/app/api-reference/file-conventions/route-groups.md`: route group `(site)` para compartilhar layout sem afetar a URL.
- `node_modules/next/dist/docs/app/api-reference/components/form.md`: `next/form` com `action="/search"` faz navegação client-side e acrescenta o campo à query string.
- Skills de Sanity, Clerk e PostHog não se aplicam: nada disso está instalado ainda.

## Código inspecionado

- `app/layout.tsx`: Inter + Playfair Display via `next/font`, metadata "Vertex".
- `app/globals.css`: tokens do design system (`primary-*`, `neutral-*`, `canvas`, `text-display-*`, `text-heading-*`, `rounded-*`, `shadow-*`).
- `components/ui/*`: `Logo`, `NavLinks`, `ButtonLink`, `SearchInput`, `Badge`, `Card`, `CourseCard` (layout horizontal com tile escuro), `Icon`, `BarChartFilled`.
- `app/design-system/page.tsx`: vitrine, sem header de site.
- `design/vertex-course.png`: o mesmo header, a mesma moldura e a mesma decoração de barras se repetem, o que justifica um layout compartilhado.

## Decisões e suposições

1. **Escala da referência:** a imagem tem 1024 × 1536 e está em 1:1 (texto dos cards ≈ 14px, igual ao token `body`). As medidas abaixo são em px de tela num viewport de 1024px.
2. **Layout compartilhado:** crio `app/(site)/layout.tsx` com moldura + header, e movo a home para `app/(site)/page.tsx`. As próximas telas (curso, aula, busca) entram no mesmo grupo. `/design-system` fica fora e não muda.
3. **Dados dos cursos:** ainda não existe Sanity. Crio `lib/courses.ts` com `getCourses()` assíncrona, que devolve os 3 cursos da imagem com o formato que a query GROQ vai devolver depois (`title`, `slug`, `summary`, `level`, `duration`, `moduleCount`, `icon`). Quando o Sanity entrar, só o corpo dessa função muda. A página continua Server Component e só exibe dados.
4. **Ícones dos cursos:** logos oficiais das marcas, baixados uma vez do projeto Devicon (MIT, `cdn.jsdelivr.net/gh/devicons/devicon/icons/...`) e commitados em `public/courses/` (`nextjs.svg`, `docker.svg`, `typescript.svg`). Docker usa a baleia colorida original e TypeScript o quadrado azul "TS". O logo oficial do Next.js é o "N" num círculo preto, e a referência mostra o "N" num quadrado preto arredondado: por isso uso a marca oficial do "N" dentro de um tile preto de cantos arredondados. Os SVGs são servidos com `next/image` (`unoptimized`, por serem vetoriais). No Sanity, isso vira o campo de imagem do curso.
5. **Card de curso da home:** o layout é diferente do `CourseCard` do design system (ícone de 72px em cima, título em Playfair, divisória antes dos metadados, ícone de documento em vez de pasta). Adiciono `layout?: "row" | "stacked"` ao `CourseCard`. `row` continua o padrão, então a vitrine não muda. O card inteiro vira link para `/courses/<slug>`.
6. **Avatar:** sem Clerk ainda, mostro um avatar neutro (círculo com ícone de usuário) no lugar da foto. Quando o Clerk entrar, ele vira o `UserButton`/foto do usuário.
7. **Sino:** botão só visual, com `aria-label="Notifications"`, sem ação (AGENTS.md, seção 7).
8. **Busca:** `next/form` com `action="/search"` e campo `q`. Um client component mínimo (`SearchShortcut`) foca o campo com ⌘K / Ctrl+K, já que a dica aparece na tela. A rota `/search` ainda não existe e vai dar 404 até a tarefa de busca.
9. **Links sem destino ainda:** "Courses", "Explore Courses" e "View all courses" vão para `/courses`, "My Learning" para `/my-learning`, e os cards para `/courses/<slug>`. Todos dão 404 até as próximas tarefas. Na home, nenhum item da navegação fica ativo.
10. **Tipografia fora da escala:** o título do hero (≈ 64/72px, Playfair peso regular), "All Courses" (≈ 28px Playfair regular) e o título dos cards (≈ 21px Playfair regular) não batem com os tokens `display-*`, que são bold. Uso a família `font-display` com tamanhos arbitrários nesses três pontos, porque a referência manda.
11. **Decoração:** hachura das laterais em CSS (`repeating-linear-gradient`) e barras do rodapé como `div`s com degradê `primary-300 → transparente`, `aria-hidden`. Sem imagens.
12. **Telas largas:** a moldura cresce até 1440px; o conteúdo mantém as larguras máximas da referência (busca ≈ 746px, grade de cursos ≈ 856px), centralizado.

## Medidas da referência (viewport 1024px)

| Elemento | Medida |
|---|---|
| Moldura | linhas verticais a 30px de cada borda; fundo `canvas`; faixas externas com hachura diagonal bem clara |
| Header | altura ≈ 96px, borda inferior neutral-200; logo a 40px da linha da moldura; links a ≈ 60px do logo e ≈ 40px entre si, 15px; sino 24px; avatar 52px com anel branco e sombra leve |
| Selo | 38px de altura, padding horizontal 14px, borda primary-200, fundo primary-100 claro, texto 12px semibold, tracking largo, primary-600 |
| Título | Playfair 64/72, neutral-900, centralizado, 2 linhas; 28px abaixo do selo |
| Subtítulo | Inter 19/33, neutral-700, largura ≈ 440px; 32px abaixo do título |
| Botão | 226 × 60px, raio md, primary-500, texto 18px branco, seta à direita, sombra laranja suave; 36px abaixo do subtítulo |
| Busca | 746 × 84px, raio lg, borda neutral-200, fundo branco, sombra sm; ícone 26px; placeholder 20px neutral-500; tecla "⌘ K" em caixa 64 × 42 com borda e raio sm; 44px abaixo do botão |
| Divisória | linha neutral-200 de largura total da moldura, 54px abaixo da busca |
| All Courses | Playfair 28px; link 15px primary-500 com seta; 56px abaixo da divisória |
| Cards | 3 colunas, gap 16px, altura ≈ 372px, padding 26px, raio lg; ícone 72px; título 21px; descrição 14/24 neutral-700; divisória e metadados 11px com ícones 14px no rodapé |
| Nota final | linhas neutral-200 dos dois lados, estrela primary 22px, texto 17px neutral-700; 75px abaixo dos cards |
| Barras | dois grupos (esquerda e direita), alturas variadas até ≈ 190px, degradê laranja que some para cima |

## Arquivos que espero tocar

- `app/page.tsx` → removido; vira `app/(site)/page.tsx`.
- `app/(site)/layout.tsx` (novo): moldura + `SiteHeader`.
- `components/site/site-header.tsx` (novo): header.
- `components/site/search-bar.tsx` (novo, Server): o campo grande do hero com `next/form`.
- `components/site/search-shortcut.tsx` (novo, `"use client"`): atalho ⌘K / Ctrl+K.
- `components/site/footer-bars.tsx` (novo): decoração de barras.
- `components/ui/card.tsx`: `layout="stacked"` no `CourseCard` e prop `href` opcional.
- `components/ui/badge.tsx`: só se o selo do hero precisar de um tom novo (o mais provável é um elemento próprio na página).
- `lib/courses.ts` (novo): tipo `CourseSummary` e `getCourses()`.
- `public/courses/nextjs.svg`, `docker.svg`, `typescript.svg` (novos).

## Requisitos

- **Desktop (1024px):** igual à referência em layout, espaçamento, tipografia, cores e estados.
- **Responsivo:**
  - < 1024px: a moldura perde as faixas hachuradas e o gutter cai para 16px.
  - < 768px: a navegação do header fica escondida atrás de um layout mais compacto (logo + sino + avatar; links passam para uma linha abaixo do header), o título do hero cai para ≈ 40px, a busca para 60px de altura com a tecla "⌘ K" escondida, e a grade de cursos vai para 1 coluna (2 colunas entre 640px e 1024px).
  - Nada estoura horizontalmente em 375px.
- **Estados:** hover no botão, nos links do header, no "View all courses" (primary-600) e nos cards (sombra md); foco visível em tudo que é interativo; foco no campo de busca com borda primary-400.
- **Componentes:** só tokens do tema, sem hex solto (exceto dentro dos SVGs dos ícones de curso).
- **Acessibilidade:** `<header>`, `<main>`, `<nav>`, um único `<h1>`; "All Courses" é `<h2>`, títulos dos cards `<h3>`; campo de busca com `aria-label`; sino e avatar com `aria-label`; decoração `aria-hidden`; ícones de curso com `alt=""` (o título já nomeia o card).
- **Client components:** só o `SearchShortcut`.

## Segurança

- Sem segredos, variáveis de ambiente ou chamadas de rede em runtime. Os dados são estáticos no servidor. A única chamada externa é o download único dos SVGs do Devicon durante a implementação; leio cada arquivo antes de commitar para garantir que não há `<script>` nem referência externa.
- A busca só navega para `/search?q=...`; nenhum valor é renderizado como HTML.
- Nenhuma dependência nova.

## Critérios de aceite

1. `/` lado a lado com `design/vertex-home.png` em viewport de 1024px mostra o mesmo layout, espaçamento, fontes e cores.
2. Digitar no campo e apertar Enter navega para `/search?q=<termo>`.
3. ⌘K (macOS) ou Ctrl+K (Windows/Linux) foca o campo de busca de qualquer ponto da página.
4. Em 375px não há rolagem horizontal, e os cards ficam empilhados.
5. `/design-system` continua igual.
6. `tsc`, lint e build passam.

## Checks a rodar

- `npx tsc --noEmit`
- `npm run lint`
- `npm run build` (rota movida e layout novo)
- `npm run dev` e abrir `/`

## Teste manual

1. `npm run dev`
2. Abrir `http://localhost:3000/` com a janela em 1024px de largura e `design/vertex-home.png` ao lado.
3. Passar o mouse em "Explore Courses", nos links do header, em "View all courses" e nos cards.
4. Apertar Ctrl+K (ou ⌘K), digitar "caching" e Enter: a URL vira `/search?q=caching` (404 por enquanto).
5. Navegar com Tab pela página e conferir o foco visível.
6. DevTools em 768px e 375px: conferir a grade de 2 e de 1 coluna e a ausência de rolagem horizontal.
7. Abrir `/design-system` e confirmar que o `CourseCard` da vitrine não mudou.

## Atenção

- Os logos de Next.js, Docker e TypeScript são marcas dos respectivos donos. Aqui eles identificam o assunto do curso, que é o uso comum; mesmo assim, confira se isso atende à política de marca de cada um antes de publicar.
- O avatar é um placeholder até o Clerk entrar.
- `/courses`, `/courses/<slug>`, `/my-learning` e `/search` dão 404 até as tarefas correspondentes.
