import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './CentreDetail.css';

function CentreDetail() {
  const { centreName, subPage } = useParams();
  
  // सबै Centres को डाटा
  const centresData = {
    'heart-vascular': {
      title: 'Heart & Vascular Care',
      icon: '❤️',
      color: '#e74c3c',
      overview: {
        description: 'Our Heart & Vascular Care Centre provides comprehensive cardiac services including diagnostics, interventions, and surgery. We offer state-of-the-art facilities for the management of all heart and vascular conditions.',
        services: [
          '24/7 Emergency Cardiac Care',
          'Advanced Diagnostic Imaging',
          'Interventional Cardiology',
          'Cardiac Surgery',
          'Vascular Surgery',
          'Heart Failure Clinic',
          'Preventive Cardiology'
        ],
        infrastructure: [
          '2 Cardiac Catheterization Labs',
          'Modern Cardiac ICU',
          'Echocardiography Lab',
          'Stress Testing Lab',
          'Holter Monitoring'
        ]
      },
      cardiology: {
        title: 'Cardiology',
        description: 'Our Cardiology department offers comprehensive non-invasive and invasive cardiac care.',
        services: [
          'Echocardiography',
          'Stress Testing',
          'Holter Monitoring',
          'Coronary Angiography',
          'Angioplasty & Stenting',
          'Pacemaker Implantation',
          'Electrophysiology Studies'
        ],
        doctors: ['Dr. Rajesh Sharma', 'Dr. Anil Gupta', 'Dr. Priya Singh']
      },
      'cardiac-surgery': {
        title: 'Cardiac Surgery',
        description: 'State-of-the-art cardiac surgical services with excellent outcomes.',
        services: [
          'Coronary Artery Bypass Surgery',
          'Valve Repair & Replacement',
          'Aortic Surgery',
          'Congenital Heart Surgery',
          'Minimally Invasive Cardiac Surgery'
        ],
        doctors: ['Dr. Suman KC', 'Dr. Bikram Thapa']
      },
      'vascular-surgery': {
        title: 'Vascular Surgery',
        description: 'Comprehensive care for all vascular conditions.',
        services: [
          'Carotid Artery Surgery',
          'Aortic Aneurysm Repair',
          'Peripheral Bypass Surgery',
          'Varicose Vein Treatment',
          'Diabetic Foot Care'
        ],
        doctors: ['Dr. Laxman Limbu', 'Dr. Niraj Neupane']
      }
    },
    'brain-nerve': {
      title: 'Brain & Nerve Care',
      icon: '🧠',
      color: '#3498db',
      overview: {
        description: 'Our Brain & Nerve Care Centre offers comprehensive neurological and neurosurgical services.',
        services: [
          'Stroke Unit',
          'Epilepsy Monitoring',
          'Movement Disorder Clinic',
          'Memory Clinic',
          'Neuro-oncology',
          'Neuro-intervention'
        ],
        infrastructure: [
          'Advanced Neuroimaging',
          'Neurophysiology Lab',
          'Neuro-ICU',
          'Intraoperative Monitoring'
        ]
      },
      neurology: {
        title: 'Neurology',
        description: 'Comprehensive neurological care for all conditions.',
        services: [
          'Stroke Management',
          'Epilepsy Treatment',
          'Headache Clinic',
          'Movement Disorders',
          'Multiple Sclerosis Care',
          'Neuromuscular Disorders'
        ],
        doctors: ['Dr. Joshan Neupane', 'Dr. Dipti Kafle']
      },
      neurosurgery: {
        title: 'Neurosurgery',
        description: 'Advanced neurosurgical procedures with excellent outcomes.',
        services: [
          'Brain Tumor Surgery',
          'Spine Surgery',
          'Cerebrovascular Surgery',
          'Pediatric Neurosurgery',
          'Functional Neurosurgery',
          'Skull Base Surgery'
        ],
        doctors: ['Dr. Joshan Neupane', 'Dr. Sunil Pradhan']
      },
      intervention: {
        title: 'Neurointervention',
        description: 'Minimally invasive procedures for neurological conditions.',
        services: [
          'Stroke Thrombectomy',
          'Aneurysm Coiling',
          'Carotid Stenting',
          'Spinal Interventions',
          'AVM Embolization'
        ],
        doctors: ['Dr. Saurav Hamal']
      }
    },
    // ... बाँकी Centres को लागि यसरी नै डाटा थप्नुहोस्
  };

  const centre = centresData[centreName];
  
  if (!centre) {
    return (
      <div className="centre-not-found">
        <h1>Centre Not Found</h1>
        <Link to="/centres">Back to Centres</Link>
      </div>
    );
  }

  const pageData = subPage && centre[subPage] ? centre[subPage] : centre.overview;
  const pageTitle = subPage && centre[subPage] ? centre[subPage].title : 'Overview';

  return (
    <div className="centre-detail-page">
      {/* Header with Centre Color */}
      <div className="centre-detail-header" style={{ background: centre.color }}>
        <div className="container">
          <Link to="/centres" className="back-link">← Back to Centres</Link>
          <div className="centre-header-content">
            <span className="centre-header-icon">{centre.icon}</span>
            <div>
              <h1>{centre.title}</h1>
              <p className="centre-header-subtitle">{pageTitle}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="centre-sub-nav">
        <div className="container">
          <Link 
            to={`/centre/${centreName}`} 
            className={`sub-nav-item ${!subPage ? 'active' : ''}`}
          >
            Overview
          </Link>
          {Object.keys(centre).filter(key => key !== 'title' && key !== 'icon' && key !== 'color' && key !== 'overview').map(key => (
            <Link 
              key={key}
              to={`/centre/${centreName}/${key}`}
              className={`sub-nav-item ${subPage === key ? 'active' : ''}`}
            >
              {centre[key].title}
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="centre-detail-content">
        <div className="container">
          <section className="content-section">
            <h2>About {pageTitle}</h2>
            <p className="section-description">{pageData.description}</p>
          </section>

          <section className="content-section">
            <h3>Services</h3>
            <div className="services-grid">
              {pageData.services?.map((service, index) => (
                <div key={index} className="service-card">
                  <span className="service-icon">✓</span>
                  <span>{service}</span>
                </div>
              ))}
            </div>
          </section>

          {pageData.infrastructure && (
            <section className="content-section">
              <h3>Infrastructure</h3>
              <div className="infrastructure-list">
                {pageData.infrastructure.map((item, index) => (
                  <div key={index} className="infrastructure-item">
                    <span className="bullet">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {pageData.doctors && (
            <section className="content-section">
              <h3>Our Specialists</h3>
              <div className="doctors-list">
                {pageData.doctors.map((doctor, index) => (
                  <div key={index} className="doctor-card">
                    <div className="doctor-avatar">{doctor.charAt(0)}</div>
                    <div>
                      <h4>{doctor}</h4>
                      <p>Specialist</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Appointment CTA */}
          <div className="cta-section">
            <h3>Need expert care?</h3>
            <p>Book an appointment with our specialists today.</p>
            <Link to="/appointment" className="btn-appointment">Book Appointment</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CentreDetail;