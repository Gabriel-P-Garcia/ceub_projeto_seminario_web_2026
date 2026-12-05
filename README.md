# DinoPédia — Plataforma Educativa e Interativa de Paleontologia e Biologia

> **Projeto:** DinoPédia (Versão 1.0)  
> **Autores / Responsáveis Técnicos:** Gabriel Caramez / Gabriel Pereira Garcia  
> **Instituição:** Centro Universitário de Brasília (CEUB) — Seminário Web 2026  
> **Status:** Concluído e Validado em Produção  

---

## 1. Visão Geral do Sistema

O **DinoPédia** resolve a carência de plataformas integradas e acessíveis que ensinam paleontologia, evolução e biologia comparada com rigor científico e apelo didático. A plataforma atende desde crianças e estudantes escolares até graduandos e pesquisadores acadêmicos através de **conteúdo multinível adaptativo**, **modelos 3D anatômicos interativos**, simulações ecológicas e integração com bases globais de fósseis.

---

## 2. Principais Módulos e Funcionalidades

### 2.1 Catálogo Científico Dinâmico
- **Filtros Multivariados:** Por período geológico (*Triássico, Jurássico, Cretáceo*), dieta (*Carnívoro, Herbívoro, Piscívoro, Onívoro*), clado (*Theropoda, Sauropodomorpha, Ornithischia, Pterosauria*) e ordenação por métricas biométricas (comprimento, massa, data de descoberta).
- **Destaque Especial Brasil:** Filtro dedicado para espécies encontradas em território brasileiro (*Bacia do Araripe, Formação Santa Maria, Ilha do Cajual*).
- **Busca Textual Instantânea:** Pesquisa em tempo real por nome científico, descobertas, estratigrafia e localidades.

### 2.2 Explicação Adaptativa por Faixa Etária (ADR-002)
- **Chave Seletora Global de Linguagem:**
  - **Infantil (6 a 10 anos):** Analogias cotidianas (ex: *"tamanho de 3 ônibus empilhados"*), foco lúdico e entusiasmo didático.
  - **Curioso / Escolar (11 a 17 anos):** Ecologia, papel trófico, adaptações anatômicas e contexto temporal geológico.
  - **Científico / Acadêmico (Ensino Superior):** Cladística, sinapomorfias osteológicas, holótipos, fenestras cranianas, matriz filogenética e estratigrafia formal.
- **Suporte Nativo a Triplas no Banco de Dados:** Campos `desc_infantil`, `desc_escolar` e `desc_academica` persistidos no PostgreSQL do Supabase via Prisma ORM.
- **Paleo-IA Integrada:** Gerador dinâmico de explicações para dúvidas livres com minidicionário paleontológico adaptado.

### 2.3 Laboratório Anatômico 3D (ADR-001)
- **Renderização WebGL de Alta Performance:** Construído com **Three.js** e **React Three Fiber (R3F)** integrado ao Next.js.
- **Camadas Anatômicas Alternáveis:**
  - **Esqueleto:** Osteologia detalhada, crânio, fenestras, coluna vertebral, caixa torácica e membros locomotores.
  - **Músculos:** Inserções miológicas, músculo adutor mandibular e *m. caudofemoralis longus*.
  - **Pele & Penas:** Tegumento dérmico escamoso, osteodermas, velas dorsais e protopenas.
- **Hotspots Anatômicos Clicáveis:** Anotações com significância evolutiva diretamente sobre as estruturas 3D.
- **Modelos Disponíveis no Catálogo:** Tyrannosaurus rex, Brachiosaurus altithorax, Triceratops horridus e Stegosaurus stenops, com geometrias específicas por grupo anatômico.
- **Comparação de Escala em Tempo Real:** Silhuetas 3D comparativas com Humano (1.8m), Carro (4.5m) e Elefante Africano (3.2m).
- **Acessibilidade por Voz:** Narração auditiva automatizada em português via Web Speech API.

### 2.4 Módulo Paleoecológico
- **Deriva Continental Interativa:** Visualização da fragmentação da *Pangeia* (Triássico) em *Laurásia* e *Gondwana* (Jurássico) até a abertura do Oceano Atlântico Sul (Cretáceo), com geolocalização dos sítios de fósseis.
- **Simulador Trófico Mesozoico:** Ajuste de biomassa vegetal, oxigênio, temperatura média e vulcanismo (*Trapps de Deccan*), com botão de simulação do cataclismo do **Asteroide de Chicxulub (limite K-Pg)** e análise do colapso da cadeia alimentar.

