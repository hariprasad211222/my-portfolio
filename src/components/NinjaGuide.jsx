import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const TOUR_STEPS = [
    {
        id: 'home',
        target: '#home',
        title: '01 // HERO & PILOT STAGE',
        speech: "Yo! I'm Kage, Hari's Ninja Minion! Click the orbs on the Pilot Stage to blast drones, or switch classes above!",
    },
    {
        id: 'engine-lab',
        target: '#engine-lab',
        title: '02 // SOFTWARE & GAME LAB',
        speech: 'Welcome to the Dojo Lab! Test the Anime 24/60 FPS rig, play NeuroStrike Arcade, fling physics bodies, or run A*!',
    },
    {
        id: 'projects',
        target: '#projects',
        title: '03 // SELECTED PROJECTS',
        speech: "Here are Hari's 3 builds: VayalHub, Resume Reviewer, and JobPortal! Open any dossier to test its interactive simulator.",
    },
    {
        id: 'about',
        target: '#about',
        title: '04 // THE ARCHITECT',
        speech: "Meet Hari! Click his portrait on the left to toggle Overdrive — he's currently leveling up in DSA, Unity, and C#!",
    },
    {
        id: 'skills',
        target: '#skills',
        title: '05 // TECHNICAL ARSENAL',
        speech: 'Check out his web/AI stack plus his active learning quest in DSA, Unity, and C#! Click any bar to highlight matching projects.',
    },
    {
        id: 'certificate',
        target: '#certificate',
        title: '06 // BUILDS & QUESTS',
        speech: 'A snapshot of VayalHub, Resume Reviewer, JobPortal, and his ongoing DSA, Unity & C# training track!',
    },
    {
        id: 'terminal',
        target: '#terminal-section',
        title: '07 // CYBER CLI TERMINAL',
        speech: "Shinobi hacker terminal! Try 'neofetch', 'play', 'theme cyan', or 'matrix' for fullscreen digital rain!",
    },
    {
        id: 'contact',
        target: '#contact',
        title: '08 // INITIATE TRANSMISSION',
        speech: 'Tour complete! Want to build a game, app, or AI system with Hari? Send a transmission right here!',
    },
];

