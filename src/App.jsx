import React, { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { MARQUEE_BOTTOM, MARQUEE_TOP } from './data/portfolioData';
import CustomCursor from './components/CustomCursor';
import InteractiveAnimeFX from './components/InteractiveAnimeFX';
import ThreeBackground from './components/ThreeBackground';
import LandingCover from './components/LandingCover';
import GameIntroTransition from './components/GameIntroTransition';
import Navbar from './components/Navbar';
import WebGLHud from './components/WebGLHud';
import Hero from './components/Hero';
import MarqueeRibbon from './components/MarqueeRibbon';
import GameEngineLab from './components/GameEngineLab';
import ProjectsSection from './components/ProjectsSection';
import ProjectModal from './components/ProjectModal';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import CertificatesSection from './components/CertificatesSection';
import CyberTerminal from './components/CyberTerminal';
import MatrixCanvas from './components/MatrixCanvas';
import NinjaGuide from './components/NinjaGuide';
import ContactSection from './components/ContactSection';
import ToastContainer from './components/ToastContainer';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function PortfolioShell() {
    const { lenisRef, pageView, setPageView, playGameStartSFX, triggerWebGLPulse } = usePortfolio();
    const [scrollPct, setScrollPct] = useState(0);
    const [revealBehindIntro, setRevealBehindIntro] = useState(false);

    useEffect(() => {
        const onPopState = () => {
            if (window.location.hash === '#home' || window.location.hash === '#portfolio') {
                setPageView('portfolio');
            } else {
                setPageView('cover');
            }
        };
        window.addEventListener('popstate', onPopState);
        return () => window.removeEventListener('popstate', onPopState);
    }, [setPageView]);

    const showPortfolioContent = pageView === 'portfolio' || (pageView === 'intro' && revealBehindIntro);

    useEffect(() => {
        if (!showPortfolioContent) return;

        window.scrollTo(0, 0);
        const lenis = new Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });
        lenisRef.current = lenis;

        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            setScrollPct(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
        };

        lenis.on('scroll', () => {
            ScrollTrigger.update();
            updateProgress();
        });

        let rafId = 0;
        const raf = (time) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);

        const headers = document.querySelectorAll('.section-header');
        headers.forEach((header) => {
            gsap.from(header, {
                scrollTrigger: { trigger: header, start: 'top 88%', once: true },
                y: 35,
                opacity: 0,
                duration: 0.85,
                ease: 'power3.out',
            });
        });

        const staggerGroups = [
            { parent: '.projects-grid', items: '.project-card' },
            { parent: '.cert-grid', items: '.cert-card' },
            { parent: '.skills-category-grid', items: '.skill-group-card' },
            { parent: '.philosophy-cards', items: '.philo-card' },
        ];
        staggerGroups.forEach(({ parent, items }) => {
            const containerEl = document.querySelector(parent);
            if (!containerEl) return;
            gsap.from(containerEl.querySelectorAll(items), {
                scrollTrigger: { trigger: containerEl, start: 'top 86%', once: true },
                y: 42,
                opacity: 0,
                scale: 0.96,
                stagger: 0.1,
                duration: 0.75,
                ease: 'back.out(1.4)',
            });
        });

        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
            lenisRef.current = null;
            ScrollTrigger.getAll().forEach((st) => st.kill());
        };
    }, [lenisRef, showPortfolioContent]);

    const handleExploreMore = useCallback(() => {
        playGameStartSFX();
        triggerWebGLPulse();
        setRevealBehindIntro(false);
        setPageView('intro');
    }, [playGameStartSFX, setPageView, triggerWebGLPulse]);

    const handleRevealBehind = useCallback(() => {
        setRevealBehindIntro(true);
    }, []);

    useEffect(() => {
        document.title =
            pageView === 'cover' ? 'Haris Portfolio' : 'HARI // SOFTWARE & GAME DEVELOPER';
    }, [pageView]);

    const handleIntroComplete = useCallback(() => {
        setRevealBehindIntro(false);
        setPageView('portfolio');
        if (window.location.hash !== '#home') {
            window.history.pushState({ view: 'portfolio' }, '', '#home');
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
    }, [setPageView]);

    return (
        <>
            <div className="grain-overlay" aria-hidden="true" />
            <CustomCursor />
            <InteractiveAnimeFX />
            <ThreeBackground />

            <div className="background-elements">
                <div className="glow glow-primary" />
                <div className="glow glow-secondary" />
                <div className="grid-overlay" />
            </div>

            <ToastContainer />

            {pageView === 'cover' && <LandingCover onExploreMore={handleExploreMore} />}

            {pageView === 'intro' && (
                <GameIntroTransition
                    onRevealBehind={handleRevealBehind}
                    onComplete={handleIntroComplete}
                />
            )}

            {showPortfolioContent && (
                <>
                    <Navbar />
                    <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} />
                    <WebGLHud />

                    <main>
                        <Hero />
                        <MarqueeRibbon items={MARQUEE_TOP} />
                        <GameEngineLab />
                        <ProjectsSection />
                        <MarqueeRibbon items={MARQUEE_BOTTOM} reverse />
                        <AboutSection />
                        <SkillsSection />
                        <CertificatesSection />
                        <CyberTerminal />
                        <ContactSection />
                        <Footer />
                    </main>

                    <ProjectModal />
                    <MatrixCanvas />
                    <NinjaGuide />
                </>
            )}
        </>
    );
}

export default function App() {
    return (
        <PortfolioProvider>
            <PortfolioShell />
        </PortfolioProvider>
    );
}
