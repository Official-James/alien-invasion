const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 1200;
canvas.height = 700;

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
    if (audioCtx.state === 'suspended') return;
    
    switch(type) {
        case 'shoot':
            const shootOsc = audioCtx.createOscillator();
            const shootGain = audioCtx.createGain();
            shootOsc.connect(shootGain);
            shootGain.connect(audioCtx.destination);
            shootOsc.type = 'square';
            shootOsc.frequency.setValueAtTime(800, audioCtx.currentTime);
            shootOsc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.1);
            shootGain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            shootGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
            shootOsc.start(audioCtx.currentTime);
            shootOsc.stop(audioCtx.currentTime + 0.1);
            break;
        case 'targetHit':
            const targetOsc = audioCtx.createOscillator();
            const targetGain = audioCtx.createGain();
            targetOsc.connect(targetGain);
            targetGain.connect(audioCtx.destination);
            targetOsc.type = 'sine';
            targetOsc.frequency.setValueAtTime(600, audioCtx.currentTime);
            targetOsc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.15);
            targetGain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            targetGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
            targetOsc.start(audioCtx.currentTime);
            targetOsc.stop(audioCtx.currentTime + 0.15);
            break;
        case 'pickup':
            const pickupOsc = audioCtx.createOscillator();
            const pickupGain = audioCtx.createGain();
            pickupOsc.connect(pickupGain);
            pickupGain.connect(audioCtx.destination);
            pickupOsc.type = 'sine';
            pickupOsc.frequency.setValueAtTime(400, audioCtx.currentTime);
            pickupOsc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.1);
            pickupGain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            pickupGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
            pickupOsc.start(audioCtx.currentTime);
            pickupOsc.stop(audioCtx.currentTime + 0.1);
            break;
        case 'hurt':
            const hurtOsc = audioCtx.createOscillator();
            const hurtGain = audioCtx.createGain();
            hurtOsc.connect(hurtGain);
            hurtGain.connect(audioCtx.destination);
            hurtOsc.type = 'sawtooth';
            hurtOsc.frequency.setValueAtTime(200, audioCtx.currentTime);
            hurtOsc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.2);
            hurtGain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            hurtGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
            hurtOsc.start(audioCtx.currentTime);
            hurtOsc.stop(audioCtx.currentTime + 0.2);
            break;
        case 'levelComplete':
            const notes = [523, 659, 784, 1047];
            notes.forEach((freq, i) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.type = 'sine';
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(0.1, audioCtx.currentTime + i * 0.1);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + i * 0.1 + 0.2);
                osc.start(audioCtx.currentTime + i * 0.1);
                osc.stop(audioCtx.currentTime + i * 0.1 + 0.2);
            });
            break;
        case 'gameOver':
            const sadNotes = [400, 350, 300, 250];
            sadNotes.forEach((freq, i) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.type = 'sawtooth';
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(0.1, audioCtx.currentTime + i * 0.2);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + i * 0.2 + 0.3);
                osc.start(audioCtx.currentTime + i * 0.2);
                osc.stop(audioCtx.currentTime + i * 0.2 + 0.3);
            });
            break;
        case 'enemyShoot':
            const enemyOsc = audioCtx.createOscillator();
            const enemyGain = audioCtx.createGain();
            enemyOsc.connect(enemyGain);
            enemyGain.connect(audioCtx.destination);
            enemyOsc.type = 'triangle';
            enemyOsc.frequency.setValueAtTime(300, audioCtx.currentTime);
            enemyOsc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.15);
            enemyGain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            enemyGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
            enemyOsc.start(audioCtx.currentTime);
            enemyOsc.stop(audioCtx.currentTime + 0.15);
            break;
        case 'luckyBox':
            const luckyNotes = [523, 659, 784, 880, 1047];
            luckyNotes.forEach((freq, i) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.type = 'sine';
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(0.12, audioCtx.currentTime + i * 0.08);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + i * 0.08 + 0.15);
                osc.start(audioCtx.currentTime + i * 0.08);
                osc.stop(audioCtx.currentTime + i * 0.08 + 0.15);
            });
            break;
        case 'enemyKill':
            const killOsc = audioCtx.createOscillator();
            const killGain = audioCtx.createGain();
            killOsc.connect(killGain);
            killGain.connect(audioCtx.destination);
            killOsc.type = 'square';
            killOsc.frequency.setValueAtTime(200, audioCtx.currentTime);
            killOsc.frequency.exponentialRampToValueAtTime(50, audioCtx.currentTime + 0.3);
            killGain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            killGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
            killOsc.start(audioCtx.currentTime);
            killOsc.stop(audioCtx.currentTime + 0.3);
            break;
        case 'duck':
            const duckOsc = audioCtx.createOscillator();
            const duckGain = audioCtx.createGain();
            duckOsc.connect(duckGain);
            duckGain.connect(audioCtx.destination);
            duckOsc.type = 'sine';
            duckOsc.frequency.setValueAtTime(600, audioCtx.currentTime);
            duckOsc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.25);
            duckGain.gain.setValueAtTime(0.12, audioCtx.currentTime);
            duckGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.25);
            duckOsc.start(audioCtx.currentTime);
            duckOsc.stop(audioCtx.currentTime + 0.25);
            break;
    }
}

const TREE_ZONE_WIDTH = 80;
const BUILDING_ZONE_WIDTH = 120;

const GameState = {
    START: 'start',
    COUNTDOWN: 'countdown',
    PLAYING: 'playing',
    LEVEL_BREAK: 'levelBreak',
    GAME_OVER: 'gameOver'
};

const weapons = {
    handgun: { name: 'Handgun', cooldown: 400, damage: 25, speed: 12, color: '#ff6600', bulletSize: 6 },
    knife: { name: 'Knife', cooldown: 300, damage: 50, range: 60, color: '#ffffff' },
    shotgun: { name: 'Shotgun', cooldown: 500, damage: 15, pellets: 5, spread: 0.3, speed: 10, color: '#ffcc00', bulletSize: 4 },
    machinegun: { name: 'Machine Gun', cooldown: 80, damage: 10, speed: 14, color: '#ffff00', bulletSize: 4 },
    flamethrower: { name: 'Flame Thrower', cooldown: 30, damage: 3, speed: 8, color: '#ff4500', bulletSize: 8 },
    sniper: { name: 'Sniper', cooldown: 800, damage: 100, speed: 25, color: '#ff0000', bulletSize: 4, piercing: true }
};

