/* script.js
   Desejo das Cartas — Jogo Adulto para Casais (PWA)
   VERSÃO COM CARTEIRA SECRETA E REFINAMENTOS DE UX
*/

const BOARD_SIZES = {
  30: { cols: 6, rows: 5, name: "Jogo Rápido" },
  60: { cols: 10, rows: 6, name: "Jogo Prazeroso" },
  80: { cols: 10, rows: 8, name: "Jogo Intenso" }
};
let TOTAL_CELLS = 60;
let GRID_CONFIG = BOARD_SIZES[60];
let gameEnded = false;

const ICONS = {
  neutral: "◻️", purple: "🔥", blue: "💞", green: "🎲", orange: "🌶️",
  mini: "🎯", advance: "➡️", back: "⬅️", start: "🚩", end: "🏁"
};

const cardsPurple = [
    "Cavalgue devagar até sentir o corpo estremecer, depois acelere sem parar.", "Fique em pé apoiada na parede e receba por trás com força até gemer alto.", "Deite de costas, pernas bem abertas, e sinta o parceiro penetrar profundamente.", "Sente no colo de costas e deixe ele controlar a velocidade até gozar.", "Fique de joelhos e receba por trás, deixando-o variar entre lento e rápido.", "Faça a posição conchinha e mantenha a penetração lenta e intensa.", "Fique deitada de barriga para baixo e sinta cada estocada profunda.", "Sente no colo do parceiro em posição de lótus e gire o quadril até perder o fôlego.", "Coloque-se de quatro e deixe o parceiro segurar seus quadris até o clímax.", "Receba em posição missionária com as pernas levantadas até o limite.", "Faça oral sem as mãos até ele gozar na sua boca.", "Receba oral segurando firme a cabeça dele, guiando o ritmo.", "Alterne lambidas lentas e sucções fortes até perder o fôlego.", "Brinque com a língua nos pontos mais sensíveis até ouvir gemidos altos.", "Fique de quatro e receba oral por trás até estremecer.", "Cubra a parte íntima dele com óleo e chupe até gozar.", "Faça oral sem parar, olhando fixamente nos olhos dele.", "Alterne mordidinhas e chupadas até implorar para gozar.", "Receba oral em posição 69, estimulando ao mesmo tempo.", "Peça para ele chupar até você gozar duas vezes seguidas.", "Façam 69 de lado, prolongando o prazer até o clímax mútuo.", "Sente no rosto dele e faça 69 com total entrega.", "Faça 69 de joelhos, inclinando o corpo para o prazer mútuo.", "Realize 69 em pé, com apoio na parede, até o limite.", "Faça 69 na beira da cama, prolongando até gozarem juntos.", "Receba por trás lentamente, aumentando a intensidade aos poucos.", "Fique de quatro e deixe ele alternar entre rápido e lento.", "Receba por trás deitada na cama, com o quadril levantado.", "Receba por trás no chuveiro, de pé e apoiada na parede.", "Receba por trás segurando firme na mesa ou sofá.", "Cavalgue de costas no colo dele, deixando a penetração bem profunda.", "Deite de bruços e receba por trás com movimentos intensos.", "Receba por trás com um travesseiro embaixo do quadril para maior penetração.", "Receba por trás de joelhos, com puxadas leves de cabelo.", "Alterne oral e penetração por trás até gozar.", "Venda os olhos e deixe o parceiro explorar até o clímax.", "Amarre as mãos levemente e receba até gozar intensamente.", "Coloque o parceiro deitado e sente nele até gozar múltiplas vezes.", "Deixe-o segurar seus pulsos e comandar cada estocada.", "Inverta: hoje você domina e controla quando ele pode gozar.", "Fique por baixo enquanto ele prende suas mãos e acelera.", "Coloque as mãos dele atrás da cabeça e cavalgue sem parar.", "Alterne ordens de 'mais forte' e 'mais devagar' até o final.", "Faça sexo contra a parede, com penetração firme e sem pausa.", "Termine com uma posição onde ele fica imóvel e você comanda tudo.", "Massageie o corpo com óleo e escorregue até penetrar.", "Passe óleo entre os seios e faça o parceiro gozar.", "Passe óleo nas mãos e provoque o parceiro até ele perder o controle.", "Lubrifique bastante e receba por trás até gozar intensamente.", "Use o óleo para deixar o corpo escorregar em cima do dele.", "Peça para ele penetrar com os dedos enquanto faz oral.", "Use os dedos para provocar o clitóris até gozar, olhando para ele.", "Alterne dedos dentro de você com beijos intensos.", "Peça para ele usar a língua e os dedos ao mesmo tempo até o orgasmo.", "Penetre com os dedos e comande quando ele pode gozar.", "Provoque até o parceiro implorar para gozar, mas segure até o limite.", "Faça sexo sem parar até gozar juntos.", "Segure o orgasmo dele com pausas e depois libere no clímax.", "Faça-o gozar várias vezes seguidas, sem descanso.", "Alterne posições até gozarem juntos em duas diferentes.", "Peça para gozar dentro de você e não deixe ele parar até o final.", "Gozem juntos olhando fixamente nos olhos.", "Goze em cima dele cavalgando sem parar.", "Segure a respiração e goze intensamente na penetração.", "Prolonguem o sexo até gozar de exaustão.", "A Libélula: deitada de lado, recebendo penetração por trás suave.", "A Balança: você apoiada nos braços, ele segurando suas pernas.", "A Cadeira do Rei: ele sentado em cadeira, você cavalgando até gozar.", "O Arado: você deitada com pernas sobre os ombros dele, profunda.", "O X: cruzados de lado, mantendo contato visual no clímax.", "O Cavalo Marinho: sentada de frente, encaixada sobre ele com força.", "A Ponte Invertida: você arqueada para trás enquanto ele penetra.", "O Pêndulo: ele em pé balançando você enquanto penetra.", "O Abraço Selvagem: colados de frente, sem pausa até gozar.", "A Asa: deitada de lado, uma perna levantada para ele penetrar fundo.", "Termine gozando no chuveiro, sentindo a água misturar tudo.", "Faça oral até ele gozar na sua boca e engula olhando nos olhos.", "Gozem juntos na cama, sem parar até cair de exaustão.", "Receba por trás até gozar com gemidos altos.", "Goze em cima dele e não saia até sentir o último tremor.", "Gozem no espelho, olhando fixamente o reflexo.", "Alterne oral e vaginal até gozar duas vezes.", "Goze em posição de lótus, bem colada ao corpo dele.", "Faça-o gozar dentro e continue até ter outro orgasmo.", "Goze segurando firme nas costas dele, arranhando.", "Negue o orgasmo por 5 minutos, só libere quando pedir.", "Faça sexo intenso sem gozar por 10 minutos, depois entregue-se.", "O parceiro deve gozar apenas depois de você.", "Quem gozar primeiro deve continuar até o outro gozar também.", "Controle a respiração até intensificar o orgasmo.", "Goze em posição de quatro, sendo puxada firme pelos quadris.", "Goze deitada de costas, com ele segurando suas pernas no alto.", "Goze cavalgando até perder a força no corpo.", "Goze em posição 69, simultaneamente.", "Goze em posição de conchinha, sussurrando no ouvido.", "Gozem juntos em posição missionária intensa.", "Goze apoiada na parede, penetrada por trás.", "Gozem alternando intensidade: lento → rápido até o fim.", "Goze no colo dele, em posição reversa, olhando para trás.", "Finalize gozando múltiplas vezes, até não aguentarem mais."
];
const cardsBlue = [
    "Qual foi o momento mais marcante que já vivemos juntos até hoje?", "Se você tivesse que escolher um lugar no mundo para vivermos um mês de amor, qual seria?", "Qual é a memória mais quente que você guarda de nós dois?", "O que você mais admira em mim que nunca me disse em voz alta?", "Se tivéssemos que escolher uma música como a trilha do nosso amor, qual seria?", "Qual detalhe do meu corpo você mais ama e por quê?", "O que você sente falta quando estamos longe um do outro?", "Qual foi o maior aprendizado que nosso relacionamento já te trouxe?", "Se pudesse reviver uma das nossas noites juntos, qual escolheria?", "Quando você percebe que estou te desejando, o que mais te excita?", "O que você acha que só nós dois entendemos e ninguém mais poderia compreender?", "Como você imagina nossa vida íntima daqui a 10 anos?", "Qual foi o momento mais engraçado que tivemos na cama?", "Se pudesse me surpreender com um gesto romântico agora, o que faria?", "Qual é o segredo do nosso desejo não acabar?", "O que mais te dá tesão: meu toque, meu olhar ou minha voz?", "Qual é a fantasia que você sempre quis realizar comigo mas nunca pediu?", "Se eu fosse um sabor, qual seria e como você me degustaria?", "Qual é a lembrança mais erótica que você guarda de nós?", "O que você sente quando eu sussurro no seu ouvido?", "Se nossa vida fosse um livro de romance erótico, qual seria o título?", "Qual gesto pequeno meu faz você se sentir mais amado?", "Se tivéssemos uma noite sem limites, o que você pediria primeiro?", "Qual é a parte do meu corpo que mais te provoca só de olhar?", "O que mais te surpreendeu em mim depois que nos conhecemos intimamente?", "Qual é a maior loucura que você toparia fazer comigo sem pensar duas vezes?", "O que você sente quando me vê se despindo?", "Qual foi a primeira vez que você percebeu que me desejava de verdade?", "Como você definiria nossa química em uma única palavra?", "Se pudesse me dar um presente íntimo hoje, qual seria?"
];
const cardsGreen = [
    "Dê um beijo demorado no pescoço do parceiro até arrepiar.", "Massageie os ombros e costas com carinho.", "Faça um strip tease lento, tirando apenas uma peça de roupa.", "Deite no colo do parceiro e receba carícias no cabelo.", "Beije o corpo do parceiro da boca até o umbigo.", "Encoste testa com testa e respirem juntos por um minuto.", "Faça cócegas leves no corpo do parceiro até ouvir risadas.", "Dance lentamente, colados, sem música.", "Escreva uma palavra de amor na pele do parceiro com beijos.", "Segure as mãos do parceiro e diga uma frase erótica ao ouvido.", "Lamba suavemente os lábios do parceiro sem beijar.", "Beije lentamente o pescoço e a orelha até ouvir gemidos.", "Passe a mão suavemente pelo corpo do parceiro com olhos fechados.", "Diga três palavras que resumem o que você sente nesse momento.", "Dê um beijo intenso como se fosse o último."
];
const cardsOrange = [
    "Dê um beijo molhado no pescoço até arrepiar e vá descendo lentamente até as coxas.", "Mordisque a orelha e diga uma ordem safada que o parceiro terá que cumprir depois.", "Toque e provoque 3 partes íntimas diferentes usando apenas a boca.", "Faça sexo oral até o parceiro gemer alto, depois pare de repente e sorria.", "Fale uma fantasia secreta no ouvido e provoque como se fosse realizá-la agora.", "Lamba o corpo inteiro do parceiro lentamente até chegar na virilha.", "Escolha uma parte íntima e chupe devagar, sem pressa, apenas para provocar.", "Simule sua posição sexual favorita e peça para o parceiro adivinhar.", "Tire uma peça de roupa bem devagar, olhando fixamente nos olhos, como num strip tease.", "Dê beijos molhados demorados nas partes íntimas sem usar as mãos.", "Use apenas a ponta da língua em um ponto erógeno até o parceiro perder o controle.", "Sente no colo do parceiro e se mova devagar, sem deixar penetrar de verdade.", "Passe os lábios bem devagar pelas partes íntimas, sem abrir a boca.", "Faça um strip tease ousado, mas pare antes da última peça, deixando o parceiro implorar.", "Fique de quatro em posição provocante e peça para o parceiro só olhar sem tocar."
];

