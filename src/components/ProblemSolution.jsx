import React from 'react';
import './ProblemSolution.css';

const ProblemSolution = () => {
    return (
        <section className="problem-solution">
            <div className="container">
                <div className="section-header">
                    <h2>Why do 90% of students fail to stay consistent?</h2>
                    <p>It's not lack of talent. It's lack of a system.</p>
                </div>

                <div className="comparison-grid">
                    <div className="card problem-card">
                        <div className="card-header">
                            <h3>🚫 The Struggle</h3>
                        </div>
                        <ul>
                            <li>
                                <span className="icon">😫</span>
                                <div>
                                    <strong>Procrastination Loop</strong>
                                    <p>Thinking about studying instead of actually studying.</p>
                                </div>
                            </li>
                            <li>
                                <span className="icon">📉</span>
                                <div>
                                    <strong>Inconsistency</strong>
                                    <p>Study 10 hours one day, 0 hours the next 3 days.</p>
                                </div>
                            </li>
                            <li>
                                <span className="icon">🤯</span>
                                <div>
                                    <strong>Overwhelm & Burnout</strong>
                                    <p>Too many resources, no clear path forward.</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="card solution-card">
                        <div className="card-header">
                            <h3>✅ The StuTrack Way</h3>
                        </div>
                        <ul>
                            <li>
                                <span className="icon">🔥</span>
                                <div>
                                    <strong>Smart Streaks</strong>
                                    <p>Gamified consistency that makes you want to show up.</p>
                                </div>
                            </li>
                            <li>
                                <span className="icon">📊</span>
                                <div>
                                    <strong>Visual Progress</strong>
                                    <p>See your growth daily. Addictive analytics.</p>
                                </div>
                            </li>
                            <li>
                                <span className="icon">🤖</span>
                                <div>
                                    <strong>AI Accountability</strong>
                                    <p>Gentle nudges to get you back on track.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProblemSolution;