const weaponList = ['handgun', 'knife', 'shotgun', 'machinegun', 'flamethrower', 'sniper'];

let gameState = GameState.START;
let level = 1;
let score = 0;
let countdownTimer = 5;
let levelBreakTimer = 5;
let levelDamageTaken = false;
let timeSurvived = 0;
let luckyBoxTimer = 0;
let luckyBox = null;
let knifeSlash = null;
let shootersKilled = 0;

let keys = {};
let mouseX = 0;
let mouseY = 0;
let mouseDown = false;
let lastShotTime = 0;

const player = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 25,
    speed: 4,
    health: 100,
    maxHealth: 100,
    armour: 0,
    maxArmour: 50,
    angle: 0,
    bobOffset: 0,
    weapon: 'handgun'
};

let targets = [];
let enemies = [];
let bullets = [];
let enemyBullets = [];
let pickups = [];
let buildings = [];
let trees = [];
let particles = [];

function initLevel() {
    targets = [];
    enemies = [];
    bullets = [];
    enemyBullets = [];
    pickups = [];
    particles = [];
    levelDamageTaken = false;
    luckyBox = null;
    luckyBoxTimer = 15 + Math.random() * 5;
    knifeSlash = null;

    player.weapon = 'handgun';

    buildings = [
        { x: 50, y: 150, width: BUILDING_ZONE_WIDTH, height: 180, color: '#c9a66b', roofColor: '#8b4513' },
        { x: 50, y: 400, width: BUILDING_ZONE_WIDTH, height: 200, color: '#a8d5ba', roofColor: '#2d5a27' },
        { x: canvas.width - BUILDING_ZONE_WIDTH - 50, y: 200, width: BUILDING_ZONE_WIDTH, height: 160, color: '#f4a460', roofColor: '#8b0000' },
        { x: canvas.width - BUILDING_ZONE_WIDTH - 50, y: 420, width: BUILDING_ZONE_WIDTH, height: 180, color: '#b0c4de', roofColor: '#4a4a4a' }
    ];

    trees = [];
    for (let y = 50; y < canvas.height - 50; y += 120) {
        trees.push({ x: 20 + Math.random() * 30, y: y, radius: 30 + Math.random() * 10 });
        trees.push({ x: canvas.width - 20 - Math.random() * 30, y: y + Math.random() * 40, radius: 30 + Math.random() * 10 });
    }

    const targetCount = 3 + level * 2;

    for (let i = 0; i < targetCount; i++) {
        let validPos = false;
        let x, y;
        while (!validPos) {
            x = BUILDING_ZONE_WIDTH + TREE_ZONE_WIDTH + 100 + Math.random() * (canvas.width - BUILDING_ZONE_WIDTH * 2 - TREE_ZONE_WIDTH * 2 - 200);
            y = 100 + Math.random() * (canvas.height - 200);
            validPos = true;
            for (const t of targets) {
                const dist = Math.hypot(t.x - x, t.y - y);
                if (dist < 100) {
                    validPos = false;
                    break;
                }
            }
        }
        targets.push({
            x, y,
            radius: 30,
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: 0.05 + Math.random() * 0.03,
            health: 100,
            maxHealth: 100
        });
    }

    const shooterPositions = [
        { x: 110, y: 200 },
        { x: 110, y: 280 },
        { x: 110, y: 480 },
        { x: 110, y: 560 },
        { x: canvas.width - 110, y: 240 },
        { x: canvas.width - 110, y: 320 },
        { x: canvas.width - 110, y: 500 },
        { x: canvas.width - 110, y: 580 }
    ];

    const nonShooterPositions = [
        { x: 110, y: 350 },
        { x: canvas.width - 110, y: 400 }
    ];

    const shooterCount = Math.min(level, 8);
    const nonShooterCount = 2;
    
    for (let i = 0; i < shooterCount; i++) {
        const pos = shooterPositions[i % shooterPositions.length];
        enemies.push({
            x: pos.x,
            y: pos.y,
            health: 100,
            maxHealth: 100,
            shoots: true,
            fireRate: Math.max(1500 - level * 80, 800),
            lastShot: 0,
            aimGlow: 0,
            color: ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3'][i % 4],
            ducking: false,
            duckTimer: 0,
            duckDelayTimer: 0,
            duckDuration: 3000,
            hasDove: false
        });
    }
    
    for (let i = 0; i < nonShooterCount; i++) {
        const pos = nonShooterPositions[i % nonShooterPositions.length];
        enemies.push({
            x: pos.x,
            y: pos.y,
            health: 100,
            maxHealth: 100,
            shoots: false,
            fireRate: 999999,
            lastShot: 0,
            aimGlow: 0,
            color: ['#a0a0a0', '#808080'][i % 2],
            ducking: false,
            duckTimer: 0,
            duckDelayTimer: 0,
            duckDuration: 3000,
            hasDove: false
        });
    }

    const pickupCount = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < pickupCount; i++) {
        let x, y, validPos;
        do {
            x = BUILDING_ZONE_WIDTH + TREE_ZONE_WIDTH + 50 + Math.random() * (canvas.width - BUILDING_ZONE_WIDTH * 2 - TREE_ZONE_WIDTH * 2 - 100);
            y = 80 + Math.random() * (canvas.height - 160);
            validPos = true;
            for (const p of pickups) {
                if (Math.hypot(p.x - x, p.y - y) < 80) {
                    validPos = false;
                    break;
                }
            }
        } while (!validPos);

        pickups.push({
            x, y,
            type: Math.random() > 0.6 ? 'health' : 'armour',
            bobOffset: Math.random() * Math.PI * 2
        });
    }
}