const CARDS = { purple: cardsPurple, blue: cardsBlue, green: cardsGreen, orange: cardsOrange };
const shuffledCards = {};

let gameState = { currentScreen: 'welcome', boardSize: null, players: { male: { name: '', challenges: [] }, female: { name: '', challenges: [] } } };
let players = [], currentPlayerIndex = 0, cells = [], wallet = [], miniChallengesPool = [], audioCtx = null, isAnimating = false;

function initAudio() { if (audioCtx) return; try { audioCtx = new(window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; } }
function beep(freq = 440, dur = 0.12, type = "sine", vol = 0.05) { if (!audioCtx) return; const o = audioCtx.createOscillator(); const g = audioCtx.createGain(); o.type = type; o.frequency.value = freq; g.gain.value = vol; o.connect(g); g.connect(audioCtx.destination); o.start(); setTimeout(() => o.stop(), dur * 1000); }
function playDiceRollSound() { beep(600, 0.05); setTimeout(() => beep(720, 0.05), 60); setTimeout(() => beep(840, 0.05), 120); }
function playCardOpenSound() { beep(520, 0.12); setTimeout(() => beep(660, 0.08), 120); }
function playStepSound() { beep(520, 0.06, "sine", 0.03); }
function shuffleArray(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }

function initializeSetupScreens() {
    document.getElementById('startGameBtn')?.addEventListener('click', () => showScreen('boardSize'));
    document.querySelectorAll('.board-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.board-option').forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            gameState.boardSize = parseInt(this.dataset.size);
            document.getElementById('confirmBoardBtn').disabled = false;
        });
    });
    document.getElementById('confirmBoardBtn')?.addEventListener('click', () => { if (gameState.boardSize) showScreen('maleSetup'); });
    document.getElementById('addMaleChallengeBtn')?.addEventListener('click', () => addChallengeInput('maleChallenges'));
    document.getElementById('confirmMaleBtn')?.addEventListener('click', () => {
        const name = document.getElementById('maleName').value.trim();
        if (!name) { alert('Por favor, digite um nome!'); return; }
        gameState.players.male.name = name;
        gameState.players.male.challenges = getChallengesFromInputs('maleChallenges');
        showScreen('femaleSetup');
    });
    document.getElementById('addFemaleChallengeBtn')?.addEventListener('click', () => addChallengeInput('femaleChallenges'));
    document.getElementById('confirmFemaleBtn')?.addEventListener('click', () => {
        const name = document.getElementById('femaleName').value.trim();
        if (!name) { alert('Por favor, digite um nome!'); return; }
        gameState.players.female.name = name;
        gameState.players.female.challenges = getChallengesFromInputs('femaleChallenges');
        document.getElementById('maleNamePreview').textContent = gameState.players.male.name;
        document.getElementById('femaleNamePreview').textContent = gameState.players.female.name;
        showScreen('gameStart');
    });
    document.getElementById('enterGameBtn')?.addEventListener('click', startGame);
}

