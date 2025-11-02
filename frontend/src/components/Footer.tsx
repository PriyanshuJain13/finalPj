import React from 'react';
import '../styles/footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About Arthub</h3>
            <p>Your premier destination for discovering and purchasing original artwork.</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <p><a href="/search">Browse Artwork</a></p>
            <p><a href="/community">Community</a></p>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: infosys@arthub.com</p>
            <p>Phone: (555) 123-4567</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Arthub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;