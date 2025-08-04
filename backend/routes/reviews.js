const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { verifyToken } = require('../middleware/auth');
const { validateReview } = require('../middleware/validation');

// Public routes
router.get('/doctors/:doctor_id', reviewController.getDoctorReviews);
router.get('/hospitals/:hospital_id', reviewController.getHospitalReviews);
router.get('/top-doctors', reviewController.getTopRatedDoctors);
router.get('/top-hospitals', reviewController.getTopRatedHospitals);

// Protected routes
router.post('/submit', verifyToken, validateReview, reviewController.submitReview);
router.get('/my-reviews', verifyToken, reviewController.getUserReviews);
router.put('/:review_id', verifyToken, reviewController.updateReview);
router.delete('/:review_id', verifyToken, reviewController.deleteReview);

module.exports = router; 