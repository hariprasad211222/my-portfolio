import React, { useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { THEME_COLORS } from '../data/portfolioData';

export default function InteractiveAnimeFX() {
    const canvasRef = useRef(null);
    const { fxEnabled, theme, setComboCount } = usePortfolio();
    const fxRef = useRef(fxEnabled);
    const themeRef = useRef(theme);
    const comboTimerRef = useRef(0);

    fxRef.current = fxEnabled;
    themeRef.current = theme;

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const particles = [];
        const slashes = [];
        const rings = [];
        const trail = [];

        // Ambient drifting anime/cyber petals & embers
        const embers = Array.from({ length: 24 }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: -0.35 - Math.random() * 0.5,
            vy: 0.4 + Math.random() * 0.8,
            size: 2.2 + Math.random() * 3.5,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.04,
            alpha: 0.18 + Math.random() * 0.35,
        }));

        const spawnSlashBurst = (x, y) => {
            const palette = THEME_COLORS[themeRef.current] || THEME_COLORS.crimson;
            const primary = palette.hex;
            const secondary =
                themeRef.current === 'cyan' ? '#8b5cf6' : themeRef.current === 'emerald' ? '#84cc16' : '#38bdf8';

            // Katana/Energy Slash Arc
            const angle = (Math.random() - 0.5) * 1.4 - 0.45;
            slashes.push({
                x,
                y,
                angle,
                len: 75 + Math.random() * 45,
                life: 1,
                color: primary,
            });

            // Shockwave Ring
            rings.push({ x, y, r: 6, maxR: 58, life: 1, color: secondary });

            // Spark Burst
            for (let i = 0; i < 14; i++) {
                const a = Math.random() * Math.PI * 2;
                const spd = 2.2 + Math.random() * 5.2;
                particles.push({
                    x,
                    y,
                    vx: Math.cos(a) * spd,
                    vy: Math.sin(a) * spd,
                    size: 1.8 + Math.random() * 2.8,
                    life: 1,
                    color: i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? primary : secondary,
                });
            }
        };

        const onPointerDown = (e) => {
            if (!fxRef.current) return;
            spawnSlashBurst(e.clientX, e.clientY);
            setComboCount((c) => c + 1);
            clearTimeout(comboTimerRef.current);
            comboTimerRef.current = window.setTimeout(() => setComboCount(0), 2200);
        };

        const onPointerMove = (e) => {
            if (!fxRef.current) return;
            trail.push({ x: e.clientX, y: e.clientY, life: 1 });
            if (trail.length > 14) trail.shift();
        };

        window.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('pointermove', onPointerMove);

        let rafId = 0;
        const render = () => {
            rafId = requestAnimationFrame(render);
            const w = canvas.width;
            const h = canvas.height;
            ctx.clearRect(0, 0, w, h);

            if (!fxRef.current) return;

            const palette = THEME_COLORS[themeRef.current] || THEME_COLORS.crimson;

            // Drifting ambient embers / cyber petals
            for (const em of embers) {
                em.x += em.vx;
                em.y += em.vy;
                em.rot += em.vRot;
                if (em.y > h + 12) {
                    em.y = -12;
                    em.x = Math.random() * w;
                }
                if (em.x < -12) em.x = w + 12;

                ctx.save();
                ctx.translate(em.x, em.y);
                ctx.rotate(em.rot);
                ctx.globalAlpha = em.alpha;
                ctx.fillStyle = palette.hex;
                ctx.beginPath();
                ctx.ellipse(0, 0, em.size * 1.4, em.size * 0.6, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }

            // Cursor energy ribbon trail
            if (trail.length > 1) {
                for (let i = 1; i < trail.length; i++) {
                    const p0 = trail[i - 1];
                    const p1 = trail[i];
                    p0.life -= 0.06;
                    ctx.strokeStyle = palette.hex;
                    ctx.globalAlpha = Math.max(0, p1.life * 0.35);
                    ctx.lineWidth = Math.max(0.5, (i / trail.length) * 3);
                    ctx.beginPath();
                    ctx.moveTo(p0.x, p0.y);
                    ctx.lineTo(p1.x, p1.y);
                    ctx.stroke();
                }
                while (trail.length && trail[0].life <= 0) trail.shift();
            }

            // Shockwave rings
            for (let i = rings.length - 1; i >= 0; i--) {
                const rg = rings[i];
                rg.r += (rg.maxR - rg.r) * 0.22;
                rg.life -= 0.065;
                if (rg.life <= 0) {
                    rings.splice(i, 1);
                    continue;
                }
                ctx.globalAlpha = rg.life * 0.7;
                ctx.strokeStyle = rg.color;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2);
                ctx.stroke();
            }

            // Anime Katana Slashes
            for (let i = slashes.length - 1; i >= 0; i--) {
                const sl = slashes[i];
                sl.life -= 0.085;
                if (sl.life <= 0) {
                    slashes.splice(i, 1);
                    continue;
                }
                ctx.save();
                ctx.translate(sl.x, sl.y);
                ctx.rotate(sl.angle);
                ctx.globalAlpha = sl.life;
                const half = sl.len * (1.25 - sl.life * 0.3);
                const grad = ctx.createLinearGradient(-half, 0, half, 0);
                grad.addColorStop(0, 'transparent');
                grad.addColorStop(0.5, '#ffffff');
                grad.addColorStop(1, 'transparent');
                ctx.strokeStyle = grad;
                ctx.lineWidth = 4 * sl.life;
                ctx.beginPath();
                ctx.moveTo(-half, 0);
                ctx.lineTo(half, 0);
                ctx.stroke();

                ctx.strokeStyle = sl.color;
                ctx.lineWidth = 8 * sl.life;
                ctx.globalAlpha = sl.life * 0.45;
                ctx.beginPath();
                ctx.moveTo(-half * 0.85, 0);
                ctx.lineTo(half * 0.85, 0);
                ctx.stroke();
                ctx.restore();
            }

            // Spark particles
            for (let i = particles.length - 1; i >= 0; i--) {
                const pt = particles[i];
                pt.x += pt.vx;
                pt.y += pt.vy;
                pt.vx *= 0.94;
                pt.vy = pt.vy * 0.94 + 0.08;
                pt.life -= 0.045;
                if (pt.life <= 0) {
                    particles.splice(i, 1);
                    continue;
                }
                ctx.globalAlpha = pt.life;
                ctx.fillStyle = pt.color;
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, pt.size * pt.life, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.globalAlpha = 1;
        };

        rafId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(rafId);
            clearTimeout(comboTimerRef.current);
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('pointermove', onPointerMove);
        };
    }, [setComboCount]);

    return (
        <canvas
            ref={canvasRef}
            className="interactive-fx-canvas"
            aria-hidden="true"
        />
    );
}
