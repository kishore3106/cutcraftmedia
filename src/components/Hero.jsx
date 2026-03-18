import React from 'react';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="hero-content">
                <div className="hero-badge reveal visible">
                    <span className="badge-dot" aria-hidden="true"></span>
                    Available for New Projects
                </div>
                <h1 className="hero-title reveal visible">
                    <span className="hero-line">Hi, I'm <span className="gradient-text">Kishore B</span></span>
                    <span className="hero-line">Freelance Video Editor</span>
                </h1>
                <p className="hero-subtitle reveal visible">
                    Creative and results-driven editor crafting cinematic stories, commercial ads, and high-impact social
                    media content. Helping brands and creators turn raw footage into extraordinary visual narratives.
                </p>
                <div className="hero-cta reveal visible">
                    <a href="#portfolio" className="btn btn-primary">
                        <span>View My Work</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                    <a href="https://drive.google.com/file/d/1CRnq6-danNX0WSTgk0iqKe5hUQ7dNwW0/view?usp=drivesdk"
                        target="_blank" rel="noreferrer" className="btn btn-outline">Download CV</a>
                </div>
                <div className="hero-stats reveal visible">
                    <div className="stat">
                        <span className="stat-number">50+</span>
                        <span className="stat-label">Projects Delivered</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat">
                        <span className="stat-number">100k+</span>
                        <span className="stat-label">Followers Grown</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat">
                        <span className="stat-number">2+</span>
                        <span className="stat-label">Years Experience</span>
                    </div>
                </div>
            </div>
            <div className="hero-scroll-indicator">
                <span>Scroll to explore</span>
                <div className="scroll-line"></div>
            </div>
        </section>
    );
};

export default Hero;