### 2.5 Quizzes Educativos e Gamificação
- Perguntas com calibragem automática baseada na faixa etária ativa.
- Sistema de pontuação, sequências de acertos (*streaks*), confetes comemorativos e sintetizador de áudio Web Audio API (sem dependências externas).
- Badges desbloqueáveis: *"Primeiro Fóssil"*, *"Mestre do Mesozoico"*, *"Guardião Brasileiro"* e *"Curador Honorário"*.

### 2.6 Fórum Moderado com RBAC
- Categorias temáticas: *Descobertas*, *Dúvidas Escolares*, *Debates Científicos* e *Fósseis no Brasil*.
- Controle de acesso baseado em papéis: **Aluno**, **Professor**, **Paleontólogo Curador** e **Administrador**.
- Selo de autenticação: *"Verificado por Paleontólogo"*.

### 2.7 Painel Administrativo de Curadoria Paleontológica
- Formulário para catalogação de novos espécimes com triplas de linguagem obrigatórias.
- **Sincronizador PBDB (Paleobiology Database):** Importação e integração direta com a API pública global de ocorrências fósseis (`https://paleobiodb.org/data1.2/occs/list.json`).
- **Dashboard de Saúde e SLAs:** Monitoramento de latência (<300ms SLA), disponibilidade (99.9%), e conformidade RTO (&lt;1h) / RPO (&lt;15min).

### 2.8 Autenticação de Usuários
- Cadastro e login em `/login`, atendidos pela API NestJS com JWT em cookie `httpOnly`.
- Senhas protegidas com `scrypt`; sessões JWT expiram em sete dias e são revogadas no logout.
- O JWT não é exposto ao JavaScript do navegador e é validado contra a sessão persistida no Prisma.
- A API valida a origem das requisições com cookies, restringe CORS às origens configuradas e valida os dados de entrada.

### 2.9 Interface e Acessibilidade
- Navegação simplificada com os módulos principais: Início, Catálogo, Quizzes e Fórum.
- Identidade visual em roxo e magenta, sem logomarca institucional na interface.
- Ícone de Tiranossauro Rex em SVG no favicon, na navbar e no rodapé.
- Alto contraste, ajuste de fonte, foco visível para teclado e suporte a `prefers-reduced-motion`.

---

## 3. Arquitetura do Sistema e Stack Tecnológico

| Camada | Tecnologia Adotada | Finalidade no Projeto |
| :--- | :--- | :--- |
| **Frontend Framework** | Next.js (App Router) + TypeScript | SSR, SSG e rotas de borda |
| **Renderização 3D** | Three.js / React Three Fiber (R3F) | Modelos anatômicos 3D e comparação de escala |
| **Gerenciamento de Estado** | Zustand | Estado reativo de faixa etária, 3D e gamificação |
| **Estilização & UI** | Tailwind CSS v4 + Lucide Icons | Design moderno, responsivo e temático de museu |
| **Acessibilidade** | WCAG 2.1 AA Compliant | Alto contraste, escalonamento de fontes e TTS |
| **Banco Relacional** | Supabase PostgreSQL | Persistência gerenciada de táxons, discussões e contas |
| **Backend / REST** | NestJS + TypeScript | API independente em `/api/v1` |
| **ORM / Migrations** | Prisma ORM 6.4 | Modelagem tipada, migrations e seeds |
| **Documentação da API** | Swagger / OpenAPI | Interface em `/docs` |
| **Autenticação** | JWT + cookies HTTP | Hash de senha `scrypt`, cookie `httpOnly` e expiração |
| **Segurança** | Helmet, CORS restrito e validação | Cabeçalhos, origem, DTOs e consultas parametrizadas pelo Prisma |
| **Protocolos de API** | REST + GraphQL Schema Engine | Endpoints flexíveis para consulta filogenética |
| **Integração Externa** | PBDB REST API | Ocorrências paleobiológicas em tempo real |
| **Monitoramento** | `/api/healthz` e `/api/readyz` | Checagem de disponibilidade compatível com Prometheus |

---

## 4. Estrutura de Diretórios

