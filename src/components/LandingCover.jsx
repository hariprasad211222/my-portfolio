import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Gamepad2, Sparkles } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import Magnetic from './Magnetic';

export default function LandingCover({ onExploreMore }) {
    const { theme, setTheme, soundEnabled, toggleSound, fxEnabled, setFxEnabled, playHoverSFX, playClickSFX } = usePortfolio();
    const wrapRef = useRef(null);

    useEffect(() => {
        if (!wrapRef.current) return;
        const ctx = gsap.context(() => {
            gsap.from('.cover-stagger', {
                y: 26,
                opacity: 0,
                stagger: 0.08,
                duration: 0.85,
                ease: 'expo.out',
            });
        }, wrapRef);
        return () => ctx.revert();
    }, []);

    return (
        <div className="landing-cover" ref={wrapRef}>
            <div className="cover-horizon-grid" aria-hidden="true" />
            <div className="cover-anime-beam beam-left" aria-hidden="true" />
            <div className="cover-anime-beam beam-right" aria-hidden="true" />

            <div className="cover-top-controls">
                <div className="theme-switcher-wrap" title="Switch Theme Palette">
                    {['crimson', 'cyan', 'emerald'].map((t) => (
                        <button
                            key={t}
                            className={`theme-btn ${theme === t ? 'active' : ''}`}
                            onClick={() => setTheme(t)}
                            aria-label={`${t} theme`}
                        >
                            <span className={`theme-dot dot-${t}`} />
                        </button>
                    ))}
                </div>

                <button
                    className={`sound-toggle-btn ${fxEnabled ? 'playing' : ''}`}
                    onClick={() => {
                        playClickSFX();
                        setFxEnabled((v) => !v);
                    }}
                    title="Toggle Interactive Slash & Spark FX"
                >
                    <span>FX: {fxEnabled ? 'ON' : 'OFF'}</span>
                </button>

                <button
                    className={`sound-toggle-btn ${soundEnabled ? 'playing' : ''}`}
                    onClick={() => toggleSound()}
                    title="Toggle Procedural Game SFX"
                >
                    <span className="sound-bars">
                        <span className="bar bar-1" />
                        <span className="bar bar-2" />
                        <span className="bar bar-3" />
                        <span className="bar bar-4" />
                    </span>
                    <span>{soundEnabled ? 'SFX: ON' : 'SFX: OFF'}</span>
                </button>
            </div>

            <div className="cover-panel cover-stagger">
                <div className="hud-corner tl" />
                <div className="hud-corner tr" />
                <div className="hud-corner bl" />
                <div className="hud-corner br" />

                <div className="hero-badge">
                    <span className="badge-dot" />
                    <span className="badge-text">SOFTWARE DEVELOPER &bull; GAME DEVELOPER &bull; ANIMATOR</span>
                </div>

                <h1 className="cover-display-title" aria-label="Haris Portfolio">
                    Haris Portfolio
                </h1>

                <div className="cover-cta-wrap">
                    <Magnetic strength={28}>
                        <button
                            className="btn-explore-game"
                            onClick={onExploreMore}
                            onMouseEnter={playHoverSFX}
                            data-cursor="START"
                        >
                            <span className="explore-scan-line" aria-hidden="true" />
                            <Gamepad2 size={19} />
                            <span>Explore Now</span>
                            <Sparkles size={16} />
                        </button>
                    </Magnetic>
                    <span className="cover-press-hint">[ CLICK ANYWHERE FOR SLASH FX &bull; PRESS TO ENTER ]</span>
                </div>

                <p className="cover-tagline">
                    B.Tech CSBS Student &bull; Aspiring Entrepreneur &bull; Focused on thoughtful software &amp; interactive experiences
                </p>
            </div>
        </div>
    );
}
