// Neon Pacman Game Logic

// ==========================================
// 1. BACKGROUND PARTICLES VISUALIZATION
// ==========================================
class ParticleBg {
    constructor() {
        this.canvas = document.getElementById('bg-canvas');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.maxParticles = 50;
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.init();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        this.particles = [];
        for (let i = 0; i < this.maxParticles; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                size: Math.random() * 2 + 1,
                color: Math.random() > 0.5 ? 'rgba(255, 0, 127, 0.15)' : 'rgba(0, 240, 255, 0.15)'
            });
        }
    }

    draw() {
        if (!this.canvas) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw grid lines
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
        this.ctx.lineWidth = 1;
        const gridSize = 60;
        for (let x = 0; x < this.canvas.width; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }
        for (let y = 0; y < this.canvas.height; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }

        // Draw particles
        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;

            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = p.color;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = p.color;
            this.ctx.fill();
        });
        
        this.ctx.shadowBlur = 0; // reset
        requestAnimationFrame(() => this.draw());
    }
}

// Initialize Background
new ParticleBg().draw();


// ==========================================
// 2. CHARACTER DESIGN RENDERERS
// ==========================================
function drawPlayerSprite(ctx, cx, cy, radius, rotationAngle, mouthOpenAngle, color, gender, accessory) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotationAngle);

    // 1. Draw Body
    ctx.beginPath();
    ctx.arc(0, 0, radius, mouthOpenAngle, Math.PI * 2 - mouthOpenAngle);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = color;
    
    // Glowing body
    ctx.shadowBlur = 12;
    ctx.shadowColor = color;
    ctx.fill();
    ctx.shadowBlur = 0; // reset shadow

    // 2. Draw Eye
    const eyeX = radius * 0.25;
    const eyeY = -radius * 0.45;
    const eyeRadius = radius * 0.15;
    
    ctx.beginPath();
    ctx.arc(eyeX, eyeY, eyeRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#000000';
    ctx.fill();

    // 3. Draw Gender Specific Details & Accessories
    if (gender === 'female') {
        // Long Eyelashes
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        // Lash 1
        ctx.moveTo(eyeX - 1, eyeY - eyeRadius);
        ctx.quadraticCurveTo(eyeX - 4, eyeY - eyeRadius - 4, eyeX - 6, eyeY - eyeRadius - 3);
        // Lash 2
        ctx.moveTo(eyeX + 1, eyeY - eyeRadius);
        ctx.quadraticCurveTo(eyeX + 1, eyeY - eyeRadius - 5, eyeX + 1, eyeY - eyeRadius - 5);
        // Lash 3
        ctx.moveTo(eyeX + 3, eyeY - eyeRadius);
        ctx.quadraticCurveTo(eyeX + 5, eyeY - eyeRadius - 4, eyeX + 7, eyeY - eyeRadius - 3);
        ctx.stroke();

        // Cheek blush
        ctx.fillStyle = 'rgba(255, 100, 150, 0.6)';
        ctx.beginPath();
        ctx.arc(-radius * 0.2, radius * 0.1, radius * 0.2, 0, Math.PI*2);
        ctx.fill();
    }

    // Drawing Accessories
    if (accessory === 'cap') {
        // Boy's Baseball Cap
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#222';
        ctx.lineWidth = 1;
        
        ctx.beginPath();
        // Cap Crown (hat body)
        ctx.arc(-radius * 0.1, -radius * 0.7, radius * 0.5, Math.PI, 0);
        ctx.fill();
        ctx.stroke();
        
        // Cap Visor (hat bill facing right)
        ctx.fillStyle = '#ff3b30'; // Contrast red visor
        ctx.beginPath();
        ctx.roundRect(-radius * 0.1, -radius * 0.75, radius * 0.95, radius * 0.18, 4);
        ctx.fill();
        ctx.stroke();
    } 
    else if (accessory === 'bowtie') {
        // Boy's Bowtie at the bottom
        const bowY = radius * 0.95;
        ctx.fillStyle = '#ff3b30'; // red bowtie
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;

        ctx.beginPath();
        // Left wing
        ctx.moveTo(0, bowY);
        ctx.lineTo(-radius * 0.5, bowY - radius * 0.2);
        ctx.lineTo(-radius * 0.5, bowY + radius * 0.2);
        ctx.closePath();
        // Right wing
        ctx.moveTo(0, bowY);
        ctx.lineTo(radius * 0.5, bowY - radius * 0.2);
        ctx.lineTo(radius * 0.5, bowY + radius * 0.2);
        ctx.closePath();
        
        ctx.fill();
        ctx.stroke();

        // Center knot
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, bowY, 3, 0, Math.PI * 2);
        ctx.fill();
    } 
    else if (accessory === 'bow') {
        // Girl's Hair Ribbon/Bow (Top back of head)
        const bowX = -radius * 0.5;
        const bowY = -radius * 0.8;
        
        ctx.fillStyle = '#ff007f'; // pink ribbon
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;

        ctx.beginPath();
        // Left loop
        ctx.moveTo(bowX, bowY);
        ctx.lineTo(bowX - radius * 0.35, bowY - radius * 0.25);
        ctx.lineTo(bowX - radius * 0.35, bowY + radius * 0.15);
        ctx.closePath();
        // Right loop
        ctx.moveTo(bowX, bowY);
        ctx.lineTo(bowX + radius * 0.15, bowY - radius * 0.35);
        ctx.lineTo(bowX + radius * 0.25, bowY + radius * 0.05);
        ctx.closePath();
        
        ctx.fill();
        ctx.stroke();

        // Center circle
        ctx.fillStyle = '#ffee00';
        ctx.beginPath();
        ctx.arc(bowX, bowY, 3, 0, Math.PI * 2);
        ctx.fill();
    } 
    else if (accessory === 'lashes') {
        // Highlighted pink blush/extra eyelashes
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(eyeX, eyeY - 2, eyeRadius + 3, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
    }

    ctx.restore();
}

