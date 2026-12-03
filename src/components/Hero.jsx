import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Code2, Gamepad2, Layers } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ROLE_MODES } from '../data/portfolioData';
import Magnetic from './Magnetic';
import HeroInteractiveStage from './HeroInteractiveStage';
import profileImg from '../assets/profile.jpg';

const MODE_ICONS = {
    all: Layers,
    software: Code2,
    gamedev: Gamepad2,
};

const LOADOUT_BARS = {
    all: [
        { label: 'WEB & FULL-STACK (REACT / PYTHON)', val: 45, stage: 'BASICS' },
        { label: 'DATA STRUCTURES & ALGORITHMS', val: 25, stage: 'LEARNING' },
        { label: 'UNITY & C# GAME DEV', val: 25, stage: 'LEARNING' },
    ],
    software: [
        { label: 'REACT & JAVASCRIPT', val: 45, stage: 'BASICS' },
        { label: 'PYTHON & REST APIS', val: 45, stage: 'BASICS' },
        { label: 'DATA STRUCTURES & ALGORITHMS', val: 25, stage: 'LEARNING' },
    ],
    gamedev: [
        { label: 'UNITY ENGINE', val: 25, stage: 'LEARNING' },
        { label: 'C# SCRIPTING', val: 25, stage: 'LEARNING' },
        { label: 'ANIME & INTERACTIVE MOTION', val: 45, stage: 'BASICS' },
    ],
};

export default function Hero() {
    const { roleMode, setRoleMode, scrollToSection, playClickSFX, triggerWebGLPulse, showToast, grantXP } = usePortfolio();
    const heroRef = useRef(null);
    const activePersona = ROLE_MODES[roleMode] || ROLE_MODES.all;
    const loadout = LOADOUT_BARS[roleMode] || LOADOUT_BARS.all;

    useEffect(() => {
        if (!heroRef.current) return;
        const ctx = gsap.context(() => {
            gsap.from('.hero-hud-stagger', {
                y: 24,
                opacity: 0,
                stagger: 0.08,
                duration: 0.75,
                ease: 'expo.out',
            });
        }, heroRef);
        return () => ctx.revert();
    }, [roleMode]);

    const handleScroll = (e, target) => {
        e.preventDefault();
        playClickSFX();
        scrollToSection(target);
    };

    const focusCli = () => {
        playClickSFX();
        scrollToSection('#terminal-section');
        setTimeout(() => document.getElementById('terminalInput')?.focus(), 550);
    };

    return (
        <section className="hero hero-split-section" id="home" ref={heroRef}>
            <div className="hero-split-grid">
                <div className="hero-left-col">
                    <div className="role-switcher-bar hero-hud-stagger" role="tablist" aria-label="Developer Specialization Switcher">
                        {Object.values(ROLE_MODES).map((mode) => {
                            const Icon = MODE_ICONS[mode.id];
                            return (
                                <button
                                    key={mode.id}
                                    role="tab"
                                    aria-selected={roleMode === mode.id}
                                    className={`role-pill-btn ${roleMode === mode.id ? 'active' : ''}`}
                                    onClick={() => {
                                        setRoleMode(mode.id);
                                        grantXP(20, 'ROLE_SWITCH', 'CLASS CHANGED');
                                    }}
                                    data-cursor="CLASS"
                                >
                                    <Icon size={14} />
                                    <span>{mode.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="hero-badge hero-hud-stagger">
                        <span className="badge-dot" />
                        <span className="badge-text">{activePersona.badge}</span>
                    </div>

                    <div className="hero-identity-row hero-hud-stagger">
                        <div className="hero-avatar-badge" onClick={() => { triggerWebGLPulse(); showToast('HARI // PROFILE ACTIVE'); }} data-cursor="PULSE">
                            <img src={profileImg} alt="Hari" className="hero-avatar-img" />
                        </div>
                        <h1
                            className="hero-name-title"
                            onClick={() => {
                                triggerWebGLPulse();
                                showToast('HARI PRASAD // SYSTEM PULSE BOOSTED');
                            }}
                            title="Click to pulse 3D field"
                            data-cursor="PULSE"
                        >
                            {activePersona.title}
                        </h1>
                    </div>

                    <p className="hero-clean-subtitle hero-hud-stagger">{activePersona.subtitle}</p>
                    <p className="hero-clean-desc hero-hud-stagger">{activePersona.desc}</p>

                    <div className="hero-loadout-box hero-hud-stagger">
                        {loadout.map((item) => (
                            <div key={item.label} className="loadout-row">
                                <div className="loadout-meta">
                                    <span>{item.label}</span>
                                    <span>{item.stage}</span>
                                </div>
                                <div className="loadout-bar">
                                    <div className="loadout-fill" style={{ width: `${item.val}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="hero-buttons hero-hud-stagger" style={{ justifyContent: 'flex-start', marginBottom: 0 }}>
                        <Magnetic strength={24}>
                            <a
                                href="#engine-lab"
                                className="btn btn-primary"
                                data-cursor="PLAY"
                                onClick={(e) => handleScroll(e, '#engine-lab')}
                            >
                                <span>PLAY ENGINE LAB</span>
                                <span>&rarr;</span>
                            </a>
                        </Magnetic>
                        <Magnetic strength={22}>
                            <a
                                href="#projects"
                                className="btn btn-outline"
                                data-cursor="WORK"
                                onClick={(e) => handleScroll(e, '#projects')}
                            >
                                <span>PROJECTS</span>
                            </a>
                        </Magnetic>
                        <Magnetic strength={20}>
                            <button className="btn btn-glass" data-cursor="CLI" onClick={focusCli}>
                                <span>&gt;_ CLI</span>
                            </button>
                        </Magnetic>
                    </div>
                </div>

                <div className="hero-right-col hero-hud-stagger">
                    <HeroInteractiveStage />
                </div>
            </div>
        </section>
    );
}
