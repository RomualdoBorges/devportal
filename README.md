# DevPortal

Portal corporativo desenvolvido com arquitetura de microfrontends,
utilizando React, TypeScript, Vite e Module Federation.

Projeto acadêmico da Pós-Tech FIAP — Engenharia de Front-end,
Prova Substitutiva da Fase 2.

## Sobre o projeto

O DevPortal demonstra a integração de aplicações independentes
em um único portal corporativo.

A solução é composta por uma aplicação principal (Host) e três
microfrontends (Remotes), responsáveis pelos módulos de usuários,
dashboard e relatórios.

Cada módulo possui componentes, rotas, configurações e processos
de build próprios, permitindo desenvolvimento e execução independentes.

O projeto utiliza dados simulados, sem necessidade de backend.

## Funcionalidades

### Host

- Página inicial do portal.
- Navegação centralizada.
- Menu lateral responsivo.
- Carregamento dinâmico dos microfrontends.
- Identidade visual compartilhada.

### Remote Users

- Listagem de usuários.
- Indicadores de usuários ativos e inativos.
- Pesquisa por nome ou e-mail.
- Filtro por status.
- Paginação.
- Cadastro simulado de usuários.
- Validação de formulário.
- Validação de e-mails duplicados.
- Visualização dos detalhes de usuários.
- Notificação de cadastro realizado.
- Tratamento de usuários não encontrados.

### Remote Dashboard

- Indicadores de usuários cadastrados.
- Total de usuários ativos e inativos.
- Taxa de atividade.
- Gráfico de distribuição de usuários por status.

### Remote Reports

- Relatório de usuários.
- Indicadores consolidados.
- Pesquisa e filtros.
- Paginação.
- Exportação dos registros filtrados em CSV.

## Tecnologias utilizadas

| Tecnologia | Finalidade |
| --- | --- |
| React 19 | Construção das interfaces |
| TypeScript | Tipagem estática |
| Vite 8 | Desenvolvimento e build |
| Module Federation | Integração dinâmica dos microfrontends |
| React Router 7 | Roteamento e navegação |
| Material UI | Componentes e identidade visual |
| MUI X Charts | Visualização de indicadores |
| Emotion | Estilização dos componentes |
| Fontsource | Disponibilização local da fonte Roboto |
| Context API | Compartilhamento de estado |
| Vitest | Testes automatizados |
| React Testing Library | Testes de comportamento |
| jsdom | Ambiente simulado de navegador |
| Oxlint | Análise estática do código |
| npm Workspaces | Gerenciamento do monorepo |
| Concurrently | Execução simultânea das aplicações |
| Docker | Conteinerização |
| Docker Compose | Orquestração local dos serviços |
| Nginx | Servidor HTTP de produção |
| Git e GitHub | Versionamento e colaboração |

## Arquitetura da solução

O DevPortal utiliza uma arquitetura de microfrontends baseada
em Module Federation.

O Host é responsável pela composição da interface e pela
navegação principal. Os Remotes são responsáveis pelas
funcionalidades de seus respectivos domínios.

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

Os pacotes compartilhados são utilizados pelas aplicações
por meio dos npm Workspaces.

Cada aplicação pode ser compilada e executada individualmente.

### Estrutura do monorepo

```text
devportal/
├── apps/
│   ├── host/
│   ├── remote-users/
│   ├── remote-dashboard/
│   └── remote-reports/
├── packages/
│   ├── ui/
│   └── mocks/
├── docker/
│   └── nginx/
├── Dockerfile
├── package.json
├── package-lock.json
└── README.md
```

### Responsabilidades das aplicações

| Aplicação | Responsabilidade | Porta |
| --- | --- | --- |
| Host | Composição e navegação principal | 3000 |
| Remote Users | Gerenciamento de usuários | 3001 |
| Remote Dashboard | Indicadores e gráficos | 3002 |
| Remote Reports | Relatórios e exportação | 3003 |

### Pacotes compartilhados

| Pacote | Responsabilidade |
| --- | --- |
| @devportal/ui | Tema, identidade visual e componentes reutilizáveis |
| @devportal/mocks | Base inicial de dados simulados |

## Module Federation

O Module Federation permite que o Host carregue módulos
disponibilizados pelos Remotes em tempo de execução.

Cada Remote disponibiliza seu próprio arquivo remoteEntry.js.

