import React, { useCallback, useState } from 'react';
import { Atom, Compass, Gamepad2, Sparkles } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import ScrambleText from './ScrambleText';
import ArcadeArena from './lab/ArcadeArena';
import PhysicsSandbox from './lab/PhysicsSandbox';
import PathfindingLab from './lab/PathfindingLab';
import AnimeMotionLab from './lab/AnimeMotionLab';

const TABS = [
    { id: 'anime', label: 'ANIME & MOTION STUDIO', icon: Sparkles },
    { id: 'arcade', label: 'NEUROSTRIKE ARCADE', icon: Gamepad2 },
    { id: 'physics', label: '2D PHYSICS & RAYCAST', icon: Atom },
    { id: 'pathfinding', label: 'A* PATHFINDING LAB', icon: Compass },
];

export default function GameEngineLab() {
    const { playClickSFX } = usePortfolio();
    const [activeTab, setActiveTab] = useState('anime');
    const [telemetry, setTelemetry] = useState({ fps: 60, entities: 50, extra: 'READY' });

    const handleTelemetry = useCallback((next) => {
        setTelemetry(next);
    }, []);

    return (
        <section className="engine-lab-section" id="engine-lab">
            <div className="container">
                <div className="section-header">
                    <div className="section-subtitle-tag">[INTERACTIVE PLAYGROUND]</div>
                    <h2 className="section-title">
                        <ScrambleText text="SOFTWARE & GAME ENGINE LAB" />
                    </h2>
                    <p className="section-desc">
                        Don&apos;t just read specs — test the systems live. Play a 60 FPS Canvas arena shooter, fling 2D rigidbodies with real-time raycasting, or benchmark A* vs BFS pathfinding.
                    </p>
                </div>

                <div className="engine-lab-shell">
                    <div className="lab-topbar">
                        <div className="lab-tabs" role="tablist">
                            {TABS.map((tab) => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        role="tab"
                                        aria-selected={activeTab === tab.id}
                                        className={`lab-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                                        onClick={() => {
                                            playClickSFX();
                                            setActiveTab(tab.id);
                                        }}
                                    >
                                        <Icon size={14} />
                                        <span>{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="lab-telemetry-strip">
                            <span>
                                FPS: <strong>{telemetry.fps}</strong>
                            </span>
                            <span>
                                ENTITIES: <strong>{telemetry.entities}</strong>
                            </span>
                            <span>
                                <strong>{telemetry.extra}</strong>
                            </span>
                        </div>
                    </div>

                    {activeTab === 'anime' && <AnimeMotionLab onTelemetry={handleTelemetry} />}
                    {activeTab === 'arcade' && <ArcadeArena onTelemetry={handleTelemetry} />}
                    {activeTab === 'physics' && <PhysicsSandbox onTelemetry={handleTelemetry} />}
                    {activeTab === 'pathfinding' && <PathfindingLab onTelemetry={handleTelemetry} />}
                </div>
            </div>
        </section>
    );
}
