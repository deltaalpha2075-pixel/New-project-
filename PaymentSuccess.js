import React from 'react';
import { Link } from 'react-router-dom';
import './PaymentResult.css';

function PaymentSuccess() {
  return (
    <div className="payment-result success">
      <div className="result-icon">✅</div>
      <h2>Payment Successful!</h2>
      <p>Your appointment has been booked successfully.</p>
      <p className="ref-id">Reference ID: {new URLSearchParams(window.location.search).get('refId')}</p>
      <Link to="/" className="btn-home">Go to Home</Link>
    </div>
  );
}

export default PaymentSuccess;