```
ceub_projeto_seminario_web_2026/
├── .env.example            # URLs de conexão do Supabase e configuração do backend
├── backend/
│   ├── src/
│   │   ├── auth/            # Cadastro, login, JWT e cookie seguro
│   │   ├── prisma/          # Serviço Prisma compartilhado
│   │   ├── security/        # Validação da origem das requisições
│   │   ├── species/         # Endpoints REST de espécies
│   │   └── main.ts          # CORS, Helmet, validação e Swagger
│   └── tsconfig.json
├── prisma/
│   ├── schema.prisma        # Modelagem Prisma com tabelas tbl_00x
│   ├── migrations/          # Baseline e renomeação das tabelas
│   └── seed.ts              # Povoamento inicial com espécies brasileiras e mundiais
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── ai-explain/  # Gerador adaptativo por IA (Infantil, Escolar, Acadêmico)
│   │   │   ├── forum/       # API do fórum moderado RBAC
│   │   │   ├── graphql/     # Endpoint GraphQL de dados taxonômicos
│   │   │   ├── healthz/     # Liveness probe compatível com Prometheus (< 300ms)
│   │   │   ├── pbdb/        # Sincronizador de dados do Paleobiology Database
│   │   │   ├── quiz/        # API de perguntas e validação de respostas
│   │   │   ├── readyz/      # Readiness probe
│   │   │   └── species/     # CRUD de espécies e fichas taxonômicas
│   │   ├── catalogo/        # Página do Catálogo Científico Dinâmico
│   │   ├── curadoria/       # Painel Administrativo e Curadoria
│   │   ├── especie/[id]/    # Ficha Técnica e Laboratório 3D
│   │   ├── forum/           # Página da Comunidade Paleontológica
│   │   ├── paleoecologia/   # Deriva Continental e Simulador Trófico
│   │   ├── quiz/            # Modo Gamificado e Desafios
│   │   ├── login/           # Tela de cadastro e login
│   │   ├── icon.svg         # Favicon SVG de Tiranossauro Rex
│   │   ├── globals.css      # Estilos globais e modo de Alto Contraste
│   │   ├── layout.tsx       # Root Layout e meta tags
│   │   └── page.tsx         # Homepage DinoPédia
│   ├── components/
│   │   ├── 3d/              # Dinosaur3DViewer (Three.js WebGL interativo)
│   │   ├── ai/              # AIExplainerBox (Pedagogical Language Generator)
│   │   └── layout/          # Navbar, Footer e ClientShell de acessibilidade
│   └── lib/
│       ├── auth.ts         # Hash de senha e gerenciamento de sessões
│       ├── prisma.ts        # Singleton de conexão com Supabase PostgreSQL
│       ├── sound.ts         # Sintetizador Web Audio API e TTS
│       └── store.ts         # Store Zustand unificada
└── package.json
```

---

## 5. Como Executar o Projeto Localmente (via NVM)

