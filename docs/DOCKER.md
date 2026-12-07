# Execução do DevPortal com Docker

## Visão geral

O DevPortal utiliza Docker e Docker Compose para simular
um ambiente de produção baseado em microfrontends.

Cada aplicação possui sua própria imagem Docker e é
executada em um container independente, utilizando
Nginx para disponibilizar os arquivos estáticos
gerados pelo Vite.

## Tecnologias

| Tecnologia        | Finalidade                         |
| ----------------- | ---------------------------------- |
| Docker            | Empacotamento das aplicações       |
| Docker Compose    | Orquestração dos containers        |
| Node.js 22        | Instalação de dependências e build |
| Nginx Alpine      | Servidor HTTP de produção          |
| Module Federation | Integração dos microfrontends      |
| Vite              | Geração dos arquivos de produção   |

## Arquitetura

```text
DevPortal
│
├── Docker Compose
│   ├── Host             :3000
│   ├── Remote Users     :3001
│   ├── Remote Dashboard :3002
│   └── Remote Reports   :3003
│
└── devportal-network
    └── Rede Docker do tipo bridge
```

Cada aplicação é compilada individualmente e
disponibilizada por sua própria instância do Nginx.

O navegador realiza o carregamento dos módulos
federados por meio dos arquivos remoteEntry.js.

## Pré-requisitos

- Docker.
- Docker Compose.
- Git.
- Portas 3000, 3001, 3002 e 3003 disponíveis.

Não é necessário instalar Node.js ou npm na máquina
para executar o projeto exclusivamente pelo Docker.

## Construção das imagens

Na raiz do projeto, execute:

```bash
docker compose build
```

Serão construídas quatro imagens:

- devportal/host:local
- devportal/remote-users:local
- devportal/remote-dashboard:local
- devportal/remote-reports:local

## Inicialização das aplicações

Para construir as imagens e iniciar todos os containers:

```bash
docker compose up -d --build
```

Caso as imagens já tenham sido construídas:

```bash
docker compose up -d --no-build
```

## Endereços das aplicações

### Aplicação principal

| Página     | Endereço                         |
| ---------- | -------------------------------- |
| Início     | http://localhost:3000            |
| Usuários   | http://localhost:3000/usuarios   |
| Dashboard  | http://localhost:3000/dashboard  |
| Relatórios | http://localhost:3000/relatorios |

### Microfrontends independentes

| Aplicação        | Endereço                         |
| ---------------- | -------------------------------- |
| Remote Users     | http://localhost:3001/usuarios   |
| Remote Dashboard | http://localhost:3002/dashboard  |
| Remote Reports   | http://localhost:3003/relatorios |

### Module Federation

| Aplicação        | Remote Entry                         |
| ---------------- | ------------------------------------ |
| Remote Users     | http://localhost:3001/remoteEntry.js |
| Remote Dashboard | http://localhost:3002/remoteEntry.js |
| Remote Reports   | http://localhost:3003/remoteEntry.js |

## Execução individual

Cada microfrontend pode ser construído e iniciado
independentemente dos demais serviços.

### Remote Users

```bash
docker compose up -d --build remote-users
```

### Remote Dashboard

```bash
docker compose up -d --build remote-dashboard
```

### Remote Reports

```bash
docker compose up -d --build remote-reports
```

## Verificação dos containers

```bash
docker compose ps
```

Todos os containers devem apresentar o estado healthy
após a inicialização e a execução dos healthchecks.

## Healthchecks

Cada container possui um endpoint HTTP de saúde
disponibilizado pelo Nginx.

| Aplicação        | Endpoint                     |
| ---------------- | ---------------------------- |
| Host             | http://localhost:3000/health |
| Remote Users     | http://localhost:3001/health |
| Remote Dashboard | http://localhost:3002/health |
| Remote Reports   | http://localhost:3003/health |

Para verificar todos os endpoints:

```bash
for port in 3000 3001 3002 3003; do
  echo "Porta $port:"
  curl -fsS "http://localhost:$port/health"
done
```

Resposta esperada para cada aplicação:

```text
healthy
```

### Configuração

| Parâmetro       | Valor       |
| --------------- | ----------- |
| Intervalo       | 30 segundos |
| Timeout         | 5 segundos  |
| Período inicial | 10 segundos |
| Tentativas      | 3           |

