import React from 'react';
import './SocialProof.css';

const SocialProof = () => {
    return (
        <section className="social-proof">
            <div className="container">
                <p className="proof-label">Trusted by students preparing for</p>
                <div className="exam-logos">
                    <span className="exam-tag">NEET</span>
                    <span className="exam-tag">JEE</span>
                    <span className="exam-tag">UPSC</span>
                    <span className="exam-tag">CAT</span>
                    <span className="exam-tag">CLAT</span>
                    <span className="exam-tag">Boards</span>
                </div>
            </div>
        </section>
    );
};

export default SocialProof;
