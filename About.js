import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-container">
      {/* Header Section */}
      <div className="about-header animate-slide-down">
        <h1>About Nepalgunj Neuro Hospital</h1>
        <p className="subtitle">Excellence in Neuroscience & Multispecialty Care</p>
      </div>

      {/* Our Story Section */}
      <div className="story-section animate-fade-in">
        <div className="section-header">
          <h2>Our Story</h2>
          <div className="header-underline"></div>
        </div>
        <div className="story-content">
          <p>
            Established in <span className="highlight">2021</span>, Nepalgunj Neuro Hospital provides advanced, 
            patient-centred care with a strong commitment to compassion and hospitality. Our team of skilled 
            and dedicated doctors is known for modern treatment approaches, reliable service, and a supportive 
            environment that puts patients first.
          </p>
          <p>
            We design every treatment plan around each patient's needs, using the best of modern medicine to 
            support recovery from brain and spinal conditions. Along with neuro care, we offer multiple 
            departments and sub-specialty services to ensure complete care under one roof.
          </p>
          <p>
            At Nepalgunj Neuro Hospital, we believe healthcare encompasses more than treatment; it includes 
            comfort, guidance, and genuine support. From arrival to recovery, we aim to provide a warm, 
            welcoming, and stress-free experience.
          </p>
          <p className="mission-statement">
            Our goal is simple: to provide excellent medical care paired with exceptional hospitality, 
            ensuring every patient feels cared for, respected, and valued throughout their healing journey.
          </p>
        </div>
      </div>

      {/* Our Services Section */}
      <div className="services-section animate-slide-up">
        <div className="section-header">
          <h2>Our Services</h2>
          <div className="header-underline"></div>
        </div>
        <p className="services-tagline">Comprehensive healthcare services for all your needs</p>
        <div className="services-content">
          <p>
            Equipped with <span className="highlight">state-of-the-art technology</span> and modern infrastructure, 
            we offer advanced diagnostic and therapeutic services across departments such as:
          </p>
          
          <div className="departments-grid">
            <div className="dept-item">General Medicine</div>
            <div className="dept-item">Surgery</div>
            <div className="dept-item">Cardiology</div>
            <div className="dept-item">Neurology</div>
            <div className="dept-item">Orthopedics</div>
            <div className="dept-item">Pediatrics</div>
            <div className="dept-item">Gynecology</div>
            <div className="dept-item">Oncology</div>
            <div className="dept-item">Emergency Care</div>
            <div className="dept-item">Neuro Surgery</div>
            <div className="dept-item">Neuro Imaging</div>
            <div className="dept-item">Rehabilitation</div>
          </div>

          <p className="services-footer">
            At Nepalgunj Neuro Hospital, we are also committed to continuous medical education, research, 
            and quality improvement to ensure that we remain at the forefront of modern medicine. Whether 
            you visit us for a routine check-up or specialized treatment, our goal is always the same: to 
            provide you with the highest level of care, comfort, and confidence in your healthcare journey.
          </p>
        </div>
      </div>

      {/* Our Impact in Numbers Section */}
      <div className="impact-section animate-fade-in">
        <div className="section-header">
          <h2>Our Impact in Numbers</h2>
          <div className="header-underline"></div>
        </div>
        <p className="impact-tagline">Providing exceptional healthcare services to our community</p>
        
        <div className="impact-grid">
          <div className="impact-card">
            <div className="impact-number">19</div>
            <div className="impact-label">Doctors</div>
            <div className="impact-icon">👨‍⚕️</div>
          </div>
          <div className="impact-card">
            <div className="impact-number">24</div>
            <div className="impact-label">Specializations</div>
            <div className="impact-icon">🔬</div>
          </div>
          <div className="impact-card">
            <div className="impact-number">14</div>
            <div className="impact-label">Departments</div>
            <div className="impact-icon">🏥</div>
          </div>
          <div className="impact-card">
            <div className="impact-number">1707+</div>
            <div className="impact-label">Satisfied Patients</div>
            <div className="impact-icon">❤️</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;