const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// @route   GET /api/transactions
// @desc    Get all successful transactions
router.get('/', async (req, res) => {
    try {
        const transactions = await Appointment.find({ 
            paymentStatus: 'SUCCESS' 
        }).sort({ updatedAt: -1 });

        res.json({
            success: true,
            count: transactions.length,
            data: transactions
        });
    } catch (error) {
        console.error('Error fetching transactions:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching transactions',
            error: error.message
        });
    }
});

// @route   GET /api/transactions/:id
// @desc    Get single transaction by ID
router.get('/:id', async (req, res) => {
    try {
        const transaction = await Appointment.findById(req.params.id);
        
        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transaction not found'
            });
        }

        res.json({
            success: true,
            data: transaction
        });
    } catch (error) {
        console.error('Error fetching transaction:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching transaction',
            error: error.message
        });
    }
});

// @route   GET /api/transactions/date/:date
// @desc    Get transactions by date
router.get('/date/:date', async (req, res) => {
    try {
        const startDate = new Date(req.params.date);
        startDate.setHours(0, 0, 0, 0);
        
        const endDate = new Date(req.params.date);
        endDate.setHours(23, 59, 59, 999);

        const transactions = await Appointment.find({
            paymentStatus: 'SUCCESS',
            updatedAt: { $gte: startDate, $lte: endDate }
        }).sort({ updatedAt: -1 });

        res.json({
            success: true,
            count: transactions.length,
            data: transactions
        });
    } catch (error) {
        console.error('Error fetching transactions by date:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching transactions',
            error: error.message
        });
    }
});

module.exports = router;