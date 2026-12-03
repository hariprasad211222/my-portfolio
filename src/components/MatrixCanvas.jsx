import React, { useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { THEME_COLORS } from '../data/portfolioData';

export default function MatrixCanvas() {
    const { matrixActive, setMatrixActive, theme } = usePortfolio();
    const canvasRef = useRef(null);

    useEffect(() => {
        if (!matrixActive) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const alphabet =
            'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=';
        const fontSize = 16;
        const columns = Math.floor(canvas.width / fontSize);
        const drops = Array.from({ length: columns }, () => 1);
        const rainColor = THEME_COLORS[theme]?.hex || '#e11d48';

        let rafId = 0;
        const render = () => {
            ctx.fillStyle = 'rgba(2, 4, 10, 0.06)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = rainColor;
            ctx.font = `${fontSize}px monospace`;

            for (let i = 0; i < drops.length; i++) {
                const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i] += 1;
            }
            rafId = requestAnimationFrame(render);
        };
        rafId = requestAnimationFrame(render);

        const onEsc = (e) => {
            if (e.key === 'Escape') setMatrixActive(false);
        };
        window.addEventListener('keydown', onEsc);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('keydown', onEsc);
        };
    }, [matrixActive, setMatrixActive, theme]);

    if (!matrixActive) return null;

    return (
        <>
            <canvas
                ref={canvasRef}
                className="matrix-canvas active"
                onClick={() => setMatrixActive(false)}
                aria-hidden="true"
            />
            <button className="matrix-exit-hint" onClick={() => setMatrixActive(false)}>
                EXIT MATRIX STREAM (ESC / CLICK)
            </button>
        </>
    );
}