| Remote | Módulo exposto |
| --- | --- |
| Users | UsersRoutes |
| Dashboard | DashboardRoutes |
| Reports | ReportsRoutes |

Os módulos são consumidos dinamicamente pelo Host.

A integração utiliza React.lazy e Suspense para realizar
o carregamento sob demanda.

Exemplo:

```tsx
const UsersRoutes = lazy(
  () => import("remote_users/UsersRoutes")
);
```

As dependências essenciais, incluindo React, React DOM,
React Router, Material UI e Emotion, são configuradas
para compartilhamento entre as aplicações.

O compartilhamento como singleton contribui para a
compatibilidade dos contextos utilizados durante a integração.

## Roteamento

O Host utiliza React Router para gerenciar a navegação principal.

Cada Remote mantém suas próprias rotas internas.

### Rotas integradas ao Host

| Rota | Funcionalidade |
| --- | --- |
| / | Página inicial |
| /dashboard | Dashboard |
| /usuarios | Listagem de usuários |
| /usuarios/novo | Cadastro de usuário |
| /usuarios/:id | Detalhes do usuário |
| /relatorios | Relatórios |

Os Remotes também possuem pontos de entrada independentes,
permitindo sua execução sem o Host.

Quando integrados, reutilizam o contexto de navegação do Host,
evitando a criação de roteadores aninhados desnecessários.

## Gerenciamento de estado

O Remote Users utiliza Context API e hooks do React para
centralizar e atualizar os dados dos usuários.

### useReducer

Centraliza as alterações de estado e permite adicionar usuários
sem modificar diretamente o estado anterior.

### useContext

Disponibiliza o estado compartilhado para os componentes
e páginas do Remote Users.

### useMemo

Memoriza resultados derivados do estado, como a filtragem
de usuários, evitando cálculos desnecessários.

### useCallback

Mantém referências estáveis de funções, como a função
responsável pelo cadastro de usuários.

### useState

Gerencia estados locais, incluindo formulários, filtros,
paginação e interações da interface.

A combinação desses recursos permite implementar o
gerenciamento de estado sem adicionar bibliotecas externas
desnecessárias ao escopo do projeto.

## Dados simulados

Os microfrontends utilizam uma base inicial compartilhada
por meio do pacote @devportal/mocks.

A base contém oito usuários fictícios:

- Seis usuários ativos.
- Dois usuários inativos.
- Taxa inicial de atividade de 75%.

Cada aplicação recebe sua própria cópia dos dados,
preservando a autonomia dos módulos.

O cadastro realizado no Remote Users atualiza seu estado
em memória durante a sessão do módulo.

Não existe backend, banco de dados ou sincronização em
tempo real entre os microfrontends.

Os dados cadastrados não são persistidos após a atualização
da página ou desmontagem do provedor de estado.

## Design System

O pacote @devportal/ui centraliza a identidade visual
das aplicações.

Entre os recursos compartilhados estão:

- Tema do Material UI.
- Paleta de cores.
- Tipografia.
- Espaçamentos.
- Estilos globais.
- Logotipo.
- Botões.
- Cards.
- Inputs.
- Badges.
- Tabelas.

A fonte Roboto é disponibilizada localmente por meio
do Fontsource, utilizando o conjunto de caracteres Latin.

A otimização reduziu de 80 para 10 a quantidade de arquivos
de fontes gerados por aplicação, uma redução de 87,5%.

## Pré-requisitos

Para execução local:

- Node.js 22.
- npm 10 ou superior.
- Git.

Para execução conteinerizada:

- Docker.
- Docker Compose.

## Instalação

Clone o repositório:

```bash
git clone https://github.com/RomualdoBorges/devportal.git
cd devportal
```

Instale as dependências:

```bash
npm ci
```

O npm Workspaces gerencia as dependências das aplicações
e dos pacotes compartilhados.

## Execução em desenvolvimento

Para iniciar todas as aplicações simultaneamente:

```bash
npm run dev:all
```

Acesse o portal:

http://localhost:3000

### Execução individual

Cada aplicação pode ser iniciada separadamente.

Host:

```bash
npm run dev --workspace=host
```

Remote Users:

```bash
npm run dev --workspace=remote-users
```

Remote Dashboard:

```bash
npm run dev --workspace=remote-dashboard
```

Remote Reports:

```bash
npm run dev --workspace=remote-reports
```

Para utilizar o Host com todos os módulos disponíveis,
os respectivos Remotes devem estar em execução.

