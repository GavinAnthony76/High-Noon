/**
 * HIGH NOON: ULTIMATE SHOWDOWN
 * AAA-Quality Western Dueling Game
 *
 * Features:
 * - Best of 3 rounds system
 * - Professional sound system with dynamic music
 * - Particle effects and screen shake
 * - Advanced game states and smooth transitions
 * - Real-time statistics and achievements
 * - Cinematic sequences and effects
 * - Responsive design and accessibility
 */

// Register Service Worker for PWA
if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker registered:', reg))
            .catch(err => console.error('Service Worker registration failed:', err));
    });
}

class AudioManager {
    constructor() {
        this.context = null;
        this.sounds = new Map();
        this.music = null;
        this.volumes = {
            master: 0.75,
            music: 0.6,
            sfx: 0.85
        };
        this.enabled = {
            music: true,
            sfx: true
        };
        this.initializeAudio();
    }

    async initializeAudio() {
        try {
            this.context = new (window.AudioContext || window.webkitAudioContext)();
            this.loadSounds();
        } catch (error) {
            console.log('Audio context not supported');
        }
    }

    loadSounds() {
        // Generate synthetic sounds for the game
        this.createGunshot();
        this.createCountdownBeep();
        this.createVictorySound();
        this.createMenuSound();
        this.createAmbientWind();
    }

    createGunshot() {
        if (!this.context) return;

        const sound = () => {
            // Triple-layered gunshot for AAA quality
            const now = this.context.currentTime;

            // Layer 1: Deep bass explosion
            const bass = this.context.createOscillator();
            const bassGain = this.context.createGain();
            bass.connect(bassGain);
            bassGain.connect(this.context.destination);
            bass.type = 'sawtooth';
            bass.frequency.setValueAtTime(80, now);
            bass.frequency.exponentialRampToValueAtTime(40, now + 0.08);
            bassGain.gain.setValueAtTime(1.0 * this.volumes.sfx * this.volumes.master, now);
            bassGain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
            bass.start(now);
            bass.stop(now + 0.15);

            // Layer 2: Mid-range crack
            const crack = this.context.createOscillator();
            const crackGain = this.context.createGain();
            const crackFilter = this.context.createBiquadFilter();
            crack.connect(crackFilter);
            crackFilter.connect(crackGain);
            crackGain.connect(this.context.destination);
            crack.type = 'square';
            crack.frequency.setValueAtTime(200, now);
            crack.frequency.exponentialRampToValueAtTime(80, now + 0.1);
            crackFilter.type = 'bandpass';
            crackFilter.frequency.setValueAtTime(600, now);
            crackGain.gain.setValueAtTime(0.6 * this.volumes.sfx * this.volumes.master, now);
            crackGain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
            crack.start(now);
            crack.stop(now + 0.2);

            // Layer 3: High-frequency snap
            const snap = this.context.createOscillator();
            const snapGain = this.context.createGain();
            snap.connect(snapGain);
            snapGain.connect(this.context.destination);
            snap.type = 'triangle';
            snap.frequency.setValueAtTime(1200, now);
            snap.frequency.exponentialRampToValueAtTime(300, now + 0.05);
            snapGain.gain.setValueAtTime(0.4 * this.volumes.sfx * this.volumes.master, now);
            snapGain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
            snap.start(now);
            snap.stop(now + 0.1);

            // Haptic feedback for mobile
            if (navigator.vibrate) {
                navigator.vibrate(100);
            }
        };

        this.sounds.set('gunshot', sound);
    }

    createCountdownBeep() {
        if (!this.context) return;
        
        const sound = (pitch = 1) => {
            const oscillator = this.context.createOscillator();
            const gainNode = this.context.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.context.destination);
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(800 * pitch, this.context.currentTime);
            
            gainNode.gain.setValueAtTime(0.5 * this.volumes.sfx * this.volumes.master, this.context.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.2);
            
            oscillator.start();
            oscillator.stop(this.context.currentTime + 0.2);
        };
        
        this.sounds.set('beep', sound);
    }

    createVictorySound() {
        if (!this.context) return;
        
        const sound = () => {
            const notes = [523.25, 659.25, 783.99, 1046.50]; // C, E, G, C
            notes.forEach((freq, i) => {
                setTimeout(() => {
                    const oscillator = this.context.createOscillator();
                    const gainNode = this.context.createGain();
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(this.context.destination);
                    
                    oscillator.type = 'triangle';
                    oscillator.frequency.setValueAtTime(freq, this.context.currentTime);
                    
                    gainNode.gain.setValueAtTime(0.4 * this.volumes.sfx * this.volumes.master, this.context.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.5);
                    
                    oscillator.start();
                    oscillator.stop(this.context.currentTime + 0.5);
                }, i * 150);
            });
        };
        
        this.sounds.set('victory', sound);
    }

    createMenuSound() {
        if (!this.context) return;
        
        const sound = () => {
            const oscillator = this.context.createOscillator();
            const gainNode = this.context.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.context.destination);
            
            oscillator.type = 'triangle';
            oscillator.frequency.setValueAtTime(440, this.context.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(880, this.context.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0.3 * this.volumes.sfx * this.volumes.master, this.context.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.2);
            
            oscillator.start();
            oscillator.stop(this.context.currentTime + 0.2);
        };
        
        this.sounds.set('menu', sound);
    }

    createAmbientWind() {
        if (!this.context) return;
        
        const sound = () => {
            const bufferSize = this.context.sampleRate * 2;
            const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
            const output = buffer.getChannelData(0);
            
            for (let i = 0; i < bufferSize; i++) {
                output[i] = (Math.random() * 2 - 1) * 0.1;
            }
            
            const source = this.context.createBufferSource();
            const filterNode = this.context.createBiquadFilter();
            const gainNode = this.context.createGain();
            
            source.buffer = buffer;
            source.loop = true;
            
            source.connect(filterNode);
            filterNode.connect(gainNode);
            gainNode.connect(this.context.destination);
            
            filterNode.type = 'lowpass';
            filterNode.frequency.setValueAtTime(200, this.context.currentTime);
            
            gainNode.gain.setValueAtTime(0.1 * this.volumes.music * this.volumes.master, this.context.currentTime);
            
            source.start();
            return source;
        };
        
        this.sounds.set('wind', sound);
    }

    playSound(name, ...args) {
        if (!this.enabled.sfx || !this.sounds.has(name)) return;
        
        try {
            if (this.context && this.context.state === 'suspended') {
                this.context.resume();
            }
            this.sounds.get(name)(...args);
        } catch (error) {
            console.log('Error playing sound:', error);
        }
    }

    setVolume(type, value) {
        this.volumes[type] = value / 100;
    }

    toggleMusic() {
        this.enabled.music = !this.enabled.music;
        if (this.music) {
            if (this.enabled.music) {
                this.music.gain.setValueAtTime(this.volumes.music * this.volumes.master, this.context.currentTime);
            } else {
                this.music.gain.setValueAtTime(0, this.context.currentTime);
            }
        }
    }

    toggleSFX() {
        this.enabled.sfx = !this.enabled.sfx;
    }
}

