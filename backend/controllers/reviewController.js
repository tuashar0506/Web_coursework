const { pool } = require('../config/database');

// Submit a review
const submitReview = async (req, res) => {
  try {
    const { doctor_id, hospital_id, rating, comment } = req.body;

    // Validate that either doctor_id or hospital_id is provided
    if (!doctor_id && !hospital_id) {
      return res.status(400).json({ message: 'Either doctor_id or hospital_id is required' });
    }

    // Check if user has already reviewed this doctor/hospital
    const [existingReviews] = await pool.execute(
      'SELECT id FROM reviews WHERE user_id = ? AND (doctor_id = ? OR hospital_id = ?)',
      [req.user.id, doctor_id || null, hospital_id || null]
    );

    if (existingReviews.length > 0) {
      return res.status(400).json({ message: 'You have already reviewed this doctor/hospital' });
    }

    // Insert review
    const [result] = await pool.execute(
      'INSERT INTO reviews (user_id, doctor_id, hospital_id, rating, comment) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, doctor_id || null, hospital_id || null, rating, comment]
    );

    res.status(201).json({
      message: 'Review submitted successfully',
      review_id: result.insertId
    });
  } catch (error) {
    console.error('Submit review error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get reviews for a doctor
const getDoctorReviews = async (req, res) => {
  try {
    const { doctor_id } = req.params;

    const [reviews] = await pool.execute(`
      SELECT 
        r.*,
        u.first_name,
        u.last_name
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.doctor_id = ?
      ORDER BY r.created_at DESC
    `, [doctor_id]);

    // Calculate average rating
    const [avgRating] = await pool.execute(
      'SELECT AVG(rating) as average_rating, COUNT(*) as total_reviews FROM reviews WHERE doctor_id = ?',
      [doctor_id]
    );

    res.json({
      reviews,
      average_rating: avgRating[0].average_rating || 0,
      total_reviews: avgRating[0].total_reviews || 0
    });
  } catch (error) {
    console.error('Get doctor reviews error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get reviews for a hospital
const getHospitalReviews = async (req, res) => {
  try {
    const { hospital_id } = req.params;

    const [reviews] = await pool.execute(`
      SELECT 
        r.*,
        u.first_name,
        u.last_name
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.hospital_id = ?
      ORDER BY r.created_at DESC
    `, [hospital_id]);

    // Calculate average rating
    const [avgRating] = await pool.execute(
      'SELECT AVG(rating) as average_rating, COUNT(*) as total_reviews FROM reviews WHERE hospital_id = ?',
      [hospital_id]
    );

    res.json({
      reviews,
      average_rating: avgRating[0].average_rating || 0,
      total_reviews: avgRating[0].total_reviews || 0
    });
  } catch (error) {
    console.error('Get hospital reviews error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get user's reviews
const getUserReviews = async (req, res) => {
  try {
    const [reviews] = await pool.execute(`
      SELECT 
        r.*,
        d.specialization as doctor_specialization,
        doctor_user.first_name as doctor_first_name,
        doctor_user.last_name as doctor_last_name,
        h.name as hospital_name,
        h.address as hospital_address
      FROM reviews r
      LEFT JOIN doctors d ON r.doctor_id = d.id
      LEFT JOIN users doctor_user ON d.user_id = doctor_user.id
      LEFT JOIN hospitals h ON r.hospital_id = h.id
      WHERE r.user_id = ?
      ORDER BY r.created_at DESC
    `, [req.user.id]);

    res.json({ reviews });
  } catch (error) {
    console.error('Get user reviews error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update review
const updateReview = async (req, res) => {
  try {
    const { review_id } = req.params;
    const { rating, comment } = req.body;

    // Check if review exists and belongs to user
    const [reviews] = await pool.execute(
      'SELECT * FROM reviews WHERE id = ? AND user_id = ?',
      [review_id, req.user.id]
    );

    if (reviews.length === 0) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Update review
    await pool.execute(
      'UPDATE reviews SET rating = ?, comment = ? WHERE id = ?',
      [rating, comment, review_id]
    );

    res.json({ message: 'Review updated successfully' });
  } catch (error) {
    console.error('Update review error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete review
const deleteReview = async (req, res) => {
  try {
    const { review_id } = req.params;

    // Check if review exists and belongs to user
    const [reviews] = await pool.execute(
      'SELECT * FROM reviews WHERE id = ? AND user_id = ?',
      [review_id, req.user.id]
    );

    if (reviews.length === 0) {
      return res.status(404).json({ message: 'Review not found' });
    }

    // Delete review
    await pool.execute(
      'DELETE FROM reviews WHERE id = ?',
      [review_id]
    );

    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Delete review error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get top rated doctors
const getTopRatedDoctors = async (req, res) => {
  try {
    const [doctors] = await pool.execute(`
      SELECT 
        d.id,
        d.specialization,
        d.experience_years,
        u.first_name,
        u.last_name,
        u.email,
        AVG(r.rating) as average_rating,
        COUNT(r.id) as review_count
      FROM doctors d
      JOIN users u ON d.user_id = u.id
      LEFT JOIN reviews r ON d.id = r.doctor_id
      WHERE d.is_approved = TRUE
      GROUP BY d.id
      HAVING review_count > 0
      ORDER BY average_rating DESC, review_count DESC
      LIMIT 10
    `);

    res.json({ doctors });
  } catch (error) {
    console.error('Get top rated doctors error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get top rated hospitals
const getTopRatedHospitals = async (req, res) => {
  try {
    const [hospitals] = await pool.execute(`
      SELECT 
        h.id,
        h.name,
        h.address,
        h.phone,
        h.specialization,
        h.is_emergency_center,
        AVG(r.rating) as average_rating,
        COUNT(r.id) as review_count
      FROM hospitals h
      LEFT JOIN reviews r ON h.id = r.hospital_id
      GROUP BY h.id
      HAVING review_count > 0
      ORDER BY average_rating DESC, review_count DESC
      LIMIT 10
    `);

    res.json({ hospitals });
  } catch (error) {
    console.error('Get top rated hospitals error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  submitReview,
  getDoctorReviews,
  getHospitalReviews,
  getUserReviews,
  updateReview,
  deleteReview,
  getTopRatedDoctors,
  getTopRatedHospitals
}; 