function showScreen(screenName) {
    document.querySelectorAll('.setup-screen').forEach(screen => screen.classList.remove('active'));
    document.getElementById('gameScreen')?.classList.remove('active');
    if (screenName === 'game') {
        document.getElementById('gameScreen')?.classList.add('active');
    } else {
        document.getElementById(screenName + 'Screen')?.classList.add('active');
    }
    gameState.currentScreen = screenName;
}

function addChallengeInput(containerId) {
    const container = document.getElementById(containerId);
    const count = container.querySelectorAll('.challenge-input').length;
    if (count >= 8) { alert('Máximo de 8 desafios por jogador!'); return; }
    const newChallenge = document.createElement('div');
    newChallenge.className = 'challenge-input';
    newChallenge.innerHTML = `<input type="text" placeholder="Desafio secreto ${count + 1}..." maxlength="100">`;
    container.appendChild(newChallenge);
}

function getChallengesFromInputs(containerId) {
    return Array.from(document.getElementById(containerId).querySelectorAll('input')).map(input => input.value.trim()).filter(Boolean);
}

function startGame() {
    showScreen('game');
    TOTAL_CELLS = gameState.boardSize;
    GRID_CONFIG = BOARD_SIZES[TOTAL_CELLS];
    players = [
        { name: gameState.players.male.name, color: "#e74c3c", pos: 1, emoji: '👨' },
        { name: gameState.players.female.name, color: "#2ecc71", pos: 1, emoji: '👩' }
    ];
    miniChallengesPool = [...gameState.players.male.challenges, ...gameState.players.female.challenges];
    for (const k in CARDS) shuffledCards[k] = shuffleArray(CARDS[k].slice());
    wallet = []; gameEnded = false; currentPlayerIndex = 0; isAnimating = false;
    buildBoard();
    updatePlayersList();
    updateWalletUI();
    toggleRollButton(true);
}

