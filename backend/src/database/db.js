const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erro ao conectar no banco de dados:', err);
  } else {
    console.log('Banco de dados conectado com sucesso!');
  }
});
db.run(`
  CREATE TABLE IF NOT EXISTS characters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    nickname TEXT,
    year_created INTEGER,
    appearance TEXT,
    friends TEXT,
    curiosity TEXT,
    image_url TEXT,
    wiki TEXT
  )
`, (err) => {
  if (err) {
    console.error('Erro ao criar tabela:', err.message);
  } else {
    console.log('Tabela characters criada com sucesso!');
  }
});
db.run(`ALTER TABLE characters ADD COLUMN wiki TEXT`, (err) => {
  if (err) {
    console.log("Coluna wiki já existe (tudo bem!)");
  } else {
    console.log("Coluna wiki adicionada com sucesso!");
  }
});

module.exports = db;