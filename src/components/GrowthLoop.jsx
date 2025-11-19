import React from 'react';
import './GrowthLoop.css';

const GrowthLoop = () => {
    return (
        <section className="growth-loop">
            <div className="container">
                <div className="growth-content">
                    <div className="growth-text">
                        <h2>Don't study alone. <br />Build your squad.</h2>
                        <p>
                            Consistency is 10x easier when you have friends watching.
                            Invite your study buddies, challenge each other, and unlock exclusive rewards.
                        </p>

                        <div className="referral-steps">
                            <div className="step">
                                <div className="step-icon">💌</div>
                                <span>Invite Friends</span>
                            </div>
                            <div className="arrow">→</div>
                            <div className="step">
                                <div className="step-icon">🔥</div>
                                <span>Build Streaks</span>
                            </div>
                            <div className="arrow">→</div>
                            <div className="step">
                                <div className="step-icon">🎁</div>
                                <span>Earn Rewards</span>
                            </div>
                        </div>

                        <div className="share-buttons">
                            <button className="share-btn whatsapp">
                                Share on WhatsApp
                            </button>
                            <button className="share-btn instagram">
                                Share on Stories
                            </button>
                        </div>
                    </div>

                    <div className="growth-visual">
                        <div className="squad-card">
                            <div className="squad-header">
                                <span>🏆 Top Squads</span>
                            </div>
                            <div className="squad-list">
                                <div className="squad-item">
                                    <div className="avatar-stack">
                                        <div className="avatar">A</div>
                                        <div className="avatar">B</div>
                                        <div className="avatar">C</div>
                                    </div>
                                    <div className="squad-info">
                                        <strong>Physics Phantoms</strong>
                                        <span>45 Day Streak</span>
                                    </div>
                                </div>
                                <div className="squad-item">
                                    <div className="avatar-stack">
                                        <div className="avatar">X</div>
                                        <div className="avatar">Y</div>
                                    </div>
                                    <div className="squad-info">
                                        <strong>UPSC Warriors</strong>
                                        <span>32 Day Streak</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GrowthLoop;
