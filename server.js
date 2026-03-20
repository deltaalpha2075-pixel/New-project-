const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./db');
require('dotenv').config();

// Import routes
const appointmentRoutes = require('./routes/appointments');
const transactionRoutes = require('./routes/transactions'); // ✅ नयाँ थपिएको

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors({
    origin: ['http://localhost:3000', 'http://192.168.2.159:3000', 'http://localhost:3001'],
    credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Routes
app.use('/api/appointments', appointmentRoutes);
app.use('/api/transactions', transactionRoutes); // ✅ नयाँ थपिएको

// Root route
app.get('/', (req, res) => {
    res.json({
        message: 'Nepalgunj Neuro Hospital API',
        version: '1.0.0',
        endpoints: {
            appointments: {
                create: 'POST /api/appointments',
                getAll: 'GET /api/appointments',
                getByPhone: 'GET /api/appointments/phone/:phone',
                updatePayment: 'PUT /api/appointments/:id/payment'
            },
            transactions: {
                getAll: 'GET /api/transactions',
                getById: 'GET /api/transactions/:id',
                getByDate: 'GET /api/transactions/date/:date'
            }
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📡 API URL: http://localhost:${PORT}/api/appointments`);
    console.log(`💰 Transactions API: http://localhost:${PORT}/api/transactions`);
});