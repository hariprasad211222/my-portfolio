import React from 'react';

export default function ProjectArtwork({ id }) {
    if (id === 'vayalhub') {
        return (
            <svg viewBox="0 0 400 240" className="project-svg-graphic">
                <pattern id="gridVH" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#gridVH)" />
                {/* Direct Farm -> Split Cart -> Household flow */}
                <rect x="38" y="70" width="88" height="92" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981" strokeWidth="1.5" />
                <text x="56" y="112" fill="#fff" fontFamily="JetBrains Mono" fontSize="10">FARMER</text>
                <text x="54" y="128" fill="#86efac" fontFamily="JetBrains Mono" fontSize="8">LIVE STOCK</text>

                <rect x="156" y="70" width="88" height="92" rx="8" fill="rgba(var(--accent-rgb),0.18)" stroke="var(--accent-primary)" strokeWidth="1.6" />
                <text x="167" y="112" fill="#fff" fontFamily="JetBrains Mono" fontSize="10">SPLIT CART</text>
                <text x="168" y="128" fill="rgba(255,255,255,0.75)" fontFamily="JetBrains Mono" fontSize="8">PER-FARM</text>

                <rect x="274" y="70" width="88" height="92" rx="8" fill="rgba(56,189,248,0.14)" stroke="var(--accent-secondary)" strokeWidth="1.5" />
                <text x="285" y="112" fill="#fff" fontFamily="JetBrains Mono" fontSize="10">HOUSEHOLD</text>
                <text x="287" y="128" fill="rgba(255,255,255,0.75)" fontFamily="JetBrains Mono" fontSize="8">0 BROKERS</text>

                <line x1="126" y1="116" x2="156" y2="116" stroke="var(--accent-primary)" strokeWidth="2" strokeDasharray="4,3" />
                <line x1="244" y1="116" x2="274" y2="116" stroke="var(--accent-secondary)" strokeWidth="2" strokeDasharray="4,3" />

                <text x="20" y="34" fill="var(--accent-primary)" fontFamily="JetBrains Mono" fontSize="11">
                    VAYALHUB // DIRECT F2C MARKETPLACE
                </text>
                <text x="20" y="216" fill="rgba(255,255,255,0.7)" fontFamily="JetBrains Mono" fontSize="10">
                    FRESH HARVESTS &bull; TRANSPARENT ORIGIN
                </text>
            </svg>
        );
    }

    if (id === 'resume-reviewer') {
        return (
            <svg viewBox="0 0 400 240" className="project-svg-graphic">
                <pattern id="gridRR" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#gridRR)" />
                <rect x="95" y="48" width="130" height="150" rx="8" fill="rgba(15,23,42,0.88)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
                <line x1="114" y1="74" x2="188" y2="74" stroke="var(--accent-primary)" strokeWidth="3" />
                <line x1="114" y1="96" x2="205" y2="96" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
                <line x1="114" y1="114" x2="195" y2="114" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                <line x1="114" y1="132" x2="180" y2="132" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                <line x1="114" y1="158" x2="170" y2="158" stroke="var(--accent-secondary)" strokeWidth="2.5" />
                <circle cx="285" cy="122" r="34" fill="rgba(var(--accent-rgb),0.16)" stroke="var(--accent-primary)" strokeWidth="2" />
                <text x="266" y="127" fill="#fff" fontFamily="JetBrains Mono" fontSize="14" fontWeight="700">92%</text>
                <text x="20" y="32" fill="var(--accent-primary)" fontFamily="JetBrains Mono" fontSize="11">
                    RESUME REVIEWER // ATS MATCH
                </text>
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 400 240" className="project-svg-graphic">
            <pattern id="gridJP" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#gridJP)" />
            <rect x="42" y="64" width="94" height="114" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.25)" />
            <rect x="153" y="64" width="94" height="114" rx="8" fill="rgba(var(--accent-rgb),0.18)" stroke="var(--accent-primary)" strokeWidth="1.6" />
            <rect x="264" y="64" width="94" height="114" rx="8" fill="rgba(255,255,255,0.05)" stroke="var(--accent-secondary)" />
            <text x="64" y="125" fill="#fff" fontFamily="JetBrains Mono" fontSize="10">SEARCH</text>
            <text x="176" y="125" fill="#fff" fontFamily="JetBrains Mono" fontSize="10">APPLY</text>
            <text x="285" y="125" fill="#fff" fontFamily="JetBrains Mono" fontSize="10">HIRED</text>
            <text x="20" y="34" fill="var(--accent-primary)" fontFamily="JetBrains Mono" fontSize="11">
                JOBPORTAL // RECRUITMENT FLOW
            </text>
        </svg>
    );
}