class ParticleSystem {
    constructor(container) {
        this.container = container;
        this.particles = [];
    }

    createDustExplosion(x, y) {
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.width = '4px';
            particle.style.height = '4px';
            particle.style.background = '#8B4513';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '1000';
            
            this.container.appendChild(particle);
            
            const angle = (Math.PI * 2 * i) / 15;
            const velocity = 50 + Math.random() * 100;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            this.animateParticle(particle, vx, vy);
        }
    }

    createBloodSplatter(x, y) {
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.width = (3 + Math.random() * 5) + 'px';
            particle.style.height = (3 + Math.random() * 5) + 'px';
            particle.style.background = '#8B0000';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '1000';
            
            this.container.appendChild(particle);
            
            const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.5;
            const velocity = 30 + Math.random() * 60;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity - 20;
            
            this.animateParticle(particle, vx, vy, '#8B0000');
        }
    }

    createVictoryConfetti(x, y) {
        const colors = ['#FFD700', '#FF4500', '#FF6347', '#FFA500'];
        
        for (let i = 0; i < 25; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '2px';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '1000';
            
            this.container.appendChild(particle);
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = 100 + Math.random() * 150;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity - 50;
            
            this.animateParticle(particle, vx, vy, null, 2000);
        }
    }

    animateParticle(particle, vx, vy, color = null, duration = 1000) {
        let x = parseInt(particle.style.left);
        let y = parseInt(particle.style.top);
        const gravity = 200;
        const friction = 0.98;
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = elapsed / duration;
            
            if (progress >= 1) {
                particle.remove();
                return;
            }
            
            vx *= friction;
            vy += gravity / 60;
            vy *= friction;
            
            x += vx / 60;
            y += vy / 60;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.opacity = 1 - progress;
            
            if (color) {
                particle.style.background = color;
            }
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }
}

class ScreenEffects {
    constructor() {
        this.screenFlash = document.getElementById('screen-flash');
        this.screenShake = document.querySelector('.screen-shake-container');
    }

    flash(color = 'white', intensity = 1, duration = 300) {
        if (!this.screenFlash) return;
        
        this.screenFlash.style.background = `radial-gradient(circle, rgba(255,255,255,${intensity * 0.9}) 0%, rgba(255,215,0,${intensity * 0.6}) 30%, transparent 70%)`;
        this.screenFlash.classList.remove('hidden');
        this.screenFlash.classList.add('active');
        
        setTimeout(() => {
            this.screenFlash.classList.add('hidden');
            this.screenFlash.classList.remove('active');
        }, duration);
    }

    shake(intensity = 1, duration = 500) {
        if (!this.screenShake) return;
        
        this.screenShake.style.setProperty('--shake-intensity', intensity + 'px');
        this.screenShake.classList.add('shake');
        
        setTimeout(() => {
            this.screenShake.classList.remove('shake');
        }, duration);
    }

    bloodEffect() {
        this.flash('#8B0000', 0.8, 200);
        this.shake(3, 300);
    }

    gunfireEffect() {
        this.flash('#FFD700', 1, 150);
        this.shake(2, 250);
    }

    victoryEffect() {
        this.flash('#FFD700', 0.6, 500);
        // Gentle celebration shake
        setTimeout(() => this.shake(1, 200), 100);
        setTimeout(() => this.shake(1, 200), 400);
    }
}

class GameStatistics {
    constructor() {
        this.stats = this.loadStats();
    }

    loadStats() {
        const saved = localStorage.getItem('highNoonStats');
        return saved ? JSON.parse(saved) : {
            totalMatches: 0,
            totalWins: 0,
            fastestDraw: null,
            achievements: [],
            playTime: 0,
            roundsWon: 0,
            perfectMatches: 0
        };
    }

    saveStats() {
        localStorage.setItem('highNoonStats', JSON.stringify(this.stats));
    }

    recordMatch(won, reactionTime) {
        this.stats.totalMatches++;
        if (won) this.stats.totalWins++;
        if (reactionTime && (!this.stats.fastestDraw || reactionTime < this.stats.fastestDraw)) {
            this.stats.fastestDraw = reactionTime;
        }
        this.saveStats();
    }

