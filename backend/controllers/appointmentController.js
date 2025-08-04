const { pool } = require('../config/database');

// Get all appointments for a user
const getUserAppointments = async (req, res) => {
  try {
    const [appointments] = await pool.execute(`
      SELECT 
        a.*,
        d.specialization as doctor_specialization,
        u.first_name as doctor_first_name,
        u.last_name as doctor_last_name,
        h.name as hospital_name,
        h.address as hospital_address
      FROM appointments a
      LEFT JOIN doctors d ON a.doctor_id = d.id
      LEFT JOIN users u ON d.user_id = u.id
      LEFT JOIN hospitals h ON a.hospital_id = h.id
      WHERE a.user_id = ?
      ORDER BY a.appointment_date DESC, a.appointment_time DESC
    `, [req.user.id]);

    res.json({ appointments });
  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Book new appointment
const bookAppointment = async (req, res) => {
  try {
    const { doctor_id, hospital_id, appointment_date, appointment_time, reason } = req.body;

    // Check if doctor exists and is approved
    if (doctor_id) {
      const [doctors] = await pool.execute(
        'SELECT * FROM doctors WHERE id = ? AND is_approved = TRUE',
        [doctor_id]
      );

      if (doctors.length === 0) {
        return res.status(400).json({ message: 'Doctor not found or not approved' });
      }
    }

    // Check if hospital exists
    if (hospital_id) {
      const [hospitals] = await pool.execute(
        'SELECT * FROM hospitals WHERE id = ?',
        [hospital_id]
      );

      if (hospitals.length === 0) {
        return res.status(400).json({ message: 'Hospital not found' });
      }
    }

    // Check if appointment time is available
    const [existingAppointments] = await pool.execute(
      'SELECT * FROM appointments WHERE doctor_id = ? AND appointment_date = ? AND appointment_time = ? AND status != "cancelled"',
      [doctor_id, appointment_date, appointment_time]
    );

    if (existingAppointments.length > 0) {
      return res.status(400).json({ message: 'Appointment time not available' });
    }

    // Insert appointment
    const [result] = await pool.execute(
      'INSERT INTO appointments (user_id, doctor_id, hospital_id, appointment_date, appointment_time, reason) VALUES (?, ?, ?, ?, ?, ?)',
      [req.user.id, doctor_id, hospital_id, appointment_date, appointment_time, reason]
    );

    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment_id: result.insertId
    });
  } catch (error) {
    console.error('Book appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Cancel appointment
const cancelAppointment = async (req, res) => {
  try {
    const { appointment_id } = req.params;

    // Check if appointment exists and belongs to user
    const [appointments] = await pool.execute(
      'SELECT * FROM appointments WHERE id = ? AND user_id = ?',
      [appointment_id, req.user.id]
    );

    if (appointments.length === 0) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    const appointment = appointments[0];

    if (appointment.status === 'cancelled') {
      return res.status(400).json({ message: 'Appointment already cancelled' });
    }

    if (appointment.status === 'completed') {
      return res.status(400).json({ message: 'Cannot cancel completed appointment' });
    }

    // Update appointment status
    await pool.execute(
      'UPDATE appointments SET status = "cancelled" WHERE id = ?',
      [appointment_id]
    );

    res.json({ message: 'Appointment cancelled successfully' });
  } catch (error) {
    console.error('Cancel appointment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get available doctors
const getAvailableDoctors = async (req, res) => {
  try {
    const { specialization } = req.query;

    let query = `
      SELECT 
        d.id,
        d.specialization,
        d.experience_years,
        d.license_number,
        u.first_name,
        u.last_name,
        u.email
      FROM doctors d
      JOIN users u ON d.user_id = u.id
      WHERE d.is_approved = TRUE
    `;

    const params = [];

    if (specialization) {
      query += ' AND d.specialization LIKE ?';
      params.push(`%${specialization}%`);
    }

    query += ' ORDER BY u.first_name, u.last_name';

    const [doctors] = await pool.execute(query, params);

    res.json({ doctors });
  } catch (error) {
    console.error('Get doctors error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get available hospitals
const getAvailableHospitals = async (req, res) => {
  try {
    const { specialization, emergency_only } = req.query;

    let query = 'SELECT * FROM hospitals WHERE 1=1';
    const params = [];

    if (specialization) {
      query += ' AND specialization LIKE ?';
      params.push(`%${specialization}%`);
    }

    if (emergency_only === 'true') {
      query += ' AND is_emergency_center = TRUE';
    }

    query += ' ORDER BY name';

    const [hospitals] = await pool.execute(query, params);

    res.json({ hospitals });
  } catch (error) {
    console.error('Get hospitals error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getUserAppointments,
  bookAppointment,
  cancelAppointment,
  getAvailableDoctors,
  getAvailableHospitals
}; 