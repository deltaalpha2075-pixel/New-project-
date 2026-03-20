import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './SuperAdmin.css';

function SuperAdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalAppointments: 0,
    todayAppointments: 0,
    pendingPayments: 0,
    completedPayments: 0,
    totalRevenue: 0,
    todayRevenue: 0,
    activePatients: 0,
    totalDoctors: 12
  });
  
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    // Greeting message set गर्ने
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');

    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Appointments data fetch गर्ने
      const appointmentsRes = await fetch('http://localhost:5000/api/appointments');
      const appointmentsData = await appointmentsRes.json();
      
      // Transactions data fetch गर्ने
      const transactionsRes = await fetch('http://localhost:5000/api/transactions');
      const transactionsData = await transactionsRes.json();

      if (appointmentsData.success) {
        const appointments = appointmentsData.data;
        const today = new Date().toISOString().split('T')[0];
        
        // Today's appointments count
        const todayCount = appointments.filter(apt => 
          apt.appointmentDate?.split('T')[0] === today
        ).length;

        // Payment stats
        const pending = appointments.filter(apt => apt.paymentStatus === 'PENDING').length;
        const completed = appointments.filter(apt => apt.paymentStatus === 'SUCCESS').length;

        // Total revenue
        const revenue = appointments
          .filter(apt => apt.paymentStatus === 'SUCCESS')
          .reduce((sum, apt) => sum + (parseInt(apt.amount) || 0), 0);

        // Today's revenue
        const todayRevenue = appointments
          .filter(apt => apt.paymentStatus === 'SUCCESS' && apt.appointmentDate?.split('T')[0] === today)
          .reduce((sum, apt) => sum + (parseInt(apt.amount) || 0), 0);

        // Unique patients count
        const uniquePatients = new Set(appointments.map(apt => apt.phone)).size;

        setStats({
          totalAppointments: appointments.length,
          todayAppointments: todayCount,
          pendingPayments: pending,
          completedPayments: completed,
          totalRevenue: revenue,
          todayRevenue: todayRevenue,
          activePatients: uniquePatients,
          totalDoctors: 12
        });

        // Recent appointments (last 5)
        setRecentAppointments(appointments.slice(-5).reverse());
      }

      if (transactionsData.success) {
        setRecentTransactions(transactionsData.data.slice(-5).reverse());
      }

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Stats Card Component
  const StatCard = ({ title, value, icon, color, trend, trendValue }) => (
    <div className={`stat-card-modern ${color}`}>
      <div className="stat-icon-wrapper">
        <span className="stat-icon">{icon}</span>
      </div>
      <div className="stat-details">
        <h3>{title}</h3>
        <div className="stat-value-wrapper">
          <span className="stat-value">{value}</span>
          {trend && (
            <span className={`stat-trend ${trend}`}>
              {trend === 'up' ? '↑' : '↓'} {trendValue}%
            </span>
          )}
        </div>
      </div>
      <div className="stat-bg-pattern"></div>
    </div>
  );

  if (loading) {
    return (
      <div className="superadmin-loading">
        <div className="loading-spinner-large"></div>
        <p>Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="superadmin-dashboard">
      {/* Header Section */}
      <div className="dashboard-header">
        <div className="header-left">
          <h1>Super Admin Dashboard</h1>
          <p className="greeting">{greeting}, Super Admin</p>
        </div>
        <div className="header-right">
          <div className="date-display">
            <span className="date-icon">📅</span>
            <span>{new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</span>
          </div>
          <button onClick={fetchDashboardData} className="refresh-btn-modern">
            <span>↻</span> Refresh
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid-modern">
        <StatCard 
          title="Total Appointments" 
          value={stats.totalAppointments.toLocaleString()} 
          icon="📋" 
          color="primary"
          trend="up" 
          trendValue="12"
        />
        <StatCard 
          title="Today's Appointments" 
          value={stats.todayAppointments} 
          icon="📅" 
          color="success"
          trend="up" 
          trendValue="8"
        />
        <StatCard 
          title="Total Revenue" 
          value={`रु. ${stats.totalRevenue.toLocaleString()}`} 
          icon="💰" 
          color="warning"
          trend="up" 
          trendValue="15"
        />
        <StatCard 
          title="Active Patients" 
          value={stats.activePatients} 
          icon="👥" 
          color="info"
          trend="up" 
          trendValue="5"
        />
        <StatCard 
          title="Pending Payments" 
          value={stats.pendingPayments} 
          icon="⏳" 
          color="danger"
          trend="down" 
          trendValue="3"
        />
        <StatCard 
          title="Completed" 
          value={stats.completedPayments} 
          icon="✅" 
          color="success-alt"
          trend="up" 
          trendValue="10"
        />
      </div>

      {/* Charts Section (Placeholder) */}
      <div className="charts-section">
        <div className="chart-container">
          <div className="chart-header">
            <h3>Appointment Trends</h3>
            <select className="chart-filter">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 3 months</option>
            </select>
          </div>
          <div className="chart-placeholder">
            <div className="chart-bars">
              <div className="bar" style={{height: '40%'}}></div>
              <div className="bar" style={{height: '65%'}}></div>
              <div className="bar" style={{height: '80%'}}></div>
              <div className="bar" style={{height: '45%'}}></div>
              <div className="bar" style={{height: '70%'}}></div>
              <div className="bar" style={{height: '90%'}}></div>
              <div className="bar" style={{height: '55%'}}></div>
            </div>
          </div>
        </div>

        <div className="stats-mini-grid">
          <div className="mini-stat">
            <span className="mini-label">Today's Revenue</span>
            <span className="mini-value">रु. {stats.todayRevenue.toLocaleString()}</span>
            <span className="mini-change positive">+8.2%</span>
          </div>
          <div className="mini-stat">
            <span className="mini-label">Avg. Consultation</span>
            <span className="mini-value">रु. 1,200</span>
            <span className="mini-change positive">+2.1%</span>
          </div>
          <div className="mini-stat">
            <span className="mini-label">Patient Satisfaction</span>
            <span className="mini-value">98%</span>
            <span className="mini-change positive">+1.5%</span>
          </div>
          <div className="mini-stat">
            <span className="mini-label">Doctor Availability</span>
            <span className="mini-value">10/12</span>
            <span className="mini-change negative">-2</span>
          </div>
        </div>
      </div>

      {/* Recent Data Tables */}
      <div className="recent-data-section">
        {/* Recent Appointments */}
        <div className="data-card">
          <div className="card-header">
            <h3>Recent Appointments</h3>
            <Link to="/superadmin/appointments" className="view-all-link">
              View All <span>→</span>
            </Link>
          </div>
          <div className="card-body">
            <table className="mini-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Department</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentAppointments.slice(0, 4).map((apt, idx) => (
                  <tr key={idx}>
                    <td>
                      <div className="patient-info">
                        <span className="patient-avatar">
                          {apt.patientName?.charAt(0) || 'P'}
                        </span>
                        <span>{apt.patientName || 'N/A'}</span>
                      </div>
                    </td>
                    <td>{apt.department || 'N/A'}</td>
                    <td>{new Date(apt.appointmentDate).toLocaleDateString()}</td>
                    <td>
                      <span className={`status-badge ${apt.paymentStatus?.toLowerCase()}`}>
                        {apt.paymentStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="data-card">
          <div className="card-header">
            <h3>Recent Transactions</h3>
            <Link to="/superadmin/transactions" className="view-all-link">
              View All <span>→</span>
            </Link>
          </div>
          <div className="card-body">
            <table className="mini-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.slice(0, 4).map((trans, idx) => (
                  <tr key={idx}>
                    <td>
                      <div className="patient-info">
                        <span className="patient-avatar">
                          {trans.patientName?.charAt(0) || 'P'}
                        </span>
                        <span>{trans.patientName || 'N/A'}</span>
                      </div>
                    </td>
                    <td className="amount-cell">रु. {trans.amount}</td>
                    <td>{new Date(trans.updatedAt).toLocaleDateString()}</td>
                    <td>
                      <span className="status-badge success">Completed</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SuperAdminDashboard;