import React, { useState } from 'react';
import './RequestCallback.css';

function RequestCallback() {
  const [formData, setFormData] = useState({
    name: '',
    countryCode: '+977',
    phone: '',
    country: 'Nepal',
    email: '',
    query: '',
    whatsappUpdates: false,
    agreeToTerms: false
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // यहाँ backend मा data पठाउने
    console.log('Form Data:', formData);
    
    // Simulate API call
    setTimeout(() => {
      alert('Thank you! We will call you back soon.');
      setLoading(false);
      setFormData({
        name: '',
        countryCode: '+977',
        phone: '',
        country: 'Nepal',
        email: '',
        query: '',
        whatsappUpdates: false,
        agreeToTerms: false
      });
    }, 1000);
  };

  return (
    <div className="callback-page-container">
      <div className="callback-header">
        <h1>REQUEST A CALL BACK</h1>
        <p>We'll get back to you within 24 hours</p>
      </div>

      <div className="callback-content-wrapper">
        {/* Left Side - Form */}
        <div className="callback-form-container">
          <form onSubmit={handleSubmit} className="callback-form-detailed">
            <div className="form-group">
              <label>Name <span className="required">*</span></label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group phone-group">
              <label>Phone <span className="required">*</span></label>
              <div className="phone-input-wrapper">
                <select 
                  name="countryCode" 
                  value={formData.countryCode} 
                  onChange={handleChange}
                  className="country-code-select"
                >
                  <option value="+977">+977 (Nepal)</option>
                  <option value="+91">+91 (India)</option>
                  <option value="+1">+1 (USA)</option>
                  <option value="+44">+44 (UK)</option>
                  <option value="+61">+61 (Australia)</option>
                </select>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Phone number"
                  className="phone-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Country</label>
              <select 
                name="country" 
                value={formData.country} 
                onChange={handleChange}
                className="country-select"
              >
                <option value="Nepal">Nepal</option>
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
                <option value="Australia">Australia</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Email <span className="required">*</span></label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label>Query (Optional)</label>
              <textarea
                name="query"
                value={formData.query}
                onChange={handleChange}
                rows="4"
                placeholder="Tell us about your query..."
              ></textarea>
            </div>

            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="whatsappUpdates"
                  checked={formData.whatsappUpdates}
                  onChange={handleChange}
                />
                <span className="checkbox-text">Get Updates on WhatsApp</span>
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                  required
                />
                <span className="checkbox-text">I agree to the <a href="/terms">T&C</a></span>
              </label>
            </div>

            <button type="submit" className="btn-submit-callback" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </div>

        {/* Right Side - Contact Info */}
        <div className="callback-contact-info">
          <div className="info-card">
            <div className="info-icon">📞</div>
            <h3>Call Us</h3>
            <p className="phone-number">+91 81307 00436</p>
            <p className="phone-number">+977 9749979999</p>
          </div>

          <div className="info-card">
            <div className="info-icon">💬</div>
            <h3>WhatsApp Us</h3>
            <p className="whatsapp-number">+977 9858023456</p>
            <button className="whatsapp-btn">
              <span className="whatsapp-icon">📱</span> Chat on WhatsApp
            </button>
          </div>

          <div className="info-card">
            <div className="info-icon">📧</div>
            <h3>Email Us</h3>
            <p>info@nepalgunjneurohospital.com</p>
            <p>support@nepalgunjneurohospital.com</p>
          </div>

          <div className="info-card">
            <div className="info-icon">🏥</div>
            <h3>Visit Us</h3>
            <p>Bank Line, Nepalgunj, Banke</p>
            <p>Nepal</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RequestCallback;