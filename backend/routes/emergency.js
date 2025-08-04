const express = require('express');
const router = express.Router();
const emergencyController = require('../controllers/emergencyController');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { validateEmergencyRequest } = require('../middleware/validation');

// User routes
router.post('/request', verifyToken, validateEmergencyRequest, emergencyController.requestEmergency);
router.get('/my-requests', verifyToken, emergencyController.getUserEmergencyRequests);
router.get('/request/:request_id', verifyToken, emergencyController.getEmergencyRequest);

// Admin routes
router.get('/all-requests', verifyToken, isAdmin, emergencyController.getAllEmergencyRequests);
router.put('/request/:request_id/status', verifyToken, isAdmin, emergencyController.updateEmergencyStatus);

module.exports = router; 