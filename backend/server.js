const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();

// --- CONFIGURAÇÕES ---
app.use(cors()); 
app.use(express.json({ limit: '50mb' })); 
app.use(express.static("public"));

// Caminho exato para o seu JSON dentro de backend/src/database
const dbPath = path.join(__dirname, 'src', 'database', 'user_characters.json');

// --- ROTAS ---

// Rota dos oficiais (mantendo sua estrutura original)
const characterRoutes = require('./src/routes/characterRoutes');
app.use('/characters', characterRoutes);

// SALVAR novo personagem desenhado
app.post('/api/characters', (req, res) => {
    const newChar = req.body;

    // Garantir que a pasta database existe
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }

    fs.readFile(dbPath, 'utf8', (err, data) => {
        let characters = [];
        if (!err && data) {
            try { characters = JSON.parse(data); } catch (e) { characters = []; }
        }

        characters.push(newChar);

        fs.writeFile(dbPath, JSON.stringify(characters, null, 2), (err) => {
            if (err) return res.status(500).send("Erro ao salvar no servidor");
            res.status(201).send("Salvo com sucesso!");
        });
    });
});

// BUSCAR seus personagens criados
app.get('/api/my-characters', (req, res) => {
    if (!fs.existsSync(dbPath)) return res.json([]);
    const data = fs.readFileSync(dbPath, 'utf8');
    res.json(JSON.parse(data || "[]"));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});