function getCellCounts(total) {
    const base = {
        30: { purple: 8, blue: 6, green: 4, orange: 4, mini: 3, advance: 2, back: 2, neutral: 1 },
        60: { purple: 15, blue: 12, green: 8, orange: 8, mini: 6, advance: 4, back: 3, neutral: 4 },
        80: { purple: 20, blue: 18, green: 12, orange: 10, mini: 6, advance: 6, back: 4, neutral: 4 }
    };
    return JSON.parse(JSON.stringify(base[total] || base[60]));
}

function buildBoard() {
    cells = [];
    const counts = getCellCounts(TOTAL_CELLS);
    const totalMiniChallenges = miniChallengesPool.length;
    if (totalMiniChallenges > 0) {
        const originalMiniCount = counts.mini;
        const difference = totalMiniChallenges - originalMiniCount;
        counts.mini = totalMiniChallenges;
        counts.neutral -= difference;
        if (counts.neutral < 0) counts.neutral = 0;
    }
    let cellTypes = [];
    for (const [type, count] of Object.entries(counts)) {
        for (let i = 0; i < count; i++) cellTypes.push(type);
    }
    cellTypes = shuffleArray(cellTypes);
    const positions = [];
    for (let row = GRID_CONFIG.rows - 1; row >= 0; row--) {
        const leftToRight = ((GRID_CONFIG.rows - 1) - row) % 2 === 0;
        if (leftToRight) {
            for (let col = 0; col < GRID_CONFIG.cols; col++) positions.push({ r: row, c: col });
        } else {
            for (let col = GRID_CONFIG.cols - 1; col >= 0; col--) positions.push({ r: row, c: col });
        }
    }
    for (let i = 0; i < TOTAL_CELLS; i++) {
        const pos = positions[i] || { r: 0, c: 0 };
        const category = cellTypes[i] || "neutral";
        cells.push({ idx: i + 1, r: pos.r, c: pos.c, category, icon: ICONS[category] || ICONS.neutral });
    }
    if (cells[0]) { cells[0].category = "start"; cells[0].icon = ICONS.start; }
    if (cells[TOTAL_CELLS - 1]) { cells[TOTAL_CELLS - 1].category = "end"; cells[TOTAL_CELLS - 1].icon = ICONS.end; }
    renderGrid();
}

