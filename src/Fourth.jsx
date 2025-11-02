import React from 'react'
import './Fourth.css'
function Fourth() {
    const tiers = [
        {
            name: 'April Promo',
            price: '$35',
            frequency: '/week',
            isPopular: false,
            features: [
                'Curated jobs from IM+ listings, refreshed every 48 hours',
                'Up to 20 human-applied roles per week (no bots, no fluff - just real company sites)',
                'Need more? Add extra apps for just $1.5 each',
                'Your own dedicated application analyst',
                'Personalized with up to 10 filters & 5 job titles',
            ]
        },
        {
            name: 'Starter',
            price: '$50',
            frequency: '/week',
            isPopular: true,
            features: [
                'All the perks of the Promo Plan, plus:',
                'Resume review & story-focused feedback',
                'Dedicated search specialist',
                'Up to 50 job apps/week',
                'Extra apps at $1.5 each',
                'Analyst support within 6 hours (SLA/PST hours)',
            ]
        },
        {
            name: 'Plus',
            price: '$100',
            frequency: '/week',
            isPopular: false,
            features: [
                'Everything in Starter, with more muscle:',
                'Up to 75 apps/week',
                'Apply to 15 job titles',
                'Analyst + full application team on Pacific hours',
            ]
        },
    ];
    const advanceTier = {
        title: 'Advance',
        subtitle: 'Top-tier support for serious job hunters:',
        price: '$150',
        frequency: '/week',
        features: [
            'Everything in Plus',
            'Custom Resumes & Cover Letters',
            '20 fully customized applications/week',
            'Help with complex job searches',
            'Access to senior resume experts, Founder & Exec Coaches',
        ]
    };
    const Checkmark = () => <span className="checkmark">✓</span>;

  return (
    <>
    <div className="fourth-section-container">
            <h2 className="section-title">Job Application Service Plans</h2>

            {/* 💸 Three Tier Cards */}
            <div className="tier-cards-container">
                {tiers.map((tier, index) => (
                    <div key={index} className="pricing-card">
                        {tier.isPopular && <div className="popular-tag">Popular</div>}
                        <h3 className="tier-name">{tier.name}</h3>
                        <div className="price-box">
                            <span className="price-amount">{tier.price}</span>
                            <span className="price-frequency">{tier.frequency}</span>
                        </div>
                        <ul className="feature-list">
                            {tier.features.map((feature, fIndex) => (
                                <li key={fIndex}>
                                    <Checkmark /> {feature}
                                </li>
                            ))}
                        </ul>
               <button className="get-started-button">Get Started →</button>
                    </div>
                ))}
            </div>         
            <div className="advance-tier-container">
                <div className="advance-content-left">
                    <h3 className="advance-title">{advanceTier.title}</h3>
                    <p className="advance-subtitle">{advanceTier.subtitle}</p>
                    <div className="advance-features">
                        {advanceTier.features.map((feature, index) => (
                            <div key={index} className="advance-feature-item">
                                <Checkmark /> {feature}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="advance-content-right">
                    <div className="price-box">
                        <span className="price-amount">{advanceTier.price}</span>
                        <span className="price-frequency">{advanceTier.frequency}</span>
                    </div>
                    <button className="get-started-button">Get Started →</button>
                </div>
            </div>
        </div>
    </>
  )
}

export default Fourth