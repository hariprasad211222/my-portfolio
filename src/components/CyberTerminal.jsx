import React, { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { PROJECTS_DATA } from '../data/portfolioData';
import ScrambleText from './ScrambleText';

const QUICK_COMMANDS = ['help', 'neofetch', 'projects', 'play', 'role gamedev', 'theme cyan', 'sfx on', 'matrix', 'clear'];

const COMMAND_NAMES = ['help', 'about', 'neofetch', 'skills', 'projects', 'play', 'role', 'theme', 'sfx', 'matrix', 'contact', 'clear', 'sudo'];

export default function CyberTerminal() {
    const { setTheme, toggleSound, soundEnabled, setMatrixActive, setRoleMode, setActiveProject, scrollToSection, playClickSFX, grantXP } = usePortfolio();
    const [lines, setLines] = useState([
        { type: 'dim', text: 'HARI.DEV REACT KERNEL v3.0.0 (software + game-engine)' },
        { type: 'dim', text: "Type 'help' or click a command chip above. Press TAB to autocomplete." },
    ]);
    const [inputVal, setInputVal] = useState('');
    const [history, setHistory] = useState([]);
    const [histIdx, setHistIdx] = useState(-1);
    const screenRef = useRef(null);

    useEffect(() => {
        if (screenRef.current) {
            screenRef.current.scrollTop = screenRef.current.scrollHeight;
        }
    }, [lines]);

    const pushLines = (entries) => {
        setLines((prev) => [...prev, ...entries]);
    };

    const runCommand = (raw) => {
        const cmd = raw.trim();
        if (!cmd) return;

        playClickSFX();
        grantXP(20, 'CLI_HACKER', 'TERMINAL OPERATOR');
        setHistory((prev) => [...prev, cmd]);
        setHistIdx(history.length + 1);

        const parts = cmd.toLowerCase().split(/\s+/);
        const primary = parts[0];
        const arg = parts[1];

        if (primary === 'clear') {
            setLines([]);
            return;
        }

        const header = { type: 'cmd', text: `hari@dev:~$ ${cmd}` };

        if (primary === 'help') {
            pushLines([
                header,
                {
                    type: 'output',
                    text: [
                        'Available commands:',
                        '  neofetch            : System & developer stack summary',
                        '  about               : Developer dossier & engineering vision',
                        '  skills              : Technical proficiency matrix',
                        '  projects            : List all 6 software & game projects',
                        '  play                : Jump to playable NeuroStrike Engine Lab',
                        '  role <all|software|gamedev> : Switch hero specialization',
                        '  theme <crimson|cyan|emerald>: Switch color theme',
                        '  sfx <on|off>        : Toggle Web Audio synthesizer',
                        '  matrix              : Launch fullscreen Matrix rain',
                        '  contact             : Print communication channels',
                        '  clear               : Clear terminal buffer',
                    ].join('\n'),
                },
            ]);
            return;
        }

        if (primary === 'neofetch') {
            pushLines([
                header,
                {
                    type: 'success',
                    text: [
                        '  _   _    _    ____  ___ ',
                        ' | | | |  / \\  |  _ \\|_ _|   hari@dev-workstation',
                        ' | |_| | / _ \\ | |_) || |    ----------------------',
                        ' |  _  |/ ___ \\|  _ < | |    Projects : VayalHub, Resume Reviewer, JobPortal',
                        ' |_| |_/_/   \\_\\_| \\_\\___|   Learning : DSA, Unity, C#',
                        '                             Loves    : Games, Interactive UI & Animation',
                    ].join('\n'),
                },
            ]);
            return;
        }

        if (primary === 'about') {
            pushLines([
                header,
                {
                    type: 'output',
                    text: '[DOSSIER: HARI]\nProjects : VayalHub, Resume Reviewer, JobPortal\nLearning : Data Structures & Algorithms (DSA), Unity, C#\nPassion  : Game development, anime-inspired motion, and interactive software.',
                },
            ]);
            return;
        }

        if (primary === 'skills') {
            pushLines([
                header,
                {
                    type: 'output',
                    text: 'Basics   : React, JavaScript, Python, HTML/CSS, REST APIs, Git, UI Motion\nLearning : DSA [Currently Learning], Unity [Currently Learning], C# [Currently Learning]',
                },
            ]);
            return;
        }

        if (primary === 'projects') {
            const list = PROJECTS_DATA.map((p, i) => `0${i + 1}. ${p.title} [${p.statPill}]`).join('\n');
            pushLines([
                header,
                { type: 'output', text: `${list}\nTip: Run 'open vayalhub', 'open resume', or 'open jobportal' to test live.` },
            ]);
            return;
        }

        if (primary === 'play') {
            scrollToSection('#engine-lab');
            pushLines([header, { type: 'success', text: 'Deploying Engine Lab viewport...' }]);
            return;
        }

        if (primary === 'open') {
            const found = PROJECTS_DATA.find((p) => p.id.includes(arg || ''));
            if (found) {
                setActiveProject(found);
                pushLines([header, { type: 'success', text: `Opening dossier: ${found.title}` }]);
            } else {
                pushLines([header, { type: 'err', text: 'Usage: open <vayalhub|resume-reviewer|jobportal>' }]);
            }
            return;
        }

        if (primary === 'role') {
            if (['all', 'software', 'gamedev'].includes(arg)) {
                setRoleMode(arg);
                pushLines([header, { type: 'success', text: `Persona switched to [${arg.toUpperCase()}].` }]);
            } else {
                pushLines([header, { type: 'err', text: 'Usage: role all | software | gamedev' }]);
            }
            return;
        }

        if (primary === 'theme') {
            if (['crimson', 'cyan', 'emerald'].includes(arg)) {
                setTheme(arg);
                pushLines([header, { type: 'success', text: `Theme updated to [${arg.toUpperCase()}].` }]);
            } else {
                pushLines([header, { type: 'err', text: 'Usage: theme crimson | cyan | emerald' }]);
            }
            return;
        }

        if (primary === 'sfx') {
            if (arg === 'on') {
                if (!soundEnabled) toggleSound(true);
                pushLines([header, { type: 'success', text: 'Audio synthesizer activated.' }]);
            } else if (arg === 'off') {
                if (soundEnabled) toggleSound(false);
                pushLines([header, { type: 'dim', text: 'Audio synthesizer muted.' }]);
            } else {
                pushLines([header, { type: 'err', text: 'Usage: sfx on | sfx off' }]);
            }
            return;
        }

        if (primary === 'matrix') {
            setMatrixActive(true);
            pushLines([header, { type: 'success', text: 'Matrix stream active. Click anywhere or press ESC to exit.' }]);
            return;
        }

        if (primary === 'contact') {
            pushLines([
                header,
                {
                    type: 'output',
                    text: 'Email    : hariprasad211222@gmail.com\nPhone    : +91 9342218260\nGitHub   : https://github.com/hariprasad211222\nLinkedIn : https://www.linkedin.com/in/hari-prasad-s-069719340\nLocation : Pandalkudi, Tamil Nadu, India',
                },
            ]);
            return;
        }

        if (primary === 'sudo') {
            pushLines([
                header,
                { type: 'err', text: 'Permission denied: hari is not in the sudoers file. Nice try, player.' },
            ]);
            return;
        }

        pushLines([
            header,
            { type: 'err', text: `Command not found: '${cmd}'. Type 'help' for available commands.` },
        ]);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            runCommand(inputVal);
            setInputVal('');
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (histIdx > 0) {
                const next = histIdx - 1;
                setHistIdx(next);
                setInputVal(history[next] || '');
            } else if (history.length > 0 && histIdx === -1) {
                const next = history.length - 1;
                setHistIdx(next);
                setInputVal(history[next] || '');
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (histIdx < history.length - 1) {
                const next = histIdx + 1;
                setHistIdx(next);
                setInputVal(history[next] || '');
            } else {
                setHistIdx(history.length);
                setInputVal('');
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            const cur = inputVal.trim().toLowerCase();
            const match = COMMAND_NAMES.find((c) => c.startsWith(cur));
            if (match) setInputVal(match);
        }
    };

    return (
        <section className="terminal-section" id="terminal-section">
            <div className="container">
                <div className="section-header">
                    <div className="section-subtitle-tag">[DEVELOPER PLAYGROUND]</div>
                    <h2 className="section-title">
                        <ScrambleText text="INTERACTIVE CLI TERMINAL" />
                    </h2>
                    <p className="section-desc">
                        Direct shell interface to Hari&apos;s React portfolio kernel. Run commands to switch themes, launch the Engine Lab, or trigger Matrix mode.
                    </p>
                </div>

                <div className="cyber-terminal-container">
                    <div className="terminal-topbar">
                        <div className="terminal-buttons">
                            <span className="term-btn term-close" />
                            <span className="term-btn term-min" />
                            <span className="term-btn term-max" />
                        </div>
                        <div className="terminal-title">hari@root-kernel: ~ (react-shell)</div>
                        <div className="terminal-indicator">SECURE_SHELL // ONLINE</div>
                    </div>

                    <div className="terminal-quick-chips">
                        {QUICK_COMMANDS.map((cmd) => (
                            <button key={cmd} className="term-chip" onClick={() => runCommand(cmd)}>
                                $ {cmd}
                            </button>
                        ))}
                    </div>

                    <div className="terminal-screen" ref={screenRef}>
                        {lines.map((line, i) => (
                            <div key={i} className={`term-line term-${line.type}`}>
                                {line.text}
                            </div>
                        ))}
                    </div>

                    <div className="terminal-input-row">
                        <span className="term-prompt">hari@dev:~$</span>
                        <input
                            type="text"
                            id="terminalInput"
                            className="terminal-input"
                            value={inputVal}
                            onChange={(e) => setInputVal(e.target.value)}
                            onKeyDown={handleKeyDown}
                            autoComplete="off"
                            spellCheck="false"
                            placeholder="Type a command (e.g. 'help', 'neofetch', 'play', 'matrix')..."
                        />
                        <button
                            className="terminal-submit-btn"
                            onClick={() => {
                                runCommand(inputVal);
                                setInputVal('');
                            }}
                            aria-label="Execute command"
                        >
                            &crarr;
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
