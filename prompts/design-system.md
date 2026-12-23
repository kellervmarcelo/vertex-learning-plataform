# Prompt de implementação: Design System da Vertex

## Objetivo

Implementar o Design System da referência `design/vertex-designsystem.png` como base de UI do projeto:

1. **Tokens** (cores, tipografia, escala de tipo, espaçamento, raios e sombras) no tema do Tailwind 4.
2. **Componentes reutilizáveis** que as próximas telas (home, curso, aula e busca) vão consumir.
3. **Uma página `/design-system`** que reproduz a prancha da imagem no desktop e serve de vitrine e teste visual dos componentes.

Fica fora do escopo: telas de produto, Sanity, Clerk, PostHog, busca e dados reais. Os textos dos cards e da navegação são os da imagem, fixos na vitrine.

## Skills e documentação lidas

- `AGENTS.md`: fluxo prompt → aprovação → implementação; seção 3 (reproduzir a referência sem redesenhar, responsivo até mobile); seção 5 (separação entre web e Studio); seção 13 (checks).
- `node_modules/next/dist/docs/app/getting-started/fonts.md` e `api-reference/components/font.md`: `next/font/google` com fontes variáveis e opção `variable` para expor como variável CSS.
- Docs do `lucide-react` via Context7: props `size`, `strokeWidth` e `color`, tipo `LucideIcon`. O `absoluteStrokeWidth` está deprecated e não será usado.
- Fonte do Tailwind 4.3.3 instalado: confirmei que os tokens `--text-*` aceitam `--line-height` e `--font-weight` como subchaves.
- As skills de Sanity não se aplicam a esta tarefa.

## Código inspecionado

- `package.json`: Next 16.5.3, React 19.3.1, Tailwind 4.3.3 via `@tailwindcss/turbopack`, sem biblioteca de UI.
- `next.config.ts`: `cacheComponents: true`, `partialPrefetching: true` e regra de CSS do Turbopack para o Tailwind.
- `app/layout.tsx`: carrega Geist e Geist Mono e usa `LayoutProps<"/">`.
- `app/globals.css`: tema padrão do template, com `@theme inline` e dark mode por `prefers-color-scheme`.
- `app/page.tsx`: página padrão do create-next-app.
- `tsconfig.json`: alias `@/*` → `./*`.
- Ainda não existem `components/`, `lib/` nem workspaces `web/` e `studio/`.

## Decisões e suposições

1. **Local dos arquivos:** o app Next continua na raiz, como está hoje. A divisão em workspaces `web/` e `studio/` (AGENTS.md, seção 5) fica para uma tarefa própria; mover `app/`, `components/` e `lib/` depois é mecânico.
2. **Tokens no CSS:** Tailwind 4 não usa `tailwind.config`. Os tokens entram em `app/globals.css` via `@theme`, gerando classes como `bg-primary-500`, `text-neutral-700`, `rounded-md`, `shadow-lg` e `text-heading-1`.
3. **Sem dark mode:** a referência só tem tema claro, então removo o bloco `prefers-color-scheme: dark` do template.
4. **Fontes:** `Playfair_Display` para displays e `Inter` para o resto, as duas variáveis via `next/font/google`. Elas são expostas como `--font-display` e `--font-sans`, e Geist sai.
5. **Ícones:** `lucide-react` (1.94.0, já instalado com `--save-exact`; ver "Atenção"). A especificação da imagem é grade de 24px, traço de 2px e pontas arredondadas, que é o padrão do Lucide. Para o "Filled Style", crio um wrapper `Icon` com `variant="outline" | "filled"`. No filled, os ícones sólidos simples (bell, bookmark, user, file-text, bar-chart) recebem `fill="currentColor"`. Play, clock e search ganham SVG próprio no mesmo grid, porque o preenchimento ingênuo apagaria o detalhe interno (triângulo, ponteiros).
6. **Tokens que a imagem não rotula:** a paleta não traz cor para alguns estados visíveis na prancha. Medi os pixels e aproximei para valores limpos:
   - `primary-600 #EA580C`: hover do botão primário e da barra de progresso (amostra ≈ `#E04F0C`).
   - `success-500 #16A34A`: ícone "Completed".
   - `info-50 #EEF2FF`, `info-200 #C7D2FE` e `info-600 #4F46E5`: badge "Lesson" (fundo lavanda, texto índigo).
   - `canvas #FCFAF9`: fundo quente da prancha, usado só na vitrine. O fundo padrão do app continua `neutral-50`.
