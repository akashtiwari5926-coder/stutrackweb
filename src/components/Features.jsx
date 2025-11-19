import React from 'react';
import './Features.css';
import featureStreak from '../assets/feature_streak.png';
import featureAnalytics from '../assets/feature_analytics.png';

const features = [
    {
        title: "Smart Streaks",
        desc: "Don't break the chain. Our streak system is designed to keep you addicted to progress.",
        image: featureStreak,
        color: "#FF6B6B"
    },
    {
        title: "Visual Analytics",
        desc: "See exactly where your time goes. Identify weak spots and fix them instantly.",
        image: featureAnalytics,
        color: "#4D96FF"
    },
    {
        title: "Daily Task Structure",
        desc: "Plan your day in seconds. Prioritize what matters and ignore the noise.",
        icon: "📝",
        color: "#6BCB77"
    },
    {
        title: "AI Guidance",
        desc: "Get personalized study tips based on your performance and goals.",
        icon: "🤖",
        color: "#FFD93D"
    },
    {
        title: "Push Notifications",
        desc: "Gentle reminders that actually work. Customizable to your schedule.",
        icon: "🔔",
        color: "#A06CD5"
    },
    {
        title: "Personalized Avatars",
        desc: "Unlock cool avatars and themes as you hit your study milestones.",
        icon: "🎨",
        color: "#FF9F43"
    }
];

const Features = () => {
    return (
        <section id="features" className="features">
            <div className="container">
                <div className="section-header">
                    <div className="badge">Everything you need</div>
                    <h2>Built for high performance</h2>
                    <p>Tools that adapt to your study style, not the other way around.</p>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card" style={{ '--accent-color': feature.color }}>
                            <div className="feature-icon-wrapper">
                                {feature.image ? (
                                    <img src={feature.image} alt={feature.title} className="feature-img" />
                                ) : (
                                    <span className="feature-icon">{feature.icon}</span>
                                )}
                            </div>
                            <h3>{feature.title}</h3>
                            <p>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
