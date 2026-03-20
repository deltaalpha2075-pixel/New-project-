import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>नेपालगन्ज न्यूरो हस्पिटल</h3>
            <p>एडभान्स न्यूरोसाइन्स केयर</p>
          </div>
          
          <div className="footer-section">
            <h3>सम्पर्क</h3>
            <p>फोन: +977-985-8023456</p>
            <p>इमेल: info@nepalgunjneuro.com</p>
          </div>
          
          <div className="footer-section">
            <h3>लिङ्कहरू</h3>
            <p><Link to="/about">हाम्रो बारेमा</Link></p>
            <p><Link to="/contact">सम्पर्क</Link></p>
            <p><Link to="/appointment">एपोइन्टमेन्ट</Link></p>
            <p><Link to="/superadmin/login" className="admin-link">सुपर एडमिन</Link></p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; २०२६ नेपालगन्ज न्यूरो हस्पिटल। सबै अधिकार सुरक्षित।</p>
          <p className="admin-login-link">
            <Link to="/superadmin/login">सुपर एडमिन लगइन</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;