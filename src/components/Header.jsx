import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <div className="logo">
                    StuTrack<span className="dot">.</span>
                </div>

                <nav className="nav-desktop">
                    <a href="#features">Features</a>
                    <a href="#community">Community</a>
                    <a href="#pricing">Pricing</a>
                </nav>

                <div className="header-actions">
                    <button className="btn-secondary">Log In</button>
                    <button className="btn-primary">Download App</button>
                </div>
            </div>
        </header>
    );
};

export default Header;
