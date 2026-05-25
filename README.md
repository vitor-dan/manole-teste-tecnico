# Gerenciador de Tarefas — Teste Técnico

Aplicação full-stack para gerenciamento de tarefas com backend em NestJS e frontend em React.

---

## Sumário

- [Tecnologias](#tecnologias)
- [Como rodar o projeto](#como-rodar-o-projeto)
  - [Desenvolvimento local](#desenvolvimento-local)
  - [Docker (recomendado)](#docker-recomendado)
- [Deploy](#deploy)
- [Decisões técnicas](#decisões-técnicas)
- [O que melhoraria com mais tempo](#o-que-melhoraria-com-mais-tempo)
- [Pontos fortes e limitações](#pontos-fortes-e-limitações)

---

## Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Backend | NestJS 11, TypeORM, SQLite (better-sqlite3) |
| Frontend | React 19, Vite, Chakra UI, Axios |
| Linguagem | TypeScript (backend e frontend) |
| Infra | Docker, Docker Compose, Nginx |
| Testes | Jest, ts-jest |

---

## Como rodar o projeto

### Pré-requisitos

- Node.js 22+
- npm
- Docker e Docker Compose (para a abordagem containerizada)

---

### Desenvolvimento local

#### Backend

```bash
cd backend
npm install
npm run start:dev
```

A API ficará disponível em `http://localhost:3000`.

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

O app ficará disponível em `http://localhost:5173`.

> O frontend já aponta para `http://localhost:3000` por padrão. Nenhuma variável de ambiente é necessária para rodar localmente.

#### Testes (backend)

```bash
cd backend
npm test              # unit tests
npm run test:cov      # com cobertura
npm run test:e2e      # testes de integração
```

---

### Docker (recomendado)

Sobe backend + frontend juntos com um único comando. O banco de dados SQLite é persistido em um volume Docker.

```bash
docker compose up -d --build
```

O app ficará disponível em `http://localhost`.

Para parar:

```bash
docker compose down
```

Para remover também os dados persistidos:

```bash
docker compose down -v
```

---

## Deploy

O projeto está preparado para deploy via Docker Compose em qualquer VPS ou servidor com Docker instalado.

### Arquitetura de containers

```
Cliente (browser)
       │
       ▼ :80
┌─────────────────┐
│  Nginx (frontend)│
│  - serve React   │
│  - proxy /api/* ─┼──► backend:3000
└─────────────────┘
       │
       ▼
┌─────────────────┐
│    NestJS API   │
│  (porta interna)│
└─────────────────┘
       │
       ▼
┌─────────────────┐
│  SQLite (volume)│
└─────────────────┘
```

- O **Nginx** serve os arquivos estáticos do React e atua como proxy reverso para a API — expondo apenas a porta 80.
- O **backend** não expõe porta para o host, comunicando-se apenas internamente com o Nginx.
- O banco de dados **SQLite** é persistido no volume `backend_data`, sobrevivendo a restarts e rebuilds.

### Variáveis de ambiente relevantes

| Variável | Serviço | Padrão | Descrição |
|---|---|---|---|
| `DATABASE_PATH` | backend | `tasks.db` | Caminho do arquivo SQLite |
| `PORT` | backend | `3000` | Porta da API |
| `FRONTEND_URL` | backend | `http://localhost:5173` | Origin permitido no CORS |
| `VITE_API_URL` | frontend | `/api` | Base URL da API (resolvida em build) |

Em produção com domínio próprio, ajuste `FRONTEND_URL` no `docker-compose.yml`.

---

## Decisões técnicas

### Clean Architecture + DDD no backend

O backend está dividido em quatro camadas explícitas:

- **Domain**: entidade `Task`, enum `TaskStatus` e a interface abstrata `TaskRepository` — sem dependências externas.
- **Application**: cinco use cases (`CreateTask`, `FindAllTasks`, `FindTaskById`, `UpdateTask`, `DeleteTask`), cada um com responsabilidade única.
- **Infrastructure**: implementação concreta do repositório com TypeORM (`TaskOrmRepository`) e a entidade ORM (`TaskOrmEntity`), separada da entidade de domínio.
- **Presentation**: controller NestJS que apenas delega para os use cases.

Essa separação garante que a lógica de negócio não depende de framework ou banco de dados, facilitando testes e troca de implementações.

### Repository Pattern com classe abstrata

O `TaskRepository` é definido como classe abstrata (não interface TypeScript) para funcionar com o sistema de Dependency Injection do NestJS, que opera em runtime. A implementação concreta é injetada no módulo sem que os use cases conheçam o TypeORM.

### SQLite como banco de dados

Escolhido pela simplicidade de setup (arquivo único, sem servidor externo) e por ser suficiente para o escopo do teste. O TypeORM abstrai o acesso, tornando uma migração futura para PostgreSQL ou MySQL uma mudança de configuração, não de código.

### Paginação e filtros na camada de domínio

Os tipos `PaginatedResult`, `TaskFilters` e `Pagination` vivem no repositório de domínio. O caso de uso recebe esses tipos e os repassa ao repositório, sem vazar detalhes de ORM para a camada de aplicação.

### Proxy reverso no Nginx

O frontend faz chamadas para `/api/*`, que o Nginx repassa para o backend. Isso elimina problemas de CORS em produção e expõe um único ponto de entrada (porta 80).

### Gerenciamento de estado centralizado no frontend

O estado da aplicação (tarefas, paginação, filtros, loading, erro) vive no `App.tsx` e é passado para os componentes via props. Para o escopo atual, evita a complexidade de uma solução como Zustand ou Context API sem necessidade.

---

## O que melhoraria com mais tempo

- **Migrations explícitas**: substituir `synchronize: true` por migrations versionadas com TypeORM, seguras para produção.
- **Testes de integração**: adicionar testes E2E com banco em memória (SQLite `:memory:`) cobrindo os fluxos completos da API.
- **Testes no frontend**: adicionar testes com React Testing Library para os componentes principais.
- **Autenticação**: JWT para proteger a API e isolar as tarefas por usuário.
- **Variáveis de ambiente validadas**: usar `@nestjs/config` com schema de validação (Joi ou Zod) para falhar rápido em configuração inválida.
- **Healthcheck no Docker Compose**: adicionar `healthcheck` no serviço do backend para que o frontend só suba após a API estar pronta.
- **Edição inline de tarefas**: melhorar a UX do `TaskItem` para editar título e descrição sem sair do modo de lista.
- **Feedback visual**: substituir `window.confirm()` por um modal de confirmação mais adequado à UI do Chakra.
- **PostgreSQL**: migrar para Postgres em produção real, com pool de conexões e suporte a concorrência.

---

## Pontos fortes e limitações

### Pontos fortes

- **Arquitetura bem definida**: separação clara de camadas facilita manutenção e testes independentes.
- **100% TypeScript**: tipagem ponta a ponta entre frontend e backend reduz erros em runtime.
- **Validação robusta**: DTOs com `class-validator` garantem que dados inválidos são rejeitados na borda da API com mensagens descritivas.
- **Deploy simples**: um único `docker compose up` sobe toda a aplicação com persistência configurada.
- **Testes unitários**: use cases cobertos com mocks do repositório, testando a lógica isolada de framework e banco.

### Limitações

- **`synchronize: true` em produção**: pode causar perda de dados em mudanças de schema sem migrations controladas.
- **SQLite não suporta concorrência**: inadequado para múltiplos escritores simultâneos em produção de alta carga.
- **Sem autenticação**: a API está aberta; qualquer cliente pode criar, editar ou deletar tarefas.
- **Estado local no frontend**: sem cache ou gerenciamento global, cada navegação refaz chamadas à API.
- **Sem rate limiting**: a API não tem proteção contra abuso por volume de requisições.
