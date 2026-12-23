# Prompt de implementação: autenticação com Clerk

## Objetivo

Conectar a Vertex à aplicação Clerk já escolhida no Dashboard (`app_3NndutoL5vrJNdAInG6EDJmzsSX`): SDK, chaves de desenvolvimento, `proxy.ts`, provider, telas de login/cadastro e controles de conta no header.

Fora do escopo: proteger rotas (nenhuma feature privada existe ainda), progresso do aluno, Organizations, webhooks e deploy de produção.

## Skills e documentação lidas

- `AGENTS.md`: seções 2, 3, 5, 7, 12 e 13.
- Skill `clerk-setup` e o guia de setup do Clerk colado pelo usuário.
- Docs do Clerk (Context7): quickstart do Next.js e guia do Core 3 sobre Cache Components.
- A ler antes de codar: o guia de `proxy` em `node_modules/next/dist/docs/`.

## Código inspecionado

- `package.json`: Next.js 16.5.3, React 19.3.1, npm; nenhuma biblioteca de autenticação. Node local 24.11.1.
- `next.config.ts`: `cacheComponents: true`, então leitura de sessão precisa de `<Suspense>`.
- `app/layout.tsx`: layout raiz sem providers.
- `app/(site)/layout.tsx` e `components/site/site-header.tsx`: header com avatar provisório, reservado para o Clerk.
- `components/ui/button.tsx`: `Button` e `buttonStyles`, reaproveitáveis.
- `design/vertex-home.png`: avatar de 52px com anel branco no header.
- `.gitignore`: ignora `.env*`, inclusive `.env.example`.
- Sem `components.json`: não usa shadcn/ui, logo não entra o tema shadcn.
- Clerk CLI: já autenticado; projeto ainda não vinculado.

## Decisões e suposições

1. **Plugin do Clerk:** não está instalado neste agente. Roda `npx -y plugins add clerk/skills --yes`, que instala skills e servidor MCP em todos os agentes de código detectados na máquina.
2. **Setup:** `npx -y clerk@latest init --app app_3NndutoL5vrJNdAInG6EDJmzsSX`. Nenhuma aplicação nova é criada.
3. **Revisão do que o `init` gerar:** conferir o diff e ajustar ao projeto, sem aceitar mudanças alheias ao Clerk.
4. **Navegação pública:** `clerkMiddleware()` sem rotas protegidas.
5. **Header sem login:** a referência só mostra o estado logado. Para o deslogado, uso "Sign in" (botão `text`) e "Sign up" (botão `primary`), do design system.
6. **Header logado:** `UserButton` com o tamanho, anel e sombra do avatar atual (40px no mobile, 52px no desktop).
7. **Suspense:** só em volta dos controles de conta, com um fallback do tamanho do avatar, para o resto da página continuar estático.
8. **Telas de auth:** uso as rotas `/sign-in` e `/sign-up` que o `init` criar, com `<Suspense>`. Se ele não criar, faço as duas com os componentes prontos do Clerk.

## Arquivos que espero tocar

- `package.json`, `package-lock.json`: `@clerk/nextjs`.
- `proxy.ts` (novo).
- `app/layout.tsx`: `ClerkProvider` dentro de `<body>`.
- `app/sign-in/[[...sign-in]]/page.tsx` e `app/sign-up/[[...sign-up]]/page.tsx` (novos).
- `components/site/site-header.tsx`: controles de conta.
- `.env.local`: escrito pelo CLI, nunca lido nem commitado.
- `.env.example` (novo): só nomes das variáveis, sem valores.
- `.gitignore`: exceção para `.env.example`; `.clerk/` ignorado, se existir.

## Requisitos

- Usar os componentes atuais do SDK (`Show`, `SignInButton`, `SignUpButton`, `UserButton`).
- O estado logado do header deve bater com a referência; responsivo até mobile.
- Nada mais na home muda.

## Segurança

- `CLERK_SECRET_KEY` fica só no servidor; só a chave publicável chega ao browser.
- Não ler nem imprimir arquivos de ambiente.
- Só chaves de desenvolvimento.
- Nenhum usuário de teste é criado sem autorização, pois a aplicação já existe.

## Critérios de aceite

- O projeto está vinculado à aplicação escolhida.
- Deslogado: o header mostra "Sign in" e "Sign up", e a home segue pública.
- Logado: o header mostra o avatar do usuário com menu e logout.
- O build passa com `cacheComponents: true`.

## Checks

- `npx tsc --noEmit`
- `npm run lint`
- `npm run build`
- `npx -y clerk@latest doctor`
- `npm run dev`, conferindo `/`, `/sign-in` e `/sign-up`.

## Teste manual

1. Rodar `npm run dev` e abrir `http://localhost:3000`.
2. Conferir "Sign in" e "Sign up" no header.
3. Criar uma conta em "Sign up".
4. Conferir o avatar no header.
5. Sair pelo menu do avatar e entrar de novo por "Sign in".
