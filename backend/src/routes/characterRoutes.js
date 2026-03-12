const express = require('express');
const router = express.Router();
const db = require('../database/db');

// GET - listar personagens
router.get('/', (req, res) => {
  db.all('SELECT * FROM characters', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM characters WHERE id = ?', id, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Personagem não encontrado 😢' });
    }

    res.json({ message: 'Personagem deletado com sucesso 🎀' });
  });
});

// POST - criar personagem
router.post('/', (req, res) => {
const {
  name,
  nickname,
  year_created,
  appearance,
  friends,
  curiosity,
  image_url,
  wiki
} = req.body;

  const query = `
    INSERT INTO characters
    (name, nickname, year_created, friends, curiosity, appearance, image_url, wiki)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    query,
    [name, nickname, year_created, friends, curiosity, appearance, image_url, wiki],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json({
        id: this.lastID,
        message: 'Deu bom em criar o personagem, yayyyy'
      });
    }
  );
});

module.exports = router;