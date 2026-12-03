import React from 'react';
import { CERTIFICATES } from '../data/portfolioData';
import ScrambleText from './ScrambleText';
import TiltCard from './TiltCard';

export default function CertificatesSection() {
    return (
        <section className="certificates" id="certificate">
            <div className="container">
                <div className="section-header">
                    <div className="section-subtitle-tag">[VERIFIED MILESTONES]</div>
                    <h2 className="section-title">
                        <ScrambleText text="CREDENTIALS & HONORS" />
                    </h2>
                    <p className="section-desc">
                        Accreditations, hands-on systems builds, and competitive hackathon milestones.
                    </p>
                </div>

                <div className="cert-grid">
                    {CERTIFICATES.map((cert) => (
                        <TiltCard key={cert.title} className="cert-card">
                            <div className="cert-icon-badge">{cert.icon}</div>
                            <div className="cert-meta">{cert.meta}</div>
                            <h3>{cert.title}</h3>
                            <p className="cert-detail">{cert.detail}</p>
                            <div className="cert-tag-row">
                                {cert.tags.map((tag) => (
                                    <span key={tag} className="cert-tag">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </TiltCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