    recordRoundWin() {
        this.stats.roundsWon++;
        this.saveStats();
    }

    checkAchievements(reactionTime, matchWon, perfectMatch = false) {
        const achievements = [];
        
        if (reactionTime < 0.5 && !this.stats.achievements.includes('quick_draw')) {
            achievements.push({
                id: 'quick_draw',
                name: 'QUICK DRAW',
                description: 'Win with sub-0.5s reaction time'
            });
            this.stats.achievements.push('quick_draw');
        }
        
        if (this.stats.totalWins >= 10 && !this.stats.achievements.includes('gunslinger')) {
            achievements.push({
                id: 'gunslinger',
                name: 'GUNSLINGER',
                description: 'Win 10 matches'
            });
            this.stats.achievements.push('gunslinger');
        }
        
        if (perfectMatch && !this.stats.achievements.includes('perfect_match')) {
            achievements.push({
                id: 'perfect_match',
                name: 'PERFECT MATCH',
                description: 'Win 3-0 without taking damage'
            });
            this.stats.achievements.push('perfect_match');
        }
        
        this.saveStats();
        return achievements;
    }

    formatTime(seconds) {
        if (!seconds) return '--';
        return seconds.toFixed(2) + 's';
    }

    getWinRate() {
        return this.stats.totalMatches > 0 ? 
            ((this.stats.totalWins / this.stats.totalMatches) * 100).toFixed(1) + '%' : 
            '0%';
    }
}

class HighNoonGame {
    constructor() {
        // Core game state
        this.gameState = 'intro'; // intro, menu, setup, round_setup, countdown, showdown, round_result, match_result
        this.currentScreen = 'intro';
        
        // Match system
        this.matchSettings = {
            player1Name: 'Sheriff',
            player2Name: 'Outlaw',
            countdownTime: 5,
            difficulty: 'normal',
            bestOf: 3
        };
        
        this.match = {
            currentRound: 1,
            player1Score: 0,
            player2Score: 0,
            startTime: null,
            duration: 0
        };
        
        // Round system
        this.round = {
            player1Cover: null,
            player2Cover: null,
            currentSelector: 1,
            reactionTime: null,
            winner: null,
            method: 'Fastest Draw'
        };
        
        // Game mechanics
        this.shootingEnabled = false;
        this.countdownValue = 5;
        this.difficultySettings = {
            easy: { reactionWindow: 5000, aimAssist: true },
            normal: { reactionWindow: 3000, aimAssist: false },
            hard: { reactionWindow: 1500, aimAssist: false }
        };
        
        // Spawn positions for random placement (safe screen boundaries)
        this.spawnPositions = [
            { left: '20%', top: '50%' },   // Left side
            { left: '80%', top: '50%' },   // Right side
            { left: '25%', top: '35%' },   // Top left
            { left: '75%', top: '35%' },   // Top right
            { left: '25%', top: '65%' },   // Bottom left
            { left: '75%', top: '65%' },   // Bottom right
            { left: '40%', top: '40%' },   // Mid left
            { left: '60%', top: '40%' }    // Mid right
        ];
        
        // System managers
        this.audio = new AudioManager();
        this.particles = new ParticleSystem(document.body);
        this.effects = new ScreenEffects();
        this.stats = new GameStatistics();
        
        
        this.initializeElements();
        this.bindEvents();
        this.showIntro();
        
        // Start ambient sounds
        setTimeout(() => {
            if (this.audio.enabled.music) {
                this.ambientWind = this.audio.playSound('wind');
            }
        }, 1000);
    }
    
    initializeElements() {
        // Screens
        this.screens = {
            intro: document.getElementById('intro-sequence'),
            menu: document.getElementById('main-menu'),
            setup: document.getElementById('match-setup'),
            roundSetup: document.getElementById('round-setup'),
            hud: document.getElementById('game-hud'),
            countdown: document.getElementById('countdown-display'),
            arena: document.getElementById('game-arena'),
            roundResult: document.getElementById('round-result'),
            matchResult: document.getElementById('match-result'),
            settings: document.getElementById('settings-panel')
        };
        
        // UI Elements
        this.elements = {
            // Intro
            startExperienceBtn: document.getElementById('start-experience'),
            
            // Menu
            quickMatchBtn: document.getElementById('quick-match'),
            customMatchBtn: document.getElementById('custom-match'),
            settingsBtn: document.getElementById('settings-btn'),
            totalWins: document.getElementById('total-wins'),
            bestTime: document.getElementById('best-time'),
            
            // Setup
            player1NameInput: document.getElementById('player1-name'),
            player2NameInput: document.getElementById('player2-name'),
            timerButtons: document.querySelectorAll('.timer-btn'),
            difficultyButtons: document.querySelectorAll('.difficulty-btn'),
            backToMenuBtn: document.getElementById('back-to-menu'),
            startMatchBtn: document.getElementById('start-match'),
            
            // Round Setup
            currentRoundSpan: document.getElementById('current-round'),
            p1ScoreSpan: document.getElementById('p1-score'),
            p2ScoreSpan: document.getElementById('p2-score'),
            currentSelector: document.getElementById('current-selector'),
            coverItems: document.querySelectorAll('.cover-item'),
            p1Selection: document.getElementById('p1-selection'),
            p2Selection: document.getElementById('p2-selection'),
            confirmSelectionsBtn: document.getElementById('confirm-selections'),
            
            // HUD
            p1NameHud: document.getElementById('p1-name-hud'),
            p2NameHud: document.getElementById('p2-name-hud'),
            p1WinsHud: document.getElementById('p1-wins-hud'),
            p2WinsHud: document.getElementById('p2-wins-hud'),
            roundHud: document.getElementById('round-hud'),
            gameStatus: document.getElementById('game-status'),
            
            // Countdown
            countdownNumber: document.getElementById('countdown-number'),
            
            // Arena
            player1: document.getElementById('player1'),
            player2: document.getElementById('player2'),
            p1Nameplate: document.getElementById('p1-nameplate'),
            p2Nameplate: document.getElementById('p2-nameplate'),
            player1Cover: document.getElementById('player1-cover'),
            player2Cover: document.getElementById('player2-cover'),
            
            // Results
            roundWinner: document.getElementById('round-winner'),
            roundMethod: document.getElementById('round-method'),
            reactionTime: document.getElementById('reaction-time'),
            roundScore: document.getElementById('round-score'),
            nextRoundBtn: document.getElementById('next-round'),
            skipCelebrationBtn: document.getElementById('skip-celebration'),
            
            matchWinner: document.getElementById('match-winner'),
            finalP1Score: document.getElementById('final-p1-score'),
            finalP2Score: document.getElementById('final-p2-score'),
            matchDuration: document.getElementById('match-duration'),
            rematchBtn: document.getElementById('rematch'),
            newMatchBtn: document.getElementById('new-match'),
            
            // Settings
            closeSettingsBtn: document.getElementById('close-settings'),
            volumeSliders: {
                master: document.getElementById('volume-master'),
                music: document.getElementById('volume-music'),
                sfx: document.getElementById('volume-sfx')
            },
            resetStatsBtn: document.getElementById('reset-stats'),
            
            // Achievement popup
            achievementPopup: document.getElementById('achievement-popup')
        };
    }
    
