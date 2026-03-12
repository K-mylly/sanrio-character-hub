const canvas = document.getElementById('paintCanvas');
const ctx = canvas.getContext('2d');
let painting = false;
let brushType = 'pen';

function getMousePos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

function startPosition(e) { painting = true; draw(e); }
function finishedPosition() { painting = false; ctx.beginPath(); }

function setBrush(type) {
    brushType = type;
    ctx.globalCompositeOperation = (type === 'eraser') ? 'destination-out' : 'source-over';
}

function draw(e) {
    if (!painting) return;
    const pos = getMousePos(e);
    const color = document.getElementById('colorPicker').value;

    ctx.strokeStyle = color;
    ctx.lineWidth = (brushType === 'eraser') ? 20 : 5;
    ctx.lineCap = 'round';

    if (brushType === 'soft') {
        ctx.globalAlpha = 0.2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
    } else {
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0;
    }

    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
}

canvas.addEventListener('mousedown', startPosition);
canvas.addEventListener('mouseup', finishedPosition);
canvas.addEventListener('mousemove', draw);

function openSaveModal() { document.getElementById('saveModal').style.display = 'flex'; }
function closeModal() { document.getElementById('saveModal').style.display = 'none'; }

async function confirmSave() {
    const name = document.getElementById('charName').value;
    const nick = document.getElementById('charNick').value;
    const year = document.getElementById('charYear').value;

    if (!name || !nick || !year) {
        alert("Preencha todos os campos, diva! 🎀");
        return;
    }

    const imageBase64 = canvas.toDataURL("image/png");
    const newCharacter = { name, nickname: nick, year, image: imageBase64 };

    try {
        const response = await fetch('http://localhost:3000/api/characters', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newCharacter)
        });

        if (response.ok) {
            alert("Personagem salvo com sucesso! ✨");
            // AQUI ESTÁ A MUDANÇA:
            window.location.href = "index.html"; 
        } else {
            alert("Erro ao salvar no servidor.");
        }
    } catch (error) {
        alert("Erro ao conectar com o servidor!");
    }
}