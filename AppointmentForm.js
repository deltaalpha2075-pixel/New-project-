import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateEsewaSignature, generateTransactionUuid } from '../utils/eSewaUtils';
import './AppointmentForm.css';

function AppointmentForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState('');
  
  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    gender: '',
    phone: '',
    email: '',
    department: '',
    doctor: '',
    appointmentDate: '',
    appointmentTime: '',
    symptoms: '',
    amount: '1000'
  });

  // Doctors data according to department
  const doctorsByDepartment = {
    neurology: [
      { id: 'dr-rajesh', name: 'Dr. Rajesh Sharma (Neurologist)', qualification: 'MBBS, MD', experience: '15 years' },
      { id: 'dr-elina', name: 'Dr. Elina Tamang (Neurologist)', qualification: 'MBBS, MD', experience: '8 years' },
    ],
    neurosurgery: [
      { id: 'dr-suman', name: 'Dr. Suman KC (Neurosurgeon)', qualification: 'MBBS, MS', experience: '12 years' },
      { id: 'dr-bikram', name: 'Dr. Bikram Basnet (Neurosurgeon)', qualification: 'MBBS, MS', experience: '10 years' },
    ],
    cardiology: [
      { id: 'dr-hari', name: 'Dr. Hari Prasad (Cardiologist)', qualification: 'MBBS, MD', experience: '11 years' },
    ],
    orthopedics: [
      { id: 'dr-laxman', name: 'Dr. Laxman Limbu (Orthopedic)', qualification: 'MBBS, MS', experience: '8 years' },
    ],
    pediatrics: [
      { id: 'dr-anjali', name: 'Dr. Anjali Singh (Pediatrician)', qualification: 'MBBS, MD', experience: '10 years' },
    ]
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'department') {
      setSelectedDepartment(value);
      setFormData(prev => ({
        ...prev,
        [name]: value,
        doctor: ''
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // **✅ नयाँ फङ्क्सन: ब्याकएन्डमा डाटा सेभ गर्ने**
  const saveAppointmentToDatabase = async (appointmentData) => {
    try {
      console.log('📤 Saving to backend:', appointmentData);
      
      const response = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData)
      });

      const result = await response.json();
      console.log('📥 Backend response:', result);
      
      if (result.success) {
        console.log('✅ Appointment saved with ID:', result.data.id);
        return result.data;
      } else {
        console.error('❌ Failed to save:', result);
        alert('Failed to save appointment: ' + (result.message || 'Unknown error'));
        return null;
      }
    } catch (error) {
      console.error('❌ Error saving to database:', error);
      alert('Error connecting to server. Make sure backend is running on port 5000');
      return null;
    }
  };

  // **✅ नयाँ फङ्क्सन: eSewa Payment सुरु गर्ने (सेव गरेको appointment ID सहित)**
  const initiateEsewaPayment = (data, savedAppointment) => {
    try {
      setLoading(true);
      
      // Generate transaction UUID
      const transactionUuid = generateTransactionUuid();
      
      // Calculate total amount
      const totalAmount = parseInt(data.amount).toString();
      
      // Generate signature using crypto-js
      const signature = generateEsewaSignature(
        totalAmount,
        transactionUuid,
        'EPAYTEST'
      );

      console.log('Payment Data:', {
        amount: data.amount,
        total_amount: totalAmount,
        transaction_uuid: transactionUuid,
        signature: signature
      });

      // eSewa v2 API मा पठाउने data (signature सहित)
      const paymentData = {
        amount: data.amount,
        tax_amount: '0',
        total_amount: totalAmount,
        transaction_uuid: transactionUuid,
        product_code: 'EPAYTEST',
        product_service_charge: '0',
        product_delivery_charge: '0',
        // ✅ success_url मा appointment ID र bookingId पठाउने
        success_url: `http://localhost:3000/payment-success?id=${savedAppointment.id}&bookingId=${savedAppointment.bookingId}`,
        failure_url: `http://localhost:3000/payment-failure?id=${savedAppointment.id}`,
        signed_field_names: 'total_amount,transaction_uuid,product_code',
        signature: signature
      };

      console.log('Payment Data:', paymentData);

      // Form POST method
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = 'https://rc-epay.esewa.com.np/api/epay/main/v2/form';
      form.target = '_blank';

      Object.keys(paymentData).forEach(key => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = paymentData[key];
        form.appendChild(input);
      });

      document.body.appendChild(form);
      
      // Appointment data localStorage मा पनि सेभ गर्ने (ब्याकअपको लागि)
      const appointmentData = {
        ...data,
        transactionUuid,
        paymentStatus: 'PENDING',
        bookingId: savedAppointment.bookingId,
        bookingDate: new Date().toISOString()
      };
      localStorage.setItem('appointment_' + Date.now(), JSON.stringify(appointmentData));

      console.log('Submitting form to eSewa...');
      console.log('Form action:', form.action);

      form.submit();

    } catch (error) {
      console.error('Payment initiation failed:', error);
      alert('Payment initiation failed: ' + error.message);
      setLoading(false);
    }
  };

  // **✅ नयाँ handleSubmit: पहिले ब्याकएन्डमा सेभ, अनि payment**
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Form validation
    if (!formData.patientName || !formData.age || !formData.gender || !formData.phone || 
        !formData.department || !formData.doctor || !formData.appointmentDate || !formData.appointmentTime) {
      alert('Please fill all required fields');
      return;
    }
    
    setLoading(true);
    
    // पहिले ब्याकएन्डमा सेभ गर्नको लागि डाटा तयार गर्ने
    const appointmentData = {
      patientName: formData.patientName,
      age: parseInt(formData.age),
      gender: formData.gender,
      phone: formData.phone,
      email: formData.email || '',
      department: formData.department,
      doctor: formData.doctor,
      appointmentDate: formData.appointmentDate,
      appointmentTime: formData.appointmentTime,
      symptoms: formData.symptoms || '',
      amount: formData.amount,
      paymentStatus: 'PENDING',
      bookingId: 'APT' + Date.now(),
      bookingDate: new Date().toISOString()
    };

    // **✅ पहिले ब्याकएन्डमा सेभ गर्ने**
    const savedAppointment = await saveAppointmentToDatabase(appointmentData);
    
    if (savedAppointment) {
      console.log('✅ Appointment saved, now starting payment...');
      // **✅ अनि मात्र eSewa payment सुरु गर्ने**
      await initiateEsewaPayment(formData, savedAppointment);
    } else {
      // ब्याकएन्डमा सेभ हुन सकेन भने payment नपठाउने
      setLoading(false);
    }
  };

  return (
    <div className="appointment-container">
      <div className="appointment-header">
        <h1>Book Appointment</h1>
        <p className="subtitle">Nepalgunj Neuro Hospital</p>
      </div>

      <div className="appointment-content">
        <form onSubmit={handleSubmit} className="appointment-form">
          {/* Patient Name */}
          <div className="form-row">
            <div className="form-group">
              <label>Patient Name <span className="required">*</span></label>
              <input
                type="text"
                name="patientName"
                value={formData.patientName}
                onChange={handleChange}
                required
                placeholder="Enter full name"
              />
            </div>

            {/* Age */}
            <div className="form-group">
              <label>Age <span className="required">*</span></label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                min="1"
                max="120"
                placeholder="Years"
              />
            </div>
          </div>

          {/* Gender and Phone */}
          <div className="form-row">
            <div className="form-group">
              <label>Gender <span className="required">*</span></label>
              <select name="gender" value={formData.gender} onChange={handleChange} required>
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Phone Number <span className="required">*</span></label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="98xxxxxxxx"
              />
            </div>
          </div>

          {/* Email and Department */}
          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
              />
            </div>

            <div className="form-group">
              <label>Department <span className="required">*</span></label>
              <select 
                name="department" 
                value={formData.department} 
                onChange={handleChange} 
                required
              >
                <option value="">Select Department</option>
                <option value="neurology">Neurology</option>
                <option value="neurosurgery">Neurosurgery</option>
                <option value="cardiology">Cardiology</option>
                <option value="orthopedics">Orthopedics</option>
                <option value="pediatrics">Pediatrics</option>
              </select>
            </div>
          </div>

          {/* Doctor - Dynamic */}
          <div className="form-row">
            <div className="form-group">
              <label>Doctor <span className="required">*</span></label>
              <select 
                name="doctor" 
                value={formData.doctor} 
                onChange={handleChange} 
                required
                disabled={!selectedDepartment}
              >
                <option value="">
                  {selectedDepartment ? 'Select Doctor' : 'First select department'}
                </option>
                {selectedDepartment && doctorsByDepartment[selectedDepartment]?.map(doctor => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name} - {doctor.experience}
                  </option>
                ))}
              </select>
              {!selectedDepartment && (
                <small className="field-hint">Please select department first</small>
              )}
            </div>

            <div className="form-group">
              <label>Appointment Date <span className="required">*</span></label>
              <input
                type="date"
                name="appointmentDate"
                value={formData.appointmentDate}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>

          {/* Time and Symptoms */}
          <div className="form-row">
            <div className="form-group">
              <label>Preferred Time <span className="required">*</span></label>
              <select name="appointmentTime" value={formData.appointmentTime} onChange={handleChange} required>
                <option value="">Select Time</option>
                <option value="09:00">09:00 AM</option>
                <option value="10:00">10:00 AM</option>
                <option value="11:00">11:00 AM</option>
                <option value="12:00">12:00 PM</option>
                <option value="14:00">02:00 PM</option>
                <option value="15:00">03:00 PM</option>
                <option value="16:00">04:00 PM</option>
              </select>
            </div>

            <div className="form-group">
              <label>Symptoms/Problem</label>
              <input
                type="text"
                name="symptoms"
                value={formData.symptoms}
                onChange={handleChange}
                placeholder="Brief description"
              />
            </div>
          </div>

          {/* Payment Info */}
          <div className="payment-info">
            <h3>Payment Details</h3>
            <div className="payment-summary">
              <div className="payment-row">
                <span>Consultation Fee:</span>
                <span>रु. {parseInt(formData.amount).toLocaleString()}</span>
              </div>
              <div className="payment-row total">
                <span>Total Amount:</span>
                <span>रु. {parseInt(formData.amount).toLocaleString()}</span>
              </div>
            </div>
            <p className="payment-note">
              <span className="note-icon">ℹ️</span>
              <strong>Test Payment Credentials:</strong><br />
              • eSewa ID: 9806800001<br />
              • Password: Nepal@123<br />
              • MPIN: 1122<br />
              • OTP: 123456
            </p>
          </div>

          {/* Submit Button */}
          <div className="form-actions">
            <button 
              type="submit" 
              className="btn-submit"
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Proceed to Payment (रु. 1,000)'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AppointmentForm;