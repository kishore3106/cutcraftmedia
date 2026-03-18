import React from 'react';

const Footer = () => {
    return (
        <footer className="footer" role="contentinfo">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <span className="logo-icon" aria-hidden="true">▶</span>
                        <span className="logo-text">Cut Craft Media</span>
                    </div>
                    <p className="footer-text">© 2026 Cut Craft Media. Crafted with passion for visual storytelling.</p>
                    <div className="footer-links">
                        <a href="#portfolio">Portfolio</a>
                        <a href="#services">Services</a>
                    </div>
                    <div className="footer-contact" style={{ marginTop: '20px', display: 'flex', gap: '20px', justifyContent: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        <span>📧 <a href="mailto:kishore3106avenger@gmail.com" style={{ color: 'var(--accent-cyan)' }}>kishore3106avenger@gmail.com</a></span>
                        <span>📞 <a href="tel:+918524083106" style={{ color: 'var(--accent-cyan)' }}>+91 8524083106</a></span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
