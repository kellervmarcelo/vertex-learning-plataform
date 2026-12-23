# Prompt de implementação: modelo de conteúdo no Sanity e conexão com o Next.js

## Objetivo

Definir em `studio/` os tipos de conteúdo da Vertex, publicar o schema e criar um pequeno conjunto de conteúdo de exemplo, para o Studio não começar vazio. Em seguida, conectar o app Next.js ao Sanity com um cliente de leitura que roda só no servidor.

Fora do escopo: trocar os dados provisórios das páginas (`lib/courses.ts`) pelos do Sanity, renderizar Portable Text, TypeGen, Visual Editing, revalidação por webhook, registro de progresso, documento Sanity Context, ingestão de vídeos, deploy da aplicação Studio e busca.

## Skills e documentação lidas

- `AGENTS.md`: seções 5, 7, 8, 12 e 13.
- Guia "Quickstart: AI coding agents" do Sanity.
- Skill `sanity-best-practices`: `references/schema.md`.
- Skill `sanity-best-practices`: `references/nextjs.md`.
- Docs do `next-sanity` (Context7): uso com `cacheComponents`.
- A ler antes de codar: `references/portable-text.md`, `references/studio-structure.md`, `references/image.md` e os guias de `use cache`, `cacheLife` e imagens em `node_modules/next/dist/docs/`.

## Código inspecionado

- `studio/`: template `clean`, `sanity` ^7.1.0, TypeScript, `schemaTypes/index.ts` vazio; projeto `lhw9s3sn`, dataset `production`.
- O dataset está **público**; o AGENTS.md exige privado.
- `design/vertex-course.png` e `design/vertex-lesson.png`: campos visíveis na interface.
- `tsconfig.json` da raiz inclui `**/*.ts`, então o type check do app web também enxerga `studio/`. Hoje passa.
- `next.config.ts`: `cacheComponents: true`; sem configuração de imagens remotas.
- `.env.local` e `.env.example`: só as duas variáveis do Clerk (conferidos apenas os nomes).
- `package.json` da raiz: nenhum pacote do Sanity. O `next-sanity` 13.6.1 aceita Next 16, React 19.2.3+ e Sanity 7.

## Decisões e suposições

1. **Documentos:** `course`, `lesson`, `instructor`, `category`, `video`.
2. **Objetos:** `module`, `learningOutcome`, `resource`, `chapter`, `transcriptChunk`.
3. **Numeração** de módulos e lições: derivada da ordem, nunca armazenada.
4. **Lição sem curso pai:** o curso é obtido por referência reversa.
5. **`lesson.summary`:** acrescentado, porque o design mostra uma descrição curta abaixo do título.
6. **Duração:** inteiro em segundos (`durationSeconds`). As durações de módulo e curso são somadas na consulta.
7. **Ícone do learning outcome:** lista fechada de nomes, mapeada depois para `lucide-react`.
8. **Preço:** número em USD; 0 significa grátis.
9. **`video`:** somente leitura no Studio, pois quem escreve é a ingestão. Não há vídeos de exemplo, para não inventar transcrições nem timestamps.
10. **Workspaces:** `studio` entra no `exclude` do `tsconfig.json` e nos ignores do ESLint da raiz, para os dois workspaces ficarem independentes.
11. **Studio separado:** nada do Studio entra no Next.js; o app só lê conteúdo.
12. **Sem `defineLive`:** ele entrega um token ao browser, o que o AGENTS.md proíbe. A leitura usa `createClient` no servidor, com `use cache`.
13. **Atualização do conteúdo:** por tempo, com `cacheLife("minutes")`. Uma edição publicada pode levar alguns minutos para aparecer no site.
14. **Só conteúdo publicado:** `perspective: "published"`; rascunhos nunca chegam ao site.
15. **Dependências do `next-sanity`:** ele declara `sanity` e `styled-components` como peers, então o npm pode instalá-los também na raiz. Isso é aceito, desde que não entrem no bundle do browser.

## Conexão com o Next.js

- **Pacotes na raiz:** `next-sanity`, `@sanity/image-url` e `server-only`.
- **`lib/sanity/env.ts`:** lê e valida project ID, dataset e versão da API, com erro claro se faltar algum.
- **`lib/sanity/client.ts`:** importa `server-only`; cliente com o token de leitura e `perspective: "published"`.
- **`lib/sanity/fetch.ts`:** importa `server-only`; função única de leitura, com cache.
- **`lib/sanity/image.ts`:** monta URLs de imagem, sem token.
- **`lib/sanity/queries.ts`:** uma consulta inicial que lista cursos com instrutor e categoria.
- **`next.config.ts`:** libera imagens de `cdn.sanity.io`, restritas ao caminho deste projeto.

