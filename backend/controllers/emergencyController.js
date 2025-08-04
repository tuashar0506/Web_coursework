const { pool } = require('../config/database');

// Request emergency service
const requestEmergency = async (req, res) => {
  try {
    const { location, description } = req.body;

    // Insert emergency request
    const [result] = await pool.execute(
      'INSERT INTO emergency_requests (user_id, location, description) VALUES (?, ?, ?)',
      [req.user.id, location, description]
    );

    res.status(201).json({
      message: 'Emergency request submitted successfully',
      request_id: result.insertId
    });
  } catch (error) {
    console.error('Emergency request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get user's emergency requests
const getUserEmergencyRequests = async (req, res) => {
  try {
    const [requests] = await pool.execute(
      'SELECT * FROM emergency_requests WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );

    res.json({ requests });
  } catch (error) {
    console.error('Get emergency requests error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get emergency request by ID
const getEmergencyRequest = async (req, res) => {
  try {
    const { request_id } = req.params;

    const [requests] = await pool.execute(
      'SELECT * FROM emergency_requests WHERE id = ? AND user_id = ?',
      [request_id, req.user.id]
    );

    if (requests.length === 0) {
      return res.status(404).json({ message: 'Emergency request not found' });
    }

    res.json({ request: requests[0] });
  } catch (error) {
    console.error('Get emergency request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update emergency request status (admin only)
const updateEmergencyStatus = async (req, res) => {
  try {
    const { request_id } = req.params;
    const { status } = req.body;

    if (!['pending', 'assigned', 'completed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const [result] = await pool.execute(
      'UPDATE emergency_requests SET status = ? WHERE id = ?',
      [status, request_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Emergency request not found' });
    }

    res.json({ message: 'Emergency request status updated successfully' });
  } catch (error) {
    console.error('Update emergency status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all emergency requests (admin only)
const getAllEmergencyRequests = async (req, res) => {
  try {
    const [requests] = await pool.execute(`
      SELECT 
        er.*,
        u.first_name,
        u.last_name,
        u.email,
        u.phone
      FROM emergency_requests er
      JOIN users u ON er.user_id = u.id
      ORDER BY er.created_at DESC
    `);

    res.json({ requests });
  } catch (error) {
    console.error('Get all emergency requests error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  requestEmergency,
  getUserEmergencyRequests,
  getEmergencyRequest,
  updateEmergencyStatus,
  getAllEmergencyRequests
}; 