7. **Componentes como Server Components:** nada na prancha exige estado no cliente. Hover e focus são feitos com CSS, o `Select` é um `<select>` nativo estilizado, e links usam `next/link`.
8. **Logo:** SVG inline do "V" laranja facetado ao lado do texto "Vertex" em Inter Semibold. É uma aproximação visual, porque não há arquivo vetorial do logo. Se existir um SVG oficial, troco.

## Tokens (valores exatos da imagem)

| Grupo | Token | Valor |
|---|---|---|
| Primary | 500 / 400 / 300 / 200 / 100 | `#F97316` / `#FB923C` / `#FDBA74` / `#FED7AA` / `#FFEEE5` |
| Neutral | 900 / 700 / 500 / 300 / 200 / 100 / 50 / white | `#0F172A` / `#334155` / `#64748B` / `#CBD5E1` / `#E2E8F0` / `#F1F5F9` / `#FAFAFC` / `#FFFFFF` |
| Tipo | display-1 / display-2 | Playfair Display Bold 48/56, 36/44 |
| Tipo | heading-1 / heading-2 / heading-3 | Inter Semibold 28/36, Semibold 22/30, Medium 18/26 |
| Tipo | body-lg / body / small | Inter Regular 16/24, 14/20, 12/16 |
| Espaçamento | base 4px | escala 4, 8, 12, 16, 24, 32, 40, 48, 64 (o padrão do Tailwind, `--spacing: 0.25rem`, já bate) |
| Raio | xs / sm / md / lg / xl / full | 4 / 8 / 12 / 16 / 24 px / círculo |
| Sombra | sm | `0 1px 2px 0 rgba(15,23,42,0.05)` |
| Sombra | md | `0 4px 12px -2px rgba(15,23,42,0.08)` |
| Sombra | lg | `0 12px 24px -4px rgba(15,23,42,0.10)` |
| Sombra | xl | `0 20px 40px -8px rgba(15,23,42,0.12)` |

## Componentes

Todos ficam em `components/ui/`, com re-export em `components/ui/index.ts`.

| Componente | API | Especificação da imagem |
|---|---|---|
| `Button` / `ButtonLink` | `variant: primary \| secondary \| tertiary \| text`, `size: md \| lg`, `icon?`, `disabled` | altura 44px, padding 0 12px (md) / 0 16px (lg), raio 12px, Inter Medium 14–16px. Estados default, hover e disabled por variante, como na prancha. O tertiary tem ícone externo à direita; o text tem play circular à direita. |
| `SearchInput` | props de `<input>` + `shortcut?` | ícone de busca à esquerda, placeholder "Search anything...", tecla "⌘ K" à direita |
| `Select` | props de `<select>` | chevron-down à direita |
| (campos) | — | altura 44px, raio 12px, borda 1px `#E2E8F0`, padding 0 16px, focus com borda `#FB923C` |
| `Badge` | `tone: video \| lesson \| popular` | caixa alta, espaçamento de letra largo, texto 12px semibold, raio xs, borda fina |
| `StatusIndicator` | `status: in-progress \| completed \| now-playing \| locked` | ícone de 16px + rótulo: anel laranja parcial, check verde, play laranja sólido, cadeado neutro |
| `ProgressBar` | `value` (0–100), `label?` | trilho claro, preenchimento primary, texto "35% complete" à direita, `role="progressbar"` com `aria-valuenow` |
| `Card` | base | fundo branco, borda neutral-200, raio lg, sombra sm |
| `CourseCard` | ícone, título, descrição, nível, duração, módulos | tile preto com "N", metadados com ícones bar-chart, clock e folder |
| `LessonCard` | `kind: video \| lesson`, badge, título, descrição, rodapé e ação | video: "Lesson 5.1 · 12:45" + "Watch from 12:45"; lesson: "Module 5" + "View lesson" |
| `ResourceCard` | tipo, tamanho, título, descrição, href | ícone de arquivo, "PDF · 1.2 MB" e ícone externo |
| `Logo` | `size?` | "V" laranja + "Vertex" |
| `NavLinks` | itens com `href` e `active` | ativo em primary-500, inativo em neutral-900 |
| `Breadcrumbs` | itens com `href` opcional | separador chevron-right; o último item é a página atual (`aria-current="page"`) |
| `Pagination` | `page`, `totalPages`, `hrefFor(page)` | setas, números, reticências; página atual com borda primary e fundo primary-100 |
| `Icon` | `icon`, `variant`, `size` | ver decisão 5 |

