import React from 'react';
import { Link } from 'react-router-dom';
import './Centres.css';

function Centres() {
  const centres = [
    {
      id: 1,
      title: "Advanced Neuroscience Centre",
      icon: "🧠",
      description: "State-of-the-art facility for comprehensive neurological care with advanced diagnostic and therapeutic capabilities.",
      features: [
        "24/7 Neurologist availability",
        "Advanced EEG, EMG, and Nerve Conduction Studies",
        "Stroke unit with thrombolysis facility",
        "Movement disorder clinic",
        "Epilepsy monitoring unit",
        "Memory and cognitive disorders clinic"
      ],
      image: "/images/centres/neuroscience.jpg",
      color: "#1a4d2a"
    },
    {
      id: 2,
      title: "Neurosurgery Centre of Excellence",
      icon: "🔬",
      description: "World-class neurosurgical services with minimally invasive techniques and advanced intraoperative monitoring.",
      features: [
        "Brain tumor surgery",
        "Spine surgery (minimally invasive)",
        "Cerebrovascular surgery",
        "Pediatric neurosurgery",
        "Skull base surgery",
        "Functional neurosurgery for movement disorders"
      ],
      image: "/images/centres/neurosurgery.jpg",
      color: "#2e7d4d"
    },
    {
      id: 3,
      title: "Neurointervention & Imaging Centre",
      icon: "📊",
      description: "Cutting-edge diagnostic and interventional radiology services for precise diagnosis and treatment.",
      features: [
        "3T MRI with advanced neuroimaging",
        "128-slice CT scanner",
        "Digital subtraction angiography",
        "Interventional neuroradiology",
        "CT and MRI perfusion studies",
        "3D reconstruction and printing"
      ],
      image: "/images/centres/imaging.jpg",
      color: "#3e8e5e"
    },
    {
      id: 4,
      title: "Stroke & Neurovascular Centre",
      icon: "🫀",
      description: "Comprehensive stroke care from acute management to long-term rehabilitation and prevention.",
      features: [
        "24/7 stroke-ready emergency",
        "Intravenous thrombolysis",
        "Mechanical thrombectomy",
        "Stroke rehabilitation unit",
        "Secondary stroke prevention clinic",
        "Carotid artery stenting"
      ],
      image: "/images/centres/stroke.jpg",
      color: "#4e9f6e"
    },
    {
      id: 5,
      title: "Paediatric Neurology & Development Centre",
      icon: "👶",
      description: "Specialized care for children with neurological and developmental disorders in a child-friendly environment.",
      features: [
        "Paediatric epilepsy management",
        "Developmental delay assessment",
        "Neurogenetic disorders clinic",
        "Paediatric stroke program",
        "Cerebral palsy management",
        "Behavioural neurology"
      ],
      image: "/images/centres/paediatric.jpg",
      color: "#5eaf7e"
    },
    {
      id: 6,
      title: "Neurorehabilitation & Recovery Centre",
      icon: "💪",
      description: "Comprehensive rehabilitation programs for neurological recovery and functional independence.",
      features: [
        "Physical therapy",
        "Occupational therapy",
        "Speech and language therapy",
        "Cognitive rehabilitation",
        "Vestibular rehabilitation",
        "Neuropsychological support"
      ],
      image: "/images/centres/rehab.jpg",
      color: "#6ebf8e"
    },
    {
      id: 7,
      title: "Headache & Pain Management Centre",
      icon: "🤕",
      description: "Multidisciplinary approach to diagnose and treat various headache disorders and chronic pain conditions.",
      features: [
        "Migraine management",
        "Cluster headache treatment",
        "Trigeminal neuralgia",
        "Chronic daily headache",
        "Medication overuse headache",
        "Interventional pain procedures"
      ],
      image: "/images/centres/pain.jpg",
      color: "#7ecf9e"
    },
    {
      id: 8,
      title: "Spine Centre",
      icon: "🦴",
      description: "Comprehensive spine care from conservative management to advanced surgical interventions.",
      features: [
        "Minimally invasive spine surgery",
        "Disc replacement surgery",
        "Spine deformity correction",
        "Spinal trauma management",
        "Osteoporosis spine clinic",
        "Non-surgical spine care"
      ],
      image: "/images/centres/spine.jpg",
      color: "#8edfae"
    }
  ];

  return (
    <div className="centres-page">
      {/* Hero Section */}
      <section className="centres-hero">
        <div className="container">
          <h1 className="animate-slide-down">Centres of Excellence</h1>
          <p className="hero-subtitle animate-slide-up">
            Nepalgunj Neuro Hospital brings together world-class expertise, 
            advanced technology, and compassionate care across multiple specialised centres.
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="centres-intro">
        <div className="container">
          <div className="intro-content">
            <h2>Why Our Centres of Excellence?</h2>
            <p>
              At Nepalgunj Neuro Hospital, we have established multiple Centres of Excellence to provide 
              focused, multidisciplinary care for complex neurological conditions. Each centre brings together 
              a team of superspecialists, cutting-edge technology, and evidence-based protocols to ensure 
              the best possible outcomes for our patients.
            </p>
            <div className="intro-stats">
              <div className="stat-item">
                <span className="stat-number">8+</span>
                <span className="stat-label">Specialised Centres</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24+</span>
                <span className="stat-label">Sub-specialties</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Expert Doctors</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Centres Grid */}
      <section className="centres-grid-section">
        <div className="container">
          <h2 className="section-title">Our Specialised Centres</h2>
          <p className="section-subtitle">
            Each centre is designed to provide comprehensive, multidisciplinary care for specific neurological conditions
          </p>
          
          <div className="centres-grid">
            {centres.map((centre, index) => (
              <div 
                key={centre.id} 
                className="centre-card animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="card-header" style={{backgroundColor: centre.color}}>
                  <span className="card-icon">{centre.icon}</span>
                  <h3>{centre.title}</h3>
                </div>
                <div className="card-body">
                  <p className="card-description">{centre.description}</p>
                  <ul className="features-list">
                    {centre.features.slice(0, 4).map((feature, i) => (
                      <li key={i}>
                        <span className="feature-bullet">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="btn-view-more">View Details →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology & Infrastructure */}
      <section className="tech-section">
        <div className="container">
          <h2>State-of-the-Art Technology</h2>
          <div className="tech-grid">
            <div className="tech-item">
              <div className="tech-icon">🧲</div>
              <h3>3T MRI</h3>
              <p>High-resolution imaging for precise diagnosis</p>
            </div>
            <div className="tech-item">
              <div className="tech-icon">📡</div>
              <h3>128-Slice CT</h3>
              <p>Rapid, detailed cross-sectional imaging</p>
            </div>
            <div className="tech-item">
              <div className="tech-icon">⚡</div>
              <h3>Neuro Navigation</h3>
              <p>Computer-assisted surgical guidance</p>
            </div>
            <div className="tech-item">
              <div className="tech-icon">🔬</div>
              <h3>Operating Microscope</h3>
              <p>High-definition visualization for precision surgery</p>
            </div>
            <div className="tech-item">
              <div className="tech-icon">📊</div>
              <h3>EEG/EMG/NCV</h3>
              <p>Comprehensive neurophysiology lab</p>
            </div>
            <div className="tech-item">
              <div className="tech-icon">🏥</div>
              <h3>Hybrid OT</h3>
              <p>Integrated imaging and surgical suite</p>
            </div>
          </div>
        </div>
      </section>

      {/* Multidisciplinary Team */}
      <section className="team-section">
        <div className="container">
          <h2>Multidisciplinary Expert Team</h2>
          <p className="team-description">
            Our Centres of Excellence are supported by a dedicated team of specialists working together 
            to provide comprehensive, coordinated care.
          </p>
          <div className="team-grid">
            <div className="team-category">
              <h3>Neurology</h3>
              <ul>
                <li>Stroke Neurologists</li>
                <li>Epileptologists</li>
                <li>Movement Disorder Specialists</li>
                <li>Neuroimmunologists</li>
              </ul>
            </div>
            <div className="team-category">
              <h3>Neurosurgery</h3>
              <ul>
                <li>Vascular Neurosurgeons</li>
                <li>Spine Surgeons</li>
                <li>Skull Base Surgeons</li>
                <li>Pediatric Neurosurgeons</li>
              </ul>
            </div>
            <div className="team-category">
              <h3>Allied Specialties</h3>
              <ul>
                <li>Neuroradiologists</li>
                <li>Neuropathologists</li>
                <li>Neuropsychologists</li>
                <li>Rehabilitation Specialists</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Journey */}
      <section className="journey-section">
        <div className="container">
          <h2>Your Journey Through Our Centres</h2>
          <div className="journey-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Referral & Triage</h3>
              <p>Rapid assessment by our specialist team</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Diagnostic Evaluation</h3>
              <p>Comprehensive testing with advanced technology</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Multidisciplinary Review</h3>
              <p>Team discussion for personalised treatment plan</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Treatment & Care</h3>
              <p>Expert intervention with compassionate support</p>
            </div>
            <div className="step">
              <div className="step-number">5</div>
              <h3>Rehabilitation & Follow-up</h3>
              <p>Comprehensive recovery and long-term care</p>
            </div>
          </div>
        </div> 
      </section>

      {/* Call to Action */}
      <section className="centres-cta">
        <div className="container">
          <h2>Expert Care, Close to Home</h2>
          <p>Access world-class neurological care without leaving Nepalgunj</p>
          <div className="cta-buttons">
            <Link to="/appointment" className="btn-cta-primary">Book Appointment</Link>
            <Link to="/contact" className="btn-cta-secondary">Enquire Now</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Centres;