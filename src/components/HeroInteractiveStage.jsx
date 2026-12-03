import React, { useEffect, useRef, useState } from 'react';
import { Flame, Sparkles, Swords, Waves } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { THEME_COLORS } from '../data/portfolioData';

const STATES = [
    { id: 'idle', label: 'IDLE', icon: Sparkles },
    { id: 'dash', label: 'DASH', icon: Waves },
    { id: 'slash', label: 'SLASH', icon: Swords },
    { id: 'overdrive', label: 'OVERDRIVE', icon: Flame },
];

export default function HeroInteractiveStage() {
    const canvasRef = useRef(null);
    const { theme, playLaserSFX, playExplosionSFX, playClickSFX, grantXP } = usePortfolio();
    const [animState, setAnimState] = useState('idle');
    const [hits, setHits] = useState(0);

    const stateRef = useRef({
        animState: 'idle',
        theme,
        mouseX: 220,
        mouseY: 180,
        pulse: 0,
        slashTimer: 0,
        targets: [],
        sparks: [],
        bolts: [],
    });

    stateRef.current.animState = animState;
    stateRef.current.theme = theme;

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const spawnTarget = (w, h) => {
            const angle = Math.random() * Math.PI * 2;
            const dist = 95 + Math.random() * 65;
            return {
                x: w / 2 + Math.cos(angle) * dist,
                y: h / 2 + Math.sin(angle) * dist * 0.78,
                vx: (Math.random() - 0.5) * 45,
                vy: (Math.random() - 0.5) * 45,
                r: 13,
                rot: Math.random() * Math.PI,
            };
        };

        const w = canvas.width;
        const h = canvas.height;
        stateRef.current.targets = Array.from({ length: 4 }, () => spawnTarget(w, h));

        let last = performance.now();
        let rafId = 0;

        const loop = (now) => {
            rafId = requestAnimationFrame(loop);
            const dt = Math.min((now - last) / 1000, 0.05);
            last = now;

            const s = stateRef.current;
            const palette = THEME_COLORS[s.theme] || THEME_COLORS.crimson;
            const primary = palette.hex;
            const secondary = s.theme === 'cyan' ? '#8b5cf6' : s.theme === 'emerald' ? '#84cc16' : '#38bdf8';

            ctx.fillStyle = 'rgba(5, 9, 18, 0.36)';
            ctx.fillRect(0, 0, w, h);

            // Subtle HUD Radar Rings
            const cx = w / 2;
            const cy = h / 2;
            ctx.strokeStyle = 'rgba(255,255,255,0.06)';
            ctx.lineWidth = 1;
            [70, 125, 175].forEach((r) => {
                ctx.beginPath();
                ctx.arc(cx, cy, r, 0, Math.PI * 2);
                ctx.stroke();
            });

            // Crosshair lines to mouse
            ctx.strokeStyle = 'rgba(255,255,255,0.07)';
            ctx.beginPath();
            ctx.moveTo(s.mouseX - 14, s.mouseY);
            ctx.lineTo(s.mouseX + 14, s.mouseY);
            ctx.moveTo(s.mouseX, s.mouseY - 14);
            ctx.lineTo(s.mouseX, s.mouseY + 14);
            ctx.stroke();

            s.pulse = Math.max(0, s.pulse - dt * 2.2);
            s.slashTimer = Math.max(0, s.slashTimer - dt * 3);

            // Core Pilot / Mecha Emblem animation
            const speedMul = s.animState === 'overdrive' ? 3.2 : s.animState === 'dash' ? 2.1 : 1;
            const t = (now * 0.001) * speedMul;
            const hoverY = Math.sin(t * 2.4) * (s.animState === 'dash' ? 10 : 5);
            const coreX = cx + (s.animState === 'dash' ? Math.sin(t * 3.5) * 26 : 0);
            const coreY = cy + hoverY;

            // Orbiting Energy Rings
            ctx.save();
            ctx.translate(coreX, coreY);
            ctx.rotate(t * 0.9);
            ctx.strokeStyle = primary;
            ctx.lineWidth = s.animState === 'overdrive' ? 2.5 : 1.5;
            ctx.setLineDash([12, 8]);
            ctx.beginPath();
            ctx.arc(0, 0, 44 + s.pulse * 12, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            ctx.save();
            ctx.translate(coreX, coreY);
            ctx.rotate(-t * 1.3);
            ctx.strokeStyle = secondary;
            ctx.lineWidth = 1.4;
            ctx.setLineDash([6, 10]);
            ctx.beginPath();
            ctx.arc(0, 0, 56 + s.pulse * 16, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
            ctx.setLineDash([]);

            // Mecha / Cyber Core Hexagon + Visor
            ctx.save();
            ctx.translate(coreX, coreY);
            if (s.slashTimer > 0) ctx.rotate(Math.sin(s.slashTimer * 10) * 0.25);
            ctx.fillStyle = '#090f20';
            ctx.strokeStyle = s.animState === 'overdrive' ? '#ffffff' : primary;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(0, -28);
            ctx.lineTo(25, -10);
            ctx.lineTo(18, 24);
            ctx.lineTo(-18, 24);
            ctx.lineTo(-25, -10);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Glowing Visor Eyes
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(-14, -6, 10, 4);
            ctx.fillRect(4, -6, 10, 4);

            // Core reactor
            ctx.fillStyle = primary;
            ctx.beginPath();
            ctx.arc(0, 10, 5 + s.pulse * 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            // Slash Arc Visual
            if (s.slashTimer > 0) {
                ctx.save();
                ctx.translate(coreX, coreY);
                ctx.rotate(-0.55);
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 5 * s.slashTimer;
                ctx.beginPath();
                ctx.arc(0, 0, 74, -0.9, 0.9);
                ctx.stroke();
                ctx.restore();
            }

            // Update & Draw Targets
            for (let i = 0; i < s.targets.length; i++) {
                const tg = s.targets[i];
                tg.x += tg.vx * dt;
                tg.y += tg.vy * dt;
                tg.rot += dt * 1.8;

                if (tg.x < 30 || tg.x > w - 30) tg.vx *= -1;
                if (tg.y < 30 || tg.y > h - 30) tg.vy *= -1;

                ctx.save();
                ctx.translate(tg.x, tg.y);
                ctx.rotate(tg.rot);
                ctx.strokeStyle = secondary;
                ctx.fillStyle = 'rgba(255,255,255,0.06)';
                ctx.lineWidth = 2;
                ctx.beginPath();
                for (let k = 0; k < 4; k++) {
                    const a = (k / 4) * Math.PI * 2;
                    const rx = Math.cos(a) * tg.r;
                    const ry = Math.sin(a) * tg.r;
                    if (k === 0) ctx.moveTo(rx, ry);
                    else ctx.lineTo(rx, ry);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            }

            // Laser Bolts
            for (let i = s.bolts.length - 1; i >= 0; i--) {
                const b = s.bolts[i];
                b.life -= dt * 4.5;
                if (b.life <= 0) {
                    s.bolts.splice(i, 1);
                    continue;
                }
                ctx.globalAlpha = b.life;
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.moveTo(b.x1, b.y1);
                ctx.lineTo(b.x2, b.y2);
                ctx.stroke();
                ctx.strokeStyle = primary;
                ctx.lineWidth = 6;
                ctx.globalAlpha = b.life * 0.4;
                ctx.stroke();
                ctx.globalAlpha = 1;
            }

            // Sparks
            for (let i = s.sparks.length - 1; i >= 0; i--) {
                const sp = s.sparks[i];
                sp.x += sp.vx * dt;
                sp.y += sp.vy * dt;
                sp.life -= dt * 2.2;
                if (sp.life <= 0) {
                    s.sparks.splice(i, 1);
                    continue;
                }
                ctx.globalAlpha = sp.life;
                ctx.fillStyle = sp.color;
                ctx.fillRect(sp.x, sp.y, 3, 3);
                ctx.globalAlpha = 1;
            }
        };

        rafId = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(rafId);
    }, []);

    const handleCanvasClick = (e) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;

        const s = stateRef.current;
        const palette = THEME_COLORS[s.theme] || THEME_COLORS.crimson;
        s.bolts.push({ x1: canvas.width / 2, y1: canvas.height / 2, x2: x, y2: y, life: 1 });
        s.pulse = 0.8;
        playLaserSFX();

        for (let i = s.targets.length - 1; i >= 0; i--) {
            const tg = s.targets[i];
            if (Math.hypot(tg.x - x, tg.y - y) <= tg.r + 18) {
                playExplosionSFX();
                for (let p = 0; p < 16; p++) {
                    const ang = Math.random() * Math.PI * 2;
                    const spd = 60 + Math.random() * 140;
                    s.sparks.push({
                        x: tg.x,
                        y: tg.y,
                        vx: Math.cos(ang) * spd,
                        vy: Math.sin(ang) * spd,
                        life: 1,
                        color: p % 2 === 0 ? '#ffffff' : palette.hex,
                    });
                }
                const angle = Math.random() * Math.PI * 2;
                const dist = 95 + Math.random() * 65;
                s.targets[i] = {
                    x: canvas.width / 2 + Math.cos(angle) * dist,
                    y: canvas.height / 2 + Math.sin(angle) * dist * 0.78,
                    vx: (Math.random() - 0.5) * 55,
                    vy: (Math.random() - 0.5) * 55,
                    r: 13,
                    rot: 0,
                };
                setHits((h) => {
                    const next = h + 1;
                    if (next === 3) grantXP(60, 'SHARPSHOOTER', 'HERO SHARPSHOOTER');
                    else grantXP(15);
                    return next;
                });
                break;
            }
        }
    };

    const handleMouseMove = (e) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        stateRef.current.mouseX = ((e.clientX - rect.left) / rect.width) * canvas.width;
        stateRef.current.mouseY = ((e.clientY - rect.top) / rect.height) * canvas.height;
    };

    const triggerAnimState = (id) => {
        playClickSFX();
        setAnimState(id);
        stateRef.current.pulse = 1;
        if (id === 'slash') {
            stateRef.current.slashTimer = 1;
            playLaserSFX();
        }
        if (id === 'overdrive') {
            grantXP(40, 'OVERDRIVE', 'LIMIT BREAK');
        }
    };

    return (
        <div className="hero-stage-card">
            <div className="hero-stage-header">
                <span className="stage-tag">[INTERACTIVE PILOT STAGE]</span>
                <span className="stage-score">DRONES CLEARED: {hits}</span>
            </div>

            <div className="hero-stage-canvas-wrap">
                <canvas
                    ref={canvasRef}
                    width={460}
                    height={330}
                    className="hero-stage-canvas"
                    onClick={handleCanvasClick}
                    onMouseMove={handleMouseMove}
                    data-cursor="FIRE"
                />
                <div className="stage-hint-pill">CLICK ORBS TO FIRE LASER</div>
            </div>

            <div className="hero-stage-controls">
                {STATES.map((st) => {
                    const Icon = st.icon;
                    return (
                        <button
                            key={st.id}
                            className={`stage-state-btn ${animState === st.id ? 'active' : ''}`}
                            onClick={() => triggerAnimState(st.id)}
                        >
                            <Icon size={13} />
                            <span>{st.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