| Variável | Valor | Onde pode chegar |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `lhw9s3sn` | browser |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` | browser |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2026-12-23` | browser |
| `SANITY_API_READ_TOKEN` | criado pelo usuário, permissão Viewer | só servidor |

As três primeiras são acrescentadas ao `.env.local` sem alterar as existentes. O token é colado pelo próprio usuário.

## Ordem de execução

1. Schema, validação e deploy do schema.
2. Conteúdo de exemplo.
3. Visibilidade do dataset, se o usuário confirmar.
4. Pacotes, variáveis e cliente no Next.js.
5. Checks e teste da leitura.

## Campos

- **course:** title, slug, summary, coverImage (com alt), level (beginner, intermediate, advanced), price, popular, studentCount, learningOutcomes[], instructor (ref), category (ref), modules[].
- **module:** title, summary, lessons[] (refs).
- **lesson:** title, slug, summary, videoUrl, poster (com alt), durationSeconds, freePreview, studentCount, notes (Portable Text), keyPoints[], proTip, resources[].
- **resource:** type (documentation, guide, repository, article), title, description, url.
- **instructor:** name, slug, photo (com alt), expertise[], bio.
- **category:** title, slug, description.
- **video:** videoId, url, chapters[] `{ startSeconds, label }`, chunks[] `{ startSeconds, text }`.

## Arquivos que espero tocar

- `studio/schemaTypes/`: um arquivo por tipo e o `index.ts`.
- `studio/package.json` e lockfile: `@sanity/icons`, se não estiver disponível como dependência direta.
- `studio/seed/`: conteúdo de exemplo.
- `tsconfig.json` e `eslint.config.mjs` da raiz: exclusão de `studio`.
- `package.json` e `package-lock.json` da raiz: pacotes da conexão.
- `lib/sanity/`: `env.ts`, `client.ts`, `fetch.ts`, `image.ts` e `queries.ts` (novos).
- `next.config.ts`: imagens remotas.
- `.env.example`: nomes das quatro variáveis, com o token vazio. `.env.local`: só as três públicas.

## Requisitos

- `defineType`, `defineField` e `defineArrayMember` em tudo; ícones importados por subpath.
- Validação de obrigatórios, slugs, URLs http(s) e números não negativos.
- `videoUrl` aceita só YouTube, Vimeo e Bunny.
- Exemplo: 1 categoria, 1 instrutor, 1 curso com 1 módulo e 2 lições coerentes com o módulo.
- O exemplo é identificado como tal e não atribui conteúdo a pessoas reais.

## Segurança

- Tornar o dataset privado só com a confirmação explícita do usuário.
- Nenhum token em log, commit ou arquivo versionado; ele fica só no `.env.local`, que o git ignora.
- `SANITY_API_READ_TOKEN` nunca recebe o prefixo `NEXT_PUBLIC_`, e `server-only` faz o build falhar se um componente do browser importar o cliente.
- O token tem só permissão de leitura.
- O seed só cria documentos; não sobrescreve nem apaga os existentes.

## Critérios de aceite

- Os cinco tipos de documento aparecem no Studio e abrem sem erro.
- O curso de exemplo resolve instrutor, categoria, módulo e lições.
- O schema aparece publicado no projeto `lhw9s3sn`.
- O servidor Next.js lê o curso de exemplo com instrutor e categoria.
- O token não aparece nos arquivos enviados ao browser (`.next/static`).
- As páginas atuais continuam iguais.

## Checks

- Em `studio/`: `npx tsc --noEmit`, `npx eslint .`, `npx sanity schema validate`, `npm run build`, `npx sanity schema deploy`.
- Na raiz: `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- Leitura pelo Next.js: rota temporária que usa a função de leitura, removida depois do teste.
- Busca pelo valor do token em `.next/static`, sem imprimi-lo.

## Teste manual

1. Em `studio/`, rode `npm run dev` e abra `http://localhost:3333`.
2. Entre com a conta que tem acesso ao projeto Vertex.
3. Abra o curso de exemplo e confira módulo, lições, instrutor e categoria.
4. Crie uma lição sem título: a validação deve impedir a publicação.

## Pendências do usuário

- Confirmar se o dataset `production` deve passar a privado.
- Criar o token de leitura (Viewer) em https://www.sanity.io/manage/project/lhw9s3sn e colá-lo no `.env.local`. Sem ele, as etapas 1 e 2 seguem, mas o teste da leitura fica pendente.
