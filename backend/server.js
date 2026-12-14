// backend/server.js - Servidor local (na Vercel quem responde é api/index.js)
const app = require('./app');

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
