import React, { useState } from 'react';

const Navbar = ({ isScrolled }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        if (!isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
        document.body.style.overflow = '';
    };

    return (
        <nav id="navbar" className={`navbar ${isScrolled ? 'scrolled' : ''}`} role="navigation">
            <div className="nav-container">
                <a href="#hero" className="nav-logo">
                    <span className="logo-icon">▶</span>
                    <span className="logo-text">Cut Craft Media</span>
                </a>

                <div className="nav-contact-info" style={{ display: 'flex', gap: '20px', marginLeft: 'auto', marginRight: '30px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <span className="nav-info-item" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{ fontSize: '1rem' }}>📧</span>
                        <a href="mailto:kishore3106avenger@gmail.com" style={{ color: 'inherit' }}>kishore3106avenger@gmail.com</a>
                    </span>
                    <span className="nav-info-item" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <span style={{ fontSize: '1rem' }}>📞</span>
                        <a href="tel:+918524083106" style={{ color: 'inherit' }}>+91 8524083106</a>
                    </span>
                </div>

                <button
                    className={`nav-toggle ${isMenuOpen ? 'active' : ''}`}
                    onClick={toggleMenu}
                    aria-label="Toggle navigation"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <div className={`nav-backdrop ${isMenuOpen ? 'visible' : ''}`} onClick={closeMenu}></div>

                <ul className={`nav-menu ${isMenuOpen ? 'open' : ''}`} role="menubar">
                    <li role="none"><a href="#hero" className="nav-link" onClick={closeMenu}>Home</a></li>
                    <li role="none"><a href="#portfolio" className="nav-link" onClick={closeMenu}>Portfolio</a></li>
                    <li role="none"><a href="#about" className="nav-link" onClick={closeMenu}>About</a></li>
                    <li role="none"><a href="#services" className="nav-link" onClick={closeMenu}>Services</a></li>
                    <li role="none">
                        <a
                            href="https://drive.google.com/file/d/1CRnq6-danNX0WSTgk0iqKe5hUQ7dNwW0/view?usp=drivesdk"
                            target="_blank"
                            className="nav-link"
                            rel="noreferrer"
                        >
                            Download CV
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