function renderGrid() {
    const board = document.getElementById("board");
    board.innerHTML = "";
    const grid = document.createElement("div");
    grid.className = `grid size-${TOTAL_CELLS}`;
    for (let r = 0; r < GRID_CONFIG.rows; r++) {
        for (let c = 0; c < GRID_CONFIG.cols; c++) {
            const cellObj = cells.find(s => s.r === r && s.c === c) || { idx: "", category: "neutral", icon: ICONS.neutral };
            const cellDiv = document.createElement("div");
            cellDiv.className = `cell ${cellObj.category}`;
            cellDiv.innerHTML = `<div class="idx">${cellObj.idx}</div><div class="icon">${cellObj.icon}</div>`;
            cellDiv.dataset.idx = cellObj.idx;
            grid.appendChild(cellDiv);
        }
    }
    board.appendChild(grid);
    placeAllPlayers();
    updatePlayersList();
}

function placeAllPlayers() {
    document.querySelectorAll(".cell .pebble").forEach(p => p.remove());
    players.forEach((p, index) => placePlayer(p, index));
}

function placePlayer(player, index) {
    const cell = document.querySelector(`.cell[data-idx='${player.pos}']`);
    if (!cell) return;
    const peb = document.createElement("div");
    peb.className = `pebble player-${index}`;
    peb.style.background = player.color;
    peb.textContent = player.emoji;
    peb.title = player.name;
    cell.appendChild(peb);
}