## Arquivos que espero tocar

- `app/globals.css`: substituir o tema do template pelos tokens.
- `app/layout.tsx`: trocar as fontes e atualizar o metadata para "Vertex".
- `app/design-system/page.tsx` (novo): a vitrine.
- `components/ui/*.tsx` e `components/ui/index.ts` (novos).
- `lib/cn.ts` (novo): junta classes condicionais, sem dependência extra.
- `package.json` e `package-lock.json`: `lucide-react` (já alterados).
- `app/page.tsx` não muda nesta tarefa.

## Requisitos

- **Desktop:** a vitrine reproduz a prancha com as mesmas seções numeradas 01–14, na mesma ordem, agrupamento, espaçamento, tipografia e cores. Largura máxima de 1536px: a prancha de 1024px está reduzida a ≈ 2/3 (botões de 44px aparecem com ≈ 29px), então 1024 ÷ 2/3 ≈ 1536. As colunas de cada linha seguem as proporções medidas na imagem (por exemplo, 31/44/25 em ícones, botões e campos).
- **Responsivo:** em telas menores, as linhas de painéis empilham. Swatches, escala de espaçamento, tabela de tipo e grade de botões quebram ou rolam horizontalmente sem estourar a página em 375px.
- **Consistência:** os componentes usam só tokens, sem hex solto, exceto dentro do próprio `@theme`.
- **Acessibilidade:** botões e links focáveis com foco visível; `aria-current` em breadcrumb e paginação; `aria-label` nos controles só com ícone (setas da paginação, ícone externo); ícones decorativos com `aria-hidden`; `<select>` e `<input>` com rótulo acessível.
- Nenhum client component, a menos que surja uma necessidade real (vou justificar se acontecer).

## Segurança

- Não há segredos, variáveis de ambiente nem chamadas de rede: a página é estática.
- As fontes são self-hosted pelo `next/font`, então o navegador não faz requisições ao Google.
- A única dependência nova é `lucide-react` (ISC, sem dependências de runtime além do React).

## Critérios de aceite

1. Abrir `/design-system` lado a lado com a imagem mostra as seções 01–14 equivalentes em layout, cores, fontes e estados.
2. Hover nos botões muda conforme a linha "Hover" da prancha; disabled não reage e não é clicável.
3. Focar o input ou o select mostra a borda `#FB923C`.
4. Em 375px de largura, nada estoura horizontalmente a página.
5. `tsc`, lint e build passam sem erros.

## Checks a rodar

- `npx tsc --noEmit`
- `npm run lint`
- `npm run build` (há rota nova e mudança no layout)
- `npm run dev` e abrir a página

## Teste manual

1. `npm run dev`
2. Abrir `http://localhost:3000/design-system` com `design/vertex-designsystem.png` ao lado.
3. Passar o mouse nos quatro botões da linha "Default" e comparar com a linha "Hover".
4. Navegar com Tab: ver o foco em botões, input, select, links de navegação, breadcrumb e paginação.
5. No DevTools, modo responsivo em 375px: rolar a página inteira e confirmar que não há rolagem horizontal da página.

## Atenção

- Instalei `lucide-react@1.94.0` antes de ler o novo `AGENTS.md`, ou seja, antes da aprovação. Se preferir outra solução de ícones, eu desinstalo.
- Os tokens derivados (decisão 6) não estão rotulados na imagem; confirme ou me passe os valores oficiais.