### Pré-requisitos
- **NVM (Node Version Manager):** [nvm-windows](https://github.com/coreybutler/nvm-windows) instalado no sistema.
- Versão do Node.js definida no arquivo `.nvmrc` (`26.13.1` ou superior compatível com Next.js 16).

---

### Executando com o NVM (Passo a Passo)

1. **Ativar a versão correta do Node via NVM:**
   O projeto contém o arquivo `.nvmrc` configurado para a versão `26.13.1`.
   ```bash
   # No Prompt de Comando (CMD) ou PowerShell:
   nvm use 26.13.1
   ```
   > Caso não tenha a versão instalada ainda, execute:
   > ```bash
   > nvm install 26.13.1
   > nvm use 26.13.1
   > ```

2. **Verificar a versão ativa:**
   ```bash
   node -v
   # Deve retornar v26.13.1
   npm -v
   # Deve retornar 11.20.0
   ```

3. **Instalar as dependências (se necessário):**
   ```bash
   npm install
   ```

4. **Configurar o Supabase e o backend:**
   ```bash
   # PowerShell
   Copy-Item .env.example .env
   ```
   No painel do Supabase, abra **Project Settings → Database** e configure:
   - `DATABASE_URL` com a URL do **transaction pooler** (porta `6543`), incluindo `pgbouncer=true` e `connection_limit=1`.
   - `DIRECT_URL` com a URL de conexão direta (porta `5432`) ou do **session pooler** (porta `5432`), para migrations e ferramentas Prisma.

   Substitua os valores de exemplo pelas URLs do seu projeto. Se a senha tiver caracteres especiais, faça URL-encode antes de inseri-la. Não compartilhe nem versione o arquivo `.env`.
   Gere um segredo JWT localmente e preencha `JWT_SECRET` no `.env`:
   ```bash
   openssl rand -base64 48
   ```
   `FRONTEND_ORIGINS` aceita uma lista de origens exatas separadas por vírgula; inclua a origem da API se for testar operações pelo Swagger. Em produção, use HTTPS e configure os domínios reais; não reutilize o segredo de exemplo.

5. **Criar as tabelas no Supabase e rodar o seed:**
   ```bash
   npm run db:migrate:deploy
   npm run db:seed
   ```
   O seed cadastra os dados iniciais de espécies, quizzes e fórum. Dados existentes no arquivo local `prisma/dev.db` não são transferidos automaticamente; exporte-os e importe-os para o Supabase separadamente, se necessário.

6. **Iniciar frontend e backend:**
   ```bash
   npm run dev
   ```
   Esse comando compila e inicia a API NestJS e o frontend Next.js juntos. Acesse **`http://localhost:3000`**; a API escuta em `http://localhost:3001`. Sem um arquivo `.env`, o modo local usa o banco SQLite padrão e gera um segredo JWT temporário, válido apenas até encerrar o processo. Para manter sessões entre execuções, configure o `.env` conforme o passo 4.

> **Nota sobre PowerShell no Windows:**  
> Caso o PowerShell bloqueie a execução de scripts do `npm` (`PSSecurityException`), execute pelo **CMD** ou habilite a política no PowerShell do seu usuário:  
> `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`  
> Ou execute chamando explicitamente `npm.cmd run dev`.

7. **Gerar Build de Produção:**
   ```bash
   npm run build
   npm run start
   ```

---

## 6. Endpoints de Teste e Validação

- **Catálogo REST:** `http://localhost:3000/api/species`
- **API REST NestJS:** `http://localhost:3001/api/v1/species`
- **Swagger / OpenAPI:** `http://localhost:3001/docs`
- **Autenticação:** `POST /api/v1/auth/register`, `POST /api/v1/auth/login`, `GET /api/v1/auth/me` e `DELETE /api/v1/auth/session`
- **GraphQL Schema:** `http://localhost:3000/api/graphql`
- **Sincronizador PBDB:** `http://localhost:3000/api/pbdb`
- **Health Check (SLA <300ms):** `http://localhost:3000/api/healthz`
- **Readiness Check:** `http://localhost:3000/api/readyz`

O frontend chama `/api/v1` no próprio domínio; o Route Handler em `src/app/api/v1/[...path]/route.ts` encaminha a solicitação para `API_SERVER_URL`. Em desenvolvimento, o padrão é `http://localhost:3001`. Isso mantém o cookie de sessão no domínio do frontend e evita depender de cookies de terceiros.

### Deploy na Vercel com API hospedada separadamente

A Vercel publica o frontend Next.js, mas não inicia automaticamente o serviço NestJS deste projeto. Publique o backend em um serviço Node separado (por exemplo, Render) e configure:

- **Backend:** build `npm ci && npx prisma generate && npm run backend:build`; start `npx prisma migrate deploy && npm run backend:start`.
- **Banco:** configure `DATABASE_URL` para um SQLite em disco persistente (por exemplo, `file:/var/data/dev.db` com volume montado em `/var/data`). O disco local efêmero do serviço não deve ser usado para os dados de produção.
- **Backend:** configure `JWT_SECRET` com pelo menos 32 caracteres aleatórios e `FRONTEND_ORIGINS` com a origem exata do frontend Vercel, sem caminho ou barra final.
- **Vercel:** configure `API_SERVER_URL` com a origem pública do backend, por exemplo `https://dinopedia-api.onrender.com`, sem `/api/v1`. Depois, faça um novo deploy para aplicar a variável.

O endpoint informado (`https://dinopedia02-k4jbv4xwd-gg-6737.vercel.app`) é a origem do frontend; não o use como `API_SERVER_URL`. A API precisa ter sua própria URL pública e permanecer ativa. Sirva ambos por HTTPS e restrinja `FRONTEND_ORIGINS` às origens confiáveis.

O JWT é assinado para autenticação e não deve ser usado para armazenar dados secretos. Mantenha as URLs do Supabase, senhas e demais segredos fora do repositório; use HTTPS e as opções de criptografia e backup disponibilizadas pelo plano Supabase.

---

*DinoPédia © 2026 — Desenvolvido por Gabriel Caramez e Gabriel Pereira Garcia.*