### Endereços independentes

| Aplicação | Endereço |
| --- | --- |
| Host | http://localhost:3000 |
| Users | http://localhost:3001/usuarios |
| Dashboard | http://localhost:3002/dashboard |
| Reports | http://localhost:3003/relatorios |

## Build de produção

Para gerar o build de todas as aplicações:

```bash
npm run build
```

Para gerar builds independentes:

```bash
npm run build --workspace=host
npm run build --workspace=remote-users
npm run build --workspace=remote-dashboard
npm run build --workspace=remote-reports
```

Os builds utilizam TypeScript para verificação de tipos
e Vite para geração dos arquivos de produção.

Cada aplicação possui seu próprio diretório dist.

## Execução com Docker

O projeto utiliza Docker e Docker Compose para simular
um ambiente de produção.

As imagens utilizam uma estratégia de build em múltiplos
estágios:

1. Node.js para instalação das dependências e compilação.
2. Nginx para disponibilização dos arquivos estáticos.

Cada aplicação possui sua própria imagem e container.

### Iniciar o ambiente

Encerre os servidores de desenvolvimento antes de iniciar
o Docker, pois ambos utilizam as mesmas portas.

Na raiz do projeto:

```bash
docker compose up -d --build
```

Verifique os containers:

```bash
docker compose ps
```

Acesse:

http://localhost:3000

### Arquitetura Docker

```mermaid
flowchart TD
    B[Navegador]

    subgraph Docker Compose
        H[Host - Nginx]
        U[Users - Nginx]
        D[Dashboard - Nginx]
        R[Reports - Nginx]
    end

    B -->|3000| H
    B -->|3001| U
    B -->|3002| D
    B -->|3003| R
```

Os containers disponibilizam as aplicações individualmente.

O Nginx é configurado para atender as rotas da SPA,
permitindo acessar diretamente as páginas internas.

### Health checks

Cada aplicação disponibiliza o endpoint /health.

```bash
for port in 3000 3001 3002 3003
do
  echo "Porta $port:"
  curl -fsS "http://localhost:$port/health"
  echo
done
```

O resultado esperado é healthy para os quatro serviços.

### Verificação do Module Federation

```bash
for port in 3001 3002 3003
do
  curl -s -o /dev/null \
    -w "Remote $port: HTTP %{http_code}\n" \
    "http://localhost:$port/remoteEntry.js"
done
```

O resultado esperado é HTTP 200 para os três Remotes.

### Build individual com Docker

```bash
docker compose build host
docker compose build remote-users
docker compose build remote-dashboard
docker compose build remote-reports
```

### Visualizar logs

```bash
docker compose logs -f
```

### Encerrar o ambiente

```bash
docker compose down
```

## Testes automatizados

O projeto utiliza Vitest e React Testing Library
para validar componentes, regras de negócio,
gerenciamento de estado e interações.

### Executar todos os testes

```bash
npm run test
```

### Executar testes individualmente

```bash
npm run test --workspace=remote-users
npm run test --workspace=remote-dashboard
npm run test --workspace=remote-reports
npm run test --workspace=@devportal/ui
npm run test --workspace=@devportal/mocks
```

### Resultado da validação final

| Módulo | Arquivos de teste | Testes aprovados |
| --- | ---: | ---: |
| Remote Users | 14 | 110 |
| Remote Dashboard | 2 | 9 |
| Remote Reports | 2 | 25 |
| Design System | 6 | 23 |
| Mocks compartilhados | 1 | 9 |
| Total | 25 | 176 |

Todos os 176 testes foram aprovados na última validação.

Entre os cenários testados estão:

- Cadastro e validação de usuários.
- Gerenciamento de estado e imutabilidade.
- Pesquisa, filtros e paginação.
- Navegação e detalhes de usuários.
- Indicadores do dashboard.
- Relatórios e exportação CSV.
- Componentes do Design System.
- Consistência e isolamento dos dados simulados.

## Qualidade de código

### Análise estática

```bash
npm run lint --workspaces --if-present
```

### Auditoria de dependências

```bash
npm audit
```

### Validação completa

```bash
npm run test && \
npm run lint --workspaces --if-present && \
npm run build && \
npm audit
```

Na última validação:

