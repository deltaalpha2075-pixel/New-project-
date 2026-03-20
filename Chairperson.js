import React from 'react';
import { Link } from 'react-router-dom';
import './Chairperson.css';

function Chairperson() {
  return (
    <div className="chairperson-page">
      {/* Banner Section with Photo */}
      <div className="chairperson-banner-with-photo">
        <img 
          src="/images/chairperson-banner.jpg" 
          alt="Chairperson Banner" 
          className="banner-image"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop';
          }}
        />
        <div className="banner-overlay"></div>
        <h1 className="banner-text">Chairman Message</h1>
      </div>

      {/* Main Content Container */}
      <div className="chairperson-main-content">
        {/* Left Side - Large Photo */}
        <div className="chairperson-photo-large">
          <div className="photo-frame-large">
            <img 
              src="/images/chairperson.jpg" 
              alt="Nisha Humagain" 
              className="chairperson-img-large"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/400x500/1a4d2a/ffffff?text=Nisha+Humagain';
              }}
            />
          </div>
          <div className="photo-caption-large">
            <h2>Nisha Humagain</h2>
            <p className="position">Chairman </p>
            <p className="hospital-name-bottom">Nepalgunj Neuro Hospital</p>
          </div>
        </div>

        {/* Right Side - Square Message Box */}
        <div className="message-square-box">
          <div className="message-square-content">
            <p className="greeting-square">Dear Visitors,</p>
            
            <p>
              Welcome to <strong>Nepalgunj Neuro Hospital</strong>. Since our establishment, 
              our mission has been to provide advanced, compassionate, and reliable care to our community.
            </p>

            <p>
              It is my privilege to serve as Chairman of this institution, where compassion meets 
              clinical excellence. From our humble beginnings to becoming one of the region's leading 
              medical centres, our journey has been guided by a single purpose: to serve every patient
            </p> 
            <p>
              At Nepalgunj Neuro Hospital, we believe healthcare is more than treatment; it is listening, 
              understanding, and supporting patients and their families throughout their healing journey. 
              We combine world-class expertise with modern technology to deliver safe and effective care.
            </p>

            <p>
              Our team of dedicated doctors, nurses, and healthcare professionals works tirelessly to 
              maintain the highest standards of excellence, ethics, and innovation. Whether in preventive 
              care, complex surgery, or rehabilitation, we strive to restore health and improve lives.
            </p>

            <p>
              Thank you for trusting us with your care. On behalf of our entire team, I assure you that 
              we will continue to serve with dedication, empathy, and an unwavering commitment to excellence.
            </p>

            <div className="signature-square">
              <p className="regards-square">Warm regards,</p>
              <p className="name-square">Nisha Humagain</p>
              <p className="title-square">Chairman</p>
              <p className="hospital-name-bottom"><strong> Nepalgunj Neuro Hospital </strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chairperson;