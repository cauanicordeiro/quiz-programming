// backend/db.js - Versão simplificada usando SQLite
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
require('dotenv').config();

// Caminho para o arquivo do banco SQLite
// Na Vercel (serverless) só /tmp é gravável; localmente o banco fica na pasta do backend
const dbPath = process.env.VERCEL ? '/tmp/quiz.db' : path.join(__dirname, 'quiz.db');

// Criar conexão com SQLite
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erro ao conectar com SQLite:', err.message);
  } else {
    console.log('SQLite conectado com sucesso!');
    initializeDatabase();
  }
});

// Inicialização do banco como promessa: as queries aguardam o seed terminar
// (importante no serverless, onde a primeira requisição pode chegar no cold start)
let resolveReady;
const ready = new Promise((resolve) => { resolveReady = resolve; });

// Função para inicializar o banco de dados
function initializeDatabase() {
  db.serialize(() => {
  // Criar tabela de usuários
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Criar tabela de perguntas
  db.run(`
    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question_text TEXT NOT NULL,
      option_a TEXT NOT NULL,
      option_b TEXT NOT NULL,
      option_c TEXT NOT NULL,
      option_d TEXT NOT NULL,
      correct_option TEXT NOT NULL CHECK (correct_option IN ('A', 'B', 'C', 'D')),
      explanation TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Criar tabela de resultados
  db.run(`
    CREATE TABLE IF NOT EXISTS results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      score INTEGER NOT NULL,
      total_questions INTEGER NOT NULL,
      percentage REAL NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  // Inserir perguntas de exemplo se não existirem
  db.get("SELECT COUNT(*) as count FROM questions", (err, row) => {
    if (err) {
      console.error('Erro ao verificar perguntas:', err.message);
      resolveReady();
      return;
    }

    if (row.count === 0) {
      console.log('Inserindo perguntas de exemplo...');
      insertSampleQuestions(() => resolveReady());
    } else {
      console.log(`Banco inicializado com ${row.count} perguntas.`);
      resolveReady();
    }
  });
  });
}

// Função para inserir perguntas de exemplo
function insertSampleQuestions(done) {
  const questions = [
    {
      question_text: 'Qual é a linguagem de programação mais popular para desenvolvimento web frontend?',
      option_a: 'Python',
      option_b: 'JavaScript',
      option_c: 'Java',
      option_d: 'C++',
      correct_option: 'B',
      explanation: 'JavaScript é amplamente usado para desenvolvimento frontend e é suportado por todos os navegadores modernos.'
    },
    {
      question_text: 'O que significa HTML?',
      option_a: 'HyperText Markup Language',
      option_b: 'High Tech Modern Language',
      option_c: 'Home Tool Markup Language',
      option_d: 'Hyperlink and Text Markup Language',
      correct_option: 'A',
      explanation: 'HTML significa HyperText Markup Language e é usado para estruturar conteúdo web.'
    },
    {
      question_text: 'Qual framework JavaScript é mantido pelo Facebook?',
      option_a: 'Angular',
      option_b: 'Vue.js',
      option_c: 'React',
      option_d: 'Ember',
      correct_option: 'C',
      explanation: 'React foi criado e é mantido pelo Facebook (agora Meta) para desenvolvimento de interfaces de usuário.'
    },
    {
      question_text: 'O que é CSS?',
      option_a: 'Computer Style Sheets',
      option_b: 'Creative Style Sheets',
      option_c: 'Cascading Style Sheets',
      option_d: 'Colorful Style Sheets',
      correct_option: 'C',
      explanation: 'CSS significa Cascading Style Sheets e é usado para estilizar páginas web.'
    },
    {
      question_text: 'Qual é o protocolo padrão para websites?',
      option_a: 'FTP',
      option_b: 'HTTP',
      option_c: 'SMTP',
      option_d: 'TCP',
      correct_option: 'B',
      explanation: 'HTTP (HyperText Transfer Protocol) é o protocolo padrão usado para transferir dados na web.'
    },
    {
      question_text: 'O que significa API?',
      option_a: 'Application Programming Interface',
      option_b: 'Advanced Programming Interface',
      option_c: 'Automated Programming Interface',
      option_d: 'Application Process Interface',
      correct_option: 'A',
      explanation: 'API significa Application Programming Interface e permite que diferentes aplicações se comuniquem.'
    },
    {
      question_text: 'Qual banco de dados é mais usado com Node.js?',
      option_a: 'PostgreSQL',
      option_b: 'MongoDB',
      option_c: 'MySQL',
      option_d: 'SQLite',
      correct_option: 'B',
      explanation: 'MongoDB é muito popular com Node.js devido à sua natureza NoSQL e facilidade de integração.'
    },
    {
      question_text: 'O que é Git?',
      option_a: 'Um editor de código',
      option_b: 'Um sistema de controle de versão',
      option_c: 'Um framework web',
      option_d: 'Uma linguagem de programação',
      correct_option: 'B',
      explanation: 'Git é um sistema de controle de versão distribuído usado para rastrear mudanças no código.'
    },
    {
      question_text: 'Qual comando Git é usado para fazer commit?',
      option_a: 'git add',
      option_b: 'git push',
      option_c: 'git commit',
      option_d: 'git pull',
      correct_option: 'C',
      explanation: 'git commit é usado para salvar mudanças no repositório local com uma mensagem descritiva.'
    },
    {
      question_text: 'O que é npm?',
      option_a: 'Node Package Manager',
      option_b: 'New Package Manager',
      option_c: 'Network Package Manager',
      option_d: 'Node Process Manager',
      correct_option: 'A',
      explanation: 'npm é o Node Package Manager, usado para gerenciar pacotes e dependências em projetos Node.js.'
    }
  ];

  const stmt = db.prepare(`
    INSERT INTO questions (question_text, option_a, option_b, option_c, option_d, correct_option, explanation)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  questions.forEach(q => {
    stmt.run(q.question_text, q.option_a, q.option_b, q.option_c, q.option_d, q.correct_option, q.explanation);
  });

  stmt.finalize(() => {
    console.log('Perguntas de exemplo inseridas com sucesso!');
    if (done) done();
  });
}

// Wrapper para compatibilidade com MySQL
const query = (sql, params = [], callback) => {
  if (typeof params === 'function') {
    callback = params;
    params = [];
  }

  ready.then(() => runQuery(sql, params, callback));
};

const runQuery = (sql, params, callback) => {

  if (sql.trim().toUpperCase().startsWith('SELECT')) {
    db.all(sql, params, callback);
  } else {
    db.run(sql, params, function(err) {
      if (callback) {
        callback(err, { insertId: this.lastID, affectedRows: this.changes });
      }
    });
  }
};

module.exports = { query };