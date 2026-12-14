# DevPortal

Projeto individual de Romualdo Borges dos Santos da Silva para a Prova Substitutiva
da Fase 2 da Pós-Tech FIAP em Engenharia de Front-end.

O DevPortal demonstra como integrar três aplicações React em um portal com
navegação e tema comuns. Cada módulo também pode ser executado separadamente.
Os dados são simulados e ficam em memória.

## Execução local

Use **Node.js 22.22.2 ou superior na linha 22** e npm 10 ou superior.
Essa é a versão mínima da linha 22 aceita pelo jsdom do `package-lock.json`.
O jsdom também admite Node.js 24 a partir de 24.15.0 e versões a partir de 26.0.0.

Com o Git instalado, clone o repositório e execute os comandos na raiz do monorepo.

```bash
git clone https://github.com/RomualdoBorges/devportal.git
cd devportal
npm ci
npm run dev:all
```

Abra [o portal](http://localhost:3000). O script `dev:all` usa Concurrently
para iniciar os quatro servidores no mesmo terminal.

### Execução por aplicação

Para iniciar apenas as aplicações desejadas, execute cada comando em um terminal
separado. O Host precisa do servidor do respectivo Remote ao abrir uma rota federada.

| Aplicação | Comando                                    | Endereço                                       |
| --------- | ------------------------------------------ | ---------------------------------------------- |
| Host      | `npm run dev --workspace=host`             | [Início](http://localhost:3000)                |
| Users     | `npm run dev --workspace=remote-users`     | [Usuários](http://localhost:3001/usuarios)     |
| Dashboard | `npm run dev --workspace=remote-dashboard` | [Dashboard](http://localhost:3002/dashboard)   |
| Reports   | `npm run dev --workspace=remote-reports`   | [Relatórios](http://localhost:3003/relatorios) |

## Funcionalidades e rotas

| Rota no Host     | Funcionalidade                                                                  |
| ---------------- | ------------------------------------------------------------------------------- |
| `/`              | Página inicial com atalhos e menu lateral responsivo                            |
| `/usuarios`      | Indicadores, pesquisa por nome ou e-mail, filtro por status e paginação         |
| `/usuarios/novo` | Cadastro com validação de nome, formato e duplicidade de e-mail                 |
| `/usuarios/:id`  | Detalhes do usuário ou aviso de registro inexistente                            |
| `/dashboard`     | Totais, taxa de atividade, distribuição e comparação por status                 |
| `/relatorios`    | Pesquisa, filtros por status e período, indicadores, paginação e exportação CSV |

Após o cadastro, o módulo retorna à listagem e exibe uma confirmação.
Em Relatórios, o CSV inclui todos os registros que atendem aos filtros,
inclusive os das outras páginas.

## Arquitetura

```mermaid
flowchart TD
    U[Navegador] --> H[Host - 3000]

    H -->|Module Federation| RU[Remote Users - 3001]
    H -->|Module Federation| RD[Remote Dashboard - 3002]
    H -->|Module Federation| RR[Remote Reports - 3003]

    H --> UI[Design System]
    RU --> UI
    RD --> UI
    RR --> UI

    RU --> M[Mocks compartilhados]
    RD --> M
    RR --> M
```

O monorepo usa npm Workspaces. As aplicações ficam em `apps/` e os pacotes
locais ficam em `packages/`. O Host monta o layout e delega as rotas internas
aos componentes que os Remotes expõem via Module Federation.

| Aplicação                                    | Importação no Host                 | Rota delegada   |
| -------------------------------------------- | ---------------------------------- | --------------- |
| [Users](apps/remote-users/README.md)         | `remote_users/UsersRoutes`         | `/usuarios/*`   |
| [Dashboard](apps/remote-dashboard/README.md) | `remote_dashboard/DashboardRoutes` | `/dashboard/*`  |
| [Reports](apps/remote-reports/README.md)     | `remote_reports/ReportsRoutes`     | `/relatorios/*` |

### Decisões técnicas e benefícios

- **Carregamento sob demanda.** Cada Remote publica um `remoteEntry.js`.
  O Host usa `React.lazy` para importar o módulo ao acessar a rota e
  `Suspense` para exibir o indicador de carregamento enquanto aguarda.
- **Roteamento.** No portal, os módulos usam o `BrowserRouter` do Host.
  Na execução independente, cada `main.tsx` cria um roteador com o
  `basename` do módulo. Os dois modos reutilizam as mesmas rotas internas.
- **Dependências compartilhadas.** React, React DOM, React Router, Material UI
  e Emotion são configurados como singletons para que os módulos possam
  utilizar os contextos de navegação e tema fornecidos pelo Host.
- **Build por aplicação.** Cada workspace de aplicação gera seu próprio
  diretório `dist`. Isso permite testar e reconstruir um módulo isoladamente.

Os contratos de importação são declarados manualmente em
[`remotes.d.ts`](apps/host/src/types/remotes.d.ts). Mudanças nos nomes ou nas
exportações dos Remotes exigem conferir as declarações e a integração no navegador.

### Dados e estado

O pacote `@devportal/mocks` fornece cópias da base inicial com oito usuários,
seis ativos e dois inativos. A taxa inicial de atividade é de 75%.

Em Users, o `UsersProvider` envolve as rotas de listagem, cadastro e detalhes.
O `useReducer` aplica a inclusão de usuários e o `useContext` dá acesso à lista
e à função de cadastro. O `useCallback` mantém a referência dessa função.
O `useMemo` memoriza o valor do contexto e os resultados de filtragem na listagem.
Formulários, filtros e paginação usam estado local com `useState`.

O cadastro permanece disponível enquanto o provedor estiver montado.
Sair de Users para outro módulo ou recarregar a página restaura a base inicial
na próxima montagem. Dashboard e Reports continuam usando suas próprias cópias.
O projeto não possui backend, persistência ou sincronização entre módulos.

### Design System

As aplicações importam `DevPortalThemeProvider` e `Logo` de `@devportal/ui`.
O provedor aplica o tema do Material UI, os estilos de base e a fonte Roboto
com o subconjunto Latin distribuído localmente pelo Fontsource.

A biblioteca também exporta `Button`, `Card`, `Input`, `Badge` e `Table`.
Esses cinco componentes possuem testes próprios e estão disponíveis para uso futuro.
As telas atuais utilizam diretamente os componentes do Material UI.

## Tecnologias

| Área                            | Ferramentas                                             |
| ------------------------------- | ------------------------------------------------------- |
| Interface e navegação           | React 19, TypeScript, React Router 7                    |
| Componentes, estilos e gráficos | Material UI, Emotion, Fontsource, MUI X Charts          |
| Desenvolvimento e integração    | Vite 8, Module Federation, npm Workspaces, Concurrently |
| Testes e análise estática       | Vitest, React Testing Library, jsdom, Oxlint            |
| Implantação local               | Docker, Docker Compose, Nginx                           |
| Versionamento                   | Git e GitHub                                            |

## Build

O build verifica os tipos com TypeScript e gera os arquivos estáticos com Vite.
Para compilar as quatro aplicações, execute `npm run build`.

Para compilar uma aplicação específica, escolha o comando correspondente.

```bash
npm run build --workspace=host
npm run build --workspace=remote-users
npm run build --workspace=remote-dashboard
npm run build --workspace=remote-reports
```

## Execução com Docker

Com Docker e Docker Compose instalados, encerre os servidores locais para
liberar as portas 3000 a 3003. Execute na raiz do repositório.

```bash
docker compose up -d --build
docker compose ps
```

Acesse [o Host](http://localhost:3000). Para encerrar, execute `docker compose down`.

Cada imagem usa Node.js para compilar uma aplicação e Nginx para servir os
arquivos estáticos e atender acessos diretos às rotas internas. O navegador
carrega os Remotes pelos endereços públicos definidos durante o build.

O [guia de Docker](docs/DOCKER.md) detalha a configuração dos endereços,
os health checks, os logs e a reconstrução individual das imagens.

## Testes e qualidade

Execute os comandos na raiz para validar os workspaces com os scripts correspondentes.

```bash
npm run test
npm run lint --workspaces --if-present
npm run build
npm audit
```

Para executar uma suíte individualmente, escolha o workspace desejado.

```bash
npm run test --workspace=remote-users
npm run test --workspace=remote-dashboard
npm run test --workspace=remote-reports
npm run test --workspace=@devportal/ui
npm run test --workspace=@devportal/mocks
```

O Host não possui suíte própria. Para conferir a integração, abra cada módulo
pelo menu do portal e compare com a execução independente. Em Users, cadastre
um usuário e pesquise pelo e-mail. Em Reports, filtre os registros e confira
se o CSV inclui também os resultados fora da página visível.

### Resultados das validações

Validações realizadas em 14/12/2026:

- 176 testes automatizados aprovados em 25 arquivos.
- Build das quatro aplicações concluído.
- Lint sem erros ou avisos.
- Nenhuma vulnerabilidade identificada pelo `npm audit`.
- Quatro containers Docker reconstruídos e saudáveis.

Ambiente utilizado: Node.js 22.22.3 e npm 10.9.8.
