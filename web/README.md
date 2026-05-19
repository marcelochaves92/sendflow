# Sendflow — Frontend (`web/`)

Interface do **Sendflow**, SaaS de broadcast de mensagens. React 19 + TypeScript + Vite, com Firebase Auth, Firestore em tempo real, Material UI e Tailwind CSS.

Documentação do monorepo (Functions, deploy, IAM): [`../README.md`](../README.md)

## Stack

| Tecnologia | Uso |
|------------|-----|
| React + TypeScript | UI |
| Vite | Bundler e dev server |
| Firebase Auth | Login e cadastro |
| Firestore | Dados em tempo real (`onSnapshot`) |
| Material UI | Componentes (forms, tabelas, dialogs) |
| Tailwind CSS | Layout e utilitários |

## Estrutura

```
src/
├── components/     # UI (auth, conexões, contatos, mensagens, layout)
├── context/        # Toast global
├── hooks/          # useAuth, useConnections, useContacts, useMessages
├── lib/            # Firebase, mappers, telefone, ordenação
├── pages/          # Rotas principais
├── routes/         # AppRoutes + guards
├── services/       # CRUD e subscriptions Firestore
├── types/          # Tipos do domínio
└── theme.ts        # Tema escuro MUI (#333333, botões #FBDE09)
```

## Pré-requisitos

- Node.js 20+
- Projeto Firebase com **Authentication (e-mail/senha)** e **Firestore** habilitados

## Configuração

1. Instale dependências:

```bash
cd web
npm install
```

2. Crie o arquivo de ambiente:

```bash
cp .env.example .env
```

3. Preencha `.env` com as credenciais do app Web no [Console Firebase](https://console.firebase.google.com) → Configurações do projeto → Seus apps.

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=SEU-PROJECT-ID.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=SEU-PROJECT-ID
VITE_FIREBASE_STORAGE_BUCKET=SEU-PROJECT-ID.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento (http://localhost:5173) |
| `npm run build` | Build de produção em `dist/` |
| `npm run preview` | Preview do build local |
| `npm run lint` | ESLint |

Na **raiz** do monorepo também existe `npm run dev:web`, equivalente a `npm run dev` dentro de `web/`.

## Rotas

| Rota | Descrição |
|------|-----------|
| `/login` | Entrar |
| `/signup` | Cadastro |
| `/connections` | Lista de conexões |
| `/connections/:id` | Contatos e mensagens da conexão |

## Funcionalidades da UI

- CRUD de conexões, contatos e mensagens
- Envio **fake** imediato ou agendado (sem API externa de SMS/WhatsApp)
- Abas **Enviadas** / **Agendadas**
- Sidebar responsiva (drawer no mobile)
- Isolamento por `userId` em todas as queries

Mensagens agendadas passam para **Enviadas** automaticamente via Cloud Function (`processScheduledMessages`) — ver deploy no [`../README.md`](../README.md).

## Build para produção

```bash
npm run build
```

Artefatos em `web/dist/`. Hospede em Firebase Hosting, Vercel ou outro host estático.

## Variáveis de ambiente

| Variável | Descrição |
|----------|-----------|
| `VITE_FIREBASE_API_KEY` | API Key do Firebase |
| `VITE_FIREBASE_AUTH_DOMAIN` | Auth domain |
| `VITE_FIREBASE_PROJECT_ID` | ID do projeto |
| `VITE_FIREBASE_STORAGE_BUCKET` | Storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Sender ID |
| `VITE_FIREBASE_APP_ID` | App ID |

Não commite o arquivo `.env`.
