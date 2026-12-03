import React, { useRef } from 'react';
import gsap from 'gsap';

export default function Magnetic({ children, strength = 25, className = '' }) {
    const ref = useRef(null);

    const handleMouseMove = (e) => {
        if (window.innerWidth <= 768 || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * (strength / 100);
        const y = (e.clientY - rect.top - rect.height / 2) * (strength / 100);
        gsap.to(ref.current, { x, y, duration: 0.3, ease: 'power2.out' });
    };

    const handleMouseLeave = () => {
        if (!ref.current) return;
        gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' });
    };

    return (
        <div
            ref={ref}
            className={`magnetic ${className}`}
            style={{ display: 'inline-flex' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {children}
        </div>
    );
}
