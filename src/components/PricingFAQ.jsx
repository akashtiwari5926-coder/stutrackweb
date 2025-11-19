import React, { useState } from 'react';
import './PricingFAQ.css';

const faqs = [
    {
        q: "Is StuTrack free?",
        a: "Yes! The core features (streaks, tasks, basic analytics) are 100% free forever. We have a Premium plan for advanced AI features."
    },
    {
        q: "Will my streak reset if I miss a day?",
        a: "You get 1 'Freeze' per week on the free plan. Premium users get unlimited freezes (but we encourage you not to use them!)."
    },
    {
        q: "Can I use it for any exam?",
        a: "Absolutely. StuTrack is exam-agnostic. Whether it's NEET, UPSC, or just school exams, it works for everyone."
    }
];

const PricingFAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="pricing" className="pricing-faq">
            <div className="container">
                <div className="pricing-section">
                    <div className="section-header">
                        <h2>Simple, Student-Friendly Pricing</h2>
                    </div>
                    <div className="pricing-card">
                        <div className="plan-tag">Most Popular</div>
                        <h3>Free Forever</h3>
                        <div className="price">₹0<span>/month</span></div>
                        <ul className="features-list">
                            <li>✅ Unlimited Tasks</li>
                            <li>✅ Basic Analytics</li>
                            <li>✅ Streak System</li>
                            <li>✅ Community Access</li>
                        </ul>
                        <button className="btn-primary btn-full">Start for Free</button>
                        <p className="premium-teaser">Premium coming soon with AI Tutor & Advanced Stats.</p>
                    </div>
                </div>

                <div className="faq-section">
                    <h3>Frequently Asked Questions</h3>
                    <div className="faq-list">
                        {faqs.map((faq, index) => (
                            <div key={index} className={`faq-item ${openIndex === index ? 'open' : ''}`} onClick={() => toggleFAQ(index)}>
                                <div className="faq-question">
                                    {faq.q}
                                    <span className="toggle-icon">+</span>
                                </div>
                                <div className="faq-answer">
                                    {faq.a}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PricingFAQ;
