import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { ROLE_MODES, THEME_COLORS } from '../data/portfolioData';

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
    const [theme, setThemeState] = useState(() => localStorage.getItem('hari_theme') || 'crimson');
    const [soundEnabled, setSoundEnabled] = useState(false);
    const [roleMode, setRoleModeState] = useState('all');
    const [threeConfig, setThreeConfig] = useState({
        shape: 'torus',
        wireframe: false,
        speed: 1,
        pulseCount: 0,
    });
    const [matrixActive, setMatrixActive] = useState(false);
    const [activeProject, setActiveProject] = useState(null);
    const [highlightedSkill, setHighlightedSkill] = useState(null);
    const [toasts, setToasts] = useState([]);
    const [preloaderDone, setPreloaderDone] = useState(false);
    const [pageView, setPageView] = useState('cover'); // 'cover' | 'intro' | 'portfolio'
    const [fxEnabled, setFxEnabled] = useState(true);
    const [comboCount, setComboCount] = useState(0);
    const [xp, setXp] = useState(120);
    const [unlockedBadges, setUnlockedBadges] = useState(['ENTER_WORLD']);

    const audioCtxRef = useRef(null);
    const lenisRef = useRef(null);
    const soundEnabledRef = useRef(soundEnabled);
    const themeRef = useRef(theme);

    soundEnabledRef.current = soundEnabled;
    themeRef.current = theme;

    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('hari_theme', theme);
    }, [theme]);

    const showToast = useCallback((message) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        setToasts((prev) => [...prev.slice(-3), { id, message }]);
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 3200);
    }, []);

    const ensureAudioCtx = useCallback(() => {
        if (!audioCtxRef.current) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) audioCtxRef.current = new AudioCtx();
        }
        if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
            audioCtxRef.current.resume().catch(() => {});
        }
        return audioCtxRef.current;
    }, []);

    const playHoverSFX = useCallback(() => {
        if (!soundEnabledRef.current || !audioCtxRef.current) return;
        try {
            const ctx = audioCtxRef.current;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const baseFreq = themeRef.current === 'cyan' ? 720 : themeRef.current === 'emerald' ? 640 : 800;
            osc.type = 'sine';
            osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, ctx.currentTime + 0.05);
            gain.gain.setValueAtTime(0.025, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.055);
        } catch {
            // Audio context unavailable
        }
    }, []);

    const playClickSFX = useCallback(() => {
        if (!soundEnabledRef.current || !audioCtxRef.current) return;
        try {
            const ctx = audioCtxRef.current;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(420, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.08);
            gain.gain.setValueAtTime(0.055, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.085);
        } catch {
            // Audio context unavailable
        }
    }, []);

    const playSuccessSFX = useCallback(() => {
        if (!soundEnabledRef.current || !audioCtxRef.current) return;
        try {
            const ctx = audioCtxRef.current;
            const notes = [523.25, 659.25, 783.99, 1046.5];
            notes.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                const start = ctx.currentTime + idx * 0.065;
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, start);
                gain.gain.setValueAtTime(0.04, start);
                gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(start);
                osc.stop(start + 0.25);
            });
        } catch {
            // Audio context unavailable
        }
    }, []);

    const playLaserSFX = useCallback(() => {
        if (!soundEnabledRef.current || !audioCtxRef.current) return;
        try {
            const ctx = audioCtxRef.current;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(880, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.09);
            gain.gain.setValueAtTime(0.035, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.09);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.095);
        } catch {
            // Audio context unavailable
        }
    }, []);

    const playExplosionSFX = useCallback(() => {
        if (!soundEnabledRef.current || !audioCtxRef.current) return;
        try {
            const ctx = audioCtxRef.current;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(160, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(38, ctx.currentTime + 0.18);
            gain.gain.setValueAtTime(0.05, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.19);
        } catch {
            // Audio context unavailable
        }
    }, []);

    const playGameStartSFX = useCallback(() => {
        const ctx = ensureAudioCtx();
        if (!ctx || !soundEnabledRef.current) return;
        try {
            const notes = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99];
            notes.forEach((freq, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                const t = ctx.currentTime + i * 0.055;
                osc.type = i % 2 === 0 ? 'triangle' : 'sawtooth';
                osc.frequency.setValueAtTime(freq, t);
                gain.gain.setValueAtTime(0.045, t);
                gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(t);
                osc.stop(t + 0.3);
            });
        } catch {
            // Audio context unavailable
        }
    }, [ensureAudioCtx]);

    const toggleSound = useCallback(
        (forceState) => {
            ensureAudioCtx();
            setSoundEnabled((prev) => {
                const next = typeof forceState === 'boolean' ? forceState : !prev;
                soundEnabledRef.current = next;
                if (next) {
                    setTimeout(() => playSuccessSFX(), 10);
                    showToast('Procedural SFX Synthesizer: ON');
                } else {
                    showToast('Procedural SFX Synthesizer: MUTED');
                }
                return next;
            });
        },
        [ensureAudioCtx, playSuccessSFX, showToast]
    );

    const setTheme = useCallback(
        (nextTheme) => {
            if (!THEME_COLORS[nextTheme]) return;
            setThemeState(nextTheme);
            playClickSFX();
            showToast(`Theme switched: ${nextTheme.toUpperCase()}`);
        },
        [playClickSFX, showToast]
    );

    const setRoleMode = useCallback(
        (mode) => {
            if (!ROLE_MODES[mode]) return;
            setRoleModeState(mode);
            setThreeConfig((prev) => ({ ...prev, shape: ROLE_MODES[mode].defaultShape }));
            playClickSFX();
            showToast(`Persona switched: ${ROLE_MODES[mode].label}`);
        },
        [playClickSFX, showToast]
    );

    const triggerWebGLPulse = useCallback(() => {
        setThreeConfig((prev) => ({ ...prev, pulseCount: prev.pulseCount + 1 }));
        playSuccessSFX();
    }, [playSuccessSFX]);

    const grantXP = useCallback(
        (amount, badgeId, badgeTitle) => {
            setXp((prev) => prev + amount);
            if (badgeId) {
                setUnlockedBadges((prev) => {
                    if (prev.includes(badgeId)) return prev;
                    showToast(`ACHIEVEMENT UNLOCKED: ${badgeTitle} (+${amount} XP)`);
                    return [...prev, badgeId];
                });
            }
        },
        [showToast]
    );

    const scrollToSection = useCallback((selector) => {
        if (lenisRef.current) {
            lenisRef.current.scrollTo(selector);
        } else {
            const target = document.querySelector(selector);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        }
    }, []);

    return (
        <PortfolioContext.Provider
            value={{
                theme,
                setTheme,
                soundEnabled,
                toggleSound,
                playHoverSFX,
                playClickSFX,
                playSuccessSFX,
                playLaserSFX,
                playExplosionSFX,
                playGameStartSFX,
                roleMode,
                setRoleMode,
                pageView,
                setPageView,
                fxEnabled,
                setFxEnabled,
                comboCount,
                setComboCount,
                xp,
                unlockedBadges,
                grantXP,
                threeConfig,
                setThreeConfig,
                triggerWebGLPulse,
                matrixActive,
                setMatrixActive,
                activeProject,
                setActiveProject,
                highlightedSkill,
                setHighlightedSkill,
                toasts,
                showToast,
                preloaderDone,
                setPreloaderDone,
                lenisRef,
                scrollToSection,
            }}
        >
            {children}
        </PortfolioContext.Provider>
    );
}

export function usePortfolio() {
    const ctx = useContext(PortfolioContext);
    if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
    return ctx;
}
