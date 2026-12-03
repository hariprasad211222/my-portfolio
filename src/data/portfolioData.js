export const THEME_COLORS = {
    crimson: { primary: 0xe11d48, secondary: 0x38bdf8, hex: '#e11d48', rgb: '225, 29, 72' },
    cyan: { primary: 0x06b6d4, secondary: 0x8b5cf6, hex: '#06b6d4', rgb: '6, 182, 212' },
    emerald: { primary: 0x10b981, secondary: 0x84cc16, hex: '#10b981', rgb: '16, 185, 129' },
};

export const ROLE_MODES = {
    all: {
        id: 'all',
        label: 'FULL STACK + GAME',
        badge: 'PLAYER 01 // B.TECH CSBS • ASPIRING ENTREPRENEUR',
        title: 'HARI PRASAD',
        subtitle: 'SOFTWARE BUILDER • GAME & ANIMATION ENTHUSIAST',
        desc: 'I’m Hari Prasad, a Computer Science and Business Systems (CSBS) student and aspiring entrepreneur who loves games and interactive design. My aim is to understand problems deeply, make thoughtful architectural choices, and build dependable technology that makes a real impact.',
        defaultShape: 'torus',
        learning: ['DSA', 'Unity', 'C#'],
    },
    software: {
        id: 'software',
        label: 'SOFTWARE DEV',
        badge: 'HARI PRASAD // BACKEND & ARCHITECTURE MINDSET',
        title: 'HARI PRASAD',
        subtitle: 'SYSTEMS THINKING • REAL-WORLD PROBLEM SOLVING',
        desc: 'Focused on understanding how software works behind the scenes — from structuring clean systems and diagnosing complex issues to building reliable solutions that genuinely work for people.',
        defaultShape: 'polyhedron',
        learning: ['DSA', 'System Design', 'APIs'],
    },
    gamedev: {
        id: 'gamedev',
        label: 'GAME DEV QUEST',
        badge: 'HARI PRASAD // GAMES, MOTION & INTERACTIVE WORLDS',
        title: 'HARI PRASAD',
        subtitle: 'PLAYABLE EXPERIENCES • ANIME & GAME MOTION',
        desc: 'Driven by a love for games and animation, I aim to combine solid engineering foundations with expressive, tactile interaction that makes software feel alive.',
        defaultShape: 'terrain',
        learning: ['Unity', 'C#', 'DSA'],
    },
};

export const MARQUEE_TOP = [
    'VAYALHUB',
    'RESUME REVIEWER',
    'JOBPORTAL',
    'LEARNING DSA',
    'LEARNING UNITY',
    'LEARNING C#',
    'FULL-STACK WEB',
    'INTERACTIVE ANIMATION',
];

export const MARQUEE_BOTTOM = [
    'BUILD REAL PRODUCTS',
    'MASTERING DSA',
    'UNITY & C# QUEST',
    'CLEAN CODE',
    'INTERACTIVE CRAFT',
    'LEVEL UP DAILY',
];

export const PROJECTS_DATA = [
    {
        id: 'vayalhub',
        num: '01 // F2C MARKETPLACE',
        badge: 'VAYALHUB',
        statPill: 'FARM-TO-CONSUMER',
        categories: ['software', 'web'],
        title: 'VayalHub',
        summary:
            'Direct Farm-to-Consumer (F2C) online marketplace connecting local farmers straight to households—no middlemen, with multi-farm cart splitting and live order tracking.',
        description:
            'VayalHub (from the Tamil word "Vayal", meaning fertile farmland) connects local farmers directly to households without middlemen or wholesale brokers. Farmers list daily harvests with real farm photos, transparent prices, and live stock counts, while shoppers browse seasonal produce, verify farm origin, and check out across multiple farms in one cart with automatic per-farm order splitting and admin moderation.',
        tags: ['React', 'JavaScript', 'Python', 'REST API', 'Multi-Vendor Cart'],
        metrics: [
            { label: 'MODEL', val: 'Direct F2C' },
            { label: 'CHECKOUT', val: 'Auto-Split Cart' },
            { label: 'CATEGORIES', val: '7+ Farm Goods' },
            { label: 'ROLES', val: 'Farmer / Buyer / Admin' },
        ],
        features: [
            'Farmers publish daily harvests directly with real farm photos, fair pricing, and live stock counts.',
            'Single-cart multi-farm shopping that automatically splits orders per farm and tracks delivery end-to-end.',
            'Admin controls to manage crop categories, moderate listings, and monitor marketplace sales.',
        ],
        simType: 'vayalhub',
        siteUrl: '', // Add live or localhost VayalHub URL here
    },
    {
        id: 'resume-reviewer',
        num: '02 // AI CAREER TOOL',
        badge: 'RESUME REVIEWER',
        statPill: 'NLP + SCORING',
        categories: ['software', 'ai'],
        title: 'Resume Reviewer',
        summary:
            'Automated resume evaluation tool that analyzes structure, role-specific keywords, and skill gaps to deliver actionable improvement feedback.',
        description:
            'Resume Reviewer helps candidates optimize their resumes before applying by scoring keyword alignment, section completeness, and role readiness with clear suggestions.',
        tags: ['Python', 'JavaScript', 'NLP / Parsing', 'React', 'ATS Scoring'],
        metrics: [
            { label: 'ANALYSIS', val: 'Keyword + ATS' },
            { label: 'OUTPUT', val: 'Actionable Tips' },
            { label: 'SPEED', val: 'Instant' },
            { label: 'STATUS', val: 'Built' },
        ],
        features: [
            'Parses resume skills, projects, and formatting quality against target roles.',
            'Highlights missing technical keywords and weak bullet phrasing.',
            'Generates a structured readiness score with prioritized improvements.',
        ],
        simType: 'resume',
        siteUrl: '', // Add live Resume Reviewer URL here
    },
    {
        id: 'jobportal',
        num: '03 // FULL-STACK PLATFORM',
        badge: 'JOBPORTAL',
        statPill: 'FULL STACK',
        categories: ['software', 'web'],
        title: 'JobPortal',
        summary:
            'End-to-end job search and hiring portal featuring role filtering, candidate application tracking, and recruiter posting workflows.',
        description:
            'JobPortal bridges job seekers and recruiters with fast role discovery, structured job listings, saved/applied tracking, and clean application management.',
        tags: ['React', 'JavaScript', 'Backend API', 'Database', 'Auth'],
        metrics: [
            { label: 'WORKFLOWS', val: 'Seeker + Recruiter' },
            { label: 'SEARCH', val: 'Multi-Filter' },
            { label: 'TRACKING', val: 'Live Status' },
            { label: 'STATUS', val: 'Built' },
        ],
        features: [
            'Dynamic job search with role, location, and experience-level filtering.',
            'One-click application flow with clear candidate status tracking.',
            'Recruiter dashboard for publishing openings and reviewing applicants.',
        ],
        simType: 'jobportal',
        siteUrl: '', // Add live JobPortal URL here
    },
];

