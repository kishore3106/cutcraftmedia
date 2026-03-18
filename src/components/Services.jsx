import React from 'react';

const Services = () => {
    return (
        <section id="services" className="services">
            <div className="container">
                <div className="section-header reveal visible">
                    <span className="section-tag">Services</span>
                    <h2 className="section-title">What I <span className="gradient-text">Offer</span></h2>
                    <p className="section-desc">End-to-end video editing solutions tailored to your needs and brand identity.</p>
                </div>
                <div className="services-grid">
                    <div className="service-card reveal visible">
                        <div className="service-icon-wrapper">
                            <div className="service-icon" aria-hidden="true">📱</div>
                        </div>
                        <h3>Social Media & Creators</h3>
                        <p>Scroll-stopping reels and shorts optimized for engagement. Proven to help channels cross 100k+ followers.</p>
                    </div>
                    <div className="service-card featured reveal visible">
                        <div className="featured-badge">Popular</div>
                        <div className="service-icon-wrapper">
                            <div className="service-icon" aria-hidden="true">📺</div>
                        </div>
                        <h3>Commercial Ads</h3>
                        <p>High-impact product launches and brand awareness campaigns with broadcast-quality edits.</p>
                    </div>
                    <div className="service-card reveal visible">
                        <div className="service-icon-wrapper">
                            <div className="service-icon" aria-hidden="true">💎</div>
                        </div>
                        <h3>Jewellery & Luxury</h3>
                        <p>Precise color correction and grading to accurately reproduce product tones and luxury aesthetics.</p>
                    </div>
                    <div className="service-card reveal visible">
                        <div className="service-icon-wrapper">
                            <div className="service-icon" aria-hidden="true">🏠</div>
                        </div>
                        <h3>Real Estate</h3>
                        <p>Cinematic property showcases with compelling cuts that increase client inquiries and faster sales.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
