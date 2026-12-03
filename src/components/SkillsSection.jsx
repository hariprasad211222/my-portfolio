import React, { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { SKILL_GROUPS, TECH_PILLS } from '../data/portfolioData';
import ScrambleText from './ScrambleText';
import TiltCard from './TiltCard';
import Magnetic from './Magnetic';

export default function SkillsSection() {
    const { highlightedSkill, setHighlightedSkill, scrollToSection, playClickSFX, showToast } = usePortfolio();
    const [inView, setInView] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setInView(true);
            },
            { threshold: 0.18 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const handleSkillClick = (skill) => {
        playClickSFX();
        setHighlightedSkill({ label: skill.tag, projectIds: skill.projectIds });
        showToast(`Highlighting projects built with ${skill.tag}`);
        scrollToSection('#projects');
    };

    return (
        <section className="skills-section" id="skills" ref={sectionRef}>
            <div className="container">
                <div className="section-header">
                    <div className="section-subtitle-tag">[CORE PROFICIENCY]</div>
                    <h2 className="section-title">
                        <ScrambleText text="TECHNICAL ARSENAL" />
                    </h2>
                    <p className="section-desc">
                        Foundational basics across the web/AI stack I used to build my projects, plus my active learning quest in DSA, Unity, and C#. Click any skill to filter matching projects.
                    </p>
                </div>

                <div className="skills-category-grid">
                    {SKILL_GROUPS.map((group) => (
                        <TiltCard key={group.id} className="skill-group-card">
                            <div className="group-header">
                                <span className="group-icon">{group.icon}</span>
                                <h3>{group.title}</h3>
                            </div>
                            <div className="skill-meter-list">
                                {group.skills.map((skill) => {
                                    const selected = highlightedSkill?.label === skill.tag;
                                    return (
                                        <div
                                            key={skill.name}
                                            className={`skill-meter-item ${selected ? 'selected' : ''}`}
                                            onClick={() => handleSkillClick(skill)}
                                            role="button"
                                            tabIndex={0}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') handleSkillClick(skill);
                                            }}
                                            data-cursor="FILTER"
                                        >
                                            <div className="skill-info">
                                                <span className="skill-name">
                                                    {skill.name}
                                                    {skill.learning && (
                                                        <span
                                                            style={{
                                                                marginLeft: '0.5rem',
                                                                fontSize: '0.6rem',
                                                                padding: '0.12rem 0.45rem',
                                                                borderRadius: '10px',
                                                                border: '1px solid var(--accent-primary)',
                                                                color: 'var(--accent-primary)',
                                                            }}
                                                        >
                                                            LEARNING
                                                        </span>
                                                    )}
                                                </span>
                                                <span className="skill-pct">{skill.stage || 'BASICS'}</span>
                                            </div>
                                            <div className="skill-bar">
                                                <div
                                                    className="skill-fill"
                                                    style={{ width: inView ? `${skill.pct}%` : '0%' }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </TiltCard>
                    ))}
                </div>

                <div className="tech-cloud-wrap">
                    {TECH_PILLS.map((pill) => (
                        <Magnetic key={pill} strength={15}>
                            <button
                                className={`tech-pill ${highlightedSkill?.label === pill ? 'active' : ''}`}
                                onClick={() => {
                                    playClickSFX();
                                    showToast(`Stack capability verified: ${pill}`);
                                }}
                            >
                                {pill}
                            </button>
                        </Magnetic>
                    ))}
                </div>
            </div>
        </section>
    );
}
