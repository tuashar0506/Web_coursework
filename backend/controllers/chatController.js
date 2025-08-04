const { pool } = require('../config/database');

// Send a message
const sendMessage = async (req, res) => {
  try {
    const { receiver_id, message } = req.body;

    // Check if receiver exists
    const [receivers] = await pool.execute(
      'SELECT id FROM users WHERE id = ?',
      [receiver_id]
    );

    if (receivers.length === 0) {
      return res.status(404).json({ message: 'Receiver not found' });
    }

    // Insert message
    const [result] = await pool.execute(
      'INSERT INTO messages (sender_id, receiver_id, message) VALUES (?, ?, ?)',
      [req.user.id, receiver_id, message]
    );

    res.status(201).json({
      message: 'Message sent successfully',
      message_id: result.insertId
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get conversation between two users
const getConversation = async (req, res) => {
  try {
    const { user_id } = req.params;

    const [messages] = await pool.execute(`
      SELECT 
        m.*,
        sender.first_name as sender_first_name,
        sender.last_name as sender_last_name,
        receiver.first_name as receiver_first_name,
        receiver.last_name as receiver_last_name
      FROM messages m
      JOIN users sender ON m.sender_id = sender.id
      JOIN users receiver ON m.receiver_id = receiver.id
      WHERE (m.sender_id = ? AND m.receiver_id = ?) 
         OR (m.sender_id = ? AND m.receiver_id = ?)
      ORDER BY m.created_at ASC
    `, [req.user.id, user_id, user_id, req.user.id]);

    res.json({ messages });
  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all conversations for a user
const getUserConversations = async (req, res) => {
  try {
    const [conversations] = await pool.execute(`
      SELECT DISTINCT
        u.id,
        u.first_name,
        u.last_name,
        u.email,
        u.role,
        (
          SELECT m.message 
          FROM messages m 
          WHERE (m.sender_id = ? AND m.receiver_id = u.id) 
             OR (m.sender_id = u.id AND m.receiver_id = ?)
          ORDER BY m.created_at DESC 
          LIMIT 1
        ) as last_message,
        (
          SELECT m.created_at 
          FROM messages m 
          WHERE (m.sender_id = ? AND m.receiver_id = u.id) 
             OR (m.sender_id = u.id AND m.receiver_id = ?)
          ORDER BY m.created_at DESC 
          LIMIT 1
        ) as last_message_time,
        (
          SELECT COUNT(*) 
          FROM messages m 
          WHERE m.sender_id = u.id 
            AND m.receiver_id = ? 
            AND m.is_read = FALSE
        ) as unread_count
      FROM users u
      WHERE u.id IN (
        SELECT DISTINCT 
          CASE 
            WHEN sender_id = ? THEN receiver_id 
            ELSE sender_id 
          END
        FROM messages 
        WHERE sender_id = ? OR receiver_id = ?
      )
      ORDER BY last_message_time DESC
    `, [req.user.id, req.user.id, req.user.id, req.user.id, req.user.id, req.user.id, req.user.id, req.user.id]);

    res.json({ conversations });
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Mark messages as read
const markMessagesAsRead = async (req, res) => {
  try {
    const { sender_id } = req.params;

    await pool.execute(
      'UPDATE messages SET is_read = TRUE WHERE sender_id = ? AND receiver_id = ? AND is_read = FALSE',
      [sender_id, req.user.id]
    );

    res.json({ message: 'Messages marked as read' });
  } catch (error) {
    console.error('Mark messages as read error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get unread message count
const getUnreadCount = async (req, res) => {
  try {
    const [result] = await pool.execute(
      'SELECT COUNT(*) as count FROM messages WHERE receiver_id = ? AND is_read = FALSE',
      [req.user.id]
    );

    res.json({ unread_count: result[0].count });
  } catch (error) {
    console.error('Get unread count error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get available doctors for chat (admin can chat with any user)
const getAvailableDoctors = async (req, res) => {
  try {
    const [doctors] = await pool.execute(`
      SELECT 
        u.id,
        u.first_name,
        u.last_name,
        u.email,
        d.specialization
      FROM users u
      JOIN doctors d ON u.id = d.user_id
      WHERE d.is_approved = TRUE
      ORDER BY u.first_name, u.last_name
    `);

    res.json({ doctors });
  } catch (error) {
    console.error('Get available doctors error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all users (for admin)
const getAllUsers = async (req, res) => {
  try {
    const [users] = await pool.execute(`
      SELECT 
        id,
        first_name,
        last_name,
        email,
        role,
        created_at
      FROM users
      ORDER BY first_name, last_name
    `);

    res.json({ users });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  sendMessage,
  getConversation,
  getUserConversations,
  markMessagesAsRead,
  getUnreadCount,
  getAvailableDoctors,
  getAllUsers
}; 