function updatePlayersList() {
    const list = document.getElementById("playersList");
    list.innerHTML = "";
    players.forEach((p, idx) => {
        const div = document.createElement("div");
        div.style.cssText = "display:flex; align-items:center; gap:10px; margin-bottom:8px; justify-content:space-between;";
        const info = document.createElement("div");
        info.style.cssText = "display:flex; align-items:center; gap:10px;";
        const playerIcon = document.createElement("div");
        playerIcon.style.cssText = "font-size: 24px; width: 24px; text-align: center; line-height: 1;";
        playerIcon.textContent = p.emoji;
        const nameInfo = document.createElement("div");
        nameInfo.innerHTML = `<strong style="color:#fff">${p.name}</strong><div style="font-size:12px;color:var(--muted)">Posição: ${p.pos}</div>`;
        info.appendChild(playerIcon);
        info.appendChild(nameInfo);
        div.appendChild(info);
        if (idx === currentPlayerIndex) {
            div.style.background = "linear-gradient(90deg, rgba(255,255,255,0.01), rgba(255,255,255,0.00))";
            div.style.padding = "8px";
            div.style.borderRadius = "8px";
        }
        list.appendChild(div);
    });
}

function toggleRollButton(enabled) {
    const dice = document.getElementById("dice3D");
    if (dice) {
        dice.style.pointerEvents = enabled ? 'auto' : 'none';
        dice.style.opacity = enabled ? '1' : '0.6';
    }
}

function rollDice() {
    if (isAnimating || gameEnded) return;
    isAnimating = true;
    toggleRollButton(false);
    initAudio();
    playDiceRollSound();
    const dice = document.getElementById("dice3D");
    dice.classList.add("rolling");
    setTimeout(() => {
        dice.classList.remove("rolling");
        const result = Math.floor(Math.random() * 6) + 1;
        updateDiceResult(result);
        showPlayerTurnNotice(players[currentPlayerIndex].name, result);
        setTimeout(() => processMove(result), 900);
    }, 1200);
}

function updateDiceResult(result) {
    const diceSymbols = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
    const faces = document.querySelectorAll(".dice-face");
    faces.forEach((face, index) => face.textContent = diceSymbols[(index + result - 1) % 6]);
}

function showPlayerTurnNotice(name, result) {
    const notice = document.createElement("div");
    notice.className = "special-message";
    notice.innerHTML = `<h3>🎲 ${name}</h3><p>Tirou ${result}!</p>`;
    document.body.appendChild(notice);
    setTimeout(() => notice.classList.add("visible"), 50);
    setTimeout(() => { notice.classList.remove("visible"); setTimeout(() => notice.remove(), 300); }, 1400);
}

function processMove(steps) {
    const player = players[currentPlayerIndex];
    let target = Math.min(player.pos + steps, TOTAL_CELLS);
    animatePlayerMove(player, player.pos, target).then(() => {
        player.pos = target;
        placeAllPlayers();
        updatePlayersList();
        handleLanding(player);
    });
}

function animatePlayerMove(player, from, to) {
    return new Promise(resolve => {
        let cur = from;
        const loop = () => {
            if (cur >= to) { resolve(); return; }
            cur++; player.pos = cur; placeAllPlayers(); playStepSound();
            setTimeout(loop, 200);
        };
        setTimeout(loop, 150);
    });
}

function handleLanding(player) {
    const cell = cells.find(c => c.idx === player.pos);
    if (!cell) { nextPlayerTurn(); return; }
    const category = cell.category;
    if (["purple", "blue", "green", "orange", "mini"].includes(category)) {
        let text;
        if (category === 'mini') {
            text = miniChallengesPool.length > 0 ? miniChallengesPool[Math.floor(Math.random() * miniChallengesPool.length)] : "Crie um desafio agora!";
            showCardPresenter({ category, text, player });
        } else if (category === 'purple') {
            drawCardForCategory('purple');
            updateWalletUI();
            showSpecialMessage("🔥 Carta roxa guardada!", () => nextPlayerTurn());
        } else {
            text = drawCardForCategory(category);
            showCardPresenter({ category, text, player });
        }
    } else {
        switch (category) {
            case "advance": showSpecialMessage("➡️ Avance 3 casas", () => autoMove(player, 3)); break;
            case "back": showSpecialMessage("⬅️ Volte 2 casas", () => autoMove(player, -2)); break;
            case "end": showVictory(player); break;
            default: setTimeout(nextPlayerTurn, 1000); break;
        }
    }
}

