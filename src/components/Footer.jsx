import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import ScrambleText from './ScrambleText';
import Magnetic from './Magnetic';

export default function Footer() {
    const { scrollToSection, playClickSFX } = usePortfolio();

    return (
        <footer className="footer">
            <div className="container" style={{ paddingTop: 0, paddingBottom: 0 }}>
                <div className="footer-top-row">
                    <div>
                        <a
                            href="#home"
                            className="footer-logo"
                            onClick={(e) => {
                                e.preventDefault();
                                playClickSFX();
                                scrollToSection('#home');
                            }}
                        >
                            <ScrambleText text="HARI.DEV" />
                        </a>
                        <p className="footer-desc">
                            Engineering bold software architectures and interactive 60 FPS game systems.
                        </p>
                    </div>

                    <Magnetic strength={18}>
                        <button
                            className="back-to-top"
                            onClick={() => {
                                playClickSFX();
                                scrollToSection('#home');
                            }}
                            title="Back to top"
                        >
                            <span>TOP</span>
                            <span>&uarr;</span>
                        </button>
                    </Magnetic>
                </div>

                <div className="footer-bottom-row">
                    <p className="footer-copy">&copy; 2026 HARI.DEV &bull; BUILT WITH REACT + THREE.JS</p>
                    <p className="footer-tagline">DESIGNED &bull; CODED &bull; PLAYABLE</p>
                </div>
            </div>
        </footer>
    );
}
