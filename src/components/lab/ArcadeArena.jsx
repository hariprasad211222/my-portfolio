import React, { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { THEME_COLORS } from '../../data/portfolioData';

export default function ArcadeArena({ onTelemetry }) {
    const canvasRef = useRef(null);
    const { theme, playLaserSFX, playExplosionSFX, playSuccessSFX, showToast } = usePortfolio();
    const [status, setStatus] = useState('ready'); // ready | playing | gameover
    const [score, setScore] = useState(0);
    const [wave, setWave] = useState(1);
    const [highScore, setHighScore] = useState(() => Number(localStorage.getItem('hari_arcade_hi') || 0));

    const themeHex = THEME_COLORS[theme]?.hex || '#e11d48';
    const secondaryHex = theme === 'cyan' ? '#8b5cf6' : theme === 'emerald' ? '#84cc16' : '#38bdf8';

    const stateRef = useRef({
        status: 'ready',
        score: 0,
        wave: 1,
        lives: 3,
        player: { x: 380, y: 220, vx: 0, vy: 0, angle: -Math.PI / 2, cooldown: 0 },
        keys: {},
        mouse: { x: 380, y: 120, down: false, active: false },
        bullets: [],
        enemies: [],
        particles: [],
        spawnTimer: 0,
    });

    const startGame = () => {
        const canvas = canvasRef.current;
        const w = canvas ? canvas.width : 760;
        const h = canvas ? canvas.height : 440;
        stateRef.current = {
            status: 'playing',
            score: 0,
            wave: 1,
            lives: 3,
            player: { x: w / 2, y: h / 2, vx: 0, vy: 0, angle: -Math.PI / 2, cooldown: 0 },
            keys: {},
            mouse: { x: w / 2, y: h / 3, down: false, active: false },
            bullets: [],
            enemies: [],
            particles: [],
            spawnTimer: 0.4,
        };
        setScore(0);
        setWave(1);
        setStatus('playing');
        playSuccessSFX();
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const resize = () => {
            const parent = canvas.parentElement;
            if (!parent) return;
            canvas.width = parent.clientWidth;
            canvas.height = 440;
        };
        resize();
        window.addEventListener('resize', resize);

        const onKeyDown = (e) => {
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key) && stateRef.current.status === 'playing') {
                e.preventDefault();
            }
            stateRef.current.keys[e.key.toLowerCase()] = true;
        };

        const onKeyUp = (e) => {
            stateRef.current.keys[e.key.toLowerCase()] = false;
        };

        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('keyup', onKeyUp);

        let lastTime = performance.now();
        let fpsAccum = 0;
        let fpsFrames = 0;
        let currentFps = 60;
        let rafId = 0;

        const spawnParticles = (x, y, color, count) => {
            for (let i = 0; i < count; i++) {
                const ang = Math.random() * Math.PI * 2;
                const spd = 40 + Math.random() * 170;
                stateRef.current.particles.push({
                    x,
                    y,
                    vx: Math.cos(ang) * spd,
                    vy: Math.sin(ang) * spd,
                    life: 0.45 + Math.random() * 0.3,
                    maxLife: 0.75,
                    color,
                    size: 2 + Math.random() * 2.5,
                });
            }
        };

        const loop = (now) => {
            rafId = requestAnimationFrame(loop);
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            fpsAccum += dt;
            fpsFrames += 1;
            if (fpsAccum >= 0.4) {
                currentFps = Math.round(fpsFrames / fpsAccum);
                fpsAccum = 0;
                fpsFrames = 0;
                const s = stateRef.current;
                onTelemetry({
                    fps: currentFps,
                    entities: s.enemies.length + s.bullets.length + s.particles.length + 1,
                    extra: `WAVE ${s.wave} • LIVES ${s.lives}`,
                });
            }

            const w = canvas.width;
            const h = canvas.height;
            ctx.fillStyle = 'rgba(3, 5, 10, 0.35)';
            ctx.fillRect(0, 0, w, h);

            // Subtle arena grid
            ctx.strokeStyle = 'rgba(255,255,255,0.03)';
            ctx.lineWidth = 1;
            for (let gx = 0; gx < w; gx += 40) {
                ctx.beginPath();
                ctx.moveTo(gx, 0);
                ctx.lineTo(gx, h);
                ctx.stroke();
            }
            for (let gy = 0; gy < h; gy += 40) {
                ctx.beginPath();
                ctx.moveTo(0, gy);
                ctx.lineTo(w, gy);
                ctx.stroke();
            }

            const s = stateRef.current;
            if (s.status !== 'playing') return;

            const p = s.player;
            const speed = 270;
            let dx = 0;
            let dy = 0;
            if (s.keys['w'] || s.keys['arrowup']) dy -= 1;
            if (s.keys['s'] || s.keys['arrowdown']) dy += 1;
            if (s.keys['a'] || s.keys['arrowleft']) dx -= 1;
            if (s.keys['d'] || s.keys['arrowright']) dx += 1;

            if (dx !== 0 || dy !== 0) {
                const len = Math.hypot(dx, dy);
                p.vx = (dx / len) * speed;
                p.vy = (dy / len) * speed;
            } else {
                p.vx *= 0.86;
                p.vy *= 0.86;
            }

            p.x = Math.max(18, Math.min(w - 18, p.x + p.vx * dt));
            p.y = Math.max(18, Math.min(h - 18, p.y + p.vy * dt));

            if (s.mouse.active) {
                p.angle = Math.atan2(s.mouse.y - p.y, s.mouse.x - p.x);
            } else if (dx !== 0 || dy !== 0) {
                p.angle = Math.atan2(dy, dx);
            }

            // Shooting
            p.cooldown = Math.max(0, p.cooldown - dt);
            if ((s.mouse.down || s.keys[' ']) && p.cooldown <= 0) {
                p.cooldown = 0.14;
                s.bullets.push({
                    x: p.x + Math.cos(p.angle) * 18,
                    y: p.y + Math.sin(p.angle) * 18,
                    vx: Math.cos(p.angle) * 560,
                    vy: Math.sin(p.angle) * 560,
                    life: 1.4,
                });
                playLaserSFX();
            }

            // Spawn Enemies
            s.spawnTimer -= dt;
            if (s.spawnTimer <= 0) {
                s.spawnTimer = Math.max(0.35, 1.35 - s.wave * 0.1);
                const side = Math.floor(Math.random() * 4);
                let ex = 0;
                let ey = 0;
                if (side === 0) { ex = Math.random() * w; ey = -20; }
                else if (side === 1) { ex = w + 20; ey = Math.random() * h; }
                else if (side === 2) { ex = Math.random() * w; ey = h + 20; }
                else { ex = -20; ey = Math.random() * h; }

                const hp = s.wave >= 3 && Math.random() < 0.25 ? 2 : 1;
                s.enemies.push({
                    x: ex,
                    y: ey,
                    r: hp > 1 ? 18 : 13,
                    hp,
                    speed: 65 + s.wave * 14 + Math.random() * 35,
                    rot: 0,
                });
            }

            // Update & Draw Bullets
            ctx.fillStyle = '#ffffff';
            for (let i = s.bullets.length - 1; i >= 0; i--) {
                const b = s.bullets[i];
                b.x += b.vx * dt;
                b.y += b.vy * dt;
                b.life -= dt;
                if (b.life <= 0 || b.x < -10 || b.x > w + 10 || b.y < -10 || b.y > h + 10) {
                    s.bullets.splice(i, 1);
                    continue;
                }
                ctx.beginPath();
                ctx.arc(b.x, b.y, 3.2, 0, Math.PI * 2);
                ctx.fill();
            }

            // Update & Draw Enemies
            for (let i = s.enemies.length - 1; i >= 0; i--) {
                const en = s.enemies[i];
                const ang = Math.atan2(p.y - en.y, p.x - en.x);
                en.x += Math.cos(ang) * en.speed * dt;
                en.y += Math.sin(ang) * en.speed * dt;
                en.rot += dt * 2.5;

                // Bullet hit
                let destroyed = false;
                for (let j = s.bullets.length - 1; j >= 0; j--) {
                    const b = s.bullets[j];
                    if (Math.hypot(en.x - b.x, en.y - b.y) < en.r + 4) {
                        s.bullets.splice(j, 1);
                        en.hp -= 1;
                        if (en.hp <= 0) {
                            destroyed = true;
                            s.score += 100 * s.wave;
                            const nextWave = Math.floor(s.score / 1000) + 1;
                            if (nextWave > s.wave) {
                                s.wave = nextWave;
                                setWave(nextWave);
                            }
                            setScore(s.score);
                            spawnParticles(en.x, en.y, themeHex, 14);
                            playExplosionSFX();
                        }
                        break;
                    }
                }
                if (destroyed) {
                    s.enemies.splice(i, 1);
                    continue;
                }

                // Player hit
                if (Math.hypot(en.x - p.x, en.y - p.y) < en.r + 13) {
                    s.enemies.splice(i, 1);
                    s.lives -= 1;
                    spawnParticles(p.x, p.y, '#ffffff', 18);
                    playExplosionSFX();
                    if (s.lives <= 0) {
                        s.status = 'gameover';
                        setStatus('gameover');
                        if (s.score > highScore) {
                            setHighScore(s.score);
                            localStorage.setItem('hari_arcade_hi', String(s.score));
                            showToast(`New NeuroStrike High Score: ${s.score}`);
                        }
                        break;
                    }
                    continue;
                }

                ctx.save();
                ctx.translate(en.x, en.y);
                ctx.rotate(en.rot);
                ctx.strokeStyle = en.hp > 1 ? secondaryHex : themeHex;
                ctx.lineWidth = 2;
                ctx.beginPath();
                const sides = en.hp > 1 ? 6 : 4;
                for (let k = 0; k < sides; k++) {
                    const a = (k / sides) * Math.PI * 2;
                    const rx = Math.cos(a) * en.r;
                    const ry = Math.sin(a) * en.r;
                    if (k === 0) ctx.moveTo(rx, ry);
                    else ctx.lineTo(rx, ry);
                }
                ctx.closePath();
                ctx.stroke();
                ctx.restore();
            }

            // Update & Draw Particles
            for (let i = s.particles.length - 1; i >= 0; i--) {
                const pt = s.particles[i];
                pt.x += pt.vx * dt;
                pt.y += pt.vy * dt;
                pt.life -= dt;
                if (pt.life <= 0) {
                    s.particles.splice(i, 1);
                    continue;
                }
                ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
                ctx.fillStyle = pt.color;
                ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
            }
            ctx.globalAlpha = 1;

            // Draw Player Ship
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.strokeStyle = '#ffffff';
            ctx.fillStyle = themeHex;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(16, 0);
            ctx.lineTo(-12, -10);
            ctx.lineTo(-7, 0);
            ctx.lineTo(-12, 10);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        };

        rafId = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('keyup', onKeyUp);
        };
    }, [highScore, onTelemetry, playExplosionSFX, playLaserSFX, secondaryHex, showToast, themeHex]);

    const handleMouseMove = (e) => {
        const rect = canvasRef.current?.getBoundingClientRect();
        if (!rect) return;
        stateRef.current.mouse.x = e.clientX - rect.left;
        stateRef.current.mouse.y = e.clientY - rect.top;
        stateRef.current.mouse.active = true;
    };

    return (
        <div className="lab-workspace">
            <div className="lab-canvas-stage">
                <canvas
                    ref={canvasRef}
                    className="lab-canvas"
                    onMouseMove={handleMouseMove}
                    onMouseDown={() => { stateRef.current.mouse.down = true; }}
                    onMouseUp={() => { stateRef.current.mouse.down = false; }}
                    onMouseLeave={() => { stateRef.current.mouse.down = false; }}
                />
                {status !== 'playing' && (
                    <div className="lab-overlay-hud">
                        <h3>{status === 'gameover' ? 'SIMULATION TERMINATED' : 'NEUROSTRIKE // ARENA'}</h3>
                        <p>
                            {status === 'gameover'
                                ? `Final Score: ${score} pts • Wave ${wave} • Best: ${Math.max(score, highScore)}`
                                : '60 FPS Canvas Twin-Stick Arena. Move with WASD / Arrows, aim with Mouse, hold Click or Space to fire.'}
                        </p>
                        <button className="btn btn-primary" onClick={startGame}>
                            {status === 'gameover' ? 'PLAY AGAIN' : 'DEPLOY SHIP'}
                        </button>
                    </div>
                )}
            </div>

            <aside className="lab-sidebar">
                <div className="lab-control-group">
                    <h4>ARENA TELEMETRY</h4>
                    <div>SCORE: <strong style={{ color: 'var(--accent-primary)' }}>{score}</strong></div>
                    <div>HIGH SCORE: <strong>{Math.max(score, highScore)}</strong></div>
                    <div>CURRENT WAVE: <strong>{wave}</strong></div>
                </div>

                <div className="lab-control-group">
                    <h4>CONTROLS</h4>
                    <ul className="lab-hint-list">
                        <li>WASD / Arrow Keys to thrust</li>
                        <li>Mouse cursor to aim turret</li>
                        <li>Click or Spacebar to fire</li>
                        <li>Enable SFX in navbar for synth audio</li>
                    </ul>
                </div>

                <button className="lab-mini-btn active" onClick={startGame}>
                    {status === 'playing' ? 'RESTART RUN' : 'START ARENA'}
                </button>
            </aside>
        </div>
    );
}