function showSpecialMessage(message, callback) {
    const el = document.createElement("div");
    el.className = "special-message";
    el.innerHTML = `<h3>${message}</h3>`;
    document.body.appendChild(el);
    setTimeout(() => el.classList.add("visible"), 30);
    setTimeout(() => { el.classList.remove("visible"); setTimeout(() => { el.remove(); if (callback) callback(); }, 250); }, 1600);
}

function autoMove(player, delta) {
    const from = player.pos; let to = Math.max(1, Math.min(player.pos + delta, TOTAL_CELLS));
    animatePlayerMove(player, from, to).then(() => {
        player.pos = to;
        placeAllPlayers();
        updatePlayersList();
        setTimeout(() => handleLanding(player), 300);
    });
}

function drawCardForCategory(category) {
    if (!shuffledCards[category] || shuffledCards[category].length === 0) {
        shuffledCards[category] = shuffleArray(CARDS[category].slice());
    }
    const card = shuffledCards[category].pop();
    if (category === 'purple' && card) {
        wallet.push({ card: card, fromPlayer: players[currentPlayerIndex].name });
    }
    return card || `Carta de ${category}`;
}

function showCardPresenter({ category, text, onCloseCallback }) {
    isAnimating = true;
    toggleRollButton(false);
    playCardOpenSound();
    const presenter = document.createElement('div'); presenter.className = 'card-presenter';
    presenter.innerHTML = `<div class="card-presenter-inner"><div class="card-face front"><div style="font-size:8rem">${ICONS[category]}</div></div><div class="card-face back ${category}"><div class="card-content-header"><div class="card-content-icon">${ICONS[category]}</div><div class="card-content-category">${getCategoryName(category)}</div></div><div class="card-content-body">${text}</div><div class="card-content-actions"><button class="btn primary">Ok, entendi!</button></div></div></div>`;
    document.body.appendChild(presenter);
    const closePresenter = () => {
        presenter.classList.remove('visible');
        setTimeout(() => {
            presenter.remove();
            if (onCloseCallback) onCloseCallback();
            else nextPlayerTurn();
        }, 300);
    };
    presenter.querySelector('.btn.primary').onclick = closePresenter;
    setTimeout(() => {
        presenter.classList.add('visible');
        presenter.querySelector('.card-presenter-inner').classList.add('flipped');
    }, 50);
}

function getCategoryName(category) {
    const names = { purple: "SUPER PICANTE", blue: "INTIMIDADE", green: "SENSUAL LEVE", orange: "PICANTE", mini: "MINI DESAFIO" };
    return names[category] || category.toUpperCase();
}

function nextPlayerTurn() {
    if (gameEnded) return;
    currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
    updatePlayersList();
    isAnimating = false;
    toggleRollButton(true);
}

function showVictory(player) {
    gameEnded = true;
    toggleRollButton(false);
    const victoryMsg = document.createElement('div'); victoryMsg.className = 'card-presenter visible';
    victoryMsg.innerHTML = `<div class="popup-inner" style="text-align:center;"><h2>🏆 VITÓRIA PARA AMBOS! 😏</h2><p style="font-size:1.2rem;margin:20px 0;">${player.name} chegou ao fim do tabuleiro!<br><strong>Agora o verdadeiro jogo vai começar...</strong></p><div style="display:flex;gap:10px;justify-content:center;margin-top:20px;"><button id="victoryNewGame" class="btn ghost">Novo Jogo</button><button id="victoryOpenWallet" class="btn primary">🔓 Abrir Carteira Misteriosa</button></div></div>`;
    document.body.appendChild(victoryMsg);
    document.getElementById('victoryNewGame').onclick = () => { victoryMsg.remove(); resetGame(); };
    document.getElementById('victoryOpenWallet').onclick = () => { victoryMsg.remove(); openWallet(true); };
    updateWalletUI();
}

