// backend/app.js - App Express (usado pelo servidor local e pela função serverless da Vercel)
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();
const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));

app.use(express.json());

// Rota de saúde
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'quiz-programming-api' });
});

app.use('/auth', require('./routes/auth'));
app.use('/quiz', require('./routes/quiz'));

module.exports = app;
