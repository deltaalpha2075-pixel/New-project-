import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './header.css';

function Header() {
  const [showAboutDropdown, setShowAboutDropdown] = useState(false);
  const [showCentreDropdown, setShowCentreDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAboutDropdownOpen, setMobileAboutDropdownOpen] = useState(false);
  const [mobileCentreDropdownOpen, setMobileCentreDropdownOpen] = useState(false);
  const [mobileCentreNestedOpen, setMobileCentreNestedOpen] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const handleDropdownClick = (path) => {
    navigate(path);
    setShowAboutDropdown(false);
    setShowCentreDropdown(false);
    setMobileMenuOpen(false);
    setMobileAboutDropdownOpen(false);
    setMobileCentreDropdownOpen(false);
    setMobileCentreNestedOpen({});
    document.body.style.overflow = 'auto';
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    if (!mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileAboutDropdownOpen(false);
    setMobileCentreDropdownOpen(false);
    setMobileCentreNestedOpen({});
    document.body.style.overflow = 'auto';
  };

  const toggleMobileNested = (centreId) => {
    setMobileCentreNestedOpen(prev => ({
      ...prev,
      [centreId]: !prev[centreId]
    }));
  };

  // Centre Items Data
  const centreItems = [
    { id: 1, category: "Heart & Vascular Care", icon: "❤️", desc: "Cardiology, Cardiac Surgery" },
    { id: 2, category: "Brain & Nerve Care", icon: "🧠", desc: "Neurology, Neurosurgery" },
    { id: 3, category: "Digestive & Liver Care", icon: "🫁", desc: "Gastroenterology, Hepatology" },
    { id: 4, category: "General & Minimal Access Surgery", icon: "🔬", desc: "Laparoscopic, Bariatric Surgery" },
    { id: 5, category: "Kidney & Urinary Care", icon: "🧫", desc: "Nephrology, Urology" },
    { id: 6, category: "Pain & Anaesthesia Services", icon: "💉", desc: "Pain Management, Critical Care" },
    { id: 7, category: "Critical Care & Emergency", icon: "🚑", desc: "Emergency Medicine, ICU" },
    { id: 8, category: "Dental & Oral Care", icon: "🦷", desc: "General Dentistry, Oral Surgery" },
    { id: 9, category: "Diagnostics & Imaging", icon: "📊", desc: "MRI, CT Scan, Ultrasound" },
    { id: 10, category: "Ear, Nose & Throat", icon: "👂", desc: "Otology, Rhinology" },
    { id: 11, category: "Eye Care", icon: "👁️", desc: "Cataract, Glaucoma" },
    { id: 12, category: "General Medicine", icon: "💊", desc: "Internal Medicine" },
    { id: 13, category: "Pain Management & Palliative", icon: "🤕", desc: "Pain Clinic, Palliative Care" },
    { id: 14, category: "Plastic & Aesthetic Surgery", icon: "✨", desc: "Cosmetic, Reconstructive" },
    { id: 15, category: "Rehabilitation & Sports", icon: "💪", desc: "Physical Therapy, Sports Medicine" },
    { id: 16, category: "Speciality Clinics", icon: "🏨", desc: "Diabetes, Thyroid, Asthma" },
    { id: 17, category: "Dialysis with Ventilator", icon: "💧", desc: "Hemodialysis, Ventilator Support" }
  ];

  return (
    <header className="hospital-header">
      {/* Top Bar - Premium Strip */}
      <div className="top-bar-premium">
        <div className="top-bar-content">
          <div className="contact-info">
            <span className="emergency-badge">
              <span className="pulse-icon">🚑</span> 24/7 Emergency: +977-974-9979999
            </span>
            <span className="divider">|</span>
            <span className="care-number">Helpline: 081-535777</span>
          </div>
          <div className="quick-links">
            <Link to="/appointment" className="quick-link" onClick={closeMobileMenu}>
              <span className="link-icon">📅</span> Book Appointment
            </Link>
            <Link to="/request-callback" className="quick-link" onClick={closeMobileMenu}>
              <span className="link-icon">📞</span> Request Callback
            </Link>
            <Link to="/patient-portal" className="quick-link">
              <span className="link-icon">🔑</span> Patient Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header - Premium Design */}
      <div className="header-premium">
        {/* Logo with Premium Frame */}
        <div className="logo-premium-frame">
          <Link to="/" className="logo-premium" onClick={closeMobileMenu}>
            <img src="/my-react-app/src/assets/hospital-logo.jpg" alt="Nepalgunj Neuro Hospital" className="logo-premium-img" />
            <div className="logo-shine"></div>
          </Link>
        </div>

        {/* Desktop Navigation - Premium */}
        <nav className="nav-premium">
          <ul className="nav-premium-menu">
            {/* About Us Dropdown */}
            <li 
              className="nav-premium-item"
              onMouseEnter={() => setShowAboutDropdown(true)}
              onMouseLeave={() => setShowAboutDropdown(false)}
            >
              <Link to="/about" className="nav-premium-link">
                About Us
                <svg className="dropdown-icon" viewBox="0 0 24 24" width="16" height="16">
                  <path d="M7 10l5 5 5-5H7z" fill="currentColor"/>
                </svg>
              </Link>
              {showAboutDropdown && (
                <div className="dropdown-premium">
                  <div className="dropdown-premium-grid">
                    <div className="dropdown-premium-item" onClick={() => handleDropdownClick('/chairman-message')}>
                      <span className="dropdown-icon">👤</span>
                      <div>
                        <h4>Chairperson's Message</h4>
                        <p>From our founder</p>
                      </div>
                    </div>
                    <div className="dropdown-premium-item" onClick={() => handleDropdownClick('/our-values')}>
                      <span className="dropdown-icon">⭐</span>
                      <div>
                        <h4>Our Values</h4>
                        <p>Excellence & Compassion</p>
                      </div>
                    </div>
                    <div className="dropdown-premium-item" onClick={() => handleDropdownClick('/our-team')}>
                      <span className="dropdown-icon">👥</span>
                      <div>
                        <h4>Our Team</h4>
                        <p>Expert doctors</p>
                      </div>
                    </div>
                    <div className="dropdown-premium-item" onClick={() => handleDropdownClick('/management-team')}>
                      <span className="dropdown-icon">👔</span>
                      <div>
                        <h4>Management</h4>
                        <p>Leadership team</p>
                      </div>
                    </div>
                    <div className="dropdown-premium-item" onClick={() => handleDropdownClick('/awards')}>
                      <span className="dropdown-icon">🏆</span>
                      <div>
                        <h4>Awards</h4>
                        <p>Our achievements</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </li>


            <li 
              className="nav-premium-item"
              onMouseEnter={() => setShowCentreDropdown(true)}
              onMouseLeave={() => setShowCentreDropdown(false)}
            >
              <Link to="/centres" className="nav-premium-link">
                Centres of Excellence
                <svg className="dropdown-icon" viewBox="0 0 24 24" width="16" height="16">
                  <path d="M7 10l5 5 5-5H7z" fill="currentColor"/>
                </svg>
              </Link>
              {showCentreDropdown && (
                <div className="dropdown-premium dropdown-premium-wide">
                  <div className="dropdown-premium-grid dropdown-premium-grid-2col">
                    {centreItems.map((centre) => (
                      <div 
                        key={centre.id} 
                        className="dropdown-premium-item" 
                        onClick={() => handleDropdownClick(`/centre/${centre.category.toLowerCase().replace(/\s+/g, '-')}/overview`)}
                      >
                        <span className="dropdown-icon">{centre.icon}</span>
                        <div>
                          <h4>{centre.category}</h4>
                          <p>{centre.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </li>

            <li className="nav-premium-item"><Link to="" className="nav-premium-link">Patients & Visitors</Link></li>
            <li className="nav-premium-item"><Link to="" className="nav-premium-link">Health Info</Link></li>
            <li className="nav-premium-item"><Link to="" className="nav-premium-link">Research</Link></li>
            <li className="nav-premium-item"><Link to="" className="nav-premium-link">Contact</Link></li>
          </ul>
        </nav>

        {/* Callback Button */}
        <Link to="/request-callback" className="callback-button-premium" onClick={closeMobileMenu}>
          <span className="callback-button-icon">📞</span>
          <span className="callback-button-text">Call Back</span>
        </Link>

        {/* Hamburger Icon */}
        <div className="hamburger-premium" onClick={toggleMobileMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-nav-premium ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-premium-header">
          <h3>Menu</h3>
          <button className="close-btn-premium" onClick={closeMobileMenu}>✕</button>
        </div>
        <ul className="mobile-nav-premium-menu">
          {/* About Us Mobile */}
          <li className="mobile-nav-premium-item">
            <div className="mobile-nav-premium-link" onClick={() => setMobileAboutDropdownOpen(!mobileAboutDropdownOpen)}>
              About Us
              <span className="mobile-arrow">{mobileAboutDropdownOpen ? '−' : '+'}</span>
            </div>
            {mobileAboutDropdownOpen && (
              <ul className="mobile-dropdown-premium">
                <li><Link to="./Chairperson.js" onClick={closeMobileMenu}>Chairperson's Message</Link></li>
                <li><Link to="" onClick={closeMobileMenu}>Our Values</Link></li>
                <li><Link to="" onClick={closeMobileMenu}>Our Team</Link></li>
                <li><Link to="" onClick={closeMobileMenu}>Management</Link></li>
                <li><Link to="" onClick={closeMobileMenu}>Awards</Link></li>
              </ul>
            )}
          </li>

          {/* Centres Mobile */}
          <li className="mobile-nav-premium-item">
            <div className="mobile-nav-premium-link" onClick={() => setMobileCentreDropdownOpen(!mobileCentreDropdownOpen)}>
              Centres of Excellence
              <span className="mobile-arrow">{mobileCentreDropdownOpen ? '−' : '+'}</span>
            </div>
            {mobileCentreDropdownOpen && (
              <ul className="mobile-dropdown-premium">
                {centreItems.map((centre) => (
                  <li key={centre.id}>
                    <Link 
                      to={`/centre/${centre.category.toLowerCase().replace(/\s+/g, '-')}/overview`} 
                      onClick={closeMobileMenu}
                    >
                      <span className="centre-icon">{centre.icon}</span> {centre.category}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>


          <li className="mobile-nav-premium-item"><Link to="" onClick={closeMobileMenu}>Patients & Visitors</Link></li>
          <li className="mobile-nav-premium-item"><Link to="" onClick={closeMobileMenu}>Health Info</Link></li>
          <li className="mobile-nav-premium-item"><Link to="" onClick={closeMobileMenu}>Research</Link></li>
          <li className="mobile-nav-premium-item"><Link to="" onClick={closeMobileMenu}>Contact</Link></li>
          <li className="mobile-nav-premium-item highlight">
            <Link to="/request-callback" onClick={closeMobileMenu}>📞 Request Call Back</Link>
          </li>
          <li className="mobile-nav-premium-item">
            <Link to="./AppointmentForm.js" onClick={closeMobileMenu}>📅 Book Appointment</Link>
          </li>
        </ul>
      </div>
    </header>
  );
}


export default Header;
