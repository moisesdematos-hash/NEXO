# NEXO — Hub Digital Pessoal & Familiar

> **"A tua vida, num só lugar. Tudo o que precisas. Num só lugar."**

O **NEXO** é uma plataforma digital pessoal e familiar unificada, desenhada com uma abordagem *mobile-first*, resiliente a falhas de rede (PWA com suporte offline e sincronização) e integrada com Inteligência Artificial em linguagem natural via Groq.

---

## Principais Funcionalidades

- **Tarefas**: Gestão de tarefas diárias, próximas, atrasadas e concluídas com filtros e ordenação por prioridade/data.
- **Agenda / Calendário**: Eventos e compromissos com suporte a horários, notas e exportação `.ics` (Google Calendar, Apple e Outlook).
- **Listas & Notas**: Listas personalizadas e de compras com itens interativos e ditado por voz.
- **Metas & Objetivos**: Acompanhamento de metas com barras de progresso dinâmicas e sub-etapas.
- **Aprender**: 46 cursos verificados de 10 módulos (reaproveitamento instantâneo de conhecimento) com filtros por categoria, pesquisa, geração dinâmica por IA e aulas detalhadas com flashcards.
- **Estudantes**: 29 mentores IA por disciplina (com anexo de documentos e voz), simulador de exames gerado por IA, calculadora de média final, horário semanal, Pomodoro, flashcards e insígnias académicas.
- **Família & Permissões**: Grupos familiares com código de convite único (`invite_code`), controlo de papéis (`owner`, `admin`, `member`, `viewer`) no PostgreSQL, chat familiar e controlo de despesas/orçamento.
- **Internacionalização (i18n)**: Suporte completo para Português (`pt`), Inglês (`en`), Espanhol (`es`) e Francês (`fr`).
- **PWA & Capacidades Offline**: Funcionamento offline com IndexedDB isolado por utilizador, fila de mutações pendentes e sincronização sequencial; o Service Worker ignora endpoints do Supabase e Groq.
- **Realtime do Supabase**: Atualizações ao vivo para recursos partilhados familiares.
- **NEXO AI**: Assistente em linguagem natural com 28 ferramentas (*Tool Calling* em `src/services/aiToolExecutor.ts`), memória de longo prazo local e registo em `ai_actions_log`. Modelos Groq prioritários no cliente: `qwen/qwen3.8-27b` e `openai/gpt-oss-120b` (via Supabase Edge Function `nexo-ai` ou chamada direta).
- **Acessibilidade, Tema & Motion**: Dark/Light Mode coerentes em toda a app e landing page, Simple Mode, escala tipográfica, redução de movimento (`prefers-reduced-motion` + toggle nas Definições) e animações baseadas em `motion`.

---

## Stack Tecnológica

- **Frontend**: React 19, TypeScript 6, Vite 8, Tailwind CSS v4.
- **Estado & Cache**: TanStack React Query v5.
- **Roteamento**: React Router v7 (com code-splitting via `React.lazy` e `Suspense`).
- **Animações**: `motion` (primitivos em `src/components/motion/`).
- **Backend & Autenticação**: Supabase (PostgreSQL, Auth com OAuth Google / Email / Telefone / Convidado, Row Level Security).
- **Offline Storage**: IndexedDB nativo (`src/lib/offlineStore.ts`) com isolamento de sessão.
- **IA & Inferência**: Groq API via Supabase Edge Function (`supabase/functions/nexo-ai`) e fallback direto configurado no Painel Admin ou ambiente.
- **Ícones & UI**: Lucide React, Design System em `src/components/ui/`.

---

## Instalação e Configuração

### 1. Clonar o Repositório e Instalar Dependências

```bash
git clone https://github.com/moisesdematos-hash/NEXO.git
cd NEXO
npm install
```

### 2. Configurar Variáveis de Ambiente

Crie o ficheiro `.env` na raiz do projeto com base no `.env.example`:

```bash
cp .env.example .env
```

Preencha as credenciais do Supabase:

```env
VITE_SUPABASE_URL=https://your-supabase-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Configurar a Chave do Groq no Servidor / Edge Function

> **Nota de segurança**: Em produção, prefira configurar `GROQ_API_KEY` apenas na Supabase Edge Function para não expor a chave no bundle do cliente. Tenha em conta que `vite.config.ts` define `envPrefix: ['VITE_', 'GROQ_']`, pelo que qualquer variável `VITE_*` ou `GROQ_*` presente durante o build fica acessível no código do browser.

```bash
supabase secrets set GROQ_API_KEY=gsk_your_groq_api_key_here
```

---

## Base de Dados & Migrações SQL

Aplique a migração `supabase/migrations/20260905000000_initial_schema.sql` no SQL Editor do Supabase para criar:
- Tabelas: `profiles`, `family_groups`, `family_members`, `tasks`, `events`, `lists`, `list_items`, `goals`, `learning_objectives`, `learning_plans`, `learning_items`, `ai_conversations`, `ai_actions_log`.
- Função `public.is_family_member()` e trigger `on_auth_user_created`.
- Políticas RLS em todas as tabelas.

---

## Desenvolvimento

```bash
npm run dev
```

A aplicação corre em `http://localhost:1598` (configurado em `vite.config.ts`, com proxy `/api/groq` em desenvolvimento).

---

## Build & Pré-visualização de Produção

```bash
npm run build
npm run preview
```

`npm run build` executa a verificação estrita de tipos (`tsc`) e gera o bundle otimizado em `dist/`. O projeto inclui `vercel.json` configurado para SPA rewrites.

---

## Scripts Locais de Verificação

A pasta `scripts/` está listada no `.gitignore` (não é versionada no GitHub). Em ambientes que a possuam localmente:

```bash
node scripts/verify_phase6.js      # PWA, Service Worker, IndexedDB e Sync Engine
node scripts/verify_nexo_hoje.js   # Fluxo NEXO Hoje
```

*(Os scripts legados `verify_phase4.js`, `verify_phase5.js`, `verify_phase7.js`, `verify_phase8.js` e `verify_daily_loop.js` verificam regras antigas e podem reportar falhas até serem atualizados.)*

---

## Licença

Propriedade do Projeto NEXO. Todos os direitos reservados.
