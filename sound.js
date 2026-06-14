// Neon Pacman Sound Engine using Web Audio API
class SoundEngine {
    constructor() {
        this.ctx = null;
        this.muted = false;
        this.wakaAlt = false; // Alternates waka frequency
        this.sirenOsc = null;
        this.sirenGain = null;
        this.sirenActive = false;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    setMute(state) {
        this.muted = state;
        if (this.muted && this.sirenActive) {
            this.stopSiren();
        } else if (!this.muted && !this.sirenActive && this.ctx) {
            // Can restart siren if needed, but game loop will trigger it
        }
    }

    toggleMute() {
        this.setMute(!this.muted);
        return this.muted;
    }

    playTone(frequency, type, duration, gainStart, gainEnd = 0.001) {
        if (this.muted) return;
        this.init();

        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(frequency, this.ctx.currentTime);
        
        gainNode.gain.setValueAtTime(gainStart, this.ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(gainEnd, this.ctx.currentTime + duration);

        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    }

    playWaka() {
        if (this.muted) return;
        this.init();
        
        // Alternates waka frequencies for retro "waka-waka" effect
        const freq = this.wakaAlt ? 340 : 480;
        this.wakaAlt = !this.wakaAlt;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.type = 'triangle';
        // Fast pitch shift upwards during the brief tone
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq + 150, now + 0.08);

        gainNode.gain.setValueAtTime(0.08, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        osc.start();
        osc.stop(now + 0.08);
    }

    playPowerPelletEat() {
        this.playTone(600, 'sine', 0.15, 0.15);
    }

    playEatGhost() {
        if (this.muted) return;
        this.init();

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.type = 'sawtooth';
        // Rapid upward frequency sweep
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.3);

        gainNode.gain.setValueAtTime(0.12, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        osc.start();
        osc.stop(now + 0.3);
    }

    playDeath() {
        if (this.muted) return;
        this.init();
        this.stopSiren();

        const now = this.ctx.currentTime;
        const duration = 1.2;
        
        // Pitch drop osc
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(500, now);
        osc.frequency.linearRampToValueAtTime(60, now + duration);

        gainNode.gain.setValueAtTime(0.15, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        osc.start();
        osc.stop(now + duration);

        // Add a slight noise burst for explosion/dissolve
        try {
            const bufferSize = this.ctx.sampleRate * duration;
            const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }

            const noise = this.ctx.createBufferSource();
            noise.buffer = buffer;

            const noiseFilter = this.ctx.createBiquadFilter();
            noiseFilter.type = 'lowpass';
            noiseFilter.frequency.setValueAtTime(800, now);
            noiseFilter.frequency.exponentialRampToValueAtTime(50, now + duration);

            const noiseGain = this.ctx.createGain();
            noiseGain.gain.setValueAtTime(0.08, now);
            noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

            noise.connect(noiseFilter);
            noiseFilter.connect(noiseGain);
            noiseGain.connect(this.ctx.destination);

            noise.start();
            noise.stop(now + duration);
        } catch (e) {
            console.warn("Noise buffer error", e);
        }
    }

    playWin() {
        if (this.muted) return;
        this.init();
        this.stopSiren();

        const now = this.ctx.currentTime;
        const notes = [261.63, 329.63, 392.00, 523.25, 392.00, 523.25, 659.25]; // C E G C G C E arpeggio
        const noteDuration = 0.12;

        notes.forEach((freq, index) => {
            const time = now + index * noteDuration;
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();

            osc.type = 'square';
            osc.frequency.setValueAtTime(freq, time);

            gainNode.gain.setValueAtTime(0.08, time);
            gainNode.gain.exponentialRampToValueAtTime(0.001, time + noteDuration * 1.5);

            osc.connect(gainNode);
            gainNode.connect(this.ctx.destination);

            osc.start(time);
            osc.stop(time + noteDuration * 1.5);
        });
    }

    playStartSong() {
        if (this.muted) return;
        this.init();

        const now = this.ctx.currentTime;
        
        // Classic melody simplified (8-bit square wave)
        // Pacman Intro Melody Notes:
        // B4 B5 F#5 D#5 B5 F#5 D#5
        // C5 C6 G5 E5 C6 G5 E5
        // B4 B5 F#5 D#5 B5 F#5 D#5 (and ending chord)
        const melody = [
            { f: 493.88, d: 0.1 }, // B4
            { f: 987.77, d: 0.1 }, // B5
            { f: 739.99, d: 0.1 }, // F#5
            { f: 622.25, d: 0.1 }, // D#5
            { f: 987.77, d: 0.05 }, // B5
            { f: 739.99, d: 0.05 }, // F#5
            { f: 622.25, d: 0.15 }, // D#5
            { f: 0, d: 0.05 },      // rest
            { f: 523.25, d: 0.1 },  // C5
            { f: 1046.50, d: 0.1 }, // C6
            { f: 783.99, d: 0.1 },  // G5
            { f: 659.25, d: 0.1 },  // E5
            { f: 1046.50, d: 0.05 },// C6
            { f: 783.99, d: 0.05 }, // G5
            { f: 659.25, d: 0.15 }, // E5
            { f: 0, d: 0.05 },      // rest
            { f: 493.88, d: 0.1 },  // B4
            { f: 987.77, d: 0.1 },  // B5
            { f: 739.99, d: 0.1 },  // F#5
            { f: 622.25, d: 0.1 },  // D#5
            { f: 987.77, d: 0.05 }, // B5
            { f: 739.99, d: 0.05 }, // F#5
            { f: 622.25, d: 0.1 },  // D#5
            { f: 0, d: 0.05 },      // rest
            { f: 659.25, d: 0.06 }, // E5
            { f: 698.46, d: 0.06 }, // F5
            { f: 739.99, d: 0.06 }, // F#5
            { f: 783.99, d: 0.06 }, // G5
            { f: 830.61, d: 0.06 }, // G#5
            { f: 880.00, d: 0.06 }, // A5
            { f: 987.77, d: 0.25 }, // B5
        ];

        let playTime = now;
        melody.forEach(note => {
            if (note.f > 0) {
                const osc = this.ctx.createOscillator();
                const gainNode = this.ctx.createGain();

                osc.type = 'square';
                osc.frequency.setValueAtTime(note.f, playTime);

                gainNode.gain.setValueAtTime(0.05, playTime);
                gainNode.gain.exponentialRampToValueAtTime(0.001, playTime + note.d);

                osc.connect(gainNode);
                gainNode.connect(this.ctx.destination);

                osc.start(playTime);
                osc.stop(playTime + note.d);
            }
            playTime += note.d;
        });
    }

    startSiren() {
        if (this.muted || this.sirenActive) return;
        this.init();
        
        try {
            const now = this.ctx.currentTime;
            this.sirenOsc = this.ctx.createOscillator();
            this.sirenGain = this.ctx.createGain();

            this.sirenOsc.type = 'sine';
            this.sirenOsc.frequency.setValueAtTime(250, now);
            
            // Frequency modulation to create standard Pacman background siren hum
            const lfo = this.ctx.createOscillator();
            const lfoGain = this.ctx.createGain();
            
            lfo.type = 'sine';
            lfo.frequency.setValueAtTime(1.5, now); // 1.5 Hz modulation
            lfoGain.gain.setValueAtTime(40, now); // Modulation range of 40Hz

            lfo.connect(lfoGain);
            lfoGain.connect(this.sirenOsc.frequency);
            
            this.sirenGain.gain.setValueAtTime(0.03, now);

            this.sirenOsc.connect(this.sirenGain);
            this.sirenGain.connect(this.ctx.destination);

            lfo.start();
            this.sirenOsc.start();
            this.sirenActive = true;

            // Keep reference to stop later
            this.sirenLfo = lfo;
        } catch (e) {
            console.warn("Siren creation failed", e);
        }
    }

    stopSiren() {
        if (!this.sirenActive) return;
        try {
            if (this.sirenOsc) {
                this.sirenOsc.stop();
                this.sirenOsc.disconnect();
            }
            if (this.sirenLfo) {
                this.sirenLfo.stop();
                this.sirenLfo.disconnect();
            }
            if (this.sirenGain) {
                this.sirenGain.disconnect();
            }
        } catch (e) {
            // Ignore
        }
        this.sirenOsc = null;
        this.sirenLfo = null;
        this.sirenGain = null;
        this.sirenActive = false;
    }

    playButton() {
        this.playTone(880, 'sine', 0.08, 0.08);
    }
}

// Global Sound Instance
const sound = new SoundEngine();
