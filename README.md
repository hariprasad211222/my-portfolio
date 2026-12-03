# Haris Portfolio — Interactive React & Three.js Portfolio

An interactive **Software Developer & Game Developer** portfolio built with **React 18**, **Vite**, **Three.js**, **GSAP**, **Lenis**, **Canvas 2D**, and the **Web Audio API** for **Hari Prasad** (B.Tech CSBS student & aspiring entrepreneur).

---

## Key Features

- **Separate Entry Cover & Game-Style Opening:** Starts on the **Haris Portfolio** cover screen (`LandingCover`) with an **Explore Now** trigger that runs a `0% → 100%` HUD boot sequence and split blast-door reveal (`GameIntroTransition`) into the Hero section.
- **Interactive 2-Column Hero & Pilot Stage:** Switch specializations (**Full Stack + Game**, **Software Dev**, **Game Dev Quest**), pulse the 3D WebGL scene, and shoot floating drone orbs directly inside the Hero Canvas (`HeroInteractiveStage`) to earn **Explorer XP** and unlock achievement toasts.
- **Software & Game Engine Lab (`GameEngineLab`):**
  - **Anime & Motion Studio:** Interactive cyber-anime rig (`IDLE`, `DASH`, `SLASH`, `OVERDRIVE`), radial GSAP stagger grid, and `24 FPS` vs `60 FPS` cadence toggle.
  - **NeuroStrike Arcade:** Playable 60 FPS Canvas twin-stick shooter with wave progression and local high score.
  - **2D Physics & Raycast Sandbox:** Spawn/slingshot rigidbodies, toggle gravity and spatial broadphase grid, and sweep live raycasts.
  - **A\* Pathfinding Lab:** Paint obstacles and compare **A\*** vs **BFS** shortest-path search step by step.
- **Global Anime Click-Slash FX & Procedural Audio:** Click anywhere for katana slash arcs, shockwaves, spark particles, and combo streaks (`InteractiveAnimeFX`), paired with zero-asset Web Audio synthesizer SFX and 3 dynamic themes (`crimson`, `cyan`, `emerald`).
- **Kage — Ninja Minion Guided Tour (`NinjaGuide`):** Animated chibi ninja mascot at the bottom-left that walks visitors through all 8 portfolio sections one by one with manual or auto-tour controls.
- **Featured Projects & Live Simulators:**
  - **VayalHub:** Direct Farm-to-Consumer (F2C) online marketplace with an interactive multi-farm single-cart & auto-split order simulator.
  - **Resume Reviewer:** Automated resume evaluation & ATS keyword match simulator.
  - **JobPortal:** Full-stack recruitment platform with interactive job listings & quick-apply flow.
- **Interactive Cyber CLI Terminal & Matrix Mode:** Run commands (`help`, `neofetch`, `projects`, `play`, `role`, `theme`, `sfx`, `matrix`, `contact`, `clear`) with Tab autocomplete and command history.

---

## Tech Stack

- **Frontend:** React 18, Vite 5, CSS Custom Properties
- **3D & Motion:** Three.js, GSAP (`ScrollTrigger`), Lenis Smooth Scroll
- **2D Graphics & Audio:** HTML5 Canvas 2D, SVG, Web Audio API
- **Icons:** Lucide React & custom SVG graphics

---

## Getting Started Locally

### Prerequisites
- Node.js (v18+ recommended) & npm

### Installation & Run

```bash
git clone https://github.com/hariprasad211222/my-portfolio.git
cd my-portfolio
npm install
npm run dev
```

Open **[http://localhost:4000/](http://localhost:4000/)** in your browser.

### Other Scripts

```bash
npm run build     # Production build -> dist/
npm run preview   # Preview production build on port 4000
```

---

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── assets/
    │   └── profile.jpg
    ├── context/
    │   └── PortfolioContext.jsx
    ├── data/
    │   └── portfolioData.js
    ├── styles/
    │   ├── variables.css
    │   ├── global.css
    │   └── sections.css
    └── components/
        ├── LandingCover.jsx
        ├── GameIntroTransition.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── HeroInteractiveStage.jsx
        ├── GameEngineLab.jsx
        ├── ProjectsSection.jsx
        ├── ProjectArtwork.jsx
        ├── ProjectModal.jsx
        ├── AboutSection.jsx
        ├── SkillsSection.jsx
        ├── CertificatesSection.jsx
        ├── CyberTerminal.jsx
        ├── ContactSection.jsx
        ├── NinjaGuide.jsx
        ├── InteractiveAnimeFX.jsx
        ├── ThreeBackground.jsx
        ├── WebGLHud.jsx
        ├── MatrixCanvas.jsx
        ├── CustomCursor.jsx
        ├── Magnetic.jsx
        ├── TiltCard.jsx
        ├── MarqueeRibbon.jsx
        ├── ToastContainer.jsx
        ├── Footer.jsx
        └── lab/
            ├── AnimeMotionLab.jsx
            ├── ArcadeArena.jsx
            ├── PhysicsSandbox.jsx
            └── PathfindingLab.jsx
```

---

## Contact

- **Email:** hariprasad211222@gmail.com
- **GitHub:** [github.com/hariprasad211222](https://github.com/hariprasad211222)
- **LinkedIn:** [linkedin.com/in/hari-prasad-s-069719340](https://www.linkedin.com/in/hari-prasad-s-069719340?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app)
- **Location:** Pandalkudi, Tamil Nadu, India
