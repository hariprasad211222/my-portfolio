import React, { useEffect, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

const STATUS_MESSAGES = [
    'CALIBRATING KERNEL MATRIX...',
    'SYNCHRONIZING PROCEDURAL SHADERS...',
    'COMPOSITING WEBGL FIELD...',
    'BOOTING GAME ENGINE LAB...',
    'ONLINE // HARI.DEV READY',
];

export default function Preloader() {
    const { preloaderDone, setPreloaderDone } = usePortfolio();
    const [progress, setProgress] = useState(0);
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        let current = 0;
        const timer = setInterval(() => {
            current += Math.floor(Math.random() * 10) + 4;
            if (current >= 100) {
                current = 100;
                setProgress(100);
                clearInterval(timer);
                setTimeout(() => {
                    setPreloaderDone(true);
                    setTimeout(() => setHidden(true), 950);
                }, 280);
            } else {
                setProgress(current);
            }
        }, 28);
        return () => clearInterval(timer);
    }, [setPreloaderDone]);

    if (hidden) return null;

    const msgIdx = progress >= 100 ? 4 : Math.min(Math.floor((progress / 100) * 4), 3);

    return (
        <div className={`preloader ${preloaderDone ? 'completed' : ''}`} aria-hidden={preloaderDone}>
            <div className="preloader-shutter preloader-shutter-top" />
            <div className="preloader-shutter preloader-shutter-bottom" />
            <div className="preloader-content">
                <div className="preloader-brand">
                    <span className="brand-code">[SYS_INIT]</span>
                    <span className="brand-name">HARI.DEV</span>
                </div>
                <div className="preloader-counter-wrap">
                    <span className="preloader-counter">{progress < 10 ? `0${progress}` : progress}</span>
                    <span className="counter-percent">%</span>
                </div>
                <div className="preloader-bar-outer">
                    <div className="preloader-bar-inner" style={{ width: `${progress}%` }} />
                </div>
                <div className="preloader-status">{STATUS_MESSAGES[msgIdx]}</div>
            </div>
        </div>
    );
}
