const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { verifyToken } = require('../middleware/auth');
const { validateAppointment } = require('../middleware/validation');

// Protected routes
router.get('/my-appointments', verifyToken, appointmentController.getUserAppointments);
router.post('/book', verifyToken, validateAppointment, appointmentController.bookAppointment);
router.put('/cancel/:appointment_id', verifyToken, appointmentController.cancelAppointment);

// Public routes for searching
router.get('/doctors', appointmentController.getAvailableDoctors);
router.get('/hospitals', appointmentController.getAvailableHospitals);

module.exports = router; 