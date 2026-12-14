# Quiz de Programação

Aplicação web de quiz avaliativo para testar conhecimentos de programação, com cadastro e login de usuários, perguntas de múltipla escolha com feedback imediato e registro de resultados.

**Deploy:** [https://quiz-programming-three.vercel.app](https://quiz-programming-three.vercel.app)

## Funcionalidades

- Cadastro e autenticação de usuários com JWT e senhas criptografadas (bcrypt)
- Quiz com perguntas de programação, feedback de acerto/erro a cada resposta e explicação da resposta correta
- Envio e persistência dos resultados no banco de dados
- Rotas protegidas: o quiz só é acessível para usuários autenticados
- Banco de dados inicializado automaticamente com perguntas de exemplo (SQLite)

## Tecnologias

**Frontend**
- React 19 + React Router
- Axios para consumo da API
- Bootstrap 5 e CSS próprio

**Backend**
- Node.js + Express 5
- SQLite (banco embutido, sem servidor externo) — script MySQL equivalente em `backend/setup.sql`
- JWT (jsonwebtoken) e bcrypt para autenticação
- CORS configurável por variável de ambiente

## Estrutura do projeto

```
quiz-programming/
├── frontend/          # Aplicação React (Create React App)
│   ├── public/
│   └── src/
│       ├── components/  # Login, Register, Quiz
│       ├── services/    # Cliente da API (Axios)
│       └── css/
├── backend/           # API REST em Node.js/Express
│   ├── routes/        # auth.js, quiz.js
│   ├── db.js          # Conexão e inicialização do banco
│   ├── server.js      # Ponto de entrada da API
│   └── setup.sql      # Schema equivalente para MySQL
└── docs/
    └── DEPLOY.md      # Guia de deploy (Vercel + Railway)
```

## Como rodar localmente

### Backend

```bash
cd backend
npm install
cp .env.example .env   # ajuste JWT_SECRET e FRONTEND_URL
npm start              # API em http://localhost:5001
```

O banco SQLite é criado e populado automaticamente na primeira execução.

### Frontend

```bash
cd frontend
npm install
npm start              # App em http://localhost:3000
```

Se a API estiver em outro endereço, defina `REACT_APP_API_URL` em `frontend/.env`.

## Endpoints da API

| Método | Rota             | Descrição                              | Autenticação |
| ------ | ---------------- | -------------------------------------- | ------------ |
| POST   | `/auth/register` | Cadastra um novo usuário               | Não          |
| POST   | `/auth/login`    | Autentica e retorna o token JWT        | Não          |
| GET    | `/quiz/questions`| Lista as perguntas do quiz             | Sim (Bearer) |
| POST   | `/quiz/submit`   | Registra o resultado do usuário        | Sim (Bearer) |

## Variáveis de ambiente

**Backend** (`backend/.env`): `JWT_SECRET`, `PORT`, `FRONTEND_URL` (origem liberada no CORS).

**Frontend** (`frontend/.env`): `REACT_APP_API_URL` (URL base da API).

## Sobre o projeto

Projeto avaliativo desenvolvido por [Cauani Cordeiro](https://github.com/cauanicordeiro) para praticar desenvolvimento full stack: autenticação, consumo de API REST, gerenciamento de estado no React e persistência de dados. Sugestões e melhorias são bem-vindas.
