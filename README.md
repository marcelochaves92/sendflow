# Sendflow — Broadcast SaaS

Aplicação SaaS de broadcast de mensagens com **React + TypeScript (Vite)**, **Firebase Auth**, **Firestore** (tempo real) e **Cloud Functions**.

## Estrutura

```
sendflow/
├── functions/     # Cloud Functions (agendamento de mensagens)
├── web/           # Frontend React + MUI + Tailwind
├── firestore.rules
└── firebase.json
```

## Pré-requisitos

- Node.js 20+
- Conta Google (para Firebase CLI)

## Configuração

### 1. Firebase (cada pessoa usa o próprio projeto)

O repositório **não** versiona [`.firebaserc`](.firebaserc) nem `web/.env`. Quem clonar cria o projeto e vincula localmente:

```bash
npx -y firebase-tools@latest login
npx -y firebase-tools@latest projects:create SEU-PROJECT-ID --display-name "Sendflow"

cp .firebaserc.example .firebaserc
npx -y firebase-tools@latest use --add SEU-PROJECT-ID
```

O comando `firebase use --add` atualiza `.firebaserc` com o ID do **seu** projeto (o arquivo fica só na sua máquina).

No Console Firebase do **seu** projeto, habilite **Authentication → Email/Password** e crie o Firestore.

**IAM para deploy da Function** (opcional, com [gcloud](https://cloud.google.com/sdk/docs/install) instalado):

```bash
./scripts/setup-gcp-iam.sh              # lê o ID de .firebaserc
# ou
./scripts/setup-gcp-iam.sh SEU-PROJECT-ID
```

O script **não** usa IDs fixos de outra pessoa — resolve o project number via `gcloud` automaticamente.

### 2. Frontend

```bash
cp web/.env.example web/.env
```

Preencha as variáveis com os dados do projeto (Configurações do app Web no Console).

### 3. Dependências

```bash
cd web && npm install
cd ../functions && npm install
```

## Desenvolvimento local

```bash
npm run dev:web
```

Acesse http://localhost:5173. O app usa o projeto Firebase configurado em `web/.env` (Auth + Firestore em produção).

Para testar mensagens agendadas, faça deploy da Function (`processScheduledMessages`); ela roda a cada 1 minuto na nuvem.

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev:web` | Vite dev server |
| `npm run build:web` | Build de produção do frontend |
| `npm run build:functions` | Compila TypeScript das Functions |

## Deploy

```bash
npm run build:functions
npx -y firebase-tools@latest deploy --only firestore:rules,firestore:indexes,functions
cd web && npm run build
# Hospede web/dist no Firebase Hosting ou Vercel
```

## Modelo de dados (coleções raiz)

| Coleção | Campos principais |
|---------|-------------------|
| `connections` | `userId`, `name`, `createdAt`, `updatedAt` |
| `contacts` | `userId`, `connectionId`, `name`, `phone` |
| `messages` | `userId`, `connectionId`, `contactIds[]`, `body`, `status`, `scheduledAt`, `sentAt` |

Isolamento SaaS: todas as queries filtram por `userId` do usuário autenticado; regras do Firestore reforçam o isolamento.

## Funcionalidades

- Login e cadastro (Firebase Auth)
- CRUD de conexões, contatos e mensagens
- Envio fake imediato ou agendado
- Filtro de mensagens enviadas vs agendadas
- Listeners `onSnapshot` em tempo real
- Mensagens agendadas passam para `sent` automaticamente via Cloud Function

## Checklist de teste

1. Cadastro e login; logout limpa sessão
2. CRUD de conexões
3. CRUD de contatos por conexão
4. Mensagem imediata → aba Enviadas
5. Mensagem agendada → aba Agendadas; após o horário (+ até 1 min) → Enviadas
6. Dois usuários não compartilham dados
7. UI atualiza sem refresh manual
