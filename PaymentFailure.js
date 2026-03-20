import React from 'react';
import { Link } from 'react-router-dom';
import './PaymentResult.css';

function PaymentFailure() {
  return (
    <div className="payment-result failure">
      <div className="result-icon">❌</div>
      <h2>Payment Failed!</h2>
      <p>Something went wrong. Please try again.</p>
      <Link to="/appointment" className="btn-home">Try Again</Link>
    </div>
  );
}

export default PaymentFailure;