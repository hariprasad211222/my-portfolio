import React, { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PROJECTS_DATA } from '../data/portfolioData';
import ScrambleText from './ScrambleText';
import TiltCard from './TiltCard';
import Magnetic from './Magnetic';
import ProjectArtwork from './ProjectArtwork';

const FILTERS = [
    { id: 'all', label: 'ALL' },
    { id: 'software', label: 'SOFTWARE' },
    { id: 'ai', label: 'AI & TOOLS' },
    { id: 'web', label: 'FULL STACK WEB' },
];

export default function ProjectsSection() {
    const { setActiveProject, highlightedSkill, setHighlightedSkill, playClickSFX, playSuccessSFX, grantXP } = usePortfolio();
    const [filter, setFilter] = useState('all');

    const handleCardPrimary = (project) => {
        if (project.siteUrl) {
            playSuccessSFX();
            grantXP(35, 'ARCHITECT', 'PROJECT EXPLORER');
            window.open(project.siteUrl, '_blank', 'noopener,noreferrer');
        } else {
            playSuccessSFX();
            setActiveProject(project);
            grantXP(35, 'ARCHITECT', 'SYSTEM INSPECTOR');
        }
    };

    const counts = useMemo(() => {
        const map = { all: PROJECTS_DATA.length };
        FILTERS.slice(1).forEach((f) => {
            map[f.id] = PROJECTS_DATA.filter((p) => p.categories.includes(f.id)).length;
        });
        return map;
    }, []);

    const visibleProjects = useMemo(() => {
        if (filter === 'all') return PROJECTS_DATA;
        return PROJECTS_DATA.filter((p) => p.categories.includes(filter));
    }, [filter]);

    return (
        <section className="projects" id="projects">
            <div className="container">
                <div className="section-header">
                    <div className="section-subtitle-tag">[FEATURED CREATIONS]</div>
                    <h2 className="section-title">
                        <ScrambleText text="SELECTED PROJECTS" />
                    </h2>
                    <p className="section-desc">
                        Interactive software architectures, real-time game engines, shaders, and machine learning pipelines. Open any dossier to run its live simulation.
                    </p>
                </div>

                <div className="project-filters">
                    {FILTERS.map((f) => (
                        <button
                            key={f.id}
                            className={`filter-btn ${filter === f.id ? 'active' : ''}`}
                            onClick={() => {
                                playClickSFX();
                                setFilter(f.id);
                            }}
                        >
                            {f.label} [0{counts[f.id]}]
                        </button>
                    ))}

                    {highlightedSkill && (
                        <button
                            className="filter-btn active"
                            onClick={() => setHighlightedSkill(null)}
                            title="Clear Skill Highlight"
                        >
                            FILTERED BY: {highlightedSkill.label.toUpperCase()} &times;
                        </button>
                    )}
                </div>

                <div className="projects-grid">
                    {visibleProjects.map((project) => {
                        const isHighlighted =
                            highlightedSkill && highlightedSkill.projectIds.includes(project.id);
                        return (
                            <TiltCard
                                key={project.id}
                                className={`project-card ${isHighlighted ? 'highlighted-skill' : ''}`}
                            >
                                <div
                                    className="project-media"
                                    onClick={() => handleCardPrimary(project)}
                                    style={{ cursor: 'pointer' }}
                                    data-cursor={project.siteUrl ? 'OPEN SITE' : 'SIMULATE'}
                                >
                                    <div className="project-interactive-canvas-box">
                                        <ProjectArtwork id={project.id} />
                                    </div>
                                    <div className="project-badge-float">{project.badge}</div>
                                </div>

                                <div className="project-info">
                                    <div className="project-meta-row">
                                        <span className="project-num">{project.num}</span>
                                        <span className="project-stat-pill">{project.statPill}</span>
                                    </div>
                                    <h3
                                        className="project-title project-title-link"
                                        onClick={() => handleCardPrimary(project)}
                                        data-cursor={project.siteUrl ? 'OPEN SITE' : 'SIMULATE'}
                                    >
                                        {project.title}
                                    </h3>
                                    <p className="project-summary">{project.summary}</p>
                                    <div className="tech-stack">
                                        {project.tags.map((tag) => (
                                            <span key={tag}>{tag}</span>
                                        ))}
                                    </div>
                                    <div className={`project-footer-actions ${project.siteUrl ? 'two-col' : ''}`}>
                                        {project.siteUrl && (
                                            <a
                                                href={project.siteUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn-project-view primary-link"
                                                data-cursor="VISIT"
                                                onClick={() => {
                                                    playSuccessSFX();
                                                    grantXP(35, 'ARCHITECT', 'PROJECT EXPLORER');
                                                }}
                                            >
                                                <span>VISIT SITE</span>
                                                <ExternalLink size={13} />
                                            </a>
                                        )}
                                        <Magnetic strength={16}>
                                            <button
                                                className="btn-project-view"
                                                data-cursor="SIMULATE"
                                                onClick={() => {
                                                    playSuccessSFX();
                                                    setActiveProject(project);
                                                    grantXP(35, 'ARCHITECT', 'SYSTEM INSPECTOR');
                                                }}
                                            >
                                                <span>{project.siteUrl ? 'SIMULATOR' : 'OPEN INTERACTIVE DEMO'}</span>
                                            </button>
                                        </Magnetic>
                                    </div>
                                </div>
                            </TiltCard>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
