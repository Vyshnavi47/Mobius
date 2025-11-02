import React from 'react'
import './Fifth.css'
function Fifth() {
    const coachingPlans = [
        {
            title: 'Resume Rebuild',
            subtitle: 'Crafted for senior to VP-level professionals ready for their next big step.',
            price: '$1000',
            duration: 'one time',
            features: [
                '3× 30-min coaching',
                'Focused on storytelling, not just formatting',
                'Analyst + full application team on Pacific hours',
                'Tailored to your target industry, company, or role',
                'Direct work with our co-founder (ex-Google, JP Morgan)',
                'Executive coaching from UC Berkeley alum with 10+ yrs experience',
                'Resume Rebuild portfolio available upon request',
            ]
        },
        {
            title: 'Interview Prep',
            subtitle: 'Two sessions to sharpen your story, confidence, and clarity — fast.',
            price: '$500',
            duration: 'one time',
            features: [
                '2× 45-min live coaching with our co-founder',
                'Real-time, practical feedback',
                'Build clarity, empathy & executive presence',
                'For senior and leadership roles — technical & non-technical',
            ]
        },
    ];
    const Checkmark = () => <span className="checkmark">✓</span>;

  return (
    <>
    <div className="fifth-section-container">
            <div className="coaching-header">
                <h2 className="coaching-title">Resume Building & Coaching</h2>
                <p className="coaching-subtitle">
                    Let's talk about where you're headed — and how your resume can get you there.
                    <a href="#" className="schedule-link"> Schedule a call to get started.</a>
                </p>
            </div>
            <div className="coaching-cards-container">
                {coachingPlans.map((plan, index) => (
                    <div key={index} className="coaching-card">
                        <h3 className="plan-title">{plan.title}</h3>
                        <p className="plan-subtitle">{plan.subtitle}</p>
                        
                        <div className="price-box">
                            <span className="price-amount">{plan.price}</span>
                            <span className="price-duration">{plan.duration}</span>
                        </div>
                        
                        <ul className="feature-list">
                            {plan.features.map((feature, fIndex) => (
                                <li key={fIndex}>
                                    <Checkmark /> {feature}
                                </li>
                            ))}
                        </ul>
             <button className="get-started-button">Get Started →</button>
                    </div>
                ))}
            </div>
        </div>           
    </>
  )
}

export default Fifth