import React, { useEffect, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

const VAYALHUB_ITEMS = [
    { id: 'v1', name: 'Heirloom Tomatoes (1 kg)', farm: 'Kaveri Vayal Farm', price: 45, stock: 18 },
    { id: 'v2', name: 'Wild Forest Honey (500 g)', farm: 'Kurinji Hills Apiary', price: 320, stock: 9 },
    { id: 'v3', name: 'Black Pepper & Spices (250 g)', farm: 'Kurinji Hills Apiary', price: 190, stock: 14 },
];

function VayalHubSimulator() {
    const [cart, setCart] = useState(['v1', 'v2']);
    const { playClickSFX } = usePortfolio();

    const toggleItem = (id) => {
        playClickSFX();
        setCart((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    };

    const selected = VAYALHUB_ITEMS.filter((item) => cart.includes(item.id));
    const farmGroups = selected.reduce((acc, item) => {
        if (!acc[item.farm]) acc[item.farm] = [];
        acc[item.farm].push(item);
        return acc;
    }, {});

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ color: 'var(--accent-primary)' }}>[VAYALHUB // MULTI-FARM SINGLE CART &amp; AUTO-SPLIT]</span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    CART: {selected.length} ITEM(S) &bull; SPLIT INTO {Object.keys(farmGroups).length} FARM ORDER(S)
                </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.55rem', marginBottom: '0.75rem' }}>
                {VAYALHUB_ITEMS.map((item) => {
                    const inCart = cart.includes(item.id);
                    return (
                        <button
                            key={item.id}
                            className={`lab-mini-btn ${inCart ? 'active' : ''}`}
                            style={{ textAlign: 'left', padding: '0.55rem 0.7rem' }}
                            onClick={() => toggleItem(item.id)}
                        >
                            <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.74rem' }}>{item.name}</div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.66rem' }}>
                                {item.farm} &bull; ₹{item.price} &bull; Stock: {item.stock}
                            </div>
                        </button>
                    );
                })}
            </div>

            <div style={{ padding: '0.65rem 0.8rem', borderRadius: 6, background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.4)', fontSize: '0.72rem', color: '#a7f3d0' }}>
                {Object.keys(farmGroups).length === 0
                    ? 'Select farm harvests above to preview VayalHub automatic per-farm order splitting.'
                    : Object.entries(farmGroups)
                          .map(([farm, items]) => `Order [${farm}]: ${items.map((i) => i.name).join(', ')} (Direct F2C • Tracked)`)
                          .join(' | ')}
            </div>
        </div>
    );
}

const RESUME_ROLES = {
    software: { label: 'Software Dev', score: 88, matched: ['React', 'Python', 'REST APIs'], missing: ['System Design', 'Unit Tests'] },
    gamedev: { label: 'Unity / C# Dev', score: 74, matched: ['OOP', 'Animation', 'C# Basics'], missing: ['Unity Profiler', 'Physics Math'] },
    fullstack: { label: 'Full-Stack Web', score: 91, matched: ['React', 'JavaScript', 'SQL'], missing: ['Docker CI'] },
};

function ResumeSimulator() {
    const [targetRole, setTargetRole] = useState('software');
    const data = RESUME_ROLES[targetRole];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span style={{ color: 'var(--accent-primary)' }}>[RESUME REVIEWER // ATS MATCH PREVIEW]</span>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                    {Object.entries(RESUME_ROLES).map(([key, item]) => (
                        <button
                            key={key}
                            className={`lab-mini-btn ${targetRole === key ? 'active' : ''}`}
                            onClick={() => setTargetRole(key)}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.04)', padding: '0.85rem', borderRadius: 8, border: '1px solid var(--surface-border)' }}>
                <div style={{ marginBottom: '0.45rem' }}>
                    READINESS SCORE: <strong style={{ color: 'var(--accent-primary)' }}>{data.score} / 100</strong>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#86efac', marginBottom: '0.3rem' }}>
                    Matched: {data.matched.join(' • ')}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#fde68a' }}>
                    Suggested Additions: {data.missing.join(' • ')}
                </div>
            </div>
        </div>
    );
}

