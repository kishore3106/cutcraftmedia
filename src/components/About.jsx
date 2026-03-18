import React from 'react';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="container">
                <div className="about-grid">
                    <div className="about-visual reveal visible">
                        <div className="about-image-frame">
                            <div className="about-placeholder">
                                <div className="placeholder-icon" aria-hidden="true">🎬</div>
                                <span>Editor at Work</span>
                            </div>
                            <div className="about-float-card float-card-1">
                                <span className="float-icon" aria-hidden="true">🎨</span>
                                <span>Color Grading Pro</span>
                            </div>
                            <div className="about-float-card float-card-2">
                                <span className="float-icon" aria-hidden="true">⚡</span>
                                <span>Fast Turnaround</span>
                            </div>
                        </div>
                    </div>
                    <div className="about-content reveal visible">
                        <span className="section-tag">About Me</span>
                        <h2 className="section-title">Passionate About <span className="gradient-text">Visual Stories</span></h2>
                        <p className="about-text">
                            With over 2 years of hands-on experience, I specialize in commercial advertising, real estate
                            showcases, jewellery brand promotions, and short-form content. My editing style revolves around
                            clean storytelling, sharp color grading, and finding the perfect pacing to maximize audience
                            engagement.
                        </p>
                        <p className="about-text">
                            I've successfully helped content creator clients grow their channels past the 100,000 followers
                            milestone. I pride myself on maintaining a 100% client satisfaction rate through fast
                            turnarounds, broadcast-quality grades in DaVinci Resolve, and reliable, late-free deliveries.
                        </p>
                        <div className="about-skills">
                            <div className="skill-item">
                                <div className="skill-icon" aria-hidden="true">🎞️</div>
                                <div>
                                    <h4>Video Editing</h4>
                                    <p>DaVinci Resolve, Capcut, Premiere Pro</p>
                                </div>
                            </div>
                            <div className="skill-item">
                                <div className="skill-icon" aria-hidden="true">🎨</div>
                                <div>
                                    <h4>Color Grading</h4>
                                    <p>DaVinci Resolve Color Science</p>
                                </div>
                            </div>
                            <div className="skill-item">
                                <div className="skill-icon" aria-hidden="true">✨</div>
                                <div>
                                    <h4>Motion Graphics</h4>
                                    <p>Dynamic Titles & Smooth Transitions</p>
                                </div>
                            </div>
                            <div className="skill-item">
                                <div className="skill-icon" aria-hidden="true">🔊</div>
                                <div>
                                    <h4>Sound Design</h4>
                                    <p>Audio Mixing & Syncing</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
