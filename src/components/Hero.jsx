import React from 'react';
import './Hero.css';
import heroMockup from '../assets/hero_mockup.png';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <div className="badge">🚀 Ace your exams</div>
                    <h1>
                        Track smarter. <br />
                        <span className="gradient-text">Study better.</span> <br />
                        Win your exam.
                    </h1>
                    <p className="hero-subtitle">
                        A simple app that keeps students consistent, accountable, and focused.
                        Stop procrastinating and start winning.
                    </p>
                    <div className="hero-actions">
                        <button className="btn-primary btn-lg">Download StuTrack</button>
                        <button className="btn-secondary btn-lg">Join the Community</button>
                    </div>
                    <div className="hero-stats">
                        <div className="stat-item">
                            <span className="stat-number">10k+</span>
                            <span className="stat-label">Students</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">4.8</span>
                            <span className="stat-label">App Store</span>
                        </div>
                    </div>
                </div>
                <div className="hero-image">
                    <div className="blob"></div>
                    <img src={heroMockup} alt="StuTrack App Interface" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
