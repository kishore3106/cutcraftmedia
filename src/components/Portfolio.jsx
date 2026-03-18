import React from 'react';

const portfolioData = [
    {
        id: 1,
        title: "Personal Edit",
        desc: "Stylized personal edit with dynamic transitions and color grading",
        url: "https://drive.google.com/file/d/13TqDiquRuG2xCNLlzKxg-qr7v8aK-kXj/preview",
        tags: ["Color Grading", "Transitions"]
    },
    {
        id: 2,
        title: "Social Spotlight",
        desc: "High-energy content specifically edited for social media platforms",
        url: "https://drive.google.com/file/d/1-t5J9mo-ksffSsx3gYPi3-UjVGSZZx9O/preview",
        tags: ["Social Media", "Engagement"]
    },
    {
        id: 3,
        title: "Creative Montage",
        desc: "Artistic montage blending visuals with rhythm and mood",
        url: "https://drive.google.com/file/d/16r2jpa1GD0KVrtwy_1-O4UfeKXnQPoPB/preview",
        tags: ["Montage", "Creative"]
    },
    {
        id: 4,
        title: "Real Estate Promo",
        desc: "Professional real estate video showcasing property highlights",
        url: "https://drive.google.com/file/d/1BqXu7re5ha_yTZaVtNfN7Z18QkFeFR3m/preview",
        tags: ["Real Estate", "Commercial"]
    },
    {
        id: 5,
        title: "Craft Media Feature",
        desc: "Brand content with polished cuts and visual storytelling",
        url: "https://drive.google.com/file/d/1PlX7Xj2P5qDlTF-Y4lfY-T-caNcJ09HA/preview",
        tags: ["Branding", "Storytelling"]
    },
    {
        id: 6,
        title: "Cinematic Edit",
        desc: "Cinematic-grade edit with mood-driven pacing and effects",
        url: "https://drive.google.com/file/d/1RUlAOlMJFGgWd26fKyvgHAxSNuP1vhj0/preview",
        tags: ["Cinematic", "Advanced Effects"]
    }
];

const Portfolio = () => {
    return (
        <section id="portfolio" className="portfolio">
            <div className="container">
                <div className="section-header reveal visible">
                    <span className="section-tag">Portfolio</span>
                    <h2 className="section-title">Selected <span className="gradient-text">Works</span></h2>
                    <p className="section-desc">A curated collection of my best editing projects — from cinematic montages to real estate promos and social media content.</p>
                </div>
                <div className="portfolio-grid">
                    {portfolioData.map((item) => (
                        <div key={item.id} className="video-card reveal visible">
                            <div className={`video-wrapper ${item.isHorizontal ? 'horizontal' : ''}`}>
                                <iframe
                                    src={item.url}
                                    allow="autoplay; encrypted-media"
                                    allowFullScreen
                                    loading="lazy"
                                    title={item.title}
                                    referrerPolicy="no-referrer"
                                ></iframe>
                            </div>
                            <div className="video-info">
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                                <div className="video-tags">
                                    {item.tags.map(tag => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
