const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, isAdmin } = require('../middleware/auth');

// All routes require admin access
router.use(verifyToken, isAdmin);

// User management
router.get('/users', adminController.getAllUsers);
router.put('/users/:user_id/approval', adminController.updateUserApproval);
router.delete('/users/:user_id', adminController.deleteUser);

// Doctor management
router.put('/doctors/:doctor_id/approval', adminController.updateDoctorApproval);

// System management
router.get('/appointments', adminController.getAllAppointments);
router.get('/stats', adminController.getSystemStats);
router.get('/logs', adminController.getSystemLogs);

module.exports = router; 