const { pool } = require('../config/database');

// Get all users (admin only)
const getAllUsers = async (req, res) => {
  try {
    const [users] = await pool.execute(`
      SELECT 
        u.id,
        u.email,
        u.first_name,
        u.last_name,
        u.phone,
        u.address,
        u.role,
        u.is_approved,
        u.created_at,
        d.specialization,
        d.license_number,
        d.experience_years,
        d.is_approved as doctor_approved
      FROM users u
      LEFT JOIN doctors d ON u.id = d.user_id
      ORDER BY u.created_at DESC
    `);

    res.json({ users });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Approve/reject user
const updateUserApproval = async (req, res) => {
  try {
    const { user_id } = req.params;
    const { is_approved } = req.body;

    const [result] = await pool.execute(
      'UPDATE users SET is_approved = ? WHERE id = ?',
      [is_approved, user_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User approval status updated successfully' });
  } catch (error) {
    console.error('Update user approval error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Approve/reject doctor
const updateDoctorApproval = async (req, res) => {
  try {
    const { doctor_id } = req.params;
    const { is_approved } = req.body;

    const [result] = await pool.execute(
      'UPDATE doctors SET is_approved = ? WHERE id = ?',
      [is_approved, doctor_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    res.json({ message: 'Doctor approval status updated successfully' });
  } catch (error) {
    console.error('Update doctor approval error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all appointments (admin only)
const getAllAppointments = async (req, res) => {
  try {
    const [appointments] = await pool.execute(`
      SELECT 
        a.*,
        u.first_name as user_first_name,
        u.last_name as user_last_name,
        u.email as user_email,
        d.specialization as doctor_specialization,
        doctor_user.first_name as doctor_first_name,
        doctor_user.last_name as doctor_last_name,
        h.name as hospital_name,
        h.address as hospital_address
      FROM appointments a
      JOIN users u ON a.user_id = u.id
      LEFT JOIN doctors d ON a.doctor_id = d.id
      LEFT JOIN users doctor_user ON d.user_id = doctor_user.id
      LEFT JOIN hospitals h ON a.hospital_id = h.id
      ORDER BY a.created_at DESC
    `);

    res.json({ appointments });
  } catch (error) {
    console.error('Get all appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get system statistics
const getSystemStats = async (req, res) => {
  try {
    // Get user counts
    const [userStats] = await pool.execute(`
      SELECT 
        COUNT(*) as total_users,
        COUNT(CASE WHEN role = 'admin' THEN 1 END) as admin_count,
        COUNT(CASE WHEN role = 'user' THEN 1 END) as user_count,
        COUNT(CASE WHEN is_approved = FALSE THEN 1 END) as pending_users
      FROM users
    `);

    // Get doctor counts
    const [doctorStats] = await pool.execute(`
      SELECT 
        COUNT(*) as total_doctors,
        COUNT(CASE WHEN is_approved = TRUE THEN 1 END) as approved_doctors,
        COUNT(CASE WHEN is_approved = FALSE THEN 1 END) as pending_doctors
      FROM doctors
    `);

    // Get appointment counts
    const [appointmentStats] = await pool.execute(`
      SELECT 
        COUNT(*) as total_appointments,
        COUNT(CASE WHEN status = 'scheduled' THEN 1 END) as scheduled_appointments,
        COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_appointments,
        COUNT(CASE WHEN status = 'cancelled' THEN 1 END) as cancelled_appointments
      FROM appointments
    `);

    // Get emergency request counts
    const [emergencyStats] = await pool.execute(`
      SELECT 
        COUNT(*) as total_emergency_requests,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_emergency,
        COUNT(CASE WHEN status = 'assigned' THEN 1 END) as assigned_emergency,
        COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_emergency
      FROM emergency_requests
    `);

    res.json({
      user_stats: userStats[0],
      doctor_stats: doctorStats[0],
      appointment_stats: appointmentStats[0],
      emergency_stats: emergencyStats[0]
    });
  } catch (error) {
    console.error('Get system stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get system logs
const getSystemLogs = async (req, res) => {
  try {
    const { limit = 100, offset = 0 } = req.query;

    const [logs] = await pool.execute(`
      SELECT 
        sl.*,
        u.first_name,
        u.last_name,
        u.email
      FROM system_logs sl
      LEFT JOIN users u ON sl.user_id = u.id
      ORDER BY sl.created_at DESC
      LIMIT ? OFFSET ?
    `, [parseInt(limit), parseInt(offset)]);

    res.json({ logs });
  } catch (error) {
    console.error('Get system logs error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Add system log
const addSystemLog = async (action, details, userId = null, ipAddress = null) => {
  try {
    await pool.execute(
      'INSERT INTO system_logs (user_id, action, details, ip_address) VALUES (?, ?, ?, ?)',
      [userId, action, details, ipAddress]
    );
  } catch (error) {
    console.error('Add system log error:', error);
  }
};

// Delete user (admin only)
const deleteUser = async (req, res) => {
  try {
    const { user_id } = req.params;

    const [result] = await pool.execute(
      'DELETE FROM users WHERE id = ? AND role != "admin"',
      [user_id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found or cannot delete admin' });
    }

    // Add system log
    await addSystemLog(
      'USER_DELETED',
      `User ID ${user_id} deleted by admin`,
      req.user.id,
      req.ip
    );

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAllUsers,
  updateUserApproval,
  updateDoctorApproval,
  getAllAppointments,
  getSystemStats,
  getSystemLogs,
  addSystemLog,
  deleteUser
}; 