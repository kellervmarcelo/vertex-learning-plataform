# Prompt de implementação: camada de dados do Sanity

## Objetivo

Completar a leitura de conteúdo do Sanity no Next.js: consultas para catálogo, curso, lição e instrutor, tipos gerados pelo TypeGen e funções prontas para as páginas usarem. Ligar a home a essa camada, no lugar dos dados provisórios de `lib/courses.ts`.

Fora do escopo: criar as páginas de catálogo, curso, lição e instrutor; renderizar Portable Text; progresso; busca; consultas ao tipo `video`; revalidação por webhook; mudanças no schema; conteúdo real.

## Pré-requisito

- `SANITY_API_READ_TOKEN` preenchido no `.env.local`. Hoje está ausente. Com a home ligada ao Sanity, o build e a própria home falham sem ele.

## Skills e documentação lidas

- `AGENTS.md`: seções 5, 7, 8, 11, 12 e 13.
- Skill `sanity-best-practices`: `references/typegen.md` e `references/groq.md`.
- Ajuda do CLI: `sanity typegen generate --help`.
- A ler antes de codar: os guias de `use cache`, `cacheLife` e `Image` em `node_modules/next/dist/docs/`, e a configuração atual de TypeGen e extração de schema em `sanity.cli.ts` (Context7).

## Código inspecionado

- `lib/sanity/`: `client.ts`, `fetch.ts`, `env.ts`, `image.ts` e `queries.ts`, este só com `COURSES_QUERY` e um tipo escrito à mão.
- `lib/courses.ts`: três cursos provisórios. O comentário do arquivo prevê trocar só o corpo de `getCourses()`.
- `app/(site)/page.tsx`: único lugar que usa `getCourses()`; ícone de 72px, nível, duração formatada e número de módulos.
- `design/vertex-home.png`: três cards em "All Courses", com o link "View all courses".
- `studio/sanity.cli.ts`: sem configuração de TypeGen.
- Dataset `production`: um curso de exemplo, com um módulo e duas lições.

## Decisões e suposições

1. **TypeGen:** configurado em `studio/sanity.cli.ts`, lendo as consultas de `lib/` e gravando `sanity.types.ts` na raiz. O arquivo gerado é commitado, para o app compilar sem o Studio; o `schema.json` intermediário é ignorado.
2. **Campos obrigatórios:** a extração do schema os trata como sempre presentes, já que o site lê só conteúdo publicado.
3. **Tipos escritos à mão saem:** `sanityFetch` passa a inferir o resultado a partir da consulta.
4. **A lição é buscada com o curso:** a consulta recebe o slug do curso e o da lição. Uma lição pode estar em mais de um curso, e só assim o número, o breadcrumb e a navegação ficam corretos.
5. **Numeração, lição anterior e próxima:** calculadas pela ordem dos módulos, em uma função pura, nunca gravadas no Sanity.
6. **Durações:** somadas na consulta, em segundos, e formatadas por uma função única ("18h 24m", "45m").
7. **Categoria:** vem junto com o curso. Não há consulta própria, porque não existe página de categoria no escopo.
8. **Não encontrado:** as funções devolvem `null`, e a página decide chamar `notFound()`.
9. **Home:** mostra até três cursos, com os populares primeiro e depois por título. O ícone do card é a `coverImage` recortada em quadrado.
10. **Efeito visível:** a home passa a mostrar só o que existe no Sanity, hoje um único card "Sample: Next.js Routing" em vez dos três do design. O layout não muda, e os outros cards voltam quando houver mais cursos publicados.

## Consultas e funções

| Função | Parâmetros | Retorna |
| --- | --- | --- |
| `getFeaturedCourses` | nenhum | até três cursos para a home |
| `getCourses` | nenhum | todos os cursos, para o catálogo |
| `getCourse` | slug do curso | curso completo: resultados de aprendizado, instrutor, categoria, módulos com lições e durações |
| `getLesson` | slug do curso, slug da lição | lição completa, com o curso, a estrutura dos módulos e o instrutor |
| `getInstructor` | slug do instrutor | perfil e cursos do instrutor |

Todas leem apenas os campos usados. Slugs entram como parâmetros da consulta, nunca concatenados no texto.

## Arquivos que espero tocar

- `studio/sanity.cli.ts`, `studio/package.json` (script `typegen`) e `studio/.gitignore` (`schema.json`).
- `sanity.types.ts` (novo, gerado).
- `lib/sanity/queries.ts` e `lib/sanity/fetch.ts`.
- `lib/sanity/content.ts` (novo): as funções da tabela, com `server-only`.
- `lib/course-outline.ts` (novo): numeração, lição anterior e próxima.
- `lib/format-duration.ts` (novo).
- `app/(site)/page.tsx`: nova origem dos dados.
- `lib/courses.ts` e `public/courses/*.svg`: removidos se nada mais os usar.

## Requisitos

- Nomes de consulta únicos, todas com `defineQuery`.
- Nenhuma consulta devolve `video`, `chapters` ou `chunks`.
- O layout da home continua igual ao design, no desktop e no mobile.
- Referência ausente ou duração zerada não quebra a página.

## Segurança

- As funções de leitura rodam só no servidor; o token não chega ao browser nem aparece em logs.
- Nenhuma escrita no Sanity: a etapa só lê conteúdo.
- A visibilidade do dataset não muda sem pedido do usuário. Hoje ele está público, e o AGENTS.md exige privado.

## Critérios de aceite

- As cinco funções devolvem os dados do curso de exemplo, com tipos gerados e sem `any`.
- As duas lições de exemplo recebem os números 1.1 e 1.2 e apontam uma para a outra.
- Slugs inexistentes devolvem `null`.
- A home mostra o curso do Sanity, com imagem, nível, duração e número de módulos corretos.
- Rodar o TypeGen de novo não gera diferença no `sanity.types.ts`.

## Checks

- Em `studio/`: `npm run typegen`, `npx tsc --noEmit`, `npx eslint .`, `npm run build`.
- Na raiz: `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- Leitura real das cinco funções por uma rota temporária, removida depois do teste.
- Casos de numeração e formatação de duração: primeira e última lição, troca de módulo, menos de uma hora e hora exata.
- Busca pelo valor do token em `.next/static`, sem imprimi-lo.

## Teste manual

1. Na raiz, rode `npm run dev` e abra `http://localhost:3000`.
2. Confira em "All Courses" o card "Sample: Next.js Routing": Beginner, 21m, 1 módulo.
3. Compare o layout com `design/vertex-home.png` e teste em largura de celular.
4. No Studio, altere o resumo do curso, publique e recarregue a home após alguns minutos: o texto novo aparece.
