const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { validateMessage } = require('../middleware/validation');

// User routes
router.post('/send', verifyToken, validateMessage, chatController.sendMessage);
router.get('/conversations', verifyToken, chatController.getUserConversations);
router.get('/conversation/:user_id', verifyToken, chatController.getConversation);
router.put('/read/:sender_id', verifyToken, chatController.markMessagesAsRead);
router.get('/unread-count', verifyToken, chatController.getUnreadCount);

// Doctor routes
router.get('/doctors', verifyToken, chatController.getAvailableDoctors);

// Admin routes
router.get('/users', verifyToken, isAdmin, chatController.getAllUsers);

module.exports = router; 