function updateWalletUI() {
    document.getElementById("walletCount").textContent = wallet.length;
    document.getElementById("viewWalletBtn").disabled = !gameEnded;
}

function openWallet(isVictory = false) {
    const popup = document.getElementById("walletPopup");
    const walletList = document.getElementById("walletList");
    const openAllBtn = document.getElementById("openAllPurple");
    const secretWalletBtn = document.getElementById("openSecretWalletBtn");
    walletList.innerHTML = '';
    
    secretWalletBtn.style.display = isVictory ? 'inline-block' : 'none';

    if (wallet.length === 0 && isVictory) {
        walletList.innerHTML = `<div style="color:var(--muted);text-align:center;padding:40px;">Nenhuma carta 🔥 foi coletada. Que tal explorar a Carteira Secreta?</div>`;
    } else {
        wallet.forEach((w) => {
            const container = document.createElement('div'); container.className = 'wallet-card-container';
            container.innerHTML = `<div class="wallet-card"><div class="wallet-card-face wallet-card-face-front">🔥</div><div class="wallet-card-face wallet-card-face-back">${w.card}</div></div>`;
            container.onclick = () => showCardPresenter({ category: 'purple', text: w.card, onCloseCallback: () => { isAnimating = false; } });
            walletList.appendChild(container);
        });
    }

    openAllBtn.onclick = () => {
        walletList.querySelectorAll('.wallet-card').forEach(cardEl => cardEl.classList.add('is-flipped'));
        openAllBtn.disabled = true;
    };
    
    showPopup('walletPopup');
}

function openSecretWallet() {
    const secretPopup = document.getElementById("secretWalletPopup");
    const secretList = document.getElementById("secretWalletList");
    secretList.innerHTML = ''; // Limpa a lista antes de popular

    CARDS.purple.forEach(cardText => {
        const container = document.createElement('div');
        container.className = 'wallet-card-container';
        container.innerHTML = `<div class="wallet-card"><div class="wallet-card-face wallet-card-face-front">🔥</div><div class="wallet-card-face wallet-card-face-back">${cardText}</div></div>`;
        container.onclick = () => showCardPresenter({ category: 'purple', text: cardText, onCloseCallback: () => { isAnimating = false; } });
        secretList.appendChild(container);
    });
    
    hidePopup('walletPopup');
    showPopup('secretWalletPopup');
}

function showPopup(id) { document.getElementById(id)?.classList.remove("hidden"); }
function hidePopup(id) { document.getElementById(id)?.classList.add("hidden"); }

function resetGame() {
    wallet = []; miniChallengesPool = []; players = [];
    currentPlayerIndex = 0; gameEnded = false; isAnimating = false;
    document.getElementById('playersList').innerHTML = '';
    document.getElementById('board').innerHTML = '';
    updateWalletUI();
    showScreen('welcome');
}

function setupResponsiveMenu() {
    const menuToggle = document.getElementById("menuToggle");
    const leftPanel = document.getElementById("leftPanel");
    if (!menuToggle || !leftPanel) return;
    menuToggle.addEventListener("click", (e) => { e.stopPropagation(); leftPanel.classList.toggle("open"); });
    document.addEventListener("click", (e) => { if (!leftPanel.contains(e.target) && !menuToggle.contains(e.target)) leftPanel.classList.remove("open"); });
}

document.addEventListener("DOMContentLoaded", () => {
    document.body.addEventListener("click", initAudio, { once: true });
    initializeSetupScreens();
    showScreen('welcome');
    document.getElementById("dice3D")?.addEventListener("click", rollDice);
    document.getElementById("newGameBtn")?.addEventListener("click", resetGame);
    document.getElementById("viewWalletBtn")?.addEventListener("click", () => openWallet(gameEnded));
    document.getElementById("openSecretWalletBtn")?.addEventListener("click", openSecretWallet);
    setupResponsiveMenu();
    document.addEventListener("keydown", (e) => {
        if (e.code !== "Space" || isAnimating || gameState.currentScreen !== 'game') return;
        e.preventDefault();
        rollDice();
    });
});