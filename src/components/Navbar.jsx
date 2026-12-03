import React, { useEffect, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import ScrambleText from './ScrambleText';
import Magnetic from './Magnetic';

const NAV_ITEMS = [
    { href: '#engine-lab', label: 'ENGINE LAB', num: '01' },
    { href: '#projects', label: 'PROJECTS', num: '02' },
    { href: '#about', label: 'ABOUT', num: '03' },
    { href: '#skills', label: 'SKILLS', num: '04' },
    { href: '#terminal-section', label: 'TERMINAL', num: '05' },
];

export default function Navbar() {
    const {
        theme,
        setTheme,
        soundEnabled,
        toggleSound,
        playClickSFX,
        scrollToSection,
        setPageView,
        xp,
        unlockedBadges,
        showToast,
    } = usePortfolio();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const level = Math.floor(xp / 100);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleNav = (e, target) => {
        e.preventDefault();
        playClickSFX();
        setMobileOpen(false);
        scrollToSection(target);
    };

    return (
        <>
            <header className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
                <div className="nav-left">
                    <a href="#home" className="logo" onClick={(e) => handleNav(e, '#home')}>
                        <span className="logo-symbol">&lt;/&gt;</span>
                        <ScrambleText text="HARI.DEV" className="logo-text" />
                    </a>
                    <div className="status-pill" title="Interact with the site to earn XP & Badges" onClick={() => showToast(`Level ${level} • ${xp} XP • ${unlockedBadges.length} Badges Unlocked`)} style={{ cursor: 'pointer' }}>
                        <span className="status-indicator" />
                        <span className="status-text">LVL {String(level).padStart(2, '0')} &bull; {xp} XP</span>
                    </div>
                    <button
                        className="hud-chip"
                        onClick={() => {
                            playClickSFX();
                            setPageView('cover');
                            window.scrollTo({ top: 0 });
                        }}
                        title="Back to Cover Screen"
                    >
                        &larr; COVER
                    </button>
                </div>

                <div className="nav-right">
                    <ul className="nav-links">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    className="nav-link"
                                    onClick={(e) => handleNav(e, item.href)}
                                >
                                    <ScrambleText text={item.label} />
                                </a>
                            </li>
                        ))}
                    </ul>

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

                    <Magnetic strength={18}>
                        <button
                            className={`sound-toggle-btn ${soundEnabled ? 'playing' : ''}`}
                            onClick={() => toggleSound()}
                            title="Audio Feedback (Web Audio Synth)"
                        >
                            <span className="sound-bars">
                                <span className="bar bar-1" />
                                <span className="bar bar-2" />
                                <span className="bar bar-3" />
                                <span className="bar bar-4" />
                            </span>
                            <span>{soundEnabled ? 'SFX: ON' : 'SFX: OFF'}</span>
                        </button>
                    </Magnetic>

                    <Magnetic strength={20}>
                        <a
                            href="#contact"
                            className="btn btn-outline-nav"
                            onClick={(e) => handleNav(e, '#contact')}
                        >
                            <span>GET IN TOUCH</span>
                        </a>
                    </Magnetic>

                    <button
                        className={`hamburger ${mobileOpen ? 'active' : ''}`}
                        onClick={() => {
                            playClickSFX();
                            setMobileOpen((v) => !v);
                        }}
                        aria-label="Toggle Navigation"
                    >
                        <span className="line line-1" />
                        <span className="line line-2" />
                        <span className="line line-3" />
                    </button>
                </div>
            </header>

            <div className={`mobile-menu ${mobileOpen ? 'active' : ''}`}>
                <div className="mobile-menu-backdrop" onClick={() => setMobileOpen(false)} />
                <div className="mobile-menu-inner">
                    <span className="mobile-menu-tag">[NAVIGATION]</span>
                    <ul className="mobile-links">
                        <li>
                            <a href="#home" className="mobile-nav-link" onClick={(e) => handleNav(e, '#home')}>
                                00 // HOME
                            </a>
                        </li>
                        {NAV_ITEMS.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    className="mobile-nav-link"
                                    onClick={(e) => handleNav(e, item.href)}
                                >
                                    {item.num} // {item.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <a href="#contact" className="mobile-nav-link" onClick={(e) => handleNav(e, '#contact')}>
                                06 // CONTACT
                            </a>
                        </li>
                    </ul>
                    <div className="mobile-footer-meta">
                        <p>&copy; 2026 HARI.DEV &bull; SOFTWARE &amp; GAME SYSTEMS</p>
                    </div>
                </div>
            </div>
        </>
    );
}
