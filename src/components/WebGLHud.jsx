import React, { useState } from 'react';
import { Sliders, Sparkles, Terminal, Zap } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import Magnetic from './Magnetic';

export default function WebGLHud() {
    const {
        threeConfig,
        setThreeConfig,
        triggerWebGLPulse,
        scrollToSection,
        playClickSFX,
        fxEnabled,
        setFxEnabled,
        comboCount,
    } = usePortfolio();
    const [open, setOpen] = useState(false);

    const shapes = [
        { id: 'torus', label: 'TORUS' },
        { id: 'terrain', label: 'TERRAIN' },
        { id: 'polyhedron', label: 'ORBIT' },
    ];

    const openCli = () => {
        playClickSFX();
        scrollToSection('#terminal-section');
        setTimeout(() => {
            const input = document.getElementById('terminalInput');
            if (input) input.focus();
        }, 550);
    };

    return (
        <aside className="floating-quick-bar">
            {open && (
                <div className="webgl-hud-panel">
                    <div className="hud-header">
                        <span>WEBGL SCENE HUD</span>
                        <button
                            className="hud-chip"
                            onClick={() => setOpen(false)}
                            aria-label="Close WebGL HUD"
                        >
                            &times;
                        </button>
                    </div>

                    <div className="hud-row">
                        <div className="hud-label">
                            <span>GEOMETRY</span>
                            <span>{threeConfig.shape.toUpperCase()}</span>
                        </div>
                        <div className="hud-shape-btns">
                            {shapes.map((s) => (
                                <button
                                    key={s.id}
                                    className={`hud-chip ${threeConfig.shape === s.id ? 'active' : ''}`}
                                    onClick={() => {
                                        playClickSFX();
                                        setThreeConfig((prev) => ({ ...prev, shape: s.id }));
                                    }}
                                >
                                    {s.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="hud-row">
                        <div className="hud-label">
                            <span>SIMULATION SPEED</span>
                            <span>{threeConfig.speed.toFixed(1)}x</span>
                        </div>
                        <input
                            type="range"
                            min="0.2"
                            max="3.5"
                            step="0.1"
                            value={threeConfig.speed}
                            onChange={(e) =>
                                setThreeConfig((prev) => ({ ...prev, speed: parseFloat(e.target.value) }))
                            }
                            className="hud-slider"
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '0.45rem' }}>
                        <button
                            className={`hud-chip ${threeConfig.wireframe ? 'active' : ''}`}
                            style={{ flex: 1 }}
                            onClick={() => {
                                playClickSFX();
                                setThreeConfig((prev) => ({ ...prev, wireframe: !prev.wireframe }));
                            }}
                        >
                            WIREFRAME: {threeConfig.wireframe ? 'ON' : 'OFF'}
                        </button>
                        <button className="hud-chip" onClick={triggerWebGLPulse} title="Pulse 3D Field">
                            <Zap size={12} style={{ verticalAlign: 'middle' }} /> PULSE
                        </button>
                    </div>
                </div>
            )}

            {comboCount >= 2 && (
                <div className="combo-hud-pill" aria-live="polite">
                    <span className="combo-label">COMBO</span>
                    <span className="combo-num">x{comboCount}</span>
                </div>
            )}

            <div style={{ display: 'flex', gap: '0.6rem' }}>
                <Magnetic strength={20}>
                    <button
                        className={`quick-terminal-pill ${fxEnabled ? 'fx-active' : ''}`}
                        onClick={() => {
                            playClickSFX();
                            setFxEnabled((v) => !v);
                        }}
                        title="Toggle Interactive Slash & Particle FX"
                        data-cursor="FX"
                    >
                        <Sparkles size={14} />
                        <span>{fxEnabled ? 'FX' : 'FX OFF'}</span>
                    </button>
                </Magnetic>
                <Magnetic strength={20}>
                    <button
                        className="quick-terminal-pill"
                        onClick={() => {
                            playClickSFX();
                            setOpen((v) => !v);
                        }}
                        title="Customize 3D WebGL Scene"
                        data-cursor="3D HUD"
                    >
                        <Sliders size={14} />
                        <span>3D</span>
                    </button>
                </Magnetic>
                <Magnetic strength={20}>
                    <button
                        className="quick-terminal-pill"
                        onClick={openCli}
                        title="Launch Interactive Terminal"
                        data-cursor="TERMINAL"
                    >
                        <Terminal size={14} />
                        <span>CLI</span>
                    </button>
                </Magnetic>
            </div>
        </aside>
    );
}
