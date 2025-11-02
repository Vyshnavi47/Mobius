import React from 'react';
import './Final.css'; // Import the corresponding CSS file
// We'll use simple text/icons for the logo and social links for simplicity.

const Final = () => {
    return (
        <div className="footer-section-container">
            
            {/* 📞 Contact Us CTA Bar */}
            <div className="contact-cta-bar">
                <div className="cta-content">
                    <div className="cta-text">
                        <span className="cta-question">STILL HAVE DOUBTS?</span>
                        <span className="cta-action">Contact us</span>
                    </div>
                    <a href="#" className="cta-arrow-button">
                        →
                    </a>
                </div>
            </div>

            {/* 📝 Main Footer */}
            <div className="main-footer">
                <div className="footer-content">
                    
                    {/* Logo and Copyright */}
                    <div className="footer-logo-area">
                        {/* Placeholder for the MobiusEngine Logo */}
                        <div className="mobius-logo">
                            <span className="logo-icon">M</span>
                            <span className="logo-text">MobiusEngine</span>
                        </div>
                    </div>

                    <div className="footer-details-grid">
                        
                        {/* Address */}
                        <div className="footer-column">
                            <h4 className="column-title">Address</h4>
                            <p>1875 Mission St Ste 103, #450</p>
                            <p>San Francisco, CA 94103</p>
                        </div>
                        
                        {/* Email */}
                        <div className="footer-column">
                            <h4 className="column-title">Email</h4>
                            <a href="mailto:finance@mobiusengine.ai" className="footer-link-text">
                                finance@mobiusengine.ai
                            </a>
                        </div>

                        {/* Telephone */}
                        <div className="footer-column">
                            <h4 className="column-title">Telephone</h4>
                            <a href="tel:650-889-6026" className="footer-link-text">
                                650-889-6026
                            </a>
                        </div>
                        
                        {/* Socials */}
                        <div className="footer-column">
                            <h4 className="column-title">Socials</h4>
                            <div className="social-links">
                                <a href="#" className="social-icon">in</a>
                                <a href="#" className="social-icon">in</a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom-bar">
                    <p className="copyright-text">© 2023 Mobiuservices LLC</p>
                    <div className="policy-links">
                        <a href="#" className="policy-link">Terms & Conditions</a>
                        <a href="#" className="policy-link">Privacy Policy</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Final;