// ==========================================
// 3. UI CUSTOMIZATION PANEL & PREVIEW ENGINE
// ==========================================
class CharacterCustomizer {
    constructor() {
        this.nameInput = document.getElementById('char-name');
        this.genderButtons = document.querySelectorAll('.gender-toggle-group .btn-toggle');
        this.accessorySelect = document.getElementById('char-accessory');
        this.colorButtons = document.querySelectorAll('.color-picker-grid .color-btn');
        this.suggestButtons = document.querySelectorAll('.name-suggestions .btn-suggest');
        this.startButton = document.getElementById('btn-start');
        
        this.previewCanvas = document.getElementById('preview-canvas');
        this.previewCtx = this.previewCanvas ? this.previewCanvas.getContext('2d') : null;
        this.nameTag = document.getElementById('preview-name-tag');

        // Character State
        this.gender = 'male';
        this.accessory = 'none';
        this.color = '#ff007f';
        this.name = 'Atakan';

        this.mouthAngle = 0.25;
        this.mouthDir = 1;

        this.bindEvents();
        this.updateAccessoryVisibility();
        this.updateCSSVariable();
        this.startPreviewLoop();
    }

    bindEvents() {
        // Name Input
        this.nameInput.addEventListener('input', (e) => {
            this.name = e.target.value.trim() || 'Pacman';
            this.nameTag.innerText = this.name;
        });

        // Suggested Names
        this.suggestButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const nameSelected = btn.dataset.name;
                this.nameInput.value = nameSelected;
                this.name = nameSelected;
                this.nameTag.innerText = nameSelected;
                sound.playButton();
            });
        });

        // Gender Toggles
        this.genderButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.genderButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.gender = btn.dataset.gender;

                // Adjust default names based on gender
                if (this.gender === 'male') {
                    if (this.name === 'Cemre') {
                        this.name = 'Atakan';
                        this.nameInput.value = 'Atakan';
                        this.nameTag.innerText = 'Atakan';
                    }
                } else {
                    if (this.name === 'Atakan' || this.name === 'Barış Arda') {
                        this.name = 'Cemre';
                        this.nameInput.value = 'Cemre';
                        this.nameTag.innerText = 'Cemre';
                    }
                }

                this.updateAccessoryVisibility();
                sound.playButton();
            });
        });

        // Accessory Change
        this.accessorySelect.addEventListener('change', (e) => {
            this.accessory = e.target.value;
            sound.playButton();
        });

        // Color Picker Buttons
        this.colorButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.colorButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.color = btn.dataset.color;
                this.updateCSSVariable();
                sound.playButton();
            });
        });

        // Start Game
        this.startButton.addEventListener('click', () => {
            sound.init(); // Play initial audio context gesture
            sound.playButton();
            sound.playStartSong();
            
            // Switch UI screens
            document.getElementById('customizer-screen').classList.add('hidden');
            document.getElementById('game-screen').classList.remove('active', 'hidden');
            document.getElementById('game-screen').classList.add('active');
            
            // Init Game Controller
            startGameEngine(this.name, this.gender, this.accessory, this.color);
        });
    }

    updateAccessoryVisibility() {
        const maleOpts = document.querySelectorAll('#char-accessory .male-opt');
        const femaleOpts = document.querySelectorAll('#char-accessory .female-opt');

        if (this.gender === 'male') {
            maleOpts.forEach(o => o.classList.remove('hidden'));
            femaleOpts.forEach(o => o.classList.add('hidden'));
            if (this.accessory === 'bow' || this.accessory === 'lashes') {
                this.accessorySelect.value = 'none';
                this.accessory = 'none';
            }
        } else {
            maleOpts.forEach(o => o.classList.add('hidden'));
            femaleOpts.forEach(o => o.classList.remove('hidden'));
            if (this.accessory === 'cap' || this.accessory === 'bowtie') {
                this.accessorySelect.value = 'none';
                this.accessory = 'none';
            }
        }
    }

    updateCSSVariable() {
        document.documentElement.style.setProperty('--color-theme', this.color);
        // Add subtle opacity to theme glow color
        const rgb = this.hexToRgb(this.color);
        if (rgb) {
            document.documentElement.style.setProperty('--color-theme-glow', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.45)`);
        }
    }

    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }

    startPreviewLoop() {
        const tick = () => {
            if (document.getElementById('customizer-screen').classList.contains('hidden')) {
                return; // Stop rendering preview if page is hidden
            }

            // Animate mouth
            this.mouthAngle += 0.015 * this.mouthDir;
            if (this.mouthAngle > 0.45 || this.mouthAngle < 0.05) {
                this.mouthDir *= -1;
            }

            // Draw Preview Canvas
            if (this.previewCtx) {
                const w = this.previewCanvas.width;
                const h = this.previewCanvas.height;
                this.previewCtx.clearRect(0, 0, w, h);
                
                // Draw Preview Grid / Background circle
                this.previewCtx.beginPath();
                this.previewCtx.arc(w/2, h/2, w/2 - 2, 0, Math.PI*2);
                this.previewCtx.fillStyle = 'rgba(0,0,0,0.4)';
                this.previewCtx.fill();

                // Draw Pacman sprite centered
                drawPlayerSprite(
                    this.previewCtx, 
                    w/2, 
                    h/2, 
                    35, 
                    -0.2, // slightly tilted preview
                    this.mouthAngle, 
                    this.color, 
                    this.gender, 
                    this.accessory
                );
            }

            requestAnimationFrame(tick);
        };
        tick();
    }
}

// Instantiate Customizer
let customizer = new CharacterCustomizer();


// ==========================================
// 4. MAP TEMPLATE & COORDINATE SYSTEM
// ==========================================
const TILE_SIZE = 20;
const COLS = 28;
const ROWS = 31;

const ORIGINAL_MAP = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,3,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,3,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
    [1,2,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,2,1],
    [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
    [1,1,1,1,1,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,1,1,1,1,1],
    [0,0,0,0,0,1,2,1,1,1,1,1,0,1,1,0,1,1,1,1,1,2,1,0,0,0,0,0],
    [0,0,0,0,0,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,0,0,0,0,0],
    [0,0,0,0,0,1,2,1,1,0,1,1,1,4,4,1,1,1,0,1,1,2,1,0,0,0,0,0],
    [1,1,1,1,1,1,2,1,1,0,1,0,0,0,0,0,0,1,0,1,1,2,1,1,1,1,1,1],
    [0,0,0,0,0,0,2,0,0,0,1,0,5,5,5,5,0,1,0,0,0,2,0,0,0,0,0,0], // Left Tunnel (Col 0) & Right Tunnel (Col 27) at Row 13
    [1,1,1,1,1,1,2,1,1,0,1,0,5,5,5,5,0,1,0,1,1,2,1,1,1,1,1,1],
    [0,0,0,0,0,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,0,0,0,0,0],
    [0,0,0,0,0,1,2,1,1,0,0,0,0,0,0,0,0,0,0,1,1,2,1,0,0,0,0,0],
    [0,0,0,0,0,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,0,0,0,0,0],
    [1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1],
    [1,3,2,2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,2,2,2,2,3,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,2,1,1,1,1,2,1,1,1,1,1,2,1,1,2,1,1,1,1,1,2,1,1,1,1,2,1],
    [1,2,2,2,1,1,2,2,2,2,2,2,2,0,0,2,2,2,2,2,2,2,1,1,2,2,2,1],
    [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
    [1,1,1,2,1,1,2,1,1,2,1,1,1,1,1,1,1,1,2,1,1,2,1,1,2,1,1,1],
    [1,2,2,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,1,1,2,2,2,2,2,2,1],
    [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
    [1,2,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,1,1,1,1,1,1,1,1,1,2,1],
    [1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

// Helper to copy multi-dimensional array
function getMapCopy() {
    return ORIGINAL_MAP.map(row => [...row]);
}


// ==========================================
// 5. PLAYER (PACMAN) CLASS
// ==========================================
class Player {
    constructor(name, gender, accessory, color) {
        this.name = name;
        this.gender = gender;
        this.accessory = accessory;
        this.color = color;

        this.resetPosition();

        this.mouthAngle = 0.2;
        this.mouthSpeed = 0.15;
        this.mouthDir = 1;

        this.lives = 3;
    }

    resetPosition() {
        // Tile coords for starting Pacman position (classic is center bottom)
        this.tileX = 14;
        this.tileY = 22;
        this.x = this.tileX * TILE_SIZE + TILE_SIZE / 2;
        this.y = this.tileY * TILE_SIZE + TILE_SIZE / 2;

        this.dirX = 0;
        this.dirY = 0;
        this.nextDirX = 0;
        this.nextDirY = 0;
        
        this.speed = 2.5; // pixel movement speed
        this.angle = 0;   // facing direction angle in radians
    }

    update(map) {
        // Handle wrap around tunnel smoothly
        if (this.x < -TILE_SIZE / 2) {
            this.x = COLS * TILE_SIZE - TILE_SIZE / 2;
        } else if (this.x > COLS * TILE_SIZE - TILE_SIZE / 2) {
            this.x = -TILE_SIZE / 2;
        }

        // Try to change direction at grid intersections
        if (Number.isInteger((this.x - TILE_SIZE / 2) / TILE_SIZE) &&
            Number.isInteger((this.y - TILE_SIZE / 2) / TILE_SIZE)) {
            
            this.tileX = Math.round((this.x - TILE_SIZE / 2) / TILE_SIZE);
            this.tileY = Math.round((this.y - TILE_SIZE / 2) / TILE_SIZE);

            // Can change to next desired direction?
            if (this.isValidMove(this.tileX + this.nextDirX, this.tileY + this.nextDirY, map)) {
                this.dirX = this.nextDirX;
                this.dirY = this.nextDirY;
                
                // Update rotation angle
                if (this.dirX === 1) this.angle = 0;
                else if (this.dirX === -1) this.angle = Math.PI;
                else if (this.dirY === 1) this.angle = Math.PI / 2;
                else if (this.dirY === -1) this.angle = -Math.PI / 2;
            }

            // If path blocked in current direction, stop
            if (!this.isValidMove(this.tileX + this.dirX, this.tileY + this.dirY, map)) {
                this.dirX = 0;
                this.dirY = 0;
            }
        }

        // Apply movement
        this.x += this.dirX * this.speed;
        this.y += this.dirY * this.speed;

        // Animate chomp if moving
        if (this.dirX !== 0 || this.dirY !== 0) {
            this.mouthAngle += this.mouthSpeed * this.mouthDir;
            if (this.mouthAngle > 0.4 || this.mouthAngle < 0.05) {
                this.mouthDir *= -1;
            }
        } else {
            this.mouthAngle = 0.2; // default slightly open mouth
        }
    }

    isValidMove(tx, ty, map) {
        // Tunnel wrap check
        if (ty === 13 && (tx < 0 || tx >= COLS)) return true;
        
        // Map bounds check
        if (tx < 0 || tx >= COLS || ty < 0 || ty >= ROWS) return false;
        
        const cell = map[ty][tx];
        // Cannot enter walls (1) or the ghost house gate (4)
        return cell !== 1 && cell !== 4;
    }

    draw(ctx) {
        drawPlayerSprite(
            ctx, 
            this.x, 
            this.y, 
            TILE_SIZE / 2 + 2, // slightly larger than tile for aesthetics
            this.angle, 
            this.mouthAngle, 
            this.color, 
            this.gender, 
            this.accessory
        );
    }
}


// ==========================================
// 6. GHOSTS CLASS & PATHFINDING
// ==========================================
const GHOST_CONFIG = [
    { name: 'Blinky', color: '#ff3b30', scatterX: 25, scatterY: 0 },   // Red (Chase: Target Player)
    { name: 'Pinky',  color: '#ff8eb2', scatterX: 2,  scatterY: 0 },   // Pink (Chase: 4 tiles ahead of player)
    { name: 'Inky',   color: '#00f0ff', scatterX: 27, scatterY: 30 },  // Cyan (Chase: Vector math Blinky & Player)
    { name: 'Clyde',  color: '#ff9500', scatterX: 0,  scatterY: 30 }   // Orange (Chase: Pacman target if far, else scatter corner)
];

class Ghost {
    constructor(index) {
        this.config = GHOST_CONFIG[index];
        this.name = this.config.name;
        this.color = this.config.color;
        this.scatterTargetX = this.config.scatterX;
        this.scatterTargetY = this.config.scatterY;

        this.resetPosition(index);
        this.speed = 2.0; // slightly slower than pacman
        this.frightenedSpeed = 1.0;
        this.eyeSpeed = 4.0; // when dead, goes back fast
    }

    resetPosition(index) {
        // Spawn coordinates in Ghost House (center)
        this.spawnX = (12 + index) * TILE_SIZE + TILE_SIZE / 2;
        // Adjust grid placements so they spawn inside box (rows 13-14, cols 12-15)
        this.spawnY = 13 * TILE_SIZE + TILE_SIZE / 2;
        if (index === 0) {
            // Blinky starts outside/on top of gate
            this.tileX = 13;
            this.tileY = 11;
        } else {
            // Others start inside
            this.tileX = 12 + index;
            this.tileY = 13;
        }

        this.x = this.tileX * TILE_SIZE + TILE_SIZE / 2;
        this.y = this.tileY * TILE_SIZE + TILE_SIZE / 2;

        this.dirX = 0;
        this.dirY = -1; // Heading upwards
        
        this.mode = 'scatter'; // scatter, chase, frightened, dead
        this.modeTimer = 0;
        
        this.targetX = this.scatterTargetX;
        this.targetY = this.scatterTargetY;
    }

    update(map, player, blinkyPos, ticks) {
        // Handle speed based on mode
        let currentSpeed = this.speed;
        if (this.mode === 'frightened') {
            currentSpeed = this.frightenedSpeed;
        } else if (this.mode === 'dead') {
            currentSpeed = this.eyeSpeed;
        }

        // Handle wrap around tunnel smoothly
        if (this.x < -TILE_SIZE / 2) {
            this.x = COLS * TILE_SIZE - TILE_SIZE / 2;
        } else if (this.x > COLS * TILE_SIZE - TILE_SIZE / 2) {
            this.x = -TILE_SIZE / 2;
        }

        // Aligning to grid checking
        if (Number.isInteger((this.x - TILE_SIZE / 2) / TILE_SIZE) &&
            Number.isInteger((this.y - TILE_SIZE / 2) / TILE_SIZE)) {
            
            this.tileX = Math.round((this.x - TILE_SIZE / 2) / TILE_SIZE);
            this.tileY = Math.round((this.y - TILE_SIZE / 2) / TILE_SIZE);

            // Regenerate dead ghost once it reaches the spawner house (rows 12-14, cols 12-15)
            if (this.mode === 'dead' && this.tileY === 13 && (this.tileX >= 12 && this.tileX <= 15)) {
                this.mode = 'chase';
                this.modeTimer = 0;
                currentSpeed = this.speed;
            }

            // Target Updates
            this.updateTarget(player, blinkyPos);

            // Choose next path
            this.makeMoveDecision(map);
        }

        this.x += this.dirX * currentSpeed;
        this.y += this.dirY * currentSpeed;
    }

    updateTarget(player, blinkyPos) {
        if (this.mode === 'dead') {
            // Target is the ghost house entrance
            this.targetX = 13;
            this.targetY = 12;
            return;
        }

        if (this.mode === 'frightened') {
            // Random targeted direction, handled in decision making
            return;
        }

        if (this.mode === 'scatter') {
            this.targetX = this.scatterTargetX;
            this.targetY = this.scatterTargetY;
            return;
        }

        // CHASE MODE: Unique target algorithms
        switch (this.name) {
            case 'Blinky':
                // Targets pacman directly
                this.targetX = player.tileX;
                this.targetY = player.tileY;
                break;
            case 'Pinky':
                // Targets 4 tiles ahead of pacman
                this.targetX = player.tileX + player.dirX * 4;
                this.targetY = player.tileY + player.dirY * 4;
                break;
            case 'Inky':
                // Vector target: Two tiles ahead of player, double the vector from Blinky to that tile
                const p2X = player.tileX + player.dirX * 2;
                const p2Y = player.tileY + player.dirY * 2;
                this.targetX = p2X + (p2X - blinkyPos.x);
                this.targetY = p2Y + (p2Y - blinkyPos.y);
                break;
            case 'Clyde':
                // Target player if distance > 8 tiles, else target scatter corner
                const dx = player.tileX - this.tileX;
                const dy = player.tileY - this.tileY;
                const distSq = dx*dx + dy*dy;
                if (distSq > 64) { // 8 squared
                    this.targetX = player.tileX;
                    this.targetY = player.tileY;
                } else {
                    this.targetX = this.scatterTargetX;
                    this.targetY = this.scatterTargetY;
                }
                break;
        }
    }

    makeMoveDecision(map) {
        const directions = [
            { dx: 0, dy: -1 }, // Up
            { dx: -1, dy: 0 }, // Left
            { dx: 0, dy: 1 },  // Down
            { dx: 1, dy: 0 }   // Right
        ];

        let validMoves = [];

        directions.forEach(d => {
            // Don't turn back 180 degrees (Ghosts cannot reverse unless frightened state changes)
            if (d.dx === -this.dirX && d.dy === -this.dirY) return;

            const nextX = this.tileX + d.dx;
            const nextY = this.tileY + d.dy;

            // Tunnel wrap check
            if (nextY === 13 && (nextX < 0 || nextX >= COLS)) {
                validMoves.push(d);
                return;
            }

            if (nextX >= 0 && nextX < COLS && nextY >= 0 && nextY < ROWS) {
                const cell = map[nextY][nextX];
                
                // Normal path traversal (walls are blocked)
                if (cell !== 1) {
                    // Dead ghosts can cross the gate (4) to go back in.
                    // Living ghosts cannot enter the gate (4) from outside.
                    if (cell === 4 && this.mode !== 'dead') return;

                    validMoves.push(d);
                }
            }
        });

        // Corner case: if no moves, allow reversing (rare trapped scenario)
        if (validMoves.length === 0) {
            validMoves.push({ dx: -this.dirX, dy: -this.dirY });
        }

        // Choose move
        if (this.mode === 'frightened') {
            // Choose a random valid direction
            const choice = validMoves[Math.floor(Math.random() * validMoves.length)];
            this.dirX = choice.dx;
            this.dirY = choice.dy;
        } else {
            // Pathfinding: Choose direction that minimizes straight-line distance to target tile
            let bestMove = null;
            let minDist = Infinity;

            validMoves.forEach(m => {
                const nextX = this.tileX + m.dx;
                const nextY = this.tileY + m.dy;
                
                const dx = this.targetX - nextX;
                const dy = this.targetY - nextY;
                const dist = dx*dx + dy*dy; // Euclidean squared

                if (dist < minDist) {
                    minDist = dist;
                    bestMove = m;
                }
            });

            if (bestMove) {
                this.dirX = bestMove.dx;
                this.dirY = bestMove.dy;
            }
        }
    }

    draw(ctx, frightenedTick) {
        const radius = TILE_SIZE / 2;
        const waveOffset = Math.sin(Date.now() * 0.01) * 3;

        ctx.save();
        ctx.translate(this.x, this.y);

        // Draw Ghost Base Body
        ctx.beginPath();
        // Rounded head
        ctx.arc(0, -2, radius + 1, Math.PI, 0);
        // Straight sides downwards
        ctx.lineTo(radius + 1, radius);
        
        // Wavy skirt at bottom
        const waveCount = 3;
        const width = (radius + 1) * 2;
        const step = width / waveCount;
        for (let i = 0; i < waveCount; i++) {
            const startX = (radius + 1) - i * step;
            const targetX = startX - step;
            // Oscillate peaks
            ctx.quadraticCurveTo(
                startX - step/2, radius + waveOffset, 
                targetX, radius
            );
        }
        
        ctx.lineTo(-(radius + 1), -2);
        ctx.closePath();

        // Color & Glow style depending on state
        if (this.mode === 'dead') {
            // Drawn invisible body, only eyes visible
            ctx.fillStyle = 'rgba(0,0,0,0)';
            ctx.shadowBlur = 0;
        } else if (this.mode === 'frightened') {
            // Is it blinking near end?
            const isBlinkWhite = frightenedTick < 120 && Math.floor(frightenedTick / 10) % 2 === 0;
            ctx.fillStyle = isBlinkWhite ? '#ffffff' : '#001fc2';
            ctx.shadowBlur = 12;
            ctx.shadowColor = isBlinkWhite ? 'rgba(255,255,255,0.45)' : 'rgba(0,31,194,0.6)';
        } else {
            // Normal color
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 12;
            ctx.shadowColor = this.color;
        }
        
        ctx.fill();
        ctx.shadowBlur = 0; // reset glow

        // Draw Ghost Eyes (Pupils look in direction of movement)
        if (this.mode !== 'dead' && this.mode !== 'frightened') {
            // Normal eyes
            this.drawEyePair(ctx, radius, this.dirX, this.dirY, '#ffffff', '#0000ff');
        } else if (this.mode === 'frightened') {
            // Frightened squiggly face (white eyes, no pupils, straight mouth)
            // Eyes
            ctx.fillStyle = '#ff8f00'; // orange eyes
            ctx.beginPath();
            ctx.arc(-radius * 0.4, -radius * 0.2, 2.5, 0, Math.PI*2);
            ctx.arc(radius * 0.4, -radius * 0.2, 2.5, 0, Math.PI*2);
            ctx.fill();
            // Mouth (wiggly line)
            ctx.strokeStyle = '#ff8f00';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-radius * 0.5, radius * 0.4);
            ctx.lineTo(-radius * 0.2, radius * 0.25);
            ctx.lineTo(0, radius * 0.4);
            ctx.lineTo(radius * 0.2, radius * 0.25);
            ctx.lineTo(radius * 0.5, radius * 0.4);
            ctx.stroke();
        } else if (this.mode === 'dead') {
            // Only pupils/eyes
            this.drawEyePair(ctx, radius, this.dirX, this.dirY, 'rgba(255, 255, 255, 0.4)', '#0000ff');
        }

        ctx.restore();
    }

    drawEyePair(ctx, radius, dx, dy, eyeBg, pupilColor) {
        ctx.fillStyle = eyeBg;
        
        const leftEyeX = -radius * 0.4;
        const rightEyeX = radius * 0.4;
        const eyeY = -radius * 0.2;
        
        ctx.beginPath();
        ctx.arc(leftEyeX, eyeY, 4, 0, Math.PI * 2);
        ctx.arc(rightEyeX, eyeY, 4, 0, Math.PI * 2);
        ctx.fill();

        // Pupils offsets
        let px = dx * 2;
        let py = dy * 2;
        
        ctx.fillStyle = pupilColor;
        ctx.beginPath();
        ctx.arc(leftEyeX + px, eyeY + py, 2, 0, Math.PI * 2);
        ctx.arc(rightEyeX + px, eyeY + py, 2, 0, Math.PI * 2);
        ctx.fill();
    }
}


// ==========================================
// 7. CORE GAME CONTROLLER ENGINE
// ==========================================
class GameController {
    constructor(playerName, gender, accessory, color) {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');

        this.player = new Player(playerName, gender, accessory, color);
        
        // Spawn 4 ghosts
        this.ghosts = [
            new Ghost(0), // Blinky
            new Ghost(1), // Pinky
            new Ghost(2), // Inky
            new Ghost(3)  // Clyde
        ];

        this.map = getMapCopy();
        this.score = 0;
        this.level = 1;
        this.highScore = parseInt(localStorage.getItem('pacman_neon_high') || '0');
        
        this.isMuted = false;
        this.isPaused = false;
        this.gameOver = false;
        this.levelCleared = false;
        
        this.gameStarted = false;
        this.readyTimer = 180; // 3 seconds at 60fps for "GET READY"
        this.ticks = 0;

        // Frightened mode timers
        this.frightenedTicks = 0;
        this.frightenedDuration = 480; // 8 seconds at 60fps

        // Siren speed/level modifier
        this.ghostEatenScoreMultiplier = 1;

        this.initUI();
        this.bindControls();
        this.resetLevelState();
        
        // Load initial highscore displays
        document.getElementById('highscore-val').innerText = String(this.highScore).padStart(5, '0');
    }

    initUI() {
        this.updateScoreUI();
        this.updateLivesUI();
        document.getElementById('level-val').innerText = this.level;
    }

    updateScoreUI() {
        document.getElementById('score-val').innerText = String(this.score).padStart(5, '0');
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('pacman_neon_high', this.score);
            document.getElementById('highscore-val').innerText = String(this.highScore).padStart(5, '0');
        }
    }

    updateLivesUI() {
        const livesContainer = document.getElementById('lives-container');
        livesContainer.innerHTML = '';
        
        // Draw little pacman icons for lives
        for (let i = 0; i < this.player.lives; i++) {
            const canvasLive = document.createElement('canvas');
            canvasLive.width = 18;
            canvasLive.height = 18;
            canvasLive.className = 'live-icon';
            const liveCtx = canvasLive.getContext('2d');
            
            // Draw pacman facing left/up slightly
            drawPlayerSprite(
                liveCtx, 
                9, 9, 7, 
                -Math.PI / 4, 
                0.2, 
                this.player.color, 
                this.player.gender, 
                this.player.accessory
            );
            livesContainer.appendChild(canvasLive);
        }
    }

    bindControls() {
        // Keyboard movement
        window.addEventListener('keydown', (e) => {
            if (this.gameOver || this.levelCleared) return;

            // Pause
            if (e.key === 'p' || e.key === 'P') {
                this.togglePause();
                sound.playButton();
                return;
            }

            switch(e.key) {
                case 'ArrowUp':
                case 'w':
                case 'W':
                    this.player.nextDirX = 0;
                    this.player.nextDirY = -1;
                    e.preventDefault();
                    break;
                case 'ArrowDown':
                case 's':
                case 'S':
                    this.player.nextDirX = 0;
                    this.player.nextDirY = 1;
                    e.preventDefault();
                    break;
                case 'ArrowLeft':
                case 'a':
                case 'A':
                    this.player.nextDirX = -1;
                    this.player.nextDirY = 0;
                    e.preventDefault();
                    break;
                case 'ArrowRight':
                case 'd':
                case 'D':
                    this.player.nextDirX = 1;
                    this.player.nextDirY = 0;
                    e.preventDefault();
                    break;
            }
        });

        // UI Event Listeners
        const btnMute = document.getElementById('btn-sound-toggle');
        btnMute.replaceWith(btnMute.cloneNode(true)); // remove old listeners
        document.getElementById('btn-sound-toggle').addEventListener('click', () => {
            this.isMuted = sound.toggleMute();
            document.getElementById('btn-sound-toggle').innerHTML = this.isMuted ? '<span>🔇</span>' : '<span>🔊</span>';
        });

        const btnQuit = document.getElementById('btn-quit');
        btnQuit.replaceWith(btnQuit.cloneNode(true));
        document.getElementById('btn-quit').addEventListener('click', () => {
            this.quitGame();
        });

        // Retry & Menu Buttons on Game Over
        document.getElementById('btn-restart').onclick = () => {
            this.restartGame();
        };

        document.getElementById('btn-menu').onclick = () => {
            this.quitGame();
        };

        // Next Level Button on Win
        document.getElementById('btn-next-level').onclick = () => {
            this.nextLevel();
        };

        // Touch / Swipe Controls for Mobile
        let touchStartX = 0;
        let touchStartY = 0;

        window.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: false });

        window.addEventListener('touchmove', (e) => {
            // Prevent scrolling when swiping on the screen to play
            if (document.getElementById('game-screen').classList.contains('active')) {
                e.preventDefault();
            }
        }, { passive: false });

        window.addEventListener('touchend', (e) => {
            if (this.gameOver || this.levelCleared || this.isPaused) return;

            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;

            const dx = touchEndX - touchStartX;
            const dy = touchEndY - touchStartY;

            const minSwipe = 30; // Min swipe distance in pixels

            if (Math.abs(dx) > Math.abs(dy)) {
                // Horizontal Swipe
                if (Math.abs(dx) > minSwipe) {
                    if (dx > 0) {
                        this.player.nextDirX = 1;
                        this.player.nextDirY = 0;
                    } else {
                        this.player.nextDirX = -1;
                        this.player.nextDirY = 0;
                    }
                }
            } else {
                // Vertical Swipe
                if (Math.abs(dy) > minSwipe) {
                    if (dy > 0) {
                        this.player.nextDirX = 0;
                        this.player.nextDirY = 1;
                    } else {
                        this.player.nextDirX = 0;
                        this.player.nextDirY = -1;
                    }
                }
            }
        }, { passive: true });
    }

    resetLevelState() {
        this.player.resetPosition();
        this.ghosts.forEach((g, idx) => g.resetPosition(idx));
        
        // Mode control parameters (classic Pacman alternation timers)
        this.ticks = 0;
        this.readyTimer = 180; // Reset ready countdown overlay
        this.frightenedTicks = 0;

        document.getElementById('ready-overlay').classList.add('active');
        document.getElementById('ready-text').innerText = "HAZIRLAN!";
        document.getElementById('ready-text').className = "glow-text";
        
        document.getElementById('gameover-overlay').classList.add('hidden');
        document.getElementById('gameover-overlay').classList.remove('active');
        
        document.getElementById('win-overlay').classList.add('hidden');
        document.getElementById('win-overlay').classList.remove('active');

        sound.stopSiren();
    }

    togglePause() {
        this.isPaused = !this.isPaused;
        if (this.isPaused) {
            sound.stopSiren();
            document.getElementById('ready-overlay').classList.add('active');
            document.getElementById('ready-text').innerText = "DURAKLATILDI";
            document.getElementById('ready-text').className = "glow-text text-warning";
        } else {
            if (!this.gameOver && this.readyTimer <= 0) {
                sound.startSiren();
            }
            document.getElementById('ready-overlay').classList.remove('active');
        }
    }

    update() {
        if (this.isPaused || this.gameOver || this.levelCleared) return;

        // "GET READY" Countdown
        if (this.readyTimer > 0) {
            this.readyTimer--;
            if (this.readyTimer === 0) {
                document.getElementById('ready-overlay').classList.remove('active');
                sound.startSiren();
            }
            return;
        }

        this.ticks++;

        // Frightened mode handling
        if (this.frightenedTicks > 0) {
            this.frightenedTicks--;
            if (this.frightenedTicks === 0) {
                // Return all frightened ghosts to normal chase/scatter mode
                this.ghosts.forEach(g => {
                    if (g.mode === 'frightened') {
                        g.mode = 'chase';
                        g.modeTimer = 0;
                    }
                });
                this.ghostEatenScoreMultiplier = 1;
            }
        }

        // Global Ghosts Timers (Alternate scatter/chase modes)
        // E.g., scatter for 7 sec, chase 20 sec, scatter 7, chase 20, etc.
        const cycle = this.ticks % 1620; // 27 seconds cycle at 60fps
        this.ghosts.forEach(g => {
            if (g.mode !== 'dead' && g.mode !== 'frightened') {
                if (cycle < 420) { // first 7 seconds
                    g.mode = 'scatter';
                } else {
                    g.mode = 'chase';
                }
            }
        });

        // 1. Move Player
        this.player.update(this.map);

        // Get Blinky's coordinates for Inky's vector targeting
        const blinky = this.ghosts[0];
        const blinkyPos = { x: blinky.tileX, y: blinky.tileY };

        // 2. Move Ghosts
        this.ghosts.forEach(g => {
            g.update(this.map, this.player, blinkyPos, this.ticks);
        });

        // 3. Collision Checks
        this.checkPelletEating();
        this.checkGhostCollisions();
    }

    checkPelletEating() {
        const tx = this.player.tileX;
        const ty = this.player.tileY;

        // Boundaries checks
        if (tx < 0 || tx >= COLS || ty < 0 || ty >= ROWS) return;

        const cell = this.map[ty][tx];

        if (cell === 2) {
            // Eat normal pellet
            this.map[ty][tx] = 0;
            this.score += 10;
            this.updateScoreUI();
            sound.playWaka();
            this.checkWinCondition();
        } 
        else if (cell === 3) {
            // Eat power pellet
            this.map[ty][tx] = 0;
            this.score += 50;
            this.updateScoreUI();
            sound.playPowerPelletEat();
            
            // Frighten all living ghosts
            this.ghosts.forEach(g => {
                if (g.mode !== 'dead') {
                    g.mode = 'frightened';
                    // Force reverse immediately when frightened
                    g.dirX *= -1;
                    g.dirY *= -1;
                }
            });
            this.frightenedTicks = this.frightenedDuration;
            this.ghostEatenScoreMultiplier = 1; // reset eat ghosts score
            this.checkWinCondition();
        }
    }

    checkGhostCollisions() {
        const px = this.player.x;
        const py = this.player.y;
        const hitDistance = TILE_SIZE * 0.8; // buffer space

        this.ghosts.forEach(g => {
            const dx = px - g.x;
            const dy = py - g.y;
            const distance = Math.sqrt(dx*dx + dy*dy);

            if (distance < hitDistance) {
                if (g.mode === 'frightened') {
                    // Eat ghost!
                    g.mode = 'dead';
                    this.score += 200 * this.ghostEatenScoreMultiplier;
                    this.ghostEatenScoreMultiplier *= 2; // double points for consecutive eats
                    this.updateScoreUI();
                    sound.playEatGhost();
                } 
                else if (g.mode !== 'dead') {
                    // Pacman dies
                    this.handlePlayerDeath();
                }
            }
        });
    }

    handlePlayerDeath() {
        this.player.lives--;
        this.updateLivesUI();
        sound.playDeath();

        if (this.player.lives <= 0) {
            this.gameOver = true;
            document.getElementById('final-char-name').innerText = this.player.name;
            document.getElementById('final-score').innerText = this.score;
            document.getElementById('gameover-overlay').classList.remove('hidden');
            document.getElementById('gameover-overlay').classList.add('active');
        } else {
            // Reset positions, but keep map pellets
            this.resetLevelState();
        }
    }

    checkWinCondition() {
        // Check if any pellets (2) or power pellets (3) remain on map
        let remaining = 0;
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (this.map[r][c] === 2 || this.map[r][c] === 3) {
                    remaining++;
                }
            }
        }

        if (remaining === 0) {
            this.levelCleared = true;
            sound.playWin();
            document.getElementById('win-overlay').classList.remove('hidden');
            document.getElementById('win-overlay').classList.add('active');
        }
    }

    nextLevel() {
        this.level++;
        this.map = getMapCopy();
        
        // Increase speeds slightly to make level harder
        this.player.speed = Math.min(4.0, 2.5 + this.level * 0.15);
        this.ghosts.forEach(g => {
            g.speed = Math.min(3.8, 2.0 + this.level * 0.15);
        });

        document.getElementById('level-val').innerText = this.level;
        this.resetLevelState();
        this.levelCleared = false;
        
        // Play start melody again
        sound.playStartSong();
    }

    restartGame() {
        this.score = 0;
        this.level = 1;
        this.player.lives = 3;
        this.map = getMapCopy();
        
        this.initUI();
        this.resetLevelState();
        this.gameOver = false;
        
        sound.playStartSong();
    }

    quitGame() {
        this.gameOver = false;
        this.levelCleared = false;
        sound.stopSiren();
        
        // Hide overlays
        document.getElementById('gameover-overlay').classList.add('hidden');
        document.getElementById('gameover-overlay').classList.remove('active');
        document.getElementById('win-overlay').classList.add('hidden');
        document.getElementById('win-overlay').classList.remove('active');
        
        // Toggle Panels
        document.getElementById('game-screen').classList.add('hidden');
        document.getElementById('customizer-screen').classList.remove('hidden');
        document.getElementById('game-screen').classList.remove('active');
        document.getElementById('customizer-screen').classList.add('active');
    }

    draw() {
        // Clear viewport
        this.ctx.fillStyle = '#020205';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // 1. Draw Maze Walls and Pellets
        this.drawMap();

        // 2. Draw Pellets
        this.drawPellets();

        // 3. Draw Player
        this.player.draw(this.ctx);

        // 4. Draw Ghosts
        this.ghosts.forEach(g => {
            g.draw(this.ctx, this.frightenedTicks);
        });
    }

    drawMap() {
        this.ctx.lineWidth = 2.5;
        this.ctx.shadowBlur = 0;

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                const cell = this.map[r][c];

                if (cell === 1) {
                    // WALL: Draw neat neon blocks/lines
                    this.ctx.strokeStyle = '#0a2eff'; // neon blue wall
                    this.ctx.shadowColor = 'rgba(10, 46, 255, 0.4)';
                    this.ctx.shadowBlur = 6;
                    
                    const x = c * TILE_SIZE;
                    const y = r * TILE_SIZE;

                    // Draw inner border logic for map blocks
                    this.ctx.strokeRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
                } 
                else if (cell === 4) {
                    // GATE: Ghost house entry barrier (pink dashed glow)
                    this.ctx.strokeStyle = '#ff33aa';
                    this.ctx.shadowColor = 'rgba(255, 51, 170, 0.6)';
                    this.ctx.shadowBlur = 8;
                    this.ctx.lineWidth = 3;
                    
                    this.ctx.beginPath();
                    this.ctx.moveTo(c * TILE_SIZE, r * TILE_SIZE + TILE_SIZE / 2);
                    this.ctx.lineTo((c + 1) * TILE_SIZE, r * TILE_SIZE + TILE_SIZE / 2);
                    this.ctx.stroke();
                    
                    // Reset styling
                    this.ctx.lineWidth = 2.5;
                }
            }
        }
        
        // Reset shadow
        this.ctx.shadowBlur = 0;
    }

    drawPellets() {
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                const cell = this.map[r][c];
                const x = c * TILE_SIZE + TILE_SIZE / 2;
                const y = r * TILE_SIZE + TILE_SIZE / 2;

                if (cell === 2) {
                    // Regular Pellet (Neon Cyan/Blue small glowing dot)
                    this.ctx.beginPath();
                    this.ctx.arc(x, y, 2.5, 0, Math.PI * 2);
                    this.ctx.fillStyle = '#00ffff';
                    this.ctx.shadowColor = 'rgba(0, 255, 255, 0.6)';
                    this.ctx.shadowBlur = 4;
                    this.ctx.fill();
                } 
                else if (cell === 3) {
                    // Power Pellet (Flashing large neon pink sphere)
                    const pulse = Math.abs(Math.sin(Date.now() * 0.008));
                    
                    this.ctx.beginPath();
                    this.ctx.arc(x, y, 6, 0, Math.PI * 2);
                    this.ctx.fillStyle = '#ff007f';
                    this.ctx.shadowColor = 'rgba(255, 0, 127, 0.8)';
                    this.ctx.shadowBlur = 8 + pulse * 6;
                    this.ctx.fill();
                }
            }
        }
        this.ctx.shadowBlur = 0; // reset
    }
}


// ==========================================
// 8. BOOTSTRAPING FUNCTION
// ==========================================
let activeGame = null;

function startGameEngine(name, gender, accessory, color) {
    if (activeGame) {
        activeGame.quitGame();
    }
    
    activeGame = new GameController(name, gender, accessory, color);

    const run = () => {
        if (!activeGame || activeGame.gameOver || activeGame.levelCleared) {
            // Re-render final states and stop loops if terminated
            if (activeGame) {
                activeGame.draw();
            }
            return;
        }

        activeGame.update();
        activeGame.draw();

        requestAnimationFrame(run);
    };
    run();
}
