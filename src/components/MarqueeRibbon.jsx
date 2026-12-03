import React from 'react';

export default function MarqueeRibbon({ items, reverse = false }) {
    return (
        <section className={`marquee-section ${reverse ? 'reverse' : ''}`} aria-hidden="true">
            <div className={`marquee-track ${reverse ? 'track-reverse' : 'track-forward'}`}>
                {[0, 1].map((dup) => (
                    <div key={dup} className="marquee-content">
                        {items.map((item, idx) => (
                            <React.Fragment key={`${dup}-${idx}`}>
                                <span>{item}</span>
                                {' • '}
                            </React.Fragment>
                        ))}
                    </div>
                ))}
            </div>
        </section>
    );
}
