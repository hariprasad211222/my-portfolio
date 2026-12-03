import React, { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export default function CustomCursor() {
    const { playHoverSFX, pageView } = usePortfolio();
    const dotRef = useRef(null);
    const ringRef = useRef(null);
    const [badgeText, setBadgeText] = useState('');
    const [hovered, setHovered] = useState(false);
    const [clicked, setClicked] = useState(false);

    useEffect(() => {
        setBadgeText('');
        setHovered(false);
    }, [pageView]);

    useEffect(() => {
        if (window.matchMedia('(pointer: coarse)').matches) return;

        let mouseX = -100;
        let mouseY = -100;
        let ringX = -100;
        let ringY = -100;
        let rafId = 0;

        const onMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (dotRef.current) {
                dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
            }

            const target = e.target;
            if (target && target.closest) {
                const cursorTarget = target.closest('[data-cursor]');
                const interactive = target.closest('a, button, input, textarea, select, [role="button"]');
                if (cursorTarget) {
                    setBadgeText(cursorTarget.getAttribute('data-cursor') || '');
                    setHovered(true);
                } else {
                    setBadgeText('');
                    setHovered(Boolean(interactive));
                }
            }
        };

        const onOver = (e) => {
            if (e.target?.closest?.('a, button, [role="button"]')) {
                playHoverSFX();
            }
        };

        const onDown = () => setClicked(true);
        const onUp = () => setClicked(false);

        const render = () => {
            ringX += (mouseX - ringX) * 0.18;
            ringY += (mouseY - ringY) * 0.18;
            if (ringRef.current) {
                ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
            }
            rafId = requestAnimationFrame(render);
        };

        window.addEventListener('mousemove', onMove);
        document.addEventListener('mouseover', onOver);
        window.addEventListener('mousedown', onDown);
        window.addEventListener('mouseup', onUp);
        rafId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseover', onOver);
            window.removeEventListener('mousedown', onDown);
            window.removeEventListener('mouseup', onUp);
        };
    }, [playHoverSFX]);

    const ringClass = [
        'cursor-ring',
        hovered ? 'hovered' : '',
        clicked ? 'active-click' : '',
        badgeText ? 'badge-mode' : '',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <>
            <div ref={dotRef} className="cursor-dot" />
            <div ref={ringRef} className={ringClass}>
                <span className="cursor-label">{badgeText}</span>
            </div>
        </>
    );
}
