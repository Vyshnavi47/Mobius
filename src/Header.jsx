import React from 'react'
import './Header.css'

function Header() {
  return (
    <>
    <div className="hero-container">
      
      {/* 🚀 Header/Navigation Bar */}
      <header className="hero-header">
        <div className="logo-brand">
          {/* Logo/Brand Name */}
          <span className="brand-text">
            MobuisEngine
          </span>
        </div>
        {/* Navigation Links */}
        <nav className="nav-links">
          {['Home', 'About Us', 'Plans', 'Testimonials', 'Privacy Policy'].map((item) => (
            <a key={item} href="#" className="nav-link">
              {item}
            </a>
          ))}
          <div className="more-dropdown">
            <a href="#" className="nav-link">
              More <span className="dropdown-arrow">&#9662;</span>
            </a>
            {/* Simple dropdown placeholder */}
            <div className="dropdown-content">
                <a href="#">Link 1</a>
            </div>
          </div>
        </nav>
        {/* Get Started Button */}
        <button className="get-started-btn">
          Get Started
        </button>
      </header>
      
      {/* --- Hero Content Section --- */}
      <div className="hero-content-wrapper">
        
        {/* 📋 Left Content: Headline and Call to Action */}
        <div className="hero-text-area">
          <h1 className="hero-headline">
            Land job interviews <br />
            <span className="headline-highlight">
              10x faster
            </span>
          </h1>
          <p className="hero-tagline">
            Custom-built resumes that match your goals, keywords, and recruiter expectations.
          </p>
          {/* Main CTA Button */}
          <button className="main-cta-btn">
            Get Started <span className="cta-arrow">→</span>
          </button>
        </div>

        {/* 📚 Right Content: E-Book Promo */}
        <div className="ebook-promo-area">
          {/* E-book image container with some 3D effect */}
          <div className="ebook-image-container">
             {/* E-book visual placeholder */}
             <div className="ebook-visual-placeholder">
                <div className="ebook-text">
                    <p className="year-text">2024 / 2025</p>
                    <p className="hiring-text">HIRING</p>
                    <p className="hiring-text">TRENDS</p>
                    <p className="guide-text">A job-seeker's guide to what to expect...</p>
                </div>
             </div>
             {/* Book Icon */}
             <div className="book-icon">
                 {/* SVG Icon for the book */}
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5S19.832 5.477 21 6.253v13C19.832 18.477 18.246 18 16.5 18s-3.332.477-4.5 1.253" />
                 </svg>
             </div>
          </div>
          
          {/* Download Text Link */}
          <a href="#" className="ebook-download-link">
             Download Free E-Book
          </a>
        </div>
      </div>
    </div>
    </>
  )
}

export default Header