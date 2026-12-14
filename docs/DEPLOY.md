# TechQuiz - Deploy Configuration

## 🚀 Deploy Options

### Vercel (Recomendado)
1. Acesse [vercel.com](https://vercel.com)
2. Conecte sua conta GitHub
3. Importe o repositório: `Cau1809/quiz-programming`
4. Configure as variáveis de ambiente:
   - `REACT_APP_API_URL`: URL do backend (ex: `https://seu-backend.railway.app`)
5. Deploy!

### Railway (Para Backend)
1. Acesse [railway.app](https://railway.app)
2. Conecte GitHub
3. Deploy do backend (pasta `backend/`)
4. Configure variáveis:
   - `JWT_SECRET`: Sua chave secreta
   - `PORT`: 5001
5. Use a URL gerada como `REACT_APP_API_URL`

### Netlify
1. Acesse [netlify.com](https://netlify.com)
2. Conecte GitHub
3. Importe repositório
4. Build command: `npm run build`
5. Publish directory: `build`

## 🔧 Configurações Necessárias

### Frontend (.env)
```
REACT_APP_API_URL=https://seu-backend-url.com
```

### Backend (.env)
```
JWT_SECRET=sua_chave_secreta_super_segura
PORT=5001
```

## 📱 Como Compartilhar

1. **Deploy o backend** primeiro (Railway/Vercel)
2. **Deploy o frontend** com a URL do backend
3. **Compartilhe a URL** do frontend

## 🎯 Exemplo de URLs Finais

- Frontend: `https://techquiz-cau1809.vercel.app`
- Backend: `https://techquiz-backend.railway.app`

## 📝 README para Usuários

Adicione no README do GitHub:

```markdown
# 🎮 TechQuiz

Um quiz interativo sobre tecnologia com design moderno e futurista.

## 🚀 Jogar Online

[**JOGAR AGORA**](https://sua-url-deploy.com)

## ✨ Características

- 🎯 10 perguntas sobre tecnologia
- 🎨 Design tecnológico com efeitos visuais
- 🦆 Pato amarelo animado para feedback
- 📱 Interface responsiva
- 🔐 Sistema de autenticação
- 📊 Sistema de pontuação

## 🛠️ Tecnologias

- **Frontend**: React, CSS3, Axios
- **Backend**: Node.js, Express, SQLite
- **Autenticação**: JWT
- **Deploy**: Vercel + Railway
```
