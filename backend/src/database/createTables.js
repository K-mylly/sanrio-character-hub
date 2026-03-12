const db = require('./db');

db.serialize(() => {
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
      console.error('Erro ao criar a tabela characters:', err);
    } else {
      console.log('Tabela characters criada com sucesso!');
    }
  });
});

db.close();