- 176 testes aprovados.
- 25 arquivos de teste aprovados.
- Quatro builds de produção concluídos.
- Nenhum erro ou aviso de lint nas aplicações.
- Nenhuma vulnerabilidade identificada pelo npm audit.
- Quatro containers saudáveis.
- Três arquivos remoteEntry.js disponíveis com HTTP 200.
- Integração e execução independente validadas no navegador.

## Decisões técnicas

### Microfrontends com Module Federation

A arquitetura foi escolhida para permitir que diferentes
equipes desenvolvam módulos funcionais independentes,
integrados em um portal corporativo.

O Module Federation permite consumir funcionalidades
remotas em tempo de execução, sem incorporar diretamente
todo o código-fonte dos Remotes ao Host.

### Monorepo

O npm Workspaces facilita o gerenciamento das aplicações
e dos pacotes compartilhados em um único repositório.

Cada aplicação mantém suas próprias configurações,
dependências declaradas e scripts de execução.

### Carregamento sob demanda

React.lazy e Suspense permitem carregar os módulos
remotos conforme a necessidade de navegação.

Essa estratégia contribui para evitar o carregamento
antecipado de funcionalidades que ainda não foram acessadas.

### Gerenciamento de estado nativo

Context API e useReducer foram escolhidos por atenderem
às necessidades de gerenciamento de estado do projeto,
sem introduzir complexidade adicional.

### Design System compartilhado

A centralização do tema e dos componentes promove
consistência visual, reutilização e manutenção simplificada.

### Mocks compartilhados

A base inicial compartilhada garante consistência
dos dados demonstrados nos diferentes módulos.

Cada Remote mantém autonomia sobre seu estado local.

### Docker e Nginx

A conteinerização permite reproduzir um ambiente
de produção local e executar cada microfrontend
como um serviço independente.

O Nginx disponibiliza os arquivos estáticos gerados
pelos builds de produção.

## Benefícios da arquitetura adotada

- Separação de responsabilidades por domínio.
- Autonomia de desenvolvimento dos módulos.
- Builds independentes.
- Possibilidade de publicação independente.
- Evolução incremental das funcionalidades.
- Reutilização de componentes e dependências.
- Consistência visual entre aplicações.
- Carregamento dinâmico de funcionalidades.
- Facilidade de manutenção.
- Possibilidade de distribuição do trabalho entre squads.

A arquitetura também apresenta desafios, como a
necessidade de controlar versões de dependências
compartilhadas, contratos de integração e disponibilidade
dos módulos remotos.

## Atendimento aos requisitos da FIAP

| Requisito | Implementação |
| --- | --- |
| Host principal | Aplicação Host |
| Pelo menos um Remote | Três Remotes |
| Module Federation | Integração dinâmica |
| Rotas isoladas | React Router |
| Componentização desacoplada | Aplicações e pacotes independentes |
| Hooks avançados | useCallback, useMemo, useReducer e useContext |
| Gerenciamento de estado | Context API e Reducer |
| Lazy loading | React.lazy e Suspense |
| Padronização visual | Material UI e Design System |
| Dados mockados | Pacote de mocks compartilhados |
| Build independente | Scripts por workspace |
| Execução simultânea | Concurrently e Docker Compose |
| Deploy simulado | Docker e Nginx |
| Documentação | README |

## Limitações e melhorias futuras

O DevPortal possui escopo acadêmico e utiliza dados
simulados, sem backend ou persistência.

As alterações realizadas no estado de um microfrontend
não são sincronizadas automaticamente com os demais.

A publicação em uma infraestrutura cloud real não faz
parte da implementação atual. O ambiente de produção
é simulado localmente com Docker e Nginx.

Possíveis evoluções:

- Integração com APIs reais.
- Autenticação e autorização.
- Persistência de dados.
- Comunicação de eventos entre microfrontends.
- Testes E2E com Playwright.
- Pipeline de CI/CD.
- Publicação em infraestrutura cloud.

## Versionamento

O desenvolvimento utiliza Git, GitHub, branches
e Pull Requests.

- main: versão estável.
- develop: integração das funcionalidades.
- feat/*: novas funcionalidades.
- fix/*: correções.
- refactor/*: refatorações.
- docs/*: documentação.

Os commits seguem o padrão Conventional Commits,
com descrições em português.

## Autor

Romualdo Borges dos Santos da Silva

Pós-Tech FIAP — Engenharia de Front-end

Fase 2 — Prova Substitutiva

GitHub: https://github.com/RomualdoBorges

## Finalidade

Projeto desenvolvido para fins acadêmicos e de aprendizado.
