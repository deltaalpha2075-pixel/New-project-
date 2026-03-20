import React, { useState, useEffect } from 'react';
import './SuperAdmin.css';

function SuperAdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');

  useEffect(() => {
    fetchAppointments();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [appointments, filter, searchTerm, selectedDept]);

  const fetchAppointments = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/appointments');
      const data = await response.json();
      if (data.success) {
        setAppointments(data.data);
        setFilteredAppointments(data.data);
      }
    } catch (err) {
      setError('Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...appointments];

    // Status filter
    if (filter !== 'all') {
      filtered = filtered.filter(apt => apt.paymentStatus === filter);
    }

    // Department filter
    if (selectedDept !== 'all') {
      filtered = filtered.filter(apt => apt.department === selectedDept);
    }

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(apt => 
        apt.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.phone?.includes(searchTerm)
      );
    }

    setFilteredAppointments(filtered);
  };

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`http://localhost:5000/api/appointments/${id}/payment`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentStatus: status })
      });
      
      if (response.ok) {
        fetchAppointments();
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getDepartmentColor = (dept) => {
    const colors = {
      'neurology': '#4299e1',
      'neurosurgery': '#ed8936',
      'cardiology': '#f56565',
      'orthopedics': '#48bb78',
      'pediatrics': '#9f7aea'
    };
    return colors[dept] || '#718096';
  };

  return (
    <div className="superadmin-appointments">
      <div className="appointments-header">
        <h1>📋 Appointment Management</h1>
        <p>Manage and track all patient appointments</p>
      </div>

      {/* Filters */}
      <div className="appointments-filters">
        <input
          type="text"
          className="search-box"
          placeholder="Search by patient name or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        <select 
          className="filter-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="PENDING">Pending</option>
          <option value="SUCCESS">Success</option>
          <option value="FAILED">Failed</option>
        </select>

        <select 
          className="filter-select"
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
        >
          <option value="all">All Departments</option>
          <option value="neurology">Neurology</option>
          <option value="neurosurgery">Neurosurgery</option>
          <option value="cardiology">Cardiology</option>
          <option value="orthopedics">Orthopedics</option>
          <option value="pediatrics">Pediatrics</option>
        </select>
      </div>

      {/* Appointments Table */}
      <div className="appointments-table-wrapper">
        <table className="appointments-table-modern">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Contact</th>
              <th>Department</th>
              <th>Doctor</th>
              <th>Date & Time</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.map((apt) => (
              <tr key={apt._id}>
                <td>
                  <div className="patient-cell">
                    <span className="patient-avatar">{apt.patientName?.charAt(0)}</span>
                    <div>
                      <div className="patient-name">{apt.patientName}</div>
                      <small className="patient-id">ID: {apt.bookingId}</small>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="contact-info">
                    <div>{apt.phone}</div>
                    <small>{apt.email}</small>
                  </div>
                </td>
                <td>
                  <span 
                    className="dept-badge"
                    style={{ backgroundColor: getDepartmentColor(apt.department) }}
                  >
                    {apt.department}
                  </span>
                </td>
                <td>{apt.doctor}</td>
                <td>
                  <div className="datetime">
                    <span>{new Date(apt.appointmentDate).toLocaleDateString()}</span>
                    <small>{apt.appointmentTime}</small>
                  </div>
                </td>
                <td className="amount-cell">रु. {apt.amount}</td>
                <td>
                  <select 
                    className={`status-select ${apt.paymentStatus?.toLowerCase()}`}
                    value={apt.paymentStatus}
                    onChange={(e) => updateStatus(apt._id, e.target.value)}
                  >
                    <option value="PENDING">Pending</option>
                    <option value="SUCCESS">Success</option>
                    <option value="FAILED">Failed</option>
                  </select>
                </td>
                <td>
                  <button className="action-btn" title="View Details">👁️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SuperAdminAppointments;