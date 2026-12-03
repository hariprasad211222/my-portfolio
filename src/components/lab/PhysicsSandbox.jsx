import React, { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { THEME_COLORS } from '../../data/portfolioData';

export default function PhysicsSandbox({ onTelemetry }) {
    const canvasRef = useRef(null);
    const { theme, playClickSFX } = usePortfolio();
    const [gravityOn, setGravityOn] = useState(true);
    const [showGrid, setShowGrid] = useState(true);
    const [showRays, setShowRays] = useState(true);

    const cfgRef = useRef({ gravityOn, showGrid, showRays });
    cfgRef.current = { gravityOn, showGrid, showRays };

    const themeHex = THEME_COLORS[theme]?.hex || '#e11d48';
    const secondaryHex = theme === 'cyan' ? '#8b5cf6' : theme === 'emerald' ? '#84cc16' : '#38bdf8';

    const bodiesRef = useRef([]);
    const dragRef = useRef({ active: false, startX: 0, startY: 0, curX: 0, curY: 0 });
    const mouseRef = useRef({ x: 350, y: 200 });

    const seedBodies = (w = 700, h = 440) => {
        const next = [];
        for (let i = 0; i < 12; i++) {
            next.push({
                x: 80 + Math.random() * (w - 160),
                y: 60 + Math.random() * (h - 180),
                vx: (Math.random() - 0.5) * 240,
                vy: (Math.random() - 0.5) * 160,
                r: 12 + Math.random() * 14,
                hit: false,
            });
        }
        bodiesRef.current = next;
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
        seedBodies(canvas.width, canvas.height);
        window.addEventListener('resize', resize);

        let last = performance.now();
        let fpsAccum = 0;
        let frames = 0;
        let fps = 60;
        let rafId = 0;

        const loop = (now) => {
            rafId = requestAnimationFrame(loop);
            const dt = Math.min((now - last) / 1000, 0.033);
            last = now;

            const w = canvas.width;
            const h = canvas.height;
            const bodies = bodiesRef.current;
            const cfg = cfgRef.current;

            ctx.fillStyle = '#03050a';
            ctx.fillRect(0, 0, w, h);

            // Spatial Quadtree-style Grid Overlay
            if (cfg.showGrid) {
                const cols = 6;
                const rows = 4;
                const cw = w / cols;
                const ch = h / rows;
                for (let cx = 0; cx < cols; cx++) {
                    for (let cy = 0; cy < rows; cy++) {
                        const occupied = bodies.some(
                            (b) => b.x >= cx * cw && b.x < (cx + 1) * cw && b.y >= cy * ch && b.y < (cy + 1) * ch
                        );
                        ctx.fillStyle = occupied ? 'rgba(255,255,255,0.035)' : 'transparent';
                        ctx.strokeStyle = occupied ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)';
                        ctx.fillRect(cx * cw, cy * ch, cw, ch);
                        ctx.strokeRect(cx * cw, cy * ch, cw, ch);
                    }
                }
            }

            // Integrate & Wall Collide
            let collisions = 0;
            for (let i = 0; i < bodies.length; i++) {
                const b = bodies[i];
                b.hit = false;
                if (cfg.gravityOn) b.vy += 460 * dt;
                b.x += b.vx * dt;
                b.y += b.vy * dt;

                if (b.x - b.r < 0) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.88; }
                if (b.x + b.r > w) { b.x = w - b.r; b.vx = -Math.abs(b.vx) * 0.88; }
                if (b.y - b.r < 0) { b.y = b.r; b.vy = Math.abs(b.vy) * 0.88; }
                if (b.y + b.r > h) {
                    b.y = h - b.r;
                    b.vy = -Math.abs(b.vy) * 0.85;
                    b.vx *= 0.985;
                }
            }

            // Circle-Circle Elastic Resolution
            for (let i = 0; i < bodies.length; i++) {
                for (let j = i + 1; j < bodies.length; j++) {
                    const a = bodies[i];
                    const b = bodies[j];
                    const dx = b.x - a.x;
                    const dy = b.y - a.y;
                    const dist = Math.hypot(dx, dy) || 0.001;
                    const minD = a.r + b.r;
                    if (dist < minD) {
                        collisions += 1;
                        const nx = dx / dist;
                        const ny = dy / dist;
                        const overlap = (minD - dist) * 0.5;
                        a.x -= nx * overlap;
                        a.y -= ny * overlap;
                        b.x += nx * overlap;
                        b.y += ny * overlap;

                        const dvx = a.vx - b.vx;
                        const dvy = a.vy - b.vy;
                        const rel = dvx * nx + dvy * ny;
                        if (rel > 0) {
                            const imp = rel * 0.92;
                            a.vx -= imp * nx;
                            a.vy -= imp * ny;
                            b.vx += imp * nx;
                            b.vy += imp * ny;
                        }
                    }
                }
            }

            // Raycast Sensor Sweep from Mouse
            let rayHits = 0;
            if (cfg.showRays) {
                const origin = mouseRef.current;
                const rayCount = 24;
                for (let r = 0; r < rayCount; r++) {
                    const ang = (r / rayCount) * Math.PI * 2 + now * 0.0005;
                    const dirX = Math.cos(ang);
                    const dirY = Math.sin(ang);
                    let closestT = 180;
                    let hitBody = null;

                    for (const b of bodies) {
                        const ocX = origin.x - b.x;
                        const ocY = origin.y - b.y;
                        const proj = ocX * dirX + ocY * dirY;
                        const c = ocX * ocX + ocY * ocY - b.r * b.r;
                        const disc = proj * proj - c;
                        if (disc >= 0) {
                            const t = -proj - Math.sqrt(disc);
                            if (t > 0 && t < closestT) {
                                closestT = t;
                                hitBody = b;
                            }
                        }
                    }

                    const endX = origin.x + dirX * closestT;
                    const endY = origin.y + dirY * closestT;
                    ctx.strokeStyle = hitBody ? themeHex : 'rgba(255,255,255,0.12)';
                    ctx.lineWidth = hitBody ? 1.5 : 1;
                    ctx.beginPath();
                    ctx.moveTo(origin.x, origin.y);
                    ctx.lineTo(endX, endY);
                    ctx.stroke();

                    if (hitBody) {
                        hitBody.hit = true;
                        rayHits += 1;
                        ctx.fillStyle = '#fff';
                        ctx.beginPath();
                        ctx.arc(endX, endY, 3, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            }

            // Draw Bodies
            for (const b of bodies) {
                ctx.beginPath();
                ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
                ctx.fillStyle = b.hit ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.85)';
                ctx.strokeStyle = b.hit ? '#ffffff' : secondaryHex;
                ctx.lineWidth = 2;
                ctx.fill();
                ctx.stroke();
            }

            // Slingshot Drag Vector
            if (dragRef.current.active) {
                ctx.strokeStyle = themeHex;
                ctx.lineWidth = 2;
                ctx.setLineDash([5, 4]);
                ctx.beginPath();
                ctx.moveTo(dragRef.current.startX, dragRef.current.startY);
                ctx.lineTo(dragRef.current.curX, dragRef.current.curY);
                ctx.stroke();
                ctx.setLineDash([]);
            }

            fpsAccum += dt;
            frames += 1;
            if (fpsAccum >= 0.35) {
                fps = Math.round(frames / fpsAccum);
                fpsAccum = 0;
                frames = 0;
                onTelemetry({
                    fps,
                    entities: bodies.length,
                    extra: `COLLISIONS: ${collisions} • RAY HITS: ${rayHits}`,
                });
            }
        };

        rafId = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
        };
    }, [onTelemetry, secondaryHex, themeHex]);

    const getCoords = (e) => {
        const rect = canvasRef.current.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const handleDown = (e) => {
        const pt = getCoords(e);
        dragRef.current = { active: true, startX: pt.x, startY: pt.y, curX: pt.x, curY: pt.y };
    };

    const handleMove = (e) => {
        const pt = getCoords(e);
        mouseRef.current = pt;
        if (dragRef.current.active) {
            dragRef.current.curX = pt.x;
            dragRef.current.curY = pt.y;
        }
    };

    const handleUp = () => {
        if (!dragRef.current.active) return;
        const d = dragRef.current;
        d.active = false;
        const vx = (d.startX - d.curX) * 4.5;
        const vy = (d.startY - d.curY) * 4.5;
        bodiesRef.current.push({
            x: d.startX,
            y: d.startY,
            vx: vx || (Math.random() - 0.5) * 180,
            vy: vy || -120,
            r: 13 + Math.random() * 12,
            hit: false,
        });
        if (bodiesRef.current.length > 45) bodiesRef.current.shift();
        playClickSFX();
    };

    return (
        <div className="lab-workspace">
            <div className="lab-canvas-stage">
                <canvas
                    ref={canvasRef}
                    className="lab-canvas"
                    onMouseDown={handleDown}
                    onMouseMove={handleMove}
                    onMouseUp={handleUp}
                />
            </div>

            <aside className="lab-sidebar">
                <div className="lab-control-group">
                    <h4>PHYSICS KERNEL</h4>
                    <div className="lab-btn-row">
                        <button
                            className={`lab-mini-btn ${gravityOn ? 'active' : ''}`}
                            onClick={() => { playClickSFX(); setGravityOn((v) => !v); }}
                        >
                            GRAVITY: {gravityOn ? 'ON' : 'ZERO-G'}
                        </button>
                        <button
                            className={`lab-mini-btn ${showGrid ? 'active' : ''}`}
                            onClick={() => { playClickSFX(); setShowGrid((v) => !v); }}
                        >
                            QUADGRID: {showGrid ? 'ON' : 'OFF'}
                        </button>
                        <button
                            className={`lab-mini-btn ${showRays ? 'active' : ''}`}
                            onClick={() => { playClickSFX(); setShowRays((v) => !v); }}
                        >
                            RAYCAST: {showRays ? 'ON' : 'OFF'}
                        </button>
                    </div>
                </div>

                <div className="lab-control-group">
                    <h4>SCENE ACTIONS</h4>
                    <div className="lab-btn-row">
                        <button
                            className="lab-mini-btn"
                            onClick={() => {
                                playClickSFX();
                                seedBodies(canvasRef.current?.width || 700, 440);
                            }}
                        >
                            RESEED 12 BODIES
                        </button>
                        <button
                            className="lab-mini-btn"
                            onClick={() => {
                                playClickSFX();
                                bodiesRef.current = [];
                            }}
                        >
                            CLEAR ALL
                        </button>
                    </div>
                </div>

                <ul className="lab-hint-list">
                    <li>Click anywhere to spawn a rigidbody</li>
                    <li>Click &amp; drag to slingshot with velocity</li>
                    <li>Move cursor to sweep 24 live raycasts</li>
                </ul>
            </aside>
        </div>
    );
}
