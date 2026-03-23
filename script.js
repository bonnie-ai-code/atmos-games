// Game Data
const games = [
    {
        id: 1,
        title: "Tetris",
        description: "Classic block-stacking puzzle game. Fit the blocks together to clear lines and score points!",
        category: "puzzle",
        icon: "🧱",
        plays: 1250,
        rating: 4.8
    },
    {
        id: 2,
        title: "Space Invaders",
        description: "Defend Earth from waves of alien invaders in this classic arcade shooter.",
        category: "arcade",
        icon: "👾",
        plays: 980,
        rating: 4.7
    },
    {
        id: 3,
        title: "Snake",
        description: "Guide the snake to eat apples and grow longer. Don't hit the walls or yourself!",
        category: "arcade",
        icon: "🐍",
        plays: 2100,
        rating: 4.5
    },
    {
        id: 4,
        title: "Memory Match",
        description: "Test your memory by matching pairs of cards. Challenge yourself to beat your best time!",
        category: "puzzle",
        icon: "🃏",
        plays: 750,
        rating: 4.6
    },
    {
        id: 5,
        title: "Pong",
        description: "The classic table tennis game. Play against the computer or a friend!",
        category: "action",
        icon: "🏓",
        plays: 560,
        rating: 4.4
    },
    {
        id: 6,
        title: "Flappy Bird",
        description: "Navigate the bird through obstacles. How far can you fly?",
        category: "action",
        icon: "🐦",
        plays: 3200,
        rating: 4.3
    }
];

// State
let currentUser = {
    name: "Player",
    avatar: "🎮",
    gamesPlayed: 42,
    totalScore: 15420,
    rank: "Gold"
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    
    if (path.includes('profile.html')) {
        loadProfile();
    } else if (path.includes('leaderboard.html')) {
        loadLeaderboard();
    } else {
        loadGames();
    }
});

// Load Games
function loadGames() {
    const grid = document.getElementById('gamesGrid');
    if (!grid) return;

    renderGames(games);

    // Category filtering
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.dataset.category;
            const filtered = category === 'all' 
                ? games 
                : games.filter(g => g.category === category);
            renderGames(filtered);
        });
    });
}

function renderGames(gamesToRender) {
    const grid = document.getElementById('gamesGrid');
    grid.innerHTML = gamesToRender.map(game => `
        <div class="game-card" onclick="openGame(${game.id})">
            <div class="game-image">${game.icon}</div>
            <div class="game-info">
                <h3>${game.title}</h3>
                <p>${game.description}</p>
                <span class="category-tag">${game.category}</span>
                <div class="game-meta">
                    <span>👁 ${game.plays}</span>
                    <span>⭐ ${game.rating}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Open Game
function openGame(gameId) {
    const game = games.find(g => g.id === gameId);
    if (!game) return;
    
    // Simple game launcher - in production, this would load actual games
    alert(`Launching ${game.title}... (Game implementation coming soon!)`);
}

// Profile
function loadProfile() {
    const container = document.getElementById('profileContent');
    if (!container) return;

    container.innerHTML = `
        <div class="profile-header">
            <div class="avatar">${currentUser.avatar}</div>
            <div class="profile-info">
                <h2>${currentUser.name}</h2>
                <p>Rank: ${currentUser.rank}</p>
            </div>
        </div>
        <div class="profile-stats">
            <div class="stat-card">
                <h3>${currentUser.gamesPlayed}</h3>
                <p>Games Played</p>
            </div>
            <div class="stat-card">
                <h3>${currentUser.totalScore.toLocaleString()}</h3>
                <p>Total Score</p>
            </div>
            <div class="stat-card">
                <h3>${currentUser.rank}</h3>
                <p>Current Rank</p>
            </div>
        </div>
    `;
}

// Leaderboard
function loadLeaderboard() {
    const table = document.getElementById('leaderboardBody');
    if (!table) return;

    const leaderboard = [
        { rank: 1, name: "ProGamer99", score: 45000, games: 156 },
        { rank: 2, name: "TetrisMaster", score: 42500, games: 142 },
        { rank: 3, name: "ArcadeKing", score: 41000, games: 138 },
        { rank: 4, name: "SpeedRunner", score: 38500, games: 120 },
        { rank: 5, name: "CasualPlayer", score: 35000, games: 98 },
        { rank: 6, name: "BrainTeaser", score: 32000, games: 89 },
        { rank: 7, name: "RetroFan", score: 29500, games: 76 },
        { rank: 8, name: "GameWizard", score: 28000, games: 72 },
        { rank: 9, name: "PixelHunter", score: 25500, games: 65 },
        { rank: 10, name: "JoystickJoe", score: 23000, games: 58 }
    ];

    table.innerHTML = leaderboard.map(player => `
        <tr>
            <td class="rank rank-${player.rank}">#${player.rank}</td>
            <td>${player.name}</td>
            <td>${player.score.toLocaleString()}</td>
            <td>${player.games}</td>
        </tr>
    `).join('');
}