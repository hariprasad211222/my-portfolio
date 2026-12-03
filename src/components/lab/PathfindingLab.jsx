import React, { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

const ROWS = 14;
const COLS = 24;

function keyOf(r, c) {
    return `${r},${c}`;
}

export default function PathfindingLab({ onTelemetry }) {
    const { playClickSFX, playSuccessSFX } = usePortfolio();
    const [start, setStart] = useState({ r: 7, c: 3 });
    const [goal, setGoal] = useState({ r: 7, c: 20 });
    const [walls, setWalls] = useState(() => {
        const w = new Set();
        for (let r = 2; r <= 11; r++) {
            if (r !== 7) w.add(keyOf(r, 11));
        }
        return w;
    });
    const [visited, setVisited] = useState(() => new Set());
    const [path, setPath] = useState(() => new Set());
    const [brush, setBrush] = useState('wall'); // wall | start | goal
    const [algo, setAlgo] = useState('astar'); // astar | bfs
    const [mouseDown, setMouseDown] = useState(false);
    const animTimerRef = useRef(null);

    useEffect(() => {
        onTelemetry({
            fps: 60,
            entities: ROWS * COLS,
            extra: `VISITED: ${visited.size} • PATH: ${path.size} CELLS`,
        });
    }, [onTelemetry, path.size, visited.size]);

    useEffect(() => {
        return () => clearTimeout(animTimerRef.current);
    }, []);

    const clearSearch = () => {
        clearTimeout(animTimerRef.current);
        setVisited(new Set());
        setPath(new Set());
    };

    const generateMaze = () => {
        clearSearch();
        playClickSFX();
        const nextWalls = new Set();
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if ((r === start.r && c === start.c) || (r === goal.r && c === goal.c)) continue;
                if (Math.random() < 0.27) nextWalls.add(keyOf(r, c));
            }
        }
        setWalls(nextWalls);
    };

    const runSearch = () => {
        clearSearch();
        playClickSFX();

        const startKey = keyOf(start.r, start.c);
        const goalKey = keyOf(goal.r, goal.c);
        const open = [{ r: start.r, c: start.c, g: 0, f: Math.abs(goal.r - start.r) + Math.abs(goal.c - start.c) }];
        const gScore = { [startKey]: 0 };
        const cameFrom = {};
        const closed = new Set();
        const order = [];

        while (open.length > 0) {
            if (algo === 'astar') {
                open.sort((a, b) => a.f - b.f);
            }
            const cur = open.shift();
            const curKey = keyOf(cur.r, cur.c);
            if (closed.has(curKey)) continue;
            closed.add(curKey);
            order.push(curKey);

            if (curKey === goalKey) break;

            const dirs = [
                [-1, 0],
                [1, 0],
                [0, -1],
                [0, 1],
            ];
            for (const [dr, dc] of dirs) {
                const nr = cur.r + dr;
                const nc = cur.c + dc;
                const nk = keyOf(nr, nc);
                if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || walls.has(nk) || closed.has(nk)) continue;
                const tentativeG = cur.g + 1;
                if (gScore[nk] === undefined || tentativeG < gScore[nk]) {
                    gScore[nk] = tentativeG;
                    cameFrom[nk] = curKey;
                    const h = algo === 'astar' ? Math.abs(goal.r - nr) + Math.abs(goal.c - nc) : 0;
                    open.push({ r: nr, c: nc, g: tentativeG, f: tentativeG + h });
                }
            }
        }

        const shortest = [];
        let trace = goalKey;
        while (cameFrom[trace]) {
            shortest.push(trace);
            trace = cameFrom[trace];
        }
        shortest.reverse();

        let step = 0;
        const animateStep = () => {
            if (step < order.length) {
                const batch = order.slice(0, step + 3);
                setVisited(new Set(batch));
                step += 3;
                animTimerRef.current = setTimeout(animateStep, 18);
            } else {
                setVisited(new Set(order));
                setPath(new Set(shortest));
                if (shortest.length > 0) playSuccessSFX();
            }
        };
        animateStep();
    };

    const paintCell = (r, c, toggleOnly = false) => {
        const k = keyOf(r, c);
        if (brush === 'start') {
            if (k !== keyOf(goal.r, goal.c)) {
                setWalls((prev) => { const n = new Set(prev); n.delete(k); return n; });
                setStart({ r, c });
            }
            return;
        }
        if (brush === 'goal') {
            if (k !== keyOf(start.r, start.c)) {
                setWalls((prev) => { const n = new Set(prev); n.delete(k); return n; });
                setGoal({ r, c });
            }
            return;
        }
        if (k === keyOf(start.r, start.c) || k === keyOf(goal.r, goal.c)) return;
        setWalls((prev) => {
            const next = new Set(prev);
            if (toggleOnly && next.has(k)) next.delete(k);
            else next.add(k);
            return next;
        });
    };

    return (
        <div className="lab-workspace" onMouseUp={() => setMouseDown(false)}>
            <div className="lab-canvas-stage">
                <div className="astar-grid-wrap">
                    <div
                        className="astar-grid"
                        style={{ gridTemplateColumns: `repeat(${COLS}, auto)` }}
                        onMouseLeave={() => setMouseDown(false)}
                    >
                        {Array.from({ length: ROWS }).map((_, r) =>
                            Array.from({ length: COLS }).map((__, c) => {
                                const k = keyOf(r, c);
                                const isStart = r === start.r && c === start.c;
                                const isGoal = r === goal.r && c === goal.c;
                                const cls = isStart
                                    ? 'start'
                                    : isGoal
                                    ? 'goal'
                                    : walls.has(k)
                                    ? 'wall'
                                    : path.has(k)
                                    ? 'path'
                                    : visited.has(k)
                                    ? 'visited'
                                    : '';
                                return (
                                    <div
                                        key={k}
                                        className={`astar-cell ${cls}`}
                                        onMouseDown={() => {
                                            setMouseDown(true);
                                            paintCell(r, c, true);
                                        }}
                                        onMouseEnter={() => {
                                            if (mouseDown && brush === 'wall') paintCell(r, c, false);
                                        }}
                                    />
                                );
                            })
                        )}
                    </div>
                </div>
            </div>

            <aside className="lab-sidebar">
                <div className="lab-control-group">
                    <h4>ALGORITHM</h4>
                    <div className="lab-btn-row">
                        <button
                            className={`lab-mini-btn ${algo === 'astar' ? 'active' : ''}`}
                            onClick={() => { playClickSFX(); setAlgo('astar'); }}
                        >
                            A* (MANHATTAN)
                        </button>
                        <button
                            className={`lab-mini-btn ${algo === 'bfs' ? 'active' : ''}`}
                            onClick={() => { playClickSFX(); setAlgo('bfs'); }}
                        >
                            BFS / DIJKSTRA
                        </button>
                    </div>
                </div>

                <div className="lab-control-group">
                    <h4>BRUSH MODE</h4>
                    <div className="lab-btn-row">
                        {['wall', 'start', 'goal'].map((b) => (
                            <button
                                key={b}
                                className={`lab-mini-btn ${brush === b ? 'active' : ''}`}
                                onClick={() => { playClickSFX(); setBrush(b); }}
                            >
                                {b.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="lab-control-group">
                    <h4>EXECUTION</h4>
                    <div className="lab-btn-row">
                        <button className="lab-mini-btn active" onClick={runSearch}>
                            RUN PATHFINDER
                        </button>
                        <button className="lab-mini-btn" onClick={generateMaze}>
                            RANDOM OBSTACLES
                        </button>
                        <button
                            className="lab-mini-btn"
                            onClick={() => {
                                clearSearch();
                                setWalls(new Set());
                            }}
                        >
                            RESET GRID
                        </button>
                    </div>
                </div>

                <ul className="lab-hint-list">
                    <li>Paint walls directly on the grid</li>
                    <li>Compare A* heuristic vs Breadth-First search</li>
                    <li>Green = Start • Accent = Target</li>
                </ul>
            </aside>
        </div>
    );
}