O healthcheck verifica a disponibilidade do servidor
HTTP, não substituindo os testes funcionais da aplicação.

## Visualização dos logs

Todos os serviços:

```bash
docker compose logs -f
```

Apenas o Host:

```bash
docker compose logs -f host
```

Apenas um microfrontend:

```bash
docker compose logs -f remote-users
```

## Reconstrução individual

Para reconstruir somente um microfrontend:

```bash
docker compose build remote-users
docker compose up -d --no-deps remote-users
```

Essa abordagem permite atualizar um módulo sem
reconstruir ou reiniciar os demais containers.

## Encerramento das aplicações

Para interromper os containers:

```bash
docker compose stop
```

Para interromper e remover os containers e a rede:

```bash
docker compose down
```

As imagens construídas permanecem disponíveis.

## Decisões técnicas

### Dockerfile reutilizável

O projeto utiliza um único Dockerfile parametrizado
pelo argumento APP.

Essa abordagem reduz a duplicação de configurações
e mantém a padronização entre as aplicações.

### Multi-stage build

O Dockerfile possui dois estágios:

1. Builder: utiliza Node.js 22 para instalar as
   dependências e compilar o workspace selecionado.

2. Production: utiliza Nginx Alpine para disponibilizar
   exclusivamente os arquivos compilados.

As dependências de desenvolvimento e o código-fonte
não são copiados para a imagem final.

### Nginx

O Nginx é responsável por:

- Disponibilizar os arquivos estáticos.
- Servir os arquivos remoteEntry.js.
- Permitir o carregamento de módulos entre origens.
- Suportar as rotas internas do React Router.
- Disponibilizar o endpoint de healthcheck.
- Retornar HTTP 404 para arquivos estáticos inexistentes.

### CORS

O carregamento dos módulos federados ocorre entre
aplicações disponibilizadas em portas diferentes.

A configuração do Nginx permite requisições entre
essas origens durante a demonstração acadêmica.

### Variáveis de ambiente

Os endereços dos microfrontends são configurados
durante o build por meio das variáveis:

- VITE_REMOTE_USERS_URL
- VITE_REMOTE_DASHBOARD_URL
- VITE_REMOTE_REPORTS_URL

Os endereços são incorporados aos arquivos compilados.

Caso sejam alterados, será necessário reconstruir
as imagens afetadas.

### Rede Docker

Os containers utilizam uma rede dedicada do tipo bridge,
gerenciada pelo Docker Compose.

O carregamento dos microfrontends pelo navegador utiliza
os endereços públicos definidos durante o build.

## Benefícios da arquitetura

- Builds independentes.
- Isolamento das aplicações.
- Padronização dos ambientes.
- Redução de conflitos de dependências.
- Execução simultânea dos microfrontends.
- Possibilidade de atualização individual dos módulos.
- Facilidade de reprodução do ambiente.
- Simulação de um ambiente de produção.
- Monitoramento básico da disponibilidade dos serviços.

## Validações realizadas

- [x] Construção das quatro imagens Docker.
- [x] Inicialização simultânea dos containers.
- [x] Healthchecks dos quatro serviços.
- [x] Disponibilidade dos arquivos remoteEntry.js.
- [x] Carregamento dos microfrontends pelo Host.
- [x] Execução independente dos três Remotes.
- [x] Pesquisa e cadastro de usuários.
- [x] Visualização dos detalhes de usuários.
- [x] Renderização dos indicadores do Dashboard.
- [x] Filtragem dos relatórios.
- [x] Exportação de arquivos CSV.
- [x] Atualização das rotas internas pelo navegador.
- [x] Verificação de erros no Console.

## Limitações

O ambiente foi desenvolvido para fins acadêmicos,
simulando uma implantação em produção.

Não contempla:

- Publicação em um provedor de nuvem.
- Configuração de HTTPS.
- Domínios públicos.
- Integração com backend.
- Persistência de dados.
- Sincronização dos dados mockados entre os Remotes.

A configuração permissiva de CORS e a política de cache
foram adotadas para facilitar a demonstração local.

Em um ambiente de produção real, essas configurações
deverão ser revisadas conforme os requisitos de
segurança e desempenho.
