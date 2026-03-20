import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  // Slider images data
  const sliderImages = [
    {
      id: 1,
      url: '/images/slider/hospital-building.jpg',
      alt: 'Nepalgunj Neuro Hospital Building'
    },
    {
      id: 2,
      url: '/images/slider/operation.jpg',
      alt: 'Modern Operation Theater'
    },
    {
      id: 3,
      url: '/images/slider/icu-unit.jpg',
      alt: 'ICU Unit'
    },
    {
      id: 4,
      url: '/images/slider/chairperson-banner.jpg',
      alt: 'Our Neuro Team '
    },
    {
      id: 5,
      url: '/images/slider/patient-care.jpg',
      alt: 'Patient Care'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [callbackForm, setCallbackForm] = useState({
    name: '',
    phone: ''
  });
  const [callbackLoading, setCallbackLoading] = useState(false);

  // Auto slide change
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  // Callback form handlers
  const handleCallbackChange = (e) => {
    setCallbackForm({
      ...callbackForm,
      [e.target.name]: e.target.value
    });
  };

  const handleCallbackSubmit = async (e) => {
    e.preventDefault();
    setCallbackLoading(true);
    
    console.log('Callback Request:', callbackForm);
    
    setTimeout(() => {
      alert(`Thank you ${callbackForm.name}! We will call you back on ${callbackForm.phone} within 24 hours.`);
      setCallbackForm({ name: '', phone: '' });
      setCallbackLoading(false);
    }, 1000);
  };

  // Doctors data with photos
  const doctors = [
    {
      id: 1,
      name: "Dr. Joshan Neupane",
      qualification: "MBBS (KU), MS (KEMU, Pak)",
      specialization: "Consultant Neuro Surgeon",
      experience: "15+ years",
      photo: "/images/doctors/doctor consltant.jpg"
    },
    {
      id: 2,
      name: "Dr. Sunil Pradhan",
      qualification: "MBBS, MS Registrar",
      specialization: "Neurosurgery/Registrar",
      experience: "12+ years",
      photo: "/images/doctors/sunil pradhan .png"
    },
    {
      id: 3,
      name: "Dr. Dipti Kafle",
      qualification: "MBBS, MD (Psychiatry)",
      specialization: "Consultant Psychiatrist",
      experience: "10+ years",
      photo: "/images/doctors/dipti mam.jpg"
    },
    {
      id: 4,
      name: "Dr. Saurav Hamal",
      qualification: "MBBS, MD, DM (Nephrology)",
      specialization: "Nephrology",
      experience: "8+ years",
      photo: "/images/doctors/saurav hamal.png"
    }
  ];

  return (
    <div className="home-container">
      {/* Hero Section with Slider */}
      <section className="hero-section">
        {/* Slider Images */}
        <div className="slider-container">
          {sliderImages.map((image, index) => (
            <div
              key={image.id}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
            >
              <img 
                src={image.url} 
                alt={image.alt}
                className="slide-image"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/1920x1080/1a4d2a/ffffff?text=Hospital+Image';
                }}
              />
              <div className="slide-overlay"></div>
            </div>
          ))}

          {/* Slider Controls */}
          <button className="slider-control prev" onClick={prevSlide}>❮</button>
          <button className="slider-control next" onClick={nextSlide}>❯</button>

          {/* Slider Dots */}
          <div className="slider-dots">
            {sliderImages.map((_, index) => (
              <span
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              ></span>
            ))}
          </div>
        </div>

        {/* Hero Content */}
        <div className="hero-content">
          <h1>Nepalgunj Neuro Hospital</h1>
          <p className="hero-subtitle">Advanced Neuroscience & Multispecialty Care</p>
          <div className="hero-buttons">
            <Link to="/appointment" className="btn btn-primary">Book Appointment</Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="about-preview">
        <div className="container">
          <h2>About Nepalgunj Neuro Hospital</h2>
          <p className="section-description">
            We are the premier neurological and multispecialty healthcare institution in Mid-Western Nepal, 
            providing world-class medical care with compassion and excellence.
          </p>
          <Link to="/about" className="btn btn-outline">Learn More</Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <h2>Our Specialties</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🧠</div>
              <h3>Neurology</h3>
              <p>Expert care for stroke, epilepsy, headache disorders, and movement disorders</p>
              <Link to="/centres" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card">
              <div className="service-icon">🔬</div>
              <h3>Neurosurgery</h3>
              <p>Advanced surgical interventions for brain and spine conditions</p>
              <Link to="/centres" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card">
              <div className="service-icon">📊</div>
              <h3>Neuroimaging</h3>
              <p>State-of-the-art diagnostic imaging including MRI, CT scan, and EEG</p>
              <Link to="/centres" className="service-link">Learn More →</Link>
            </div>
            <div className="service-card">
              <div className="service-icon">💪</div>
              <h3>Neurorehabilitation</h3>
              <p>Comprehensive rehabilitation programs for neurological recovery</p>
              <Link to="/centres" className="service-link">Learn More →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Expert Doctors Section with Photos */}
      <section className="doctors-section">
        <div className="container">
          <h2>Our Expert Doctors</h2>
          <p className="section-subtitle">Meet our team of highly qualified and experienced medical professionals</p>
          
          <div className="doctors-grid-photo">
            {doctors.map(doctor => (
              <div key={doctor.id} className="doctor-card-photo">
                <div className="doctor-photo-frame">
                  <img 
                    src={doctor.photo} 
                    alt={doctor.name}
                    className="doctor-photo"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://via.placeholder.com/300x300/1a4d2a/ffffff?text=Doctor';
                    }}
                  />
                </div>
                <div className="doctor-info-photo">
                  <h3>{doctor.name}</h3>
                  <p className="doctor-specialization">{doctor.specialization}</p>
                  <p className="doctor-qualification">{doctor.qualification}</p>
                  <p className="doctor-experience">{doctor.experience}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="view-all-doctors">
            <Link to="/our-team" className="btn btn-primary">View All Doctors</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">👨‍⚕️</div>
              <h3>Expert Doctors</h3>
              <p>Highly qualified neurologists and neurosurgeons with years of experience</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🏥</div>
              <h3>Modern Technology</h3>
              <p>Latest medical equipment and diagnostic tools</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🚑</div>
              <h3>24/7 Emergency</h3>
              <p>Round-the-clock emergency services for neurological conditions</p>
            </div>
            <div className="feature">
              <div className="feature-icon">❤️</div>
              <h3>Compassionate Care</h3>
              <p>Patient-centered approach with personalized treatment</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & REQUEST A CALL BACK SECTION */}
      <section className="contact-callback-section">
        <div className="container">
          <div className="contact-callback-wrapper">
            {/* Contact Us Box */}
            <div className="contact-box">
              <div className="contact-icon">📞</div>
              <h3>Contact Us</h3>
              <p className="contact-phone">+977 9749979999</p>
              <p className="contact-phone">081-535777</p>
              <p className="contact-email">info@nepalgunjneurohospital.com</p>
              <p className="contact-address">Bank Line, Nepalgunj, Banke</p>
              <Link to="/contact" className="btn-contact">Get Directions →</Link>
            </div>

            {/* OR Divider */}
            <div className="or-divider">
              <span>OR</span>
            </div>

            {/* Request a Call Back Box */}
            <div className="callback-box">
              <div className="callback-icon">📱</div>
              <h3>Request a Call Back</h3>
              <p>Have questions? We'll call you within 24 hours.</p>
              <form onSubmit={handleCallbackSubmit} className="callback-form">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={callbackForm.name}
                  onChange={handleCallbackChange}
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={callbackForm.phone}
                  onChange={handleCallbackChange}
                  required
                />
                <button 
                  type="submit" 
                  className="btn-callback"
                  disabled={callbackLoading}
                >
                  {callbackLoading ? 'Sending...' : 'Request Call Back →'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;