    bindEvents() {
        // Intro
        this.elements.startExperienceBtn?.addEventListener('click', () => {
            this.audio.playSound('menu');
            this.showMainMenu();
        });
        
        // Menu
        this.elements.quickMatchBtn?.addEventListener('click', () => {
            this.audio.playSound('menu');
            this.startQuickMatch();
        });
        
        this.elements.customMatchBtn?.addEventListener('click', () => {
            this.audio.playSound('menu');
            this.showMatchSetup();
        });
        
        this.elements.settingsBtn?.addEventListener('click', () => {
            this.audio.playSound('menu');
            this.showSettings();
        });
        
        // Setup
        this.elements.player1NameInput?.addEventListener('input', (e) => {
            this.matchSettings.player1Name = e.target.value || 'Sheriff';
        });
        
        this.elements.player2NameInput?.addEventListener('input', (e) => {
            this.matchSettings.player2Name = e.target.value || 'Outlaw';
        });
        
        this.elements.timerButtons?.forEach(btn => {
            btn.addEventListener('click', () => this.selectTimer(btn));
        });
        
        this.elements.difficultyButtons?.forEach(btn => {
            btn.addEventListener('click', () => this.selectDifficulty(btn));
        });
        
        this.elements.backToMenuBtn?.addEventListener('click', () => {
            this.audio.playSound('menu');
            this.showMainMenu();
        });
        
        this.elements.startMatchBtn?.addEventListener('click', () => {
            this.audio.playSound('menu');
            this.startMatch();
        });
        
        // Round Setup
        this.elements.coverItems?.forEach(item => {
            item.addEventListener('click', () => this.selectCover(item));
        });
        
        this.elements.confirmSelectionsBtn?.addEventListener('click', () => {
            this.audio.playSound('menu');
            this.startRound();
        });
        
        // Arena - Player shooting - use direct DOM access for reliability
        const player1Element = document.getElementById('player1');
        const player2Element = document.getElementById('player2');
        
        player1Element?.addEventListener('click', () => this.shootPlayer('player1'));
        player2Element?.addEventListener('click', () => this.shootPlayer('player2'));
        
        // Results
        this.elements.nextRoundBtn?.addEventListener('click', () => {
            this.audio.playSound('menu');
            this.nextRound();
        });
        
        this.elements.skipCelebrationBtn?.addEventListener('click', () => {
            this.audio.playSound('menu');
            this.nextRound();
        });
        
        this.elements.rematchBtn?.addEventListener('click', () => {
            this.audio.playSound('menu');
            this.startRematch();
        });
        
        this.elements.newMatchBtn?.addEventListener('click', () => {
            this.audio.playSound('menu');
            this.showMainMenu();
        });
        
        // Settings
        this.elements.closeSettingsBtn?.addEventListener('click', () => {
            this.audio.playSound('menu');
            this.hideSettings();
        });
        
        Object.entries(this.elements.volumeSliders).forEach(([type, slider]) => {
            if (slider) {
                slider.addEventListener('input', (e) => {
                    this.audio.setVolume(type, e.target.value);
                    const display = slider.parentElement.querySelector('.value-display');
                    if (display) display.textContent = e.target.value + '%';
                });
            }
        });
        
        this.elements.resetStatsBtn?.addEventListener('click', () => {
            if (confirm('Reset all statistics? This cannot be undone.')) {
                localStorage.removeItem('highNoonStats');
                this.stats = new GameStatistics();
                this.updateStatDisplays();
                this.audio.playSound('menu');
            }
        });
        
        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (this.gameState === 'showdown' && this.shootingEnabled) {
                if (e.key.toLowerCase() === 'a') {
                    this.shootPlayer('player1');
                } else if (e.key.toLowerCase() === 'l') {
                    this.shootPlayer('player2');
                }
            }
            
            // Escape to close settings
            if (e.key === 'Escape' && !this.screens.settings.classList.contains('hidden')) {
                this.hideSettings();
            }
        });
        
        // Prevent context menu on players during showdown
        [this.elements.player1, this.elements.player2].forEach(player => {
            if (player) {
                player.addEventListener('contextmenu', (e) => {
                    if (this.gameState === 'showdown') {
                        e.preventDefault();
                    }
                });
            }
        });
    }
    
    // Screen Management
    showScreen(screenName) {
        Object.values(this.screens).forEach(screen => {
            screen?.classList.add('hidden');
        });
        
        if (this.screens[screenName]) {
            this.screens[screenName].classList.remove('hidden');
            this.currentScreen = screenName;
        }
    }
    
    showIntro() {
        this.gameState = 'intro';
        this.showScreen('intro');
    }
    
    showMainMenu() {
        this.gameState = 'menu';
        this.showScreen('menu');
        this.updateStatDisplays();
    }
    
    showMatchSetup() {
        this.gameState = 'setup';
        this.showScreen('setup');
        
        // Set current values
        if (this.elements.player1NameInput) {
            this.elements.player1NameInput.value = this.matchSettings.player1Name;
        }
        if (this.elements.player2NameInput) {
            this.elements.player2NameInput.value = this.matchSettings.player2Name;
        }
    }
    
    showRoundSetup() {
        this.gameState = 'round_setup';
        this.showScreen('roundSetup');
        
        // Update round info
        if (this.elements.currentRoundSpan) {
            this.elements.currentRoundSpan.textContent = this.match.currentRound;
        }
        if (this.elements.p1ScoreSpan) {
            this.elements.p1ScoreSpan.textContent = this.match.player1Score;
        }
        if (this.elements.p2ScoreSpan) {
            this.elements.p2ScoreSpan.textContent = this.match.player2Score;
        }
        
        // Reset round state
        this.round = {
            player1Cover: null,
            player2Cover: null,
            currentSelector: 1,
            reactionTime: null,
            winner: null,
            method: 'Fastest Draw'
        };
        
        this.updateSelectorDisplay();
        this.updateSelectionStatus();
        
        // Clear previous selections
        this.elements.coverItems?.forEach(item => {
            item.classList.remove('selected');
        });
        
        if (this.elements.confirmSelectionsBtn) {
            this.elements.confirmSelectionsBtn.classList.add('hidden');
        }
    }
    
    showSettings() {
        this.screens.settings?.classList.remove('hidden');
    }
    
    hideSettings() {
        this.screens.settings?.classList.add('hidden');
    }
    
    // Game Logic
    startQuickMatch() {
        // Use default settings for quick match
        this.matchSettings = {
            player1Name: 'Sheriff',
            player2Name: 'Outlaw',
            countdownTime: 5,
            difficulty: 'normal',
            bestOf: 3
        };
        this.startMatch();
    }
    
    startMatch() {
        this.match = {
            currentRound: 1,
            player1Score: 0,
            player2Score: 0,
            startTime: Date.now(),
            duration: 0
        };
        
        this.showRoundSetup();
    }
    
    selectTimer(button) {
        this.elements.timerButtons?.forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
        this.matchSettings.countdownTime = parseInt(button.dataset.time);
        this.audio.playSound('menu');
    }
    
    selectDifficulty(button) {
        this.elements.difficultyButtons?.forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
        this.matchSettings.difficulty = button.dataset.difficulty;
        this.audio.playSound('menu');
    }
    
    selectCover(item) {
        this.audio.playSound('menu');
        
        // Clear previous selections
        this.elements.coverItems?.forEach(cover => cover.classList.remove('selected'));
        item.classList.add('selected');
        
        const coverType = item.dataset.item;
        const currentPlayerKey = `player${this.round.currentSelector}`;
        this.round[`${currentPlayerKey}Cover`] = coverType;
        
        this.updateSelectionStatus();
        
        // Switch to next player or show confirm button
        if (this.round.currentSelector === 1 && !this.round.player2Cover) {
            this.round.currentSelector = 2;
            this.updateSelectorDisplay();
            
            // Clear selection for player 2
            this.elements.coverItems?.forEach(cover => cover.classList.remove('selected'));
        } else if (this.round.player1Cover && this.round.player2Cover) {
            if (this.elements.confirmSelectionsBtn) {
                this.elements.confirmSelectionsBtn.classList.remove('hidden');
            }
        }
    }
    
    updateSelectorDisplay() {
        if (this.elements.currentSelector) {
            const playerName = this.round.currentSelector === 1 ? 
                this.matchSettings.player1Name : this.matchSettings.player2Name;
            const playerIcon = this.round.currentSelector === 1 ? '🤠' : '🤡';
            this.elements.currentSelector.textContent = `${playerIcon} ${playerName}`;
        }
    }
    
    updateSelectionStatus() {
        if (this.elements.p1Selection) {
            const p1Text = this.round.player1Cover ? 
                `Ready (${this.round.player1Cover.toUpperCase()})` : 'Waiting...';
            this.elements.p1Selection.querySelector('.selection-text').textContent = p1Text;
            
            if (this.round.player1Cover) {
                this.elements.p1Selection.classList.add('ready');
            } else {
                this.elements.p1Selection.classList.remove('ready');
            }
        }
        
        if (this.elements.p2Selection) {
            const p2Text = this.round.player2Cover ? 
                `Ready (${this.round.player2Cover.toUpperCase()})` : 'Waiting...';
            this.elements.p2Selection.querySelector('.selection-text').textContent = p2Text;
            
            if (this.round.player2Cover) {
                this.elements.p2Selection.classList.add('ready');
            } else {
                this.elements.p2Selection.classList.remove('ready');
            }
        }
    }
    
    startRound() {
        this.gameState = 'countdown';
        
        // Hide all menu screens first
        this.screens.intro?.classList.add('hidden');
        this.screens.menu?.classList.add('hidden');
        this.screens.setup?.classList.add('hidden');
        this.screens.roundSetup?.classList.add('hidden');
        this.screens.roundResult?.classList.add('hidden');
        this.screens.matchResult?.classList.add('hidden');
        
        // Show game screens
        this.screens.hud?.classList.remove('hidden');
        this.screens.arena?.classList.remove('hidden');
        this.screens.countdown?.classList.remove('hidden');
        
        // Update HUD
        this.updateHUD();
        
        // Set up arena
        this.setupArena();
        
        // Start countdown
        this.countdownValue = this.matchSettings.countdownTime;
        this.updateCountdown();
        
        this.countdownInterval = setInterval(() => {
            this.countdownValue--;
            if (this.countdownValue > 0) {
                this.updateCountdown();
                
                // Play beep sound with increasing pitch as countdown progresses
                const pitchMultiplier = (this.matchSettings.countdownTime - this.countdownValue + 1) * 0.2 + 0.8;
                this.audio.playSound('beep', pitchMultiplier);
            } else {
                this.startShowdown();
            }
        }, 1000);
    }
    
    updateHUD() {
        if (this.elements.p1NameHud) {
            this.elements.p1NameHud.textContent = this.matchSettings.player1Name;
        }
        if (this.elements.p2NameHud) {
            this.elements.p2NameHud.textContent = this.matchSettings.player2Name;
        }
        if (this.elements.roundHud) {
            this.elements.roundHud.textContent = this.match.currentRound;
        }
        if (this.elements.gameStatus) {
            this.elements.gameStatus.textContent = 'Get Ready!';
        }
        
        // Update round wins display
        this.updateWinsDisplay();
    }
    
    updateWinsDisplay() {
        if (this.elements.p1WinsHud) {
            this.elements.p1WinsHud.textContent = this.generateWinsDisplay(this.match.player1Score);
        }
        if (this.elements.p2WinsHud) {
            this.elements.p2WinsHud.textContent = this.generateWinsDisplay(this.match.player2Score);
        }
    }
    
    generateWinsDisplay(score) {
        const total = Math.ceil(this.matchSettings.bestOf / 2);
        return '●'.repeat(score) + '○'.repeat(total - score);
    }
    
    setupArena() {
        // Set random spawn positions
        this.setRandomSpawnPositions();
        
        // Set up cover items
        const player1Cover = document.getElementById('player1-cover');
        const player2Cover = document.getElementById('player2-cover');
        
        if (player1Cover) {
            player1Cover.textContent = '';
            player1Cover.className = 'player-cover ' + this.round.player1Cover;
        }
        if (player2Cover) {
            player2Cover.textContent = '';
            player2Cover.className = 'player-cover ' + this.round.player2Cover;
        }
        
        // Set up nameplates
        const p1Nameplate = document.getElementById('p1-nameplate');
        const p2Nameplate = document.getElementById('p2-nameplate');
        
        if (p1Nameplate) {
            p1Nameplate.textContent = this.matchSettings.player1Name;
        }
        if (p2Nameplate) {
            p2Nameplate.textContent = this.matchSettings.player2Name;
        }
        
        // Hide players initially - use direct DOM access to ensure it works
        const player1 = document.getElementById('player1');
        const player2 = document.getElementById('player2');
        
        if (player1) {
            player1.classList.add('hidden');
            player1.style.visibility = 'hidden';
            player1.style.opacity = '0';
        }
        if (player2) {
            player2.classList.add('hidden');
            player2.style.visibility = 'hidden';
            player2.style.opacity = '0';
        }
    }
    
    setRandomSpawnPositions() {
        const availablePositions = [...this.spawnPositions];
        
        // Select random position for player 1
        const player1Index = Math.floor(Math.random() * availablePositions.length);
        const player1Position = availablePositions[player1Index];
        availablePositions.splice(player1Index, 1);
        
        // Select random position for player 2
        const player2Index = Math.floor(Math.random() * availablePositions.length);
        const player2Position = availablePositions[player2Index];
        
        console.log('Setting spawn positions:', player1Position, player2Position);
        
        // Apply positions using direct DOM access
        const player1 = document.getElementById('player1');
        const player2 = document.getElementById('player2');
        
        if (player1) {
            player1.style.position = 'absolute';
            player1.style.left = player1Position.left;
            player1.style.top = player1Position.top;
            player1.style.transform = 'translate(-50%, -50%)';
            player1.style.zIndex = '10';
            console.log('Player 1 positioned at:', player1Position);
        }
        
        if (player2) {
            player2.style.position = 'absolute';
            player2.style.left = player2Position.left;
            player2.style.top = player2Position.top;
            player2.style.transform = 'translate(-50%, -50%)';
            player2.style.zIndex = '10';
            console.log('Player 2 positioned at:', player2Position);
        }
    }
    
    updateCountdown() {
        if (this.elements.countdownNumber) {
            this.elements.countdownNumber.textContent = this.countdownValue;
        }
        
        if (this.elements.gameStatus) {
            if (this.countdownValue <= 1) {
                this.elements.gameStatus.textContent = 'DRAW!';
            } else {
                this.elements.gameStatus.textContent = `Get ready... ${this.countdownValue}`;
            }
        }
    }
    
    startShowdown() {
        clearInterval(this.countdownInterval);
        this.gameState = 'showdown';
        
        // Hide countdown but keep arena and HUD visible
        this.screens.countdown?.classList.add('hidden');
        
        // Ensure arena is still visible
        const arena = document.getElementById('game-arena');
        if (arena) {
            arena.classList.remove('hidden');
        }
        
        // Get player elements directly
        const player1 = document.getElementById('player1');
        const player2 = document.getElementById('player2');
        
        // Reveal players with dramatic effect
        if (player1) {
            player1.classList.remove('hidden');
            player1.classList.add('revealed', 'spawning');
            player1.style.visibility = 'visible';
            player1.style.opacity = '1';
            player1.style.display = 'flex';
        }
        
        if (player2) {
            player2.classList.remove('hidden');
            player2.classList.add('revealed', 'spawning');
            player2.style.visibility = 'visible';
            player2.style.opacity = '1';
            player2.style.display = 'flex';
        }
        
        if (this.elements.gameStatus) {
            this.elements.gameStatus.textContent = 'DRAW!';
        }
        
        // Enable shooting after spawn animation
        setTimeout(() => {
            this.shootingEnabled = true;
            this.drawStartTime = Date.now();
            
            if (player1) {
                player1.classList.add('shootable');
            }
            if (player2) {
                player2.classList.add('shootable');
            }
            
            if (this.elements.gameStatus) {
                this.elements.gameStatus.textContent = 'SHOOT! Click your opponent!';
            }
            
            // Set timeout based on difficulty
            const settings = this.difficultySettings[this.matchSettings.difficulty];
            this.reactionTimeout = setTimeout(() => {
                if (this.shootingEnabled) {
                    this.handleTimeout();
                }
            }, settings.reactionWindow);
            
        }, 800);
    }
    
    shootPlayer(targetPlayer) {
        if (!this.shootingEnabled || this.gameState !== 'showdown') return;
        
        this.shootingEnabled = false;
        clearTimeout(this.reactionTimeout);
        
        const reactionTime = (Date.now() - this.drawStartTime) / 1000;
        this.round.reactionTime = reactionTime;
        
        // Determine winner (shooter wins)
        this.round.winner = targetPlayer === 'player1' ? 2 : 1;
        
        // Visual and audio effects
        this.showMuzzleFlash(targetPlayer);
        this.showHitEffect(targetPlayer);
        
        this.audio.playSound('gunshot');
        this.effects.gunfireEffect();
        
        // Add shot animation to target
        const targetElement = targetPlayer === 'player1' ? 
            document.getElementById('player1') : document.getElementById('player2');
        
        if (targetElement) {
            targetElement.classList.add('shot');
            
            // Create particle effects
            const rect = targetElement.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            this.particles.createBloodSplatter(x, y);
            
            // Add death collapse after shot reaction
            setTimeout(() => {
                targetElement.classList.remove('shot');
                targetElement.classList.add('killed');
                
                // More blood particles during death
                this.particles.createBloodSplatter(x - 20, y + 10);
                this.particles.createBloodSplatter(x + 15, y - 5);
            }, 800);
        }
        
        setTimeout(() => {
            this.endRound();
        }, 2000);
    }
    
    showMuzzleFlash(targetPlayer) {
        const shooterElement = targetPlayer === 'player1' ? 
            document.getElementById('player2') : document.getElementById('player1');
        const flash = shooterElement?.querySelector('.muzzle-flash');
        if (flash) {
            flash.classList.remove('hidden');
            // Enhanced muzzle flash duration to match new animation
            setTimeout(() => flash.classList.add('hidden'), 400);
        }
    }
    
    showHitEffect(targetPlayer) {
        this.effects.bloodEffect();
        
        const targetElement = targetPlayer === 'player1' ? this.elements.player1 : this.elements.player2;
        if (targetElement) {
            targetElement.style.filter = 'hue-rotate(350deg) saturate(2)';
            setTimeout(() => {
                targetElement.style.filter = '';
            }, 500);
        }
    }
    
    handleTimeout() {
        this.shootingEnabled = false;
        this.round.winner = null;
        this.round.method = 'Draw - No Winner';
        this.round.reactionTime = null;
        
        if (this.elements.gameStatus) {
            this.elements.gameStatus.textContent = 'Draw! Too slow!';
        }
        
        setTimeout(() => {
            this.endRound();
        }, 1500);
    }
    
    endRound() {
        this.gameState = 'round_result';
        
        // Update match score
        if (this.round.winner === 1) {
            this.match.player1Score++;
        } else if (this.round.winner === 2) {
            this.match.player2Score++;
        }
        
        // Record stats
        if (this.round.winner) {
            this.stats.recordRoundWin();
            if (this.round.reactionTime) {
                this.stats.recordMatch(true, this.round.reactionTime);
            }
        }
        
        this.showRoundResult();
    }
    
    showRoundResult() {
        this.showScreen('roundResult');
        
        // Update result display
        if (this.elements.roundWinner) {
            if (this.round.winner === 1) {
                this.elements.roundWinner.textContent = `${this.matchSettings.player1Name} WINS!`;
            } else if (this.round.winner === 2) {
                this.elements.roundWinner.textContent = `${this.matchSettings.player2Name} WINS!`;
            } else {
                this.elements.roundWinner.textContent = 'DRAW!';
            }
        }
        
        if (this.elements.roundMethod) {
            this.elements.roundMethod.textContent = this.round.method;
        }
        
        if (this.elements.reactionTime) {
            this.elements.reactionTime.textContent = this.round.reactionTime ? 
                this.round.reactionTime.toFixed(3) + 's' : '--';
        }
        
        if (this.elements.roundScore) {
            this.elements.roundScore.textContent = 
                `${this.match.player1Score} - ${this.match.player2Score}`;
        }
        
        // Play victory sound
        if (this.round.winner) {
            this.audio.playSound('victory');
            
            // Victory particles
            setTimeout(() => {
                this.particles.createVictoryConfetti(window.innerWidth / 2, window.innerHeight / 2);
            }, 500);
        }
        
        // Check for achievements
        if (this.round.winner && this.round.reactionTime) {
            const achievements = this.stats.checkAchievements(
                this.round.reactionTime, 
                true,
                this.isMatchPerfect()
            );
            
            achievements.forEach((achievement, index) => {
                setTimeout(() => {
                    this.showAchievement(achievement);
                }, index * 2000 + 1000);
            });
        }
    }
    
    nextRound() {
        // Check if match is over
        const requiredWins = Math.ceil(this.matchSettings.bestOf / 2);
        
        if (this.match.player1Score >= requiredWins || this.match.player2Score >= requiredWins) {
            this.endMatch();
        } else {
            this.match.currentRound++;
            this.showRoundSetup();
        }
    }
    
    endMatch() {
        this.gameState = 'match_result';
        this.match.duration = Date.now() - this.match.startTime;
        
        // Determine match winner
        const matchWinner = this.match.player1Score > this.match.player2Score ? 1 : 2;
        
        this.showMatchResult(matchWinner);
    }
    
    showMatchResult(winner) {
        this.showScreen('matchResult');
        
        // Update match result display
        if (this.elements.matchWinner) {
            const winnerName = winner === 1 ? this.matchSettings.player1Name : this.matchSettings.player2Name;
            this.elements.matchWinner.textContent = winnerName;
        }
        
        if (this.elements.finalP1Score) {
            this.elements.finalP1Score.textContent = this.match.player1Score;
        }
        if (this.elements.finalP2Score) {
            this.elements.finalP2Score.textContent = this.match.player2Score;
        }
        
        if (this.elements.matchDuration) {
            const minutes = Math.floor(this.match.duration / 60000);
            const seconds = Math.floor((this.match.duration % 60000) / 1000);
            this.elements.matchDuration.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
        
        // Victory effects
        this.effects.victoryEffect();
        this.audio.playSound('victory');
        
        // Massive victory particle explosion
        setTimeout(() => {
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    this.particles.createVictoryConfetti(
                        window.innerWidth / 2 + (Math.random() - 0.5) * 200,
                        window.innerHeight / 2 + (Math.random() - 0.5) * 100
                    );
                }, i * 200);
            }
        }, 500);
    }
    
    startRematch() {
        // Keep same settings but reset match
        this.match = {
            currentRound: 1,
            player1Score: 0,
            player2Score: 0,
            startTime: Date.now(),
            duration: 0
        };
        
        this.showRoundSetup();
    }
    
    isMatchPerfect() {
        return (this.match.player1Score === Math.ceil(this.matchSettings.bestOf / 2) && this.match.player2Score === 0) ||
               (this.match.player2Score === Math.ceil(this.matchSettings.bestOf / 2) && this.match.player1Score === 0);
    }
    
    showAchievement(achievement) {
        if (!this.elements.achievementPopup) return;
        
        const icon = this.elements.achievementPopup.querySelector('.achievement-icon');
        const title = this.elements.achievementPopup.querySelector('.achievement-title');
        const desc = this.elements.achievementPopup.querySelector('.achievement-desc');
        
        if (icon) icon.textContent = '🏆';
        if (title) title.textContent = achievement.name;
        if (desc) desc.textContent = achievement.description;
        
        this.elements.achievementPopup.classList.remove('hidden');
        
        // Auto-hide after 4 seconds
        setTimeout(() => {
            this.elements.achievementPopup.classList.add('hidden');
        }, 4000);
    }
    
    updateStatDisplays() {
        if (this.elements.totalWins) {
            this.elements.totalWins.textContent = this.stats.stats.totalWins;
        }
        if (this.elements.bestTime) {
            this.elements.bestTime.textContent = this.stats.formatTime(this.stats.stats.fastestDraw);
        }
    }
    
    resetGame() {
        // Clear any running intervals
        clearInterval(this.countdownInterval);
        clearTimeout(this.reactionTimeout);
        
        // Reset game state
        this.gameState = 'menu';
        this.shootingEnabled = false;
        
        // Reset player elements
        const player1 = document.getElementById('player1');
        const player2 = document.getElementById('player2');
        
        [player1, player2].forEach(player => {
            if (player) {
                player.classList.remove('hidden', 'revealed', 'shootable', 'shot', 'spawning', 'killed');
                player.style.left = '';
                player.style.top = '';
                player.style.transform = '';
                player.style.filter = '';
                player.style.visibility = '';
                player.style.opacity = '';
                player.style.display = '';
                player.style.position = '';
                player.style.zIndex = '';
            }
        });
        
        this.showMainMenu();
    }
}

// Initialize the game when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HighNoonGame();
});

// Prevent right-click during gameplay
document.addEventListener('contextmenu', (e) => {
    if (document.querySelector('.game-arena:not(.hidden)')) {
        e.preventDefault();
    }
});

// Handle page visibility changes (pause/resume)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Game is hidden - could pause music here
    } else {
        // Game is visible again - resume if needed
    }
});