export default function NinjaGuide() {
    const { scrollToSection, playClickSFX, playSuccessSFX, grantXP } = usePortfolio();
    const [stepIdx, setStepIdx] = useState(0);
    const [minimized, setMinimized] = useState(true);
    const [autoPlay, setAutoPlay] = useState(false);
    const [poofKey, setPoofKey] = useState(0);
    const ninjaRef = useRef(null);
    const bubbleRef = useRef(null);

    const goToStep = useCallback(
        (nextIndex, shouldScroll = true) => {
            const clamped = ((nextIndex % TOUR_STEPS.length) + TOUR_STEPS.length) % TOUR_STEPS.length;
            setStepIdx(clamped);
            setPoofKey((k) => k + 1);
            playClickSFX();

            if (shouldScroll) {
                scrollToSection(TOUR_STEPS[clamped].target);
            }

            if (clamped === TOUR_STEPS.length - 1) {
                playSuccessSFX();
                grantXP(50, 'SHINOBI_TOUR', 'NINJA GUIDED TOUR');
            }

            if (ninjaRef.current) {
                gsap.fromTo(
                    ninjaRef.current,
                    { y: 0, scale: 0.85, rotate: -10 },
                    { y: -14, scale: 1.08, rotate: 6, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }
                );
            }
            if (bubbleRef.current) {
                gsap.fromTo(
                    bubbleRef.current,
                    { y: 8, opacity: 0.4 },
                    { y: 0, opacity: 1, duration: 0.3, ease: 'expo.out' }
                );
            }
        },
        [grantXP, playClickSFX, playSuccessSFX, scrollToSection]
    );

    useEffect(() => {
        if (!autoPlay || minimized) return undefined;
        const timer = window.setInterval(() => {
            setStepIdx((prev) => {
                const next = prev + 1;
                if (next >= TOUR_STEPS.length) {
                    setAutoPlay(false);
                    return prev;
                }
                scrollToSection(TOUR_STEPS[next].target);
                setPoofKey((k) => k + 1);
                if (next === TOUR_STEPS.length - 1) {
                    grantXP(50, 'SHINOBI_TOUR', 'NINJA GUIDED TOUR');
                }
                return next;
            });
        }, 4200);
        return () => clearInterval(timer);
    }, [autoPlay, grantXP, minimized, scrollToSection]);

    const current = TOUR_STEPS[stepIdx];

    if (minimized) {
        return (
            <button
                className="ninja-summon-pill"
                onClick={() => {
                    playClickSFX();
                    setMinimized(false);
                }}
                title="Click Kage for a guided tour!"
                data-cursor="GUIDE"
            >
                <svg viewBox="0 0 110 110" width="28" height="28" aria-hidden="true">
                    <circle cx="55" cy="52" r="36" fill="#0b1120" stroke="#e2e8f0" strokeWidth="4" />
                    <rect x="20" y="34" width="70" height="12" rx="4" fill="var(--accent-primary)" />
                    <rect x="30" y="48" width="50" height="18" rx="8" fill="#020617" />
                    <circle className="ninja-eye" cx="44" cy="57" r="4.5" fill="#ffffff" />
                    <circle className="ninja-eye" cx="66" cy="57" r="4.5" fill="#ffffff" />
                </svg>
                <span>KAGE TOUR ({stepIdx + 1}/{TOUR_STEPS.length})</span>
            </button>
        );
    }

    return (
        <aside className="ninja-guide-dock" aria-label="Ninja Minion Portfolio Guide">
            <div className="ninja-speech-bubble" ref={bubbleRef}>
                <div className="ninja-bubble-header">
                    <span className="ninja-step-tag">{current.title}</span>
                    <div className="ninja-bubble-actions">
                        <button
                            className={`ninja-icon-btn ${autoPlay ? 'active' : ''}`}
                            onClick={() => {
                                playClickSFX();
                                setAutoPlay((v) => !v);
                            }}
                            title={autoPlay ? 'Pause Auto-Tour' : 'Start Auto-Tour'}
                            aria-label={autoPlay ? 'Pause Auto-Tour' : 'Start Auto-Tour'}
                        >
                            {autoPlay ? <Pause size={12} /> : <Play size={12} />}
                        </button>
                        <button
                            className="ninja-icon-btn"
                            onClick={() => {
                                playClickSFX();
                                setAutoPlay(false);
                                setMinimized(true);
                            }}
                            title="Minimize Guide"
                            aria-label="Minimize Ninja Guide"
                        >
                            <X size={12} />
                        </button>
                    </div>
                </div>

                <p className="ninja-speech-text">{current.speech}</p>

                <div className="ninja-tour-footer">
                    <div className="ninja-dots">
                        {TOUR_STEPS.map((st, idx) => (
                            <button
                                key={st.id}
                                className={`ninja-dot ${idx === stepIdx ? 'active' : ''}`}
                                onClick={() => {
                                    setAutoPlay(false);
                                    goToStep(idx);
                                }}
                                aria-label={`Jump to ${st.title}`}
                                title={st.title}
                            />
                        ))}
                    </div>

                    <div className="ninja-nav-btns">
                        <button
                            className="ninja-nav-btn"
                            onClick={() => {
                                setAutoPlay(false);
                                goToStep(stepIdx - 1);
                            }}
                            aria-label="Previous section"
                        >
                            <ChevronLeft size={14} />
                        </button>
                        <button
                            className="ninja-nav-btn primary"
                            onClick={() => {
                                setAutoPlay(false);
                                goToStep(stepIdx + 1);
                            }}
                        >
                            <span>{stepIdx === TOUR_STEPS.length - 1 ? 'RESTART' : 'NEXT'}</span>
                            <ChevronRight size={14} />
                        </button>
                    </div>
                </div>
            </div>

            <div
                className="ninja-minion-wrap"
                ref={ninjaRef}
                onClick={() => {
                    setAutoPlay(false);
                    goToStep(stepIdx + 1);
                }}
                title="Click Kage to jump to the next section!"
                data-cursor="NEXT"
            >
                {poofKey > 0 && <div key={poofKey} className="ninja-smoke-poof" aria-hidden="true" />}
                <svg viewBox="0 0 110 110" className="ninja-minion-svg" aria-hidden="true">
                    {/* Katana Hilt behind back */}
                    <line x1="78" y1="22" x2="36" y2="74" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
                    <rect x="73" y="16" width="12" height="5" rx="2" transform="rotate(38 79 18)" fill="var(--accent-primary)" />

                    {/* Flowing Headband Tails */}
                    <path
                        className="ninja-scarf-tail"
                        d="M 24 44 Q 6 38 4 50 Q 14 54 25 50 Z"
                        fill="var(--accent-primary)"
                    />
                    <path
                        className="ninja-scarf-tail"
                        d="M 24 48 Q 8 54 10 64 Q 18 62 26 53 Z"
                        fill="var(--accent-primary)"
                        opacity="0.75"
                    />

                    {/* Chibi Ninja Body */}
                    <rect x="34" y="64" width="42" height="30" rx="13" fill="#0f172a" stroke="var(--accent-primary)" strokeWidth="2.2" />
                    <circle cx="55" cy="79" r="4.5" fill="var(--accent-secondary)" />

                    {/* Ninja Hooded Head */}
                    <circle cx="55" cy="46" r="24" fill="#0b1120" stroke="#e2e8f0" strokeWidth="2.2" />
                    {/* Headband */}
                    <rect x="30" y="34" width="50" height="8" rx="3" fill="var(--accent-primary)" />
                    <rect x="48" y="35" width="14" height="6" rx="2" fill="#e2e8f0" />

                    {/* Eye Opening & Expressive Blinking Eyes */}
                    <rect x="37" y="44" width="36" height="12" rx="6" fill="#020617" />
                    <circle className="ninja-eye" cx="47" cy="50" r="3.5" fill="#ffffff" />
                    <circle className="ninja-eye" cx="63" cy="50" r="3.5" fill="#ffffff" />
                    <circle cx="48" cy="49" r="1.4" fill="var(--accent-secondary)" />
                    <circle cx="64" cy="49" r="1.4" fill="var(--accent-secondary)" />
                </svg>
                <span className="ninja-nameplate">
                    <Sparkles size={10} /> KAGE
                </span>
            </div>
        </aside>
    );
}
