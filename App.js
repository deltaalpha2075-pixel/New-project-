import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/header.js';
import Home from './components/Home.js';
import About from './components/About';
import Chairperson from './components/Chairperson.js'; 
import OurTeam from './components/OurTeam';
import AppointmentForm from './components/AppointmentForm';
import PaymentSuccess from './components/PaymentSuccess';
import PaymentFailure from './components/PaymentFailure';
import RequestCallback from './components/RequestCallback';
import Centres from './components/Centres';
import CentreDetail from './components/CentreDetail';


import SuperAdminLogin from './components/superadmin/SuperAdminLogin';
import SuperAdminDashboard from './components/superadmin/SuperAdminDashboard';
import SuperAdminAppointments from './components/superadmin/SuperAdminAppointments';
import SuperAdminTransactions from './components/superadmin/SuperAdminTransactions';

import './App.css';


function SuperPrivateRoute({ element }) {
  const isAuthenticated = localStorage.getItem('superAdminAuth') === 'true';
  return isAuthenticated ? element : <Navigate to="/superadmin/login" />;
}


function Patients() {
  return <div className="page-container"><h1>Patients & Visitors</h1></div>;
}

function HealthInfo() {
  return <div className="page-container"><h1>Health Information</h1></div>;
}

function Research() {
  return <div className="page-container"><h1>Research & Academics</h1></div>;
}

function Contact() {
  return <div className="page-container"><h1>Contact Us</h1></div>;
}

function OurValues() {
  return <div className="page-container"><h1>Our Values</h1></div>;
}

function ManagementTeam() {
  return <div className="page-container"><h1>Management Team</h1></div>;
}

function Awards() {
  return <div className="page-container"><h1>Awards & Achievement</h1></div>;
}

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        {/* ========== PUBLIC ROUTES ========== */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/chairman-message" element={<Chairperson />} />
        <Route path="/our-values" element={<OurValues />} />
        <Route path="/our-team" element={<OurTeam />} />
        <Route path="/management-team" element={<ManagementTeam />} />
        <Route path="/awards" element={<Awards />} />
        <Route path="/centres" element={<Centres />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/health-info" element={<HealthInfo />} />
        <Route path="/research" element={<Research />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/appointment" element={<AppointmentForm />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-failure" element={<PaymentFailure />} />
        <Route path="/request-callback" element={<RequestCallback />} />
        <Route path="/centres" element={<Centres />} />
        <Route path="/centre/:centreName" element={<CentreDetail />} />
        
        {/* ========== SUPER ADMIN ROUTES (मात्र) ========== */}
        <Route path="/superadmin/login" element={<SuperAdminLogin />} />
        <Route path="/superadmin/dashboard" element={<SuperPrivateRoute element={<SuperAdminDashboard />} />} />
        <Route path="/superadmin/appointments" element={<SuperPrivateRoute element={<SuperAdminAppointments />} />} />
        <Route path="/superadmin/transactions" element={<SuperPrivateRoute element={<SuperAdminTransactions />} />} />
        
        {/* ========== REDIRECTS ========== */}
        <Route path="/superadmin" element={<Navigate to="/superadmin/login" />} />
        <Route path="/admin" element={<Navigate to="/superadmin/login" />} />
        <Route path="/admin/*" element={<Navigate to="/superadmin/login" />} />
        
        {/* 404 Redirect */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;