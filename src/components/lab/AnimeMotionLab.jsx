import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Flame, Sparkles, Swords, Waves } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

const GRID_ROWS = 5;
const GRID_COLS = 10;

const RIG_STATES = [
    { id: 'idle', label: 'IDLE', quote: 'Systems calibrated. Awaiting input.' },
    { id: 'dash', label: 'FLASH STEP', quote: 'Shunpo velocity engaged // 120Hz.' },
    { id: 'slash', label: 'ZANTETSU SLASH', quote: 'Frame-perfect kinetic arc executed!' },
    { id: 'overdrive', label: 'LIMIT BREAK', quote: 'Aura output at 200% — Full Power!' },
];

export default function AnimeMotionLab({ onTelemetry }) {
    const { playClickSFX, playLaserSFX, playSuccessSFX, triggerWebGLPulse, showToast } = usePortfolio();
    const [rigState, setRigState] = useState('idle');
    const [fpsMode, setFpsMode] = useState(60); // 24 (anime) | 60 (game)
    const [slashTick, setSlashTick] = useState(0);
    const gridRef = useRef(null);
    const rigRef = useRef(null);

    useEffect(() => {
        onTelemetry({
            fps: fpsMode,
            entities: GRID_ROWS * GRID_COLS,
            extra: `STATE: ${rigState.toUpperCase()} • ${fpsMode === 24 ? 'ANIME 24FPS' : 'GAME 60FPS'}`,
        });
    }, [fpsMode, onTelemetry, rigState]);

    const triggerRippleFrom = (originR, originC) => {
        playClickSFX();
        if (!gridRef.current) return;
        const cells = gridRef.current.querySelectorAll('.motion-tile');
        gsap.killTweensOf(cells);

        cells.forEach((cell) => {
            const r = Number(cell.dataset.r);
            const c = Number(cell.dataset.c);
            const dist = Math.hypot(r - originR, c - originC);

            gsap.fromTo(
                cell,
                { scale: 1, backgroundColor: 'rgba(15, 23, 42, 0.85)' },
                {
                    scale: 1.28,
                    backgroundColor: 'var(--accent-primary)',
                    boxShadow: '0 0 18px var(--accent-primary)',
                    duration: 0.22,
                    delay: dist * 0.045,
                    ease: fpsMode === 24 ? 'steps(4)' : 'back.out(2.2)',
                    yoyo: true,
                    repeat: 1,
                }
            );
        });
    };

    const activateRigState = (stateId) => {
        setRigState(stateId);
        if (stateId === 'slash') {
            setSlashTick((t) => t + 1);
            playLaserSFX();
            triggerRippleFrom(2, 5);
        } else if (stateId === 'overdrive') {
            playSuccessSFX();
            triggerWebGLPulse();
            triggerRippleFrom(2, 4);
            showToast('LIMIT BREAK // OVERDRIVE AURA ACTIVATED');
        } else {
            playClickSFX();
        }

        if (!rigRef.current) return;
        if (stateId === 'dash') {
            gsap.fromTo(
                rigRef.current,
                { x: -34, skewX: -18, scale: 0.94 },
                { x: 0, skewX: 0, scale: 1, duration: 0.45, ease: fpsMode === 24 ? 'steps(5)' : 'expo.out' }
            );
        } else if (stateId === 'slash') {
            gsap.fromTo(
                rigRef.current,
                { rotate: -14, scale: 1.15 },
                { rotate: 0, scale: 1, duration: 0.4, ease: fpsMode === 24 ? 'steps(4)' : 'elastic.out(1, 0.4)' }
            );
        } else if (stateId === 'overdrive') {
            gsap.fromTo(
                rigRef.current,
                { scale: 0.86 },
                { scale: 1.06, duration: 0.35, yoyo: true, repeat: 1, ease: 'power2.out' }
            );
        }
    };

    const currentRig = RIG_STATES.find((s) => s.id === rigState) || RIG_STATES[0];

    return (
        <div className="lab-workspace">
            <div className="lab-canvas-stage anime-stage">
                <div className={`anime-speedlines ${rigState === 'dash' || rigState === 'overdrive' ? 'active' : ''}`} />

                <div className="anime-stage-inner">
                    {/* Interactive Animated Rig / Character Emblem */}
                    <div className={`anime-rig-card state-${rigState}`} ref={rigRef}>
                        <div className="rig-aura-ring" />
                        <div className="rig-kanji-tag">限界突破</div>
                        <svg viewBox="0 0 180 140" className="rig-svg" aria-label="Interactive Cyber Anime Rig">
                            <defs>
                                <linearGradient id="bladeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="var(--accent-secondary)" />
                                    <stop offset="100%" stopColor="#ffffff" />
                                </linearGradient>
                            </defs>
                            {/* Dynamic Cyber Mecha Visor & Core */}
                            <polygon
                                points="90,18 128,46 116,96 64,96 52,46"
                                fill="rgba(15,23,42,0.9)"
                                stroke="var(--accent-primary)"
                                strokeWidth="2.2"
                            />
                            {/* Glowing Anime Eyes / Visor */}
                            <polygon points="66,54 86,58 82,65 64,62" fill="#ffffff" />
                            <polygon points="114,54 94,58 98,65 116,62" fill="#ffffff" />
                            {/* Energy Core */}
                            <circle cx="90" cy="80" r="8" fill="var(--accent-primary)" />
                            {/* Katana / Energy Blade */}
                            <line
                                x1={rigState === 'slash' ? '20' : '38'}
                                y1={rigState === 'slash' ? '115' : '105'}
                                x2={rigState === 'slash' ? '164' : '142'}
                                y2={rigState === 'slash' ? '28' : '36'}
                                stroke="url(#bladeGrad)"
                                strokeWidth={rigState === 'slash' ? '4.5' : '2.5'}
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className="rig-dialogue-box">
                            <span className="rig-state-pill">{currentRig.label}</span>
                            <span className="rig-quote">{currentRig.quote}</span>
                        </div>
                        {slashTick > 0 && <div key={slashTick} className="rig-slash-flash" />}
                    </div>

                    {/* Interactive Stagger Ripple Matrix */}
                    <div className="motion-grid-section">
                        <div className="motion-grid-hint">CLICK ANY TILE FOR RADIAL STAGGER WAVE</div>
                        <div
                            ref={gridRef}
                            className="motion-tile-grid"
                            style={{ gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)` }}
                        >
                            {Array.from({ length: GRID_ROWS }).map((_, r) =>
                                Array.from({ length: GRID_COLS }).map((__, c) => (
                                    <button
                                        key={`${r}-${c}`}
                                        data-r={r}
                                        data-c={c}
                                        className="motion-tile"
                                        onClick={() => triggerRippleFrom(r, c)}
                                        aria-label={`Trigger stagger wave at row ${r + 1} col ${c + 1}`}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <aside className="lab-sidebar">
                <div className="lab-control-group">
                    <h4>ANIME RIG STATES</h4>
                    <div className="lab-btn-row">
                        <button
                            className={`lab-mini-btn ${rigState === 'idle' ? 'active' : ''}`}
                            onClick={() => activateRigState('idle')}
                        >
                            IDLE
                        </button>
                        <button
                            className={`lab-mini-btn ${rigState === 'dash' ? 'active' : ''}`}
                            onClick={() => activateRigState('dash')}
                        >
                            <Waves size={12} style={{ verticalAlign: 'middle' }} /> DASH
                        </button>
                        <button
                            className={`lab-mini-btn ${rigState === 'slash' ? 'active' : ''}`}
                            onClick={() => activateRigState('slash')}
                        >
                            <Swords size={12} style={{ verticalAlign: 'middle' }} /> SLASH
                        </button>
                        <button
                            className={`lab-mini-btn ${rigState === 'overdrive' ? 'active' : ''}`}
                            onClick={() => activateRigState('overdrive')}
                        >
                            <Flame size={12} style={{ verticalAlign: 'middle' }} /> LIMIT BREAK
                        </button>
                    </div>
                </div>

                <div className="lab-control-group">
                    <h4>TIMING CADENCE</h4>
                    <div className="lab-btn-row">
                        <button
                            className={`lab-mini-btn ${fpsMode === 24 ? 'active' : ''}`}
                            onClick={() => {
                                playClickSFX();
                                setFpsMode(24);
                            }}
                        >
                            24 FPS (ANIME STEPPED)
                        </button>
                        <button
                            className={`lab-mini-btn ${fpsMode === 60 ? 'active' : ''}`}
                            onClick={() => {
                                playClickSFX();
                                setFpsMode(60);
                            }}
                        >
                            60 FPS (GAME SMOOTH)
                        </button>
                    </div>
                </div>

                <div className="lab-control-group">
                    <h4>QUICK TRIGGER</h4>
                    <button
                        className="lab-mini-btn active"
                        onClick={() => triggerRippleFrom(Math.floor(Math.random() * GRID_ROWS), Math.floor(Math.random() * GRID_COLS))}
                    >
                        <Sparkles size={12} style={{ verticalAlign: 'middle' }} /> RANDOM SHOCKWAVE
                    </button>
                </div>

                <ul className="lab-hint-list">
                    <li>Click any tile to ripple GSAP stagger springs</li>
                    <li>Switch 24 FPS stepped vs 60 FPS smooth easing</li>
                    <li>Click anywhere on screen for katana spark FX</li>
                </ul>
            </aside>
        </div>
    );
}
