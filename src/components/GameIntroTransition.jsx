import React, { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import profileImg from '../assets/profile.jpg';

const BOOT_STEPS = [
    'CALIBRATING GAME ENGINE CORE...',
    'MOUNTING PLAYER PROFILE // HARI...',
    'LOCKING SHADERS & 60FPS PHYSICS...',
    'ACCESS GRANTED // LAUNCHING WORLD',
];

const LOAD_DURATION_MS = 1750;
const HOLD_AT_100_MS = 320;
const DOOR_OPEN_MS = 750;

export default function GameIntroTransition({ onRevealBehind, onComplete }) {
    const { setThreeConfig } = usePortfolio();
    const [progress, setProgress] = useState(0);
    const [doorsOpen, setDoorsOpen] = useState(false);

    const onRevealRef = useRef(onRevealBehind);
    const onCompleteRef = useRef(onComplete);
    const setThreeRef = useRef(setThreeConfig);

    onRevealRef.current = onRevealBehind;
    onCompleteRef.current = onComplete;
    setThreeRef.current = setThreeConfig;

    useEffect(() => {
        setThreeRef.current((prev) => ({ ...prev, speed: 3.2, wireframe: true }));

        let rafId = 0;
        let holdTimer = 0;
        let finishTimer = 0;
        let cancelled = false;
        const startTime = performance.now();

        const tick = (now) => {
            if (cancelled) return;
            const elapsed = now - startTime;
            const t = Math.min(1, elapsed / LOAD_DURATION_MS);
            // Smooth ease-out-quad progression from 0 to 100
            const eased = 1 - Math.pow(1 - t, 2);
            const pct = Math.min(100, Math.round(eased * 100));
            setProgress(pct);

            if (t < 1) {
                rafId = requestAnimationFrame(tick);
            } else {
                setProgress(100);
                holdTimer = window.setTimeout(() => {
                    if (cancelled) return;
                    onRevealRef.current?.();
                    setDoorsOpen(true);
                    setThreeRef.current((prev) => ({ ...prev, speed: 1, wireframe: false }));
                    finishTimer = window.setTimeout(() => {
                        if (!cancelled) onCompleteRef.current?.();
                    }, DOOR_OPEN_MS);
                }, HOLD_AT_100_MS);
            }
        };

        rafId = requestAnimationFrame(tick);

        return () => {
            cancelled = true;
            cancelAnimationFrame(rafId);
            clearTimeout(holdTimer);
            clearTimeout(finishTimer);
        };
    }, []);

    const stepIdx = progress >= 100 ? 3 : Math.min(Math.floor((progress / 100) * 3), 2);

    return (
        <div className={`game-intro-overlay ${doorsOpen ? 'doors-open' : ''}`} role="status" aria-live="polite">
            <div className="game-door game-door-top">
                <div className="door-hazard-strip" />
            </div>
            <div className="game-door game-door-bottom">
                <div className="door-hazard-strip" />
            </div>

            <div className="game-hud-center">
                <div className="hud-corner tl" />
                <div className="hud-corner tr" />
                <div className="hud-corner bl" />
                <div className="hud-corner br" />

                <div className="game-reticle">
                    <div className="reticle-ring outer" />
                    <div className="reticle-ring inner" />
                    <img src={profileImg} alt="Hari" className="reticle-avatar" />
                </div>

                <div className="game-boot-tag">[ MISSION START // PLAYER DETECTED ]</div>
                <div className="game-player-name">HARI</div>
                <div className="game-player-class">CLASS: SOFTWARE ENGINEER &amp; GAME DEVELOPER</div>

                <div className="game-xp-bar-wrap">
                    <div className="game-xp-bar-fill" style={{ width: `${progress}%` }} />
                </div>

                <div className="game-boot-footer">
                    <span>{BOOT_STEPS[stepIdx]}</span>
                    <span>{progress}%</span>
                </div>
            </div>
        </div>
    );
}