export const SKILL_GROUPS = [
    {
        id: 'software',
        icon: '</>',
        title: 'FOUNDATIONAL SKILLS (BASICS)',
        skills: [
            { name: 'JavaScript & React', pct: 45, stage: 'BASICS', tag: 'React', projectIds: ['vayalhub', 'resume-reviewer', 'jobportal'] },
            { name: 'Python & AI Tooling', pct: 45, stage: 'BASICS', tag: 'Python', projectIds: ['vayalhub', 'resume-reviewer'] },
            { name: 'HTML5 / CSS3 & UI Motion', pct: 45, stage: 'BASICS', tag: 'UI Motion', projectIds: ['vayalhub', 'jobportal'] },
            { name: 'REST APIs & Databases', pct: 40, stage: 'BASICS', tag: 'Backend API', projectIds: ['vayalhub', 'jobportal'] },
        ],
    },
    {
        id: 'learning',
        icon: '🎮',
        title: 'CURRENTLY LEARNING (ACTIVE QUEST)',
        skills: [
            { name: 'Data Structures & Algorithms (DSA)', pct: 25, stage: 'LEARNING', tag: 'DSA', learning: true, projectIds: ['resume-reviewer', 'jobportal'] },
            { name: 'Unity Engine (2D / 3D)', pct: 25, stage: 'LEARNING', tag: 'Unity', learning: true, projectIds: [] },
            { name: 'C# Scripting & OOP for Games', pct: 25, stage: 'LEARNING', tag: 'C#', learning: true, projectIds: [] },
        ],
    },
    {
        id: 'craft',
        icon: '✦',
        title: 'GAME & WEB BASICS',
        skills: [
            { name: 'Interactive Canvas & WebGL', pct: 40, stage: 'BASICS', tag: 'Canvas / WebGL', projectIds: [] },
            { name: 'GSAP & Anime-Style UI Motion', pct: 45, stage: 'BASICS', tag: 'Animation', projectIds: [] },
            { name: 'Git & GitHub Workflow', pct: 45, stage: 'BASICS', tag: 'Git', projectIds: ['vayalhub', 'resume-reviewer', 'jobportal'] },
        ],
    },
];

export const TECH_PILLS = [
    'VayalHub',
    'Resume Reviewer',
    'JobPortal',
    'React',
    'JavaScript',
    'Python',
    'DSA (Learning)',
    'Unity (Learning)',
    'C# (Learning)',
    'REST APIs',
    'GSAP Animation',
    'Git & GitHub',
];

export const PHILOSOPHY_CARDS = [
    {
        num: '01',
        title: 'Problem-First Mindset',
        desc: 'Becoming a good engineer starts with understanding the real problem before jumping straight into writing code.',
    },
    {
        num: '02',
        title: 'Behind the Scenes',
        desc: 'Curious about how software systems work under the hood — making thoughtful architectural decisions that hold up reliably.',
    },
    {
        num: '03',
        title: 'Entrepreneurial Craft',
        desc: 'Turning ideas into practical, engaging products that blend strong engineering with a love for games and interactive motion.',
    },
];

export const CERTIFICATES = [
    {
        icon: '🌾',
        meta: '[PROJECT // F2C MARKETPLACE]',
        title: 'VayalHub Marketplace',
        detail:
            'Direct Farm-to-Consumer marketplace connecting local farmers to households with live harvest stock, origin transparency, multi-farm cart splitting, and admin moderation.',
        tags: ['VAYALHUB', 'F2C MARKETPLACE'],
    },
    {
        icon: '📄',
        meta: '[PROJECT // AI TOOL]',
        title: 'Resume Reviewer System',
        detail:
            'Created an automated resume analysis tool scoring keyword fit, structure, and role readiness with clear improvement tips.',
        tags: ['RESUME REVIEWER', 'NLP / PARSING'],
    },
    {
        icon: '💼',
        meta: '[PROJECT // FULL STACK]',
        title: 'JobPortal Application',
        detail:
            'Built a full-stack recruitment portal connecting candidates and recruiters with role filtering and status tracking.',
        tags: ['JOBPORTAL', 'FULL STACK'],
    },
    {
        icon: '🎮',
        meta: '[ACTIVE QUEST // LEARNING]',
        title: 'DSA, Unity & C# Track',
        detail:
            'Currently training in Data Structures & Algorithms, Unity game development, and C# scripting to bridge software and games.',
        tags: ['DSA', 'UNITY', 'C#'],
    },
];
