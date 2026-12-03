import React, { useRef } from 'react';

export default function TiltCard({ children, className = '', onClick }) {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (window.innerWidth <= 768 || !cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.018, 1.018, 1.018)`;
        cardRef.current.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`);
        cardRef.current.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`);
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;
        cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    };

    return (
        <div
            ref={cardRef}
            className={`tilt-card ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
        >
            <div className="card-glare" />
            {children}
        </div>
    );
}
