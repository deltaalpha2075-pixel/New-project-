const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// @route   POST /api/appointments
// @desc    Create new appointment
router.post('/', async (req, res) => {
    try {
        console.log('📝 Received appointment data:', req.body);

        // Generate booking ID if not present
        if (!req.body.bookingId) {
            req.body.bookingId = 'APT' + Date.now();
        }

        const appointment = new Appointment(req.body);
        const savedAppointment = await appointment.save();

        console.log('✅ Appointment saved:', savedAppointment._id);

        res.status(201).json({
            success: true,
            message: 'Appointment created successfully',
            data: {
                id: savedAppointment._id,
                bookingId: savedAppointment.bookingId,
                patientName: savedAppointment.patientName,
                appointmentDate: savedAppointment.appointmentDate
            }
        });

    } catch (error) {
        console.error('❌ Error saving appointment:', error);

        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Duplicate booking ID. Please try again.'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error saving appointment',
            error: error.message
        });
    }
});

// @route   GET /api/appointments
// @desc    Get all appointments
router.get('/', async (req, res) => {
    try {
        const appointments = await Appointment.find()
            .sort({ bookingDate: -1 });

        res.json({
            success: true,
            count: appointments.length,
            data: appointments
        });

    } catch (error) {
        console.error('❌ Error fetching appointments:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching appointments',
            error: error.message
        });
    }
});

// @route   GET /api/appointments/phone/:phone
// @desc    Get appointments by phone number
router.get('/phone/:phone', async (req, res) => {
    try {
        const appointments = await Appointment.find({ 
            phone: req.params.phone 
        }).sort({ bookingDate: -1 });

        res.json({
            success: true,
            count: appointments.length,
            data: appointments
        });

    } catch (error) {
        console.error('❌ Error fetching appointments:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching appointments',
            error: error.message
        });
    }
});
// @route   DELETE /api/appointments/:id
// @desc    Delete appointment
router.delete('/:id', async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Appointment deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting appointment:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting appointment',
      error: error.message
    });
  }
});

module.exports = router;