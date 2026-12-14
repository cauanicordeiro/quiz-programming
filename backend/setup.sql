-- Script SQL para criar o banco de dados e tabelas
-- Execute este script no MySQL para configurar o banco

-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS quizdb;
USE quizdb;

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de perguntas
CREATE TABLE IF NOT EXISTS questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question_text TEXT NOT NULL,
    option_a VARCHAR(255) NOT NULL,
    option_b VARCHAR(255) NOT NULL,
    option_c VARCHAR(255) NOT NULL,
    option_d VARCHAR(255) NOT NULL,
    correct_option ENUM('A', 'B', 'C', 'D') NOT NULL,
    explanation TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de resultados
CREATE TABLE IF NOT EXISTS results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    score INT NOT NULL,
    total_questions INT NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Inserir algumas perguntas de exemplo
INSERT INTO questions (question_text, option_a, option_b, option_c, option_d, correct_option, explanation) VALUES
('Qual é a linguagem de programação mais popular para desenvolvimento web frontend?', 'Python', 'JavaScript', 'Java', 'C++', 'B', 'JavaScript é amplamente usado para desenvolvimento frontend e é suportado por todos os navegadores modernos.'),
('O que significa HTML?', 'HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink and Text Markup Language', 'A', 'HTML significa HyperText Markup Language e é usado para estruturar conteúdo web.'),
('Qual framework JavaScript é mantido pelo Facebook?', 'Angular', 'Vue.js', 'React', 'Ember', 'C', 'React foi criado e é mantido pelo Facebook (agora Meta) para desenvolvimento de interfaces de usuário.'),
('O que é CSS?', 'Computer Style Sheets', 'Creative Style Sheets', 'Cascading Style Sheets', 'Colorful Style Sheets', 'C', 'CSS significa Cascading Style Sheets e é usado para estilizar páginas web.'),
('Qual é o protocolo padrão para websites?', 'FTP', 'HTTP', 'SMTP', 'TCP', 'B', 'HTTP (HyperText Transfer Protocol) é o protocolo padrão usado para transferir dados na web.'),
('O que significa API?', 'Application Programming Interface', 'Advanced Programming Interface', 'Automated Programming Interface', 'Application Process Interface', 'A', 'API significa Application Programming Interface e permite que diferentes aplicações se comuniquem.'),
('Qual banco de dados é mais usado com Node.js?', 'PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'B', 'MongoDB é muito popular com Node.js devido à sua natureza NoSQL e facilidade de integração.'),
('O que é Git?', 'Um editor de código', 'Um sistema de controle de versão', 'Um framework web', 'Uma linguagem de programação', 'B', 'Git é um sistema de controle de versão distribuído usado para rastrear mudanças no código.'),
('Qual comando Git é usado para fazer commit?', 'git add', 'git push', 'git commit', 'git pull', 'C', 'git commit é usado para salvar mudanças no repositório local com uma mensagem descritiva.'),
('O que é npm?', 'Node Package Manager', 'New Package Manager', 'Network Package Manager', 'Node Process Manager', 'A', 'npm é o Node Package Manager, usado para gerenciar pacotes e dependências em projetos Node.js.');

-- Mostrar tabelas criadas
SHOW TABLES;
