import React, { useState, useEffect } from 'react';
import './SuperAdmin.css';

function SuperAdminTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [totalAmount, setTotalAmount] = useState(0);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchTransactions();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [transactions, filter, searchTerm, dateRange]);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/transactions');
      const data = await response.json();
      
      if (data.success) {
        setTransactions(data.data);
        setFilteredTransactions(data.data);
        
        const total = data.data.reduce((sum, trans) => 
          sum + (parseInt(trans.amount) || 0), 0
        );
        setTotalAmount(total);
      }
    } catch (err) {
      setError('Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...transactions];

    // Filter by date range
    if (dateRange.start && dateRange.end) {
      filtered = filtered.filter(t => {
        const date = new Date(t.updatedAt);
        return date >= new Date(dateRange.start) && date <= new Date(dateRange.end);
      });
    }

    // Filter by search
    if (searchTerm) {
      filtered = filtered.filter(t => 
        t.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.phone?.includes(searchTerm) ||
        t._id?.includes(searchTerm)
      );
    }

    // Filter by date preset
    if (filter === 'today') {
      const today = new Date().toISOString().split('T')[0];
      filtered = filtered.filter(t => t.updatedAt?.split('T')[0] === today);
    } else if (filter === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      filtered = filtered.filter(t => new Date(t.updatedAt) >= weekAgo);
    } else if (filter === 'month') {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      filtered = filtered.filter(t => new Date(t.updatedAt) >= monthAgo);
    }

    setFilteredTransactions(filtered);
  };

  const exportToCSV = () => {
    const headers = ['Date', 'Patient Name', 'Phone', 'Amount', 'Status'];
    const csvData = filteredTransactions.map(t => [
      new Date(t.updatedAt).toLocaleDateString(),
      t.patientName,
      t.phone,
      t.amount,
      'Success'
    ]);
    
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  if (loading) {
    return (
      <div className="superadmin-loading">
        <div className="loading-spinner-large"></div>
        <p>Loading Transactions...</p>
      </div>
    );
  }

  return (
    <div className="superadmin-transactions">
      {/* Header */}
      <div className="transactions-header">
        <div className="header-title">
          <h1>💰 Transaction Management</h1>
          <p>Monitor and manage all payment transactions</p>
        </div>
        <div className="header-actions">
          <button onClick={() => setShowFilters(!showFilters)} className="filter-toggle">
            <span>🔍</span> {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
          <button onClick={exportToCSV} className="export-btn">
            <span>📥</span> Export CSV
          </button>
          <button onClick={fetchTransactions} className="refresh-btn-modern">
            <span>↻</span> Refresh
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card total">
          <div className="card-icon">💰</div>
          <div className="card-content">
            <span className="card-label">Total Transactions</span>
            <span className="card-value">{transactions.length}</span>
          </div>
        </div>
        <div className="summary-card revenue">
          <div className="card-icon">💵</div>
          <div className="card-content">
            <span className="card-label">Total Revenue</span>
            <span className="card-value">रु. {totalAmount.toLocaleString()}</span>
          </div>
        </div>
        <div className="summary-card average">
          <div className="card-icon">📊</div>
          <div className="card-content">
            <span className="card-label">Average Amount</span>
            <span className="card-value">
              रु. {transactions.length ? Math.round(totalAmount / transactions.length).toLocaleString() : 0}
            </span>
          </div>
        </div>
        <div className="summary-card filtered">
          <div className="card-icon">🔍</div>
          <div className="card-content">
            <span className="card-label">Filtered Results</span>
            <span className="card-value">{filteredTransactions.length}</span>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      {showFilters && (
        <div className="filters-panel">
          <div className="filter-group">
            <label>Date Preset</label>
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button 
                className={`filter-btn ${filter === 'today' ? 'active' : ''}`}
                onClick={() => setFilter('today')}
              >
                Today
              </button>
              <button 
                className={`filter-btn ${filter === 'week' ? 'active' : ''}`}
                onClick={() => setFilter('week')}
              >
                This Week
              </button>
              <button 
                className={`filter-btn ${filter === 'month' ? 'active' : ''}`}
                onClick={() => setFilter('month')}
              >
                This Month
              </button>
            </div>
          </div>

          <div className="filter-group">
            <label>Date Range</label>
            <div className="date-range">
              <input 
                type="date" 
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
              />
              <span>to</span>
              <input 
                type="date" 
                value={dateRange.end}
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
              />
            </div>
          </div>

          <div className="filter-group">
            <label>Search</label>
            <input 
              type="text"
              className="search-input"
              placeholder="Search by name, phone, or transaction ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      )}

      {/* Transactions Table */}
      <div className="transactions-table-container">
        <table className="transactions-table-modern">
          <thead>
            <tr>
              <th>#</th>
              <th>Transaction ID</th>
              <th>Patient Name</th>
              <th>Phone</th>
              <th>Department</th>
              <th>Doctor</th>
              <th>Amount</th>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan="10" className="no-data">
                  <div className="empty-state">
                    <span className="empty-icon">📭</span>
                    <p>No transactions found</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredTransactions.map((trans, index) => (
                <tr key={trans._id}>
                  <td>{index + 1}</td>
                  <td>
                    <span className="transaction-id" title={trans._id}>
                      {trans._id.slice(-8).toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <div className="patient-cell">
                      <span className="patient-avatar">{trans.patientName?.charAt(0)}</span>
                      {trans.patientName}
                    </div>
                  </td>
                  <td>{trans.phone}</td>
                  <td>{trans.department}</td>
                  <td>{trans.doctor}</td>
                  <td className="amount-cell">रु. {trans.amount}</td>
                  <td>
                    <div className="datetime">
                      <span>{new Date(trans.updatedAt).toLocaleDateString()}</span>
                      <small>{new Date(trans.updatedAt).toLocaleTimeString()}</small>
                    </div>
                  </td>
                  <td>
                    <span className="status-badge success">Completed</span>
                  </td>
                  <td>
                    <button className="action-btn" title="View Details">👁️</button>
                    <button className="action-btn" title="Print Receipt">🖨️</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SuperAdminTransactions;