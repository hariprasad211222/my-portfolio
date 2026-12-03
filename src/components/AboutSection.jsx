import React, { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { PHILOSOPHY_CARDS } from '../data/portfolioData';
import ScrambleText from './ScrambleText';
import TiltCard from './TiltCard';
import profileImg from '../assets/profile.jpg';

export default function AboutSection() {
    const { playClickSFX, showToast } = usePortfolio();
    const [overdrive, setOverdrive] = useState(false);

    const toggleOverdrive = () => {
        playClickSFX();
        setOverdrive((prev) => {
            const next = !prev;
            showToast(next ? 'Hologram Core: OVERDRIVE MODE' : 'Hologram Core: NOMINAL');
            return next;
        });
    };

    return (
        <section className="about" id="about">
            <div className="container">
                <div className="about-grid">
                    <div className="about-visual">
                        <TiltCard className="about-avatar-card">
                            <div className="avatar-interactive-wireframe">
                                <div
                                    className={`cyber-avatar-hologram ${overdrive ? 'overdrive' : ''}`}
                                    onClick={toggleOverdrive}
                                    title="Click to toggle Hologram Overdrive"
                                    data-cursor="BOOST"
                                >
                                    <div className="hologram-circle-1" />
                                    <div className="hologram-circle-2" />
                                    <div className="avatar-photo-frame">
                                        <img src={profileImg} alt="Hari profile portrait" className="avatar-photo" />
                                    </div>
                                    <div className="hologram-scanline" />
                                </div>
                                <div className="avatar-meta-footer">
                                    <div className="meta-row">
                                        <span className="meta-label">IDENTITY:</span>
                                        <span className="meta-value">HARI // DEV</span>
                                    </div>
                                    <div className="meta-row">
                                        <span className="meta-label">PROJECTS:</span>
                                        <span className="meta-value">VayalHub, Resume Reviewer, JobPortal</span>
                                    </div>
                                    <div className="meta-row">
                                        <span className="meta-label">LEARNING:</span>
                                        <span className="meta-value color-accent">
                                            {overdrive ? 'OVERDRIVE // DSA • UNITY • C#' : 'DSA • UNITY • C#'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </TiltCard>
                    </div>

                    <div className="about-narrative">
                        <div className="section-subtitle-tag">[THE ARCHITECT]</div>
                        <h2 className="section-title">
                            <ScrambleText text="SOFTWARE & GAME ARCHITECT" />
                        </h2>
                        <p className="lead-text">
                            Hi, I&apos;m Hari Prasad — a B.Tech Computer Science and Business Systems (CSBS) student, aspiring entrepreneur, and someone who genuinely loves games and creative animation.
                        </p>
                        <p>
                            I&apos;m curious about how software works behind the scenes — from how systems are structured and connected to how complex issues are diagnosed and solved cleanly. Beyond writing code, my aim is to look at the bigger picture: understanding the real problem first, making thoughtful engineering decisions, and turning ideas into reliable, engaging products.
                        </p>
                        <p>
                            Combining a problem-first engineering mindset with a passion for interactive experiences and entrepreneurship, I&apos;m driven to build technology that works well, feels alive, and creates meaningful value for people.
                        </p>

                        <div className="philosophy-cards">
                            {PHILOSOPHY_CARDS.map((card) => (
                                <div key={card.num} className="philo-card">
                                    <span className="philo-num">{card.num}</span>
                                    <h4>{card.title}</h4>
                                    <p>{card.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
