import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <div className="logo">
                            StuTrack<span className="dot">.</span>
                        </div>
                        <p>
                            The #1 productivity app for students preparing for competitive exams.
                            Track, study, win.
                        </p>
                    </div>

                    <div className="footer-links">
                        <div className="link-column">
                            <h4>Product</h4>
                            <a href="#features">Features</a>
                            <a href="#pricing">Pricing</a>
                            <a href="#">Download</a>
                            <a href="#">Changelog</a>
                        </div>
                        <div className="link-column">
                            <h4>Community</h4>
                            <a href="#">Discord</a>
                            <a href="#">Telegram</a>
                            <a href="#">Twitter</a>
                            <a href="#">Instagram</a>
                        </div>
                        <div className="link-column">
                            <h4>Company</h4>
                            <a href="#">About Us</a>
                            <a href="#">Contact</a>
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms of Service</a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} StuTrack Inc. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
