import React from 'react';
import './Community.css';
import avatar1 from '../assets/student_avatar_1.png';
import avatar2 from '../assets/student_avatar_2.png';

const testimonials = [
    {
        name: "Rohan K.",
        exam: "NEET Aspirant",
        text: "I used to waste 4 hours a day on Instagram. StuTrack's streak system literally saved my prep.",
        avatar: avatar1
    },
    {
        name: "Priya M.",
        exam: "UPSC Aspirant",
        text: "The analytics showed me I was ignoring Geography. Fixed it in 2 weeks. Best app ever.",
        avatar: avatar2
    },
    {
        name: "Arjun S.",
        exam: "JEE Advanced",
        text: "My squad keeps me accountable. If I don't study, I lose my rank. It works like magic.",
        avatar: avatar1 // Reusing for now
    }
];

const Community = () => {
    return (
        <section id="community" className="community">
            <div className="container">
                <div className="section-header">
                    <h2>Join the movement</h2>
                    <p>Thousands of students are winning their exams with StuTrack.</p>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((t, i) => (
                        <div key={i} className="testimonial-card">
                            <div className="testimonial-header">
                                <img src={t.avatar} alt={t.name} className="avatar-img" />
                                <div>
                                    <strong>{t.name}</strong>
                                    <span>{t.exam}</span>
                                </div>
                            </div>
                            <p>"{t.text}"</p>
                        </div>
                    ))}
                </div>

                <div className="community-cta">
                    <button className="btn-discord">Join Discord Server</button>
                    <button className="btn-telegram">Join Telegram Channel</button>
                </div>
            </div>
        </section>
    );
};

export default Community;
