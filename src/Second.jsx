import React from 'react'
import './Second.css'
import AshwiniImage from './assets/Ashwini.png';
import NicholaImage from './assets/Nichola.png';
function Second() {
    const steps = [
    { number: 1, text: 'Submit Intake Form' },
    { number: 2, text: 'We do the search and curation for list of jobs' },
    { number: 3, text: 'You approve, we do the tedious part (applying)' },
    { number: 4, text: 'You get the interviews' },
  ];
  return (
    <>
    <div className="second-section-container">
      
      {/* 🚀 How We Work Section */}
      <div className="how-we-work-section">
        <h2 className="section-title">How we work?</h2>
        
        <div className="process-steps">
          {steps.map((step, index) => (
            <div key={index} className="process-step-item">
              <div className="step-number-circle">
                {step.number}
              </div>
              <p className="step-text">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
      {/* 👤 About Us Section */}
      <div className="about-us-section">
        <div className="about-us-content">
          <h2 className="about-us-title">About Us</h2>
          
          {/* Ashwini Profile */}
          <div className="profile-card">
            <div className="profile-image-container">
              {/* Replace with actual Ashwini image */}
              <img src={AshwiniImage} alt="Ashwini - Founder of mobuisengine.ai" className="profile-image" />
              <a href="#" className="linkedin-button">in</a>
            </div>
            <div className="profile-details">
              <p>
                Ashwini is the founder of mobuisengine.ai. He is an accomplished senior executive with over 20 years of experience in cloud technology, product strategy, and go-to-market. He has held senior leadership experience at Google and JP Morgan. Ashwini held various product and GTM roles. Ashwini is an MBA holder from Yale University.
              </p>
              <p className="mt-4">
                Ashwini’s vision for Mobius is to give job seekers a significant advantage in securing the roles of their dreams.
              </p>
            </div>
          </div>
          {/* Nicole Profile */}
          <div className="profile-card">
            <div className="profile-image-container">
              {/* Replace with actual Nicole image */}
              <img src={NicholaImage} alt="Nicole - Executive Coach" className="profile-image" />
              <a href="#" className="linkedin-button">in</a>
            </div>
            <div className="profile-details">
              <p>
                Nicole is an Executive Coach at Mobius specializing in resume builds and career advisory.
              </p>
              <p className="mt-4">
                With a B.S. in Business Administration from UC Berkeley and 7+ years of experience helping others to successfully land roles, Nicole knows how the proper positioning opens doors. She takes a targeted, results-driven approach to help clients confidently stand out and land roles that they never thought were possible.
              </p>
            </div>
          </div>
          <div className="about-us-footer">
            <a href="#" className="footer-link">Learn more about our Board of Advisors →</a>
            <a href="#" className="footer-link">Follow us on our LinkedIn page →</a>
          </div>

        </div>
      </div>
    </div>
    </>
    
  )
}

export default Second