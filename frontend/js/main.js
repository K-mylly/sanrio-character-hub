// Função para carregar os personagens oficiais da Sanrio
async function loadOfficialCharacters() {
    try {
        const response = await fetch('http://localhost:3000/characters');
        const data = await response.json();
        const grid = document.getElementById('charactersGrid');
        
        if (grid) {
            data.forEach(char => {
                const card = document.createElement('div');
                card.className = 'character-card';
                card.innerHTML = `
                    <img src="${char.image}" alt="${char.name}">
                    <h3>${char.name}</h3>
                    <p>${char.description || ''}</p>
                `;
                grid.appendChild(card);
            });
        }
    } catch (error) {
        console.error("Erro ao carregar oficiais:", error);
    }
}

// Função para carregar os SEUS personagens criados 💕
async function loadUserCharacters() {
    try {
        const response = await fetch('http://localhost:3000/api/my-characters');
        const meusDesenhos = await response.json();
        
        const section = document.getElementById('user-characters-section');
        const grid = document.getElementById('userCharactersGrid');

        if (meusDesenhos.length > 0 && grid) {
            section.style.display = 'block'; // Mostra a seção rosa
            grid.innerHTML = ''; // Limpa antes de carregar

            meusDesenhos.forEach(p => {
                const card = document.createElement('div');
                card.className = 'character-card';
                card.style.border = "2px solid #ff69b4";
                
                card.innerHTML = `
                    <img src="${p.image}" alt="${p.name}">
                    <div class="character-info">
                        <h3>${p.name}</h3>
                        <p><strong>Apelido:</strong> ${p.nickname}</p>
                        <p><strong>Ano:</strong> ${p.year}</p>
                        <small style="color: #ff69b4;">Criado por você! ✨</small>
                    </div>
                `;
                grid.appendChild(card);
            });
        }
    } catch (error) {
        console.error("Erro ao carregar seus desenhos:", error);
    }
}

// Rodar as duas funções quando a página abrir
document.addEventListener('DOMContentLoaded', () => {
    loadOfficialCharacters();
    loadUserCharacters();
});