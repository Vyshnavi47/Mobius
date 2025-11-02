import React from 'react'
import './Third.css'
function Third() {
    const testimonials = [
    { name: 'Holly', title: 'senior executive', interviews: 10, offer: true },
    { name: 'Holly', title: 'senior executive', interviews: 10, offer: true },
    { name: 'Holly', title: 'senior executive', interviews: 10, offer: true },
  ];
  const advantages = [
    { 
      title: 'Tried, Tested, Trusted', 
      icon: '🤝', // Placeholder for hand/heart icon
      description: 'Built by folks with 40+ years in tech and hiring — we know the game, and we’ve got your back.' 
    },
    { 
      title: 'Real People, Real Help', 
      icon: '👤', // Placeholder for person icon
      description: 'A hands-on team that actually cares, guiding you through every twist in your career path.' 
    },
    { 
      title: 'Beat the Line', 
      icon: '⭐', // Placeholder for star icon
      description: 'We search, shortlist, and apply for you, so your name shows up first — every single day.' 
    },
  ];
  return (
    <>
    <div className="third-section-container">
      
      {/* 🗣️ Testimonials Section */}
      <div className="testimonials-section">
        <h2 className="section-title">What our clients have to say</h2>
        
        <div className="testimonial-cards-container">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="video-placeholder">
                <div className="play-button">▶</div>
              </div>
              <div className="testimonial-text-box">
                <p>
                  {testimonial.name} is a **{testimonial.title}** who got over **{testimonial.interviews} job interviews** and an offer she accepted
                </p>
                <a href="#" className="arrow-button">
                  <span className="arrow">↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="testimonial-actions">
          <button className="customer-button light-button">More customer testimonials ↗</button>
          <button className="customer-button dark-button">Get Started →</button>
        </div>
      </div>
      
      {/* --- */}

      {/* ❓ Why Choose Us Section */}
      <div className="why-choose-us-section">
        <h2 className="section-title">Why Choose Us?</h2>
        
        <div className="advantages-container">
          {advantages.map((advantage, index) => (
            <div key={index} className="advantage-card">
              <div className="advantage-icon-box">{advantage.icon}</div>
              <h3 className="advantage-title">{advantage.title}</h3>
              <p className="advantage-description">{advantage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  )
}

export default Third