function drawBackground() {
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#87CEEB');
    gradient.addColorStop(1, '#98D8C8');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#7CBA6D';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#5A9A4A';
    for (let x = 0; x < canvas.width; x += 40) {
        for (let y = 0; y < canvas.height; y += 40) {
            ctx.beginPath();
            ctx.arc(x + Math.sin(y * 0.1) * 5, y, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

function drawTree(tree) {
    ctx.fillStyle = '#4a3728';
    ctx.fillRect(tree.x - 8, tree.y + tree.radius * 0.3, 16, tree.radius);

    const gradient = ctx.createRadialGradient(tree.x, tree.y - tree.radius * 0.3, 0, tree.x, tree.y - tree.radius * 0.3, tree.radius);
    gradient.addColorStop(0, '#2d5a27');
    gradient.addColorStop(0.5, '#228B22');
    gradient.addColorStop(1, '#1a6b1a');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(tree.x, tree.y - tree.radius * 0.3, tree.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#3d7a37';
    ctx.beginPath();
    ctx.arc(tree.x - tree.radius * 0.3, tree.y - tree.radius * 0.4, tree.radius * 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(tree.x + tree.radius * 0.3, tree.y - tree.radius * 0.5, tree.radius * 0.5, 0, Math.PI * 2);
    ctx.fill();
}

function drawBuilding(building) {
    ctx.fillStyle = building.color;
    ctx.fillRect(building.x, building.y, building.width, building.height);

    ctx.fillStyle = building.roofColor;
    ctx.beginPath();
    ctx.moveTo(building.x - 10, building.y);
    ctx.lineTo(building.x + building.width / 2, building.y - 50);
    ctx.lineTo(building.x + building.width + 10, building.y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#4a3728';
    ctx.fillRect(building.x + 20, building.y + 30, 30, 40);
    ctx.fillRect(building.x + building.width - 50, building.y + 30, 30, 40);
    ctx.fillRect(building.x + building.width / 2 - 15, building.y + building.height - 60, 30, 50);

    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(building.x + 10, building.y + 80, 25, 25);
    ctx.fillRect(building.x + building.width - 35, building.y + 80, 25, 25);
    ctx.fillRect(building.x + 10, building.y + building.height - 120, 25, 25);
    ctx.fillRect(building.x + building.width - 35, building.y + building.height - 120, 25, 25);
}

function drawTarget(target) {
    const wobbleX = Math.sin(target.wobble) * 3;
    const wobbleY = Math.cos(target.wobble * 1.3) * 3;

    ctx.save();
    ctx.translate(target.x + wobbleX, target.y + wobbleY);

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(0, 0, target.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.arc(0, 0, target.radius * 0.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(0, 0, target.radius * 0.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.arc(0, 0, target.radius * 0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(0, 0, target.radius * 0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, target.radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();

    target.wobble += target.wobbleSpeed;
}

function drawEnemy(enemy) {
    const drawY = enemy.ducking ? enemy.y + 30 : enemy.y;
    
    ctx.save();
    ctx.translate(enemy.x, drawY);

    if (enemy.aimGlow > 0 && enemy.shoots && !enemy.ducking) {
        ctx.fillStyle = `rgba(255, 0, 0, ${enemy.aimGlow * 0.3})`;
        ctx.beginPath();
        ctx.arc(0, 0, 30, 0, Math.PI * 2);
        ctx.fill();
    }

    if (enemy.ducking) {
        ctx.globalAlpha = 0.5;
    }

    ctx.fillStyle = '#ffd93d';
    ctx.beginPath();
    ctx.arc(0, -15, 15, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = enemy.color;
    ctx.fillRect(-12, -5, 24, 25);

    ctx.fillStyle = '#333';
    ctx.fillRect(-8, -12, 5, 5);
    ctx.fillRect(3, -12, 5, 5);

    ctx.fillStyle = enemy.ducking ? '#ff0000' : '#fff';
    ctx.fillRect(-6, -10, 2, 2);
    ctx.fillRect(5, -10, 2, 2);

    if (enemy.ducking) {
        ctx.fillStyle = '#ff0000';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('X_X', 0, 30);
        ctx.textAlign = 'left';
    } else {
        ctx.fillStyle = '#555';
        ctx.font = '10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(enemy.shoots ? '!' : 'x', 0, 30);
        ctx.textAlign = 'left';
    }

    ctx.restore();

    if (enemy.ducking) {
        ctx.save();
        ctx.translate(enemy.x, enemy.y - 60);
        
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.ellipse(0, 0, 35, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.fillStyle = '#333';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Bye bye!', 0, 4);
        ctx.textAlign = 'left';
        
        ctx.beginPath();
        ctx.moveTo(-5, 15);
        ctx.lineTo(0, 25);
        ctx.lineTo(5, 15);
        ctx.fillStyle = '#fff';
        ctx.fill();
        
        ctx.restore();
    }

    const barWidth = 40;
    const barHeight = 6;
    const barX = enemy.x - barWidth / 2;
    const barY = enemy.y - 45;

    ctx.fillStyle = '#333';
    ctx.fillRect(barX, barY, barWidth, barHeight);

    const healthPercent = enemy.health / enemy.maxHealth;
    const healthColor = healthPercent > 0.5 ? '#4ade80' : healthPercent > 0.25 ? '#fbbf24' : '#ef4444';
    ctx.fillStyle = healthColor;
    ctx.fillRect(barX, barY, barWidth * healthPercent, barHeight);

    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    ctx.strokeRect(barX, barY, barWidth, barHeight);
}

function drawPlayer() {
    player.bobOffset += 0.1;
    const bobY = Math.sin(player.bobOffset) * 3;

    ctx.save();
    ctx.translate(player.x, player.y + bobY);
    ctx.rotate(player.angle);

    ctx.fillStyle = '#1a5c1a';
    ctx.beginPath();
    ctx.arc(0, 0, player.radius, 0, Math.PI * 2);
    ctx.fill();

    const gradient = ctx.createRadialGradient(0, -5, 0, 0, 0, player.radius);
    gradient.addColorStop(0, '#7cfc00');
    gradient.addColorStop(0.7, '#32cd32');
    gradient.addColorStop(1, '#228b22');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, player.radius - 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#90ee90';
    ctx.beginPath();
    ctx.ellipse(0, -player.radius + 10, 15, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(-8, -5, 6, 0, Math.PI * 2);
    ctx.arc(8, -5, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ff0000';
    ctx.beginPath();
    ctx.arc(-8, -5, 3, 0, Math.PI * 2);
    ctx.arc(8, -5, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#32cd32';
    ctx.beginPath();
    ctx.arc(0, 5, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#228b22';
    ctx.fillRect(-3, 8, 6, 8);

    ctx.fillStyle = '#666';
    ctx.fillRect(player.radius - 5, -4, 20, 8);

    const weaponColors = {
        handgun: '#ff6600',
        knife: '#ffffff',
        shotgun: '#ffcc00',
        machinegun: '#ffff00',
        flamethrower: '#ff4500',
        sniper: '#ff0000'
    };
    ctx.fillStyle = weaponColors[player.weapon] || '#ff6600';
    ctx.beginPath();
    ctx.arc(player.radius + 15, 0, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 100, 0, 0.5)';
    ctx.beginPath();
    ctx.arc(player.radius + 15, 0, 8 + Math.sin(Date.now() * 0.01) * 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

function drawPickup(pickup) {
    const bob = Math.sin(Date.now() * 0.005 + pickup.bobOffset) * 5;

    ctx.save();
    ctx.translate(pickup.x, pickup.y + bob);

    ctx.fillStyle = pickup.type === 'health' ? '#e74c3c' : '#3498db';
    ctx.beginPath();
    ctx.moveTo(0, -20);
    ctx.lineTo(20, 10);
    ctx.lineTo(-20, 10);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = pickup.type === 'health' ? '#c0392b' : '#2980b9';
    ctx.beginPath();
    ctx.moveTo(0, -15);
    ctx.lineTo(15, 8);
    ctx.lineTo(-15, 8);
    ctx.closePath();
    ctx.fill();

    if (pickup.type === 'health') {
        ctx.fillStyle = '#fff';
        ctx.fillRect(-8, -5, 16, 4);
        ctx.fillRect(-2, -11, 4, 16);
    } else {
        ctx.fillStyle = '#fff';
        ctx.fillRect(-2, -8, 4, 16);
        ctx.fillRect(-8, -2, 16, 4);
    }

    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 25, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
}

function drawLuckyBox() {
    if (!luckyBox) return;

    const bob = Math.sin(Date.now() * 0.008) * 8;
    const pulse = 1 + Math.sin(Date.now() * 0.01) * 0.1;

    ctx.save();
    ctx.translate(luckyBox.x, luckyBox.y + bob);
    ctx.scale(pulse, pulse);

    ctx.fillStyle = '#ffd700';
    ctx.fillRect(-25, -25, 50, 50);
    
    ctx.fillStyle = '#ffed4a';
    ctx.fillRect(-20, -20, 40, 40);

    ctx.fillStyle = '#ffd700';
    ctx.fillRect(-25, -5, 50, 10);
    ctx.fillRect(-5, -25, 10, 50);

    ctx.strokeStyle = '#b8860b';
    ctx.lineWidth = 3;
    ctx.strokeRect(-25, -25, 50, 50);

    ctx.fillStyle = '#8b4513';
    ctx.font = 'bold 30px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 0, 0);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.3 + Math.sin(Date.now() * 0.005) * 0.2;
    ctx.fillStyle = '#ffd700';
    ctx.beginPath();
    ctx.arc(luckyBox.x, luckyBox.y, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function drawKnifeSlash() {
    if (!knifeSlash || knifeSlash.life <= 0) return;

    ctx.save();
    ctx.translate(knifeSlash.x, knifeSlash.y);
    ctx.rotate(knifeSlash.angle);

    ctx.globalAlpha = knifeSlash.life;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.arc(0, 0, weapons.knife.range, -Math.PI / 3, Math.PI / 3);
    ctx.stroke();

    ctx.strokeStyle = '#aaaaaa';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, weapons.knife.range - 5, -Math.PI / 4, Math.PI / 4);
    ctx.stroke();

    ctx.restore();
}

function drawBullet(bullet) {
    ctx.save();
    ctx.translate(bullet.x, bullet.y);
    ctx.rotate(bullet.angle);

    if (bullet.type === 'flame') {
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, bullet.size);
        gradient.addColorStop(0, '#ffff00');
        gradient.addColorStop(0.5, '#ff6600');
        gradient.addColorStop(1, 'rgba(255, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, bullet.size, 0, Math.PI * 2);
        ctx.fill();
    } else if (bullet.type === 'sniper') {
        ctx.strokeStyle = '#ff0000';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(40, 0);
        ctx.stroke();
        ctx.fillStyle = '#ff0000';
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, Math.PI * 2);
        ctx.fill();
    } else {
        ctx.fillStyle = bullet.color || '#ff6600';
        ctx.beginPath();
        ctx.arc(0, 0, bullet.size || 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffff00';
        ctx.beginPath();
        ctx.arc(0, 0, (bullet.size || 6) * 0.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 0, 0.5)';
        ctx.beginPath();
        ctx.arc(0, 0, (bullet.size || 6) * 2, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();
}

function drawEnemyBullet(bullet) {
    ctx.save();
    ctx.translate(bullet.x, bullet.y);
    ctx.rotate(bullet.angle);

    ctx.fillStyle = '#ff4444';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ff8888';
    ctx.beginPath();
    ctx.arc(0, 0, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

function drawParticle(particle) {
    ctx.save();
    ctx.globalAlpha = particle.life;
    ctx.fillStyle = particle.color;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size * particle.life, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function drawHUD() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(10, 10, 240, 130);
    ctx.strokeStyle = '#4ecca3';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, 240, 130);

    ctx.fillStyle = '#fff';
    ctx.font = 'bold 20px Arial';
    ctx.fillText(`Level: ${level}`, 20, 35);

    ctx.fillStyle = '#4ecca3';
    ctx.font = '18px Arial';
    ctx.fillText(`Score: ${score}`, 20, 60);

    const minutes = Math.floor(timeSurvived / 60);
    const seconds = Math.floor(timeSurvived % 60);
    const timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    ctx.fillText(`Time: ${timeStr}`, 20, 85);

    const weaponColors = {
        handgun: '#ff6600',
        knife: '#ffffff',
        shotgun: '#ffcc00',
        machinegun: '#ffff00',
        flamethrower: '#ff4500',
        sniper: '#ff0000'
    };
    ctx.fillStyle = weaponColors[player.weapon] || '#fff';
    ctx.fillText(`Weapon: ${weapons[player.weapon].name}`, 20, 110);

    ctx.fillStyle = '#7cfc00';
    ctx.fillRect(20, 115, (player.health / player.maxHealth) * 100, 12);
    ctx.strokeStyle = '#fff';
    ctx.strokeRect(20, 115, 100, 12);
    ctx.fillStyle = '#fff';
    ctx.font = '10px Arial';
    ctx.fillText(`HP: ${Math.ceil(player.health)}`, 25, 124);

    ctx.fillStyle = '#3498db';
    ctx.fillRect(130, 115, (player.armour / player.maxArmour) * 100, 12);
    ctx.strokeStyle = '#fff';
    ctx.strokeRect(130, 115, 100, 12);
    ctx.fillStyle = '#fff';
    ctx.fillText(`AR: ${Math.ceil(player.armour)}`, 135, 124);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(canvas.width - 180, 10, 170, 60);
    ctx.strokeStyle = '#4ecca3';
    ctx.strokeRect(canvas.width - 180, 10, 170, 60);
    ctx.fillStyle = '#fff';
    ctx.font = '16px Arial';
    ctx.fillText(`Targets: ${targets.length}/${3 + level * 2}`, canvas.width - 170, 35);
    ctx.fillStyle = '#ff6b6b';
    ctx.fillText(`Shooters: ${shootersKilled}`, canvas.width - 170, 58);

    if (gameState === GameState.COUNTDOWN) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(canvas.width / 2 - 100, canvas.height / 2 - 50, 200, 80);
        ctx.strokeStyle = '#4ecca3';
        ctx.strokeRect(canvas.width / 2 - 100, canvas.height / 2 - 50, 200, 80);
        ctx.fillStyle = '#7cfc00';
        ctx.font = 'bold 36px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`Starting in ${Math.ceil(countdownTimer)}`, canvas.width / 2, canvas.height / 2 + 10);
        ctx.textAlign = 'left';
    }

    if (gameState === GameState.LEVEL_BREAK) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(canvas.width / 2 - 150, canvas.height / 2 - 60, 300, 100);
        ctx.strokeStyle = '#4ecca3';
        ctx.strokeRect(canvas.width / 2 - 150, canvas.height / 2 - 60, 300, 100);
        ctx.fillStyle = '#7cfc00';
        ctx.font = 'bold 28px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`Level ${level} Complete!`, canvas.width / 2, canvas.height / 2 - 15);
        ctx.font = '20px Arial';
        ctx.fillStyle = '#fff';
        ctx.fillText(`Next level in ${Math.ceil(levelBreakTimer)}`, canvas.width / 2, canvas.height / 2 + 25);
        ctx.textAlign = 'left';
    }
}

function drawStartScreen() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#7cfc00';
    ctx.font = 'bold 60px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('ALIEN INVASION', canvas.width / 2, canvas.height / 2 - 100);
    ctx.fillStyle = '#fff';
    ctx.font = '40px Arial';
    ctx.fillText('TARGETS', canvas.width / 2, canvas.height / 2 - 40);

    ctx.fillStyle = '#4ecca3';
    ctx.font = '20px Arial';
    ctx.fillText('WASD to move | Mouse to aim | Click to shoot', canvas.width / 2, canvas.height / 2 + 10);
    ctx.fillText('Hit all targets to complete each level!', canvas.width / 2, canvas.height / 2 + 40);
    ctx.fillText('Collect LUCKY BOX for new weapons!', canvas.width / 2, canvas.height / 2 + 70);
    ctx.fillText('Shoot the shooters (they have health bars)!', canvas.width / 2, canvas.height / 2 + 100);

    ctx.fillStyle = '#ffff00';
    ctx.font = 'bold 28px Arial';
    ctx.fillText('Click to Start', canvas.width / 2, canvas.height / 2 + 160);
    ctx.textAlign = 'left';
}

function drawGameOver() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#e74c3c';
    ctx.font = 'bold 60px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 80);

    ctx.fillStyle = '#fff';
    ctx.font = '30px Arial';
    ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 - 20);
    ctx.fillText(`Level Reached: ${level}`, canvas.width / 2, canvas.height / 2 + 20);

    const minutes = Math.floor(timeSurvived / 60);
    const seconds = Math.floor(timeSurvived % 60);
    ctx.fillText(`Time Survived: ${minutes}:${seconds.toString().padStart(2, '0')}`, canvas.width / 2, canvas.height / 2 + 60);

    ctx.fillStyle = '#ffff00';
    ctx.font = 'bold 26px Arial';
    ctx.fillText('Click to Play Again', canvas.width / 2, canvas.height / 2 + 130);
    ctx.textAlign = 'left';
}

function spawnParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
        particles.push({
            x, y,
            vx: (Math.random() - 0.5) * 8,
            vy: (Math.random() - 0.5) * 8,
            size: 3 + Math.random() * 5,
            color,
            life: 1
        });
    }
}

function fireWeapon() {
    const weapon = weapons[player.weapon];
    const now = Date.now();

    if (now - lastShotTime < weapon.cooldown) return;

    lastShotTime = now;
    playSound('shoot');

    enemies.forEach(enemy => {
        if (enemy.shoots && !enemy.ducking && !enemy.hasDove && enemy.duckDelayTimer <= 0) {
            const dist = Math.hypot(enemy.x - player.x, enemy.y - player.y);
            if (dist < 500) {
                enemy.duckDelayTimer = 1500;
            }
        }
    });

    if (player.weapon === 'knife') {
        knifeSlash = {
            x: player.x + Math.cos(player.angle) * 40,
            y: player.y + Math.sin(player.angle) * 40,
            angle: player.angle,
            life: 1
        };

        targets.forEach(target => {
            const dx = target.x - player.x;
            const dy = target.y - player.y;
            const dist = Math.hypot(dx, dy);
            if (dist < weapon.range + 30) {
                const angleToTarget = Math.atan2(dy, dx);
                let angleDiff = Math.abs(angleToTarget - player.angle);
                if (angleDiff > Math.PI) angleDiff = Math.PI * 2 - angleDiff;
                if (angleDiff < Math.PI / 3) {
                    target.health -= weapon.damage;
                    spawnParticles(target.x, target.y, '#ffffff', 3);
                    if (target.health <= 0) {
                        spawnParticles(target.x, target.y, '#ff4444', 10);
                        targets = targets.filter(t => t !== target);
                        score += 100;
                        playSound('targetHit');
                    }
                }
            }
        });

        enemies.forEach(enemy => {
            const dx = enemy.x - player.x;
            const dy = enemy.y - player.y;
            const dist = Math.hypot(dx, dy);
            if (dist < weapon.range + 30) {
                const angleToEnemy = Math.atan2(dy, dx);
                let angleDiff = Math.abs(angleToEnemy - player.angle);
                if (angleDiff > Math.PI) angleDiff = Math.PI * 2 - angleDiff;
                if (angleDiff < Math.PI / 3) {
                    enemy.health -= weapon.damage;
                    spawnParticles(enemy.x, enemy.y, '#ffffff', 5);
                    if (enemy.health <= 0) {
                        spawnParticles(enemy.x, enemy.y, enemy.color, 15);
                        score += 200;
                        if (enemy.shoots) shootersKilled++;
                        playSound('enemyKill');
                        enemies = enemies.filter(e => e !== enemy);
                    }
                }
            }
        });
    } else if (player.weapon === 'shotgun') {
        for (let i = 0; i < weapon.pellets; i++) {
            const spreadAngle = player.angle + (Math.random() - 0.5) * weapon.spread;
            bullets.push({
                x: player.x + Math.cos(player.angle) * (player.radius + 15),
                y: player.y + Math.sin(player.angle) * (player.radius + 15),
                angle: spreadAngle,
                speed: weapon.speed,
                damage: weapon.damage,
                color: weapon.color,
                size: weapon.bulletSize,
                type: 'shotgun'
            });
        }
    } else if (player.weapon === 'flamethrower') {
        bullets.push({
            x: player.x + Math.cos(player.angle) * (player.radius + 15),
            y: player.y + Math.sin(player.angle) * (player.radius + 15),
            angle: player.angle + (Math.random() - 0.5) * 0.2,
            speed: weapon.speed + Math.random() * 3,
            damage: weapon.damage,
            color: weapon.color,
            size: weapon.bulletSize + Math.random() * 4,
            type: 'flame'
        });
    } else {
        bullets.push({
            x: player.x + Math.cos(player.angle) * (player.radius + 15),
            y: player.y + Math.sin(player.angle) * (player.radius + 15),
            angle: player.angle,
            speed: weapon.speed,
            damage: weapon.damage,
            color: weapon.color,
            size: weapon.bulletSize,
            type: player.weapon,
            piercing: weapon.piercing
        });
    }
}

function updatePlayer() {
    let dx = 0, dy = 0;
    if (keys['w'] || keys['W']) dy -= 1;
    if (keys['s'] || keys['S']) dy += 1;
    if (keys['a'] || keys['A']) dx -= 1;
    if (keys['d'] || keys['D']) dx += 1;

    if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        dx /= len;
        dy /= len;
    }

    let newX = player.x + dx * player.speed;
    let newY = player.y + dy * player.speed;

    const minX = BUILDING_ZONE_WIDTH + TREE_ZONE_WIDTH + player.radius;
    const maxX = canvas.width - BUILDING_ZONE_WIDTH - TREE_ZONE_WIDTH - player.radius;
    const minY = player.radius;
    const maxY = canvas.height - player.radius;

    newX = Math.max(minX, Math.min(maxX, newX));
    newY = Math.max(minY, Math.min(maxY, newY));

    for (const b of buildings) {
        if (newX + player.radius > b.x && newX - player.radius < b.x + b.width &&
            newY + player.radius > b.y && newY - player.radius < b.y + b.height) {
            const overlapLeft = (newX + player.radius) - b.x;
            const overlapRight = (b.x + b.width) - (newX - player.radius);
            const overlapTop = (newY + player.radius) - b.y;
            const overlapBottom = (b.y + b.height) - (newY - player.radius);

            const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);
            if (minOverlap === overlapLeft) newX = b.x - player.radius;
            else if (minOverlap === overlapRight) newX = b.x + b.width + player.radius;
            else if (minOverlap === overlapTop) newY = b.y - player.radius;
            else newY = b.y + b.height + player.radius;
        }
    }

    player.x = newX;
    player.y = newY;

    player.angle = Math.atan2(mouseY - player.y, mouseX - player.x);

    if (mouseDown) {
        fireWeapon();
    }
}

function updateBullets() {
    let playerFired = false;
    
    bullets = bullets.filter(b => {
        b.x += Math.cos(b.angle) * b.speed;
        b.y += Math.sin(b.angle) * b.speed;

        if (b.x < 0 || b.x > canvas.width || b.y < 0 || b.y > canvas.height) {
            return false;
        }

        for (const target of targets) {
            if (Math.hypot(b.x - target.x, b.y - target.y) < target.radius) {
                target.health -= b.damage;
                spawnParticles(target.x, target.y, '#ff4444', 5);
                if (target.health <= 0) {
                    spawnParticles(target.x, target.y, '#ff4444', 10);
                    targets = targets.filter(t => t !== target);
                    score += 100;
                    playSound('targetHit');
                }
                if (!b.piercing) return false;
            }
        }

        for (const enemy of enemies) {
            if (enemy.ducking) continue;
            if (Math.hypot(b.x - enemy.x, b.y - enemy.y) < 25) {
                enemy.health -= b.damage;
                spawnParticles(enemy.x, enemy.y, '#ff0000', 5);
                if (enemy.health <= 0) {
                    spawnParticles(enemy.x, enemy.y, enemy.color, 15);
                    score += 200;
                    if (enemy.shoots) shootersKilled++;
                    playSound('enemyKill');
                    enemies = enemies.filter(e => e !== enemy);
                }
                if (!b.piercing) return false;
            }
        }

        let inBuilding = false;
        let shouldBlock = true;
        for (const bld of buildings) {
            if (b.x > bld.x && b.x < bld.x + bld.width && b.y > bld.y && b.y < bld.y + bld.height) {
                inBuilding = true;
                for (const enemy of enemies) {
                    if (enemy.x > bld.x && enemy.x < bld.x + bld.width &&
                        enemy.y > bld.y && enemy.y < bld.y + bld.height) {
                        shouldBlock = false;
                        break;
                    }
                }
                break;
            }
        }
        
        if (inBuilding && shouldBlock) {
            return false;
        }

        return true;
    });

    enemyBullets = enemyBullets.filter(b => {
        b.x += Math.cos(b.angle) * b.speed;
        b.y += Math.sin(b.angle) * b.speed;

        if (b.x < 0 || b.x > canvas.width || b.y < 0 || b.y > canvas.height) {
            return false;
        }

        if (Math.hypot(b.x - player.x, b.y - player.y) < player.radius + 5) {
            let damage = 10;
            if (player.armour > 0) {
                const absorbed = Math.min(player.armour, damage);
                player.armour -= absorbed;
                damage -= absorbed;
            }
            player.health -= damage;
            levelDamageTaken = true;
            spawnParticles(player.x, player.y, '#ff0000', 8);
            playSound('hurt');

            if (player.health <= 0) {
                gameState = GameState.GAME_OVER;
                playSound('gameOver');
            }
            return false;
        }

        return true;
    });
}

function updateEnemies() {
    const now = Date.now();

    enemies.forEach(enemy => {
        if (!enemy.shoots) {
            enemy.aimGlow = 0;
            return;
        }

        if (enemy.ducking) {
            enemy.aimGlow = 0;
            return;
        }

        if (enemy.duckDelayTimer > 0) {
            enemy.aimGlow = Math.max(0, enemy.aimGlow - 0.1);
            return;
        }

        const dx = player.x - enemy.x;
        const dy = player.y - enemy.y;
        const dist = Math.hypot(dx, dy);
        const angleToPlayer = Math.atan2(dy, dx);

        let blocked = false;
        for (const bld of buildings) {
            if (enemy.x > bld.x && enemy.x < bld.x + bld.width &&
                enemy.y > bld.y && enemy.y < bld.y + bld.height) {
                continue;
            }
            const checkX = enemy.x + Math.cos(angleToPlayer) * 10;
            const checkY = enemy.y + Math.sin(angleToPlayer) * 10;
            if (checkX > bld.x && checkX < bld.x + bld.width &&
                checkY > bld.y && checkY < bld.y + bld.height) {
                blocked = true;
                break;
            }
        }

        if (dist < 600 && !blocked) {
            enemy.aimGlow = Math.min(1, enemy.aimGlow + 0.03);

            if (enemy.aimGlow > 0.7 && now - enemy.lastShot > enemy.fireRate) {
                enemyBullets.push({
                    x: enemy.x + Math.cos(angleToPlayer) * 20,
                    y: enemy.y + Math.sin(angleToPlayer) * 20,
                    angle: angleToPlayer,
                    speed: 6
                });
                enemy.lastShot = now;
                enemy.aimGlow = 0;
                playSound('enemyShoot');
            }
        } else {
            enemy.aimGlow = Math.max(0, enemy.aimGlow - 0.05);
        }
    });
}

function updatePickups() {
    luckyBoxTimer -= 1/60;
    
    if (!luckyBox && luckyBoxTimer <= 0) {
        let x, y, validPos;
        do {
            x = BUILDING_ZONE_WIDTH + TREE_ZONE_WIDTH + 80 + Math.random() * (canvas.width - BUILDING_ZONE_WIDTH * 2 - TREE_ZONE_WIDTH * 2 - 160);
            y = 100 + Math.random() * (canvas.height - 200);
            validPos = true;
            for (const p of pickups) {
                if (Math.hypot(p.x - x, p.y - y) < 100) {
                    validPos = false;
                    break;
                }
            }
        } while (!validPos);

        luckyBox = { x, y, lifetime: 8 };
    }

    if (luckyBox) {
        luckyBox.lifetime -= 1/60;
        if (luckyBox.lifetime <= 0) {
            luckyBox = null;
            luckyBoxTimer = 15 + Math.random() * 5;
        } else if (Math.hypot(luckyBox.x - player.x, luckyBox.y - player.y) < player.radius + 30) {
            const newWeapon = weaponList[Math.floor(Math.random() * weaponList.length)];
            player.weapon = newWeapon;
            spawnParticles(luckyBox.x, luckyBox.y, '#ffd700', 20);
            playSound('luckyBox');
            score += 50;
            luckyBox = null;
            luckyBoxTimer = 15 + Math.random() * 5;
        }
    }

    pickups = pickups.filter(pickup => {
        if (Math.hypot(pickup.x - player.x, pickup.y - player.y) < player.radius + 25) {
            if (pickup.type === 'health') {
                player.health = Math.min(player.maxHealth, player.health + 30);
            } else {
                player.armour = Math.min(player.maxArmour, player.armour + 25);
            }
            score += 25;
            spawnParticles(pickup.x, pickup.y, pickup.type === 'health' ? '#e74c3c' : '#3498db', 8);
            playSound('pickup');
            return false;
        }
        return true;
    });
}

function updateParticles() {
    particles = particles.filter(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.03;
        p.vx *= 0.95;
        p.vy *= 0.95;
        return p.life > 0;
    });

    if (knifeSlash) {
        knifeSlash.life -= 0.05;
        if (knifeSlash.life <= 0) {
            knifeSlash = null;
        }
    }
}

function updateDucking(deltaTime) {
    enemies.forEach(enemy => {
        if (!enemy.shoots) return;
        
        if (enemy.duckDelayTimer > 0) {
            enemy.duckDelayTimer -= deltaTime;
            if (enemy.duckDelayTimer <= 0) {
                enemy.ducking = true;
                enemy.duckTimer = enemy.duckDuration;
                playSound('duck');
            }
        }
        
        if (enemy.ducking) {
            enemy.duckTimer -= deltaTime;
            if (enemy.duckTimer <= 0) {
                enemy.ducking = false;
                enemy.duckDelayTimer = 0;
            }
        }
    });
    
    const allHaveDove = enemies.filter(e => e.shoots).every(e => e.hasDove);
    if (allHaveDove && enemies.filter(e => e.shoots).length > 0) {
        enemies.forEach(e => {
            if (e.shoots) {
                e.hasDove = false;
            }
        });
    }
}

function update() {
    if (gameState === GameState.COUNTDOWN) {
        countdownTimer -= 1/60;
        if (countdownTimer <= 0) {
            gameState = GameState.PLAYING;
        }
        return;
    }

    if (gameState === GameState.LEVEL_BREAK) {
        levelBreakTimer -= 1/60;
        if (levelBreakTimer <= 0) {
            level++;
            initLevel();
            gameState = GameState.COUNTDOWN;
            countdownTimer = 5;
        }
        return;
    }

    if (gameState === GameState.PLAYING) {
        timeSurvived += 1/60;
    }

    if (gameState !== GameState.PLAYING) return;

    updatePlayer();
    updateBullets();
    updateEnemies();
    updateDucking(16.67);
    updatePickups();
    updateParticles();

    if (targets.length === 0) {
        const levelBonus = 500 * level;
        let noDamageBonus = 0;
        if (!levelDamageTaken) {
            noDamageBonus = 1000;
        }
        score += levelBonus + noDamageBonus;

        playSound('levelComplete');
        gameState = GameState.LEVEL_BREAK;
        levelBreakTimer = 5;
    }
}

function drawVirtualJoystick() {
    if (!isTouching || !isMoving) return;

    const dx = touchCurrentX - touchStartX;
    const dy = touchCurrentY - touchStartY;
    const dist = Math.hypot(dx, dy);
    const clampedDist = Math.min(dist, JOYSTICK_RADIUS);
    const angle = Math.atan2(dy, dx);
    
    const knobX = touchStartX + Math.cos(angle) * clampedDist;
    const knobY = touchStartY + Math.sin(angle) * clampedDist;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.beginPath();
    ctx.arc(touchStartX, touchStartY, JOYSTICK_RADIUS, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(touchStartX, touchStartY, JOYSTICK_RADIUS, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(78, 204, 163, 0.8)';
    ctx.beginPath();
    ctx.arc(knobX, knobY, 25, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#4ecca3';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(knobX, knobY, 25, 0, Math.PI * 2);
    ctx.stroke();

    if (isTouching && !isMoving) {
        const fireBtnX = canvas.width - 80;
        const fireBtnY = canvas.height - 100;
        
        ctx.fillStyle = mouseDown ? 'rgba(255, 100, 100, 0.6)' : 'rgba(255, 100, 100, 0.3)';
        ctx.beginPath();
        ctx.arc(fireBtnX, fireBtnY, 50, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = '#ff6666';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(fireBtnX, fireBtnY, 50, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('FIRE', fireBtnX, fireBtnY + 5);
        ctx.textAlign = 'left';
    }
}

function draw() {
    drawBackground();

    trees.forEach(drawTree);
    buildings.forEach(drawBuilding);

    pickups.forEach(drawPickup);
    drawLuckyBox();
    targets.forEach(drawTarget);
    enemies.forEach(drawEnemy);

    drawKnifeSlash();
    bullets.forEach(drawBullet);
    enemyBullets.forEach(drawEnemyBullet);
    particles.forEach(drawParticle);

    drawPlayer();
    drawVirtualJoystick();
    drawHUD();

    if (gameState === GameState.START) {
        drawStartScreen();
    } else if (gameState === GameState.GAME_OVER) {
        drawGameOver();
    }
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

function startGame() {
    level = 1;
    score = 0;
    timeSurvived = 0;
    shootersKilled = 0;
    player.health = player.maxHealth;
    player.armour = 0;
    player.weapon = 'handgun';
    player.x = canvas.width / 2;
    player.y = canvas.height / 2;
    initLevel();
    gameState = GameState.COUNTDOWN;
    countdownTimer = 5;
}

canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
});

canvas.addEventListener('mousedown', (e) => {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    if (gameState === GameState.START || gameState === GameState.GAME_OVER) {
        startGame();
        return;
    }

    mouseDown = true;
});

canvas.addEventListener('mouseup', () => {
    mouseDown = false;
});

canvas.addEventListener('mouseleave', () => {
    mouseDown = false;
});

let touchStartX = 0;
let touchStartY = 0;
let touchCurrentX = 0;
let touchCurrentY = 0;
let isTouching = false;
let isMoving = false;
const JOYSTICK_DEAD_ZONE = 30;
const JOYSTICK_RADIUS = 60;

function getCanvasPos(touch) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
    };
}

canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    if (gameState === GameState.START || gameState === GameState.GAME_OVER) {
        startGame();
        return;
    }

    const touch = e.touches[0];
    const pos = getCanvasPos(touch);
    
    touchStartX = pos.x;
    touchStartY = pos.y;
    touchCurrentX = pos.x;
    touchCurrentY = pos.y;
    isTouching = true;
    
    mouseX = pos.x;
    mouseY = pos.y;
    
    const leftSide = pos.x < canvas.width / 3;
    if (leftSide) {
        isMoving = true;
    } else {
        mouseDown = true;
    }
});

canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (!isTouching) return;

    const touch = e.touches[0];
    const pos = getCanvasPos(touch);
    
    touchCurrentX = pos.x;
    touchCurrentY = pos.y;
    
    mouseX = pos.x;
    mouseY = pos.y;
    
    if (isMoving) {
        const dx = touchCurrentX - touchStartX;
        const dy = touchCurrentY - touchStartY;
        const dist = Math.hypot(dx, dy);
        
        if (dist > JOYSTICK_DEAD_ZONE) {
            const normalizedX = dx / dist;
            const normalizedY = dy / dist;
            
            keys['d'] = normalizedX > 0.3;
            keys['a'] = normalizedX < -0.3;
            keys['s'] = normalizedY > 0.3;
            keys['w'] = normalizedY < -0.3;
        } else {
            keys['w'] = false;
            keys['a'] = false;
            keys['s'] = false;
            keys['d'] = false;
        }
    }
});

canvas.addEventListener('touchend', (e) => {
    e.preventDefault();
    
    keys['w'] = false;
    keys['a'] = false;
    keys['s'] = false;
    keys['d'] = false;
    
    isTouching = false;
    isMoving = false;
    mouseDown = false;
});

canvas.addEventListener('touchcancel', (e) => {
    keys['w'] = false;
    keys['a'] = false;
    keys['s'] = false;
    keys['d'] = false;
    
    isTouching = false;
    isMoving = false;
    mouseDown = false;
});

document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

gameLoop();