const SAMPLE_JOBS = [
    { id: 1, title: 'Junior Software Developer', type: 'Software', stack: 'React • Python • DSA' },
    { id: 2, title: 'Unity Gameplay Intern', type: 'Game Dev', stack: 'Unity • C# • Animation' },
    { id: 3, title: 'Full-Stack Web Engineer', type: 'Software', stack: 'JS • APIs • SQL' },
];

function JobPortalSimulator() {
    const [appliedIds, setAppliedIds] = useState([]);
    const { playSuccessSFX } = usePortfolio();

    const applyJob = (id) => {
        if (appliedIds.includes(id)) return;
        playSuccessSFX();
        setAppliedIds((prev) => [...prev, id]);
    };

    return (
        <div>
            <div style={{ color: 'var(--accent-primary)', marginBottom: '0.75rem' }}>
                [JOBPORTAL // INTERACTIVE LISTINGS &amp; APPLY FLOW]
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {SAMPLE_JOBS.map((job) => {
                    const applied = appliedIds.includes(job.id);
                    return (
                        <div
                            key={job.id}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '0.6rem 0.85rem',
                                borderRadius: 8,
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid var(--surface-border)',
                                gap: '0.8rem',
                            }}
                        >
                            <div>
                                <div style={{ color: '#fff', fontSize: '0.8rem', fontWeight: 700 }}>{job.title}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                                    {job.type} &bull; {job.stack}
                                </div>
                            </div>
                            <button
                                className={`lab-mini-btn ${applied ? 'active' : ''}`}
                                onClick={() => applyJob(job.id)}
                            >
                                {applied ? 'APPLIED ✓' : 'QUICK APPLY'}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default function ProjectModal() {
    const { activeProject, setActiveProject, playClickSFX, scrollToSection } = usePortfolio();

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape' && activeProject) {
                playClickSFX();
                setActiveProject(null);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [activeProject, playClickSFX, setActiveProject]);

    if (!activeProject) return null;

    const closeModal = () => {
        playClickSFX();
        setActiveProject(null);
    };

    return (
        <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
            <div className="modal-backdrop" onClick={closeModal} />
            <div className="modal-window">
                <button className="modal-close-btn" onClick={closeModal} aria-label="Close Project Modal">
                    &times;
                </button>
                <div className="modal-header">
                    <div className="modal-tag">{activeProject.badge}</div>
                    <h2 className="modal-title" id="modalTitle">
                        {activeProject.title}
                    </h2>
                </div>
                <div className="modal-body">
                    <div className="modal-simulation-box">
                        {activeProject.simType === 'vayalhub' && <VayalHubSimulator />}
                        {activeProject.simType === 'resume' && <ResumeSimulator />}
                        {activeProject.simType === 'jobportal' && <JobPortalSimulator />}
                    </div>

                    <div className="modal-details-grid">
                        <div className="modal-col">
                            <h4>OVERVIEW &amp; ARCHITECTURE</h4>
                            <p>{activeProject.description}</p>
                            <div className="modal-metrics-box">
                                {activeProject.metrics.map((m) => (
                                    <div key={m.label} className="modal-metric-card">
                                        <div className="metric-val">{m.val}</div>
                                        <div className="metric-lbl">{m.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="modal-col">
                            <h4>TECHNOLOGY STACK</h4>
                            <div className="modal-tags">
                                {activeProject.tags.map((t) => (
                                    <span key={t} className="tech-pill" style={{ fontSize: '0.7rem', padding: '0.3rem 0.8rem' }}>
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <h4>KEY FEATURES</h4>
                            <ul className="modal-features-list">
                                {activeProject.features.map((f) => (
                                    <li key={f}>{f}</li>
                                ))}
                            </ul>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                {activeProject.siteUrl && (
                                    <a
                                        href={activeProject.siteUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary"
                                    >
                                        VISIT LIVE SITE &rarr;
                                    </a>
                                )}
                                <button
                                    className="btn btn-outline"
                                    onClick={() => {
                                        closeModal();
                                        scrollToSection('#contact');
                                    }}
                                >
                                    DISCUSS PROJECT
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
